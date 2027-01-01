/* The Lucky Lop: the first fortnight. Who comes on which day in a new rescue, so there's one new thing a day and nothing lands on top of anything else.
   After the last of them it's the story as it always was, in js/sim.js. The plan for it is docs/first-fortnight.md
   g.fort:
     on     1 in a rescue that started with this order. 0 in one from before it, which carries on with the order it had
     bring  { day, pen } once Sam's told you which morning they're coming
     sat    what you chose to do with your own Saturday: 'stall', 'fair' or 'home'. satDay: which day that was
     lamp   the day everybody came round with a lantern
     read   the day somebody stopped to read your sign, until you've been where you could hear them
     new    1 while there's a letter from Brenda about what's new, for a rescue from before all this */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has, out, you } = S.k,
    { floor, max } = Math;

  /* day: the first day they can come. at: what time, in minutes past midnight. if: what else it's waiting for.
     sat: only on a Saturday, and then before anybody else.
     Somebody you miss is there the next day instead, and everything after that moves along. Days 5, 8 and 10 have nobody down for them, so it catches up */
  const DAYS = (S.FORT = [
      { id: 'brenda', day: 3, at: 590 },
      { id: 'keith', day: 4, at: 600 },
      { id: 'bakes', day: 6, at: 840 },
      { id: 'table', day: 7, at: 565, if: g => !S.stallUp(g) },
      { id: 'box', day: 9, at: 560, if: g => S.stallUp(g) && g.day >= g.gs.on + 2 },
      { id: 'page', day: 11, at: 600 },
      { id: 'appeal', day: 11, at: 600 },
      { id: 'farmer', day: 12, at: 620 },
      { id: 'hand', day: 13, at: 620 },
      { id: 'own', day: 14, at: 450, sat: 1 }
    ]),
    /* the day Sam rings, and what time. The day the first family writes in. The day nobody rings about a rabbit before */
    SAM = [5, 930],
    FAMILY = 10,
    CALLS = 9,
    /* the first Saturday everybody comes round */
    LAMPS = 14;
  const none = on => ({ on, bring: null, sat: '', satDay: 0, lamp: 0, read: 0, new: 0 }),
    fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), fort: none(1) });
  S.check = g => {
    const had = g.fort,
      /* Brenda hasn't been to see them yet, so they can join in */
      joins = !g.won && !g.beats.brenda,
      o = check(g);
    g.fort = had ? { ...none(1), ...had } : { ...none(joins ? 1 : 0), new: joins ? 0 : 1 };
    return o;
  };
  S.newOrder = g => !!(g.fort && g.fort.on);
  const left = g => DAYS.filter(x => !g.beats[x.id]);
  /* is there still somebody down to come? Until they've all been, nobody else calls. Your own Saturday can wait for one without holding anybody up */
  S.led = g => S.newOrder(g) && left(g).some(x => !x.sat && (x.id !== 'table' || !S.stallUp(g)));
  S.fortNext = g => {
    if (!S.newOrder(g)) return null;
    const l = left(g).filter(x => x.day <= g.day && (!x.if || x.if(g))),
      own = l.find(x => x.sat);
    if (own && S.wd(g.day) === 6) return own;
    return l.find(x => !x.sat) || null;
  };

  /* ---------- what's open yet ----------
     Nothing's on the screen until somebody's brought it. A rescue from before all this has had every one of these since the third day */
  S.sellOpen = g => !!(g.fundOpen || g.beats.brenda);
  S.bakeOpen = g => !!(S.newOrder(g) ? g.beats.bakes : g.fundOpen);
  S.pageOpen = g => !S.newOrder(g) || !!g.beats.page;
  /* nobody to post for, and nobody asking you anything, until you've got a page */
  const canPost = S.canPost,
    daveDue = S.daveDue,
    mythDue = S.mythDue;
  S.canPost = g => S.pageOpen(g) && canPost(g);
  S.daveDue = g => (S.pageOpen(g) ? daveDue(g) : -1);
  S.mythDue = g => (S.pageOpen(g) ? mythDue(g) : -1);

  /* ---------- who comes ---------- */
  const beatFor = S.beatFor,
    beatAt = S.beatAt,
    samAt = S.samAt,
    famsFrom = S.famsFrom,
    famAt = S.famAt,
    askers = S.askers,
    ringer = S.ringer,
    postDay = S.postDay,
    weather = S.weather;
  S.beatFor = g => {
    const x = S.fortNext(g),
      /* a family who's been told which day to come for their own rabbit comes on it. Your Saturday can be the next one */
      told = (g.force || []).some(f => f.r && f.day <= g.day);
    if (x && x.sat && !told) return S.beatOf(x.id);
    if (!S.led(g)) return beatFor(g);
    const f = S.forced(g);
    return f !== undefined ? f : x ? S.beatOf(x.id) : null;
  };
  S.beatAt = (g, b) => {
    const x = S.newOrder(g) && DAYS.find(x => x.id === b.id);
    return x ? x.at : beatAt(g, b);
  };
  /* Sam rings in the afternoon of the fifth day. If there's no pen he can manage two more days, which is long enough to get the shed done */
  S.samAt = g =>
    S.newOrder(g) ? (!g.beats.sam && g.day >= SAM[0] && (S.newPen(g) || !has(g, 'fitout')) ? SAM[1] : 0) : samAt(g);
  S.famsFrom = g => (S.newOrder(g) ? FAMILY : famsFrom(g));
  S.famAt = g => (S.newOrder(g) ? 585 : famAt(g));
  /* the first few days are quiet: nobody at all, then only a question or two, and somebody with a rabbit once Sam's two have settled in */
  S.askers = (g, at, star, quiet) => {
    if (S.newOrder(g) && g.day < CALLS) {
      if (g.day < SAM[0]) return;
      star = 1;
    }
    askers(g, at, star, quiet);
  };
  /* and nobody rings for a chat, and the postman only fills the box, until there's a day with nothing else in it */
  const soon = g => S.newOrder(g) && g.day < CALLS;
  S.ringer = g => {
    if (!soon(g)) ringer(g);
  };
  S.postDay = g => {
    if (soon(g)) S.mail(g).st = '';
    else postDay(g);
  };
  /* it rains the day after you've sown something. It's dry for the first stall, and for the night everybody comes round.
     The first three days are sunny, so you get to see your yard, and there's a moon on your sign the night it goes up. And it's clear the night before
     the first family, for the stars (window.js) */
  S.weather = (g, d = g.day) => {
    const w = weather(g, d);
    if (!S.newOrder(g)) return w;
    if (d === 5) return { k: 'rain', t: 10 };
    const dry = d === 7 || d === LAMPS ? w.k === 'rain' : (d < 4 || d === FAMILY) && w.k !== 'sun' && w.k !== 'hot';
    return dry ? { k: 'sun', t: w.t + 2 } : w;
  };

  /* ---------- Sam's two come in the morning ---------- */
  const callDo = S.callDo,
    start = S.startDay,
    tomorrow = S.tomorrow,
    happen = S.happen;
  S.callDo = (g, c, ans) => {
    const o = callDo(g, c, ans);
    if (!S.newOrder(g) || c.star !== 'sam' || ans !== 'take' || o.no) return o;
    const i = g.q.findIndex(e => e.k === 'bring' && e.call === 'sam');
    /* before dinner there's time for them to come the same day */
    if (i < 0 || g.min < 780) return o;
    g.fort.bring = { day: g.day + 1, pen: g.q[i].pen };
    g.q.splice(i, 1);
    return { ...o, morning: 1 };
  };
  S.startDay = g => {
    const o = start(g),
      b = g.fort && g.fort.bring;
    if (!S.newOrder(g)) return o;
    if (b && b.day <= g.day) {
      g.fort.bring = null;
      g.q.push({ t: 600, k: 'bring', call: 'sam', c: null, pen: b.pen });
    }
    /* two people going past, who stop to read your sign */
    if (g.day === 2) g.q.push({ t: 905, k: 'readers' });
    return o;
  };
  S.happen = (g, e) => {
    if (e.k !== 'readers') return happen(g, e);
    g.fort.read = g.day;
  };
  S.tomorrow = g => {
    const l = tomorrow(g);
    if (g.fort && g.fort.bring && g.fort.bring.day === g.day) l.splice(1, 0, [WORDS.fortnight.samsComing, '']);
    return l;
  };

  /* the first six evenings, bedtime says the one thing that's really on its way. Nothing that might not happen, and nothing on a night that's gone wrong */
  S.tease = g => {
    const T = WORDS.fortnight.tease;
    if (!S.newOrder(g) || g.day < 3 || g.day > 8) return '';
    if (g.fort.bring && g.fort.bring.day === g.day) return WORDS.fortnight.samsComing;
    const x = S.fortNext(g);
    if (x) return T[x.id] || '';
    return g.day === 8 ? T.paper : S.samAt(g) ? T.sam : '';
  };

  /* ---------- the first family, all in one day ----------
     They write in the morning, there's one thing that isn't right, they ring back at dinner time, and they come for her in the afternoon */
  const newApp = S.newApp,
    appAsk = S.appAsk,
    appYes = S.appYes,
    homeDay = S.homeDay;
  S.newApp = (g, o = {}) => {
    const a = newApp(g, o);
    if (S.newOrder(g) && o.row === 'space' && o.i === 0) {
      a.quick = 1;
      /* and theirs is the right sort of home for whoever's been to the vet's and here the longest, which is nearly always Nutmeg. She may still want
         another day or two with you first */
      const r = g.rab
        .filter(r => !r.pair && !r.away && !r.q && !r.ill && r.jabs && r.neut)
        .sort((a, b) => a.day - b.day)[0];
      if (r && !S.fits(a, r)) {
        const l = D.HOMES.map((h, i) => i).filter(home => S.fits({ ...a, home }, r));
        if (l.length) a.home = l[floor(S.hash(g.seed, g.day, 7) * l.length)];
      }
    }
    return a;
  };
  S.appAsk = (g, a, marks) => {
    const o = appAsk(g, a, marks);
    if (!a.quick || o.gone || g.min > 900) return o;
    a.back = g.day;
    g.q.push({ t: max(745, g.min + 60), k: 'appback', id: a.id });
    return { ...o, back: a.back };
  };
  /* what time a family comes. It's two o'clock, unless they're coming the same day as you said yes */
  S.homeAt = (g, a) => (g.q.find(e => e.k === 'goodbye' && e.id === a.id && a.when === g.day) || { t: 840 }).t;
  const sameDay = (g, a) =>
    a.quick && g.min <= 980 && !((g.pause || 0) > g.day) && S.timed(g, g.day, a).length < S.TIMED;
  S.homeDay = (g, a) => (sameDay(g, a) ? g.day : homeDay(g, a));
  S.appYes = (g, a, id) => {
    const today = sameDay(g, a),
      o = appYes(g, a, id);
    if (!today) return o;
    a.when = g.day;
    g.q.push({ t: max(870, g.min + 75), k: 'goodbye', id: a.id });
    return { ...o, day: g.day };
  };

  /* ---------- what each of them starts ---------- */
  const beatDone = S.beatDone;
  S.beatDone = (g, id, fx) => {
    beatDone(g, id, fx);
    if (id === 'appeal' || (id === 'brenda' && !S.newOrder(g))) g.fundOpen = 1;
    if (!S.newOrder(g)) return;
    /* she has a look round the shed while you're at the computer. If it's got too late for that, it's another day */
    if (id === 'page' && !g.beats.appeal && g.min < 1050) g.q.push({ t: g.min + 40, k: 'beat', id: 'appeal' });
    if (id === 'page') firstPhoto(g);
    /* you say what she does, so nobody announces it until you have. If you never get round to it, she picks for herself */
    if (id === 'hand') S.join(g, 'brenda', 1);
    if (id === 'own') {
      g.fort.sat = (fx && fx.sat) || 'home';
      g.fort.satDay = g.day;
      if (g.fort.sat === 'home') outToday(g);
      if (g.fort.sat === 'fair' && !g.plan) S.planEvent(g, { k: 'boot', why: 'vet', posters: 0, leaf: 0, day: g.day });
    }
  };
  /* what goes on your page first: whoever's gone home, with the family they went with. If nobody has, it's somebody who's here */
  const firstPhoto = g => {
    const r = g.gone[0] || g.rab.find(r => !S.away(r) && !r.ill) || g.rab[0];
    if (!r) return;
    g.album = g.album || [];
    g.album.push({
      ...(g.gone.length ? { k: 'home', fam: r.fam } : { k: 'flop' }),
      n: r.name,
      sex: r.sex,
      coat: r.coat,
      day: g.gone.length ? r.day : g.day,
      id: g.uid++
    });
    if (g.album.length > 8) g.album.shift();
  };
  /* the photo she's brought you to the computer for */
  S.firstPhoto = g => (S.newOrder(g) && !g.posts && (g.album || []).length ? g.album[g.album.length - 1] : null);
  const post = S.post,
    under = S.under;
  S.post = (g, ph, ok, t) => {
    const first = S.newOrder(g) && !g.posts,
      o = post(g, ph, ok, t);
    if (ph.fam !== undefined) g.feed[0].fam = ph.fam;
    if (first) g.feed[0].first = 1;
    return o;
  };
  /* Brenda's sister said she'd believe it when she saw it. So she's the first to say something */
  S.under = (g, f) => {
    const u = under(g, f);
    if (f.first) u.l.unshift(['brenda', D.SISTER[f.ok ? 'yes' : 'no']]);
    return u;
  };
  /* Brenda's told everybody you're out, so whoever was going to ring rings tomorrow */
  const outToday = g => {
    const l = g.q.filter(e => (e.k === 'ring' || e.k === 'knock') && e.c && !e.c.star);
    g.q = g.q.filter(e => !l.includes(e));
    for (const e of l) if (!S.chatty(e.c)) g.later.push({ day: g.day + 1, c: e.c });
  };
  /* she only asks on a Saturday. If you never got to her, she asks again on the next one */
  const endDay = S.endDay;
  S.endDay = g => {
    const o = endDay(g);
    if (g.wait === 'own') g.wait = null;
    /* it's already tomorrow, as far as the rescue knows */
    if (!o.over) {
      o.tease = S.tease(g);
      o.next = o.next.filter(x => x[0] !== o.tease);
    }
    return o;
  };
  /* what you chose to do with your Saturday, if that's today */
  S.satIs = (g, k) => !!g.fort && g.fort.satDay === g.day && g.fort.sat === k;
  const footfall = S.footfall,
    softly = S.softly;
  S.footfall = g => footfall(g) * (S.satIs(g, 'stall') ? 1.25 : 1);
  S.softly = (g, r) => softly(g, r) * (S.satIs(g, 'home') ? 1.4 : 1);

  /* ---------- the sign on the land next door ----------
     Mr Oddy knocks the first one in. Only the next bit of land that isn't yours has one: the meadow, then the long field, then the orchard */
  S.LANDS = ['meadow', 'field', 'orchard'];
  S.landSign = g => (g.beats.farmer && S.LANDS.find(k => S.landStage(g, k) < 0)) || '';

  /* ---------- the night everybody comes round ----------
     The first Saturday from day 14, whatever sort of Saturday it's been. It takes the place of that night's evening.
     Never on a night when somebody's really poorly, there's a letter about closing, or you've been out at a music night: it waits a week */
  const nightOut = g => [g.plan, g.lastEvent].some(x => x && x.k === 'night' && x.day === g.day);
  S.lampDue = g =>
    !!g.fort &&
    !g.fort.lamp &&
    g.day >= LAMPS &&
    S.wd(g.day) === 6 &&
    !g.letter &&
    !g.over &&
    !(g.pause > g.day) &&
    !nightOut(g) &&
    S.eveningOn(g);
  /* who's there: everybody you've met, and the one you've known longest first. Sam counts from the day they brought you Bramble and Wilf */
  S.lampWho = g => {
    const day = k => S.metOn(g, k) || (k === 'sam' && g.beats.sam1) || 0;
    return S.FOLK.filter(day).sort((a, b) => day(a) - day(b));
  };
  S.lampDone = g => {
    g.fort.lamp = g.day;
    g.nights.hard = 0;
    you(g, 14);
    for (const h of g.help) h.mood = Math.min(100, h.mood + 15);
    g.good = Math.min(6, g.good + 0.5);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
