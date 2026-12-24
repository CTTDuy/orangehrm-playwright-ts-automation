import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Time module page object.
 * Sub-tabs: Timesheets, Attendance, Reports, Project Info.
 * NOTE: never actually punch in/out here — that mutates shared demo state.
 */
export class TimePage extends BasePage {
  readonly addButton: Locator;
  readonly viewButton: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    // The Timesheets page has 5+ "View" buttons (one per Pending Action row).
    // Scope to the "Select Employee" form's submit button to stay unambiguous.
    this.viewButton = page.locator('form').getByRole('button', { name: 'View' }).first();
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  /** Open the Time module (lands on Timesheets). */
  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/time/viewEmployeeTimesheet', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoTimesheets(): Promise<void> {
    await this.page.goto('/web/index.php/time/viewEmployeeTimesheet', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoMyAttendanceRecords(): Promise<void> {
    await this.page.goto('/web/index.php/attendance/viewMyAttendanceRecord', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoPunchIn(): Promise<void> {
    await this.page.goto('/web/index.php/attendance/punchIn', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoCustomers(): Promise<void> {
    await this.page.goto('/web/index.php/time/viewCustomers', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoProjects(): Promise<void> {
    await this.page.goto('/web/index.php/time/viewProjects', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /** View a specific employee's timesheet: pick from autocomplete + View. */
  async viewEmployeeTimesheet(query: string): Promise<void> {
    await this.gotoTimesheets();
    const empInput = this.page
      .locator('.oxd-input-group', { hasText: 'Employee Name' })
      .locator('input')
      .first();
    await empInput.waitFor({ state: 'visible', timeout: 30_000 });
    await empInput.fill(query);
    // The employee autocomplete shows a transient "Searching...." option first;
    // wait for a real (non-loading) option before selecting.
    const realOption = this.page
      .locator('.oxd-autocomplete-dropdown .oxd-autocomplete-option')
      .filter({ hasNotText: 'Searching' })
      .first();
    await realOption.waitFor({ state: 'visible', timeout: 15_000 });
    await realOption.click();
    await this.viewButton.click();
    await this.waitForReady();
  }

  /** Add a Customer (Project Info > Customers). */
  async addCustomer(name: string): Promise<void> {
    await this.gotoCustomers();
    await this.addButton.click();
    await this.waitForReady();
    await this.fillByLabel('Name', name);
    await this.clickButton('Save');
  }

  async expectCustomerListed(name: string): Promise<void> {
    // The app returns to the list by itself after the toast. Wait for that instead of
    // calling goto(), which can collide with it and fail with net::ERR_ABORTED.
    await this.page.waitForURL(/\/time\/viewCustomers/, { timeout: 30_000, waitUntil: 'domcontentloaded' });
    await this.waitForReady();
    await expect(this.rowContaining(name)).toBeVisible();
  }

  async deleteCustomer(name: string): Promise<void> {
    await this.gotoCustomers();
    await this.deleteRowContaining(name);
  }
}
