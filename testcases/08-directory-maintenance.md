# Directory & Maintenance — Test Cases

Application under test: OrangeHRM (https://opensource-demo.orangehrmlive.com)
Demo credentials: Admin / admin123

## Directory

Module URL: /web/index.php/directory/viewDirectory

### Search & Filters

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| DIR-001 | Open Directory page | P1 | Logged in as Admin | 1. Click Directory in the main menu 2. Observe the page | Directory page loads at /web/index.php/directory/viewDirectory with the heading "Directory". Search panel shows Employee Name, Job Title and Location filters plus Search and Reset buttons. |
| DIR-002 | Search by Employee Name (autocomplete) | P1 | On Directory page | 1. Type a known employee's partial first name in Employee Name 2. Wait for the autocomplete dropdown 3. Select a suggested employee 4. Click Search | Autocomplete lists matching employees as you type. After selecting and searching, the result cards show only the chosen employee. |
| DIR-003 | Search by Job Title only | P1 | On Directory page | 1. Open the Job Title dropdown 2. Select a job title that has employees 3. Click Search | Result cards show only employees holding the selected job title; each card displays that job title. |
| DIR-004 | Search by Location only | P1 | On Directory page | 1. Open the Location dropdown 2. Select a location 3. Click Search | Result cards show only employees assigned to the selected location; each card displays that location. |
| DIR-005 | Combined search (Job Title + Location) | P1 | On Directory page | 1. Select a Job Title 2. Select a Location 3. Click Search | Results match BOTH criteria (correct job title AND location). Cards not matching both are excluded. |
| DIR-006 | Combined search (Employee Name + Job Title + Location) | P2 | On Directory page | 1. Select an employee via Employee Name autocomplete 2. Select that employee's Job Title 3. Select that employee's Location 4. Click Search | Single matching employee card is returned. |
| DIR-007 | Autocomplete shows "No Records Found" for unknown name | P2 | On Directory page | 1. Type a random non-existent string (e.g. "zzzzz") in Employee Name 2. Observe the dropdown | Autocomplete shows "No Records Found" and no selectable suggestion appears. |
| DIR-008 | Autocomplete requires a valid selection | P2 | On Directory page | 1. Type a partial name but do NOT select from the dropdown 2. Click Search | Field shows the validation message "Invalid" and the search is not executed until a valid suggestion is selected. |
| DIR-009 | Search with no filters returns all employees | P2 | On Directory page, no filters set | 1. Leave all filters empty 2. Click Search | All employees are returned as cards; the record/results count reflects the full directory. |
| DIR-010 | Search combination with no matches | P1 | On Directory page | 1. Select a Job Title and a Location that have no common employee 2. Click Search | "No Records Found" message is shown and no cards are displayed. |

### Reset & Results Display

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| DIR-011 | Reset clears all filters | P1 | Filters set with values, results displayed | 1. Set Employee Name, Job Title and Location 2. Click Search 3. Click Reset | All three filters are cleared to their default/empty state. |
| DIR-012 | Card display correctness | P1 | A search returning at least one result | 1. Run any search that returns results 2. Inspect a result card | Each card shows the employee name, job title and location correctly, matching that employee's profile data. |
| DIR-013 | Card shows employee photo/placeholder | P2 | A search returning results | 1. Run a search 2. Inspect cards | Each card shows the employee photo, or a default placeholder avatar when no photo is set. |
| DIR-014 | Pagination with many results | P2 | Directory has more employees than one page holds | 1. Search with no filters (all employees) 2. Scroll to the pager 3. Navigate to the next page | Records are paginated; the pager navigates between pages and cards update accordingly. The total record count is shown. |
| DIR-015 | Read-only: no edit/delete affordance | P1 | A search returning results | 1. Inspect result cards and the page 2. Attempt to click a card | No Edit, Delete, Add or Save controls exist. Cards are read-only lookup items with no editable fields. |
| DIR-016 | Job Title dropdown lists only configured titles | P2 | On Directory page | 1. Open the Job Title dropdown 2. Review options | Dropdown lists configured job titles from Admin > Job > Job Titles; no free-text entry is allowed. |
| DIR-017 | Location dropdown lists configured locations | P2 | On Directory page | 1. Open the Location dropdown 2. Review options | Dropdown lists configured locations from Admin > Organization > Locations; no free-text entry is allowed. |
| DIR-018 | Filters persist after search | P2 | A search has been run | 1. Run a search with selected filters 2. Observe the filter panel | Selected filter values remain shown in the panel after results render (until Reset is clicked). |

## Maintenance

Module URL: /web/index.php/maintenance/purgeEmployee

### Administrator Access (Re-authentication)

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| MNT-001 | Re-auth screen appears on entry | P0 | Logged in as Admin | 1. Click Maintenance in the main menu | "Administrator Access" screen is shown requesting Username and Password, with Confirm and Cancel buttons, before any maintenance content is accessible. |
| MNT-002 | Correct password grants access | P0 | On Administrator Access screen | 1. Enter Admin username 2. Enter password admin123 3. Click Confirm | Access is granted; the Maintenance module loads showing Purge Records and Access Records options. |
| MNT-003 | Wrong password rejected | P0 | On Administrator Access screen | 1. Enter Admin username 2. Enter an incorrect password 3. Click Confirm | Access is denied with an "Invalid credentials"-style error; the user remains on the Administrator Access screen. |
| MNT-004 | Empty fields validation | P1 | On Administrator Access screen | 1. Leave Username and/or Password empty 2. Click Confirm | "Required" validation messages appear; access is not granted. |
| MNT-005 | Cancel returns from re-auth | P1 | On Administrator Access screen | 1. Click Cancel | The user is navigated away from the Administrator Access screen (e.g. back to Dashboard) without entering Maintenance. |
| MNT-006 | Re-auth required again after leaving | P1 | Authenticated into Maintenance | 1. Enter Maintenance with correct password 2. Navigate to another module 3. Return to Maintenance | The Administrator Access screen is shown again, requiring re-authentication. |

### Purge Employee Records

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| MNT-007 | Open Purge Employee Records | P0 | Authenticated into Maintenance | 1. Click Purge Records 2. Select Purge Employee Records | Purge Employee Records form is shown with date/criteria selection and a Purge action. |
| MNT-008 | Select records by date and search | P1 | On Purge Employee Records | 1. Choose a "purge records older than" date/criteria 2. Search/preview matching records | Records matching the selected criteria are listed for purge selection. |
| MNT-009 | Purge confirmation dialog appears | P0 | Records selected for purge | 1. Select one or more employee records 2. Click Purge | A confirmation dialog appears warning the action is destructive/irreversible, with confirm and cancel choices. |
| MNT-010 | Confirm purge deletes records | P0 | Confirmation dialog shown | 1. Click the confirm option in the dialog | Selected employee records are purged; a success message is shown and the purged records no longer appear. |
| MNT-011 | Cancel purge keeps records | P0 | Confirmation dialog shown | 1. Click cancel/dismiss in the confirmation dialog | No records are deleted; data remains intact. |
| MNT-012 | Purge with no selection blocked | P1 | On Purge Employee Records | 1. Do not select any record 2. Click Purge | A validation/notice indicates a selection is required; nothing is purged. |
| MNT-013 | Irreversibility warning present | P0 | Confirmation dialog shown | 1. Read the confirmation dialog text | The dialog clearly warns that purging permanently deletes data and cannot be undone. |

### Purge Candidate Records

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| MNT-014 | Open Purge Candidate Records | P0 | Authenticated into Maintenance | 1. Click Purge Records 2. Select Purge Candidate Records | Purge Candidate Records form is shown with date/criteria selection and a Purge action. |
| MNT-015 | Select candidate records by criteria | P1 | On Purge Candidate Records | 1. Choose date/criteria 2. Search matching candidate records | Matching candidate records are listed for selection. |
| MNT-016 | Confirm candidate purge | P0 | Candidate records selected | 1. Select records 2. Click Purge 3. Confirm in the dialog | Selected candidate records are purged with a success message; an irreversibility warning was shown before deletion. |
| MNT-017 | Cancel candidate purge | P0 | Confirmation dialog shown | 1. Click cancel in the dialog | No candidate records are deleted. |

### Access Records & Permissions

| ID | Title | Priority | Preconditions | Steps | Expected Result |
|----|-------|----------|---------------|-------|-----------------|
| MNT-018 | Open Access Records | P1 | Authenticated into Maintenance | 1. Click Access Records | The Access Records section loads, allowing an employee to be selected to view/download their data. |
| MNT-019 | Search employee in Access Records | P1 | On Access Records | 1. Enter an employee name via autocomplete 2. Submit | The selected employee's accessible records/data are displayed or made available for download. |
| MNT-020 | Download employee data | P2 | Employee selected in Access Records | 1. Trigger the download action | A data file (e.g. report/PDF) is downloaded for the selected employee. |
| MNT-021 | Non-admin cannot access Maintenance | P0 | Logged in as a non-admin (ESS) user | 1. Attempt to open /web/index.php/maintenance/purgeEmployee directly | Access is denied / Maintenance is not shown in the menu; the user cannot reach purge functions. |
| MNT-022 | Direct URL access requires re-auth | P0 | Logged in as Admin, not yet re-authenticated | 1. Paste the Maintenance URL directly into the browser | The Administrator Access screen is enforced; maintenance content is not reachable without confirming the password. |
| MNT-023 | Session expiry forces re-login | P1 | Authenticated into Maintenance | 1. Let the session time out 2. Attempt a purge or navigation | The user is redirected to login; no destructive action proceeds on an expired session. |
| MNT-024 | Purge is logged/auditable | P2 | A purge has been performed | 1. Perform a purge 2. Review success feedback | The system confirms the purge completed; purged data is permanently removed (verified by re-searching the criteria — no records return). |
