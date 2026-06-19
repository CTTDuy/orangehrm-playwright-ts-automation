import { test, expect } from '../../fixtures/test';
import { uniqueUsername, STRONG_PASSWORD } from '../../fixtures/data';

/**
 * Admin · User Management — P0 critical path.
 * Maps to ADM-001..ADM-006 (open page, add user, validation, duplicate, delete).
 * Create-and-clean-up: every user this test makes is deleted in afterEach.
 */
test.describe('Admin · User Management', { tag: '@P0' }, () => {
  const created: string[] = [];

  test.afterEach(async ({ admin }) => {
    // Clean up any users this run created, so the shared demo stays tidy.
    for (const username of created.splice(0)) {
      await admin.deleteUser(username).catch(() => {});
    }
  });

  test('System Users page loads with search + table (ADM-001)', async ({ admin }) => {
    await admin.goto();
    await expect(admin.addButton).toBeVisible();
    await expect(admin.searchButton).toBeVisible();
    await expect(admin.page.locator('.oxd-table-header')).toContainText('Username');
  });

  test('add ESS user then verify it is listed (ADM-003)', async ({ admin }) => {
    const username = uniqueUsername();
    await admin.goto();
    await admin.addUser({
      role: 'ESS',
      employeeName: 'a', // autocomplete picks first matching employee
      status: 'Enabled',
      username,
      password: STRONG_PASSWORD,
    });
    created.push(username);
    await admin.expectSuccessToast();
    await admin.expectUserListed(username);
  });

  test('add user with all fields empty shows Required errors (ADM-004)', async ({ admin }) => {
    await admin.goto();
    await admin.addButton.click();
    await admin.waitForReady();
    await admin.clickButton('Save');
    // Several "Required" messages must appear; user is not saved.
    await expect(admin.requiredErrors.first()).toBeVisible();
    expect(await admin.requiredErrors.count()).toBeGreaterThanOrEqual(3);
  });

  test('duplicate username is rejected (ADM-006)', async ({ admin }) => {
    await admin.goto();
    await admin.addButton.click();
    await admin.waitForReady();
    await admin.selectByLabel('User Role', 'ESS');
    await admin.pickAutocomplete('Employee Name', 'a');
    await admin.selectByLabel('Status', 'Enabled');
    await admin.fillByLabel('Username', 'Admin'); // already exists
    const pw = admin.page.locator('.oxd-input-group', { hasText: 'Password' });
    await pw.nth(0).locator('input[type=password]').fill(STRONG_PASSWORD);
    await pw.nth(1).locator('input[type=password]').fill(STRONG_PASSWORD);
    await admin.clickButton('Save');
    await expect(admin.page.getByText('Already exists')).toBeVisible();
  });
});
