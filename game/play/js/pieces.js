/* The Lucky Lop: a yard that grows. The pieces the story can't go on without, the five looks the yard goes through, and the paths you wear in the grass.
   g.grow  from: the first chapter that asks for its pieces. A rescue from before this isn't asked for any in the chapter it's in, or the ones it's done
           look: which look the yard's got, 1 to 5. It never goes back
           at:   { look: the day it got there }
           new:  a look you haven't been outside to see yet
           trod: where you've walked, as text. See S.trodden
   What's said is in words/pieces.js, and pieces.js draws it */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has } = S.k,
    { max, min, round, floor } = Math;

  /* ---------- the pieces the story needs ----------
     Two or so a chapter. There's no deadline: the story waits, and everyday life carries on */
  S.PIECES = { 1: ['fitout'], 2: ['gate', 'hut'], 3: ['field', 'cottage'], 4: ['spec', 'tea'], 5: ['garden'] };
  /* these three were in the story before any of this, so every rescue's asked for them */
  const ALWAYS = ['fitout', 'spec', 'garden'];
  S.gotPiece = (g, k) => (k === 'spec' ? S.specs(g) : has(g, k)) > 0;
  S.asksFor = (g, k) => {
    const c = +Object.keys(S.PIECES).find(c => S.PIECES[c].includes(k));
    return !g.won && c === g.ch && (ALWAYS.includes(k) || c >= g.grow.from);
  };
  /* what this chapter's still waiting for */
  S.pieces = g => (g.won ? [] : S.PIECES[g.ch].filter(k => S.asksFor(g, k) && !S.gotPiece(g, k)));
  /* and the next one after that, so you can save up for it */
  S.piecesNext = g => {
    if (!g.won)
      for (let c = g.ch + 1; c < 6; c++) {
        const k = S.PIECES[c].find(k => !S.gotPiece(g, k) && (ALWAYS.includes(k) || c >= g.grow.from));
        if (k) return { k, ch: c };
      }
    return null;
  };
  S.pieceCost = (g, k) => S.shopPrice(g, k === 'spec' ? 'care' : k);
  const goals = S.goals;
  S.goals = g => {
    const l = goals(g);
    if (g.won) return l;
    const last = l.pop();
    for (const k of S.PIECES[g.ch]) {
      if (!S.asksFor(g, k)) continue;
      let x = l.find(x => x.id === k);
      if (!x) l.push((x = { id: k, t: D.PIECE[k].goal, have: S.gotPiece(g, k) ? 1 : 0, n: 1, ok: S.gotPiece(g, k) }));
      x.piece = k;
    }
    return [...l, last];
  };
  /* what somebody's asked you for goes up first, and the signs in the yard say so */
  D.SITES.unshift('gate');
  const signs = S.signs;
  S.signs = g => {
    const p = S.pieces(g),
      l = signs(g);
    if (!p.length) return l;
    const could = p.filter(k => (k === 'spec' ? S.specLeft(g).length : S.couldBuild(g, k)) && D.SITES.includes(k)),
      s = g.save && (S.SPEC.includes(g.save) ? 'spec' : g.save);
    return [...new Set([...(l.includes(s) ? [s] : []), ...could, ...l])].slice(0, 2);
  };

  /* ---------- the five looks ----------
     Your level and the pieces before it. lv: the level for this look. k: what has to be up. Only the first two are drawn so far */
  S.LOOKS = 2;
  const LOOK = [
    null,
    null,
    { lv: 4, k: ['fitout'] },
    { lv: 8, k: ['gate', 'hut'] },
    { lv: 12, k: ['field', 'cottage'] },
    { lv: 16, k: ['spec', 'tea', 'garden'] }
  ];
  S.yardDue = g => {
    let n = 1;
    while (n < 5 && S.level(g) >= LOOK[n + 1].lv && LOOK[n + 1].k.every(k => S.gotPiece(g, k))) n++;
    return n;
  };
  S.yardLook = g => min(S.LOOKS, g.grow ? g.grow.look : 1);
  const stop = S.endDay;
  S.endDay = g => {
    const sum = stop(g),
      w = g.grow;
    wearDown(g);
    if (sum.over || w.look >= S.LOOKS || S.yardDue(g) <= w.look) return sum;
    w.look++;
    w.at[w.look] = g.day;
    w.new = w.look;
    return sum;
  };

  /* ---------- a path wears in where you walk ----------
     The yard's cut into squares, eight dots each way. A square you've crossed today gets a bit more worn, and every night the grass grows back a little.
     It's kept as text, three letters a square, so years of it don't fill anybody's phone up */
  const ACROSS = 120,
    MOST = 520,
    TOP = 60,
    /* no quote marks or slashes in here, so it's one letter each when it's saved */
    A = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_.!~*()$,;:@&=+?#[]|{}^<>',
    N = A.length;
  S.trodAt = (x, y) => floor(y / 8) * ACROSS + floor(x / 8);
  /* { square: how worn, 1 to 60 } */
  S.trodden = g => {
    const t = (g.grow && g.grow.trod) || '',
      o = {};
    for (let i = 0; i + 2 < t.length; i += 3) o[A.indexOf(t[i]) * N + A.indexOf(t[i + 1])] = A.indexOf(t[i + 2]);
    return o;
  };
  const keep = (g, o) => {
    g.grow.trod = Object.keys(o)
      .filter(k => o[k] >= 1)
      .sort((a, b) => o[b] - o[a])
      .slice(0, MOST)
      .map(k => A[floor(k / N)] + A[k % N] + A[min(TOP, round(o[k]))])
      .join('');
  };
  /* today's steps: { square: how many times } */
  S.tread = (g, steps) => {
    const o = S.trodden(g);
    for (const k in steps) if (+k >= 0 && +k < N * N) o[k] = min(TOP, (o[k] || 0) + min(4, steps[k]) * 1.5);
    keep(g, o);
  };
  /* where you've walked since this morning, and only on the grass. The yard keeps it up to date */
  S.steps = {};
  const wearDown = g => {
    S.tread(g, S.steps);
    S.steps = {};
    if (g.day % 3) return;
    const o = S.trodden(g);
    for (const k in o) o[k] -= o[k] > 30 ? 2 : 1;
    keep(g, o);
  };

  /* ---------- rescues from before this ---------- */
  const none = () => ({ from: 1, look: 1, at: {}, new: 0, trod: '' }),
    fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), grow: none() });
  /* the clock on the front of the shed came down, to be drawn again another day. Whoever bought one gets their money back, and Keith says so.
     It's in the list of things to come back to, in docs/come-back-to.md */
  const CLOCK = 500;
  const unclock = g => {
    const is = e => e.b !== 'clock' && e.k !== 'clock',
      had = g.own && g.own.clock ? 1 : [...(g.build || []), ...(g.q || [])].some(e => !is(e)) ? 2 : 0;
    if (!had) return 0;
    for (const k of ['build', 'q', 'out']) if (g[k]) g[k] = g[k].filter(is);
    for (const o of [g.own, g.ribbon, g.lv && g.lv.keep]) if (o) delete o.clock;
    if (g.book && g.book.l) g.book.l = g.book.l.filter(e => !(e[1] === 'built' && e[2] === 'clock'));
    return had;
  };
  S.check = g => {
    /* today's steps belong to whoever was playing before */
    S.steps = {};
    const old = !g.grow,
      had = unclock(g);
    if (g.save === 'clock') g.save = null;
    if (g.lv && g.lv.deal && g.lv.deal.k === 'clock') g.lv.deal = null;
    if (g.promise && g.promise.why === 'clock') g.promise = null;
    const o = check(g);
    g.grow = { ...none(), ...g.grow };
    if (had) {
      const back = round((CLOCK * S.way(g).up) / 5) * 5;
      S.pay(g, WORDS.pieces.clockBack, back);
      g.grow.back = [had, back];
    }
    if (old && g.day > 2) {
      /* the yard you're used to is the second look, so it never gets any scruffier */
      g.grow.from = g.ch + 1;
      g.grow.look = 2;
    }
    return o;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
