/* The Lucky Lop: one thing at a time. Who's at the gate, and what waits until they've gone. This goes last, so it hears about everything first.
   g.held: { ids, pen } is somebody outside with a carrier, who stays there until you've been out and opened it
   g.lastAt: when something last came up that needs you */
(root => {
  const S = root.Sim || require('./sim.js'),
    /* things that want you, and the ones that come through the gate */
    WANTS = ['ring', 'knock', 'bring', 'beat', 'goodbye', 'sale', 'return', 'postie', 'visit'],
    GATE = WANTS.filter(k => k !== 'ring'),
    /* minutes between one and the next. It's about ten seconds of your time */
    GAP = 25,
    AGAIN = 15,
    /* nothing gets put off past this */
    LAST = 1150;
  /* a family who are standing there now, waiting to take somebody home. now: something that's only just come up. If it's a family arriving, they aren't there yet,
     so they don't have to wait behind themselves */
  S.famHere = (g, now) =>
    g.apps.filter(
      a =>
        a.st === 'booked' &&
        a.when <= g.day &&
        g.min >= 840 &&
        ![...(g.q || []), now].some(e => e && e.k === 'goodbye' && e.id === a.id)
    );
  /* who's at the gate now: held, door, wait, sale, fam, vet or postie. The first one that's true */
  S.atGate = (g, now) => {
    if (g.held) return 'held';
    if (g.door) return 'door';
    if (g.wait && (S.beatOf(g.wait) || {}).who !== 'letter') return 'wait';
    if (g.sale && g.sale.st === 'here') return 'sale';
    if (S.famHere(g, now).length) return 'fam';
    if (g.visit === g.day && g.min >= S.VISIT - 30) return 'vet';
    if (g.mail && g.mail.st === 'here') return 'postie';
    return '';
  };
  /* somebody on their way past only comes in when there's nobody else to see to, and then the next one waits a bit */
  S.cameBy = g => (g.lastAt = g.min);
  /* who you can't go to bed on. Somebody's holding a rabbit, or has come for one */
  S.cantLeave = g => (g.held ? 'held' : S.famHere(g).length ? 'fam' : '');

  const happen = S.happen;
  S.happen = (g, e) => {
    if (!WANTS.includes(e.k)) return happen(g, e);
    if (!e.now && g.min < LAST) {
      const at = S.atGate(g, e),
        letter = e.k === 'beat' && (S.beatOf(e.id) || {}).who === 'letter',
        there =
          /* a letter's no trouble to anybody, and the postman gets out of people's way by himself */
          !letter && GATE.includes(e.k) && e.k !== 'visit' && at && (at !== 'postie' || e.k === 'postie'),
        /* Brenda's waiting to go for a walk. She has the yard to herself for a bit, but not all day */
        walk = !letter && GATE.includes(e.k) && (S.spOn(g) || {}).k === 'walk' && g.min - (e.t0 || e.t) < 90,
        /* somebody on the phone, or somebody else a moment ago */
        soon = e.k !== 'visit' && (g.lastAt || 0) > g.min - GAP && g.lastAt <= g.min,
        call = GATE.includes(e.k) && e.k !== 'visit' && !letter && g.call && !S.chatty(g.call);
      if (there || soon || call || walk) {
        e.t0 = e.t0 || e.t;
        e.t = g.min + AGAIN;
        g.q.push(e);
        return;
      }
    }
    g.lastAt = g.min;
    return happen(g, e);
  };
  /* once you've finished with somebody, there's a breather before the next */
  for (const k of ['callDo', 'beatDone', 'goodbye', 'saleMet', 'ringDone', 'visitDone', 'adviceDone']) {
    const f = S[k];
    if (f)
      S[k] = (g, ...a) => {
        const o = f(g, ...a);
        g.lastAt = g.min;
        return o;
      };
  }
  /* at the end of the day there's no more waiting. Somebody you never knew about, because they were behind somebody else, doesn't count as missed:
     they come tomorrow instead */
  const end = S.endDay;
  S.endDay = g => {
    const late = g.q.filter(e => (e.k === 'knock' || e.k === 'ring') && e.t0 && !S.chatty(e.c));
    /* the same for somebody with a story, if it's one that wouldn't come round again */
    const story = g.q.filter(e => e.k === 'beat' && e.t0 && S.isTwist(e.id));
    g.q = g.q.filter(e => !late.includes(e) && !story.includes(e));
    for (const e of g.q) e.now = 1;
    const who = g.twr,
      o = end(g);
    for (const e of late) g.later.push({ day: g.day, c: e.c });
    for (const e of story) g.force.push({ id: e.id, day: g.day, r: who });
    g.lastAt = 0;
    return o;
  };
  const start = S.startDay;
  S.startDay = g => {
    g.lastAt = 0;
    const o = start(g);
    S.tinsDay(g);
    return o;
  };
  const check = S.check;
  S.check = g => {
    check(g);
    if (g.held && !g.held.ids.some(id => S.rabbit(g, id))) g.held = null;
    return g;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
