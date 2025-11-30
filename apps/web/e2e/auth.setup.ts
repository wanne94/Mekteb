import { test as setup, expect } from '@playwright/test';
import { TEST_USERS } from './fixtures/test-users';

const STORAGE_STATE_PATH = 'playwright/.auth';

// Setup autentifikaciju za sve uloge
for (const [role, user] of Object.entries(TEST_USERS)) {
  setup(`authenticate as ${role}`, async ({ page }) => {
    await page.goto('/login');

    // Popuni login formu
    await page.fill('input#email', user.email);
    await page.fill('input#password', user.password);

    // Submit
    await page.click('button[type="submit"]');

    // Sačekaj uspješnu prijavu
    await page.waitForURL(`**/org/${user.orgSlug}/**`, { timeout: 15000 });

    // Sačuvaj storage state
    await page.context().storageState({ path: `${STORAGE_STATE_PATH}/${role}.json` });
  });
}
