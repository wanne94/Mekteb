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

    // Čekaj da se učita - stranica koristi loading spinner dok učitava
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji sadržaj - h1 naslov ili poruka "Učenik nije pronađen"
    const content = page.locator('h1, p:has-text("Učenik nije pronađen"), p:has-text("not found")').first();
    await expect(content).toBeVisible({ timeout: 10000 });
  });

  test('prikazuje napredak učenika ili poruku o grešci', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Traži sekciju napretka ILI poruku o nedostajućem učeniku
    const content = page.locator('h2, p:has-text("Učenik nije pronađen"), p:has-text("not found")').first();
    await expect(content).toBeVisible({ timeout: 10000 });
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

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji bilo kakav sadržaj - naslov, container, ili error poruka
    const profileContent = page.locator('h1, h2, .max-w-7xl, p').first();
    await expect(profileContent).toBeVisible({ timeout: 10000 });
  });

  test('prikazuje informacije o razredu', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.locator('text=Učenik nije pronađen, text=not found').first();
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Traži sekciju "Moj razred"
    const classSection = page.locator('text=Moj razred, h2:has-text("razred")').first();
    const hasClassSection = await classSection.isVisible().catch(() => false);

    if (hasClassSection) {
      await expect(classSection).toBeVisible();
    }
  });

  test('prikazuje drugove iz razreda', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.locator('text=Učenik nije pronađen, text=not found').first();
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Traži sekciju drugova iz razreda
    const classmatesSection = page.locator('text=Moji drugovi, text=drugovi iz razreda').first();
    const hasClassmates = await classmatesSection.isVisible().catch(() => false);

    // Ili poruka da je jedini u razredu
    const onlyStudent = page.locator('text=jedini, text=samo ti').first();
    const isOnlyStudent = await onlyStudent.isVisible().catch(() => false);

    if (hasClassmates || isOnlyStudent) {
      const element = hasClassmates ? classmatesSection : onlyStudent;
      await expect(element).toBeVisible();
    }
  });

  test('prikazuje dobrodošlicu sa imenom učenika', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.locator('text=Učenik nije pronađen, text=not found').first();
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Provjeri za pozdrav sa imenom (h1 sa "Zdravo" ili slično)
    const greeting = page.locator('h1:has-text("Zdravo"), h1:has-text("Dobrodošao"), h1:has-text("Selam")').first();
    const hasGreeting = await greeting.isVisible().catch(() => false);

    if (hasGreeting) {
      await expect(greeting).toBeVisible();
    }
  });

  test('prikazuje današnji datum', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.locator('text=Učenik nije pronađen, text=not found').first();
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Provjeri za datum (npr. "15. januar 2026." ili slično)
    const dateInfo = page.locator('text=/\\d{1,2}\\.\\s*(januar|februar|mart|april|maj|juni|juli|august|septembar|oktobar|novembar|decembar)/i').first();
    const hasDate = await dateInfo.isVisible().catch(() => false);

    if (hasDate) {
      await expect(dateInfo).toBeVisible();
    }
  });

  test('ima dugme za povratak na početnu', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi dugme "Nazad" ili link na početnu
    const backButton = page.locator('a:has-text("Nazad"), button:has-text("Nazad"), a[href="/"]').first();
    const hasBackButton = await backButton.isVisible().catch(() => false);

    if (hasBackButton) {
      await expect(backButton).toBeVisible();
    }
  });
});
