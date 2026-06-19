# Recruitment Module — Test Cases

Scope: Functional test cases for the OrangeHRM Recruitment module (Candidates and Vacancies sub-tabs) covering Add Candidate with validation, candidate search/filter/pagination/sort, the full candidate workflow (shortlist, schedule interview, pass/fail, offer, hire, reject), and Vacancies CRUD including required/duplicate validation, edit, delete with confirmation, and active/published toggle behavior. Target: https://opensource-demo.orangehrmlive.com (Admin/admin123).

## Add Candidate

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| REC-001 | Add candidate with all valid required fields | P0 | Logged in as Admin; at least one published vacancy exists | 1. Go to Recruitment > Candidates. 2. Click Add. 3. Enter First Name and Last Name. 4. Enter a valid Email. 5. Select a Vacancy. 6. Tick the consent checkbox. 7. Click Save. | Candidate is created; page navigates to the candidate profile / management screen showing the workflow with status "Application Initiated"; a success toast is shown. |
| REC-002 | Add candidate with all fields populated | P1 | Logged in as Admin; a published vacancy exists | 1. Open Add Candidate. 2. Fill First, Middle, Last Name. 3. Enter Email and Contact Number. 4. Select Vacancy. 5. Upload a valid resume. 6. Enter Keywords. 7. Pick Date of Application. 8. Enter Notes. 9. Tick consent. 10. Click Save. | Candidate is saved with all entered values persisted and visible on the candidate profile; status is "Application Initiated". |
| REC-003 | First Name is required | P0 | Logged in as Admin | 1. Open Add Candidate. 2. Leave First Name empty, fill Last Name and Email. 3. Click Save. | "Required" validation message is shown under First Name; the candidate is not saved. |
| REC-004 | Last Name is required | P0 | Logged in as Admin | 1. Open Add Candidate. 2. Fill First Name, leave Last Name empty. 3. Click Save. | "Required" validation message is shown under Last Name; the candidate is not saved. |
| REC-005 | Email is required | P0 | Logged in as Admin | 1. Open Add Candidate. 2. Fill First and Last Name, leave Email empty. 3. Click Save. | "Required" validation message is shown under Email; the candidate is not saved. |
| REC-006 | Invalid email format is rejected | P0 | Logged in as Admin | 1. Open Add Candidate. 2. Enter First/Last Name. 3. Enter Email "abc@" (or "abc.com"). 4. Click Save. | "Expected format: admin@example.com" validation message is shown; the candidate is not saved. |
| REC-007 | Upload a valid resume file type | P1 | Logged in as Admin | 1. Open Add Candidate. 2. Fill required fields. 3. In Resume, browse and select a valid file (.doc/.docx/.pdf). 4. Save. | File is accepted with no file-type error; candidate is saved and the resume is attached to the profile. |
| REC-008 | Reject invalid resume file type | P1 | Logged in as Admin | 1. Open Add Candidate. 2. Fill required fields. 3. Attempt to upload an unsupported file type (e.g. .exe/.png). 4. Save. | A file-type/attachment validation error is shown; candidate is not saved with the invalid attachment. |
| REC-009 | Reject resume exceeding max file size | P2 | Logged in as Admin | 1. Open Add Candidate. 2. Fill required fields. 3. Upload a resume larger than the allowed size (1MB). 4. Save. | "Attachment size exceeded" validation message is shown; candidate is not saved. |
| REC-010 | Duplicate candidate (same email/name) | P1 | Logged in as Admin; a candidate already exists | 1. Open Add Candidate. 2. Enter the same First/Last Name and Email as an existing candidate. 3. Save. | System either blocks with a duplicate message or creates a second record; result is consistent and documented (no crash). Observe and record actual behavior. |
| REC-011 | Consent checkbox state is saved | P2 | Logged in as Admin | 1. Open Add Candidate. 2. Fill required fields. 3. Leave consent unticked. 4. Save. 5. Re-open the candidate. | Candidate saves; the consent value reflects the unticked state on the profile (consent is optional but persisted). |
| REC-012 | Contact Number accepts valid phone, rejects letters | P2 | Logged in as Admin | 1. Open Add Candidate. 2. Fill required fields. 3. Enter "abc!@#" in Contact Number. 4. Save. | A validation error is shown for Contact Number (allowed characters only); valid numeric input is accepted. |
| REC-013 | Date of Application defaults to today | P2 | Logged in as Admin; today is 2026-06-16 | 1. Open Add Candidate. | The Date of Application field is pre-filled with the current date (2026-06-16) in YYYY-MM-DD format. |
| REC-014 | Cancel discards Add Candidate | P2 | Logged in as Admin | 1. Open Add Candidate. 2. Fill some fields. 3. Click Cancel. | Form is discarded; user returns to the Candidates list; no new candidate is created. |
| REC-015 | Vacancy dropdown lists only valid vacancies | P2 | Logged in as Admin | 1. Open Add Candidate. 2. Open the Vacancy dropdown. | Dropdown lists existing active/published vacancies for selection; selecting one populates the field. |

