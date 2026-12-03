const { test, expect } = require('@playwright/test');

async function openSection(page, view, name) {
  await page.locator(`.tab[data-view="${view}"]`).click();
  return page.locator(`#view-${view} .sec-head > svg[data-icon="${name}"]`);
}

test('section headers use the neon SVG icons', async ({ page }) => {
  await page.goto('/');

  const alarm = await openSection(page, 'today', 'alarm');
  await expect(alarm).toBeVisible();
  await expect(alarm).toHaveAttribute('aria-hidden', 'true');

  await expect(await openSection(page, 'week', 'calendar')).toBeVisible();
  await expect(await openSection(page, 'week', 'moon')).toBeVisible();
  await expect(await openSection(page, 'extra', 'thunder')).toBeVisible();
  await expect(await openSection(page, 'extra', 'trashcan')).toBeVisible();
});

test('section icons keep the neon glow in both themes', async ({ page }) => {
  await page.goto('/');
  await page.locator('.tab[data-view="today"]').click();

  const icon = page.locator('#view-today .sec-head > svg').first();
  const darkFilter = await icon.evaluate((el) => getComputedStyle(el).filter);
  expect(darkFilter).toContain('drop-shadow');

  await page.locator('#btn-theme-toggle').click();
  const lightFilter = await icon.evaluate((el) => getComputedStyle(el).filter);
  expect(lightFilter).toContain('drop-shadow');
});
