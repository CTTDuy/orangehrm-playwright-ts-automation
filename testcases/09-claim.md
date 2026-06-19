# Claim Module — Test Cases

Scope: Functional test cases for the OrangeHRM Claim module covering Submit Claim, Assign Claim, My Claims, Employee Claims search and workflow, claim approval lifecycle, and Configuration (Events & Expense Types CRUD). Target: https://opensource-demo.orangehrmlive.com (Admin/admin123).

## Submit Claim

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| CLM-001 | Open Submit Claim form | P1 | Logged in; at least one Event and Currency configured | 1. Navigate to Claim > Submit Claim. | Submit Claim form displays with Event (dropdown), Currency (dropdown), Remarks (textarea), Cancel and Create buttons. |
| CLM-002 | Required field validation on create claim | P0 | On Submit Claim form | 1. Leave Event and Currency empty. 2. Click Create. | "Required" validation messages appear under Event and Currency; claim is not created. |
| CLM-003 | Create claim with valid Event and Currency | P0 | On Submit Claim form | 1. Select an Event. 2. Select a Currency. 3. Enter Remarks text. 4. Click Create. | Claim is created; page navigates to claim details with a Reference Id, status Initiated, and the Add Expense section visible. |
| CLM-004 | Create claim without Remarks (optional) | P1 | On Submit Claim form | 1. Select Event and Currency. 2. Leave Remarks blank. 3. Click Create. | Claim is created successfully; Remarks is optional and not required. |
| CLM-005 | Event dropdown lists only active events | P2 | At least one inactive event configured | 1. Open Event dropdown on Submit Claim. | Only active/enabled events appear in the list; inactive events are excluded. |
| CLM-006 | Add single expense to claim | P0 | Claim created (Initiated) | 1. In Add Expense, select Expense Type. 2. Enter Date. 3. Enter Amount (e.g. 50.00). 4. Click Add. | Expense is added to the expense table; total/amount reflects the entry. |
| CLM-007 | Add multiple expenses to one claim | P1 | Claim created (Initiated) | 1. Add first expense (Type A, Amount 50). 2. Add second expense (Type B, Amount 75). 3. Add third expense (Type C, Amount 25). | All three expenses appear in the table; total amount sums to 150. |
| CLM-008 | Expense required field validation | P0 | On Add Expense form | 1. Leave Expense Type, Date and Amount empty. 2. Click Add. | "Required" validation messages appear; expense is not added. |
| CLM-009 | Expense amount rejects negative value | P0 | On Add Expense form | 1. Select Expense Type and Date. 2. Enter Amount -50. 3. Click Add. | Validation error appears (negative not allowed / should be a positive number); expense is not added. |
| CLM-010 | Expense amount rejects non-numeric value | P0 | On Add Expense form | 1. Select Expense Type and Date. 2. Enter Amount "abc". 3. Click Add. | Validation error "Should be a number" appears; expense is not added. |
| CLM-011 | Expense amount accepts decimals | P1 | On Add Expense form | 1. Enter Amount 99.99 with valid Type and Date. 2. Click Add. | Expense added with amount displayed as 99.99. |
| CLM-012 | Edit an existing expense | P1 | Claim has at least one expense | 1. Click edit on an expense row. 2. Change Amount. 3. Save. | Expense row updates with new amount; total recalculates. |
| CLM-013 | Delete an expense | P1 | Claim has at least one expense | 1. Select an expense row checkbox. 2. Click Delete and confirm. | Expense is removed; total recalculates accordingly. |
| CLM-014 | Upload valid attachment | P1 | Claim created (Initiated) | 1. In Attachments, choose a valid file (e.g. PDF/PNG under size limit). 2. Add comment. 3. Click Upload/Add. | Attachment appears in the attachment list with file name, size, and date. |
| CLM-015 | Reject oversized / invalid attachment | P2 | Claim created (Initiated) | 1. Choose a file exceeding the allowed size limit. 2. Attempt to upload. | Error message indicates the attachment is too large / not allowed; file is not uploaded. |
| CLM-016 | Submit a claim with expenses | P0 | Claim has at least one expense | 1. Open the claim. 2. Click Submit. 3. Confirm. | Success toast appears; claim status changes from Initiated to Submitted. |
| CLM-017 | Cancel a claim from details | P1 | Claim in Initiated/Submitted state | 1. Open the claim. 2. Click Cancel. 3. Confirm. | Success toast appears; claim status changes to Cancelled. |
| CLM-018 | Currency persists on claim | P2 | Claim created with a specific currency | 1. Add an expense and view amount/total. | Amount and totals display in the currency selected at claim creation. |

