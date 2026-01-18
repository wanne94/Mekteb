import { Page, expect } from '@playwright/test';
import { TEST_USERS, TestUserRole } from '../fixtures/test-users';

/**
 * Loguje korisnika na stranicu
 */
export async function login(page: Page, role: TestUserRole): Promise<void> {
  const user = TEST_USERS[role];

  await page.goto('/login');

  // Sačekaj da se forma učita
  await page.waitForSelector('input#email');

  // Popuni formu
  await page.fill('input#email', user.email);
  await page.fill('input#password', user.password);

  // Klikni na dugme za prijavu
  await page.click('button[type="submit"]');

  // Sačekaj redirekciju na dashboard
  await page.waitForURL(`**/org/${user.orgSlug}/**`, { timeout: 10000 });
}

/**
 * Odloguje korisnika
 */
export async function logout(page: Page): Promise<void> {
  // Pronađi i klikni na logout dugme
  const logoutButton = page.locator('button:has-text("Odjava"), button:has-text("Logout")');
  if (await logoutButton.isVisible()) {
    await logoutButton.click();
    await page.waitForURL('**/login**');
  }
}

/**
 * Provjerava da li je korisnik na dashboardu
 */
export async function expectOnDashboard(page: Page, role: TestUserRole): Promise<void> {
  const user = TEST_USERS[role];
  const rolePathMap: Record<TestUserRole, string> = {
    moderator: 'moderator',
    mualim: 'mualim',
    roditelj: 'roditelj',
    dijete: 'dijete',
  };

  await expect(page).toHaveURL(new RegExp(`/org/${user.orgSlug}/${rolePathMap[role]}`));
}

/**
 * Navigira na specifičnu stranicu dashboarda
 */
export async function navigateTo(
  page: Page,
  role: TestUserRole,
  path: string
): Promise<void> {
  const user = TEST_USERS[role];
  const rolePathMap: Record<TestUserRole, string> = {
    moderator: 'moderator',
    mualim: 'mualim',
    roditelj: 'roditelj',
    dijete: 'dijete',
  };

  await page.goto(`/org/${user.orgSlug}/${rolePathMap[role]}${path}`);
}

/**
 * Čeka da se stranica potpuno učita (nema loading spinera)
 */
export async function waitForPageLoad(page: Page): Promise<void> {
  // Čekaj da se DOM učita
  await page.waitForLoadState('domcontentloaded').catch(() => {});

  // Čekaj da loading spinner nestane
  const spinner = page.locator('[data-testid="loading"], .animate-spin, [role="status"]');
  await spinner.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});

  // Kratka pauza da se sadržaj renderira
  await page.waitForTimeout(500);
}
