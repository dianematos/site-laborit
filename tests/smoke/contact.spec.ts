import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ContactPage } from '../../pages/ContactPage';

/**
 * Smoke — navigation to Contato (read-only).
 * Does NOT fill or submit the contact form (prod-safe).
 */
test('menu Contato opens contact page with channels and email', async ({ page }) => {
  // Arrange
  const home = new HomePage(page);
  const contact = new ContactPage(page);

  // Act
  await home.open();
  await home.goToContact();

  // Assert
  await contact.expectLoaded();
});
