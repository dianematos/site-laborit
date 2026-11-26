import { test, expect } from '@playwright/test';

/**
 * Temporary demo — forces a failure so GitHub sends e-mail + opens an Issue.
 * Delete after the notification test.
 */
test('DEMO: intentional failure to preview alert Issue', async () => {
  expect(true, 'intentional failure for alert demo').toBe(false);
});
