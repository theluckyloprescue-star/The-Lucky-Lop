/* The Lucky Lop: the rescue as it grows. Who can wait and who cannot, getting better, making friends, helpers, foster homes,
   the vet, sponsors, grants, the Fourteen, the map, and the day the phone does not ring.
   Everything here pulls on the same four things: space, time, money and trust. */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { out, note, trust, well, you, deal, pick } = S.k,
    { clamp, rnd, has } = S;
  S.fresh = () => ({
    vet: { at: 'near', xp: 0, day: 0, tab: 0, by: 0 },
    list: [],
    fav: 2,
    help: [],
    bonds: [],
    foster: [],
    spon0: 0,
    county: 0,
    tips: 0,
    talks: 0,
    dave: 0,
    daveDay: 0,
    mythDay: 0,
    pem: 0,
    shopAsk: 0,
    big: null,
    morn: null,
    mornDay: 0,
    map: null,
    grants: {},
    gf: null,
    tally: {},
    price: {},
    made: [],
    land: {},
    looks: {},
    ribbon: {},
    views: [],
    specs: [],
    save: null,
    sown: null,
    play: null,
    aim: null,
    aimOpts: null,
    lastAim: null,
    aims: 0,
    tw: {},
    twDay: 0,
    twr: null,
    force: [],
    met: {},
    pages: {},
    knows: {},
    read: {},
    used: {},
    flags: {},
    lap: 1,
    lapOn: 0,
    region: 0,
    perks: {},
    perkOpts: null,
    guard: null,
    pause: 0,
    lost: null,
    chDay: 1,
    won: 0,
    quietRun: 0,
    bestQuiet: 0,
    xcalls: 0,
    door: null,
    rings: {},
    gift: 0,
    fosterDay: 0,
    later: [],
    sbook: [],
    lastIn: {},
    wish: [],
    givers: [],
    pals: {},
    thin: 0,
    dona: null,
    mind: {},
    heard: {},
    tones: [],
    known: '',
    guests: {},
    fans: 0
  });
  S.nm = k => D.PEOPLE[k].n.replace(/,.*/, '');
  S.away = r => !!r.pen && r.pen[0] === 'F';
  const both = (g, r) => [r, S.partner(g, r)].filter(Boolean),
    cap = t => t[0].toUpperCase() + t.slice(1);
  S.cap = cap;

  /* ---------- counting, and the goal you set yourself for the week ---------- */
  S.aimText = a => {
    const w = D.WEEKLY[a.k];
    return ((a.x === 1 && w.one) || w.t).replace('{x}', a.x);
  };
  S.count = (g, k, n = 1) => {
    g.tally[k] = (g.tally[k] || 0) + n;
    const a = g.aim;
    if (a && a.k === k && !a.done) {
      a.have = Math.min(a.x, a.have + n);
      if (a.have >= a.x) {
        a.done = g.day;
        g.aims++;
        g.gift = 1;
        trust(g, 0.12, WORDS.life.youDidWhatYou);
        out(g, 'aim', { t: S.aimText(a) });
      }
    }
  };
  /* and you choose how to mark it */
  S.GIFT = {
    paper: [WORDS.life.aPieceInThe, WORDS.life.n10MoreSupportersAnd],
    cake: [WORDS.life.cakeForEverybody, WORDS.life.youAndTheHelpers],
    favour: [WORDS.life.lunchWithTheOther, WORDS.life.oneMoreFavourAnd]
  };
  S.aimGift = (g, k) => {
    g.gift = 0;
    if (k === 'paper') {
      g.S += 10;
      S.pay(g, WORDS.life.oneOffGifts, 30);
      g.raised += 30;
    } else if (k === 'cake') {
      you(g, 35);
      for (const h of g.help) h.mood = Math.min(100, h.mood + 35);
    } else {
      g.fav = Math.min(S.maxFav(g), g.fav + 1);
      g.good = Math.min(6, g.good + 1);
    }
    S.tick(g, 10);
  };
  const FIT = {
    friends: g => g.bonds.length || g.rab.filter(r => !S.bondNo(g, r)).length > 1,
    heal: g => g.rab.filter(r => r.ill && !S.away(r)).length >= D.WEEKLY.heal.x[g.ch - 1],
    homes: g =>
      g.rab.filter(r => !r.ill && r.hearts > 1.4).length + g.apps.filter(a => a.st === 'booked').length >=
      D.WEEKLY.homes.x[g.ch - 1],
    thanks: g => g.fundOpen,
    raise: g => g.fundOpen,
    trust: g => g.rab.filter(r => r.hearts < 3 && !S.away(r)).length >= D.WEEKLY.trust.x[g.ch - 1],
    know: g => g.rab.reduce((n, r) => n + 3 - S.knows(r), 0) >= D.WEEKLY.know.x[g.ch - 1]
  };
  S.aims = g => {
    const l = Object.keys(D.WEEKLY).filter(
        k => (D.WEEKLY[k].ch || 1) <= g.ch && k !== g.lastAim && (!FIT[k] || FIT[k](g))
      ),
      o = [];
    while (o.length < 3 && l.length) o.push(l.splice((rnd(g) * l.length) | 0, 1)[0]);
    return o;
  };
  S.setAim = (g, k) => {
    g.aimOpts = null;
    if (!k) return;
    const w = D.WEEKLY[k];
    g.lastAim = k;
    g.aim = { k, x: w.x[g.ch - 1], have: 0, s: w.s, day: g.day };
  };

  /* ---------- getting to know somebody ---------- */
  const FACT = ['love', 'fear', 'mate'];
  S.knows = r => FACT.reduce((n, k) => n + (r.know && r.know[k] ? 1 : 0), 0);
  S.fact = (r, k) =>
    k === 'love' ? 'Loves ' + D.LOVES[r.love] : k === 'fear' ? 'Dreads ' + D.FEARS[r.fear] : D.MATE[r.mate];
  S.learn = (g, r) => {
    const k = FACT.find(k => !r.know[k] && (k !== 'mate' || !r.pair));
    if (!k) return null;
    r.know[k] = 1;
    S.count(g, 'learned');
    return {
      k,
      id: r.id,
      t: S.say(
        (k === 'mate' ? D.LEARN.mate[r.mate] : D.LEARN[k]).replace(
          '{x}',
          k === 'love' ? D.LOVES[r.love] : D.FEARS[r.fear]
        ),
        r
      )
    };
  };
  /* the story of where they were before, a line at a time as they come to trust you */
  S.lines = r =>
    r.star
      ? D.TALE[r.star]
      : r.big
        ? D.BIGTALE[r.big - 1] || D.BIGTALE[0]
        : r.gen !== undefined && r.gen !== null
          ? D.GEN.open[r.gen].t
          : r.call !== undefined && r.call !== null && D.REHOME[r.call].bun
            ? D.REHOME[r.call].bun.tale
            : r.past !== null && r.past !== undefined
              ? D.PASTS[r.past][2]
              : D.PLAIN[r.love % D.PLAIN.length];
  const TH = (S.TALEAT = [1.8, 3, 4.2]);
  S.taleStep = (g, r) => {
    if (r.tale >= 3 || r.hearts < TH[r.tale]) return null;
    r.tale++;
    return { id: r.id, n: r.tale, t: S.taleLine(g, r, r.tale - 1) };
  };
  S.taleLine = (g, r, i) => S.say(S.lines(r)[i], r, (S.partner(g, r) || {}).name || WORDS.life.theOthers);
  /* one moment in three is about this rabbit, and nobody else */
  S.ownMoment = (g, r) => {
    const x = rnd(g),
      q = (ds, l, i, w) => {
        const o = [l[i]];
        while (o.length < 3) {
          const y = pick(g, l);
          if (!o.includes(y)) o.push(y);
        }
        return { d: pick(g, ds), a: o.map((t, j) => [cap(t), j ? 0 : 1]), w, pose: 'side', own: 1 };
      };
    if (r.know.love && x < 0.3)
      return q(D.OWNLOVE, D.LOVES, r.love, WORDS.life.nLoves + D.LOVES[r.love] + WORDS.life.youRemembered);
    if (r.know.fear && x < 0.55) return q(D.OWNFEAR, D.FEARS, r.fear, WORDS.life.youRememberedSCame);
    const l = D.OWNMOM[r.trait];
    return { ...l[deal(g, 'own' + r.trait, l.length)], own: 1 };
  };

  /* ---------- getting better ---------- */
  S.sicken = (g, r, k) => {
    const I = D.ILL[k];
    r.ill = { k, left: I.days, day: g.day, vet: I.vet ? 0 : g.day };
    r.well = Math.min(r.well, 48);
    if (k === 'fear') r.hearts = Math.min(r.hearts, 0.4);
  };
  S.illRate = (g, r) =>
    (S.isQuar(r.pen) ? 1.25 * (has(g, 'quietroom') ? 1.33 : 1) : 1) *
    (g.vet.at === 'town' ? 1.33 : 1) *
    (has(g, 'care') ? 2 : 1) *
    (g.noPellets ? 0.75 : 1); /* a poorly rabbit needs its pellets to build up again */
  S.illDays = (g, r) => Math.max(1, Math.ceil(r.ill.left / S.illRate(g, r) - 0.01));
  S.heal = (g, r, n) => {
    r.ill.left -= n;
    well(r, 3);
    if (r.ill.left > 0.01) return;
    const k = r.ill.k,
      I = D.ILL[k];
    r.ill = null;
    if (I.ever) r.ever = k;
    r.well = Math.max(r.well, 66);
    r.posted = g.day;
    S.count(g, 'healed');
    trust(g, 0.07, r.name + WORDS.life.isBetter);
    g.today.heal = 1;
    g.S += 1;
    out(g, 'healed', { id: r.id, k, t: S.say(I.ok, r), ever: I.ever });
  };
  S.illNight = (g, p, m) => {
    for (const r of S.inPen(g, p))
      if (r.ill) {
        if (!r.ill.vet) {
          well(r, -6);
          if (g.day - r.ill.day >= 2) trust(g, -0.1, r.name + WORDS.life.isStillWaitingFor);
        } else if (m.includes('care') || m.includes('care2')) {
          r.ill.left += 0.5;
          well(r, -5);
          r.ill.miss = g.day;
        } else S.heal(g, r, S.illRate(g, r));
      }
  };

  /* ---------- the vet ---------- */
  const VX = (S.VX = [0, 4, 11, 20, 32, 46]);
  S.vetLv = g => {
    let n = 0;
    if (g.ch > 1) while (n < 5 && g.vet.xp >= VX[n + 1]) n++;
    return n;
  };
  S.vetXp = (g, n) => {
    const a = S.vetLv(g);
    g.vet.xp = Math.max(0, g.vet.xp + n);
    const b = S.vetLv(g);
    if (b > a) out(g, 'vetlv', { lv: b });
  };
  const perk = (S.perk = (g, k) => (g.perks || {})[k] || 0);
  S.vetMul = g =>
    (g.vet.at === 'town' ? 1.1 : 1) *
    Math.pow(0.9, perk(g, 'vet')) *
    S.way(g).vet *
    (S.vetLv(g) >= 5 ? 0.8 : S.vetLv(g) >= 3 ? 0.9 : 1);
  S.vetTime = (g, r) => {
    if (r && S.away(r)) return 15;
    const h = S.on(g, 'drive');
    return h
      ? D.DUTY.drive.lv[S.helpLv(h)]
      : Math.round((!g.beats.vetpick ? 130 : g.vet.at === 'town' ? 160 : 80) * (has(g, 'van') ? 0.5 : 1));
  };
  const JABS = (S.JABS = 70),
    NEUT = (S.NEUT = 118);
  /* what a new rabbit costs at the vet, before anything's wrong with them. LOOK is Rebecca's first look, in newcomers.js */
  S.vetNew = g => Math.round((S.LOOK + JABS + NEUT) * S.vetMul(g));
  /* one trip, one job: either treat what is wrong, or do the jabs and neutering. Partners always go together.
     Somebody who's only just come has a first look instead, in newcomers.js */
  S.vetJob = (g, r) => {
    const l = both(g, r),
      sick = l.filter(x => x.ill && !x.ill.vet),
      m = S.vetMul(g);
    return sick.length
      ? { ill: sick, c: Math.round(sick.reduce((n, x) => n + D.ILL[x.ill.k].vet, 0) * m) }
      : {
          ill: null,
          first: g.beats.vet1 ? 0 : 1,
          c: Math.round(
            l.reduce((n, x) => n + (x.jabs ? 0 : JABS) + (x.neut ? 0 : NEUT), 0) * m * (g.beats.vet1 ? 1 : 0.5)
          )
        };
  };
  S.vetCost = (g, r) => S.vetJob(g, r).c;
  S.vetCan = (g, r, later) => {
    const J = S.vetJob(g, r),
      l = both(g, r);
    return r.kits
      ? WORDS.life.notWhileTheBabies
      : l.some(x => x.sign && x.sign.seen)
        ? WORDS.life.treatTheProblemFirst
        : !J.ill && l.some(x => x.ill)
          ? WORDS.life.onceTheyAreBetter
          : g.min > 870
            ? WORDS.life.before1430Only
            : later
              ? S.vetLv(g) < 2
                ? WORDS.life.sheDoesNotKnow
                : g.vet.tab + J.c > 250
                  ? WORDS.life.youAlreadyOweHer
                  : ''
              : g.cash - J.c < 0
                ? WORDS.life.notEnoughMoneyYet
                : '';
  };
  S.vetGo = (g, id, later) => {
    const r = S.rabbit(g, id),
      J = S.vetJob(g, r),
      l = both(g, r),
      c = J.c,
      t = S.vetTime(g, r);
    if (later) {
      g.vet.tab += c;
      g.vet.by = g.vet.by || g.day + 10;
    } else S.pay(g, J.ill ? WORDS.life.vetTreatment : WORDS.life.jabsAndNeutering, -c);
    S.vetXp(g, J.ill ? 2 : 1);
    if (J.ill)
      for (const x of J.ill) {
        x.ill.vet = x.vet = g.day;
        well(x, 6);
        const p = S.pen(g, x.pen);
        if (p) {
          p.j.care = 1;
          if (g.min >= S.DUSK) p.j.care2 = 1;
        }
      }
    else {
      g.beats.vet1 = g.beats.vet1 || g.day;
      for (const x of l) {
        if (!x.neut) x.rest = 2;
        x.jabs = x.neut = 1;
        x.vet = g.day;
        well(x, 4);
        const p = S.pen(g, x.pen);
        if (x.rest && p) {
          p.j.wound = 1;
          if (g.min >= S.DUSK) p.j.wound2 = 1;
        }
      }
    }
    for (const x of l) S.vowMet(g, 'vet', x.id);
    you(g, t > 60 ? -8 : -2);
    S.tick(g, t);
    return {
      c,
      t,
      later: later ? g.vet.by : 0,
      both: l.length > 1,
      ill: J.ill ? J.ill.map(x => x.id) : null,
      rest: !J.ill && l.some(x => x.rest)
    };
  };
  S.payTab = g => {
    const a = g.vet.tab,
      ok = g.cash >= a;
    if (!a) return 0;
    S.pay(g, WORDS.life.theVetPaidLater, -a);
    g.vet.tab = 0;
    g.vet.by = 0;
    S.vetXp(g, ok ? 2 : -5);
    if (!ok) trust(g, -0.1, WORDS.life.youCouldNotPay);
    return a;
  };
  S.vetMoveNo = g =>
    g.ch < 2 || !g.beats.vetpick
      ? WORDS.life.notYet
      : g.vet.tab
        ? WORDS.life.payWhatYouOwe
        : g.vet.day && g.day - g.vet.day < 14
          ? WORDS.life.youCanChangeAgain + S.days(14 - g.day + g.vet.day)
          : '';
  S.vetMove = (g, at) => {
    g.vet.at = at;
    g.vet.day = g.day;
    g.vet.xp = Math.floor(g.vet.xp * 0.6);
    S.tick(g, 10);
  };
  S.nurse = g => {
    const l = g.rab.filter(r => r.sign && !r.sign.seen && !S.away(r));
    for (const r of l) {
      r.sign.seen = g.day;
      r.looked = g.day;
    }
    note(
      g,
      l.length
        ? WORDS.life.theNurseHasBeen + l.map(r => r.name).join(' and ') + '.'
        : WORDS.life.theNurseHasBeenEverybody
    );
  };

  /* ---------- callers who need a home for a rabbit ---------- */
  S.nextCall = g => {
    const l = D.REHOME.map((c, i) => i).filter(i => D.REHOME[i].ch <= g.ch && !g.used['c' + i]);
    if (l.length && (g.ch < 2 || rnd(g) < 0.62)) {
      const i = pick(g, l);
      g.used['c' + i] = 1;
      return { k: 'call', i };
    }
    const help = rnd(g) < 0.38,
      x = rnd(g),
      h = help ? 10 : x < 0.32 ? 0 : x < 0.66 ? 2 + ((rnd(g) * 3) | 0) : 6 + ((rnd(g) * 5) | 0),
      y = rnd(g),
      T = Object.keys(D.TRAITS);
    return {
      k: 'call',
      gen: {
        o: deal(g, 'gen', D.GEN.open.length),
        help: help ? 1 : 0,
        h,
        ill:
          g.ch > 1 && rnd(g) < 0.24 + g.ch * 0.05
            ? pick(g, ['thin', 'hocks', 'coat', 'eye', 'fear', ...(g.ch > 3 ? ['teeth', 'teeth'] : [])])
            : 0,
        vet: y < 0.28 ? 2 : y < 0.52 ? 1 : 0,
        pair: !help && rnd(g) < 0.13 ? 1 : 0,
        sex: rnd(g) < 0.5 ? 'girl' : 'boy',
        t: pick(g, T),
        t2: pick(g, T),
        v: (rnd(g) * 997) | 0,
        s: (rnd(g) * 4) | 0
      }
    };
  };
  const at = (l, v) => l[v % l.length];
  S.callOf = c => {
    if (c.star) return D.CALLS[c.star];
    if (!c.gen) return D.REHOME[c.i];
    const x = c.gen,
      G = D.GEN,
      O = G.open[x.o],
      r = { name: '', sex: x.sex, trait: 'bossy' },
      sy = t => S.say(t, r),
      hk = x.h < 1 ? 0 : x.h < 5 ? 1 : 2,
      fix = x.help ? 'help' : x.h < 5 ? 'take' : 'list';
    /* in twos, like the ones written by hand: the second only comes up once you've asked the first */
    const lost = O.lost ? G.lost : {},
      says = {
        hold: G.hold[hk],
        keep: (!x.help && lost.keep) || G.keep[x.help ? 1 : 0],
        ill: (!x.ill && lost.ill) || G.ill[x.ill] || G.ill[0],
        vet: lost.vet || G.vet[x.vet]
      },
      home = x.s > 1 ? ['hold', 'keep'] : ['keep', 'hold'],
      well = ['ill', 'vet'],
      ask = (x.s % 2 ? [...well, ...home] : [...home, ...well]).map(k => [
        sy(at(G.q[k], x.v)),
        sy(at(says[k], x.v)),
        k
      ]);
    return {
      open: O.o.map(sy),
      ask,
      fix,
      hold: x.h,
      why: sy(at(G.why[fix], x.v)),
      pair: x.pair,
      bun: {
        sex: x.sex,
        trait: x.t,
        trait2: x.t2,
        pair: x.pair,
        ill: x.ill || null,
        neut: x.vet ? 1 : 0,
        jabs: x.vet > 1 ? 1 : 0,
        from: O.f,
        gen: x.o
      }
    };
  };
  S.holdOf = (g, c) => c.hold ?? (c.star ? (c.star === 'sam' ? 2 : 0) : S.callOf(c).hold || 0);
  S.needOf = (g, c) => {
    const d = S.callOf(c);
    return c.star ? d.right : d.fix === 'help' ? 'help' : S.holdOf(g, c) < 3 ? 'take' : d.fix;
  };
  S.bunsOf = (g, c) => {
    const d = S.callOf(c),
      B = d.bun || { from: WORDS.life.givenUpBySomebody },
      mk = (t, ill) =>
        S.make(g, {
          sex: B.sex,
          trait: t,
          neut: B.neut,
          jabs: B.jabs,
          ill,
          hearts: B.hearts,
          from: B.from,
          call: c.gen || !d.bun ? undefined : c.i,
          gen: B.gen,
          old: B.old,
          shop: B.shop,
          white: B.white
        }),
      l = [mk(B.trait, B.ill || null)];
    if (B.pair) l.push(mk(B.trait2, null));
    return l;
  };
  /* what you know about a caller, once you have asked. Used for the notes beside the call */
  S.callFact = (g, c, tag) => {
    const d = S.callOf(c),
      B = d.bun || {},
      h = S.holdOf(g, c);
    if (tag === 'hold')
      return h < 1 ? { t: WORDS.life.cannotWait, bad: 1 } : { t: WORDS.life.canWait + h + (h > 1 ? ' days' : ' day') };
    if (tag === 'keep')
      return S.needOf(g, c) === 'help'
        ? { t: WORDS.life.wantsToKeepThe, good: 1 }
        : { t: B.pair ? WORDS.life.cannotKeepThem : WORDS.life.cannotKeepTheRabbit };
    if (tag === 'pair') return { t: WORDS.life.twoRabbitsOnePen };
    if (tag === 'ill')
      return B.ill && g.ch > 1 && D.TOLD[B.ill]
        ? { t: S.say(D.TOLD[B.ill], { name: '', sex: B.sex }), bad: 1 }
        : B.old
          ? { t: WORDS.life.oldAndWillAlways, bad: 1 }
          : { t: WORDS.life.seemsWell };
    if (tag === 'vet') {
      const v = (B.jabs ? 0 : JABS) + (B.neut ? 0 : NEUT);
      return v
        ? { t: WORDS.life.needsTheVetPounds + Math.round((S.LOOK + v) * (B.pair ? 2 : 1) * S.vetMul(g)), bad: 1 }
        : { t: WORDS.life.vetWorkAllDone, good: 1 };
    }
    return null;
  };
  /* what goes in your notes when they've answered. Either the call has its own words for it, or it's one of the facts above */
  S.callNote = (g, c, q) => {
    const f = /^(hold|keep|ill|vet|pair)$/.test(q[2]) ? S.callFact(g, c, q[2]) : null;
    return f ? (q[3] ? { ...f, t: q[3] } : f) : q[2] ? { t: q[2] } : null;
  };
  /* what you could ask next: one from each half of the list, so there are never more than two. A kind word comes first, if there is one */
  S.callNext = (d, asked) => {
    const n = d.ask.length,
      half = n >> 1,
      l = Array.from({ length: n }, (_, i) => i);
    return [[...(d.kind ? ['kind'] : []), ...l.slice(0, half)], l.slice(half)]
      .map(x => x.find(i => !asked.has(i)))
      .filter(i => i !== undefined);
  };
  S.again = (g, c, gone) => {
    const n = (c.again || 0) + 1;
    if (n < 3) g.later.push({ day: g.day + 1, c: { ...c, again: n, hold: Math.max(0, S.holdOf(g, c) - 1) } });
    else trust(g, -0.1, WORDS.life.aCallerGaveUp);
  };
  S.callDo = (g, c, ans) => {
    const d = S.callOf(c),
      right = S.needOf(g, c),
      /* somewhere for them to be quiet for a few days. There's only the one */
      free = S.newPen(g),
      hold = S.holdOf(g, c),
      r = { ans },
      no = (n, why) => {
        trust(g, -n, why);
        g.today.wrong++;
      };
    if ((ans === 'take' && !free) || (ans === 'refer' && g.fav < 1)) return { no: 1 };
    g.stats.calls++;
    g.call = null;
    g.voice = g.voice.filter(v => v !== c && v.id !== c.id);
    if (ans === 'take') {
      const pen = free.id;
      g.booked.push({ pen });
      S.tick(g, 12);
      r.at = Math.min(1140, Math.max(g.min + 60, 660));
      g.q.push({ t: r.at, k: 'bring', call: c.star || 'any', c: c.star ? null : { i: c.i, gen: c.gen }, pen });
      if (right === 'help') {
        r.ok = 0.5;
        r.say = WORDS.life.thatRabbitCouldHave;
        g.good = Math.max(0, g.good - 0.25);
        g.today.wrong++;
      } else {
        r.ok = 1;
        r.say = (d.fix === 'take' && d.why) || WORDS.life.youSaidYes;
        g.today.right++;
        S.count(g, 'calls');
      }
      return r;
    }
    S.tick(g, 12);
    if (ans === 'help') {
      if (right === 'help') {
        r.ok = 1;
        r.say = d.why;
        if (d.cost) S.pay(g, WORDS.life.helpingPeopleKeepTheir, -d.cost);
        g.S += 1.5;
        g.stats.kept++;
        g.county += 1.6;
        S.count(g, 'calls');
        trust(g, 0.08, WORDS.life.keptARabbitIn);
        g.today.right++;
        S.tick(g, 10);
      } else {
        r.ok = 0;
        r.say = WORDS.life.theyTriedTheyStill;
        no(0.16, WORDS.life.aCallerDidNot);
        S.again(g, c);
      }
    } else if (ans === 'list') {
      if (right === 'help') {
        r.ok = 0;
        r.say = WORDS.life.theyDidNotNeed;
        g.good = Math.max(0, g.good - 0.2);
        g.today.wrong++;
      } else if (hold < 1) {
        r.ok = 0;
        r.say = WORDS.life.theyCouldNotWait;
        no(0.2, WORDS.life.somebodyCouldNotWait);
        S.again(g, c);
      } else {
        r.ok = 1;
        r.list = 1;
        r.say = d.fix === 'list' ? d.why : WORDS.life.theyCanHoldOn + hold + (hold > 1 ? ' days.' : ' day.');
        g.list.push({ id: g.uid++, c: { ...c, id: undefined, until: undefined }, by: g.day + hold, day: g.day });
        g.today.right++;
        S.count(g, 'calls');
      }
    } else if (ans === 'refer') {
      g.fav--;
      r.fav = g.fav;
      if (right === 'help') {
        r.ok = 0;
        r.say = WORDS.life.theOtherRescueHelped;
        g.good = Math.max(0, g.good - 0.25);
        g.today.wrong++;
      } else {
        r.ok = free ? 0.5 : 1;
        r.say = WORDS.life.anotherRescueHasMade;
        if (!free) {
          g.today.right++;
          S.count(g, 'calls');
        }
      }
    } else if (right === 'help') {
      r.ok = 0;
      r.say = WORDS.life.theyOnlyWantedSome;
      no(0.18, WORDS.life.aCallerWasTurned);
    } else if (!free) {
      r.ok = 0.5;
      r.say = D.CALLNO.ok;
      trust(g, hold < 1 ? -0.12 : -0.05, WORDS.life.youHadToSay);
    } else {
      r.ok = 0;
      r.say = D.CALLNO.bad;
      no(0.28, WORDS.life.aCallerWasTurnedAway);
      g.S = Math.max(5, g.S - 1);
    }
    return r;
  };
  /* the waiting list */
  S.listNo = g => S.newNo(g) || (g.min > 1080 ? WORDS.life.tooLateToday : '');
  S.listDrop = (g, e) => {
    g.list = g.list.filter(x => x !== e);
  };
  S.listTake = (g, e) => {
    S.listDrop(g, e);
    const pen = S.newPen(g).id,
      t = Math.min(1140, Math.max(g.min + 70, 660));
    g.booked.push({ pen });
    g.q.push({ t, k: 'bring', call: e.c.star || 'any', c: e.c.star ? null : { i: e.c.i, gen: e.c.gen }, pen });
    S.tick(g, 8);
    trust(g, 0.05, WORDS.life.youRangBackWhen);
    g.today.right++;
    return { at: t };
  };
  S.listRefer = (g, e) => {
    if (g.fav < 1) return 0;
    g.fav--;
    S.listDrop(g, e);
    S.tick(g, 10);
    return 1;
  };
  S.short = c => {
    const d = S.callOf(c);
    return c.star === 'sam' ? WORDS.life.samWithBrambleAnd : d.bun && d.bun.from ? cap(d.bun.from) : WORDS.life.aCaller;
  };

  /* ---------- moving somebody ---------- */
  S.moveNo = (g, r, id) => {
    const p = S.pen(g, id);
    return r.kits
      ? WORDS.life.notWhileTheBabies
      : !p || p.id === 'ivy'
        ? WORDS.life.ivyLivesThere
        : r.pen === id
          ? WORDS.life.livesHereNow
          : S.inPen(g, p).length
            ? S.inPen(g, p)
                .map(x => x.name)
                .join(' and ') + (S.inPen(g, p).length > 1 ? ' live there' : ' lives there')
            : g.booked.some(b => b.pen === id)
              ? WORDS.life.keptForSomebodyOn
              : '';
  };
  S.moveTo = (g, r, id) => {
    const a = S.pen(g, r.pen),
      b = S.pen(g, id);
    b.j = a ? { ...a.j } : { water: 1, hay: 1, greens: 1, tidy: 1 };
    b.muck = 0;
    if (a) {
      a.j = {};
      a.muck = 0;
    }
    for (const x of both(g, r)) {
      x.pen = id;
      x.in = g.day;
    }
    S.tick(g, a ? 10 : has(g, 'van') ? 15 : 30);
    out(g, 'moved', { id: r.id, pen: id });
  };
  /* too full? Another rescue will take somebody, if they owe you a favour. No goodbye, no fee, and the pen is yours again */
  S.transferNo = (g, r) =>
    g.ch < 2
      ? 'Chapter 2'
      : S.vowed(g, r)
        ? WORDS.life.youPromisedAVet
        : r.star
          ? WORDS.life.everybodyHereWouldMiss + (r.sex === 'boy' ? 'him' : 'her')
          : r.kits
            ? WORDS.life.notWhileTheBabies
            : r.away
              ? WORDS.life.hasAFamilyAlready
              : r.ill && !r.ill.vet
                ? WORDS.life.needsTheVetFirst
                : r.rest > 0
                  ? WORDS.life.restingAfterTheVet
                  : r.sign && r.sign.seen
                    ? WORDS.life.treatTheProblemFirst
                    : g.fav < 1
                      ? WORDS.life.noFavoursLeftYou
                      : '';
  S.transfer = (g, r) => {
    const l = both(g, r),
      p = S.pen(g, r.pen);
    g.fav--;
    if (p) {
      p.j = {};
      p.muck = 0;
    }
    for (const x of l) {
      const b = S.bondOf(g, x.id);
      if (b) S.bondStop(g, b);
      if (g.guard === x.id) g.guard = null;
      x.pen = null;
    }
    g.rab = g.rab.filter(x => !l.includes(x));
    S.tick(g, 25);
    out(g, 'lost', { n: r.name });
    return l;
  };
  S.fosterOf = (g, id) => g.foster.find(f => f.id === id);
  S.fosterFull = (g, f) => g.rab.some(r => r.pen === f.id);
  S.fosterNo = (g, r, f) =>
    S.fosterFull(g, f)
      ? WORDS.life.hasSomebodyAlready
      : r.kits
        ? WORDS.life.notWhileTheBabies
        : r.rest > 0
          ? WORDS.life.restingAfterTheVet
          : r.sign && r.sign.seen
            ? WORDS.life.treatTheProblemFirst
            : r.ill && !r.ill.vet
              ? WORDS.life.needsTheVetFirst
              : both(g, r).every(x => D.LIMITS[f.lim][1](x))
                ? ''
                : D.LIMITS[f.lim][0];
  S.fosterGo = (g, r, f) => {
    const p = S.pen(g, r.pen);
    if (p) {
      p.j = {};
      p.muck = 0;
    }
    for (const x of both(g, r)) {
      x.pen = f.id;
      x.in = g.day;
    }
    S.tick(g, has(g, 'van') ? 12 : 25);
    out(g, 'fostered', { id: r.id, f: f.id });
  };
  S.addFoster = (g, n, lim) => {
    const f = { id: 'F' + g.uid++, n, lim, day: g.day };
    g.foster.push(f);
    out(g, 'foster', { id: f.id });
    return f;
  };
  const FN = ['Morgan', 'Priya', WORDS.life.mrEllis, 'Nia', WORDS.life.theCrofts, 'Jean', 'Oskar', WORDS.life.mrsBello];
  S.fosterAskNo = g =>
    g.ch < 3 || !g.beats.foster1
      ? 'Chapter 3'
      : g.foster.length >= 5
        ? WORDS.life.fiveIsPlentyTo
        : g.day - g.fosterDay < 9 && g.fosterDay
          ? WORDS.life.askAgainIn + S.days(9 - g.day + g.fosterDay)
          : g.trust < 2.8
            ? WORDS.life.peopleNeedToTrust
            : g.good < 1.2
              ? WORDS.life.youHaveAskedPeople
              : '';
  S.fosterAsk = g => {
    g.fosterDay = g.day;
    g.good = Math.max(0, g.good - 1.1);
    S.tick(g, 30);
    const n = FN.find(x => !g.foster.some(f => f.n === x)) || WORDS.life.aKindPerson;
    return S.addFoster(g, n, pick(g, ['none', 'well', 'one', 'calm', 'pair']));
  };

  /* ---------- making friends ---------- */
  const kind = r => D.TRAITS[r.trait].kind;
  S.bondNo = (g, r) =>
    g.ch < 2 || (!g.beats.friends && !g.bonds.length)
      ? WORDS.life.laterOn
      : r.pair
        ? WORDS.life.hasAFriendAlready
        : r.kits
          ? WORDS.life.lookingAfterBabies
          : !r.neut
            ? WORDS.life.needsNeuteringFirst
            : r.rest > 0
              ? WORDS.life.restingAfterTheVet
              : r.ill
                ? WORDS.life.gettingBetterFirst
                : r.sign && r.sign.seen
                  ? WORDS.life.treatTheProblemFirst
                  : r.away
                    ? WORDS.life.hasAFamilyAlready
                    : S.away(r)
                      ? WORDS.life.isInAFoster
                      : r.pen === 'X'
                        ? WORDS.life.needsAProperPen
                        : r.hearts < 1.8
                          ? WORDS.life.needsToTrustYou
                          : '';
  S.match = (g, a, b) => {
    const w = (x, y) => (x.mate === 'any' ? 1 : x.mate === kind(y) ? 1 : -1),
      n = w(a, b) + w(b, a) - (a.trait === 'bossy' && b.trait === 'bossy' ? 2 : 0);
    return n >= 2 ? 'good' : n >= 0 ? 'maybe' : 'hard';
  };
  S.matchKnown = (a, b) => !!(a.know.mate && b.know.mate);
  S.bondNeed = (g, m) => Math.ceil({ good: 3, maybe: 4, hard: 6 }[m] * (has(g, 'barn') ? 0.5 : 1));
  S.bondMax = g => (has(g, 'barn') ? 2 : 1);
  S.bondOf = (g, id) => g.bonds.find(b => b.a === id || b.b === id);
  S.mates = (g, r) => g.rab.filter(x => x !== r && !S.bondNo(g, x) && !S.bondOf(g, x.id));
  S.bondStart = (g, a, b) => {
    const x = { a: a.id, b: b.id, n: 0, day: 0, wait: 0, m: S.match(g, a, b) };
    x.need = S.bondNeed(g, x.m);
    g.bonds.push(x);
    return x;
  };
  S.bondStop = (g, b) => {
    g.bonds = g.bonds.filter(x => x !== b);
  };
  S.bondStage = b => {
    const q = b.n / b.need;
    return b.day === 0 ? 'start' : q < 0.34 ? 'cold' : q < 0.67 ? 'warm' : q < 1 ? 'near' : 'done';
  };
  S.bondCan = (g, b) => {
    const l = [b.a, b.b].map(i => S.rabbit(g, i));
    return l.some(r => !r)
      ? 'gone'
      : b.day === g.day
        ? WORDS.life.onceADayIs
        : b.wait > g.day
          ? WORDS.life.giveThemUntil + S.dayName(b.wait)
          : l.map(r => S.bondNo(g, r)).find(Boolean) || (g.min > 1200 ? WORDS.life.tooLateToday : '');
  };
  S.bondSit = (g, b) => {
    const bad = { good: 0.22, maybe: 0.5, hard: 0.85 }[b.m],
      q = b.n / b.need,
      l = [],
      add = f => {
        const c = D.BOND.map((m, i) => i).filter(
          i => !l.includes(i) && !(g.lastBond || []).includes(i) && f(D.BOND[i])
        );
        if (c.length) l.push(pick(g, c));
      };
    if (rnd(g) < bad * (1 - q * 0.6)) add(m => m.bad);
    while (l.length < 3) {
      const n = l.length;
      add(m => !m.bad);
      if (l.length === n) {
        g.lastBond = [];
      }
    }
    g.lastBond = l.slice();
    const [x, y] = [S.rabbit(g, b.a), S.rabbit(g, b.b)].sort(() => rnd(g) - 0.5),
      sw = t =>
        t
          .replace(/\{pa\}/g, x.sex === 'boy' ? 'his' : 'her')
          .replace(/\{a\}/g, x.name)
          .replace(/\{b\}/g, y.name);
    return l
      .sort(() => rnd(g) - 0.5)
      .map(i => {
        const m = D.BOND[i];
        return S.shuffle(g, {
          i,
          who: x.id,
          d: sw(m.d),
          w: sw(m.w),
          bad: m.bad,
          a: m.a.map(z => [sw(z[0]), z[1]]),
          /* a word from the phrasebook, and who's saying it */
          ph: m.ph,
          know: m.know,
          other: m.other,
          by: (m.d.startsWith('{b}') ? y : x).id
        });
      });
  };
  /* right = how many you read correctly, slip = you missed a real warning */
  S.bondDone = (g, b, right, slip) => {
    const x = S.rabbit(g, b.a),
      y = S.rabbit(g, b.b);
    b.day = g.day;
    S.count(g, 'bonded');
    you(g, -4);
    g.today.bond = 1;
    const was = b.n;
    if (slip) {
      b.n = Math.max(0, b.n - 1);
      b.wait = g.day + 2;
      for (const r of [x, y]) {
        r.hearts = Math.max(0, r.hearts - 0.15);
        well(r, -4);
      }
    } else b.n = Math.min(b.need, b.n + [0, 0.25, 0.7, 1.05][right]);
    S.tick(g, 40);
    const done = b.n >= b.need - 0.001;
    if (done) S.pairUp(g, x, y);
    return { was, now: b.n, need: b.need, slip, done, stage: S.bondStage(b) };
  };
  S.pairUp = (g, x, y) => {
    S.bondStop(g, S.bondOf(g, x.id));
    x.pair = y.id;
    y.pair = x.id;
    const keep = [x, y].sort((a, b) => S.isQuar(a.pen) - S.isQuar(b.pen))[0],
      go = keep === x ? y : x,
      p = S.pen(g, go.pen),
      k = S.pen(g, keep.pen);
    if (p) {
      for (const j in k.j) if (!p.j[j] && ['water', 'hay', 'greens', 'hay2', 'greens2'].includes(j)) k.j[j] = k.j[j];
      p.j = {};
      p.muck = 0;
    }
    go.pen = keep.pen;
    go.in = g.day;
    for (const r of [x, y]) {
      r.hearts = Math.min(5, r.hearts + 0.3);
      well(r, 12);
    }
    S.count(g, 'pairs');
    trust(g, 0.15, x.name + ' and ' + y.name + WORDS.life.areFriends);
    g.S += 3;
    S.trophy(g, 'pair');
    out(g, 'pair', { a: x.id, b: y.id, pen: keep.pen });
  };

  /* ---------- helpers ---------- */
  const ONE = ['eyes', 'desk', 'stall', 'drive', 'garden'];
  S.helper = (g, k) => g.help.find(h => h.k === k);
  S.maxHelp = g => (has(g, 'hut') ? 5 : 2) + perk(g, 'hands');
  S.helpLv = (h, d = h.duty) =>
    clamp((h.xp < 5 ? 0 : h.xp < 15 ? 1 : 2) + (D.HELP[h.k].good.includes(d) ? 1 : 0), 0, 2);
  S.dutyNo = (g, k, d) => {
    const H = D.HELP[k],
      h = S.helper(g, k);
    if (d === 'off' || (h && h.duty === d)) return '';
    if (H.wont === d) return H.no;
    const w = g.help.find(x => x.k !== k && x.duty === d);
    if (w && ONE.includes(d)) return S.nm(w.k) + WORDS.life.doesThat;
    if (d === 'garden' && !g.beats.keith) return WORDS.life.nothingToDigYet;
    return g.help.filter(x => x.k !== k && x.duty !== 'off').length >= S.maxHelp(g)
      ? has(g, 'hut')
        ? D.NUM[S.maxHelp(g)] + WORDS.life.atOnceIsPlenty
        : WORDS.life.twoAtOnceUntil
      : '';
  };
  S.setDuty = (g, k, d) => {
    const h = S.helper(g, k);
    if (!h || S.dutyNo(g, k, d)) return 0;
    h.was = d === 'off' && h.duty !== 'off' && h.mood < 60 ? h.duty : null;
    h.duty = d;
    return 1;
  };
  S.REST = 78;
  /* nobody is doing a round for you */ S.alone = g => g.help.length > 0 && !S.on(g, 'am') && !S.on(g, 'pm');
  /* the daily round is yours. Nobody is put on it unless you ask, and then they only do what you have left */
  const ROUND = ['am', 'pm'];
  S.HELPAT = { am: 720, eyes: 585, stall: 615, sit: 780, garden: 830, desk: 900, pm: 1140 };
  S.join = (g, k) => {
    if (S.helper(g, k)) return;
    const h = { k, duty: 'off', xp: 0, mood: 86, day: g.day, home: 0 };
    g.help.push(h);
    if (!D.HELP[k].paid)
      for (const d of [...D.HELP[k].good].sort((a, b) => ROUND.includes(a) - ROUND.includes(b)))
        if (!S.dutyNo(g, k, d) && !g.help.some(x => x !== h && x.duty === d)) {
          h.duty = d;
          break;
        }
    out(g, 'join', { h: k });
  };
  S.on = (g, d) => g.help.filter(h => h.duty === d && h.home !== g.day).sort((a, b) => S.helpLv(b) - S.helpLv(a))[0];
  S.PAY = 18;
  S.helpDay = (g, at) => {
    for (const h of g.help) {
      if (h.duty === 'off' && h.was && h.mood >= S.REST && !S.dutyNo(g, h.k, h.was)) {
        h.duty = h.was;
        h.was = null;
        out(g, 'rested', { h: h.k });
      }
      if (h.duty === 'off') {
        h.mood = Math.min(100, h.mood + 28);
        continue;
      }
      if (h.mood < 18) {
        h.home = g.day;
        h.mood = Math.min(100, h.mood + 40);
        note(g, S.nm(h.k) + WORDS.life.isWornOutAnd);
        continue;
      }
      h.xp++;
      h.mood -= D.HELP[h.k].good.includes(h.duty) ? 6 : 10;
      if (h.mood < 34 && !h.warn) {
        h.warn = 1;
        out(g, 'tired', { h: h.k });
      }
      if (h.mood > 60) h.warn = 0;
      if (D.HELP[h.k].paid) S.pay(g, S.nm(h.k) + "'s wages", -S.PAY);
      const t = S.HELPAT[h.duty];
      if (t) at(t, 'help', { h: h.k, d: h.duty });
    }
  };
  S.helpDo = (g, e) => {
    const h = S.helper(g, e.h);
    if (!h || h.home === g.day) return;
    const lv = S.helpLv(h, e.d),
      v = D.DUTY[e.d].lv[lv],
      who = S.nm(h.k),
      say = (t, r) =>
        out(g, 'did', {
          h: h.k,
          d: e.d,
          t: t
            .replace(/\{h\}/g, who)
            .replace('{x}', (r && r.n) || '')
            .replace(/\{r\}/g, (r && r.name) || ''),
          id: r && r.id
        });
    if (e.d === 'am' || e.d === 'pm') {
      let n = 0,
        out1 = null;
      const med = D.HELP[h.k].good.includes('eyes'),
        skip = j => !med && ['care', 'care2', 'wound', 'wound2', 'nest'].includes(j);
      for (const p of g.pens) {
        if (p.id === 'ivy' || n >= v) continue;
        const l = S.jobs(g, p).filter(j => !skip(j) && (e.d === 'am' ? S.JOB[j].am : 1));
        if (!l.length) continue;
        let ok = 0;
        for (const j of l) {
          const r = S.use(g, p, j);
          if (r.ok) ok = 1;
          else if (r.need) out1 = r.need;
        }
        if (ok) {
          n++;
          out(g, 'pendone', { pen: p.id, h: h.k });
        }
      }
      if (n) say(D.HELPSAY[e.d][0].replace('{pens}', n + (n > 1 ? ' pens' : ' pen')));
      if (out1) note(g, who + WORDS.life.saysThereIsNo + out1 + ' left.');
    } else if (e.d === 'sit') {
      const r = g.rab.filter(r => !r.kits && !S.away(r) && r.hearts < 5).sort((a, b) => a.hearts - b.hearts)[0];
      if (r) {
        h.met = r.id;
        h.metDay = g.day;
        for (const x of both(g, r)) x.hearts = Math.min(5, x.hearts + v);
        say(D.HELPSAY.sit[g.day % D.HELPSAY.sit.length], r);
      }
    } else if (e.d === 'eyes') {
      for (const r of g.rab)
        if (r.sign && !r.sign.seen && !S.away(r) && !r.sign.tip && rnd(g) < v) {
          r.sign.tip = who;
          say(D.HELPSAY.eyes[0], r);
        }
    } else if (e.d === 'garden') {
      let s = 0;
      if (has(g, 'greensbed') && S.season(g.day) !== 3) {
        S.stock(g, 'greens', v * (has(g, 'beds') ? 1.6 : 1), 'grown');
        s = 1;
      }
      if ((g.muckpile || 0) >= 4) {
        g.muckpile -= 4;
        S.pay(g, WORDS.life.muckForTheAllotment, 2);
      }
      if (s && g.day % 3 === 0) say(D.HELPSAY.garden[0]);
    } else if (e.d === 'desk') {
      const n = Math.min(g.owe || 0, v);
      if (n) {
        g.owe -= n;
        S.deskCards(g, n);
        g.thanks += n;
        g.good = Math.min(6, g.good + 0.1 * n);
        if (g.thanks >= 10) S.trophy(g, 'thanks');
      }
      S.deskSells(g, lv ? 0 : 1);
    } else if (e.d === 'stall') {
      if (S.wd(g.day) === 5 && g.fundOpen && (g.made || []).length < D.MOST - 1 && g.cash > 60)
        say(WORDS.life.hMadeSomethingFor + D.MADE[S.craft(g, h.k)].t.toLowerCase());
      if (g.plan && g.plan.day === g.day && g.plan.k !== 'night' && !g.atStall) {
        S.goEvent(g);
        S.eventDone(g, v, h.k);
      }
      if (has(g, 'shop')) {
        const a = Math.round(3 + S.fans(g) * 0.06 + lv * 3);
        S.pay(g, WORDS.life.theRescueShop, a);
        g.raised += a;
        S.count(g, 'raised', a);
      }
    }
  };

  /* a word with a helper: it cheers them up once a day, and whoever sat with a rabbit may have found something out */
  S.canTell = (g, k) => {
    const h = S.helper(g, k);
    if (!h || h.duty !== 'sit' || h.metDay !== g.day || h.told === g.day || (g.day + h.xp) % (3 - S.helpLv(h)))
      return null;
    const r = S.rabbit(g, h.met);
    return r && !S.away(r) && FACT.some(k => !r.know[k] && (k !== 'mate' || !r.pair)) ? r : null;
  };
  S.helpTell = (g, k) => {
    const h = S.helper(g, k);
    if (!h) return null;
    if (h.hi !== g.day) {
      h.hi = g.day;
      h.mood = Math.min(100, h.mood + 3);
    }
    const r = S.canTell(g, k);
    if (!r) return null;
    h.told = g.day;
    r.know.t = 1;
    return S.learn(g, r);
  };

  /* ---------- people who give a little every month ---------- */
  S.spon = g => g.spon0 + g.rab.reduce((n, r) => n + (r.spon || 0), 0);
  S.SPON = 1.4;
  S.sponsor = (g, n, r) => {
    const a = S.spon(g);
    if (n > 0) {
      if (r) r.spon = (r.spon || 0) + n;
      else g.spon0 += n;
      out(g, 'spon', { n, id: r ? r.id : null, first: !a });
    } else {
      let m = Math.min(a, -n);
      const t = Math.min(m, g.spon0);
      g.spon0 -= t;
      m -= t;
      for (const x of g.rab) {
        const y = Math.min(m, x.spon || 0);
        x.spon = (x.spon || 0) - y;
        m -= y;
      }
    }
    if (S.spon(g) >= 40) S.trophy(g, 'forty');
  };

  /* ---------- Thump: Hutch Dave, and putting things right ---------- */
  S.daveDue = g =>
    g.ch >= 2 && g.day > g.chDay + (g.ch === 2 ? 1 : 0) && !g.beats.dave2 && g.dave < 3 && g.day - g.daveDay >= 2
      ? (g.daveQ ?? (g.daveQ = deal(g, 'dave', D.DAVE.length)))
      : -1;
  S.daveSay = (g, v) => {
    g.daveDay = g.day;
    g.daveQ = undefined;
    S.tick(g, 6);
    if (v === 2) {
      g.dave++;
      g.tips++;
      g.county += 1;
      trust(g, 0.04);
      g.S += 1;
      g.today.right++;
    } else if (v === 0) {
      trust(g, -0.12, WORDS.life.gaveTheWrongAdvice);
      g.today.wrong++;
    } else g.good = Math.max(0, g.good - 0.15);
    return g.dave;
  };
  S.mythDue = g => {
    if (g.ch < 2 || g.day - g.mythDay < 3 || S.daveDue(g) >= 0) return -1;
    if (g.mq === undefined || g.mq === null) {
      const l = D.MYTHS.map((m, i) => i).filter(i => !g.knows['m' + i]);
      if (!l.length) return -1;
      g.mq = pick(g, l);
    }
    return g.mq;
  };
  S.mythSay = (g, i) => {
    const q = g.mq,
      ok = D.MYTHOK[q] === i;
    g.mythDay = g.day;
    g.mq = null;
    S.tick(g, 6);
    if (ok) {
      g.knows['m' + q] = 1;
      g.tips++;
      g.county += 1.4;
      g.S += 1.6;
      S.petAdd(g, 4);
      trust(g, 0.04);
      g.today.right++;
    } else {
      trust(g, -0.12, WORDS.life.gaveTheWrongAdvice);
      g.today.wrong++;
    }
    return ok;
  };

  /* ---------- grants ---------- */
  const VAL = {
      raised: g => Math.round(g.raised),
      kept: g => g.stats.kept,
      thanks: g => g.thanks,
      homes: g => g.homes,
      pairs: g => g.tally.pairs || 0,
      helpers: g => g.help.length,
      recovered: g => g.tally.healed || 0,
      foster: g => g.foster.length,
      tips: g => g.tips,
      talks: g => g.talks
    },
    GOAL = {
      raised: 180,
      kept: 2,
      thanks: 3,
      homes: 6,
      pairs: 1,
      helpers: 3,
      recovered: 2,
      foster: 2,
      tips: 3,
      talks: 2
    };
  S.VAL = VAL;
  S.grantNow = g =>
    g.ch < 5 && g.fundOpen && !g.grants[g.ch] && g.day - g.chDay >= (g.ch < 2 ? 9 : 5) ? D.GRANTS[g.ch] : null;
  S.grantFacts = g => {
    if (g.gf && g.gf.ch === g.ch) return g.gf.l;
    const G = D.GRANTS[g.ch],
      w = G.want.filter(k => VAL[k](g) > 0),
      o = Object.keys(VAL).filter(k => !G.want.includes(k) && VAL[k](g) > 0),
      l = w.map(k => ({ k }));
    while (l.length < 5 && o.length) l.push({ k: o.splice((rnd(g) * o.length) | 0, 1)[0] });
    let i = (rnd(g) * D.FLUFF.length) | 0;
    while (l.length < 6) l.push({ f: i++ % D.FLUFF.length });
    for (const x of l) x.v = x.k ? VAL[x.k](g) : 0;
    for (let j = l.length; j-- > 1;) {
      const q = (rnd(g) * (j + 1)) | 0;
      [l[j], l[q]] = [l[q], l[j]];
    }
    g.gf = { ch: g.ch, l };
    return l;
  };
  S.factText = x => (x.k ? ((x.v === 1 && D.FACTS[x.k][1]) || D.FACTS[x.k][0]).replace('{x}', x.v) : D.FLUFF[x.f]);
  S.factGood = (g, x) => !!x.k && D.GRANTS[g.gf.ch].want.includes(x.k);
  S.grantDo = (g, picks) => {
    const G = D.GRANTS[g.ch],
      n = picks.reduce((a, x) => a + (S.factGood(g, x) ? (x.v >= GOAL[x.k] ? 1 : 0.6) : 0), 0),
      a = Math.round((G.amt * (n >= 2.5 ? 1 : n >= 1.6 ? 0.7 : n >= 0.6 ? 0.3 : 0)) / 5) * 5;
    g.grants[g.ch] = g.day;
    g.tally.grants = (g.tally.grants || 0) + a;
    S.tick(g, 35);
    if (a) g.money.push({ day: g.day + 3, n: G.n, a });
    return { a, n, full: a === G.amt };
  };

  /* ---------- the Fourteen, and a neutering morning ---------- */
  S.bigNo = g => (!g.big || !g.big.left ? WORDS.life.everybodyIsOut : g.min > 1020 ? WORDS.life.tooLateToday : '');
  S.bigFetch = (g, where) => {
    const f = where[0] === 'F' && S.fosterOf(g, where),
      T = Object.keys(D.TRAITS),
      mk = i =>
        S.make(g, {
          big: i,
          from: WORDS.life.oneOfTheFourteen,
          trait:
            f && f.lim === 'calm'
              ? pick(
                  g,
                  T.filter(t => D.TRAITS[t].kind === 'calm')
                )
              : pick(g, T),
          ill: i === 1 && !f && rnd(g) < 0.34 ? pick(g, ['thin', 'coat', 'fear']) : null,
          hearts: 1,
          well: 50,
          jabs: g.big.done ? 1 : 0,
          neut: g.big.done ? 1 : 0
        }),
      l = [mk(1), mk(2)];
    g.big.left--;
    g.big.out = (g.big.out || 0) + 1;
    if (f) {
      for (const r of l) {
        r.pen = f.id;
        g.rab.push(r);
      }
      l[0].pair = l[1].id;
      l[1].pair = l[0].id;
    }
    S.tick(g, has(g, 'van') ? 35 : 65);
    you(g, -4);
    if (!f) {
      S.arrive(g, l, where);
    } else out(g, 'fostered', { id: l[0].id, f: f.id, big: 1 });
    trust(g, 0.06, WORDS.life.twoMoreAreOut);
    if (!g.big.left) S.bigEnd(g, 0);
    return l;
  };
  S.bigEnd = (g, left) => {
    const b = g.big;
    b.over = g.day;
    b.lost = left;
    b.left = 0;
    g.beats.bigdone = g.day;
    if (left) {
      trust(g, -0.06 * left, WORDS.life.otherRescuesHadTo);
      g.fav = 0;
    } else {
      S.trophy(g, 'fourteen');
      trust(g, 0.3, WORDS.life.allFourteenOutIn);
      g.S += 9;
      g.money.push({ day: g.day + 2, n: WORDS.life.fromTheManWith, a: 120 });
    }
    out(g, 'bigend', { left });
  };
  S.mornFor = g => g.rab.filter(r => (!r.jabs || !r.neut) && !r.ill && !r.kits);
  S.mornN = g => S.mornFor(g).length + (g.big && !g.big.done ? g.big.left * 2 : 0);
  S.mornCost = g => Math.max(3, S.mornN(g)) * 45;
  S.mornNo = g =>
    !g.beats.morn
      ? 'Chapter 3'
      : g.morn
        ? WORDS.life.bookedFor + S.dayName(g.morn.day)
        : g.mornDay && g.day - g.mornDay < 14
          ? WORDS.life.theVetCanCome + S.days(14 - g.day + g.mornDay)
          : S.mornN(g) < 3
            ? WORDS.life.needsAtLeast3
            : g.help.length < 2
              ? WORDS.life.needs2Helpers
              : g.cash < S.mornCost(g)
                ? WORDS.sim.costsPounds + S.mornCost(g)
                : '';
  S.mornBook = g => {
    let d = g.day + 2;
    while (S.wd(d) === 6 || (g.plan && g.plan.day === d)) d++;
    const c = S.mornCost(g);
    S.pay(g, WORDS.life.neuteringMorning, -c);
    g.morn = { day: d, c, n: S.mornN(g) };
    S.vowMet(g, 'morning');
    S.tick(g, 12);
    return g.morn;
  };
  S.mornMoments = g => {
    const l = [];
    while (l.length < 4) {
      const m = D.MORN[deal(g, 'morn', D.MORN.length)];
      if (!l.some(x => x.d === m[0]))
        l.push({ d: m[0], w: m[3], a: S.shuffle(g, { a: m[1].map((t, i) => [t, i === m[2] ? 1 : 0]) }).a });
    }
    return l;
  };
  S.canMorn = g => g.morn && g.morn.day === g.day && g.min >= 480 && g.min <= 690;
  S.mornDo = (g, right, by) => {
    const l = S.mornFor(g);
    for (const r of l) {
      r.jabs = r.neut = 1;
      r.rest = right >= 3 ? 1 : 2;
      r.vet = g.day;
      well(r, 4 - (4 - right) * 3);
      const p = S.pen(g, r.pen);
      if (p) p.j.wound = 1;
    }
    if (g.big && g.big.left) g.big.done = 1;
    g.morn = null;
    g.mornDay = g.day;
    g.county += 7;
    g.S += 3 + right;
    trust(g, 0.05 + right * 0.03, WORDS.life.aNeuteringMorning);
    S.vetXp(g, 5);
    S.count(g, 'mornings');
    g.today.right++;
    if (!by) {
      you(g, -12);
      S.jump(g, 790);
    }
    return { n: l.length, right, out: g.big && g.big.left ? g.big.left * 2 : 0 };
  };

  /* ---------- the pet shop, the county, and the map ---------- */
  S.planNo = (g, k) => {
    const e = D.EVENTS[k];
    return g.ch < (e.ch || 1)
      ? 'Chapter ' + e.ch
      : (e.need && !g.beats[e.need]) || (k === 'night' && g.help.length < 2)
        ? e.lock
        : '';
  };
  S.petAdd = (g, n) => {
    if (g.beats.pet1 && !g.beats.pet3 && n) g.shopAsk = clamp(g.shopAsk + n, 0, 100);
  };
  S.mapSteps = g => (g.map ? D.PLACES.reduce((n, p) => n + g.map.v[p.id][0] + g.map.v[p.id][1], 0) : 0);
  S.placeQuiet = (g, p) => g.map.v[p.id][0] && g.map.v[p.id][1];
  S.quietness = g => (g.map ? Math.min(0.94, (S.mapSteps(g) / 12) * 0.94) : Math.min(0.4, g.county / 190));
  S.maxFav = g => 3 + perk(g, 'fav');
  /* the six places on the map today. After the story there are other maps */
  S.places = g => {
    const R = D.REGIONS[g.region || 0];
    return R.p ? D.PLACES.map(p => ({ ...p, n: R.p[p.id][0], say: R.p[p.id][1], need: R.p[p.id][2] })) : D.PLACES;
  };
  /* what it still costs to make a place quiet */
  S.placeLeft = (g, p) => p.need.reduce((a, k, i) => a + (g.map.v[p.id][i] ? 0 : S.projCost(g, k)), 0);
  S.projCost = (g, k) => Math.round((D.PROJ[k].cost * (1 + 0.7 * ((g.lap || 1) - 1))) / 5) * 5 || D.PROJ[k].cost;
  S.hard = g => 1 + 0.16 * ((g.lap || 1) - 1);
  S.nextRegion = g => D.REGIONS[1 + (((g.lap || 1) - 1) % (D.REGIONS.length - 1))];
  S.canLap = g => !!g.won && !g.lapOn && !g.perkOpts;
  S.lapStart = g => {
    if (!S.canLap(g)) return;
    g.region = 1 + ((g.lap - 1) % (D.REGIONS.length - 1));
    g.lap++;
    g.lapOn = g.day;
    for (const k in g.map.v) g.map.v[k] = [0, 0];
    g.fav = Math.min(S.maxFav(g), g.fav + 1);
    out(g, 'lap', { n: D.REGIONS[g.region].n });
  };
  S.takePerk = (g, k) => {
    g.perks[k] = perk(g, k) + 1;
    g.perkOpts = null;
    if (k === 'spon') S.sponsor(g, 12);
  };
  S.mapStart = g => {
    g.map = { v: {}, day: 0, n: 0, head: Math.min(5, Math.floor(g.county / 14)) };
    for (const p of D.PLACES) g.map.v[p.id] = [0, 0];
    const l = D.PLACES.map(p => p.id);
    for (let i = 0; i < g.map.head; i++) g.map.v[l.splice((rnd(g) * l.length) | 0, 1)[0]][0] = 1;
  };
  S.projNo = (g, k, h) => {
    const P = D.PROJ[k],
      x = h && S.helper(g, h),
      c = S.projCost(g, k);
    return g.cash < c
      ? WORDS.sim.costsPounds + c
      : g.map.day === g.day && g.map.n >= 2
        ? WORDS.life.twoADayIs
        : h
          ? x.home === g.day
            ? WORDS.life.isAtHomeToday
            : x.trip === g.day
              ? WORDS.life.hasBeenOutToday
              : x.mood < 25
                ? WORDS.life.isTooTired
                : ''
          : g.min + P.min > 1200
            ? WORDS.life.notEnoughOfThe
            : g.you < 15
              ? WORDS.life.youAreTooTired
              : '';
  };
  S.proj = (g, id, k, h) => {
    const P = D.PROJ[k],
      p = S.places(g).find(x => x.id === id),
      v = g.map.v[id],
      i = p.need.findIndex((n, j) => n === k && !v[j]);
    if (g.map.day !== g.day) {
      g.map.day = g.day;
      g.map.n = 0;
    }
    g.map.n++;
    S.pay(g, WORDS.life.helpingOtherPlaces, -S.projCost(g, k));
    if (h) {
      const x = S.helper(g, h);
      x.trip = g.day;
      x.mood -= 13;
      S.tick(g, 8);
    } else {
      S.tick(g, P.min);
      you(g, -9);
    }
    if (k === 'talk') g.talks++;
    if (i >= 0) {
      v[i] = 1;
      if (S.placeQuiet(g, p)) S.vowMet(g, 'place', id);
      g.county += 3;
      g.S += 2;
      trust(g, 0.05);
      g.today.right++;
    } else g.today.wrong++;
    return { ok: i >= 0, quiet: !!S.placeQuiet(g, p), say: i >= 0 ? P.ok : WORDS.life.itWentWellIt };
  };
  S.win = g => {
    if (g.won) {
      if (!g.lapOn) return;
      g.lapOn = 0;
      g.quietRun = 0;
      g.S += 15;
      trust(g, 0.3, D.REGIONS[g.region].n + WORDS.life.isQuiet);
      const l = Object.keys(D.PERKS).filter(k => perk(g, k) < 3),
        o = [];
      while (o.length < 3 && l.length) o.push(l.splice((rnd(g) * l.length) | 0, 1)[0]);
      g.perkOpts = o.length ? o : null;
      S.count(g, 'laps');
      g.force.push({ id: 'next', day: g.day + 4, r: null });
      out(g, 'lapwin', { n: D.REGIONS[g.region].n, t: D.REGIONS[g.region].done });
      return;
    }
    g.won = g.day;
    g.force.push({ id: 'next', day: g.day + 4, r: null });
    g.passed = 5;
    S.trophy(g, 'phone');
    trust(g, 0.3, WORDS.life.thePhoneDidNot);
    g.quietRun = 0;
    out(g, 'win', {});
  };

  /* ---------- things that happen for a reason ---------- */
  S.isTwist = id => D.TWISTS.some(t => t.id === id);
  S.beatOf = id => D.BEATS.find(b => b.id === id) || D.TWISTS.find(b => b.id === id);
  S.twistFor = g => {
    if (g.day < 6 || g.day - g.twDay < (g.ch < 2 ? 4 : 2) || rnd(g) < 0.18) return null;
    const l = [];
    for (const t of D.TWISTS) {
      if (
        t.forced ||
        (t.ch || 1) > g.ch ||
        (g.tw[t.id] && (!t.gap || g.day - g.tw[t.id] < t.gap)) ||
        (t.c && !t.c(g, S))
      )
        continue;
      const r = t.r ? t.r(g, S) : null;
      if (t.r && !r) continue;
      for (let i = g.tw[t.id] ? 1 : 3; i--;) l.push([t, r]);
    }
    if (!l.length) return null;
    const [t, r] = pick(g, l);
    g.twDay = g.day;
    g.twr = r ? r.id : null;
    return t;
  };
  /* why a choice cannot be made. If nothing else is possible, you may always go into debt */
  S.optNo = (g, b, i, deep) => {
    const f = b.opts[i][2];
    if (!f || typeof f !== 'object') return '';
    if (f.fav < 0 && g.fav < -f.fav) return WORDS.life.youHaveNoFavours;
    if (f.arr && S.newNo(g)) return S.newNo(g);
    if (f.needHelp && !g.help.some(h => h.home !== g.day)) return WORDS.life.nobodyIsFreeTo;
    if (f.fete && g.plan) return WORDS.life.youHaveSomethingPlanned;
    if (f.cash < 0 && g.cash + f.cash < 0)
      return deep || b.opts.some((o, j) => j !== i && !S.optNo(g, b, j, 1)) ? WORDS.life.youDoNotHave + -f.cash : '';
    return '';
  };
  S.fx = (g, f, r, b) => {
    const why = b ? b.title.replace('{n}', r ? r.name : '') : '',
      all = g.rab.filter(x => !S.away(x));
    if (f.cash) {
      S.pay(g, f.cash < 0 ? WORDS.life.oneOffCosts : WORDS.life.oneOffGifts, f.cash);
      if (f.cash > 0 && !f.lose) {
        g.raised += f.cash;
        S.count(g, 'raised', f.cash);
      }
    }
    if (f.money) {
      g.money.push({ day: g.day + 2, n: WORDS.life.oneOffGifts, a: f.money });
      g.raised += f.money;
      S.count(g, 'raised', f.money);
    }
    if (f.trust) trust(g, f.trust, why);
    if (f.S) g.S = clamp(g.S + f.S, 5, 9999);
    if (f.good) g.good = clamp(g.good + f.good, 0, 6);
    if (f.you) you(g, f.you);
    if (f.county) g.county += f.county;
    if (f.shop) S.petAdd(g, f.shop);
    if (f.fav) g.fav = clamp(g.fav + f.fav, 0, S.maxFav(g));
    if (f.lap) S.lapStart(g);
    if (f.vetxp) S.vetXp(g, f.vetxp);
    if (f.pem) g.pem += f.pem;
    if (f.well) for (const x of [g.ivy, ...all]) well(x, f.well);
    if (f.hearts) for (const x of all) x.hearts = clamp(x.hearts + f.hearts, 0, 5);
    if (f.mood) for (const h of g.help) h.mood = clamp(h.mood + f.mood, 5, 100);
    for (const k of ['hay', 'greens', 'pellets', 'litter'])
      if (f[k])
        S.stock(
          g,
          k,
          f[k],
          f[k] > 0 ? 'gift' : 'used',
          f[k] > 0 && b && b.who && D.PEOPLE[b.who] ? S.nm(b.who) : undefined
        );
    if (f.flag) g.flags[f.flag] = 1;
    if (f.talk) {
      g.talks++;
    }
    if (f.spon) S.sponsor(g, f.spon);
    if (f.calls) g.xcalls += f.calls;
    if (f.pause) g.pause = g.day + f.pause;
    if (f.fete) {
      const d = g.day + ((7 - S.wd(g.day)) % 7);
      g.plan = { k: 'boot', day: d, why: 'vet', fete: 1 };
    }
    if (r) {
      if (f.rh) r.hearts = clamp(r.hearts + f.rh, 0, 5);
      if (f.rw) well(r, f.rw);
      if (f.push) r.push = 1;
      if (f.illr) {
        S.sicken(g, r, f.illr);
        r.ill.vet = g.day;
      }
      if (f.sickr) S.sicken(g, r, f.sickr);
      if (f.lose) {
        S.bondOf(g, r.id) && S.bondStop(g, S.bondOf(g, r.id));
        const p = S.pen(g, r.pen);
        if (p) p.j = {};
        g.rab = g.rab.filter(x => x !== r);
        const ap = r.away && g.apps.find(a => a.id === r.away);
        if (ap) S.appFree(g, ap);
        r.pen = null;
        r.away = 0;
        if (f.keep) g.lost = r;
        out(g, 'lost', { n: r.name });
      }
    }
    if (f.arrLost && g.lost) {
      const x = g.lost;
      g.lost = null;
      x.sign = null;
      x.sat = 0;
      S.sicken(g, x, 'fear');
      x.well = 40;
      x.push = 0;
      if (!S.arrive(g, [x])) {
        g.rab.push(x);
        x.pen = S.spare(g).id;
      }
    }
    if (f.arr) {
      const a = f.arr,
        l = [S.make(g, a)];
      if (a.pair) l.push(S.make(g, { ...a, trait: a.trait2, ill: null }));
      S.newcomer(g, l);
    }
    if (f.join) S.join(g, f.join);
    if (f.foster) S.addFoster(g, f.n, f.foster);
    if (f.vetAt) {
      g.vet.at = f.vetAt;
      g.vet.day = g.day;
    }
    if (f.big) g.big = { left: 7, by: g.day + 16, day: g.day };
    if (f.map) S.mapStart(g);
    if (f.run) {
      if (has(g, 'run') < 4) g.build.push({ k: 'run', day: g.day + 1, free: 1 });
      else {
        S.stock(g, 'hay', Math.max(0, S.room(g, 'hay') - g.sup.hay), 'gift');
        g.S += 5;
      }
    }
    if (f.tro) S.trophy(g, f.tro);
    if (f.later) g.force.push({ id: f.later[0], day: S.dueOn(g, f.later[1]), r: r ? r.id : null });
    if (f.min) S.tick(g, f.min);
  };

  /* ---------- every morning, and every night ---------- */
  S.bills = g => {
    if (g.ch < 2) return Math.round(3 * S.way(g).bill * 10) / 10;
    const n = g.pens.filter(p => p.id !== 'ivy' && S.inPen(g, p).length).length,
      h = g.help.filter(x => x.duty !== 'off' && !D.HELP[x.k].paid).length;
    return Math.max(
      1,
      Math.round(
        S.hard(g) *
          S.way(g).bill *
          (3 +
            n * 0.9 +
            h * 0.8 +
            g.foster.length * 0.8 +
            (S.season(g.day) === 3 ? 2 : 0) +
            (has(g, 'van') ? 1.5 : 0) +
            S.specs(g) * 2 +
            (has(g, 'shop') ? 1.5 : 0) -
            (has(g, 'solar') ? 4 : 0)) *
          10
      ) / 10
    );
  };
  S.orderFor = (g, k) => {
    const n =
      g.pens.reduce((s, p) => s + (k === 'litter' ? S.mess(g, p) : S.eats(g, p)), 0) *
      (k === 'greens' ? Math.max(0.05, 1 - S.garden(g)) : 1);
    return Math.max(
      1,
      Math.min(Math.ceil((n * 6) / D.SUP[k].lasts), Math.floor((S.room(g, k) * 1.2 - g.sup[k]) / D.SUP[k].lasts))
    );
  };
  S.dayLife = (g, at) => {
    const d = g.day;
    if (g.vet.tab && d >= g.vet.by) {
      const a = S.payTab(g);
      note(g, WORDS.life.youPaidTheVet + a + WORDS.life.youOwed);
    }
    if (S.wd(d) === 0 && d > 1) g.fav = Math.min(S.maxFav(g), g.fav + 1 + perk(g, 'fav'));
    if (S.vetLv(g) >= 4 && S.wd(d) === 1) at(660, 'nurse');
    S.helpDay(g, at);
    if (S.canLap(g) && !g.force.some(f => f.id === 'next') && d - (g.tw.next || g.won) >= 9)
      g.force.push({ id: 'next', day: d, r: null });
    if (S.wd(d) === 0 && d > 7) g.aimOpts = S.aims(g);
    g.atStall = 0;
    for (const e of g.list.filter(e => e.by <= d)) {
      S.listDrop(g, e);
      g.later.push({ day: d, c: { ...e.c, hold: 0, due: 1, gate: 0 } });
    }
    if (g.big && g.big.left && d > g.big.by) S.bigEnd(g, g.big.left);
    if (g.morn && g.morn.day < d) g.morn = null;
    if (g.big && g.big.left && [7, 3, 1].includes(g.big.by - d))
      note(
        g,
        WORDS.life.theHouseIsSold +
          (g.big.by - d) +
          (g.big.by - d > 1 ? ' days. ' : ' day. ') +
          g.big.left +
          (g.big.left > 1 ? WORDS.life.pairsAre : WORDS.life.pairIs) +
          WORDS.life.stillThere
      );
    if (g.won && !g.lapOn && d - g.won > 6 && (d - g.won) % 11 === 0) {
      const l = S.places(g).filter(p => g.map.v[p.id][0] || g.map.v[p.id][1]);
      if (l.length) {
        const p = pick(g, l),
          v = g.map.v[p.id];
        v[v[1] ? 1 : 0] = 0;
        note(g, cap(pick(g, D.NOISE).replace('{p}', p.n.replace(/^The/, 'the'))));
      }
    }
  };
  const NEAR = { A: ['C'], C: ['A'], B: ['D'], D: ['B'], E: ['X'], X: ['E'] };
  S.nightLife = g => {
    const T = g.today;
    for (const r of g.rab) {
      if (S.away(r)) {
        well(r, 3);
        r.hearts = Math.min(3.6, r.hearts + (r.hearts < 0.8 ? 0.1 : 0.16));
        if (r.ill) S.heal(g, r, S.illRate(g, r));
        continue;
      }
      const home = g.day - r.in;
      /* what kind of rabbit they are changes what they need */
      if (r.know.t) {
        const fun = r.played === g.day;
        if (r.trait === 'digger' && !has(g, 'comfort') && home > 1 && !fun && r.toy !== 'mat') well(r, -2);
        if (r.trait === 'thinker' && g.day - (r.sat || r.day) >= 2 && !fun && !r.toy) well(r, -3);
        if ((r.trait === 'zoomy' || r.trait === 'digger') && S.isQuar(r.pen) && home > 4 && !fun) well(r, -4);
        if (r.trait === 'shy' && S.isQuar(r.pen)) r.hearts = Math.min(5, r.hearts + 0.05);
      }
      if (g.guard === r.id && g.ivy.lv >= 5)
        r.hearts = Math.min(5, r.hearts + (r.trait === 'shy' || (r.ill && r.ill.k === 'fear') ? 0.24 : 0.15));
    }
    const x = S.pen(g, 'X');
    if (x && x.spare && S.inPen(g, x).length) {
      x.nights = (x.nights || 0) + 1;
      for (const r of S.inPen(g, x)) well(r, -6);
      trust(g, -0.04 * Math.min(3, x.nights), WORDS.life.somebodySleptInThe);
    } else if (x) x.nights = 0;
    /* some things pass through the mesh to the next pen */
    for (const r of g.rab.slice())
      if (r.sign && ['ears', 'chest'].includes(r.sign.k) && r.sign.d >= 2 && NEAR[r.pen])
        for (const id of NEAR[r.pen])
          for (const o of g.rab.filter(o => o.pen === id && !o.q && !o.sign && !o.ill))
            if (rnd(g) < 0.45) {
              o.sign = { k: r.sign.k, d: 0, by: r.name };
              out(g, 'spread', { a: r.name, b: o.name });
            }
    for (const b of g.bonds.slice()) if (!S.rabbit(g, b.a) || !S.rabbit(g, b.b)) S.bondStop(g, b);
    if (g.ch > 1 && S.wd(g.day) === 0) {
      const n = S.spon(g);
      if (n) S.pay(g, WORDS.life.monthlySponsors, Math.round(n * S.SPON));
      if (g.trust < 1.8 && n) {
        S.sponsor(g, -Math.ceil(n * 0.15));
        note(g, WORDS.life.someSponsorsHaveStopped);
      }
    }
    if (g.won && g.day > g.won) {
      g.quietRun = T.rang ? 0 : (g.quietRun || 0) + 1;
      g.bestQuiet = Math.max(g.bestQuiet || 0, g.quietRun);
    }
    if (g.beats.pet1 && !g.beats.pet3 && g.trust >= 3.5) S.petAdd(g, 1);
  };

  /* ---------- looking ahead: what is coming, what is close ---------- */
  S.ahead = g => {
    const l = [],
      d = g.day;
    for (const e of g.list)
      if (e.by === d) l.push([S.short(e.c) + ': cannot wait any longer', WORDS.life.makeRoomOrAsk]);
    if (g.vet.tab && g.vet.by - d <= 2)
      l.push([WORDS.life.theVetNeedsPounds + g.vet.tab + (g.vet.by === d ? '' : ' by ' + S.dayName(g.vet.by)), '']);
    if (g.morn && g.morn.day === d) l.push([WORDS.life.theNeuteringMorning, WORDS.life.startBy1100]);
    if (S.weather(g, d).k !== 'hot' && S.weather(g, d + 1).k === 'hot')
      l.push([WORDS.life.veryHotWeatherThe, WORDS.life.shadeTheRuns]);
    if (g.big && g.big.left && g.big.by - d <= 4)
      l.push([WORDS.life.theHouseIsSoldOn + S.dayName(g.big.by), g.big.left + WORDS.life.pairsLeft]);
    return l;
  };
  S.close = g => {
    const l = [],
      add = (s, pic, t, a, n) => l.push({ s, pic, t, a, n });
    for (const r of g.rab) {
      if (r.away || S.away(r)) continue;
      if (r.ill && r.ill.vet && S.illDays(g, r) <= 2)
        add(8, 'star', r.name + WORDS.life.shouldBeBetter + (S.illDays(g, r) < 2 ? 'tomorrow' : WORDS.life.in2Days));
      else if (r.jabs && r.neut && !r.ill && !r.rest && r.hearts < 3 && r.hearts > 1.9)
        add(9 - (3 - r.hearts) * 3, 'heart3', r.name + WORDS.life.needsALittleMore, r.hearts, 3);
      if (r.tale < 3 && r.hearts < TH[r.tale] && TH[r.tale] - r.hearts < 0.7)
        add(7.5, 'talk', r.name + WORDS.life.hasMoreToTell);
    }
    for (const b of g.bonds) {
      const x = S.rabbit(g, b.a),
        y = S.rabbit(g, b.b);
      if (x && y && b.need - b.n <= 1.05 && b.day)
        add(
          9.5,
          'heart4',
          WORDS.life.oneMoreGoodMeeting + x.name + ' and ' + y.name + WORDS.life.areFriends,
          b.n,
          b.need
        );
    }
    if (g.aim && !g.aim.done && g.aim.x - g.aim.have <= Math.max(1, g.aim.x * 0.25) && S.wd(g.day) < 6)
      add(8.5, 'star', S.aimText(g.aim), g.aim.have, g.aim.x);
    const want =
      g.promise && !g.promise.met && D.SHOP[g.promise.why]
        ? g.promise.why
        : g.save && S.couldBuild(g, g.save)
          ? g.save
          : Object.keys(D.SHOP)
              .filter(k => {
                if (D.SHOP[k].lux) return 0;
                const n = S.canBuy({ ...g, cash: 1e6 }, k);
                const c = S.shopPrice(g, k);
                return !n && c > g.cash && c - g.cash < 110 && c >= 60;
              })
              .sort(
                (a, b) =>
                  (D.SHOP[b].goal || D.SHOP[b].spec || 0) - (D.SHOP[a].goal || D.SHOP[a].spec || 0) ||
                  D.SHOP[b].price - D.SHOP[a].price
              )[0];
    if (want && S.shopPrice(g, want) > g.cash && g.cash > 0)
      add(
        7,
        'coin',
        '£' +
          Math.ceil(S.shopPrice(g, want) - g.cash) +
          WORDS.life.moreBuys +
          (D.WHY[want] || D.SHOP[want].n).replace(/^(The|A) /, m => m.toLowerCase()),
        g.cash,
        S.shopPrice(g, want)
      );
    const G = S.goals(g),
      miss = G.filter(x => !x.ok);
    for (const x of miss)
      if (x.n > 1 && x.n <= 100 && x.have / x.n >= 0.7 && !x.last)
        add(6 + (x.have / x.n) * 3, 'trophy', x.t, x.have, x.n);
    if (miss.length === 1 && miss[0].last && g.ch < 5 && !g.won)
      add(10, 'trophy', g.visit ? WORDS.life.theVetIsOn : WORDS.life.youCanAskFor);
    const nx = D.IVYXP[g.ivy.lv + 1];
    if (nx && nx - g.ivy.xp <= 3 && g.ivy.lv) add(8, 'paw', WORDS.life.ivySatCloserToday);
    if (g.ch > 1 && S.vetLv(g) < 5 && VX[S.vetLv(g) + 1] - g.vet.xp <= 2) add(5, 'star', WORDS.life.theVetIsStarting);
    return l.sort((a, b) => b.s - a.s).slice(0, 3);
  };
  /* things worth a look, added to the short list in the corner. u: 2 = now, 1 = today, 0 = when you like */
  S.todoLife = (g, add) => {
    const v = g.rab.find(r => r.ill && !r.ill.vet && !S.away(r));
    if (v) add(v.name + WORDS.life.needsTheVetToday + S.vetCost(g, v), v.pen, 2);
    if (S.canMorn(g)) add(WORDS.life.theVetIsHere, 'gate', 2);
    const cr = g.rab.find(r => r.pen === 'X');
    if (cr && S.freePens(g).length) add('Move ' + cr.name + WORDS.life.outOfTheSpare, 'X', 2);
    const e = g.list.slice().sort((a, b) => a.by - b.by)[0];
    if (e && S.newPen(g)) add(WORDS.life.aPenIsFree, 'computer', e.by - g.day < 2 ? 2 : 1);
    const b = g.bonds.find(b => !S.bondCan(g, b));
    if (b)
      add(S.rabbit(g, b.a).name + ' and ' + S.rabbit(g, b.b).name + WORDS.life.canMeetAgain, S.rabbit(g, b.a).pen, 0);
    if (S.daveDue(g) >= 0) add(WORDS.life.hutchDaveHasPosted, 'computer', 0);
    if (S.grantNow(g)) add(WORDS.life.aGrantYouCan, 'computer', 0);
    {
      const s = S.spOn(g);
      if (s) add(D.DAYS[s.k].line, 'special', 0);
      if (g.toolAt) add(WORDS.life.somethingIsByThe, 'tool', 0);
    }
    if (g.big && g.big.left && (S.freePens(g).length || g.foster.some(f => !S.fosterFull(g, f))))
      add(WORDS.life.fetchTwoOfThe, 'computer', g.big.by - g.day < 5 ? 2 : 1);
    const h = g.help.find(h => h.duty !== 'off' && h.mood < 30 && h.home !== g.day);
    if (h) add(S.nm(h.k) + WORDS.life.isGettingTired, 'computer', 0);
    if (g.you < 24 && S.alone(g) && S.left(g)) add(WORDS.life.youAreWornOut, 'computer', 2);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') {
  require('./stock.js');
  require('./price.js');
  require('./make.js');
  require('./land.js');
  require('./ivy.js');
  require('./little.js');
  require('./hers.js');
  require('./moments.js');
  require('./days.js');
  require('./talk.js');
  require('./folk.js');
  require('./calls.js');
  require('./visits.js');
  require('./plots.js');
  require('./you.js');
  require('./newcomers.js');
  require('./book.js');
  require('./asking.js');
  require('./post.js');
  require('./gate.js');
  module.exports = globalThis.Sim;
}
