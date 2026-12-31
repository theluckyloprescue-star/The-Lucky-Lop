/* The Lucky Lop: the diary. No day ever has more than two things in it with a time on them. Rules only.
   A thing with a time on it is one you have to be there for: a stall or a music night, Rebecca's visit, a neutering morning, Ms Hallam, Lorna bringing somebody back,
   somebody bringing you a thing to sell, and each family who've come to take a rabbit home. Calls and knocks don't count. They come when they come */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { note } = S.k,
    MOST = (S.TIMED = 2);

  /* a family who can't really come yet: their rabbit's away, or poorly, or has fallen out with its friend. They're down for the next day, every day, until it's right */
  S.famWaits = (g, a) =>
    (a.r || []).some(id => {
      const r = S.rabbit(g, id);
      /* somebody in a foster home can be fetched from there. A little sign nobody's noticed doesn't show or get any worse there, so it can't hold them up either */
      return r && (S.staying(r) || (!S.foster(r) && S.ails(r).length) || (S.wobOf(g, r) || {}).w > 1);
    });
  /* what's in it on that day. but: a family to leave out */
  S.timed = (g, d, but) => {
    const l = [];
    if (g.plan && g.plan.day === d) l.push('plan');
    if (g.visit === d) l.push('visit');
    if (g.morn && g.morn.day === d) l.push('morn');
    if (g.insp && g.insp.day === d) l.push('hallam');
    if (g.lorna && g.lorna.back === d) l.push('lorna');
    if (g.sale && g.sale.st === 'coming' && g.sale.day === d) l.push('sale');
    for (const a of g.apps) if (a.st === 'booked' && a.when === d && a !== but && !S.famWaits(g, a)) l.push(a);
    return l;
  };
  S.freeDay = (g, d, but) => {
    while (S.timed(g, d, but).length >= MOST) d++;
    return d;
  };
  /* a day that's got too much in it: whichever family rang last comes on the next one with room. from: the first day that can still be changed.
     The others can't be moved, but there are never more than two of those on one day */
  S.spread = (g, from = g.day + 1) => {
    const put = [];
    for (let d = from; d < from + 10; d++)
      for (let l = S.timed(g, d); l.length > MOST; l = S.timed(g, d)) {
        const a = l.filter(x => x.id).pop();
        if (!a) break;
        a.when = S.freeDay(g, d + 1, a);
        if (!put.includes(a)) put.push(a);
      }
    return put;
  };
  /* somebody who'd already been told a day gets told the new one */
  const tell = (g, l) => {
    for (const a of l) {
      const n = D.FAMILIES[a.fam][0];
      note(g, WORDS.diary.moved(n, S.dayName(a.when), / and |^The /.test(n)));
    }
  };

  S.spreadSay = g => tell(g, S.spread(g));

  /* ---------- making a booking ---------- */
  const yes = S.appYes,
    takes = S.takes,
    plan = S.planEvent,
    visit = S.askVisit,
    morn = S.mornBook,
    thing = S.pickThing,
    tomorrow = S.tomorrow;
  /* which day they'd come for somebody, if you said yes now */
  S.homeDay = (g, a) => S.freeDay(g, Math.max(g.day + 1, g.pause || 0), a);
  S.appYes = (g, a, id) => {
    const o = yes(g, a, id);
    a.when = S.freeDay(g, a.when, a);
    return { ...o, day: a.when };
  };
  S.takes = (g, r, who) => {
    const o = takes(g, r, who),
      a = g.apps[g.apps.length - 1];
    if (a && a.st === 'booked') a.when = S.freeDay(g, a.when, a);
    return o;
  };
  S.planEvent = (g, o) => {
    const p = plan(g, o);
    S.spreadSay(g);
    return p;
  };
  S.askVisit = g => {
    const d = visit(g);
    g.visit = null;
    g.visit = S.freeDay(g, d);
    return g.visit;
  };
  S.mornBook = g => {
    const m = morn(g),
      d = m.day;
    m.day = 0;
    /* never on a Saturday: that's when everybody's at a stall */
    let to = S.freeDay(g, d);
    while (S.wd(to) === 6) to = S.freeDay(g, to + 1);
    m.day = to;
    return m;
  };
  S.pickThing = (g, i) => {
    const s = thing(g, i);
    if (s && s.day > g.day) {
      const d = s.day;
      s.day = 0;
      s.day = S.freeDay(g, d);
    }
    return s;
  };
  /* last thing at night, before tomorrow's read out */
  S.tomorrow = g => {
    S.spread(g, g.day);
    return tomorrow(g);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
