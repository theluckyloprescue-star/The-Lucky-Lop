/* The Lucky Lop: who gets in touch. People who can't keep a rabbit ring up, or come to the gate. Some people ask a question,
   and some only ring for a word. The words are in www/words/callers.js, www/words/online.js and www/words/phone.js */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { out, deal, pick } = S.k,
    { rnd } = S;

  /* ---------- people who need you ----------
     How many a day, in each chapter, and how many of those are about a rabbit who needs a home. The rest have a question, and
     most people ask those online. Better kept rabbits all over the county mean fewer of all of them */
  const RATE = [0, 1.05, 1.35, 1.5, 1.6, 1.5],
    RABBIT = [0, 0.45, 0.8, 0.74, 0.76, 0.74],
    ASKS = 1 / 3;
  /* half of the people with a rabbit ring first. The other half turn up */
  S.comes = (at, t, c) => at(t, c.gate ? 'knock' : 'ring', { c });
  const caller = g => {
    const c = S.nextCall(g);
    return (c.gen ? rnd(g) < 0.5 : D.REHOME[c.i].gate) ? { ...c, gate: 1 } : c;
  };
  S.askers = (g, at, star, quiet) => {
    const n = g.day < 3 || quiet ? 0 : RATE[g.ch] * S.hard(g) * (1 - S.quietness(g)) * (star ? 0.5 : 1),
      l = (n | 0) + (rnd(g) < n % 1 ? 1 : 0) + (g.xcalls > 0 ? 1 : 0);
    if (g.xcalls > 0) g.xcalls--;
    for (let i = 0; i < l; i++) {
      const t = (640 + i * 150 + rnd(g) * 120) | 0,
        q = g.day >= 5 && !star && rnd(g) < RABBIT[g.ch] ? null : S.nextAsk(g);
      if (!q) {
        if (g.day >= 5 && (g.ch > 1 || !star)) S.comes(at, t, caller(g));
      } else if (rnd(g) < ASKS) {
        /* whoever is on the desk can manage those */
        if (S.on(g, 'desk')) {
          g.S += 1.5;
          g.county += 0.6;
          g.today.desk = (g.today.desk || 0) + 1;
        } else at(t, 'ring', { c: q });
      }
    }
  };

  /* somebody at the gate. They wait a while, and then they leave a note with their number on it */
  const WAITS = 110;
  S.knock = (g, e) => {
    if (g.door) {
      e.t = g.min + 40;
      g.q.push(e);
      return;
    }
    g.door = { ...e.c, id: g.uid++, until: g.min + WAITS };
    g.today.rang = 1;
    out(g, 'knock', {});
  };
  S.doorGone = g => {
    const c = g.door;
    g.door = null;
    g.voice.push({ ...c, note: 1 });
    out(g, 'gatenote', {});
  };
  /* what they say to your answer. No line comes round again until the rest have been used */
  const call = S.callDo;
  S.callDo = (g, c, ans) => {
    const o = call(g, c, ans);
    if (o.no) return o;
    if (g.door && g.door.id === c.id) g.door = null;
    const own = (S.callOf(c).back || {})[ans],
      k = ans === 'no' ? (o.ok ? 'no' : 'no0') : o.ok === 1 ? ans : ans + '0';
    o.back =
      own ||
      (k === 'no0' && c.gate && !c.note && S.needOf(g, c) !== 'help'
        ? D.CALLSAY.gate0
        : D.CALLSAY[k][deal(g, 'say' + k, D.CALLSAY[k].length)]);
    return o;
  };

  /* ---------- people who only want a word ----------
     At most one a day, and nobody rings on a day that is full already. It is only ever a chat: it stops by itself, nothing marks
     it down, and they try again another time. g.rings is what you have heard: { id: [the day, which answer you gave] } */
  const LAST = 90,
    LATER = 56;
  for (const x of D.RINGS) x.title = WORDS.run.aCall;
  S.ringOf = id => D.RINGS.find(x => x.id === id);
  /* the answer you gave in an earlier call, counting from 0, or -1 */
  S.rang = (g, id) => (g.rings[id] ? g.rings[id][1] : -1);
  const may = (g, x) =>
    g.ch >= (x.ch || 1) &&
    g.day >= (x.from || 4) &&
    (!x.met || S.metOn(g, x.met) > 0) &&
    (!x.after || (g.rings[x.after[0]] && g.day >= g.rings[x.after[0]][0] + x.after[1])) &&
    (!x.c || x.c(g, S)) &&
    (!x.r || !!x.r(g, S));
  S.nextRing = g => {
    const l = D.RINGS.filter(x => may(g, x)),
      fresh = l.filter(x => !g.rings[x.id]),
      next = fresh.filter(x => x.after);
    if (next.length && rnd(g) < 0.6) return pick(g, next);
    if (fresh.length) return pick(g, fresh);
    const old = l.filter(x => x.again && g.day - g.rings[x.id][0] > LATER);
    return old.length ? pick(g, old) : null;
  };
  const full = g =>
    g.day < 4 ||
    g.opening < 9 ||
    g.visit === g.day ||
    (g.plan && g.plan.day === g.day && g.plan.k !== 'night') ||
    (g.morn && g.morn.day === g.day) ||
    g.q.some(e => e.k === 'win') ||
    g.q.filter(e => ['ring', 'knock', 'beat', 'goodbye'].includes(e.k)).length > 3;
  S.ringer = g => {
    if (full(g) || rnd(g) > (g.ch < 2 ? 0.75 : 0.9)) return;
    const x = S.nextRing(g);
    if (!x) return;
    /* at a time when nobody else wants you */
    const l = [];
    for (let t = 590; t < 1090; t += 10) l.push([t, Math.min(999, ...g.q.map(e => Math.abs(e.t - t)))]);
    const far = Math.min(60, Math.max(...l.map(x => x[1])));
    const c = { k: 'chat', ring: x.id };
    if (x.r) c.r = x.r(g, S).id;
    g.q.push({
      t: pick(
        g,
        l.filter(x => x[1] >= far)
      )[0],
      k: 'ring',
      c
    });
    g.q.sort((a, b) => a.t - b.t);
  };
  const start = S.startDay;
  S.startDay = g => {
    const o = start(g);
    S.ringer(g);
    return o;
  };
  /* everybody you haven't got to yet today. The ones who only rang for a chat don't mind */
  S.missing = g => [
    ...g.q.filter(e => (e.k === 'ring' || e.k === 'knock') && !S.chatty(e.c)).map(e => e.c),
    ...[g.call, g.door, ...g.voice].filter(c => c && !S.chatty(c))
  ];
  /* what the phone says when it rings: a name, if it knows one */
  S.ringName = c => {
    const x = S.ringOf(c.ring);
    return !x || x.num ? '' : S.nm(x.who);
  };
  S.lasts = c => (c.k === 'chat' ? LAST : 70);
  S.chatty = c => !!c && c.k === 'chat';
  S.ringDone = (g, id, i) => {
    const x = S.ringOf(id),
      o = x.opts[i];
    g.rings[id] = [g.day, i];
    g.stats.calls++;
    S.count(g, 'calls');
    S.tick(g, 6);
    if (o && o[2]) S.fx(g, o[2], null, x);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
