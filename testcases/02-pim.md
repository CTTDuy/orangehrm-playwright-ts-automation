# PIM Module — Test Cases

Scope: Functional coverage of the OrangeHRM PIM module — Add Employee, Employee List (search/sort/pagination/edit/delete), employee profile sub-tabs, Configuration items, and Reports.

## Add Employee

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-001 | Add employee with mandatory fields only | P0 | Logged in as Admin; on PIM > Add Employee | 1. Enter First Name "John". 2. Enter Last Name "Tester". 3. Leave auto-generated Employee Id. 4. Click Save. | Employee is created and the Personal Details page for "John Tester" opens; a success toast appears. |
| PIM-002 | Add employee with full name (First, Middle, Last) | P1 | On Add Employee page | 1. Enter First "Mary", Middle "Ann", Last "Smith". 2. Click Save. | Employee saved; profile header shows "Mary Ann Smith". |
| PIM-003 | First Name is required | P0 | On Add Employee page | 1. Leave First Name empty. 2. Enter Last Name "Doe". 3. Click Save. | "Required" validation message shows under First Name; employee is not saved. |
| PIM-004 | Last Name is required | P0 | On Add Employee page | 1. Enter First Name "Jane". 2. Leave Last Name empty. 3. Click Save. | "Required" validation message shows under Last Name; employee is not saved. |
| PIM-005 | Name fields reject overly long input | P2 | On Add Employee page | 1. Enter 31+ characters into First Name. 2. Observe field. | Input is limited to 30 characters or a length validation message is shown. |
| PIM-006 | Employee Id auto-populates | P1 | On Add Employee page | 1. Observe the Employee Id field on page load. | Employee Id is pre-filled with the next sequential number. |
| PIM-007 | Duplicate Employee Id is rejected | P0 | At least one employee exists with a known Id | 1. Enter First/Last Name. 2. Replace Employee Id with an existing employee's Id. 3. Click Save. | "Employee Id already exists" validation message appears; employee not saved. |
| PIM-008 | Employee Id accepts custom alphanumeric value | P2 | On Add Employee page | 1. Enter names. 2. Clear Employee Id and type "EMP-2026". 3. Click Save. | Employee saved with Id "EMP-2026" (or validation if format restricted). |
| PIM-009 | Upload valid photo (JPG/PNG within size) | P1 | On Add Employee page; have a small .jpg ready | 1. Click the photo area. 2. Select a valid JPG under 1MB. 3. Enter names. 4. Click Save. | Photo thumbnail displays; employee saved with the photo on the profile. |
| PIM-010 | Reject invalid photo type | P1 | On Add Employee page; have a .txt or .pdf file | 1. Attempt to upload a .txt/.pdf as photo. | Error message about allowed file types (jpg, png, gif) is shown; file rejected. |
| PIM-011 | Reject oversized photo | P1 | On Add Employee page; have a file larger than the limit (>1MB) | 1. Attempt to upload an image larger than the allowed size. | Error message about maximum file size is shown; file rejected. |
| PIM-012 | Add employee with Create Login Details | P0 | On Add Employee page | 1. Enter names. 2. Toggle "Create Login Details" ON. 3. Enter Username, Password, Confirm Password (matching, meeting strength). 4. Set Status Enabled. 5. Click Save. | Employee saved with a login account; success toast appears. |
| PIM-013 | Login Username is required when toggle on | P1 | Create Login Details toggled ON | 1. Leave Username blank. 2. Enter passwords. 3. Click Save. | "Required" message under Username; not saved. |
| PIM-014 | Password and Confirm Password must match | P0 | Create Login Details toggled ON | 1. Enter Password "Passw0rd!". 2. Enter Confirm "Passw0rd?". 3. Click Save. | "Passwords do not match" validation message appears; not saved. |
| PIM-015 | Password strength rules enforced | P1 | Create Login Details toggled ON | 1. Enter a weak password e.g. "123". 2. Observe strength indicator/validation. | Weak password is flagged; save blocked until a stronger password is provided. |
| PIM-016 | Duplicate Username rejected | P1 | A login account already exists with a known username | 1. Toggle login ON. 2. Enter an existing username. 3. Enter valid passwords. 4. Save. | "Already exists" validation under Username; not saved. |
| PIM-017 | Cancel Add Employee discards data | P2 | On Add Employee page with data entered | 1. Enter names. 2. Click Cancel. | Returns to Employee List; no new employee created. |

