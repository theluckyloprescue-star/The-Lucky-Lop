/* The Lucky Lop: the vegetable patch. You dig it, sow it, water it, and three nights later you pick it. Nothing ever dies, and nothing goes off.
   What each crop's called, and what people say, is in words/patch.js. patch.js draws it. The plan for it is docs/first-fortnight.md
   g.patch:
     l     the patches you've dug: [{ k: what's in it, or '', n: how many nights it's grown, wet: the day you last watered it }]
     tin   { which: packets left }, out of the tin Keith brought. null until it's come
     got   { which: how many times you've picked it }
     cakes how many cakes there are carrots for
     help  the night somebody watered the first lot because you'd forgotten */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has, well } = S.k,
    { min, max } = Math;

  /* nights: how long it takes to grow. most: how many patches there's room for.
     dig, sow, water, pick: how many minutes each one takes. own: what a cake with your own carrots in is worth, next to one without. room: the most cakes' worth you can keep */
  const K = (S.PATCH = { nights: 3, most: 1, dig: 20, sow: 10, water: 5, pick: 15, own: 1.15, room: 4 });
  /* what you get. greens: for the shed, in rabbit-days, which is what one rabbit gets through in a day. cakes: how many it does. made and n: what goes in the box for the stall.
     loves: whose favourite it is */
  const GIVES = (S.GIVES = {
    carrot: { cost: 2, greens: 6, cakes: 2, loves: ['carrot tops'] },
    green: { cost: 3, greens: 11, made: 'bag', n: 3, loves: [] },
    herb: { cost: 4, greens: 3, made: 'herb', n: 3, loves: ['parsley', 'basil', 'mint', 'dill', 'coriander'] }
  });
  S.CROPS = Object.keys(GIVES);

  const none = () => ({ l: [], tin: null, got: {}, cakes: 0, help: 0 }),
    fresh = S.fresh,
    check = S.check,
    tin = () => Object.fromEntries(S.CROPS.map(k => [k, 1]));
  S.fresh = () => ({ ...fresh(), patch: none() });
  S.check = g => {
    const o = check(g);
    g.patch = { ...none(), ...g.patch };
    /* a rescue Keith already goes to: he's left the tin by the raised beds */
    if (!g.patch.tin && g.beats.keith) g.patch.tin = tin();
    return o;
  };
  S.patchOpen = g => !!(g.patch && g.patch.tin);
  S.tinComes = g => {
    if (!g.patch.tin) g.patch.tin = tin();
  };

  /* ---------- how it's getting on ---------- */
  S.isWet = (g, d = g.day) => ['rain', 'snow'].includes(S.weather(g, d).k);
  S.patchWet = (g, p) => p.wet === g.day || S.isWet(g);
  S.patchReady = p => !!p.k && p.n >= K.nights;
  /* could do with a drink today */
  S.patchDry = (g, p) => !!p.k && !S.patchReady(p) && !S.patchWet(g, p);
  const never = g => !Object.keys(g.patch.got).length;
  /* what there is to do at it: dig, pick, sow, water, or nothing. One thing at a time, the most useful first */
  S.patchJob = g => {
    const l = g.patch.l;
    if (!S.patchOpen(g)) return '';
    if (!l.length) return 'dig';
    if (l.some(S.patchReady)) return 'pick';
    if (l.some(p => !p.k)) return 'sow';
    return l.some(p => S.patchDry(g, p)) ? 'water' : '';
  };

  /* ---------- the four things you do ---------- */
  S.patchDig = g => {
    if (!S.patchOpen(g) || g.patch.l.length >= K.most) return 0;
    g.patch.l.push({ k: '', n: 0, wet: 0 });
    S.tick(g, K.dig);
    return 1;
  };
  /* a packet out of the tin, or what a new one costs */
  S.seedCost = (g, k) => (g.patch.tin && g.patch.tin[k] ? 0 : GIVES[k].cost);
  S.sowNo = (g, k) => (S.seedCost(g, k) > g.cash ? WORDS.patch.cantRunTo : '');
  S.patchSow = (g, k) => {
    const p = g.patch.l.find(p => !p.k),
      c = S.seedCost(g, k);
    if (!p || S.sowNo(g, k)) return null;
    if (c) S.pay(g, WORDS.patch.seeds, -c);
    else g.patch.tin[k]--;
    Object.assign(p, { k, n: 0, wet: 0 });
    S.tick(g, K.sow);
    return p;
  };
  /* one go with the can does the lot */
  S.patchWater = g => {
    const l = g.patch.l.filter(p => S.patchDry(g, p));
    for (const p of l) p.wet = g.day;
    if (l.length) S.tick(g, K.water);
    return l.length;
  };
  /* { k, greens: how much went in the shed, over: 1 if there wasn't room for it all, made, n, cakes, loves: who it's a favourite of, first } */
  S.patchPick = g => {
    const p = g.patch.l.find(S.patchReady);
    if (!p) return null;
    const G = g.patch,
      x = GIVES[p.k],
      o = { k: p.k, first: !G.got[p.k], greens: x.greens, made: '', n: 0, cakes: 0 },
      s = S.stock(g, 'greens', x.greens, 'grown');
    o.over = s.over > x.greens * 0.3 ? 1 : 0;
    if (x.made) {
      if ((g.made || []).length < D.MOST) {
        g.made = [...(g.made || []), { k: x.made, q: 2, n: x.n, day: g.day }];
        Object.assign(o, { made: x.made, n: x.n });
      } else o.full = 1;
    }
    /* no room for any more of them, so they go over the wall to Brenda */
    if (o.over || o.full) g.good = min(6, g.good + 0.1);
    if (x.cakes) {
      o.cakes = max(0, min(K.room, G.cakes + x.cakes) - G.cakes);
      G.cakes += o.cakes;
    }
    o.loves = g.rab.filter(r => !S.away(r) && !r.ill && x.loves.includes(D.LOVES[r.love]));
    for (const r of o.loves) {
      r.know.love = 1;
      r.hearts = min(5, r.hearts + 0.12);
      well(r, 3);
    }
    G.got[p.k] = (G.got[p.k] || 0) + 1;
    S.count(g, 'picked');
    Object.assign(p, { k: '', n: 0, wet: 0 });
    S.tick(g, K.pick);
    return o;
  };
  /* last thing at night. A frosty one doesn't count, and neither does one when nobody's watered it. It just waits.
     The very first lot always comes up: if you've forgotten it, somebody goes round with a can for you */
  S.patchNight = g => {
    for (const p of g.patch.l) {
      if (!p.k || S.patchReady(p)) continue;
      const first = never(g),
        wet = S.patchWet(g, p);
      if (!first && (!wet || S.weather(g).k === 'frost')) continue;
      if (!wet && !g.patch.help) g.patch.help = g.day;
      p.n++;
    }
  };

  /* ---------- your own carrots in a cake ---------- */
  const newMade = S.newMade,
    makeCost = S.makeCost,
    worth = S.madeWorth;
  S.ownCake = (g, k) => k === 'whole' && !!g.patch && g.patch.cakes > 0;
  S.makeCost = (g, k) => (S.ownCake(g, k) ? 0 : makeCost(g, k));
  S.newMade = (g, k, q) => {
    const m = newMade(g, k, q);
    if (S.ownCake(g, k)) {
      g.patch.cakes--;
      m.own = 1;
    }
    return m;
  };
  S.madeWorth = m => worth(m) * (m.own ? K.own : 1);

  /* ---------- where the rest of the game hears about it ---------- */
  const night = S.nightLife,
    start = S.startDay,
    beatDone = S.beatDone,
    todo = S.todoLife,
    ahead = S.ahead;
  S.nightLife = g => {
    night(g);
    S.patchNight(g);
  };
  S.startDay = g => {
    const o = start(g);
    if (g.patch.help && g.patch.help === g.day - 1) S.k.note(g, WORDS.patch.somebodysWatered);
    return o;
  };
  S.beatDone = (g, id, fx) => {
    beatDone(g, id, fx);
    if (id === 'keith') S.tinComes(g);
  };
  S.todoLife = (g, add) => {
    todo(g, add);
    const j = S.patchJob(g),
      p = g.patch.l.find(S.patchReady);
    if (j) add(j === 'pick' ? WORDS.patch.pickThe(D.CROPS[p.k].the) : WORDS.patch.todo[j], 'patch', j === 'pick' ? 1 : 0);
  };
  S.ahead = g => {
    const l = ahead(g),
      p = g.patch.l.find(S.patchReady);
    if (p) l.unshift([WORDS.patch.willBeReady(D.CROPS[p.k].the), '']);
    return l;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
