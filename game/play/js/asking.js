/* The Lucky Lop: asking on Thump for things to sell. You put a post up, a few people say what they've got, you pick one, and they
   bring it round themselves. After that you put it on BunBay: js/bunbay.js. The words are in www/words/asking.js
   g.sale: what's happening with it now
     st: asked (l: who's answered), coming (day, at), here (they're at the gate)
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
    !S.sellOpen(g)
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
  /* you've picked one. Before one o'clock they come the same afternoon, or else the next day. On a stall day it's once you're back,
     and never when there's something on at the bandstand */
  S.pickThing = (g, i) => {
    const s = g.sale;
    if (!s || s.st !== 'asked' || !s.l.includes(i)) return null;
    const out = d => S.eventDay(g, d),
      today = g.min < 780 && !S.bigDay(g),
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
    if (s.st === 'here' || (s.st === 'coming' && s.day < g.day)) {
      /* it's by the gate, and somebody says so */
      const i = left(g);
      if (i >= 0) g.out.push({ k: 'saleoff', i });
    } else if (s.st === 'coming' && s.day === g.day) at(s.at, 'sale');
  };
  /* it's yours now, and it's on the shelf until you put it up. Comes back with which thing it is */
  const got = g => {
      const i = g.sale.i,
        x = D.SELL[i];
      g.sale = null;
      g.bun.shelf.push({ i, day: g.day });
      S.owed(g, S.nm(x.who), x.n, x.ty);
      return i;
    },
    left = got;
  S.saleHere = g => {
    const s = g.sale;
    if (!s || s.st !== 'coming') return;
    s.st = 'here';
    g.q.push({ t: g.min + 150, k: 'saleoff' });
    return 1;
  };
  /* they've waited long enough, so they leave it for you. Says which thing it was, or -1 */
  S.saleOff = g => (!g.sale || g.sale.st !== 'here' ? -1 : left(g));
  S.saleMet = g => {
    if (!g.sale || g.sale.st !== 'here') return;
    got(g);
    S.tick(g, 5);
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
