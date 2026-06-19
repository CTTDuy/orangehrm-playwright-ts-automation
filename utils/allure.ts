import { severity, tags, owner, Severity } from 'allure-js-commons';

/**
 * Apply structured Allure metadata to the current test instead of cramming
 * `@P0 @security` into the title string. This drives Allure's real filtering,
 * severity dashboard, and ownership — and keeps test titles clean and readable.
 *
 * Priority → Allure severity:
 *   P0 = blocker, P1 = critical, P2 = normal.
 *
 * Usage:  test('valid login redirects to dashboard', async ({ login }) => {
 *           await meta('P0', ['smoke']);
 *           ...
 *         });
 */
type Priority = 'P0' | 'P1' | 'P2';

const SEVERITY: Record<Priority, Severity> = {
  P0: Severity.BLOCKER,
  P1: Severity.CRITICAL,
  P2: Severity.NORMAL,
};

export async function meta(priority: Priority, testTags: string[] = []): Promise<void> {
  await severity(SEVERITY[priority]);
  await tags(priority, ...testTags);
  await owner('qa-team');
}
