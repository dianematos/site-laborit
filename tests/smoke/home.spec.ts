import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

/**
 * Smoke test — homepage loads and key elements are visible.
 * Pattern: AAA (Arrange → Act → Assert)
 * Page details live in HomePage (POM); this file only describes the scenario.
 */
test('homepage loads with logo, headline and primary CTA', async ({ page }) => {
  // Arrange
  const home = new HomePage(page);

  // Act
  await home.open();

  // Assert
  await home.expectLoaded();
});
