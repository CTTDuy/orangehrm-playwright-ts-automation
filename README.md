# OrangeHRM QA — Test Cases & Playwright Automation

End-to-end QA work for the OrangeHRM open-source demo
(<https://opensource-demo.orangehrmlive.com>): a full manual test-case suite
plus a scalable Playwright + TypeScript automation framework covering the P0
critical path across all modules.

## What's here

| Path | Contents |
|------|----------|
| [`testcases/`](testcases/) | **662 manual functional test cases** across all 14 modules, as Markdown tables (ID, priority, preconditions, steps, expected result). Grounded in the live UI. See [testcases/README.md](testcases/README.md). |
| [`e2e/`](e2e/) | **Playwright + TypeScript automation** — Page Object framework, auth-once setup, ~64 P0 specs. See [e2e/README.md](e2e/README.md). |
| [`tests/`](tests/) | Original login-page suite (TS + a legacy Python version) with the blank-screenshot guard and Allure reporting. |
| [`pages/`](pages/), [`utils/`](utils/) | Login Page Object + screenshot/Allure helpers. |
| `playwright.config.ts` | Projects: `setup` (auth), `login-tests` (unauthenticated), `e2e` (authenticated). HTML + JUnit + JSON + Allure reporters. |

## Quick start

```bash
npm install
npx playwright install chromium

# Authenticated E2E module suite (runs auth setup first)
npm run test:e2e

# Original login suite
npm run test:login

# Reports
npm run report          # Playwright HTML
npm run allure:open     # Allure dashboard (trends/severity)
```

## Framework highlights (Senior-QA design)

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

## Notes

- Tests run against a **shared public demo** that rate-limits under load; the
  config uses retries and a capped worker count. For a private instance, raise
  workers and drop retries.
- `.auth/` (session token), `node_modules/`, and all generated reports are
  git-ignored.

> Built as a QA portfolio / reference project. Test data is created and cleaned
> up per run; please don't point destructive cases at the shared demo.
