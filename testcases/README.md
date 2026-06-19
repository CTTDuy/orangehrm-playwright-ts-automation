# OrangeHRM — Functional Test Case Suite

Full functional test cases for all modules of the OrangeHRM open-source demo
(https://opensource-demo.orangehrmlive.com, demo creds `Admin` / `admin123`).

All cases were **grounded in the live UI** — each module was explored with a
logged-in session first, so field names, sub-tabs, URLs, table columns, and
validation messages reflect the real application, not assumptions.

## Coverage

| File | Module(s) | Cases | ID prefix |
|------|-----------|-------|-----------|
| [00-global.md](00-global.md) | Global / cross-cutting (auth, security, nav, account, UX) | 56 | GLB |
| [01-admin.md](01-admin.md) | Admin (User Mgmt, Job, Org, Qualifications, Nationalities, Branding, Config) | 65 | ADM |
| [02-pim.md](02-pim.md) | PIM (Employee List, Add Employee, profile tabs, Config, Reports) | 73 | PIM |
| [03-leave.md](03-leave.md) | Leave (Apply, Assign, Leave List, Entitlements, Configure, Reports) | 65 | LEV |
| [04-time.md](04-time.md) | Time (Timesheets, Attendance, Reports, Project Info) | 63 | TIM |
| [05-recruitment.md](05-recruitment.md) | Recruitment (Candidates workflow, Vacancies) | 60 | REC |
| [06-myinfo.md](06-myinfo.md) | My Info (self-service profile, all tabs, attachments) | 69 | MYI |
| [07-performance.md](07-performance.md) | Performance (Configure KPIs, Reviews, Trackers) | 58 | PRF |
| [08-directory-maintenance.md](08-directory-maintenance.md) | Directory (lookup) + Maintenance (purge, re-auth) | 42 | DIR / MNT |
| [09-claim.md](09-claim.md) | Claim (Submit, Assign, Employee Claims, workflow, Config) | 58 | CLM |
| [10-buzz-dashboard.md](10-buzz-dashboard.md) | Buzz (social feed) + Dashboard (widgets) | 53 | BUZ / DSH |
| **Total** | **14 modules** | **662** | |

## Format

Every case is a row in a Markdown table:

| ID | Title | Priority | Preconditions | Steps | Expected Result |

- **Priority** — P0 (critical path / security / data integrity), P1 (core
  functional), P2 (secondary / cosmetic / edge).
- **Steps** — numbered, plain language a non-technical reviewer can follow.
- **Expected Result** — observable outcome.

## Suggested execution order

1. **00-global** — auth & security first (gates everything else).
2. **01-admin / 02-pim** — set up data (users, employees) other modules depend on.
3. **03–10** — feature modules, any order.

## Notes for the test team

- The public demo is shared and resets periodically — data-creating cases
  (add user, add employee, submit claim) may collide with other users' data.
  Use unique identifiers per run.
- Maintenance → Purge is **destructive and irreversible** on the demo; treat
  MNT purge cases as read-through/confirmation-only unless on a private instance.
- These are manual-execution cases. They can be automated next with Playwright
  (the repo already has a Page Object + Allure reporting harness for login).
