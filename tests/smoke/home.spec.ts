import { test, expect } from '@playwright/test';

/**
 * Smoke test — checks that the homepage loads and key elements are visible.
 * Pattern: AAA (Arrange → Act → Assert)
 */
test('homepage loads with logo, headline and primary CTA', async ({ page }) => {
  // Arrange + Act: open the homepage (baseURL from playwright.config.ts)
  await page.goto('/');

  // Assert: page title
  await expect(page).toHaveTitle(/Construímos produtos e tecnologias/);

  // Assert: brand logo (accessible name from the link)
  await expect(page.getByRole('link', { name: 'brand-laborit' })).toBeVisible();

  // Assert: main headline
  await expect(
    page.getByRole('heading', {
      name: 'Construímos produtos e tecnologias que reinventam o mundo.',
    }),
  ).toBeVisible();

  // Assert: primary CTA
  await expect(page.getByRole('link', { name: 'Construa com a Lab' }).first()).toBeVisible();
});
