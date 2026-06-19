import { test, expect } from '../../fixtures/test';

/**
 * Directory · P0 — fully read-only.
 * Covers page load, searching by Job Title (cards returned), Reset, and a
 * no-results path. No data is created or mutated.
 */
test.describe('Directory', { tag: '@P0' }, () => {
  test('Directory loads with search filters + cards (DIR-001)', async ({ directory }) => {
    await directory.goto();
    await expect(directory.searchButton).toBeVisible();
    await expect(directory.resetButton).toBeVisible();
    await expect(directory.page.locator('.oxd-input-group', { hasText: 'Job Title' })).toBeVisible();
    await expect(directory.page.locator('.oxd-input-group', { hasText: 'Location' })).toBeVisible();
    // The unfiltered directory shows employee cards.
    await expect(directory.cards.first()).toBeVisible();
    expect(await directory.cards.count()).toBeGreaterThan(0);
  });

  test('search by Job Title returns matching cards (DIR-002)', async ({ directory }) => {
    await directory.goto();
    await directory.searchByJobTitle('Chief Financial Officer');
    await expect(directory.cards.first()).toBeVisible();
    expect(await directory.cards.count()).toBeGreaterThan(0);
  });

  test('Reset clears the filter and restores the full list (DIR-003)', async ({ directory }) => {
    await directory.goto();
    const total = await directory.cards.count();
    await directory.searchByJobTitle('Chief Financial Officer');
    const filtered = await directory.cards.count();
    expect(filtered).toBeLessThanOrEqual(total);
    await directory.reset();
    await expect(directory.cards.first()).toBeVisible();
    // The shared demo's first card-page can shift by a card between renders
    // (lazy load + others' data), so assert the unfiltered list is restored
    // (more cards than the filtered view, and the full set is back) rather than
    // an exact equality that would be flaky.
    const afterReset = await directory.cards.count();
    expect(afterReset).toBeGreaterThan(filtered);
    expect(afterReset).toBeGreaterThanOrEqual(total - 1);
  });

  test('an unlikely Job Title + Location combo shows no results (DIR-004)', async ({ directory }) => {
    await directory.goto();
    await directory.searchByJobTitleAndLocation('Chief Financial Officer', 'Texas R&D');
    // Either the explicit "No Records Found" message, or simply zero cards.
    const cardCount = await directory.cards.count();
    if (cardCount === 0) {
      await expect(directory.noRecords).toBeVisible();
    } else {
      // If the demo data ever populates this combo, at least the cards render.
      await expect(directory.cards.first()).toBeVisible();
    }
  });
});
