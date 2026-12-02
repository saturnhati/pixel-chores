# Pixel Chores

Lista chores in stile pixel art **Game Boy**, come PWA installabile sul telefono.

Live: https://pixel-chores.saturnhati.com

## Cosa fa

- Spunte interattive (tocca per segnare) salvate in automatico
- Chore giornaliere, settimanali, mensili e "quando serve"
- Streak dei giorni completati + gattino che reagisce
- Installabile come app (Aggiungi a Home Screen), funziona offline
- Chore personalizzabili dall'interfaccia (aggiungi/rinomina/elimina)

## Privacy / dove stanno i dati

Tutto ciò che è **tuo** (spunte, streak, chore modificate) vive **solo** nel
`localStorage` del browser del dispositivo che stai usando. Non viene caricato
su nessun server e **non è incluso nel repository**.

Nel repo ci sono solo:
- il codice dell'app
- le chore **di default** (`js/defaults.js`), cioè il punto di partenza per un nuovo utente

Quindi puoi rendere il repo pubblico senza esporre i tuoi dati personali.

## Font e offline

VT323 e Press Start 2P sono inclusi in `fonts/` (SIL Open Font License, testi in
`fonts/OFL-*.txt`). Non ci sono richieste a Google Fonts e il service worker li
precacha, quindi l'app resta leggibile anche offline.

## Aggiornamenti PWA

`sw.js` usa `CACHE = 'pixel-chores-v3'`.

- La navigazione è **network-first**: `index.html` viene aggiornato appena il
  dispositivo è online.
- Gli asset sono **cache-first** e si aggiornano cambiando la versione della cache.
- Quando pubblichi modifiche a HTML/CSS/JS, incrementa `CACHE` (`v4`, `v5`, ...)
  e deploya. L'app mostra il banner **Nuova versione disponibile** con il
  pulsante **Aggiorna**.

La v3 attiva subito il nuovo service worker per sbloccare le installazioni ferme
sulla cache v2. Per la prossima release rimuovi `self.skipWaiting()` da
`install`: l'attivazione passerà dal pulsante in pagina.

## Personalizzare le chore di default

Modifica `js/defaults.js`:
- `DEFAULT_CHORES`: elenco delle chore iniziali
  - `kind: 'daily'` → caselle giornaliere (usa `boxes: 1` o `2`)
  - `kind: 'tally'` → contatore (usa `max: N`)
  - `section`: una tra `daily`, `weekly`, `monthly`, `whenever`, `bins`
- `SECTIONS`: titoli/colori/periodo delle sezioni
- `CATS` / `ICONS`: sprite pixel (mappe di caratteri, palette in `PALETTE`)

## Sviluppo locale

Serve un server statico (per il service worker):

```bash
npm start
# oppure
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`. Non c'è build step.

## Deploy

La versione attuale è sul VPS, in `/var/www/pixel-chores`, servita da
`https://pixel-chores.saturnhati.com`.

Sono possibili anche GitHub Pages o Netlify:

- **GitHub Pages**: Settings → Pages → branch `main`, cartella root.
- **Netlify**: `netlify deploy --prod` dalla cartella del progetto.

Serve HTTPS per installare la PWA. Dopo ogni deploy incrementa `CACHE` in
`sw.js`.

## Licenza

MIT, vedi `LICENSE`.
