/**
 * OrangeHRM login page test suite (TypeScript / Playwright Test).
 *
 * Run:  npx playwright test
 *       npx playwright test --headed
 *
 * Layered by risk: P0 smoke -> P1 validation/security -> P2 UX/a11y.
 * All behaviors were probed against the live app before these were written.
 */

import { test as base, expect } from '@playwright/test';
import { LoginPage, DASHBOARD_PATH } from '../pages/LoginPage';
import { captureNonBlank, step } from '../utils/screenshot';
import { meta } from '../utils/allure';

const VALID_USER = 'Admin';
const VALID_PASS = 'admin123';

// Custom fixture: hand each test a LoginPage already navigated to the login form.
const test = base.extend<{ login: LoginPage }>({
  login: async ({ page }, use) => {
    const login = await new LoginPage(page).goto();
    await use(login);
  },
});

// Verification steps already capture success screenshots, so we no longer shoot
// every test in afterEach (that just duplicated the last step). We DO capture on
// failure — that's the one extra shot triage actually needs.
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus && !page.isClosed()) {
    await captureNonBlank(page, testInfo, `FAILURE-${testInfo.title}`);
  }
});

// ---------------------------------------------------------------- P0 smoke
test.describe('Critical path', () => {
  test('valid login redirects to dashboard', async ({ login }) => {
    await meta('P0', ['smoke']);
    await step(login.page, 'Enter valid credentials and submit', async () => {
      await login.login(VALID_USER, VALID_PASS);
    });
    await step(login.page, 'Verify landing on the dashboard', async () => {
      await login.expectOnDashboard();
    });
  });

  test('invalid credentials shows error', async ({ login }) => {
    await meta('P0', ['smoke']);
    await step(login.page, 'Submit wrong credentials', async () => {
      await login.login('WrongUser', 'wrongpass');
    });
    await step(login.page, 'Verify error banner and stay on login', async () => {
      await expect(login.authError).toHaveText('Invalid credentials');
      await login.expectOnLogin();
    });
  });
});

// ----------------------------------------------------------- P1 validation
test.describe('Validation', () => {
  test('empty submit flags both fields', async ({ login }) => {
    await meta('P1', ['validation']);
    await step(login.page, 'Submit the form with both fields empty', async () => {
      await login.submit.click();
    });
    await step(login.page, 'Verify two Required messages appear', async () => {
      await expect(login.fieldErrors).toHaveCount(2);
      await expect(login.fieldErrors).toHaveText(['Required', 'Required']);
    });
  });

  for (const { user, pwd, label } of [
    { user: 'Admin', pwd: '', label: 'missing password' },
    { user: '', pwd: 'admin123', label: 'missing username' },
  ]) {
    test(`single missing field flags one error (${label})`, async ({ login }) => {
      await meta('P1', ['validation']);
      await step(login.page, `Submit with ${label}`, async () => {
        await login.login(user, pwd);
      });
      await step(login.page, 'Verify exactly one field error', async () => {
        await expect(login.fieldErrors).toHaveCount(1);
      });
    });
  }

  test('password is masked', async ({ login }) => {
    await meta('P1', ['validation']);
    await step(login.page, 'Verify password input is type password', async () => {
      await expect(login.password).toHaveAttribute('type', 'password');
    });
  });

  test('username is case-insensitive', async ({ login }) => {
    await meta('P1', ['validation']);
    // Verified against live app: lowercase 'admin' DOES authenticate.
    // Username matching is case-insensitive; password is not (see below).
    await step(login.page, 'Log in with lowercase admin', async () => {
      await login.login('admin', VALID_PASS);
    });
    await step(login.page, 'Verify it reaches the dashboard', async () => {
      await login.expectOnDashboard();
    });
  });

  test('password is case-sensitive', async ({ login }) => {
    await meta('P1', ['validation']);
    await step(login.page, 'Log in with uppercased password', async () => {
      await login.login(VALID_USER, 'ADMIN123');
    });
    await step(login.page, 'Verify it is rejected', async () => {
      await expect(login.authError).toHaveText('Invalid credentials');
    });
  });

  test('trailing spaces are not silently trimmed into success', async ({ login }) => {
    await meta('P1', ['validation']);
    await step(login.page, 'Log in with padded username', async () => {
      await login.login('  Admin  ', VALID_PASS);
    });
    await step(login.page, 'Verify it stays on login (documents current behavior)', async () => {
      await login.expectOnLogin();
    });
  });
});

