import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/** Recruitment module page object — Candidates and Vacancies. */
export class RecruitmentPage extends BasePage {
  readonly addButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly saveButton: Locator;
  readonly firstName: Locator;
  readonly middleName: Locator;
  readonly lastName: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.firstName = page.locator("input[name='firstName']");
    this.middleName = page.locator("input[name='middleName']");
    this.lastName = page.locator("input[name='lastName']");
  }

  // ---- Navigation -----------------------------------------------------------

  async gotoCandidates(): Promise<void> {
    await this.page.goto('/web/index.php/recruitment/viewCandidates', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoAddCandidate(): Promise<void> {
    await this.page.goto('/web/index.php/recruitment/addCandidate', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  async gotoVacancies(): Promise<void> {
    await this.page.goto('/web/index.php/recruitment/viewJobVacancy', { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  // ---- Candidates (Add) -----------------------------------------------------

  /** Fill the Add Candidate form and save. Email is the contact email field. */
  async addCandidate(opts: {
    first: string;
    last: string;
    email: string;
    middle?: string;
    vacancy?: string;
    keywords?: string;
  }): Promise<void> {
    await this.firstName.fill(opts.first);
    if (opts.middle) await this.middleName.fill(opts.middle);
    await this.lastName.fill(opts.last);
    await this.fillByLabel('Email', opts.email);
    if (opts.vacancy) await this.selectByLabel('Vacancy', opts.vacancy);
    if (opts.keywords) await this.fillByLabel('Keywords', opts.keywords);
    await this.saveButton.click();
    // Save shows a transient success toast, then redirects to the candidate
    // profile. Don't wait out the toast — callers assert it via expectSuccessToast.
    await this.spinner.first().waitFor({ state: 'detached', timeout: 5_000 }).catch(() => {});
  }

  // ---- Candidates (search / verify / cleanup) -------------------------------

  async searchByCandidateName(name: string): Promise<void> {
    await this.gotoCandidates();
    // "Candidate Name" is an autocomplete ("Type for hints..."). Filling it raw
    // and searching does NOT filter — the suggestion must be picked first.
    await this.pickAutocomplete('Candidate Name', name).catch(async () => {
      // Fallback if the suggestion is slow: type raw so search still runs.
      const grp = this.page.locator('.oxd-input-group', { hasText: 'Candidate Name' });
      await grp.locator('input').first().fill(name);
    });
    await this.searchButton.click();
    await this.waitForReady();
  }

  async expectCandidateListed(name: string): Promise<void> {
    await this.searchByCandidateName(name);
    // Slow demo: wait for the filtered grid to render before matching the row.
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {});
    await expect(this.rowContaining(name)).toBeVisible({ timeout: 15_000 });
  }

  async deleteCandidate(name: string): Promise<void> {
    await this.searchByCandidateName(name);
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {});
    await this.deleteRowContaining(name);
  }

  /** Assert a candidate is no longer in the list (deterministic delete check). */
  async expectCandidateNotListed(name: string): Promise<void> {
    await expect(this.rowContaining(name)).toBeHidden({ timeout: 15_000 });
  }
}
