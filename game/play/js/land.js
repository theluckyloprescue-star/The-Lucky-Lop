/* The Lucky Lop: more land, the buildings on it, and what you can do in each.
   Every building has one set place, one price and one gentle thing to do. None of them is a daily job, and none is needed to finish the story.
   The luxuries at the end give no advantage at all. They are only lovely */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { has, out, trust, you, well, deal } = S.k,
    { hash } = S,
    { min, max, round } = Math,
    clamp = (v, a, b) => max(a, min(b, v));
  /* -1 still overgrown, 0 and 1 being cleared, 2 open */
  S.landStage = (g, id) => (g.land[id] === undefined ? -1 : clamp(g.day - g.land[id], 0, 2));
  S.hasLand = (g, id) => S.landStage(g, id) === 2;
  S.landNo = (g, id) => {
    const n = S.landStage(g, id);
    return n === 2 ? '' : n < 0 ? D.LAND[id].by : WORDS.land.stillBeingCleared;
  };
  S.openLand = (g, id) => {
    if (g.land[id] !== undefined) return;
    g.land[id] = g.day;
    out(g, 'land', { id });
  };

  /* ---------- what can be built ---------- */
  const U = D.SHOP;
  D.AISLES.push('Places', 'Luxuries');

  /* a sign stands where something could go. Two at the most, and what you are saving for comes first */
  D.SITES = [
    'hut',
    'play',
    'field',
    'shop',
    'workshop',
    'cottage',
    'spec',
    'glass',
    'tea',
    'garden',
    'summer',
    'winter',
    'band',
    'farm'
  ];
  S.SPEC = ['care', 'barn', 'class'];
  const could = (g, k) =>
    !S.canBuy(
      { ...g, cash: 1e7, build: g.build.filter(b => b.k === k), q: g.q.filter(e => e.k !== 'built' || e.b === k) },
      k
    );
  S.couldBuild = could;
  S.specLeft = g => S.SPEC.filter(k => could(g, k));
  S.signs = g => {
    const l = D.SITES.filter(k => (k === 'spec' ? S.specLeft(g).length : could(g, k))),
      s = g.save && (S.SPEC.includes(g.save) ? 'spec' : g.save);
    l.sort((a, b) => (b === s) - (a === s));
    return l.slice(0, 2);
  };
  /* where each special building stands: the first one in the yard, the others in the meadow */
  S.specAt = (g, k) => {
    const l = (g.specs = g.specs || S.SPEC.filter(x => has(g, x)));
    return l.indexOf(k);
  };
  const inst = S.install;
  S.install = (g, k) => {
    const was = has(g, k);
    if (S.SPEC.includes(k) && !was) {
      S.specAt(g, k);
      g.specs.push(k);
    }
    inst(g, k);
    if (k === 'field') S.openLand(g, 'field');
    if (U[k].days > 1 && k !== 'field') {
      g.ribbon = g.ribbon || {};
      g.ribbon[k] = g.day;
    }
  };
  /* how far along: 0 agreed, 1 pegs and string, 2 a frame */
  S.building = g =>
    g.build.filter(b => U[b.k].days > 1).map(b => ({ k: b.k, at: clamp(g.day - (b.at ?? g.day), 0, 2), day: b.day }));
  const nx = S.next;
  S.next = g => {
    nx(g);
    if (g.ch >= 2) S.openLand(g, 'meadow');
  };
  S.landDay = g => {
    if (g.won && g.land.orchard === undefined) S.openLand(g, 'orchard');
  };
  const SPOT = {
      bossy: 'look',
      digger: 'dig',
      shy: 'tube',
      clumsy: 'sun',
      greedy: 'dig',
      cuddly: 'sun',
      zoomy: 'tube',
      thinker: 'look',
      messy: 'dig',
      chatty: 'look'
    },
    SK = Object.keys(D.SPOTS);
  S.spotOf = r =>
    (r.spot =
      r.spot ||
      (hash(r.day, r.id.length + r.id.charCodeAt(r.id.length - 1), 3) < 0.62
        ? SPOT[r.trait]
        : SK[(hash(r.day, r.id.charCodeAt(r.id.length - 1), 4) * 4) | 0]));
  S.playNo = (g, r, any) => {
    if (!has(g, 'play')) return WORDS.land.notBuiltYet;
    const w = S.weather(g).k,
      m = S.partner(g, r),
      l = [r, m].filter(Boolean);
    if (w === 'rain') return WORDS.land.tooWetToday;
    if (w === 'hot') return WORDS.land.tooHotToday;
    if (w === 'snow' || w === 'frost') return WORDS.land.tooColdToday;
    if (l.some(x => x.away || S.away(x))) return WORDS.land.notHere;
    if (l.some(x => x.kits)) return WORDS.land.lookingAfterBabies;
    if (l.some(x => x.ill)) return WORDS.land.poorlyNotToday;
    if (l.some(x => x.rest > 0)) return WORDS.land.restingAfterTheVet;
    if (l.some(x => !x.jabs)) return WORDS.land.needsTheVetFirst;
    if (l.some(x => x.sign && x.sign.seen)) return WORDS.land.needsTreatmentFirst;
    if (l.some(x => x.cot === g.day)) return WORDS.land.onlyJustArrived;
    if (!any && r.played === g.day) return WORDS.land.hasBeenOutToday;
    if (g.min >= 1080) return WORDS.land.tooLateToday;
    return '';
  };
  S.playAt = g => (g.play && g.play.day === g.day ? g.play : (g.play = { day: g.day, L: [], R: [] }));
  S.isOut = (g, r) =>
    !!g.play &&
    g.play.day === g.day &&
    !r.away &&
    !(r.rest > 0) &&
    !S.away(r) &&
    (g.play.L.includes(r.id) || g.play.R.includes(r.id));
  S.playSide = g => {
    const p = S.playAt(g);
    return !p.L.length ? 'L' : !p.R.length ? 'R' : '';
  };
  S.playGo = (g, id) => {
    const r = S.rabbit(g, id),
      side = S.playSide(g);
    if (!r || !side || S.playNo(g, r)) return '';
    const l = [r, S.partner(g, r)].filter(Boolean);
    S.playAt(g)[side] = l.map(x => x.id);
    for (const x of l) {
      x.played = g.day;
      x.plays = (x.plays || 0) + 1;
      S.spotOf(x);
    }
    g.tally.plays = (g.tally.plays || 0) + 1;
    S.tick(g, 12);
    return side;
  };
  S.playHome = (g, side) => {
    const p = S.playAt(g),
      l = p[side];
    p[side] = [];
    if (l.length) S.tick(g, 8);
    return l;
  };
  /* sit and watch. The second time somebody goes out, or the first if you are lucky, you see what they love best */
  S.playWatch = (g, side) => {
    const p = S.playAt(g),
      l = p[side].map(id => S.rabbit(g, id)).filter(Boolean);
    if (!l.length) return null;
    if (p['w' + side]) return { l, again: 1 };
    p['w' + side] = 1;
    let found = null;
    for (const r of l) {
      r.hearts = min(5, r.hearts + (r.hearts < 3 ? 0.14 : 0.08));
      well(r, 6);
      if (!r.know.spot && !found && (r.plays > 1 || hash(g.seed, g.day, 330) < 0.5)) {
        r.know.spot = 1;
        found = r;
        r.hearts = min(5, r.hearts + 0.15);
        S.count(g, 'learned');
      }
    }
    you(g, 5);
    S.tick(g, 15);
    return { l, found };
  };
  S.toyNo = g =>
    !has(g, 'workshop')
      ? WORDS.land.needsTheWorkshop
      : g.makeDay === g.day
        ? WORDS.land.thatIsEnoughFor
        : g.cash < 1
          ? WORDS.land.costsPounds1
          : '';
  S.toyFor = (g, id, k) => {
    const r = S.rabbit(g, id),
      first = !r.toy;
    r.toy = k;
    g.makeDay = g.day;
    g.tally.toys = (g.tally.toys || 0) + 1;
    r.hearts = min(5, r.hearts + (first ? 0.3 : 0.1));
    well(r, 6);
    S.pay(g, WORDS.land.bakingAndCraftThings, -1);
    S.tick(g, 45);
    return S.say(D.TOYS[k].say, r);
  };
  S.cotNew = g => (has(g, 'cottage') ? g.rab.filter(r => r.cot === g.day && !S.away(r)) : []);
  const arr = S.arrive;
  S.arrive = (g, list, pen) => {
    const p = arr(g, list, pen);
    if (p && has(g, 'cottage')) {
      for (const r of list) r.cot = g.day;
      for (const j of S.allJobs(g, p)) p.j[j] = g.min;
    }
    return p;
  };
  S.cotSit = (g, id, k) => {
    const r = S.rabbit(g, id),
      l = [r, S.partner(g, r)].filter(Boolean),
      first = !r.know.t;
    for (const x of l) {
      x.blanket = k;
      x.know.t = 1;
      x.hearts = min(5, x.hearts + 0.35);
      well(x, 6);
    }
    you(g, 3);
    S.tick(g, 25);
    return { first, l };
  };
  /* the ones nobody sat with still had a quiet night */
  S.cotNight = g => {
    for (const r of S.cotNew(g))
      if (!r.blanket) {
        r.hearts = min(5, r.hearts + 0.1);
        well(r, 3);
      }
  };

  /* ---------- the greenhouse: choose what to sow, and pick it a few days later ---------- */
  D.SOW = [4, 1, 3, 2, 0].map(i => D.LOVES[i]).concat('thyme');
  S.GROW = 5;
  S.sow = (g, k) => {
    g.sown = { k, day: g.day };
    S.tick(g, 10);
  };
  S.sownIn = g => (g.sown ? max(0, S.GROW - (g.day - g.sown.day)) : -1);
  S.pickHerb = g => {
    const k = g.sown.k,
      l = g.rab.filter(r => !S.away(r) && !r.ill && D.LOVES[r.love] === k),
      pots = (g.made || []).length < D.MOST;
    g.sown = null;
    g.herbs = (g.herbs || 0) + 1;
    S.stock(g, 'greens', 6, 'grown');
    if (pots) g.made = [...(g.made || []), { k: 'herb', q: 2, n: 2, day: g.day }];
    for (const r of l) {
      r.know.love = 1;
      r.hearts = min(5, r.hearts + 0.15);
      well(r, 3);
    }
    S.tick(g, 10);
    return { k, l, pots };
  };
  S.teaNo = g =>
    !has(g, 'tea')
      ? WORDS.land.notBuiltYet
      : g.teaDay && g.day - g.teaDay < 6
        ? WORDS.land.onceAWeekIs
        : g.min < 720
          ? 'From 12:00'
          : g.min > 930
            ? WORDS.land.tooLateToday
            : S.left(g)
              ? WORDS.land.finishTheMorningRound
              : g.cash < 4
                ? WORDS.land.costsPounds4
                : '';
  S.teaOpen = g => {
    const w = S.weather(g).k,
      n = max(3, round((5 + min(80, S.fans(g)) * 0.05) * (w === 'rain' ? 0.7 : w === 'sun' ? 1.1 : 1) * S.steepNow(g))),
      p = S.priceOf(g, 'tea'),
      sold = max(1, round(n * S.willSell(g, 'tea'))),
      money = sold * p + round(n * 0.4) * 1,
      guests = [];
    S.pay(g, WORDS.land.teaRoomMilkAnd, -4);
    S.pay(g, WORDS.land.teaRoom, money);
    g.raised += money;
    g.teaDay = g.day;
    g.tally.teas = (g.tally.teas || 0) + 1;
    g.S += 1.5;
    g.good = min(6, g.good + 0.2);
    trust(g, 0.03);
    g.county += 0.4;
    const homes = g.gone.filter(x => g.day - x.day > 5),
      built = Object.keys(D.TEABUILT).filter(k => has(g, k));
    if (homes.length) {
      const h = homes[(hash(g.seed, g.day, 340) * homes.length) | 0];
      guests.push({ fam: h.fam, id: h.id, t: S.say(D.TEANEWS[deal(g, 'teanews', D.TEANEWS.length)], h), app: h.app });
    }
    if (built.length) {
      const k = built[deal(g, 'teabuilt' + built.length, built.length)];
      guests.push({ face: (hash(g.seed, g.day, 341) * 9) | 0, t: D.TEABUILT[k] });
    }
    while (guests.length < 3)
      guests.push({
        face: (hash(g.seed, g.day, 342 + guests.length) * 9) | 0,
        t: D.TEASAY[deal(g, 'teasay', D.TEASAY.length)]
      });
    you(g, 4);
    S.tick(g, 90);
    return { n, sold, money, guests, high: S.priceMood('tea', p) > 2 };
  };
  S.schoolNo = g =>
    !has(g, 'class')
      ? WORDS.land.notBuiltYet
      : g.schoolDay && g.day - g.schoolDay < 6
        ? WORDS.land.onceAWeekIs
        : [0, 6].includes(S.wd(g.day))
          ? WORDS.land.noSchoolToday
          : g.min > 720
            ? WORDS.land.morningsOnly
            : S.season(g.day) === 1 && S.wd(g.day) % 2
              ? WORDS.land.notToday
              : '';
  S.school = (g, i) => {
    g.schoolDay = g.day;
    g.taught = [...(g.taught || []), i].slice(-4);
    g.tally.lessons = (g.tally.lessons || 0) + 1;
    g.S += 1;
    g.county += 0.6;
    trust(g, 0.03);
    you(g, -2);
    S.tick(g, 45);
    return D.LESSONS[i][1];
  };
  S.lessons = g =>
    D.LESSONS.map((l, i) => i)
      .filter(i => !(g.taught || []).includes(i))
      .slice(0, 3);
  /* company for somebody poorly. It is quiet in there */
  S.careFor = g => (has(g, 'care') ? g.rab.filter(r => r.ill && r.ill.vet && !S.away(r) && r.kept !== g.day) : []);
  S.careSit = (g, id) => {
    const r = S.rabbit(g, id);
    r.kept = g.day;
    r.hearts = min(5, r.hearts + 0.15);
    well(r, 5);
    you(g, 2);
    S.tick(g, 20);
    return r;
  };

  /* ---------- colours. Each building comes finished. Paint is only for fun, and it costs what paint costs ---------- */
  D.LOOKS = {
    play: ['oak', 'white', 'green'],
    workshop: ['green', 'red', 'blue'],
    cottage: ['green', 'rose', 'blue'],
    glass: ['white', 'black', 'green'],
    tea: ['plum', 'mint', 'sun']
  };
  S.lookOf = (g, k) => (g.looks || {})[k] || (D.LOOKS[k] || [''])[0];
  S.LOOKCOST = 10;
  S.setLook = (g, k, v) => {
    if (S.lookOf(g, k) === v) return 1;
    if (g.cash < S.LOOKCOST) return 0;
    S.pay(g, WORDS.land.paintAndTrimmings, -S.LOOKCOST);
    g.looks = { ...(g.looks || {}), [k]: v };
    return 1;
  };

  /* ---------- seeing how far you have come ---------- */
  /* an apple tree for every ten good homes, and a painted pebble for every rabbit */
  S.trees = g => min(9, Math.floor(g.homes / 10));
  /* one picture of the yard from the first day of each season, kept very small: it is drawn again when somebody looks */
  S.keepView = g => {
    const v = (g.views = g.views || []),
      n = Math.floor((g.day - 1) / 14);
    if (v.some(x => x.n === n)) return;
    v.push({
      n,
      day: g.day,
      own: { ...g.own },
      land: Object.fromEntries(Object.keys(D.LAND).map(k => [k, S.hasLand(g, k) ? 1 : 0])),
      style: { ...g.style },
      looks: { ...(g.looks || {}) },
      specs: [...(g.specs || [])],
      homes: g.homes,
      ch: g.ch,
      proj: { ...((g.proj && g.proj.done) || {}) }
    });
    if (v.length > 16) v.splice(1, 1);
  };
  /* somebody goes home while they are out playing: the other half carries on */
  const bye = S.goodbye;
  S.goodbye = (g, a) => {
    /* a name on the small plate of the run they lived in */ for (const id of a.r) {
      const b = S.rabbit(g, id),
        p = b && S.pen(g, b.pen);
      if (p) p.was = [...(p.was || []).filter(n => n !== b.name), b.name].slice(-12);
    }
    const r = bye(g, a);
    if (g.play) for (const s of ['L', 'R']) g.play[s] = (g.play[s] || []).filter(id => S.rabbit(g, id));
    return r;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
