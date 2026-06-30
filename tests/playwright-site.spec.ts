import { test, expect } from '@playwright/test';

test('playwright.dev — all verifications in one block', async ({ page }) => {
  // ---- 1) Homepage title contains "Playwright" ----
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);

  // ---- 2) Main navigation links are visible ----
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'Docs', exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'MCP', exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'CLI', exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'API', exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'GitHub repository' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Discord server' })).toBeVisible();

  // ---- 3) Hero heading mentions web automation ----
  await expect(
    page.getByRole('heading', { level: 1, name: /reliable web automation/i }),
  ).toBeVisible();

  // ---- 4) "Get started" link navigates to /docs/intro ----
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveURL(/\/docs\/intro$/);
  await expect(page).toHaveTitle(/Installation \| Playwright/);

  // ---- 5) Installation page shows correct heading and breadcrumbs ----
  await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
  const breadcrumbs = page.getByRole('navigation', { name: 'Breadcrumbs' });
  await expect(breadcrumbs.getByRole('link', { name: 'Home page' })).toBeVisible();
  await expect(breadcrumbs.getByText('Getting Started')).toBeVisible();
  await expect(breadcrumbs.getByText('Installation')).toBeVisible();

  // ---- 6) Search returns results for "locator" ----
  await page.getByRole('button', { name: /Search/ }).first().click();
  const searchbox = page.getByRole('searchbox', { name: 'Search' });
  await expect(searchbox).toBeVisible();
  await searchbox.fill('locator');
  await expect(page.getByRole('option', { name: /^Locators$/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /See all \d+ results/ })).toBeVisible();

  // ---- 7) MCP introduction page loads ----
  await page.goto('https://playwright.dev/mcp/introduction');
  await expect(page).toHaveTitle(/Introduction \| Playwright/);
  await expect(page).toHaveURL(/\/mcp\/introduction$/);
});
