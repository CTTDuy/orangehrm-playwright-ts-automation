# Performance Module — Test Cases

Scope: Functional test cases for the OrangeHRM Performance module (https://opensource-demo.orangehrmlive.com, Admin/admin123) covering Configure (KPIs CRUD + validation), Manage Reviews search/filters, Add Review, evaluate/complete review workflow and status transitions, My Trackers (add/edit/delete + log entries), and Employee Trackers permissions.

## Configure — KPIs CRUD & Validation

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PRF-001 | Navigate to KPI configuration page | P1 | Logged in as Admin | 1. Open Performance module. 2. Click Configure tab. 3. Select KPIs. | KPIs list page loads showing existing KPIs with columns Key Performance Indicator, Job Title, and Actions; Add button visible. |
| PRF-002 | Add a new KPI with valid data | P0 | On Configure > KPIs page | 1. Click Add. 2. Enter Key Performance Indicator name. 3. Select a Job Title. 4. Set Min Rating (e.g. 1) and Max Rating (e.g. 5). 5. Click Save. | KPI is saved, success toast shown, and the new KPI appears in the KPI list under the selected Job Title. |
| PRF-003 | Add a KPI marked as default for the job title | P1 | On Add KPI form | 1. Click Add. 2. Enter KPI name and Job Title. 3. Set valid min/max ratings. 4. Tick the "Make this the default scale" checkbox. 5. Click Save. | KPI is saved and flagged as the default scale for that Job Title. |
| PRF-004 | Required field validation on Add KPI | P0 | On Add KPI form | 1. Click Add. 2. Leave Key Performance Indicator and Job Title empty. 3. Click Save. | "Required" validation messages appear under the empty mandatory fields; KPI is not saved. |
| PRF-005 | Min rating greater than max rating is rejected | P0 | On Add KPI form | 1. Click Add. 2. Enter KPI name and Job Title. 3. Set Min Rating = 5 and Max Rating = 1. 4. Click Save. | A validation error is shown indicating min rating must be less than/not greater than max rating; KPI is not saved. |
| PRF-006 | Min rating equal to max rating is rejected | P1 | On Add KPI form | 1. Click Add. 2. Enter KPI name and Job Title. 3. Set Min Rating = 3 and Max Rating = 3. 4. Click Save. | Validation error shown; KPI with equal min/max is not saved. |
| PRF-007 | Rating fields accept only numeric values | P1 | On Add KPI form | 1. Click Add. 2. Attempt to enter non-numeric text (e.g. "abc") in Min/Max Rating fields. 3. Observe field behaviour. | Rating fields reject non-numeric input or show a validation error; only numbers are accepted. |
| PRF-008 | Cancel Add KPI discards entry | P2 | On Add KPI form | 1. Click Add. 2. Enter KPI name and Job Title. 3. Click Cancel. | Form closes, returns to KPI list, and no new KPI is created. |
| PRF-009 | Edit an existing KPI | P1 | At least one KPI exists | 1. On KPIs list click the edit (pencil) icon of a KPI. 2. Change the KPI name and/or ratings. 3. Click Save. | Changes are saved, success toast shown, and the updated values display in the list. |
| PRF-010 | Edit KPI applying invalid min>max still validated | P1 | Editing an existing KPI | 1. Open a KPI for edit. 2. Set Min Rating greater than Max Rating. 3. Click Save. | Validation error shown; invalid changes are not persisted. |
| PRF-011 | Delete a single KPI via row action | P1 | At least one KPI exists | 1. Click the delete (trash) icon on a KPI row. 2. Confirm in the "Are you sure?" dialog by clicking Yes, Delete. | KPI is removed from the list and a success toast is shown. |
| PRF-012 | Bulk delete KPIs via checkbox selection | P2 | Multiple KPIs exist | 1. Tick checkboxes for two or more KPIs. 2. Click the Delete Selected button. 3. Confirm deletion. | Selected KPIs are removed from the list and success confirmation appears. |
| PRF-013 | Cancel delete keeps the KPI | P2 | At least one KPI exists | 1. Click delete on a KPI. 2. In the confirmation dialog click No, Cancel. | Dialog closes and the KPI remains in the list unchanged. |
| PRF-014 | Duplicate KPI name for same job title handling | P2 | A KPI already exists for a job title | 1. Add a new KPI using the same name and Job Title as an existing one. 2. Click Save. | System either rejects the duplicate with a validation message or saves per defined behaviour without data corruption (record handled consistently). |

## Configure — Review Cycles / Trackers Configuration

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PRF-015 | Access Review Cycles / Trackers configuration | P1 | On Configure tab | 1. Open Performance > Configure. 2. Select Trackers (configuration). | Configuration page loads displaying current review/tracker configuration options. |
| PRF-016 | Save a valid tracker configuration | P2 | On Trackers configuration page | 1. Edit an available configuration field. 2. Click Save. | Configuration is saved and a success message is displayed. |

## Manage Reviews — Search & Filters

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PRF-017 | Load Manage Reviews / Employee Reviews search | P0 | Logged in as Admin | 1. Open Performance module. 2. Click Manage Reviews. 3. Open Employee Reviews. | Search panel shows fields Employee Name, Job Title, Sub Unit, Include, Review Status, From Date, To Date, with Search and Reset buttons; results table has columns Employee, Job Title, Sub Unit, Review Period, Due Date, Review Status, Actions. |
| PRF-018 | Search reviews by Employee Name | P0 | Reviews exist | 1. Type a valid employee name in Employee Name (use autocomplete). 2. Select the suggestion. 3. Click Search. | Results table lists only reviews for the selected employee. |
| PRF-019 | Employee Name autocomplete invalid value | P1 | On search panel | 1. Type a non-existent name in Employee Name. 2. Click Search. | "Invalid" message appears under the field; no results are returned. |
| PRF-020 | Search reviews by Job Title | P1 | Reviews with various job titles exist | 1. Select a Job Title from the dropdown. 2. Click Search. | Results show only reviews whose Job Title matches the selected value. |
| PRF-021 | Search reviews by Sub Unit | P1 | Reviews across sub units exist | 1. Select a Sub Unit from the dropdown. 2. Click Search. | Results show only reviews belonging to the selected sub unit. |
| PRF-022 | Search reviews by Review Status | P1 | Reviews in multiple statuses exist | 1. Select a Review Status (e.g. Activated, In Progress, Completed). 2. Click Search. | Results show only reviews matching the selected status. |
| PRF-023 | Search reviews using the Include filter | P2 | Reviews exist for active and past employees | 1. Set Include to "Current and Past Employees". 2. Click Search. | Results include reviews for both current and terminated employees per the selected option. |
| PRF-024 | Search reviews by date range (From/To Date) | P1 | Reviews with due dates exist | 1. Set From Date and To Date around a known due date. 2. Click Search. | Results show only reviews whose due date falls within the specified range. |
| PRF-025 | From Date later than To Date validation | P1 | On search panel | 1. Set From Date later than To Date. 2. Click Search. | A validation error is shown indicating From Date should be before To Date; search is not executed. |
| PRF-026 | Combined multi-filter search | P2 | Reviews exist | 1. Select a Job Title and a Review Status together. 2. Click Search. | Results match all applied criteria simultaneously (AND logic). |
| PRF-027 | Reset clears all search filters | P1 | Filters applied | 1. Apply several filters and Search. 2. Click Reset. | All fields are cleared to defaults and the results list returns to its unfiltered state. |
| PRF-028 | Search with no matching records | P2 | On search panel | 1. Apply a filter combination that matches no review. 2. Click Search. | "No Records Found" message is displayed in the results table. |

## Manage Reviews — Add Review

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PRF-029 | Add a new performance review with valid data | P0 | On Manage Reviews page | 1. Click Add. 2. Select Employee Name. 3. Select Supervisor/Reviewer. 4. Set Review Period (start/end). 5. Set Due Date. 6. Click Save. | Review is created, success toast shown, and it appears in the reviews list with status Activated. |
| PRF-030 | Required field validation on Add Review | P0 | On Add Review form | 1. Click Add. 2. Leave Employee and Reviewer empty. 3. Click Save. | "Required" validation messages appear on the mandatory fields; review is not created. |
| PRF-031 | Add Review with past due date | P2 | On Add Review form | 1. Click Add. 2. Fill employee/reviewer/period. 3. Set Due Date in the past. 4. Click Save. | System accepts or rejects per defined rules consistently; no crash, and outcome is reflected with appropriate message. |
| PRF-032 | Reviewer autocomplete invalid value | P1 | On Add Review form | 1. Type a non-existent name in the Reviewer field. 2. Attempt to Save. | "Invalid" message shown under Reviewer; review not created. |
| PRF-033 | Cancel Add Review discards entry | P2 | On Add Review form | 1. Click Add and fill some fields. 2. Click Cancel. | Returns to reviews list; no review is created. |
| PRF-034 | Review period end date before start date validation | P1 | On Add Review form | 1. Set Review Period start later than end. 2. Click Save. | Validation error shown; review is not saved. |

## Manage Reviews — Evaluate / Complete Workflow

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PRF-035 | Open evaluate review screen | P0 | A review with status Activated/In Progress exists | 1. Locate a review in the list. 2. Click the Evaluate (pencil) action in the Actions column. | Evaluate Performance Review page opens showing employee info, the list of KPIs to rate, and rating inputs/comments. |
| PRF-036 | Rate KPIs within allowed scale and save | P0 | On evaluate review screen | 1. Enter a rating for each KPI within its min/max scale. 2. Add optional comments. 3. Click Save. | Ratings are saved, success toast shown, and review status moves to In Progress. |
| PRF-037 | Rating outside allowed min/max is rejected | P0 | On evaluate review screen | 1. Enter a rating above the KPI max (or below min). 2. Click Save. | A validation error is shown for the out-of-range rating; ratings are not saved. |
| PRF-038 | Complete a review with all KPIs rated | P0 | On evaluate review with all KPIs rated | 1. Rate all KPIs. 2. Enter final comments. 3. Click Complete. | Review is finalized, status changes to Completed, and it is no longer editable for rating. |
| PRF-039 | Completing review without rating required KPIs blocked | P1 | On evaluate review with KPIs unrated | 1. Leave one or more required KPIs unrated. 2. Click Complete. | Validation prevents completion and prompts to provide the missing ratings. |
| PRF-040 | Completed review is read-only | P1 | A Completed review exists | 1. Open a review with status Completed. | Ratings and fields are displayed read-only; no editable inputs/Save for re-rating are available. |
| PRF-041 | Review status transition Activated → In Progress → Completed | P1 | A new review exists | 1. Confirm new review shows Activated. 2. Evaluate and save partial ratings (In Progress). 3. Complete the review. | Status correctly transitions through Activated, In Progress, then Completed, and is reflected in the search results Review Status column. |
| PRF-042 | Delete a review | P2 | At least one review exists | 1. Select a review via checkbox or row delete action. 2. Confirm deletion. | Review is removed from the list and a success message is shown. |

## My Trackers — CRUD & Log Entries

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PRF-043 | View My Trackers list | P1 | Logged in user has performance trackers | 1. Open Performance module. 2. Click My Trackers. | My Trackers page lists the logged-in user's trackers with details and an Add button. |
| PRF-044 | Add a new tracker | P0 | On My Trackers page (with add permission) | 1. Click Add. 2. Enter Tracker Name. 3. Select Reviewer/Employee as required. 4. Click Save. | Tracker is created, success toast shown, and it appears in the My Trackers list. |
| PRF-045 | Required field validation on Add Tracker | P1 | On Add Tracker form | 1. Click Add. 2. Leave mandatory fields empty. 3. Click Save. | "Required" validation messages appear; tracker is not created. |
| PRF-046 | Add a positive log entry to a tracker | P0 | A tracker exists | 1. Open a tracker. 2. Click Add Log. 3. Enter log title and comment. 4. Select Positive. 5. Click Save. | Positive log entry is added and shown in the tracker log with a positive indicator. |
| PRF-047 | Add a negative log entry to a tracker | P1 | A tracker exists | 1. Open a tracker. 2. Click Add Log. 3. Enter details. 4. Select Negative. 5. Click Save. | Negative log entry is added and shown with a negative indicator. |
| PRF-048 | Add a neutral log entry to a tracker | P1 | A tracker exists | 1. Open a tracker. 2. Click Add Log. 3. Enter details. 4. Select Neutral. 5. Click Save. | Neutral log entry is added and shown with a neutral indicator. |
| PRF-049 | Log entry required field validation | P2 | On Add Log form | 1. Click Add Log. 2. Leave the log name empty. 3. Click Save. | "Required" validation message shown; log entry not created. |
| PRF-050 | Edit an existing tracker | P1 | A tracker exists | 1. Click edit on a tracker. 2. Change the tracker name. 3. Click Save. | Updated name is saved and reflected in the list. |
| PRF-051 | Edit an existing log entry | P2 | A log entry exists | 1. Open a tracker. 2. Edit a log entry's comment. 3. Click Save. | Edited log entry is updated in the log list. |
| PRF-052 | Delete a log entry | P2 | A log entry exists | 1. Open a tracker. 2. Click delete on a log entry. 3. Confirm. | Log entry is removed from the tracker. |
| PRF-053 | Delete a tracker | P1 | A tracker exists | 1. Click delete on a tracker. 2. Confirm in the dialog. | Tracker is removed from the My Trackers list and a success message is shown. |

## Employee Trackers — Permissions

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PRF-054 | View Employee Trackers list as Admin/Supervisor | P1 | Logged in as Admin or supervisor | 1. Open Performance module. 2. Click Employee Trackers. | Employee Trackers page lists trackers of subordinate/other employees the user is allowed to view. |
| PRF-055 | Search Employee Trackers by employee | P2 | Employee trackers exist | 1. On Employee Trackers enter an employee name. 2. Click Search. | Results show only trackers for the selected employee. |
| PRF-056 | Reviewer can add log entry to assigned employee tracker | P1 | User is reviewer of an employee tracker | 1. Open an assigned employee's tracker. 2. Add a log entry. 3. Save. | Log entry is added successfully to that employee's tracker. |
| PRF-057 | ESS user cannot access other employees' trackers | P0 | Logged in as ESS-only user | 1. Log in as a non-supervisor ESS user. 2. Attempt to open Employee Trackers or another employee's tracker via URL. | Access is restricted; only My Trackers is available and unauthorized access is blocked or returns no data. |
| PRF-058 | Tracker visibility limited to permitted employees | P1 | Supervisor with limited subordinates | 1. Log in as a supervisor. 2. Open Employee Trackers. | Only trackers of employees the supervisor is authorized to view are listed; others are not shown. |
