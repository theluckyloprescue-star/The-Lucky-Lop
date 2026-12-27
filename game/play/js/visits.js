/* The Lucky Lop: Ivy turns up. The rules: how often, when, and which of her moments it is.
   About once a day, when you have just finished something, she comes over to see what you are doing. You can sit with her,
   give her a leaf or carry on. Nothing is lost if you never look. The words are in www/words/people/ivy-visits.js.
   She has her own dice (the day and the save), so nothing else in the game moves because of her */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { out, you, well } = S.k,
    { hash } = S;
  /* never the same one again inside this many days, even when she has run out of new ones for what you are doing */
  const REST = 45,
    /* her sisters: not in the first week, and never two close together */
    SIS = 8,
    SISREST = 6,
    LEAVES = 2;
  /* where she has to be for it to make sense. Everything else can happen anywhere */
  const IN = {
    post: 'yard',
    beds: 'yard',
    bench: 'yard',
    bye: 'yard',
    round: 'yard',
    home: 'yard',
    guest: 'yard',
    tea: 'office',
    desk: 'office'
  };
  const state = g => {
    const v = (g.pops = g.pops || { seen: {}, day: 0, on: 0, n: 0, sis: 0, count: 0 });
    if (v.day !== g.day) {
      v.day = g.day;
      v.n = 0;
      /* most days, at any of the first five things you finish, so it isn't always first thing in the morning */
      v.on = hash(g.seed, g.day, 731) < 0.92 ? 1 + ((hash(g.seed, g.day, 732) * 5) | 0) : 0;
    }
    return v;
  };
  S.pops = state;
  D.VISITS.forEach(x => (x.id = S.mark(x.d)));

  /* does it fit what you have just done, and today, and how well she knows you? */
  const fits = (g, x, at, where, ctx) =>
    (x.at === at || x.at === 'any') &&
    (x.in || IN[x.at] || where) === where &&
    (x.lv || 0) <= g.ivy.lv &&
    (!x.when || (x.when === 'twobye' ? !!ctx.two : !!S.NOW[x.when] && S.NOW[x.when](g))) &&
    (!/\{n\}/.test(x.d) || !!ctx.n) &&
    (!x.sis || (g.day >= SIS && g.day - state(g).sis >= SISREST));

  /* you have finished something. Gives back 1 if she is coming over because of it */
  S.popNow = (g, at) => {
    const v = state(g);
    if (!D.VISITS.length || g.opening < 9 || g.day < 3 || !g.ivy || v.on <= 0) return 0;
    /* saying goodbye to somebody always counts for more */
    v.n += at === 'bye' ? 2 : 1;
    return v.n >= v.on ? 1 : 0;
  };
  /* which one. New ones first, the ones about what you have just done before the ones that are only about today */
  S.popPick = (g, at, where, ctx = {}) => {
    const v = state(g),
      l = D.VISITS.filter(x => fits(g, x, at, where, ctx)),
      fresh = l.filter(x => !v.seen[x.id]),
      old = l.filter(x => v.seen[x.id] && g.day - v.seen[x.id] >= REST),
      own = fresh.filter(x => x.at === at),
      any = fresh.filter(x => x.at === 'any'),
      h = hash(g.seed, g.day, 733);
    /* a line about today's weather is only good today */
    const from = any.length && (h < 0.45 || !own.length) ? any : own.length ? own : old;
    if (!from.length) return null;
    return from[(hash(g.seed, g.day, 734) * from.length) | 0];
  };
  S.popSeen = (g, x) => {
    const v = state(g);
    v.seen[x.id] = g.day;
    v.on = 0;
    v.count++;
    if (x.sis) v.sis = g.day;
  };
  /* how many leaves are still good for her today */
  S.popLeaf = g => Math.max(0, LEAVES - S.ivyDay(g).leaf);
  /* what you did about it: s for sitting with her, l for a leaf, c for carrying on */
  S.popDo = (g, x, k) => {
    const v = state(g),
      o = { t: x[k], up: 0 };
    (v.did = v.did || { s: 0, l: 0, c: 0 })[k]++;
    if (k === 's') {
      S.tick(g, 10);
      you(g, 6);
      well(g.ivy, 1);
      o.up = S.ivyKnows(g, 1);
    } else if (k === 'l') {
      S.treat(g, S.treats(g)[0]);
      you(g, 3);
    }
    return o;
  };
  /* she knows you a bit better. Sitting down with her properly counts for more, in sim.js, and ends up here too */
  S.ivyKnows = (g, n) => {
    const r = g.ivy,
      was = r.lv;
    r.xp += n;
    while (r.lv < 5 && r.xp >= D.IVYXP[r.lv + 1]) r.lv++;
    if (r.lv === was) return 0;
    out(g, 'ivy', { lv: r.lv });
    if (r.lv >= 1) S.trophy(g, 'leaf');
    if (r.lv >= 3) S.trophy(g, 'softie');
    if (r.lv >= 5) S.trophy(g, 'asleep');
    return r.lv;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
