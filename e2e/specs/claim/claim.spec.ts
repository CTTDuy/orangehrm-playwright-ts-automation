import { test, expect } from '../../fixtures/test';
import { uniqueToken } from '../../fixtures/data';

/**
 * Claim — P0 critical path.
 * Covers: Employee Claims page, Submit Claim form + validation, Assign Claim page,
 * Configuration > Events list and CRUD (add/verify/delete).
 * Create-and-clean-up: every Event this run makes is deleted in afterEach.
 */
test.describe('Claim', { tag: '@P0' }, () => {
  const createdEvents: string[] = [];

  test.afterEach(async ({ claim }) => {
    for (const name of createdEvents.splice(0)) {
      await claim.deleteEvent(name).catch(() => {});
    }
  });

  test('Employee Claims page loads with search + table (CLM-001)', async ({ claim }) => {
    await claim.gotoEmployeeClaims();
    await expect(claim.searchButton).toBeVisible();
    await expect(claim.resetButton).toBeVisible();
    await expect(claim.page.locator('.oxd-table-header')).toContainText('Reference Id');
    await expect(claim.page.locator('.oxd-table-header')).toContainText('Employee Name');
  });

  test('Employee Claims search exposes Reference Id and Status filters (CLM-002)', async ({ claim }) => {
    await claim.gotoEmployeeClaims();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Reference Id' })).toBeVisible();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Status' })).toBeVisible();
  });

  test('Submit Claim form loads with Event / Currency / Remarks (CLM-003)', async ({ claim }) => {
    await claim.gotoSubmitClaim();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Event' })).toBeVisible();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Currency' })).toBeVisible();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Remarks' })).toBeVisible();
    await expect(claim.createButton).toBeVisible();
  });

  test('Submit Claim empty required shows errors (CLM-004)', async ({ claim }) => {
    await claim.gotoSubmitClaim();
    await claim.clickButton('Create');
    await expect(claim.requiredErrors.first()).toBeVisible();
    expect(await claim.requiredErrors.count()).toBeGreaterThanOrEqual(1);
  });

  test('Assign Claim page loads with Employee Name / Event / Currency (CLM-005)', async ({ claim }) => {
    await claim.gotoAssignClaim();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Employee Name' })).toBeVisible();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Event' })).toBeVisible();
    await expect(claim.page.locator('.oxd-input-group', { hasText: 'Currency' })).toBeVisible();
  });

  test('Assign Claim empty required shows errors (CLM-006)', async ({ claim }) => {
    await claim.gotoAssignClaim();
    await claim.clickButton('Create');
    await expect(claim.requiredErrors.first()).toBeVisible();
  });

  test('Configuration > Events page loads with list (CLM-007)', async ({ claim }) => {
    await claim.gotoEvents();
    await expect(claim.addButton).toBeVisible();
    await expect(claim.page.locator('.oxd-table-header')).toBeVisible();
  });

  test('add an Event then verify it is listed (CLM-008)', async ({ claim }) => {
    const name = uniqueToken('Event');
    await claim.addEvent(name);
    createdEvents.push(name);
    await claim.expectSuccessToast();
    await claim.gotoEvents();
    await claim.expectEventListed(name);
  });

  test('add Event with empty name shows Required error (CLM-009)', async ({ claim }) => {
    await claim.gotoEvents();
    await claim.addButton.click();
    await claim.waitForReady();
    await claim.clickButton('Save');
    await expect(claim.requiredErrors.first()).toBeVisible();
  });
});
