# Pixel Chores

[Italiano](README.it.md) · **English**

A pixel-art chore list, built as an installable PWA.

Live: https://pixel-chores.saturnhati.com

## What it does

- Tap-to-check chores, saved automatically
- Daily, weekly, monthly and "when needed" chores
- Counter chores reset by tapping the first filled box (no extra reset button)
- Add a one-off task for today from the home screen; it disappears the next day
- Streak of completed days, plus a cat that reacts to your progress
- Installable as an app (Add to Home Screen) and fully offline
- Chores can be added, renamed, reordered and deleted from the UI
- Italian and English UI, with a language switch in the settings

## Language

On first launch the app follows the browser language: Italian for `it-*`,
English for everything else. The choice is saved in the browser and can be
changed at any time with the **IT / EN** switch in the settings.

Default chore names and section titles are translated too. Chores you create
or rename keep exactly the text you typed, in either language.

## Privacy / where data lives

Everything that is **yours** (checks, streaks, edited chores) lives **only** in
the `localStorage` of the browser on the device you are using. It is never
uploaded to a server and is **not** part of this repository.

The app never sends your data anywhere: the host only serves static files.

After 30 days without an export, if there is any progress, the app shows a
reminder on the home screen. You can export right away or snooze it for 7 days.
The JSON export is the only portable backup between devices.

The repository only contains:

- the app code
- the **default** chores (`js/defaults.js`), i.e. the starting point for a new user

So the repository can be public without exposing your personal data.

The full note is on [privacy.html](privacy.html), linked from the app settings.

## Fonts and offline

Silkscreen (UI and body text) and Press Start 2P (headings) are bundled in
`fonts/` (SIL Open Font License, licence texts in `fonts/OFL-*.txt`). There are
no requests to Google Fonts, and the service worker precaches them, so the app
stays readable offline.

## PWA updates

`sw.js` uses `CACHE = 'pixel-chores-v19'`.

- Navigation is **network-first**: `index.html` is refreshed as soon as the
  device is online.
- Assets are **cache-first** and update when the cache version changes.
- When you publish changes to HTML/CSS/JS, bump `CACHE` (`v18`, `v19`, ...) and
  deploy. The app shows a **New version available** banner with an **Update**
  button; the new worker waits until the user confirms.
- If the very old `pixel-chores-v2` cache still exists, the worker activates
  immediately to unblock those clients, which do not have the banner.

The default theme is dark; the toggle at the top switches to light and the
choice is saved in the browser.

## Customizing the default chores

Edit `js/defaults.js`:

- `DEFAULT_CHORES`: the starting chores
  - `kind: 'daily'` → daily boxes (use `boxes: 1` or `2`)
  - `kind: 'tally'` → counter (use `max: N`)
  - `section`: one of `daily`, `weekly`, `monthly`, `whenever`, `bins`
  - `name` (Italian) and `nameEn` (English) are both required
- A chore with a `date` (`YYYY-MM-DD`) is a one-off: it only appears that day
  and is pruned afterwards
- `SECTIONS`: section titles (`title` / `titleEn`), colours, period and the
  header icon name
- `SECTION_ICONS`: inline SVG paths for the section header icons; they inherit
  the section colour through `currentColor`
- `HOME_ICONS`: inline SVG paths for the home star and record icons
- `ICONS`: pixel sprites used as a fallback for the tab icons (character maps,
  palette in `PALETTE`); the cat is a neon SVG in `js/app.js`

UI strings live in `js/i18n.js`.

## Tests and lint

```bash
npx playwright install chromium   # once
npm test                          # 22 smoke tests
npm run lint
```

Playwright starts a local static server on port 4173. The smoke tests cover
language detection and persistence, chore persistence across reloads, JSON
export/import (including legacy backups), offline reload through the service
worker, one-off tasks for the current day, and the neon icons (section headers,
home, topbar and tabs) in both themes.

## Icons

The PWA icons and the favicon are generated from the neon cat SVG in
`js/app.js`:

```bash
npm run icons
```

The filenames include `-neon`, so browsers and iOS treat a redesign as a new
asset instead of reusing the cached icon. The script writes
`icons/icon-192-neon.png`, `icon-512-neon.png`, `maskable-512-neon.png`,
`apple-touch-icon-neon.png` and `favicon-32-neon.png`.

## Local development

A static server is required (for the service worker):

```bash
npm start
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000`. There is no build step.

## Font lab

`font-lab/` is a local font comparison page, excluded from the deploy and from
the service worker. Open `http://localhost:8100/font-lab/` while the preview
server is running. It is not part of the PWA.

## Deploy

The current version is on the VPS, in `/var/www/pixel-chores`, served by
`https://pixel-chores.saturnhati.com`.

GitHub Pages or Netlify also work:

- **GitHub Pages**: Settings → Pages → branch `main`, root folder.
- **Netlify**: `netlify deploy --prod` from the project folder.

HTTPS is required to install the PWA. Bump `CACHE` in `sw.js` after every
deploy.

## Credits

Third-party icon attribution and licenses are listed in
[CREDITS.md](CREDITS.md) and in the in-app **Settings → Credits** page
(`credits.html`). Icons are from [SVG Repo](https://www.svgrepo.com/); the
CC BY, MIT and CC0 licenses apply as listed per icon.

## License

MIT, see `LICENSE`.
