import { test, expect } from '../../fixtures/test';
import { uniqueToken } from '../../fixtures/data';

/**
 * Buzz · P0 — social feed.
 * Smoke (composer loads), empty-post validation, and a create→verify→delete
 * round-trip. Create-and-clean-up: every post is removed in afterEach via the
 * post's "..." menu, guarded with try/catch so a delete-selector change can
 * never leak a failure into an otherwise-passing create test.
 */
test.describe('Buzz', { tag: '@P0' }, () => {
  const created: string[] = [];

  test.afterEach(async ({ buzz }) => {
    for (const text of created.splice(0)) {
      try {
        await buzz.goto();
        await buzz.deletePostContaining(text);
      } catch {
        // Best-effort cleanup; the post may already be gone.
      }
    }
  });

  test('Buzz feed loads with composer + Post button (BUZZ-001)', async ({ buzz }) => {
    await buzz.goto();
    await expect(buzz.composer).toBeVisible();
    await expect(buzz.postButton).toBeVisible();
    await expect(buzz.page.getByRole('button', { name: 'Share Photos' })).toBeVisible();
    await expect(buzz.page.getByRole('button', { name: 'Share Video' })).toBeVisible();
  });

  test('empty post is blocked — no new post created (BUZZ-002)', async ({ buzz }) => {
    await buzz.goto();
    const before = await buzz.postCount();
    await buzz.postButton.click();
    await buzz.waitForReady();
    // Submitting an empty composer must not add a post to the feed.
    expect(await buzz.postCount()).toBe(before);
  });

  test('create a post, verify it appears, then delete it (BUZZ-003)', async ({ buzz }) => {
    const text = `${uniqueToken('buzz')} automated post`;
    await buzz.goto();
    await buzz.createPost(text);
    created.push(text);
    await expect(buzz.postContaining(text)).toBeVisible();
    // Delete now and drop from cleanup list (afterEach is the safety net).
    await buzz.deletePostContaining(text);
    created.splice(created.indexOf(text), 1);
    await expect(buzz.postContaining(text)).toHaveCount(0);
  });
});
