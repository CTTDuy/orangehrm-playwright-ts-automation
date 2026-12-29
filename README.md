# OrangeHRM QA — Test Cases & Playwright Automation

[![CI](https://github.com/CTTDuy/orangehrm-playwright-ts-automation/actions/workflows/ci.yml/badge.svg)](https://github.com/CTTDuy/orangehrm-playwright-ts-automation/actions/workflows/ci.yml)

End-to-end QA work for the OrangeHRM open-source demo
(<https://opensource-demo.orangehrmlive.com>): a full manual test-case suite
plus a scalable Playwright + TypeScript automation framework covering the P0
critical path across all modules.

## What's here

| Path | Contents |
|------|----------|
| [`testcases/`](testcases/) | **662 manual functional test cases** across all 14 modules, as Markdown tables (ID, priority, preconditions, steps, expected result). Grounded in the live UI. See [testcases/README.md](testcases/README.md). |
| [`e2e/`](e2e/) | **Playwright + TypeScript automation** — Page Object framework, auth-once setup, 72 P0 tests across 11 spec files. See [e2e/README.md](e2e/README.md). |
| [`tests/`](tests/) | Login-page suite, 20 tests (TS, plus a legacy Python version), with the blank-screenshot guard and Allure reporting. |
| [`pages/`](pages/), [`utils/`](utils/) | Login Page Object + screenshot/Allure helpers. |
| [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | Type check on every push; the full suite against the demo every Monday and on demand, with the HTML report uploaded as an artifact. |
| `playwright.config.ts` | Projects: `setup` (auth), `login-tests` (unauthenticated), `e2e` (authenticated). HTML + JUnit + JSON + Allure reporters. |

## Quick start

```bash
npm install
npx playwright install chromium

# Authenticated E2E module suite (runs auth setup first)
npm run test:e2e

# Original login suite
npm run test:login

# Type check only (no browser)
npm run typecheck

# Reports
npm run report          # Playwright HTML
npm run allure:open     # Allure dashboard (trends/severity)
```

## Framework highlights

- **Auth once, reuse everywhere** — `e2e/auth.setup.ts` logs in a single time and
  saves `storageState`; every test starts authenticated. Fast and stable against
  the slow public demo.
- **Page Object Model** — `BasePage` encodes the repeating OXD design-system
  patterns (toasts, dropdowns, autocomplete, data tables); module pages stay tiny.
- **Create-and-clean-up with unique IDs** — the demo is shared, so every record a
  test creates is uniquely named and deleted in `afterEach`.
- **No destructive ops on shared demo** — Maintenance → Purge is intentionally
  not automated; punch-in/out is asserted as UI-present only.
- **Rich reporting** — Allure (trends, severity, flakiness) + per-step screenshots
  with a blank-page guard.

## Status

The full suite runs on GitHub Actions every Monday. The CI badge at the top shows
the latest result on `master`, and the
[Actions page](https://github.com/CTTDuy/orangehrm-playwright-ts-automation/actions/workflows/ci.yml)
has every run. Pushes run the type check only, so look for a scheduled or manual
run to see test results.

| Run | Result |
|-----|--------|
| 28 Dec 2026, scheduled, GitHub Actions | 93 passed in 4.0 minutes: 1 login setup, 72 E2E, 20 login tests |
| 16 Dec 2026, local, Playwright 1.60, Chromium | 72 of 72 E2E and 20 of 20 login tests passed |

The scheduled run on 21 Dec had one failure (ADM-003) and one test that passed only
on retry. The cause was tests racing the app's own redirect after saving. Three
tests with that problem were fixed on 24 Dec.

Fixed on 16 Dec, after the suite had gone red against the current demo:

- **Login setup timed out.** The dashboard redirect now takes longer than the
  5-second assertion default, which skipped every authenticated test. The setup
  waits for the URL with the navigation budget, and assertions get 15 seconds.
- **Autocomplete picked the "Searching...." placeholder.** The helper clicked
  the first dropdown row, which is a placeholder while the lookup is running,
  leaving Employee Name "Invalid" so the save never happened. It now waits for a
  real result.
- **Directory empty-result check read the card count mid re-render.** Replaced
  with one retrying assertion.

## Notes

- Tests run against a **shared public demo** that rate-limits under load; the
  config uses retries and a capped worker count. For a private instance, raise
  workers and drop retries.
- `.auth/` (session token), `node_modules/`, and all generated reports are
  git-ignored.

> Built as a QA portfolio / reference project. Test data is created and cleaned
> up per run; please don't point destructive cases at the shared demo.
