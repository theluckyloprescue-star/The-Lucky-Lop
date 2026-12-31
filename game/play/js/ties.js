/* The Lucky Lop: keeping friends friends, and Lorna, who bonds rabbits for a living. Rules only, no screen. What everybody says is in words/ties.js, and what you see is in ties.js.
   It's never for no reason, there are always four warnings before two rabbits have to live apart, and doing something about any of them can still save it.
   Every pair who live here have a line in g.ties, whoever made them friends:
     a, b, day, m, by, early    see js/bond.js. by is 'you', 'lorna' or 'came'
     bowl, hide                 they've got a second bowl, and a tunnel with two ways out
     apart                      whoever was left behind when the other one stayed at the vet's
     shook                      something's changed: moved, near (somebody new next door) or bang
     near                       who lives next door
     wob                        they're not getting on:
       why    ill, apart, room, change or early
       part   which bit of it: pen, bowl or hide for room, and moved, near or bang for change. The same as why for the rest
       w      which warning it's got to, 1 to 4
       on     the day it started. next: the day it gets worse, if nobody does anything
       by     whoever started it
       know   1 once you've worked out why
       clue   which clue you were given. i: which warning
       calm, sat, vet   the day you gave them a quiet day, sat with them, and had them looked at
       met    good meetings since it started. b: what a meeting needs, the same as in g.bonds
       did    the last day you did something that helped
   g.wobs    what there is to be told this morning: { a, b, w }, or { a, b, w: 5, ... } once they can't live together
   g.wobDay  the last day one started
   g.lorna   two rabbits who are staying with her: { a, b, k: 'new' or 'mend', day, back, paid, end, why, n }. end: how it'll go, ok, no or wrong. n: how many photos she's sent
   A rabbit staying at Lorna's has r.pen 'L', r.was and r.till, the same as at the vet's */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { out, note, trust, well, you, deal, pick } = S.k,
    { rnd } = S,
    { max, min, round } = Math,
    two = (g, t) => [S.rabbit(g, t.a), S.rabbit(g, t.b)],
    same = (t, a, b) => (t.a === a && t.b === b) || (t.a === b && t.b === a),
    fresh = S.fresh;
  S.fresh = () => ({ ...fresh(), wobs: [], wobDay: 0, lorna: null });

  /* ---------- who lives with who ----------
     everybody who lives with somebody has a line of their own, even if they came that way */
  const all = g => {
    g.ties = (g.ties || []).filter(t => {
      const [x, y] = two(g, t);
      return x && y && x.pair === t.b;
    });
    for (const r of g.rab) {
      const m = S.partner(g, r);
      if (m && !S.tieOf(g, r.id))
        g.ties.push({ a: r.id, b: m.id, day: g.day, m: S.match(g, r, m), by: 'came', early: 0 });
    }
    return g.ties;
  };
  S.tie = (g, r) => (S.partner(g, r) ? S.tieOf(g, r.id) || (all(g), S.tieOf(g, r.id)) : null);
  S.wobOf = (g, r) => {
    const t = r && r.pair && S.tieOf(g, r.id);
    return (t && t.wob) || null;
  };
  S.wobbly = g =>
    (g.ties || []).filter(t => {
      const [x, y] = t.wob ? two(g, t) : [];
      return x && y && x.pair === y.id;
    });

  /* ---------- why, and what puts it right ----------
     What a pair could do with, wherever they live: a proper pen, a second bowl and a tunnel */
  S.roomFor = (g, t) => {
    const x = S.rabbit(g, t.a);
    return [
      ['pen', !['X', 'Q', 'N'].includes(x.pen)],
      ['bowl', !!t.bowl],
      ['hide', !!t.hide]
    ];
  };
  const MEETS = 2;
  /* everything it'll take, and whether you've done it. cause: part of whatever started it */
  S.wobNeeds = (g, t) => {
    const w = t.wob,
      o = [];
    if (w.why === 'ill') o.push({ k: 'vet', ok: !!w.vet, cause: 1 });
    else if (w.why === 'room') o.push({ k: w.part, ok: S.roomFor(g, t).find(x => x[0] === w.part)[1], cause: 1 });
    else if (w.why === 'early') o.push({ k: 'meet', ok: w.met >= MEETS, n: w.met, of: MEETS, cause: 1 });
    else o.push({ k: 'calm', ok: !!w.calm, cause: 1 });
    const add = (k, ok, more) => o.some(x => x.k === k) || o.push({ k, ok, ...more });
    if (w.w === 2) add('bowl', !!t.bowl);
    if (w.w === 3) add('sit', !!w.sat);
    if (w.w > 3) add('meet', w.met >= MEETS, { n: w.met, of: MEETS });
    return o;
  };
  S.wobRight = (g, t) => S.wobNeeds(g, t).every(x => !x.cause || x.ok);
  S.wobDone = (g, t) => S.wobNeeds(g, t).every(x => x.ok);
  /* how long before the next warning, from each one */
  const GAP = [0, 2, 1, 2, 2],
    wait = (g, w) => GAP[w] + (S.way(g).safe ? 1 : 0);
  S.wobStart = (g, t, why, by, part = why) => {
    const [x, y] = two(g, t),
      bold = S.like(x).bold - S.like(y).bold;
    t.wob = {
      why,
      part,
      w: 1,
      on: g.day,
      next: g.day + wait(g, 1),
      by: by || (bold ? (bold > 0 ? x : y) : pick(g, [x, y])).id,
      know: 0,
      clue: deal(g, 'clue_' + part, D.CLUE[part].length),
      calm: 0,
      sat: 0,
      vet: 0,
      met: 0,
      b: null,
      did: 0
    };
    g.wobDay = g.day;
    S.count(g, 'wobbles');
    S.count(g, 'wob_' + part);
    tell(g, t);
    return t.wob;
  };
  const tell = (g, t) => {
    t.wob.i = deal(g, 'wob_' + t.wob.w, D.WOB[t.wob.w].length);
    g.wobs = [...(g.wobs || []).filter(q => !same(t, q.a, q.b)), { a: t.a, b: t.b, w: t.wob.w }];
  };
  /* they're all right again */
  const mended = (g, t, by) => {
    const l = two(g, t),
      w = t.wob;
    if (w.why === 'early') t.early = 0;
    t.wob = null;
    for (const r of l) {
      r.hearts = min(5, r.hearts + 0.15);
      well(r, 6);
    }
    S.count(g, 'mended');
    if (w.w > 2) trust(g, 0.06, l[0].name + ' and ' + l[1].name + WORDS.life.areFriends);
    g.wobs = (g.wobs || []).filter(q => !same(t, q.a, q.b));
    if (!by) out(g, 'mended', { a: t.a, b: t.b, i: deal(g, 'mended', D.MENDED.length) });
  };

  /* ---------- what you can do about it ----------
     Each comes back with how it went: ok 1 if that was the thing, 2 if it helps but it isn't what started it, 0 if it wasn't that. done: that's everything */
  const after = (g, t, k) => {
    const w = t.wob;
    if (!w) return { ok: 2, k, calm: 1 };
    const n = S.wobNeeds(g, t).find(x => x.k === k),
      ok = !n ? 0 : n.cause ? 1 : 2;
    if (ok) {
      w.did = g.day;
      if (ok === 1) w.know = 1;
      w.next = max(w.next, g.day + 2);
    }
    return { ok, k, done: S.wobDone(g, t) };
  };
  S.WATCH = 10;
  S.wobWatch = (g, t) => {
    t.wob.know = 1;
    S.tick(g, S.WATCH);
    return t.wob.why;
  };
  S.EXTRA = { bowl: 4, hide: 9 };
  S.extraNo = (g, t, k) => (t[k] ? WORDS.ties.gotOne : g.cash < S.EXTRA[k] ? WORDS.ties.notEnough : '');
  S.extraBuy = (g, t, k) => {
    if (S.extraNo(g, t, k)) return null;
    S.pay(g, WORDS.ties.forTheRabbits, -S.EXTRA[k]);
    t[k] = 1;
    S.tick(g, 10);
    return after(g, t, k);
  };
  const late = g => (g.min > 1200 ? WORDS.life.tooLateToday : '');
  S.calmNo = (g, t) => ((t.wob && t.wob.calm) || t.calmDay === g.day ? WORDS.ties.doneThat : late(g));
  S.calm = (g, t) => {
    if (S.calmNo(g, t)) return null;
    t.calmDay = g.day;
    if (t.wob) t.wob.calm = g.day;
    for (const r of two(g, t)) well(r, 3);
    S.tick(g, 20);
    return after(g, t, 'calm');
  };
  S.nearNo = (g, t) => (t.satDay === g.day ? WORDS.bond.swappedToday : late(g));
  S.sitNear = (g, t) => {
    if (S.nearNo(g, t)) return null;
    t.satDay = g.day;
    if (t.wob) t.wob.sat = g.day;
    for (const r of two(g, t)) {
      r.hearts = min(5, r.hearts + 0.08);
      r.sat = g.day;
    }
    you(g, 3);
    S.tick(g, 30);
    return after(g, t, 'sit');
  };
  /* Rebecca looks at the two of them, and there's nothing wrong. If there is something, it's S.tend and the usual bill */
  S.LOOKC = 20;
  S.lookCost = g => round(S.LOOKC * S.vetMul(g));
  S.lookNo = (g, t) =>
    t.wob && t.wob.vet
      ? WORDS.ties.beenAlready
      : g.cash < S.lookCost(g)
        ? WORDS.ties.notEnough
        : g.min > 1080
          ? WORDS.life.tooLateToday
          : '';
  S.bothLooked = (g, t) => {
    if (S.lookNo(g, t)) return null;
    S.pay(g, WORDS.life.vetTreatment, -S.lookCost(g));
    for (const r of two(g, t)) r.vet = g.day;
    if (t.wob) t.wob.vet = g.day;
    S.tick(g, 60);
    return after(g, t, 'vet');
  };
  /* the usual way: whoever had something wrong has had it seen to, and both of them went */
  const tend = S.tend;
  S.tend = (g, id, o = {}) => {
    const r = S.rabbit(g, id),
      t = r && S.tie(g, r),
      was = r && r.pen,
      p = S.pen(g, was),
      kept = p && { j: { ...p.j }, muck: p.muck },
      z = tend(g, id, o);
    if (!z || !t) return z;
    if (t.wob && !z.left.length) {
      t.wob.vet = g.day;
      after(g, t, 'vet');
    }
    /* only the poorly one stays, and the other one's back in the pen */
    if (z.nights && o.alone && was !== 'V') {
      const l = two(g, t).filter(x => !z.ill.includes(x.id));
      if (l.length === 1) {
        l[0].pen = was;
        delete l[0].was;
        delete l[0].till;
        if (p) Object.assign(p, kept);
        t.apart = l[0].id;
        z.alone = l[0].id;
      }
    }
    return z;
  };
  /* a pen with one of them still in it isn't free, and neither of them goes anywhere without the other */
  const waits = (g, r) => {
    const m = S.partner(g, r);
    return m && S.away(m) !== S.away(r) ? WORDS.ties.waitFor(S.away(m) ? m.name : r.name) : '';
  };
  for (const k of ['moveNo', 'transferNo', 'fosterNo']) {
    const f = S[k];
    S[k] = (g, r, ...a) => waits(g, r) || f(g, r, ...a);
  }
  /* a few more meetings, the same as when they first met */
  S.tieMeetNo = (g, t) =>
    two(g, t)
      .map(r =>
        S.away(r)
          ? WORDS.ties.notHere
          : r.edge > g.day
            ? WORDS.bond.onEdgeUntil + S.dayName(r.edge)
            : r.rest > 0
              ? WORDS.life.restingAfterTheVet
              : ''
      )
      .find(Boolean) || (t.wob.b && t.wob.b.day === g.day ? WORDS.life.onceADayIs : late(g));
  S.tieMeet = (g, t) => {
    const w = t.wob;
    w.b = w.b || {
      a: t.a,
      b: t.b,
      m: t.m,
      smell: S.SMELL,
      swap: 0,
      met: 1,
      day: 0,
      did: { ate: 1 },
      bad: 0,
      rest: 0,
      mend: 1
    };
    w.b.gap = max(1.6, [0, 2, 2.4, 3, 3.6][w.w] - w.met * 0.7);
    w.b.m = t.m === 'hard' ? 'maybe' : t.m;
    return w.b;
  };
  /* nowhere to part them to. It's looked at again every morning till there is (breaks, below) */
  const later = (g, t) => {
    if (!t) return 0;
    t.wob = { ...(t.wob || { met: 0 }), w: 4, next: g.day + 1, know: 1 };
    return 1;
  };
  const end = S.meetEnd;
  S.meetEnd = (g, b, m, fought) => {
    if (!b.mend) return end(g, b, m, fought);
    const [x] = two(g, b),
      t = S.tie(g, x),
      w = t.wob,
      z = end(g, { ...b, bad: -99, did: {} }, m, fought);
    b.day = g.day;
    if (z.k === 'fight') {
      if (!S.part(g, t)) z.stuck = later(g, t);
      return z;
    }
    if (!m.warn) w.met++;
    const o = after(g, t, 'meet');
    return { ...z, k: 'mend', good: !m.warn, n: w.met, of: MEETS, ...o };
  };

  /* ---------- when they can't live together any more ---------- */
  S.partTo = (g, r) => {
    const p = S.freePens(g).find(p => p.id !== r.pen);
    if (p) return p;
    return S.canCrate(g) ? S.spare(g) : null;
  };
  /* one of them moves out: whoever's bolder stays put */
  S.part = (g, t) => {
    const l = two(g, t).sort((a, b) => S.like(b).bold - S.like(a).bold),
      [stay, go] = l,
      p = S.partTo(g, go);
    if (!p) return 0;
    for (const a of g.apps.filter(a => a.st !== 'home' && (a.r || []).some(id => l.some(r => r.id === id))))
      S.appFree(g, a);
    stay.pair = go.pair = null;
    go.pen = p.id;
    go.in = g.day;
    p.j = {};
    p.muck = 0;
    g.ties = g.ties.filter(x => x !== t);
    g.wobs = (g.wobs || []).filter(q => !same(t, q.a, q.b));
    for (const r of l) {
      r.hearts = max(0, r.hearts - 0.3);
      well(r, -5);
    }
    S.count(g, 'parted');
    return p.id;
  };
  const breaks = (g, t) => {
    const [x, y] = two(g, t);
    if (!S.partTo(g, x)) return 0;
    const row = !S.way(g).safe && rnd(g) < { good: 0.2, maybe: 0.35, hard: 0.5 }[t.m],
      w = t.wob;
    S.part(g, t);
    const z = row ? S.fallOut(g, x, y, 0.4, 'late') : null;
    if (!row) (S.likeAll(x), S.likeAll(y));
    trust(g, -0.12, x.name + ' and ' + y.name + WORDS.ties.fellOut);
    g.wobs = [...(g.wobs || []), { a: x.id, b: y.id, w: 5, i: deal(g, 'wob_5', D.WOB[5].length), why: w.why, z }];
    return 1;
  };

  /* ---------- every morning ---------- */
  const NEXT = { A: 'C', C: 'A', B: 'D', D: 'B' },
    HOW = { good: 1, maybe: 1.4, hard: 1.9 };
  const change = (g, t) => {
    const [x, y] = two(g, t),
      near = NEXT[x.pen]
        ? S.inPen(g, S.pen(g, NEXT[x.pen]) || { id: '' })
            .map(r => r.id)
            .join()
        : '';
    if (t.pen && t.pen !== x.pen && !t.shook) t.shook = 'moved';
    if (t.near !== undefined && t.pen === x.pen && near && t.near !== near && !t.shook) t.shook = 'near';
    t.near = near;
    t.pen = x.pen;
    return [x, y];
  };
  /* what it might be about, and how likely. sure: it doesn't wait its turn */
  const reasons = (g, t) => {
    const [x, y] = change(g, t),
      l = [x, y],
      o = [],
      since = g.day - t.day,
      bad = l.flatMap(r => S.ails(r).map(z => [r, g.day - (z.o.on ?? g.day)])).find(z => z[1] > 1);
    if (t.early > 0 && since > 0) {
      if (since > 7) t.early = 0;
      else o.push(['early', 0.13 * t.early, 1]);
    }
    if (t.apart) {
      if (!l.some(S.away)) {
        o.push(['apart', 0.75, 1, t.apart]);
        t.apart = 0;
      }
    }
    if (t.shook) {
      o.push(['change', { moved: 0.14, near: 0.12, bang: 0.4 }[t.shook], t.shook === 'bang' ? 1 : 0, 0, t.shook]);
      t.shook = 0;
    }
    if (bad) o.push(['ill', 0.3, 1, bad[0].id]);
    const lack = S.roomFor(g, t).filter(z => !z[1]);
    if (lack.length)
      o.push(['room', lack[0][0] === 'pen' ? 0.2 : 0.04, 0, 0, lack[0][0] === 'pen' ? 'pen' : pick(g, lack)[0]]);
    if (!l.some(r => r.sign || r.ill || r.ever) && since > 5) o.push(['sore', 0.025 * S.way(g).ill]);
    return o;
  };
  const QUIET = 10;
  const day = g => {
    g.wobs = [];
    const l = all(g).slice();
    let one = S.wobbly(g).length;
    for (const t of l) {
      const [x, y] = two(g, t),
        w = t.wob;
      if ([x, y].some(r => S.away(r) || r.kits || r.q)) {
        if (w) w.next = max(w.next, g.day + 1);
        continue;
      }
      if (w) {
        if (S.wobDone(g, t)) mended(g, t);
        /* you've put right whatever started it, so it won't get any worse */
        else if (S.wobRight(g, t) || g.day < w.next) continue;
        else if (w.w < 4) {
          w.w++;
          w.next = g.day + wait(g, w.w);
          if (w.w > 2) {
            for (const r of [x, y]) well(r, -3);
            w.know = max(w.know, w.w > 3 ? 1 : 0);
          }
          tell(g, t);
        } else if (!breaks(g, t)) w.next = g.day + 1;
        continue;
      }
      const why = reasons(g, t);
      if (one || x.away || g.ch < 2 || g.day < 12) continue;
      for (const [k, p, sure, by, part] of why) {
        if (!sure && g.day - (g.wobDay || 0) < QUIET) continue;
        if (rnd(g) >= p * HOW[t.m]) continue;
        let id = by,
          y1 = k;
        if (k === 'sore') {
          /* one of them hurts somewhere, and this is the first anybody's heard of it */
          const r = pick(g, [x, y]);
          r.sign = { k: pick(g, ['teeth', 'foot', 'ears']), d: 0 };
          id = r.id;
          y1 = 'ill';
        }
        S.wobStart(g, t, y1, id, part);
        one = 1;
        break;
      }
    }
    g.wobs.sort((a, b) => b.w - a.w);
  };
  const moveTo = S.moveTo;
  S.moveTo = (g, r, id) => {
    const o = moveTo(g, r, id),
      t = S.tie(g, r);
    if (t) {
      t.shook = 'moved';
      if (t.wob) after(g, t, 'pen');
    }
    return o;
  };
  const fx = S.fx;
  S.fx = (g, f, r, b) => {
    const o = fx(g, f, r, b);
    if (f.bang) for (const t of all(g)) t.shook = 'bang';
    return o;
  };

  /* ---------- Lorna ----------
     You can ring her once you've made one pair friends yourself. She has them for four days */
  S.LORNA = { new: 180, mend: 120, wrong: 30, days: 4 };
  const ODDS = { good: 0.9, maybe: 0.7, hard: 0.5 };
  S.lornaKnown = g => (g.tally.pairs || 0) > 0;
  S.lornaNo = (g, a, b, k) =>
    !S.lornaKnown(g)
      ? WORDS.ties.oneYourself
      : g.lorna
        ? WORDS.ties.sheHasTwo
        : (k === 'new'
            ? [a, b].map(r => S.bondNo(g, r)).find(Boolean)
            : [a, b].some(S.away)
              ? WORDS.ties.notHere
              : '') || (g.cash < S.LORNA[k] ? WORDS.ties.notEnough : g.min > 1020 ? WORDS.life.tooLateToday : '');
  S.lornaGo = (g, a, b, k) => {
    if (S.lornaNo(g, a, b, k)) return null;
    const c = S.LORNA[k],
      m = S.match(g, a, b),
      wrong = k === 'new' && m === 'hard',
      ok = rnd(g) < (k === 'mend' ? 0.9 : ODDS[m]);
    S.pay(g, WORDS.ties.lornaBill, -c);
    const old = S.bondOf(g, a.id);
    if (old) S.bondStop(g, old);
    for (const r of [a, b]) {
      const p = S.pen(g, r.pen);
      r.was = r.pen;
      r.till = g.day + (wrong ? 1 : S.LORNA.days);
      r.pen = 'L';
      if (p) {
        p.j = {};
        p.muck = 0;
      }
    }
    if (g.guard === a.id || g.guard === b.id) g.guard = null;
    g.lorna = {
      a: a.id,
      b: b.id,
      k,
      day: g.day,
      back: a.till,
      paid: c,
      end: wrong ? 'wrong' : ok ? 'ok' : 'no',
      why: S.matchWhy(g, a, b)[1],
      n: 0,
      s: deal(g, 'lornas', D.LORNA.photos.length)
    };
    S.count(g, 'lorna');
    /* the day they come home is a busy one, so a family might have to come the day after */
    S.spreadSay(g);
    S.tick(g, 25);
    return g.lorna;
  };
  /* the photo she sends every evening. gap: how far apart they are in it */
  S.lornaPhoto = g => {
    const L = g.lorna;
    if (!L || L.back <= g.day || L.end === 'wrong') return null;
    const i = L.n++;
    return { a: L.a, b: L.b, i, k: L.k, s: L.s, end: L.end, last: L.back - g.day === 1 };
  };
  S.lornaDue = g => !!g.lorna && g.lorna.back <= g.day;
  /* they're home. Comes back with how it went */
  S.lornaHome = g => {
    const L = g.lorna;
    if (!L) return null;
    g.lorna = null;
    const l = [L.a, L.b].map(id => S.rabbit(g, id)).filter(Boolean),
      o = { k: L.end, kind: L.k, a: L.a, b: L.b, ids: l.map(r => r.id), why: L.why, back: 0, day: L.day };
    for (const r of l) {
      const p = S.pen(g, r.was),
        free = p && S.inPen(g, p).every(x => x.pair === r.id);
      r.pen = (free ? p : S.freePens(g)[0] || S.spare(g)).id;
      r.in = g.day;
      delete r.was;
      delete r.till;
      well(r, 5);
    }
    if (l.length < 2) return o;
    const [x, y] = l;
    if (L.end === 'ok') {
      if (L.k === 'mend') {
        const t = S.tie(g, x);
        if (t && t.wob) mended(g, t, 'lorna');
        if (t) t.early = 0;
      } else {
        g.lornaS = L.s;
        S.pairUp(g, x, y, 'lorna');
        delete g.lornaS;
        g.ties.push({ a: x.id, b: y.id, day: g.day, m: S.match(g, x, y), by: 'lorna', early: 0 });
      }
      S.likeAll(x);
      S.likeAll(y);
      return o;
    }
    S.likeAll(x);
    S.likeAll(y);
    o.back = L.end === 'wrong' ? L.paid - S.LORNA.wrong : round(L.paid / 2);
    S.pay(g, WORDS.ties.lornaBill, o.back);
    if (L.k === 'mend') {
      const t = S.tie(g, x);
      if (t) o.pen = S.part(g, t);
      if (t && !o.pen) o.stuck = later(g, t);
    }
    return o;
  };
  const happen = S.happen;
  S.happen = (g, e) => (e.k === 'lorna' ? out(g, 'lorna', {}) : happen(g, e));

  /* ---------- day by day ---------- */
  const start = S.startDay,
    stop = S.endDay,
    todo = S.todoLife,
    ready = S.ready,
    ahead = S.ahead,
    night = S.nightLife,
    check = S.check;
  S.startDay = g => {
    /* a family doesn't take two rabbits who aren't speaking. They come tomorrow instead */
    for (const a of g.apps)
      if (a.st === 'booked' && a.when <= g.day && (a.r || []).some(id => (S.wobOf(g, S.rabbit(g, id)) || {}).w > 1))
        a.when = g.day + 1;
    const o = start(g);
    day(g);
    if (S.lornaDue(g)) g.q.push({ t: 570, k: 'lorna' });
    return o;
  };
  S.endDay = g => {
    if (S.lornaDue(g)) {
      const z = S.lornaHome(g);
      note(g, WORDS.ties.homeFromLorna, { bad: z.k === 'ok' ? 0 : 1 });
    }
    const pic = S.lornaPhoto(g),
      sum = stop(g);
    if (pic) sum.lorna = pic;
    return sum;
  };
  S.ready = (g, r) => {
    const l = ready(g, r),
      w = S.wobOf(g, r);
    if (w && w.w > 1) l.push(WORDS.ties.notGettingOn);
    if (r.pen === 'L') l.push(WORDS.ties.atLornas);
    if (waits(g, r)) l.push(waits(g, r));
    return l;
  };
  S.bondNo = (no => (g, r) => (r.pen === 'L' ? WORDS.ties.atLornas : no(g, r)))(S.bondNo);
  S.todoLife = (g, add) => {
    todo(g, add);
    for (const t of S.wobbly(g)) {
      const [x, y] = two(g, t);
      if (S.away(x) || S.away(y) || S.wobDone(g, t)) continue;
      const w = t.wob;
      add(
        S.wobRight(g, t) || w.did === g.day
          ? WORDS.ties.nearlyThere(x.name, y.name)
          : WORDS.ties.todo[w.w](S.rabbit(g, w.by).name, S.partner(g, S.rabbit(g, w.by)).name),
        x.pen,
        w.did === g.day ? 0 : w.w > 2 ? 2 : 1
      );
    }
    if (S.lornaDue(g)) add(WORDS.ties.lornaToday, 'gate', 1);
  };
  S.ahead = g => {
    const l = ahead(g);
    if (S.lornaDue(g)) l.unshift([WORDS.ties.lornaToday, WORDS.ties.atHalfNine]);
    return l;
  };
  S.nightLife = g => {
    night(g);
    for (const r of g.rab) {
      if (r.pen === 'L') {
        well(r, 2);
        continue;
      }
      /* on their own, and not used to it */
      if (waits(g, r) && !S.away(r)) well(r, -4);
    }
  };
  /* rescues from before this: everybody who lives with somebody gets a line, and starts off settled */
  S.check = g => {
    const old = !g.wobs;
    g = check(g);
    g.wobs = g.wobs || [];
    g.wobDay = g.wobDay || 0;
    g.lorna = g.lorna || null;
    all(g);
    if (old) for (const t of g.ties) if (g.day - t.day > 3) t.early = 0;
    return g;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
