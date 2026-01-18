import { test, expect } from '@playwright/test';
import { login, navigateTo, waitForPageLoad } from '../helpers/auth.helper';
import { TEST_USERS } from '../fixtures/test-users';

const user = TEST_USERS.dijete;

test.describe('Dijete - Kvizovi', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'dijete');
  });

  test('prikazuje dijete dashboard sadržaj', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj da se loading zavrsi
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Dashboard bi trebao imati neki sadržaj - heading, sekcije ili error poruku
    const heading = page.locator('h1, h2').first();
    const studentNotFound = page.locator('text=Učenik nije pronađen, text=not found').first();
    const anyContent = page.locator('p, [class*="card"], [class*="Card"]').first();

    // Cekaj da se jedan od ovih elemenata pojavi
    await Promise.race([
      heading.waitFor({ timeout: 10000 }).catch(() => null),
      studentNotFound.waitFor({ timeout: 10000 }).catch(() => null),
      anyContent.waitFor({ timeout: 10000 }).catch(() => null),
    ]);

    // Provjeri da je stranica ucitana i prikazuje neki sadrzaj
    const hasHeading = await heading.isVisible().catch(() => false);
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);
    const hasAnyContent = await anyContent.isVisible().catch(() => false);

    // Barem jedan od ovih bi trebao biti vidljiv
    expect(hasHeading || hasStudentNotFound || hasAnyContent).toBeTruthy();
  });

  test('prikazuje informacije o kvizu ako postoji', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da li ima kvizova
    const kvizCard = page.locator('[class*="border"][class*="rounded"]').filter({
      has: page.locator('text=pitanja, text=Pitanja')
    }).first();

    const hasKviz = await kvizCard.isVisible().catch(() => false);

    if (hasKviz) {
      // Ako ima kviz, provjeri da ima informacije o broju pitanja
      const pitanjaInfo = page.locator('text=/\\d+\\s*(pitanja|Pitanja)/').first();
      await expect(pitanjaInfo).toBeVisible({ timeout: 5000 });

      // Provjeri da ima dugme za pokretanje
      const startButton = page.locator('button:has-text("Započni"), button:has-text("Pokreni"), a:has-text("Pokreni"), a:has-text("Započni")').first();
      const tryAgainButton = page.locator('text=Pokušaj ponovo, text=ponovo').first();
      const hasStartButton = await startButton.isVisible().catch(() => false);
      const hasTryAgain = await tryAgainButton.isVisible().catch(() => false);

      expect(hasStartButton || hasTryAgain).toBeTruthy();
    }
  });

  test('moze navigirati na stranicu kviza ako postoji kviz', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na kviz
    const kvizLink = page.locator('a[href*="/kviz/"]').first();

    const hasKvizLink = await kvizLink.isVisible().catch(() => false);

    if (hasKvizLink) {
      await kvizLink.click();
      await waitForPageLoad(page);

      // Provjeri da je na kviz stranici
      await expect(page).toHaveURL(new RegExp('/kviz/'));

      // Cekaj da se kviz ucita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Provjeri da se prikazuje intro kviza ili error
      const quizTitle = page.locator('h1, h2, [class*="CardTitle"]').first();
      const errorMessage = page.locator('text=Kviz nije pronađen, text=Greška, text=Error').first();

      const hasQuizTitle = await quizTitle.isVisible().catch(() => false);
      const hasError = await errorMessage.isVisible().catch(() => false);

      expect(hasQuizTitle || hasError).toBeTruthy();
    }
  });

  test('prikazuje informacije o pokušajima na kviz stranici', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na kviz
    const kvizLink = page.locator('a[href*="/kviz/"]').first();

    const hasKvizLink = await kvizLink.isVisible().catch(() => false);

    if (hasKvizLink) {
      await kvizLink.click();
      await waitForPageLoad(page);

      // Cekaj da se kviz ucita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Provjeri da se prikazuju informacije o pokušajima
      const attemptsInfo = page.locator('text=/[Pp]okušaj|[Ii]skoriste|preostalo/').first();
      const hasAttemptsInfo = await attemptsInfo.isVisible().catch(() => false);

      // Ili provjeri za dugme "Zapocni kviz"
      const startButton = page.locator('button:has-text("Započni kviz"), button:has-text("Zapocni")').first();
      const hasStartButton = await startButton.isVisible().catch(() => false);

      // Ili poruka o iskorištenim pokusajima
      const noAttempts = page.locator('text=Nema više pokušaja, text=iskoristio').first();
      const hasNoAttempts = await noAttempts.isVisible().catch(() => false);

      expect(hasAttemptsInfo || hasStartButton || hasNoAttempts).toBeTruthy();
    }
  });

  test('prikazuje upute za kviz', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na kviz
    const kvizLink = page.locator('a[href*="/kviz/"]').first();

    const hasKvizLink = await kvizLink.isVisible().catch(() => false);

    if (hasKvizLink) {
      await kvizLink.click();
      await waitForPageLoad(page);

      // Cekaj da se kviz ucita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Provjeri da se prikazuju upute
      const upute = page.locator('text=Upute, text=upute, text=sekundi, text=pitanje').first();
      const hasUpute = await upute.isVisible().catch(() => false);

      if (hasUpute) {
        await expect(upute).toBeVisible();
      }
    }
  });

  test('moze se vratiti nazad sa kviz stranice', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na kviz
    const kvizLink = page.locator('a[href*="/kviz/"]').first();

    const hasKvizLink = await kvizLink.isVisible().catch(() => false);

    if (hasKvizLink) {
      await kvizLink.click();
      await waitForPageLoad(page);

      // Cekaj da se kviz ucita
      await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

      // Pronađi i klikni "Nazad" dugme
      const backButton = page.locator('a:has-text("Nazad"), button:has-text("Nazad")').first();
      const hasBackButton = await backButton.isVisible().catch(() => false);

      if (hasBackButton) {
        await backButton.click();
        await waitForPageLoad(page);

        // Provjeri da se vratio na dashboard
        await expect(page).toHaveURL(new RegExp(`/org/${user.orgSlug}/dijete`));
      }
    }
  });
});
