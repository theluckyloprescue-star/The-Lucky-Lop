/* The Lucky Lop: Ivy's own things. Six places, and a few to choose from for each. Some are bought, some are given.
   They change how her corner looks and nothing else: no other rule reads any of this */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { out } = S.k;

  /* what she has out now, and what is hers. Missing in older games, so it is made when it is needed */
  S.hers = g => {
    const h = (g.hers = g.hers || { on: {}, own: [] });
    for (const p in D.HERS)
      if (h.on[p] === undefined || !D.HERS[p].some(x => x.k === h.on[p])) h.on[p] = D.HERS[p][0].k;
    const lux = S.has(g, 'poster') ? 1 : 0;
    if (lux && !h.lux) {
      h.lux = 1;
      h.on.bed = 'poster';
    } else if (!lux && h.on.bed === 'poster') h.on.bed = 'cushion';
    return h;
  };
  S.herItem = (p, k) => D.HERS[p].find(x => x.k === k);
  S.herOwn = (g, p, k) => {
    const u = S.herItem(p, k);
    if (u.lux) return !!S.has(g, 'poster');
    return u.c === 0 || S.hers(g).own.includes(p + ':' + k);
  };
  /* '' or why not */
  S.herNo = (g, p, k) => {
    const u = S.herItem(p, k);
    if (S.herOwn(g, p, k)) return '';
    if (u.lux) return WORDS.hers.aLuxuryInUpgrades;
    if (u.gift) return u.gift === 'you' ? WORDS.hers.makeAFewThings : WORDS.hers.somebodyMayBringOne;
    if (u.if && !u.if(g)) return u.no;
    return u.c > g.cash ? WORDS.sim.costsPounds + u.c : '';
  };
  S.herPut = (g, p, k) => {
    if (S.herNo(g, p, k)) return 0;
    const h = S.hers(g),
      u = S.herItem(p, k);
    let paid = 0;
    if (!S.herOwn(g, p, k)) {
      S.pay(g, WORDS.hers.thingsForIvy, -u.c);
      h.own.push(p + ':' + k);
      paid = u.c;
    }
    h.on[p] = k;
    return { say: u.say, paid };
  };
  /* a present, at most one every few days, and always from somebody with a reason */
  S.herDay = g => {
    const h = S.hers(g);
    if (g.day < 6 || g.day - (h.gift || 0) < 4) return;
    for (const p in D.HERS)
      for (const u of D.HERS[p])
        if (u.gift && !S.herOwn(g, p, u.k) && u.if(g)) {
          h.own.push(p + ':' + u.k);
          h.gift = g.day;
          h.fresh = p;
          out(g, 'hers', { p, i: u.k });
          return;
        }
  };
  S.herCount = g =>
    Object.keys(D.HERS).reduce((n, p) => n + D.HERS[p].filter(u => u.k && S.herOwn(g, p, u.k)).length, 0);
})(typeof globalThis !== 'undefined' ? globalThis : this);
