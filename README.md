# Pixel Chores

Lista chores in stile pixel art **Game Boy**, come PWA installabile sul telefono.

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

## Personalizzare le chore di default

Modifica `js/defaults.js`:
- `DEFAULT_CHORES`: elenco delle chore iniziali
  - `kind: 'daily'` → caselle giornaliere (usa `boxes: 1` o `2`)
  - `kind: 'tally'` → contatore (usa `max: N`)
  - `section`: una tra `daily`, `weekly`, `monthly`, `whenever`, `bins`
- `SECTIONS`: titoli/colori/periodo delle sezioni
- `CATS` / `ICONS`: sprite pixel (mappe di caratteri, palette in `PALETTE`)

## Sviluppo locale

Basta servire la cartella con un server statico (serve per il service worker):

```bash
npx serve .
# oppure
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

## Deploy gratuito

### GitHub Pages

1. Crea un repo su GitHub e fai push di questa cartella.
2. Settings → Pages → Source: branch `main`, cartella root.
3. Apri l'URL e dal telefono fai "Aggiungi a Home Screen".

### Netlify

1. `npm i -g netlify-cli` (una volta)
2. Nella cartella: `netlify deploy --prod`
3. Stesso discorso: apri il link dal telefono e aggiungi alla Home Screen.

> Nota: serve HTTPS per installare la PWA. GitHub Pages e Netlify lo forniscono gratis.