## Employee List — Search & Filters

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-018 | Search by Employee Name (autocomplete) | P0 | On PIM > Employee List; employees exist | 1. Type a known first name in Employee Name. 2. Select from autocomplete. 3. Click Search. | Table lists only the matching employee(s). |
| PIM-019 | Search by Employee Id | P0 | Employee List loaded | 1. Enter a valid Employee Id. 2. Click Search. | Only the employee with that Id is listed. |
| PIM-020 | Search by Employment Status | P1 | Employees with statuses exist | 1. Select an Employment Status from the dropdown. 2. Click Search. | Results contain only employees with the selected status. |
| PIM-021 | Search by Include (Current/Past/Current and Past) | P1 | Some terminated employees exist | 1. Select "Past Employees" in Include. 2. Click Search. | Only past (terminated) employees are listed. |
| PIM-022 | Search by Supervisor Name | P1 | Reporting structure configured | 1. Enter and select a supervisor name. 2. Click Search. | Only employees reporting to that supervisor are listed. |
| PIM-023 | Search by Job Title | P1 | Job titles assigned | 1. Select a Job Title. 2. Click Search. | Only employees with that job title are listed. |
| PIM-024 | Search by Sub Unit | P1 | Sub units assigned | 1. Select a Sub Unit. 2. Click Search. | Only employees in that sub unit (and child units) are listed. |
| PIM-025 | Combined filters (Job Title + Sub Unit) | P1 | Matching employees exist | 1. Select a Job Title and a Sub Unit. 2. Click Search. | Results match both filters (AND logic). |
| PIM-026 | Search with no matches | P2 | Employee List loaded | 1. Enter an Employee Id that does not exist. 2. Click Search. | "No Records Found" message; empty table. |
| PIM-027 | Invalid Employee Name shows validation | P2 | Employee List loaded | 1. Type a name not in autocomplete and do not select. 2. Click Search. | "Invalid" message under Employee Name; search not executed. |
| PIM-028 | Reset clears all filters | P1 | Filters applied and results shown | 1. Apply any filter and Search. 2. Click Reset. | All filter fields clear; full unfiltered list reloads. |

## Employee List — Table Operations

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-029 | Record count displayed | P2 | Employees exist | 1. Load Employee List. 2. Read the records-found count. | Count matches number of rows/total records. |
| PIM-030 | Pagination navigates pages | P1 | More than one page of employees | 1. Click the next page control / page number. | Next set of employees displays; page indicator updates. |
| PIM-031 | Sort by column | P1 | Employee List with multiple rows | 1. Click a sortable column header (e.g., First Name). 2. Click again. | Rows reorder ascending, then descending on the second click. |
| PIM-032 | Edit employee from list | P0 | Employees exist | 1. Click the edit (pencil) action on a row. | Employee's Personal Details page opens in edit mode. |
| PIM-033 | Delete single employee with confirmation | P0 | A deletable test employee exists | 1. Click the delete (trash) action on a row. 2. Confirm in the dialog. | Confirmation dialog appears; after confirming, the row is removed and a success toast shows. |
| PIM-034 | Cancel single delete | P1 | Employees exist | 1. Click delete on a row. 2. Click No/Cancel in the dialog. | Dialog closes; employee remains in the list. |
| PIM-035 | Bulk delete via checkboxes | P0 | Multiple test employees exist | 1. Select two or more row checkboxes. 2. Click the bulk Delete Selected button. 3. Confirm. | Confirmation dialog appears; selected employees removed after confirming. |
| PIM-036 | Select-all checkbox | P2 | Multiple employees on a page | 1. Click the header select-all checkbox. | All rows on the current page become selected. |
| PIM-037 | Add button opens Add Employee | P2 | Employee List loaded | 1. Click the Add button. | Navigates to the Add Employee page. |

