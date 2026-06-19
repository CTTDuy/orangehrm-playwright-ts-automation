import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Buzz module page object — social feed.
 * URL: /web/index.php/buzz/viewBuzz.
 *
 * The composer is a textarea ("What's on your mind?") with a Post button, plus
 * Share Photos / Share Video. Feed posts render as .orangehrm-buzz-post, each
 * with a "..." config menu exposing "Delete Post" (confirmed via a standard
 * "Yes, Delete" dialog). Create-and-clean-up: every post a spec makes is deleted.
 * Selectors verified against the live demo during exploration.
 */
export class BuzzPage extends BasePage {
  readonly composer: Locator;
  readonly postButton: Locator;
  readonly posts: Locator;

  constructor(page: Page) {
    super(page);
    this.composer = page.locator('textarea').first();
    this.postButton = page.getByRole('button', { name: 'Post', exact: true });
    // Each feed post is a `.orangehrm-buzz` sheet inside the newsfeed. NOTE: the
    // inner `.orangehrm-buzz-post` only wraps the HEADER — the body text lives
    // as a SIBLING under `.orangehrm-buzz`, so filtering `.orangehrm-buzz-post`
    // by post text never matches. The whole-post container is `.orangehrm-buzz`.
    this.posts = page.locator('.orangehrm-buzz-newsfeed-posts .orangehrm-buzz');
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/buzz/viewBuzz', { waitUntil: 'domcontentloaded' });
    // Feed loads asynchronously; wait for at least the composer to render.
    await this.composer.waitFor({ state: 'visible', timeout: 30_000 });
    // Let the lazily-loaded feed settle (a post OR the empty-state) so post
    // counts are stable before any read. Buzz polls forever, so don't use
    // networkidle here.
    await this.page.locator('.orangehrm-buzz-newsfeed-posts .orangehrm-buzz, .orangehrm-buzz-newsfeed-noposts')
      .first().waitFor({ state: 'visible', timeout: 30_000 }).catch(() => {});
  }

  async postCount(): Promise<number> {
    return this.posts.count();
  }

  /** Type into the composer and submit a post; wait for it to appear in the feed. */
  async createPost(text: string): Promise<void> {
    await this.composer.fill(text);
    await this.postButton.click();
    // Save confirmation, then the feed re-renders with the new post at the top.
    await this.expectSuccessToast().catch(() => {});
    await this.postContaining(text).waitFor({ state: 'visible', timeout: 30_000 });
  }

  /** A feed post containing the given text (the one this run created). */
  postContaining(text: string): Locator {
    return this.posts.filter({ hasText: text }).first();
  }

  /**
   * Delete the first post containing `text` via its "..." menu > Delete Post >
   * Yes, Delete. Best-effort: callers wrap cleanup in try/catch.
   */
  async deletePostContaining(text: string): Promise<void> {
    const post = this.postContaining(text);
    await post.waitFor({ state: 'visible', timeout: 30_000 });
    // The "..." config menu lives in the post header.
    await post.locator('.orangehrm-buzz-post-header-config .oxd-icon-button, .orangehrm-buzz-post-header-config button')
      .first().click();
    await this.page.getByText('Delete Post', { exact: true }).click();
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    // Wait for the post to leave the feed.
    await this.postContaining(text).waitFor({ state: 'detached', timeout: 15_000 }).catch(() => {});
  }
}
