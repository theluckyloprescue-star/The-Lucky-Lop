/* The Lucky Lop: BunBay, where you sell what people have brought you, and what you've made.
   You choose a photo, some words and a price. It goes in a few days, or somebody makes you an offer. Then you wrap it, it waits by the door,
   the courier takes it in the morning, and the money's in that day's post.
   What people say is in words/bunbay.js, and bunbay.js draws it. The plan for it is docs/first-fortnight.md
   g.bun:
     shelf what people have brought you that isn't up yet: [{ i: which thing, out of D.SELL, day }]
     l     what's up, and what's sold but hasn't gone yet:
             u: its number. i: which thing it is, or m: the thing you made
             ph, w: which photo and which words, 0 to 2. p: the price. day: when it went up
             sells: [day, minute], or null when it's too dear to go by itself
             off: { p: how much, who, say, day }, or null. no: how many you've turned down
             sold: the day it went, by: who to, got: what they paid
             wrap: [which paper, which finish] once it's by the door, and door: the day you put it there
             swap: which of D.BUNSWAPS is coming as well, if that's what you said yes to
     n     how many you've ever sold
     said  what the last few people thought of it: [{ i or k, who, say, day: when they wrote }]
     seen  the last thing they said that you've read
     wrap  which paper and which finish you used last, so it can be the same again
     went  the day the courier last came, and card: what they left on theirs */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { out, deal } = S.k,
    { hash } = S,
    { min, max, round, floor } = Math;

  /* most: how many can be up at once. up, wrap: minutes. courier: when they come. said: how many days before you hear what they thought
     each photo, and each way of putting it, does one of three things: it goes a day sooner, people make more offers, or it's worth that much more */
  const K = (S.BUN = {
    most: 3,
    up: 10,
    wrap: 5,
    courier: 500,
    said: 2,
    keep: 6,
    more: 0.1,
    photo: ['worth', 'quick', 'offers'],
    words: ['quick', 'worth', 'offers']
  });
  /* what can go in the post. Cakes can't, and neither can anything that needs watering */
  S.POSTS = ['card', 'pot', 'flags', 'toy'];

  const none = () => ({ shelf: [], l: [], n: 0, said: [], seen: 0, wrap: null, went: 0, card: 0 }),
    fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), bun: none() });
  S.check = g => {
    const o = check(g);
    g.bun = { ...none(), ...g.bun };
    /* somebody had brought you something, back when you only picked one of three prices for it */
    if (g.sale && g.sale.st === 'got') {
      g.bun.shelf.push({ i: g.sale.i, day: g.sale.day });
      g.sale = null;
    }
    delete g.soldDay;
    return o;
  };

  /* ---------- what it's worth, and what you're asking ---------- */
  const step = v => (v < 5 ? 0.5 : 1),
    near = (v, s) => max(0.5, round(v / s) * s);
  /* what one like it goes for round here. With something you made, that's all of them together. Until people know you, they pay about half, but
     nothing gets knocked down to less than £3, or there wouldn't be a fair price for it to start at */
  const known = (g, v) => max(min(v, 3), v * S.heardOf(g, 0.5));
  S.bunFair = (g, x) => known(g, x.m ? S.fair(g, x.m.k) * x.m.n * S.madeWorth(x.m) : D.SELL[x.i].p[D.SELL[x.i].ok]);
  /* how many of the two choices do this one */
  const does = (x, k) => (K.photo[x.ph] === k) + (K.words[x.w] === k);
  S.bunDoes = does;
  S.bunWorth = (g, x) => S.bunFair(g, x) * (1 + K.more * does(x, 'worth'));
  /* the price it starts at is always a fair one. On the hard way, rounding it up can be enough to make it a bit dear */
  S.bunStart = (g, x) => {
    const w = S.bunWorth(g, x),
      s = step(w),
      p = near(w, s);
    return p > w && S.bunMood(g, { ...x, p }) > 2 ? max(0.5, p - s) : p;
  };
  /* one press up or down */
  S.bunNudge = (g, x, d) => {
    const w = S.bunWorth(g, x),
      s = step(d < 0 ? x.p - 0.01 : x.p);
    return max(0.5, min(Math.ceil(w * 2), near(x.p + d * s, s)));
  };
  /* how dear it feels to people. On the hard way, a bit over feels like a lot over */
  const feels = (g, x) => {
    const r = x.p / S.bunWorth(g, x);
    return r > 1 ? 1 + (r - 1) * S.way(g).dear : r;
  };
  /* 0 a bargain, 1 a bit cheap, 2 fair, 3 a bit dear, 4 too dear to go by itself */
  S.bunMood = (g, x) => {
    const r = feels(g, x);
    return r <= 0.7 ? 0 : r <= 0.9 ? 1 : r <= 1.1 ? 2 : r <= 1.32 ? 3 : 4;
  };
  /* the prices where one of those ends and the next begins, and the most you can ask */
  S.bunZones = (g, x) => {
    const w = S.bunWorth(g, x),
      d = S.way(g).dear;
    return [0.7 * w, 0.9 * w, (1 + 0.1 / d) * w, (1 + 0.32 / d) * w];
  };
  S.bunTop = (g, x) => Math.ceil(S.bunWorth(g, x) * 2);
  const never = g => !g.bun.n && !g.bun.l.length;
  /* about how many days it'll take: 0 is today. -1 is never, without an offer. The very first one goes the same day */
  S.bunDays = (g, x) => {
    const m = S.bunMood(g, x);
    return m > 3 ? -1 : x.first || (!x.u && never(g)) ? 0 : max(0, m - does(x, 'quick'));
  };

  /* too late for anything put up now to go today. at: what time it'll be by then */
  S.bunLate = (g, x, at) => at >= (x.first || (!x.u && never(g)) ? 1080 : 1050);

  /* ---------- putting it up ---------- */
  S.bunUp = g => g.bun.l.filter(x => !x.sold);
  S.bunSold = g => g.bun.l.filter(x => x.sold && !x.door);
  S.bunDoor = g => g.bun.l.filter(x => x.door);
  /* everything you could put up: what's been brought, and what's in the box that can go in the post */
  S.bunCould = g => [
    ...g.bun.shelf.map(q => ({ i: q.i, q })),
    ...(g.made || []).filter(m => S.POSTS.includes(m.k) && m.q > 0).map(m => ({ m }))
  ];
  S.bunNo = g => (S.bunUp(g).length >= K.most ? WORDS.bunbay.threeAtATime : '');
  const later = (g, x, d) => [g.day + d, 560 + floor(hash(g.seed, x.u, 21) * 420)];
  const when = (g, x) => {
    /* the very first one goes the same day, so you see how it all works */
    if (x.first && S.bunMood(g, x) < 4)
      return g.min < 1080 ? [g.day, g.min + 60 + floor(hash(g.seed, x.u, 20) * 30)] : later(g, x, 1);
    let d = S.bunDays(g, x);
    if (d < 0) return null;
    /* now and then it's a day sooner than anybody thought, and now and then it isn't */
    const luck = hash(g.seed, x.u, 22);
    if (d > 1 && luck < 0.22) d--;
    else if (d > 0 && d < 3 && luck > 0.88) d++;
    return d ? later(g, x, d) : g.min < 1050 ? [g.day, g.min + 70 + floor(hash(g.seed, x.u, 20) * 80)] : later(g, x, 1);
  };
  const due = (g, x) => {
    g.q = g.q.filter(e => !(e.k === 'bunsold' && e.u === x.u));
    if (x.sells && x.sells[0] === g.day) g.q.push({ t: max(g.min + 1, x.sells[1]), k: 'bunsold', u: x.u });
  };
  /* what: one of S.bunCould's */
  S.bunPut = (g, what, ph, w, p) => {
    if (S.bunNo(g)) return null;
    const x = { u: g.uid++, ph, w, p, day: g.day, sells: null, off: null, no: 0, sold: 0 };
    if (what.m) {
      x.m = what.m;
      g.made = g.made.filter(m => m !== what.m);
    } else {
      x.i = what.i;
      g.bun.shelf = g.bun.shelf.filter(q => q !== what.q);
    }
    if (never(g)) x.first = 1;
    g.bun.l.push(x);
    S.tick(g, K.up);
    x.sells = when(g, x);
    due(g, x);
    if (g.min < 960) offer(g, x, g.min + 40, x.first ? 1 : 0.6);
    return x;
  };
  S.bunGet = (g, u) => g.bun.l.find(x => x.u === u);
  /* a different price on something that's already up. It starts again from today */
  S.bunPrice = (g, x, p) => {
    if (x.sold || p === x.p) return;
    x.p = p;
    x.sells = when(g, x);
    due(g, x);
  };
  S.bunDown = (g, x) => {
    if (x.sold) return;
    g.bun.l = g.bun.l.filter(q => q !== x);
    g.q = g.q.filter(e => !(['bunsold', 'bunoffer'].includes(e.k) && e.u === x.u));
    if (x.m) g.made = [...(g.made || []), x.m];
    else g.bun.shelf.push({ i: x.i, day: g.day });
  };

  /* ---------- offers ----------
     Nobody minds if you don't answer. They've gone off the idea by the morning */
  const offer = (g, x, from, much) => {
    const m = S.bunMood(g, x),
      odds = x.first && m > 3 ? 1 : (0.24 + 0.28 * does(x, 'offers') + (m > 3 ? 0.4 : m > 2 ? 0.2 : 0)) * much;
    if (x.off || rnd(g) > odds) return;
    g.q.push({ t: min(1080, from + floor(rnd(g) * 90)), k: 'bunoffer', u: x.u });
  };
  const rnd = S.rnd;
  const buyer = (g, x) => {
    /* the same one never comes back for the same thing */
    let i = deal(g, 'bunwho', D.BUYERS.length);
    if (x.off && x.off.who === i) i = (i + 1) % D.BUYERS.length;
    return i;
  };
  S.bunOffer = (g, x) => {
    if (x.sold || x.off || x.p < 2) return null;
    const m = S.bunMood(g, x),
      w = S.bunWorth(g, x),
      /* some of them are trying it on, and most of them aren't */
      kind = x.first ? 'fair' : rnd(g) < 0.34 ? 'low' : rnd(g) < 0.3 && x.p >= 4 ? 'swap' : 'fair',
      r =
        kind === 'low'
          ? 0.25 + rnd(g) * 0.2
          : kind === 'swap'
            ? 0.6 + rnd(g) * 0.2
            : 0.85 + rnd(g) * (m > 2 ? 0.2 : 0.1),
      top = min(x.p - 0.5, w * r * (1 + 0.04 * does(x, 'offers'))),
      p = max(0.5, floor(top * 2) / 2);
    x.off = { p, kind, who: buyer(g, x), say: deal(g, 'bunoff' + kind, D.OFFERS[kind].length), day: g.day };
    return x.off;
  };
  S.bunYes = (g, x) => {
    if (!x.off || x.sold) return 0;
    const o = x.off;
    sold(g, x, o.p, o.who);
    if (o.kind === 'swap') x.swap = o.say;
    return o.p;
  };
  S.bunNoThanks = (g, x) => {
    if (!x.off) return;
    x.off = null;
    x.no++;
  };

  /* ---------- sold, wrapped, and gone ---------- */
  const sold = (g, x, p, who) => {
    x.sold = g.day;
    x.got = p;
    x.by = who;
    x.off = null;
    x.sells = null;
    g.q = g.q.filter(e => !(['bunsold', 'bunoffer'].includes(e.k) && e.u === x.u));
    g.bun.n++;
    g.raised += p;
    S.count(g, 'raised', p);
  };
  S.bunSell = (g, x) => {
    if (!x || x.sold) return 0;
    sold(g, x, x.p, buyer(g, x));
    return 1;
  };
  S.bunWrap = (g, x, paper = 0, top = 0) => {
    if (!x.sold || x.door) return;
    g.bun.wrap = x.wrap = [paper, top];
    x.door = g.day;
    S.tick(g, K.wrap);
  };
  /* first thing, whatever was by the door goes, and the money's in the post at ten o'clock */
  const collect = g => {
    const l = S.bunDoor(g).filter(x => x.door < g.day);
    if (!l.length) return null;
    g.bun.l = g.bun.l.filter(x => !l.includes(x));
    g.money = [...(g.money || []), { day: g.day, n: WORDS.asking.thingsSold, a: l.reduce((a, x) => a + x.got, 0) }];
    for (const x of l)
      g.bun.said.push({
        ...(x.m ? { k: x.m.k } : { i: x.i }),
        who: x.by,
        say: deal(g, 'bunsaid', D.BOUGHT.length),
        day: g.day + K.said
      });
    g.bun.said = g.bun.said.slice(-K.keep);
    g.bun.went = g.day;
    g.bun.card = deal(g, 'lobbit', D.LOBBIT.length);
    return l;
  };
  /* what's been said by now, the newest first */
  S.bunSays = g => g.bun.said.filter(q => q.day <= g.day).reverse();
  /* what there is to look at: something to wrap, an offer, or somebody saying what they thought of it */
  S.bunDot = g =>
    S.bunSold(g).length + S.bunUp(g).filter(x => x.off).length + (S.bunSays(g).some(q => q.day > g.bun.seen) ? 1 : 0);
  S.bunLook = g => (g.bun.seen = g.day);

  /* ---------- things arriving, out of js/asking.js ---------- */
  const pickThing = S.pickThing;
  S.pickThing = (g, i) => {
    const s = pickThing(g, i);
    /* the first time ever, they come straight round, so it's all done in one day */
    if (!s || g.bun.n || g.bun.l.length || g.bun.shelf.length || g.min > 960) return s;
    g.q = g.q.filter(e => e.k !== 'sale');
    Object.assign(s, { day: g.day, at: g.min + 60 + floor(hash(g.seed, g.day, 23) * 20) });
    g.q.push({ t: s.at, k: 'sale' });
    return s;
  };

  /* ---------- whoever's on the desk does it for you ----------
     They wrap whatever's sold, say yes to a decent offer, and put something up. The new ones ask a pound less than they could */
  S.deskSells = (g, less) => {
    let n = 0;
    for (const x of S.bunSold(g)) {
      x.wrap = [x.u % 3, (x.u >> 1) % 3];
      x.door = g.day;
      n++;
    }
    for (const x of S.bunUp(g))
      if (x.off && x.off.p >= S.bunWorth(g, x) * 0.88) {
        S.bunYes(g, x);
        n++;
      }
    const q = g.bun.shelf.find(q => q.day < g.day);
    if (q && !S.bunNo(g)) {
      const x = { u: g.uid++, i: q.i, ph: 0, w: 0, day: g.day, sells: null, off: null, no: 0, sold: 0 };
      x.p = max(0.5, S.bunStart(g, x) - less);
      g.bun.shelf = g.bun.shelf.filter(y => y !== q);
      g.bun.l.push(x);
      x.sells = when(g, x);
      due(g, x);
      n++;
    }
    return n;
  };

  /* ---------- every day ---------- */
  const start = S.startDay,
    end = S.endDay,
    happen = S.happen,
    todo = S.todoLife,
    ahead = S.ahead;
  S.startDay = g => {
    const l = collect(g),
      o = start(g);
    if (l) g.q.push({ t: K.courier, k: 'courier', n: l.length, w: l.map(x => x.swap).filter(k => k >= 0) });
    for (const x of S.bunUp(g)) {
      if (x.off && x.off.day < g.day) x.off = null;
      if (x.sells && x.sells[0] < g.day) x.sells = [g.day, 570];
      due(g, x);
      if (!x.sells || x.sells[0] > g.day) offer(g, x, 560 + floor(rnd(g) * 300), 1);
    }
    return o;
  };
  S.endDay = g => {
    /* people carry on buying things after you've gone to bed */
    for (const x of S.bunUp(g)) if (x.sells && x.sells[0] <= g.day) S.bunSell(g, x);
    return end(g);
  };
  S.happen = (g, e) => {
    if (e.k === 'courier') return out(g, 'courier', { n: e.n, w: e.w || [] });
    if (e.k !== 'bunsold' && e.k !== 'bunoffer') return happen(g, e);
    const x = S.bunGet(g, e.u);
    if (!x || x.sold) return;
    if (e.k === 'bunoffer') {
      if (S.bunOffer(g, x)) out(g, 'bunoffer', { u: x.u });
    } else if (S.bunSell(g, x)) out(g, 'bunsold', { u: x.u });
  };
  S.bunThe = x => (x.m ? S.thingN(x.m.k, x.m.n).replace(/^an? /, 'the ') : D.SELL[x.i].the);
  S.bunN = x => (x.m ? S.thingN(x.m.k, x.m.n) : D.SELL[x.i].n);
  S.todoLife = (g, add) => {
    todo(g, add);
    const w = S.bunSold(g)[0];
    if (w) add(WORDS.bunbay.wrapThe(S.bunThe(w)), 'computer', 1);
    else if (g.bun.shelf.length && !S.bunNo(g)) add(WORDS.bunbay.putUpThe(D.SELL[g.bun.shelf[0].i].the), 'computer', 0);
  };
  S.ahead = g => {
    const l = ahead(g),
      n = S.bunDoor(g).length;
    if (n) l.push([WORDS.bunbay.courierComing(n), '']);
    return l;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
