# Pixel Chores

**Italiano** · [English](README.md)

Lista chores in stile pixel art, come PWA installabile sul telefono.

Live: https://pixel-chores.saturnhati.com

## Cosa fa

- Spunte interattive (tocca per segnare), salvate in automatico
- Chore giornaliere, settimanali, mensili e "quando serve"
- I contatori si azzerano toccando la prima casella piena (niente pulsante extra)
- Aggiungi un task solo per oggi dalla home; il giorno dopo sparisce
- Streak dei giorni completati + gattino che reagisce
- Installabile come app (Aggiungi a Home Screen), funziona offline
- Chore personalizzabili dall'interfaccia (aggiungi/rinomina/riordina/elimina)
- Interfaccia italiana e inglese, con switch nelle impostazioni

## Lingua

Al primo avvio l'app segue la lingua del browser: italiano per `it-*`, inglese
per tutte le altre. La scelta viene salvata nel browser e si può cambiare in
qualsiasi momento con lo switch **IT / EN** nelle impostazioni.

Anche i nomi delle chore di default e i titoli delle sezioni sono tradotti. Le
chore che crei o rinomini mantengono esattamente il testo scritto, in entrambe
le lingue.

## Privacy / dove stanno i dati

Tutto ciò che è **tuo** (spunte, streak, chore modificate) vive **solo** nel
`localStorage` del browser del dispositivo che stai usando. Non viene caricato
su nessun server e **non è incluso nel repository**.

L'app non invia i tuoi dati da nessuna parte: il server serve solo file statici.

Dopo 30 giorni senza export, se ci sono progressi l'app mostra un promemoria
nella home; si può esportare subito o posticipare di 7 giorni. L'export JSON è
l'unico backup portabile tra dispositivi.

Nel repo ci sono solo:

- il codice dell'app
- le chore **di default** (`js/defaults.js`), cioè il punto di partenza per un nuovo utente

Quindi il repo può restare pubblico senza esporre i tuoi dati personali.

## Font e offline

Silkscreen (testo e UI) e Press Start 2P (titoli) sono inclusi in `fonts/`
(SIL Open Font License, testi in `fonts/OFL-*.txt`). Non ci sono richieste a
Google Fonts e il service worker li precacha, quindi l'app resta leggibile anche
offline.

## Aggiornamenti PWA

`sw.js` usa `CACHE = 'pixel-chores-v19'`.

- La navigazione è **network-first**: `index.html` viene aggiornato appena il
  dispositivo è online.
- Gli asset sono **cache-first** e si aggiornano cambiando la versione della cache.
- Quando pubblichi modifiche a HTML/CSS/JS, incrementa `CACHE` (`v18`, `v19`, ...)
  e deploya. L'app mostra il banner **Nuova versione disponibile** con il
  pulsante **Aggiorna**; il nuovo worker resta in attesa finché l'utente non
  conferma.
- Se esiste ancora la cache molto vecchia `pixel-chores-v2`, il worker si
  attiva subito per sbloccare quei client, che non hanno il banner.

Il tema predefinito è scuro; il toggle in alto passa a quello chiaro e la scelta
resta salvata nel browser.

## Personalizzare le chore di default

Modifica `js/defaults.js`:

- `DEFAULT_CHORES`: elenco delle chore iniziali
  - `kind: 'daily'` → caselle giornaliere (usa `boxes: 1` o `2`)
  - `kind: 'tally'` → contatore (usa `max: N`)
  - `section`: una tra `daily`, `weekly`, `monthly`, `whenever`, `bins`
  - `name` (italiano) e `nameEn` (inglese) sono entrambi obbligatori
- Una chore con `date` (`YYYY-MM-DD`) è one-off: compare solo quel giorno e
  viene rimossa dopo
- `SECTIONS`: titoli (`title` / `titleEn`), colori, periodo e nome dell'icona
  del titolo
- `SECTION_ICONS`: path SVG inline per le icone dei titoli di sezione; ereditano
  il colore della sezione tramite `currentColor`
- `HOME_ICONS`: path SVG inline per le icone stella e record della home
- `ICONS`: sprite pixel di fallback per le icone delle tab (mappe di caratteri,
  palette in `PALETTE`); il gatto è un SVG neon in `js/app.js`

Le stringhe dell'interfaccia stanno in `js/i18n.js`.

## Test e lint

```bash
npx playwright install chromium   # una volta
npm test                          # 22 smoke test
npm run lint
```

Playwright avvia un server statico locale sulla porta 4173. Gli smoke test
coprono il rilevamento e la persistenza della lingua, la persistenza delle
spunte tra reload, export/import JSON (anche da backup vecchi), il reload
offline tramite service worker, i task solo per oggi e le icone neon (sezioni,
home, topbar e tab) in entrambi i temi.

## Icone

Le icone PWA e il favicon sono generati dal SVG del gatto neon in `js/app.js`:

```bash
npm run icons
```

I nomi includono `-neon`, così browser e iOS trattano un nuovo design come un
asset nuovo invece di riusare l'icona in cache. Lo script scrive
`icons/icon-192-neon.png`, `icon-512-neon.png`, `maskable-512-neon.png`,
`apple-touch-icon-neon.png` e `favicon-32-neon.png`.

## Sviluppo locale

Serve un server statico (per il service worker):

```bash
npm start
# oppure
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`. Non c'è build step.

## Font lab

`font-lab/` è una pagina locale di confronto font, esclusa dal deploy e dal
service worker. Si apre con `http://localhost:8100/font-lab/` quando la preview
gira. Non fa parte della PWA.

## Deploy

La versione attuale è sul VPS, in `/var/www/pixel-chores`, servita da
`https://pixel-chores.saturnhati.com`.

Sono possibili anche GitHub Pages o Netlify:

- **GitHub Pages**: Settings → Pages → branch `main`, cartella root.
- **Netlify**: `netlify deploy --prod` dalla cartella del progetto.

Serve HTTPS per installare la PWA. Dopo ogni deploy incrementa `CACHE` in
`sw.js`.

## Crediti

Le attribuzioni e le licenze delle icone di terze parti sono in
[CREDITS.md](CREDITS.md) e nella pagina in-app **Impostazioni → Crediti**
(`credits.html`). Le icone provengono da
[SVG Repo](https://www.svgrepo.com/); le licenze CC BY, MIT e CC0 sono indicate
per ogni icona.

## Licenza

MIT, vedi `LICENSE`.
