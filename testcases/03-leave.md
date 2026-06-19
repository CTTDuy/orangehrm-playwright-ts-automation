# Leave Module — Test Cases

Scope: Functional test cases for the OrangeHRM Leave module (Apply, My Leave, Entitlements, Reports, Configure, Leave List, Assign Leave) on https://opensource-demo.orangehrmlive.com using demo credentials Admin/admin123.

## Apply Leave

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-001 | Apply leave with valid data and sufficient balance | P0 | Logged in as a user with an active leave entitlement and positive balance | 1. Open Leave > Apply.<br>2. Select a Leave Type that has available balance.<br>3. Set From Date and To Date to valid future working days within balance.<br>4. Enter Comments.<br>5. Click Apply. | Application is submitted; a success toast appears; the request shows in My Leave with status Pending Approval; balance reflects pending deduction. |
| LEV-002 | Apply leave shows available balance after selecting Leave Type | P1 | Logged in; entitlement exists | 1. Open Leave > Apply.<br>2. Select a Leave Type.<br>3. Set From and To Date. | The page displays the current leave balance for the selected type for the chosen period. |
| LEV-003 | Apply leave with insufficient balance | P0 | Logged in; leave type balance is lower than requested days | 1. Open Leave > Apply.<br>2. Select the low-balance Leave Type.<br>3. Set a date range exceeding the available balance.<br>4. Click Apply. | Application is blocked; a validation message indicates the balance is insufficient (e.g., "Balance ... will be negative"); request is not created. |
| LEV-004 | Apply leave with End Date before Start Date | P0 | Logged in | 1. Open Leave > Apply.<br>2. Select a Leave Type.<br>3. Set From Date later than To Date.<br>4. Click Apply. | Validation error "To date should be after from date" (or equivalent) is shown; application is not submitted. |
| LEV-005 | Apply leave with overlapping dates of an existing request | P1 | An existing pending/approved leave covers a date range | 1. Open Leave > Apply.<br>2. Select a Leave Type.<br>3. Set dates overlapping the existing leave.<br>4. Click Apply. | System rejects the overlap with a message indicating overlapping leave already exists; no duplicate request is created. |
| LEV-006 | Apply single-day leave (From Date = To Date) | P1 | Logged in; balance available | 1. Open Leave > Apply.<br>2. Select a Leave Type.<br>3. Set From Date equal to To Date.<br>4. Click Apply. | Single-day request submitted; partial-day options become available; request appears with Number of Days = 1.00 (or partial). |
| LEV-007 | Apply partial-day leave (Half Day) for a single day | P1 | Logged in; single date selected; balance available | 1. Open Leave > Apply.<br>2. Select Leave Type and a single date.<br>3. Choose Partial Days = Half Day.<br>4. Select Half Day Type (Morning/Afternoon).<br>5. Click Apply. | Request submitted with Number of Days = 0.50; status Pending Approval. |
| LEV-008 | Apply partial-day leave (Specify Time) | P2 | Logged in; single date; balance available | 1. Open Leave > Apply.<br>2. Select Leave Type and a single date.<br>3. Choose Partial Days = Specify Time.<br>4. Enter From Time and To Time.<br>5. Click Apply. | Request submitted with the specified duration; status Pending Approval. |
| LEV-009 | Apply multi-day leave with Half Day on Start/End | P2 | Logged in; date range spanning multiple days; balance available | 1. Open Leave > Apply.<br>2. Select Leave Type and a date range.<br>3. Choose Partial Days = Start Day Only (or All Days) Half Day.<br>4. Click Apply. | Request submitted; Number of Days reflects the half-day adjustment on the chosen day(s). |
| LEV-010 | Apply leave with no Leave Type selected | P1 | Logged in | 1. Open Leave > Apply.<br>2. Leave the Leave Type blank.<br>3. Set valid dates.<br>4. Click Apply. | "Required" validation appears under Leave Type; application is not submitted. |
| LEV-011 | Apply leave with missing dates | P1 | Logged in | 1. Open Leave > Apply.<br>2. Select a Leave Type.<br>3. Leave From Date and/or To Date empty.<br>4. Click Apply. | "Required" validation appears for the empty date field(s); application not submitted. |
| LEV-012 | Apply leave only on weekend (non-working days) | P2 | Work Week configured with weekend as non-working | 1. Open Leave > Apply.<br>2. Select a Leave Type.<br>3. Set From/To Date covering only weekend days.<br>4. Click Apply. | Number of Days excludes non-working days; if all selected days are non-working, system blocks or computes 0 days with an appropriate message. |
| LEV-013 | Apply leave spanning a configured Holiday | P2 | A Holiday is configured within the date range | 1. Open Leave > Apply.<br>2. Select a Leave Type.<br>3. Set a date range that includes a configured holiday.<br>4. Click Apply. | Number of Days excludes the holiday; submitted days count reflects the deduction. |
| LEV-014 | Cancel an own pending leave from My Leave | P1 | A pending leave request exists for the logged-in user | 1. Open Leave > My Leave.<br>2. Locate the pending request.<br>3. Click Cancel in Actions.<br>4. Confirm. | Request status changes to Cancelled; pending balance is restored. |
| LEV-015 | Add comment to an own leave request | P2 | A leave request exists | 1. Open Leave > My Leave.<br>2. Open the request's Comments action.<br>3. Enter a comment and save. | Comment is saved and visible in the comment history with author and timestamp. |

