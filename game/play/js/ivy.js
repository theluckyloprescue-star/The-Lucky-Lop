/* The Lucky Lop: time with Ivy. Her moods, what she will put up with, and how many treats are too many.
   She is always in the mood for a treat. Treats never buy affection: noticing how she feels does.
   Treat advice follows theluckylop.co.uk: safe leaves are fine most days, sugary things are a small piece now and then */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { out, note, well } = S.k,
    { hash } = S;

  /* lines from before that do not fit somebody sitting in front of you */
  const AWAY = /back on you|other way|sideways|asleep|eating/;
  /* ---------- her mood today, always for a reason ---------- */
  const day = g => {
    if (!g.it || g.it.day !== g.day) g.it = { day: g.day, leaf: 0, sugar: 0, brush: 0, done: 0, full: 0 };
    return g.it;
  };
  S.ivyDay = day;
  const pers = g => (g.ivys = g.ivys || { sugar: [], ban: 0, brushed: 0 });
  S.ivyMood = g => {
    const p = S.pen(g, 'ivy'),
      h = hash(g.seed, g.day, 71),
      it = day(g),
      N = D.IVYT.no;
    if (it.done || (g.ivy.sat === g.day && g.day > 2)) return { k: 'no', why: 'done', t: N.done };
    if (!p.j.hay) return { k: 'no', why: 'food', t: N.food };
    if (S.weather(g).k === 'hot' && !S.cooled(g, p)) return { k: 'no', why: 'hot', t: N.hot };
    if (g.min >= 780 && g.min < 900 && hash(g.seed, g.day, 72) < 0.4) return { k: 'no', why: 'sleep', t: N.sleep };
    if ((g.today.newbie || g.rab.some(r => r.in === g.day)) && h < 0.4) return { k: 'no', why: 'fresh', t: N.fresh };
    if (h > 0.87) return { k: 'no', why: 'busy', t: N.busy[g.day % N.busy.length] };
    /* the first few times, a line that says how to read her. After that, whatever she is up to */
    const l = D.IVYMOMENTS.filter(m => m.lv <= g.ivy.lv && !AWAY.test(m.d)),
      m = l[(g.day * 7 + g.seed) % l.length];
    return ((g.ivys && g.ivys.n) || 0) < 4 || g.day % 3 === 0
      ? { k: 'yes', why: '', t: D.IVYT.yes[(g.day + g.seed) % D.IVYT.yes.length] }
      : { k: 'yes', why: '', t: m.d, bye: m.w };
  };
  /* ---------- the four flowers ----------
     One new thing to say a day, and nothing twice until it has all been said. near: she is close enough to come and sit with you */
  const WHEN = {
    first: g => !Object.keys(g.fl.seen).length,
    spring: g => S.season(g.day) === 0,
    summer: g => S.season(g.day) === 1,
    autumn: g => S.season(g.day) === 2,
    winter: g => S.season(g.day) === 3,
    rain: g => S.weather(g).k === 'rain',
    snow: g => S.weather(g).k === 'snow',
    hot: g => S.weather(g).k === 'hot',
    goodbye: g => g.gone.some(x => x.day === g.day),
    evening: g => g.min >= 1110,
    keith: g => !!S.helper(g, 'keith')
  };
  S.flowers = (g, near) => {
    const f = (g.fl = g.fl || { day: 0, i: 0, seen: {} }),
      L = D.FLOWERS,
      fits = x => (!x.beside || near) && (x.lv || 0) <= g.ivy.lv && (!x.when || WHEN[x.when](g));
    if (f.day === g.day && L[f.i] && (!L[f.i].beside || near)) return L[f.i];
    /* the first look, then today's weather and news, then the season, then anything */
    const rank = x => ['first', 'goodbye', 'snow', 'rain', 'hot', 'evening'].indexOf(x.when) + 1 || (x.when ? 8 : 9),
      l = L.map((x, i) => [x, i])
        .filter(([x]) => x.when !== 'first' && fits(x))
        .sort((a, b) => (f.seen[a[1]] || 0) - (f.seen[b[1]] || 0) || rank(a[0]) - rank(b[0]) || a[1] - b[1]),
      i = WHEN.first(g) || !l.length ? 0 : l[0][1];
    f.day = g.day;
    f.i = i;
    f.seen[i] = g.day;
    return L[i];
  };
  /* what she lets you do: a leaf, then stroking, then the brush */
  S.ivyCan = (g, what) => (what === 'treat' ? 1 : what === 'stroke' ? g.ivy.lv >= 2 : g.ivy.lv >= 3);
  S.moult = g => {
    const s = S.season(g.day),
      d = S.sd(g.day);
    return (s === 0 || s === 2) && d >= 4 && d <= 13;
  };
  /* two treats to choose from: one leaf, one sugary thing, whatever is in season */
  S.treats = g => {
    const l = ['dandelion', 'parsley', 'coriander', 'basil', 'mint'],
      s = S.season(g.day),
      leaf = s === 3 ? ['parsley', 'coriander'][g.day % 2] : l[g.day % 5];
    return [leaf, s === 1 ? 'strawberry' : s === 2 ? 'apple' : 'carrot'];
  };
  S.treatNo = (g, k) => (D.TREATS[k].sugar && pers(g).ban > g.day ? WORDS.ivy.notThisWeekThe : '');
  S.treat = (g, k) => {
    const it = day(g),
      pr = pers(g),
      sugar = D.TREATS[k].sugar;
    if (sugar) {
      it.sugar++;
      pr.sugar = [...pr.sugar.filter(d => g.day - d < 7), g.day];
    } else it.leaf++;
    const over = sugar ? it.sugar > 1 || pr.sugar.length > 2 : it.leaf > 2;
    if (over) {
      it.full = 1;
      well(g.ivy, -4);
      if (sugar && pr.sugar.length >= 4 && !(pr.ban > g.day)) {
        pr.ban = g.day + 7;
        pr.sugar = [];
        if (g.ch > 1 || g.beats.vet1) out(g, 'ivyvet', {});
      }
    }
    return { over, first: it.leaf + it.sugar === 1 };
  };
  /* the end of a visit. right: 0 to 3, how well you read her. The first visit of a day is the one that counts */
  S.ivyVisit = (g, right, short) => {
    const it = day(g),
      first = !it.done && g.ivy.sat !== g.day;
    it.done = 1;
    pers(g).n = (pers(g).n || 0) + (first ? 1 : 0);
    if (short && !first) return { xp: 0, again: 1 };
    return S.sitDone(g, 'ivy', first ? right : 0);
  };
  S.ivyBrushed = g => {
    day(g).brush = 1;
    pers(g).brushed = g.day;
    well(g.ivy, 3);
  };
  /* at the end of the day: too many treats, and she leaves her hay */
  S.ivyNight = g => {
    if (g.it && g.it.day === g.day && g.it.full) {
      well(g.ivy, -4);
      note(g, WORDS.ivy.ivyLeftHalfHer);
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
