/* The Lucky Lop: asking on Thump for things to sell. You put a post up, three people say what they've got, you pick one, and they
   bring it round themselves. Then you choose a price and sell it. The words are in www/words/asking.js
   g.sale: what's happening with it now
     st: asked (l: who's answered), coming (day, at), here (they're at the gate), got (you've got it, on day)
     i: which thing, out of D.SELL
   g.askedFor: the day of the last post. g.askSeen: what's been round lately, so nothing comes twice in a row */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { hash } = S,
    { max, floor } = Math,
    dice = (g, n) => hash(g.seed, g.day, 1300 + n);
  /* days between one post and the next: people's sheds only go so far */
  S.ASKGAP = 3;
  S.thing = g => (g.sale && g.sale.i !== undefined ? D.SELL[g.sale.i] : null);
  S.giver = g => {
    const x = S.thing(g);
    return x ? S.nm(x.who) : '';
  };
  /* why you can't ask just now, or nothing if you can */
  S.canAskFor = g =>
    !g.fundOpen
      ? WORDS.asking.notYet
      : g.sale
        ? WORDS.asking.oneAtATime
        : g.askedFor && g.day - g.askedFor < S.ASKGAP
          ? WORDS.asking.askAgainOn(S.dayName(g.askedFor + S.ASKGAP))
          : '';
  /* somebody can only answer if they aren't already busy in the yard, or a stranger who ought to be a friend by now */
  const about = (g, who) => who !== 'maureen' || (S.metOn(g, 'maureen') && !S.helper(g, 'maureen'));
  S.askFor = g => {
    if (S.canAskFor(g)) return null;
    const seen = (g.askSeen = g.askSeen || []),
      l = D.SELL.map((x, i) => [seen.lastIndexOf(i), dice(g, i), i, x.who])
        .filter(x => about(g, x[3]))
        /* not lately first, and luck after that */
        .sort((a, b) => (a[0] < 0 ? 0 : 1 + a[0]) - (b[0] < 0 ? 0 : 1 + b[0]) || a[1] - b[1]),
      /* the more people follow you, the more of them answer: two to begin with, and four by the end */
      most = 2 + [60, 1500].filter(x => S.follow(g) >= x).length,
      out = [];
    for (const x of l) if (out.length < most && !out.some(o => D.SELL[o].who === x[3])) out.push(x[2]);
    seen.push(...out);
    g.askSeen = seen.slice(-15);
    g.askedFor = g.day;
    g.sale = { st: 'asked', day: g.day, l: out };
    S.tick(g, 5);
    return g.sale;
  };
  /* you've picked one. Before one o'clock they come the same afternoon, or else the next day. On a stall day it's once you're back */
  S.pickThing = (g, i) => {
    const s = g.sale;
    if (!s || s.st !== 'asked' || !s.l.includes(i)) return null;
    const out = d => g.plan && g.plan.day === d && g.plan.k !== 'night',
      today = g.min < 780,
      day = today ? g.day : g.day + 1,
      at = today || out(day) ? max(870, g.min * today + 90) + floor(dice(g, 40) * 60) : 630 + floor(dice(g, 41) * 120);
    g.sale = { st: 'coming', i, day, at };
    if (today) g.q.push({ t: at, k: 'sale' });
    return g.sale;
  };
  /* each morning */
  S.saleDay = (g, at) => {
    const s = g.sale;
    if (!s) return;
    if (s.st === 'here' || (s.st === 'coming' && s.day < g.day)) left(g);
    else if (s.st === 'coming' && s.day === g.day) at(s.at, 'sale');
  };
  const got = g => {
      const x = S.thing(g);
      g.sale = { st: 'got', i: g.sale.i, day: g.day };
      S.owed(g, S.nm(x.who), x.n, x.ty);
    },
    left = got;
  S.saleHere = g => {
    const s = g.sale;
    if (!s || s.st !== 'coming') return;
    s.st = 'here';
    g.q.push({ t: g.min + 150, k: 'saleoff' });
    return 1;
  };
  /* they've waited long enough, so they leave it for you */
  S.saleOff = g => {
    if (!g.sale || g.sale.st !== 'here') return;
    left(g);
    return 1;
  };
  S.saleMet = g => {
    if (!g.sale || g.sale.st !== 'here') return;
    got(g);
    S.tick(g, 5);
  };
  S.canSell = g =>
    !g.fundOpen
      ? WORDS.asking.notYet
      : !g.sale || g.sale.st !== 'got'
        ? WORDS.asking.nothingToSell
        : g.soldDay === g.day
          ? WORDS.asking.tryAgainTomorrow
          : '';
  const sold = (g, a) => {
    g.sale = null;
    g.raised += a;
    S.count(g, 'raised', a);
    g.money = [...(g.money || []), { day: g.day + 1, n: WORDS.asking.thingsSold, a }];
  };
  /* too much, and nobody wants it: have another go tomorrow. Too little, and it's gone in minutes */
  S.sell = (g, i) => {
    const x = S.thing(g),
      r = Math.sign(x.ok - i);
    if (r >= 0) sold(g, x.p[i]);
    else g.soldDay = g.day;
    S.tick(g, 20);
    return { r, a: x.p[i] };
  };
  /* whoever's at the desk sells it if it's been sitting there since yesterday. The new ones let it go for a pound less */
  S.deskSells = (g, less) => {
    if (S.canSell(g) || g.sale.day >= g.day) return;
    const x = S.thing(g);
    sold(g, x.p[x.ok] - less);
  };
  /* a rescue from when people left boxes of things to sell: whatever was in there is sold for them, and the money comes the next morning */
  S.boxGone = g => {
    if (g.box === undefined) return;
    let n = g.box || 0;
    const q = g.dona;
    if (q && q.i >= 10) {
      /* three kinds of box have gone from the list, so anything after them has moved up */
      if (q.i > 12) q.i -= 3;
      else {
        n += [2, 2, 3][q.i - 10];
        g.dona = null;
      }
    }
    if (n) g.money = [...(g.money || []), { day: g.day + 1, n: WORDS.asking.theLastOfThe, a: n * 8 }];
    if (g.wish) g.wish = g.wish.filter(k => k !== 'sale');
    delete g.box;
    delete g.item;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
