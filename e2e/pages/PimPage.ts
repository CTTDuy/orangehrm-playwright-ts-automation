import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/** PIM > Employee List / Add Employee page object. */
export class PimPage extends BasePage {
  readonly addButton: Locator;
  readonly firstName: Locator;
  readonly middleName: Locator;
  readonly lastName: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.firstName = page.locator("input[name='firstName']");
    this.middleName = page.locator("input[name='middleName']");
    this.lastName = page.locator("input[name='lastName']");
  }

  async gotoList(): Promise<void> {
    await this.page.goto('/web/index.php/pim/viewEmployeeList', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoAdd(): Promise<void> {
    await this.page.goto('/web/index.php/pim/addEmployee', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /** Add an employee. Returns the assigned Employee Id. */
  async addEmployee(first: string, last: string): Promise<string> {
    await this.gotoAdd();
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    // The Add form pre-fills the next auto-assigned Employee Id; capture it now.
    // (After save the Personal Details page lazy-loads and its Id field is
    // briefly empty, so reading it there is unreliable.)
    const idGroup = this.page.locator('.oxd-input-group', { hasText: 'Employee Id' }).first();
    const empId = await idGroup.locator('input').first().inputValue().catch(() => '');
    await this.clickButton('Save');
    // Save redirects to the new employee's Personal Details page — wait for the
    // URL to confirm the create succeeded (slow demo budget).
    await this.page
      .waitForURL(/viewPersonalDetails/, { timeout: 45_000, waitUntil: 'commit' })
      .catch(() => {});
    return empId;
  }

  async searchByName(name: string): Promise<void> {
    await this.gotoList();
    // "Employee Name" is an autocomplete. The suggestion must be picked for the
    // list to filter; the last name alone resolves a suggestion reliably.
    await this.pickAutocomplete('Employee Name', name).catch(async () => {
      // Fallback: type without autocomplete pick, then search.
      const grp = this.page.locator('.oxd-input-group', { hasText: 'Employee Name' });
      await grp.locator('input').fill(name);
    });
    await this.clickButton('Search');
    await this.waitForReady();
  }

  async expectEmployeeListed(name: string): Promise<void> {
    await this.searchByName(name);
    // Slow demo: wait for the filtered grid to render before matching the row.
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {});
    await expect(this.rowContaining(name)).toBeVisible({ timeout: 15_000 });
  }

  async deleteEmployee(name: string): Promise<void> {
    await this.searchByName(name);
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {});
    await this.deleteRowContaining(name);
  }
}
