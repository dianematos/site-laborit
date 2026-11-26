import { test, expect } from '@playwright/test';

/**
 * Temporary demo — forces a failure so GitHub sends the Actions e-mail.
 * Delete after the notification test.
 */
test('DEMO: intentional failure to preview GitHub e-mail alert', async () => {
  expect(true, 'intentional failure for e-mail demo').toBe(false);
});
