# Global / Cross-Cutting — Test Cases

Scope: App-wide behaviors of OrangeHRM not tied to a single module — authentication, security, navigation, account management, and UX/non-functional concerns. Target system: https://opensource-demo.orangehrmlive.com (demo creds Admin/admin123).

## Authentication

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| GLB-001 | Valid login with correct credentials | P0 | User is logged out and on the login page | 1. Enter username "Admin". 2. Enter password "admin123". 3. Click Login. | User is authenticated and redirected to the Dashboard; left nav and top bar are displayed; breadcrumb shows "Dashboard". |
| GLB-002 | Login fails with invalid credentials | P0 | On login page | 1. Enter username "Admin". 2. Enter password "wrongpass". 3. Click Login. | Login is rejected; "Invalid credentials" message is shown; user remains on login page. |
| GLB-003 | Login fails with unknown username | P0 | On login page | 1. Enter username "NoSuchUser". 2. Enter password "admin123". 3. Click Login. | Login is rejected with "Invalid credentials"; user remains on login page. |
| GLB-004 | Empty username field validation | P0 | On login page | 1. Leave username blank. 2. Enter password "admin123". 3. Click Login. | "Required" validation message appears under the username field; no submission occurs. |
| GLB-005 | Empty password field validation | P0 | On login page | 1. Enter username "Admin". 2. Leave password blank. 3. Click Login. | "Required" validation message appears under the password field; no submission occurs. |
| GLB-006 | Both fields empty validation | P0 | On login page | 1. Leave username and password blank. 2. Click Login. | "Required" validation messages appear under both fields; no submission occurs. |
| GLB-007 | Password is case-sensitive | P0 | On login page | 1. Enter username "Admin". 2. Enter password "Admin123" (wrong case). 3. Click Login. | Login is rejected with "Invalid credentials". |
| GLB-008 | Username is case-insensitive | P0 | On login page | 1. Enter username "admin" (lowercase). 2. Enter password "admin123". 3. Click Login. | Login succeeds and user is redirected to the Dashboard. |
| GLB-009 | Username with leading/trailing spaces | P1 | On login page | 1. Enter username " Admin " with surrounding spaces. 2. Enter password "admin123". 3. Click Login. | Login behavior is consistent (either trimmed and accepted, or rejected); no server error is shown. |
| GLB-010 | Forgot password — request reset code | P1 | On login page | 1. Click "Forgot your password?". 2. On the reset page enter username "Admin". 3. Click Reset Password. | A confirmation screen "Reset Password link sent successfully" is displayed. |
| GLB-011 | Forgot password — cancel returns to login | P2 | On the Forgot Password page | 1. Click "Forgot your password?". 2. Click Cancel. | User is returned to the login page. |
| GLB-012 | Forgot password — empty username validation | P1 | On the Forgot Password page | 1. Leave username blank. 2. Click Reset Password. | "Required" validation message appears; no submission occurs. |
| GLB-013 | Logout from user dropdown | P0 | Logged in as Admin | 1. Click the user dropdown in the top bar. 2. Click Logout. | User is logged out and redirected to the login page. |
| GLB-014 | Session timeout / expiry redirects to login | P0 | Logged in as Admin | 1. Remain idle until the session expires (or expire it manually). 2. Attempt to navigate to any page. | User is redirected to the login page; protected content is not shown. |
| GLB-015 | Direct URL access while logged out redirects to login | P0 | User is logged out | 1. In a fresh browser tab, navigate directly to a protected URL (e.g. /web/index.php/admin/viewSystemUsers). | User is redirected to the login page; the requested protected page is not displayed. |
| GLB-016 | Browser back after logout does not expose data | P0 | Logged in as Admin, then logged out | 1. Log out. 2. Press the browser Back button. | Protected page content is not exposed; user is shown the login page or an unauthenticated state. |
| GLB-017 | Concurrent session in a second browser | P1 | Logged in as Admin in browser A | 1. In browser B, log in as Admin with the same credentials. 2. Use both sessions. | Both sessions function per the app's session policy; no data corruption or unexpected errors occur. |
| GLB-018 | Login persists across page refresh | P1 | Logged in as Admin | 1. Refresh the browser on any module page. | User remains logged in and the same page reloads without re-prompting for credentials. |

