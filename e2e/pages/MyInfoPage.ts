import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * My Info module page object — the logged-in user's own PIM profile.
 * URL: /web/index.php/pim/viewPersonalDetails/empNumber/N (N is resolved by the
 * app when the "My Info" menu is opened).
 *
 * The only mutation done by specs is on the SAFE free-text "Other Id" field,
 * which is always restored to its original value (cleanup-by-restore).
 * Selectors verified against the live demo during exploration.
 */
export class MyInfoPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly otherId: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator("input[name='firstName']");
    this.lastName = page.locator("input[name='lastName']");
    this.otherId = page.locator('.oxd-input-group', { hasText: 'Other Id' }).locator('input');
  }

  // ---- Navigation -----------------------------------------------------------

  /** Open My Info via the side menu so the app resolves the own empNumber URL. */
  async gotoPersonalDetails(): Promise<void> {
    await this.page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
    await this.openMenu('My Info');
    await this.page.waitForURL(/viewPersonalDetails/, { timeout: 30_000 });
    await this.waitForReady();
  }

  /** Open a vertical tab within My Info (e.g. "Contact Details"). */
  async openInfoTab(name: string): Promise<void> {
    await this.page.locator('.orangehrm-tabs-item', { hasText: name }).first().click();
    await this.waitForReady();
  }

  // ---- Personal Details -----------------------------------------------------

  /** The Save button belonging to the main Personal Details form (the first one). */
  saveButton(): Locator {
    return this.page.getByRole('button', { name: 'Save' }).first();
  }

  /** Read the current "Other Id" value (used to restore it afterwards). */
  async getOtherId(): Promise<string> {
    await this.otherId.waitFor({ state: 'visible', timeout: 15_000 });
    return this.otherId.inputValue();
  }

  /**
   * Wait until "Other Id" holds the expected value, then return it. After a
   * page reload the Personal Details form hydrates asynchronously — the input
   * is briefly EMPTY before the saved value loads — so a naive read races.
   */
  async getOtherIdWhenLoaded(expected: string): Promise<string> {
    await this.otherId.waitFor({ state: 'visible', timeout: 15_000 });
    await expect(this.otherId).toHaveValue(expected, { timeout: 15_000 });
    return this.otherId.inputValue();
  }

  /** Set "Other Id" to a value and Save the Personal Details form. */
  async setOtherId(value: string): Promise<void> {
    await this.otherId.fill(value);
    await this.saveButton().click();
    await this.waitForReady();
  }

  /** The displayed full name header on the profile (e.g. "John Larsen"). */
  fullNameHeader(): Locator {
    return this.page.locator('.orangehrm-edit-employee-name').first();
  }

  /** The Attachments section heading on the Personal Details page. */
  attachmentsSection(): Locator {
    return this.page.getByText('Attachments', { exact: true });
  }
}