## Employee Profile — Personal Details

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-038 | Edit personal details and save | P0 | On an employee's Personal Details tab | 1. Update Other Id, Driver's License No, Nationality, Marital Status, Date of Birth, Gender. 2. Click Save. | "Successfully Updated" toast; values persist after reload. |
| PIM-039 | Date of Birth validation | P1 | On Personal Details tab | 1. Enter an invalid date format in Date of Birth. 2. Save. | "Should be a valid date" validation message; not saved. |
| PIM-040 | Add custom fields section (if configured) | P2 | A custom field exists | 1. Fill a configured custom field on Personal Details. 2. Save. | Custom field value saved and persists. |
| PIM-041 | Attach a personal detail document/attachment | P2 | On Personal Details tab | 1. In Attachments, add a valid file with comment. 2. Save. | Attachment listed in the table with size and date. |

## Employee Profile — Contact Details

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-042 | Edit and save contact details | P0 | On Contact Details tab | 1. Enter Street, City, State, Zip, Country, Home/Mobile/Work phone, Work/Other email. 2. Save. | "Successfully Updated" toast; values persist. |
| PIM-043 | Email format validation | P1 | On Contact Details tab | 1. Enter "notanemail" in Work Email. 2. Save. | "Expected format: admin@example.com" validation; not saved. |
| PIM-044 | Phone fields accept digits only | P2 | On Contact Details tab | 1. Enter letters in Mobile. 2. Save. | "Allows numbers and only + - / ( )" validation; not saved. |

## Employee Profile — Job

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-045 | Assign Job Title, Status, Sub Unit | P0 | On Job tab | 1. Select Job Title, Employment Status, Job Category, Sub Unit. 2. Set Joined Date. 3. Save. | "Successfully Updated" toast; values persist and reflect in Employee List. |
| PIM-046 | Add employment contract details | P1 | On Job tab | 1. Set Contract Start/End dates. 2. Optionally attach contract file. 3. Save. | Contract dates saved; attachment listed if added. |
| PIM-047 | Contract end before start validation | P2 | On Job tab | 1. Set Contract End earlier than Start. 2. Save. | Validation message indicating end must be after start; not saved. |

## Employee Profile — Salary

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-048 | Add a salary component | P0 | On Salary tab | 1. Click Add. 2. Enter Salary Component, Pay Frequency, Currency, Amount. 3. Save. | Salary record appears in the list with the entered values. |
| PIM-049 | Salary requires component name and currency | P1 | On Salary Add form | 1. Leave Salary Component and Currency blank. 2. Save. | "Required" validation under those fields; not saved. |
| PIM-050 | Add direct deposit details to salary | P2 | On Salary Add form | 1. Enter Account Number, Account Type, Routing Number, Amount. 2. Save. | Direct deposit details saved with the salary record. |
| PIM-051 | Edit and delete a salary component | P1 | A salary record exists | 1. Edit a salary amount and Save. 2. Delete the record and confirm. | Edit persists; after confirming delete, record is removed. |

## Employee Profile — Report-to

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-052 | Add a supervisor (Report-to) | P0 | On Report-to tab; another employee exists | 1. Under Assigned Supervisors click Add. 2. Select a supervisor name and Reporting Method. 3. Save. | Supervisor appears in the Assigned Supervisors list. |
| PIM-053 | Add a subordinate | P1 | On Report-to tab | 1. Under Assigned Subordinates click Add. 2. Select a subordinate and Reporting Method. 3. Save. | Subordinate appears in the Assigned Subordinates list. |
| PIM-054 | Prevent duplicate supervisor assignment | P2 | A supervisor already assigned | 1. Add the same supervisor again. 2. Save. | Validation/error prevents the duplicate assignment. |

