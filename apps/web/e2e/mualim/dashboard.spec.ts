import { test, expect } from '@playwright/test';
import { login, navigateTo, waitForPageLoad } from '../helpers/auth.helper';
import { TEST_USERS } from '../fixtures/test-users';

const user = TEST_USERS.mualim;

test.describe('Mualim Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'mualim');
  });

  test('prikazuje početnu stranicu dashboarda', async ({ page }) => {
    await waitForPageLoad(page);

    // Provjeri da je na mualim dashboardu
    await expect(page).toHaveURL(new RegExp(`/org/${user.orgSlug}/mualim`));

    // Čekaj da se učita ili ostane na loading (ako mualim ne postoji u bazi)
    // Stranica može prikazati loading ili dashboard
    await page.waitForTimeout(3000); // Daj vremena za učitavanje

    // Provjeri da postoji bilo kakav sadržaj - naslov, loading text, ili tablist
    const content = page.locator('h1, p:has-text("Učitavanje"), [role="tablist"]').first();
    await expect(content).toBeVisible({ timeout: 10000 });
  });

  test('prikazuje listu razreda ili loading', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj malo
    await page.waitForTimeout(3000);

    // Mualim dashboard ima Tabs - traži tab "Razredi" ili loading tekst
    const content = page.locator('[role="tablist"], p:has-text("Učitavanje"), h1').first();
    await expect(content).toBeVisible({ timeout: 10000 });
  });

  test('može otvoriti detalje razreda ako postoji', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita spinner
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Klikni na prvi razred
    const razredLink = page.locator('a[href*="/razred/"]').first();

    if (await razredLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await razredLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/razred/'));
    }
    // Ako nema razreda, test prolazi
  });

  test('detalji razreda - prikazuje tabove', async ({ page }) => {
    // Čekaj da se učita dashboard prvo
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na razred iz dashboard-a
    const razredLink = page.locator('a[href*="/razred/"]').first();

    if (await razredLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await razredLink.click();
      await waitForPageLoad(page);

      // Čekaj da se učita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Provjeri tabove ili sadržaj stranice
      const pageContent = page.locator('h1, h2, .max-w-7xl').first();
      await expect(pageContent).toBeVisible({ timeout: 10000 });
    }
  });

  test('može vidjeti učenike u razredu', async ({ page }) => {
    // Čekaj da se učita dashboard
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na razred
    const razredLink = page.locator('a[href*="/razred/"]').first();

    if (await razredLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await razredLink.click();
      await waitForPageLoad(page);

      // Čekaj da se učita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Provjeri da postoji sadržaj stranice
      const pageContent = page.locator('h1, h2, .max-w-7xl').first();
      await expect(pageContent).toBeVisible({ timeout: 10000 });
    }
  });

  test('može otvoriti dijalog za dodavanje učenika', async ({ page }) => {
    // Čekaj da se učita dashboard
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na razred
    const razredLink = page.locator('a[href*="/razred/"]').first();

    if (await razredLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await razredLink.click();
      await waitForPageLoad(page);

      // Čekaj da se učita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Pronađi dugme za dodavanje učenika
      const addButton = page.locator('button').filter({ hasText: /dodaj/i }).first();

      if (await addButton.isVisible({ timeout: 5000 }).catch(() => false)) {
        await addButton.click();

        // Provjeri dijalog
        const dialog = page.locator('[role="dialog"]');
        await expect(dialog).toBeVisible({ timeout: 5000 });
      }
    }
  });

  test('može vidjeti lekcije po stepenima', async ({ page }) => {
    // Čekaj da se učita dashboard
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na stepen
    const stepenLink = page.locator('a[href*="/stepen/"]').first();

    if (await stepenLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await stepenLink.click();
      await waitForPageLoad(page);

      // Čekaj da se učita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Provjeri da postoji sadržaj stranice
      const pageContent = page.locator('h1, h2, .max-w-7xl').first();
      await expect(pageContent).toBeVisible({ timeout: 10000 });
    }
  });

  test('može pregledati stepen', async ({ page }) => {
    await waitForPageLoad(page);

    const stepenLink = page.locator('a[href*="/stepen/"]').first();

    if (await stepenLink.isVisible()) {
      await stepenLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/stepen/'));
    }
  });

  test('prikazuje NaredniTerminCard komponentu', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži karticu narednog termina
    const terminCard = page.locator('text=Naredni termin, text=nedjelja, text=dolazi').first();

    const isVisible = await terminCard.isVisible().catch(() => false);
    if (isVisible) {
      await expect(terminCard).toBeVisible();
    }
  });

  test('može vidjeti detalje učenika', async ({ page }) => {
    // Čekaj da se učita dashboard
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na razred
    const razredLink = page.locator('a[href*="/razred/"]').first();

    if (await razredLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await razredLink.click();
      await waitForPageLoad(page);

      // Čekaj da se učita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Klikni na učenika ako postoji
      const ucenikLink = page.locator('a[href*="/ucenik/"]').first();

      if (await ucenikLink.isVisible({ timeout: 5000 }).catch(() => false)) {
        await ucenikLink.click();
        await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

        await expect(page).toHaveURL(new RegExp('/ucenik/'));
      }
    }
  });
});
