/* The Lucky Lop: the food store, and the box at the gate.
   Everything that goes into the store or out of it passes through S.stock, which remembers who, what and why.
   So the shelf, the message and the money can never disagree. Donations always have a person and a reason */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { has, trust, well, you } = S.k,
    { hash } = S,
    { min, max, floor, round } = Math;

  /* ---------- in and out. n is in rabbit-days: what one rabbit gets through in a day ---------- */
  S.stock = (g, k, n, why, who) => {
    const was = g.sup[k],
      most = S.room(g, k) * 1.3,
      now = n < 0 ? max(0, was + n) : max(was, min(most, was + n)),
      d = now - was,
      B = (g.sbook = g.sbook || []);
    g.sup[k] = now;
    if (!n) return { in: 0, over: 0 };
    const e = B.find(e => e.day === g.day && e.k === k && e.why === why && e.who === who);
    if (e) e.n += d;
    else {
      B.unshift({ day: g.day, k, n: d, why, who });
      if (B.length > 30) B.length = 30;
    }
    if (n > 0) (g.lastIn = g.lastIn || {})[k] = { day: g.day, n, why, who };
    return { in: d, over: n - d };
  };

  /* ---------- the same things in words ---------- */
  const many = (w, n) => (n === 1 ? w : w + (/x$/.test(w) ? 'es' : 's'));
  S.many = many;
  S.amount = (g, k) => {
    const one = D.SUP[k].one,
      x = g.sup[k] / D.SUP[k].lasts,
      n = floor(x + 0.1),
      f = x - n;
    if (x < 0.03) return WORDS.stock.noneLeft;
    if (n < 1)
      return f < 0.3
        ? WORDS.stock.theLastOfA + one
        : f < 0.65
          ? WORDS.stock.aboutHalfA + one
          : WORDS.stock.mostOfA + one;
    return (
      n +
      ' ' +
      many(one, n) +
      (f > 0.65 ? WORDS.stock.andMostOfAnother : f > 0.4 ? WORDS.stock.andAHalf : f > 0.12 ? WORDS.stock.andABit : '')
    );
  };
  const HAND = {
    hay: WORDS.stock.anArmful,
    greens: WORDS.stock.aFewHandfuls,
    pellets: WORDS.stock.aScoop,
    litter: WORDS.stock.aFewScoops
  };
  S.howMuch = (k, n) => {
    const one = D.SUP[k].one,
      x = n / D.SUP[k].lasts,
      w = round(x);
    return x < 0.35 ? HAND[k] : x < 0.8 ? WORDS.stock.halfA + one : max(1, w) + ' ' + many(one, max(1, w));
  };
  /* how fast it goes, and who is responsible */
  S.usesDay = (g, k) =>
    g.pens.reduce(
      (s, p) => s + (k === 'litter' ? S.mess(g, p) : k === 'pellets' ? S.eats(g, p) * 0.5 : S.eats(g, p)),
      0
    ) * (k === 'greens' ? max(0.02, 1 - S.garden(g)) : 1) || 1;
  S.daysLeft = (g, k) => g.sup[k] / S.usesDay(g, k);
  S.supLow = (g, k) => {
    const d = S.daysLeft(g, k);
    return d < 0.9 ? 2 : d < 2.2 ? 1 : 0;
  };
  S.oneLasts = (g, k) => {
    const d = D.SUP[k].lasts / S.usesDay(g, k),
      one = D.SUP[k].one;
    return d < 1.4 ? WORDS.stock.youUseAboutA(one) : WORDS.stock.aLastsAboutOne(one, S.days(round(d)));
  };
  S.eater = (g, k) => {
    const l = [g.ivy, ...g.rab.filter(r => !S.away(r))]
        .map(r => ({
          r,
          n:
            r === g.ivy || r.id === 'ivy'
              ? 1.4
              : r.kits
                ? 2
                : k === 'litter'
                  ? r.trait === 'messy'
                    ? 2
                    : 1
                  : (r.trait === 'greedy' ? 1.5 : 1) * ((r.ill && D.ILL[r.ill.k].eat) || 1)
        }))
        .sort((a, b) => b.n - a.n),
      t = l[0];
    if (!t || t.n < 1.2) return '';
    if (t.r.kits) return S.say(k === 'litter' ? WORDS.stock.nHasBabiesIn : WORDS.stock.nIsFeedingBabies, t.r);
    if (t.r === g.ivy || t.r.id === 'ivy')
      return k === 'litter' ? WORDS.stock.ivyUsesTheMost : WORDS.stock.ivyGetsThroughThe;
    return S.say(k === 'litter' ? WORDS.stock.nMakesTwiceThe : WORDS.stock.nEatsHalfAs, t.r);
  };
  S.lastInSay = (g, k) => {
    const e = g.lastIn && g.lastIn[k];
    if (!e) return '';
    const m = S.howMuch(k, e.n),
      d =
        e.day === g.day
          ? 'today'
          : e.day === g.day - 1
            ? 'yesterday'
            : g.day - e.day < 7
              ? 'on ' + S.dayName(e.day)
              : S.days(g.day - e.day) + ' ago';
    return (
      WORDS.stock.lastIn +
      m +
      {
        bought: ', delivered ',
        fetched: ', fetched ',
        lent: ', borrowed ',
        picked: WORDS.stock.fromTheLane,
        grown: ', picked ',
        appeal: WORDS.stock.paidForByThe,
        gift: WORDS.stock.fromWho(low(e.who || WORDS.stock.aFriend))
      }[e.why] +
      d +
      '.'
    );
  };
  const low = t => t.replace(/^(The|A) /, m => m.toLowerCase());
  S.lowThe = low;
  /* how long the hay would last with this many more to feed */
  S.hayWith = (g, n) => {
    const u = S.usesDay(g, 'hay');
    return [floor(g.sup.hay / u), floor(g.sup.hay / (u + n))];
  };

  /* half a tray today, and the rest when the litter comes. It keeps feet dry for three days or so, and no longer */
  S.thinNo = g => (S.daysLeft(g, 'litter') >= 3 ? WORDS.stock.thereIsPlenty : '');
  S.setThin = (g, on) => {
    g.thin = on ? g.day : 0;
  };
  S.hayWhy = g =>
    g.day < 6 || g.orders.some(o => o.why === 'appeal')
      ? null
      : {
          k: 'hay',
          n: WORDS.stock.aMonthOfHay,
          c: Math.ceil((S.usesDay(g, 'hay') * 28) / D.SUP.hay.lasts) * round(S.supPrice(g, 'hay')),
          pic: 'bale'
        };
  S.hayComes = (g, t) => {
    const n = max(1, round(t / S.supPrice(g, 'hay'))),
      a = max(1, Math.ceil(n / 4));
    for (let i = 0, left = n; left > 0; i++, left -= a)
      g.orders.push({ l: { hay: min(a, left) }, day: g.day + 2 + i * 7, why: 'appeal' });
    return n;
  };

  const roll = (g, n) => hash(g.seed, g.day, 700 + n);
  /* one at most in a day, never on top of another, and never as a surprise with no reason */
  S.leftRate = g => {
    const f = g.feed && g.feed[0];
    return min(0.5, 0.14 + g.S * 0.0024 + g.good * 0.025 + (f && f.ok && g.day - f.day < 3 ? 0.12 : 0));
  };
  S.leftDay = g => {
    if (g.dona || !g.fundOpen || g.day < 6 || roll(g, 0) > S.leftRate(g)) return;
    const wish = (g.wish || []).length && roll(g, 1) < 0.6 ? g.wish : null,
      se = S.season(g.day),
      l = D.LEFT.map((x, i) => ({ x, i })).filter(
        ({ x }) => (!x.se || x.se.includes(se)) && (!wish || wish.includes(x.k)) && !(x.box && g.box > 6)
      );
    if (!l.length) return;
    let n = roll(g, 2) * l.reduce((s, { x }) => s + x.w, 0),
      at = l[0];
    for (const q of l)
      if ((n -= q.x.w) < 0) {
        at = q;
        break;
      }
    const f = g.feed && g.feed[0],
      home = g.gone.filter(r => g.day - r.day > 4 && r.fam !== undefined),
      w = [],
      add = (k, c, who, name) => {
        for (let i = 0; i < c; i++) w.push([k, who, name]);
      },
      near = () => D.NEAR[(roll(g, 3) * D.NEAR.length) | 0],
      pals = Object.keys(g.pals || {});
    if (wish) add('list', 6);
    if (f && f.ok && g.day - f.day < 5 && f.n) add('saw', 5, null, f.n);
    if (home.length) {
      const r = home[(roll(g, 4) * home.length) | 0];
      add('home', 3, D.FAMILIES[r.fam][0], r.name);
    }
    if (pals.length) add('card', 3, pals[(roll(g, 5) * pals.length) | 0]);
    if (g.lastEvent && g.day - g.lastEvent.day < 6) add('stall', 3);
    if (se === 3) add('cold', 2);
    if (S.weather(g).k === 'hot') add('hot', 3);
    if (g.ivy.lv > 1) add('big', 1);
    add('pass', 2);
    const [why, who, name] = w[(roll(g, 6) * w.length) | 0],
      say = D.LEFTSAY[why];
    g.dona = {
      i: at.i,
      who: at.x.anon ? 'Somebody' : who || near(),
      say: at.x.anon ? WORDS.stock.noNameJustA : say[(roll(g, 7) * say.length) | 0].replace('{n}', name || ''),
      why,
      day: g.day
    };
  };
  /* take it in. If the store is full, what is left over goes to the next rescue along */
  S.leftTake = g => {
    const q = g.dona;
    if (!q) return null;
    const x = D.LEFT[q.i],
      o = { ...q, x, over: 0 };
    g.dona = null;
    g.stats.gifts = (g.stats.gifts || 0) + 1;
    if (x.s) {
      const r = S.stock(g, x.s[0], x.s[1], 'gift', q.who);
      if (r.over > x.s[1] * 0.3) {
        o.over = 1;
        g.good = min(6, g.good + 0.1);
      }
    }
    if (x.cash) {
      S.pay(g, WORDS.stock.oneOffGifts, x.cash);
      g.raised += x.cash;
      S.count(g, 'raised', x.cash);
    }
    if (x.box) g.box = min(9, (g.box || 0) + x.box);
    if (x.you) you(g, x.you);
    if (x.well) for (const r of [g.ivy, ...g.rab]) if (!S.away(r)) well(r, x.well);
    g.good = min(6, g.good + 0.04);
    S.owed(g, q.who, x.t, x.ty);
    S.tick(g, 5);
    return o;
  };
  S.owed = (g, who, gave, ty) => {
    const l = (g.givers = g.givers || []);
    l.push({ who, gave, ty });
    if (l.length > 6) l.shift();
    g.owe = min(6, (g.owe || 0) + 1);
  };
  /* n people gave something at a stall, or to an appeal */
  S.owe = (g, n, why = 'stall') => {
    const l = D.GAVE[why] || D.GAVE.stall,
      a = floor(roll(g, 8) * l.length),
      b = floor(roll(g, 9) * D.NEAR.length);
    for (let i = 0; i < n; i++)
      S.owed(g, D.NEAR[(b + i) % D.NEAR.length], l[(a + i) % l.length][0], l[(a + i) % l.length][1]);
  };
  S.noteFor = g => {
    const l = (g.givers = g.givers || []);
    if (!l.length)
      l.push({ who: WORDS.stock.theQuizTeam, gave: WORDS.stock.pounds5InCoins, ty: WORDS.stock.thankYouForThe });
    const q = l[0],
      all = [
        ...new Set(
          [...D.LEFT, ...D.GAVE.appeal.map(x => ({ ty: x[1] })), ...D.GAVE.stall.map(x => ({ ty: x[1] }))].map(
            x => x.ty
          )
        )
      ].filter(t => t !== q.ty),
      a = floor(roll(g, 10 + (g.thanks % 7)) * all.length),
      b = (a + 1 + floor(roll(g, 20 + (g.thanks % 7)) * (all.length - 1))) % all.length;
    return {
      who: q.who,
      gave: q.gave,
      a: S.shuffle(g, {
        a: [
          [q.ty, 1],
          [all[a], 0],
          [all[b], 0]
        ]
      }).a
    };
  };
  const noteDone = S.noteDone;
  S.noteDone = (g, ok) => {
    const q = (g.givers || []).shift();
    if (ok && q && q.who !== 'Somebody') {
      const p = (g.pals = g.pals || {});
      p[q.who] = (p[q.who] || 0) + 1;
      const k = Object.keys(p);
      if (k.length > 8) delete p[k[0]];
    }
    return noteDone(g, ok);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
