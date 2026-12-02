/* Generate the PWA icons from the neon cat SVG used by the app.
   Usage: npm run icons  (requires the Playwright Chromium browser) */
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'icons');

function readCat() {
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const match = app.match(/neutral:\s*`([\s\S]*?)`\s*,\s*\n\s*happy:/);
  if (!match) throw new Error('Neon cat SVG not found in js/app.js');
  return match[1].trim();
}

const CAT = readCat();

function html(size, scale, stroke, glow) {
  const catSize = Math.round(size * scale);
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: ${size}px; height: ${size}px; overflow: hidden; }
  body {
    display: flex;
    align-items: center;
    justify-content: center;
    background:
      radial-gradient(circle at 50% 40%, rgba(177, 255, 8, .18) 0%, transparent 58%),
      radial-gradient(circle at 50% 120%, rgba(87, 230, 255, .10) 0%, transparent 55%),
      #050908;
    color: #b1ff08;
  }
  .cat {
    width: ${catSize}px;
    height: ${catSize}px;
    filter: drop-shadow(0 0 ${glow}px rgba(177, 255, 8, .55));
  }
  .cat svg { display: block; width: 100%; height: 100%; stroke-width: ${stroke}; }
  .cat-blush { fill: #ff5d6e; stroke: none; opacity: .75; }
</style>
</head>
<body><div class="cat">${CAT}</div></body>
</html>`;
}

const TARGETS = [
  { file: 'icon-192-neon.png', size: 192, scale: .68, stroke: 3.2 },
  { file: 'icon-512-neon.png', size: 512, scale: .68, stroke: 3.2 },
  { file: 'maskable-512-neon.png', size: 512, scale: .56, stroke: 3.4 },
  { file: 'apple-touch-icon-neon.png', size: 180, scale: .70, stroke: 3.2 },
  { file: 'favicon-32-neon.png', size: 32, scale: .90, stroke: 4.4, glow: 0 }
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const target of TARGETS) {
    await page.setViewportSize({ width: target.size, height: target.size });
    await page.setContent(html(target.size, target.scale, target.stroke, target.glow == null ? Math.max(2, Math.round(target.size * .035)) : target.glow), { waitUntil: 'load' });
    await page.waitForTimeout(120);
    await page.screenshot({
      path: path.join(OUT, target.file),
      clip: { x: 0, y: 0, width: target.size, height: target.size }
    });
    console.log('wrote', target.file);
  }
  await browser.close();
})().catch((err) => { console.error(err); process.exit(1); });
