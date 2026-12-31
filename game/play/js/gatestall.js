/* The Lucky Lop: the stall by the gate. A folding table from the first Saturday, a proper stall later on, haggling, the regulars, and the honesty box.
   g.gs  on:    the day the table went up. 0 until then
         n:     how many times you've stood at it, and last: the day you last did
         odds:  odds and ends people have left for you to sell: { o: which, p: your price, u: its number }
         box:   the honesty box, or null. { in: 1 when it's indoors, p: what's in it, l: who's been: [day, who, what they left, what they took, how many, what they paid] }
         lost:  the boxes that have gone: [day, chapter]. safe: nobody takes one until after this day. gone: { day, p } until you've been told
         cop:   the day the police call round about it
         reg:   what you know about each regular: { n: times they've been, s: how far through their story, day: when you last got a bit of it, like: 1 when you know what they like, way: 1 when you've haggled, off: the day you pushed too hard }
         want:  something you've said you'll make: { who, k, i, by, late }
         pin:   whose picture's up, and pinned: when somebody last asked about them
         sc:    the small things that have happened: { which: the day }
   Whatever's for sale is g.made (js/make.js) and g.gs.odds together. Six fit on the table, and the rest wait underneath: under: 1 comes back up when there's a gap, and under: 2 is one you've put away.
   What people say is in words/gatestall.js, and gatestall.js draws it. Saturday's sales are somewhere else: S.goEvent in js/sim.js */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has, out, deal } = S.k,
    { hash } = S,
    { max, min, round, floor } = Math,
    clamp = (v, a, b) => max(a, min(b, v)),
    rnd = S.rnd,
    /* money, to the nearest 5p */
    p5 = v => round(v * 20) / 20;

  /* ---------- the numbers to change ---------- */
  S.GS = {
    /* the first and last time of day you can open, and how long it takes */
    from: 540,
    to: 1020,
    long: 60,
    spaces: 6,
    /* the most odds and ends there's room for */
    odds: 8,
    /* an appeal every two weeks, once there's a table */
    appeal: 14,
    /* the most you can ask for something you've made, next to what's fair */
    cap: 1.25,
    capHard: 1.15,
    /* a biscuit thrown in */
    treat: 0.5,
    /* the honesty box: how often it's taken, how many in a chapter, and how many days before one can go again after the week it went */
    theft: 0.1,
    most: 3,
    safe: 7,
    homes: 3
  };
  const K = S.GS,
    none = () => ({
      on: 0,
      n: 0,
      last: 0,
      odds: [],
      box: null,
      lost: [],
      safe: 0,
      gone: null,
      cop: 0,
      reg: {},
      want: null,
      asked: 0,
      pin: 0,
      pinned: 0,
      sc: {}
    }),
    fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), gs: none() });
  S.check = g => {
    const o = check(g);
    g.gs = { ...none(), ...g.gs };
    /* a price that was set for good before there was a limit on it */
    for (const k in g.price || {})
      if (S.kept(k) && g.price[k] > S.priceTop(g, k) + 0.001) {
        (g.gs.cut = g.gs.cut || []).push([k, g.price[k], S.priceTop(g, k)]);
        g.price[k] = S.priceTop(g, k);
      }
    /* a rescue that bought the stall before it stood by the gate */
    if (has(g, 'stall') && !g.gs.on && g.day > 1) S.stallStart(g);
    return o;
  };

  /* ---------- what a price can go up to ---------- */
  S.priceTop = (g, k) => {
    const p = D.PRICES[k];
    if (!S.kept(k)) return p.hi;
    const most = S.fair(g, k) * (g.mode === 'hard' ? K.capHard : K.cap);
    return round(min(p.hi, floor(most / p.step + 0.001) * p.step) * 100) / 100;
  };
  const setPrice = S.setPrice;
  S.setPrice = (g, k, v) => setPrice(g, k, min(v, S.priceTop(g, k)));

  /* ---------- what's for sale ---------- */
  S.stallUp = g => !!(g.gs && g.gs.on);
  /* the folding table, and then the proper one */
  S.stallKind = g => (!S.stallUp(g) ? 0 : has(g, 'stall') ? 2 : 1);
  const name = (g, m) => (m.u = m.u || g.uid++);
  S.isOdd = m => m.o !== undefined && m.k === undefined;
  S.wares = g => [...(g.made || []), ...g.gs.odds];
  /* the six on the table, and whatever's underneath */
  S.onTable = g => {
    const l = S.wares(g);
    l.forEach(m => name(g, m));
    return [...l.filter(m => !m.under), ...l.filter(m => m.under === 1)].slice(0, K.spaces);
  };
  S.underTable = g => {
    const t = S.onTable(g);
    return S.wares(g).filter(m => !t.includes(m));
  };
  /* mark: 2 when you've put it away yourself */
  S.swap = (g, down, up, mark = 1) => {
    const l = S.wares(g),
      a = l.find(m => m.u === down),
      b = l.find(m => m.u === up);
    if (a) a.under = mark;
    if (!b) return;
    delete b.under;
    /* nearer the front of the list than everything that isn't on the table */
    for (const list of [g.made || [], g.gs.odds]) {
      const i = list.indexOf(b);
      if (i > 0) list.unshift(...list.splice(i, 1));
    }
    if (!S.onTable(g).includes(b)) {
      const t = S.onTable(g);
      t[t.length - 1].under = 1;
    }
  };
  /* what one of them's worth to people round here, and what you're asking */
  S.oddFair = (g, m) => D.ODDS[m.o].w * (0.9 + 0.2 * hash(g.seed, 931, m.o));
  S.worthOf = (g, m) => (S.isOdd(m) ? S.oddFair(g, m) : S.fair(g, m.k) * S.madeWorth(m));
  S.label = (g, m) => (S.isOdd(m) ? m.p : max(0.1, p5(S.priceOf(g, m.k) * S.madeWorth(m))));
  S.oddPrice = (g, m, v) => (m.p = clamp(round(v * 2) / 2, 0.5, max(0.5, floor(S.oddFair(g, m) * K.cap * 2) / 2)));
  const ratio = (g, m) => S.label(g, m) / S.worthOf(g, m);
  S.leftOf = m => (S.isOdd(m) ? 1 : m.n);
  const takeOne = (g, m, n = 1) => {
    if (S.isOdd(m)) g.gs.odds = g.gs.odds.filter(x => x !== m);
    else if ((m.n -= n) < 1) g.made = g.made.filter(x => x !== m);
    /* the picture of what's left */ else if (m.o) {
      const o = { ...m.o };
      for (const k in o)
        if (Array.isArray(o[k]) && ['cup', 'slice', 'pot', 'herb'].includes(m.k)) o[k] = o[k].slice(0, m.n);
      m.o = o;
    }
  };

  /* people leave things by the gate for you to sell. More of them do once more people know you */
  const leave = (g, n) => {
    const l = [];
    while (n-- > 0 && g.gs.odds.length < K.odds) {
      const have = g.gs.odds.map(m => m.o);
      let o = deal(g, 'odds', D.ODDS.length);
      if (have.includes(o)) o = deal(g, 'odds', D.ODDS.length);
      if (have.includes(o)) continue;
      const m = { o, u: g.uid++ };
      S.oddPrice(g, m, S.oddFair(g, m));
      g.gs.odds.push(m);
      l.push(m);
    }
    return l;
  };
  S.stallStart = g => {
    if (S.stallUp(g)) return;
    g.gs.on = g.day;
    leave(g, 3);
  };

  /* ---------- the regulars ---------- */
  S.regs = g => Object.keys(D.REGS).filter(k => !D.REGS[k].if || D.REGS[k].if(g, S));
  S.reg = (g, k) => (g.gs.reg[k] = g.gs.reg[k] || { n: 0, s: 0 });
  /* what they'd like most, if it's on the table */
  const fav = (g, k, t) => {
    const r = D.REGS[k];
    return t.find(m => (r.odd ? S.isOdd(m) : r.worst ? !S.isOdd(m) && m.q < 2 : m.k === r.like));
  };
  /* some weeks it's cake they're after */
  const cakes = (g, t) =>
    (S.wantsCake(g) && rnd(g) < 0.7 && t.find(m => !S.isOdd(m) && D.PRICED.cake.includes(m.k))) || null;
  S.favOut = (g, k) => !!fav(g, k, S.onTable(g));
  /* there's more of their story to come, and it's been a few days since the last bit */
  const more = (g, k) => {
    const r = S.reg(g, k);
    return r.s < D.REGS[k].story.length && g.day - (r.day || -9) >= 3;
  };

  /* ---------- standing at it ---------- */
  S.standNo = g => {
    if (!S.stallUp(g)) return WORDS.gatestall.noTable;
    if (g.gs.last === g.day) return WORDS.gatestall.onceADay;
    if (g.min < K.from) return WORDS.gatestall.tooEarly;
    if (g.min > K.to) return WORDS.gatestall.tooLate;
    if (!S.onTable(g).length) return WORDS.gatestall.nothingToSell;
    return '';
  };
  const wet = g => S.weather(g).k === 'rain' || S.weather(g).k === 'snow';
  /* you've opened up. st: this time, and it isn't saved. If somebody puts the game down halfway, what's sold is sold */
  S.stand = g => {
    const w = g.gs,
      roof = has(g, 'stall'),
      n = clamp(
        2 +
          (rnd(g) < 0.55) +
          (roof && rnd(g) < 0.6) -
          (wet(g) && !roof ? 1 : 0) +
          (S.footfall(g) > 1 ? 1 : S.footfall(g) < 1 ? -1 : 0),
        1,
        4
      );
    w.last = g.day;
    w.n++;
    const l = [],
      t = S.onTable(g),
      gap = g.day - w.on < 10 ? 1 : 2,
      about = S.regs(g).filter(k => g.day - (S.reg(g, k).last || -9) >= gap);
    /* somebody who's come for what they asked you to make */
    const q = w.want;
    if (q && (S.wanted(g) || g.day > q.by)) l.push({ who: q.who, kind: S.wanted(g) ? 'fetch' : 'late' });
    /* one regular most days, and often two. "A face they know" brings another */
    const face = S.skill(g, 'face') ? 0.3 : 0;
    let r = w.n === 1 ? 1 : (rnd(g) < 0.8 + face) + (rnd(g) < 0.4 + face);
    /* whoever's favourite's on the table is likelier to stop */
    const weigh = k =>
      hash(g.seed, g.day, 940 + Object.keys(D.REGS).indexOf(k)) + (fav(g, k, t) && more(g, k) ? 0.6 : 0);
    const come = about.filter(k => !l.some(x => x.who === k)).sort((a, b) => weigh(b) - weigh(a));
    let chat = 0;
    while (r-- > 0 && come.length && l.length < n) {
      const k = come.shift(),
        x = { who: k };
      if (!chat && fav(g, k, t) && more(g, k)) {
        x.kind = 'chat';
        chat = 1;
      }
      l.push(x);
    }
    /* now and then, one of the small things that can happen */
    const sc =
      w.n > 1 &&
      rnd(g) < 0.36 &&
      D.GSCENES.map((x, i) => [x, w.sc[x.id] || -99, hash(g.seed, g.day, 960 + i)])
        .filter(([x, d]) => g.day - d > 45 && (!x.if || x.if(g, S, t)))
        .sort((a, b) => a[1] - b[1] || a[2] - b[2])[0];
    if (sc && !chat) l.push({ kind: 'scene', id: sc[0].id });
    while (l.length < n) l.push({ face: floor(rnd(g) * 26) });
    /* about one in three wants to haggle, and there's always one the first time so you see how it goes */
    let hag = 0;
    l.forEach((x, i) => {
      if (x.kind) return;
      const R = x.who && D.REGS[x.who];
      x.kind =
        !(R && R.never) && (rnd(g) < (R ? 0.6 : 0.48) || (w.n === 1 && i === l.length - 1 && !hag)) ? 'haggle' : 'buy';
      if (x.kind === 'haggle') hag++;
    });
    const first = l.filter(x => ['fetch', 'late'].includes(x.kind)),
      rest = l.filter(x => !first.includes(x));
    if (w.n > 1) rest.sort((a, b) => hash(g.day, l.indexOf(a), 5) - hash(g.day, l.indexOf(b), 5));
    return { l: [...first, ...rest], i: -1, sold: [], money: 0, t0: g.min };
  };
  /* the thing you said you'd make, if you've made it */
  S.wanted = g => {
    const q = g.gs.want;
    return q ? (g.made || []).find(m => m.k === q.k && m.q > 0) || null : null;
  };
  const sayI = (g, key, l) => deal(g, 'gs' + key, l.length);
  /* the next person. It's worked out when they get there, from what's left on the table */
  S.standNext = (g, st) => {
    const x = st.l[++st.i];
    if (!x) return null;
    const t = S.onTable(g),
      R = x.who && D.REGS[x.who],
      r = x.who && S.reg(g, x.who);
    if (r) {
      r.n++;
      r.last = g.day;
    }
    if (x.kind === 'scene') {
      g.gs.sc[x.id] = g.day;
      x.sc = D.GSCENES.find(q => q.id === x.id);
      const need = x.sc.needs;
      x.m = need ? t.filter(need)[0] || t[0] : null;
      if (x.m) Object.assign(x, { what: S.whatIs(x.m), n: 1, p: S.label(g, x.m) });
      return x;
    }
    if (x.kind === 'fetch') {
      x.m = S.wanted(g);
      x.what = S.whatIs(x.m);
      x.n = min(x.m.n, D.MADE[x.m.k].n);
      return x;
    }
    if (x.kind === 'late') {
      const q = g.gs.want;
      x.want = { ...q };
      q.late = (q.late || 0) + 1;
      q.by = g.day + 7;
      if (q.late > 2) g.gs.want = null;
      return x;
    }
    if (!t.length) {
      x.kind = 'empty';
      return x;
    }
    /* what they've got their eye on: what they like, or whatever's catching the light */
    const f = R && fav(g, x.who, t);
    x.m = f || cakes(g, t) || t[floor(rnd(g) * t.length)];
    /* nobody haggles over the cheapest thing there */
    if (x.kind === 'haggle' && !f) {
      const o = t[floor(rnd(g) * t.length)];
      if (S.label(g, o) > S.label(g, x.m)) x.m = o;
    }
    x.say = R ? sayI(g, x.who, R.buy) : sayI(g, 'b', D.GBUY);
    const p = S.label(g, x.m);
    /* cheap things go two or three at a time */
    x.n = S.isOdd(x.m) ? 1 : min(S.leftOf(x.m), p < 2 ? 1 + floor(rnd(g) * 3) : p < 4 ? 1 + (rnd(g) < 0.4 ? 1 : 0) : 1);
    x.p = p5(p * x.n);
    x.what = S.whatIs(x.m);
    if (r && f && !r.like) {
      r.like = 1;
      x.new = 1;
    }
    if (x.kind === 'haggle') return haggle(g, x, R, r);
    /* a dear label puts some of them off altogether */
    if (rnd(g) > S.willSellAt(g, ratio(g, x.m)) + 0.12 && x.kind !== 'chat') x.kind = 'look';
    /* now and then a regular's got something to ask you */
    if (x.kind === 'buy' && R && R.asks.length && !g.gs.want && g.day - (g.gs.asked || g.gs.on) >= 6 && rnd(g) < 0.5) {
      const i = deal(g, 'ask' + x.who, R.asks.length),
        k = R.asks[i].k;
      if (!S.madeNo(g, k) || /£/.test(S.madeNo(g, k))) x.ask = i;
    }
    return x;
  };

  /* what they say, with the words in curly brackets filled in. A capital if it starts a sentence */
  S.whatIs = m => (S.isOdd(m) ? 'o' + m.o : m.k);
  S.gsSay = (x, t) => {
    const n = x.what || x.m ? S.thingN(x.what || S.whatIs(x.m), x.n || 1) : '',
      the = n.replace(/^(an?|some) /, 'the '),
      put = {
        thing: n,
        the,
        The: S.big(the),
        bare: n.replace(/^(an?|some|somebody's) /, ''),
        p: S.gbp(x.p || 0),
        o: S.gbp(x.o || 0),
        swap: x.swap === undefined ? '' : D.SWAPS[x.swap].what
      };
    return t.replace(/\{(\w+)\}/g, (all, k, at) =>
      put[k] === undefined ? all : /(^|[.!?]['"]? ['"]?)$/.test(t.slice(0, at)) ? S.big(put[k]) : put[k]
    );
  };
  S.big = t => t.charAt(0).toUpperCase() + t.slice(1);

  /* ---------- haggling ----------
     near: they'll pay what's on the label. mid: they'd meet you halfway. far: they're about to go.
     You can tell which from what they say, their face, and what their hands are doing. It's over in three turns at most */
  const nice = v => (v < 2 ? round(v * 10) / 10 : round(v * 2) / 2 || 0.5);
  const haggle = (g, x, R, r) => {
    const q = ratio(g, x.m),
      dear = S.way(g).dear,
      a = clamp(0.42 + (1 - q) * 1.1, 0.12, 0.75),
      c = clamp(0.24 + (q - 1) * 1.3 * dear, 0.06, 0.7),
      u = rnd(g);
    x.at = u < a ? 'near' : u > 1 - c ? 'far' : 'mid';
    x.way = (R && R.way) || 'plain';
    x.turn = 0;
    /* a cheap thing isn't worth a haggle, so it's for two or three of them */
    while (x.p < 1.5 && x.n < S.leftOf(x.m)) x.p = p5(S.label(g, x.m) * ++x.n);
    if (x.way === 'hurt' && x.at === 'far') x.at = 'mid';
    if (x.way === 'up') x.at = 'near';
    if (x.way === 'swap') {
      x.at = 'near';
      x.swap = deal(g, 'swap', D.SWAPS.length);
    }
    x.o = x.way === 'up' ? nice(x.p * 1.5) : x.way === 'hurt' ? nice(x.p / 2) : nice(x.p * (0.5 + rnd(g) * 0.2));
    if (x.way !== 'up' && x.o >= x.p) x.o = p5(x.p * 0.6);
    /* somebody you pushed too hard last time has less patience this time */
    if (r && r.off && g.day - r.off < 15) {
      x.sore = 1;
      delete r.off;
      if (x.at !== 'near') x.turn = 1;
    }
    if (r) r.way = 1;
    x.h = [];
    x.line = sayI(g, 'o' + (R ? x.who : ''), R ? R.open : D.GHAG.open);
    return x;
  };
  S.halfOf = x => p5((x.o + x.p) / 2);
  /* what you can say to them now */
  S.haggleCan = x =>
    x.way === 'swap' ? ['swap', 'stick'] : ['take', 'half', 'stick', ...(x.treat || x.way === 'up' ? [] : ['treat'])];
  /* a: 'take', 'half', 'stick', 'treat' or 'swap'. What it comes to is in the answer: { sold, p } or { gone } or { again: where they are now } */
  S.haggleDo = (g, st, x, a) => {
    x.turn++;
    x.h.push(a);
    const last = x.turn >= 3,
      half = S.halfOf(x);
    if (a === 'swap') {
      const w = D.SWAPS[x.swap];
      x.got = w.got;
      if (w.hay) S.stock(g, 'hay', w.hay, 'gift', 'Dave');
      if (w.litter) S.stock(g, 'litter', w.litter, 'gift', 'Dave');
      if (w.o !== undefined && g.gs.odds.length < K.odds + 2) {
        const m = { o: w.o, u: g.uid++ };
        S.oddPrice(g, m, S.oddFair(g, m));
        g.gs.odds.push(m);
      }
      return done(g, st, x, 0, 'swap');
    }
    if (a === 'take' || x.way === 'up')
      return done(
        g,
        st,
        x,
        a === 'half' ? half : a === 'stick' ? x.p : x.o,
        a,
        a === 'take' && x.at === 'far' && !x.treat
      );
    if (a === 'treat') {
      /* only the once. There's a limit to what a biscuit can do */
      x.treat = 1;
      S.pay(g, WORDS.gatestall.aBiscuit, -K.treat);
      x.at = x.at === 'far' ? 'mid' : 'near';
      return last ? done(g, st, x, x.at === 'near' ? x.p : half, a) : { again: x.at, treat: 1 };
    }
    if (a === 'half') {
      if (x.at !== 'far') return done(g, st, x, half, a, x.at === 'mid' && !x.push && !x.treat);
      if (last || x.push) return leaves(g, x);
      x.push = 1;
      return { again: 'far', last: 1 };
    }
    /* sticking to your price */
    if (x.at === 'near') return done(g, st, x, x.p, a, !x.treat);
    if (last || x.push || x.at === 'far') return leaves(g, x);
    x.push = 1;
    /* they come up a bit, and that's as far as they'll go */
    x.o = min(half, nice(x.o + (x.p - x.o) * 0.3));
    return { again: 'mid', last: 1 };
  };
  const leaves = (g, x) => {
    g.good = max(0, g.good - 0.06);
    if (x.who) S.reg(g, x.who).off = g.day;
    x.done = 'gone';
    return { gone: 1 };
  };
  /* right: you read them properly the first time. They've enjoyed it, so they tell people, and now and then they put a bit extra in */
  const done = (g, st, x, p, a, right) => {
    x.done = 'sold';
    let more = 0;
    if (right) {
      g.S += 0.3;
      g.good = min(6, g.good + 0.03);
      st.right = (st.right || 0) + 1;
      if (a !== 'take' && rnd(g) < 0.6) more = p < 2 ? 0.2 : 0.5;
    }
    return { sold: 1, p: S.stallSell(g, st, x.m, x.n || 1, p + more), more, a, right: right ? 1 : 0 };
  };
  /* one sale at the table */
  S.stallSell = (g, st, m, n, p) => {
    p = round(p * 100) / 100;
    if (st) {
      st.sold.push({ ...(S.isOdd(m) ? { o: m.o } : { k: m.k }), n, p });
      st.money = round((st.money + p) * 100) / 100;
    }
    takeOne(g, m, n);
    if (p) {
      S.pay(g, WORDS.gatestall.theStall, p);
      g.raised += p;
      S.count(g, 'raised', p);
    }
    return p;
  };
  /* somebody who just wants to buy something */
  S.buyDo = (g, st, x) => {
    x.done = 'sold';
    return S.stallSell(g, st, x.m, x.n, x.p);
  };
  /* what they asked for, made and handed over. A quarter more than the label, because it was made for them */
  /* a quarter over the label, because they asked you for it */
  S.fetchPay = (g, x) => p5(S.label(g, x.m) * x.n * 1.25);
  S.fetchDo = (g, st, x) => {
    const q = g.gs.want;
    g.gs.want = null;
    x.want = q;
    S.reg(g, q.who).got = (S.reg(g, q.who).got || 0) + 1;
    S.count(g, 'kept');
    g.good = min(6, g.good + 0.2);
    return S.stallSell(g, st, x.m, x.n, S.fetchPay(g, x));
  };
  S.askYes = (g, x) => {
    const a = D.REGS[x.who].asks[x.ask];
    g.gs.want = { who: x.who, k: a.k, i: x.ask, by: g.day + 7 };
    g.gs.asked = g.day;
  };
  S.askNo = g => (g.gs.asked = g.day);
  /* the next bit of their story */
  S.storyOf = (g, k) => D.REGS[k].story[S.reg(g, k).s];
  S.storyDone = (g, k, a) => {
    const r = S.reg(g, k);
    r.s++;
    r.day = g.day;
    if (a !== undefined) (r.a = r.a || {})[r.s - 1] = a;
    S.count(g, 'chats');
    S.you(g, 2);
  };
  /* one of the small things. fx: m money, S supporters, good, you, and what happens to the thing they're holding: sell (for how much) or give */
  S.sceneDo = (g, st, x, i) => {
    const o = x.sc.opts[i],
      f = o.fx || {},
      m = x.m;
    if (f.sell !== undefined && m)
      x.got = S.stallSell(
        g,
        st,
        m,
        1,
        f.sell === 'label' ? S.label(g, m) : f.sell === 'more' ? S.label(g, m) * 1.5 : f.sell
      );
    if (f.give && m) S.stallSell(g, null, m, 1, 0);
    if (f.m) {
      S.pay(g, WORDS.gatestall.theStall, f.m);
      if (f.m > 0) {
        g.raised += f.m;
        S.count(g, 'raised', f.m);
        st.money = p5(st.money + f.m);
      }
    }
    if (f.S) g.S += f.S;
    if (f.good) g.good = clamp(g.good + f.good, 0, 6);
    if (f.you) S.you(g, f.you);
    if (f.eggs) g.gs.eggs = 1;
    if (f.odd !== undefined && g.gs.odds.length < K.odds + 2) {
      const n = { o: f.odd, u: g.uid++ };
      S.oddPrice(g, n, S.oddFair(g, n));
      g.gs.odds.push(n);
    }
    x.done = f.sell !== undefined ? 'sold' : 'scene';
    return o;
  };
  S.you = (g, n) => (g.you = clamp(g.you + (n < 0 ? n * S.way(g).you : n), 0, 100));
  /* you've shut up shop. It's about an hour if everybody came, and less if you packed up early */
  S.standDone = (g, st) => {
    const seen = min(st.l.length, st.i + 1),
      long = max(15, round((K.long * seen) / max(1, st.l.length) / 5) * 5);
    /* anybody who'd have rung or knocked in the middle of it does it a few seconds after you're back */
    for (const e of g.q) if (['ring', 'knock'].includes(e.k) && e.t <= g.min + long) e.t = g.min + long + 20;
    S.you(g, -3);
    pinned(g, 0.25);
    S.tick(g, long);
    if (st.money > 0) g.today.sale = 1;
    return { money: st.money, sold: st.sold, long };
  };
  /* a carton of eggs means the next lot of baking's free */
  const madeIt = S.madeIt,
    makeCost = S.makeCost;
  S.makeCost = (g, k) => (g.gs && g.gs.eggs && D.MADE[k].bake ? 0 : makeCost(g, k));
  S.madeIt = (g, k, ...a) => {
    /* not if it was free anyway */
    const own = S.ownCake && S.ownCake(g, k),
      said = madeIt(g, k, ...a);
    if (D.MADE[k].bake && g.gs && !own) g.gs.eggs = 0;
    return said;
  };

  /* ---------- somebody's picture on the post ---------- */
  S.pinNo = (g, r) => (r.away || S.away(r) || !S.isReady(g, r) ? 1 : 0);
  S.pinUp = (g, id) => (g.gs.pin = id);
  const pinned = (g, odds) => {
    const w = g.gs,
      r = w.pin && S.rabbit(g, w.pin);
    if (w.pin && (!r || r.away)) w.pin = 0;
    if (!w.pin || g.day - (w.pinned || -9) < 6 || S.pinNo(g, r)) return;
    if (g.apps.filter(a => a.st !== 'home' && a.st !== 'booked').length > 3 || rnd(g) > odds) return;
    w.pinned = g.day;
    r.push = 1;
    const a = S.newApp(g, { pair: r.pair ? 1 : 0, bad: rnd(g) < 0.5 ? 0 : 1, care: r.ever || r.old ? 1 : 0 });
    r.push = 0;
    a.want = r.id;
    a.pin = 1;
  };

  /* ---------- the honesty box ---------- */
  S.boxOut = g => !!(g.gs.box && !g.gs.box.in);
  S.boxTurn = g => {
    const b = g.gs.box;
    if (b) b.in = b.in ? 0 : 1;
  };
  const install = S.install;
  S.install = (g, k) => {
    install(g, k);
    if (k === 'honesty') {
      g.gs.box = { p: 0, l: [], d: g.day };
      /* nobody takes the first one before you've had it a week */
      if (!g.gs.lost.length) g.gs.safe = max(g.gs.safe, g.day + 6);
      if (!S.stallUp(g)) S.stallStart(g);
    }
  };
  /* how many people stop at it today, before anybody's looked at the prices */
  const stops = g =>
    (2.2 + min(1.5, S.fans(g) * 0.02)) *
    (wet(g) ? (has(g, 'stall') ? 0.8 : 0.55) : 1) *
    S.steepNow(g) *
    S.footfall(g) *
    (0.8 + min(5, g.good) * 0.05);
  S.boxSale = g => {
    const b = g.gs.box;
    if (!b || b.in) return null;
    const t = S.onTable(g);
    /* somebody asked you for one of these, and here it is */
    const w = S.wanted(g),
      q = g.gs.want;
    if (w && t.includes(w)) {
      const n = min(w.n, D.MADE[w.k].n),
        p = p5(S.label(g, w) * n * 1.25);
      g.gs.want = null;
      S.reg(g, q.who).got = (S.reg(g, q.who).got || 0) + 1;
      S.count(g, 'kept');
      g.good = min(6, g.good + 0.2);
      return into(g, q.who, 'got', w, n, p);
    }
    if (!t.length) return null;
    const about = S.regs(g).filter(k => S.reg(g, k).last !== g.day),
      who =
        about.length && rnd(g) < (S.skill(g, 'face') ? 0.55 : 0.4) ? about[deal(g, 'boxreg', 97) % about.length] : null,
      m = (who && fav(g, who, t)) || cakes(g, t) || t[floor(rnd(g) * t.length)];
    if (rnd(g) > S.willSellAt(g, ratio(g, m)) + 0.05) return null;
    const n = S.isOdd(m) ? 1 : min(S.leftOf(m), 1 + floor(rnd(g) * 2.4)),
      full = S.label(g, m) * n,
      u = who ? 0.5 : rnd(g),
      /* most people pay what it says. Now and then it's a button */
      kind = u < 0.05 ? 'button' : u < 0.13 ? 'short' : u > 0.9 ? 'over' : 'paid',
      p = kind === 'button' ? 0 : kind === 'short' ? p5(full * 0.7) : kind === 'over' ? p5(full + 0.5) : p5(full);
    if (who) {
      S.reg(g, who).last = g.day;
      S.reg(g, who).n++;
      if (fav(g, who, [m])) S.reg(g, who).like = 1;
    }
    return into(g, who, who || kind !== 'paid' || rnd(g) < 0.4 ? kind : '', m, n, p);
  };
  const into = (g, who, kind, m, n, p) => {
    const b = g.gs.box,
      what = S.isOdd(m) ? 'o' + m.o : m.k,
      l = who ? D.REGS[who].notes : D.BOXNOTES[kind === 'got' ? 'paid' : kind || 'paid'],
      note = kind === 'got' ? -1 : kind ? deal(g, 'bn' + (who || kind), l.length) : null;
    b.p = p5(b.p + p);
    b.l.push([g.day, who || 0, kind === 'got' ? 'got' : kind, what, n, p, note]);
    if (b.l.length > 60) b.l.shift();
    takeOne(g, m, n);
    const e = { who, what, n, p, kind };
    out(g, 'boxsold', e);
    return e;
  };
  /* what's in it, and who's been. l is newest first */
  S.boxEmpty = g => {
    const b = g.gs.box;
    if (!b) return null;
    const o = { p: b.p, l: b.l.slice().reverse() };
    if (b.p) {
      S.pay(g, WORDS.gatestall.theBox, b.p);
      g.raised += b.p;
      S.count(g, 'raised', b.p);
    }
    b.p = 0;
    b.l = [];
    return o;
  };
  /* what somebody wrote */
  S.boxNote = (g, [, who, kind, what, n, p, i]) => {
    if (i === null) return '';
    const l = who ? (kind === 'got' ? [D.REGS[who].got] : D.REGS[who].notes) : D.BOXNOTES[kind || 'paid'];
    return S.gsSay({ what, n, p }, l[max(0, i) % l.length]);
  };
  S.gbp = v => (v < 1 ? round(v * 100) + 'p' : '£' + (v % 1 ? v.toFixed(2) : v));
  S.thingN = (what, n = 1) =>
    what[0] === 'o' && D.ODDS[what.slice(1)]
      ? D.ODDS[what.slice(1)].n
      : D.GOODN[what][n > 1 ? 1 : 0].replace('{n}', D.NUM[n] ? D.NUM[n].toLowerCase() : n);

  /* ---------- one goes missing ----------
     One in ten for every night it's out. Never more than three in a chapter, and never two weeks running */
  S.thiefAbout = () => 0;
  const lostNow = g => g.gs.lost.filter(([d, c]) => (g.won ? g.day - d < 56 : c === g.ch)).length;
  S.boxSafe = g => g.day <= g.gs.safe || lostNow(g) >= K.most;
  const stolen = g => {
    const w = g.gs;
    if (!S.boxOut(g) || w.box.d >= g.day || S.boxSafe(g)) return;
    if (rnd(g) > (S.thiefAbout(g) || K.theft)) return;
    w.gone = { day: g.day, p: w.box.p };
    w.box = null;
    delete g.own.honesty;
    w.lost.push([g.day, g.won ? 0 : g.ch]);
    if (w.lost.length > 30) w.lost.shift();
    w.safe = g.day + S.toSunday(g) + K.safe;
    w.cop = g.day + 1;
  };
  S.copDue = (g, n) =>
    !!g.gs.cop && g.day >= g.gs.cop && g.day - g.gs.cop < 6 && [1, 2, 3].find(i => !g.beats['cop' + i]) === n;

  /* ---------- every morning ---------- */
  const start = S.startDay;
  S.startDay = g => {
    if (S.stallUp(g)) stolen(g);
    start(g);
    if (!S.stallUp(g)) return;
    const w = g.gs,
      f = S.fans(g);
    if (w.on < g.day)
      leave(g, 1 + (rnd(g) < 0.75) + (f > 25 && rnd(g) < 0.5) + (f > 55 && rnd(g) < 0.5) + S.moreOdds(g));
    if (S.boxOut(g)) {
      const x = stops(g),
        n = floor(x) + (rnd(g) < x % 1);
      for (let i = 0; i < n; i++) g.q.push({ t: 570 + floor(((i + rnd(g) * 0.9) * 470) / n), k: 'boxsold' });
      pinned(g, 0.07);
    }
    if (w.gone && w.gone.day === g.day) g.q.push({ t: 545, k: 'boxgone' });
  };
  const happen = S.happen;
  S.happen = (g, e) => {
    if (e.k === 'boxsold') return S.boxSale(g);
    if (e.k === 'boxgone') return g.gs.gone && out(g, 'boxgone', g.gs.gone);
    return happen(g, e);
  };
  const beatDone = S.beatDone;
  S.beatDone = (g, id, fx) => {
    beatDone(g, id, fx);
    if (id === 'table') S.stallStart(g);
    /* somebody honest: the cheapest thing on the table, and what it said on the label */
    if (id === 'box') {
      const m = g.gs.odds.slice().sort((a, b) => a.p - b.p)[0];
      if (m) S.stallSell(g, null, m, 1, m.p);
      else S.pay(g, WORDS.gatestall.theStall, 0.6);
    }
    if (/^cop\d/.test(id)) g.gs.cop = 0;
  };

  /* ---------- people get asked for money less often, now there's a stall ---------- */
  const canAppeal = S.canAppeal;
  S.canAppeal = g => {
    const no = canAppeal(g),
      d = K.appeal - g.day + (g.lastAppeal || -99);
    if (no || !S.stallUp(g) || d <= 0) return no;
    return WORDS.sim.askAgainIn + d + (d > 1 ? ' days' : ' day');
  };

  /* ---------- a proper stall: after three good homes ---------- */
  const shut = S.shut;
  /* what else it's waiting for, besides your level */
  S.waits = (g, k) =>
    k === 'stall' && g.homes < K.homes && !(g.lv.keep || {}).stall ? WORDS.gatestall.threeHomes : '';
  S.shut = (g, k) => {
    if (S.waits(g, k)) return S.waits(g, k);
    if (k === 'honesty' && !S.stallUp(g)) return WORDS.gatestall.afterTheTable;
    return shut(g, k);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