// ------------------------------------------------------------- P1/P0 security
test.describe('Security', () => {
  test('csrf token present', async ({ login }) => {
    await meta('P1', ['security']);
    await step(login.page, 'Verify a CSRF token field exists', async () => {
      await expect(login.csrfToken).toHaveCount(1);
    });
    await step(login.page, 'Verify the token has a real value', async () => {
      const token = await login.csrfToken.inputValue();
      expect(token.length).toBeGreaterThan(10);
    });
  });

  test('csrf token rotates per session', async ({ browser }) => {
    await meta('P1', ['security']);
    const tokenForFreshSession = async (): Promise<string> => {
      const ctx = await browser.newContext();
      const lp = await new LoginPage(await ctx.newPage()).goto();
      const t = await lp.csrfToken.inputValue();
      await ctx.close();
      return t;
    };
    // No single page to capture here (creates throwaway contexts), so plain step.
    await test.step('Verify two fresh sessions get different tokens', async () => {
      expect(await tokenForFreshSession()).not.toBe(await tokenForFreshSession());
    });
  });

  for (const payload of ["' OR '1'='1", "admin'--", "Admin' OR 1=1#"]) {
    test(`sql injection does not bypass auth: ${payload}`, async ({ login }) => {
      await meta('P0', ['security']);
      await step(login.page, 'Submit SQL-injection payload as credentials', async () => {
        await login.login(payload, payload);
      });
      await step(login.page, 'Verify auth is NOT bypassed', async () => {
        await login.expectOnLogin();
        await expect(login.authError).toHaveText('Invalid credentials');
      });
    });
  }

  test('xss payload not executed', async ({ page, login }) => {
    await meta('P0', ['security']);
    const dialogs: string[] = [];
    page.on('dialog', async (d) => {
      dialogs.push(d.message());
      await d.dismiss();
    });
    await step(login.page, 'Submit an XSS payload in the username', async () => {
      await login.login("<script>alert('xss')</script>", 'x');
      await page.waitForTimeout(500);
    });
    await step(login.page, 'Verify no dialog was triggered', async () => {
      expect(dialogs, 'XSS payload triggered a dialog').toEqual([]);
    });
  });

  test('password not leaked to url', async ({ login }) => {
    await meta('P1', ['security']);
    await step(login.page, 'Perform a valid login', async () => {
      await login.login(VALID_USER, VALID_PASS);
      await login.expectOnDashboard();
    });
    await step(login.page, 'Verify password is not present in the URL', async () => {
      expect(login.page.url()).not.toContain(VALID_PASS);
    });
  });

  test('dashboard requires auth', async ({ page }) => {
    await meta('P0', ['security']);
    await step(page, 'Navigate directly to dashboard while logged out', async () => {
      await page.goto(DASHBOARD_PATH, { waitUntil: 'domcontentloaded' });
    });
    await step(page, 'Verify redirect back to login', async () => {
      await expect(page).toHaveURL(/.*\/auth\/login/);
    });
  });
});

// ------------------------------------------------------------ P2 UX / a11y
test.describe('UX', () => {
  test('forgot password link navigates', async ({ login }) => {
    await meta('P2', ['ux']);
    await step(login.page, 'Click Forgot your password', async () => {
      await login.forgotPassword.click();
    });
    await step(login.page, 'Verify navigation to reset-code page', async () => {
      await expect(login.page).toHaveURL(/.*\/requestPasswordResetCode/);
    });
  });

  test('keyboard-only login', async ({ page, login }) => {
    await meta('P2', ['ux', 'a11y']);
    await step(login.page, 'Type credentials and press Enter (no mouse)', async () => {
      await login.username.fill(VALID_USER);
      await login.password.fill(VALID_PASS);
      await page.keyboard.press('Enter');
    });
    await step(login.page, 'Verify login succeeds', async () => {
      await login.expectOnDashboard();
    });
  });

  test('renders on mobile viewport', async ({ page, login }) => {
    await meta('P2', ['ux']);
    await step(login.page, 'Switch to a mobile viewport', async () => {
      await page.setViewportSize({ width: 390, height: 844 });
    });
    await step(login.page, 'Verify form elements are visible', async () => {
      await expect(login.username).toBeVisible();
      await expect(login.submit).toBeVisible();
    });
  });
});