## Candidates Search

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| REC-016 | Search by Job Title | P1 | Logged in as Admin; candidates exist for a known job title | 1. Go to Candidates. 2. Select a Job Title. 3. Click Search. | Results table shows only candidates whose vacancy matches the selected job title. |
| REC-017 | Search by Vacancy | P1 | Logged in as Admin; candidates exist for a known vacancy | 1. On Candidates, select a Vacancy. 2. Click Search. | Results show only candidates applied to the selected vacancy. |
| REC-018 | Search by Hiring Manager | P1 | Logged in as Admin | 1. Select a Hiring Manager (type-ahead). 2. Click Search. | Results show only candidates for vacancies managed by that hiring manager. |
| REC-019 | Search by Status | P1 | Logged in as Admin; candidates in various statuses exist | 1. Select a Status (e.g. Shortlisted). 2. Click Search. | Results show only candidates currently in the selected status. |
| REC-020 | Search by Candidate Name (type-ahead) | P1 | Logged in as Admin; a known candidate exists | 1. Type a candidate name in Candidate Name. 2. Select a suggestion. 3. Click Search. | Results show the matching candidate(s) only. |
| REC-021 | Search by Keywords | P2 | Logged in as Admin; a candidate has known keywords | 1. Enter a keyword used on a candidate. 2. Click Search. | Results show candidates whose keywords match the entered term. |
| REC-022 | Search by Date of Application range | P1 | Logged in as Admin | 1. Enter a From and To Date of Application. 2. Click Search. | Results show only candidates whose application date falls within the range. |
| REC-023 | Search by Method of Application | P2 | Logged in as Admin | 1. Select a Method of Application. 2. Click Search. | Results filtered to candidates added via the selected method. |
| REC-024 | Combined multi-filter search | P2 | Logged in as Admin | 1. Select Vacancy AND Status together. 2. Click Search. | Results satisfy all selected criteria simultaneously (AND logic). |
| REC-025 | Search with no matches | P2 | Logged in as Admin | 1. Enter a candidate name that does not exist. 2. Click Search. | Table shows "No Records Found"; record count is zero. |
| REC-026 | Reset clears all filters | P1 | Logged in as Admin; filters applied | 1. Apply several filters and search. 2. Click Reset. | All filter fields clear and the table reloads with the full unfiltered candidate list. |
| REC-027 | Pagination navigates pages | P2 | Logged in as Admin; more than one page of candidates exists | 1. On Candidates results, click next page / page 2. | Next set of records loads; page indicator updates; previous page can be returned to. |
| REC-028 | Sort by a sortable column | P2 | Logged in as Admin; multiple candidates exist | 1. Click a sortable column header (e.g. Candidate or Date of Application). | Rows reorder ascending; clicking again reorders descending. |
| REC-029 | Record count reflects filtered results | P2 | Logged in as Admin | 1. Apply a filter and search. | The "(N) Record(s) Found" count matches the number of rows displayed. |

