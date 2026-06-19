import { test, expect } from '../../fixtures/test';

/**
 * Global P0 — navigation & access (authenticated).
 * Maps to GLB navigation cases. Auth/security login cases live in the
 * unauthenticated login.spec.ts (login-tests project).
 */
test.describe('Global · Navigation', { tag: '@P0' }, () => {
  const MODULES = [
    { name: 'Admin', url: /admin\/viewSystemUsers/ },
    { name: 'PIM', url: /pim\/viewEmployeeList/ },
    { name: 'Leave', url: /leave\/viewLeaveList/ },
    { name: 'Time', url: /time\// },
    { name: 'Recruitment', url: /recruitment\/viewCandidates/ },
    { name: 'Performance', url: /performance\// },
    { name: 'Directory', url: /directory\/viewDirectory/ },
    { name: 'Claim', url: /claim\// },
    { name: 'Buzz', url: /buzz\/viewBuzz/ },
  ];

  for (const mod of MODULES) {
    test(`nav to ${mod.name} routes correctly`, async ({ page, base }) => {
      await page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
      await base.openMenu(mod.name);
      await expect(page).toHaveURL(mod.url);
    });
  }

  test('side menu search filters the nav', async ({ page }) => {
    await page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
    await page.locator(".oxd-main-menu-search input, input[placeholder='Search']").first().fill('Admin');
    await expect(page.getByRole('link', { name: 'Admin', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'PIM', exact: true })).toHaveCount(0);
  });

  test('user dropdown exposes Logout', async ({ page }) => {
    await page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
    await page.locator('.oxd-userdropdown-tab').click();
    await expect(page.getByRole('menuitem', { name: 'Logout' })).toBeVisible();
  });
});

test.describe('Global · Access control', { tag: '@P0' }, () => {
  test('protected route while logged out redirects to login', async ({ browser }) => {
    // Fresh context with NO stored auth.
    const ctx = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const page = await ctx.newPage();
    await page.goto('/web/index.php/pim/viewEmployeeList', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/auth\/login/);
    await ctx.close();
  });
});
