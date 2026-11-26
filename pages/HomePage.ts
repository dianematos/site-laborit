import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object Model (POM) for the Laborit homepage.
 * Keeps selectors and page actions in one place; tests stay readable.
 */
export class HomePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly headline: Locator;
  readonly primaryCta: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: 'brand-laborit' });
    this.headline = page.getByRole('heading', {
      name: 'Construímos produtos e tecnologias que reinventam o mundo.',
    });
    this.primaryCta = page.getByRole('link', { name: 'Construa com a Lab' }).first();
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/Construímos produtos e tecnologias/);
    await expect(this.logo).toBeVisible();
    await expect(this.headline).toBeVisible();
    await expect(this.primaryCta).toBeVisible();
  }
}