## Assign Claim (Admin)

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| CLM-019 | Open Assign Claim form | P1 | Logged in as Admin | 1. Navigate to Claim > Assign Claim. | Form displays Employee Name (typeahead), Event, Currency, Remarks, Cancel and Assign/Create buttons. |
| CLM-020 | Assign claim to a valid employee | P0 | On Assign Claim form | 1. Type and select an existing employee. 2. Select Event and Currency. 3. Enter Remarks. 4. Click Assign. | Claim is created and assigned to the selected employee; navigates to claim details with a Reference Id and status Initiated. |
| CLM-021 | Assign Claim required field validation | P0 | On Assign Claim form | 1. Leave Employee Name, Event, Currency empty. 2. Click Assign. | "Required" validation messages appear under each empty field; claim not assigned. |
| CLM-022 | Assign Claim rejects invalid employee | P1 | On Assign Claim form | 1. Type a non-existent employee name without selecting from typeahead. 2. Click Assign. | "Invalid" validation message appears on Employee Name; claim not assigned. |
| CLM-023 | Add expenses to an assigned claim | P1 | Assigned claim created (Initiated) | 1. Open the assigned claim. 2. Add an expense with valid Type, Date, Amount. | Expense added to the assigned claim successfully. |

## My Claims

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| CLM-024 | View My Claims list | P1 | User has submitted/created claims | 1. Navigate to Claim > My Claims. | List displays the logged-in user's own claims with Reference Id, Event, Description, Currency, Submitted Date, Status, Amount, Actions. |
| CLM-025 | My Claims reflects new claim | P1 | Just submitted a claim | 1. Submit a claim. 2. Open My Claims. | The newly submitted claim appears with status Submitted. |
| CLM-026 | View details from My Claims | P1 | At least one own claim exists | 1. In My Claims, click View Details on a row. | Claim detail page opens showing expenses, attachments, and status of that claim. |
| CLM-027 | My Claims shows only own claims | P2 | Multiple employees have claims | 1. Open My Claims as a specific user. | Only claims belonging to the logged-in user are listed; other employees' claims are not shown. |

## Employee Claims — Search & View

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| CLM-028 | Open Employee Claims list | P1 | Logged in as Admin | 1. Navigate to Claim > Employee Claims (/web/index.php/claim/viewAssignClaim). | Search panel (Employee Name, Reference Id, Event Name, Status, From Date, To Date, Include) and results table display. |
| CLM-029 | Search by Employee Name | P0 | Claims exist for a known employee | 1. Enter an employee name. 2. Click Search. | Only claims for that employee are listed in the results table. |
| CLM-030 | Search by Reference Id | P0 | A known Reference Id exists | 1. Enter a valid Reference Id. 2. Click Search. | Exactly the matching claim is shown. |
| CLM-031 | Search by Event Name | P1 | Claims exist for an event | 1. Select an Event Name. 2. Click Search. | Only claims tied to that event are listed. |
| CLM-032 | Search by Status | P1 | Claims of various statuses exist | 1. Select a Status (e.g. Submitted). 2. Click Search. | Only claims with that status are listed. |
| CLM-033 | Search by date range (From/To Date) | P1 | Claims with known submitted dates exist | 1. Enter From Date and To Date covering a period. 2. Click Search. | Only claims with submitted dates within the range are listed. |
| CLM-034 | Search using Include filter | P2 | Active and terminated employees have claims | 1. Set Include to "Current and Past Employees". 2. Search. | Results include claims from both active and terminated employees per the Include option. |
| CLM-035 | Combined multi-filter search | P1 | Matching claims exist | 1. Enter Employee Name + Status + date range. 2. Click Search. | Only claims matching all selected criteria are listed. |
| CLM-036 | Reset clears all filters | P1 | Filters entered | 1. Enter several filter values. 2. Click Reset. | All filter fields clear to defaults; full unfiltered result set returns. |
| CLM-037 | Search with no matches | P2 | On Employee Claims | 1. Enter a Reference Id that does not exist. 2. Click Search. | "No Records Found" message displays; table is empty. |
| CLM-038 | View Details from Employee Claims | P1 | At least one claim row exists | 1. Click View Details (or row action) on a claim. | Claim detail page opens with expenses, attachments, status, and available action buttons. |

