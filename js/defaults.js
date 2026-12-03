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

  /* SVG inline per le icone dei titoli di sezione (fonte: SVG Repo).
     Il colore arriva da currentColor, quindi segue l'accento della sezione. */
  SECTION_ICONS: {
    alarm: '<path d="M11.9997 12.5815V9.58148M11.9997 15.5815H12.0097M18.9997 20.5815L16.4094 18.0182M4.9997 20.5815L7.59001 18.0182M6.74234 3.99735C6.36727 3.62228 5.85856 3.41156 5.32812 3.41156C4.79769 3.41156 4.28898 3.62228 3.91391 3.99735C3.53884 4.37242 3.32813 4.88113 3.32812 5.41156C3.32812 5.942 3.53884 6.4507 3.91391 6.82578M20.0858 6.82413C20.4609 6.44905 20.6716 5.94035 20.6716 5.40991C20.6716 4.87948 20.4609 4.37077 20.0858 3.9957C19.7107 3.62063 19.202 3.40991 18.6716 3.40991C18.1411 3.40991 17.6324 3.62063 17.2574 3.9957M18.9997 12.5815C18.9997 16.4475 15.8657 19.5815 11.9997 19.5815C8.1337 19.5815 4.9997 16.4475 4.9997 12.5815C4.9997 8.71549 8.1337 5.58149 11.9997 5.58149C15.8657 5.58149 18.9997 8.71549 18.9997 12.5815Z"/>',
    calendar: '<path d="M3 9H21M7 3V5M17 3V5M6 12H10V16H6V12ZM6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4802 21 18.9201 21 17.8V8.2C21 7.07989 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z"/>',
    moon: '<path d="M21.0672 11.8568L20.4253 11.469L21.0672 11.8568ZM12.1432 2.93276L11.7553 2.29085V2.29085L12.1432 2.93276ZM21.25 12C21.25 17.1086 17.1086 21.25 12 21.25V22.75C17.9371 22.75 22.75 17.9371 22.75 12H21.25ZM12 21.25C6.89137 21.25 2.75 17.1086 2.75 12H1.25C1.25 17.9371 6.06294 22.75 12 22.75V21.25ZM2.75 12C2.75 6.89137 6.89137 2.75 12 2.75V1.25C6.06294 1.25 1.25 6.06294 1.25 12H2.75ZM15.5 14.25C12.3244 14.25 9.75 11.6756 9.75 8.5H8.25C8.25 12.5041 11.4959 15.75 15.5 15.75V14.25ZM20.4253 11.469C19.4172 13.1373 17.5882 14.25 15.5 14.25V15.75C18.1349 15.75 20.4407 14.3439 21.7092 12.2447L20.4253 11.469ZM9.75 8.5C9.75 6.41182 10.8627 4.5828 12.531 3.57467L11.7553 2.29085C9.65609 3.5593 8.25 5.86509 8.25 8.5H9.75ZM12 2.75C11.9115 2.75 11.8077 2.71008 11.7324 2.63168C11.6686 2.56527 11.6538 2.50244 11.6503 2.47703C11.6461 2.44587 11.6482 2.35557 11.7553 2.29085L12.531 3.57467C13.0342 3.27065 13.196 2.71398 13.1368 2.27627C13.0754 1.82126 12.7166 1.25 12 1.25V2.75ZM21.7092 12.2447C21.6444 12.3518 21.5541 12.3539 21.523 12.3497C21.4976 12.3462 21.4347 12.3314 21.3683 12.2676C21.2899 12.1923 21.25 12.0885 21.25 12H22.75C22.75 11.2834 22.1787 10.9246 21.7237 10.8632C21.286 10.804 20.7293 10.9658 20.4253 11.469L21.7092 12.2447Z" fill="currentColor" stroke="none"/>',
    thunder: '<path fill-rule="evenodd" clip-rule="evenodd" d="M10.759 5L7.5 11.222H10.759L8.315 19L18.5 11.222H14.019L16.463 5H10.759Z"/>',
    trashcan: '<path d="M4 6H20M16 6L15.7294 5.18807C15.4671 4.40125 15.3359 4.00784 15.0927 3.71698C14.8779 3.46013 14.6021 3.26132 14.2905 3.13878C13.9376 3 13.523 3 12.6936 3H11.3064C10.477 3 10.0624 3 9.70951 3.13878C9.39792 3.26132 9.12208 3.46013 8.90729 3.71698C8.66405 4.00784 8.53292 4.40125 8.27064 5.18807L8 6M18 6V16.2C18 17.8802 18 18.7202 17.673 19.362C17.3854 19.9265 16.9265 20.3854 16.362 20.673C15.7202 21 14.8802 21 13.2 21H10.8C9.11984 21 8.27976 21 7.63803 20.673C7.07354 20.3854 6.6146 19.9265 6.32698 19.362C6 18.7202 6 17.8802 6 16.2V6M14 10V17M10 10V17"/>'
  },

  /* SVG inline per le icone della home (fonte: SVG Repo). */
  HOME_ICONS: {
    star: '<path d="M11.2691 4.41115C11.5006 3.89177 11.6164 3.63208 11.7776 3.55211C11.9176 3.48263 12.082 3.48263 12.222 3.55211C12.3832 3.63208 12.499 3.89177 12.7305 4.41115L14.5745 8.54808C14.643 8.70162 14.6772 8.77839 14.7302 8.83718C14.777 8.8892 14.8343 8.93081 14.8982 8.95929C14.9705 8.99149 15.0541 9.00031 15.2213 9.01795L19.7256 9.49336C20.2911 9.55304 20.5738 9.58288 20.6997 9.71147C20.809 9.82316 20.8598 9.97956 20.837 10.1342C20.8108 10.3122 20.5996 10.5025 20.1772 10.8832L16.8125 13.9154C16.6877 14.0279 16.6252 14.0842 16.5857 14.1527C16.5507 14.2134 16.5288 14.2807 16.5215 14.3503C16.5132 14.429 16.5306 14.5112 16.5655 14.6757L17.5053 19.1064C17.6233 19.6627 17.6823 19.9408 17.5989 20.1002C17.5264 20.2388 17.3934 20.3354 17.2393 20.3615C17.0619 20.3915 16.8156 20.2495 16.323 19.9654L12.3995 17.7024C12.2539 17.6184 12.1811 17.5765 12.1037 17.56C12.0352 17.5455 11.9644 17.5455 11.8959 17.56C11.8185 17.5765 11.7457 17.6184 11.6001 17.7024L7.67662 19.9654C7.18404 20.2495 6.93775 20.3915 6.76034 20.3615C6.60623 20.3354 6.47319 20.2388 6.40075 20.1002C6.31736 19.9408 6.37635 19.6627 6.49434 19.1064L7.4341 14.6757C7.46898 14.5112 7.48642 14.429 7.47814 14.3503C7.47081 14.2807 7.44894 14.2134 7.41394 14.1527C7.37439 14.0842 7.31195 14.0279 7.18708 13.9154L3.82246 10.8832C3.40005 10.5025 3.18884 10.3122 3.16258 10.1342C3.13978 9.97956 3.19059 9.82316 3.29993 9.71147C3.42581 9.58288 3.70856 9.55304 4.27406 9.49336L8.77835 9.01795C8.94553 9.00031 9.02911 8.99149 9.10139 8.95929C9.16534 8.93081 9.2226 8.8892 9.26946 8.83718C9.32241 8.77839 9.35663 8.70162 9.42508 8.54808L11.2691 4.41115Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    record: '<path fill-rule="evenodd" clip-rule="evenodd" d="M12.75 6V3.75H11.25V6L9 6C6.10051 6 3.75 8.3505 3.75 11.25V17.909C3.75 19.2019 4.7981 20.25 6.09099 20.25C6.71186 20.25 7.3073 20.0034 7.74632 19.5643L10.8107 16.5H13.1893L16.2537 19.5643C16.6927 20.0034 17.2881 20.25 17.909 20.25C19.2019 20.25 20.25 19.2019 20.25 17.909V11.25C20.25 8.3505 17.8995 6 15 6L12.75 6ZM18.75 11.25C18.75 9.17893 17.0711 7.5 15 7.5L9 7.5C6.92893 7.5 5.25 9.17893 5.25 11.25V17.909C5.25 18.3735 5.62652 18.75 6.09099 18.75C6.31403 18.75 6.52794 18.6614 6.68566 18.5037L10.1893 15H13.8107L17.3143 18.5037C17.4721 18.6614 17.686 18.75 17.909 18.75C18.3735 18.75 18.75 18.3735 18.75 17.909V11.25ZM6.75 12.75V11.25H8.25V9.75H9.75V11.25H11.25V12.75H9.75V14.25H8.25V12.75H6.75ZM15 10.875C15 11.4963 14.4963 12 13.875 12C13.2537 12 12.75 11.4963 12.75 10.875C12.75 10.2537 13.2537 9.75 13.875 9.75C14.4963 9.75 15 10.2537 15 10.875ZM16.125 14.25C16.7463 14.25 17.25 13.7463 17.25 13.125C17.25 12.5037 16.7463 12 16.125 12C15.5037 12 15 12.5037 15 13.125C15 13.7463 15.5037 14.25 16.125 14.25Z" fill="currentColor"/>'
  },

  SECTIONS: [
    { id: 'daily',    title: 'OGNI GIORNO',      titleEn: 'EVERY DAY',     cls: 's-grass',    period: 'day',   icon: 'alarm' },
    { id: 'weekly',   title: 'OGNI SETTIMANA',   titleEn: 'EVERY WEEK',    cls: 's-week',     period: 'week',  icon: 'calendar' },
    { id: 'monthly',  title: 'UNA VOLTA AL MESE',titleEn: 'ONCE A MONTH',  cls: 's-month',    period: 'month', icon: 'moon' },
    { id: 'whenever', title: 'QUANDO SERVE',     titleEn: 'WHEN NEEDED',   cls: 's-whenever', period: 'month', icon: 'thunder' },
    { id: 'bins',     title: 'SPAZZATURA',       titleEn: 'TRASH',         cls: 's-bins',     period: 'month', icon: 'trashcan' }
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
