/* The Lucky Lop: the rabbits' own stories. The rules: whose story it is, when the next bit is ready, and what an answer does.
   The first five rabbits have one each. After that there is one for each sort of rabbit, and whoever turns up first gets it.
   At most one bit a day in the whole rescue, only once their run is done, and it speeds up when a family is coming for them,
   so that it finishes before they go home. The words are in www/words/plots.js */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { you, well } = S.k;
  const list = v => (Array.isArray(v) ? v : [v]);
  const all = g => (g.plots = g.plots || { who: {}, day: 0, done: [] });
  S.plots = all;

  /* ---------- whose story is it ---------- */
  S.plotKey = (g, r) => {
    if (!r || r.id === 'ivy') return '';
    if (r.star && D.PLOTS[r.star]) return r.star;
    if (r.star || r.kits || r.foster || !D.PLOTS[r.trait]) return '';
    const w = all(g).who[r.trait];
    if (w) return w === r.id ? r.trait : '';
    /* one story to a pair is enough, and it is not for somebody who is already on their way out */
    const m = S.partner(g, r);
    if (r.away || (m && m.plot)) return '';
    return r.trait;
  };
  const of = (g, r) => D.PLOTS[S.plotKey(g, r)];

  /* the day they go, if it is known: a family is coming, or the foster home is ready for the babies */
  const leaves = (g, r) => {
    if (r.kits) return g.day + r.kits - 1;
    const a = r.away && g.apps.find(x => x.id === r.away && x.st === 'booked');
    return a ? a.when : 0;
  };
  const start = (g, r, k) => {
    r.plot = { k, i: 0, day: Math.max(r.day || 0, r.in || 0) || g.day, ans: {} };
    all(g).who[k] = r.id;
    return r.plot;
  };
  /* the next bit for this rabbit, if it is ready: which part, or -1 */
  S.plotPart = (g, r) => {
    const k = S.plotKey(g, r),
      P = D.PLOTS[k];
    if (!P || S.away(r) || S.isOut(g, r) || !r.pen || S.isQuar(r.pen) || r.q || g.opening < 9 || g.day < 2) return -1;
    if (r.ill || (r.sign && r.sign.seen)) return -1;
    const q = r.plot || { i: 0, day: Math.max(r.day || 0, r.in || 0) || g.day, ans: {} },
      n = P.parts.length;
    if (q.i >= n || q.seen === g.day) return -1;
    const go = leaves(g, r),
      left = go ? Math.max(1, go - g.day + 1) : 99;
    /* no time left to wait. If there are more bits than days, the ones in the middle go, and the end never does */
    if (n - q.i >= left) return n - left;
    const x = P.parts[q.i];
    if ((x.last && left > 2) || g.day - q.day < x.wait) return -1;
    return go || (r.hearts || 0) >= (x.hearts || 0) ? q.i : -1;
  };
  /* today's bit, for the whole rescue. Somebody who is going home today comes first, and does not have to share */
  S.plotToday = g => {
    const l = g.rab
      .map(r => ({ r, i: S.plotPart(g, r), go: leaves(g, r) }))
      .filter(x => x.i >= 0)
      .sort((a, b) => (a.go || 999) - (b.go || 999) || b.i - a.i || a.r.day - b.r.day);
    if (!l.length) return [];
    const now = l.filter(x => x.go && x.go <= g.day);
    if (now.length) return now;
    return all(g).day === g.day ? [] : [l[0]];
  };
  /* is there something to see in this run? Only once the jobs there are done */
  S.plotIn = (g, p) => {
    if (!p || S.isQuar(p.id) || p.id === 'ivy' || S.jobs(g, p).length) return null;
    return S.plotToday(g).find(x => x.r.pen === p.id) || null;
  };

  /* ---------- telling it ---------- */
  S.plotName = (g, r) => S.say(of(g, r).n, r);
  S.plotTell = (g, r, i) => {
    const P = of(g, r),
      x = P.parts[i],
      ans = (r.plot || { ans: {} }).ans,
      v = x.by ? ans[x.by] || 0 : 0,
      t = typeof x.t === 'function' ? x.t(g, S, r) : x.by ? x.t[v] : x.t;
    return {
      n: S.say(P.n, r),
      t: list(t).map(q => S.say(q, r)),
      pose: x.pose || 'loaf',
      prop: S.plotProp(g, r, i),
      /* what you say or do, the small print (what it costs, or else the tone it is in), and 1 if you cannot afford it */
      a: x.a.map(a => [S.say(a[1], r), a[3] || D.TONE[a[0]], S.plotCan(g, a[3]) ? 0 : 1]),
      last: i === P.parts.length - 1
    };
  };
  /* the small print says what it costs, and this is what makes it true: £4, +£3 or 20 minutes */
  const read = s => {
    let m;
    if ((m = /^\+£(\d+)$/.exec(s || ''))) return { cash: +m[1] };
    if ((m = /^£(\d+)$/.exec(s || ''))) return { cash: -m[1] };
    if ((m = /^(\d+) minutes$/.exec(s || ''))) return { min: +m[1] };
    return {};
  };
  S.plotCan = (g, s) => {
    const c = read(s).cash || 0;
    return c >= 0 || g.cash >= -c;
  };
  S.plotDo = (g, r, i, v) => {
    const k = S.plotKey(g, r),
      P = D.PLOTS[k],
      x = P.parts[i],
      a = x.a[v] || x.a[0],
      q = r.plot || start(g, r, k),
      f = read(a[3]);
    if (x.ask) q.ans[x.ask] = v;
    q.i = i + 1;
    q.day = q.seen = g.day;
    all(g).day = g.day;
    if (f.cash) S.pay(g, S.say(P.n, r), f.cash);
    S.tick(g, f.min || 5);
    S.tone(
      g,
      a[0],
      x.a.map(y => y[0])
    );
    /* it is a nice thing to have done, and that is about all. Trust comes from sitting with them */
    r.hearts = Math.min(5, (r.hearts || 0) + 0.12);
    well(r, 2);
    you(g, 2);
    const t = S.say(a[2], r);
    (q.told = q.told || []).push(t);
    if (q.i >= P.parts.length) {
      q.end = g.day;
      all(g).done.push(k);
    }
    return { t, end: q.i >= P.parts.length };
  };

  /* ---------- what is in the run while the story is on ----------
     What the last bit left there, or what the first bit is about. A bit that says nothing about it leaves things as they were */
  S.plotProp = (g, r, i) => {
    const P = of(g, r);
    if (!P) return '';
    const q = r.plot || { i: 0, ans: {} };
    let n = Math.min(i === undefined ? Math.max(0, q.i - 1) : i, P.parts.length - 1);
    while (n > 0 && P.parts[n].prop === undefined) n--;
    const x = P.parts[n],
      p = x.prop;
    return Array.isArray(p) ? p[x.by ? q.ans[x.by] || 0 : 0] || '' : p || '';
  };
  /* the same, for the run in the yard. The first five have had theirs since the day they came */
  S.plotThing = (g, r) => {
    const k = S.plotKey(g, r);
    return k && (r.star || r.plot || S.plotToday(g).some(x => x.r === r)) ? S.plotProp(g, r) : '';
  };

  /* ---------- going home ----------
     A story that got to its end has its own goodbye, and its own letter afterwards */
  S.plotBye = (g, r) => {
    const q = r.plot;
    return q && q.end && D.PLOTS[q.k] ? S.say(D.PLOTS[q.k].bye, r) : D.TRAITS[r.trait].bye;
  };
  /* for the scrapbook: what the story was called, and how it ended */
  S.plotKept = r => {
    const P = D.PLOTS[r.plot];
    return P ? { n: S.say(P.n, r), t: r.name + ' ' + S.say(P.bye, r) } : null;
  };
  S.plotLetter = r => {
    const k = r.plot;
    return k && D.PLOTS[k] ? S.say(D.PLOTS[k].letter, r) : D.TRAITS[r.trait].letter;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