## Claim Approval Workflow

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| CLM-039 | Approve a submitted claim | P0 | A claim in Submitted status | 1. Open the submitted claim from Employee Claims. 2. Click Approve. 3. Confirm. | Success toast; claim status changes from Submitted to Approved. |
| CLM-040 | Reject a submitted claim | P0 | A claim in Submitted status | 1. Open the submitted claim. 2. Click Reject. 3. Confirm. | Success toast; claim status changes to Rejected. |
| CLM-041 | Pay an approved claim | P0 | A claim in Approved status | 1. Open the approved claim. 2. Click Pay. 3. Confirm. | Success toast; claim status changes from Approved to Paid. |
| CLM-042 | Cancel a claim | P1 | A claim in Initiated/Submitted status | 1. Open the claim. 2. Click Cancel. 3. Confirm. | Success toast; claim status changes to Cancelled. |
| CLM-043 | No Approve action on Initiated claim | P1 | A claim in Initiated status | 1. Open an Initiated (not yet submitted) claim. | Approve/Reject/Pay actions are not available; only Submit/Cancel are offered. |
| CLM-044 | No Pay action before approval | P1 | A claim in Submitted status | 1. Open the submitted claim. | Pay action is unavailable until the claim is Approved. |
| CLM-045 | Terminal status has no further actions | P2 | A claim in Paid/Rejected/Cancelled status | 1. Open a Paid (or Rejected/Cancelled) claim. | No workflow action buttons (Approve/Reject/Pay/Cancel) are available; status is final. |
| CLM-046 | Expenses read-only after submission | P2 | A claim in Approved status | 1. Open the approved claim. 2. Attempt to add/edit an expense. | Expense add/edit controls are disabled or absent; expenses cannot be modified. |

## Configuration — Events CRUD

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| CLM-047 | Add a new Event | P0 | Logged in as Admin; Claim > Configuration > Events | 1. Click Add. 2. Enter unique Event Name and Description. 3. Set status active. 4. Click Save. | Success toast; new event appears in the Events list. |
| CLM-048 | Event name required validation | P0 | On Add Event form | 1. Leave Event Name empty. 2. Click Save. | "Required" validation message appears under Event Name; event not saved. |
| CLM-049 | Reject duplicate Event name | P0 | An event with a given name exists | 1. Add a new event using the same name. 2. Click Save. | "Already exists" validation message appears; duplicate event not created. |
| CLM-050 | Edit an existing Event | P1 | At least one event exists | 1. Click edit on an event. 2. Change Description and toggle status. 3. Save. | Success toast; updated values reflected in the Events list. |
| CLM-051 | Delete an Event | P1 | At least one deletable event exists | 1. Select an event checkbox. 2. Click Delete and confirm. | Success toast; event removed from the list. |
| CLM-052 | Search Events by name | P2 | Multiple events exist | 1. Enter a name in the Events search. 2. Search. | Only matching event(s) listed. |

## Configuration — Expense Types CRUD

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| CLM-053 | Add a new Expense Type | P0 | Claim > Configuration > Expense Types | 1. Click Add. 2. Enter unique Name and Description. 3. Set active. 4. Click Save. | Success toast; new expense type appears in the list. |
| CLM-054 | Expense Type name required validation | P0 | On Add Expense Type form | 1. Leave Name empty. 2. Click Save. | "Required" validation message appears; not saved. |
| CLM-055 | Reject duplicate Expense Type name | P0 | An expense type with a given name exists | 1. Add a new expense type with the same name. 2. Click Save. | "Already exists" validation message appears; duplicate not created. |
| CLM-056 | Edit an Expense Type | P1 | At least one expense type exists | 1. Click edit on a row. 2. Change Description and status. 3. Save. | Success toast; updated values reflected in the list. |
| CLM-057 | Delete an Expense Type | P1 | At least one deletable expense type exists | 1. Select a row checkbox. 2. Click Delete and confirm. | Success toast; expense type removed. |
| CLM-058 | Inactive Expense Type hidden in claim | P2 | An expense type set to inactive | 1. Open Add Expense on a claim. 2. Open Expense Type dropdown. | The inactive expense type does not appear in the selectable list. |
