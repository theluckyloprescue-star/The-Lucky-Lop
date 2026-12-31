/* The Lucky Lop: somebody's poorly. The warnings, what Rebecca charges and does, the payday loan, and Ms Hallam from the county. The words are in
   www/words/poorly.js, and what you see is in www/poorly.js.
   There are three ways a rabbit can be waiting for the vet: a sign (r.sign, somebody who lives here), an illness nobody's seen yet (r.ill), and a newcomer who can't wait (r.q.now).
   Each keeps the same things about itself:
     on     the day it began
     w      how many warnings there have been: 0 to 4. 3 is an emergency, and 4 is the last one
     fin    the day of the last one
     told   1 once you know it's one for the vet
   A rabbit staying at the surgery has r.pen 'V', r.was (the pen it's coming back to) and r.till (the day).
   g.warns  what there is to be told this morning: [{ id, k, w }]
   g.grace  the day somebody had to go in a hurry. Whatever didn't get done that day is forgiven
   g.insp   Ms Hallam's coming. day, sent: when the letter came, read: 1 once you've opened it, second: 1 when it's the visit after a written warning
   g.loan   n: what you borrowed. owe: what they want back. due: the day. cap: the most it can ever be. late: how many times you've missed it
   g.over   { k: 'ill' } is a rescue she closed */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has, out, note, trust, well, you, deal, pick } = S.k,
    { rnd } = S,
    { max, min, round } = Math,
    both = (g, r) => [r, S.partner(g, r)].filter(Boolean),
    fresh = S.fresh;
  S.fresh = () => ({ ...fresh(), warns: [], grace: 0, insp: null, loan: null, cross: [] });

  /* ---------- what's wrong, and what it costs ----------
     [rung early, left, nights at the surgery if it's been left, what they've still got to get over, the same if it's been left] */
  S.BILL = {
    nails: [0, 60, 0],
    mat: [50, 85, 0],
    ears: [80, 155, 0],
    eye: [80, 190, 1, 'eye', 'eye'],
    bite: [85, 240, 2, 'rest', 'rest'],
    foot: [100, 225, 2, '', 'hocks'],
    chest: [130, 290, 1],
    gut: [135, 325, 2],
    drops: [135, 325, 2],
    flies: [160, 410, 3],
    teeth: [200, 380, 2, 'teeth', 'teeth'],
    tilt: [185, 395, 3, 'tilt', 'tilt'],
    hurt: [120, 260, 1, 'rest', 'rest'],
    thin: [50, 155, 1],
    hocks: [100, 225, 2],
    coat: [65, 110, 0]
  };
  /* a third off, while you're new. It goes as people get used to you, and in Gentle it stays */
  S.easy = g => (2 + S.usedTo(g)) / 3;
  /* how much that's saved you, to say so. Nothing in Gentle, where it's always like that */
  S.knocked = (g, c) => (S.way(g).wear ? round(c / S.easy(g) - c) : 0);
  /* long claws and knots stay small for a good while. A tilt's only a wobble on the first day */
  const QUIET = { nails: 2, mat: 2, tilt: 0 };
  /* everything a rabbit's waiting for the vet with. a: which of the three it is, o: where it's kept */
  S.ails = r =>
    r.id === 'ivy'
      ? []
      : [
          r.sign && { o: r.sign, k: r.sign.k, a: 'sign' },
          r.ill && !r.ill.vet && { o: r.ill, k: r.ill.k, a: 'ill' },
          r.q && r.q.now && { o: r.q, k: r.q.now, a: 'new' }
        ].filter(x => x && S.BILL[x.k]);
  /* is it one that can't wait at all? */
  S.cantWait = x =>
    x.a === 'new' || x.k === 'tilt' ? x.a !== 'sign' || (x.o.w || 0) > 0 : x.a === 'sign' && !!D.SIGNS[x.k].now;
  /* the worst of them, or nothing */
  S.ail = r => S.ails(r).sort((a, b) => (b.o.w || 0) - (a.o.w || 0) || S.cantWait(b) - S.cantWait(a))[0] || null;
  /* 0 rang early, 1 a day late, 2 left */
  S.lateness = x => {
    const w = x.o.w || 0;
    return w > 2 ? 2 : S.cantWait(x) ? 0 : QUIET[x.k] ? (w ? 2 : 0) : w > 1 ? 1 : 0;
  };
  S.bill = (g, x) => {
    const [a, b] = S.BILL[x.k];
    return round([a, (a + b) / 2, b][S.lateness(x)] * S.vetMul(g) * S.easy(g));
  };
  /* everything that wants doing, for them and their friend, with whatever matters most at the top. You can only choose if there's more than one */
  S.things = (g, r) =>
    both(g, r)
      .flatMap(z =>
        S.ails(z)
          .filter(x => x.a !== 'new')
          .map(x => ({
            id: z.id,
            a: x.a,
            k: x.k,
            c: S.bill(g, x),
            late: S.lateness(x),
            w: x.o.w || 0,
            now: S.cantWait(x) ? 1 : 0,
            nights: S.lateness(x) > 1 ? S.BILL[x.k][2] : 0
          }))
      )
      .sort((a, b) => b.now - a.now || b.w - a.w || b.c - a.c);
  /* a knot nobody's left yet is one for the groomer */
  S.groomer = x => x.k === 'mat' && !(x.w || 0);
  S.price = (g, r) => S.bill(g, { o: r.sign, k: r.sign.k, a: 'sign' });

  /* ---------- Rebecca sees to it ----------
     one: only what matters most, and the rest another day. quiet: it's bedtime, so it doesn't take any of the day.
     Paid for on the day, in full, or it doesn't happen. Comes back with what she did, or nothing if there isn't the money */
  const mend = (g, t) => {
    const z = S.rabbit(g, t.id),
      B = S.BILL[t.k],
      w = z.well,
      p = S.pen(g, z.pen);
    if (t.a === 'ill') z.ill.vet = g.day;
    else {
      const after = B[t.late > 1 ? 4 : 3];
      z.sign = null;
      if (t.k === 'nails') z.trim = g.day;
      if (t.k === 'mat') z.brushed = g.combed = g.day;
      if (after === 'rest') z.rest = 2;
      else if (after && !z.ill) {
        S.sicken(g, z, after);
        z.ill.vet = g.day;
        z.well = max(z.well, min(w, 60));
      }
    }
    if (t.k === 'tilt') {
      g.tiltDay = g.day;
      /* it spreads in their wee, so the pen wants a proper clean */
      if (p) {
        p.muck = max(p.muck, 2);
        delete p.j.tidy;
      }
    }
    z.vet = g.day;
    well(z, t.late > 1 ? 14 : 10);
    if (p && z.ill) {
      p.j.care = 1;
      if (g.min >= S.DUSK) p.j.care2 = 1;
    }
    if (p && z.rest) {
      p.j.wound = 1;
      if (g.min >= S.DUSK) p.j.wound2 = 1;
    }
  };
  S.tend = (g, id, o = {}) => {
    const r = S.rabbit(g, id),
      all = S.things(g, r),
      did = o.one ? all.slice(0, 1) : all;
    if (!did.length) return null;
    const c = did.reduce((n, x) => n + x.c, 0),
      late = max(...did.map(x => x.late)),
      w = max(...did.map(x => x.w)),
      nights = max(...did.map(x => x.nights)),
      groom = did.every(S.groomer),
      t = o.quiet ? 0 : groom ? min(50, S.vetTime(g, r)) : S.vetTime(g, r),
      l = both(g, r);
    if (g.cash < c) return null;
    S.pay(g, groom ? WORDS.poorly.theGroomer : WORDS.life.vetTreatment, -c);
    for (const x of did) mend(g, x);
    if (late < 1) {
      S.vetXp(g, 2);
      trust(g, 0.03);
      g.today.right++;
    } else if (late > 1) S.vetXp(g, -1);
    if (did.some(x => x.now)) g.grace = g.day;
    for (const x of l) S.vowMet(g, 'vet', x.id);
    g.warns = (g.warns || []).filter(x => !l.some(z => z.id === x.id) || S.ails(S.rabbit(g, x.id)).length);
    if (nights) S.stay(g, r, nights);
    if (!o.quiet) you(g, t > 60 ? -8 : -3);
    if (t) S.tick(g, t);
    return {
      c,
      t,
      did,
      left: S.things(g, r),
      nights,
      till: nights ? g.day + nights : 0,
      late,
      w,
      both: l.length > 1,
      ill: did.map(x => x.id),
      rest: l.some(x => x.rest)
    };
  };
  /* a few nights at the surgery. The two of them stay together, whichever one it is */
  S.stay = (g, r, nights) => {
    const p = S.pen(g, r.pen);
    for (const x of both(g, r)) {
      /* already there with a friend, so it's however long the longer one takes */
      if (x.pen === 'V') {
        x.till = Math.max(x.till || 0, g.day + nights);
        continue;
      }
      x.was = x.pen;
      x.till = g.day + nights;
      x.pen = 'V';
    }
    if (p) {
      p.j = {};
      p.muck = 0;
    }
  };
  S.nightsFor = k => S.BILL[k][2];
  /* home from the surgery, first thing */
  const home = g => {
    for (const r of g.rab) {
      if (r.pen !== 'V' || r.till > g.day) continue;
      const p = S.pen(g, r.was),
        /* their friend might have stayed behind in it */
        to =
          p && S.inPen(g, p).every(x => x.pair === r.id)
            ? p
            : r.was === 'X'
              ? S.spare(g)
              : S.freePens(g)[0] || S.spare(g);
      for (const x of both(g, r)) {
        x.pen = to.id;
        delete x.was;
        delete x.till;
      }
      out(g, 'vethome', { id: r.id });
    }
  };

  /* ---------- a few more ways to be poorly ----------
     None of them's anybody's fault. All of them are easier to put right early */
  const more = g => {
    const d = g.day;
    if (d < 9 || g.rab.some(r => S.ails(r).length)) return;
    for (const r of g.rab) {
      if (r.sign || r.ill || r.kits || r.q || r.away || S.away(r) || d - r.day < 6) continue;
      const x = rnd(g) / S.way(g).ill,
        k =
          x < 0.003
            ? d - r.day > 20 && !r.ever
              ? 'teeth'
              : ''
            : x < 0.0065
              ? d > 20 && r.ever !== 'tilt' && d - (g.tiltDay || -99) > 40
                ? 'tilt'
                : ''
              : x < 0.011
                ? 'eye'
                : x < 0.0155 && r.pair
                  ? 'bite'
                  : '';
      if (!k) continue;
      r.sign = { k, d: 0 };
      return;
    }
  };

  /* ---------- the warnings ----------
     Small on the first day. Then one every morning, and each costs more than the one before. When it can't wait: one straight away, one at bedtime, and the last one the next morning */
  const up = (g, r, x, w, bed) => {
    x.o.w = w;
    if (x.a === 'sign') x.o.seen = x.o.seen || g.day;
    x.o.told = 1;
    const cut = n => (r.hearts = max(0, r.hearts - n));
    if (w === 2) {
      cut(0.4);
      trust(g, -0.12, r.name + WORDS.poorly.neededTheVet);
    } else if (w === 3) {
      cut(0.6);
      trust(g, -0.3, r.name + WORDS.poorly.neededTheVet);
      const i = deal(g, 'seenit', D.SEENIT.length);
      g.cross = [
        { day: g.day + (bed ? 1 : 0), i, n: r.name, who: (rnd(g) * D.USERS.length) | 0 },
        ...(g.cross || [])
      ].slice(0, 3);
    } else if (w === 4) {
      cut(0.6);
      trust(g, -0.3, r.name + WORDS.poorly.stillNeedsTheVet);
      x.o.fin = g.day;
    }
    g.warns = [...(g.warns || []).filter(q => q.id !== r.id), { id: r.id, k: x.k, w, bed: bed ? 1 : 0 }];
  };
  const day = g => {
    g.warns = [];
    for (const r of g.rab) {
      if (S.away(r)) continue;
      for (const x of S.ails(r)) {
        const o = x.o;
        /* it's only just started, or it's from before there were warnings. Either way, it starts from the beginning */
        if (o.on === undefined) {
          o.on = g.day;
          o.w = 0;
        }
        const n = g.day - o.on,
          can = S.cantWait(x) || (x.k === 'tilt' && n > 0);
        if (can) {
          if (o.w < 4) up(g, r, x, o.w === 3 ? 4 : o.w ? 3 : 1);
        } else if (n > (QUIET[x.k] || 0) && o.w < 4) up(g, r, x, o.w + 1);
      }
    }
    g.warns.sort((a, b) => b.w - a.w);
  };
  /* the one at bedtime. It does no harm to ask twice. Comes back with whoever it's about */
  S.bedtime = g => {
    const l = [];
    /* how things stood when she'd have looked round, before tonight makes anybody's warning worse */
    if (S.hallamDue(g) && !g.insp.bad) g.insp.bad = left(g, g.insp.second ? 3 : 4).map(r => r.id);
    for (const r of g.rab) {
      if (S.away(r)) continue;
      for (const x of S.ails(r)) {
        if (!S.cantWait(x)) continue;
        if (x.o.on === undefined) x.o.on = g.day;
        /* whoever only came today hasn't been mentioned yet */
        if ((x.o.w || 0) < 3) up(g, r, x, x.o.w ? 3 : 1, 1);
        l.push(r);
      }
    }
    return l;
  };
  S.letterDue = g => !!(g.insp && g.insp.sent && !g.insp.read);
  /* anybody who should be told about this minute, worst first */
  S.unwell = g => g.rab.filter(r => !S.away(r) && S.ail(r) && (S.ail(r).o.w || 0) > 0);

  /* ---------- Ms Hallam ---------- */
  const LOOK = 660,
    left = (g, n) => g.rab.filter(r => !S.away(r) && S.ails(r).some(x => (x.o.w || 0) >= n));
  const county = g => {
    const l = left(g, 4).filter(r => S.ails(r).some(x => x.o.fin < g.day));
    if (l.length && !(g.insp && g.insp.sent)) {
      const r = l[0],
        d = max(g.day + 2, min(...l.flatMap(r => S.ails(r).map(x => (x.o.fin || g.day) + 3))));
      g.insp = { day: g.insp ? min(g.insp.day, d) : d, sent: g.day, id: r.id, n: r.name, second: g.insp ? 1 : 0 };
    }
    if (g.insp && g.insp.day <= g.day) g.q.push({ t: LOOK, k: 'hallam' });
  };
  const happen = S.happen;
  S.happen = (g, e) => (e.k === 'hallam' ? out(g, 'hallam', {}) : happen(g, e));
  S.hallamDue = g => !!g.insp && g.insp.day <= g.day;
  /* she's looked in every pen. ok: a written warning, and she'll be back. fine: the second visit went well. shut: the rescue's closed. takes: in Gentle, she takes the poorly ones instead */
  S.hallam = g => {
    const I = g.insp;
    if (!I) return null;
    const bad = left(g, I.second ? 3 : 4).filter(r => !I.bad || I.bad.includes(r.id));
    g.insp = null;
    if (!bad.length) {
      if (I.second) {
        trust(g, 0.15, WORDS.poorly.msHallamsHappy);
        return { k: 'fine' };
      }
      g.insp = { day: g.day + 7, second: 1 };
      return { k: 'ok', day: g.insp.day };
    }
    const r = bad.sort((a, b) => S.ail(b).o.w - S.ail(a).o.w)[0],
      x = S.ail(r),
      o = {
        id: r.id,
        n: r.name,
        sex: r.sex,
        coat: r.coat,
        kind: x.k,
        on: x.o.on,
        days: g.day - x.o.on,
        /* how many times you'd been told, which is one fewer for something that can't wait */
        told: S.cantWait(x) ? Math.max(1, x.o.w - 1) : x.o.w,
        second: I.second ? 1 : 0,
        true: deal(g, 'true', D.TRUE.length)
      };
    if (!S.way(g).safe) {
      g.over = { k: 'ill', day: g.day, ...o };
      return { ...o, k: 'shut' };
    }
    const go = [...new Set(bad.flatMap(z => both(g, z)))],
      m = S.partner(g, r),
      /* where they were, and for how long, for closed.js */
      was = Object.fromEntries(go.map(z => [z.id, { pen: z.pen, here: g.day - (z.in || z.day || g.day) }]));
    for (const z of go) {
      for (const a of g.apps.filter(a => a.st !== 'home' && (a.r || []).includes(z.id))) S.appFree(g, a);
      const b = S.bondOf(g, z.id);
      if (b) S.bondStop(g, b);
      if (g.guard === z.id) g.guard = null;
      S.leaves(g, z);
    }
    g.warns = [];
    trust(g, -0.5, WORDS.poorly.msHallamTook(go.map(z => z.name).join(' and ')));
    note(g, WORDS.poorly.msHallamTook(go.map(z => z.name).join(' and ')), { bad: 1 });
    return {
      ...o,
      k: 'takes',
      gone: go.map(z => ({ id: z.id, n: z.name, coat: z.coat, sex: z.sex, ...was[z.id] })),
      mate: m ? m.name : ''
    };
  };

  /* ---------- a payday loan ----------
     For emergencies: somebody needs the vet and you can't pay, or you owe money already. It's dear, and they won't lend anybody more than £300 altogether.
     Borrowing again before you've paid it back puts it all together, and it's due two weeks from then */
  S.LEND = [100, 200, 300];
  const TERM = 14;
  S.vetNeeds = g => {
    const l = g.rab
      .filter(r => !S.away(r))
      .map(r =>
        r.q
          ? r.q.now
            ? S.rushCost(g, r)
            : r.q.told
              ? S.first(g, r.id).c
              : 0
          : S.things(g, r).reduce((n, x) => n + x.c, 0)
      );
    return max(0, ...l);
  };
  S.lent = g => (g.loan ? g.loan.n : 0);
  S.loanNo = (g, n = S.LEND[0]) =>
    S.lent(g) + n > max(...S.LEND)
      ? WORDS.poorly.noMoreThan(max(...S.LEND))
      : g.cash < 0 || S.vetNeeds(g) > g.cash
        ? ''
        : WORDS.poorly.onlyForEmergencies;
  S.loanBack = (g, n) => round(n * S.way(g).loan);
  S.loanTake = (g, n) => {
    if (!S.LEND.includes(n) || S.loanNo(g, n)) return null;
    const L = g.loan || { n: 0, owe: 0, cap: 0, late: 0 };
    g.loan = { n: L.n + n, owe: L.owe + S.loanBack(g, n), due: g.day + TERM, cap: L.cap + n * 2, late: L.late };
    S.pay(g, WORDS.poorly.borrowedTime, n);
    S.tick(g, 10);
    return g.loan;
  };
  S.loanPay = g => {
    const L = g.loan;
    if (!L || g.cash < L.owe) return 0;
    S.pay(g, WORDS.poorly.borrowedTime, -L.owe);
    g.loan = null;
    return L.owe;
  };
  const due = g => {
    const L = g.loan;
    if (!L || g.day < L.due) return;
    const n = L.owe;
    if (S.loanPay(g)) return note(g, WORDS.poorly.paidBack(n));
    if (L.owe >= L.cap) {
      S.pay(g, WORDS.poorly.borrowedTime, -n);
      g.loan = null;
      return note(g, WORDS.poorly.tookItAnyway(n), { bad: 1 });
    }
    L.owe = min(L.cap, round(n * 1.2));
    L.due = g.day + 7;
    L.late++;
    note(g, WORDS.poorly.nowTheyWant(L.owe, S.dayName(L.due)), { bad: 1 });
  };

  /* ---------- day by day ---------- */
  const start = S.startDay,
    end = S.endDay,
    ahead = S.ahead,
    todo = S.todoLife,
    check = S.check,
    bond = S.bondNo,
    move = S.moveNo;
  S.startDay = g => {
    home(g);
    /* nobody goes home poorly, or from the surgery. The family come tomorrow instead */
    for (const a of g.apps)
      if (
        a.st === 'booked' &&
        a.when <= g.day &&
        (a.r || []).some(id => {
          const r = S.rabbit(g, id);
          return r && (S.staying(r) || (!S.foster(r) && S.ails(r).length));
        })
      )
        a.when = g.day + 1;
    const o = start(g);
    more(g);
    day(g);
    due(g);
    county(g);
    return o;
  };
  S.endDay = g => {
    S.bedtime(g);
    /* if she was coming today and nobody was there to see it */
    const h = S.hallamDue(g) ? S.hallam(g) : null,
      was = g.over,
      sum = end(g);
    if (h) {
      sum.hallam = h;
      /* a letter can run out the same night, but this is why it closed */
      if (h.k === 'shut') {
        g.over = was;
        sum.over = 'ill';
      }
    }
    return sum;
  };
  S.ahead = g => {
    const l = ahead(g);
    if (g.loan && g.loan.due === g.day) l.unshift([WORDS.poorly.wantsItBack(g.loan.owe), '']);
    if (g.insp && g.insp.day === g.day) l.unshift([WORDS.poorly.msHallamsComing, WORDS.poorly.atEleven]);
    return l;
  };
  S.todoLife = (g, add) => {
    todo(g, add);
    if (g.loan && g.loan.due - g.day < 4)
      add(WORDS.poorly.wantsItBy(g.loan.owe, S.dayName(g.loan.due)), 'computer', g.cash < g.loan.owe ? 1 : 0);
  };
  S.bondNo = (g, r) => (r.pen === 'V' ? WORDS.poorly.stillAtTheVets : bond(g, r));
  S.moveNo = (g, r, id) => {
    const k = S.keptFor(g, id);
    return k && k.id !== r.id ? WORDS.poorly.keptFor(k.name) : move(g, r, id);
  };
  S.check = g => {
    g = check(g);
    for (const r of g.rab) if (r.pen === 'V' && !r.till) r.till = g.day + 1;
    return g;
  };
  /* today, for the lines people say */
  S.NOW.left = g => left(g, 2).length > 0;
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
