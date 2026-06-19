# My Info Module — Test Cases

Scope: Functional test cases for the OrangeHRM **My Info** (Employee self-service profile) module covering viewing own profile and all profile tabs — Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, Memberships, and Attachments — including CRUD operations, field validation, date validation, role-based read-only behavior, and persistence across reload. Target: https://opensource-demo.orangehrmlive.com (demo credentials Admin/admin123).

## Personal Details

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-001 | View own profile via My Info | P0 | Logged in as Admin/admin123 | 1. Click **My Info** in the main menu. 2. Observe the page that loads. | Page navigates to /web/index.php/pim/viewPersonalDetails/empNumber/N. The left-side profile tabs (Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, Memberships) are displayed. Personal Details tab is shown by default with the logged-in user's data. |
| MYI-002 | Personal Details displays all expected fields | P1 | On My Info > Personal Details | 1. Inspect the Personal Details form. | The form shows Employee Full Name (First/Middle/Last), Employee Id, Other Id, Driver's License Number, License Expiry Date, SSN Number, SIN Number, Nationality, Marital Status, Date of Birth, Gender (Male/Female), Blood Type, plus Custom Fields and Attachments sections. A **Save** button is present. |
| MYI-003 | Edit Personal Details with valid data and save | P0 | On My Info > Personal Details | 1. Change Middle Name to a valid value (e.g., "James"). 2. Select Nationality (e.g., "American"). 3. Select Marital Status (e.g., "Single"). 4. Select Gender = Male. 5. Click **Save** in the name/personal block. | A "Successfully Updated" toast appears. The edited values are retained in their fields after saving. |
| MYI-004 | First Name and Last Name are required | P0 | On My Info > Personal Details | 1. Clear the First Name field. 2. Clear the Last Name field. 3. Click **Save**. | A "Required" validation message appears beneath both First Name and Last Name. The record is not saved. |
| MYI-005 | Date of Birth cannot be a future date | P1 | On My Info > Personal Details | 1. Open the Date of Birth picker. 2. Enter a future date (e.g., today + 1 year). 3. Click **Save**. | A validation error is shown for Date of Birth (e.g., "Should be a past date" / invalid). The future DOB is rejected and not saved. |
| MYI-006 | Date of Birth accepts valid past date | P1 | On My Info > Personal Details | 1. Enter a valid past Date of Birth (e.g., 1990-01-15) in the correct format (yyyy-dd-mm or as displayed). 2. Click **Save**. | "Successfully Updated" toast appears and the DOB value persists. |
| MYI-007 | Date of Birth rejects invalid format / text | P2 | On My Info > Personal Details | 1. Type an invalid value into Date of Birth (e.g., "abcd"). 2. Click **Save**. | A "Should be a valid date in yyyy-dd-mm format" (or equivalent) validation message appears. The record is not saved. |
| MYI-008 | Special characters in name field | P2 | On My Info > Personal Details | 1. Enter special characters in First Name (e.g., "John@#$"). 2. Click **Save**. | The system either rejects with a validation message (allowed characters only) or trims/accepts per business rules; behavior is consistent and an observable result (toast or validation) is shown without a crash. |
| MYI-009 | Employee Full Name length limit | P2 | On My Info > Personal Details | 1. Enter a very long string (>30 chars) in First Name. 2. Click **Save**. | The field enforces its max length (input truncated) or shows a length validation message. No unhandled error occurs. |
| MYI-010 | Driver's License Number and Expiry Date edit | P1 | On My Info > Personal Details | 1. Enter a license number (e.g., "DL123456"). 2. Set License Expiry Date to a future date. 3. Click **Save**. | "Successfully Updated" toast appears; license number and expiry date persist in their fields. |
| MYI-011 | License Expiry Date rejects invalid date | P2 | On My Info > Personal Details | 1. Type an invalid value in License Expiry Date. 2. Click **Save**. | A date-format validation message is shown; the value is not saved. |
| MYI-012 | Blood Type selection saves | P2 | On My Info > Personal Details | 1. Open the Blood Type dropdown. 2. Select a value (e.g., "O+"). 3. Click **Save**. | "Successfully Updated" toast appears; the selected blood type is retained. |
| MYI-013 | Custom field edit and save | P2 | On My Info > Personal Details, at least one custom field configured | 1. Edit a configured custom field value. 2. Click **Save**. | "Successfully Updated" toast appears; the custom field value persists. |
| MYI-014 | Personal Details edits persist after reload | P0 | On My Info > Personal Details | 1. Edit Nationality, Marital Status and Gender to known values. 2. Click **Save**. 3. Reload the browser (F5) or navigate away and back to Personal Details. | After reload, the previously saved Nationality, Marital Status and Gender values are still displayed. |

