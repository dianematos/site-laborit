import { test } from '@playwright/test';
import { PublicPage } from '../../pages/PublicPage';

/**
 * Smoke — key public pages load (read-only).
 * Safe for production: no forms submitted.
 */
const publicPages = [
  {
    id: 'SMOKE-004',
    path: '/sobre',
    pathPattern: /\/sobre/,
    titlePattern: /Sobre/,
    heading: /A Laborit existe para melhorar a vida/,
  },
  {
    id: 'SMOKE-005',
    path: '/noticias',
    pathPattern: /\/noticias/,
    titlePattern: /Notícias/,
    heading: /Últimas notícias/,
  },
  {
    id: 'SMOKE-006',
    path: '/carreiras',
    pathPattern: /\/carreiras/,
    titlePattern: /Carreiras/,
    heading: /Trabalhamos com pessoas apaixonadas/,
  },
  {
    id: 'SMOKE-007',
    path: '/politica-de-privacidade',
    pathPattern: /\/politica-de-privacidade/,
    titlePattern: /Privacidade/,
    heading: /Política de Privacidade/,
  },
  {
    id: 'SMOKE-008',
    path: '/ajuda',
    pathPattern: /\/ajuda/,
    titlePattern: /Ajuda/,
    heading: /Como podemos ajudar/,
  },
] as const;

for (const route of publicPages) {
  test(`${route.id} ${route.path} loads with title and heading`, async ({ page }) => {
    const publicPage = new PublicPage(page);

    await publicPage.open(route.path);
    await publicPage.expectPublicPage({
      pathPattern: route.pathPattern,
      titlePattern: route.titlePattern,
      heading: route.heading,
    });
  });
}
