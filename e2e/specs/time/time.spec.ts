import { test, expect } from '../../fixtures/test';
import { uniqueToken } from '../../fixtures/data';

/**
 * Time — P0 critical path.
 * Covers: Timesheets (Select Employee + View), Attendance My Records + punch UI,
 * Project Info > Customers (list + CRUD) and Projects list.
 * NOTE: punch in/out is verified for presence only — never clicked (shared state).
 * Create-and-clean-up: every Customer this run makes is deleted in afterEach.
 */
test.describe('Time', { tag: '@P0' }, () => {
  const createdCustomers: string[] = [];

  test.afterEach(async ({ time }) => {
    for (const name of createdCustomers.splice(0)) {
      await time.deleteCustomer(name).catch(() => {});
    }
  });

  test('Timesheets page loads with Select Employee (TIM-001)', async ({ time }) => {
    await time.gotoTimesheets();
    await expect(time.page.locator('.oxd-input-group', { hasText: 'Employee Name' })).toBeVisible();
    await expect(time.viewButton).toBeVisible();
  });

  test('Timesheets page shows Pending Action section (TIM-002)', async ({ time }) => {
    await time.gotoTimesheets();
    await expect(time.page.getByText(/Timesheets Pending Action|Employee Timesheet/i).first()).toBeVisible();
  });

  test('selecting employee + View shows timesheet (TIM-003)', async ({ time }) => {
    await time.viewEmployeeTimesheet('a');
    // Landed on the employee timesheet detail view (URL carries the employeeId).
    await expect(time.page).toHaveURL(/viewTimesheet\/employeeId\//);
    // The detail view renders the "Timesheet for <name>" header + the
    // "Timesheet Period" section inside a paper container. The exact action
    // buttons differ by timesheet state (Submit / Edit / Create Timesheet),
    // so assert on the stable structure instead.
    await expect(time.page.locator('.orangehrm-paper-container').first()).toBeVisible();
    await expect(time.page.getByRole('heading', { name: /^Timesheet for / })).toBeVisible();
    await expect(time.page.getByText('Timesheet Period')).toBeVisible();
  });

  test('Attendance > My Records loads (TIM-004)', async ({ time }) => {
    await time.gotoMyAttendanceRecords();
    await expect(time.page.locator('.oxd-input-group', { hasText: 'Date' }).first()).toBeVisible();
    await expect(time.viewButton).toBeVisible();
  });

  test('Punch In UI is present (not clicked) (TIM-005)', async ({ time }) => {
    await time.gotoPunchIn();
    // Verify the punch form is present without submitting it (mutates shared state).
    await expect(time.page.locator('.oxd-input-group', { hasText: 'Time' }).first()).toBeVisible();
    await expect(time.page.getByRole('button', { name: /In|Out/ }).first()).toBeVisible();
  });

  test('Project Info > Customers loads list (TIM-006)', async ({ time }) => {
    await time.gotoCustomers();
    await expect(time.addButton).toBeVisible();
    await expect(time.page.locator('.oxd-table-header')).toBeVisible();
  });

  test('add a Customer then verify it is listed (TIM-007)', async ({ time }) => {
    const name = uniqueToken('Cust');
    await time.addCustomer(name);
    createdCustomers.push(name);
    await time.expectSuccessToast();
    await time.gotoCustomers();
    await time.expectCustomerListed(name);
  });

  test('add Customer with empty name shows Required error (TIM-008)', async ({ time }) => {
    await time.gotoCustomers();
    await time.addButton.click();
    await time.waitForReady();
    await time.clickButton('Save');
    await expect(time.requiredErrors.first()).toBeVisible();
  });

  test('Project Info > Projects tab loads (TIM-009)', async ({ time }) => {
    await time.gotoProjects();
    await expect(time.addButton).toBeVisible();
    await expect(time.page.locator('.oxd-table-header')).toBeVisible();
  });
});
