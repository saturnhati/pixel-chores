const { test, expect } = require('@playwright/test');

test('home hero uses the star and record neon icons', async ({ page }) => {
  await page.goto('/');

  const star = page.locator('[data-hero-icon="star"]');
  const record = page.locator('[data-hero-icon="record"]');
  await expect(star).toBeVisible();
  await expect(record).toBeVisible();

  for (const icon of [star, record]) {
    const filter = await icon.evaluate((el) => getComputedStyle(el).filter);
    expect(filter).toContain('drop-shadow');
  }
});

test('topbar uses the theme and settings neon icons', async ({ page }) => {
  await page.goto('/');

  const theme = page.locator('[data-header-icon="theme"]');
  const settings = page.locator('[data-header-icon="settings"]');
  await expect(theme).toBeVisible();
  await expect(settings).toBeVisible();

  for (const icon of [theme, settings]) {
    const filter = await icon.evaluate((el) => getComputedStyle(el).filter);
    expect(filter).toContain('drop-shadow');
  }
});

test('the four tabs use the new icons with a glow', async ({ page }) => {
  await page.goto('/');

  const ids = ['home', 'today', 'week', 'extra'];
  for (const id of ids) {
    await expect(page.locator(`.tab [data-tab-icon="${id}"]`)).toBeVisible();
  }

  const active = page.locator('.tab.active [data-tab-icon]');
  const filter = await active.evaluate((el) => getComputedStyle(el).filter);
  expect(filter).toContain('drop-shadow');

  const loaded = await page.locator('.tab img[data-tab-icon]').first().evaluate((el) => el.complete && el.naturalWidth > 0);
  expect(loaded).toBe(true);
});

test('tally rows have no per-row reset button', async ({ page }) => {
  await page.goto('/');
  await page.locator('.tab[data-view="week"]').click();

  await expect(page.locator('#view-week .chore').first()).toBeVisible();
  await expect(page.locator('#view-week .tally-clear')).toHaveCount(0);
});

test('tapping the first tally box resets the counter', async ({ page }) => {
  await page.goto('/');
  await page.locator('.tab[data-view="week"]').click();

  const row = page.locator('#view-week .chore').first();
  const boxes = row.locator('.box');

  await boxes.nth(0).click();
  await expect(boxes.nth(0)).toHaveClass(/filled/);

  await boxes.nth(0).click();
  await expect(boxes.nth(0)).not.toHaveClass(/filled/);
});
