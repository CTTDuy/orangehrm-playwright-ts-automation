import { Page, Locator, expect } from '@playwright/test';

export const LOGIN_PATH = '/web/index.php/auth/login';
export const DASHBOARD_PATH = '/web/index.php/dashboard/index';

/** Page Object for the OrangeHRM login page. Selectors verified against live DOM. */
export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly csrfToken: Locator;
  readonly fieldErrors: Locator;
  readonly authError: Locator;
  readonly forgotPassword: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator("input[name='username']");
    this.password = page.locator("input[name='password']");
    this.submit = page.locator("button[type='submit']");
    this.csrfToken = page.locator("input[name='_token']");
    this.fieldErrors = page.locator('.oxd-input-field-error-message');
    this.authError = page.locator('.oxd-alert-content-text');
    this.forgotPassword = page.getByText('Forgot your password?');
  }

  async goto(): Promise<this> {
    await this.page.goto(LOGIN_PATH, { waitUntil: 'domcontentloaded' });
    await this.username.waitFor({ state: 'visible' });
    return this;
  }

  async login(username: string, password: string): Promise<this> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
    return this;
  }

  async expectOnDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${DASHBOARD_PATH}$`));
    await expect(this.page.locator('h6')).toHaveText('Dashboard');
  }

  async expectOnLogin(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${LOGIN_PATH}$`));
  }
}
