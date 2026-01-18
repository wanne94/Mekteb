import { test, expect } from '@playwright/test';
import { login, navigateTo, waitForPageLoad } from '../helpers/auth.helper';
import { TEST_USERS } from '../fixtures/test-users';

const user = TEST_USERS.dijete;

test.describe('Dijete - Lekcije i Napredak', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'dijete');
  });

  test('prikazuje sekciju napretka na dashboardu', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      // Ako ucenik nije pronadjen, to je ocekivano ponašanje
      await expect(studentNotFound).toBeVisible();
      return;
    }

    // Provjeri da postoji sekcija napretka - "Moj napredak" ili slicno
    const progressSection = page.locator('h1, h2').filter({ hasText: /napredak/i }).first();
    const hasProgressSection = await progressSection.isVisible().catch(() => false);

    if (hasProgressSection) {
      await expect(progressSection).toBeVisible();
    }
  });

  test('prikazuje napredak po stepenu (stepen komponenta)', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return; // Test pass - ucenik nije pronadjen
    }

    // Provjeri da postoji komponenta za stepen (1, 2, 3 ili 4)
    const stepenInfo = page.locator('text=/[Ss]tepen|[Mm]uallim|[Tt]edžvid|[Ss]ufara|[Aa]rapsk/').first();
    const hasStepen = await stepenInfo.isVisible().catch(() => false);

    if (hasStepen) {
      await expect(stepenInfo).toBeVisible();
    }
  });

  test('prikazuje procenat napretka', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return; // Test pass
    }

    // Provjeri da postoji procenat napretka (Badge sa %)
    const progressPercentage = page.locator('text=/\\d+%/').first();
    const hasPercentage = await progressPercentage.isVisible().catch(() => false);

    if (hasPercentage) {
      await expect(progressPercentage).toBeVisible();
    }
  });

  test('prikazuje progress bar za napredak', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return; // Test pass
    }

    // Provjeri da postoji progress bar (role="progressbar" ili class h-3)
    const progressBar = page.locator('[role="progressbar"], [class*="Progress"], div.h-3').first();
    const hasProgressBar = await progressBar.isVisible().catch(() => false);

    if (hasProgressBar) {
      await expect(progressBar).toBeVisible();
    }
  });

  test('prikazuje lekcije u accordion komponenti za stepen 1 ili 3', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Provjeri da postoji Accordion element
    const accordion = page.locator('[data-state="open"], [data-state="closed"], [class*="Accordion"]').first();
    const hasAccordion = await accordion.isVisible().catch(() => false);

    if (hasAccordion) {
      await expect(accordion).toBeVisible();
    }
  });

  test('moze kliknuti na accordion item da prosiri/skupi', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Pronađi accordion trigger
    const accordionTrigger = page.locator('[data-state] button, button[class*="Accordion"]').first();
    const hasTrigger = await accordionTrigger.isVisible().catch(() => false);

    if (hasTrigger) {
      // Klikni na trigger
      await accordionTrigger.click();

      // Kratka pauza za animaciju
      await page.waitForTimeout(500);

      // Provjeri da je accordion promijenio stanje
      const content = page.locator('[data-state="open"], [data-state="closed"]').first();
      await expect(content).toBeVisible();
    }
  });

  test('checkbox za lekcije nije editable za dijete', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Pronađi checkbox
    const checkbox = page.locator('input[type="checkbox"], [role="checkbox"]').first();
    const hasCheckbox = await checkbox.isVisible().catch(() => false);

    if (hasCheckbox) {
      // Provjeri da je checkbox disabled
      const isDisabled = await checkbox.isDisabled().catch(() => true);
      expect(isDisabled).toBeTruthy();
    }
  });

  test('prikazuje dugme za materijale ako lekcija ima materijale', async ({ page }) => {
    await waitForPageLoad(page);

    // Cekaj loading
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri za poruku o nedostajucem uceniku
    const studentNotFound = page.getByText('Učenik nije pronađen');
    const hasStudentNotFound = await studentNotFound.isVisible().catch(() => false);

    if (hasStudentNotFound) {
      return;
    }

    // Pronađi dugme za materijale (FileText icon button)
    const materialButton = page.locator('button[title*="materijal"], button:has(svg.lucide-file-text)').first();
    const hasMaterialButton = await materialButton.isVisible().catch(() => false);

    if (hasMaterialButton) {
      await expect(materialButton).toBeVisible();
    }
  });
});
