# Admin Module — Test Cases

Scope: Functional test cases for the OrangeHRM Admin module (User Management, Job, Organization, Qualifications, Nationalities, Corporate Branding, Configuration) on https://opensource-demo.orangehrmlive.com (Admin/admin123).

## User Management

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| ADM-001 | Open System Users page | P0 | Logged in as Admin | 1. Click Admin in top menu. 2. Confirm User Management > Users is shown. | System Users page loads at /admin/viewSystemUsers with search fields (Username, User Role, Employee Name, Status), Add/Search/Reset buttons, and a results table. |
| ADM-002 | Add user with Admin role | P0 | On System Users page | 1. Click Add. 2. Set User Role = Admin. 3. Type employee name and pick from autocomplete. 4. Set Status = Enabled. 5. Enter a unique Username. 6. Enter matching Password and Confirm Password. 7. Click Save. | User is created, success toast appears, and the new user shows in the list with role Admin. |
| ADM-003 | Add user with ESS role | P0 | On System Users page | 1. Click Add. 2. Set User Role = ESS. 3. Pick an employee from autocomplete. 4. Status = Enabled. 5. Enter unique Username, matching passwords. 6. Click Save. | User is created with role ESS and appears in the list. |
| ADM-004 | Add user — all required fields empty | P0 | On Add User form | 1. Click Add. 2. Leave all fields blank. 3. Click Save. | "Required" validation messages appear under User Role, Employee Name, Username, Password and Confirm Password; user is not saved. |
| ADM-005 | Add user — missing Username only | P1 | On Add User form | 1. Fill all fields except Username. 2. Click Save. | "Required" message under Username; form is not submitted. |
| ADM-006 | Add user — duplicate username | P0 | A user "Admin" already exists | 1. Click Add. 2. Fill all fields, set Username = Admin. 3. Click Save. | "Already exists" validation message under Username; no duplicate is created. |
| ADM-007 | Password too short | P1 | On Add User form | 1. Fill form, enter Password shorter than 7 characters. 2. Click Save. | Validation message indicating the password does not meet minimum length; user not saved. |
| ADM-008 | Password strength rule | P1 | On Add User form | 1. Enter a weak password (e.g. all lowercase). 2. Observe strength meter / hint. | Password strength feedback is shown; weak passwords that fail policy are rejected on Save. |
| ADM-009 | Confirm password mismatch | P0 | On Add User form | 1. Fill form. 2. Enter Password and a different Confirm Password. 3. Click Save. | "Passwords do not match" message under Confirm Password; user not saved. |
| ADM-010 | Employee Name autocomplete | P1 | On Add User form | 1. Type 2-3 letters of an existing employee in Employee Name. 2. Wait for suggestions. | Matching employee suggestions appear; selecting one fills the field. |
| ADM-011 | Employee Name — invalid entry | P1 | On Add User form | 1. Type a non-existent employee name without selecting a suggestion. 2. Click Save. | "Invalid" message under Employee Name; user not saved. |
| ADM-012 | Cancel Add user | P2 | On Add User form | 1. Fill some fields. 2. Click Cancel. | Form closes, returns to user list, no user created. |
| ADM-013 | Add user with Status Disabled | P1 | On System Users page | 1. Click Add. 2. Fill all fields, set Status = Disabled. 3. Save. | User created with Status Disabled shown in the list. |
| ADM-014 | Search by Username | P0 | Users exist | 1. Enter an existing username in Username field. 2. Click Search. | Table shows only rows matching that username. |
| ADM-015 | Search by User Role | P1 | Users exist | 1. Select User Role = Admin. 2. Click Search. | Only users with role Admin are listed. |
| ADM-016 | Search by Employee Name | P1 | Users linked to employees | 1. Type/select an Employee Name. 2. Click Search. | Only users for that employee are listed. |
| ADM-017 | Search by Status | P1 | Users with mixed statuses | 1. Select Status = Enabled. 2. Click Search. | Only Enabled users are listed. |
| ADM-018 | Search with combined filters | P1 | Users exist | 1. Set Username + User Role + Status. 2. Click Search. | Results match all selected filters together. |
| ADM-019 | Search — no results | P2 | On System Users page | 1. Enter a username that does not exist. 2. Click Search. | "No Records Found" message; table is empty. |
| ADM-020 | Reset search filters | P1 | After running a search | 1. Apply any filters and search. 2. Click Reset. | All filters clear and the full user list is shown again. |
| ADM-021 | Edit existing user | P0 | At least one user exists | 1. Click the edit (pencil) icon on a user row. 2. Change User Role and Status. 3. Save. | Changes are saved, success toast appears, and the row reflects the updates. |
| ADM-022 | Edit user — change password | P1 | Editing a user | 1. Open a user for edit. 2. Enable "Change Password". 3. Enter matching new passwords. 4. Save. | Password is updated; success message shown. |
| ADM-023 | Delete single user with confirmation | P0 | At least one deletable user exists | 1. Click the delete (trash) icon on a user row. 2. In the confirmation dialog click Yes, Delete. | User is removed from the list; success toast appears. |
| ADM-024 | Cancel delete | P1 | On user list | 1. Click delete icon. 2. In the dialog click Cancel / No. | Dialog closes; user is NOT deleted. |
| ADM-025 | Bulk delete users | P0 | Multiple users exist | 1. Select the header checkbox or several row checkboxes. 2. Click the Delete Selected button. 3. Confirm in the dialog. | All selected users are deleted; success toast appears. |
| ADM-026 | Pagination of user list | P2 | More users than one page | 1. Scroll to the pager below the table. 2. Click Next / page 2. | Next page of users loads; record count and pager update correctly. |
| ADM-027 | Sort users by Username | P2 | Users exist | 1. Click the Username column header. 2. Click again. | List sorts ascending, then descending by username. |
| ADM-028 | Record count display | P2 | Users exist | 1. Observe the "(N) Record(s) Found" label above the table. | Count matches the number of rows returned by the current search. |

