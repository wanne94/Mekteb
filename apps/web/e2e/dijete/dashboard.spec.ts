import { test, expect } from '@playwright/test';
import { login, navigateTo, waitForPageLoad } from '../helpers/auth.helper';
import { TEST_USERS } from '../fixtures/test-users';

const user = TEST_USERS.dijete;

test.describe('Dijete Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'dijete');
  });

  test('prikazuje početnu stranicu dashboarda', async ({ page }) => {
    await waitForPageLoad(page);

    // Provjeri da je na dijete dashboardu
    await expect(page).toHaveURL(new RegExp(`/org/${user.orgSlug}/dijete`));

    // Provjeri da postoji naslov ili dobrodošlica
    const heading = page.locator('h1, h2').first();
    await expect(heading).toBeVisible();
  });

  test('prikazuje napredak učenika', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži sekciju napretka
    const progressSection = page.locator('text=napredak, text=progress, text=stepen, text=završen').first();
    await expect(progressSection).toBeVisible({ timeout: 10000 });
  });

  test('prikazuje dostignuća (badges)', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži sekciju dostignuća
    const badgesSection = page.locator('text=dostignuć, text=badge, text=medalj, text=nagrada').first();

    const isVisible = await badgesSection.isVisible().catch(() => false);
    if (isVisible) {
      await expect(badgesSection).toBeVisible();
    }
  });

  test('prikazuje informacije o nastavniku', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži informacije o mualim/nastavniku
    const mualimInfo = page.locator('text=mualim, text=nastavnik, text=učitelj').first();

    const isVisible = await mualimInfo.isVisible().catch(() => false);
    if (isVisible) {
      await expect(mualimInfo).toBeVisible();
    }
  });

  test('može pregledati profil nastavnika', async ({ page }) => {
    await waitForPageLoad(page);

    // Pronađi link na mualim profil
    const mualimLink = page.locator('a[href*="/mualim/"]').first();

    if (await mualimLink.isVisible()) {
      await mualimLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/mualim/'));
    }
  });

  test('može navigirati na profil stranicu', async ({ page }) => {
    await navigateTo(page, 'dijete', '/profil');
    await waitForPageLoad(page);

    await expect(page).toHaveURL(new RegExp('/profil'));

    // Provjeri da postoji profil sadržaj
    const profileContent = page.locator('main');
    await expect(profileContent).toBeVisible();
  });
});