## Employee Profile — Dependents

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-055 | Add a dependent | P1 | On Dependents tab | 1. Click Add. 2. Enter Name, select Relationship, set Date of Birth. 3. Save. | Dependent listed in the table. |
| PIM-056 | Dependent name and relationship required | P2 | On Dependents Add form | 1. Leave Name blank. 2. Save. | "Required" validation; not saved. |
| PIM-057 | Edit and delete a dependent | P2 | A dependent exists | 1. Edit the dependent's relationship and Save. 2. Delete and confirm. | Edit persists; dependent removed after confirmation. |

## Employee Profile — Immigration

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-058 | Add an immigration record (Passport/Visa) | P1 | On Immigration tab | 1. Click Add. 2. Choose Passport/Visa, enter Number, Issued/Expiry dates, Country. 3. Save. | Immigration record listed with the entered details. |
| PIM-059 | Immigration number required | P2 | On Immigration Add form | 1. Leave Number blank. 2. Save. | "Required" validation under Number; not saved. |
| PIM-060 | Expiry date validation | P2 | On Immigration Add form | 1. Enter Expiry date earlier than Issued date. 2. Save. | Validation message; not saved. |

## Configuration

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-061 | Optional Fields page loads (smoke) | P2 | On PIM > Configuration > Optional Fields | 1. Open the page. | Page loads with toggle options (e.g., show nicknames, SSN/SIN, tax exemptions) without error. |
| PIM-062 | Add a Custom Field | P0 | On Configuration > Custom Fields | 1. Click Add. 2. Enter Field Name, choose Screen, Type (e.g., Drop Down with values). 3. Save. | Custom field appears in the list and becomes available on the relevant profile screen. |
| PIM-063 | Edit a Custom Field | P1 | A custom field exists | 1. Edit the field name/values. 2. Save. | Changes persist in the list. |
| PIM-064 | Delete a Custom Field | P1 | A custom field exists | 1. Delete the field and confirm. | Field removed after confirmation; no longer on profile screens. |
| PIM-065 | Custom Field limit/required validation | P2 | On Custom Fields Add form | 1. Leave Field Name blank. 2. Save. | "Required" validation; not saved. |
| PIM-066 | Data Import — download/use template & import valid CSV | P1 | On Configuration > Data Import | 1. Upload a valid CSV matching the template. 2. Click Upload. | Import success message with count of records added; employees appear in the list. |
| PIM-067 | Data Import — invalid file rejected | P2 | On Data Import page | 1. Upload a non-CSV or malformed file. 2. Upload. | Error message about format/content; no records imported. |
| PIM-068 | Reporting Methods CRUD | P2 | On Configuration > Reporting Methods | 1. Add a method name and Save. 2. Edit it. 3. Delete and confirm. | Method added, edited, then removed; each shows a success toast. |
| PIM-069 | Termination Reasons CRUD | P2 | On Configuration > Termination Reasons | 1. Add a reason and Save. 2. Edit it. 3. Delete and confirm. | Reason added, edited, then removed successfully. |

## Reports

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| PIM-070 | Run a predefined employee report | P1 | On PIM > Reports; reports exist | 1. Click a report name (e.g., "Employee Information Report"). 2. View output. | Report renders with selection criteria and result rows. |
| PIM-071 | Add a new report | P1 | On PIM > Reports | 1. Click Add. 2. Enter Report Name, select Criteria and Display Fields. 3. Save. | New report saved and listed; it can be run. |
| PIM-072 | Report name is required | P2 | On Add Report form | 1. Leave Report Name blank. 2. Save. | "Required" validation under Report Name; not saved. |
| PIM-073 | Edit and delete a report | P2 | A custom report exists | 1. Edit the report's display fields and Save. 2. Delete and confirm. | Edit persists; report removed after confirmation. |
