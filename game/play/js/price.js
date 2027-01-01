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

  /* lo to hi is what you may choose, halfway from a to b is what most places charge, d is what a rescue from before prices were yours starts with */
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
      lo: 0.5,
      hi: 2.5,
      step: 0.1,
      a: 1,
      b: 1.5,
      who: 'brenda',
      say: 'cake',
      pic: 'cup'
    },
    slice: {
      n: WORDS.prices.aSliceOfCake,
      lo: 0.8,
      hi: 4,
      step: 0.1,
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
      step: 0.5,
      a: 8,
      b: 12,
      who: 'brenda',
      say: 'cake',
      pic: 'whole'
    },
    bits: {
      n: WORDS.prices.oddsAndEnds,
      per: 'each',
      lo: 0.8,
      hi: 4,
      step: 0.1,
      a: 1.5,
      b: 2.5,
      who: 'keith',
      say: 'bits',
      pic: 'box'
    },
    card: {
      n: WORDS.prices.aHandmadeCard,
      lo: 0.8,
      hi: 4,
      step: 0.1,
      a: 1.5,
      b: 2.5,
      who: 'brenda',
      say: 'made',
      pic: 'card'
    },
    pot: {
      n: WORDS.prices.aPaintedPot,
      lo: 1,
      hi: 6.5,
      step: 0.25,
      a: 2.5,
      b: 4,
      who: 'keith',
      say: 'made',
      pic: 'pot'
    },
    herb: {
      n: WORDS.prices.aPotOfHerbs,
      lo: 1,
      hi: 6.5,
      step: 0.25,
      a: 2.5,
      b: 4,
      who: 'keith',
      say: 'made',
      pic: 'herb'
    },
    bag: {
      n: WORDS.prices.aBagOfGreens,
      lo: 0.5,
      hi: 3.5,
      step: 0.1,
      a: 1,
      b: 2,
      who: 'keith',
      say: 'made',
      pic: 'bag'
    },
    flags: {
      n: WORDS.prices.aStringOfBunting,
      lo: 2,
      hi: 15,
      step: 0.5,
      a: 6,
      b: 9,
      who: 'brenda',
      say: 'made',
      pic: 'flags'
    },
    toy: { n: WORDS.prices.aRabbitToy, lo: 1.5, hi: 8, step: 0.25, a: 3, b: 5, who: 'keith', say: 'made', pic: 'toy' },
    night: {
      n: WORDS.prices.aTicket,
      per: WORDS.prices.forEachPerson,
      lo: 2,
      hi: 10,
      step: 0.5,
      a: 4,
      b: 6,
      who: 'sam',
      say: 'night',
      pic: 'ticket'
    },
    tea: {
      n: WORDS.prices.teaAndABiscuit,
      lo: 1,
      hi: 5.5,
      step: 0.25,
      a: 2,
      b: 3.5,
      who: 'brenda',
      say: 'cake',
      pic: 'mug'
    },
    /* getting in at the bandstand. A new price goes at the end, or everybody's idea of what's fair would change */
    picnic: {
      n: WORDS.prices.thePicnic,
      per: WORDS.prices.forEachPerson,
      lo: 0.5,
      hi: 6,
      step: 0.25,
      a: 2,
      b: 3,
      who: 'maureen',
      say: 'picnic',
      pic: 'ticket'
    },
    poetry: {
      n: WORDS.prices.thePoetry,
      per: WORDS.prices.forEachPerson,
      lo: 0.5,
      hi: 7,
      step: 0.25,
      a: 2.5,
      b: 3.5,
      who: 'pemberton',
      say: 'poetry',
      pic: 'ticket'
    },
    fair: {
      n: WORDS.prices.theFair,
      per: WORDS.prices.forEachPerson,
      lo: 0.2,
      hi: 4,
      step: 0.1,
      a: 1.2,
      b: 1.8,
      who: 'brenda',
      say: 'fair',
      pic: 'ticket'
    },
    dance: {
      n: WORDS.prices.theDancing,
      per: WORDS.prices.forEachPerson,
      lo: 2,
      hi: 14,
      step: 0.5,
      a: 5,
      b: 7,
      who: 'keith',
      say: 'dance',
      pic: 'ticket'
    }
  };
  /* what each stall needs a price for */
  D.PRICED = { cake: ['cup', 'slice', 'whole'], boot: ['bits'], night: ['night'] };

  /* ---------- reading a price ---------- */
  const mid = k => (D.PRICES[k].a + D.PRICES[k].b) / 2,
    own = g => (g.price = g.price || {});
  S.tag = (g, k) => own(g)[k];
  /* what people round here think is fair. It's a bit more or a bit less in every rescue, so nobody can look the answer up */
  const NO = Object.keys(D.PRICES);
  S.fair = (g, k) => (k === 'fee' ? mid(k) : mid(k) * (0.9 + 0.2 * hash(g.seed, 901, NO.indexOf(k))));
  const ratio = (g, k) => S.priceOf(g, k) / S.fair(g, k);
  S.priceOf = (g, k) => own(g)[k] ?? D.PRICES[k].d ?? mid(k);
  S.fee = g => S.priceOf(g, 'fee');
  /* it starts too low, so where it ends up is always something you chose */
  S.priceStart = (g, k) => Math.ceil(S.zones(g, k)[0] / D.PRICES[k].step) * D.PRICES[k].step;
  S.unset = (g, l) => l.filter(k => own(g)[k] === undefined);
  /* what you make at the crafting table keeps the price you first gave it */
  S.kept = k => !!D.MADE[k];
  /* the green moved in 0.20.0. Anything a rescue had already priced for good, and that isn't in the green any more, gets asked about once more */
  S.priceAgain = g => {
    if (g.fairer) return;
    g.fairer = 1;
    for (const k in g.price || {}) if (S.kept(k) && S.priceMood(g, k, g.price[k]) !== 2) delete g.price[k];
  };
  S.setPrice = (g, k, v) => {
    const p = D.PRICES[k],
      was = own(g)[k];
    g.price[k] = clamp(round(round(v / p.step) * p.step * 100) / 100, p.lo, p.hi);
    if (was !== g.price[k]) {
      g.priced = g.priced || {};
      g.priced[k] = g.day;
    }
  };
  /* how a price feels to the people paying it. On the hard way, a bit over what's fair feels like a lot over */
  const feels = (g, r) => (r > 1 ? 1 + (r - 1) * S.way(g).dear : r);
  /* where the bar changes colour: red, orange, green, orange, red */
  S.zones = (g, k) => {
    if (k === 'fee') return [45, 55, 65, 80];
    const f = S.fair(g, k),
      d = S.way(g).dear;
    return [0.7, 0.91, 1 + 0.09 / d, 1 + 0.3 / d].map(x => x * f);
  };
  /* 0 far too low, 1 low, 2 good, 3 high, 4 far too high */
  S.priceMood = (g, k, v) => {
    const [a, b, c, d] = S.zones(g, k),
      e = 0.001;
    return v < a - e ? 0 : v < b - e ? 1 : v <= c + e ? 2 : v <= d + e ? 3 : 4;
  };
  S.priceSay = (g, k, v) => D.PRICESAY[D.PRICES[k].say][S.priceMood(g, k, v)];
  /* the chance that somebody buys it, next to what's fair. Everything cheap goes. Past the green it drops quickly */
  const SELL = [
    [0.91, 1],
    [1, 0.95],
    [1.09, 0.86],
    [1.2, 0.7],
    [1.3, 0.56],
    [1.45, 0.36],
    [1.7, 0.18],
    [2.2, 0.07]
  ];
  const sells = r => {
    if (r <= SELL[0][0]) return 1;
    for (let i = 1; i < SELL.length; i++)
      if (r <= SELL[i][0]) {
        const [a, b] = SELL[i - 1],
          [c, d] = SELL[i];
        return b + ((d - b) * (r - a)) / (c - a);
      }
    return SELL[SELL.length - 1][1];
  };
  /* what the takings come to on an ordinary day. The best of it's in the middle of the green, not at the top */
  S.worth = (g, r) => r * sells(feels(g, r)) * 1.1;
  S.pull = (g, k) => S.worth(g, ratio(g, k));
  /* over the green, how it goes depends on who turns up: some days you get away with it, and some days you don't. It evens out */
  S.luck = (g, k, n = 0) => {
    const s = clamp((feels(g, ratio(g, k)) - 1.09) / 0.25, 0, 1) * 0.5;
    return s ? (hash(g.seed, g.day, 430 + n) < 0.5 ? 1 + s : 1 - s) : 1;
  };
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
  S.stallRatio = (g, k) => (SHARE[k] || []).reduce((n, [x, s]) => n + ratio(g, x) * s, 0) || 1;
  S.stallLuck = (g, k) => (SHARE[k] || []).reduce((n, [x, s], i) => n + S.luck(g, x, i) * s, 0) || 1;
  /* the chance that one thing you made is sold */
  S.willSellAt = (g, r) => sells(feels(g, r));
  S.willSell = (g, k) => S.willSellAt(g, ratio(g, k));

  /* what was sold, and what came home. It adds up to the takings, and the rest was in the tin */
  S.soldList = (g, k, take) => {
    const l = (SHARE[k] || []).map(([x, s], i) => {
      const p = S.priceOf(g, x),
        n = Math.floor((take * s) / p),
        w = min(1, S.willSell(g, x) * min(1, S.luck(g, x, i)));
      return { k: x, p, n, left: w < 0.85 ? max(1, round(n / w) - n) : 0, out: ratio(g, x) < 0.7 };
    });
    return { l, tin: round((take - l.reduce((a, x) => a + x.n * x.p, 0)) * 100) / 100 };
  };
  /* after a stall, people talk about what it cost */
  S.stallTalk = (g, k) => {
    const r = feels(g, S.stallRatio(g, k)),
      soft = S.way(g).talk;
    if (r > 1.3) {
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
  S.steepNow = g => (g.steep && g.day - g.steep < 15 ? S.way(g).steep : 1);

  /* ---------- the adoption fee ---------- */
  /* bad: how many more people write in without thinking. few: how many good families never write. week: what the village thinks of it. kind: how glad they are that it is low */
  S.feeFx = g => {
    const f = S.fee(g),
      s = S.way(g).talk;
    return {
      bad: f < 55 ? min(0.6, (55 - f) * 0.025) * s : 0,
      few: (f <= 60 ? 0 : f <= 65 ? (f - 60) * 0.007 : 0.035 + (f - 65) * 0.02) * s,
      week: f > 80 ? (f - 80) * 0.0125 * s : 0,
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
  S.weekCost = g => round(S.weekFood(g) + S.due(g).a);
  S.spareCash = g => max(0, round(g.cash - S.weekCost(g)));
  S.saveFor = (g, k) => {
    g.save = g.save === k ? null : k;
    g.jarSaid = 0;
  };
  S.jar = g => {
    const u = g.save && D.SHOP[g.save];
    if (!u || g.ch > 5) return null;
    const price = S.shopPrice(g, g.save),
      have = min(price, S.spareCash(g));
    return { k: g.save, n: u.n, price, have, full: have >= price, f: have / price };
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
})(typeof globalThis !== 'undefined' ? globalThis : this);
