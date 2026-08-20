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
    ],
    house: [
      ".....KK.....",
      "....KKKK....",
      "...KKKKKK...",
      "..KKKKKKKK..",
      ".KKKKKKKKKK.",
      ".KWWWWWWWWK.",
      ".KWWKKKKWWK.",
      ".KWWKKKKWWK.",
      ".KKKKKKKKKK."
    ],
    sun: [
      ".....Y.....",
      "..Y..Y..Y..",
      "....YYY....",
      ".Y.YYYYY.Y.",
      "..YYYYYYY..",
      ".YYYYYYYYY.",
      ".YYYYYYYYY.",
      "..YYYYYYY..",
      ".Y.YYYYY.Y.",
      "....YYY....",
      "..Y..Y..Y..",
      ".....Y....."
    ],
    menu: [
      "KKKKK",
      ".....",
      "KKKKK",
      ".....",
      "KKKKK"
    ],
    trophy: [
      "..YYYYY..",
      "..YYYYY..",
      "..YYYYY..",
      "...KKK...",
      "...KKK...",
      "...KKK...",
      ".KKKKKKK.",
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
    { id: 'd-letto',      section: 'daily', kind: 'daily', boxes: 1, name: 'Rifare il letto' },
    { id: 'd-piatti',     section: 'daily', kind: 'daily', boxes: 1, name: 'Lavare i piatti' },
    { id: 'd-riordino',   section: 'daily', kind: 'daily', boxes: 1, name: 'Riordinare il salotto' },
    { id: 'd-aspirap',    section: 'daily', kind: 'daily', boxes: 1, name: 'Passare l\'aspirapolvere' },
    { id: 'd-cucinare',   section: 'daily', kind: 'daily', boxes: 1, name: 'Cucinare' },
    { id: 'd-denti',      section: 'daily', kind: 'daily', boxes: 2, name: 'Lavare i denti' },

    // OGNI SETTIMANA
    { id: 'w-lavatrice',  section: 'weekly', kind: 'tally', max: 3, name: 'Fare la lavatrice' },
    { id: 'w-stendere',   section: 'weekly', kind: 'tally', max: 3, name: 'Stendere i panni' },
    { id: 'w-piegare',    section: 'weekly', kind: 'tally', max: 3, name: 'Piegare & riporre i panni' },
    { id: 'w-bagno',      section: 'weekly', kind: 'tally', max: 3, name: 'Pulire il bagno' },
    { id: 'w-spesa',      section: 'weekly', kind: 'tally', max: 3, name: 'Fare la spesa' },

    // UNA VOLTA AL MESE
    { id: 'm-frigo',      section: 'monthly', kind: 'tally', max: 1, name: 'Pulire il frigo' },
    { id: 'm-finestre',   section: 'monthly', kind: 'tally', max: 1, name: 'Lavare le finestre' },
    { id: 'm-lenzuola',   section: 'monthly', kind: 'tally', max: 1, name: 'Cambiare le lenzuola' },

    // QUANDO SERVE
    { id: 'q-piante',     section: 'whenever', kind: 'tally', max: 3, name: 'Bagnare le piante' },
    { id: 'q-spazzolino', section: 'whenever', kind: 'tally', max: 1, name: 'Cambiare lo spazzolino' },
    { id: 'q-riciclo',    section: 'whenever', kind: 'tally', max: 3, name: 'Svuotare il riciclo' },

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
