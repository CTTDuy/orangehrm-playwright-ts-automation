import { test, expect } from '../../fixtures/test';
import { uniqueName, uniqueToken } from '../../fixtures/data';

/**
 * Recruitment · P0 critical path.
 * Covers Candidates (list, add, validation, email validation, delete) and Vacancies.
 * Create-and-clean-up: every candidate this run creates is deleted in afterEach.
 */
test.describe('Recruitment', { tag: '@P0' }, () => {
  const created: string[] = [];

  test.afterEach(async ({ recruitment }) => {
    for (const name of created.splice(0)) {
      await recruitment.deleteCandidate(name).catch(() => {});
    }
  });

  test('Candidates page loads with table (REC-001)', async ({ recruitment }) => {
    await recruitment.gotoCandidates();
    await expect(recruitment.addButton).toBeVisible();
    const header = recruitment.page.locator('.oxd-table-header');
    await expect(header).toContainText('Candidate');
    await expect(header).toContainText('Vacancy');
  });

  test('Candidates search filters are present (REC-002)', async ({ recruitment }) => {
    await recruitment.gotoCandidates();
    await expect(recruitment.page.locator('.oxd-input-group', { hasText: 'Job Title' })).toBeVisible();
    await expect(recruitment.page.locator('.oxd-input-group', { hasText: 'Candidate Name' })).toBeVisible();
    await expect(recruitment.searchButton).toBeVisible();
  });

  test('Add Candidate form opens with name and email fields (REC-003)', async ({ recruitment }) => {
    await recruitment.gotoAddCandidate();
    await expect(recruitment.firstName).toBeVisible();
    await expect(recruitment.lastName).toBeVisible();
    await expect(recruitment.page.locator('.oxd-input-group', { hasText: 'Email' }).first()).toBeVisible();
    await expect(recruitment.saveButton).toBeVisible();
  });

  test('Add Candidate empty required shows errors (REC-004)', async ({ recruitment }) => {
    await recruitment.gotoAddCandidate();
    await recruitment.saveButton.click();
    await expect(recruitment.requiredErrors.first()).toBeVisible();
  });

  test('Add Candidate with invalid email is rejected (REC-005)', async ({ recruitment }) => {
    const { first, last } = uniqueName();
    await recruitment.gotoAddCandidate();
    await recruitment.firstName.fill(first);
    await recruitment.lastName.fill(last);
    await recruitment.fillByLabel('Email', 'not-an-email');
    await recruitment.saveButton.click();
    await expect(recruitment.page.getByText('Expected format: admin@example.com')).toBeVisible();
  });

  test('add a candidate then verify it is listed (REC-006)', async ({ recruitment }) => {
    const { first, last } = uniqueName();
    const email = `${uniqueToken('cand')}@example.com`;
    await recruitment.gotoAddCandidate();
    await recruitment.addCandidate({ first, last, email });
    created.push(last);
    await recruitment.expectSuccessToast();
    await recruitment.expectCandidateListed(last);
  });

  test('delete a created candidate removes it from the list (REC-007)', async ({ recruitment }) => {
    const { first, last } = uniqueName();
    const email = `${uniqueToken('cand')}@example.com`;
    await recruitment.gotoAddCandidate();
    await recruitment.addCandidate({ first, last, email });
    await recruitment.expectCandidateListed(last);
    await recruitment.deleteCandidate(last);
    // The success toast is transient on the slow demo; assert the row is gone
    // (deterministic) as the proof of deletion.
    await recruitment.expectCandidateNotListed(last);
  });

  test('Vacancies tab loads with table (REC-008)', async ({ recruitment }) => {
    await recruitment.gotoVacancies();
    await expect(recruitment.addButton).toBeVisible();
    await expect(recruitment.page.locator('.oxd-table-header')).toContainText('Vacancy');
  });
});
