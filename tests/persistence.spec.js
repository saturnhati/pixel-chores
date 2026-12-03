const { test, expect } = require('@playwright/test');

test.use({ locale: 'en-US' });

test('keeps checks and custom chores across reloads and language switches', async ({ page }) => {
  await page.goto('/');

  const teeth = page.locator('#next-list .chore', { hasText: 'Brush your teeth' });
  await teeth.locator('.box').first().click();
  await expect(teeth.locator('.box').first()).toHaveClass(/filled/);

  await page.reload();
  await expect(page.locator('#next-list .chore', { hasText: 'Brush your teeth' }).locator('.box').first()).toHaveClass(/filled/);

  await page.fill('.quick-add input', 'My custom chore');
  await page.press('.quick-add input', 'Enter');
  await expect(page.locator('#next-list .chore .name', { hasText: 'My custom chore' })).toHaveCount(1);

  await page.locator('#btn-settings').click();
  await page.locator('[data-lang="it"]').click();
  await page.locator('[data-lang="en"]').click();

  await expect(page.locator('#next-list .chore .name', { hasText: 'My custom chore' })).toHaveCount(1);
  await expect(page.locator('#next-list .chore .name').first()).toHaveText('Make the bed');

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('pixel-chores:v1')));
  expect(saved.chores.some((chore) => chore.name === 'My custom chore')).toBe(true);
  expect(saved.daily[Object.keys(saved.daily)[0]]).toBeTruthy();
});