## Assign Leave

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-016 | Assign leave to an employee with sufficient balance | P0 | Logged in as Admin; target employee has an entitlement | 1. Open Leave > Assign Leave.<br>2. Type and select Employee Name.<br>3. Select Leave Type.<br>4. Set valid From/To dates.<br>5. Enter Comments.<br>6. Click Assign and confirm. | Leave is assigned; success toast appears; the entry appears in Leave List with status Scheduled (auto-approved) for that employee. |
| LEV-017 | Assign leave with insufficient balance | P0 | Admin; employee balance lower than requested | 1. Open Leave > Assign Leave.<br>2. Select employee and low-balance Leave Type.<br>3. Set a range exceeding balance.<br>4. Click Assign. | A confirmation/warning about negative balance is shown; admin must confirm to proceed or it is blocked per configuration. |
| LEV-018 | Assign leave with invalid employee name | P1 | Admin | 1. Open Leave > Assign Leave.<br>2. Type a name not in the directory.<br>3. Attempt to Assign. | "Invalid" validation appears under Employee Name; assignment not performed. |
| LEV-019 | Assign leave with End Date before Start Date | P1 | Admin | 1. Open Leave > Assign Leave.<br>2. Select employee and Leave Type.<br>3. Set From later than To.<br>4. Click Assign. | Date validation error shown; assignment not performed. |
| LEV-020 | Assign partial-day leave to an employee | P2 | Admin; employee entitlement exists | 1. Open Leave > Assign Leave.<br>2. Select employee, Leave Type, single date.<br>3. Choose Partial Days = Half Day.<br>4. Click Assign. | Half-day (0.50) leave is assigned and visible in Leave List. |
| LEV-021 | Assign leave with required fields empty | P1 | Admin | 1. Open Leave > Assign Leave.<br>2. Leave Employee/Leave Type/dates blank.<br>3. Click Assign. | "Required" validations appear on empty fields; assignment not performed. |

## Leave List — Search & Filters

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-022 | Open Leave List default view | P1 | Logged in as Admin | 1. Open Leave > Leave List (/web/index.php/leave/viewLeaveList). | Page loads with search filters and a results table showing columns Date, Employee Name, Leave Type, Leave Balance (Days), Number of Days, Status, Comments, Actions. |
| LEV-023 | Search Leave List by From Date and To Date | P0 | Leave records exist within a date range | 1. Open Leave List.<br>2. Set From Date and To Date.<br>3. Click Search. | Only leave records whose dates fall within the range are shown. |
| LEV-024 | Search Leave List by Leave Type | P1 | Records of multiple leave types exist | 1. Open Leave List.<br>2. Select a Leave Type.<br>3. Click Search. | Only records of the selected Leave Type are shown. |
| LEV-025 | Search Leave List by Employee Name | P1 | Records for a specific employee exist | 1. Open Leave List.<br>2. Type and select an Employee Name.<br>3. Click Search. | Only the selected employee's leave records are shown. |
| LEV-026 | Search Leave List by Sub Unit | P2 | Employees belong to different sub units | 1. Open Leave List.<br>2. Select a Sub Unit.<br>3. Click Search. | Only records of employees in the selected sub unit are shown. |
| LEV-027 | Search Leave List by single status filter | P1 | Records with various statuses exist | 1. Open Leave List.<br>2. In Show Leave with Status, select one status (e.g., Pending Approval).<br>3. Click Search. | Only records matching the selected status are shown. |
| LEV-028 | Search Leave List by multiple statuses | P1 | Records with various statuses exist | 1. Open Leave List.<br>2. Select multiple statuses (e.g., Pending Approval + Approved).<br>3. Click Search. | Records matching any of the selected statuses are shown. |
| LEV-029 | Search with combined filters | P2 | Mixed records exist | 1. Open Leave List.<br>2. Set date range + Leave Type + Employee Name.<br>3. Click Search. | Only records satisfying all selected filters are shown. |
| LEV-030 | Reset clears all Leave List filters | P2 | Filters have been applied | 1. Apply several filters and Search.<br>2. Click Reset. | All filter fields are cleared back to defaults and the unfiltered/default results are displayed. |
| LEV-031 | Search with no matching records | P2 | Logged in | 1. Open Leave List.<br>2. Set a date range/filter with no records.<br>3. Click Search. | A "No Records Found" message is shown and the table is empty. |
| LEV-032 | Search with invalid date range (From after To) | P2 | Logged in | 1. Open Leave List.<br>2. Set From Date later than To Date.<br>3. Click Search. | Date validation error is shown; search not executed with invalid range. |

