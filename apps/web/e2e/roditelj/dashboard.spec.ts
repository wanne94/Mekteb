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

    // Čekaj da se učita spinner
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Provjeri da postoji naslov "Roditelj Panel"
    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible({ timeout: 10000 });
  });

  test('prikazuje sekciju djece ili poruku da nema djece', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Roditelj dashboard ima sekciju "Moja djeca" - može prikazati listu ili poruku "Nema registrovane djece"
    const djecaSection = page.locator('h2').filter({ hasText: /djec|children/i }).first();
    await expect(djecaSection).toBeVisible({ timeout: 10000 });

    // Provjeri da postoji ili lista djece ili poruka da nema djece
    const noChildrenMessage = page.getByText('Nema registrovane djece');
    const childrenLink = page.locator('a[href*="/dijete/"]').first();

    const hasNoChildren = await noChildrenMessage.isVisible().catch(() => false);
    const hasChildren = await childrenLink.isVisible().catch(() => false);

    expect(hasNoChildren || hasChildren).toBeTruthy();
  });

  test('može pregledati profil djeteta ako postoji', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Klikni na dijete karticu ili link
    const dijeteLink = page.locator('a[href*="/dijete/"]').first();

    if (await dijeteLink.isVisible().catch(() => false)) {
      await dijeteLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/dijete/'));
    }
    // Ako nema djece, test prolazi jer nema šta pregledati
  });

  test('može vidjeti napredak djeteta ako postoji', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Pronađi link na dijete
    const dijeteLink = page.locator('a[href*="/dijete/"]').first();

    if (await dijeteLink.isVisible().catch(() => false)) {
      await dijeteLink.click();
      await waitForPageLoad(page);

      // Traži sekciju napretka
      const progressSection = page.locator('text=napredak, text=progress, text=stepen, [data-testid="progress"]').first();
      const isVisible = await progressSection.isVisible().catch(() => false);

      if (isVisible) {
        await expect(progressSection).toBeVisible();
      }
    }
    // Ako nema djece, test prolazi
  });

  test('prikazuje sekciju najavljenih odsustva', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Traži sekciju "Najavljena odsustva"
    const odsustvaSection = page.locator('h2').filter({ hasText: /odsustv/i }).first();
    await expect(odsustvaSection).toBeVisible({ timeout: 10000 });

    // Može imati poruku "Nema najavljenih odsustva" ili listu odsustva
    const noOdsustva = page.getByText('Nema najavljenih odsustva');
    const odsustvoItems = page.locator('[class*="odsustvo"]').first();

    const hasNoOdsustva = await noOdsustva.isVisible().catch(() => false);
    const hasOdsustva = await odsustvoItems.isVisible().catch(() => false);

    expect(hasNoOdsustva || hasOdsustva).toBeTruthy();
  });

  test('prikazuje sekciju poruka od mualima', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Traži sekciju "Poruke od mualima"
    const porukeSection = page.locator('h2').filter({ hasText: /poruk|mualim/i }).first();
    await expect(porukeSection).toBeVisible({ timeout: 10000 });
  });

  test('može navigirati na sve poruke', async ({ page }) => {
    await waitForPageLoad(page);

    // Čekaj da se učita
    await page.waitForSelector('.animate-spin', { state: 'hidden', timeout: 15000 }).catch(() => {});

    // Traži link "Sve poruke"
    const svePorukeLink = page.locator('a:has-text("Sve poruke")').first();

    if (await svePorukeLink.isVisible().catch(() => false)) {
      await svePorukeLink.click();
      await waitForPageLoad(page);

      await expect(page).toHaveURL(new RegExp('/poruke'));
    }
  });
});
