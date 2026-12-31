/* The Lucky Lop: how you are, and why. A mug of tea shows it. Rules only: the words are in words/mug.js, and the mug's drawn in ../mug.js.
   g.you is how rested you are, 0 to 100. Work takes it down, and sleep, tea and Ivy put it back.
   What's on your mind is worked out from the rescue as it is this minute, so putting something right makes you feel better there and then.
   How you are is the first with the second taken off. It costs a bit of time and a bit of tact, and never anything worse.
   g.fret  things that happened, and stay with you for a day or two: [{ k, d: the day, n: a name or a number }]
   g.wise  { on: the last day you said something wise, said: { who: [which ones] } } */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { trust, you } = S.k,
    { hash } = S,
    { max, min, round } = Math;

  /* calm, fine, frayed: the least you need to be each one. Under the last, you're frazzled.
     most: as much as worrying can take off you, however bad it gets. film: how much is left of it the day after a film
     job: how long a job takes, in minutes. snap: what a snappy answer costs somebody who works here, and everybody else */
  const K = (S.MUG = {
    calm: 70,
    fine: 45,
    frayed: 20,
    most: 35,
    film: 0.5,
    job: { calm: 8, fine: 8, frayed: 9, frazzled: 11 },
    snap: [5, 0.15],
    from: 1020
  });
  /* how long each one stays with you, in days, counting the day it happened */
  const LASTS = { missed: 2, back: 3, took: 2, left: 1 },
    fresh = S.fresh,
    check = S.check,
    none = () => ({ fret: [], wise: { on: 0, said: {} } });
  S.fresh = () => ({ ...fresh(), ...none() });
  S.check = g => {
    const o = check(g);
    g.fret = g.fret || [];
    g.wise = g.wise || none().wise;
    return o;
  };
  S.fret = (g, k, n = 0) => {
    g.fret = [...(g.fret || []).filter(f => f.k !== k && g.day - f.d < 5), { k, d: g.day, n }];
  };

  /* ---------- what's on your mind ----------
     [{ k, w: how much, n: a name or a number, go: where it takes you }], worst first. go is the same as in the list in the corner */
  S.worries = g => {
    const l = [],
      add = (k, w, go, n) => l.push({ k, w, go, n }),
      ill = g.rab.filter(
        r => !S.away(r) && S.ails(r).some(x => x.o.told || x.o.w > 0 || (x.a === 'sign' && x.o.seen) || x.a === 'new')
      );
    if (g.letter) add(g.letter.k === 'money' ? 'bank' : 'last', 14, g.letter.k === 'money' ? 'computer' : 'pen');
    if (S.hallamDue(g) || (g.insp && g.insp.sent)) add('county', 12, ill[0] ? ill[0].pen : '');
    if (ill.length)
      add(
        ill.length > 1 ? 'ills' : 'ill',
        min(19, 6 + ill.length * 5),
        ill[0].pen,
        ill.length > 1 ? ill.length : ill[0].name
      );
    if (g.cash < 0 && !(g.letter && g.letter.k === 'money')) add('broke', 9, 'computer');
    const desk = g.sun ? g.sun.on.filter(e => e.late).length : 0;
    if (desk) add('red', 9, 'bills');
    else if (g.sun && g.sun.wait) add('red', 6, '');
    if (g.loan) add('loan', min(12, 4 + round(g.loan.owe / 50)), 'computer', g.loan.owe);
    const pair = S.wobbly(g).filter(t => !S.wobDone(g, t))[0];
    if (pair)
      add(
        'pair',
        min(12, 4 + pair.wob.w * 2),
        S.rabbit(g, pair.a).pen,
        [pair.a, pair.b].map(i => S.rabbit(g, i).name).join(' and ')
      );
    const n = g.min >= K.from ? S.left(g) : 0;
    if (n > 4) add('jobs', min(12, round(n * 0.8)), 'pen', n);
    const out = Object.keys(D.SUP).find(k => S.daysLeft(g, k) < 0.6 && !S.coming(g, k));
    if (out) add(g.sup[out] > 0.05 ? 'foodlow' : 'food', 5, 'computer', D.SUP[out].n.toLowerCase().replace(' box', ''));
    for (const f of g.fret || []) {
      const age = g.day - f.d;
      if (age < LASTS[f.k])
        add(f.k, { missed: 4, back: 8, took: 6, left: 5 }[f.k] * (1 - age / LASTS[f.k] / 2), '', f.n);
    }
    return l.sort((a, b) => b.w - a.w);
  };
  /* how much all that takes off you */
  S.weighs = g =>
    min(
      K.most,
      S.worries(g).reduce((n, x) => n + x.w, 0) * S.way(g).you * (g.nights && g.nights.ease === g.day ? K.film : 1)
    );
  S.how = g => max(0, g.you - S.weighs(g));
  S.mugOf = (g, n = S.how(g)) => (n >= K.calm ? 'calm' : n >= K.fine ? 'fine' : n >= K.frayed ? 'frayed' : 'frazzled');
  /* being worn out counts as a reason, for the page that says why. 1 to 3, like the rest */
  S.drops = x => (x.w >= 11 ? 3 : x.w >= 6 ? 2 : 1);
  S.worn = g => (g.you < K.frayed ? 3 : g.you < K.fine ? 2 : g.you < K.calm ? 1 : 0);
  S.jobMin = g => K.job[S.mugOf(g)];

  /* ---------- calm: one wiser thing to say, once a day ---------- */
  S.wise = (g, who, scene) => {
    if (!D.WISE || D.NOTNOW.includes(scene) || g.wise.on === g.day || S.mugOf(g) !== 'calm') return null;
    const k = D.WISE[who] ? who : D.STRANGERS.includes(who) ? 'any' : '';
    if (!k) return null;
    const said = (g.wise.said[k] = g.wise.said[k] || []),
      l = D.WISE[k];
    /* somebody you know only says a thing like that once. A stranger's always somebody new */
    if (said.length >= l.length) {
      if (k !== 'any') return null;
      g.wise.said[k] = said.slice(-2);
    }
    const i = l.findIndex((_, i) => !g.wise.said[k].includes(i));
    return { k, i, who, wise: 1, you: l[i][0], them: [].concat(l[i][1]) };
  };
  S.wiseSaid = (g, m) => {
    g.wise.said[m.k].push(m.i);
    g.wise.on = g.day;
    S.count(g, 'chats');
    const h = S.helper(g, m.who);
    if (h) h.mood = min(100, h.mood + 12);
    else trust(g, 0.04);
    S.tick(g, 3);
  };

  /* ---------- frazzled: one of your answers comes out snappier than you meant ----------
     opts: [what you say, small print, look, can't]. Only an ordinary answer, with nothing but its tone underneath, and you can see it before you say it.
     The others are as they always were. It goes by what the answer is, so it's the same one if you ask them something first */
  S.snappy = (g, opts, scene) => {
    if (!opts || D.NOTNOW.includes(scene) || S.mugOf(g) !== 'frazzled') return null;
    const l = opts.filter(o => !o[3]),
      x = l
        .filter(o => [D.TONE.kind, D.TONE.funny].includes(o[1]))
        .map(o => [o, hash(g.seed, g.day, o[0].length)])
        .sort((a, b) => a[1] - b[1])[0];
    /* there's always something else you could say */
    if (!x || l.length < 2) return null;
    return { i: opts.indexOf(x[0]), t: D.SNAP[(hash(g.seed, g.day + 77, x[0][0].length) * D.SNAP.length) | 0] };
  };
  /* what it costs, and how they take it. who isn't always a name: on the phone it's only a voice */
  S.snapped = (g, who) => {
    const k = typeof who !== 'string' ? 'phone' : D.SNAPPED[who] ? who : 'any',
      h = S.helper(g, who);
    if (h) h.mood = max(0, h.mood - K.snap[0]);
    else g.good = max(0, g.good - K.snap[1]);
    return D.SNAPPED[k][S.k.deal(g, 'snap_' + k, D.SNAPPED[k].length)];
  };

  /* ---------- what stays with you ---------- */
  const back = S.comeBack,
    bye = S.goodbye,
    start = S.startDay,
    end = S.endDay;
  S.comeBack = (g, id) => {
    const n = g.returned,
      o = back(g, id);
    if (g.returned > n) S.fret(g, 'back', g.rab[g.rab.length - 1].name);
    return o;
  };
  /* good news does you good */
  S.goodbye = (g, a) => {
    const o = bye(g, a);
    you(g, 8);
    return o;
  };
  S.startDay = g => {
    const o = start(g);
    if (g.gs && g.gs.gone && g.gs.gone.day === g.day) S.fret(g, 'took');
    return o;
  };
  S.endDay = g => {
    const sum = end(g);
    if (sum.bad) S.fret(g, 'missed', sum.bad);
    if (sum.miss > 3) S.fret(g, 'left', sum.miss);
    return sum;
  };
  S.NOW.calm = g => S.how(g) >= K.calm;
  S.NOW.frazzled = g => S.how(g) < K.frayed;
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