## Leave List — Approval Workflow & Status Transitions

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-033 | Approve a pending leave request | P0 | A Pending Approval request exists in Leave List | 1. Open Leave List and search for status Pending Approval.<br>2. In Actions for a request, click Approve.<br>3. Confirm if prompted. | Status changes to Scheduled/Approved; balance is deducted accordingly; record updates in the list. |
| LEV-034 | Reject a pending leave request | P0 | A Pending Approval request exists | 1. Open Leave List, find the pending request.<br>2. Click Reject in Actions.<br>3. Confirm. | Status changes to Rejected; pending balance is released back to the employee. |
| LEV-035 | Cancel an approved/scheduled leave | P1 | A Scheduled/Approved request exists | 1. Open Leave List, find the approved request.<br>2. Click Cancel in Actions.<br>3. Confirm. | Status changes to Cancelled; balance is restored. |
| LEV-036 | Full status transition Pending → Approved → Cancelled | P0 | Ability to apply and approve leave | 1. Apply a new leave (status Pending Approval).<br>2. As approver, Approve it (status Scheduled/Approved).<br>3. Cancel the approved leave. | Each transition succeeds in order; final status is Cancelled; balance returns to pre-application value. |
| LEV-037 | Add comment during approval action | P2 | A pending request exists | 1. Open Leave List.<br>2. Open the request and add a comment.<br>3. Approve or Reject with the comment. | Comment is recorded in history alongside the status change. |
| LEV-038 | Approve action unavailable for already-approved leave | P2 | An approved request exists | 1. Open Leave List and locate an Approved record.<br>2. Inspect available Actions. | Approve is no longer offered for that record; only valid transitions (e.g., Cancel) are available. |
| LEV-039 | Reject action releases pending balance | P1 | A pending request with known pending balance exists | 1. Note the employee's balance.<br>2. Reject the pending request.<br>3. Re-check the balance. | Pending days are added back; available balance returns to the pre-request value. |

## Entitlements

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-040 | Add entitlement for a single employee | P0 | Admin; an active leave period and leave type exist | 1. Open Leave > Entitlements > Add Entitlements.<br>2. Select Employee, Leave Type, Leave Period.<br>3. Enter Entitlement (days).<br>4. Click Save and confirm. | Entitlement is created; success toast appears; the employee's balance for that type increases by the entitled amount. |
| LEV-041 | Add entitlement with empty days | P1 | Admin | 1. Open Add Entitlements.<br>2. Select Employee/Type/Period.<br>3. Leave Entitlement field blank.<br>4. Click Save. | "Required" validation appears on the Entitlement field; record not saved. |
| LEV-042 | Add entitlement with invalid (negative/non-numeric) value | P1 | Admin | 1. Open Add Entitlements.<br>2. Enter a negative or non-numeric Entitlement value.<br>3. Click Save. | Validation error is shown; record not saved. |
| LEV-043 | Add entitlement for multiple employees in bulk | P2 | Admin; "Add to multiple employees" supported | 1. Open Add Entitlements.<br>2. Enable multi-employee mode and select Location/Sub Unit.<br>3. Set Leave Type, Period, and days.<br>4. Save and confirm. | Entitlement is applied to all matched employees; confirmation summary is shown. |
| LEV-044 | View Employee Entitlements list | P1 | Entitlements exist | 1. Open Leave > Entitlements > Employee Entitlements.<br>2. Select Employee, Leave Type, Leave Period.<br>3. Click View. | Existing entitlements matching the filters are listed with their day values. |
| LEV-045 | Edit an existing entitlement | P1 | An entitlement record exists | 1. Open Employee Entitlements and locate a record.<br>2. Click Edit.<br>3. Change the days value.<br>4. Save. | Entitlement is updated; the employee's balance adjusts to the new value. |
| LEV-046 | Delete an entitlement | P2 | An entitlement record exists | 1. Open Employee Entitlements.<br>2. Select a record's checkbox and click Delete.<br>3. Confirm. | Entitlement is removed; balance decreases accordingly. |

