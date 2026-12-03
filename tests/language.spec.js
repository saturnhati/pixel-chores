const { test, expect } = require('@playwright/test');

test.describe('Italian browser', () => {
  test.use({ locale: 'it-IT' });

  test('starts in Italian and switches to English', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
    await expect(page.locator('.mini-title')).toHaveText('DA FARE OGGI');
    await expect(page.locator('#next-list .chore .name').first()).toHaveText('Rifare il letto');
    await expect(page.locator('.tab .label').nth(1)).toHaveText('OGGI');

    await page.locator('#btn-settings').click();
    await page.locator('[data-lang="en"]').click();

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.mini-title')).toHaveText('TO DO TODAY');
    await expect(page.locator('#next-list .chore .name').first()).toHaveText('Make the bed');
    await expect(page.locator('.tab .label').nth(1)).toHaveText('TODAY');
    await expect(page.locator('[data-lang="en"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-lang="it"]')).toHaveAttribute('aria-pressed', 'false');
  });

  test('the language switch lives in the settings', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.topbar [data-lang]')).toHaveCount(0);

    await page.locator('#btn-settings').click();
    await expect(page.locator('.modal [data-lang="en"]')).toBeVisible();
    await expect(page.locator('.modal [data-lang="it"]')).toBeVisible();
  });

  test('remembers the chosen language after a reload', async ({ page }) => {
    await page.goto('/');
    await page.locator('#btn-settings').click();
    await page.locator('[data-lang="en"]').click();
    await expect(page.locator('.mini-title')).toHaveText('TO DO TODAY');

    await page.reload();

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.mini-title')).toHaveText('TO DO TODAY');
    await expect(page.locator('[data-lang="en"]')).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('English browser', () => {
  test.use({ locale: 'en-US' });

  test('starts in English without a saved choice', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.mini-title')).toHaveText('TO DO TODAY');
    await expect(page.locator('#next-list .chore .name').first()).toHaveText('Make the bed');
    await expect(page.locator('[data-lang="en"]')).toHaveAttribute('aria-pressed', 'true');
  });
});
