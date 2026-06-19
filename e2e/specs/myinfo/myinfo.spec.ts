import { test, expect } from '../../fixtures/test';
import { uniqueToken } from '../../fixtures/data';

/**
 * My Info · P0 — the logged-in user's own profile.
 * Mostly read-only smoke; the one mutation (Other Id) is always restored to its
 * original value at the end of the test (cleanup-by-restore), so the shared
 * demo profile is left untouched.
 */
test.describe('My Info', { tag: '@P0' }, () => {
  test('Personal Details loads with own name + Save (MYINFO-001)', async ({ myinfo }) => {
    await myinfo.gotoPersonalDetails();
    await expect(myinfo.page).toHaveURL(/viewPersonalDetails/);
    await expect(myinfo.firstName).toBeVisible();
    await expect(await myinfo.firstName.inputValue()).not.toBe('');
    await expect(myinfo.saveButton()).toBeVisible();
  });

  test('Personal Details shows the employee full name header (MYINFO-002)', async ({ myinfo }) => {
    await myinfo.gotoPersonalDetails();
    await expect(myinfo.fullNameHeader()).toBeVisible();
    await expect(await myinfo.fullNameHeader().textContent()).not.toBe('');
  });

  test('Attachments section is present on Personal Details (MYINFO-003)', async ({ myinfo }) => {
    await myinfo.gotoPersonalDetails();
    await expect(myinfo.attachmentsSection()).toBeVisible();
  });

  test('Contact Details tab loads (MYINFO-004)', async ({ myinfo }) => {
    await myinfo.gotoPersonalDetails();
    await myinfo.openInfoTab('Contact Details');
    await expect(myinfo.page).toHaveURL(/contactDetails/);
    await expect(myinfo.page.getByText('Contact Details', { exact: true }).first()).toBeVisible();
  });

  test('edit then restore the Other Id field (MYINFO-005)', async ({ myinfo }) => {
    await myinfo.gotoPersonalDetails();
    const original = await myinfo.getOtherId();
    const probe = uniqueToken('id');
    try {
      await myinfo.setOtherId(probe);
      await myinfo.expectSuccessToast();
      await myinfo.page.reload({ waitUntil: 'domcontentloaded' });
      await myinfo.waitForReady();
      // The form hydrates async after reload; wait for the saved value to load.
      expect(await myinfo.getOtherIdWhenLoaded(probe)).toBe(probe);
    } finally {
      // Cleanup-by-restore: put the original value back regardless of outcome.
      await myinfo.setOtherId(original).catch(() => {});
    }
  });
});
