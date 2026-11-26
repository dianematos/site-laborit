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
    // Main nav uses list items; footer/body can repeat the same names (some with target=_blank).
    this.contactLink = page.locator('a[href="/contato"]').filter({ hasText: 'Contato' }).first();
    this.comunidadeLink = page.locator('a[href="/comunidade"]').filter({ hasText: 'Comunidade' }).first();
    this.empresaMenu = page.getByRole('listitem').filter({ hasText: 'Empresa' }).first();
    this.servicosMenu = page.getByRole('listitem').filter({ hasText: 'Serviços' }).first();
    this.produtosLink = page.getByText('Produtos', { exact: true }).first();
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.dismissCookieBannerIfPresent();
  }

  async dismissCookieBannerIfPresent(): Promise<void> {
    const ok = this.page.getByRole('button', { name: 'Ok', exact: true });
    if (await ok.isVisible().catch(() => false)) {
      await ok.click();
    }
  }

  async goToContact(): Promise<void> {
    await this.contactLink.scrollIntoViewIfNeeded();
    await Promise.all([
      this.page.waitForURL(/\/contato/),
      this.contactLink.click(),
    ]);
  }

  async goToComunidade(): Promise<void> {
    await this.comunidadeLink.scrollIntoViewIfNeeded();
    await Promise.all([
      this.page.waitForURL(/\/comunidade/),
      this.comunidadeLink.click(),
    ]);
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
