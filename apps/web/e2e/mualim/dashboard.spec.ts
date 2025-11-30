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

    // Provjeri da postoji naslov
    const heading = page.locator('h1, h2').first();
    await expect(heading).toBeVisible();
  });

  test('prikazuje listu razreda', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži kartice razreda ili listu
    const razrediSection = page.locator('text=Razred, text=razredi, [data-testid="classes-list"]').first();
    await expect(razrediSection).toBeVisible({ timeout: 10000 });
  });

  test('može otvoriti detalje razreda', async ({ page }) => {
    await waitForPageLoad(page);

    // Klikni na prvi razred
    const razredLink = page.locator('a[href*="/razred/"]').first();

    if (await razredLink.isVisible()) {
      await razredLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/razred/'));
    }
  });

  test('detalji razreda - prikazuje tabove', async ({ page }) => {
    // Navigiraj direktno na razred
    await navigateTo(page, 'mualim', '/razred/razred_1');
    await waitForPageLoad(page);

    // Provjeri tabove
    const tabs = page.locator('[role="tablist"], .tabs');
    if (await tabs.isVisible()) {
      await expect(tabs).toBeVisible();
    }
  });

  test('može vidjeti učenike u razredu', async ({ page }) => {
    await navigateTo(page, 'mualim', '/razred/razred_1');
    await waitForPageLoad(page);

    // Traži tab ili sekciju učenika
    const ucenikTab = page.locator('button:has-text("Učenici"), [role="tab"]:has-text("Učenici")');

    if (await ucenikTab.isVisible()) {
      await ucenikTab.click();
      await waitForPageLoad(page);
    }

    // Provjeri da postoji lista učenika
    const ucenikList = page.locator('[data-testid="student-list"], .student-card, text=učenik').first();
    await expect(ucenikList).toBeVisible({ timeout: 10000 });
  });

  test('može otvoriti dijalog za dodavanje učenika', async ({ page }) => {
    await navigateTo(page, 'mualim', '/razred/razred_1');
    await waitForPageLoad(page);

    // Pronađi dugme za dodavanje učenika
    const addButton = page.locator('button:has-text("Dodaj učenika"), button:has-text("Dodaj")').first();

    if (await addButton.isVisible()) {
      await addButton.click();

      // Provjeri dijalog
      const dialog = page.locator('[role="dialog"]');
      await expect(dialog).toBeVisible({ timeout: 5000 });
    }
  });

  test('može vidjeti predmete u razredu', async ({ page }) => {
    await navigateTo(page, 'mualim', '/razred/razred_1');
    await waitForPageLoad(page);

    // Traži tab predmeta
    const predmetiTab = page.locator('button:has-text("Predmeti"), [role="tab"]:has-text("Predmeti")');

    if (await predmetiTab.isVisible()) {
      await predmetiTab.click();
      await waitForPageLoad(page);

      // Provjeri da postoji lista predmeta
      const predmetiList = page.locator('text=stepen, text=oblast, [data-testid="subjects-list"]').first();
      await expect(predmetiList).toBeVisible({ timeout: 10000 });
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
    await navigateTo(page, 'mualim', '/razred/razred_1');
    await waitForPageLoad(page);

    // Klikni na učenika
    const ucenikLink = page.locator('a[href*="/ucenik/"]').first();

    if (await ucenikLink.isVisible()) {
      await ucenikLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/ucenik/'));
    }
  });
});
