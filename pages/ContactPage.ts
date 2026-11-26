import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object for /contato — read-only checks only (never submit the form in prod).
 */
export class ContactPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly channelsHeading: Locator;
  readonly emailLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Contato', exact: true });
    this.channelsHeading = page.getByRole('heading', { name: 'Nossos canais.' });
    this.emailLink = page.getByRole('link', { name: 'contato@laborit.com.br' });
  }

  async open(): Promise<void> {
    await this.page.goto('/contato');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/contato/);
    await expect(this.page).toHaveTitle(/Contato/);
    await expect(this.heading).toBeVisible();
    await expect(this.channelsHeading).toBeVisible();
    await expect(this.emailLink).toBeVisible();
  }
}
