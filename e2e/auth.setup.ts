import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

/**
 * Auth setup — runs ONCE before the suite (a Playwright "setup" project).
 * Logs in as Admin and saves the authenticated browser state to disk so every
 * other test starts already logged in. This avoids re-logging-in per test
 * (huge time saving against the slow public demo) and isolates auth flakiness
 * to this single step.
 */
const AUTH_FILE = '.auth/admin.json';

setup('authenticate as Admin', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('Admin', 'admin123');
  // Confirm we actually reached the dashboard before persisting state.
  // The demo can take well over the 5s assertion default to finish the redirect.
  await page.waitForURL(/\/dashboard\/index/, { timeout: 45_000 });
  await expect(page).toHaveURL(/.*\/dashboard\/index/);
  await page.context().storageState({ path: AUTH_FILE });
});