## Candidate Workflow

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| REC-030 | Shortlist an initiated candidate | P0 | Candidate exists in "Application Initiated" status | 1. Open the candidate profile. 2. Click Shortlist. 3. Add optional notes. 4. Confirm/Save. | Status changes to "Shortlisted"; the Shortlist event is recorded; only forward-valid actions are now offered (Schedule Interview, Reject). |
| REC-031 | Reject an initiated candidate | P1 | Candidate in "Application Initiated" | 1. Open candidate. 2. Click Reject. 3. Add notes. 4. Save. | Status changes to "Rejected"; no further forward actions are available. |
| REC-032 | Schedule interview for shortlisted candidate | P0 | Candidate in "Shortlisted" status | 1. Open candidate. 2. Click Schedule Interview. 3. Enter Interview Title, Interviewer(s), Date, Time. 4. Save. | Status changes to "Interview Scheduled"; the interview details (date/time/interviewer) are recorded on the profile. |
| REC-033 | Schedule interview requires interview title | P1 | Candidate in "Shortlisted" | 1. Click Schedule Interview. 2. Leave Interview Title empty, fill other fields. 3. Save. | "Required" validation shows for Interview Title; interview is not scheduled. |
| REC-034 | Schedule interview requires interviewer | P1 | Candidate in "Shortlisted" | 1. Click Schedule Interview. 2. Leave Interviewer empty. 3. Save. | "Required" validation shows for Interviewer; interview is not scheduled. |
| REC-035 | Schedule interview requires date | P1 | Candidate in "Shortlisted" | 1. Click Schedule Interview. 2. Clear the Date field. 3. Save. | "Required"/format validation shows for Date; interview is not scheduled. |
| REC-036 | Invalid interview time rejected | P2 | Candidate in "Shortlisted" | 1. Schedule Interview. 2. Enter an invalid time (e.g. "99:99"). 3. Save. | Time validation error is shown; interview is not scheduled. |
| REC-037 | Mark interview passed | P0 | Candidate in "Interview Scheduled" | 1. Open candidate. 2. Click Mark Interview Passed. 3. Add notes. 4. Save. | Status changes to "Interview Passed"; Offer Job and Reject actions become available. |
| REC-038 | Mark interview failed | P1 | Candidate in "Interview Scheduled" | 1. Open candidate. 2. Click Mark Interview Failed. 3. Save. | Status changes to "Interview Failed"; no forward (offer/hire) action is available; candidate may be rejected. |
| REC-039 | Offer job to passed candidate | P0 | Candidate in "Interview Passed" | 1. Open candidate. 2. Click Offer Job. 3. Add notes. 4. Save. | Status changes to "Job Offered"; Hire and Reject actions become available. |
| REC-040 | Hire an offered candidate | P0 | Candidate in "Job Offered" | 1. Open candidate. 2. Click Hire. 3. Confirm. | Status changes to "Hired"; the workflow is complete; no further forward action is offered. |
| REC-041 | Reject after job offered | P1 | Candidate in "Job Offered" | 1. Open candidate. 2. Click Reject. 3. Save. | Status changes to "Rejected"; candidate is not hired. |
| REC-042 | Workflow actions are status-gated | P1 | Candidate in "Application Initiated" | 1. Open candidate. 2. Inspect available action buttons. | Only valid next-step actions appear (Shortlist, Reject); out-of-order actions like Hire or Offer Job are not shown. |
| REC-043 | Each transition is logged in history | P2 | Candidate that has gone through multiple statuses | 1. Open the candidate. 2. View the interview/activity history. | Every status change (shortlist, interview, pass, offer, hire) is listed with timestamp/notes. |
| REC-044 | Notes attached at a transition persist | P2 | Candidate in any actionable status | 1. Perform a transition adding a note. 2. Re-open the candidate. | The note is saved and visible against the corresponding workflow step. |
| REC-045 | Cancel a transition leaves status unchanged | P2 | Candidate in "Shortlisted" | 1. Click Schedule Interview. 2. Click Cancel without saving. | No status change occurs; candidate remains "Shortlisted". |

## Vacancies CRUD

