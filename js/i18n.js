/* ============ i18n: italiano + inglese ============
   Le stringhe dell'interfaccia vivono qui; i nomi delle chore di default
   stanno in `defaults.js` (`name` / `nameEn`) e le sezioni in
   `SECTIONS` (`title` / `titleEn`). */

window.I18N = (function () {
  'use strict';

  const STORAGE_KEY = 'pixel-chores:lang';

  const STRINGS = {
    it: {
      'meta.description': "Lista chores in stile pixel art. I tuoi dati restano sul tuo dispositivo.",
      'aria.theme': "Tema",
      'aria.settings': "Impostazioni",
      'aria.close': "Chiudi",
      'aria.snooze': "Posticipa",
      'aria.language': "Lingua",

      'update.available': "Nuova versione disponibile",
      'update.reload': "Aggiorna",

      'settings.title': "IMPOSTAZIONI",
      'settings.language': "Lingua",
      'settings.myChores': "Le mie chores",
      'settings.addChore': "Aggiungi chore",
      'settings.choreName': "Nome chore",
      'settings.notePlaceholder': "Nota (facoltativa)",
      'settings.kind.daily': "Giornaliera (1-2 caselle)",
      'settings.kind.tally': "Contatore (tally)",
      'settings.boxes': "Numero caselle",
      'settings.add': "Aggiungi",
      'settings.data': "Dati",
      'settings.export': "Esporta (JSON)",
      'settings.import': "Importa",
      'settings.privacy': "I tuoi dati (spunte, streak, chore personalizzate) vivono solo nel browser di questo dispositivo. Non vengono caricati da nessuna parte.",
      'settings.credits': "Crediti",
      'settings.creditsHint': "Icone di terze parti: autori, fonti e licenze.",
      'settings.creditsLink': "Crediti e licenze",
      'settings.privacyLink': "Privacy",
      'settings.dangerTitle': "ZONA PERICOLOSA",
      'settings.dangerHint': "Elimina spunte, streak e chore personalizzate. L'operazione non si può annullare.",
      'settings.reset': "Ripristina i dati di partenza",
      'settings.close': "Chiudi",
      'dialog.confirmTitle': "Conferma",
      'dialog.alertTitle': "Avviso",
      'dialog.cancel': "Annulla",
      'dialog.confirm': "Conferma",
      'dialog.ok': "OK",

      'backup.never': "mai",
      'backup.today': "oggi",
      'backup.dayAgo': "1 giorno fa",
      'backup.daysAgo': "{n} giorni fa",
      'backup.last': "Ultimo backup: {label}",
      'backup.recommended': " · backup consigliato",
      'backup.recommendedRow': "Backup consigliato ({label})",
      'backup.exportNow': "Esporta ora",
      'backup.snooze': "Posticipa",

      'speech.happy': "tutto fatto, gg!",
      'speech.neutral': "quasi lì...",
      'speech.sleepy': "dai, si comincia!",

      'home.record': "RECORD {n}",
      'home.streak': "giorni di fila",
      'home.todo': "DA FARE OGGI",
      'home.empty': "Niente da fare! gg",
      'home.resetToday': "↺ Azzera oggi",
      'home.resetConfirm': "Azzera le spunte di oggi?",
      'home.quickAdd': "nuovo task solo per oggi…",

      'chore.delete': "Elimina",
      'chore.notePlaceholder': "nota",
      'toast.undo': "↩ Annulla",

      'import.invalid': "File non valido.",
      'import.invalidFormat': "formato non valido",
      'reset.confirm': "Ripristinare TUTTO ai valori di default? Perderai spunte e chore personalizzate.",

      'tab.home': "HOME",
      'tab.today': "OGGI",
      'tab.week': "SETT/MESE",
      'tab.extra': "EXTRA",

      'section.daily': "OGNI GIORNO",
      'section.weekly': "OGNI SETTIMANA",
      'section.monthly': "UNA VOLTA AL MESE",
      'section.whenever': "QUANDO SERVE",
      'section.bins': "SPAZZATURA",

      'chore.d-letto': "Rifare il letto",
      'chore.d-piatti': "Lavare i piatti",
      'chore.d-riordino': "Riordinare il salotto",
      'chore.d-aspirap': "Passare l'aspirapolvere",
      'chore.d-cucinare': "Cucinare",
      'chore.d-denti': "Lavare i denti",
      'chore.w-lavatrice': "Fare la lavatrice",
      'chore.w-stendere': "Stendere i panni",
      'chore.w-piegare': "Piegare & riporre i panni",
      'chore.w-bagno': "Pulire il bagno",
      'chore.w-spesa': "Fare la spesa",
      'chore.m-frigo': "Pulire il frigo",
      'chore.m-finestre': "Lavare le finestre",
      'chore.m-lenzuola': "Cambiare le lenzuola",
      'chore.q-piante': "Bagnare le piante",
      'chore.q-spazzolino': "Cambiare lo spazzolino",
      'chore.q-riciclo': "Svuotare il riciclo",
      'chore.b-indif-c': "Indifferenziato · cambio",
      'chore.b-indif-g': "Indifferenziato · giù",
      'chore.b-umido-c': "Umido · cambio",
      'chore.b-umido-g': "Umido · giù",
      'chore.b-vetro-c': "Lattine/vetro · cambio",
      'chore.b-vetro-g': "Lattine/vetro · giù",
      'chore.b-plast-c': "Plastica · cambio",
      'chore.b-plast-g': "Plastica · giù",
      'chore.b-carta-c': "Carta · cambio",
      'chore.b-carta-g': "Carta · giù"
    },

    en: {
      'meta.description': "A pixel-art chore list. Your data stays on your device.",
      'aria.theme': "Theme",
      'aria.settings': "Settings",
      'aria.close': "Close",
      'aria.snooze': "Snooze",
      'aria.language': "Language",

      'update.available': "New version available",
      'update.reload': "Update",

      'settings.title': "SETTINGS",
      'settings.language': "Language",
      'settings.myChores': "My chores",
      'settings.addChore': "Add a chore",
      'settings.choreName': "Chore name",
      'settings.notePlaceholder': "Note (optional)",
      'settings.kind.daily': "Daily (1-2 boxes)",
      'settings.kind.tally': "Counter (tally)",
      'settings.boxes': "Number of boxes",
      'settings.add': "Add",
      'settings.data': "Data",
      'settings.export': "Export (JSON)",
      'settings.import': "Import",
      'settings.privacy': "Your data (checks, streaks, custom chores) lives only in this device's browser. It is never uploaded anywhere.",
      'settings.credits': "Credits",
      'settings.creditsHint': "Third-party icons: authors, sources and licenses.",
      'settings.creditsLink': "Credits and licenses",
      'settings.privacyLink': "Privacy",
      'settings.dangerTitle': "DANGER ZONE",
      'settings.dangerHint': "Deletes checks, streaks and custom chores. This cannot be undone.",
      'settings.reset': "Reset to defaults",
      'settings.close': "Close",
      'dialog.confirmTitle': "Confirm",
      'dialog.alertTitle': "Notice",
      'dialog.cancel': "Cancel",
      'dialog.confirm': "Confirm",
      'dialog.ok': "OK",

      'backup.never': "never",
      'backup.today': "today",
      'backup.dayAgo': "1 day ago",
      'backup.daysAgo': "{n} days ago",
      'backup.last': "Last backup: {label}",
      'backup.recommended': " · backup recommended",
      'backup.recommendedRow': "Backup recommended ({label})",
      'backup.exportNow': "Export now",
      'backup.snooze': "Snooze",

      'speech.happy': "all done, gg!",
      'speech.neutral': "almost there...",
      'speech.sleepy': "come on, let's start!",

      'home.record': "BEST {n}",
      'home.streak': "day streak",
      'home.todo': "TO DO TODAY",
      'home.empty': "Nothing to do! gg",
      'home.resetToday': "↺ Reset today",
      'home.resetConfirm': "Reset today's checks?",
      'home.quickAdd': "new task for today only…",

      'chore.delete': "Delete",
      'chore.notePlaceholder': "note",
      'toast.undo': "↩ Undo",

      'import.invalid': "Invalid file.",
      'import.invalidFormat': "invalid format",
      'reset.confirm': "Reset EVERYTHING to defaults? You will lose checks and custom chores.",

      'tab.home': "HOME",
      'tab.today': "TODAY",
      'tab.week': "WEEK/MONTH",
      'tab.extra': "EXTRA",

      'section.daily': "EVERY DAY",
      'section.weekly': "EVERY WEEK",
      'section.monthly': "ONCE A MONTH",
      'section.whenever': "WHEN NEEDED",
      'section.bins': "TRASH",

      'chore.d-letto': "Make the bed",
      'chore.d-piatti': "Wash the dishes",
      'chore.d-riordino': "Tidy the living room",
      'chore.d-aspirap': "Vacuum",
      'chore.d-cucinare': "Cook",
      'chore.d-denti': "Brush your teeth",
      'chore.w-lavatrice': "Do the laundry",
      'chore.w-stendere': "Hang the laundry",
      'chore.w-piegare': "Fold & put away laundry",
      'chore.w-bagno': "Clean the bathroom",
      'chore.w-spesa': "Grocery shopping",
      'chore.m-frigo': "Clean the fridge",
      'chore.m-finestre': "Wash the windows",
      'chore.m-lenzuola': "Change the sheets",
      'chore.q-piante': "Water the plants",
      'chore.q-spazzolino': "Replace the toothbrush",
      'chore.q-riciclo': "Empty the recycling",
      'chore.b-indif-c': "General waste · change",
      'chore.b-indif-g': "General waste · take down",
      'chore.b-umido-c': "Organic waste · change",
      'chore.b-umido-g': "Organic waste · take down",
      'chore.b-vetro-c': "Cans/glass · change",
      'chore.b-vetro-g': "Cans/glass · take down",
      'chore.b-plast-c': "Plastic · change",
      'chore.b-plast-g': "Plastic · take down",
      'chore.b-carta-c': "Paper · change",
      'chore.b-carta-g': "Paper · take down"
    }
  };

  function detect() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'it' || saved === 'en') return saved;
    } catch (e) {}
    const nav = (navigator.language || 'en').toLowerCase();
    return nav.indexOf('it') === 0 ? 'it' : 'en';
  }

  let lang = detect();

  function t(key, vars) {
    const table = STRINGS[lang] || STRINGS.en;
    let out = table[key];
    if (out == null) out = STRINGS.en[key];
    if (out == null) out = key;
    if (vars) {
      out = out.replace(/\{(\w+)\}/g, function (match, name) {
        return vars[name] != null ? vars[name] : match;
      });
    }
    return out;
  }

  function setLang(next) {
    if (next !== 'it' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
  }

  return {
    get lang() { return lang; },
    t: t,
    setLang: setLang,
    detect: detect,
    STORAGE_KEY: STORAGE_KEY
  };
})();
