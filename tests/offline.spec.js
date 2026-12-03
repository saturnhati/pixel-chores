const { test, expect } = require('@playwright/test');
const { cacheName } = require('./helpers');

test.use({ locale: 'it-IT' });

test('serves the app offline after the service worker installs', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready);

  const name = cacheName();
  await page.waitForFunction(async (cache) => (await caches.keys()).includes(cache), name);

  const cached = await page.evaluate(async (cache) => {
    const opened = await caches.open(cache);
    return !!(await opened.match('./js/i18n.js'));
  }, name);
  expect(cached).toBe(true);

  await page.locator('#btn-settings').click();
  await page.locator('[data-lang="en"]').click();
  await expect(page.locator('.mini-title')).toHaveText('TO DO TODAY');

  await context.setOffline(true);
  await page.reload();

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.mini-title')).toHaveText('TO DO TODAY');
  await expect(page.locator('#next-list .chore .name').first()).toHaveText('Make the bed');
});
