/* The Lucky Lop: Sundays. The paper on the mat, the bills in envelopes on your desk, and support that follows the rabbits you help.
   The words are in words/sunday.js, and the pictures are in ../sunday.js.

   g.purse: the day an older rescue started on the prices that came in 0.32.0. Nothing, for one that's had them from the start

   g.sun:
     b      what this week's come to so far, in pounds: { power, water, phone, rent, van, places, wages }
     x      why: { heat: nights running with the heat lamp on, hot: nights with the air con on, run: heat nights in a row up to last night }
     who    helpers who are owed wages this week. calls: how many calls you'd answered by last Sunday
     on     the envelopes on the desk: [{ k, a, x, late, first, open }]. k is one of D.BILLS, or 'home' for a card with money in it
     wait   the one that's been left till next week
     card   what's in the card from new families: { a, names, i }
     ev     what the front page has changed: { id, d: the day it started, end: the first day it's over }
     next   next week's front page
     seen   { front page: the day it was last in }
     v      { village story: the day it was last in }
     homes  who went home lately, for four weeks: [[day, how many]]
     thief  the last Sunday it was the thief
     wet    the two days of a storm
     p      this week's paper. read: the day you read it. done: the last Sunday you finished */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has, deal, note } = S.k,
    { rnd, hash } = S,
    { min, max, round, floor } = Math;

  /* home: what new families and their friends send for each rabbit, over four weeks. first: the very first bill. A red one
     weighs on you as well, and that's in mug.js. thief: how likely the box is to go, any day of that week. every: days between thieves.
     new: how many days you're news for. used: how many it takes after that for people to get used to you, and for an older rescue to move on to these prices.
     low, each, top: what the tins and the post come to with nobody going home, what each home in the last four weeks adds, and the most it can be */
  const K = (S.SUN = {
    home: 90,
    first: 8,
    new: 14,
    used: 28,
    low: 0.35,
    each: 0.12,
    top: 1.4,
    thief: 0.8,
    every: 56,
    hay: 4 / 3,
    road: 0.6,
    cake: 1.35,
    coach: 2.2
  });
  const none = g => ({
      b: {},
      x: { heat: 0, hot: 0, run: 0 },
      who: [],
      calls: 0,
      on: [],
      wait: null,
      card: null,
      ev: null,
      next: null,
      seen: {},
      v: {},
      homes: [],
      thief: 0,
      wet: null,
      p: null,
      read: 0,
      done: 0
    }),
    fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), sun: none(), purse: 0 });
  S.check = g => {
    /* an older rescue moves over to the new prices a bit at a time, from today */
    if (g.purse === undefined) g.purse = g.day > 2 ? g.day : 0;
    const o = check(g);
    g.sun = { ...none(), ...g.sun };
    /* an older rescue: whoever's gone home in the last four weeks still counts */
    if (!g.sun.from) {
      g.sun.from = g.day;
      g.sun.calls = (g.tally && g.tally.calls) || 0;
      for (const r of g.gone || []) if (g.day - r.day < 28 && r.day > 0) g.sun.homes.push([r.day, 1]);
    }
    return o;
  };

  /* ---------- how used to you people are ----------
     Everybody helps when you're new. After a fortnight it wears off, over four weeks: a car boot or an appeal brings in less than it did, the tins and the post
     follow who's gone home lately, and Rebecca stops knocking a third off. In Gentle none of it ever wears off */
  S.usedTo = g => (S.way(g).wear ? min(1, max(0, (g.day - max(K.new, g.purse || 0)) / K.used)) : 0);
  S.asked = g => 1 - S.way(g).wear * S.usedTo(g);
  /* how far an older rescue has got with moving over: 0 to 1 */
  S.moved = g => (g.purse ? min(1, max(0, (g.day - g.purse) / K.used)) : 1);
  const spend1 = S.spend1,
    reach = S.reach;
  S.spend1 = (g, k) => spend1(g, k) * S.asked(g);
  S.reach = (g, q) => round(reach(g, q) * S.asked(g));

  /* ---------- the bills ----------
     What tonight adds, and to which bill. It only goes up when you've built something, moved somebody in or taken somebody on */
  const NIGHT = {
    power: 1.2,
    water: 0.5,
    phone: 0.3,
    rent: 0.9,
    /* a pen with somebody in it, a helper, a foster home, winter, and what the panels save */
    pen: [0.5, 0.6],
    help: 0.8,
    foster: 0.8,
    winter: 2,
    solar: 5
  };
  /* what each building costs to keep going, for a week. Nothing for anything of Ivy's */
  const KEEP = (S.KEEP = {
    fitout: 3,
    office: 3,
    quietroom: 4,
    workshop: 5,
    glass: 5,
    hut: 9,
    cottage: 10,
    tea: 13,
    winter: 15,
    shop: 23,
    farm: 23,
    van: 23,
    care: 25,
    barn: 25,
    class: 25
  });
  S.billParts = g => {
    const w = S.way(g).bill,
      l = { power: NIGHT.power, water: NIGHT.water, phone: NIGHT.phone, rent: NIGHT.rent, van: 0, places: 0 },
      n = g.pens.filter(p => p.id !== 'ivy' && S.inPen(g, p).length).length,
      h = g.help.filter(x => x.duty !== 'off' && !D.HELP[x.k].paid).length;
    l.power += n * NIGHT.pen[0] + h * NIGHT.help + (S.season(g.day) === 3 ? NIGHT.winter : 0);
    l.power = max(0.4, l.power - (has(g, 'solar') ? NIGHT.solar : 0));
    l.water += n * NIGHT.pen[1];
    l.phone += g.foster.length * NIGHT.foster;
    for (const k in KEEP) if (has(g, k)) l[k === 'van' ? 'van' : 'places'] += (KEEP[k] / 7) * S.moved(g);
    for (const k in l) l[k] *= w;
    return l;
  };
  /* what something would add to a week's bills, before you buy it. Less than nothing if it saves you money. pen: only with somebody in it */
  S.adds = (g, k) => {
    const w = S.way(g).bill * 7;
    if (k === 'run') return { a: round((NIGHT.pen[0] + NIGHT.pen[1]) * w), pen: 1 };
    if (k === 'solar') {
      /* no more than there is to save */
      const a = min(NIGHT.solar * w, (S.billParts(g).power - 0.4) * 7);
      return { a: -round(a), back: Math.ceil(S.shopPrice(g, k) / a) };
    }
    return { a: round(((KEEP[k] || 0) * w) / 7) };
  };
  const total = l => Object.values(l).reduce((n, x) => n + x, 0);
  S.bills = g => round(total(S.billParts(g)) * 10) / 10;
  const cool = g => has(g, 'aircon') && S.season(g.day) === 1,
    cold = g => ['frost', 'snow'].includes(S.weather(g).k);
  /* every night. Nothing's paid till Sunday */
  S.billNight = g => {
    const s = g.sun,
      l = S.billParts(g);
    for (const k in l) s.b[k] = (s.b[k] || 0) + l[k];
    if (cool(g)) {
      s.b.power += 5;
      s.x.hot++;
    }
    s.x.run = cold(g) ? s.x.run + 1 : 0;
    s.x.heat = max(s.x.heat, s.x.run);
  };
  /* a day's work, to be paid for on Sunday */
  S.wageDay = (g, k) => {
    const s = g.sun;
    s.b.wages = (s.b.wages || 0) + S.PAY;
    if (!s.who.includes(k)) s.who.push(k);
  };
  const facts = g => {
    const s = g.sun;
    return {
      heat: s.x.heat,
      hot: s.x.hot,
      sun: has(g, 'solar') ? 1 : 0,
      pens: g.pens.filter(p => p.id !== 'ivy' && S.inPen(g, p).length).length,
      help: g.help.filter(h => h.duty !== 'off').length,
      foster: g.foster.length,
      calls: (g.tally.calls || 0) - s.calls,
      names: ''
    };
  };
  const list = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
  S.andList = list;
  /* the three that cost the most, and how many more */
  const kept = g => {
    const l = Object.keys(KEEP)
      .filter(k => k !== 'van' && has(g, k))
      .sort((a, b) => KEEP[b] - KEEP[a])
      .map(k => S.k.the(D.SHOP[k].n));
    return l.length > 4
      ? list([...l.slice(0, 3), WORDS.sunday.moreOfThem((D.NUM[l.length - 3] || String(l.length - 3)).toLowerCase())])
      : list(l);
  };
  /* Saturday's gone, so last week's bills are on the desk */
  const envelopes = g => {
    const s = g.sun,
      on = [],
      x = facts(g),
      /* hardly worth a stamp, so it goes in with next week's */
      over = {};
    if (s.wait) on.push({ ...s.wait, late: 1, open: 0 });
    s.wait = null;
    if (g.day === 8 && s.b.power) on.push({ k: 'power', a: round(K.first * S.way(g).bill), first: 1, x });
    else
      for (const k in D.BILLS) {
        const a = round(s.b[k] || 0);
        if (a < (k === 'wages' ? 1 : 3)) {
          if (s.b[k]) over[k] = s.b[k];
          continue;
        }
        const names = k === 'wages' ? list(s.who.map(h => S.nm(h))) : k === 'places' ? kept(g) : '';
        on.push({ k, a, x: { ...x, names } });
      }
    s.b = over;
    s.calls = g.tally.calls || 0;
    s.x = { heat: 0, hot: 0, run: s.x.run };
    s.who = [];
    s.on = on;
  };
  /* what an envelope says, and why it's as much as it is */
  S.billSays = (g, e) => {
    const x = { ...e.x, first: e.first };
    return D.BILLS[e.k].t.find(t => t[0](x))[1](x);
  };
  S.payBill = (g, e) => {
    const s = g.sun,
      i = s.on.indexOf(e);
    if (i < 0) return 0;
    s.on.splice(i, 1);
    S.pay(g, D.BILLS[e.k].n, -e.a);
    if (!s.on.length) s.done = g.day;
    return e.a;
  };
  /* one bill can wait a week. Not wages, not a red one, and not two at once */
  S.waitNo = (g, e) =>
    e.late
      ? WORDS.sunday.redCantWait
      : e.k === 'wages'
        ? WORDS.sunday.wagesCantWait
        : g.sun.wait
          ? WORDS.sunday.oneAtATime
          : '';
  S.waitBill = (g, e) => {
    const s = g.sun,
      i = s.on.indexOf(e);
    if (i < 0 || S.waitNo(g, e)) return 0;
    s.on.splice(i, 1);
    s.wait = { k: e.k, a: e.a, x: e.x };
    if (!s.on.length) s.done = g.day;
    return 1;
  };
  S.onDesk = g => (g.sun ? g.sun.on.length + (g.sun.card ? 1 : 0) : 0);

  /* what's due on Sunday, near enough: [[which bill, how much]] */
  S.dueParts = g => {
    const s = g.sun,
      b = { ...s.b };
    if (s.on.length) return s.on.map(e => [e.k, e.a]);
    if (g.day < 8) return [['power', round(K.first * S.way(g).bill)]];
    const nights = 7 - S.wd(g.day),
      l = S.billParts(g),
      paid = g.help.filter(h => D.HELP[h.k].paid && h.duty !== 'off').length;
    for (const k in l) b[k] = (b[k] || 0) + l[k] * nights;
    if (cool(g)) b.power += 5 * nights;
    /* today's wages are in already */
    if (paid) b.wages = (b.wages || 0) + paid * S.PAY * (nights - 1);
    if (s.wait) b[s.wait.k] = (b[s.wait.k] || 0) + s.wait.a;
    return Object.keys(b)
      .map(k => [k, round(b[k])])
      .filter(x => x[1] > 0);
  };
  /* today: it's on the desk already */
  S.due = g => ({ a: S.dueParts(g).reduce((n, x) => n + x[1], 0), today: g.sun.on.length ? 1 : 0 });
  /* the first look, jabs and neutering that somebody here hasn't had yet */
  S.toCome = g => {
    let n = 0;
    for (const r of g.rab) {
      if (S.away(r) || r.kits || (r.pair && r.pair < r.id && S.rabbit(g, r.pair))) continue;
      if (r.q) {
        const o = S.first(g, r.id);
        n += o.c + o.jabs + o.neut;
      } else if (!r.ill) n += S.vetCost(g, r);
    }
    return n;
  };
  /* what you'd have left, next to that. at: you're at the vet's already, so what's to come there doesn't count */
  S.afterPaying = (g, cost, at) => {
    const d = S.due(g),
      left = round((g.cash - cost) * 100) / 100,
      vet = at ? 0 : S.toCome(g);
    return { left, due: d.a, today: d.today || 0, vet, short: left < d.a + vet };
  };

  /* ---------- support follows the rabbits ---------- */
  const lately = (S.homesLately = g => g.sun.homes.reduce((n, [d, many]) => n + (g.day - d < 28 ? many : 0), 0));
  /* the tins and the post. Less with nobody going home, and more in a good month. It matters more once people are used to you */
  S.kindness = g => {
    const n = lately(g),
      u = S.usedTo(g);
    return min(1.3, 0.7 + n * 0.1) * (1 - u) + min(K.top, K.low + n * K.each) * u;
  };
  const bye = S.goodbye;
  S.goodbye = (g, a) => {
    const n = g.homes,
      o = bye(g, a);
    if (g.homes > n && !a.ret) g.sun.homes.push([g.day, a.r.length]);
    return o;
  };
  const cards = g => {
    const s = g.sun;
    s.homes = s.homes.filter(h => g.day - h[0] <= 28);
    const n = s.homes.reduce((t, h) => t + (h[0] < g.day ? h[1] : 0), 0);
    if (!n) return;
    const names = (g.gone || []).filter(r => g.day - r.day <= 28 && r.day < g.day && r.day > 0).map(r => r.name);
    s.card = { a: round((n * K.home) / 4), names: names.slice(-3), i: deal(g, 'homecard', D.HOMECARDS.length) };
  };
  S.cardSays = (g, c) => {
    const n = c.names[c.names.length - 1] || WORDS.sunday.somebody;
    return D.HOMECARDS[c.i % D.HOMECARDS.length].replace(/\{n\}/g, n);
  };
  S.takeCard = g => {
    const c = g.sun.card;
    if (!c) return 0;
    g.sun.card = null;
    S.pay(g, WORDS.sunday.newFamilies, c.a);
    g.raised += c.a;
    return c.a;
  };

  /* ---------- the paper ----------
     One front page a week. About one in five doesn't change anything. A bad one gets a small story the week before, there are never two bad
     weeks running, and there are none at all while you're in trouble */
  const wetDay = (g, d) => S.weather(g, d).k === 'hot';
  const FRONT = {
    marrow: {},
    hat: {},
    duck: {},
    bins: {},
    thief: {
      if: (g, d) =>
        !!(g.gs && g.gs.box) &&
        d > 14 &&
        (!g.sun.thief || d - g.sun.thief >= K.every) &&
        g.gs.safe < d + 1 &&
        !g.gs.lost.some(l => d - l[0] < 14) &&
        !S.boxSafe({ ...g, day: d + 1 }),
      on: (g, d) => (g.sun.thief = d)
    },
    hay: { days: 14, if: (g, d) => d > 21 },
    drivers: {},
    storm: {
      if: (g, d) => S.season(d) !== 3 && S.season(d + 6) !== 3 && !wetDay(g, d + 4) && !wetDay(g, d + 5),
      on: (g, d) => (g.sun.wet = [d + 4, d + 5])
    },
    road: { if: g => S.stallUp(g) },
    company: { if: g => g.ch > 1 && g.rab.some(r => r.pair && !S.away(r)) },
    cake: { if: g => S.stallUp(g) },
    coach: { if: g => S.stallUp(g) },
    clear: { if: g => S.stallUp(g) },
    sofa: {
      on: (g, d) => (g.money = g.money || []).push({ day: d + 3, n: WORDS.sunday.fromReaders, a: S.sofaPays(g) })
    },
    scare: { if: g => has(g, 'tin') > 0 }
  };
  S.FRONT = FRONT;
  /* about a tenth of a week's bills */
  S.sofaPays = g => min(15, max(5, round((S.bills(g) * 7) / 10)));
  S.trouble = g => g.cash < S.due(g).a || g.debt > 0 || !!g.letter || !!(g.loan && g.loan.owe) || !!g.insp;
  const can = (g, id, d) => !FRONT[id].if || !!FRONT[id].if(g, d);
  /* the ones that could go in on day d, whoever hasn't been in for longest first */
  const ready = (g, kind, d) =>
    Object.keys(FRONT)
      .filter(id => D.PAPER[id].kind === kind && can(g, id, d))
      .map(id => [id, g.sun.seen[id] || -99 + hash(g.seed, 970, Object.keys(FRONT).indexOf(id)) * 60])
      .sort((a, b) => a[1] - b[1])
      .map(x => x[0]);
  const pickFront = (g, d, kind) => {
    const l = ready(g, kind, d);
    if (kind === 'bad' && l.includes('thief')) return 'thief';
    /* one of the three it's been longest since, so nobody can work out what's next */
    return l[floor(rnd(g) * min(3, l.length))] || null;
  };
  /* what next Sunday's is going to be. last: the kind this week is */
  const choose = (g, d, last) => {
    const u = rnd(g);
    if (d < 15) return pickFront(g, d, 'fun');
    if (u < 0.2) return pickFront(g, d, 'fun');
    /* the first few weeks are hard enough */
    const bad = last !== 'bad' && d > 15 && !S.trouble(g) && rnd(g) < 0.62;
    return (bad && pickFront(g, d, 'bad')) || pickFront(g, d, 'good') || pickFront(g, d, 'fun');
  };
  S.paperOn = (g, id) => !!(g.sun && g.sun.ev && g.sun.ev.id === id && g.day >= g.sun.ev.d && g.day < g.sun.ev.end);
  /* the front page changes. It's done before the day's worked out, because of the weather */
  const turn = g => {
    const s = g.sun,
      d = g.day,
      was = s.ev;
    /* hay takes two weeks to settle down, and nothing else happens on top of it */
    if (was && was.end > d) {
      s.front = { id: s.next && D.PAPER[s.next].kind === 'fun' ? s.next : pickFront(g, d, 'fun'), over: 0 };
      s.seen[s.front.id] = d;
      s.next = choose(g, d + 7, 'bad');
      return;
    }
    let id = s.next || (d === 8 ? 'marrow' : choose(g, d, was ? D.PAPER[was.id].kind : ''));
    /* things change in a week. If it can't happen now, or you're in trouble, it's something kinder */
    if (!can(g, id, d) || (D.PAPER[id].kind === 'bad' && S.trouble(g)))
      id = pickFront(g, d, 'good') || pickFront(g, d, 'fun');
    s.front = { id, over: was && D.PAPER[was.id].after ? was.id : 0 };
    s.seen[id] = d;
    s.ev = { id, d, end: d + (FRONT[id].days || 7) };
    if (FRONT[id].on) FRONT[id].on(g, d);
    s.next = s.ev.end > d + 7 ? pickFront(g, d + 7, 'fun') : choose(g, d + 7, D.PAPER[id].kind);
  };
  /* the inside pages */
  const inside = g => {
    const s = g.sun,
      d = g.day,
      gone = (g.gone || []).filter(r => r.day > 0 && r.day < d && d - r.day <= 7),
      last = gone[gone.length - 1],
      x = {
        n: S.weekOf(d),
        homes: gone.length,
        names: list(gone.slice(-4).map(r => r.name)),
        last: last ? last.name : '',
        day: last ? S.dayName(last.day) : '',
        rabbits: g.rab.filter(r => !S.away(r)).length + 1,
        all: g.homes,
        came: g.rab.filter(r => r.day && d - r.day <= 7 && r.day < d).length
      },
      fit = D.VILLAGE.filter(v => v.c(g, S, x)),
      story = fit.find(v => !s.v[v.id]) || fit.sort((a, b) => s.v[a.id] - s.v[b.id])[0],
      letters = D.EDITOR.map((l, i) => i).filter(i => !D.EDITOR[i][2] || D.EDITOR[i][2](g, S)),
      small = deal(g, 'smallad', D.SMALL.length),
      next = s.next && D.PAPER[s.next];
    s.v[story.id] = d;
    /* nobody's letter goes in twice till the rest have been */
    s.let = (s.let || []).filter(i => letters.includes(i));
    let left = letters.filter(i => !s.let.includes(i));
    if (!left.length) {
      s.let = [];
      left = letters;
    }
    const l = left[floor(rnd(g) * left.length)];
    s.let.push(l);
    s.p = {
      d,
      id: s.front.id,
      over: s.front.over,
      hint: next && next.hint ? s.next : 0,
      v: story.id,
      x,
      l,
      small: [small, (small + 5) % D.SMALL.length],
      w: [0, 1, 2, 3, 4, 5, 6].map(i => S.weather(g, d + i).k)
    };
  };
  S.paperHere = g => !!(g.sun && g.sun.p && g.sun.p.d === g.day && g.sun.read !== g.day);
  S.readPaper = g => {
    const first = g.sun.read !== g.day;
    g.sun.read = g.day;
    return first;
  };
  /* what's in it, in words */
  S.paperSays = g => {
    const p = g.sun.p;
    if (!p) return null;
    const v = D.VILLAGE.find(x => x.id === p.v),
      f = t => (typeof t === 'function' ? t(p.x) : t),
      l = D.EDITOR[p.l] || D.EDITOR[2],
      e = D.PAPER[p.id];
    return {
      id: p.id,
      n: p.x.n,
      kind: e.kind,
      h: e.h,
      t: e.t,
      does: e.does,
      round: e.round || '',
      hint: p.hint ? D.PAPER[p.hint].hint : null,
      after: p.over ? D.PAPER[p.over].after : null,
      v: [f(v.h), f(v.t)],
      l: [l[0].replace('{n}', p.x.rabbits), l[1]],
      small: p.small.map(i => D.SMALL[i]),
      w: p.w
    };
  };
  /* everybody's got a theory */
  S.theory = g => (S.paperOn(g, 'thief') ? D.THEORIES[(g.day + (g.seed % 97)) % D.THEORIES.length] : '');

  /* ---------- what each front page changes ---------- */
  /* it's any night from that Sunday to the next one, and they're found out in the morning */
  S.thiefAbout = g => {
    const t = g.sun && g.sun.thief;
    return t && g.day > t && g.day <= t + 7 ? K.thief : 0;
  };
  const weather = S.weather;
  S.weather = (g, d = g.day) => {
    const w = weather(g, d);
    return g.sun && g.sun.wet && g.sun.wet.includes(d) ? { k: 'rain', t: max(3, w.t - 3) } : w;
  };
  const supPrice = S.supPrice;
  S.supPrice = (g, k) => supPrice(g, k) * (k === 'hay' && S.paperOn(g, 'hay') ? K.hay : 1);
  const order = S.order;
  S.order = (g, l, fast) => {
    const c = order(g, l, fast);
    if (!fast && S.paperOn(g, 'drivers')) g.orders[g.orders.length - 1].day++;
    return c;
  };
  S.orderDays = g => (S.paperOn(g, 'drivers') ? 3 : 2);
  const newApp = S.newApp;
  S.newApp = (g, o = {}) => {
    if (
      o.pair === undefined &&
      S.paperOn(g, 'company') &&
      g.rab.some(r => r.pair && !r.away && S.isReady(g, r)) &&
      rnd(g) < 0.6
    )
      o = { ...o, pair: 1 };
    return newApp(g, o);
  };
  /* how many people go past the gate, how many things get left there, and whether it's cake they're after */
  S.footfall = g =>
    S.paperOn(g, 'road')
      ? K.road
      : S.paperOn(g, 'cake')
        ? K.cake
        : S.paperOn(g, 'coach') && S.wd(g.day) === 3
          ? K.coach
          : 1;
  S.moreOdds = g => (S.paperOn(g, 'clear') ? 2 : 0);
  S.wantsCake = g => S.paperOn(g, 'cake');
  S.tinLuck = g => (S.paperOn(g, 'scare') ? 1.5 : 1);

  /* ---------- Sunday morning, and Sunday night ---------- */
  S.isSunday = g => g.day > 7 && S.wd(g.day) === 0;
  const start = S.startDay;
  S.startDay = g => {
    const s = g.sun,
      sun = S.isSunday(g) && s.turned !== g.day;
    if (sun) {
      s.turned = g.day;
      turn(g);
    }
    start(g);
    if (!sun) return;
    envelopes(g);
    cards(g);
    inside(g);
  };
  const end = S.endDay;
  S.endDay = g => {
    const s = g.sun;
    /* anything you didn't get to pays itself, so nobody's caught out by a day that got away */
    if (s.card) S.takeCard(g);
    if (s.on.length) {
      for (const e of s.on.slice()) S.payBill(g, e);
      note(g, WORDS.sunday.paidThemselves);
    }
    return end(g);
  };
  const todo = S.todoLife;
  S.todoLife = (g, add) => {
    todo(g, add);
    if (S.paperHere(g)) add(WORDS.sunday.readThePaper, 'paper', 1);
    const n = S.onDesk(g);
    if (n) add(WORDS.sunday.openThePost(n), 'bills', 1);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