## Contact Details

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-015 | View Contact Details tab | P1 | On My Info | 1. Click **Contact Details** in the profile tabs. | The Contact Details form loads showing Street 1/2, City, State/Province, Zip/Postal Code, Country, Home/Mobile/Work telephone, Work Email and Other Email fields plus **Save**. |
| MYI-016 | Edit and save valid address | P0 | On My Info > Contact Details | 1. Enter Street 1, City, State, Zip, Country. 2. Click **Save**. | "Successfully Updated" toast appears; address values persist. |
| MYI-017 | Phone number accepts valid numeric input | P1 | On My Info > Contact Details | 1. Enter a valid phone in Mobile (e.g., "+14155551234"). 2. Click **Save**. | The value is accepted and saved with a success toast. |
| MYI-018 | Phone number rejects invalid characters | P1 | On My Info > Contact Details | 1. Enter letters/special chars in Mobile (e.g., "phone!!"). 2. Click **Save**. | A validation message ("Allows numbers and only + - / ( )") is shown; record not saved. |
| MYI-019 | Work Email format validation | P0 | On My Info > Contact Details | 1. Enter an invalid email (e.g., "userexample.com") in Work Email. 2. Click **Save**. | A "Expected format: admin@example.com" validation message appears; record not saved. |
| MYI-020 | Work Email accepts valid email | P1 | On My Info > Contact Details | 1. Enter a valid email (e.g., "john.doe@example.com"). 2. Click **Save**. | Email is accepted and saved with a success toast. |
| MYI-021 | Contact Details edits persist after reload | P1 | On My Info > Contact Details | 1. Save a valid City and Mobile number. 2. Reload the page and reopen Contact Details. | The saved City and Mobile values are still displayed. |

## Emergency Contacts

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-022 | Add an emergency contact | P0 | On My Info > Emergency Contacts | 1. Click **Add**. 2. Enter Name, Relationship, Home/Mobile/Work telephone. 3. Click **Save**. | "Successfully Saved" toast appears; the new contact appears in the Assigned Emergency Contacts list. |
| MYI-023 | Emergency contact Name and Relationship required | P1 | On My Info > Emergency Contacts | 1. Click **Add**. 2. Leave Name and Relationship empty. 3. Click **Save**. | "Required" validation messages appear under Name and Relationship; record not saved. |
| MYI-024 | Edit an existing emergency contact | P1 | At least one emergency contact exists | 1. Click the **Edit** (pencil) icon on a contact. 2. Change the Mobile number. 3. Click **Save**. | "Successfully Updated" toast appears; the updated number shows in the list. |
| MYI-025 | Delete an emergency contact with confirmation | P0 | At least one emergency contact exists | 1. Select the contact checkbox (or row Delete icon). 2. Click **Delete**. 3. Confirm in the "Are you Sure?" dialog. | "Successfully Deleted" toast appears; the contact is removed from the list. |
| MYI-026 | Cancel deletion of emergency contact | P2 | At least one emergency contact exists | 1. Trigger Delete on a contact. 2. Click **Cancel** in the confirmation dialog. | The dialog closes; the contact remains in the list unchanged. |

## Dependents

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-027 | Add a dependent | P0 | On My Info > Dependents | 1. Click **Add**. 2. Enter Name, select Relationship (Child/Other), enter Date of Birth. 3. Click **Save**. | "Successfully Saved" toast appears; dependent appears in the Assigned Dependents list. |
| MYI-028 | Dependent Name and Relationship required | P1 | On My Info > Dependents | 1. Click **Add**. 2. Leave Name and Relationship empty. 3. Click **Save**. | "Required" validation messages appear; record not saved. |
| MYI-029 | Dependent "Other" relationship requires specify field | P2 | On My Info > Dependents | 1. Click **Add**. 2. Select Relationship = Other without specifying. 3. Click **Save**. | A "Required" validation appears for the "Please Specify" field; record not saved. |
| MYI-030 | Dependent Date of Birth cannot be future | P1 | On My Info > Dependents | 1. Click **Add**. 2. Enter a future Date of Birth. 3. Click **Save**. | A "Should be a past date" (or equivalent) validation is shown; record not saved. |
| MYI-031 | Edit a dependent | P1 | At least one dependent exists | 1. Click **Edit** on a dependent. 2. Change the Date of Birth. 3. Click **Save**. | "Successfully Updated" toast appears; updated value reflects in the list. |
| MYI-032 | Delete a dependent with confirmation | P0 | At least one dependent exists | 1. Select dependent and click **Delete**. 2. Confirm in the dialog. | "Successfully Deleted" toast appears; dependent removed from the list. |

