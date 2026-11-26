import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ComunidadePage } from '../../pages/ComunidadePage';

/**
 * Smoke — navigation to Comunidade (read-only).
 * Does NOT fill or submit the community join form.
 */
test('menu Comunidade opens community page with headline', async ({ page }) => {
  const home = new HomePage(page);
  const comunidade = new ComunidadePage(page);

  await home.open();
  await home.goToComunidade();
  await comunidade.expectLoaded();
});
