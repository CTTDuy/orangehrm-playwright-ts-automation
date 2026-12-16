import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage — shared helpers for the OrangeHRM OXD design system.
 *
 * Every module reuses the same component patterns (toasts, the side menu,
 * dropdowns, autocomplete, data tables, required-field errors). Encoding them
 * once here keeps per-module page objects tiny and consistent. All selectors
 * were verified against the live app during exploration.
 */
export class BasePage {
  readonly page: Page;

  // Common OXD components
  readonly toast: Locator;            // success/error toast popup
  readonly toastTitle: Locator;
  readonly requiredErrors: Locator;   // "Required" field messages
  readonly spinner: Locator;          // loading spinner
  readonly tableRows: Locator;        // data table body rows
  readonly noRecords: Locator;        // "No Records Found"

  constructor(page: Page) {
    this.page = page;
    this.toast = page.locator('.oxd-toast');
    this.toastTitle = page.locator('.oxd-toast .oxd-text--toast-title');
    this.requiredErrors = page.locator('.oxd-input-field-error-message');
    this.spinner = page.locator('.oxd-loading-spinner');
    this.tableRows = page.locator('.oxd-table-card');
    // "No Records Found" can render twice (a transient toast + the content-area
    // message); scope to the first match so strict-mode never trips.
    this.noRecords = page.getByText('No Records Found').first();
  }

  /** Navigate to a module by its left-menu label. */
  async openMenu(name: string): Promise<void> {
    await this.page.getByRole('link', { name, exact: true }).first().click();
    await this.waitForReady();
  }

  /** Open a top-bar sub-tab (e.g. "Add Employee", "Vacancies"). */
  async openTab(name: string): Promise<void> {
    await this.page.locator('.oxd-topbar-body-nav-tab-item', { hasText: name }).first().click();
    await this.waitForReady();
  }

  /** Wait for the SPA to settle: spinner gone, network idle (best-effort). */
  async waitForReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await this.spinner.first().waitFor({ state: 'detached', timeout: 5_000 }).catch(() => {});
  }

  /** Assert a success toast appeared (after save/delete). */
  async expectSuccessToast(): Promise<void> {
    // The toast is transient; on the slow demo it can take a moment to appear.
    await expect(this.toast.first()).toBeVisible({ timeout: 15_000 });
    await expect(this.toastTitle.first()).toHaveText(/Success|Successfully Saved|Successfully Updated|Successfully Deleted/i);
  }

  /** Fill an OXD text input found by its label text. */
  async fillByLabel(label: string, value: string): Promise<void> {
    const group = this.page.locator('.oxd-input-group', { hasText: label });
    await group.locator('input').fill(value);
  }

  /** Select an OXD dropdown (not a native <select>) by label, picking an option. */
  async selectByLabel(label: string, option: string): Promise<void> {
    const group = this.page.locator('.oxd-input-group', { hasText: label });
    await group.locator('.oxd-select-text').click();
    await this.page.locator('.oxd-select-dropdown .oxd-select-option', { hasText: option }).first().click();
  }

  /** Type into an autocomplete (e.g. Employee Name) and pick the first match. */
  async pickAutocomplete(label: string, query: string): Promise<void> {
    const group = this.page.locator('.oxd-input-group', { hasText: label });
    await group.locator('input').fill(query);
    // While the lookup is in flight the dropdown shows a "Searching...." row.
    // Clicking that placeholder leaves the field "Invalid", so wait for a real result.
    const option = this.page
      .locator('.oxd-autocomplete-dropdown .oxd-autocomplete-option')
      .filter({ hasNotText: /Searching|No Records Found/i })
      .first();
    await option.waitFor({ state: 'visible', timeout: 20_000 });
    await option.click();
  }

  /** Click a button by its visible text. */
  async clickButton(name: string): Promise<void> {
    await this.page.getByRole('button', { name, exact: true }).first().click();
  }

  /** Find a table row containing the given text (for edit/delete actions). */
  rowContaining(text: string): Locator {
    return this.tableRows.filter({ hasText: text }).first();
  }

  /** Delete a row matching text via its trash icon, confirming the dialog. */
  async deleteRowContaining(text: string): Promise<void> {
    const row = this.rowContaining(text);
    // Click the icon's enclosing button (more reliable than the <i> glyph).
    await row.locator('button:has(.oxd-icon.bi-trash)').click();
    // Wait for the confirm dialog to render before clicking — clicking too early
    // misses the button and the delete (and its toast) never happens.
    const confirm = this.page.getByRole('button', { name: 'Yes, Delete' });
    await confirm.waitFor({ state: 'visible', timeout: 10_000 });
    await confirm.click();
    // Do NOT wait for the toast here — it is transient (~3s) and callers assert
    // it immediately via expectSuccessToast. Waiting would consume it.
    await this.spinner.first().waitFor({ state: 'detached', timeout: 5_000 }).catch(() => {});
  }
}
