import { test, expect } from '../../fixtures/test';
import { uniqueName } from '../../fixtures/data';

/**
 * PIM · Employee — P0 critical path.
 * Maps to PIM add/list/validation/delete. Create-and-clean-up per run.
 */
test.describe('PIM · Employee', { tag: '@P0' }, () => {
  const created: string[] = [];

  test.afterEach(async ({ pim }) => {
    for (const name of created.splice(0)) {
      await pim.deleteEmployee(name).catch(() => {});
    }
  });

  test('Employee List loads with table (PIM-smoke)', async ({ pim }) => {
    await pim.gotoList();
    // OXD renders headers as .oxd-table-th; wait for the grid to populate.
    const header = pim.page.locator('.oxd-table-header');
    await expect(header).toBeVisible();
    await expect(header).toContainText('Last Name');
    await expect(header).toContainText('Job Title');
  });

  test('add employee then verify it is listed (PIM-add)', async ({ pim }) => {
    const { first, last } = uniqueName();
    const empId = await pim.addEmployee(first, last);
    created.push(last);
    expect(empId).not.toBe('');
    await pim.expectEmployeeListed(last);
  });

  test('add employee with empty required names shows errors (PIM-validation)', async ({ pim }) => {
    await pim.gotoAdd();
    await pim.clickButton('Save');
    await expect(pim.requiredErrors.first()).toBeVisible();
  });
});
