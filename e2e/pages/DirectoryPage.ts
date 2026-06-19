import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Directory module page object — fully read-only.
 * URL: /web/index.php/directory/viewDirectory.
 *
 * Search filters: Employee Name (autocomplete), Job Title (dropdown),
 * Location (dropdown). Results render as cards (.orangehrm-directory-card,
 * which are also .oxd-grid-item). Selectors verified against the live demo.
 */
export class DirectoryPage extends BasePage {
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly cards: Locator;

  constructor(page: Page) {
    super(page);
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.cards = page.locator('.orangehrm-directory-card');
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/directory/viewDirectory', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
    // Cards render asynchronously after the initial paint; wait for the first.
    await this.cards.first().waitFor({ state: 'visible', timeout: 30_000 });
  }

  /** Filter the directory by Job Title and submit. */
  async searchByJobTitle(jobTitle: string): Promise<void> {
    await this.selectByLabel('Job Title', jobTitle);
    await this.searchButton.click();
    await this.waitForResults();
  }

  /** Filter by both Job Title and Location (used to force an empty result set). */
  async searchByJobTitleAndLocation(jobTitle: string, location: string): Promise<void> {
    await this.selectByLabel('Job Title', jobTitle);
    await this.selectByLabel('Location', location);
    await this.searchButton.click();
    await this.waitForResults();
  }

  async reset(): Promise<void> {
    await this.resetButton.click();
    await this.waitForResults();
  }

  /**
   * Wait for the result re-render to settle: the grid either shows at least one
   * card OR the "No Records Found" message. Avoids reading the card count mid
   * re-render (which produced flaky counts).
   */
  private async waitForResults(): Promise<void> {
    await this.waitForReady();
    await this.page.locator('.orangehrm-directory-card, .oxd-text:has-text("No Records Found")')
      .first().waitFor({ state: 'visible', timeout: 30_000 }).catch(() => {});
  }
}
