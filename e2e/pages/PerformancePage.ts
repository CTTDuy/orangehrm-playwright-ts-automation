import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Performance module page object — Manage Reviews (search + table), Configure
 * (KPIs), My Trackers. All flows here are read-only/smoke: searching and
 * verifying lists, never mutating shared review data.
 *
 * Sub-tabs (top bar): Configure, Manage Reviews, My Trackers, Employee Trackers.
 * Selectors verified against the live demo during exploration.
 */
export class PerformancePage extends BasePage {
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  constructor(page: Page) {
    super(page);
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
  }

  // ---- Navigation -----------------------------------------------------------

  /** Manage Reviews — the default Performance landing page (search + table). */
  async gotoManageReviews(): Promise<void> {
    await this.page.goto('/web/index.php/performance/searchEvaluatePerformanceReview', {
      waitUntil: 'domcontentloaded',
    });
    await this.waitForReady();
  }

  /** Configure > KPIs list. */
  async gotoKpis(): Promise<void> {
    await this.page.goto('/web/index.php/performance/searchKpi', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /** My Trackers list (current user's own performance trackers). */
  async gotoMyTrackers(): Promise<void> {
    await this.page.goto('/web/index.php/performance/viewMyPerformanceTrackerList', {
      waitUntil: 'domcontentloaded',
    });
    await this.waitForReady();
  }

  // ---- Manage Reviews search ------------------------------------------------

  /** Search reviews filtering by Review Status (Activated | In Progress | Completed). */
  async searchByStatus(status: 'Activated' | 'In Progress' | 'Completed'): Promise<void> {
    await this.selectByLabel('Review Status', status);
    await this.searchButton.click();
    await this.waitForReady();
  }

  // ---- Assertions -----------------------------------------------------------

  /** The shared OXD table header element (column titles). */
  tableHeader(): Locator {
    return this.page.locator('.oxd-table-header');
  }
}