## Configure — Leave Types

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-047 | Add a new Leave Type | P0 | Admin | 1. Open Leave > Configure > Leave Types.<br>2. Click Add.<br>3. Enter a unique Name.<br>4. Click Save. | New leave type is created; success toast appears; it appears in the Leave Types list and is selectable in Apply/Assign. |
| LEV-048 | Add Leave Type with duplicate name | P0 | At least one leave type exists | 1. Open Leave Types > Add.<br>2. Enter an existing leave type name.<br>3. Click Save. | Validation error "Already exists" is shown; duplicate is not created. |
| LEV-049 | Add Leave Type with empty name | P1 | Admin | 1. Open Leave Types > Add.<br>2. Leave Name blank.<br>3. Click Save. | "Required" validation appears; record not saved. |
| LEV-050 | Add Leave Type with name exceeding max length | P2 | Admin | 1. Open Leave Types > Add.<br>2. Enter a name longer than the allowed limit.<br>3. Click Save. | Length validation message is shown; record not saved. |
| LEV-051 | Edit an existing Leave Type name | P1 | A leave type exists | 1. Open Leave Types.<br>2. Click Edit on a leave type.<br>3. Change the Name.<br>4. Save. | Leave type name is updated and reflected in the list and selectors. |
| LEV-052 | Delete a Leave Type | P1 | A deletable leave type exists | 1. Open Leave Types.<br>2. Select a leave type's checkbox.<br>3. Click Delete and confirm. | Leave type is removed from the list. |
| LEV-053 | Cancel deletion of a Leave Type | P2 | A leave type exists | 1. Open Leave Types.<br>2. Select a record and click Delete.<br>3. In the confirmation dialog click Cancel/No. | Dialog closes; leave type remains unchanged. |

## Configure — Leave Period, Work Week & Holidays

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-054 | View and save Leave Period | P1 | Admin | 1. Open Leave > Configure > Leave Period.<br>2. Review Start Month and Date.<br>3. Click Save. | Leave period configuration is saved; success toast appears. |
| LEV-055 | Configure Work Week (set a day to Non-working) | P1 | Admin | 1. Open Leave > Configure > Work Week.<br>2. Change a day (e.g., Saturday) to Non-working Day / Half Day.<br>3. Click Save. | Work week is updated; success toast appears; subsequent leave day calculations honor the change. |
| LEV-056 | Add a Holiday | P0 | Admin | 1. Open Leave > Configure > Holidays.<br>2. Click Add.<br>3. Enter Name and Date; set Repeats Annually and Full/Half Day as needed.<br>4. Click Save. | Holiday is created; appears in the Holidays list; success toast appears. |
| LEV-057 | Add a Holiday with empty required fields | P1 | Admin | 1. Open Holidays > Add.<br>2. Leave Name and/or Date blank.<br>3. Click Save. | "Required" validations appear; holiday not saved. |
| LEV-058 | Edit an existing Holiday | P1 | A holiday exists | 1. Open Holidays.<br>2. Click Edit on a holiday.<br>3. Change Name/Date/Length.<br>4. Save. | Holiday is updated and reflected in the list. |
| LEV-059 | Delete a Holiday | P2 | A holiday exists | 1. Open Holidays.<br>2. Select a holiday's checkbox.<br>3. Click Delete and confirm. | Holiday is removed from the list. |
| LEV-060 | Search Holidays by date range | P2 | Holidays exist | 1. Open Holidays.<br>2. Set From/To date and click Search. | Only holidays within the selected range are listed. |

## Reports

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| LEV-061 | Generate Leave Entitlements and Usage Report by employee | P0 | Admin; entitlements/leaves exist | 1. Open Leave > Reports.<br>2. Select Leave Entitlements and Usage Report.<br>3. Choose Employee and Leave Period.<br>4. Click Generate. | Report renders showing Leave Type, Entitlement, Days Pending Approval, Days Scheduled, Days Taken, and Balance per type. |
| LEV-062 | Generate report for an employee with no entitlements | P2 | Employee with no entitlement exists | 1. Open Reports.<br>2. Select that employee and a period.<br>3. Click Generate. | Report shows zero/empty values or a "No Records Found" message; no error. |
| LEV-063 | Generate report without selecting required filter | P1 | Admin | 1. Open Reports.<br>2. Leave required selection (e.g., Employee/Period) blank.<br>3. Click Generate. | "Required" validation is shown; report not generated. |
| LEV-064 | Verify report balance reflects an approved leave | P1 | An approved leave exists for the employee/type | 1. Approve a leave for an employee.<br>2. Open Reports and generate for that employee/period. | Days Scheduled/Taken and Balance in the report reflect the approved leave deduction. |
| LEV-065 | Generate report filtered by Leave Type | P2 | Multiple leave types with usage exist | 1. Open Reports.<br>2. Select Employee, Period, and a specific Leave Type if available.<br>3. Click Generate. | Report rows are limited to/highlight the selected leave type's entitlement and usage. |
