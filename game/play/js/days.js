/* The Lucky Lop: one special day a week, the tools, and Brenda in the yard of an afternoon.
   A special day always has a reason and is always a choice. It waits three days, then quietly passes. Nothing is lost by leaving it.
   A tool never takes a press away. It reaches further, or lets you do something you could not do before */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { has, you, well } = S.k,
    { max, min } = Math;
  const dice = (g, n) => S.hash(g.seed, g.day, 700 + n),
    se = g => S.season(g.day),
    sd = g => S.sd(g.day),
    wet = (g, d = g.day) => ['rain', 'snow'].includes(S.weather(g, d).k);
  const fit = r => !S.away(r) && !r.q && !r.kits && !r.ill && !(r.rest > 0);

  /* ---------- the special days ---------- */
  /* line: on the list in the corner. t: when in the day. dry: only out of the rain. gap: days before it can come round again. mins: what it takes */
  D.DAYS = {
    walk: {
      n: WORDS.days.dandelionWalk,
      news: WORDS.days.brendaIsOffTo,
      line: WORDS.days.dandelionsWithBrenda,
      pic: 'basket',
      t: [570, 1000],
      dry: 1,
      gap: 12,
      w: 2,
      mins: 45,
      if: g => g.beats.brenda && se(g) < 2,
      say: [WORDS.days.theLaneIsYellow, WORDS.days.iHaveASpare],
      go: WORDS.days.comeOnThen,
      end: [WORDS.days.backByTheGate]
    },
    brush: {
      n: WORDS.days.brushingDay,
      news: WORDS.days.everybodyIsMoultingThe,
      line: WORDS.days.brushingDay,
      pic: 'brush',
      t: [540, 1040],
      gap: 16,
      w: 3,
      mins: 40,
      if: g => S.moult(g) && S.brushList(g).length > 1,
      say: [WORDS.days.everybodyIsGrowingA, WORDS.days.theOldOneIs],
      go: WORDS.days.fetchTheBrush
    },
    photo: {
      n: WORDS.days.aPhotoOfEverybody,
      news: WORDS.days.everybodyIsHereAt,
      line: WORDS.days.aPhotoOfEverybody,
      pic: 'photo',
      t: [540, 1010],
      dry: 1,
      gap: 18,
      w: 1.4,
      mins: 30,
      if: g => S.photoList(g).length >= 4,
      say: [WORDS.days.everybodyIsHereThat, WORDS.days.shallWeGetOne],
      go: WORDS.days.lineThemUp
    },
    leaves: {
      n: 'Leaves',
      news: WORDS.days.theLeavesHaveCome,
      line: WORDS.days.sweepUpTheLeaves,
      pic: 'leaf',
      t: [500, 1040],
      dry: 1,
      gap: 9,
      w: 2.4,
      mins: 5,
      if: g => se(g) === 2 && sd(g) > 3
    },
    lights: {
      n: 'Lights',
      news: WORDS.days.itIsGettingDark,
      line: WORDS.days.putTheLightsUp,
      pic: 'star',
      t: [540, 1080],
      gap: 40,
      w: 9,
      mins: 30,
      if: g => se(g) === 3 && sd(g) < 9 && !S.lights(g),
      say: [WORDS.days.itIsDarkBy, WORDS.days.thereIsABox],
      go: WORDS.days.getTheBoxOut
    }
  };
  S.sp = g => (g.sp = g.sp || { now: null, last: {}, next: 9, done: 0 });
  /* offered once a week, on a quiet morning. Not on the day of an event, and not while somebody is poorly */
  S.spDay = g => {
    const s = S.sp(g);
    if (s.now && g.day > s.now.until) s.now = null;
    if (
      s.now ||
      g.over ||
      g.opening < 9 ||
      g.day < s.next ||
      S.hardDay(g) ||
      (g.plan && g.plan.day === g.day) ||
      S.bigDay(g) ||
      (g.morn && g.morn.day === g.day)
    )
      return;
    const l = Object.keys(D.DAYS).filter(k => {
      const u = D.DAYS[k];
      return (
        (s.last[k] === undefined || g.day - s.last[k] >= u.gap) && !(u.dry && wet(g) && wet(g, g.day + 1)) && u.if(g)
      );
    });
    if (!l.length) return;
    const W = l.map(k => D.DAYS[k].w / (1 + (s.last[k] === undefined ? 0 : 0.6))),
      sum = W.reduce((a, b) => a + b, 0);
    let t = dice(g, 1) * sum,
      i = 0;
    while (i < l.length - 1 && (t -= W[i]) >= 0) i++;
    s.now = { k: l[i], day: g.day, until: g.day + 2 };
    s.next = g.day + 7;
    if (l[i] === 'leaves') s.now.left = [0, 1, 2, 3, 4, 5];
    g.out.push({ k: 'spday', d: l[i] });
  };
  /* the one that can be done this minute, or null */
  S.spOn = g => {
    const s = g.sp && g.sp.now;
    if (!s || g.over || S.canGo(g) || S.bigDay(g)) return null;
    if (g.plan && g.plan.day === g.day && g.min > 540 && g.min < 900) return null;
    const u = D.DAYS[s.k];
    return g.min >= u.t[0] &&
      g.min < u.t[1] &&
      !(u.dry && wet(g)) &&
      !(s.k === 'brush' && !S.brushList(g).length) &&
      !(s.k === 'photo' && S.photoList(g).length < 3)
      ? s
      : null;
  };
  const done = (g, k) => {
    const s = S.sp(g);
    s.last[k] = g.day;
    s.done++;
    s.now = null;
    you(g, 6);
    S.tick(g, D.DAYS[k].mins);
  };
  /* a basket of dandelions is a basket nobody had to buy */
  S.walkDone = (g, n) => {
    done(g, 'walk');
    const q = min(8, n);
    if (q) S.stock(g, 'greens', q, 'picked');
    for (const r of [g.ivy, ...g.rab]) if (q && !S.away(r) && !r.ill) well(r, 1);
    return q;
  };
  S.photoList = g => g.rab.filter(r => fit(r) && !S.isQuar(r.pen) && r.pen !== 'X');
  /* l: who is where, and who was looking. Kept in the scrapbook, and the newest one goes up on the wall */
  S.photoDone = (g, l) => {
    done(g, 'photo');
    const n = l.filter(x => x.look).length;
    (g.group = g.group || []).push({ day: g.day, l, n });
    if (g.group.length > 8) g.group.shift();
    g.S += 0.3 + n * 0.12;
    return n;
  };
  S.sweep = (g, i) => {
    const s = g.sp.now;
    s.left = s.left.filter(x => x !== i);
    S.tick(g, 5);
    if (s.left.length) return 0;
    done(g, 'leaves');
    g.muckpile = (g.muckpile || 0) + 2;
    g.leafpile = g.day;
    return 1;
  };
  S.lightsDone = (g, c) => {
    done(g, 'lights');
    g.lights = { c, day: g.day };
  };
  S.lights = g => (g.lights && se(g) === 3 && g.day - g.lights.day < 14 ? g.lights.c : null);
  S.brushNo = (g, r) =>
    S.away(r) || r.kits
      ? WORDS.days.notNow
      : r.ill
        ? 'Poorly'
        : r.rest > 0
          ? 'Resting'
          : r.hearts < 1
            ? WORDS.days.doesNotKnowYou
            : r.brushed && g.day - r.brushed < 3
              ? 'Brushed ' + (r.brushed === g.day ? 'today' : 'lately')
              : '';
  S.brushList = g =>
    g.rab
      .filter(r => !S.brushNo(g, r) && fit(r))
      .sort((a, b) => b.coat.fur - a.coat.fur)
      .slice(0, 4);
  /* a knot shows itself when the brush stops */
  S.brushed = (g, r, day) => {
    r.brushed = g.day;
    S.warm(g, r, 0.12);
    well(r, 3);
    if (!day) S.tick(g, 12);
    const m = r.sign && r.sign.k === 'mat' && !r.sign.seen;
    if (m) {
      r.sign.seen = g.day;
      g.stats.spotted++;
    }
    return m ? 1 : 0;
  };
  S.brushDay = g => {
    done(g, 'brush');
    if (!S.tool(g, 'brush')) S.toolGive(g, 'brush', 1);
  };

  /* ---------- the tools: each one from somebody, for a reason ---------- */
  D.TOOLS = {
    barrow: {
      n: WORDS.days.theBarrow,
      who: 'keith',
      if: g => g.beats.keith && g.day - g.beats.keith > 1,
      say: [WORDS.days.iHaveMendedYour, WORDS.days.takeItRoundWith],
      does: WORDS.days.takeItOnThe
    },
    broom: {
      n: WORDS.days.theGoodBroom,
      who: 'brenda',
      if: g => has(g, 'fitout') && g.beats.brenda,
      say: [WORDS.days.lookWhatWasBehind, WORDS.days.thatIsAProper],
      does: WORDS.days.itReachesFurtherSo
    },
    can: {
      n: WORDS.days.theLongSpoutedCan,
      who: 'keith',
      if: g => g.bedDay && g.day - g.bedDay > 1 && g.beats.keith,
      say: [WORDS.days.youCannotGrowThings, WORDS.days.longSpoutYouWill],
      does: WORDS.days.itReachesFurtherSoYou
    },
    brush: {
      n: WORDS.days.theSoftBrush,
      who: WORDS.days.theGroomer,
      if: g => (g.combed || 0) > 0 && g.day > g.combed,
      say: [WORDS.days.aKnotLikeThat, WORDS.days.littleAndOftenHave],
      does: WORDS.days.brushAnybodyWhoTrusts
    },
    lantern: {
      n: WORDS.days.brendasLantern,
      who: 'brenda',
      if: g => g.beats.brenda && ((se(g) === 2 && sd(g) > 7) || se(g) === 3),
      say: [WORDS.days.youWillBeDoing, WORDS.days.thisWasMyFathers],
      does: WORDS.days.itLightsItselfAt
    },
    bag: {
      n: WORDS.days.theVetsOldBag,
      who: 'vet',
      if: g => S.vetLv(g) > 1,
      say: [WORDS.days.iHaveANew, WORDS.days.youNoticeThingsYou],
      does: WORDS.days.aLittleLightAnd
    }
  };
  S.tool = (g, k) => !!(g.tools && g.tools[k]);
  S.toolGive = (g, k, quiet) => {
    (g.tools = g.tools || {})[k] = g.day;
    g.toolLast = g.day;
    if (g.toolAt === k) g.toolAt = null;
    if (!quiet) you(g, 3);
  };
  /* one at a time, a few days apart, waiting by the shed door until you pick it up */
  S.toolDay = g => {
    if (g.toolAt || g.over || g.opening < 9 || (g.day - (g.toolLast || 0) < 4 && g.toolLast)) return;
    const k = Object.keys(D.TOOLS).find(k => !S.tool(g, k) && D.TOOLS[k].if(g));
    if (k) g.toolAt = k;
  };
  /* what the barrow brings back goes on the heap */
  S.tip = (g, n) => {
    g.muckpile = (g.muckpile || 0) + n / 4;
    return n;
  };

  S.goneLately = g => {
    const r = g.gone[g.gone.length - 1];
    return r && g.day - r.day < 5 ? r : null;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
