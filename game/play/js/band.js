/* The Lucky Lop: the bandstand. It's where you put on something big: you spend the money first, and find out on the day.
   Crowds start at about a dozen, and word gets round a bit more each time. The words, and what each of the five is like, are in words/band.js.
   Nobody ever gets rich from it, and one that goes wrong can lose money.

   g.bs:
     at     the day the bandstand was finished
     w      how far word's got round, 0 to 1. It's what makes the crowd bigger
     n      { picnic: how many you've held }
     last   the last one: { k, day, n: how many came, net: what you made or lost, q: how well it went }
     cheap  an act you thanked, who'll come for less next time
     seen   what's gone wrong lately, so it's not the same three things again
     plan   the one that's coming up: { k, day, act, food, stalls, posters, tent, sit, spent, did: { job: the day }, moved }
     wed    the wedding: { st, box: the day the boxes come, on: the day of it, pick: { flowers, chairs, lights }, by }.
            st is no (you said no, and they left their number), yes, here (the boxes have come), set (it's all done up) or done
     meet   the reunion picnic: { on: the day it's on, last: the day of the last one, n: how many there have been } */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { has, out, note, trust, well, you } = S.k,
    { hash, clamp } = S,
    { min, max, round } = Math,
    X = D.SHOWS;

  /* lv: the level the orchard opens at. soon: how many days ahead it has to be. gap: days between one and the next.
     plate: what it costs to feed one person. foods: how many you can feed. stalls: [what they cost, what each person spends at them].
     posters: [what they cost, how many more they bring]. move: what it costs to change the day, on top of a third of what the act and the stalls are getting.
     word: how much further word gets round after a poor one, a good one and a great one. same: how many come if it's the same thing twice running.
     low: under this much trust a few stay away, and under none nobody books it */
  const K = (S.BAND = {
    lv: 9,
    soon: 7,
    gap: 14,
    plate: 0.8,
    foods: [0, 20, 40, 80, 120],
    stalls: [
      [0, 0],
      [12, 0.35],
      [28, 0.6]
    ],
    posters: [
      [0, 1],
      [6, 1.15],
      [18, 1.3]
    ],
    tent: 45,
    sit: 10,
    move: 5,
    word: [0.05, 0.11, 0.16],
    same: 0.75,
    low: 2.4,
    none: 1.8,
    great: 0.75,
    good: 0.45,
    year: 56,
    homes: 5,
    wed: 60
  });
  /* what the weather does to a crowd, without a tent and with one */
  const SKY = {
    wet: [0.35, 0.85],
    shower: [0.7, 0.97],
    stop: [0.85, 0.92],
    snow: [0.6, 0.7],
    cold: [0.8, 0.85],
    sun: [1.05, 1.05],
    dry: [1, 1]
  };
  /* fewer people sit about outside in the winter */
  const YEAR = { day: [1, 1.05, 0.95, 0.75], eve: [1, 1.05, 0.95, 0.85] };

  const none = () => ({ at: 0, w: 0, n: {}, last: null, cheap: '', seen: [], plan: null, wed: null, meet: null });
  const fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), bs: none() });
  S.check = g => {
    const old = !g.bs,
      o = check(g);
    g.bs = { ...none(), ...g.bs };
    /* whoever came to the music nights in the hall has already heard of you */
    if (old && g.tally && g.tally.nights) g.bs.w = min(0.3, g.tally.nights * 0.03);
    if (has(g, 'band') && !g.bs.at) g.bs.at = g.day;
    return o;
  };

  /* ---------- what you can put on ---------- */
  S.showShut = (g, k) => (S.level(g) < X[k].lv ? WORDS.level.level(X[k].lv) : '');
  S.showsOpen = g => Object.keys(X).filter(k => !S.showShut(g, k));
  /* once you've got the bandstand, the music nights are held there instead of in the hall */
  S.nightMoved = g => has(g, 'band') > 0 && !S.showShut(g, 'music');
  const planNo = S.planNo;
  S.planNo = (g, k) => (k === 'night' && S.nightMoved(g) ? WORDS.band.nightsMoved : planNo(g, k));
  /* why nobody can book it just now */
  S.showNo = g => (g.letter ? WORDS.band.notWithALetter : g.trust < K.none ? WORDS.band.notTrusted : '');

  /* ---------- the day ---------- */
  /* from, last chance, late after, and the same as the clock says it */
  S.showAt = k => (X[k].eve ? [1050, 1140, 1110, '17:30', '18:30'] : [840, 945, 900, '14:00', '15:00']);
  S.showOn = (g, d = g.day) => (g.bs && g.bs.plan && g.bs.plan.day === d ? g.bs.plan : null);
  const wedOn = (g, d) => {
      const w = g.bs && g.bs.wed;
      return !!w && ['yes', 'here', 'set'].includes(w.st) && w.on === d;
    },
    meetOn = (g, d) => !!(g.bs && g.bs.meet && g.bs.meet.on === d);
  /* is the bandstand taken that day, and by what? '' if it isn't */
  S.bigDay = (g, d = g.day) => (S.showOn(g, d) ? 'show' : wedOn(g, d) ? 'wed' : meetOn(g, d) ? 'meet' : '');
  /* is something on in the daytime that day? A stall, or anything at the bandstand that isn't in the evening */
  S.eventDay = (g, d = g.day) => {
    if (g.plan && g.plan.day === d && g.plan.k !== 'night') return true;
    const p = S.showOn(g, d);
    return p ? !X[p.k].eve : !!S.bigDay(g, d);
  };
  /* nothing else with a time on it goes on the same day */
  const timed = S.timed,
    quiet = S.quietReady,
    lamp = S.lampDue;
  S.timed = (g, d, but) => {
    const l = timed(g, d, but);
    if (S.bigDay(g, d)) l.push('band', 'band');
    return l;
  };
  /* and a Saturday with something on here hasn't got room for a stall as well */
  const planEvent = S.planEvent;
  S.planEvent = (g, o) => (S.bigDay(g, o.day || S.nextSat(g.day + 1)) ? null : planEvent(g, o));
  S.quietReady = g => quiet(g) && !S.bigDay(g);
  S.lampDue = g => lamp(g) && !S.bigDay(g) && !(g.bs.last && g.bs.last.day === g.day);
  /* three Saturdays to pick from */
  S.showDays = g => {
    const l = [];
    for (let d = S.nextSat(max(g.day + K.soon, g.bs.last ? g.bs.last.day + K.gap : 0)); l.length < 3; d += 7)
      if (!S.bigDay(g, d) && !(g.plan && g.plan.day === d)) l.push(d);
    return l;
  };

  /* ---------- the weather ----------
     What it says it'll be is what it is, but rain can stop in time, and a cloudy day can turn */
  S.showSky = (g, d) => {
    const k = S.weather(g, d).k,
      h = hash(g.seed, d, 962);
    if (k === 'rain') return h < 0.4 ? 'stop' : h < 0.62 ? 'shower' : 'wet';
    if (k === 'cloud') return h < 0.2 ? 'shower' : 'dry';
    return k === 'snow' ? 'snow' : k === 'frost' ? 'cold' : k === 'hot' ? 'dry' : 'sun';
  };
  /* anything more than a few days off is only a guess, and it's wrong about four times in ten */
  S.showGuessed = (g, d) => d - g.day > 6;
  S.showCast = (g, d) => {
    if (!S.showGuessed(g, d) || hash(g.seed, d, 963) < 0.6) return S.weather(g, d).k;
    const o = S.season(d),
      l =
        o === 3
          ? ['frost', 'cloud', 'sun', 'snow']
          : o === 1
            ? ['sun', 'sun', 'cloud', 'rain']
            : ['sun', 'cloud', 'rain'];
    return l[(hash(g.seed, d, 964) * l.length) | 0];
  };

  /* ---------- what it costs, and who comes ---------- */
  S.showCost = (g, p) => {
    const e = X[p.k],
      a = e.acts[p.act],
      l = {
        fee: round(e.fee * (S.way(g).stage || 1)),
        act: round(a.c * (g.bs.cheap === a.id ? 0.8 : 1)),
        food: p.food * K.plate,
        stalls: K.stalls[p.stalls][0],
        posters: K.posters[p.posters][0],
        tent: p.tent ? K.tent : 0,
        sit: p.sit ? K.sit : 0
      };
    return { ...l, all: round(Object.values(l).reduce((n, x) => n + x, 0)) };
  };
  /* the same thing as last time, when there was something else you could've put on */
  S.showSame = (g, k) => !!g.bs.last && g.bs.last.k === k && S.showsOpen(g).length > 1;
  S.showCrowd = (g, p, sky, w = g.bs.w) => {
    const e = X[p.k],
      t = S.priceOf(g, e.price) / S.fair(g, e.price);
    return min(
      e.room,
      (e.few + (e.most - e.few) * w) *
        S.way(g).take *
        e.acts[p.act].pull *
        K.posters[p.posters][1] *
        S.willSellAt(g, t) *
        SKY[sky][p.tent ? 1 : 0] *
        YEAR[e.eve ? 'eve' : 'day'][S.season(p.day)] *
        (S.showSame(g, p.k) ? K.same : 1) *
        clamp((g.trust - 0.9) / (K.low - 0.9), 0.4, 1) *
        S.steepNow(g)
    );
  };
  const takes = (g, p, n, q) => {
    const e = X[p.k],
      want = round(n * e.eat),
      fed = min(p.food, want),
      pence = x => round(x * 100) / 100;
    return {
      want,
      fed,
      in: {
        tickets: pence(n * S.priceOf(g, e.price)),
        food: pence(fed * e.bite),
        stalls: pence(n * K.stalls[p.stalls][1] * e.browse),
        tin: pence(n * 0.4 * q)
      }
    };
  };
  const sum = l => round(Object.values(l).reduce((n, x) => n + x, 0) * 100) / 100;
  /* what it might come to: n people if it's dry, and the worst and the best it's likely to do */
  S.showGuess = (g, p) => {
    const c = S.showCost(g, p).all,
      dry = S.showCrowd(g, p, 'dry'),
      wet = S.showCrowd(g, p, 'wet'),
      five = x => round(x / 5) * 5;
    return {
      n: max(1, round(dry)),
      wet: max(1, round(wet)),
      lo: five(sum(takes(g, p, round(wet), 0.2).in) - c),
      hi: five(sum(takes(g, p, round(dry * 1.05), 1).in) - c)
    };
  };

  /* ---------- booking it ---------- */
  const name = k => X[k].n;
  S.showPlan = (g, o) => {
    const p = { act: 0, food: 0, stalls: 0, posters: 0, tent: 0, sit: 0, ...o, did: {}, moved: 0 },
      c = S.showCost(g, p).all;
    p.spent = c;
    if (g.bs.cheap === X[p.k].acts[p.act].id) g.bs.cheap = '';
    g.bs.plan = p;
    S.pay(g, name(p.k), -c);
    S.tick(g, 15);
    S.spreadSay(g);
    return p;
  };
  const extra = (g, a) => {
    g.bs.plan.spent += a;
    S.pay(g, name(g.bs.plan.k), -a);
  };
  /* right up to the day before, you can still get a tent, or somebody to sit with the nervous ones */
  S.showTent = g => {
    const p = g.bs.plan;
    if (!p || p.tent || p.day <= g.day || g.cash < K.tent) return 0;
    p.tent = 1;
    extra(g, K.tent);
    return 1;
  };
  S.showSit = g => {
    const p = g.bs.plan;
    if (!p || p.sit || g.cash < K.sit) return 0;
    p.sit = 1;
    extra(g, K.sit);
    return 1;
  };
  /* anything at the bandstand that's still to come today, in the middle of a sentence, or '' */
  S.stillOn = g => {
    const p = S.showOn(g);
    return p
      ? g.min <= S.showAt(p.k)[1]
        ? X[p.k].the
        : ''
      : wedOn(g, g.day) && g.min < S.WEDAT
        ? WORDS.band.theWedding
        : meetOn(g, g.day) && g.min < 840
          ? D.REUNION.the
          : '';
  };
  /* the next thing on there, today or later: [what it's called in the middle of a sentence, the day] */
  S.bandNext = g => {
    const B = g.bs || {},
      l = [];
    if (B.plan && B.plan.day >= g.day) l.push([X[B.plan.k].the, B.plan.day]);
    if (B.wed && ['yes', 'here', 'set'].includes(B.wed.st) && B.wed.on >= g.day)
      l.push([WORDS.band.theWedding, B.wed.on]);
    if (B.meet && B.meet.on >= g.day) l.push([D.REUNION.the, B.meet.on]);
    return l.sort((a, b) => a[1] - b[1])[0] || null;
  };
  /* does it want anything? 2: there's a gate to open, or there are boxes. 1: there's a job you could do for it today */
  S.bandWants = g => {
    if (!g.bs || !has(g, 'band') || (g.ribbon && g.ribbon.band)) return 0;
    if (S.canShow(g) || (g.bs.wed && g.bs.wed.st === 'here')) return 2;
    return S.showJob(g) ? 1 : 0;
  };
  /* another week. The act and the stalls keep a third, and the posters all have to be done again */
  S.showMoveTo = g => {
    let d = g.bs.plan.day + 7;
    while (S.bigDay(g, d) || (g.plan && g.plan.day === d)) d += 7;
    return d;
  };
  S.showMoveCost = g => {
    const p = g.bs.plan;
    return round(K.move + X[p.k].acts[p.act].c / 3 + K.stalls[p.stalls][0] / 3 + K.posters[p.posters][0]);
  };
  S.showMove = g => {
    const p = g.bs.plan,
      c = p && S.showMoveCost(g);
    if (!p || g.cash < c || (p.day === g.day && g.min > S.showAt(p.k)[1])) return 0;
    const d = S.showMoveTo(g);
    extra(g, c);
    p.day = d;
    p.moved++;
    S.spreadSay(g);
    return d;
  };

  /* ---------- the week before ---------- */
  const JOBS = Object.keys(D.SHOWJOBS);
  /* the next thing there is to do, or '' if you've done one today or there's nothing left */
  S.showJob = g => {
    const p = g.bs && g.bs.plan;
    if (!p || p.day < g.day || Object.values(p.did).includes(g.day)) return '';
    if (p.day === g.day && g.min > S.showAt(p.k)[0]) return '';
    return JOBS.find(k => !p.did[k]) || '';
  };
  S.showJobDo = g => {
    const k = S.showJob(g);
    if (!k) return '';
    g.bs.plan.did[k] = g.day;
    S.tick(g, 15);
    you(g, -2);
    return k;
  };
  /* how nice it looks, 0 to 1. Whatever you don't get round to, your helpers do, but not as nicely */
  S.showNice = (g, p = g.bs.plan) => {
    const n = Object.keys(p.did).length;
    return (n + (JOBS.length - n) * (g.help.length ? 0.5 : 0)) / JOBS.length;
  };

  /* ---------- the day itself ---------- */
  S.canShow = g => {
    const p = S.showOn(g);
    if (!p) return false;
    const t = S.showAt(p.k);
    return g.min >= t[0] && g.min <= t[1];
  };
  /* three things, and never the ones you had last time if it can be helped. If the weather's doing something, that's one of them */
  const wets = ['wet', 'shower'],
    colds = ['cold', 'snow'];
  S.showSnags = (g, p, sky) => {
    const e = X[p.k],
      wx = wets.includes(sky) ? 'wet' : colds.includes(sky) ? 'cold' : 'dry',
      fits = s =>
        (!s.k || s.k.includes(p.k)) &&
        (!s.not || !s.not.includes(e.acts[p.act].id)) &&
        (!s.eve || e.eve) &&
        (!s.who || S.metOn(g, s.who)) &&
        (s.need !== 'food' || p.food > 0) &&
        (!s.wx || s.wx === wx) &&
        (s.tent === undefined || !!s.tent === !!p.tent),
      order = s => {
        const i = g.bs.seen.indexOf(s.id);
        return (
          (i < 0 ? 0 : 1 + i) +
          hash(g.seed, g.day, 970 + D.SNAGS.indexOf(s)) * 0.9 -
          (i < 0 && s.id === 'parking' ? 1 : 0)
        );
      },
      l = D.SNAGS.filter(fits).sort((a, b) => order(a) - order(b)),
      sky1 = wx === 'dry' ? [] : l.filter(s => s.wx).slice(0, 1),
      got = [...sky1, ...l.filter(s => !sky1.includes(s) && (wx === 'dry' || !s.wx))].slice(0, 3);
    return got.map((s, i) => ({
      id: s.id,
      t: s.t,
      a: s.a
        .map((x, j) => ({ t: x[0], q: x[1], say: x[2], c: x[3] || 0, o: hash(g.seed, g.day, 1000 + i * 7 + j) }))
        .sort((a, b) => a.o - b.o)
    }));
  };
  S.showGo = g => {
    const p = g.bs.plan,
      sky = S.showSky(g, p.day);
    p.late = g.min > S.showAt(p.k)[2] ? 1 : 0;
    p.n = max(2, round(S.showCrowd(g, p, sky) * (p.late ? 0.88 : 1)));
    return { n: p.n, sky, snags: S.showSnags(g, p, sky) };
  };
  /* rabbits who'd rather it was quiet */
  S.nervous = g => g.rab.filter(r => !S.away(r) && (r.trait === 'shy' || r.q || r.ill || g.day - (r.in || r.day) < 7));

  /* got: what each of your three answers was worth, 0 to 1. extra: pounds in or out because of them. ids: which three they were */
  S.showDone = (g, got, extra1 = 0, ids = []) => {
    const B = g.bs,
      p = B.plan,
      e = X[p.k],
      a = e.acts[p.act],
      sky = S.showSky(g, p.day),
      n = p.n || S.showGo(g).n,
      nice = S.showNice(g, p),
      same = S.showSame(g, p.k),
      mood = S.priceMood(g, e.price, S.priceOf(g, e.price)),
      t0 = takes(g, p, n, 0),
      q = clamp(
        (0.6 * got.reduce((x, y) => x + y, 0)) / max(1, got.length) +
          0.2 * nice +
          0.1 * [0.4, 0.7, 1][p.act] +
          0.1 * (t0.want ? t0.fed / t0.want : 1),
        0,
        1
      ),
      t = takes(g, p, n, q);
    if (extra1 > 0) t.in.tin = round((t.in.tin + extra1) * 100) / 100;
    const into = sum(t.in),
      prizes = extra1 < 0 ? -extra1 : 0,
      net = round((into - p.spent - prizes) * 100) / 100,
      first = !B.n[p.k],
      was = B.last,
      how = q >= K.great ? 2 : q >= K.good ? 1 : 0;
    S.pay(g, name(p.k), into);
    if (prizes) S.pay(g, name(p.k), -prizes);
    g.raised += into;
    S.count(g, 'raised', into);
    if (into >= 100) S.trophy(g, 'tin');
    if (p.k === 'music') {
      S.count(g, 'nights');
      if (q > 0.5) S.trophy(g, 'night');
    }
    S.count(g, 'shows');
    if (first) S.count(g, 'kinds');
    B.n[p.k] = (B.n[p.k] || 0) + 1;
    g.S += (1 + q * 3) * (0.6 + n / 60);
    g.good = clamp(g.good + (how ? 0.2 : 0), 0, 6);
    B.w = min(1, B.w + K.word[how] * (same ? 0.6 : 1) * (sky === 'wet' && !p.tent ? 0.6 : 1));
    /* nobody sat with the ones who don't like a noise */
    let upset = '';
    if (e.loud && !p.sit) {
      const l = S.nervous(g);
      for (const r of l) well(r, -10);
      if (l.length) {
        upset = l[0].name;
        trust(g, -0.08, WORDS.band.nobodySat);
      }
    }
    B.seen = [...B.seen.filter(x => !ids.includes(x)), ...ids].slice(-14);
    B.last = { k: p.k, day: g.day, n, net, q: round(q * 100) / 100 };
    B.plan = null;
    g.today.sale = 1;
    g.today.right += how ? 1 : 0;
    you(g, -12);
    S.book(g).l.push([g.day, 'show', p.k, round(net), n]);
    S.jump(g, e.eve ? S.END - 1 : max(g.min + 150, 1020));
    /* why it went the way it did, the weightiest first */
    const over = p.food - t.fed,
      short = t.want - t.fed,
      why = [
        sky === 'wet' && (p.tent ? 'tent' : 'wet'),
        sky === 'shower' && !p.tent && 'shower',
        sky === 'stop' && 'stop',
        colds.includes(sky) && 'cold',
        g.trust < K.low && 'trust',
        same && 'same',
        mood > 3 && 'dear',
        !p.food && 'none',
        p.food && short > 3 && ['short', short],
        p.late && 'late',
        over > max(6, p.food * 0.3) && ['over', over],
        p.stalls && t.in.stalls < K.stalls[p.stalls][0] && 'stalls',
        mood < 1 && 'cheap',
        nice > 0.75 && 'nice',
        nice < 0.2 && 'bare',
        p.act && ['act', S.lowAct(a.n)],
        p.posters && 'posters',
        p.tent && ['sun', 'dry'].includes(sky) && 'spare'
      ]
        .filter(Boolean)
        .slice(0, 3)
        .map(x => (Array.isArray(x) ? D.SHOWWHY[x[0]].replace(/{x}|{act}/, x[1]) : D.SHOWWHY[x]));
    return {
      k: p.k,
      n,
      q,
      how,
      sky,
      in: t.in,
      out: p.spent + prizes,
      net,
      why,
      upset,
      act: a.id,
      was: was ? was.n : 0,
      first,
      bye: D.SHOWBYE[sky === 'wet' && !p.tent ? 'wet' : ['poor', 'good', 'great'][how]][
        (hash(g.seed, g.day, 980) * 2) | 0
      ]
    };
  };
  /* "The village band" in the middle of a sentence, and "a choir" without its "as well" */
  S.lowAct = t => t.replace(/ as well$/, '').replace(/^(The|A) /, m => m.toLowerCase());
  /* the first person you thank. act: they come for less. help: it cheers them up. all: a few more people hear about it */
  S.showThank = (g, who, act) => {
    if (who === 'act') g.bs.cheap = act;
    else if (who === 'help') for (const h of g.help) h.mood = clamp(h.mood + 8, 5, 100);
    else g.bs.w = min(1, g.bs.w + 0.03);
  };

  /* ---------- the wedding ---------- */
  /* half past five, so you can do the evening hay first, and it's dark by the end */
  S.WEDAT = 1050;
  S.wedDue = g => has(g, 'band') > 0 && !!g.bs && !!g.bs.at && !g.bs.wed && g.day >= g.bs.at + 3 && !g.letter;
  const bare = (g, d) => !S.timed(g, d).length;
  S.wedYes = g => {
    let d = g.day + 3;
    /* the boxes come the day before, and neither day has anything else in it. Not a weekend: there's always something on */
    while (!bare(g, d) || !bare(g, d + 1) || [0, 6].includes(S.wd(d + 1))) d++;
    g.bs.wed = { st: 'yes', box: d, on: d + 1, pick: {} };
    return g.bs.wed;
  };
  S.wedNo = g => {
    g.bs.wed = { st: 'no' };
  };
  /* you've done it up. pick: { flowers, chairs, lights } */
  S.wedSet = (g, pick, by) => {
    const w = g.bs.wed;
    w.pick = pick;
    w.st = 'set';
    if (by) w.by = by;
    else S.tick(g, 40);
  };
  S.wedDone = g => {
    const w = g.bs.wed;
    if (w.st === 'done') return 0;
    w.st = 'done';
    w.day = g.day;
    S.pay(g, WORDS.band.theWedding, K.wed);
    g.raised += K.wed;
    S.count(g, 'raised', K.wed);
    g.S += 4;
    g.good = min(6, g.good + 0.4);
    you(g, 12);
    trust(g, 0.05);
    S.trophy(g, 'wed');
    S.book(g).l.push([g.day, 'wed', w.pick.flowers, w.pick.chairs, w.pick.lights]);
    S.jump(g, 1200);
    return K.wed;
  };
  const fx = S.fx;
  S.fx = (g, f, r, b) => {
    const o = fx(g, f, r, b);
    if (f.wed > 0) {
      S.wedYes(g);
      out(g, 'wedon', {});
    } else if (f.wed) S.wedNo(g);
    return o;
  };

  /* ---------- the picnic for everybody you've found ----------
     It's for after the story. Until then there's no sign of it anywhere, not even a level to wait for */
  S.meetOpen = g => !!g.won && has(g, 'band');
  S.meetNo = g => {
    const m = g.bs.meet,
      next = m && m.last ? m.last + K.year : 0;
    return g.homes < K.homes
      ? WORDS.band.needsHomes(K.homes)
      : g.day < next
        ? WORDS.band.notTill(next - g.day)
        : S.season(S.meetDay(g)) === 3
          ? WORDS.band.tooCold
          : '';
  };
  /* a Sunday, at least five days off, with nothing else in it */
  S.meetDay = g => {
    let d = g.day + 5;
    while (S.wd(d) !== 0 || !bare(g, d)) d++;
    return d;
  };
  S.meetPlan = g => {
    if (!S.meetOpen(g) || S.meetNo(g)) return 0;
    const m = (g.bs.meet = g.bs.meet || { n: 0 });
    m.on = S.meetDay(g);
    S.tick(g, 10);
    S.spreadSay(g);
    return m.on;
  };
  /* one for each family, the newest first. Two who went home together are on one photo */
  S.meetWho = g => {
    const l = [];
    for (const r of [...g.gone].reverse()) {
      const x = l.find(y => y.fam === r.fam && y.day === r.day);
      if (x) x.two = r;
      else l.push({ r, fam: r.fam, day: r.day, two: null });
    }
    return l;
  };
  /* what they say about their own. Everybody's got something different to say, until there are more of them than there are things to say */
  S.meetNews = (g, i) => {
    const l = D.REUNION.news,
      from = ((g.bs.meet && g.bs.meet.n) || 0) * 7 + ((hash(g.seed, 990, 1) * l.length) | 0);
    return l[(from + i * 5) % l.length];
  };
  S.meetDone = g => {
    const m = g.bs.meet;
    m.last = g.day;
    m.on = 0;
    m.n = (m.n || 0) + 1;
    g.S += 3 + min(6, g.homes / 6);
    g.good = min(6, g.good + 0.5);
    g.bs.w = min(1, g.bs.w + 0.04);
    you(g, 25);
    S.book(g).l.push([g.day, 'meet', S.meetWho(g).length]);
    S.jump(g, 1000);
  };

  /* ---------- each day ---------- */
  const start = S.startDay,
    stop = S.endDay,
    happen = S.happen,
    tomorrow = S.tomorrow,
    todo = S.todo;
  S.startDay = g => {
    if (has(g, 'band') && !g.bs.at) g.bs.at = g.day;
    const o = start(g),
      w = g.bs.wed;
    if (w && w.st === 'yes' && g.day >= w.box) g.q.push({ t: 610, k: 'wedbox' });
    if (w && ['here', 'set'].includes(w.st) && g.day >= w.on)
      g.q.push({ t: S.WEDAT - 90, k: 'wedsoon' }, { t: S.WEDAT, k: 'wedding' });
    if (meetOn(g, g.day)) g.q.push({ t: 840, k: 'meet' });
    /* a word when there are people at the gate, and another when they've been there a while */
    const p = S.showOn(g);
    if (p) for (const i of [0, 2]) g.q.push({ t: S.showAt(p.k)[i] + (i ? 5 : 0), k: 'showsoon', i });
    return o;
  };
  S.happen = (g, e) => {
    if (e.k === 'wedbox') {
      g.bs.wed.st = 'here';
      return out(g, 'wedbox', {});
    }
    if (e.k === 'wedsoon') return out(g, 'wedsoon', {});
    if (e.k === 'wedding') return out(g, 'wedding', {});
    if (e.k === 'meet') return out(g, 'meet', {});
    if (e.k === 'showsoon') return S.canShow(g) && out(g, 'showsoon', { i: e.i });
    return happen(g, e);
  };
  S.endDay = g => {
    const B = g.bs,
      p = B.plan,
      w = B.wed;
    if (p && p.day <= g.day) {
      /* you never opened up. The money's gone, and people talk */
      g.good = max(0, g.good - 1);
      trust(g, -0.15, WORDS.sim.youDidNotTurn);
      B.w = max(0, B.w - 0.08);
      note(g, WORDS.band.neverOpened(X[p.k].the), { bad: 1 });
      B.last = { k: p.k, day: g.day, n: 0, net: -p.spent, q: 0 };
      B.plan = null;
    }
    if (w && w.st === 'here') {
      S.wedSet(g, { flowers: 'rose', chairs: 'rows', lights: 'colour' }, 'brenda');
      note(g, D.WED.brenda);
    }
    /* if today's went by without it, it's tomorrow instead, or the first day after that with nothing else booked */
    if (w && w.st === 'set' && w.on <= g.day) {
      w.on = g.day + 1;
      while (S.showOn(g, w.on) || meetOn(g, w.on) || (g.plan && g.plan.day === w.on)) w.on++;
    }
    if (meetOn(g, g.day)) B.meet.on = g.day + 7;
    return stop(g);
  };
  S.tomorrow = g => {
    const l = tomorrow(g),
      p = S.showOn(g),
      w = g.bs.wed;
    if (p) l.splice(1, 0, [X[p.k].n, WORDS.band.openBy(S.showAt(p.k)[4])]);
    if (w && w.st === 'yes' && w.box === g.day) l.splice(1, 0, [WORDS.band.boxesCome, '']);
    if (wedOn(g, g.day)) l.splice(1, 0, [WORDS.band.theWeddingAt, '']);
    if (meetOn(g, g.day)) l.splice(1, 0, [D.REUNION.n + ', 14:00', '']);
    return l;
  };
  S.todo = g => {
    const l = todo(g),
      p = g.bs && S.showOn(g),
      w = g.bs && g.bs.wed,
      add = (t, u) => l.push({ t, w: 'band', u });
    if (!g.bs) return l;
    if (p && g.min <= S.showAt(p.k)[1])
      add(X[p.k].n + WORDS.band.openBy2 + S.showAt(p.k)[4], g.min < S.showAt(p.k)[0] ? 1 : 2);
    else if (S.showJob(g)) add(D.SHOWJOBS[S.showJob(g)].n, 0);
    if (w && w.st === 'here') add(WORDS.band.doItUp, 1);
    if (wedOn(g, g.day) && g.min < S.WEDAT) add(WORDS.band.theWeddingAt, 1);
    if (meetOn(g, g.day) && g.min < 840) add(D.REUNION.n + ', 14:00', 1);
    return l.sort((a, b) => b.u - a.u);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
