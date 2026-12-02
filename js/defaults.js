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
      "...YYY...",
      "..YYYYY..",
      "...YYY...",
      "....K....",
      "....K....",
      "..KKKKK..",
      ".KK...KK.",
      ".KK...KK.",
      ".LLLLLLL."
    ]
  },

  SECTIONS: [
    { id: 'daily',    title: 'OGNI GIORNO',      titleEn: 'EVERY DAY',     cls: 's-grass',    period: 'day',   icon: 'paw' },
    { id: 'weekly',   title: 'OGNI SETTIMANA',   titleEn: 'EVERY WEEK',    cls: 's-week',     period: 'week',  icon: 'calendar' },
    { id: 'monthly',  title: 'UNA VOLTA AL MESE',titleEn: 'ONCE A MONTH',  cls: 's-month',    period: 'month', icon: 'moon' },
    { id: 'whenever', title: 'QUANDO SERVE',     titleEn: 'WHEN NEEDED',   cls: 's-whenever', period: 'month', icon: 'drop' },
    { id: 'bins',     title: 'SPAZZATURA',       titleEn: 'TRASH',         cls: 's-bins',     period: 'month', icon: 'bin' }
  ],

  DEFAULT_CHORES: [
    // OGNI GIORNO
    { id: 'd-letto',      section: 'daily', kind: 'daily', boxes: 1, name: 'Rifare il letto', nameEn: 'Make the bed' },
    { id: 'd-piatti',     section: 'daily', kind: 'daily', boxes: 1, name: 'Lavare i piatti', nameEn: 'Wash the dishes' },
    { id: 'd-riordino',   section: 'daily', kind: 'daily', boxes: 1, name: 'Riordinare il salotto', nameEn: 'Tidy the living room' },
    { id: 'd-aspirap',    section: 'daily', kind: 'daily', boxes: 1, name: 'Passare l\'aspirapolvere', nameEn: 'Vacuum' },
    { id: 'd-cucinare',   section: 'daily', kind: 'daily', boxes: 1, name: 'Cucinare', nameEn: 'Cook' },
    { id: 'd-denti',      section: 'daily', kind: 'daily', boxes: 2, name: 'Lavare i denti', nameEn: 'Brush your teeth' },

    // OGNI SETTIMANA
    { id: 'w-lavatrice',  section: 'weekly', kind: 'tally', max: 3, name: 'Fare la lavatrice', nameEn: 'Do the laundry' },
    { id: 'w-stendere',   section: 'weekly', kind: 'tally', max: 3, name: 'Stendere i panni', nameEn: 'Hang the laundry' },
    { id: 'w-piegare',    section: 'weekly', kind: 'tally', max: 3, name: 'Piegare & riporre i panni', nameEn: 'Fold & put away laundry' },
    { id: 'w-bagno',      section: 'weekly', kind: 'tally', max: 3, name: 'Pulire il bagno', nameEn: 'Clean the bathroom' },
    { id: 'w-spesa',      section: 'weekly', kind: 'tally', max: 3, name: 'Fare la spesa', nameEn: 'Grocery shopping' },

    // UNA VOLTA AL MESE
    { id: 'm-frigo',      section: 'monthly', kind: 'tally', max: 1, name: 'Pulire il frigo', nameEn: 'Clean the fridge' },
    { id: 'm-finestre',   section: 'monthly', kind: 'tally', max: 1, name: 'Lavare le finestre', nameEn: 'Wash the windows' },
    { id: 'm-lenzuola',   section: 'monthly', kind: 'tally', max: 1, name: 'Cambiare le lenzuola', nameEn: 'Change the sheets' },

    // QUANDO SERVE
    { id: 'q-piante',     section: 'whenever', kind: 'tally', max: 3, name: 'Bagnare le piante', nameEn: 'Water the plants' },
    { id: 'q-spazzolino', section: 'whenever', kind: 'tally', max: 1, name: 'Cambiare lo spazzolino', nameEn: 'Replace the toothbrush' },
    { id: 'q-riciclo',    section: 'whenever', kind: 'tally', max: 3, name: 'Svuotare il riciclo', nameEn: 'Empty the recycling' },

    // SPAZZATURA
    { id: 'b-indif-c',    section: 'bins', kind: 'tally', max: 4, name: 'Indifferenziato · cambio', nameEn: 'General waste · change' },
    { id: 'b-indif-g',    section: 'bins', kind: 'tally', max: 4, name: 'Indifferenziato · giù', nameEn: 'General waste · take down' },
    { id: 'b-umido-c',    section: 'bins', kind: 'tally', max: 4, name: 'Umido · cambio', nameEn: 'Organic waste · change' },
    { id: 'b-umido-g',    section: 'bins', kind: 'tally', max: 4, name: 'Umido · giù', nameEn: 'Organic waste · take down' },
    { id: 'b-vetro-c',    section: 'bins', kind: 'tally', max: 4, name: 'Lattine/vetro · cambio', nameEn: 'Cans/glass · change' },
    { id: 'b-vetro-g',    section: 'bins', kind: 'tally', max: 4, name: 'Lattine/vetro · giù', nameEn: 'Cans/glass · take down' },
    { id: 'b-plast-c',    section: 'bins', kind: 'tally', max: 4, name: 'Plastica · cambio', nameEn: 'Plastic · change' },
    { id: 'b-plast-g',    section: 'bins', kind: 'tally', max: 4, name: 'Plastica · giù', nameEn: 'Plastic · take down' },
    { id: 'b-carta-c',    section: 'bins', kind: 'tally', max: 4, name: 'Carta · cambio', nameEn: 'Paper · change' },
    { id: 'b-carta-g',    section: 'bins', kind: 'tally', max: 4, name: 'Carta · giù', nameEn: 'Paper · take down' }
  ]
};
