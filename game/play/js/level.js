/* The Lucky Lop: your level. It's about you, and not about how many rabbits have gone home. It goes up when you've done things well, and you only
   hear about it at bedtime.
   g.lv   n:    your level, 1 to 20
          x:    everything you've done, added up. Nobody's ever shown the number
          at:   what the game had counted when you last went to bed, so tonight it can see what's new
          by:   what's got you this far since your last level, { kind: how much }
          up:   { level: the day you got there }
          sk:   the skills you've picked, { level: skill }
          due:  the levels you've still got a skill to pick for
          keep: what a rescue from an older version could already buy. It stays open, whatever level it wants now
          was:  1 until an old rescue's been told about its level
          word: the days when a family somebody's sent you will write in
          deal: this week's bargain, { w: the week, k: what, sup: 1 for food and bedding, used: 1 }
   What's in here are the sums. What opens and what the skills are called is in words/level.js, and level.js draws it */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has } = S.k,
    { hash, rnd } = S,
    { floor, max, min, round } = Math;

  /* ---------- what counts ----------
     [what the game counts, what kind of thing it is, how much one's worth, how many in a day count in full].
     The next one after that counts for half, the one after that a quarter, and the rest for nothing. Tomorrow it starts again */
  const COUNTS = (S.COUNTS = [
    ['perfect', 'care', 6, 1],
    ['sat', 'rabbits', 1, 2],
    ['plays', 'rabbits', 2, 1],
    ['toys', 'rabbits', 1, 1],
    ['learned', 'rabbits', 3, 2],
    ['three', 'rabbits', 6, 2],
    ['bonded', 'pairs', 4, 1],
    ['ownPairs', 'pairs', 14, 1],
    /* somebody else did the hard part */
    ['lornaPairs', 'pairs', 5, 1],
    ['mended', 'pairs', 8, 1],
    ['spotted', 'eyes', 7, 2],
    ['noticed', 'eyes', 5, 1],
    ['written', 'eyes', 1, 3],
    ['healed', 'poorly', 9, 2],
    ['homes', 'homes', 14, 1],
    ['calls', 'people', 4, 2],
    ['kept', 'people', 4, 1],
    ['notes', 'people', 2, 2],
    ['chats', 'people', 1, 2],
    ['met', 'people', 3, 2],
    ['lessons', 'people', 4, 1],
    ['teas', 'people', 4, 1],
    /* every £20 */
    ['money', 'stall', 2, 3],
    ['nights', 'stall', 4, 1],
    ['grants', 'stall', 6, 1],
    /* something at the bandstand, and the first time you've ever put on one of that kind */
    ['shows', 'stall', 4, 1],
    ['kinds', 'stall', 24, 1],
    ['made', 'made', 2, 2],
    /* something out of the vegetable patch */
    ['picked', 'made', 2, 1],
    ['projects', 'places', 7, 1],
    /* getting out of trouble teaches you more than a good week does */
    ['passed', 'trouble', 22, 1],
    ['paid', 'trouble', 18, 1],
    ['saved', 'trouble', 22, 1],
    ['fine', 'trouble', 18, 1]
  ]);
  /* the everyday things. A busy Saturday can only be worth so much more than a quiet Tuesday: up to here it all counts, and past it, a third does */
  const DAY = 20,
    BIG = ['homes', 'ownPairs', 'passed', 'paid', 'saved', 'fine', 'kinds'];

  /* what you need altogether to be each level. The first ones come quickly, and the story ends at about 15 */
  const NEED = (S.LEVELS = [0, 0, 12, 165]);
  for (let n = 4; n <= 20; n++) NEED[n] = NEED[n - 1] + 130 + (n - 3) * 12;
  S.TOP = 20;
  S.PICKS = [3, 6, 9, 12];

  /* everything the game's counting, as it stands tonight */
  const now = g => {
    const t = g.tally,
      lorna = t.lorna || 0,
      seen = Object.keys(g.beats).length + Object.keys(g.tw).length;
    return {
      ...Object.fromEntries(
        [
          'perfect',
          'plays',
          'toys',
          'learned',
          'three',
          'bonded',
          'mended',
          'spotted',
          'noticed',
          'written',
          'healed',
          'homes',
          'calls',
          'notes',
          'chats',
          'lessons',
          'teas',
          'nights',
          'shows',
          'kinds',
          'projects',
          'picked',
          'paid',
          'saved',
          'fine'
        ].map(k => [k, t[k] || 0])
      ),
      sat: g.stats.sat || 0,
      made: g.stats.made || 0,
      kept: g.stats.kept || 0,
      money: (t.raised || 0) / 20,
      grants: Object.keys(g.grants || {}).length,
      met: seen,
      passed: g.passed || 0,
      ownPairs: max(0, (t.pairs || 0) - lorna),
      lornaPairs: lorna
    };
  };
  S.counted = now;
  /* n of something in one day: so many in full, then half, then a quarter, and then nothing */
  const worth = (n, each, full) => {
    let x = 0;
    for (let i = 0; i < full + 2 && n > 0; i++, n--) x += each * min(1, n) * (i < full ? 1 : i === full ? 0.5 : 0.25);
    return x;
  };
  /* what one day was worth. Comes back with what it was all for */
  S.dayWorth = (was, is) => {
    const by = {};
    let small = 0,
      big = 0;
    for (const [k, kind, each, full] of COUNTS) {
      const x = worth((is[k] || 0) - (was[k] || 0), each, full);
      if (x <= 0) continue;
      by[kind] = (by[kind] || 0) + x;
      if (BIG.includes(k)) big += x;
      else small += x;
    }
    return { x: big + min(small, DAY) + max(0, small - DAY) / 3, by };
  };

  /* ---------- your level ---------- */
  S.level = g => (g.lv ? g.lv.n : 1);
  S.skill = (g, k) => !!g.lv && Object.values(g.lv.sk).includes(k);
  /* Hardly anybody's heard of you to begin with, so a car boot, a cake sale and BunBay all start off bringing in less than they're going to.
     After level 4 word gets about, a bit more with each level, and by level 10 there's nothing taken off.
     least: how much of it you get to begin with. Something everybody turns up to anyway, like the fete, is the same for everybody */
  S.heardOf = (g, least) => least + (1 - least) * max(0, min(1, (S.level(g) - 4) / 6));
  /* the three you can pick from at a level */
  S.skillsAt = n => Object.keys(D.SKILLS).filter(k => D.SKILLS[k].at === n);
  /* how far you are on the way to the next one, 0 to 1 */
  S.levelNear = g => {
    const L = g.lv;
    return L.n >= S.TOP ? 0 : max(0, min(1, (L.x - NEED[L.n]) / (NEED[L.n + 1] - NEED[L.n])));
  };
  /* what kinds of thing got you here, the most first */
  S.levelBy = g =>
    Object.keys(g.lv.by || {})
      .sort((a, b) => g.lv.by[b] - g.lv.by[a])
      .slice(0, 3);

  /* ---------- what opens ---------- */
  /* why something can't be bought yet: your level, or the story. Nothing's ever locked again for a rescue that already had it */
  S.shut = (g, k) => {
    const u = D.SHOP[k] || D.EVENTS[k];
    if (u.lv && S.level(g) < u.lv && !g.lv.keep[k] && !(k === 'night' && g.beats.night1))
      return WORDS.level.level(u.lv);
    return u.ch && S.chNow(g) < u.ch ? 'Chapter ' + u.ch : '';
  };
  /* two runs to begin with, and the other two later */
  S.RUNS = 4;
  S.runsNow = g => (S.level(g) >= S.RUNS || g.lv.keep.run ? 4 : 2);
  S.opensAt = n => [
    ...Object.keys(D.SHOP).filter(k => D.SHOP[k].lv === n),
    ...(n === S.RUNS ? ['run'] : []),
    ...Object.keys(D.EVENTS).filter(k => D.EVENTS[k].lv === n),
    /* the first one comes with the bandstand */
    ...Object.keys(D.SHOWS).filter(k => D.SHOWS[k].lv === n && k !== 'picnic'),
    ...Object.keys(D.WEAR)
      .filter(k => D.WEAR[k].of === 'level' && D.WEAR[k].need === n)
      .map(k => k + ':' + D.WEAR[k].rare)
  ];

  /* a rescue from before there were levels. It starts wherever its history puts it, and keeps everything it could already buy */
  const WAS = {
      stall: 1,
      comfort: 1,
      camera: 1,
      haystore: 2,
      beds: 2,
      insulation: 2,
      quietroom: 2,
      office: 2,
      play: 2,
      night: 2,
      run: 2,
      aircon: 3,
      shop: 3,
      solar: 3,
      van: 3,
      workshop: 3,
      poster: 3,
      summer: 3,
      glass: 4,
      tea: 4,
      band: 5,
      winter: 5,
      farm: 5
    },
    HOMES = { band: 50, winter: 70, farm: 100 };
  const history = g => {
    const n = now(g),
      d = max(1, g.day - 1);
    let small = 0,
      big = 0;
    for (const [k, , each, full] of COUNTS)
      if (BIG.includes(k)) big += n[k] * each;
      /* nobody wrote down which day it was, so it's shared out evenly over all of them */ else
        small += worth(n[k] / d, each, full) * d;
    return big + small;
  };
  const fresh = S.fresh;
  const none = () => ({ n: 1, x: 0, at: {}, by: {}, up: {}, sk: {}, due: [], keep: {} });
  S.fresh = () => ({ ...fresh(), lv: none() });
  const check = S.check;
  S.check = g => {
    const old = !g.lv,
      o = check(g);
    if (!old) g.lv = { ...none(), ...g.lv };
    else {
      const x = g.day > 2 ? history(g) : 0;
      let n = 1;
      while (n < S.TOP && x >= NEED[n + 1]) n++;
      const c = S.chNow(g);
      g.lv = {
        n,
        x,
        at: now(g),
        by: {},
        up: {},
        sk: {},
        due: S.PICKS.filter(p => p <= n),
        keep:
          g.day > 2
            ? Object.fromEntries(
                Object.keys(WAS)
                  .filter(k => c >= WAS[k] && g.homes >= (HOMES[k] || 0))
                  .map(k => [k, 1])
              )
            : {}
      };
      if (g.day > 2) g.lv.was = 1;
    }
    for (const a of g.apps) if (a.via === a.fam) delete a.via;
    return o;
  };

  /* clothes nobody can buy. They come with the level */
  const clothes = (g, n) => {
    for (const k of S.opensAt(n)) if (k.includes(':') && !S.owns(g, k)) S.give(g, k, 'level');
  };
  /* bedtime: what today was worth, and whether that's another level. Never more than one in a night */
  const stop = S.endDay;
  S.endDay = g => {
    const sum = stop(g),
      L = g.lv;
    if (sum.saved) g.tally.saved = (g.tally.saved || 0) + 1;
    if (sum.over) return sum;
    const is = now(g),
      d = S.dayWorth(L.at, is);
    L.at = is;
    L.x += d.x;
    for (const k in d.by) L.by[k] = (L.by[k] || 0) + d.by[k];
    if (L.was) {
      /* the first night an old rescue hears about any of this */
      delete L.was;
      sum.level = { n: L.n, first: 1, opens: [], by: [], pick: L.due.slice() };
      for (let n = 2; n <= L.n; n++) clothes(g, n);
      L.up[L.n] = g.day - 1;
      L.by = {};
      return sum;
    }
    if (L.n < S.TOP && L.x >= NEED[L.n + 1]) {
      L.n++;
      L.up[L.n] = g.day - 1;
      if (S.PICKS.includes(L.n)) L.due.push(L.n);
      clothes(g, L.n);
      sum.level = { n: L.n, opens: S.opensAt(L.n).filter(k => !L.keep[k]), by: S.levelBy(g), pick: L.due.slice() };
      L.by = {};
    } else if (S.levelNear(g) > 0.8 && (sum.close || []).length < 3)
      sum.close = [...(sum.close || []), { t: WORDS.level.level(L.n + 1), pic: 'star', a: S.levelNear(g), n: 1 }];
    return sum;
  };
  /* the money you borrowed, paid back, and Ms Hallam happy with what she found */
  const pay = S.loanPay,
    hallam = S.hallam;
  S.loanPay = g => {
    const n = pay(g);
    if (n) S.count(g, 'paid');
    return n;
  };
  S.hallam = g => {
    const o = hallam(g);
    if (o && o.k === 'fine') S.count(g, 'fine');
    return o;
  };
  S.pickSkill = (g, k) => {
    const n = D.SKILLS[k].at;
    if (!g.lv.due.includes(n)) return false;
    g.lv.sk[n] = k;
    g.lv.due = g.lv.due.filter(x => x !== n);
    if (k === 'bargain') bargain(g);
    return true;
  };

  /* ---------- the skills ---------- */
  /* Sharp eyes. Whatever's just started, you've seen it before it's a warning, and that's a day in hand */
  const early = g => {
    if (!S.skill(g, 'eyes')) return;
    for (const r of g.rab) {
      if (S.away(r)) continue;
      for (const x of S.ails(r)) {
        if (x.a === 'new' || x.o.eye || x.o.on !== g.day || S.cantWait(x)) continue;
        x.o.eye = g.day;
        x.o.on = g.day + 1;
        if (x.a === 'sign' && !x.o.seen) x.o.tip = x.o.tip || 'you';
      }
    }
  };
  S.eyed = (g, r) => S.ails(r).some(x => x.o.eye === g.day);

  /* Soft hands. Somebody frightened, or shy, or who hardly knows you, comes round sooner */
  S.softly = (g, r) =>
    S.skill(g, 'soft') && (r.trait === 'shy' || r.hearts < 1.5 || (r.ill && r.ill.k === 'fear')) ? 1.35 : 1;

  /* A face they know. More of the same people, more often */
  const crowd = S.crowd;
  S.crowd = (g, ...a) => round(crowd(g, ...a) * (S.skill(g, 'face') ? 1.2 : 1));

  /* Calm voice. They start off less cross, so whatever goes badly does half the harm */
  S.calmer = (g, n) => (n < 0 && S.skill(g, 'calm') ? n / 2 : n);

  /* Handy. A small repair, or something for the yard you can put up by yourself, costs half */
  const SMALL = 50;
  S.fixCost = (g, n) => (S.skill(g, 'handy') ? round(n / 2) : n);
  /* the small print under an answer, with the price it'd be for you */
  S.small = (g, o) => {
    const f = o[2],
      t = typeof o[1] === 'function' ? o[1](g) : o[1] || '';
    return f && f.fix && S.skill(g, 'handy') ? String(t).replace('£' + -f.cash, '£' + S.fixCost(g, -f.cash)) : t;
  };

  /* Good eye. One bargain a week, from Monday: food or bedding at half price, once, or a quarter off something for the yard */
  const week = g => floor((g.day + 5) / 7),
    OFF = 0.75;
  const bargain = g => {
    const L = g.lv,
      w = week(g);
    if (!S.skill(g, 'bargain') || (L.deal && L.deal.w === w)) return;
    const yard = Object.keys(D.SHOP).filter(k => {
        const u = D.SHOP[k];
        return (
          u.price >= 60 &&
          !u.lux &&
          !S.shut(g, k) &&
          has(g, k) < u.max &&
          !g.build.some(b => b.k === k) &&
          !(u.land && !S.hasLand(g, u.land)) &&
          !(u.after && !has(g, u.after)) &&
          !(u.need && !g.beats[u.need])
        );
      }),
      sup = ['hay', 'greens', 'litter', 'pellets'];
    L.deal =
      w % 2 && yard.length
        ? { w, k: yard[(hash(g.seed, w, 71) * yard.length) | 0] }
        : { w, k: sup[(hash(g.seed, w, 72) * 3) | 0], sup: 1 };
  };
  S.deal = g => {
    const d = S.skill(g, 'bargain') && g.lv.deal;
    return d && !d.used && d.w === week(g) ? d : null;
  };
  const shopPrice = S.shopPrice;
  S.shopPrice = (g, k) => {
    const d = S.deal(g),
      p = shopPrice(g, k) * (d && d.k === k && !d.sup ? OFF : 1);
    const q = S.skill(g, 'handy') && D.SHOP[k].price < SMALL && D.SHOP[k].aisle !== 'Fundraising' ? p / 2 : p;
    return q === p && p === shopPrice(g, k) ? p : round(q);
  };
  const buy = S.buy,
    undo = S.undo;
  S.buy = (g, k) => {
    const d = S.deal(g),
      o = buy(g, k);
    if (d && d.k === k && !d.sup) d.used = g.day;
    return o;
  };
  /* changed your mind, so you get back what you paid, and it's still this week's bargain */
  S.undo = (g, k) => {
    const d = g.lv.deal;
    if (S.canUndo(g, k) && d && d.k === k && d.used === g.day) delete d.used;
    return undo(g, k);
  };
  const supPrice = S.supPrice;
  S.supPrice = (g, k) => {
    const d = S.deal(g);
    return supPrice(g, k) * (d && d.sup && d.k === k ? 0.5 : 1);
  };
  /* Waste not. Everything goes a bit further */
  const eats = S.eats,
    mess = S.mess;
  S.eats = (g, p) => eats(g, p) * (S.skill(g, 'waste') ? 0.85 : 1);
  S.mess = (g, p) => mess(g, p) * (S.skill(g, 'waste') ? 0.85 : 1);

  /* Old friend. One of yours who trusts you is lying down in plain sight, and the new ones can see that */
  S.oldFriend = g => g.rab.find(r => !S.away(r) && !r.kits && !S.isQuar(r.pen) && r.hearts >= S.TALEAT[2]) || null;
  const night = S.nightLife;
  S.nightLife = g => {
    const r = S.skill(g, 'friend') && S.oldFriend(g);
    if (r)
      for (const x of g.rab)
        if (x !== r && !S.away(x) && x.hearts < 3) {
          const h = x.hearts;
          x.hearts = min(3, h + 0.14);
          if (h < 3 && x.hearts >= 3) S.count(g, 'three');
        }
    return night(g);
  };

  /* Good word. A happy family sends you another, and it's usually a good one */
  const bye = S.goodbye;
  S.goodbye = (g, a) => {
    const o = bye(g, a);
    if (o && !a.ret && a.via === undefined && S.skill(g, 'word'))
      (g.lv.word = g.lv.word || []).push([g.day + 3, a.fam]);
    return o;
  };
  const sent = g => {
    const l = (g.lv.word || []).filter(w => w[0] <= g.day);
    if (!l.length) return;
    g.lv.word = g.lv.word.filter(w => w[0] > g.day);
    for (const [, fam] of l.slice(0, 1)) {
      const a = S.newApp(g, { bad: rnd(g) < 0.75 ? 0 : 1 }),
        pack = g.decks.fam;
      /* nobody sends themselves. If it was their turn to write in, somebody else who hasn't had a turn goes first */
      if (a && a.fam === fam && pack.length) {
        const i = g.day % pack.length;
        [a.fam, pack[i]] = [pack[i], a.fam];
      }
      if (a && a.fam !== fam) a.via = fam;
    }
  };

  /* Good with pennies. From Wednesday, what there is to pay up to Sunday, bill by bill. On a Sunday it's what's on the desk */
  S.PENNY = 3;
  S.toSunday = g => (7 - S.wd(g.day)) % 7;
  S.pennies = g => {
    if (!S.skill(g, 'pennies')) return null;
    const left = S.toSunday(g);
    if (!g.sun.on.length && S.wd(g.day) < S.PENNY) return { wait: 1 };
    const l = [],
      add = (n, c) => c >= 0.5 && l.push([n, round(c)]),
      food = ['hay', 'greens', 'litter', 'pellets'].reduce((n, k) => {
        const short = S.usesDay(g, k) * (left + 1) - g.sup[k] - S.coming(g, k);
        return n + (short > 0 ? Math.ceil(short / D.SUP[k].lasts) * S.supPrice(g, k) : 0);
      }, 0),
      vet = g.rab
        .filter(r => !S.away(r))
        .reduce(
          (n, r) =>
            n +
            S.ails(r)
              .filter(x => x.a !== 'new')
              .reduce((m, x) => m + S.bill(g, x), 0),
          0
        );
    add(WORDS.level.food, food);
    for (const [k, a] of S.dueParts(g)) add(D.BILLS[k].n, a);
    add(WORDS.level.vet, vet);
    if (g.loan && g.loan.owe && g.loan.due <= g.day + left) add(WORDS.poorly.borrowedTime, g.loan.owe);
    const sum = l.reduce((n, x) => n + x[1], 0);
    return { l, sum, left: round(g.cash - sum), days: left };
  };
  /* Good company. One more thing to say, whoever it is. Nobody hears the same one twice till they've heard the rest */
  S.more = (g, who, scene) => {
    const own = who !== 'any' && D.COMPANY[who];
    if (!S.skill(g, 'company') || !(own || D.STRANGERS.includes(who)) || D.NOTNOW.includes(scene)) return null;
    const k = own ? who : 'any',
      l = own || D.COMPANY.any,
      h = (g.heard.more = g.heard.more || { on: {} }),
      said = (h[k] = h[k] || []);
    /* once a day's plenty */
    if (h.on[who] === g.day) return null;
    if (said.length >= l.length) h[k] = said.slice(-2);
    const i = l.findIndex((_, i) => !h[k].includes(i));
    return { k, i, who, you: l[i][0], them: [].concat(l[i][1]) };
  };
  S.moreSaid = (g, m) => {
    g.heard.more[m.k].push(m.i);
    g.heard.more.on[m.who] = g.day;
    S.count(g, 'chats');
    const h = S.helper(g, m.who);
    if (h) h.mood = min(100, h.mood + 8);
    else S.k.trust(g, 0.03);
    S.tick(g, 3);
  };

  /* ---------- in the morning ---------- */
  const start = S.startDay;
  S.startDay = g => {
    const o = start(g);
    bargain(g);
    early(g);
    if (S.skill(g, 'word')) sent(g);
    return o;
  };
  const todo = S.todoLife;
  S.todoLife = (g, add) => {
    todo(g, add);
    const d = S.deal(g);
    if (d)
      add(
        d.sup ? WORDS.level.halfPrice(D.SUP[d.k].n, /s$/.test(D.SUP[d.k].n)) : WORDS.level.offPrice(D.SHOP[d.k].n),
        'computer',
        0
      );
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
