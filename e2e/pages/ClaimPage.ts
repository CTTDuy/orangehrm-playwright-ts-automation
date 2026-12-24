import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Claim module page object.
 * Sub-tabs: Configuration, Submit Claim, My Claims, Employee Claims, Assign Claim.
 *
 * URL map (verified live):
 *  - Employee Claims list  -> /claim/viewAssignClaim  (search filters + claims table)
 *  - Submit Claim form     -> /claim/submitClaim
 *  - Assign Claim form     -> /claim/assignClaim       (submit button is "Create")
 *  - Configuration > Events-> /claim/viewEvents        (list; Add form -> /claim/saveEvents)
 */
export class ClaimPage extends BasePage {
  readonly addButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly createButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: /Add/ });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.createButton = page.getByRole('button', { name: 'Create' });
  }

  /** Open the Claim module (lands on the Employee Claims list). */
  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/claim/viewAssignClaim', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /** Employee Claims list (search filters + claims table). */
  async gotoEmployeeClaims(): Promise<void> {
    await this.page.goto('/web/index.php/claim/viewAssignClaim', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoSubmitClaim(): Promise<void> {
    await this.page.goto('/web/index.php/claim/submitClaim', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /** Assign Claim form (Employee Name / Event / Currency / Remarks). */
  async gotoAssignClaim(): Promise<void> {
    await this.page.goto('/web/index.php/claim/assignClaim', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoEvents(): Promise<void> {
    await this.page.goto('/web/index.php/claim/viewEvents', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /** Add a claim Event (Configuration > Events). The name field is "Event Name". */
  async addEvent(name: string): Promise<void> {
    await this.gotoEvents();
    await this.addButton.click();
    await this.waitForReady();
    await this.fillByLabel('Event Name', name);
    await this.clickButton('Save');
  }

  async expectEventListed(name: string): Promise<void> {
    // The app returns to the list by itself after the toast. Wait for that instead of
    // calling goto(), which can collide with it and fail with net::ERR_ABORTED.
    await this.page.waitForURL(/\/claim\/viewEvents/, { timeout: 30_000, waitUntil: 'domcontentloaded' });
    await this.waitForReady();
    await expect(this.rowContaining(name)).toBeVisible();
  }

  async deleteEvent(name: string): Promise<void> {
    await this.gotoEvents();
    await this.deleteRowContaining(name);
  }
}
