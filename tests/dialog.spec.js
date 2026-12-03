const { test, expect } = require('@playwright/test');

test('the reset today confirmation uses the in-app dialog', async ({ page }) => {
  await page.goto('/');
  await page.locator('.tab[data-view="today"]').click();

  const box = page.locator('#view-today .chore .box').first();
  await box.click();
  await expect(box).toHaveClass(/filled/);

  await page.locator('.tab[data-view="home"]').click();
  await page.getByRole('button', { name: /reset today/i }).click();
  await expect(page.locator('#dialog-overlay')).toBeVisible();
  await expect(page.locator('#dialog-message')).toHaveText("Reset today's checks?");
  await expect(page.locator('#dialog-cancel')).toBeVisible();

  await page.locator('#dialog-cancel').click();
  await expect(page.locator('#dialog-overlay')).toBeHidden();
  await page.locator('.tab[data-view="today"]').click();
  await expect(page.locator('#view-today .chore .box').first()).toHaveClass(/filled/);

  await page.locator('.tab[data-view="home"]').click();
  await page.getByRole('button', { name: /reset today/i }).click();
  await page.locator('#dialog-ok').click();
  await expect(page.locator('#dialog-overlay')).toBeHidden();
  await page.locator('.tab[data-view="today"]').click();
  await expect(page.locator('#view-today .chore .box').first()).not.toHaveClass(/filled/);
});

test('an invalid import uses the in-app alert', async ({ page }) => {
  await page.goto('/');
  await page.locator('#btn-settings').click();

  await page.locator('#import-file').setInputFiles({
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('not json')
  });

  await expect(page.locator('#dialog-overlay')).toBeVisible();
  await expect(page.locator('#dialog-title')).toHaveText('Notice');
  await expect(page.locator('#dialog-message')).toHaveText('Invalid file.');
  await expect(page.locator('#dialog-cancel')).toBeHidden();

  await page.locator('#dialog-ok').click();
  await expect(page.locator('#dialog-overlay')).toBeHidden();
});
