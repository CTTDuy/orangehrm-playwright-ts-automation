import { test as base } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { AdminPage } from '../pages/AdminPage';
import { PimPage } from '../pages/PimPage';
import { ClaimPage } from '../pages/ClaimPage';
import { TimePage } from '../pages/TimePage';
import { LeavePage } from '../pages/LeavePage';
import { RecruitmentPage } from '../pages/RecruitmentPage';
import { PerformancePage } from '../pages/PerformancePage';
import { MyInfoPage } from '../pages/MyInfoPage';
import { DirectoryPage } from '../pages/DirectoryPage';
import { BuzzPage } from '../pages/BuzzPage';

/**
 * Central test fixture. Every spec that imports `test` from here starts
 * ALREADY AUTHENTICATED (via the storageState set in playwright.config) and
 * gets ready-made page objects — no per-test login, no boilerplate.
 */
type Pages = {
  base: BasePage;
  admin: AdminPage;
  pim: PimPage;
  claim: ClaimPage;
  time: TimePage;
  leave: LeavePage;
  recruitment: RecruitmentPage;
  performance: PerformancePage;
  myinfo: MyInfoPage;
  directory: DirectoryPage;
  buzz: BuzzPage;
};

export const test = base.extend<Pages>({
  base: async ({ page }, use) => { await use(new BasePage(page)); },
  admin: async ({ page }, use) => { await use(new AdminPage(page)); },
  pim: async ({ page }, use) => { await use(new PimPage(page)); },
  claim: async ({ page }, use) => { await use(new ClaimPage(page)); },
  time: async ({ page }, use) => { await use(new TimePage(page)); },
  leave: async ({ page }, use) => { await use(new LeavePage(page)); },
  recruitment: async ({ page }, use) => { await use(new RecruitmentPage(page)); },
  performance: async ({ page }, use) => { await use(new PerformancePage(page)); },
  myinfo: async ({ page }, use) => { await use(new MyInfoPage(page)); },
  directory: async ({ page }, use) => { await use(new DirectoryPage(page)); },
  buzz: async ({ page }, use) => { await use(new BuzzPage(page)); },
});

export { expect } from '@playwright/test';
