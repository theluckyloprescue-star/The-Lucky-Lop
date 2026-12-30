/* The Lucky Lop: two rabbits making friends. Rules only, no screen. What everybody says is in words/bond.js, and what you see is in bond.js.
   There's no gambling in it. Nothing goes badly wrong without a warning you could see first, sliding the board in always stops a fight, stopping early never costs anything, and staying longer never earns anything.
   What a rabbit's like with others (S.like) goes by their character and who they are, so it's never saved:
     bold   0 shy, 1 easy-going, 2 bold
     share  0 guards the food, 1 doesn't mind, 2 likes to share
     live   0 likes a nap, 1 a bit of both, 2 never sits still
   g.bonds, two rabbits you've introduced:
     a, b    who
     smell   how used they are to each other's smell, 0 to 3. A night with their pens side by side is one, and so is swapping their blankets
     swap    the day you last swapped them
     met     how many times they've met. day: the last time
     gap     how many hops apart they'll start, 0 to 5
     did     what they've done together so far: ate, wash and heap
     bad     how many warnings there have been altogether. rest: the day they're ready to try again after the last one
   r.edge    on edge after a fight, until that day. r.fell: who with
   g.ties    pairs you've made: { a, b, day, m, by, early }. What happens to them after that is build 3.12 */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has, out, trust, well, you } = S.k,
    { rnd, hash } = S,
    { max, min, ceil, round } = Math,
    clamp = (x, a, b) => max(a, min(b, x)),
    two = (g, b) => [S.rabbit(g, b.a), S.rabbit(g, b.b)],
    fresh = S.fresh;
  S.fresh = () => ({ ...fresh(), ties: [] });

  /* ---------- what they're like with others ---------- */
  const SORT = {
    bossy: { bold: 2, share: 0 },
    shy: { bold: 0 },
    greedy: { share: 0 },
    cuddly: { share: 2 },
    zoomy: { live: 2 },
    digger: { live: 2 },
    thinker: { live: 0 }
  };
  const ODDS = { bold: [0.18, 0.4], share: [0.3, 0.38], live: [0.3, 0.42] };
  S.LIKE = ['bold', 'share', 'live'];
  S.like = r => {
    const n = +String(r.id).replace(/\D/g, '') || 0,
      o = {};
    S.LIKE.forEach((k, i) => {
      const x = hash(n + 7, (r.love || 0) * 31 + (r.fear || 0), 910 + i),
        [a, b] = ODDS[k];
      o[k] = x < a ? 0 : x < a + b ? 1 : 2;
    });
    return Object.assign(o, SORT[r.trait]);
  };
  /* who'd suit them, in a word: for their card, and for the scrapbook */
  S.wants = r => {
    const o = S.like(r);
    return o.bold > 1 ? 'calm' : o.share < 1 ? 'patient' : o.live > 1 ? 'lively' : 'any';
  };
  const make = S.make;
  S.make = (g, o) => {
    const r = make(g, o);
    r.mate = S.wants(r);
    return r;
  };
  S.likeAll = r => {
    for (const k of S.LIKE) r.know[k] = 1;
  };

  /* ---------- who'd get on with who ---------- */
  S.matchWhy = (g, a, b) => {
    const x = S.like(a),
      y = S.like(b),
      bold = x.bold > 1 && y.bold > 1,
      share = x.share > 1 && y.share > 1;
    if (bold && (x.share < 1 || y.share < 1)) return ['hard', 'guard'];
    if (share) return ['good', 'share'];
    if (bold) return ['maybe', 'bold'];
    if (x.share < 1 && y.share < 1) return ['maybe', 'bowls'];
    if (Math.abs(x.live - y.live) > 1) return ['maybe', 'pace'];
    return ['good', x.bold > 1 || y.bold > 1 ? 'mix' : 'calm'];
  };
  S.match = (g, a, b) => S.matchWhy(g, a, b)[0];
  S.matchKnown = (a, b) => !!(a.know.bold && b.know.bold && a.know.share && b.know.share);

  /* ---------- getting ready ---------- */
  S.SMELL = 3;
  const SIDE = [
    ['C', 'A'],
    ['B', 'D']
  ];
  S.beside = (g, x, y) => SIDE.some(p => p.includes(x.pen) && p.includes(y.pen) && x.pen !== y.pen);
  S.bondMax = g => (has(g, 'barn') ? 2 : 1);
  S.bondOf = (g, id) => g.bonds.find(b => b.a === id || b.b === id);
  S.mates = (g, r) => g.rab.filter(x => x !== r && !S.bondNo(g, x) && !S.bondOf(g, x.id));
  S.fellOut = (x, y) => (x.fell || []).includes(y.id) || (y.fell || []).includes(x.id);
  S.bondStart = (g, a, b) => {
    const near = S.beside(g, a, b) ? min(2, g.day - max(a.in, b.in)) : 0,
      x = {
        a: a.id,
        b: b.id,
        m: S.match(g, a, b),
        smell: max(0, near),
        swap: 0,
        met: 0,
        day: 0,
        gap: S.fellOut(a, b) ? 5 : 4,
        did: {},
        bad: 0,
        rest: 0
      };
    g.bonds.push(x);
    return x;
  };
  S.bondStop = (g, b) => {
    g.bonds = g.bonds.filter(x => x !== b);
  };
  S.bondDid = b => ['ate', 'wash', 'heap'].filter(k => b.did[k]).length;
  S.bondReady = b => S.bondDid(b) > 2;
  S.bondStage = b => (!b.met ? 'start' : S.bondReady(b) ? 'done' : b.did.ate ? 'near' : b.gap < 3 ? 'warm' : 'cold');
  S.swapNo = (g, b) =>
    b.smell >= S.SMELL ? WORDS.bond.usedToEach : b.swap === g.day ? WORDS.bond.swappedToday : g.min > 1200 ? WORDS.life.tooLateToday : '';
  S.swapBeds = (g, b) => {
    if (S.swapNo(g, b)) return 0;
    b.swap = g.day;
    b.smell = min(S.SMELL, b.smell + 1);
    S.tick(g, 10);
    return 1;
  };
  /* who'd have to move, and where, for the two of them to be next door to each other. Nothing if there's no way */
  S.sideWay = (g, b) => {
    const [x, y] = two(g, b);
    /* one of them might be at a foster home by now, and hasn't got a pen here */
    if (!x || !y || !S.pen(g, x.pen) || !S.pen(g, y.pen) || S.beside(g, x, y)) return null;
    const near = id => (SIDE.find(p => p.includes(id)) || []).find(z => z !== id),
      can = id => {
        const p = id && S.pen(g, id);
        if (!p || p.wait || (g.booked || []).some(q => q.pen === id) || S.keptFor(g, id)) return 0;
        return S.inPen(g, p).every(r => !r.kits && !r.q);
      };
    for (const [stay, go] of [
      [x, y],
      [y, x]
    ]) {
      const id = near(stay.pen);
      if (!S.isQuar(go.pen) && can(id)) return { r: go.id, id };
      if (S.isQuar(go.pen) && can(id) && !S.inPen(g, S.pen(g, id)).length) return { r: go.id, id };
    }
    /* neither of them lives next door to anybody: two empty ones, then */
    for (const p of SIDE) if (p.every(id => can(id) && !S.inPen(g, S.pen(g, id)).length)) return { r: x.id, id: p[0], r2: y.id, id2: p[1] };
    return null;
  };
  /* they move next door. Whoever lived there gets the pen that's just been left */
  const shift = (g, r, id) => {
    const a = S.pen(g, r.pen),
      b = S.pen(g, id),
      had = S.inPen(g, b),
      j = a.j,
      k = a.muck;
    a.j = b.j;
    a.muck = b.muck;
    b.j = j;
    b.muck = k;
    for (const x of had) {
      x.pen = a.id;
      x.in = g.day;
    }
    r.pen = id;
    r.in = g.day;
    if (!had.length) {
      a.j = {};
      a.muck = 0;
    }
  };
  S.sidePut = (g, b) => {
    const w = S.sideWay(g, b);
    if (!w) return 0;
    shift(g, S.rabbit(g, w.r), w.id);
    if (w.r2) shift(g, S.rabbit(g, w.r2), w.id2);
    S.tick(g, 15);
    return 1;
  };

  /* ---------- a meeting ----------
     Something happens, and it waits for you. b: the two of them. m: this meeting, and it's never saved */
  S.bondCan = (g, b) => {
    const l = two(g, b);
    return l.some(r => !r)
      ? 'gone'
      : b.met && b.day === g.day
        ? WORDS.life.onceADayIs
        : l.map(r => S.bondNo(g, r)).find(Boolean) || (g.min > 1200 ? WORDS.life.tooLateToday : '');
  };
  /* how likely a warning is, each time something happens */
  const UPSET = { good: 0.045, maybe: 0.135, hard: 0.24 },
    /* how much closer they get */
    CLOSER = { good: 0.36, maybe: 0.35, hard: 0.24 },
    /* what happens if you leave ears flat to sort themselves out */
    FIGHT = { good: 0.26, maybe: 0.58, hard: 0.88 },
    HURT = { good: 0.22, maybe: 0.35, hard: 0.55 },
    /* does something to eat take their minds off it? */
    TEMPT = { good: 0.6, maybe: 0.35, hard: 0.08 },
    /* after this many warnings, they've made up their minds */
    ENOUGH = { good: 6, maybe: 4, hard: 3 };
  S.meetStart = (g, b) => ({
    i: 0,
    n: b.met ? 6 : 5,
    from: b.gap,
    gap: b.gap,
    warn: 0,
    hot: 0,
    fed: 0,
    guard: 0,
    was: [],
    q: null,
    taught: [],
    new: []
  });
  const upset = (g, b, m) => {
    const [x, y] = two(g, b);
    return clamp(
      UPSET[b.m] +
        (S.SMELL - b.smell) * 0.035 +
        (m.hot ? 0.12 : 0) +
        (b.rest > g.day ? 0.14 : 0) +
        (S.fellOut(x, y) ? 0.06 : 0) -
        min(3, b.met) * 0.008,
      0.01,
      0.7
    );
  };
  S.meetNext = (g, b, m) => {
    const [x, y] = two(g, b),
      bold = S.like(x).bold - S.like(y).bold,
      one = bold ? (bold > 0 ? x : y) : rnd(g) < 0.5 ? x : y,
      any = rnd(g) < 0.5 ? x : y,
      put = (k, r, o = {}) => {
        const by = r || any;
        m.q = { k, a: by.id, b: (by === x ? y : x).id, ...o };
        m.was.push(k);
        return m.q;
      };
    m.i++;
    if (m.board) return put('settle');
    if (m.i > m.n) return put('enough');
    const p = upset(g, b, m) * (m.i === 1 ? 0.4 : 1);
    if (m.guard) {
      m.guard = 0;
      const r = [x, y].filter(r => S.like(r).share < 1).sort((a, c) => S.like(c).bold - S.like(a).bold)[0];
      if (r && rnd(g) < 0.5) return put('guard', r, { warn: 1 });
    }
    if (m.i > 1 && rnd(g) < p) return put(m.gap < 3.6 && rnd(g) < 0.4 ? 'circle' : 'flat', one, { warn: 1 });
    if (!b.did.ate && m.gap <= 2.1 && (m.fed || rnd(g) < 0.4)) return put('eat', any, { did: 'ate' });
    if (b.did.ate && !b.did.wash && m.gap <= 1.3 && rnd(g) < 0.7) return put('wash', any, { did: 'wash' });
    if (b.did.wash && !b.did.heap && m.gap <= 0.7 && rnd(g) < 0.7) return put('heap', any, { did: 'heap' });
    const l = [
        ['wall', m.gap > 1.8],
        ['look', m.gap > 1.4],
        ['tunnel', m.gap > 1.2],
        ['chase', m.gap > 1 && m.gap < 4.4],
        ['nose', m.gap < 3.6],
        ['mount', m.gap < 2.8 && m.gap > 0.8],
        ['near', m.gap < 2.6],
        ['tuft', m.was.includes('chase')],
        ['eat', b.did.ate && m.gap < 2],
        ['wash', b.did.wash && m.gap < 1.6],
        ['heap', b.did.heap]
      ]
        .filter(([k, ok]) => ok && !m.was.slice(-3).includes(k))
        .map(x => x[0]),
      k = l[(rnd(g) * l.length) | 0] || 'near';
    return put(k, k === 'chase' || k === 'mount' ? one : any);
  };
  /* seeing it for yourself is as good as being told */
  const sees = (g, m, r, k) => {
    if (r.know[k]) return;
    r.know[k] = 1;
    S.count(g, 'learned');
    m.new.push([r.id, k]);
  };
  /* what you did about it. do: leave, greens, board, out (the board, again) or stop. Comes back with how that went */
  S.meetDo = (g, b, m, act) => {
    const q = m.q,
      closer = k => {
        m.gap = max(0.2, m.gap - CLOSER[b.m] * k * (has(g, 'barn') ? 2 : 1) * (b.smell < S.SMELL ? 0.85 : 1));
      },
      apart = n => (m.gap = min(5, m.gap + n)),
      warn = () => {
        m.warn++;
        m.hot = 1;
      };
    if (act === 'stop') {
      if (q.warn && !q.said) warn();
      return { k: 'stop' };
    }
    if (q.k === 'settle') {
      m.board = 0;
      m.i--;
      return { k: 'out' };
    }
    if (q.warn) {
      if (q.k === 'guard') sees(g, m, S.rabbit(g, q.a), 'share');
      else if (S.like(S.rabbit(g, q.a)).bold > 1) sees(g, m, S.rabbit(g, q.a), 'bold');
      if (!q.said) warn();
      q.said = 1;
      if (act === 'board') {
        m.board = 1;
        apart(0.7);
        return { k: 'parted' };
      }
      if (act === 'greens') {
        m.fed = 1;
        if (q.k !== 'guard' && rnd(g) < TEMPT[b.m]) {
          apart(0.2);
          return { k: 'tempted' };
        }
        q.again = 1;
        return { k: 'ignored', same: 1 };
      }
      if (q.again || rnd(g) < FIGHT[b.m]) return { k: 'fight', first: q.k };
      apart(0.6);
      return { k: 'passed' };
    }
    if (act === 'board') {
      m.board = 1;
      apart(0.3);
      return { k: 'noneed' };
    }
    if (q.did) {
      b.did[q.did] = 1;
      closer(0.8);
      return { k: q.k, did: q.did };
    }
    if (act === 'greens') {
      const first = !m.fed;
      m.fed = 1;
      if (first && [S.rabbit(g, b.a), S.rabbit(g, b.b)].some(r => S.like(r).share < 1)) m.guard = 1;
      closer(first ? 1.3 : 1);
      return { k: first ? 'greens' : 'plenty' };
    }
    closer(1);
    return { k: q.k };
  };
  /* everybody's had enough, or you said so. fought: which sign came first, if it came to that */
  S.meetEnd = (g, b, m, fought) => {
    const [x, y] = two(g, b),
      first = !b.met;
    b.met++;
    b.day = g.day;
    b.bad += m.warn;
    b.gap = clamp(m.gap + (m.warn ? 0.4 : 0.25), 0.3, 5);
    if (m.warn) b.rest = g.day + 2;
    S.count(g, 'bonded');
    g.today.bond = 1;
    you(g, -4);
    S.tick(g, clamp((m.i - 1) * 5, 10, first ? 25 : 30));
    if (fought) return { ...S.fallOut(g, x, y, HURT[b.m], fought), gap: 5 };
    for (const r of [x, y]) if (!m.warn) well(r, 1);
    const o = { k: S.bondReady(b) ? 'ready' : m.warn ? 'rest' : 'fine', from: m.from, gap: m.gap, warn: m.warn };
    if (!S.bondReady(b) && b.bad >= ENOUGH[b.m]) {
      S.likeAll(x);
      S.likeAll(y);
      S.bondStop(g, b);
      return { ...o, k: 'no', why: S.matchWhy(g, x, y)[1] };
    }
    return o;
  };

  /* ---------- when it goes wrong ---------- */
  S.EDGE = 3;
  /* odds: how likely it is that somebody's hurt */
  S.fallOut = (g, x, y, odds, first) => {
    const b = S.bondOf(g, x.id),
      hurt = rnd(g) < odds ? (S.like(x).bold > S.like(y).bold ? y : x) : null;
    if (b) S.bondStop(g, b);
    for (const [r, o] of [
      [x, y],
      [y, x]
    ]) {
      r.edge = g.day + S.EDGE;
      r.fell = [...new Set([...(r.fell || []), o.id])].slice(-4);
      r.hearts = max(0, r.hearts - 0.35);
      well(r, -8);
      S.likeAll(r);
    }
    if (hurt) {
      hurt.sign = { k: 'bite', d: 1, seen: g.day, told: 1, on: g.day, w: 0, fight: 1 };
      trust(g, -0.1, WORDS.bond.somebodyGotHurt);
    }
    /* a family who only want two together won't always wait */
    const a = g.apps.find(a => a.pair && a.st === 'new' && !g.rab.some(r => r.pair && !r.away));
    let lost = 0;
    if (a && rnd(g) < 0.5) {
      lost = a.fam;
      S.appNo(g, a);
    }
    S.count(g, 'fellout');
    return { k: 'fight', hurt: hurt ? hurt.id : 0, ids: [x.id, y.id], first, why: S.matchWhy(g, x, y)[1], lost: lost || null };
  };
  /* Rebecca looks at both of them. In full, on the day */
  S.fightBill = g => round(S.BILL.bite[0] * S.vetMul(g) * S.easy(g)) + round(25 * S.vetMul(g));
  S.fightVet = (g, o) => {
    const c = S.fightBill(g),
      l = o.ids.map(id => S.rabbit(g, id)).filter(Boolean);
    if (g.cash < c) return 0;
    S.pay(g, WORDS.life.vetTreatment, -c);
    for (const r of l) {
      r.vet = g.day;
      well(r, 6);
      if (r.id !== o.hurt) continue;
      r.sign = null;
      r.rest = 2;
      const p = S.pen(g, r.pen);
      if (p) {
        p.j.wound = 1;
        if (g.min >= S.DUSK) p.j.wound2 = 1;
      }
    }
    S.vetXp(g, 1);
    S.tick(g, 60);
    return c;
  };

  /* ---------- moving in ---------- */
  /* how it goes if you don't wait: nothing done, one thing, two, all three */
  const EARLY = { good: [0.3, 0.8, 0.93, 1], maybe: [0.06, 0.28, 0.55, 1], hard: [0.01, 0.06, 0.2, 1] };
  S.moveNoIn = (g, b) =>
    two(g, b)
      .map(r => (r ? S.bondNo(g, r) : 'gone'))
      .find(Boolean) || (!b.met ? WORDS.bond.theyHaventMet : g.min > 1200 ? WORDS.life.tooLateToday : '');
  S.moveIn = (g, b) => {
    const [x, y] = two(g, b),
      n = S.bondDid(b);
    if (rnd(g) < EARLY[b.m][n]) {
      S.pairUp(g, x, y);
      g.ties = [...(g.ties || []), { a: x.id, b: y.id, day: g.day, m: b.m, by: 'you', early: 3 - n }];
      return { k: 'in', early: 3 - n };
    }
    S.tick(g, 60);
    return S.fallOut(g, x, y, HURT[b.m] + 0.1, 'early');
  };
  S.tieOf = (g, id) => (g.ties || []).find(t => t.a === id || t.b === id);
  /* a pair who moved in too soon, and went home before they'd settled, come back again */
  S.shaky = (g, r) => {
    const t = r && S.tieOf(g, r.id);
    return !!t && t.early > 0 && g.day - t.day < 4;
  };
  const yes = S.appYes;
  S.appYes = (g, a, id) => {
    const o = yes(g, a, id);
    if (!a.ret && S.shaky(g, S.rabbit(g, id))) a.ret = 'shaky';
    return o;
  };
  const back = S.comeBack;
  S.comeBack = (g, id) => {
    const a = g.apps.find(x => x.id === id),
      n = g.rab.length;
    back(g, id);
    const l = g.rab.slice(n);
    if (a && a.ret === 'shaky' && l.length > 1) g.ties.push({ a: l[0].id, b: l[1].id, day: g.day, m: S.match(g, ...l), by: 'you', early: 1 });
  };

  /* ---------- every night ---------- */
  const night = S.nightLife;
  S.nightLife = g => {
    night(g);
    for (const b of g.bonds) {
      const [x, y] = two(g, b);
      if (x && y && S.beside(g, x, y) && b.smell < S.SMELL) b.smell++;
    }
    for (const r of g.rab) {
      if (!r.edge) continue;
      if (r.edge <= g.day) delete r.edge;
      else well(r, -3);
    }
    g.ties = (g.ties || []).filter(t => {
      const x = S.rabbit(g, t.a);
      return x && x.pair === t.b;
    });
  };
  const no = S.bondNo;
  S.bondNo = (g, r) => no(g, r) || (r.edge > g.day ? WORDS.bond.onEdgeUntil + S.dayName(r.edge) : '');

  /* ---------- rescues from before this ---------- */
  const check = S.check;
  S.check = g => {
    g = check(g);
    g.ties = g.ties || [];
    for (const r of g.rab) {
      r.know = r.know || {};
      r.mate = S.wants(r);
      if (r.know.mate) S.likeAll(r);
      if (r.know.love) r.know.bold = 1;
      if (r.know.fear) r.know.share = 1;
    }
    /* two who were partway there carry on from about the same place */
    g.bonds = g.bonds.map(b => {
      if (b.did) return b;
      const q = b.need ? b.n / b.need : 0,
        [x, y] = two(g, b);
      return {
        a: b.a,
        b: b.b,
        m: x && y ? S.match(g, x, y) : 'maybe',
        smell: q > 0 ? S.SMELL : 1,
        swap: 0,
        met: b.day ? max(1, ceil(b.n)) : 0,
        day: b.day || 0,
        gap: clamp(4 - q * 3.2, 0.8, 4),
        did: q > 0.6 ? { ate: 1 } : {},
        bad: 0,
        rest: b.wait || 0
      };
    });
    return g;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
