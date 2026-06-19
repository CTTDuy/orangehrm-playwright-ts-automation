import { test, expect } from '../../fixtures/test';

/**
 * Performance · P0 smoke + read-only search.
 * Covers Manage Reviews (search + table), My Trackers, Configure > KPIs, and a
 * status-filtered review search. No shared review/KPI data is mutated.
 */
test.describe('Performance', { tag: '@P0' }, () => {
  test('Manage Reviews loads with search + table (PERF-001)', async ({ performance }) => {
    await performance.gotoManageReviews();
    await expect(performance.searchButton).toBeVisible();
    await expect(performance.resetButton).toBeVisible();
    const header = performance.tableHeader();
    await expect(header).toBeVisible();
    await expect(header).toContainText('Employee');
    await expect(header).toContainText('Review Status');
  });

  test('Manage Reviews search exposes Review Status filter (PERF-002)', async ({ performance }) => {
    await performance.gotoManageReviews();
    const statusGroup = performance.page.locator('.oxd-input-group', { hasText: 'Review Status' });
    await expect(statusGroup).toBeVisible();
    const empName = performance.page.locator('.oxd-input-group', { hasText: 'Employee Name' });
    await expect(empName).toBeVisible();
  });

  test('search reviews by status returns a table or no-records (PERF-003)', async ({ performance }) => {
    await performance.gotoManageReviews();
    await performance.searchByStatus('Completed');
    // Either matching rows or the "No Records Found" message must be shown.
    const hasRows = (await performance.tableRows.count()) > 0;
    if (!hasRows) {
      await expect(performance.noRecords).toBeVisible();
    } else {
      await expect(performance.tableRows.first()).toBeVisible();
    }
  });

  test('My Trackers page loads (PERF-004)', async ({ performance }) => {
    await performance.gotoMyTrackers();
    await expect(performance.page).toHaveURL(/viewMyPerformanceTrackerList/);
    await expect(performance.page.getByText('My Performance Trackers')).toBeVisible();
  });

  test('Configure > KPIs page loads with table (PERF-005)', async ({ performance }) => {
    await performance.gotoKpis();
    await expect(performance.page.getByText('Key Performance Indicators')).toBeVisible();
    const header = performance.tableHeader();
    await expect(header).toBeVisible();
    await expect(header).toContainText('Job Title');
  });
});
