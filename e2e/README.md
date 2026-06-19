# OrangeHRM E2E Automation (Playwright + TypeScript)

Automated P0 critical-path coverage across all OrangeHRM modules, built on a
scalable Page Object framework. Derived from the manual cases in
[../testcases/](../testcases/).

## Architecture

```
e2e/
├── auth.setup.ts          # Logs in ONCE, saves storageState → every test starts authenticated
├── fixtures/
│   ├── test.ts            # Custom `test`/`expect` injecting per-module page objects
│   └── data.ts            # Unique-ID + cleanup helpers (shared demo is multi-tenant)
├── pages/
│   ├── BasePage.ts        # Shared OXD design-system helpers (toasts, dropdowns, tables, autocomplete)
│   ├── LoginPage.ts
│   └── <Module>Page.ts    # One per module (Admin, Pim, Leave, Time, Recruitment, Claim, Performance, MyInfo, Directory, Buzz)
└── specs/<module>/*.spec.ts
```

### Key design decisions (Senior-QA rationale)
- **Auth once, reuse everywhere.** `auth.setup.ts` is a Playwright *setup project*;
  every test loads its `storageState`, so we don't re-login 64 times against a slow
  public demo. Auth flakiness is isolated to one step.
- **Page Object Model.** Selectors live in `pages/`; specs read like test cases.
  `BasePage` encodes the repeating OXD patterns once.
- **Create-and-clean-up with unique IDs.** The demo is shared. Every record a test
  creates uses a unique token and is deleted in `afterEach`, so runs don't collide
  or pollute. Mutating tests are the minority; most P0s are read-only/validation.
- **No destructive ops.** Maintenance → Purge is intentionally NOT automated against
  the shared demo (irreversible). Time punch-in/out is asserted as UI-present only.
- **Tagged `@P0`** so the critical path can be run in isolation.

## Running

```bash
# Full P0 suite (runs auth setup first, then all module specs)
npx playwright test --project=setup --project=e2e

# One module
npx playwright test --project=setup --project=e2e e2e/specs/admin

# Only @P0-tagged
npx playwright test --project=setup --project=e2e --grep @P0

# The original login suite (unauthenticated)
npx playwright test --project=login-tests
```

Reports: HTML + Allure are configured in `playwright.config.ts`
(`npx playwright show-report`, `npm run allure:open`).

## Coverage

P0 critical-path specs for: Global (nav/access), Admin, PIM, Leave, Time,
Recruitment, Claim, Performance, My Info, Directory, Buzz. ~64 automated tests.
The remaining P1/P2 manual cases in `../testcases/` are the backlog to automate
next, module by module, on this same framework.
