/* The Lucky Lop: things you make yourself, for the stall. One a day, about three quarters of an hour.
   They wait in a box until the next stall, and you set the price of each */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { has, deal } = S.k,
    { hash } = S,
    { round } = Math;
  D.MOST = 8;

  /* what goes into it. A carton of eggs or your own carrots can bring it down to nothing */
  S.makeCost = (g, k) => D.MADE[k].cost || 0;
  S.madeNo = (g, k) => {
    const u = D.MADE[k],
      c = S.makeCost(g, k);
    /* it comes out of the vegetable patch */
    if (u.grown) return WORDS.make.fromThePatch;
    if (u.bake && !g.beats.brenda) return WORDS.make.brendaHasTheRecipe;
    if (k === 'herb' && !has(g, 'greensbed') && !has(g, 'glass')) return WORDS.make.needsAGreensBed;
    if (k === 'toy' && !has(g, 'workshop')) return WORDS.make.needsTheWorkshop;
    if (c && c > g.cash) return WORDS.sim.costsPounds + c;
    return '';
  };
  S.canMake = g =>
    !S.bakeOpen(g)
      ? WORDS.make.notYet
      : g.makeDay === g.day
        ? WORDS.make.thatIsEnoughFor
        : (g.made || []).length >= D.MOST
          ? WORDS.make.theBoxIsFull
          : '';
  /* q: 0 it went wrong, 1 has character, 2 good, 3 lovely. What each one fetches, next to the price you chose */
  S.QUAL = [0.35, 0.7, 1, 1.25];
  S.madeWorth = m => S.QUAL[m.q];
  S.newMade = (g, k, q) => ({ k, q, n: D.MADE[k].n, day: g.day });
  /* wait: the time it took hasn't gone yet, because you're still looking at what you've made. S.madeTime spends it */
  S.madeIt = (g, k, q, o, by, wait) => {
    const u = D.MADE[k],
      c = S.makeCost(g, k),
      m = S.newMade(g, k, q);
    if (o) m.o = o;
    if (by) m.by = by;
    g.made = [...(g.made || []), m];
    if (!by) g.makeDay = g.day;
    g.stats.made = (g.stats.made || 0) + 1;
    if (c) S.pay(g, WORDS.make.bakingAndCraftThings, -c);
    if (!by && !wait) S.tick(g, 45);
    return (q ? D.MADESAY[q - 1] : D.MADEBAD[u.bake ? 'bake' : 'craft'])[g.stats.made % 3];
  };
  /* three quarters of an hour goes by. Anybody who'd have rung or knocked in the middle of it does it a few seconds after you're back */
  S.madeTime = g => {
    const to = g.min + 45;
    for (const e of g.q) if (['ring', 'knock'].includes(e.k) && e.t <= to) e.t = to + 20;
    S.tick(g, 45);
  };
  /* the quick way, for somebody helping, or a pretend player */
  S.craft = (g, by, q = 2) => {
    const l = Object.keys(D.MADE).filter(k => !S.madeNo(g, k)),
      k = l[deal(g, 'make', 97) % l.length];
    S.madeIt(g, k, q, null, by);
    return k;
  };
  /* sold in the last week: people have one already, so it goes for a little less */
  S.lately = (g, k) => {
    const d = (g.sold || {})[k];
    return d && g.day - d < 8 ? 0.85 : 1;
  };
  /* one thing fewer to write: a card you made yourself says thank you twice over */
  S.useCard = g => {
    const i = (g.made || []).findIndex(m => m.k === 'card');
    if (i < 0) return 0;
    const m = g.made[i];
    if (--m.n < 1) g.made.splice(i, 1);
    return 1;
  };

  S.ownCard = g => {
    const who = g.givers && g.givers[0];
    if (!S.useCard(g)) return 0;
    g.good = Math.min(6, g.good + 0.13);
    g.S += 0.3;
    if (who && who.who !== 'Somebody') {
      const p = (g.pals = g.pals || {});
      p[who.who] = (p[who.who] || 0) + 1;
    }
    return 1;
  };

  /* at a stall: four things fit on the table, the nicest first. What nobody buys comes home, except cake, which is eaten */
  S.madeTake = (g, kind) => {
    /* not what you've put away, or what somebody's asked you for */
    const kept = S.wanted && g.gs ? S.wanted(g) : null;
    return kind === 'night'
      ? []
      : (g.made || [])
          .filter(m => m.under !== 2 && m !== kept && (kind === 'cake' || !D.MADE[m.k].bake))
          .sort(
            (a, b) =>
              (kind === 'cake' ? D.MADE[b.k].bake || 0 : 0) - (kind === 'cake' ? D.MADE[a.k].bake || 0 : 0) || b.q - a.q
          )
          .slice(0, 4);
  };
  S.madeSell = (g, kind) => {
    const l = S.madeTake(g, kind),
      o = [];
    let money = 0;
    l.forEach((m, i) => {
      const p = S.priceOf(g, m.k),
        ok = hash(g.seed, g.day, 400 + i) < S.willSell(g, m.k);
      let got = 0;
      if (ok) {
        got = p * m.n * S.madeWorth(m) * S.lately(g, m.k);
        g.made = g.made.filter(x => x !== m);
      } else if (D.MADE[m.k].bake) g.made = g.made.filter(x => x !== m);
      money += got;
      o.push({ k: m.k, n: m.n, p, got: round(got * 100) / 100, q: m.q, m, eaten: !ok && D.MADE[m.k].bake ? 1 : 0 });
    });
    for (const x of o) if (x.got) (g.sold = g.sold || {})[x.k] = g.day;
    return { l: o, money: round(money * 100) / 100 };
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
