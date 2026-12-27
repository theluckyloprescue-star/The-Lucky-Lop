/* The Lucky Lop: setting prices, what happens when they are wrong, and saving up for something.
   Every price has a wide range you may choose from and a smaller one that works well. Nothing is blocked, and everything can be changed back.
   The numbers here were tested on a few hundred pretend games: see DESIGN_REVIEW.md before changing them */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { note, trust } = S.k,
    { hash } = S,
    { min, max, round } = Math,
    clamp = (v, a, b) => max(a, min(b, v));

  /* lo to hi is what you may choose, a to b is the good range, d is what a rescue from before prices were yours starts with */
  D.PRICES = {
    fee: {
      n: WORDS.prices.adoptionFee,
      per: WORDS.prices.forEachRabbit,
      lo: 20,
      hi: 100,
      step: 5,
      a: 50,
      b: 75,
      d: 60,
      who: 'vet',
      say: 'fee',
      pic: 'house'
    },
    cup: {
      n: WORDS.prices.aCupcake,
      lo: 0.25,
      hi: 3,
      step: 0.25,
      a: 1,
      b: 1.5,
      who: 'brenda',
      say: 'cake',
      pic: 'cup'
    },
    slice: {
      n: WORDS.prices.aSliceOfCake,
      lo: 0.5,
      hi: 4,
      step: 0.25,
      a: 1.5,
      b: 2.5,
      who: 'brenda',
      say: 'cake',
      pic: 'slice'
    },
    whole: {
      n: WORDS.prices.aWholeCake,
      lo: 4,
      hi: 20,
      step: 1,
      a: 8,
      b: 12,
      who: 'brenda',
      say: 'cake',
      pic: 'whole'
    },
    bits: {
      n: WORDS.prices.oddsAndEnds,
      per: 'each',
      lo: 0.5,
      hi: 5,
      step: 0.5,
      a: 1.5,
      b: 2.5,
      who: 'keith',
      say: 'bits',
      pic: 'box'
    },
    card: {
      n: WORDS.prices.aHandmadeCard,
      lo: 0.5,
      hi: 4,
      step: 0.5,
      a: 1.5,
      b: 2.5,
      who: 'brenda',
      say: 'made',
      pic: 'card'
    },
    pot: { n: WORDS.prices.aPaintedPot, lo: 1, hi: 8, step: 0.5, a: 2.5, b: 4, who: 'keith', say: 'made', pic: 'pot' },
    herb: {
      n: WORDS.prices.aPotOfHerbs,
      lo: 1,
      hi: 8,
      step: 0.5,
      a: 2.5,
      b: 4,
      who: 'keith',
      say: 'made',
      pic: 'herb'
    },
    flags: {
      n: WORDS.prices.aStringOfBunting,
      lo: 2,
      hi: 15,
      step: 1,
      a: 6,
      b: 9,
      who: 'brenda',
      say: 'made',
      pic: 'flags'
    },
    toy: { n: WORDS.prices.aRabbitToy, lo: 1, hi: 9, step: 0.5, a: 3, b: 5, who: 'keith', say: 'made', pic: 'toy' },
    night: {
      n: WORDS.prices.aTicket,
      per: WORDS.prices.forEachPerson,
      lo: 1,
      hi: 12,
      step: 1,
      a: 4,
      b: 6,
      who: 'sam',
      say: 'night',
      pic: 'ticket'
    },
    tea: {
      n: WORDS.prices.teaAndABiscuit,
      lo: 1,
      hi: 6,
      step: 0.5,
      a: 2,
      b: 3.5,
      who: 'brenda',
      say: 'cake',
      pic: 'mug'
    }
  };
  /* what each stall needs a price for */
  D.PRICED = { cake: ['cup', 'slice', 'whole'], boot: ['bits'], night: ['night'] };

  /* ---------- reading a price ---------- */
  const mid = k => (D.PRICES[k].a + D.PRICES[k].b) / 2,
    own = g => (g.price = g.price || {});
  S.tag = (g, k) => own(g)[k];
  S.priceOf = (g, k) => own(g)[k] ?? D.PRICES[k].d ?? mid(k);
  S.fee = g => S.priceOf(g, 'fee');
  S.priceStart = k => {
    const p = D.PRICES[k];
    return round((p.d ?? mid(k)) / p.step) * p.step;
  };
  S.unset = (g, l) => l.filter(k => own(g)[k] === undefined);
  S.setPrice = (g, k, v) => {
    const p = D.PRICES[k],
      was = own(g)[k];
    g.price[k] = clamp(round(v / p.step) * p.step, p.lo, p.hi);
    if (was !== g.price[k]) {
      g.priced = g.priced || {};
      g.priced[k] = g.day;
    }
  };
  /* 0 far too low, 1 low, 2 good, 3 high, 4 far too high */
  S.priceMood = (k, v) => {
    const p = D.PRICES[k];
    if (k === 'fee') return v < 40 ? 0 : v < p.a ? 1 : v <= p.b ? 2 : v <= 85 ? 3 : 4;
    const r = v / mid(k);
    return v >= p.a && v <= p.b ? 2 : r < 0.6 ? 0 : r < 1 ? 1 : r < 1.5 ? 3 : 4;
  };
  S.priceSay = (k, v) => D.PRICESAY[D.PRICES[k].say][S.priceMood(k, v)];
  /* what the takings are worth at this price, next to the middle of the good range */
  const CURVE = [
    [0.5, 0.6],
    [0.58, 0.7],
    [0.75, 0.9],
    [0.83, 0.95],
    [1, 1],
    [1.17, 1.1],
    [1.25, 1.12],
    [1.33, 0.98],
    [1.42, 0.82],
    [1.58, 0.6],
    [1.75, 0.45],
    [2.2, 0.25]
  ];
  const along = x => {
    if (x <= CURVE[0][0]) return (CURVE[0][1] * x) / 0.5;
    for (let i = 1; i < CURVE.length; i++)
      if (x <= CURVE[i][0]) {
        const [a, b] = CURVE[i - 1],
          [c, d] = CURVE[i];
        return b + ((d - b) * (x - a)) / (c - a);
      }
    return CURVE[CURVE.length - 1][1];
  };
  S.pull = (g, k) => along(S.priceOf(g, k) / mid(k));
  const SHARE = {
    cake: [
      ['cup', 0.35],
      ['slice', 0.35],
      ['whole', 0.3]
    ],
    boot: [['bits', 1]],
    night: [['night', 1]]
  };
  S.stallPull = (g, k) => (SHARE[k] || []).reduce((n, [x, s]) => n + S.pull(g, x) * s, 0) || 1;
  S.stallRatio = (g, k) => (SHARE[k] || []).reduce((n, [x, s]) => n + (S.priceOf(g, x) / mid(x)) * s, 0) || 1;
  /* the chance that one thing you made is sold: cheap things always go */
  S.willSellAt = r => min(1, along(r) / r);
  S.willSell = (g, k) => S.willSellAt(S.priceOf(g, k) / mid(k));
  S.worth = r => along(r);

  /* what was sold, and what came home. It adds up to the takings, and the rest was in the tin */
  S.soldList = (g, k, take) => {
    const l = (SHARE[k] || []).map(([x, s]) => {
      const p = S.priceOf(g, x),
        n = Math.floor((take * s) / p),
        w = S.willSell(g, x);
      return { k: x, p, n, left: w < 0.97 ? max(1, round(n / w) - n) : 0, out: S.priceOf(g, x) / mid(x) < 0.7 };
    });
    return { l, tin: round((take - l.reduce((a, x) => a + x.n * x.p, 0)) * 100) / 100 };
  };
  /* after a stall, people talk about what it cost */
  S.stallTalk = (g, k) => {
    const r = S.stallRatio(g, k),
      soft = g.mode === 'gentle' ? 0.5 : 1;
    if (r > 1.34) {
      g.steep = g.day;
      g.good = max(0, g.good - 0.5 * soft);
      return -1;
    }
    if (r < 0.7) {
      g.good = min(6, g.good + 0.15);
      return 1;
    }
    return 0;
  };
  S.steepNow = g => (g.steep && g.day - g.steep < 15 ? (g.mode === 'gentle' ? 0.92 : 0.85) : 1);

  /* ---------- the adoption fee ---------- */
  /* bad: how many more people write in without thinking. few: how many good families never write. week: what the village thinks of it. kind: how glad they are that it is low */
  S.feeFx = g => {
    const f = S.fee(g),
      s = g.mode === 'gentle' ? 0.5 : 1;
    return {
      bad: f < 50 ? min(0.6, (50 - f) * 0.03) * s : 0,
      few: (f <= 60 ? 0 : f <= 75 ? (f - 60) * 0.007 : 0.105 + (f - 75) * 0.035) * s,
      week: f > 75 ? (f - 75) * 0.01 * s : 0,
      kind: f >= 45 && f < 62 ? min(0.35, (62 - f) * 0.03) : 0
    };
  };
  const LOST = [WORDS.prices.fReadAboutThe, WORDS.prices.fRangToAsk, WORDS.prices.fWantedToWrite];
  S.famWrites = (g, o) => {
    const x = S.feeFx(g),
      push = g.rab.some(r => r.push);
    if (o.bad === undefined && x.bad && hash(g.seed, g.day, 310 + g.uid) < x.bad) o = { ...o, bad: 2 };
    if (x.few && g.day > 12 && !push && o.row === undefined && hash(g.seed, g.day, 320 + g.uid) < x.few) {
      g.uid++;
      g.today.few = (g.today.few || 0) + 1;
      if (!g.fewSaid || g.day - g.fewSaid > 5) {
        g.fewSaid = g.day;
        note(g, LOST[g.day % 3].replace('{f}', D.FAMILIES[S.k.deal(g, 'fam', D.FAMS)][0]));
      }
      return null;
    }
    return S.newApp(g, o);
  };
  /* Monday morning: what a week of that price has done */
  S.priceDay = g => {
    if (S.wd(g.day) !== 1 || g.day <= 12) return;
    const x = S.feeFx(g),
      f = S.fee(g);
    if (x.week) {
      trust(g, -x.week, WORDS.prices.peopleThinkTheAdoption);
      g.good = max(0, g.good - x.week * 6);
      note(g, WORDS.prices.peopleAreTalkingAbout(f));
    } else if (x.bad > 0.2 && !(g.cheapSaid && g.day - g.cheapSaid < 20)) {
      g.cheapSaid = g.day;
      note(g, WORDS.prices.atPoundsSomePeople(f));
    }
    if (x.kind) g.good = min(6, g.good + x.kind);
  };

  /* ---------- saving up. The jar shows what you could spend, after a week of hay and bills is kept back ---------- */
  S.weekFood = g => {
    let n = 0;
    const eat = g.pens.reduce((s, p) => s + S.eats(g, p), 0) || 0;
    for (const k in D.SUP)
      n += ((7 * eat * (k === 'greens' ? max(0.02, 1 - S.garden(g)) : 1)) / D.SUP[k].lasts) * S.supPrice(g, k);
    return n;
  };
  S.weekCost = g => round(S.weekFood(g) + 7 * S.bills(g));
  S.spareCash = g => max(0, round(g.cash - S.weekCost(g)));
  S.saveFor = (g, k) => {
    g.save = g.save === k ? null : k;
    g.jarSaid = 0;
  };
  S.jar = g => {
    const u = g.save && D.SHOP[g.save];
    if (!u || g.ch > 5) return null;
    const have = min(u.price, S.spareCash(g));
    return { k: g.save, n: u.n, price: u.price, have, full: have >= u.price, f: have / u.price };
  };
  S.jarDay = g => {
    if (g.save && !D.SHOP[g.save]) g.save = null;
    if (g.save && S.k.has(g, g.save) >= D.SHOP[g.save].max) g.save = null;
    const j = S.jar(g);
    if (j && j.full && !g.jarSaid) {
      g.jarSaid = g.day;
      note(g, WORDS.prices.thereIsEnoughIn + S.k.the(j.n) + '.');
    }
  };
  S.k.the = n =>
    /^(The|A|An) /.test(n)
      ? n.replace(/^(The|A|An) /, m => m.toLowerCase())
      : /^(Ivy|Roof|Air|Dig)/.test(n)
        ? n.replace(/^(Roof|Air|Dig)/, m => m.toLowerCase())
        : 'the ' + n.toLowerCase();
  /* how many days of hay and bills are left after spending this much */
  S.daysOf = (g, left) => max(0, Math.floor(left / max(1, S.weekCost(g) / 7)));
})(typeof globalThis !== 'undefined' ? globalThis : this);
