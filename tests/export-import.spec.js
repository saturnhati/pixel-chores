const fs = require('fs');
const { test, expect } = require('@playwright/test');

test.use({ locale: 'en-US' });

test('exports a backup and imports it back', async ({ page }) => {
  await page.goto('/');

  await page.locator('#next-list .chore', { hasText: 'Brush your teeth' }).locator('.box').first().click();
  await page.locator('#btn-settings').click();

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#btn-export').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('pixel-chores-backup.json');
  const backupPath = await download.path();
  expect(backupPath).toBeTruthy();

  await page.locator('#btn-close-x').click();
  await page.evaluate(() => localStorage.removeItem('pixel-chores:v1'));
  await page.reload();
  await expect(page.locator('#next-list .chore', { hasText: 'Brush your teeth' }).locator('.box').first()).not.toHaveClass(/filled/);

  await page.locator('#btn-settings').click();
  await page.setInputFiles('#import-file', backupPath);
  await page.locator('#btn-close-x').click();

  await expect(page.locator('#next-list .chore', { hasText: 'Brush your teeth' }).locator('.box').first()).toHaveClass(/filled/);
});

test('translates default chores from an imported legacy backup', async ({ page }, testInfo) => {
  const backupPath = testInfo.outputPath('legacy-backup.json');
  fs.writeFileSync(backupPath, JSON.stringify({
    chores: [
      { id: 'd-letto', section: 'daily', kind: 'daily', boxes: 1, name: 'Rifare il letto' },
      { id: 'c-1', section: 'daily', kind: 'daily', boxes: 1, name: 'Mia chore' }
    ],
    daily: {},
    tally: {},
    bestStreak: 0
  }));

  await page.goto('/');
  await page.locator('#btn-settings').click();
  await page.setInputFiles('#import-file', backupPath);
  await page.locator('#btn-close-x').click();

  await expect(page.locator('#next-list .chore .name').first()).toHaveText('Make the bed');
  await expect(page.locator('#next-list .chore .name', { hasText: 'Mia chore' })).toHaveCount(1);
});
