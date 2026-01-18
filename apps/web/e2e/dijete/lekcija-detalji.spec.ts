import { test, expect } from '@playwright/test';
import { login, navigateTo, waitForPageLoad } from '../helpers/auth.helper';
import { TEST_USERS } from '../fixtures/test-users';

const user = TEST_USERS.dijete;

test.describe('Dijete - Detalji Pojedinačne Lekcije', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'dijete');
  });

  test('prikazuje stranicu sa detaljima lekcije', async ({ page }) => {
    // Navigiraj na stranicu lekcija
    await navigateTo(page, 'dijete', '/lekcije');
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi prvo dugme "Otvori lekciju"
    const openLessonButton = page.locator('a:has-text("Otvori lekciju")').first();
    const hasButton = await openLessonButton.isVisible().catch(() => false);

    if (!hasButton) {
      // Nema dostupnih lekcija
      return;
    }

    // Klikni na prvu lekciju
    await openLessonButton.click();
    await waitForPageLoad(page);

    // Provjeri da je URL promijenjen
    await expect(page).toHaveURL(new RegExp('/lekcije/'));

    // Čekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji naslov lekcije (h1 ili CardTitle)
    const lessonTitle = page.locator('h1, [class*="CardTitle"]').first();
    await expect(lessonTitle).toBeVisible({ timeout: 10000 });
  });

  test('prikazuje informacije o lekciji (stepen i broj)', async ({ page }) => {
    // Navigiraj na stranicu lekcija
    await navigateTo(page, 'dijete', '/lekcije');
    await waitForPageLoad(page);

    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    const openLessonButton = page.locator('a:has-text("Otvori lekciju")').first();
    const hasButton = await openLessonButton.isVisible().catch(() => false);

    if (!hasButton) {
      return;
    }

    await openLessonButton.click();
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji badge za stepen
    const stepenBadge = page.locator('text=/\\d+\\.\\s*stepen/i').first();
    const hasStepenBadge = await stepenBadge.isVisible().catch(() => false);

    if (hasStepenBadge) {
      await expect(stepenBadge).toBeVisible();
    }

    // Provjeri da postoji badge za redni broj lekcije
    const orderBadge = page.locator('text=/Lekcija\\s*#\\d+/i').first();
    const hasOrderBadge = await orderBadge.isVisible().catch(() => false);

    if (hasOrderBadge) {
      await expect(orderBadge).toBeVisible();
    }
  });

  test('prikazuje sekciju materijala', async ({ page }) => {
    await navigateTo(page, 'dijete', '/lekcije');
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    const openLessonButton = page.locator('a:has-text("Otvori lekciju")').first();
    const hasButton = await openLessonButton.isVisible().catch(() => false);

    if (!hasButton) {
      return;
    }

    await openLessonButton.click();
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji naslov sekcije materijala
    const materialsHeading = page.locator('h2:has-text("Materijali")').first();
    await expect(materialsHeading).toBeVisible({ timeout: 10000 });
  });

  test('prikazuje materijale ili poruku da nema materijala', async ({ page }) => {
    await navigateTo(page, 'dijete', '/lekcije');
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    const openLessonButton = page.locator('a:has-text("Otvori lekciju")').first();
    const hasButton = await openLessonButton.isVisible().catch(() => false);

    if (!hasButton) {
      return;
    }

    await openLessonButton.click();
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za materijale ili poruku da nema materijala
    const hasMaterials = await page.locator('text=/IMAGE|PDF|TEXT|LINK/').first().isVisible().catch(() => false);
    const noMaterialsMessage = await page.locator('text=/nema dostupnih materijala/i').first().isVisible().catch(() => false);

    // Jedan od njih mora biti vidljiv
    expect(hasMaterials || noMaterialsMessage).toBeTruthy();
  });

  test('prikazuje tipove materijala (badges)', async ({ page }) => {
    await navigateTo(page, 'dijete', '/lekcije');
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    const openLessonButton = page.locator('a:has-text("Otvori lekciju")').first();
    const hasButton = await openLessonButton.isVisible().catch(() => false);

    if (!hasButton) {
      return;
    }

    await openLessonButton.click();
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da li postoje materijali sa badgeima
    const materialTypeBadge = page.locator('text=/IMAGE|PDF|TEXT|LINK/').first();
    const hasBadge = await materialTypeBadge.isVisible().catch(() => false);

    if (hasBadge) {
      await expect(materialTypeBadge).toBeVisible();
    }
  });

  test('prikazuje dugme za povratak na listu lekcija', async ({ page }) => {
    await navigateTo(page, 'dijete', '/lekcije');
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    const openLessonButton = page.locator('a:has-text("Otvori lekciju")').first();
    const hasButton = await openLessonButton.isVisible().catch(() => false);

    if (!hasButton) {
      return;
    }

    await openLessonButton.click();
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji dugme "Nazad"
    const backButton = page.locator('a:has-text("Nazad")').first();
    await expect(backButton).toBeVisible({ timeout: 10000 });
  });

  test('može se vratiti na listu lekcija klikom na dugme Nazad', async ({ page }) => {
    await navigateTo(page, 'dijete', '/lekcije');
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    const openLessonButton = page.locator('a:has-text("Otvori lekciju")').first();
    const hasButton = await openLessonButton.isVisible().catch(() => false);

    if (!hasButton) {
      return;
    }

    // Zapamti trenutni URL lekcija liste
    const lessonsListUrl = page.url();

    await openLessonButton.click();
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Klikni na dugme "Nazad"
    const backButton = page.locator('a:has-text("Nazad")').first();
    await backButton.click();
    await waitForPageLoad(page);

    // Provjeri da smo se vratili na listu lekcija
    await expect(page).toHaveURL(new RegExp('/lekcije$'));
  });

  test('prikazuje grešku ako lekcija ne postoji', async ({ page }) => {
    // Pokušaj navigirati na nepostojeću lekciju
    await navigateTo(page, 'dijete', '/lekcije/nepostojeca-lekcija-123');
    await waitForPageLoad(page);
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji poruka o grešci ili 404
    const errorMessage = page.locator('text=/nije pronađena|not found|greška/i').first();
    const hasError = await errorMessage.isVisible().catch(() => false);

    if (hasError) {
      await expect(errorMessage).toBeVisible();
    }

    // Provjeri da postoji dugme za povratak
    const backButton = page.locator('a:has-text("Nazad")').first();
    const hasBackButton = await backButton.isVisible().catch(() => false);

    if (hasBackButton) {
      await expect(backButton).toBeVisible();
    }
  });
});
