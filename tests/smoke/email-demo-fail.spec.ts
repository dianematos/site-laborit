import { test, expect } from '@playwright/test';

/**
 * Temporary demo — forces failure for Slack + Issue + e-mail.
 * Delete after the notification test.
 */
test('DEMO: intentional failure to preview Slack alert', async () => {
  expect(true, 'intentional failure for Slack demo').toBe(false);
});
