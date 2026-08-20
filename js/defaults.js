/* ============ Defaults: palette, sprites, sezioni e chore di partenza ============
   Puoi modificare questo file per cambiare le chore "di default" che un nuovo
   utente vede al primo avvio. I dati personali NON stanno qui: vivono nel
   localStorage del browser di chi usa l'app. */

window.PIXEL = {

  PALETTE: {
    '.': null,
    'K': '#2b2b2b',
    'W': '#ffffff',
    'E': '#2ea8b8',
    'P': '#d73a6e',
    'G': '#8bac0f',
    'g': '#c0d465',
    'O': '#f5871f',
    'R': '#d73a6e',
    'Y': '#ffd23f',
    'L': '#c2c4bd'
  },

  CATS: {
    neutral: [
      "....K..K....",
      "...KK..KK...",
      "..KKKKKKKK..",
      ".KKKKKKKKKK.",
      ".KKEEKKEEKK.",
      ".KKEEKKEEKK.",
      ".KKKKKKKKKK.",
      ".KKKKPPKKKK.",
      ".KKKKKKKKKK.",
      "..KKKKKKKK..",
      "...KKKKKK...",
      "....KKKK...."
    ],
    happy: [
      "....K..K....",
      "...KK..KK...",
      "..KKKKKKKK..",
      ".KKKKKKKKKK.",
      ".KKEEKKEEKK.",
      ".KKEEKKEEKK.",
      ".KPKKKKKKPK.",
      ".KKKKPPKKKK.",
      ".KKKWWWWKKK.",
      "..KKKKKKKK..",
      "...KKKKKK...",
      "....KKKK...."
    ],
    sleepy: [
      "....K..K....",
      "...KK..KK...",
      "..KKKKKKKK..",
      ".KKKKKKKKKK.",
      ".KKKKKKKKKK.",
      ".KKEEKKEEKK.",
      ".KKKKKKKKKK.",
      ".KKKKPPKKKK.",
      ".KKKKKKKKKK.",
      "..KKKKKKKK..",
      "...KKKKKK...",
      "....KKKK...."
    ]
  },

  ICONS: {
    star: [
      "....Y....",
      "....Y....",
      "...YYY...",
      "YYYYYYYYY",
      ".YYYYYYY.",
      "..YYYYY..",
      ".YYY.YYY.",
      ".YY...YY."
    ],
    paw: [
      "..KK...KK..",
      ".KPPK.KPPK.",
      ".KPPK.KPPK.",
      "..KK...KK..",
      "...KK.KK...",
      "....KKK....",
      "..KKKKKKK..",
      ".KPPPPPPPK.",
      ".KPPPPPPPK.",
      ".KKKKKKKKK."
    ],
    calendar: [
      "....KKK....",
      "...KKKKK...",
      "KKKKKKKKKKK",
      "KGGGGGGGGGK",
      "KWWKWWKWWWK",
      "KWWKWYKWWWK",
      "KWWKWWKWWWK",
      "KKKKKKKKKKK"
    ],
    moon: [
      "...OOO...",
      "..OOOOO..",
      ".OOOOOOO.",
      ".OOOKOOO.",
      ".OOOOOOO.",
      ".OOOOOOO.",
      "..OOOOO..",
      "...OOO..."
    ],
    drop: [
      "....E....",
      "...EEE...",
      "..EEEEE..",
      ".EEWEEEE.",
      ".EEEEEEE.",
      ".EEEEEEE.",
      ".EEEEEEE.",
      "..EEEEE..",
      "...EEE..."
    ],
    bin: [
      ".YY..GG..",
      ".KKKKKKK.",
      "KKKKKKKKK",
      "KWWWWWWWK",
      "KWWWWWWWK",
      "KWWWWWWWK",
      "KWWWWWWWK",
      "KKKKKKKKK"
    ]
  },

  SECTIONS: [
    { id: 'daily',    title: 'OGNI GIORNO',      cls: 's-grass',    period: 'day',   icon: 'paw' },
    { id: 'weekly',   title: 'OGNI SETTIMANA',   cls: 's-week',     period: 'week',  icon: 'calendar' },
    { id: 'monthly',  title: 'UNA VOLTA AL MESE',cls: 's-month',    period: 'month', icon: 'moon' },
    { id: 'whenever', title: 'QUANDO SERVE',     cls: 's-whenever', period: 'month', icon: 'drop' },
    { id: 'bins',     title: 'SPAZZATURA',       cls: 's-bins',     period: 'month', icon: 'bin' }
  ],

  DEFAULT_CHORES: [
    // OGNI GIORNO
    { id: 'd-umido',      section: 'daily', kind: 'daily', boxes: 1, name: 'Umido ai gatti' },
    { id: 'd-piatti',     section: 'daily', kind: 'daily', boxes: 1, name: 'Piatti & ciotole' },
    { id: 'd-lettiera',   section: 'daily', kind: 'daily', boxes: 2, name: 'Pulire la lettiera' },
    { id: 'd-aspirap',    section: 'daily', kind: 'daily', boxes: 1, name: 'Aspirapolvere' },
    { id: 'd-cucinare',   section: 'daily', kind: 'daily', boxes: 1, name: 'Cucinare' },
    { id: 'd-denti',      section: 'daily', kind: 'daily', boxes: 2, name: 'Lavare i denti' },

    // OGNI SETTIMANA
    { id: 'w-lavatrice',  section: 'weekly', kind: 'tally', max: 6, name: 'Fare la lavatrice' },
    { id: 'w-stendere',   section: 'weekly', kind: 'tally', max: 6, name: 'Stendere i panni' },
    { id: 'w-piegare',    section: 'weekly', kind: 'tally', max: 6, name: 'Piegare & riporre i panni' },
    { id: 'w-spesa',      section: 'weekly', kind: 'tally', max: 6, name: 'Fare la spesa' },

    // UNA VOLTA AL MESE
    { id: 'm-lettiera',   section: 'monthly', kind: 'tally', max: 1, name: 'Lavare la lettiera (completa)' },
    { id: 'm-fontanella', section: 'monthly', kind: 'tally', max: 2, name: 'Lavare fontanella gatti' },
    { id: 'm-med1',       section: 'monthly', kind: 'tally', max: 1, name: 'Medikinet: chiedere ricette' },
    { id: 'm-med2',       section: 'monthly', kind: 'tally', max: 1, name: 'Medikinet: ritirare ricette' },
    { id: 'm-med3',       section: 'monthly', kind: 'tally', max: 1, name: 'Medikinet: farmacia' },

    // QUANDO SERVE
    { id: 'q-piante',     section: 'whenever', kind: 'tally', max: 3, name: 'Bagnare le piante' },
    { id: 'q-font',       section: 'whenever', kind: 'tally', max: 3, name: 'Riempire fontanella gatti' },
    { id: 'q-crocc',      section: 'whenever', kind: 'tally', max: 1, name: 'Controllo crocchette' },
    { id: 'q-lattine',    section: 'whenever', kind: 'tally', max: 1, name: 'Controllo lattine umido' },

    // SPAZZATURA
    { id: 'b-indif-c',    section: 'bins', kind: 'tally', max: 4, name: 'Indifferenziato · cambio' },
    { id: 'b-indif-g',    section: 'bins', kind: 'tally', max: 4, name: 'Indifferenziato · giù' },
    { id: 'b-umido-c',    section: 'bins', kind: 'tally', max: 4, name: 'Umido · cambio' },
    { id: 'b-umido-g',    section: 'bins', kind: 'tally', max: 4, name: 'Umido · giù' },
    { id: 'b-vetro-c',    section: 'bins', kind: 'tally', max: 4, name: 'Lattine/vetro · cambio' },
    { id: 'b-vetro-g',    section: 'bins', kind: 'tally', max: 4, name: 'Lattine/vetro · giù' },
    { id: 'b-plast-c',    section: 'bins', kind: 'tally', max: 4, name: 'Plastica · cambio' },
    { id: 'b-plast-g',    section: 'bins', kind: 'tally', max: 4, name: 'Plastica · giù' },
    { id: 'b-carta-c',    section: 'bins', kind: 'tally', max: 4, name: 'Carta · cambio' },
    { id: 'b-carta-g',    section: 'bins', kind: 'tally', max: 4, name: 'Carta · giù' }
  ]
};
