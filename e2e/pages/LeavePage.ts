import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/** Leave module page object — Leave List, Apply, Assign Leave, Configure > Leave Types. */
export class LeavePage extends BasePage {
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly applyButton: Locator;
  readonly assignButton: Locator;
  readonly addButton: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.applyButton = page.getByRole('button', { name: 'Apply' });
    this.assignButton = page.getByRole('button', { name: 'Assign' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  // ---- Navigation -----------------------------------------------------------

  async gotoLeaveList(): Promise<void> {
    await this.page.goto('/web/index.php/leave/viewLeaveList', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoApply(): Promise<void> {
    await this.page.goto('/web/index.php/leave/applyLeave', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /**
   * The Apply page only renders the Leave Type / dates / Apply form when the
   * logged-in user has leave types WITH a balance. As Admin (no entitlements)
   * it instead shows "No Leave Types with Leave Balance". This returns true
   * when the apply form is present so tests can branch robustly.
   */
  async applyFormPresent(): Promise<boolean> {
    return this.page
      .locator('.oxd-input-group', { hasText: 'Leave Type' })
      .first()
      .isVisible()
      .catch(() => false);
  }

  /** The empty-state message shown when the user has no entitled leave types. */
  noEntitlementMessage(): Locator {
    return this.page.getByText('No Leave Types with Leave Balance');
  }

  async gotoAssignLeave(): Promise<void> {
    await this.page.goto('/web/index.php/leave/assignLeave', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoLeaveTypes(): Promise<void> {
    await this.page.goto('/web/index.php/leave/leaveTypeList', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  // ---- Apply ----------------------------------------------------------------

  /** Apply for leave. leaveType must match an existing entitled leave type. */
  async applyLeave(opts: {
    leaveType: string;
    fromDate: string; // e.g. "2026-07-01"
    toDate: string;
    comments?: string;
  }): Promise<void> {
    await this.selectByLabel('Leave Type', opts.leaveType);
    await this.fillByLabel('From Date', opts.fromDate);
    await this.fillByLabel('To Date', opts.toDate);
    if (opts.comments) {
      await this.page.locator('.oxd-input-group', { hasText: 'Comments' }).locator('textarea').fill(opts.comments);
    }
    await this.applyButton.click();
    await this.waitForReady();
  }

  // ---- Configure > Leave Types (CRUD) ---------------------------------------

  /** Add a leave type by name from the Leave Types list page. */
  async addLeaveType(name: string): Promise<void> {
    await this.addButton.click();
    await this.waitForReady();
    await this.fillByLabel('Name', name);
    await this.saveButton.click();
    // Wait for the success toast to APPEAR (confirms the save POST completed and
    // the record persisted) — but don't wait it out, so callers can still assert
    // it via expectSuccessToast. The toast stays visible for several seconds.
    await this.toast.first().waitFor({ state: 'visible', timeout: 15_000 }).catch(() => {});
  }

  /** Assert a leave type is present in the list (re-navigates so the grid is fresh). */
  async expectLeaveTypeListed(name: string): Promise<void> {
    await this.gotoLeaveTypes();
    // Slow demo: wait for the grid to render before matching a row.
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 20_000 });
    await expect(this.rowContaining(name)).toBeVisible({ timeout: 15_000 });
  }

  async deleteLeaveType(name: string): Promise<void> {
    await this.gotoLeaveTypes();
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {});
    await this.deleteRowContaining(name);
  }

  /** Assert a leave type is no longer in the list (deterministic delete check). */
  async expectLeaveTypeNotListed(name: string): Promise<void> {
    await expect(this.rowContaining(name)).toBeHidden({ timeout: 15_000 });
  }
}
