/* The Lucky Lop: somebody new. Three days by themselves in the quarantine pen, what you notice about them, and the first time Rebecca sees them.
   Every newcomer carries r.q until she has:
     d:    the day they came. by: the day Rebecca ought to have seen them by
     f:    what she'll find, in the order she'll say it. No page gives it away before she does
     n:    what you've written down, each one [the day, what they did, which way of putting it, who wrote it if it wasn't you]
     soon: something that can't wait, and hasn't started yet. now: the same, once it has
   While they've got it they don't meet anybody. A rescue from before all this hasn't got anybody with one, so everybody there has been seen.
   The words are in words/newcomers.js and words/phrasebook.js, and newcomers.js draws it */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { out, note, trust, well, you, deal, pick } = S.k,
    { rnd, has } = S,
    { max, min, round } = Math,
    both = (g, r) => [r, S.partner(g, r)].filter(Boolean),
    names = l => l.map(r => r.name).join(' and '),
    fresh = S.fresh;
  /* lingo: the words you know, and the day you learnt them. hands: the pen you've had your hands in, if somebody new is in it.
     nu: the last surprise (k), and the days of the last litter and the last one who couldn't wait */
  S.fresh = () => ({ ...fresh(), lingo: {}, hands: '', nu: {} });

  /* ---------- where somebody new goes ----------
     One quarantine pen, in the shed, so one newcomer at a time, or two who came together. The new arrivals cottage has another one.
     Until the shed's fitted out, an empty run does instead */
  S.STAY = 3;
  S.newIn = g => g.rab.filter(r => r.q);
  S.quar = g => ['N', 'Q'].map(id => S.pen(g, id)).filter(Boolean);
  const taken = (g, p) => S.inPen(g, p).length > 0 || !!S.keptFor(g, p.id) || g.booked.some(b => b.pen === p.id);
  S.newPen = g => {
    const l = S.quar(g);
    if (l.length) return l.find(p => !taken(g, p)) || null;
    return g.booked.length || S.newIn(g).length ? null : S.freePen(g) || null;
  };
  /* why nobody new can come just now, or ''. Somebody who only lives there comes first, because that's one you can do something about */
  S.newNo = g => {
    if (S.newPen(g)) return '';
    const q = S.quar(g),
      l = q.length ? q.map(p => S.inPen(g, p)).sort((a, b) => a.some(r => r.q) - b.some(r => r.q))[0] : S.newIn(g);
    if (!l.length && g.booked.length) return WORDS.newcomers.keptForSomebody;
    if (!l.length) return WORDS.life.noPenFree;
    if (l.some(r => r.q))
      return l.length > 1
        ? WORDS.newcomers.stillInQuarantine2(names(l))
        : S.say(WORDS.newcomers.stillInQuarantine, l[0]);
    return l.length > 1 ? WORDS.newcomers.livesInQuarantine2(names(l)) : S.say(WORDS.newcomers.livesInQuarantine, l[0]);
  };
  S.room1 = g => !!S.newPen(g);
  /* the ones Rebecca ought to have seen by now */
  S.lateIn = g => S.newIn(g).filter(r => g.day > r.q.by);

  /* a cottage from before it had a pen in it */
  const check = S.check;
  S.check = g => {
    g = check(g);
    if (has(g, 'cottage') && !S.pen(g, 'N')) g.pens.push(S.k.pen('N', 'quiet'));
    return g;
  };

  /* ---------- somebody arrives ---------- */
  const any = (g, l) => {
    let x = rnd(g) * l.reduce((n, i) => n + i[1], 0);
    for (const [k, n] of l) if ((x -= n) < 0) return k;
    return l[l.length - 1][0];
  };
  const SMALL = [
      ['nails', 2],
      ['ears', 1],
      ['mat', 1],
      ['tooth', 1]
    ],
    /* the first week is quiet. After that there's a surprise now and then, and somebody who can't wait about once a chapter */
    QUIET = 8,
    GAP = 16,
    LITTERS = 25;
  /* somebody who turned up, and wasn't given up by anybody. They're the ones who might have a chip */
  S.strayed = r => /^found/.test(r.from);
  const surprise = (g, l) => {
    const r = l[0],
      nu = g.nu,
      o = [];
    if (g.day < QUIET || r.star || r.handed || r.q.f.some(k => D.ILL[k])) return '';
    if (l.length > 1) return rnd(g) < 0.2 ? 'row' : '';
    if (S.strayed(r) && !r.old && nu.k !== 'chip' && rnd(g) < 0.5) return 'chip';
    if (rnd(g) > 0.24 || r.neut) return '';
    /* the callers written by hand say he or she all the way through their story, so those stay as they are */
    if (r.call === undefined) o.push([r.sex === 'girl' ? 'isboy' : 'isgirl', 3]);
    o.push(['done', 3]);
    if (
      r.sex === 'girl' &&
      !r.old &&
      r.call === undefined &&
      g.ch > 1 &&
      g.beats.clover &&
      !g.rab.some(x => x.kits) &&
      g.day - max(nu.kits || 0, g.beats.litter || 0) > LITTERS
    )
      o.push(['kits', 2]);
    /* never the same thing twice running. He's a she and she's a he are the same surprise */
    const same = k => k === nu.k || (/^is/.test(k) && /^is/.test(nu.k || '')),
      free = o.filter(x => !same(x[0]));
    return free.length ? any(g, free) : '';
  };
  S.newcomer = (g, l, pen) => {
    const r = l[0];
    for (const x of l) {
      const ill = x.ill && x.ill.k;
      x.ill = null;
      x.q = { d: g.day, by: g.day + S.STAY, f: [], n: [] };
      if (ill) x.q.f.push(ill);
      else if (x.star === 'nutmeg') x.q.f.push('nails');
      else if ((!x.star || x.star === 'biscuit') && rnd(g) < 0.45 * S.way(g).ill) x.q.f.push(any(g, SMALL));
    }
    const k = surprise(g, l);
    if (k) {
      if (k === 'kits') r.q.f = [];
      r.q.f.push(k);
      g.nu.k = k;
    } else if (
      l.length < 2 &&
      !r.star &&
      !r.q.f.some(k => D.ILL[k]) &&
      g.day > QUIET &&
      g.day - (g.nu.rush || 0) >= GAP &&
      rnd(g) < 0.25 * S.way(g).ill
    ) {
      /* half of them as the carrier opens, and half overnight */
      r.q.f = [];
      r.q[rnd(g) < 0.5 ? 'now' : 'soon'] = any(g, [
        ['gut', 3],
        ['chest', 2],
        ['hurt', 2],
        ['tilt', g.ch > 1 ? 1 : 0],
        ['flies', S.season(g.day) === 1 ? 4 : 0]
      ]);
      g.nu.rush = g.day;
    }
    return S.arrive(g, l, pen || (S.newPen(g) || {}).id);
  };

  /* ---------- what they do while you're with them ---------- */
  /* n: how often. A kind of rabbit: how much more often one of those does it. late: not till they've had a night to settle in */
  const USUAL = {
      eat: { n: 3, greedy: 3 },
      drink: { n: 1 },
      wash: { n: 2 },
      loaf: { n: 2 },
      sniff: { n: 2, thinker: 2 },
      hide: { n: 2, shy: 3 },
      stand: { n: 1.5, thinker: 1 },
      thump: { n: 1, bossy: 2 },
      dig: { n: 1, digger: 4, messy: 2 },
      nudge: { n: 1, bossy: 2, late: 1 },
      chin: { n: 1, bossy: 2, late: 1 },
      circle: { n: 0.7, chatty: 2, late: 1 },
      binky: { n: 0.7, zoomy: 3, clumsy: 1, late: 1 },
      flop: { n: 1, cuddly: 2, late: 1 },
      zoom: { n: 0.7, zoomy: 3, late: 1 },
      purr: { n: 0.7, cuddly: 3, late: 1 },
      groom: { n: 4, late: 1 }
    },
    /* what goes with which job */
    FOOD = ['hay', 'greens', 'hay2', 'greens2', 'pellets'],
    ATFOOD = ['eat', 'side', 'drop', 'wet', 'bolt', 'behind'],
    ATWATER = ['drink', 'wet'];
  const does = (k, r) => {
      const d = (D.FINDS[k] || {}).do || [];
      return Array.isArray(d) ? d : d[r.sex];
    },
    wrote = (r, k) => !!r.q && r.q.n.some(n => n[1] === k),
    /* the small signs of what's wrong that you haven't written down yet. Somebody who lives here shows you as well */
    signs = r =>
      r.q ? r.q.f.flatMap(k => does(k, r)).filter(k => !wrote(r, k)) : r.sign && !r.sign.seen ? does(r.sign.k, r) : [],
    /* nobody poorly jumps about */
    POORLY = { loaf: { n: 4 }, hide: { n: 2 }, eat: { n: 1 }, drink: { n: 1 }, wash: { n: 1 }, grind: { n: 0 } },
    HURTS = ['gut', 'chest', 'tooth', 'hurt', 'heat'],
    usual = r => {
      if (r.q) return USUAL;
      const k = (r.ill && r.ill.k) || (r.sign && r.sign.k);
      if (!k && !(r.rest > 0)) return r.hearts < 2 ? USUAL : { ...USUAL, hide: { n: 0.5, shy: 1 } };
      return { ...POORLY, eat: { n: k === 'gut' ? 0 : 1 }, grind: { n: HURTS.includes(k) ? 1.5 : 0 } };
    };
  /* the last thing somebody who lives here did, so they don't do it twice running */
  let was1 = [];
  S.noted = (r, k) => r.q.n.findIndex(n => does(k, r).includes(n[1]));
  /* what somebody does next: { id, k: what, i: which way of writing it down }. j is the job you've just done, if you've done one */
  S.does = (g, p, j) => {
    const all = S.inPen(g, p),
      l = all.some(r => r.q) ? all.filter(r => r.q) : all;
    if (!l.length) return null;
    const r = pick(g, l),
      q = r.q || { f: [] },
      last = r.q ? q.last : was1[0] === r.id ? was1[1] : '',
      U = usual(r),
      s = signs(r).filter(k => k !== last),
      /* once there's a line about each thing that's wrong, it's mostly the ordinary things */
      told = q.f.every(k => !does(k, r).length || S.noted(r, k) >= 0),
      food = FOOD.includes(j) ? ATFOOD : j === 'water' ? ATWATER : null,
      here = food ? s.filter(k => food.includes(k)) : s.filter(k => p.j.hay || p.j.greens || !ATFOOD.includes(k));
    let k;
    if (s.length && rnd(g) < (told ? 0.2 : 0.55)) k = pick(g, here.length ? here : s);
    else
      k = any(
        g,
        Object.keys(U)
          .filter(
            k =>
              k !== last && (k !== 'groom' || (l.length > 1 && !q.f.includes('row'))) && !(U[k].late && g.day === q.d)
          )
          .map(k => [k, (U[k].n + (U[k][r.trait] || 0)) * (food && food[0] === k ? 4 : 1) * (wrote(r, k) ? 0.4 : 1)])
      );
    if (r.q) q.last = k;
    else was1 = [r.id, k];
    const x = D.DOES[k],
      know = x.k && S.knowsWord(g, x.ph),
      n = (know ? x.k : x.t).length;
    return { id: r.id, k, i: (know ? 'k' : 't') + ((rnd(g) * n) | 0) };
  };
  /* the little words over their head: a noise, or the word for it once you know it */
  S.sound = (g, k) => {
    const x = D.DOES[k];
    return x.ph && S.knowsWord(g, x.ph) ? D.PHRASE[x.ph].w : x.w;
  };

  /* ---------- the notebook ---------- */
  S.LINES = 3;
  /* everything written about somebody new, and their friend if they came with one: [{ r, n }], in the order it was written */
  S.notesOn = (g, r) =>
    both(g, r)
      .filter(x => x.q)
      .flatMap(x => x.q.n.map(n => ({ r: x, n })))
      .sort((a, b) => a.n[0] - b.n[0]);
  S.linesLeft = (g, r) => max(0, S.LINES - S.notesOn(g, r).filter(x => x.n[0] === g.day && !x.n[3]).length);
  /* one line of it, in words. With two of them in the pen it says which one. bare: the way Rebecca says it, in the middle of a sentence */
  S.noteText = (g, r, n, bare) => {
    const x = D.DOES[n[1]] || D.DOES.loaf,
      i = +String(n[2]).slice(1),
      l = String(n[2])[0] === 'k' && x.k ? x.k : x.t;
    let t = l[i] || l[0];
    if (S.partner(g, r) && !x.two) t = t.replace(/^\{s\}(?=[ '])/i, r.name).replace(/^\{p\}(?= )/i, S.own(r.name));
    t = S.say(t, r);
    if (bare) return t;
    t = S.cap(t);
    return /[.!?]$/.test(t) ? t : t + '.';
  };
  /* write down what somebody's just done. by: a helper, who doesn't use up one of your lines. Comes back with 1, or 0 if there's no room or it's there already */
  S.write = (g, o, by) => {
    const r = o && S.rabbit(g, o.id);
    if (!r || !r.q || (!by && !S.linesLeft(g, r)) || r.q.n.some(n => n[0] === g.day && n[1] === o.k)) return 0;
    r.q.n.push(by ? [g.day, o.k, o.i, by] : [g.day, o.k, o.i]);
    if (!by) g.tally.written = (g.tally.written || 0) + 1;
    return 1;
  };
  /* sit back and watch for a minute, when there's nothing left to do for them */
  S.watch = (g, p) => {
    S.tick(g, 5);
    you(g, -0.5);
    if (S.inPen(g, p).some(r => r.q)) g.hands = p.id;
    return S.does(g, p);
  };

  /* ---------- Rebecca's first look ----------
     Any day from the morning after they come. She reads what you've written, and works out what it is. What you wrote never changes the bill */
  S.GLANCE = 24;
  const JABS = S.JABS,
    NEUT = S.NEUT,
    COST = { nails: 0, ears: 55, mat: 35, tooth: 40 },
    RUSH = ['gut', 'chest', 'flies', 'tilt', 'hurt'];
  S.RUSH = RUSH;
  const price = (g, n) => round(n * S.vetMul(g) * (g.beats.vet1 ? 1 : 0.5));
  S.firstNo = (g, r) =>
    !r.q
      ? WORDS.newcomers.beenSeen
      : r.q.d === g.day
        ? S.say(WORDS.newcomers.lettingHerSettle, r)
        : g.min > 870
          ? WORDS.life.before1430Only
          : '';
  /* everything she's going to find, and what it comes to. It changes nothing:
     finds: [{ r, k, c: what it costs, n: which note gave it away, or -1, small }]. look: her fee. jabs, neut: what the rest would cost today.
     wait: why it can't be today: 'ill', 'mum' or 'chip' */
  S.first = (g, id) => {
    const r = S.rabbit(g, id),
      l = both(g, r).filter(x => x.q),
      o = { id, l: l.map(x => x.id), look: price(g, S.GLANCE * l.length), finds: [], wait: '', half: !g.beats.vet1 };
    for (const x of l)
      for (const k of x.q.f)
        o.finds.push({
          r: x.id,
          k,
          c: price(g, D.ILL[k] ? D.ILL[k].vet : COST[k] || 0),
          n: S.noted(x, k),
          small: k === 'row' && !S.freePens(g).some(p => p.id !== x.pen) ? 1 : 0
        });
    const is = f => o.finds.some(x => f(x.k));
    o.wait = is(k => k === 'chip') ? 'chip' : is(k => k === 'kits') ? 'mum' : is(k => D.ILL[k]) ? 'ill' : '';
    o.jabs = price(
      g,
      l.reduce((n, x) => n + (x.jabs ? 0 : JABS), 0)
    );
    o.neut = price(
      g,
      l.reduce((n, x) => n + (x.neut || x.q.f.includes('done') ? 0 : NEUT), 0)
    );
    o.c = o.look + o.finds.reduce((n, x) => n + x.c, 0);
    return o;
  };
  /* can the rest be done as well, and if not, why? Everything's paid for on the day, or it doesn't get done */
  S.restNo = (g, o, n) => (g.cash - o.c - n >= 0 ? '' : WORDS.life.notEnoughMoneyYet);
  const pay = (g, a, b) => {
    S.pay(g, WORDS.life.vetTreatment, -a);
    if (b) S.pay(g, WORDS.life.jabsAndNeutering, -b);
  };
  /* what's found is found, and put right if it can be. The new words for it all come from the page */
  const found = (g, f) => {
    const x = S.rabbit(g, f.r),
      w = x.well,
      h = x.hearts;
    if (f.n >= 0) {
      /* somebody was paying attention, and they can tell */
      S.warm(g, x, 0.12);
      g.stats.spotted++;
      S.count(g, 'spotted');
      g.tally.noticed = (g.tally.noticed || 0) + 1;
    }
    if (D.ILL[f.k]) {
      S.sicken(g, x, f.k);
      x.ill.vet = g.day;
      /* three quiet days did them good, and that isn't taken away again */
      x.well = max(x.well, min(w, 60));
      x.hearts = max(x.hearts, min(h, 1.4));
    } else if (f.k === 'nails') x.trim = g.day;
    else if (f.k === 'mat') x.brushed = g.combed = g.day;
    else if (f.k === 'isboy') x.sex = 'boy';
    else if (f.k === 'isgirl') x.sex = 'girl';
    else if (f.k === 'done') x.neut = 1;
    else if (f.k === 'kits') {
      x.kits = 8;
      g.nu.kits = g.day;
    } else if (f.k === 'chip') {
      x.away = 'own';
      x.back = g.day + 2;
      g.force.push({ id: 'chip_' + (1 + deal(g, 'chip', S.CHIPS)), day: x.back, r: x.id });
    } else if (f.k === 'row' && !f.small) {
      /* one of them moves out straight away. You choose where the other one lives */
      const y = S.partner(g, x),
        p = S.freePens(g).find(p => p.id !== x.pen);
      x.pair = y.pair = null;
      S.settle(g, y, p.id);
      g.today.row = 1;
    }
  };
  S.CHIPS = 4;
  const seen = (g, l) => {
    for (const x of l) {
      x.vet = g.day;
      x.notes = x.q.n;
      delete x.q;
      well(x, 4);
      const p = S.pen(g, x.pen);
      if (!p) continue;
      if (x.ill) {
        p.j.care = 1;
        if (g.min >= S.DUSK) p.j.care2 = 1;
      }
      if (x.rest) {
        p.j.wound = 1;
        if (g.min >= S.DUSK) p.j.wound2 = 1;
      }
    }
    g.hands = '';
  };
  /* do: { jabs, neut }, whichever you said yes to. Comes back with everything the page needs to say what happened */
  S.firstDo = (g, id, yes = {}) => {
    const o = S.first(g, id),
      l = o.l.map(i => S.rabbit(g, i)),
      a = !o.wait && yes.jabs ? o.jabs : 0,
      b = !o.wait && yes.neut ? o.neut : 0,
      t = S.vetTime(g, l[0]);
    if (g.cash < o.c) return null;
    pay(g, o.c, a + b);
    S.vetXp(g, o.wait === 'ill' ? 2 : 1);
    for (const f of o.finds) found(g, f);
    for (const x of l) {
      if (a) x.jabs = 1;
      if (b && !x.neut) {
        x.neut = 1;
        x.rest = 2;
      }
    }
    if (a || b) g.beats.vet1 = g.beats.vet1 || g.day;
    seen(g, l);
    if (a || b || o.c > o.look) for (const x of l) S.vowMet(g, 'vet', x.id);
    g.today.right++;
    you(g, t > 60 ? -8 : -2);
    S.tick(g, t);
    return { ...o, did: { jabs: a ? 1 : 0, neut: b ? 1 : 0 }, paid: o.c + a + b, t };
  };

  /* ---------- where they live after that ---------- */
  /* the runs first. The quarantine pen's last, because while anybody's in it nobody new can come. The crate's only there if every run's full */
  S.homesFor = (g, r) => {
    const l = S.freePens(g).filter(p => p.id !== 'Q' && p.id !== r.pen);
    if (!l.length && g.ch > 1 && S.isQuar(r.pen) && !r.kits && S.canCrate(g)) l.push(S.spare(g));
    return l;
  };
  /* straight out of the carrier and into a pen, so it doesn't take any time */
  S.settle = (g, r, id) => {
    if (r.pen === id) return;
    const a = S.pen(g, r.pen),
      b = S.pen(g, id),
      left = a && S.inPen(g, a).length > both(g, r).length;
    b.j = a ? { ...a.j } : {};
    b.muck = 0;
    if (a && !left) {
      a.j = {};
      a.muck = 0;
    }
    for (const x of both(g, r)) {
      x.pen = id;
      x.in = g.day;
    }
    out(g, 'moved', { id: r.id, pen: id });
  };

  /* ---------- the ones who can't wait ----------
     One press. The clock stops, and it counts as their first look. What happens if nobody rings is in js/poorly.js */
  S.rushIn = g => S.newIn(g).find(r => r.q.now);
  const rushed = (g, r, c) => {
    const k = r.q.now,
      /* the two of them, before anything's found: they might have fallen out */
      l = both(g, r).filter(x => x.q),
      o = S.first(g, r.id);
    for (const f of o.finds) found(g, f);
    r.q.f = [];
    if (k === 'tilt') {
      const w = r.well;
      S.sicken(g, r, k);
      r.ill.vet = g.day;
      r.well = min(w, 48);
    } else r.well = max(40, min(r.well, 48));
    if (k === 'hurt') r.rest = 2;
    seen(g, l);
    pay(g, c, 0);
    return { ...o, k, c };
  };
  S.rushCost = (g, r) =>
    S.bill(
      g,
      S.ails(r).find(x => x.a === 'new')
    ) + S.first(g, r.id).c;
  S.rush = (g, id) => {
    const r = S.rabbit(g, id),
      late = (r.q.w || 0) > 1;
    if (g.cash < S.rushCost(g, r)) return null;
    const o = rushed(g, r, S.rushCost(g, r));
    g.grace = g.day;
    if (late) {
      /* she's had to wait, so she stops at the surgery for a night or two. Not if there are babies coming */
      const n = (r.q || r.kits || r.due ? 0 : S.nightsFor(o.k)) | 0;
      if (n) S.stay(g, r, n);
      return { ...o, late, nights: n, till: n ? g.day + n : 0 };
    }
    S.vetXp(g, 2);
    S.count(g, 'spotted');
    g.stats.spotted++;
    g.today.right++;
    trust(g, 0.06, r.name + WORDS.newcomers.gotThereInTime);
    you(g, -4);
    return o;
  };

  /* ---------- a night in there, and a morning ---------- */
  S.newNight = g => {
    for (const r of S.newIn(g)) {
      if (!r.q) continue;
      if (r.q.now) {
        r.well = max(8, r.well - 12);
        continue;
      }
      const n = g.day - r.q.by;
      if (n < 0) continue;
      well(r, -5);
      if (!r.pair || r.id < r.pair) trust(g, -0.05 * min(3, n + 1), r.name + WORDS.newcomers.stillHasntBeenSeen);
      /* what they brought with them gets about, on hands and sleeves and buckets */
      if (r.q.f.includes('ears') && rnd(g) < 0.45) {
        const l = g.rab.filter(o => !o.q && !o.sign && !o.ill && !o.kits && !S.away(o));
        if (l.length) {
          const o = pick(g, l);
          o.sign = { k: 'ears', d: 0, by: r.name };
          out(g, 'spread', { a: r.name, b: o.name });
        }
      }
    }
  };
  S.newDay = g => {
    g.hands = '';
    for (const r of S.newIn(g)) {
      if (r.q.soon && g.day > r.q.d) {
        r.q.now = r.q.soon;
        delete r.q.soon;
      } else if (g.day > 7 && r.missHay && !r.q.now && rnd(g) < 0.4) r.q.now = 'gut';
      r.missHay = 0;
    }
  };

  /* ---------- clean hands ----------
     After anything in a newcomer's pen you wash before you touch anybody else. See to them last, and you never have to */
  S.WASH = 3;
  S.mustWash = (g, id) => !!g.hands && g.hands !== id;
  S.wash = g => {
    g.hands = '';
    S.tick(g, S.WASH);
  };
  const touch = (g, id) => {
      if (S.mustWash(g, id)) S.wash(g);
      const p = S.pen(g, id);
      if (p && S.inPen(g, p).some(r => r.q)) g.hands = id;
    },
    job = S.doJob,
    sat = S.sitDone,
    look = S.look;
  S.doJob = (g, p, j) => {
    touch(g, p.id);
    return job(g, p, j);
  };
  S.sitDone = (g, id, right, quick) => {
    touch(g, S.rabbit(g, id).pen);
    return sat(g, id, right, quick);
  };
  S.look = (g, id) => {
    touch(g, S.rabbit(g, id).pen);
    return look(g, id);
  };

  /* ---------- the rabbit phrasebook ---------- */
  S.PHRASES = Object.keys(D.PHRASE);
  S.knowsWord = (g, k) => !!g.lingo[k];
  /* about one a week, so it takes most of the story to fill. Some of them only come from somebody who really trusts you, and so do the last few */
  S.WORDGAP = 6;
  const CLOSE = ['binky', 'flop', 'purr'],
    LAST = 3;
  S.canLearn = (g, k, r) => {
    if (!D.PHRASE[k] || g.lingo[k]) return false;
    const l = Object.values(g.lingo);
    if (l.length && g.day - max(...l.map(x => x[0])) < S.WORDGAP) return false;
    return !(CLOSE.includes(k) || l.length >= S.PHRASES.length - LAST) || (!!r && r.hearts >= S.TALEAT[2]);
  };
  /* 1 if it's new to you. It remembers the day, and who showed you */
  S.learnWord = (g, k, r) => {
    if (!S.canLearn(g, k, r)) return 0;
    g.lingo[k] = [g.day, (r && r.name) || ''];
    S.count(g, 'learned');
    if (S.PHRASES.every(x => g.lingo[x])) S.trophy(g, 'lingo');
    return 1;
  };

  /* ---------- somebody whose family's been looking for them ----------
     They were found, and Rebecca found the chip. It counts as a good home, because it is one. The first home you find
     yourself is still to come, with everything that comes after it */
  S.homed = (g, r) => {
    S.leaves(g, r);
    if (g.guard === r.id) g.guard = null;
    g.homes++;
    g.today.gone = 1;
    S.count(g, 'homes');
    trust(g, 0.2, WORDS.newcomers.wentBackToTheir);
    g.S += 4;
    g.county += 0.8;
  };
  const fx = S.fx;
  S.fx = (g, f, r, b) => {
    fx(g, f, r, b);
    if (f.own && r) S.homed(g, r);
  };

  /* ---------- what the rest of the game has to know ----------
     Nobody meets a newcomer, moves them on or takes them home until Rebecca's had a look */
  const no = (k, say = r => S.say(WORDS.newcomers.notSeenYet, r)) => {
    const was = S[k];
    S[k] = (g, r, ...a) => (both(g, r).some(x => x.q) ? say(r) : was(g, r, ...a));
  };
  for (const k of ['bondNo', 'fosterNo', 'transferNo', 'playNo', 'brushNo']) no(k);
  /* the one place they can go is into quarantine: out of the crate, or out of a run once there's a proper pen for it. Nobody lives in the cottage */
  const move = S.moveNo;
  S.moveNo = (g, r, id) =>
    move(g, r, id) ||
    (r.q
      ? !S.isQuar(id) && r.pen !== 'X'
        ? S.say(WORDS.newcomers.notSeenYet, r)
        : ''
      : id === 'N'
        ? WORDS.newcomers.keptForNewcomers
        : '');
  const ready = S.ready;
  S.ready = (g, r) => (r.q ? [WORDS.newcomers.notSeenYet2, ...ready(g, r)] : ready(g, r));
  const morn = S.mornFor;
  S.mornFor = g => morn(g).filter(r => !r.q && r.away !== 'own');
  /* what you'd expect to pay, going by what you've been told. It doesn't give anything away */
  const vet = S.vetJob,
    can = S.vetCan,
    go = S.vetGo;
  S.vetJob = (g, r) => {
    /* somebody who's got a home, and is only back for a while, has a vet of their own for the jabs and all that */
    if (r.away === 'own' && !(r.ill && !r.ill.vet)) return { ...vet(g, r), c: 0 };
    const l = both(g, r).filter(x => x.q);
    return l.length
      ? {
          ill: null,
          look: 1,
          first: g.beats.vet1 ? 0 : 1,
          c: price(
            g,
            l.reduce((n, x) => n + S.GLANCE + (x.jabs ? 0 : JABS) + (x.neut ? 0 : NEUT), 0)
          )
        }
      : vet(g, r);
  };
  S.vetCan = (g, r) =>
    r.q
      ? S.firstNo(g, r) ||
        (g.cash < (r.q.told ? S.first(g, r.id).c : price(g, S.GLANCE)) ? WORDS.life.notEnoughMoneyYet : '')
      : can(g, r);
  S.vetGo = (g, id) => {
    const r = S.rabbit(g, id);
    if (!r.q) return go(g, id);
    const o = S.first(g, id),
      yes = S.restNo(g, o, o.jabs + o.neut) ? {} : { jabs: 1, neut: 1 },
      q = S.firstDo(g, id, yes);
    return q && { c: q.paid, t: q.t, both: q.l.length > 1, ill: null, rest: q.did.neut };
  };

  const start = S.startDay,
    night = S.nightLife,
    help = S.helpDo,
    ahead = S.ahead,
    todo = S.todoLife;
  S.startDay = g => {
    const o = start(g);
    S.newDay(g);
    return o;
  };
  S.nightLife = g => {
    S.newNight(g);
    night(g);
  };
  /* whoever keeps an eye out may see something you didn't, and write it in your notebook. Not on the first day: you get to meet them first */
  S.helpDo = (g, e) => {
    help(g, e);
    const h = e.d === 'eyes' && S.helper(g, e.h);
    if (!h || h.home === g.day) return;
    for (const r of S.newIn(g)) {
      const l = signs(r);
      if (r.q.d === g.day || !l.length || rnd(g) > D.DUTY.eyes.lv[S.helpLv(h, 'eyes')]) continue;
      const k = pick(g, l);
      if (S.write(g, { id: r.id, k, i: 't' + ((rnd(g) * D.DOES[k].t.length) | 0) }, e.h))
        out(g, 'did', { h: e.h, d: 'eyes', t: WORDS.newcomers.wroteSomethingAbout(S.nm(e.h), r.name), id: r.id });
    }
  };
  S.ahead = g => {
    const l = ahead(g),
      r = S.newIn(g).find(r => !r.pair || r.id < r.pair || !(S.partner(g, r) || {}).q);
    if (r && g.day >= r.q.by)
      l.unshift([
        g.day > r.q.by
          ? WORDS.newcomers.stillHaveNotBeen(names(both(g, r)), both(g, r).length > 1)
          : WORDS.newcomers.theVetNeedsToSee(names(both(g, r))),
        WORDS.newcomers.before1430
      ]);
    return l;
  };
  S.todoLife = (g, add) => {
    todo(g, add);
    const done = {};
    for (const r of S.newIn(g)) {
      const n = names(both(g, r));
      if (done[r.pen]) continue;
      done[r.pen] = 1;
      if (r.q.now) add(S.say(WORDS.newcomers.somethingsWrongWith, r), r.pen, 2);
      else if (g.day >= r.q.d + 1)
        add(
          g.day > r.q.by
            ? WORDS.newcomers.shouldHaveBeen(n)
            : g.day === r.q.by
              ? WORDS.newcomers.vetIsToday(n)
              : WORDS.newcomers.vetBy(n, S.dayName(r.q.by)),
          r.pen,
          g.day > r.q.by ? 2 : g.day === r.q.by ? 1 : 0
        );
    }
    /* somebody's waiting, and the only thing in the way is where one of yours is living */
    for (const q of S.newPen(g) ? [] : S.quar(g)) {
      const l = S.inPen(g, q);
      if (l.length && !l.some(r => r.q || r.kits) && (g.list.length || !g.beats.sam) && S.freePens(g).length)
        add(WORDS.newcomers.moveOutOfQuarantine(names(l)), q.id, g.list.length ? 1 : 0);
    }
  };
  /* today, for the lines people say */
  S.NOW.unseen = g => S.newIn(g).length > 0;
  S.NOW.late = g => S.lateIn(g).length > 0;
  S.ABOUT.unseen = g => S.newIn(g)[0];
  S.ABOUT.late = g => S.lateIn(g)[0];
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