## Job

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| ADM-029 | Open Job Titles | P1 | On Admin module | 1. Hover Job in sub-menu. 2. Click Job Titles. | Job Titles list page loads with Add and a results table. |
| ADM-030 | Add Job Title | P0 | On Job Titles page | 1. Click Add. 2. Enter a Job Title name. 3. Save. | Job title is created and appears in the list. |
| ADM-031 | Add Job Title — empty name | P1 | On Add Job Title form | 1. Click Add. 2. Leave Job Title blank. 3. Save. | "Required" message under Job Title; not saved. |
| ADM-032 | Edit Job Title | P1 | A job title exists | 1. Click edit on a job title. 2. Change the name. 3. Save. | Job title is updated in the list. |
| ADM-033 | Delete Job Title | P1 | A job title exists | 1. Click delete on a job title. 2. Confirm. | Job title removed from list. |
| ADM-034 | Add Pay Grade | P1 | On Job > Pay Grades | 1. Open Pay Grades. 2. Click Add. 3. Enter name and Save. | Pay grade created and listed. |
| ADM-035 | Add Employment Status | P1 | On Job > Employment Status | 1. Open Employment Status. 2. Click Add. 3. Enter name and Save. | Employment status created and listed. |
| ADM-036 | Add Job Category | P2 | On Job > Job Categories | 1. Open Job Categories. 2. Click Add. 3. Enter name and Save. | Job category created and listed. |
| ADM-037 | Add Work Shift | P1 | On Job > Work Shifts | 1. Open Work Shifts. 2. Click Add. 3. Enter shift name, hours, optional employees. 4. Save. | Work shift created and listed with its hours. |
| ADM-038 | Job sub-tabs smoke | P2 | On Admin module | 1. Visit each Job sub-page: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts. | Each page loads without error and shows its list and Add button. |

## Organization

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| ADM-039 | Open General Information | P1 | On Admin module | 1. Hover Organization. 2. Click General Information. | Company General Information page loads with editable fields. |
| ADM-040 | Edit General Information | P1 | On General Information page | 1. Click Edit. 2. Update Organization Name / address fields. 3. Save. | Changes saved; success toast shown. |
| ADM-041 | Add Location | P0 | On Organization > Locations | 1. Open Locations. 2. Click Add. 3. Fill Name, Country and required fields. 4. Save. | Location created and appears in the list. |
| ADM-042 | Add Location — missing required field | P1 | On Add Location form | 1. Click Add. 2. Leave Name/Country blank. 3. Save. | "Required" messages on the empty mandatory fields; not saved. |
| ADM-043 | Delete Location | P1 | A location exists | 1. Click delete on a location. 2. Confirm. | Location removed from list. |
| ADM-044 | View Organization Structure | P2 | On Organization > Structure | 1. Open Structure. | Structure tree/hierarchy loads with edit controls. |