## Security

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| GLB-019 | CSRF token present on login form | P0 | On login page | 1. Open the login page. 2. Inspect the page source / form for a CSRF/_token hidden field. | A CSRF token hidden field is present in the login form. |
| GLB-020 | Login rejects request with tampered/missing CSRF token | P0 | On login page | 1. Submit the login form after removing or altering the CSRF token. | The request is rejected; login does not succeed. |
| GLB-021 | SQL injection in username field is rejected | P0 | On login page | 1. Enter username `' OR '1'='1`. 2. Enter password `' OR '1'='1`. 3. Click Login. | Login is rejected with "Invalid credentials"; no authentication bypass and no database error is shown. |
| GLB-022 | SQL injection in password field is rejected | P0 | On login page | 1. Enter username "Admin". 2. Enter password `admin123' --`. 3. Click Login. | Login is rejected with "Invalid credentials"; no server/database error is exposed. |
| GLB-023 | XSS payload in login input is not executed | P0 | On login page | 1. Enter `<script>alert(1)</script>` in the username field. 2. Click Login. | The payload is treated as plain text; no script executes; "Invalid credentials" or validation is shown. |
| GLB-024 | XSS payload in a free-text app field is sanitized | P0 | Logged in as Admin | 1. In a text field (e.g. an Admin or PIM note/name field) enter `<script>alert(1)</script>`. 2. Save and reopen the record. | The payload is stored/rendered as inert text; no script executes when the value is displayed. |
| GLB-025 | Password field is masked | P0 | On login page | 1. Type a password into the password field. | Characters are masked (shown as dots/asterisks), not in plain text. |
| GLB-026 | No credentials exposed in URL | P0 | On login page | 1. Submit the login form. 2. Inspect the resulting URL. | Username and password do not appear in the URL or query string (form uses POST). |
| GLB-027 | ESS user cannot see Admin module | P0 | An ESS (employee self-service) user account exists | 1. Log in as the ESS user. 2. Inspect the left nav. | The Admin module is not listed in the navigation for the ESS user. |
| GLB-028 | ESS user direct URL to Admin is blocked | P0 | Logged in as an ESS user | 1. Navigate directly to /web/index.php/admin/viewSystemUsers. | Access is denied or the user is redirected; the Admin page content is not shown. |
| GLB-029 | Direct URL to unauthorized module is blocked | P0 | Logged in as an ESS user | 1. Navigate directly to a module/action the user is not authorized for. | Access is denied/redirected; unauthorized content is not displayed. |
| GLB-030 | Session cookie attributes | P1 | Logged in as Admin | 1. Inspect the session cookie in browser dev tools. | The session cookie is set with HttpOnly (and Secure over HTTPS) attributes. |

## Navigation

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| GLB-031 | Each nav item routes to its module | P1 | Logged in as Admin | 1. Click each left-nav item in turn: Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz. | Each click loads the corresponding module page and the breadcrumb updates to match the selected module. |
| GLB-032 | Nav search filters the menu | P1 | Logged in as Admin | 1. Type "Leave" into the nav Search box. | The nav list filters to show only matching item(s) (e.g. Leave); non-matching items are hidden. |
| GLB-033 | Nav search no-match state | P2 | Logged in as Admin | 1. Type a non-existent term (e.g. "zzzzz") into the nav Search box. | The nav list shows no matching items (empty filtered result); no error. |
| GLB-034 | Collapse the sidebar | P1 | Logged in as Admin | 1. Click the collapse toggle on the sidebar. | The sidebar collapses to a narrow/icon-only state; main content area widens. |
| GLB-035 | Expand the sidebar | P1 | Sidebar is collapsed | 1. Click the expand toggle. | The sidebar expands back to full width showing item labels. |
| GLB-036 | Breadcrumb reflects current module | P1 | Logged in as Admin | 1. Navigate to PIM. 2. Read the breadcrumb in the top bar. | The breadcrumb shows the current module/section (e.g. "PIM"). |
| GLB-037 | Active nav item is highlighted | P2 | Logged in as Admin | 1. Navigate to Time. 2. Observe the nav list. | The Time item is visually highlighted as the active item; others are not. |
| GLB-038 | Browser back/forward navigates between modules | P1 | Logged in as Admin | 1. Visit Admin, then PIM, then Leave. 2. Press browser Back twice, then Forward once. | Navigation moves correctly through history (Leave→PIM→Admin and forward to PIM) with correct pages and breadcrumbs. |
| GLB-039 | Help (?) icon opens help/support | P2 | Logged in as Admin | 1. Click the help (?) icon in the top bar. | Help/support resource opens (e.g. documentation in a new tab); no error. |
| GLB-040 | Upgrade button is present and actionable | P2 | Logged in as Admin | 1. Click the Upgrade button in the top bar. | The Upgrade action opens its target (e.g. upgrade info page) without error. |