## Immigration

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-033 | Add a passport record | P0 | On My Info > Immigration | 1. Click **Add**. 2. Select type = Passport. 3. Enter Number, Issued By (country), Issue Date, Expiry Date. 4. Click **Save**. | "Successfully Saved" toast appears; the record appears in the Assigned Immigration Records list. |
| MYI-034 | Add a visa record | P1 | On My Info > Immigration | 1. Click **Add**. 2. Select type = Visa. 3. Enter Number, Issued By, Issue and Expiry dates. 4. Click **Save**. | "Successfully Saved" toast appears; the visa record appears in the list. |
| MYI-035 | Immigration Number is required | P1 | On My Info > Immigration | 1. Click **Add**. 2. Leave Number empty. 3. Click **Save**. | A "Required" validation appears under Number; record not saved. |
| MYI-036 | Immigration date validation (expiry before issue) | P1 | On My Info > Immigration | 1. Click **Add**. 2. Set Issue Date after Expiry Date. 3. Click **Save**. | A validation message indicates Expiry Date must be after Issue Date; record not saved. |
| MYI-037 | Immigration invalid date format rejected | P2 | On My Info > Immigration | 1. Click **Add**. 2. Type an invalid value in Issue Date. 3. Click **Save**. | A date-format validation message appears; record not saved. |
| MYI-038 | Edit an immigration record | P1 | At least one immigration record exists | 1. Click **Edit** on a record. 2. Change Expiry Date. 3. Click **Save**. | "Successfully Updated" toast appears; change reflected in list. |
| MYI-039 | Delete an immigration record with confirmation | P1 | At least one immigration record exists | 1. Select record and click **Delete**. 2. Confirm in dialog. | "Successfully Deleted" toast appears; record removed. |

## Job

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-040 | Job tab is read-only for self-service (ESS) user | P0 | Logged in as a non-admin ESS user viewing own My Info > Job | 1. Open the **Job** tab. 2. Attempt to change fields (Job Title, Employment Status, Joined Date). | Fields are read-only/disabled and no **Save** button is available; the ESS user cannot modify job data. |
| MYI-041 | Job tab is editable for Admin | P1 | Logged in as Admin editing an employee's Job tab via PIM | 1. Open an employee's Job tab. 2. Change Job Title and Employment Status. 3. Click **Save**. | Fields are editable; "Successfully Updated" toast appears and changes persist. |
| MYI-042 | Job tab displays expected fields | P2 | On Job tab | 1. Inspect the Job tab. | Joined Date, Job Title, Job Category, Sub Unit, Location, Employment Status fields are displayed with the employee's current data. |

## Salary

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-043 | Add a salary component (Admin) | P1 | Admin editing an employee's Salary tab | 1. Click **Add**. 2. Enter Salary Component name, Pay Frequency, select Currency, enter Amount. 3. Click **Save**. | "Successfully Saved" toast appears; the component appears in the Assigned Salary Components grid with the selected currency. |
| MYI-044 | Salary required fields validation | P1 | Admin on Salary > Add | 1. Click **Add**. 2. Leave Salary Component, Pay Frequency, Currency empty. 3. Click **Save**. | "Required" validation messages appear; record not saved. |
| MYI-045 | Salary amount accepts numeric only | P2 | Admin on Salary > Add | 1. Enter non-numeric text in Amount. 2. Click **Save**. | A numeric/format validation message appears; record not saved. |
| MYI-046 | Edit a salary component | P2 | At least one salary component exists | 1. Click **Edit** on a component. 2. Change Amount and Currency. 3. Click **Save**. | "Successfully Updated" toast appears; the grid reflects new amount/currency. |
| MYI-047 | Delete a salary component with confirmation | P1 | At least one salary component exists | 1. Select component and click **Delete**. 2. Confirm in dialog. | "Successfully Deleted" toast appears; component removed from grid. |

## Report-to

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-048 | Add a supervisor | P1 | On My Info > Report-to (admin context) | 1. Under "Assigned Supervisors" click **Add**. 2. Type a name and select from suggestions. 3. Select Reporting Method. 4. Click **Save**. | "Successfully Saved" toast appears; the supervisor appears in the Assigned Supervisors list. |
| MYI-049 | Add a subordinate | P2 | On My Info > Report-to (admin context) | 1. Under "Assigned Subordinates" click **Add**. 2. Select an employee and Reporting Method. 3. Click **Save**. | "Successfully Saved" toast appears; the subordinate appears in the Assigned Subordinates list. |
| MYI-050 | Report-to invalid employee name rejected | P2 | On My Info > Report-to > Add Supervisor | 1. Type a name not in the suggestion list. 2. Click **Save**. | An "Invalid" validation message appears; record not saved. |
| MYI-051 | Delete a report-to entry with confirmation | P2 | At least one supervisor/subordinate exists | 1. Select entry and click **Delete**. 2. Confirm in dialog. | "Successfully Deleted" toast appears; entry removed. |

