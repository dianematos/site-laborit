import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Generic public page checks (read-only).
 * Use for routes that only need URL + title + logo + optional heading.
 */
export class PublicPage {
  readonly page: Page;
  readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: 'brand-laborit' });
  }

  async open(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async expectPublicPage(options: {
    pathPattern: RegExp;
    titlePattern: RegExp;
    heading?: string | RegExp;
  }): Promise<void> {
    await expect(this.page).toHaveURL(options.pathPattern);
    await expect(this.page).toHaveTitle(options.titlePattern);
    await expect(this.logo).toBeVisible();

    if (options.heading !== undefined) {
      await expect(this.page.getByRole('heading', { name: options.heading }).first()).toBeVisible();
    }
  }
}
