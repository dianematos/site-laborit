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
  readonly contactLink: Locator;
  readonly comunidadeLink: Locator;
  readonly empresaMenu: Locator;
  readonly servicosMenu: Locator;
  readonly produtosLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: 'brand-laborit' });
    this.headline = page.getByRole('heading', {
      name: 'Construímos produtos e tecnologias que reinventam o mundo.',
    });
    this.primaryCta = page.getByRole('link', { name: 'Construa com a Lab' }).first();
    // Prefer header nav list items — footer/body can repeat the same link names.
    this.contactLink = page.getByRole('listitem').filter({ hasText: 'Contato' }).getByRole('link');
    this.comunidadeLink = page
      .getByRole('listitem')
      .filter({ hasText: 'Comunidade' })
      .getByRole('link');
    this.empresaMenu = page.getByRole('listitem').filter({ hasText: 'Empresa' }).first();
    this.servicosMenu = page.getByRole('listitem').filter({ hasText: 'Serviços' }).first();
    this.produtosLink = page.getByText('Produtos', { exact: true }).first();
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async goToContact(): Promise<void> {
    await this.contactLink.click();
    await expect(this.page).toHaveURL(/\/contato/);
  }

  async goToComunidade(): Promise<void> {
    await this.comunidadeLink.click();
    await expect(this.page).toHaveURL(/\/comunidade/);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/Construímos produtos e tecnologias/);
    await expect(this.logo).toBeVisible();
    await expect(this.headline).toBeVisible();
    await expect(this.primaryCta).toBeVisible();
  }

  async expectMainNavVisible(): Promise<void> {
    await expect(this.empresaMenu).toBeVisible();
    await expect(this.servicosMenu).toBeVisible();
    await expect(this.comunidadeLink).toBeVisible();
    await expect(this.contactLink).toBeVisible();
    await expect(this.produtosLink).toBeVisible();
  }
}