## Account

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| GLB-041 | Change Password with valid input | P0 | Logged in as Admin | 1. Open user dropdown → Change Password. 2. Enter the correct current password. 3. Enter a valid new password and confirm it. 4. Save. | Password is updated; a success confirmation is shown; the new password works on next login. |
| GLB-042 | Change Password fails with wrong current password | P0 | Logged in as Admin, on Change Password page | 1. Enter an incorrect current password. 2. Enter a valid new password and confirmation. 3. Save. | An error indicating the current password is incorrect is shown; password is not changed. |
| GLB-043 | Change Password rejects weak password | P1 | Logged in as Admin, on Change Password page | 1. Enter the correct current password. 2. Enter a weak new password (e.g. "123"). 3. Save. | A password-strength validation error is shown; password is not changed. |
| GLB-044 | Change Password rejects mismatched confirmation | P1 | Logged in as Admin, on Change Password page | 1. Enter the correct current password. 2. Enter a valid new password. 3. Enter a different confirmation value. 4. Save. | A "Passwords do not match" validation error is shown; password is not changed. |
| GLB-045 | Change Password cancel discards changes | P2 | Logged in as Admin, on Change Password page | 1. Enter values. 2. Click Cancel. | No change is saved; user is returned to the previous page; original password still works. |
| GLB-046 | Profile dropdown shows expected options | P2 | Logged in as Admin | 1. Click the user dropdown in the top bar. | The menu lists About, Support, Change Password, and Logout. |
| GLB-047 | About option shows product info | P2 | Logged in as Admin | 1. Open user dropdown → About. | An About dialog/page shows product version and company information. |

## UX / Non-functional

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| GLB-048 | Responsive layout on mobile viewport | P1 | Logged in as Admin | 1. Resize the browser to a mobile width (~375px). 2. Observe layout and nav. | Layout adapts without horizontal overflow; the sidebar collapses/becomes toggleable; content remains usable. |
| GLB-049 | Responsive layout on tablet viewport | P2 | Logged in as Admin | 1. Resize the browser to a tablet width (~768px). 2. Observe layout. | Layout adapts cleanly; nav and content are usable with no overlapping/clipped elements. |
| GLB-050 | Responsive layout on desktop viewport | P2 | Logged in as Admin | 1. View the app at desktop width (≥1280px). | Full sidebar and content are shown with correct spacing and no layout defects. |
| GLB-051 | Keyboard-only navigation and focus | P1 | On login page | 1. Using only Tab/Shift+Tab/Enter, move through username, password, and Login. 2. Submit with Enter. | Focus order is logical, focus indicators are visible, and the form can be submitted via keyboard. |
| GLB-052 | Accessibility — labels and alt text | P2 | Logged in as Admin | 1. Inspect form fields and images on key pages with an accessibility tool. | Inputs have associated labels and images have alt text / ARIA attributes; no critical accessibility violations. |
| GLB-053 | Page load performance | P2 | Logged in as Admin | 1. Measure load time of the Dashboard and a data-heavy page (e.g. Admin Users). | Pages load within an acceptable threshold (e.g. under ~3–5 seconds on a normal connection). |
| GLB-054 | Broken-link / asset check | P2 | Logged in as Admin | 1. Crawl primary pages and check links and static assets for HTTP errors. | No broken links or 404/500 responses for navigable links and required assets. |
| GLB-055 | Consistent header/footer and branding | P2 | Logged in as Admin | 1. Visit several modules and observe the header, footer, and branding. | Header (top bar), footer, and OrangeHRM branding are consistent across pages; copyright/footer text is present. |
| GLB-056 | Language / branding on login page | P2 | On login page | 1. Open the login page. | Branding (logo), demo-credentials banner, and labels render correctly with consistent language; no missing text or placeholder keys. |
