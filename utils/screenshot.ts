import { Page, TestInfo, test } from '@playwright/test';

/**
 * Reliable screenshot capture that refuses to ship a blank page.
 *
 * Why this exists: an afterEach screenshot fires the instant a test ends, which
 * can catch the SPA mid-navigation/redirect or before first paint — producing a
 * white/blank image that looks like "proof" but proves nothing. A Senior QA
 * treats a blank artifact as a bug, not a screenshot.
 *
 * Strategy:
 *   1. Wait for the page to be genuinely ready (network idle, body painted).
 *   2. Take the shot, then inspect its pixels for "is this basically blank?".
 *   3. If blank, retry a few times; if still blank, attach the image anyway but
 *      flag it loudly so triage isn't fooled.
 */

const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 400;
// A screenshot is "blank" if ~99%+ of sampled pixels are the same near-white
// color. Tuned so a real login form (which has text/inputs) never trips it.
const BLANK_THRESHOLD = 0.99;

/**
 * Wait until the page has actually rendered something — not just navigated.
 * Best-effort: each wait is guarded so a slow/odd page can't hang the hook.
 */
async function waitForPaint(page: Page): Promise<void> {
  // Network settles (SPA redirects finished).
  await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
  // Body exists and has real layout size (not a 0-height shell).
  await page
    .waitForFunction(
      () => {
        const b = document.body;
        return !!b && b.innerText.trim().length > 0 && b.getBoundingClientRect().height > 0;
      },
      { timeout: 5_000 },
    )
    .catch(() => {});
  // Fonts done so text isn't invisible at capture time.
  await page.evaluate(() => (document as any).fonts?.ready).catch(() => {});
}

/**
 * Decide whether a PNG buffer is "blank" by sampling its pixels in-browser
 * (decode via canvas). Returns the fraction of pixels matching the dominant
 * near-white color; caller compares against BLANK_THRESHOLD.
 */
async function blankFraction(page: Page, pngBase64: string): Promise<number> {
  return page.evaluate(async (b64) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + b64;
    await img.decode().catch(() => {});
    if (!img.width || !img.height) return 1; // undecodable → treat as blank

    // Downscale for speed; sampling 200px-wide is plenty to judge blankness.
    const scale = Math.min(1, 200 / img.width);
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;
    ctx.drawImage(img, 0, 0, w, h);
    const { data } = ctx.getImageData(0, 0, w, h);

    let nearWhite = 0;
    const total = w * h;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], bl = data[i + 2];
      // "near white" = every channel above 245 (covers #fff, #fefefe, etc.)
      if (r > 245 && g > 245 && bl > 245) nearWhite++;
    }
    return nearWhite / total;
  }, pngBase64);
}

/**
 * Capture a full-page screenshot, guaranteeing it isn't a blank page (or
 * loudly flagging it if the page genuinely never rendered).
 *
 * @param label  Attachment name shown in the report. Defaults to the test title;
 *               pass a step name to label per-step captures.
 */
/**
 * Make a string safe to use as an Allure/Playwright attachment name.
 * Quotes and backslashes truncate labels in the report (e.g. `Click "X"` was
 * showing up as `Click \`), so collapse them to plain text.
 */
export function sanitizeLabel(s: string): string {
  return s.replace(/["'\\]/g, '').replace(/\s+/g, ' ').trim();
}

export async function captureNonBlank(
  page: Page,
  testInfo: TestInfo,
  label?: string,
): Promise<void> {
  const name = sanitizeLabel(label ?? testInfo.title);

  // A diagnostic screenshot must NEVER fail an otherwise-passing test. If the
  // page is closed/unavailable (e.g. a test that tears down its own contexts),
  // skip the capture and note why instead of throwing.
  if (page.isClosed()) {
    testInfo.annotations.push({
      type: 'note',
      description: `Screenshot skipped for "${name}" — page already closed.`,
    });
    return;
  }

  let lastShot: Buffer | null = null;
  let lastFraction = 1;

  try {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    await waitForPaint(page);
    const shot = await page.screenshot({ fullPage: true });
    lastShot = shot;

    lastFraction = await blankFraction(page, shot.toString('base64')).catch(() => 0);
    const isBlank = lastFraction >= BLANK_THRESHOLD;

    if (!isBlank) {
      await testInfo.attach(`verified-${name}`, {
        body: shot,
        contentType: 'image/png',
      });
      return;
    }

    // Blank — wait and retry (page may still be settling).
    if (attempt < MAX_ATTEMPTS) {
      await page.waitForTimeout(RETRY_DELAY_MS);
    }
    }
  } catch (err) {
    // Page closed or screenshot failed mid-capture: degrade gracefully.
    testInfo.annotations.push({
      type: 'note',
      description: `Screenshot skipped for "${name}" — ${(err as Error).message.split('\n')[0]}`,
    });
    return;
  }

  // Still blank after all retries: attach it but flag it so triage isn't fooled,
  // and record a warning annotation on the test.
  const pct = (lastFraction * 100).toFixed(1);
  testInfo.annotations.push({
    type: 'warning',
    description: `Screenshot looked blank (${pct}% near-white) after ${MAX_ATTEMPTS} attempts — "${name}" may not have rendered.`,
  });
  if (lastShot) {
    await testInfo.attach(`BLANK-WARNING-${name}`, {
      body: lastShot,
      contentType: 'image/png',
    });
  }
}

// Capture a screenshot for EVERY step only when explicitly debugging.
// Default: shoot only verification steps — the ones a reviewer actually needs.
const SHOTS_PER_STEP = process.env.SHOTS_PER_STEP === '1';

/** A step worth a screenshot is one that asserts/verifies state. */
function isVerificationStep(name: string): boolean {
  return /^verify\b/i.test(name);
}

/**
 * Run a named test step. Captures a guaranteed-non-blank screenshot only at
 * VERIFICATION steps (name starts with "Verify") — the moments worth visual
 * proof — instead of every action. This keeps the report's signal high and its
 * size small. Set SHOTS_PER_STEP=1 to capture every step for deep debugging.
 *
 * Drop-in replacement for `test.step(name, body)`.
 */
export async function step(
  page: Page,
  name: string,
  body: () => Promise<void>,
): Promise<void> {
  await test.step(name, async () => {
    await body();
    if (SHOTS_PER_STEP || isVerificationStep(name)) {
      // testInfo is available inside a running test via test.info().
      await captureNonBlank(page, test.info(), name);
    }
  });
}
