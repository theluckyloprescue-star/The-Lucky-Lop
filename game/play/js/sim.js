/* The Lucky Lop: the rules. No drawing in here, so it can be tested by pretend players (tools/bots.js).
   The idea: nothing good happens by itself. Rabbits need their jobs doing, problems need spotting, families need checking,
   and money only comes from something you did. Skipping days costs trust, and trust and money can both run out. */
(root => {
  const D = root.LD || require('./data.js'),
    S = {};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
    hash = (a, b, c = 0) => {
      let n = Math.imul((a * 374761393 + b * 668265263 + c * 974634777) | 0, 1274126177);
      n ^= n >>> 13;
      n = Math.imul(n, 1103515245);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    };
  const rnd = g => {
    g.r = (g.r + 0x6d2b79f5) | 0;
    let t = Math.imul(g.r ^ (g.r >>> 15), 1 | g.r);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = (g, a) => a[(rnd(g) * a.length) | 0];
  /* a shuffled deck, so nothing repeats until everything has been seen */
  const deal = (g, key, n) => {
    let d = g.decks[key];
    if (!d || !d.length) {
      d = [...Array(n).keys()];
      for (let i = n; i-- > 1;) {
        const j = (rnd(g) * (i + 1)) | 0;
        [d[i], d[j]] = [d[j], d[i]];
      }
      if (d[d.length - 1] === g.decks[key + '.']) d.reverse();
      g.decks[key] = d;
    }
    return (g.decks[key + '.'] = d.pop());
  };
  S.clamp = clamp;
  S.hash = hash;
  S.rnd = rnd;
  const OPEN = (S.OPEN = 420),
    DUSK = (S.DUSK = 960),
    END = (S.END = 1260);
  S.clock = m => {
    const h = (m / 60) | 0,
      q = Math.floor((m % 60) / 10) * 10;
    return h + ':' + String(q).padStart(2, '0');
  };
  S.season = d => (((d - 1) / 14) | 0) % 4;
  S.days = n => n + (n === 1 ? ' day' : ' days');
  S.sd = d => ((d - 1) % 14) + 1;
  S.wd = d => (d - 1) % 7;
  S.dayName = d => D.WEEK[S.wd(d)];
  S.nextSat = d => d + ((6 - S.wd(d) + 7) % 7);
  S.weather = (g, d = g.day) => {
    const h = hash(g.seed, d, 5),
      q = hash(g.seed, d, 6),
      se = S.season(d),
      sd = S.sd(d);
    if (d === 1) return { k: 'rain', t: 9 };
    if (d === 2) return { k: 'sun', t: 13 };
    if (se === 1 && sd >= 8 && sd <= 12) return { k: 'hot', t: 30 + ((q * 3) | 0) };
    if (se === 3)
      return h < 0.3
        ? { k: 'frost', t: -2 }
        : h < 0.55
          ? { k: 'cloud', t: 4 }
          : h < 0.75
            ? { k: 'snow', t: 0 }
            : { k: 'sun', t: 3 };
    const T = [10, 20, 9][se] + ((q * 6) | 0),
      s = [0.5, 0.66, 0.38][se];
    return h < s ? { k: 'sun', t: T + 1 } : h < s + 0.27 ? { k: 'cloud', t: T } : { k: 'rain', t: T - 2 };
  };
  S.WEATHER = { sun: 'Sunny', cloud: 'Cloudy', rain: 'Rain', hot: WORDS.sim.veryHot, frost: 'Frosty', snow: 'Snow' };

  /* words: {n} name, {s} she, {S} She, {h} her, {p} her (belonging), {P}, {f} friend */
  /* anything it doesn't know is left for whoever asked */
  S.say = (t, r, f) => {
    const m = r && r.sex === 'boy',
      /* somebody you've only heard about on the phone hasn't got one of these yet */
      kind = (r && D.TRAITS[r.trait]) || {};
    return t.replace(
      /\{(\w+)\}/g,
      (_, k) =>
        ({
          n: r ? r.name : '',
          s: m ? 'he' : 'she',
          S: m ? 'He' : 'She',
          h: m ? 'him' : 'her',
          p: m ? 'his' : 'her',
          P: m ? 'His' : 'Her',
          f: f || '',
          d: (r && r.here) || '',
          fit: r
            ? r.ever || r.old
              ? WORDS.sim.aFamilyWhoCan
              : r.pair && kind.fit === 'calm'
                ? WORDS.sim.aCalmHome
                : D.FIT[kind.fit]
            : ''
        })[k] ?? _
    );
  };
  const out = (g, k, o = {}) => {
    g.out.push({ k, ...o });
  };
  const note = (g, t, o = {}) => out(g, 'note', { t, ...o });
  /* how hard it is, chosen on the back of the photo strip. Every number that depends on it is here.
     trust, you: how hard it hits when people lose faith in you, or when a day wears you out. take: what a stall or an appeal brings in.
     vet: Rebecca's bills. bill: power, water and phone. up: what upgrades and land cost. ill: how often rabbits come down with something.
     dear: how quickly people walk away from anything over a fair price. talk, steep: how much the village minds your prices, and for how long it stays away. start: what you begin with.
     debt: days of owing money before the bank writes. days: how long you've got after that. whip: the village helps out, once. safe: it can't close.
     loan: how much a payday loan costs, for every pound you borrow.
     wear: how much less a stall or an appeal brings in once people are used to you. In Gentle it never wears off, and Rebecca goes easy on you for good
     post: how many of the postman's parcels turn up. Under 1, letters don't bring you any supporters either.
     stage: what it costs to open the bandstand for something, before you've chosen any of it */
  const WAYS = (S.WAYS = {
    gentle: {
      trust: 0.5,
      you: 0.6,
      take: 1.2,
      wear: 0,
      vet: 0.85,
      bill: 0.65,
      up: 1,
      ill: 0.5,
      dear: 1,
      talk: 0.5,
      steep: 0.92,
      start: 500,
      debt: 5,
      days: 7,
      whip: 1,
      safe: 1,
      loan: 1.25,
      post: 1,
      stage: 1
    },
    real: {
      trust: 1,
      you: 1,
      take: 1,
      wear: 0.7,
      vet: 1,
      bill: 1.15,
      up: 1,
      ill: 1,
      dear: 1,
      talk: 1,
      steep: 0.85,
      start: 500,
      debt: 5,
      days: 7,
      whip: 1,
      safe: 0,
      loan: 1.4,
      post: 1,
      stage: 1
    },
    hard: {
      trust: 1.1,
      you: 1,
      take: 0.95,
      wear: 0.6,
      vet: 1.05,
      bill: 1.5,
      up: 1.25,
      ill: 1.25,
      dear: 1.6,
      talk: 1.25,
      steep: 0.8,
      start: 350,
      debt: 3,
      days: 5,
      whip: 0,
      safe: 0,
      loan: 1.5,
      post: 0.35,
      stage: 1.5
    }
  });
  /* the hard way got harder in 0.17.1. A rescue that was started before then keeps the numbers it began with: that's what g.tough is for */
  const HARD1 = {
    ...WAYS.hard,
    trust: 1.1,
    take: 0.95,
    wear: 0.55,
    vet: 1.05,
    bill: 1.4,
    up: 1,
    ill: 1,
    dear: 1,
    talk: 1.25,
    steep: 0.8,
    start: 350
  };
  const way = (S.way = g => (g.mode === 'hard' && !g.tough ? HARD1 : WAYS[g.mode] || WAYS.real));
  const trust = (g, n, why) => {
    if (n < 0) n *= way(g).trust;
    g.trust = clamp(g.trust + n, 0, 5);
    if (why) g.why.push([n > 0 ? 1 : -1, why, Math.abs(n)]);
  };
  const well = (r, n) => {
    r.well = clamp(r.well + n, 0, 100);
  };
  const you = (g, n) => {
    g.you = clamp(g.you + (n < 0 ? n * way(g).you : n), 0, 100);
  };
  S.pay = (g, n, a) => {
    a = Math.round(a * 100) / 100;
    if (!a) return;
    g.cash = Math.round((g.cash + a) * 100) / 100;
    g.led.push([g.day, n, a]);
    if (g.led.length > 90) g.led.shift();
    const w = a > 0 ? g.week.in : g.week.out;
    w[n] = Math.round(((w[n] || 0) + a) * 100) / 100;
    if (a > 0 && g.cash >= 1000) S.trophy(g, 'rainy');
  };
  /* the ones there are to win. A secret one isn't counted, or mentioned, until it's yours */
  S.trophies = g => D.TROPHIES.filter(t => !t[5] || g.tro[t[0]]);
  S.trophy = (g, id) => {
    if (g.tro[id]) return;
    g.tro[id] = g.day;
    const t = D.TROPHIES.find(x => x[0] === id);
    out(g, 'trophy', { id, n: t[1], d: t[2] });
  };
  const has = (g, k) => g.own[k] || 0;
  S.has = has;
  S.k = { has, out, note, trust, well, you, deal, pick };
  D.NUM = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  S.rabbit = (g, id) => (id === 'ivy' ? g.ivy : g.rab.find(r => r.id === id));
  /* somebody you have looked after, wherever they are now */
  S.anybody = (g, id) =>
    S.rabbit(g, id) || (g.lost && g.lost.id === id ? g.lost : null) || g.gone.find(r => r.id === id) || null;
  S.pen = (g, id) => g.pens.find(p => p.id === id);
  /* the quarantine pen in the shed, and the one in the new arrivals cottage */
  S.isQuar = id => id === 'Q' || id === 'N';
  S.inPen = (g, p) => (p.id === 'ivy' ? [g.ivy] : g.rab.filter(r => r.pen === p.id));
  /* whoever this pen's being kept for, while they're staying at the surgery, or at Lorna's */
  S.keptFor = (g, id) => g.rab.find(r => (r.pen === 'V' || r.pen === 'L') && r.was === id);
  /* the quarantine pen last: it's kept for somebody new, whenever there's anywhere else to go */
  S.freePens = g =>
    g.pens
      .filter(
        p =>
          !['ivy', 'N'].includes(p.id) &&
          !p.wait &&
          !p.spare &&
          !S.inPen(g, p).length &&
          !S.keptFor(g, p.id) &&
          !g.booked.some(b => b.pen === p.id)
      )
      .sort((a, b) => (a.id === 'Q') - (b.id === 'Q'));
  S.freePen = g => S.freePens(g)[0];
  S.canCrate = g =>
    !g.pens.some(p => p.spare && S.inPen(g, p).length) && !g.booked.some(b => b.pen === 'X') && !S.keptFor(g, 'X');
  S.spare = g => {
    let p = S.pen(g, 'X');
    if (!p) {
      p = pen('X', 'spare');
      p.spare = 1;
      g.pens.push(p);
    }
    return p;
  };
  S.partner = (g, r) => r.pair && g.rab.find(x => x.id === r.pair);

  /* ---------- a new game ---------- */
  const pen = (S.k.pen = (id, kind) => ({ id, kind, j: {}, muck: 0 }));
  /* what a last-chance letter says. The bank gives you less time if you've picked the hard way */
  S.lastChance = (g, k) => ({ ...D.LETTERS[k], ...(g.mode === 'hard' ? D.LETTERS[k].hard : null) });
  S.newGame = (o = {}) => {
    const seed = o.seed ?? (Math.random() * 1e9) | 0,
      tough = o.mode === 'hard' ? 1 : 0,
      start = way({ ...o, tough }).start;
    const g = {
      ...S.fresh(),
      v: 2,
      seed,
      r: seed ^ 0x5bd1,
      mode: o.mode || 'real',
      ...(tough ? { tough } : null),
      day: 1,
      op: 2,
      min: 1290,
      cash: start,
      /* the first twenty are you, your mum and the neighbours, so they don't count as supporters. S0 is how many that is */
      S: 20,
      S0: 20,
      fairer: 1,
      trust: 3,
      good: 5,
      you: 100,
      ch: 1,
      homes: 0,
      returned: 0,
      own: {},
      style: {},
      sup: { hay: 40, pellets: 60, greens: 20, litter: 40 },
      orders: [],
      last: null,
      pens: [pen('ivy', 'ivy'), pen('A', 'run')],
      rab: [],
      gone: [],
      booked: [],
      ivy: {
        id: 'ivy',
        name: 'Ivy',
        sex: 'girl',
        trait: 'bossy',
        coat: 'ivy',
        well: 75,
        xp: 0,
        lv: 0,
        sat: 0,
        pen: 'ivy'
      },
      apps: [],
      voice: [],
      q: [],
      beats: {},
      decks: {},
      out: [],
      why: [],
      led: [],
      week: { in: {}, out: {} },
      lastWeek: null,
      plan: null,
      promise: null,
      post: [],
      letter: null,
      letters: 0,
      debt: 0,
      visit: null,
      tro: {},
      stash: [],
      night: [],
      photos: 0,
      posters: 0,
      raised: 0,
      thanks: 0,
      quiet: 0,
      stats: { calls: 0, right: 0, missed: 0, spotted: 0, sat: 0, kept: 0 },
      uid: 1,
      tea: 0,
      build: [],
      later: [],
      money: [],
      passed: 0,
      opening: 0,
      done: 0,
      cards: [],
      today: { miss: 0, wrong: 0, right: 0 }
    };
    g.led.push([1, WORDS.sim.yourSavings, start]);
    g.week.in[WORDS.sim.yourSavings] = start;
    for (const p of g.pens) p.j = {};
    return g;
  };

  /* ---------- jobs. Morning ones from 7:00, evening ones from 16:00 ---------- */
  const JOB = (S.JOB = {
    water: { n: WORDS.sim.freshWater, am: 1 },
    hay: { n: 'Hay', am: 1 },
    greens: { n: 'Greens', am: 1 },
    tidy: { n: WORDS.sim.cleanTray, am: 1 },
    wound: { n: WORDS.sim.checkTheStitches, am: 1 },
    nest: { n: WORDS.sim.peepAtTheNest, am: 1 },
    hay2: { n: WORDS.sim.moreHay },
    greens2: { n: WORDS.sim.eveningGreens },
    wound2: { n: WORDS.sim.checkTheStitches },
    ice: { n: WORDS.sim.coolThePen, am: 1 },
    dry: { n: WORDS.sim.dryThemOff, am: 1 },
    care: { n: WORDS.sim.dailyCare, am: 1 },
    care2: { n: WORDS.sim.eveningCare }
  });
  S.jobName = (g, p, j) => {
    if (j !== 'care' && j !== 'care2') return JOB[j].n;
    const l = S.inPen(g, p).filter(r => r.ill && r.ill.vet);
    return l.length ? D.ILL[l[0].ill.k].job + ' ' + l[0].name : JOB[j].n;
  };
  const wants = (g, p) => {
    const n = S.inPen(g, p);
    if (!n.length) return [];
    const l = ['water', 'hay', 'greens', 'tidy'];
    if (n.some(r => r.rest > 0)) l.push('wound');
    if (n.some(r => r.kits)) l.push('nest');
    if (S.weather(g).k === 'hot' && !S.cooled(g, p)) l.push('ice');
    if (S.rainsOn(g, p)) l.push('dry');
    if (n.some(r => r.ill && r.ill.vet)) l.push('care');
    l.push('hay2', 'greens2');
    if (n.some(r => r.rest > 0)) l.push('wound2');
    if (n.some(r => r.ill && r.ill.vet && D.ILL[r.ill.k].twice)) l.push('care2');
    return l;
  };
  /* rain, or snow, coming in through the mesh. One cover does one run. Indoors is always dry */
  S.open = (g, p) => p.id.length === 1 && 'ABCDE'.includes(p.id) && 'ABCDE'.indexOf(p.id) >= has(g, 'cover');
  S.rainsOn = (g, p, d = g.day) => d > 2 && ['rain', 'snow'].includes(S.weather(g, d).k) && S.open(g, p);
  /* anybody sitting out in it who hasn't been seen to yet */
  S.getsWet = g => g.pens.filter(p => S.jobs(g, p).includes('dry'));
  /* the first time, you're asked what you'd like to do about it */
  S.rainFirst = g => g.opening >= 9 && !g.rainAt && S.getsWet(g).length > 0;
  /* the old tarpaulin from the back of the store: every run at once, for today only */
  S.tarp = g => {
    for (const p of S.getsWet(g)) p.j.dry = g.min;
    g.tarp = g.day;
    S.tick(g, 20);
  };
  /* one shade sail covers one run. A fan, or an insulated roof, looks after the shed */
  S.cooled = (g, p) =>
    has(g, 'aircon') > 0 ||
    (p.id === 'ivy' || S.isQuar(p.id)
      ? has(g, 'fan') > 0 || has(g, 'insulation') > 0
      : 'ABCDE'.indexOf(p.id) < has(g, 'shade') && p.id.length === 1 && 'ABCDE'.includes(p.id));
  S.allJobs = wants;
  S.jobs = (g, p, any) => wants(g, p).filter(j => !p.j[j] && (any || JOB[j].am || g.min >= DUSK));
  S.eats = (g, p) =>
    S.inPen(g, p).reduce(
      (n, r) =>
        n +
        (r.id === 'ivy' ? 1.4 : r.kits ? 2 : (r.trait === 'greedy' ? 1.5 : 1) * ((r.ill && D.ILL[r.ill.k].eat) || 1)),
      0
    );
  S.mess = (g, p) =>
    S.inPen(g, p).reduce((n, r) => n + (r.id === 'ivy' ? 1.4 : r.kits || r.trait === 'messy' ? 2 : 1), 0);
  const garden = g => {
    const G = has(g, 'glass'),
      w = S.season(g.day) === 3 && !G;
    return Math.min(
      0.95,
      (has(g, 'beds') ? (w ? 0.3 : 0.9) : has(g, 'greensbed') ? (w ? 0.1 : 0.4) : 0) + (G ? 0.2 : 0)
    );
  };
  S.garden = garden;
  /* the job itself, whoever does it: uses up supplies, or says what is missing */
  const use = (g, p, j) => {
    if (p.j[j]) return { ok: 0 };
    const n = S.eats(g, p),
      thin = j === 'tidy' && g.thin === g.day,
      G = 1 - garden(g),
      u = {
        hay: ['hay', 0.5 * n],
        hay2: ['hay', 0.5 * n],
        greens: ['greens', 0.5 * n * G],
        greens2: ['greens', 0.5 * n * G],
        tidy: ['litter', S.mess(g, p) * (thin ? 0.5 : 1)]
      }[j];
    if (u) {
      const [k, need] = u;
      if (g.sup[k] < need - 0.01)
        return {
          ok: 0,
          need: k,
          say: {
            hay: WORDS.sim.noHayLeftOrder,
            greens: WORDS.sim.noGreensLeftOrder,
            litter: WORDS.sim.noLitterLeftOrder
          }[k]
        };
      S.stock(g, k, -need, 'used');
      if (k === 'greens') {
        if (g.sup.pellets < n * 0.5) g.noPellets = 1;
        S.stock(g, 'pellets', -Math.min(g.sup.pellets, n * 0.5), 'used');
      }
    }
    p.j[j] = g.min;
    if (j === 'tidy') {
      p.muck = thin ? Math.max(0, p.muck - 0.5) : 0;
      g.muckpile = (g.muckpile || 0) + 1;
    }
    for (const r of S.inPen(g, p)) well(r, 1);
    return { ok: 1 };
  };
  S.use = use;
  S.doJob = (g, p, j) => {
    const r = use(g, p, j);
    if (!r.ok) return r;
    you(g, -1.1);
    /* how long it takes depends on how you are, which is in js/mug.js. The good broom does a pen in half the time */
    S.tick(g, Math.round(S.jobMin(g) * (j === 'tidy' && S.tool(g, 'broom') ? 0.5 : 1)));
    return { ok: 1, left: S.jobs(g, p).length };
  };
  S.roundDone = (g, eve) => g.pens.every(p => wants(g, p).every(j => p.j[j] || (!eve && !JOB[j].am)));
  S.left = g => g.pens.reduce((n, p) => n + S.jobs(g, p).length, 0);

  /* ---------- rabbits ---------- */
  const COLS = ['silver', 'charcoal', 'cream', 'white', 'black', 'agouti', 'orange', 'fawn', 'choc', 'blue', 'brown'];
  const coat = (g, w) => {
    const b = w ? 'white' : pick(g, COLS),
      two = rnd(g) < 0.35,
      h = two ? pick(g, COLS) : b,
      white = rnd(g) < 0.45;
    return {
      ear: pick(g, ['lop', 'up', 'up', 'lop', 'half']),
      body: b,
      head: h,
      ears: rnd(g) < 0.3 ? pick(g, COLS) : h,
      chest: white ? 'white' : pick(g, ['cream', b, 'fawn']),
      feet: white ? 'white' : b,
      fur: 0.6 + rnd(g) * 2.2,
      blaze: white && b !== 'white' ? 0.6 + rnd(g) : 0,
      shag: rnd(g) < 0.15 ? 1 : 0,
      patch:
        b === 'white' && rnd(g) < 0.5
          ? pick(
              g,
              COLS.filter(c => c !== 'white')
            )
          : undefined
    };
  };
  /* some names only suit a girl, some only a boy, and most suit anybody */
  const suits = (n, sex) => (sex === 'boy' ? !D.GIRLS.includes(n) : !D.BOYS.includes(n));
  /* whoever was made last. The first of a pair isn't in g.rab yet when the second one's named */
  const newest = new WeakMap();
  S.make = (g, o = {}) => {
    const sex = o.sex || pick(g, ['girl', 'boy']),
      suit = D.NAMES.filter(n => suits(n, sex)),
      /* nobody who's here shares a name with somebody else who is */
      here = suit.filter(n => n !== newest.get(g) && !g.rab.some(r => r.name === n)),
      free = here.length ? here : suit,
      names = free.filter(n => !g.gone.some(r => r.name === n));
    const past = o.star || o.from ? null : deal(g, 'past', D.PASTS.length),
      P = past === null ? null : D.PASTS[past],
      trait = o.trait || pick(g, Object.keys(D.TRAITS));
    const r = {
      id: 'r' + g.uid++,
      name: o.name || pick(g, names.length ? names : free),
      sex,
      trait,
      coat: o.coat || coat(g, o.white),
      hearts: o.trust ?? o.hearts ?? (trait === 'shy' ? 0.5 : 1),
      well: o.well ?? 58,
      jabs: o.jabs || 0,
      neut: o.neut || 0,
      rest: 0,
      sign: null,
      sat: 0,
      looked: 0,
      day: g.day,
      in: g.day,
      from: o.from || P[0],
      star: o.star,
      pen: null,
      vet: 0,
      saw: 0,
      past,
      call: o.call,
      gen: o.gen,
      know: {},
      tale: 0,
      love: (rnd(g) * D.LOVES.length) | 0,
      fear: (rnd(g) * D.FEARS.length) | 0,
      ill: null,
      old: o.old || 0,
      shop: o.shop || 0,
      big: o.big || 0
    };
    const il =
      g.ch < 2
        ? null
        : o.ill === '?'
          ? pick(g, ['thin', 'eye', 'coat', 'hocks'])
          : o.ill !== undefined
            ? o.ill
            : P && P[1] && rnd(g) < 0.7
              ? P[1]
              : null;
    if (il) S.sicken(g, r, il);
    return r;
  };
  S.arrive = (g, list, penId) => {
    const p =
      penId === 'X' ? S.spare(g) : penId ? S.pen(g, penId) : S.freePen(g) || (S.canCrate(g) ? S.spare(g) : null);
    if (!p) return null;
    for (const r of list) {
      r.pen = p.id;
      r.in = g.day;
      g.rab.push(r);
    }
    if (list.length === 2) {
      list[0].pair = list[1].id;
      list[1].pair = list[0].id;
    }
    p.j = {};
    p.muck = 0;
    p.j.tidy = 1;
    if (g.min >= 720) p.j.greens = 1;
    if (g.min >= 900) p.j.greens2 = p.j.hay2 = 1;
    g.today.newbie = 1;
    /* somebody new has a page of their own, in newcomers.js, and nothing shows till Rebecca's seen them */
    for (const r of list)
      if (!r.star && !r.q && !r.ill && rnd(g) < (g.ch > 1 ? 0.34 : 0.42))
        r.sign = { k: pick(g, ['nails', 'ears', 'nails', 'mat']), d: 0 };
    out(g, 'arrive', { ids: list.map(r => r.id), pen: p.id });
    return p;
  };
  S.star = (g, k) => {
    const s = D.STARS[k];
    return S.make(g, { ...s, star: k });
  };
  S.ready = (g, r) => {
    const w = [];
    if (!r.jabs || !r.neut) w.push(WORDS.sim.needsTheVet);
    if (r.rest > 0) w.push(WORDS.sim.restingAfterTheVet);
    if (r.ill) w.push(D.ILL[r.ill.k].n + '. Getting better');
    if (r.kits) w.push(WORDS.sim.lookingAfterBabies);
    if (r.sign && r.sign.seen) w.push(WORDS.sim.needsTreatment);
    if (r.hearts < 3) w.push(WORDS.sim.needsMoreTrustIn);
    if (r.well < 55) w.push(WORDS.sim.needsBuildingUp);
    if (r.away) w.push(WORDS.sim.alreadyHasAFamily);
    if (S.bondOf(g, r.id)) w.push(WORDS.sim.makingAFriend);
    return w;
  };
  S.isReady = (g, r) => !S.ready(g, r).length && (!r.pair || !S.partner(g, r) || !S.ready(g, S.partner(g, r)).length);

  /* ---------- hearts ----------
     The first three come as quickly as you earn them. The last two take time as well as company, so there's only so far anybody can trust you yet:
     four hearts at about ten days, and all five at about three weeks. It never takes any away */
  S.FOUR = 10;
  S.FIVE = 21;
  S.mostHearts = (g, r) => {
    const d = g.day - (r.day || r.in || g.day) + 1;
    return d >= S.FIVE ? 5 : d >= S.FOUR ? 4 + (d - S.FOUR) / (S.FIVE - S.FOUR) : 3 + Math.max(0, d - 3) / (S.FOUR - 3);
  };
  /* everything that makes somebody trust you more goes through here. It gives back how much more */
  S.warm = (g, r, k) => {
    const was = r.hearts || 0;
    r.hearts = Math.max(was, Math.min(was + k, S.mostHearts(g, r)));
    return r.hearts - was;
  };
  /* sitting with one: three moments, then hearts */
  S.sit = (g, id) => {
    const r = S.rabbit(g, id);
    /* two moments you have read least often, then one that is only about this rabbit */
    const l = D.MOMENTS.map((m, i) => i)
      .filter(i => {
        const m = D.MOMENTS[i];
        return m.first ? r.hearts < 2.4 : m.late ? r.hearts >= 1.8 : true;
      })
      .map(i => [i, (g.read[i] || 0) + ((g.lastSit || []).includes(i) ? 3 : 0) + rnd(g) * 1.5])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 2)
      .map(x => x[0]);
    g.lastSit = l;
    const o = l.map(i => S.shuffle(g, D.MOMENTS[i]));
    /* or a guess at what they like doing with you best, once you've seen enough: js/joys.js */
    o.splice(1, 0, S.shuffle(g, S.joyAsk(g, r) || S.ownMoment(g, r)));
    return o;
  };
  S.shuffle = (g, m) => {
    const a = m.a.map(x => ({ t: x[0], ok: x[1] || 0, ...(x[2] ? { k: x[2] } : {}) }));
    for (let i = a.length; i-- > 1;) {
      const j = (rnd(g) * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return { ...m, a };
  };
  S.sitDone = (g, id, right, quick) => {
    const r = S.rabbit(g, id),
      again = r.sat === g.day;
    r.sat = g.day;
    g.stats.sat++;
    g.stats.right += right;
    if (id === 'ivy') {
      if (!again) {
        you(g, 5 + right * 3);
        if (right === 3) {
          g.quiet++;
          if (g.quiet >= 5) S.trophy(g, 'quiet5');
        }
        S.ivyKnows(g, right);
      } else you(g, 4);
      well(r, 3);
      S.tick(g, 30);
      return { hearts: 0, xp: right, again };
    }
    const m = S.partner(g, r),
      first = !r.know.t,
      a = again ? 0.35 : 1;
    let k =
      (quick ? 0.36 : [0.05, 0.25, 0.5, 0.78][right]) *
      (has(g, 'comfort') ? 1.2 : 1) *
      (r.hearts >= 3 ? 0.75 : 1) *
      (r.trait === 'shy' ? (S.isQuar(r.pen) ? 1.05 : 0.85) : r.trait === 'cuddly' ? 1.15 : 1) *
      (1 + S.knows(r) * 0.08) *
      (1 + S.perk(g, 'soft') * 0.15) *
      S.softly(g, r) *
      (r.pen === 'X' ? 0.6 : 1) *
      a;
    const was = r.hearts,
      up = S.warm(g, r, k);
    r.know.t = 1;
    if (m) {
      m.know.t = 1;
      if (m.sat !== g.day) {
        m.sat = g.day;
        S.warm(g, m, k * 0.8);
      }
    }
    for (const i of g.lastSit || []) if (right > 1) g.read[i] = (g.read[i] || 0) + 1;
    if (was < 3 && r.hearts >= 3) S.count(g, 'three');
    well(r, right * 1.5);
    you(g, quick ? -1 : -4);
    const learned = right === 3 && !quick && !again ? S.learn(g, m && S.knows(m) < S.knows(r) ? m : r) : null,
      tale = S.taleStep(g, r) || (m && S.taleStep(g, m)) || null;
    S.tick(g, 30);
    /* slow: they liked it as much as ever, but the next heart wants a few more days as well */
    return {
      hearts: up,
      slow: k > 0.1 && up < k * 0.5 && was < 5 ? 1 : 0,
      again,
      learned,
      tale,
      first: first ? r.trait : null
    };
  };
  /* no questions, just company. A smaller step, and you learn nothing new */
  S.sitQuiet = (g, id) => S.sitDone(g, id, 1, 1);

  /* the nine-point check. dot: 1 is something small you can put right here, 2 is one for the vet */
  S.look = (g, id) => {
    const r = S.rabbit(g, id),
      s = r.sign && D.SIGNS[r.sign.k];
    r.looked = g.day;
    S.tick(g, S.tool && S.tool(g, 'bag') ? 4 : 8);
    return D.NINE.map(k => ({
      k,
      t: S.say(s && s.row === k ? s.find : pick(g, D.LOOKOK[k]), r),
      dot: s && s.row === k ? (S.grave(r) ? 2 : 1) : 0
    }));
  };
  S.grave = r => /\bvet\b/.test(D.SIGNS[r.sign.k].a.find(x => x[1])[0]);
  S.lookPick = (g, id, row) => {
    const r = S.rabbit(g, id),
      s = r.sign && D.SIGNS[r.sign.k];
    if (row === null) {
      if (s) return { miss: 1 };
      if (r.hearts !== undefined) S.warm(g, r, 0.05);
      g.today.right++;
      return { fine: 1 };
    }
    if (s && s.row === row) {
      if (!r.sign.seen) {
        r.sign.seen = g.day;
        g.stats.spotted++;
        S.count(g, 'spotted');
        g.today.right++;
        if (r.sign.d < 1) S.trophy(g, 'eyes');
      }
      return { found: 1, s };
    }
    return { normal: 1 };
  };
  S.fix = (g, id, i) => {
    const r = S.rabbit(g, id),
      s = D.SIGNS[r.sign.k],
      a = s.a[i];
    if (!a[1]) {
      well(r, -8);
      if (r.hearts) r.hearts = Math.max(0, r.hearts - 0.3);
      g.today.wrong++;
      trust(g, -0.06);
      return { ok: 0, say: S.say(s.bad, r) };
    }
    /* anything but a trim is one for Rebecca, or the groomer: S.treat, in js/poorly.js */
    if (a[2]) {
      r.sign.told = 1;
      g.today.right++;
      return { ok: 1, go: 1 };
    }
    r.trim = g.day;
    r.sign = null;
    well(r, 10);
    g.today.right++;
    trust(g, 0.03);
    S.tick(g, 12);
    you(g, -3);
    return { ok: 1, cost: 0, say: S.say(s.ok, r) };
  };

  /* ---------- the phone. Advice here, rabbits who need a home in life.js ---------- */
  /* not many people ask by phone, so each of them matters */
  /* only whoever's just been answered is off the line. Somebody at the gate can be talking to you while the phone's ringing */
  S.answered = (g, c) => {
    if (g.call && (g.call === c || (c.id !== undefined && g.call.id === c.id))) g.call = null;
  };
  S.advise = (g, c, ans) => {
    const d = c.k === 'eat' ? D.EAT[c.i] : D.NORMAL[c.i],
      ok = d[1] === ans;
    S.answered(g, c);
    g.voice = g.voice.filter(v => v !== c && v.id !== c.id);
    g.stats.calls++;
    S.tick(g, 6);
    if (ok) {
      trust(g, 0.12);
      g.S += 2;
      g.today.right++;
      g.knows[c.k + c.i] = 1;
      g.county += 1.5;
      S.count(g, 'calls');
    } else {
      trust(g, S.calmer(g, -0.24), WORDS.sim.gaveTheWrongAdvice);
      g.today.wrong++;
    }
    return { ok, say: d[2] };
  };
  S.miss = g => {
    if (g.call) {
      const c = g.call;
      g.call = null;
      if (S.chatty(c)) return;
      g.voice.push(c);
      out(g, 'voice', { c });
    }
  };

  /* ---------- families ---------- */
  /* families mostly write in for rabbits who are ready to go: a pair or one on its own. If somebody has been ready for days and nobody suited, the next family will */
  S.newApp = (g, o = {}) => {
    const fi = deal(g, 'fam', D.FAMS),
      fr = D.FRIENDS[deal(g, 'friend', D.FRIENDS.length)],
      here = g.rab.filter(r => !r.away),
      rdy = here.filter(r => S.isReady(g, r)),
      r2 = rdy.some(r => r.pair),
      r1 = rdy.some(r => !r.pair),
      pair = o.pair ?? (here.some(r => r.pair) && rnd(g) < (r1 === r2 ? 0.5 : r2 ? 0.85 : 0.12)),
      rows = {};
    let n =
      o.bad ??
      (rnd(g) < 0.34 + (has(g, 'class') ? 0.22 : 0) + Math.min(0.12, g.county * 0.002)
        ? 0
        : rnd(g) < (g.ch > 1 ? 0.6 : 0.78)
          ? 1
          : 2);
    const F = Object.keys(D.FORM).filter(k => !D.FORM[k].ch || g.ch >= D.FORM[k].ch),
      keys = F.filter(k => !pair || k !== 'neut'),
      bad = {};
    if (o.row) ((bad[o.row] = 1), n--);
    while (n-- > 0) {
      const k = keys[(rnd(g) * keys.length) | 0];
      if ((k === 'neut' && bad.friend) || (k === 'friend' && bad.neut)) continue;
      bad[k] = 1;
    }
    for (const k of F) {
      const f = D.FORM[k],
        bl = pair && f.pb ? f.pb : f.b,
        gl = pair && f.pg ? f.pg : f.g;
      if (bad[k] && bl.length) {
        const i = o.row === k && o.i !== undefined ? o.i : deal(g, 'b' + k + (pair && f.pb ? 'p' : ''), bl.length);
        rows[k] = { ...bl[i], bad: 1 };
      } else rows[k] = { t: gl[deal(g, 'g' + k + (pair && f.pg ? 'p' : ''), gl.length)] };
      if (rows[k].bad && k === 'friend' && !pair) rows.neut0 = 1;
    }
    if (rows.neut0) {
      delete rows.neut0;
      rows.neut = { t: WORDS.sim.notNeededYet };
    }
    for (const k in rows) rows[k].t = rows[k].t.replace('{f}', fr);
    /* some write in because of one rabbit. They are not always right about which one */
    const ready = rdy.filter(r => !!r.pair === !!pair).sort((a, b) => a.day - b.day),
      pull = g.rab.filter(
        r =>
          !r.away && !!r.pair === !!pair && r.jabs && r.neut && !r.ill && (r.push || (r.posted && g.day - r.posted < 9))
      ),
      want = pull.length && rnd(g) < 0.75 ? pull.find(r => r.push) || pick(g, pull) : null,
      special = r => r.ever || r.old;
    let hi = deal(g, 'home', D.HOMES.length);
    const aim =
      want && want.push
        ? want
        : ready.length &&
            !ready.some(r => D.HOMES[hi][1].includes(D.TRAITS[r.trait].fit)) &&
            (g.dry > 0 || rnd(g) < 0.6)
          ? ready[0]
          : null;
    if (aim) {
      const w = D.TRAITS[aim.trait].fit,
        l = D.HOMES.map((h, i) => i).filter(i => D.HOMES[i][1].includes(w));
      hi = l[(rnd(g) * l.length) | 0];
    }
    const sp = g.rab.some(r => special(r) && !r.away && !!r.pair === !!pair),
      care =
        o.care ??
        (want && want.push && special(want)
          ? 1
          : rnd(g) < (sp ? 0.34 + (has(g, 'care') ? 0.3 : 0) + (want && special(want) ? 0.3 : 0) : 0.08)
            ? 1
            : 0);
    if (want) want.push = 0;
    const a = {
      id: 'a' + g.uid++,
      fam: fi,
      f: fr,
      pair: pair ? 1 : 0,
      rows,
      home: hi,
      st: 'new',
      day: g.day,
      until: g.day + 5,
      tries: 0,
      care: care ? 1 + ((rnd(g) * D.CARE.length) | 0) : 0,
      want: want ? want.id : null
    };
    g.dry = rdy.length && !rdy.some(r => !!r.pair === !!pair && S.fits(a, r)) ? (g.dry || 0) + 1 : 0;
    g.apps.push(a);
    out(g, 'app', { id: a.id });
    return a;
  };
  S.fits = (a, r) => (r.ever || r.old ? !!a.care : D.HOMES[a.home][1].includes(D.TRAITS[r.trait].fit));
  /* marks = the rows you think are not right yet */
  S.appAsk = (g, a, marks) => {
    const wrong = marks.filter(k => !a.rows[k].bad),
      right = marks.filter(k => a.rows[k].bad);
    a.tries++;
    S.tick(g, 12);
    let d = 1;
    for (const k of right) {
      d = Math.max(d, a.rows[k].d || 1);
      a.rows[k] = { t: a.rows[k].f, was: 1 };
    }
    if (wrong.length) {
      g.good = Math.max(0, g.good - 0.35);
      g.today.wrong++;
      trust(g, -0.05);
    } else {
      g.today.right++;
      trust(g, 0.03);
    }
    a.st = 'fixing';
    a.back = g.day + d;
    a.until = a.back + 5;
    if (a.tries > 3) {
      S.appNo(g, a);
      return { gone: 1 };
    }
    return { wrong, right, back: a.back };
  };
  S.appYes = (g, a, rid) => {
    const r = S.rabbit(g, rid),
      l = [r, S.partner(g, r)].filter(Boolean),
      bad = Object.keys(a.rows).find(k => a.rows[k].bad);
    a.st = 'booked';
    a.fee = S.fee(g);
    a.when = Math.max(g.day + 1, g.pause || 0);
    g.bonds = g.bonds.filter(b => !l.some(x => x.id === b.a || x.id === b.b));
    a.r = l.map(x => x.id);
    for (const x of l) x.away = a.id;
    a.ret = bad || (S.fits(a, r) ? null : 'fit');
    S.tick(g, 12);
    out(g, 'booked', { id: a.id });
    return { day: a.when };
  };
  S.appNo = (g, a) => {
    g.apps = g.apps.filter(x => x !== a);
    for (const r of g.rab) if (r.away === a.id) r.away = 0;
  };
  /* the rabbit they were promised is not here any more. They wait for another */
  S.appFree = (g, a) => {
    for (const r of g.rab) if (r.away === a.id) r.away = 0;
    Object.assign(a, { st: 'new', seen: 0, r: null, ret: null, want: null, day: g.day, until: g.day + 5 });
    out(g, 'app', { id: a.id, back: 1 });
  };
  /* a good family, and nobody ready yet: they will wait, once */
  S.kin = (g, a) => g.rab.filter(r => !r.away && !!r.pair === !!a.pair);
  S.HOLD = 6;
  S.appHold = (g, a) => {
    a.held = 1;
    a.until = g.day + S.HOLD;
    S.tick(g, 4);
    return a.until;
  };
  S.suits = (g, a) => S.kin(g, a).some(r => S.isReady(g, r));
  S.appPass = (g, a) => {
    S.appNo(g, a);
    S.tick(g, 6);
  }; /* a kind no costs nothing, and earns nothing */
  S.goodbye = (g, a) => {
    /* it can fall through while they're standing at the gate: two rabbits have just fallen out, say. They've been told, and they'll wait for another */
    if (!a.r) return null;
    const l = a.r.map(id => S.rabbit(g, id)).filter(Boolean);
    if (!l.length) {
      S.appNo(g, a);
      return null;
    }
    a.st = 'home';
    a.homeDay = g.day;
    g.today.gone = 1;
    S.pay(g, l.length > 1 ? WORDS.sim.adoptionFees : WORDS.sim.adoptionFee, (a.fee ?? 60) * l.length);
    g.homes++;
    const great = !a.ret,
      sp = l.some(r => r.ever || r.old);
    g.S += great ? 3 + (sp ? 4 : 0) : 1;
    trust(
      g,
      great ? 0.2 + (sp ? 0.12 : 0) : 0.05,
      l.length > 1 ? WORDS.sim.twoFriendsWentHome : WORDS.sim.aRabbitWentHome
    );
    if (great) {
      S.count(g, 'homes');
      g.county += 0.8;
      if (sp) S.count(g, 'special');
    }
    if (l.some(r => r.shop)) S.petAdd(g, 10);
    for (const r of l) {
      const n = r.spon || 0;
      g.spon0 += Math.round(n * 0.6);
      r.spon = 0;
    }
    if (g.guard && l.some(r => r.id === g.guard)) g.guard = null;
    for (const r of l) {
      g.gone.push({
        id: r.id,
        name: r.name,
        trait: r.trait,
        coat: r.coat,
        sex: r.sex,
        day: g.day,
        fam: a.fam,
        f: a.f,
        app: a.id,
        days: g.day - r.day,
        from: r.from,
        sp: r.ever || r.old ? 1 : 0,
        pr: l.length > 1 ? 1 : 0,
        plot: r.plot && r.plot.end ? r.plot.k : ''
      });
    }
    g.rab = g.rab.filter(r => !l.includes(r));
    a.saved = l;
    if (a.ret) g.later = [...(g.later || []), { day: g.day + 3, back: a.id }];
    else {
      S.trophy(g, 'home1');
      if (g.homes >= 25) S.trophy(g, 'full');
      g.cards.push({ day: g.day + 6, id: l[0].id });
    }
    S.beat(g, 'home1');
    S.tick(g, 30);
    return { l, a };
  };
  S.comeBack = (g, id) => {
    const a = g.apps.find(x => x.id === id);
    if (!a) return;
    const p = S.freePen(g) || (S.canCrate(g) ? S.spare(g) : null);
    if (!p) {
      g.later.push({ day: g.day + 1, back: id });
      trust(g, -0.08, WORDS.sim.aFamilyCouldNot);
      return;
    }
    g.apps = g.apps.filter(x => x !== a);
    const l = a.saved;
    /* two who moved in too soon, and only one of them went */
    if (a.ret === 'shaky' && l.length < 2) a.ret = 'fit';
    g.homes--;
    g.returned++;
    g.lastBack = g.day;
    g.gone = g.gone.filter(x => x.app !== a.id);
    const fit = a.ret === 'fit' || a.ret === 'shaky';
    trust(g, fit ? -0.35 : -0.75, fit ? WORDS.sim.aRabbitCameBack : WORDS.sim.aRabbitCameBackThe);
    g.S = Math.max(5, g.S - (fit ? 2 : 6));
    g.good = Math.max(0, g.good - (fit ? 0.3 : 0.8));
    S.pay(g, WORDS.sim.adoptionFeeGivenBack, -(a.fee ?? 60) * l.length);
    for (const r of l) {
      r.hearts = Math.max(1, r.hearts - (fit ? 0.5 : 1));
      r.well = Math.max(35, r.well - 15);
      r.away = 0;
      r.sat = 0;
      r.pen = p.id;
      r.in = g.day;
      g.rab.push(r);
    }
    if (l.length > 1) {
      l[0].pair = l[1].id;
      l[1].pair = l[0].id;
    }
    p.j = {};
    p.muck = 0;
    out(g, 'back', {
      ids: l.map(r => r.id),
      fam: a.fam,
      fee: a.fee,
      why: S.say(
        (l.length > 1 && D.BRING2[a.ret]) || D.BRING[a.ret],
        { ...l[0], name: l.map(r => r.name).join(' and ') },
        a.f
      ),
      row: a.ret,
      rule: a.ret === 'shaky' ? D.SHAKY : fit ? '' : a.rows[a.ret].w
    });
  };

  /* ---------- buying ---------- */
  const chNow = g => (g.passed >= g.ch ? g.ch + 1 : g.ch);
  S.chNow = chNow;
  S.canBuy = (g, k) => {
    const u = D.SHOP[k];
    if (S.shut(g, k)) return S.shut(g, k);
    if (has(g, k) >= u.max) return u.max > 1 ? WORDS.sim.youHaveThemAll : WORDS.sim.youHaveThis;
    if (
      u.spec &&
      !g.won &&
      Object.keys(D.SHOP).some(
        x =>
          D.SHOP[x].spec && (has(g, x) || g.build.some(b => b.k === x) || g.q.some(e => e.k === 'built' && e.b === x))
      )
    )
      return WORDS.sim.oneUntilTheStory;
    if (g.build.some(b => b.k === k) || g.q.some(e => e.k === 'built' && e.b === k)) return WORDS.sim.beingBuilt;
    if (u.need && !g.beats[u.need]) return u.lock;
    if (u.after && !has(g, u.after)) return WORDS.sim.afterThe + D.SHOP[u.after].n.toLowerCase().replace(/^the /, '');
    if (u.land && !S.hasLand(g, u.land)) return u.land === 'meadow' ? WORDS.sim.nextChapter : S.landNo(g, u.land);
    if (u.heart && g.ivy.lv < u.heart) return WORDS.sim.whenIvySaysSo;
    if (k === 'run' && has(g, 'run') >= S.runsNow(g)) return WORDS.level.level(S.RUNS);
    const big = u.price >= 100 && S.bigJob(g);
    if (big) return 'After ' + S.k.the(D.SHOP[big].n);
    if (g.cash < S.shopPrice(g, k)) return WORDS.sim.costsPounds + S.shopPrice(g, k);
    return '';
  };
  /* one big job at a time: there is only one of whoever is building it */
  S.bigJob = g => {
    const b = g.build.find(b => D.SHOP[b.k].price >= 100),
      e = g.q.find(e => e.k === 'built' && D.SHOP[e.b].price >= 100);
    return b ? b.k : e ? e.b : null;
  };
  const SLOW = {
    fitout: 1,
    run: 1,
    comfort: 1,
    greensbed: 1,
    haystore: 1,
    beds: 1,
    insulation: 1,
    quietroom: 1,
    hut: 1,
    shop: 1,
    aircon: 1,
    solar: 1,
    care: 1,
    barn: 1,
    class: 1,
    garden: 1
  };
  S.SLOW = SLOW;
  /* what something on the upgrades page costs in this rescue, in round numbers */
  S.shopPrice = (g, k) => {
    const p = D.SHOP[k].price,
      n = p * way(g).up;
    return n === p ? p : n < 50 ? Math.round(n) : Math.round(n / 5) * 5;
  };
  S.buy = (g, k) => {
    const u = D.SHOP[k];
    S.pay(g, u.n, -S.shopPrice(g, k));
    S.tick(g, 5);
    if (g.save === k) {
      g.save = null;
      g.jarSaid = 0;
    }
    if (SLOW[k] || u.days) {
      g.build.push({ k, day: g.day + (u.days || 1), at: g.day });
      return { wait: u.days || 1 };
    }
    S.install(g, k);
    return {};
  };
  /* changed your mind: all of it back, until work starts the next morning */
  S.canUndo = (g, k) => g.build.some(b => b.k === k && b.at === g.day);
  S.undo = (g, k) => {
    if (!S.canUndo(g, k)) return 0;
    /* only the one you bought today. Another might be on its way already */
    g.build.splice(
      g.build.findIndex(b => b.k === k && b.at === g.day),
      1
    );
    S.pay(g, D.SHOP[k].n + WORDS.sim.changedYourMind, S.shopPrice(g, k));
    return 1;
  };
  S.install = (g, k) => {
    g.own[k] = has(g, k) + 1;
    if (k === 'greensbed') g.bedDay = g.day;
    /* Q is the quarantine pen in the shed, and N is the one in the new arrivals cottage */
    const id = k === 'run' ? ['B', 'C', 'D', 'E'][has(g, 'run') - 1] : { fitout: 'Q', cottage: 'N' }[k];
    if (id && !S.pen(g, id)) g.pens.push(pen(id, k === 'run' ? 'run' : 'quiet'));
    if (g.promise && g.promise.why === k && !g.promise.met) {
      g.promise.met = g.day;
      out(g, 'promise', { b: k });
    }
    out(g, 'built', { b: k });
  };
  S.keepPromise = g => {
    const p = g.promise;
    g.promise = null;
    g.good = Math.min(6, g.good + 1.2);
    g.S += 4;
    trust(g, 0.15, WORDS.sim.youShowedPeopleWhat);
    S.trophy(g, 'promise');
    g.update = g.day;
    S.tick(g, 20);
    return p;
  };
  S.room = (g, k) => (k === 'hay' ? (has(g, 'haystore') ? 140 : 56) : { pellets: 300, litter: 160, greens: 60 }[k]);
  S.supPrice = (g, k) =>
    D.SUP[k].price *
    (1 - S.perk(g, 'feed') * 0.25) *
    (k === 'hay' ? (S.season(g.day) === 3 ? 1.2 : 1) * (has(g, 'haystore') ? 0.87 : 1) : 1);
  S.coming = (g, k) => g.orders.reduce((n, o) => n + (o.day - g.day < 4 ? (o.l[k] || 0) * D.SUP[k].lasts : 0), 0);
  S.orderCost = (g, l, fast) =>
    Math.round(Object.keys(l).reduce((n, k) => n + l[k] * S.supPrice(g, k), 0) * (fast ? 1.2 : 1) * 100) / 100;
  /* nothing left and no money: somebody will always lend a bale. It costs a favour or, with none left, a little trust */
  S.borrow = (g, k) => {
    const f = g.fav >= 1;
    if (f) g.fav--;
    else trust(g, -0.12, WORDS.sim.youRanOutAnd);
    S.stock(g, k, D.SUP[k].lasts, 'lent');
    S.tick(g, 60);
    you(g, -4);
    return f;
  };
  /* an order's been paid for, by you or by the office, and it's on its way */
  S.placed = (g, l, fast) => {
    const d = S.deal(g);
    if (d && d.sup && l[d.k]) d.used = g.day;
    if (l.greens) g.lastGreens = g.day;
    if (!fast) g.orders.push({ l: { ...l }, day: g.day + S.orderDays(g) });
  };
  S.order = (g, l, fast) => {
    const c = S.orderCost(g, l, fast);
    S.placed(g, l, fast);
    S.pay(g, WORDS.sim.foodHayAndLitter, -c);
    g.last = { ...l };
    g.stats.orders = (g.stats.orders || 0) + 1;
    if (fast) {
      for (const k in l) S.stock(g, k, l[k] * D.SUP[k].lasts, 'fetched');
      S.tick(g, 60);
      you(g, -4);
    } else {
      S.tick(g, 8);
    }
    return c;
  };

  /* ---------- raising money ---------- */
  /* the first sixty supporters live nearby and turn up. After that, most of them only watch */
  S.fans = g => (g.S <= 60 ? g.S : 60 + (g.S - 60) * 0.3);
  S.crowd = (g, k, day, posters) => {
    const e = D.EVENTS[k],
      w = S.weather(g, day).k;
    return Math.round(
      (e.base + e.per * S.fans(g) + (posters ? 8 : 0)) *
        (g.plan && g.plan.fete && g.plan.day === day ? 1.8 : k === 'night' ? 1 : S.heardOf(g, 0.7)) *
        (w === 'rain' ? 0.65 : w === 'hot' ? 0.9 : w === 'snow' ? 0.5 : 1) *
        (0.75 + Math.min(5, g.good) * 0.05) *
        (g.lastEvent && day - g.lastEvent.day < 8 && g.lastEvent.k === k ? 0.8 : 1) *
        S.steepNow(g)
    );
  };
  S.spend1 = (g, k) =>
    (D.EVENTS[k].spend + (has(g, 'stall') ? 0.8 : 0)) *
    S.stallPull(g, k) *
    (1 + S.perk(g, 'name') * 0.15) *
    way(g).take;
  S.sacks = g => (g.beats.keith ? Math.min(3, Math.floor((g.muckpile || 0) / 4)) : 0);
  S.bag = g => {
    const n = S.sacks(g);
    if (!n) return 0;
    g.muckpile -= n * 4;
    S.pay(g, WORDS.sim.muckForTheAllotment, n * 2);
    S.tick(g, 20);
    return n;
  };
  S.guess = (g, k, day, posters) => {
    const n = S.crowd(g, k, day, posters) * S.spend1(g, k),
      c = D.EVENTS[k].cost + (posters ? 6 : 0);
    return [Math.max(0, Math.round((n * 0.5 - c) / 5) * 5), Math.round((n * 1.15 - c) / 5) * 5];
  };
  S.planEvent = (g, o) => {
    g.plan = { ...o, day: o.day || S.nextSat(g.day + 1) };
    S.pay(
      g,
      D.EVENTS[o.k].n + ', ' + D.EVENTS[o.k].costs,
      -(D.EVENTS[o.k].cost + (o.posters ? 6 : 0) + (o.leaf ? 5 : 0))
    );
    S.tick(g, 15);
    return g.plan;
  };
  /* when you can set off: from, last chance, late after. A music night is in the evening, and ends the day */
  S.goAt = k => (k === 'night' ? [1050, 1140, 1110, '17:30', '18:30'] : [480, 660, 570, '8:00', '9:30']);
  S.canGo = g => {
    if (!g.plan || g.plan.day !== g.day) return false;
    const w = S.goAt(g.plan.k);
    return g.min >= w[0] && g.min <= w[1];
  };
  S.goEvent = g => {
    const p = g.plan,
      late = g.min > S.goAt(p.k)[2] ? (p.k !== 'night' && g.min > 615 ? 0.75 : 0.88) : 1;
    p.n = Math.round(S.crowd(g, p.k, g.day, p.posters) * late);
    p.late = late;
    return p;
  };
  S.customers = (g, k) => {
    if (k === 'night') {
      const l = [];
      while (l.length < 6) {
        const m = D.NIGHT2[deal(g, 'night2', D.NIGHT2.length)];
        if (!l.some(x => x.say === m[0]))
          l.push({
            say: m[0],
            w: m[3],
            a: S.shuffle(g, { a: m[1].map((t, i) => [t, i === m[2] ? 1 : 0]) }).a,
            face: (rnd(g) * 9) | 0
          });
      }
      return l;
    }
    const l = [],
      src = k === 'cake' ? D.CAKE : D.STALL;
    if (k === 'cake') {
      while (l.length < 6) {
        const i = deal(g, 'cake', src.length),
          c = src[i],
          o = [c[0]];
        while (o.length < 3) {
          const x = pick(g, src)[0];
          if (!o.includes(x)) o.push(x);
        }
        l.push({ say: c[1], a: S.shuffle(g, { a: o.map((x, j) => [x, j ? 0 : 1]) }).a, face: (rnd(g) * 9) | 0 });
      }
      return l;
    }
    const byK = { hold: [], half: [], sell: [] };
    src.forEach((c, i) => byK[c[4]].push(i));
    const kinds = ['hold', 'half', 'sell', 'hold', 'half', 'sell'];
    for (let i = kinds.length; i-- > 1;) {
      const j = (rnd(g) * (i + 1)) | 0;
      [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
    }
    for (const kd of kinds) {
      const a = byK[kd],
        c = src[a[deal(g, 'st' + kd, a.length)]];
      l.push({ item: c[0], price: c[1], offer: c[2], say: c[3], kind: kd, face: (rnd(g) * 9) | 0 });
    }
    return l;
  };
  /* what you chose: 'hold' | 'half' | 'sell'. full marks for reading them right */
  S.haggle = (c, a) => {
    const T = D.STALLSAY[c.kind];
    if (c.kind === a)
      return { q: 1, got: a === 'hold' ? c.price : a === 'half' ? (c.price + c.offer) / 2 : c.offer, say: T[0] };
    if (c.kind === 'hold')
      return a === 'sell' ? { q: 0.3, got: c.offer, say: T[1] } : { q: 0.6, got: (c.price + c.offer) / 2, say: T[2] };
    if (c.kind === 'half') return a === 'sell' ? { q: 0.5, got: c.offer, say: T[1] } : { q: 0, got: 0, say: T[2] };
    return { q: 0, got: 0, say: a === 'half' ? T[1] : T[2] };
  };
  /* by = the helper who ran it while you stayed here */
  S.eventDone = (g, q, by) => {
    const p = g.plan,
      lucky = S.stallLuck(g, p.k),
      base = Math.round(p.n * S.spend1(g, p.k) * (0.3 + q * 0.85) * (p.leaf ? 0.9 : 1) * lucky),
      sold = S.soldList(g, p.k, base),
      mk = S.madeSell(g, p.k),
      made = mk.money,
      money = Math.round((base + made) * 100) / 100,
      talk = S.stallTalk(g, p.k);
    S.pay(g, D.EVENTS[p.k].n, money);
    g.raised += money;
    S.count(g, 'raised', money);
    if (money >= 100) S.trophy(g, 'tin');
    g.S += (1 + q * 3) * (p.k === 'night' ? 1.8 : 1);
    g.good = clamp(g.good + (p.k === 'night' ? 0.2 : -0.5), 0, 6);
    if (p.leaf) {
      S.petAdd(g, 13);
      g.county += 1.2;
    }
    if (p.k === 'night') {
      g.tally.nights = (g.tally.nights || 0) + 1;
      if (q > 0.5) S.trophy(g, 'night');
    }
    g.lastEvent = { k: p.k, day: g.day, n: p.n, money, q };
    S.owe(g, 2);
    g.plan = null;
    g.today.sale = 1;
    if (by) note(g, S.nm(by) + WORDS.sim.ranTheStallPounds + Math.round(money) + '.');
    else {
      you(g, -14);
      S.jump(g, p.k === 'night' ? END - 1 : 780);
    }
    g.today.right += q > 0.66 ? 1 : 0;
    return { n: p.n, money, made, list: mk.l, sold, talk, lucky, spend: S.spend1(g, p.k), q, why: p.why, late: p.late };
  };
  /* people give less if you keep asking */
  S.willing = g => 0.4 + Math.min(6, g.good) * 0.11;
  /* what an appeal could be for today: vet bills, things to buy, a neutering morning, and the next place on the map. k what, at which one, n its name, c what it costs */
  const small = t => t.replace(/^(The|A|Help) /, m => m.toLowerCase());
  S.whys = g => {
    const l = [];
    for (const r of g.rab) {
      if (S.away(r) || r.kits || (r.pair && r.pair < r.id)) continue;
      const c = S.vetCost(g, r),
        m = S.partner(g, r);
      if (c >= 60)
        l.push({ k: 'vet', at: r.id, n: S.own(r.name + (m ? ' and ' + m.name : '')) + ' vet bill', c, pic: 'heart4' });
    }
    l.sort((x, y) => y.c - x.c);
    l.length = Math.min(3, l.length);
    const things = [];
    for (const k in D.WHY) {
      const no = k === 'morning' ? S.mornNo(g) : S.canBuy(g, k);
      if (!no || no.startsWith(WORDS.sim.costsPounds))
        things.push({
          k,
          n: D.WHY[k],
          c: k === 'morning' ? S.mornCost(g) : S.shopPrice(g, k),
          pic: k === 'morning' ? 'carrier' : D.SHOP[k].pic
        });
    }
    l.push(...things.sort((x, y) => y.c - x.c));
    if (S.hayWhy(g)) l.push(S.hayWhy(g));
    if (g.map) {
      const p = S.places(g)
        .filter(p => !S.placeQuiet(g, p))
        .sort((x, y) => S.placeLeft(g, y) - S.placeLeft(g, x))[0];
      if (p) l.push({ k: 'place', at: p.id, n: WORDS.sim.helpFor + small(p.n), c: S.placeLeft(g, p), pic: 'appMap' });
    }
    return l;
  };
  S.whyName = p => small(p.n || D.WHY[p.why || p.k] || 'something');
  S.whyDo = p =>
    ({
      hay: WORDS.sim.letItArrive,
      vet: WORDS.sim.goToTheVet,
      morning: WORDS.sim.bookIt,
      place: WORDS.sim.makeItQuiet
    })[p.why || p.k] || WORDS.sim.buyIt;
  /* the most an appeal can bring in today, if it is written well (q 0 to 1) */
  S.reach = (g, q = 1) =>
    Math.round(
      (17 + 0.3 * S.fans(g)) *
        (0.5 + g.trust * 0.1) *
        13 *
        (0.1 + q * q * 1.05) *
        S.willing(g) *
        (1 + S.perk(g, 'name') * 0.15) *
        way(g).take
    );
  S.canAppeal = g => {
    const d = 7 - g.day + (g.lastAppeal || -9);
    return g.promise
      ? WORDS.sim.keepYourLastPromise
      : d > 0
        ? WORDS.sim.askAgainIn + d + (d > 1 ? ' days' : ' day')
        : !S.whys(g).length
          ? WORDS.sim.thereIsNothingYou
          : '';
  };
  /* the three questions. The best person to talk about is somebody you know, who fits what the money is for, and who people have not met lately */
  const fits = (g, r, k, at) => {
    const m = S.partner(g, r),
      tag = {
        [r.trait]: 1,
        ill: r.ill,
        thin: r.ill && r.ill.k === 'thin',
        fear: r.ill && r.ill.k === 'fear',
        old: r.old,
        big: r.big,
        pair: m,
        bond: S.bondOf(g, r.id),
        new: g.day - r.day < 5,
        crate: r.pen === 'X',
        unfixed: !r.neut,
        bill: at === r.id || (m && at === m.id)
      };
    return (D.ASKFIT[k] || [''])[0].split(' ').some(t => tag[t]);
  };
  S.askQs = (g, w) => {
    const A = D.ASK,
      X = D.ASKWHO,
      seed = { r: (g.day * 7919 + (w.c | 0) * 31) >>> 0 },
      told = id => g.told && g.told[id] && g.day - g.told[id] < 28,
      l = g.rab.filter(r => !S.away(r) && !r.kits),
      any = l.some(r => fits(g, r, w.k, w.at) && S.knows(r) > 1),
      W1 = small(w.n);
    const who = l
      .map(r => {
        const f = fits(g, r, w.k, w.at),
          n = S.knows(r) > 1 || (w.k === 'vet' && f),
          o = told(r.id);
        let v = n && (f || !any) ? 2 : n || f ? 1 : 0,
          t = n && f ? D.ASKFIT[w.k][1] : n && !any ? X.known : n ? X.off : f ? X.half : X.none;
        if (o && v) {
          v--;
          t = X.told;
        }
        return {
          r: r.id,
          t: r.name,
          s: S.knows(r) ? D.TRAITS[r.trait].n + (r.ill ? WORDS.sim.andPoorly : '') : WORDS.sim.youHaveOnlyJust,
          v,
          w: S.say(t, r).replace('{w}', W1)
        };
      })
      .sort((x, y) => y.v - x.v);
    const o1 = who.slice(0, 1),
      rest = who.slice(1);
    while (o1.length < 2 && rest.length) o1.push(rest.splice((rnd(seed) * rest.length) | 0, 1)[0]);
    if (g.ivy.lv > 0) {
      const f = ['garden', 'insulation', 'solar'].includes(w.k),
        o = told('ivy');
      o1.push({
        r: 'ivy',
        t: 'Ivy',
        s: WORDS.sim.veryLargeVeryPopular,
        v: (f ? 2 : 1) - (o ? 1 : 0),
        w: o ? X.told.replace('{n}', 'Ivy') : f ? X.ivyfit : X.ivy.replace('{w}', W1)
      });
    }
    const plain = x => ({ t: x[0], v: x[1], w: x[2] });
    o1.push(plain(A.who.all));
    if (o1.length < 4) o1.push(plain(A.who.you));
    if (o1.length < 4) o1.push(plain(A.who.sad));
    const mix = a => {
        for (let i = a.length; i-- > 1;) {
          const j = (rnd(seed) * (i + 1)) | 0;
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      },
      some = L => {
        const by = v => mix(L.filter(x => x[1] === v));
        return mix([by(2)[0], by(1)[0], ...by(0).slice(0, 2)]).map(plain);
      };
    return [
      { q: WORDS.sim.whoseStoryDoYou, o: mix(o1) },
      { q: WORDS.sim.whatDoYouSay, o: some(A.say) },
      { q: WORDS.sim.whatDoYouAsk, o: some(A.ask) }
    ];
  };
  /* people give what the thing costs, and a little over. Asking for something small wears them out less */
  S.appeal = (g, w, picks, who) => {
    const q = picks.reduce((a, b) => a + b, 0) / 6,
      top = S.reach(g),
      m = S.reach(g, q),
      t = Math.min(m, Math.ceil((w.c * 1.15) / 5) * 5),
      full = t >= w.c;
    g.good = Math.max(0, g.good - (q > 0.6 ? 2 : 2.6) * (0.25 + 0.75 * Math.min(1, t / top)));
    if (q < 0.45) {
      g.S = Math.max(5, g.S - 2);
      g.today.wrong++;
    } else {
      g.S += q * 4;
      g.today.right++;
    }
    if (who) (g.told = g.told || {})[who] = g.day;
    g.promise = { why: w.k, at: w.at, n: w.n, amt: t, day: g.day, by: g.day + 14 };
    g.lastAppeal = g.day;
    S.owe(g, 3, 'appeal');
    let bales = 0;
    if (w.k === 'hay') bales = S.hayComes(g, t);
    else {
      const a = Math.round(t * 0.5),
        b = Math.round(t * 0.3);
      S.pay(g, WORDS.sim.theAppeal, a);
      g.money = [
        ...(g.money || []),
        { day: g.day + 1, n: WORDS.sim.theAppeal, a: b },
        { day: g.day + 2, n: WORDS.sim.theAppeal, a: t - a - b }
      ];
    }
    g.raised += t;
    S.count(g, 'raised', t);
    if (t >= 100) S.trophy(g, 'tin');
    S.tick(g, 40);
    return { t, q, full, bales, people: Math.max(3, Math.round(t / 13)) };
  };
  /* you did what you said you would */
  S.vowMet = (g, k, at) => {
    const p = g.promise;
    if (!p || p.met || p.why !== k || (p.at && p.at !== at)) return;
    p.met = g.day;
    out(g, 'promise', { b: k });
  };
  S.vowed = (g, r) =>
    g.promise && !g.promise.met && g.promise.why === 'vet' && (g.promise.at === r.id || g.promise.at === r.pair);

  /* ---------- small things: tea, photos, Thump, thank-you cards, the garden, the post ---------- */
  S.tea = g => {
    if (g.tea) return 0;
    g.tea = 1;
    for (const h of g.help) h.mood = Math.min(100, h.mood + 8);
    you(g, 16);
    S.tick(g, 15);
    return 1;
  };
  S.snap = (g, k, r) => {
    g.album = g.album || [];
    g.snaps = g.snapDay === g.day ? g.snaps + 1 : 1;
    g.snapDay = g.day;
    g.photos++;
    g.album.push({ k, n: r.name, sex: r.sex, coat: r.coat, day: g.day, id: g.uid++ });
    if (g.album.length > 8) g.album.shift();
    if (g.photos >= 12) S.trophy(g, 'photo');
    return g.album[g.album.length - 1];
  };
  S.canSnap = g => g.snapDay !== g.day || g.snaps < 3;
  S.canPost = g => (g.album || []).length > 0 && g.posted !== g.day;
  S.captions = (g, ph) => {
    const l = D.POSTS[ph.k] || D.POSTS.flop;
    return S.shuffle(g, { a: l.map((t, i) => [S.say(t, { name: ph.n, sex: ph.sex, trait: 'bossy' }), i ? 0 : 1]) }).a;
  };
  /* a post about somebody you know well brings families for them, and people who will pay for their hay */
  /* how many people follow you on Thump. Nobody to begin with, and thousands by the end: it goes up with your supporters, only faster.
     The more there are, the more thumps, comments and answers you get */
  S.follow = g => {
    const n = s => Math.round(s ** 1.8 / 25);
    return g.S0 ? Math.max(0, n(g.S) - n(g.S0)) : Math.max(3, n(g.S));
  };
  /* how many supporters it says you've got. A new rescue starts at nought. One from before 0.20.0 keeps the number it had */
  S.supporters = g => Math.max(0, Math.round(g.S - (g.S0 || 0)));
  /* how many people say something, out of how many see it */
  S.replies = n => [3, 40, 150, 600, 2500].filter(x => n >= x).length;
  /* t: what you wrote */
  S.post = (g, ph, ok, t) => {
    g.album = g.album.filter(x => x !== ph);
    g.posted = g.day;
    g.posts = (g.posts || 0) + 1;
    S.tick(g, 10);
    const r = ph.n === 'Ivy' ? null : g.rab.find(x => x.name === ph.n && !x.away),
      was = S.follow(g);
    let sp = 0;
    if (ok) {
      g.S += r && r.trait === 'chatty' ? 2.6 : 1.4;
      trust(g, 0.02);
      g.today.right++;
      S.petAdd(g, 3);
      if (r) r.posted = g.day;
      if (g.ch > 1) {
        const x = r
          ? 0.3 + S.knows(r) * 0.42 + (r.trait === 'chatty' ? 0.6 : 0) + (r.ill || r.ever || r.old ? 0.5 : 0)
          : 0.4 + g.ivy.lv * 0.22;
        sp = Math.floor(x) + (rnd(g) < x % 1 ? 1 : 0);
        if (sp) S.sponsor(g, sp, r);
      }
    } else {
      g.S = Math.max(5, g.S - 0.8);
      g.today.wrong++;
    }
    const f = S.follow(g),
      likes = Math.min(f, Math.round(f * (ok ? 0.2 + 0.16 * rnd(g) : 0.06) + 2));
    g.feed = [{ n: ph.n, k: ph.k, coat: ph.coat, day: g.day, likes, ok, t, f }, ...(g.feed || [])].slice(0, 6);
    return { likes, ok, sp, r, more: f - was };
  };
  /* what people have written under one of your posts so far. Half of it comes the same day, and the rest by the day after.
     l: the ones you can read. more: how many others there are, once you've got a lot of followers */
  S.under = (g, f) => {
    const l = D.COMMENTS[f.ok ? (D.COMMENTS[f.k] ? f.k : 'flop') : 'wrong'],
      from = Math.floor(hash(g.seed, f.day, f.n.length + 5) * l.length),
      step = l.length % 3 ? 3 : 2,
      n = f.f || S.follow(g),
      all = 1 + S.replies(n),
      old = g.day > f.day;
    return {
      l: Array.from({ length: old ? all : Math.ceil(all / 2) }, (_, i) => l[(from + i * step) % l.length]).map(
        ([who, t]) => [who, t.replace(/\{n\}/g, f.n)]
      ),
      more: n < 600 ? 0 : Math.round(n * (old ? 0.012 : 0.006))
    };
  };
  /* one question a day, and never one you have already got right */
  S.nextAsk = g => {
    const l = [];
    for (let i = 0; i < D.EAT.length; i++) if (!g.knows['eat' + i]) l.push({ k: 'eat', i });
    for (let i = 0; i < D.NORMAL.length; i++) if (!g.knows['normal' + i]) l.push({ k: 'normal', i });
    return l.length ? pick(g, l) : null;
  };
  S.comment = g => {
    if (!(g.posts > 0) || g.asked === g.day) return null;
    if (!g.cq || g.cq.day !== g.day) {
      const q = S.nextAsk(g);
      if (!q) return null;
      g.cq = { day: g.day, ...q, who: (rnd(g) * D.USERS.length) | 0 };
    }
    return g.cq;
  };
  S.reply = (g, ans) => {
    const c = g.cq,
      d = c.k === 'eat' ? D.EAT[c.i] : D.NORMAL[c.i],
      ok = d[1] === ans;
    g.asked = g.day;
    S.tick(g, 5);
    if (ok) {
      trust(g, 0.03);
      g.S += 0.6;
      g.today.right++;
      g.knows[c.k + c.i] = 1;
      g.county += 0.4;
    } else {
      trust(g, -0.12, WORDS.sim.gaveTheWrongAdvice);
      g.today.wrong++;
    }
    return { ok, say: d[2] };
  };
  /* a thank-you card's gone. There's no getting one wrong */
  S.noteDone = g => {
    S.tick(g, 8);
    g.owe = Math.max(0, (g.owe || 0) - 1);
    g.thanks++;
    S.count(g, 'notes');
    g.good = Math.min(6, g.good + 0.13);
    g.S += 0.3;
    g.today.right++;
    if (g.thanks >= 10) S.trophy(g, 'thanks');
    return g.owe;
  };
  S.canPick = g => g.bedDay && S.season(g.day) !== 3 && g.day - g.bedDay >= 4 && g.day - (g.picked || 0) >= 3;
  S.pickBed = g => {
    g.picked = g.day;
    const n = has(g, 'beds') ? 8 : 4;
    S.stock(g, 'greens', n, 'grown');
    S.tick(g, 10);
    S.trophy(g, 'green');
    return n;
  };
  S.takeStash = g => {
    const i = g.stash.length;
    if (i >= D.STASH.length) return null;
    g.stash.push(g.day);
    if (g.stash.length >= D.STASH.length) S.trophy(g, 'stash');
    return D.STASH[i];
  };
  S.cardDue = g => g.cards.find(c => c.day <= g.day && !c.seen);
  S.readCard = g => {
    const c = S.cardDue(g);
    if (!c) return null;
    c.seen = 1;
    const r = g.gone.find(x => x.id === c.id);
    if (!r) return null;
    g.S += 1;
    return { r, fam: D.FAMILIES[r.fam][0], t: r.name + ' ' + S.plotLetter(r) };
  };
  S.nightOf = g => {
    if (!has(g, 'camera') || hash(g.seed, g.day, 9) > 0.8) return null;
    const i = (hash(g.seed, g.day, 10) * D.NIGHT.length) | 0;
    if (!g.night.includes(i)) g.night.push(i);
    return D.NIGHT[i];
  };
  S.names = (g, n = 3, sex) => {
    const l = D.NAMES.filter(
        x => (!sex || suits(x, sex)) && !g.rab.some(r => r.name === x) && !g.gone.some(r => r.name === x)
      ),
      o = [];
    while (o.length < n && l.length) o.push(l.splice((rnd(g) * l.length) | 0, 1)[0]);
    return o;
  };

  /* ---------- the chapter, and the vet's visit that ends it ---------- */
  const spec = g => ['care', 'barn', 'class'].reduce((n, k) => n + (has(g, k) ? 1 : 0), 0);
  S.specs = spec;
  const GOALS = {
    1: [
      ['homes', WORDS.sim.find3GoodHomes, g => g.homes, 3],
      ['fitout', WORDS.sim.fitOutTheShed, g => has(g, 'fitout'), 1]
    ],
    2: [
      ['homes', WORDS.sim.find8GoodHomes, g => g.homes, 8],
      ['pairs', WORDS.sim.helpTwoRabbitsBecome, g => g.tally.pairs || 0, 1],
      ['dave', WORDS.sim.winOverHutchDave, g => Math.min(3, g.dave) + (g.beats.dave2 ? 1 : 0), 4]
    ],
    3: [
      ['homes', WORDS.sim.find15GoodHomes, g => g.homes, 15],
      ['big', WORDS.sim.getTheFourteenOut, g => (g.big ? 7 - g.big.left : 0), 7],
      ['foster', WORDS.sim.have2FosterHomes, g => g.foster.length, 2]
    ],
    4: [
      ['homes', WORDS.sim.find23GoodHomes, g => g.homes, 23],
      ['spec', WORDS.sim.buildWhatYouAre, g => spec(g), 1],
      ['pet', WORDS.sim.thePetShopStops, g => (g.beats.pet3 ? 100 : Math.min(99, Math.round(g.shopAsk))), 100]
    ],
    5: [
      ['map', WORDS.sim.makeAllSixPlaces, g => S.mapSteps(g), 12],
      ['garden', WORDS.sim.buildIvysGarden, g => has(g, 'garden'), 1],
      ['empty', WORDS.sim.anEmptyPenAnd, g => (S.freePens(g).length && !g.list.length ? 1 : 0), 1]
    ]
  };
  /* after the story: things to aim for that never run out */
  const WISH = [
    [
      'homes',
      g => 'Find ' + (Math.floor(g.homes / 10) + 1) * 10 + ' good homes',
      g => g.homes,
      g => (Math.floor(g.homes / 10) + 1) * 10
    ],
    [
      'quiet',
      g =>
        (g.bestQuiet || 0) < 5 ? WORDS.sim.n5QuietDaysIn : WORDS.sim.beatYourRecord + g.bestQuiet + WORDS.sim.quietDays,
      g => g.quietRun || 0,
      g => Math.max(5, (g.bestQuiet || 0) + 1)
    ],
    ['spec', () => WORDS.sim.buildAllThreeSpecialities, spec, () => 3],
    ['tro', () => WORDS.sim.winEveryTrophy, g => Object.keys(g.tro).length, g => S.trophies(g).length]
  ];
  S.goals = g => {
    if (g.won)
      return [
        ...(g.lapOn
          ? [
              [
                'map',
                g => WORDS.sim.makeSixPlacesQuieter + D.REGIONS[g.region].n.replace(/^The/, 'the'),
                g => S.mapSteps(g),
                () => 12
              ]
            ]
          : [WISH[1]]),
        WISH[0],
        ...[WISH[2], WISH[3]].filter(w => w[2](g) < w[3](g))
      ].map(([id, t, f, n]) => ({ id, t: t(g), have: Math.min(n(g), f(g)), n: n(g), ok: f(g) >= n(g) }));
    const l = (GOALS[g.ch] || []).map(([id, t, f, n]) => ({ id, t, have: Math.min(n, f(g)), n, ok: f(g) >= n }));
    l.push(
      g.ch < 5
        ? {
            id: 'visit',
            t: WORDS.sim.passTheVetsVisit,
            have: g.passed >= g.ch ? 1 : 0,
            n: 1,
            ok: g.passed >= g.ch,
            last: 1
          }
        : { id: 'quiet', t: WORDS.sim.aDayWhenNobody, have: 0, n: 1, ok: false, last: 1 }
    );
    return l;
  };
  /* the vet comes after lunch, so the whole morning is there to get ready in. She only comes when asked, and not twice in two days */
  S.VISIT = 780;
  S.VISITAT = '13:00';
  S.canVisit = g => {
    if (g.visitOff > g.day) return false;
    if (g.won || g.ch > 4) return false;
    const l = S.goals(g);
    return l.slice(0, -1).every(x => x.ok) && !l[l.length - 1].ok && !g.visit;
  };
  S.quietReady = g =>
    (g.won
      ? !!g.lapOn && S.mapSteps(g) >= 12 && S.freePens(g).length > 0 && !g.list.length
      : g.ch === 5 &&
        g.beats.gopen &&
        S.goals(g)
          .slice(0, -1)
          .every(x => x.ok)) && !(g.later || []).some(l => l.c);
  S.askVisit = g => {
    let d = g.day + 1;
    while ((g.plan && g.plan.day === d && g.plan.k !== 'night') || (g.morn && g.morn.day === d)) d++;
    g.visit = d;
    S.tick(g, 5);
    return g.visit;
  };
  S.need = g => [0, 50, 100, 150, 200, 200][g.ch];
  S.inspect = g => {
    const ps = g.pens.filter(p => S.inPen(g, p).length),
      all = [g.ivy, ...g.rab],
      jd = j => ps.every(p => p.j[j] || !wants(g, p).includes(j)),
      l = [
        [WORDS.sim.freshWaterInEvery, jd('water')],
        [WORDS.sim.hayInEveryPen, jd('hay')],
        [WORDS.sim.greensGiven, jd('greens')],
        [WORDS.sim.everyTrayClean, jd('tidy')],
        [WORDS.sim.nobodyHasAProblem, !all.some(r => r.sign)],
        [WORDS.sim.everybodyIsDoingWell, all.every(r => r.well >= 50)],
        [WORDS.sim.jabsDoneOrOnly, g.rab.every(r => r.jabs || g.day - r.day < 4 || r.kits || r.ill || r.big)],
        ['£' + S.need(g) + WORDS.sim.putByForEmergencies, g.cash >= S.need(g)]
      ];
    if (g.ch > 1)
      l.push(
        [WORDS.sim.nobodyInTheSpare, !ps.some(p => p.spare)],
        [WORDS.sim.poorlyRabbitsLookedAfter, jd('care') && !g.rab.some(r => r.ill && !r.ill.vet && g.day - r.day > 1)]
      );
    return l.map(([t, ok]) => ({ t, ok: !!ok }));
  };
  S.quiz = g =>
    [0, 1, 2].map(() => {
      const q = D.QUIZ[deal(g, 'quiz', D.QUIZ.length)];
      return { d: q[0], a: q[1].map((t, i) => ({ t, ok: i === q[2] ? 1 : 0 })) };
    });
  S.visitDone = (g, list, right) => {
    const of = list.length + 3,
      n = list.filter(x => x.ok).length + right,
      ok = n >= of - 1;
    g.visit = null;
    g.visitMiss = 0;
    S.tick(g, 40);
    if (ok) {
      g.passed = g.ch;
      trust(g, 0.25, WORDS.sim.passedTheVetsVisit);
      g.S += 5;
      S.vetXp(g, 2);
    } else {
      trust(g, -0.12, WORDS.sim.didNotPassThe);
      g.visitOff = g.day + 2;
    }
    return { ok, n, of };
  };
  S.LAST = 5;
  S.canNext = g => !g.won && g.passed >= g.ch && g.ch < S.LAST;
  S.next = g => {
    g.ch++;
    g.chDay = g.day;
    g.fav = Math.min(S.maxFav(g), g.fav + 1);
    out(g, 'chapter', { ch: g.ch });
  };

  /* ---------- time ---------- */
  S.tick = (g, m) => {
    const to = g.min + m;
    g.min = to;
    S.run(g);
  };
  S.jump = (g, t) => {
    if (t > g.min) g.min = t;
    S.run(g);
  };
  S.run = g => {
    if (g.busy) return;
    g.q.sort((a, b) => a.t - b.t);
    while (g.q.length && g.q[0].t <= g.min) {
      const e = g.q.shift();
      S.happen(g, e);
    }
    if (g.call && g.min > g.call.until) S.miss(g);
    if (g.door && g.min > g.door.until) S.doorGone(g);
  };
  S.happen = (g, e) => {
    const k = e.k;
    if (k === 'ring') {
      if (g.call) {
        e.t = g.min + 40;
        g.q.push(e);
        return;
      }
      g.call = { ...e.c, id: g.uid++, until: g.min + S.lasts(e.c) };
      if (!S.chatty(e.c)) g.today.rang = 1;
      out(g, 'ring', {});
    } else if (k === 'knock') S.knock(g, e);
    else if (k === 'bring') {
      const bi = g.booked.findIndex(b => b.pen === e.pen);
      if (bi >= 0) g.booked.splice(bi, 1);
      let l;
      if (e.call === 'first') l = [S.star(g, 'nutmeg')];
      else if (e.call === 'sam') {
        l = [S.star(g, 'bramble'), S.star(g, 'wilf')];
        g.beats.sam1 = g.day;
      } else l = S.bunsOf(g, e.c || { i: 1 });
      S.newcomer(g, l, e.pen);
    } else if (k === 'deliver') {
      for (const x in e.l) S.stock(g, x, e.l[x] * D.SUP[x].lasts, e.why || (e.free ? 'gift' : 'bought'), e.free);
      if (e.why === 'appeal') S.vowMet(g, 'hay');
      out(g, 'deliver', { l: e.l, free: e.free, why: e.why });
    } else if (k === 'built') S.install(g, e.b);
    else if (k === 'app') {
      if (g.apps.filter(a => a.st !== 'home' && a.st !== 'booked').length < 5) S.famWrites(g, e.o || {});
    } else if (k === 'appback') {
      const a = g.apps.find(x => x.id === e.id);
      if (a) {
        a.st = 'new';
        a.seen = 0;
        out(g, 'app', { id: a.id, back: 1 });
      }
    } else if (k === 'goodbye') {
      const a = g.apps.find(x => x.id === e.id);
      /* it can fall through between breakfast and when they were due. Then there's nobody to say goodbye to */
      if (!a || !a.r) return;
      if (a.r.some(id => S.rabbit(g, id))) out(g, 'goodbye', { id: a.id });
      else S.appFree(g, a);
    } else if (k === 'return') S.comeBack(g, e.id);
    else if (k === 'beat') {
      /* somebody who's coming to stay needs a pen, and it's kept for them till you've answered. No pen now, and they come another day */
      const b = S.beatOf(e.id);
      if (b && b.room) {
        const p = S.newPen(g);
        if (!p) return;
        g.booked.push({ pen: p.id, beat: b.id });
      }
      g.wait = e.id;
      out(g, 'beat', { id: e.id });
    } else if (k === 'visit') out(g, 'visit', {});
    else if (k === 'sale') S.saleHere(g) && out(g, 'sale', {});
    else if (k === 'saleoff') {
      const i = S.saleOff(g);
      if (i >= 0) out(g, 'saleoff', { i });
    } else if (k === 'post') {
      S.pay(g, e.n, e.a);
      out(g, 'money', { n: e.n, a: e.a });
    } else if (k === 'stash') out(g, 'stash', {});
    else if (k === 'help') S.helpDo(g, e);
    else if (k === 'nurse') S.nurse(g);
    else if (k === 'win') S.win(g);
  };

  /* story: at most one new thing a day, each with a reason */
  S.beat = (g, id) => {
    if (!g.beats[id]) g.beats[id] = g.day;
  };
  const beatOk = (g, b) => {
    /* the ones with fort on only come in the first fortnight of a new rescue: js/fortnight.js */
    if (g.beats[b.id] || b.fort || (b.ch && g.ch < b.ch)) return 0;
    const d = g.day;
    if ((b.from && d < b.from) || (b.to && d > b.to)) return 0;
    if (b.season !== undefined && S.season(d) !== b.season) return 0;
    if (b.need && b.need.some(n => !g.beats[n])) return 0;
    if (b.after && (!g.beats[b.after[0]] || d < g.beats[b.after[0]] + b.after[1])) return 0;
    /* some wait for your level (lv), and some for something you've built (own). late is [chapter, days into it]: it comes anyway once you're that far on, so
       nobody ever misses one */
    const late = b.late && (g.ch > b.late[0] || (g.ch === b.late[0] && d > g.chDay + b.late[1]));
    if (b.lv && S.level(g) < b.lv && !late) return 0;
    if (b.own && !has(g, b.own) && !late) return 0;
    if (b.free && !S.freePen(g)) return 0;
    if (b.room && !S.room1(g)) return 0;
    if (b.c && !b.c(g, S)) return 0;
    if (b.homes && g.homes < b.homes) return 0;
    if (b.orders && (g.stats.orders || 0) < b.orders) return 0;
    if (b.cd !== undefined && (g.ch === b.ch ? d <= g.chDay + b.cd : g.ch < b.ch)) return 0;
    if (b.help && g.help.length < b.help) return 0;
    if (b.singles && g.rab.filter(r => r.neut && !r.pair && !r.away && !r.kits).length < b.singles) return 0;
    if ((b.dave && g.dave < b.dave) || (b.pem && g.pem < b.pem) || (b.shop && g.shopAsk < b.shop)) return 0;
    return 1;
  };
  /* somebody who has to come, because of something that's already happened. undefined if there's nobody like that today */
  S.forced = g => {
    const wd = S.wd(g.day);
    /* the ones who said Thursday only come on a Thursday, and they go first */
    for (const x of g.force || [])
      if (x.on !== undefined && x.day <= g.day && x.on !== wd) x.day = g.day + ((x.on - wd + 7) % 7);
    const l = (g.force || []).filter(x => x.day <= g.day),
      f = l.find(x => x.on !== undefined) || l[0];
    if (!f) return undefined;
    g.twon = f.on;
    g.force = g.force.filter(x => x !== f);
    let b = S.beatOf(f.id),
      /* gone to another rescue since, so nobody can say anything about them. It's somebody else, or it's called off */
      r = f.r && !S.anybody(g, f.r) ? null : f.r;
    /* it needs one of your rabbits, and nobody is ready. They try again in three days, and in the end they manage without you */
    if (b && b.r && !r) {
      const x = b.r(g, S);
      if (x) r = x.id;
      else if ((f.n || 0) < 4) {
        g.force.push({ ...f, day: g.day + (f.on === undefined ? 3 : 7), n: (f.n || 0) + 1 });
        return S.forced(g);
      } else b = b.or ? S.beatOf(b.or) : null;
    }
    if (r !== undefined) g.twr = r;
    return b || null;
  };
  /* when Sam rings today, or 0 */
  S.samAt = g => (g.beats.phone && !g.beats.sam && g.day >= 4 && S.newPen(g) ? 620 : 0);
  S.beatFor = g => {
    if (S.samAt(g)) return null;
    const f = S.forced(g);
    return f !== undefined
      ? f
      : D.BEATS.find(b => b.now && beatOk(g, b)) || D.BEATS.find(b => beatOk(g, b)) || S.present(g) || S.twistFor(g);
  };
  /* what time they turn up */
  S.beatAt = (g, b) => (b.id === 'letter1' ? 600 : 570 + ((g.day * 37) % 5) * 20);
  /* has anybody shown you the stall yet? It's on the computer, under raising money */
  S.stallKnown = g =>
    !!(g.plan || g.lastEvent || g.sale || g.askedFor || g.stats.made || (g.pages && g.pages.app_fund));
  S.beatDone = (g, id, fx) => {
    g.booked = g.booked.filter(b => b.beat !== id);
    const r = S.isTwist(id) && g.twr && S.anybody(g, g.twr);
    g.wait = null;
    if (S.isTwist(id)) g.tw[id] = g.day;
    else S.beat(g, id);
    const X = {
      fund: () => {
        g.fundOpen = 1;
      },
      celebA: () => {
        g.S += 6;
      },
      celebB: () => {
        g.S += 6;
        g.good = Math.min(6, g.good + 1);
      },
      cloverA: () => {
        const c = S.star(g, 'clover');
        c.kits = 8;
        S.arrive(g, [c]);
      },
      cloverB: () => {
        g.S += 2;
        trust(g, 0.05);
      },
      biscuit: () => {
        S.newcomer(g, [S.star(g, 'biscuit')]);
      },
      letter1: () => {
        g.S += 3;
      }
    };
    S.tick(g, 8);
    /* somebody who has gone home can be talked about, but nothing changes for them */
    if (fx) S.fx(g, fx, r ? (g.rab.includes(r) || r === g.lost ? r : { ...r }) : null, S.beatOf(id));
    if (fx && X[fx.does]) X[fx.does]();
    if (id === 'maureen') g.freeHay = 1;
    g.twr = null;
  };

  /* what a well looked after rabbit can still go down with, on the hard way: a chest in the damp, or a tummy when it's hot or they're moulting.
     A dry roof, a cool pen and a good brush all make it less likely */
  S.catches = (g, r) => {
    const w = S.weather(g).k,
      p = S.pen(g, r.pen),
      why =
        w === 'hot' && !S.cooled(g, p)
          ? 'heat'
          : (w === 'rain' || w === 'snow') && (S.open(g, p) || (!'ABCDE'.includes(p.id) && !has(g, 'insulation')))
            ? 'damp'
            : r.coat.fur > 1.8 && S.season(g.day) % 2 === 0 && !(r.brushed && g.day - r.brushed < 10)
              ? 'fur'
              : '';
    return why && rnd(g) < 0.15 * (way(g).ill - 1) ? why : '';
  };

  /* the first family ever: the earliest day they write in, and what time of day */
  S.famsFrom = () => 0;
  S.famAt = g => (600 + rnd(g) * 200) | 0;
  /* what today holds */
  S.startDay = g => {
    g.ended = 0;
    g.eve = null;
    const d = g.day,
      q = (g.q = []);
    g.min = OPEN;
    g.whyWas = g.why;
    g.why = [];
    g.today = { miss: 0, wrong: 0, right: 0, wasTrust: g.trust, wasCash: g.cash, wasS: g.S };
    g.call = null;
    g.door = null;
    g.voice = [];
    g.tea = 0;
    g.noPellets = 0;
    g.build = g.build || [];
    g.later = g.later || [];
    const at = (t, k, o = {}) => q.push({ t, k, ...o });
    for (const p of g.pens) {
      p.j = {};
      p.muck++;
    }
    for (const r of [g.ivy, ...g.rab]) {
      if (r.rest > 0) r.rest--;
      r.here = d - (r.day || 1);
    }
    g.orders = g.orders.filter(o => o.day > d || (at(540, 'deliver', { l: o.l, why: o.why }), 0));
    g.build = g.build.filter(b => b.day > d || (at(560, 'built', { b: b.k }), 0));
    g.money = (g.money || []).filter(m => m.day > d || (at(600, 'post', { n: m.n, a: m.a }), 0));
    if (g.freeHay && S.wd(d) === 6) at(660, 'deliver', { l: { hay: 1 }, free: 'Maureen' });
    /* reasons for problems: warm and dirty, missed hay, new places, moulting, claws that keep growing */
    const wet = S.weather(g).k === 'rain',
      hotd = ['hot', 'sun'].includes(S.weather(g).k) && S.season(d) === 1;
    let unwell = g.rab.some(r => r.sign && D.SIGNS[r.sign.k].now);
    for (const r of g.rab) {
      if (r.sign || r.kits || r.q || r.away || S.away(r)) continue;
      const p = S.pen(g, r.pen),
        m = p ? p.muck : 1,
        x = (rnd(g) * (has(g, 'quietroom') ? 1.5 : 1)) / way(g).ill;
      let k = null,
        why;
      if (r.missHay) k = x < 0.4 ? 'gut' : null;
      else if (r.damp && x < 0.3) {
        k = 'chest';
        why = 'wet';
      } else if (m >= 3)
        k = hotd
          ? x < 0.45
            ? 'flies'
            : null
          : x < (r.trait === 'clumsy' ? 0.5 : 0.3)
            ? 'foot'
            : wet && x < 0.5
              ? 'chest'
              : null;
      else if (d - r.day >= 1 && d - r.day <= 3 && x < (r.pen === 'Q' || has(g, 'cottage') ? 0.05 : 0.1)) k = 'drops';
      else if (r.coat.fur > 1.8 && S.season(d) % 2 === 0 && x < 0.05 && !(r.brushed && d - r.brushed < 10)) k = 'mat';
      else if (d - Math.max(r.day, r.trim || 0) > 17 && x < 0.07) k = 'nails';
      /* the hard way: even somebody who's well looked after can go down with something. There's always a reason, and something that makes it less likely */
      else if (way(g).ill > 1 && !unwell && d - r.day > 3) {
        why = S.catches(g, r);
        k = why && (why === 'damp' ? 'chest' : 'drops');
        unwell = !!k;
      }
      r.missHay = r.damp = 0;
      /* nothing that can't wait in the first week */
      if (k && d < 8 && D.SIGNS[k].now) k = null;
      if (k) {
        r.sign = why ? { k, d: 0, why } : { k, d: 0 };
        if (k === 'nails') r.trim = d;
      }
    }
    S.dayLife(g, at);
    S.priceDay(g);
    S.jarDay(g);
    S.landDay(g);
    const quiet = S.quietReady(g);
    if (quiet) at(1000, 'win');
    /* people and calls. Better kept rabbits all over the county mean a quieter phone */
    g.later
      .filter(l => l.day <= d)
      .forEach((l, i) => (l.back ? at(690, 'return', { id: l.back }) : S.comes(at, 600 + i * 70, l.c)));
    g.later = g.later.filter(l => l.day > d);
    S.nameDay(g);
    S.fansDay(g);
    const b = d > 2 && !g.wait && !quiet ? S.beatFor(g) : null;
    let star = 0;
    if (d === 2) {
      at(640, 'ring', { c: { k: 'call', star: 'first' } });
      S.beat(g, 'phone');
      star = 1;
    } else {
      const sam = S.samAt(g);
      if (sam) {
        at(sam, 'ring', { c: { k: 'call', star: 'sam' } });
        S.beat(g, 'sam');
        star = 1;
      }
      if (b) at(S.beatAt(g, b), 'beat', { id: b.id });
    }
    S.askers(g, at, star, quiet);
    const near = g.rab.filter(r => !r.away && !r.q && r.jabs && r.neut && !r.ill && r.hearts >= 2.2),
      open = g.apps.filter(a => (a.st === 'new' || a.st === 'fixing') && near.some(r => !!r.pair === !!a.pair)).length;
    for (let i = 0; i < (near.length > 3 ? 2 : 1); i++)
      if (near.length && open + i < 1 + near.length) {
        const first = !g.beats.app1,
          push = near.some(r => r.push);
        if (first && d < S.famsFrom(g)) break;
        if (first || push || rnd(g) < clamp(0.2 + g.S * 0.006 + g.trust * 0.07, 0.1, 0.85)) {
          if (first) S.beat(g, 'app1');
          at(first ? S.famAt(g) : (600 + rnd(g) * 200 + i * 60) | 0, 'app', {
            o: first
              ? { pair: 0, bad: 1, row: 'space', i: 0 }
              : push
                ? { pair: near.find(r => r.push).pair ? 1 : 0 }
                : {}
          });
        }
      }
    for (const a of g.apps) {
      if (a.st === 'booked' && a.when <= d && d < (g.pause || 0)) a.when = g.pause;
      if (a.st === 'fixing' && a.back <= d) at(620, 'appback', { id: a.id });
      if (a.st === 'booked' && a.when <= d) at(840, 'goodbye', { id: a.id });
    }
    /* a family who want a pair, when there is no pair: they look elsewhere, and nobody minds */ for (const a of g.apps.filter(
      a => a.st === 'new' && !a.held && d - a.day > 2 && !S.kin(g, a).length
    )) {
      S.appNo(g, a);
      note(
        g,
        D.FAMILIES[a.fam][0] +
          ' found ' +
          (a.pair ? WORDS.sim.aPair : WORDS.sim.aRabbit) +
          WORDS.sim.atAnotherRescueGood
      );
    }
    const lost = g.apps.filter(a => a.st === 'new' && a.until < d);
    for (const a of lost) {
      S.appNo(g, a);
      g.good = Math.max(0, g.good - 0.4);
      trust(g, -0.08, a.held ? WORDS.sim.youAskedAFamily : WORDS.sim.aFamilyGaveUp);
      note(g, D.FAMILIES[a.fam][0] + (a.held ? WORDS.sim.waitedAsLongAs : WORDS.sim.gaveUpWaitingFor));
    }
    if (has(g, 'office'))
      for (const k in D.SUP)
        if (S.daysLeft(g, k) < 3 && !S.coming(g, k)) {
          const l = { [k]: S.orderFor(g, k) },
            c = S.orderCost(g, l);
          if (g.cash - c > 20) {
            S.pay(g, WORDS.sim.foodHayAndLitter, -c);
            S.placed(g, l);
          }
        }
    if (g.bedDay && d - (g.lastGreens || g.bedDay) >= 14 && d - g.bedDay >= 14) S.trophy(g, 'grown');
    S.leftDay(g);
    S.saleDay(g, at);
    S.herDay(g);
    if (g.visit === d) at(S.VISIT, 'visit');
    if (d > 3 && g.stash.length < D.STASH.length && rnd(g) < 0.24) at(780, 'stash');
    {
      const p = g.promise,
        r = p && p.why === 'vet' && S.rabbit(g, p.at);
      if (p && !p.met && p.why === 'vet') {
        if (!r) {
          g.promise = null;
          note(g, WORDS.sim.theMoneyFor + S.whyName(p) + WORDS.sim.wentToTheNext);
        } else if (!S.vetCost(g, r)) S.vowMet(g, 'vet', p.at);
      }
    }
    if (g.promise && !g.promise.met && d > g.promise.by) {
      trust(g, -0.4, WORDS.sim.peopleAskedWhatHappened);
      g.good = Math.max(0, g.good - 1.5);
      note(g, WORDS.sim.youRaisedMoneyFor + S.whyName(g.promise) + WORDS.sim.andItNeverHappened);
      g.promise = null;
    }
    if (g.promise && !g.promise.met && d === g.promise.by - 3)
      note(g, WORDS.sim.peopleAreAskingAbout + S.whyName(g.promise) + WORDS.sim.youPromised);
    S.momDay(g);
    S.spDay(g);
    S.toolDay(g);
    g.out.push({ k: 'morning' });
    return g;
  };

  /* ---------- the end of the day: what was done, what was not, and what that means ---------- */
  S.endDay = g => {
    const L = [],
      T = g.today,
      bad = [],
      desk = S.on(
        g,
        'desk'
      ); /* anyone who rang while you were not there. Somebody on the phone means it is only a message */
    bad.push(...S.missing(g));
    g.call = null;
    g.door = null;
    g.voice = [];
    for (const c of bad) {
      if (c.k === 'call')
        g.later.push({ day: g.day + 1, c: { ...c, again: (c.again || 0) + (desk ? 0 : 1), held: (c.held || 0) + 1 } });
      if (desk || g.grace === g.day) continue;
      trust(g, S.calmer(g, -0.14), c.gate ? WORDS.sim.somebodyWaitedAtThe : WORDS.sim.nobodyAnsweredThePhone);
      g.stats.missed++;
      g.S = Math.max(5, g.S - 0.6);
    }
    g.later = g.later.filter(l => !l.c || (l.c.again || 0) < 3 || l.c.star);
    for (const e of g.q) {
      if (['bring', 'deliver', 'built', 'post', 'return', 'help', 'win', 'nurse'].includes(e.k)) S.happen(g, e);
      if (e.k === 'goodbye') {
        const a = g.apps.find(x => x.id === e.id);
        if (a) a.when = g.day + 1;
      }
      if (e.k === 'beat') g.wait = e.id;
    }
    g.q = [];
    /* the vet's visit, whether or not she'd got here yet. If it's left, nobody can ever ask her again */
    if (g.visit && g.visit <= g.day) {
      g.visit = null;
      g.visitOff = g.day + 2;
      g.visitMiss = 1;
      trust(g, -0.2, WORDS.sim.youMissedTheVet);
    }
    if (g.wait && S.isTwist(g.wait)) {
      const b = S.beatOf(g.wait);
      if (b.forced)
        g.force.push({
          id: b.id,
          day: g.day + (g.twon === undefined ? 1 : 7),
          r: g.twr,
          ...(g.twon === undefined ? null : { on: g.twon })
        });
      else {
        g.tw[b.id] = g.day;
        trust(g, -0.05, WORDS.sim.somebodyWaitedAtThe);
      }
      g.wait = null;
      g.twr = null;
    }
    for (const a of g.apps) if (a.st === 'booked' && a.when <= g.day) a.when = g.day + 1;
    /* nobody reads a form again once the family's had a week, unless the rabbit's on the way back. Keeping them all would fill the phone up after a few years */
    g.apps = g.apps.filter(a => a.st !== 'home' || a.ret || g.day - a.homeDay < 7);
    if (g.plan && g.plan.day <= g.day) {
      g.good = Math.max(0, g.good - 1);
      trust(g, -0.15, WORDS.sim.youDidNotTurn);
      note(g, WORDS.sim.youMissedThe + D.EVENTS[g.plan.k].n.toLowerCase() + '.');
      g.plan = null;
    }
    if (g.morn && g.morn.day <= g.day) {
      note(g, WORDS.sim.missedMorning, { bad: 1 });
      g.morn = null;
    }
    let hit = 0,
      perfect = 1;
    for (const p of g.pens) {
      const n = S.inPen(g, p);
      if (!n.length) continue;
      /* somebody had to go to the vet's in a hurry, so whatever didn't get done is forgiven */
      const m = g.grace === g.day ? [] : wants(g, p).filter(j => !p.j[j]),
        H = m.includes('hay'),
        H2 = m.includes('hay2');
      if (m.length) {
        perfect = 0;
        T.miss += m.length;
        L.push({ pen: p.id, who: n.map(r => r.name).join(' and '), m: m.map(j => S.jobName(g, p, j)) });
      }
      for (const r of n) {
        if (H && H2) {
          well(r, -24);
          r.missHay = 1;
        } else if (H || H2) well(r, -8);
        if (m.includes('water')) well(r, -15);
        well(r, -4 * ((m.includes('greens') ? 1 : 0) + (m.includes('greens2') ? 1 : 0)));
        if (m.includes('tidy') && p.muck > 1) well(r, -6);
        if (m.includes('ice')) well(r, -22);
        if (m.includes('dry')) {
          well(r, -10);
          r.damp = 1;
        }
        if (!m.length) well(r, 4);
        if (m.includes('wound') && m.includes('wound2') && r.rest > 0) {
          r.rest = 2;
          const c = Math.round(80 * S.easy(g));
          S.pay(g, WORDS.sim.vetAndGroomer, -c);
          note(g, r.name + WORDS.sim.sStitchesNeededThe(c));
        }
        if (m.includes('nest')) well(r, -8);
      }
      hit +=
        (H && H2 ? 0.2 : H || H2 ? 0.05 : 0) +
        (m.includes('water') ? 0.14 : 0) +
        (m.includes('greens') ? 0.03 : 0) +
        (m.includes('greens2') ? 0.03 : 0) +
        (m.includes('tidy') ? 0.04 : 0) +
        (m.includes('ice') ? 0.15 : 0) +
        (m.includes('dry') ? 0.05 : 0) +
        (m.includes('care') ? 0.04 : 0);
      S.illNight(g, p, m);
    }
    if (hit) trust(g, -Math.min(0.75, hit), WORDS.sim.rabbitsWaitedTooLong);
    else if (perfect) trust(g, 0.035, WORDS.sim.everyJobDone);
    g.perfect = perfect ? (g.perfect || 0) + 1 : 0;
    if (perfect) S.count(g, 'perfect');
    trust(g, -Math.max(0, g.trust - 2) * 0.02 * (0.7 + 0.3 * g.ch));
    for (const r of [g.ivy, ...g.rab])
      if (r.sign) {
        r.sign.d++;
        const seen = r.sign.seen;
        well(r, [0, -10, -18, -30][Math.min(3, r.sign.d)] * (seen ? 1.2 : 1));
        /* Rebecca comes out to Ivy by herself. Everybody else depends on you: js/poorly.js */
        if (r !== g.ivy) r.well = Math.max(r.well, 8);
        else if (r.sign.d >= 3 || (r.sign.d >= 2 && D.SIGNS[r.sign.k].now)) {
          const c = D.SIGNS[r.sign.k].now ? 190 : 130;
          S.pay(g, WORDS.sim.emergencyVet, -c);
          trust(g, -0.4, WORDS.sim.aRabbitWasUnwell);
          r.well = Math.max(r.well, 42);
          note(g, S.say(WORDS.sim.theVetCameOut + c + WORDS.sim.sWillBeFine, r), { bad: 1 });
          S.vetXp(g, -2);
          r.sign = null;
        }
      }
    S.cotNight(g);
    S.nightLife(g);
    S.ivyNight(g);
    for (const r of g.rab)
      if (r.kits) {
        r.kits--;
        if (!r.kits) {
          g.rab = g.rab.filter(x => x !== r);
          g.S += 6;
          trust(g, 0.25, WORDS.sim.aWholeLitterSafe);
          note(g, S.say(WORDS.sim.andHerBabies, r));
          g.beats.litter = g.day;
        }
      }
    /* money in and out */
    S.billNight(g);
    /* nobody's counted the tins, so it's done now */
    S.tinsCount(g);
    if (S.wd(g.day) === 0 && g.day > 7 && g.update && g.day - g.update < 15)
      S.pay(g, WORDS.sim.giftsByPost, Math.round(S.fans(g) * 0.35 * (g.trust / 3) * S.kindness(g)));
    g.good = Math.min(6, g.good + 0.16);
    g.S = clamp(g.S + (g.trust > 1.5 ? (0.22 * g.trust) / 3 : -1) - g.S * 0.003, 5, 9999);
    /* Ivy's review: her five thumps */
    let th = 1;
    if (perfect) th++;
    if (g.ivy.sat === g.day) th++;
    if (!T.wrong && T.right) th++;
    const iv = S.pen(g, 'ivy'),
      w = S.weather(g).k;
    if (iv.j.hay && iv.j.hay < 540) th++;
    if (T.miss > 4) th = 1;
    const mine =
      g.ivy.sat === g.day
        ? g.ivy.lv >= 3
          ? 'stroke'
          : 'sat'
        : !iv.j.hay
          ? 'supper'
          : iv.j.hay > 660
            ? 'late'
            : g.day > 3
              ? 'none'
              : iv.j.hay < 540
                ? 'early'
                : 'quiet';
    /* what she noticed. The big things first, then whatever she has not mentioned lately */
    const seen = [
        T.gone && 'home',
        T.sale && 'sale',
        T.newbie && 'newbie',
        T.bond && 'bond',
        T.heal && 'heal',
        w === 'rain' && 'rain',
        w === 'hot' && 'hot',
        (w === 'frost' || w === 'snow') && 'cold',
        g.help.some(h => h.duty !== 'off') && 'team',
        g.rab.length > 2 && !S.freePen(g) && 'full',
        mine,
        mine,
        iv.j.hay && iv.j.hay < 540 && 'early'
      ]
        .filter(Boolean)
        .filter(k => k !== g.lastKey),
      key = T.miss > 4 ? 'bad' : T.gone && g.lastKey !== 'home' ? 'home' : seen.length ? pick(g, seen) : mine;
    g.lastKey = key;
    const review = { th, t: D.REVIEW[key][deal(g, 'rv' + key, D.REVIEW[key].length)] };
    if (th >= 5) g.S += 1;
    /* sleep. Working late means waking up tired */
    const late = g.min >= END - 5;
    you(g, g.min < 1080 ? 40 : g.min < 1170 ? 33 : late ? 18 : 26);
    const tired = g.you < 20;
    if (tired) note(g, S.alone(g) ? WORDS.sim.youAreWornOut : WORDS.sim.youAreWornOutHave);
    const wk = S.wd(g.day) === 6;
    if (wk) {
      g.lastWeek = { ...g.week, end: g.day };
      g.week = { in: {}, out: {} };
    }
    const sum = {
      day: g.day,
      L,
      perfect,
      miss: T.miss,
      bad: bad.length,
      trust: [T.wasTrust, g.trust],
      cash: [T.wasCash, g.cash],
      sup: [Math.max(0, T.wasS - (g.S0 || 0)), Math.max(0, g.S - (g.S0 || 0))],
      why: g.why.slice(),
      review,
      late,
      win: g.won === g.day,
      aim: g.aim ? { ...g.aim } : null,
      week: wk
    };
    if (wk) g.aim = null;
    /* second chances */
    g.debt = g.cash < 0 ? g.debt + 1 : 0;
    const wl = [g.ivy, ...g.rab.filter(r => !r.ill && !r.sign)],
      wa = wl.reduce((n, r) => n + r.well, 0) / wl.length;
    g.wellAvg = wa;
    g.low = wa < 32 ? (g.low || 0) + 1 : 0;
    const le = g.letter;
    if (le) {
      if (perfect) le.good++;
      let fin = null;
      if (le.k === 'money') {
        if (g.cash >= 0) fin = 1;
      } else if (le.good >= 5) fin = 1;
      if (!fin && g.day >= le.until) fin = -1;
      if (fin === 1) {
        g.letter = null;
        if (le.k !== 'money') g.trust = Math.max(g.trust, 1.6);
        g.low = 0;
        sum.saved = le.k;
      } else if (fin === -1) {
        if (way(g).safe) {
          g.letter = null;
          g.debt = 0;
          if (le.k === 'money') g.cash = Math.max(g.cash, 40);
          else g.trust = Math.max(1.2, g.trust);
          for (const r of [g.ivy, ...g.rab]) r.well = Math.max(50, r.well);
          sum.rescued = le.k;
        } else {
          g.over = { k: le.k, day: g.day };
          sum.over = le.k;
        }
      }
    } else {
      const k = g.debt >= way(g).debt ? 'money' : g.trust < 0.5 ? 'trust' : (g.low || 0) >= 2 ? 'rabbits' : null;
      if (k && !(k === 'rabbits' && g.rab.length < 2 && g.ivy.well > 40)) {
        g.letters++;
        g.letter = { k, day: g.day, until: g.day + (k === 'money' ? way(g).days : 7), good: 0, no: g.letters };
        if (k === 'money' && way(g).whip && g.letters === 1 && (g.homes > 0 || g.trust >= 2.5)) {
          S.pay(g, WORDS.sim.villageWhipRound, 120);
          g.letter.whip = 1;
        }
        sum.letter = k;
      }
    }
    if (g.debt && way(g).debt - g.debt === 2) sum.warn = WORDS.sim.twoMoreDaysIn;
    else if (g.debt === 1) sum.warn = WORDS.sim.youOweMoneyRaise;
    else if (g.trust < 1.2 && !g.letter) sum.warn = WORDS.sim.peopleAreLosingTrust;
    g.pens = g.pens.filter(p => !p.spare || S.inPen(g, p).length);
    sum.close = S.close(g);
    g.day++;
    g.ended = 1;
    sum.next = S.tomorrow(g);
    g.hist = [...(g.hist || []), [g.day - 1, Math.round(g.cash), +g.trust.toFixed(2), Math.round(wa), g.homes]].slice(
      -120
    );
    return sum;
  };
  /* going back to a Sunday. If a letter had come by then, its days start again, or there'd be nothing you could do about it */
  S.goBack = g => {
    const le = g.letter;
    if (le) {
      le.day = g.day - 1;
      le.until = le.day + (le.k === 'money' ? way(g).days : 7);
      le.good = 0;
    }
    return g;
  };
  S.tomorrow = g => {
    const l = [],
      d = g.day,
      w = S.weather(g, d);
    l.push([S.WEATHER[w.k] + ', ' + w.t + ' degrees', w.k === 'hot' ? WORDS.sim.pensNeedCooling : '']);
    if (g.orders.some(o => o.day === d)) l.push([WORDS.sim.aDeliveryAt9, '']);
    if ((g.build || []).some(b => b.day <= d))
      l.push([D.SHOP[g.build.find(b => b.day <= d).k].n + WORDS.sim.willBeReady, '']);
    if (g.plan && g.plan.day === d) l.push([D.EVENTS[g.plan.k].n, WORDS.sim.leaveBy + S.goAt(g.plan.k)[4]]);
    if (g.visit === d) l.push([WORDS.sim.theVetsVisit + S.VISITAT, WORDS.sim.finishTheRoundFirst]);
    if (g.sale && g.sale.st === 'coming' && g.sale.day === d)
      l.push([WORDS.asking.isBringing(S.giver(g), S.thing(g).n, WORDS.asking.tomorrow), '']);
    for (const a of g.apps) {
      if (a.st === 'booked' && a.when === d && !S.famWaits(g, a))
        l.push([
          D.FAMILIES[a.fam][0] + (/^The | and /.test(D.FAMILIES[a.fam][0]) ? ' are' : ' is') + ' coming, 14:00',
          ''
        ]);
      if (a.st === 'fixing' && a.back === d) l.push([D.FAMILIES[a.fam][0] + WORDS.sim.willWriteBack, '']);
    }
    l.push(...S.ahead(g));
    for (const k in D.SUP)
      if (S.daysLeft(g, k) < 1.6 && !S.coming(g, k))
        l.push([D.SUP[k].n + (k === 'pellets' ? ' are' : ' is') + WORDS.sim.runningOut, WORDS.sim.orderSome]);
    return l;
  };

  /* ---------- what should I do now? Used by the job list, and by Ivy when you are stuck. [text, where, urgent] ---------- */
  S.own = n => (n = n.replace(/^The /, 'the ')) + (/s$/.test(n) ? "'" : "'s");
  S.todo = g => {
    const l = [],
      add = (t, w, u) => l.push({ t, w, u });
    if (g.call)
      add(
        S.chatty(g.call) ? WORDS.sim.isRinging(S.ringName(g.call)) : WORDS.sim.answerThePhone,
        'phone',
        S.chatty(g.call) ? 0 : 2
      );
    if (g.door) add(WORDS.sim.somebodyIsAtTheGate, 'visitor', 2);
    if (g.held) add(g.held.back ? WORDS.sim.somebodysBroughtBack : WORDS.sim.seeWhoIsInThe, 'visitor', 2);
    for (const a of S.famHere(g).slice(0, 1)) {
      const r = S.rabbit(g, a.r[0]);
      if (r) add(WORDS.sim.sayGoodbyeTo + r.name, 'visitor', 2);
    }
    if (g.wait)
      (S.beatOf(g.wait) || {}).who === 'letter'
        ? add(WORDS.sim.aLetterHasCome, 'post', 1)
        : add(WORDS.sim.somebodyIsAtThe, 'visitor', 1);
    if (g.mail && g.mail.st === 'here') add(WORDS.post.seeThePostman, 'visitor', 0);
    if (g.plan && g.plan.day === g.day && g.min <= S.goAt(g.plan.k)[1])
      add(
        D.EVENTS[g.plan.k].n + WORDS.sim.leaveBy2 + S.goAt(g.plan.k)[4],
        'gate',
        g.plan.k === 'night' && g.min < 1035 ? 0 : 2
      );
    const seen = g.rab.find(r => r.sign && r.sign.seen);
    /* somebody you know is poorly, and what it is */
    const ail = g.rab.find(
      r => !S.away(r) && S.ails(r).some(x => x.a === 'ill' || (x.a === 'sign' && (x.o.told || x.o.w > 0)))
    );
    if (ail) add(WORDS.poorly.ringAbout(ail.name), ail.pen, 2);
    else if (seen) add('Treat ' + seen.name, seen.pen, 2);
    S.todoLife(g, add);
    const n = g.pens.filter(p => S.jobs(g, p).length).length;
    if (n)
      add(
        (g.min < DUSK ? WORDS.sim.morningRound : WORDS.sim.eveningRound) +
          ': ' +
          n +
          (n > 1 ? ' pens' : ' pen') +
          ' left',
        'pen',
        (g.min > 660 && g.min < DUSK) || g.min > 1140 ? 2 : 1
      );
    if (g.visit === g.day && g.min < S.VISIT) add(WORDS.sim.theVetComesAt + S.VISITAT, 'pen', S.left(g) ? 2 : 1);
    for (const k in D.SUP)
      if (S.daysLeft(g, k) < 2.2 && !S.coming(g, k)) {
        add(
          D.SUP[k].n + (k === 'pellets' ? ' are' : ' is') + WORDS.sim.runningOut,
          'computer',
          S.daysLeft(g, k) < 1 ? 2 : 1
        );
        break;
      }
    if (g.voice.length) add(WORDS.sim.ringBackAMissed, 'phone', 1);
    if (g.rainAt && !has(g, 'cover') && g.pens.some(p => S.rainsOn(g, p) && S.inPen(g, p).length))
      add(WORDS.sim.keepTheRainOff, 'computer', 0);
    if (S.tinsHere(g)) add(WORDS.sim.countTheTins, 'tins', 1);
    const sg = g.rab.find(r => r.sign && !r.sign.seen && r.looked !== g.day);
    if (sg && sg.sign.tip)
      add(
        sg.sign.tip === 'you' ? WORDS.level.yourEyes(sg.name) : sg.sign.tip + WORDS.sim.isWorriedAbout + sg.name,
        sg.pen,
        2
      );
    else if (sg && g.ivy.lv >= 2) add(WORDS.sim.ivyIsStaringAt + sg.name, sg.pen, 1);
    const ap = g.apps.find(a => a.st === 'new' && !a.held) || g.apps.find(a => a.st === 'new' && S.suits(g, a));
    if (ap)
      add(
        ap.held
          ? WORDS.sim.somebodyIsReadyFor + D.FAMILIES[ap.fam][0].replace(/^The/, 'the')
          : 'Check ' + S.own(D.FAMILIES[ap.fam][0]) + ' form',
        'computer',
        1
      );
    const v = g.rab.find(r => (!r.jabs || !r.neut) && !r.q && !r.away && !r.kits && !r.ill && !S.away(r));
    if (v) add(v.name + WORDS.sim.needsTheVetPounds + S.vetCost(g, v), v.pen, 0);
    if (S.canVisit(g)) add(WORDS.sim.askForTheVets, 'board', 1);
    if (g.promise)
      g.promise.met
        ? add(WORDS.sim.promiseKeptShowPeople, 'computer', 0)
        : g.promise.by - g.day < 5 &&
          add(WORDS.sim.youPromised2 + S.whyName(g.promise), 'computer', g.promise.by - g.day < 2 ? 2 : 1);
    if (g.fundOpen && S.stallKnown(g) && !g.plan && g.cash < 260 && S.wd(g.day) < 6 && !S.bigDay(g, S.nextSat(g.day)))
      add(WORDS.sim.planSomethingForSaturday, 'computer', 0);
    if (g.owe > 1) add(WORDS.sim.makeThankYouCards + g.owe, 'computer', 0);
    const s = g.rab.find(r => r.sat !== g.day && r.hearts < 3 && !S.away(r));
    if (s) add(WORDS.sim.sitWith + s.name, s.pen, 0);
    if (g.ivy.sat !== g.day) add(WORDS.sim.sitWithIvy, 'ivy', 0);
    /* nothing about the stall until you've seen what a stall is */
    if (g.fundOpen && !S.stallKnown(g)) add(WORDS.sim.seeHowTheStall, 'computer', 0);
    else if (g.min < DUSK) {
      if (g.sale && g.sale.st === 'here') add(WORDS.asking.seeWhat(S.giver(g)), 'visitor', 1);
      else if (!S.canAskFor(g) || (g.sale && g.sale.st === 'asked')) add(WORDS.sim.askForThingsTo, 'computer', 0);
      if (!S.canMake(g)) add(WORDS.sim.makeSomethingForThe, 'make', 0);
      if (S.sacks(g)) add(WORDS.sim.bagUpTheMuck, 'heap', 0);
    }
    if (g.min >= DUSK && !S.left(g)) add(WORDS.sim.allDoneLockUp, 'door', 0);
    return l.sort((a, b) => b.u - a.u);
  };
  /* the opening was told differently before. Anybody part way through it starts the new one, or carries on from the sign */
  const reopen = g => {
    if (g.op) return;
    g.op = 2;
    if (g.opening >= 9 || g.day > 2) {
      g.beats.flowers = g.beats.flowers || 2;
      return;
    }
    if (g.opening >= 8) g.beats.flowers = 2;
    else if (g.day < 2) g.opening = 0;
    else if (g.opening < 6) g.opening = 5;
  };
  S.check = g => {
    /* cards start clean now, so there's no last one to keep */
    delete g.cardLook;
    reopen(g);
    /* tidy up old saves, and start the next day if the game was closed on the evening page */ const f = S.fresh(),
      /* from before people rang for a chat: they already know Rebecca */
      old = !g.rings;
    if (!g.land) {
      g.land = {};
      if (g.ch >= 2) g.land.meadow = g.day;
      if (g.won) {
        g.land.field = g.land.orchard = g.day;
        g.own.field = 1;
      }
      g.specs = S.SPEC.filter(k => has(g, k));
    }
    if (!g.price) g.price = g.homes || g.beats.app1 || g.stats.raised ? { fee: 60 } : {};
    S.priceAgain(g);
    if (g.plan && typeof g.plan.made === 'number') {
      g.made = [];
      for (let i = 0; i < g.plan.made; i++) g.made.push({ k: 'pot', q: 2, n: 1, day: g.day });
      delete g.plan.made;
    }
    for (const k in f) if (g[k] === undefined) g[k] = f[k];
    g.v = 2;
    g.build = g.build || [];
    g.album = g.album || [];
    g.night = g.night || [];
    g.later = g.later || [];
    S.boxGone(g);
    for (const r of g.rab) {
      r.know = r.know || (r.hearts > 1 ? { t: 1 } : {});
      r.tale = r.tale || 0;
      r.in = r.in || r.day;
      r.love = r.love ?? (hash(r.day, r.id.length, 1) * D.LOVES.length) | 0;
      r.fear = r.fear ?? (hash(r.day, r.id.length, 2) * D.FEARS.length) | 0;
      if (r.past === undefined) r.past = null;
      /* somebody whose friend's gone isn't half of a pair */
      if (r.pair && !g.rab.some(x => x.id === r.pair)) r.pair = null;
    }
    g.tally.homes = g.tally.homes || g.homes;
    for (const f of g.foster) if (f.n === 'Raj') f.n = g.foster.some(x => x.n === 'Robin') ? 'Morgan' : 'Robin';
    if (!g.beats.vet1 && (g.homes || g.day > 9 || g.rab.some(r => r.vet))) g.beats.vet1 = 1;
    if (old && g.beats.vet1) g.beats.vethi = g.beats.vet1;
    g.q = (g.q || []).filter(e => e.k !== 'brenda');
    /* Nutmeg's call used to be lost if the game was shut during it. If there's no sign of her anywhere, she rings again tomorrow */
    if (g.beats.phone && g.opening >= 9 && g.day < 9 && !g.gone.length && !g.over) {
      const from = D.STARS.nutmeg.from,
        been = [...g.rab, ...g.gone, ...Object.values((g.book || {}).r || {}).map(q => q.w || {})].some(
          r => r.from === from
        ),
        first = c => !!c && (c.star === 'first' || c.call === 'first');
      if (
        !been &&
        ![
          g.call,
          g.door,
          ...(g.voice || []),
          ...(g.q || []),
          ...(g.q || []).map(e => e.c),
          ...(g.later || []).map(l => l.c),
          ...(g.list || []).map(l => l.c)
        ].some(first)
      )
        g.later.push({ day: g.day + 1, c: { k: 'call', star: 'first' } });
    }
    /* there was a way to get a fifth run, and there's only ever been room for four */
    if (g.own && g.own.run > 4) g.own.run = 4;
    /* a visit day that went by before 0.33.0 */
    if (g.visit && g.visit < g.day) g.visit = null;
    /* news nobody's told you yet is kept. People who walk in are left out: M.settle puts them back by itself */
    const news = l =>
      (l || []).filter(
        e =>
          e &&
          !['morning', 'knock', 'goodbye', 'sale', 'postie', 'visit', 'hallam'].includes(e.k) &&
          !(e.k === 'beat' && (S.beatOf(g.wait) || {}).who !== 'letter') &&
          !(e.k === 'ring' && !g.call)
      );
    g.out = g.opening < 9 ? [] : news(g.out);
    /* the end of the story's owed to you until you've seen it */
    if (g.endDue && !g.out.some(e => e.k === 'win')) g.out.push({ k: 'win' });
    if (g.ended && !g.over && !g.eve) {
      S.startDay(g);
      g.out = news(g.out);
    }
    return g;
  };
  root.Sim = S;
  if (typeof module !== 'undefined') {
    module.exports = S;
    require('./life.js');
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
