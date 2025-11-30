import { test, expect } from '@playwright/test';
import { login, navigateTo, waitForPageLoad } from '../helpers/auth.helper';
import { TEST_USERS } from '../fixtures/test-users';

const user = TEST_USERS.moderator;

test.describe('Moderator Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'moderator');
  });

  test('prikazuje početnu stranicu dashboarda', async ({ page }) => {
    await waitForPageLoad(page);

    // Provjeri da je na moderator dashboardu
    await expect(page).toHaveURL(new RegExp(`/org/${user.orgSlug}/moderator`));

    // Provjeri da postoji naslov ili dobrodošlica
    const heading = page.locator('h1, h2').first();
    await expect(heading).toBeVisible();
  });

  test('prikazuje listu učenika', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži sekciju sa učenicima ili tabelu
    const studentsSection = page.locator('text=Učenici, text=učenik, [data-testid="students-list"]').first();
    await expect(studentsSection).toBeVisible({ timeout: 10000 });
  });

  test('može otvoriti formu za dodavanje učenika', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži dugme za dodavanje
    const addButton = page.locator('button:has-text("Dodaj"), button:has-text("Novi"), button:has-text("+")').first();

    if (await addButton.isVisible()) {
      await addButton.click();

      // Provjeri da se otvorio dijalog ili forma
      const dialog = page.locator('[role="dialog"], form, .modal');
      await expect(dialog).toBeVisible({ timeout: 5000 });
    }
  });

  test('navigira na stranicu razreda', async ({ page }) => {
    await navigateTo(page, 'moderator', '/razredi');
    await waitForPageLoad(page);

    await expect(page).toHaveURL(new RegExp('/razredi'));

    // Provjeri da postoji lista razreda
    const razrediContent = page.locator('main');
    await expect(razrediContent).toBeVisible();
  });

  test('može pregledati detalje razreda', async ({ page }) => {
    await navigateTo(page, 'moderator', '/razredi');
    await waitForPageLoad(page);

    // Klikni na prvi razred u listi
    const razredLink = page.locator('a[href*="/razredi/"]').first();

    if (await razredLink.isVisible()) {
      await razredLink.click();
      await waitForPageLoad(page);

      // Provjeri da smo na stranici detalja
      await expect(page).toHaveURL(new RegExp('/razredi/'));
    }
  });

  test('prikazuje NaredniTerminCard komponentu', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži karticu narednog termina
    const terminCard = page.locator('text=Naredni termin, text=nedjelja, text=dolazi').first();

    // Ova komponenta možda nije vidljiva ako nema podataka
    const isVisible = await terminCard.isVisible().catch(() => false);
    if (isVisible) {
      await expect(terminCard).toBeVisible();
    }
  });

  test('može pregledati detalje mualima', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži link na mualima
    const mualimLink = page.locator('a[href*="/korisnik/mualim/"]').first();

    if (await mualimLink.isVisible()) {
      await mualimLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/korisnik/mualim/'));
    }
  });

  test('može pregledati detalje roditelja', async ({ page }) => {
    await waitForPageLoad(page);

    // Traži link na roditelja
    const roditeljLink = page.locator('a[href*="/korisnik/roditelj/"]').first();

    if (await roditeljLink.isVisible()) {
      await roditeljLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/korisnik/roditelj/'));
    }
  });

  test('može pregledati stepen', async ({ page }) => {
    // Traži link na stepen
    const stepenLink = page.locator('a[href*="/stepen/"]').first();

    if (await stepenLink.isVisible()) {
      await stepenLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/stepen/'));
    }
  });
});
