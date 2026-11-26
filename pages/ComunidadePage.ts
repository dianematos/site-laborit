import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object for /comunidade — read-only (never submit the join form in prod).
 */
export class ComunidadePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly headline: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: 'brand-laborit' });
    this.headline = page.getByRole('heading', {
      name: /Criamos uma comunidade global inclusiva/,
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/comunidade');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/comunidade/);
    await expect(this.page).toHaveTitle(/Comunidade/);
    await expect(this.logo).toBeVisible();
    await expect(this.headline).toBeVisible();
  }
}
