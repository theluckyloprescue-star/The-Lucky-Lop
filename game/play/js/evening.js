/* The Lucky Lop: evenings. One quiet thing before bed, what you turn out to like, Brenda's soup, and where you'd got to when you've been away.
   Rules only: the words are in words/evening.js, and the pictures are in ../evening.js.
   There's never a best one, and nothing on the screen puts a number on them. They only leave you in different states.
     film   you sleep on it, and whatever's on your mind weighs half as much the day after
     bake   that day's batch, without using up any of the day
     friend the next bit of somebody's story
     catch  whatever's left gets done. With nothing left, tomorrow's got a head start. You never sat down, though
     early  the most rested you can be
   g.nights:
     log    the last fourteen: [[day, which]]
     n      how many of each there've ever been
     saw    { who: the day you were last round there }. pals: { who: how much of their story you've had }
     ease   the day that's easier because of last night's film
     ahead  how many jobs are done for tomorrow already
     hard   how many days running you've ended frazzled. soup: the day of the last soup
     book   the last night somebody looked through the scrapbook with you, instead of you going round to theirs
     thing  what you like. since: the day it was noticed. give: a present on its way, { k, i }. got: { which: how many presents } */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { you, deal, trust } = S.k,
    { hash } = S,
    { min } = Math;

  /* rest: what each one adds to a night's sleep. more: how much better it is once it's your thing. jobs: how many you can do of an evening
     thing: how many of the last fourteen make it your thing. gifts: how many more of them until the next present
     away: how many days before somebody tells you where you'd got to */
  const K = (S.EVE = {
    from: 9,
    rest: { film: 3, bake: 0, friend: 4, catch: -8, early: 14 },
    more: 1.5,
    jobs: 10,
    thing: 6,
    gifts: [0, 8, 20],
    soup: { rest: 20, jobs: 8, every: 7, from: 1020 },
    book: 7,
    away: 3
  });
  S.EVENINGS = ['film', 'bake', 'friend', 'catch', 'early'];
  const none = () => ({
      log: [],
      n: {},
      saw: {},
      pals: {},
      ease: 0,
      ahead: 0,
      hard: 0,
      soup: 0,
      book: 0,
      thing: '',
      since: 0,
      give: null,
      got: {}
    }),
    fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), nights: none() });
  S.check = g => {
    const o = check(g);
    g.nights = { ...none(), ...g.nights };
    /* these cards used to say "home" and nothing else */
    for (const x of g.givers || [])
      if (x.ty === 'home')
        x.ty = (
          Object.values(D.THING)
            .flatMap(t => t.gifts)
            .find(y => y.n === x.gave) || D.THING.film.gifts[0]
        ).ty;
    return o;
  };

  /* ---------- which ones there are tonight ----------
     No evening at all while somebody can't wait for the vet. That isn't a night for a film */
  S.eveningOn = g => g.opening >= 9 && g.day >= K.from && !g.rab.some(r => !S.away(r) && S.ails(r).some(S.cantWait));
  const known = g => Object.keys(D.EVE).filter(k => S.metOn(g, k));
  /* whoever you haven't been round to for longest */
  S.friendTonight = g =>
    known(g).sort(
      (a, b) =>
        (g.nights.saw[a] || 0) - (g.nights.saw[b] || 0) ||
        hash(g.seed, g.day, D.EVE[a].id) - hash(g.seed, g.day, D.EVE[b].id)
    )[0] || '';
  /* one evening a week, if somebody who helps is still in, it's the scrapbook with them instead */
  S.bookNight = g => {
    const k = S.bookWith(g);
    return k && S.metOn(g, k) && g.day - g.nights.book >= K.book ? k : '';
  };
  /* everything there is still to do, with the evening's round in it even if it's only two o'clock */
  S.eveLeft = g => g.pens.reduce((n, p) => n + S.jobs(g, p, 1).length, 0);
  const cakes = g => Object.keys(D.MADE).filter(k => D.MADE[k].bake && !S.madeNo(g, k));
  /* what's on tonight, so the card can show it: the next film off the pile, and whatever there's least of in the box */
  S.filmTonight = g => {
    const i = deal(g, 'film', D.FILMS.length);
    g.decks.film.push(i);
    return i;
  };
  S.bakeTonight = g => {
    const n = k => (g.made || []).filter(m => m.k === k).length;
    return cakes(g).sort((a, b) => n(a) - n(b) || hash(g.seed, g.day, a.length) - hash(g.seed, g.day, b.length))[0];
  };
  /* why not, in the same words the table and the workbench use */
  S.eveningNo = (g, k) =>
    k === 'bake'
      ? S.canMake(g) || (cakes(g).length ? '' : S.madeNo(g, 'cup'))
      : k === 'friend' && !S.friendTonight(g)
        ? WORDS.evening.nobodyYet
        : '';

  /* ---------- doing one ----------
     Before the day's added up, so a job you catch up on isn't one you missed. pal: who's got the scrapbook out with you, if that's what it is
     Gives back { k, who, t: what happens, a line or [who, line] } and whatever its picture needs to know */
  const jobs = (g, most) => {
    let n = 0;
    for (const p of g.pens)
      for (const j of S.jobs(g, p, 1)) {
        if (n >= most) return n;
        if (S.use(g, p, j).ok) n++;
      }
    return n;
  };
  const DO = {
    film(g, more) {
      const i = deal(g, 'film', D.FILMS.length),
        f = D.FILMS[i];
      g.nights.ease = g.day + 1;
      if (g.ivy.sat !== g.day) g.ivy.sat = g.day;
      return { i, n: f.n, t: [...f.t, f.end].filter(Boolean).map(t => [0, t]), more };
    },
    bake(g, more) {
      const k = S.bakeTonight(g),
        q = more || hash(g.seed, g.day, 55) < 0.35 ? 3 : 2,
        t = D.BAKING[deal(g, 'baking', D.BAKING.length)],
        c = D.BAKED[k];
      S.madeIt(g, k, q, null, null, 1);
      /* the second tin */
      if ((g.nights.got.bake || 0) > 1) g.made[g.made.length - 1].n += 2;
      return { cake: k, q, t: [t, c[deal(g, 'baked' + k, c.length)]].map(t => [0, t]) };
    },
    friend(g, more, pal) {
      if (pal) {
        /* the rest of what it does you both good is in S.bookLooked, for having got the book out at all */
        const h = S.helper(g, pal);
        if (h) h.mood = min(100, h.mood + 11);
        g.nights.book = g.day;
        trust(g, 0.03);
        return { who: pal, book: 1, t: [] };
      }
      const who = S.friendTonight(g),
        w = D.EVE[who],
        i = g.nights.pals[who] || 0,
        /* the story first. After that, which of the others it is */
        m = i < w.l.length ? 0 : deal(g, 'eve' + who, w.more.length),
        l = i < w.l.length ? w.l[i] : [[0, w.more[m]]],
        h = S.helper(g, who);
      g.nights.saw[who] = g.day;
      if (i < w.l.length) g.nights.pals[who] = i + 1;
      if (h) h.mood = min(100, h.mood + 15);
      else g.good = min(6, g.good + 0.2);
      trust(g, 0.03);
      return { who, i, m, last: i === w.l.length - 1, t: l };
    },
    catch(g, more) {
      const most = more ? K.jobs * K.more : K.jobs,
        left = S.eveLeft(g),
        n = jobs(g, most);
      if (!left) g.nights.ahead = most;
      const l = left ? D.CATCHUP.left : D.CATCHUP.ahead,
        /* some of it's still not done, so nobody says that it is */
        some = left && S.eveLeft(g) > 0,
        one = (k, l) => {
          for (let i = 0; ; i++) {
            const n = deal(g, k, l.length);
            if (!some || !D.CATCHUP.done.includes(l[n]) || i > l.length) return l[n];
          }
        };
      return { n, left, t: [one(left ? 'catchl' : 'catcha', l), one('catche', D.CATCHUP.after)].map(t => [0, t]) };
    },
    early(g) {
      return { t: [[0, D.EARLY[deal(g, 'early', D.EARLY.length)]]] };
    }
  };
  S.evening = (g, k, pal) => {
    if (!DO[k] || (!pal && S.eveningNo(g, k))) return null;
    const N = g.nights,
      more = N.thing === k ? 1 : 0,
      o = { k, more, ...DO[k](g, more, pal) },
      r = pal ? 0 : K.rest[k];
    you(g, r > 0 && more ? r * K.more : r);
    if (k === 'bake' && more) you(g, 5);
    N.n[k] = (N.n[k] || 0) + 1;
    N.log = [...N.log, [g.day, k]].slice(-14);
    likes(g, k);
    return o;
  };

  /* ---------- what you like ----------
     Nobody asks. After a fortnight of evenings, whatever you keep choosing is your thing. It does you a bit more good, and somebody brings you something for it */
  const likes = (g, k) => {
    const N = g.nights;
    if (N.log.length < 14 || N.give) return;
    if (N.thing !== k) {
      if (N.log.filter(x => x[1] === k).length < K.thing || (N.since && g.day - N.since < 14)) return;
      N.thing = k;
      N.since = g.day;
      N.from = N.n[k];
      if (!N.got[k]) N.give = { k, i: 0 };
      return;
    }
    const i = N.got[k] || 0;
    if (i < D.THING[k].gifts.length && N.n[k] - N.from >= K.gifts[i]) N.give = { k, i };
  };
  /* the present, the morning after: { who, t: what they say, n: what it is, first } */
  S.thingDue = g => {
    const w = g.nights.give;
    if (!w) return null;
    const x = D.THING[w.k].gifts[w.i],
      who = S.metOn(g, x.who) ? x.who : 'brenda';
    return { k: w.k, i: w.i, who, n: x.n, ty: x.ty, t: who === x.who ? x.t : D.THING[w.k].any, first: !w.i };
  };
  S.thingTake = g => {
    const x = S.thingDue(g);
    if (!x) return null;
    g.nights.give = null;
    g.nights.got[x.k] = x.i + 1;
    S.owed(g, S.nm(x.who), x.n, x.ty);
    return x;
  };

  /* ---------- two bad days running, and Brenda's at the gate with a pan ----------
     She asks. You can always say no */
  S.soupDue = g =>
    !!g.beats.brenda &&
    g.min >= K.soup.from &&
    S.eveningOn(g) &&
    g.nights.hard > 0 &&
    S.mugOf(g) === 'frazzled' &&
    (!g.nights.soup || g.day - g.nights.soup >= K.soup.every);
  S.soupStep = g => !!g.nights && g.nights.step === g.day;
  S.soup = (g, yes) => {
    const N = g.nights;
    N.soup = g.day;
    /* it's on the step, if you change your mind */
    if (!yes) {
      N.step = g.day;
      return null;
    }
    N.step = 0;
    const n = jobs(g, K.soup.jobs);
    you(g, K.soup.rest);
    N.ease = g.day + 1;
    N.hard = 0;
    N.log = [...N.log, [g.day, 'soup']].slice(-14);
    const l = D.SOUP.done;
    return {
      k: 'soup',
      who: 'brenda',
      n,
      t: [...l[deal(g, 'soup', l.length)], ...(n && !S.eveLeft(g) ? [[0, D.SOUP.jobs]] : [])]
    };
  };

  /* ---------- day by day ---------- */
  const start = S.startDay,
    end = S.endDay;
  S.endDay = g => {
    const m = S.mugOf(g);
    g.nights.hard = m === 'frazzled' ? g.nights.hard + 1 : 0;
    return end(g);
  };
  S.startDay = g => {
    const o = start(g),
      N = g.nights;
    if (N.ahead) {
      let n = N.ahead;
      N.ahead = 0;
      for (const j of ['hay', 'water'])
        for (const p of g.pens) if (n > 0 && S.jobs(g, p).includes(j) && S.use(g, p, j).ok) n--;
    }
    return o;
  };

  /* ---------- where you'd got to ----------
     Three things to say to somebody who hasn't opened the game for a few days. Never how long it's been, and never that anybody missed them */
  S.soFar = g => {
    const her = !!g.beats.brenda,
      near = S.goals(g).filter(x => !x.ok && !x.last),
      ill = g.rab.find(r => !S.away(r) && S.ail(r)),
      here = g.rab.filter(r => !S.away(r)),
      ready = here.find(r => S.isReady(g, r)),
      quar = here.find(r => S.isQuar(r.pen)),
      sat = g.plan && g.plan.day >= g.day ? g.plan : null,
      big = S.bandNext(g),
      fam = g.apps.filter(a => a.st === 'booked' && !S.famWaits(g, a)).sort((a, b) => a.when - b.when)[0],
      who = fam && D.FAMILIES[fam.fam][0],
      on = d =>
        d === g.day
          ? WORDS.evening.today
          : d === g.day + 1
            ? WORDS.evening.tomorrow
            : WORDS.evening.onDay(S.dayName(d));
    return [
      g.letter
        ? WORDS.evening.farLetter
        : g.won
          ? WORDS.evening.farWon(g.homes)
          : near.length
            ? WORDS.evening.farNext(D.CHAPTERS[g.ch].n, near[0].t[0].toLowerCase() + near[0].t.slice(1), her)
            : WORDS.evening.farReady,
      ill
        ? WORDS.evening.farIll(ill.name)
        : quar
          ? WORDS.evening.farNew(quar.name)
          : ready
            ? WORDS.evening.farHome(ready.name)
            : here.length
              ? WORDS.evening.farHere(here.length)
              : WORDS.evening.farEmpty,
      big && !(sat && sat.day < big[1])
        ? WORDS.evening.farShow(big[0], on(big[1]))
        : sat
          ? WORDS.evening.farPlan(D.EVENTS[sat.k].n.toLowerCase(), on(sat.day))
          : fam
            ? WORDS.evening.farFamily(who, on(fam.when), / and |^The /.test(who))
            : S.onDesk(g)
              ? WORDS.evening.farPost(her)
              : WORDS.evening.farQuiet
    ];
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
