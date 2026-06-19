import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/** Admin > User Management page object. */
export class AdminPage extends BasePage {
  readonly addButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly usernameSearch: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.usernameSearch = page.locator('.oxd-input-group', { hasText: 'Username' }).locator('input');
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/admin/viewSystemUsers', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /** Fill the Add User form. employeeName must match an existing employee. */
  async addUser(opts: {
    role: 'Admin' | 'ESS';
    employeeName: string;
    status: 'Enabled' | 'Disabled';
    username: string;
    password: string;
  }): Promise<void> {
    await this.addButton.click();
    await this.waitForReady();
    await this.selectByLabel('User Role', opts.role);
    await this.pickAutocomplete('Employee Name', opts.employeeName);
    await this.selectByLabel('Status', opts.status);
    // Username/password live in a second group set; target by label.
    await this.fillByLabel('Username', opts.username);
    // Password fields: there are two password inputs in the create form.
    const pwGroups = this.page.locator('.oxd-input-group', { hasText: 'Password' });
    await pwGroups.nth(0).locator('input[type=password]').fill(opts.password);
    await pwGroups.nth(1).locator('input[type=password]').fill(opts.password);
    await this.clickButton('Save');
  }

  async searchByUsername(username: string): Promise<void> {
    await this.usernameSearch.fill(username);
    await this.searchButton.click();
    await this.waitForReady();
  }

  async deleteUser(username: string): Promise<void> {
    await this.searchByUsername(username);
    await this.deleteRowContaining(username);
  }

  async expectUserListed(username: string): Promise<void> {
    await expect(this.rowContaining(username)).toBeVisible();
  }
}
