const { test, expect } = require('@playwright/test');

async function todayKey(page) {
  return page.evaluate(() => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  });
}

test('a task added from home is a one-off for today', async ({ page }) => {
  await page.goto('/');

  const name = `One-off ${Date.now()}`;
  await page.locator('.quick-add input').fill(name);
  await page.locator('.quick-add button[type="submit"]').click();

  await expect(page.locator('#next-list .chore .name').filter({ hasText: name })).toBeVisible();

  await page.locator('.tab[data-view="today"]').click();
  await expect(page.locator('#view-today .chore .name').filter({ hasText: name })).toBeVisible();

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('pixel-chores:v1')));
  const task = stored.chores.find((c) => c.name === name);
  expect(task).toBeTruthy();
  expect(task.date).toBe(await todayKey(page));
});

test('an expired one-off task is hidden and pruned on load', async ({ page }) => {
  await page.goto('/');

  await page.evaluate(() => {
    const key = 'pixel-chores:v1';
    const state = JSON.parse(localStorage.getItem(key));
    state.chores.push({ id: 'once-old', section: 'daily', kind: 'daily', boxes: 1, name: 'Old one-off', date: '2000-01-01' });
    localStorage.setItem(key, JSON.stringify(state));
  });

  await page.reload();

  await expect(page.locator('#next-list .chore .name').filter({ hasText: 'Old one-off' })).toHaveCount(0);

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('pixel-chores:v1')));
  expect(stored.chores.find((c) => c.id === 'once-old')).toBeUndefined();
});
