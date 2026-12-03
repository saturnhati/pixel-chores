const { test, expect } = require('@playwright/test');

test('settings links to the credits page', async ({ page }) => {
  await page.goto('/');
  await page.locator('#btn-settings').click();

  const link = page.locator('a[data-credits-link]');
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', 'credits.html');
});

test('credits page lists the icon licenses', async ({ page }) => {
  await page.goto('/credits.html');

  await expect(page.locator('h1')).toHaveText('Credits & licenses');
  await expect(page.locator('body')).toContainText('CC Attribution (CC BY)');
  await expect(page.locator('body')).toContainText('MIT');
  await expect(page.locator('body')).toContainText('Software Mansion');
  await expect(page.locator('body')).toContainText('CC0');
});
