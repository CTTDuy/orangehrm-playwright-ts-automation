# Time Module — Test Cases

Scope: Functional test coverage for the OrangeHRM Time module (https://opensource-demo.orangehrmlive.com, Admin/admin123) — Timesheets (entry, save, submit, validation, edit, approve/reject/reset), Attendance (punch in/out, records, configuration), Reports (project/employee/attendance), and Project Info (Customers & Projects CRUD with activities).

## Timesheets

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| TIM-001 | Navigate to Timesheets sub-tab | P1 | Logged in as Admin | 1. Open Time module via /web/index.php/time/viewEmployeeTimesheet 2. Observe sub-tabs | Timesheets, Attendance, Reports, Project Info sub-tabs are visible; Timesheets is the default view with "Select Employee" field and "View" button |
| TIM-002 | Select employee via autocomplete and view timesheet | P0 | On Timesheets tab | 1. Type at least 2 characters of an employee name in Select Employee 2. Select a suggestion from the dropdown 3. Click View | The selected employee's timesheet for the current period loads showing a weekly grid (projects/activities by day) |
| TIM-003 | Validate Select Employee requires a valid suggestion | P1 | On Timesheets tab | 1. Type a free-text name not in the list 2. Click View without selecting a suggestion | "Invalid" / "Required" validation message appears under Select Employee; timesheet does not load |
| TIM-004 | View timesheet with no employee selected | P2 | On Timesheets tab | 1. Leave Select Employee empty 2. Click View | Required validation message appears; no timesheet loads |
| TIM-005 | Add a project + activity row to timesheet | P0 | Timesheet for an employee is open in Edit mode | 1. Click Edit 2. Click Add Row / add project 3. Select a Project from autocomplete 4. Select an Activity 5. Confirm row added | A new row with the chosen Project and Activity appears with empty day cells ready for hour entry |
| TIM-006 | Enter daily hours and Save as draft | P0 | A project/activity row exists in Edit mode | 1. Enter valid hours (e.g. 08:00) into one or more day cells 2. Click Save | Hours are saved; row total and period total update; timesheet remains in editable/Not Submitted state |
| TIM-007 | Submit timesheet for approval | P0 | A saved timesheet with hours exists | 1. Click Submit | Timesheet status changes to "Submitted"; a confirmation/success message appears; cells become read-only pending approval |
| TIM-008 | Validation on non-numeric hours | P0 | Timesheet open in Edit mode | 1. Enter "abc" into a day cell 2. Click Save | Validation error indicates the value must be a valid time/number; the timesheet is not saved with invalid data |
| TIM-009 | Validation on negative hours | P0 | Timesheet open in Edit mode | 1. Enter "-5" into a day cell 2. Click Save | Validation error rejects the negative value; entry is not saved |
| TIM-010 | Validation on out-of-range hours | P1 | Timesheet open in Edit mode | 1. Enter "99:99" or "25:00" into a day cell 2. Click Save | Validation error indicates the time format/range is invalid; entry is not saved |
| TIM-011 | Hours accept valid HH:MM format | P1 | Timesheet open in Edit mode | 1. Enter "07:30" into a day cell 2. Click Save | Value is accepted and displayed as 07:30; totals reflect 7.5 hours |
| TIM-012 | Navigate to previous timesheet period | P2 | Timesheet open | 1. Click the previous-period (left) navigation arrow | The grid reloads showing the previous week's date range and its entries |
| TIM-013 | Navigate to next timesheet period | P2 | Timesheet open | 1. Click the next-period (right) navigation arrow | The grid reloads showing the next week's date range |
| TIM-014 | Edit a submitted timesheet | P1 | A submitted (not yet approved) timesheet exists | 1. Open the submitted timesheet 2. Click Edit 3. Change an hour value 4. Click Save | The change is saved; the timesheet remains submitted (or returns to editable state per workflow); updated totals shown |
| TIM-015 | Reset / remove a row from timesheet | P1 | Timesheet in Edit mode with at least one row | 1. Click Edit 2. Use the row delete/reset control to clear a row's values 3. Save | The cleared/removed row's hours are no longer counted in the period total |
| TIM-016 | Timesheets Pending Action list is shown | P1 | Logged in as a supervisor/Admin with pending timesheets | 1. Open Timesheets tab 2. Scroll to "Timesheets Pending Action" | A list with columns Employee Name, Timesheet Period, and Actions is displayed |
| TIM-017 | Supervisor approves a submitted timesheet with comment | P0 | A subordinate's timesheet is in "Submitted" state and appears in Pending Action | 1. Open the pending timesheet 2. Enter a comment 3. Click Approve | Status changes to "Approved"; the timesheet leaves the Pending Action list; comment is recorded |
| TIM-018 | Supervisor rejects a submitted timesheet with comment | P0 | A subordinate's timesheet is in "Submitted" state | 1. Open the pending timesheet 2. Enter a rejection comment 3. Click Reject | Status changes to "Rejected"; comment is recorded; employee can edit and resubmit |
| TIM-019 | Approve without comment | P2 | A submitted timesheet is open | 1. Leave the comment empty 2. Click Approve | Timesheet is approved (comment optional); status updates to Approved |
| TIM-020 | Reset action returns timesheet to editable state | P1 | A submitted timesheet is open with a Reset action available | 1. Click Reset | Timesheet status returns to "Not Submitted"/editable; it is removed from Pending Action |
| TIM-021 | Period total auto-calculation across multiple rows | P1 | Timesheet with 2+ rows and hours entered | 1. Enter hours across multiple projects and days 2. Save | The period total equals the sum of all entered daily hours across all rows |
| TIM-022 | Submitted timesheet cells are read-only to employee | P2 | A timesheet is submitted and awaiting approval | 1. Open it as the employee | Day cells are not directly editable; status shows Submitted until acted on by supervisor |

## Attendance

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| TIM-023 | Open Attendance sub-tab menus | P1 | In Time module | 1. Click Attendance 2. Observe submenu | My Records, Employee Records, and Configuration options are available |
| TIM-024 | Punch In with time and note | P0 | On Attendance > Punch In/Out, currently punched out | 1. Open Punch In 2. Confirm/adjust the date & time 3. Enter a note 4. Click In | A "Punched In" success message appears; the In time and note are recorded; the screen now offers Punch Out |
| TIM-025 | Punch Out with time and note | P0 | Currently punched in | 1. Open Punch Out 2. Set the out date & time (after the in time) 3. Enter a note 4. Click Out | A "Punched Out" success message appears; duration is calculated; record stored in My Records |
| TIM-026 | Punch Out time before Punch In time error | P0 | Currently punched in | 1. Open Punch Out 2. Set an Out time earlier than the In time 3. Click Out | Validation error indicates the punch-out time cannot be before the punch-in time; the record is not saved |
| TIM-027 | Punch In when already punched in | P1 | Currently punched in | 1. Attempt to access Punch In again | System prevents a second Punch In (only Punch Out is offered) until the current session is closed |
| TIM-028 | View My Records by date range | P1 | At least one attendance record exists | 1. Open Attendance > My Records 2. Set a date range 3. Click View | Punch In/Out records within the range are listed with in time, out time, and duration |
| TIM-029 | Edit an existing attendance record | P1 | A completed punch record exists in My Records | 1. Open My Records 2. Select a record 3. Edit the punch in/out time or note 4. Save | The record is updated with the new values; duration recalculates |
| TIM-030 | Employee Records search by employee and date | P1 | Logged in with Employee Records access | 1. Open Attendance > Employee Records 2. Enter an Employee Name 3. Set the date 4. Click View | Matching employee's attendance records for that date are displayed |
| TIM-031 | Employee Records with no matching data | P2 | On Employee Records | 1. Search an employee/date with no records 2. Click View | "No Records Found" message is displayed |
| TIM-032 | Configuration toggle — employees can change current time | P1 | Logged in as Admin, Attendance > Configuration | 1. Open Configuration 2. Toggle "Employees can change current time when punching in/out" 3. Save | Setting is saved with a success message; punch screens reflect whether time editing is allowed |
| TIM-033 | Configuration toggle — employees can edit attendance | P1 | On Configuration | 1. Toggle "Employees can edit attendance" 2. Save | Setting is saved; employee edit capability on records changes accordingly |
| TIM-034 | Configuration toggle — supervisor can modify records | P2 | On Configuration | 1. Toggle "Supervisors can modify Attendance Information of Employees" 2. Save | Setting saved successfully with confirmation message |
| TIM-035 | Punch In note is optional | P2 | Currently punched out | 1. Open Punch In 2. Leave note empty 3. Click In | Punch In succeeds without a note; record created |
| TIM-036 | Future-dated punch validation | P2 | On Punch In screen with time editing enabled | 1. Set a future date/time well beyond now 2. Click In | System accepts/handles per business rule; if disallowed, a validation message is shown (observe behavior consistently) |

## Reports

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| TIM-037 | Open Reports sub-tab | P1 | In Time module | 1. Click Reports 2. Observe submenu | Project Reports, Employee Reports, and Attendance Summary options are available |
| TIM-038 | Generate Project Report with filters | P0 | On Reports > Project Reports | 1. Select a Project Name (and Customer) 2. Optionally set Activity, date range, group/include options 3. Click View | A report displays time totals grouped per the selected criteria for the chosen project |
| TIM-039 | Project Report requires a project | P1 | On Project Reports | 1. Leave Project Name empty 2. Click View | Required validation message appears under Project Name; no report generated |
| TIM-040 | Generate Employee Report with filters | P0 | On Reports > Employee Reports | 1. Select an Employee Name 2. Optionally set Project, Activity, date range 3. Click View | A report displays the employee's logged time grouped per the filters |
| TIM-041 | Employee Report requires an employee | P1 | On Employee Reports | 1. Leave Employee Name empty 2. Click View | Required validation message appears; no report generated |
| TIM-042 | Attendance Summary report by date range | P1 | On Reports > Attendance Summary | 1. Set From/To dates 2. Optionally select employee 3. Click View | A summary of attendance/total hours per employee within the range is displayed |
| TIM-043 | Report date range From after To validation | P2 | On any report with a date range | 1. Set From date later than To date 2. Click View | Validation error indicates the date range is invalid; report not generated |
| TIM-044 | Report with no data in range | P2 | On any report | 1. Choose filters/date range with no records 2. Click View | An empty report or "No Records Found" message is displayed without error |
| TIM-045 | Report group/breakdown option changes layout | P2 | On Project or Employee Reports | 1. Change the "Group By" / breakdown option 2. Click View | The report regenerates with the rows grouped according to the selected option |

## Project Info — Customers

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| TIM-046 | Navigate to Customers list | P1 | In Time module | 1. Click Project Info > Customers | The Customers list page loads with an Add button and a records table |
| TIM-047 | Add a new customer | P0 | On Customers list | 1. Click Add 2. Enter a unique Customer Name 3. Optionally enter Description 4. Click Save | Success message appears; the new customer is listed in the Customers table |
| TIM-048 | Add customer with empty name validation | P1 | On Add Customer form | 1. Leave Name empty 2. Click Save | "Required" validation message appears under Name; customer is not created |
| TIM-049 | Add duplicate customer name | P0 | A customer with a given name already exists | 1. Click Add 2. Enter the existing customer name 3. Click Save | Validation error "Already exists" is shown; duplicate is not created |
| TIM-050 | Edit an existing customer | P1 | At least one customer exists | 1. Open a customer's Edit 2. Change the name/description 3. Click Save | Changes are saved with a success message; updated values appear in the list |
| TIM-051 | Delete a customer with confirmation | P1 | At least one customer exists | 1. Select a customer's checkbox 2. Click Delete 3. Confirm in the dialog | The customer is removed from the list; a success message is shown |
| TIM-052 | Cancel customer deletion | P2 | At least one customer exists | 1. Select a customer 2. Click Delete 3. Click No/Cancel in the dialog | The customer remains in the list unchanged |
| TIM-053 | Search/filter customers | P2 | Multiple customers exist | 1. Enter a name in the search field 2. Click Search | Only customers matching the search term are listed |

## Project Info — Projects

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| TIM-054 | Navigate to Projects list | P1 | In Time module | 1. Click Project Info > Projects | The Projects list page loads with an Add button and records table |
| TIM-055 | Add a new project with customer | P0 | At least one customer exists | 1. Click Add 2. Enter Project Name 3. Select a Customer 4. Optionally add Project Admin and Description 5. Click Save | Success message appears; the project edit page opens (with Activities section) and the project is listed |
| TIM-056 | Add project requires name and customer | P1 | On Add Project form | 1. Leave Project Name and Customer empty 2. Click Save | Required validation messages appear under both fields; project not created |
| TIM-057 | Add activities to a project | P0 | A project is created and open for editing | 1. In the Activities section click Add 2. Enter an activity name 3. Click Save | The activity is added to the project's Activities list with a success message |
| TIM-058 | Duplicate activity name within a project | P1 | A project has an existing activity | 1. Add an activity with the same name as an existing one 2. Save | Validation error indicates the activity already exists; duplicate not added |
| TIM-059 | Edit a project | P1 | At least one project exists | 1. Open a project's Edit 2. Change name/customer/description 3. Save | Changes saved with success message; list reflects the update |
| TIM-060 | Delete an activity with confirmation | P1 | A project has at least one activity | 1. Open the project 2. Select an activity 3. Click Delete 4. Confirm | The activity is removed from the project; success message shown |
| TIM-061 | Delete a project with confirmation | P1 | At least one project exists | 1. Select a project's checkbox on the list 2. Click Delete 3. Confirm in the dialog | The project is removed from the list; success message shown |
| TIM-062 | Cancel project deletion | P2 | At least one project exists | 1. Select a project 2. Click Delete 3. Click No/Cancel | The project remains in the list unchanged |
| TIM-063 | Search projects by customer/name | P2 | Multiple projects exist | 1. Enter Customer Name or Project Name in search 2. Click Search | Only matching projects are listed |
