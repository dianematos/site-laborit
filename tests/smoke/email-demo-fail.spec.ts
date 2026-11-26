import { test, expect } from '@playwright/test';

/**
 * Temporary demo — forces failure to preview Slack error details.
 * Delete after the notification test.
 */
test('DEMO: intentional failure to preview Slack error details', async () => {
  expect(true, 'intentional failure for Slack error details demo').toBe(false);
});
