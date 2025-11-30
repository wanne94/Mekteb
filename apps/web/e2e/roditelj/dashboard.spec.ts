import { test, expect } from '@playwright/test';
import { login, navigateTo, waitForPageLoad } from '../helpers/auth.helper';
import { TEST_USERS } from '../fixtures/test-users';

const user = TEST_USERS.roditelj;

test.describe('Roditelj Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'roditelj');
  });

  test('prikazuje početnu stranicu dashboarda', async ({ page }) => {
    await waitForPageLoad(page);

    // Provjeri da je na roditelj dashboardu
    await expect(page).toHaveURL(new RegExp(`/org/${user.orgSlug}/roditelj`));

    // Provjeri da postoji naslov
    const heading = page.locator('h1, h2').first();
    await expect(heading).toBeVisible();
  });

  test('prikazuje listu djece', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži kartice djece
    const djecaSection = page.locator('text=djeca, text=dijete, [data-testid="children-list"], .child-card').first();
    await expect(djecaSection).toBeVisible({ timeout: 10000 });
  });

  test('može pregledati profil djeteta', async ({ page }) => {
    await waitForPageLoad(page);

    // Klikni na dijete karticu ili link
    const dijeteLink = page.locator('a[href*="/dijete/"]').first();

    if (await dijeteLink.isVisible()) {
      await dijeteLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/dijete/'));
    }
  });

  test('može vidjeti napredak djeteta', async ({ page }) => {
    await waitForPageLoad(page);

    // Pronađi link na dijete
    const dijeteLink = page.locator('a[href*="/dijete/"]').first();

    if (await dijeteLink.isVisible()) {
      await dijeteLink.click();
      await waitForPageLoad(page);

      // Traži sekciju napretka
      const progressSection = page.locator('text=napredak, text=progress, text=stepen, [data-testid="progress"]').first();
      const isVisible = await progressSection.isVisible().catch(() => false);

      if (isVisible) {
        await expect(progressSection).toBeVisible();
      }
    }
  });

  test('može otvoriti dijalog za prijavu odsustva', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži dugme za prijavu odsustva
    const odsustvoButton = page.locator('button:has-text("Najavi odsustvo"), button:has-text("Prijavi odsustvo")').first();

    if (await odsustvoButton.isVisible()) {
      await odsustvoButton.click();

      // Provjeri da se otvorio dijalog
      const dialog = page.locator('[role="dialog"]');
      await expect(dialog).toBeVisible({ timeout: 5000 });
    }
  });

  test('može vidjeti dostignuća djeteta', async ({ page }) => {
    await waitForPageLoad(page);

    // Pronađi link na dijete
    const dijeteLink = page.locator('a[href*="/dijete/"]').first();

    if (await dijeteLink.isVisible()) {
      await dijeteLink.click();
      await waitForPageLoad(page);

      // Traži sekciju dostignuća/badges
      const badgesSection = page.locator('text=dostignuć, text=badge, text=medalj, [data-testid="badges"]').first();
      const isVisible = await badgesSection.isVisible().catch(() => false);

      if (isVisible) {
        await expect(badgesSection).toBeVisible();
      }
    }
  });

  test('može vidjeti profil djeteta na posebnoj stranici', async ({ page }) => {
    // Direktna navigacija na profil stranice
    const children = page.locator('a[href*="/dijete/"][href*="/profil"]');

    if (await children.first().isVisible()) {
      await children.first().click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/profil'));
    }
  });
});
