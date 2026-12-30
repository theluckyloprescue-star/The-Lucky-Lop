/* The Lucky Lop: you. Your name, how you look, what you own to wear and what you've got on, and where it all comes from:
   presents, Denise's van, Eventually, and the few things that are never for sale. The clothes are in words/wardrobe.js, and cloth.js draws them.
   None of it changes how well you do. It uses its own dice, so it never changes what else happens that day */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { out } = S.k,
    { hash } = S,
    W = D.WEAR,
    PARTS = (S.PARTS = ['top', 'legs', 'feet', 'head', 'neck', 'wrist']),
    dice = (g, n) => hash(g.seed, g.day, 4100 + n),
    id = k => String(k || '').split(':')[0],
    dye = k => String(k || '').split(':')[1] || '';

  /* what everybody starts in, and what anybody from an older version was already wearing */
  S.USUAL = { top: 'rescue:navy', legs: 'work:grey', feet: 'wellies:green', head: '', neck: '', wrist: '' };
  S.LOOK = { skin: 'c', hair: 'brown', style: 'short', glasses: 0, beard: 0, freckles: 0 };
  const starts = () => {
    const o = {};
    for (const k in W) for (const c of W[k].start || []) o[k + ':' + c] = [0, ''];
    return o;
  };
  /* name: from the back of the photos. own: { 'thing:colour': [the day you got it, where from] }. strip: the photos on the board, and first: the
     ones you took on the day you started. post: parcels on their way. old: a rescue from before there was a photo booth */
  const nobody = () => ({ name: '', look: { ...S.LOOK, on: { ...S.USUAL } }, own: starts(), strip: null, first: null, post: [], said: {}, called: {} });
  const fresh = S.fresh;
  S.fresh = () => ({ ...fresh(), me: nobody() });
  const check = S.check;
  S.check = g => {
    /* anything this version has that the save doesn't is filled in, and so is anything everybody starts with */
    const m = (g.me = { ...nobody(), ...(g.me || { old: g.day }) });
    m.own = { ...starts(), ...m.own };
    /* something that has been taken out of the game, or was never yours, comes off */
    for (const p of PARTS) if (m.look.on[p] && !m.own[m.look.on[p]]) m.look.on[p] = S.USUAL[p];
    return check(g);
  };
  /* the look from an older version: skin, hair, style, glasses and beard, and the same clothes as ever */
  S.lookIn = (g, look) => {
    if (look) g.me.look = { ...S.LOOK, ...look, on: { ...S.USUAL, ...(look.on || {}) } };
    return g.me.look;
  };
  /* starting again after losing: it's still you, but only in what you began with */
  S.meAgain = m => ({
    ...nobody(),
    name: m.name,
    strip: m.strip,
    first: m.first,
    look: { ...m.look, on: Object.fromEntries(PARTS.map(p => [p, starts()[m.look.on[p]] ? m.look.on[p] : S.USUAL[p]])) }
  });
  /* a new strip on the board. The very first one stays in the scrapbook */
  S.photographed = (g, strip, look, name) => {
    const m = g.me;
    m.strip = strip;
    m.taken = g.day;
    if (!m.first) {
      m.first = strip;
      m.began = g.day;
    }
    m.look = look;
    m.name = name;
  };
  /* letters, spaces, hyphens and apostrophes, and no more than twelve of them */
  S.NAMELONG = 12;
  S.tidyName = t =>
    [
      ...String(t || '')
        .replace(/[’‘`]/g, "'")
        .replace(/[^\p{L}\p{M}' -]/gu, '')
        .replace(/\s+/g, ' ')
        .trim()
    ]
      .slice(0, S.NAMELONG)
      .join('')
      .trim();

  /* ---------- the wardrobe ---------- */
  S.wearPart = k => (W[id(k)] || {}).at;
  /* the blue raincoat is called "Raincoat", and its colour is said underneath */
  S.wearName = k => (W[id(k)] || {}).n || '';
  S.wearDye = k => D.DYES[dye(k)] || '';
  S.wearSay = k => ((W[id(k)] || {}).dc || {})[dye(k)] || (W[id(k)] || {}).d || '';
  S.owns = (g, k) => !!g.me.own[k];
  S.wearing = g => PARTS.map(p => g.me.look.on[p]).filter(Boolean);
  /* a rare one that isn't yours yet: how far along you are. Ones that go by your level wait until there are levels */
  const COUNT = {
    homes: g => g.homes,
    healed: g => g.tally.healed || 0,
    pairs: g => g.tally.pairs || 0,
    level: g => (S.level ? S.level(g) : -1)
  };
  S.rares = g =>
    Object.keys(W)
      .filter(k => W[k].rare && COUNT[W[k].of](g) >= 0)
      .map(k => {
        const w = W[k],
          key = k + ':' + w.rare;
        return { k: key, need: w.need, have: Math.min(w.need, COUNT[w.of](g)), got: S.owns(g, key) };
      });
  /* everything you own for one part of you, in the order it's written down, and then the rare ones you can only see the shape of */
  S.rack = (g, part) => {
    const l = [];
    for (const k in W)
      if (W[k].at === part)
        for (const c of Object.keys(g.me.own)
          .filter(x => id(x) === k)
          .sort((a, b) => g.me.own[a][0] - g.me.own[b][0]))
          l.push({ k: c, got: 1 });
    return [...l, ...S.rares(g).filter(r => !r.got && W[id(r.k)].at === part)];
  };
  /* you can take off a hat, a scarf or a watch. The rest, you'd better leave on */
  S.canBare = part => part === 'head' || part === 'neck' || part === 'wrist';
  S.putOn = (g, k) => {
    if (S.owns(g, k)) g.me.look.on[S.wearPart(k)] = k;
  };
  S.takeOff = (g, part) => {
    if (S.canBare(part)) g.me.look.on[part] = '';
  };
  S.give = (g, k, from) => {
    if (S.owns(g, k)) return;
    g.me.own[k] = [g.day, from];
    out(g, 'wear', { w: k, from });
  };

  /* ---------- Denise. Every Wednesday, once you've had time to find your feet ---------- */
  S.VAN = { day: 3, till: 1020 };
  S.vanDay = (g, d = g.day) => S.wd(d) === S.VAN.day && d > (g.me.old || 0) + 1 && d > 9;
  S.vanHere = g => S.vanDay(g) && g.min < S.VAN.till;
  const forSale = (g, how) => {
    const l = [];
    for (const k in W)
      if (!W[k].se || W[k].se.includes(S.season(g.day)))
        for (const c of W[k][how] || []) if (!S.owns(g, k + ':' + c)) l.push(k + ':' + c);
    return l;
  };
  /* five different things, a new five every week, and nothing you've already got. One of them's cheaper than usual */
  S.RAIL = 5;
  S.rail = g => {
    const m = g.me;
    if (!m.rail || m.rail.day !== g.day) {
      const l = forSale(g, 'van')
          .map((k, i) => [hash(g.seed, g.day, 5200 + i), k])
          .sort((a, b) => a[0] - b[0])
          .map(x => x[1]),
        got = [];
      for (const k of l) if (got.length < S.RAIL && !got.some(x => id(x) === id(k))) got.push(k);
      m.rail = { day: g.day, l: got, cheap: got.length > 2 ? got[(dice(g, 2) * got.length) | 0] : '' };
    }
    return m.rail.l.map(k => {
      const full = W[id(k)].price,
        cheap = m.rail.cheap === k;
      return { k, price: cheap ? Math.max(5, Math.round(full * 0.6)) : full, full, cheap, got: S.owns(g, k) };
    });
  };
  /* a coat's an "it", and wellies are "them" */
  S.wearMany = k => !!W[id(k)].many;
  const them = (t, k) => {
    const many = k && S.wearMany(k);
    return t
      .replace(/\{that\}/g, many ? 'those' : 'that')
      .replace(/\{That\}/g, many ? 'Those' : 'That')
      .replace(/\{it\}/g, many ? 'them' : 'it')
      .replace(/\{It\}/g, many ? 'They' : 'It');
  };
  S.railWhy = (g, k) => them(D.DENISE.cheap[(dice(g, 3) * D.DENISE.cheap.length) | 0], k);
  S.buyVan = (g, k) => {
    const x = S.rail(g).find(x => x.k === k);
    if (!x || x.got || g.cash < x.price) return 0;
    S.pay(g, WORDS.you.workClothes, -x.price);
    g.me.own[k] = [g.day, 'van'];
    g.me.bought = (g.me.bought || 0) + 1;
    return 1;
  };
  /* what she says. None of it comes round again until you've heard the rest */
  const turn = (g, l, n) => {
    const said = g.me.said,
      ok = l.map(x => (typeof x === 'string' ? { t: x } : x)).filter(x => !x.if || S.NOW[x.if](g)),
      least = Math.min(...ok.map(x => said[S.mark(x.t)] || 0)),
      some = ok.filter(x => (said[S.mark(x.t)] || 0) === least),
      /* something about today, if there is anything */
      now = some.filter(x => x.if || x.own),
      from = now.length ? now : some,
      x = from[(dice(g, n) * from.length) | 0];
    said[S.mark(x.t)] = least + 1;
    return x.t;
  };
  S.vanHello = g => {
    if (!g.me.van) {
      g.me.van = g.day;
      return D.DENISE.first;
    }
    /* she only says hello once a day. After that she gets on */
    if (g.me.vanDay === g.day) return null;
    g.me.vanDay = g.day;
    return [S.byName(g, 'denise', turn(g, S.rail(g).length ? D.DENISE.hello : D.DENISE.bare, 5))];
  };
  /* what she's got to say about that thing comes first, and then it's whatever comes into her head */
  S.vanSay = (g, what, k) =>
    them(
      turn(
        g,
        what === 'on' ? [...(D.DENISE.on[id(k)] || []).map(t => ({ t, own: 1 })), ...D.DENISE.on.any] : D.DENISE[what],
        6 + S.wearing(g).length
      ),
      k
    );

  /* ---------- Eventually. Order today, and it's by the office door in the morning. Unless Keith's got it ---------- */
  S.shelf = g =>
    Object.keys(W)
      .filter(k => W[k].web)
      .map(k => ({
        id: k,
        price: W[k].price,
        now: !W[k].se || W[k].se.includes(S.season(g.day)),
        l: W[k].web.map(c => ({ k: k + ':' + c, got: S.owns(g, k + ':' + c), way: g.me.post.some(p => p.k === k + ':' + c) }))
      }));
  S.orderWear = (g, k) => {
    const w = W[id(k)];
    if (!w || !(w.web || []).includes(dye(k)) || S.owns(g, k) || g.me.post.some(p => p.k === k) || g.cash < w.price) return 0;
    S.pay(g, WORDS.you.workClothes, -w.price);
    const late = S.metOn(g, 'keith') && g.me.bought && hash(g.seed, g.day, 4200 + g.me.post.length) < 0.17;
    g.me.post.push({ k, day: g.day + (late ? 3 : 1), from: 'web', ...(late ? { late: S.wd(g.day + 1) } : {}) });
    g.me.bought = (g.me.bought || 0) + 1;
    return 1;
  };
  /* what's by the door, waiting to be opened */
  S.parcels = g => g.me.post.filter(p => p.day <= g.day);
  S.unwrap = g => {
    const p = S.parcels(g)[0];
    if (!p) return null;
    g.me.post.splice(g.me.post.indexOf(p), 1);
    g.me.own[p.k] = [g.day, p.from];
    return p;
  };

  /* ---------- presents ----------
     One at a time, and only from somebody who's known you a while. It takes the place of something that would have happened anyway,
     never of the story. Then nobody does it again for nine days */
  const KNOWN = { brenda: 12, keith: 14, femi: 10, sam: 16, maureen: 12, dave: 10, tess: 10, ash: 10, pemberton: 14, vet: 14, farmer: 14 },
    GAP = 9;
  const ready = (g, k) => {
    const w = W[k],
      met = S.metOn(g, w.who);
    return (
      w.gift &&
      !S.owns(g, k + ':' + w.gift) &&
      met > 0 &&
      g.day - met >= KNOWN[w.who] &&
      /* Sam's shirt is for a quiz they've told you about */
      (w.who !== 'sam' || S.NOW.quiz(g)) &&
      (w.who !== 'femi' || S.season(g.day) !== 1)
    );
  };
  S.present = g => {
    const m = g.me,
      b = S.metOn(g, 'brenda');
    if (m.old && !m.name && !g.tw.you_name && b && g.day - b > 3 && g.day > m.old) return S.beatOf('you_name');
    for (const [k, who, scene] of [
      ['scrubs', 'vet', 'wear_scrubs'],
      ['patch', 'brenda', 'wear_patch']
    ])
      if (!S.owns(g, k + ':' + W[k].rare) && COUNT[W[k].of](g) >= W[k].need && S.metOn(g, who)) return S.beatOf(scene);
    if (g.day - (m.gave || (m.old ? m.old - 6 : 0)) < GAP || dice(g, 1) > 0.35) return null;
    /* whoever has known you longest goes first */
    const k = Object.keys(W)
      .filter(k => ready(g, k))
      .sort((a, b) => S.metOn(g, W[a].who) - S.metOn(g, W[b].who))[0];
    return k ? S.beatOf('wear_' + W[k].who) : null;
  };
  const fx = S.fx;
  S.fx = (g, f, r, b) => {
    fx(g, f, r, b);
    if (f.wear) {
      g.me.gave = g.day;
      S.give(g, f.wear, b && b.who);
    }
    if (f.booth) out(g, 'booth', {});
  };
  const start = S.startDay;
  S.startDay = g => {
    const o = start(g);
    if (!g.me) return o;
    /* fifty families clubbed together */
    const gold = 'gold:' + W.gold.rare;
    if (g.homes >= W.gold.need && !S.owns(g, gold) && !g.me.post.some(p => p.k === gold))
      g.me.post.push({ k: gold, day: g.day, from: 'homes' });
    if (S.vanDay(g)) out(g, 'van', { first: g.me.van ? 0 : 1 });
    if (S.parcels(g).some(p => p.day === g.day)) out(g, 'parcel', { late: (S.parcels(g).find(p => p.late !== undefined) || {}).late });
    return o;
  };

  /* ---------- what people call you ----------
     About one time in four, and never twice running from the same person. Nobody can use a name you haven't given them */
  const HI = /^["']?(good|morning|evening|afternoon|hello|hi|hiya|hey|ey up|now then|there you|oh|ah|ooh|shh|psst|all right|right|look|guess|sorry|quick|{y})\b/i;
  S.byName = (g, who, t) => {
    const m = g.me,
      l = m && m.name && D.CALLED[who];
    if (!l) return t;
    const n = (m.n = (m.n || 0) + 1),
      last = m.called[who];
    m.called[who] = 0;
    if (last || (t && HI.test(t)) || hash(g.seed, g.day, 4300 + n) > 0.36) return t;
    const ok = l.map(x => (typeof x === 'string' ? { t: x } : x)).filter(x => !x.if || S.NOW[x.if](g)),
      hi = ok[(hash(g.seed, g.day, 4400 + n) * ok.length) | 0].t.replace('{y}', m.name);
    m.called[who] = 1;
    return t ? hi + ' ' + t : hi;
  };

  /* ---------- what people say about what you've got on ----------
     Whoever gave it to you notices first. Nobody mentions your clothes more than once in four days, and only one person does on any day */
  S.spotted = (g, who) => {
    const m = g.me;
    if (!m || m.spot === g.day || g.day - ((m.spots || {})[who] || -9) < 4) return '';
    const on = S.wearing(g),
      l = D.SPOT.filter(
        x => x.who === who && on.some(k => k === x.w || id(k) === x.w) && g.day - (m.said[S.mark(x.t)] || -99) > 40
      ),
      theirs = l.filter(x => W[id(x.w)].who === who || (who === 'vet' && x.w === 'scrubs') || (who === 'brenda' && x.w === 'patch')),
      from = theirs.length ? theirs : l;
    if (!from.length || (!theirs.length && dice(g, 20 + who.length) > 0.6)) return '';
    const x = from[(dice(g, 30 + who.charCodeAt(0)) * from.length) | 0];
    m.said[S.mark(x.t)] = m.spot = (m.spots = m.spots || {})[who] = g.day;
    return x.t;
  };
  const word = S.word;
  S.word = (g, who, past, bare) => {
    const t = bare ? '' : S.spotted(g, who);
    if (t) {
      (g.heard[who] = g.heard[who] || {}).day = g.day;
      return { t: [S.byName(g, who, t)] };
    }
    const w = word(g, who, past, bare);
    return bare || typeof w.t[0] !== 'string' ? w : { ...w, t: [S.byName(g, who, w.t[0]), ...w.t.slice(1)] };
  };
  /* the same when they've come about something. It goes in front of the first thing they say */
  S.openers = (g, b, r) => {
    const back = S.hello(g, b),
      l = S.opens(g, b, r);
    if (back) return [back, ...l];
    return b.hush || !D.CALLED[b.who] || typeof l[0] !== 'string' ? l : [S.byName(g, b.who, l[0]), ...l.slice(1)];
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
