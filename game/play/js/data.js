/* The Lucky Lop: the version, and the small lists everything else leans on. The words are all in www/words/ */
(root => {
  const D = (root.LD = {});
  /* raise this for every version that goes out, with package.json and android/app/build.gradle */
  D.VERSION = '0.37.0';
  D.SEASONS = ['spring', 'summer', 'autumn', 'winter'];
  D.WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* ---------- supplies: price, and how many rabbit-days one lasts ---------- */
  D.SUP = {
    hay: { n: 'Hay', one: 'bale', price: 10, lasts: 14, pic: 'bale' },
    pellets: { n: 'Pellets', one: 'bag', price: 25, lasts: 100, pic: 'bag' },
    litter: { n: 'Paper litter', one: 'sack', price: 8, lasts: 40, pic: 'litter' },
    greens: { n: 'Greens box', one: 'box', price: 7, lasts: 20, pic: 'greens' }
  };
  D.AISLES = ['Homes', 'Fundraising', 'Garden', 'Weather', 'Yard'];

  /* ---------- people ---------- */
  const SK = {
    a: ['#8f5645', '#c98766', '#efb68d', '#ffd8b4', '#ffe9d2'],
    b: ['#5a3226', '#8a5238', '#b87650', '#d79a70', '#efc09a'],
    c: ['#2f1a18', '#4f2d25', '#734535', '#965f49', '#b98066'],
    d: ['#7a4a35', '#b0765a', '#dba27c', '#f3c7a2', '#ffe0c4'],
    e: ['#9a5f58', '#d4978a', '#f6c9b4', '#ffe4d4', '#fff2e9'],
    f: ['#6a4a2c', '#a07548', '#cda06c', '#e6c293', '#f7dfb9'],
    g: ['#43241c', '#6d3f2d', '#95593e', '#b87a58', '#d9a280'],
    h: ['#1f1113', '#37201d', '#543228', '#74493a', '#966555']
  };
  const HR = {
    brown: ['#2e1a1c', '#54302a', '#7d4a34', '#a86c46', '#cf9660'],
    ginger: ['#6b2d2a', '#9d432b', '#cf6a2e', '#e99a3f', '#f8cc63'],
    grey: ['#5c5a66', '#85838c', '#b1aeb2', '#d5d2d0', '#f4f1ea'],
    black: ['#17131d', '#2a2430', '#453c49', '#655a66', '#8c808a'],
    blonde: ['#8a5a2a', '#b98336', '#e0ad4e', '#f3cf7c', '#fff0b8'],
    pink: ['#7a2b52', '#a94573', '#d96a98', '#f39abb', '#ffcadd'],
    blue: ['#21365f', '#33568a', '#4d7fb8', '#7eabd8', '#b7d6ee'],
    auburn: ['#3a1518', '#662424', '#93382e', '#b85a40', '#dc8a63'],
    white: ['#8d93a8', '#b7bccb', '#dcdfe8', '#f3f4f8', '#ffffff'],
    green: ['#1c4a3c', '#2c7054', '#46996c', '#7cc48d', '#b8e4b4'],
    purple: ['#3a2458', '#5a3b85', '#8159b0', '#a986d2', '#d2bbec'],
    teal: ['#0f474e', '#1c6d73', '#2f9698', '#66bfba', '#a9e0d6']
  };
  const TP = {
    navy: ['#141a33', '#1f2a4d', '#2f3e6b', '#4a5c8d', '#6f82ad'],
    green: ['#1d3d33', '#2c5f48', '#43855a', '#6cb36a', '#a5d684'],
    purple: ['#3d2a4f', '#5c4272', '#80609a', '#a688bd', '#cdb4dc'],
    red: ['#6b1d1b', '#97302a', '#c4453a', '#e0705c', '#ffa48c'],
    yellow: ['#8a5a12', '#bd8420', '#ebb52f', '#ffd84f', '#fff0a0'],
    cream: ['#8a7a5c', '#b3a27c', '#dccca2', '#f0e4c2', '#fffaf0'],
    blue: ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc', '#a7d8ee'],
    suit: ['#5a3a6b', '#8a4f94', '#c06cb8', '#e59ad6', '#ffd0f2']
  };
  D.SKIN = SK;
  D.HAIR = HR;
  D.TOP = TP;
  D.IVYXP = [0, 1, 3, 8, 17, 34];
  D.STYLE = {
    wall: [
      ['wood', 'Wood'],
      ['sage', 'Sage'],
      ['sky', 'Sky'],
      ['cream', 'Cream'],
      ['berry', 'Berry']
    ],
    door: [
      ['blue', 'Blue'],
      ['sun', 'Yellow'],
      ['red', 'Red'],
      ['plum', 'Plum']
    ],
    roof: [
      ['slate', 'Slate'],
      ['clay', 'Clay'],
      ['moss', 'Moss']
    ],
    extra: [
      ['', 'Plain'],
      ['bunting', 'Bunting'],
      ['lanterns', 'Lanterns']
    ]
  };
  /* each person's own words, filled in by words/people/ */
  D.HELP = {};
  D.CHAT = {};
  D.TIRED = {};
  D.PASSING = {};
  D.MIND = {};
  /* when somebody might drop by, their own small story, and what two people say to each other: words/together.js */
  D.PASS = {};
  D.TALE = {};
  /* what they say when you look through the scrapbook together */
  D.LOOKING = {};
  D.PAIRS = [];
  D.GUESTS = {};
  /* people who only ring for a word: words/phone.js */
  D.RINGS = [];
})(globalThis);
if (typeof module !== 'undefined') {
  /* for the test tools. The same files, in the same order, as index.html */
  for (const f of [
    'rabbits',
    'plots',
    'health',
    'callers',
    'families',
    'helpers',
    'story',
    'happenings',
    'known',
    'stall',
    'online',
    'handbook',
    'help',
    'places',
    'money',
    'gifts',
    'wardrobe',
    'presents',
    'called',
    'scrapbook',
    'people/ivy',
    'people/ivy-visits',
    'people/brenda',
    'people/sam',
    'people/femi',
    'people/keith',
    'people/pemberton',
    'people/tess',
    'people/dave',
    'people/ash',
    'people/maureen',
    'people/oddy',
    'people/rebecca',
    'people/denise',
    'together',
    'people/paul',
    'newcomers',
    'phrasebook',
    'visitors',
    'phone',
    'asking',
    'post',
    'half',
    'poorly',
    'closed',
    'lift',
    'bond',
    'ties',
    'level',
    'pieces',
    'gatestall',
    'sunday',
    'mug',
    'evening',
    'fortnight',
    'patch',
    'bunbay',
    'remind',
    'radio',
    'screens/asking',
    'screens/thump',
    'screens/cards',
    'screens/post',
    'screens/half',
    'screens/poorly',
    'screens/closed',
    'screens/lift',
    'screens/bond',
    'screens/ties',
    'screens/level',
    'screens/pieces',
    'screens/gatestall',
    'screens/sunday',
    'screens/mug',
    'screens/evening',
    'screens/diary',
    'screens/fortnight',
    'screens/patch',
    'screens/bunbay',
    'screens/remind',
    'screens/away',
    'screens/care',
    'screens/close',
    'screens/count',
    'screens/day',
    'screens/days',
    'screens/folk',
    'screens/grow',
    'screens/help',
    'screens/her',
    'screens/hers',
    'screens/hints',
    'screens/ivy',
    'screens/land',
    'screens/life',
    'screens/little',
    'screens/main',
    'screens/make',
    'screens/moments',
    'screens/newcomers',
    'screens/notice',
    'screens/opening',
    'screens/out',
    'screens/demo',
    'screens/panels',
    'screens/plots',
    'screens/places',
    'screens/prices',
    'screens/rooms',
    'screens/run',
    'screens/scrap',
    'screens/sim',
    'screens/sites',
    'screens/spots',
    'screens/staff',
    'screens/stock',
    'screens/store',
    'screens/talk',
    'screens/things',
    'screens/tools',
    'screens/ui',
    'screens/visits',
    'screens/weeks',
    'screens/rare',
    'screens/radio',
    'screens/wild',
    'screens/yard',
    'screens/you',
    'screens/update',
    'joys',
    'screens/joys',
    'band',
    'lastday',
    'screens/band'
  ])
    require('../words/' + f + '.js');
  module.exports = globalThis.LD;
}