## Qualifications

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-052 | Add work experience | P1 | On My Info > Qualifications | 1. Under Work Experience click **Add**. 2. Enter Company, Job Title, From/To dates, Comment. 3. Click **Save**. | "Successfully Saved" toast appears; the entry appears in the Work Experience list. |
| MYI-053 | Work experience date validation (To before From) | P2 | On Qualifications > Work Experience > Add | 1. Set To date earlier than From date. 2. Click **Save**. | A validation message indicates To date must be after From date; record not saved. |
| MYI-054 | Add education | P1 | On My Info > Qualifications | 1. Under Education click **Add**. 2. Select Level, enter Institute, Major, Year, GPA. 3. Click **Save**. | "Successfully Saved" toast appears; entry appears in the Education list. |
| MYI-055 | Add skill | P2 | On My Info > Qualifications | 1. Under Skills click **Add**. 2. Select Skill, enter Years of Experience and Comments. 3. Click **Save**. | "Successfully Saved" toast appears; entry appears in the Skills list. |
| MYI-056 | Add language | P2 | On My Info > Qualifications | 1. Under Languages click **Add**. 2. Select Language, Fluency (Reading/Writing/Speaking), Competency. 3. Click **Save**. | "Successfully Saved" toast appears; entry appears in the Languages list. |
| MYI-057 | Edit a qualification entry | P2 | At least one work experience exists | 1. Click **Edit** on a Work Experience entry. 2. Change Job Title. 3. Click **Save**. | "Successfully Updated" toast appears; change reflected in list. |
| MYI-058 | Delete a qualification entry with confirmation | P1 | At least one education/skill/language entry exists | 1. Select an entry and click **Delete**. 2. Confirm in dialog. | "Successfully Deleted" toast appears; entry removed. |
| MYI-059 | Qualification required fields validation | P2 | On Qualifications > any Add form | 1. Open an Add form (e.g., Education). 2. Leave required fields empty. 3. Click **Save**. | "Required" validation messages appear; record not saved. |

## Memberships

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-060 | Add a membership | P1 | On My Info > Memberships | 1. Click **Add**. 2. Select Membership, Subscription Paid By, enter Amount, Currency, Commence Date, Renewal Date. 3. Click **Save**. | "Successfully Saved" toast appears; the membership appears in the Assigned Memberships list. |
| MYI-061 | Membership required field validation | P2 | On Memberships > Add | 1. Click **Add**. 2. Leave Membership empty. 3. Click **Save**. | A "Required" validation appears under Membership; record not saved. |
| MYI-062 | Edit a membership | P2 | At least one membership exists | 1. Click **Edit** on a membership. 2. Change Amount. 3. Click **Save**. | "Successfully Updated" toast appears; change reflected in list. |
| MYI-063 | Delete a membership with confirmation | P2 | At least one membership exists | 1. Select membership and click **Delete**. 2. Confirm in dialog. | "Successfully Deleted" toast appears; membership removed. |

## Attachments

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| MYI-064 | Upload a valid attachment | P0 | On My Info > Personal Details > Attachments section | 1. Click **Add** under Attachments. 2. Choose a valid file (e.g., a small PDF). 3. Enter a Comment. 4. Click **Save**. | "Successfully Saved" toast appears; the file appears in the Attachments grid with File Name, Description, Size, Type, Date Added and Added By populated. |
| MYI-065 | Upload rejects oversized file | P1 | On Attachments > Add | 1. Choose a file larger than the allowed limit (e.g., > 1 MB / configured max). 2. Click **Save**. | A validation message ("Attachment Size Exceeded" / max size) is shown; the file is not uploaded. |
| MYI-066 | Upload with no file selected | P2 | On Attachments > Add | 1. Click **Save** without selecting a file. | A "Required" validation appears for the file field; nothing is uploaded. |
| MYI-067 | Edit attachment description | P1 | At least one attachment exists | 1. Click **Edit** on an attachment row. 2. Change the Comment/Description. 3. Click **Save**. | "Successfully Updated" toast appears; the new description shows in the Description column. |
| MYI-068 | Delete attachment with confirmation | P0 | At least one attachment exists | 1. Select the attachment checkbox and click **Delete** (or row delete icon). 2. Confirm in the "Are you Sure?" dialog. | "Successfully Deleted" toast appears; the attachment is removed from the grid. |
| MYI-069 | Attachments persist after reload | P2 | At least one attachment uploaded | 1. Upload an attachment and note its name. 2. Reload the page and reopen Personal Details. | The uploaded attachment is still listed in the Attachments grid with its metadata intact. |
