const { test, expect } = require('@playwright/test');

async function setDone(page, count) {
  await page.evaluate((count) => {
    const key = 'pixel-chores:v1';
    const state = JSON.parse(localStorage.getItem(key));
    const d = new Date();
    const today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const dailies = state.chores.filter((c) => c.section === 'daily' && c.kind === 'daily');
    state.daily[today] = {};
    dailies.slice(0, count).forEach((c) => {
      state.daily[today][c.id] = new Array(c.boxes || 1).fill(1);
    });
    localStorage.setItem(key, JSON.stringify(state));
  }, count);

  await page.reload();
}

test('the cat uses the sad, neutral and happy neon SVGs', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('#cat svg[data-cat="sad"]')).toBeVisible();

  const filter = await page.locator('#cat').evaluate((el) => getComputedStyle(el).filter);
  expect(filter).toContain('drop-shadow');

  await setDone(page, 1);
  await expect(page.locator('#cat svg[data-cat="neutral"]')).toBeVisible();

  await setDone(page, 99);
  await expect(page.locator('#cat svg[data-cat="happy"]')).toBeVisible();
});