## Qualifications

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| ADM-045 | Add Skill | P1 | On Qualifications > Skills | 1. Open Skills. 2. Click Add. 3. Enter Name. 4. Save. | Skill created and listed. |
| ADM-046 | Add Skill — empty name | P1 | On Add Skill form | 1. Click Add. 2. Leave Name blank. 3. Save. | "Required" message under Name; not saved. |
| ADM-047 | Edit Skill | P2 | A skill exists | 1. Click edit on a skill. 2. Change the name. 3. Save. | Skill updated in list. |
| ADM-048 | Delete Skill | P1 | A skill exists | 1. Click delete on a skill. 2. Confirm. | Skill removed from list. |
| ADM-049 | Add Education | P2 | On Qualifications > Education | 1. Open Education. 2. Click Add. 3. Enter level. 4. Save. | Education level created and listed. |
| ADM-050 | Add License | P2 | On Qualifications > Licenses | 1. Open Licenses. 2. Click Add. 3. Enter name. 4. Save. | License created and listed. |
| ADM-051 | Add Language | P2 | On Qualifications > Languages | 1. Open Languages. 2. Click Add. 3. Enter name. 4. Save. | Language created and listed. |
| ADM-052 | Add Membership | P2 | On Qualifications > Memberships | 1. Open Memberships. 2. Click Add. 3. Enter name. 4. Save. | Membership created and listed. |
| ADM-053 | Qualifications sub-tabs smoke | P2 | On Admin module | 1. Visit Skills, Education, Licenses, Languages, Memberships. | Each page loads with its list and Add button. |

## Nationalities

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| ADM-054 | Add Nationality | P1 | On Nationalities page | 1. Click Add. 2. Enter Nationality Name. 3. Save. | Nationality created and listed. |
| ADM-055 | Add Nationality — empty name | P1 | On Add Nationality form | 1. Click Add. 2. Leave Name blank. 3. Save. | "Required" message under Name; not saved. |
| ADM-056 | Add Nationality — duplicate | P1 | A nationality exists | 1. Add a nationality with the same name as an existing one. 2. Save. | "Already exists" validation; no duplicate created. |
| ADM-057 | Delete Nationality | P1 | A nationality exists | 1. Click delete on a nationality. 2. Confirm. | Nationality removed from list. |

## Corporate Branding

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| ADM-058 | Open Corporate Branding | P2 | On Admin module | 1. Click Corporate Branding. | Branding page loads with theme color and logo/banner upload options. |
| ADM-059 | Change theme color | P2 | On Corporate Branding page | 1. Pick a primary/secondary color. 2. Save / Publish. | Theme color updates; success toast shown. |
| ADM-060 | Upload invalid logo file | P2 | On Corporate Branding page | 1. Attempt to upload an unsupported file type as logo. | Validation message about file type/size; upload rejected. |

## Configuration

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| ADM-061 | Open Email Configuration | P1 | On Admin module | 1. Hover Configuration. 2. Click Email Configuration. | Email Configuration page loads with mail-server fields. |
| ADM-062 | Save Email Configuration | P1 | On Email Configuration page | 1. Fill Sending Email / SMTP host / port. 2. Save. | Configuration saved; success toast shown. |
| ADM-063 | Email Configuration — invalid email | P1 | On Email Configuration page | 1. Enter a malformed sending email address. 2. Save. | "Expected format" / invalid validation message; not saved. |
| ADM-064 | Open Email Subscriptions | P2 | On Configuration | 1. Click Email Subscriptions. | Email Subscriptions list loads with notification subscription options. |
| ADM-065 | Edit Email Subscription | P2 | On Email Subscriptions page | 1. Click edit on a subscription. 2. Add/remove a subscriber. 3. Save. | Subscription updated; success toast shown. |
