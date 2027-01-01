/* The Lucky Lop: what each rabbit likes doing with you best. Being read to, a game of skittles, sitting on your coat.
   You see two small signs of it, when you get down by their pen or while you're watching them, one a day at most. After that you get to have a guess.
   Once you know, you can do it with them, once a day. When they trust you with all five hearts, they start it themselves, and show you the last thing there is to find out.
   What's kept on a rabbit: joy (which one, from the first sign on), hints (how many signs you've seen), hinted (the day of the last one), nope (what you've tried),
   tried (the last day you had a guess), did (the last day you did it together), and in r.know: joy (you know what it is) and five (the day of the last thing).
   The words are in words/joys.js.
   Ivy isn't in any of this */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { hash } = S,
    { well, you, deal } = S.k,
    num = r => +String(r.id).replace(/\D/g, '') || 0;

  /* ---------- which one ---------- */
  /* worked out from what they're like and their number, so somebody from an older rescue has one already.
     Nobody who dreads big coats gets a coat, and nobody who's old, or poorly for good, has to run */
  S.joy = r => {
    if (r.joy) return r.joy;
    const l = (D.JOYFOR[r.star] || D.JOYFOR[r.trait] || ['rub']).filter(
      k => !(k === 'coat' && /coat/.test(D.FEARS[r.fear])) && !(k === 'race' && (r.old || r.ever))
    );
    return l[(hash(num(r) + 3, (r.love || 0) * 17 + (r.fear || 0), 940) * l.length) | 0] || 'rub';
  };
  const of = r => D.JOYS[S.joy(r)],
    side = r => (hash(num(r), 5, 941) < 0.5 ? 0 : 1);
  /* how it goes after "loves", and on the button */
  S.joyIs = r => S.say(of(r).is, r);
  S.joyDoes = r => S.say(of(r).do, r);

  /* ---------- finding out ---------- */
  S.HINTS = 2;
  const settled = r => r.id !== 'ivy' && !r.q && !r.kits && !S.away(r) && r.pen !== 'X';
  const due = (g, r) =>
    settled(r) &&
    !r.know.joy &&
    !!r.know.t &&
    (r.hints || 0) < S.HINTS &&
    r.hinted !== g.day &&
    r.hearts >= 1.8 &&
    !r.ill;
  /* a sign of it from somebody in this pen, if there's one due: { id, n: which, t: what you see } */
  S.joySign = (g, p) => {
    const r = S.inPen(g, p).find(r => due(g, r));
    if (!r) return null;
    const n = r.hints || 0;
    r.joy = S.joy(r);
    r.hints = n + 1;
    r.hinted = g.day;
    return { id: r.id, n, t: S.joySigns(r)[n] };
  };
  /* the ones you've seen, so that they can be read again on their page */
  S.joySigns = r =>
    of(r)
      .hint[side(r)].slice(0, r.know.joy ? 0 : r.hints || 0)
      .map(t => S.say(t, r));
  /* seen enough, and the guess is still to come */
  S.joyNear = r => settled(r) && !r.know.joy && (r.hints || 0) >= S.HINTS;
  /* it's one of the three moments the next time you spend half an hour with them. What you've tried already isn't there again */
  S.joyAsk = (g, r) => {
    if (!S.joyNear(r) || r.tried === g.day) return null;
    const me = S.joy(r),
      l = Object.keys(D.JOYS).filter(k => k !== me && !(r.nope || []).includes(k)),
      o = [me];
    while (o.length < 3 && l.length) o.push(l.splice((S.rnd(g) * l.length) | 0, 1)[0]);
    return {
      d: D.JOYASK[deal(g, 'joyask', D.JOYASK.length)],
      a: o.map((k, i) => [D.JOYS[k].ask, i ? 0 : 1, k]),
      w: D.JOYS[me].yes,
      pose: 'front',
      own: 1,
      joy: 1
    };
  };
  /* what you tried. '' if that's it, or what they made of it if it isn't. There's another go tomorrow */
  S.joyTry = (g, r, k) => {
    if (k === S.joy(r)) {
      S.joyFound(g, r);
      return '';
    }
    r.nope = [...(r.nope || []), k];
    r.tried = g.day;
    return S.say(D.JOYS[k].no[deal(g, 'joyno' + k, D.JOYS[k].no.length)], r);
  };
  S.joyFound = (g, r) => {
    if (r.know.joy) return;
    r.joy = S.joy(r);
    r.know.joy = 1;
    delete r.hints;
    delete r.hinted;
    delete r.nope;
    delete r.tried;
    S.count(g, 'learned');
    g.tally.joys = (g.tally.joys || 0) + 1;
  };

  /* ---------- doing it ---------- */
  /* these are all right for somebody who's resting */
  const QUIET = ['rub', 'coat', 'read', 'sing', 'flat'];
  S.joyCan = (g, r) =>
    !!(r.know && r.know.joy) && settled(r) && r.did !== g.day && ((!r.ill && !r.rest) || QUIET.includes(S.joy(r)));
  /* whoever's in there that you haven't done it with yet today */
  S.joyIn = (g, p) => S.inPen(g, p).find(r => S.joyCan(g, r)) || null;
  /* { k, go: how it starts, on: the button, t: how it goes } */
  S.joyDo = (g, r) => {
    const J = of(r),
      first = g.joyDay !== g.day;
    S.joyFound(g, r);
    r.did = g.joyDay = g.day;
    S.warm(g, r, 0.22);
    well(r, 5);
    /* the first one of the day does you good as well */
    you(g, first ? 4 : 1);
    S.tick(g, 20);
    return {
      id: r.id,
      k: S.joy(r),
      go: S.say(J.go[0], r),
      on: J.go[1],
      t: S.say(J.fun[deal(g, 'joy' + S.joy(r), J.fun.length)], r)
    };
  };

  /* ---------- all five hearts ---------- */
  S.ALLFIVE = 4.9;
  /* somebody who trusts you with all five, and hasn't shown you yet */
  S.fiveDue = r => settled(r) && !r.ill && !r.rest && r.hearts >= S.ALLFIVE && !!r.know.t && !r.know.five;
  S.fiveIn = (g, p) => S.inPen(g, p).find(S.fiveDue) || null;
  /* how they start it */
  S.fiveAsk = r => S.say(of(r).five, r);
  /* the last thing there is to find out about them */
  S.fiveIs = r => {
    const l = D.FIVE[r.trait];
    return S.say(l[(hash(num(r) + 1, 7, 942) * l.length) | 0], r);
  };
  S.fiveDone = (g, r) => {
    r.know.five = g.day;
    S.count(g, 'learned');
    g.tally.fives = (g.tally.fives || 0) + 1;
    return S.fiveIs(r);
  };

  /* watching them is one way to see a sign. The other's getting down by the pen in the first place */
  const watch = S.watch;
  S.watch = (g, p) => {
    const o = watch(g, p),
      h = o && S.joySign(g, p);
    return h ? { ...o, hint: h } : o;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
