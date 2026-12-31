/* The Lucky Lop: thank-you cards, and the postman who takes them. The words are in www/words/post.js
   g.mail: the postman
     next   the day he's due. day: the last day he came. n: how many times you've talked
     st     coming (he's on his way today), here (he's at the gate), or nothing
     out    cards you've posted, waiting for him
     bag    what he's brought: a number is something out of D.POST, 'home' is a postcard from a family, and 'wear' is clothes you ordered.
            It's in his hands while he's here, and in the box when he isn't. now: the one you've just taken out
     seen   what's come lately, and said: what he's told you lately, so nothing comes round twice before the rest has
     part   how far his own story's got. his: 1 when you owe him a card, and 2 once it's posted
 */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    WORDS = root.WORDS,
    { hash } = S,
    { max, min, floor } = Math,
    dice = (g, n) => hash(g.seed, g.day, 1500 + n);
  const out = (g, k, o = {}) => g.out.push({ k, ...o });
  /* what brings somebody else to the gate, how long he stays, and the latest he'll come, in minutes */
  const GATE = ['knock', 'bring', 'beat', 'goodbye', 'sale', 'visit', 'return'],
    STAYS = 110,
    LAST = 1000;
  S.mail = g =>
    g.mail ||
    (g.mail = {
      next: max(5, g.day + 1 + floor(dice(g, 0) * 2)),
      day: 0,
      st: '',
      n: 0,
      out: 0,
      bag: [],
      seen: [],
      said: [],
      part: 0,
      his: 0
    });

  /* ---------- thank-you cards ---------- */
  /* whoever's waited longest for one: who they are, what they gave, and what goes inside */
  S.cardFor = g => (g.owe ? S.noteFor(g) : null);
  const inBox = (g, who) => {
    const m = S.mail(g);
    if (who === D.PEOPLE.postie.n) m.his = 2;
    m.out = min(12, m.out + 1);
  };
  S.sendCard = (g, look) => {
    const n = S.noteFor(g);
    if (look && look.k === 'own') S.ownCard(g);
    S.noteDone(g);
    inBox(g, n.who);
    return n.who;
  };
  /* whoever's on the desk makes some of them as well */
  S.deskCards = (g, n) => {
    for (let i = 0; i < n; i++) inBox(g, ((g.givers || []).shift() || {}).who);
  };

  /* ---------- when he comes ---------- */
  const due = S.cardDue,
    parcels = S.parcels,
    /* clothes come with him, unless Keith's had them, or they aren't from the shop */
    his = p => p.from === 'web' && p.late === undefined,
    /* he's got it, so you can't have it yet */
    has = (g, k) => !!g.mail && g.mail.now !== k && (g.mail.st === 'coming' || g.mail.bag.includes(k));
  S.cardDue = g => (has(g, 'home') ? undefined : due(g));
  S.parcels = g => (has(g, 'wear') ? parcels(g).filter(p => !his(p)) : parcels(g));
  const busy = g =>
    (g.wait && (S.beatOf(g.wait) || {}).who !== 'letter') ||
    g.door ||
    (g.call && g.call.gate) ||
    (g.sale && g.sale.st === 'here') ||
    g.visit === g.day ||
    g.apps.some(a => a.st === 'booked' && a.when <= g.day && g.min >= 840);
  /* is there anybody else about between these two times? Somebody expected at the gate, or on their way past */
  const others = (g, a, b) => {
    const by = S.about(g);
    return (
      g.q.some(e => GATE.includes(e.k) && e.t > a - 60 && e.t < b) ||
      (by.who.length > 0 && by.at - 25 < b && by.till + 15 > a) ||
      (g.apps.some(x => x.st === 'booked' && x.when <= g.day) && a < 920 && b > 830)
    );
  };
  /* days he stays away: when there's an event, somebody's looking round, or Denise's van is here */
  const notToday = g =>
    g.opening < 9 ||
    (g.plan && g.plan.day === g.day && g.plan.k !== 'night') ||
    (S.spOn(g) || {}).k === 'walk' ||
    g.visit === g.day ||
    (g.me && S.vanDay(g));
  S.postDay = g => {
    const m = S.mail(g);
    m.st = '';
    delete m.now;
    /* he comes when he's due, or a bit sooner if there's something of yours at the sorting office */
    const got = due(g) || (g.me && parcels(g).some(his));
    if (g.day < m.next && !(got && m.day && g.day - m.day >= 3 && g.day >= 5)) return;
    const at0 = floor(dice(g, 1) * 14) * 15;
    if (!notToday(g))
      for (let i = 0; i < 24; i++) {
        const t = 580 + ((at0 + i * 15) % 360);
        if (others(g, t, t + STAYS)) continue;
        m.st = 'coming';
        g.q.push({ t, k: 'postie' });
        /* the parcel by the door waits for him too */
        g.out = g.out.filter(e => e.k !== 'parcel' || parcels(g).some(p => p.day === g.day && !his(p)));
        return;
      }
    m.next = g.day + 1;
  };
  const start = S.startDay;
  S.startDay = g => {
    const o = start(g);
    S.postDay(g);
    return o;
  };

  /* ---------- what he brings ---------- */
  const right = (g, x) => (!x.pal || Object.keys(g.pals || {}).some(n => n !== D.PEOPLE.postie.n)) && !x.half;
  const pack = g => {
    const m = S.mail(g),
      l = [];
    if (due(g)) l.push('home');
    if (g.me && parcels(g).some(his)) l.push('wear');
    /* Kay writes once, about a week after Keith's heard all about it */
    const h = g.half;
    if (h && h.fin && !h.marg && g.day - h.fin > 5 && l.length < 2) {
      h.marg = 1;
      l.push(D.POST.findIndex(x => x.half));
    }
    const add = n => {
      const p = D.POST.map((x, i) => i).filter(i => right(g, D.POST[i]) && !m.seen.includes(i) && !l.includes(i));
      if (!p.length) return;
      /* a parcel about one time in three. Not so many in the hard way, or the post would pay the bills */
      const box = dice(g, n) < 0.34 * S.way(g).post,
        q = p.filter(i => (D.POST[i].k === 'parcel') === box),
        r = q.length ? q : p;
      l.push(r[floor(dice(g, n + 1) * r.length)]);
    };
    if (l.length < 2) add(10);
    if (l.length < 2 && dice(g, 12) < 0.4) add(13);
    m.seen = [...m.seen, ...l.filter(i => typeof i === 'number')].slice(-(D.POST.length - 6));
    m.bag = l;
  };
  S.postHere = g => {
    const m = S.mail(g);
    if (m.st !== 'coming') return 0;
    if (busy(g) || others(g, g.min, g.min + 45)) {
      /* somebody's there already, so he does the farm first */
      if (g.min + 35 < LAST) g.q.push({ t: g.min + 35, k: 'postie' });
      else {
        m.st = '';
        m.next = g.day + 1;
      }
      return 0;
    }
    m.st = 'here';
    m.off = g.min + STAYS;
    /* if the box is still full from last time, that's what he's got in his hands */
    if (!m.bag.length) pack(g);
    g.q.push({ t: m.off, k: 'postoff' });
    return 1;
  };
  const gone = g => {
    const m = S.mail(g);
    m.st = '';
    m.day = g.day;
    m.next = g.day + 3 + floor(dice(g, 20) * 3);
  };
  /* he can't wait all day, and he never gets in anybody's way. It goes in the box, and he takes your cards */
  S.postOff = g => {
    const m = S.mail(g);
    if (m.st !== 'here') return 0;
    m.out = 0;
    gone(g);
    return 1;
  };
  const happen = S.happen;
  S.happen = (g, e) => {
    if (e.k === 'postie') return S.postHere(g) && out(g, 'postie');
    if (e.k === 'postoff') return S.mail(g).off <= g.min && S.postOff(g) && out(g, 'postoff');
    const o = happen(g, e);
    if (g.mail && g.mail.st === 'here' && (GATE.includes(e.k) || busy(g))) S.postOff(g) && out(g, 'postoff');
    return o;
  };
  /* and he's off when somebody's about to come past */
  const tick = S.tick;
  S.tick = (g, n, ...more) => {
    const o = tick(g, n, ...more),
      by = g.about;
    if (g.mail && g.mail.st === 'here' && by && by.who.length && g.min > by.at - 35 && g.min < by.till)
      S.postOff(g) && out(g, 'postoff');
    return o;
  };

  /* ---------- a word at the gate ---------- */
  const one = (g, l, n) => l[floor(dice(g, n) * l.length)];
  /* what he says today. { t, a: [[you, him], ...] } */
  S.postTalk = g => {
    const m = S.mail(g),
      P = D.POSTIE,
      /* his story waits a visit or two between one part and the next, and the third part waits for his card */
      ok = m.part < P.story.length && (m.part === 2 ? m.his === 2 : m.part === 3 || m.n - (m.told || 0) >= 2);
    if (!m.n) return { ...P.first };
    if (ok) return { ...P.story[m.part], part: m.part + 1 };
    const we = S.weather(g).k,
      se = S.season(g.day),
      l = P.days
        .map((x, i) => i)
        .filter(
          i =>
            (P.days[i].we === undefined || P.days[i].we === we) && (P.days[i].se === undefined || P.days[i].se === se)
        );
    let q = l.filter(i => !m.said.includes(i));
    /* the weather comes first, while there is some */
    const now = q.filter(i => P.days[i].we || P.days[i].se !== undefined);
    if (now.length) q = now;
    if (!q.length) {
      m.said = m.said.slice(-3);
      q = l.filter(i => !m.said.includes(i));
    }
    const i = q[floor(dice(g, 30) * q.length)];
    return { ...P.days[i], i };
  };
  /* you've talked. He takes the cards, and what he brought is yours to open. How many he took */
  S.postMet = (g, x) => {
    const m = S.mail(g),
      n = m.out;
    if (x.part) {
      m.part = x.part;
      m.told = m.n;
    }
    if (x.i !== undefined) m.said.push(x.i);
    /* it was his birthday, so now you owe him a card. If you've had so many to write that his was lost, he's on the list again */
    if (m.part === 2 && m.his !== 2 && !(g.givers || []).some(q => q.who === D.PEOPLE.postie.n)) {
      m.his = 1;
      S.owed(g, D.PEOPLE.postie.n, D.POSTIE.gave, D.POSTIE.ty);
    }
    m.n++;
    m.out = 0;
    gone(g);
    S.tick(g, 5);
    return n;
  };
  S.postSays = g => {
    const m = S.mail(g),
      P = D.POSTIE,
      b = m.bag,
      k = b.length > 1 ? 'more' : typeof b[0] === 'number' ? D.POST[b[0]].k : b[0];
    return {
      take: m.out
        ? one(g, m.out === 1 ? P.take.one : m.out < 6 ? P.take.some : P.take.lots, 40).replace('{n}', m.out)
        : '',
      here: k ? one(g, P.here[k], 41) : '',
      bye: one(g, P.bye, 42)
    };
  };

  /* ---------- opening it ---------- */
  /* is there something in the box that he left? */
  S.postIn = g => !!g.mail && g.mail.st !== 'here' && g.mail.bag.length > 0;
  /* the next thing in the bag, and what was in it is yours */
  S.openPost = g => {
    const m = S.mail(g);
    if (!m.bag.length) return null;
    const q = (m.now = m.bag.shift());
    if (q === 'home' || q === 'wear') return { k: q };
    const x = D.POST[q];
    if (!x) return S.openPost(g);
    const pals = Object.keys(g.pals || {}).filter(n => n !== D.PEOPLE.postie.n),
      who = x.pal ? pals[floor(dice(g, 50 + q) * pals.length)] || D.NEAR[0] : x.from,
      o = { ...x, from: who, over: 0 };
    if (x.s) {
      const r = S.stock(g, x.s[0], x.s[1], 'gift', who);
      o.over = r.over > x.s[1] * 0.3 ? 1 : 0;
    }
    if (x.cash) {
      S.pay(g, WORDS.post.inThePost, x.cash);
      g.raised += x.cash;
      S.count(g, 'raised', x.cash);
    }
    if (x.you) g.you = min(100, g.you + x.you);
    /* a letter brings a few supporters, the same as a postcard from a rabbit's new home does */
    if (S.way(g).post >= 1) g.S += 0.5;
    if (x.ty) S.owed(g, who, x.n, x.ty);
    return o;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