| ID | Title | Priority | Preconditions | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- |
| REC-046 | Add a vacancy with valid data | P0 | Logged in as Admin; a Job Title exists in Admin > Job | 1. Go to Recruitment > Vacancies. 2. Click Add. 3. Select Job Title. 4. Enter Vacancy Name. 5. Select Hiring Manager. 6. Enter No. of Positions and Description. 7. Save. | Vacancy is created and appears in the Vacancies list; success toast is shown. |
| REC-047 | Job Title is required for vacancy | P0 | Logged in as Admin | 1. Open Add Vacancy. 2. Leave Job Title empty, fill Vacancy Name and Hiring Manager. 3. Save. | "Required" validation shows for Job Title; vacancy is not saved. |
| REC-048 | Vacancy Name is required | P0 | Logged in as Admin | 1. Open Add Vacancy. 2. Leave Vacancy Name empty. 3. Save. | "Required" validation shows for Vacancy Name; vacancy is not saved. |
| REC-049 | Hiring Manager is required | P1 | Logged in as Admin | 1. Open Add Vacancy. 2. Leave Hiring Manager empty. 3. Save. | "Required" validation shows for Hiring Manager; vacancy is not saved. |
| REC-050 | No. of Positions accepts only numbers | P2 | Logged in as Admin | 1. Open Add Vacancy. 2. Enter non-numeric text in No. of Positions. 3. Save. | Validation error is shown; only numeric values are accepted. |
| REC-051 | Duplicate vacancy name is handled | P1 | Logged in as Admin; a vacancy with a known name exists | 1. Open Add Vacancy. 2. Enter the same Vacancy Name as an existing one. 3. Save. | System blocks with a duplicate/uniqueness message or behaves consistently per spec (no crash); record actual behavior. |
| REC-052 | Edit an existing vacancy | P1 | At least one vacancy exists | 1. On Vacancies, click Edit on a vacancy. 2. Change Description and No. of Positions. 3. Save. | Changes are persisted and reflected in the list/detail; success toast shown. |
| REC-053 | Delete vacancy shows confirmation | P1 | A deletable vacancy exists | 1. On Vacancies, select a vacancy and click Delete (trash). | A confirmation dialog ("Are you sure?") appears before deletion. |
| REC-054 | Confirm delete removes vacancy | P1 | Confirmation dialog from REC-053 is open | 1. Click Yes, Delete in the confirmation dialog. | Vacancy is removed from the list; success toast shows record deleted. |
| REC-055 | Cancel delete keeps vacancy | P2 | Confirmation dialog is open | 1. Click Cancel/No in the confirmation dialog. | Dialog closes; vacancy remains in the list unchanged. |
| REC-056 | Active toggle controls availability | P1 | A vacancy exists | 1. Edit a vacancy. 2. Turn Active OFF. 3. Save. 4. Open Add Candidate and check the Vacancy dropdown. | An inactive vacancy is not selectable for new candidates; turning Active ON makes it selectable again. |
| REC-057 | Published toggle controls public listing | P1 | A vacancy exists | 1. Edit a vacancy. 2. Turn "Published in RSS Feed and Web Page" ON. 3. Save. | The vacancy is flagged as published; the public job listing reflects it. Turning it OFF removes it from the public page. |
| REC-058 | Publish requires Active | P2 | A vacancy exists | 1. Edit a vacancy. 2. Turn Active OFF. 3. Attempt to keep/turn Published ON. 4. Save. | Published cannot be ON while Active is OFF (Published is disabled/auto-cleared); behavior is consistent. |
| REC-059 | Search vacancies by Job Title and Status | P2 | Multiple vacancies exist | 1. On Vacancies, select a Job Title and/or Status. 2. Click Search. | Results show only vacancies matching the filters; Reset restores the full list. |
| REC-060 | Vacancy with candidates blocks/cascades on delete | P2 | A vacancy that has candidates assigned exists | 1. Attempt to delete a vacancy that has candidates. 2. Confirm. | System either prevents deletion with a message or cascades consistently; no orphaned/broken records; record actual behavior. |
