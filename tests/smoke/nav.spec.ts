import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

/**
 * Smoke — main navigation visible on homepage (read-only).
 */
test('homepage shows main navigation items', async ({ page }) => {
  const home = new HomePage(page);

  await home.open();
  await home.expectMainNavVisible();
});
