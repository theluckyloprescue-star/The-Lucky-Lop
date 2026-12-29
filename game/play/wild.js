/* The Lucky Lop: the wild things that come and go by themselves. For now, a pair of blue tits who live in the sign.
   They never stay put: they fly in, look about, hop, see to the nest and go. They leave if you walk up to them, come back if you keep still, and sleep at night.
   Which day the nest is up to is in js/moments.js. What it says about itself is in words/screens/wild.js */
(LL => {
  const { Px, thing, INK, rnd, WOOD } = LL,
    W = LL.World,
    C = LL.Close,
    A = LL.Audio,
    P = LL.Panels,
    M = LL.Main,
    S = globalThis.Sim,
    spr = W.spr,
    { min, max, round, floor, sin, cos, PI, hypot, random } = Math;
  const asleep = () => 1 - W.ambient(W.min).reduce((a, b) => a + b, 0) / 3 > 0.36;

  /* ---------- the birds, as small as they are in the yard ---------- */
  const PAL = {
    b: '#3f86c9',
    w: '#fffaf0',
    k: '#22304a',
    y: '#ffd84f',
    l: '#fff0a0',
    g: '#7f9a52',
    u: '#3f7fb8',
    t: '#2f6a94',
    o: '#3b3547',
    f: '#5a5566',
    c: '#7fa39a',
    r: '#ee5a3a'
  };
  const rows = l =>
    thing(l[0].length + 2, l.length + 2, p =>
      l.forEach((s, y) => [...s].forEach((c, x) => c !== '.' && p.set(x + 1, y + 1, PAL[c])))
    );
  const TIT = {
    sit: [
      '......bbb..',
      '.....wbbbw.',
      '.....wkkkoo',
      '...ggwwww..',
      '..guuwyyy..',
      '.tuuuyyyy..',
      'tt.uyylyy..',
      't...yyly...',
      '.....f.f...'
    ],
    look: [
      '.....bbb...',
      '....wbbbw..',
      '....kkkkk..',
      '...gwwoww..',
      '..guuwyyy..',
      '.tuuuyyyy..',
      'tt.uyylyy..',
      't...yyly...',
      '.....f.f...'
    ],
    up: ['..uu.......', '..uuu......', '...uuu.bbb.', '.t.gguwbbbw', 'tttggywkkoo', '...yyyywww.', '....yyyy...'],
    down: ['.......bbb.', '.t.gggwbbbw', 'tttguuwkkoo', '...uuuywww.', '..uuuyyy...', '..uu.......', '..u........'],
    chick: ['..ccc..', '.lccc..', '.lkklo.', 'cglyyl.', '.guyyl.', '..yyy..', '..f.f..']
  };
  const flip = p => {
    const o = new Px(p.w, p.h);
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++)
        for (let i = 0, a = (y * p.w + x) * 4, b = (y * p.w + p.w - 1 - x) * 4; i < 4; i++) o.d[b + i] = p.d[a + i];
    return o;
  };
  /* pose, which way it faces (1 is right), and what it has in its beak */
  const tit = (pose, f = 1, got = '') =>
    spr(`tit${pose}${f}${got}`, () => {
      const p = rows(TIT[pose]);
      if (got) {
        const y = { sit: 4, look: 5, up: 6, down: 4 }[pose],
          q = new Px(p.w + 2, p.h + 2);
        q.blit(p, 0, 0);
        const x = pose === 'look' ? 6 : 12;
        if (got === 'worm') {
          q.rect(x, y - 1, 2, 1, '#8ccb5d');
          q.rect(x + 1, y, 1, 2, '#5f9a4a');
        } else {
          q.rect(x - 1, y - 1, 3, 1, '#8ccb5d');
          q.rect(x, y, 3, 1, '#5a8a45');
          q.set(x + 1, y + 1, '#c9c2b8');
        }
        return f > 0 ? q : flip(q);
      }
      return f > 0 ? p : flip(p);
    });
  LL.K.tit = () => rows(TIT.sit);

  /* the hole in the O, with whatever can be seen in it from the path. small: the sign painted by hand has a smaller O */
  const hole = (at, open, small) =>
    spr(`tithole${at}${open}${small}`, () => {
      const l = {
        fly: ['.nnn.', 'nnnnn', 'nnnnn', 'ncccn', 'nkykn', 'nyoyn', 'mmgmm', '.gmg.'],
        faces: open
          ? ['.nnn.', 'nnnnn', 'nccnn', 'yryrn', 'nccnc', 'yryry', 'mgmmg', '.mgm.']
          : ['.nnn.', 'nnnnn', 'nnnnn', 'ncnnn', 'cyccn', 'kyoky', 'mgmmg', '.mgm.'],
        feed: open
          ? ['.nnn.', 'nnnnn', 'nnnnn', 'nnnnn', 'nynyn', 'yryry', 'mgmmg', '.mgm.']
          : ['.nnn.', 'nnnnn', 'nnnnn', 'nnnnn', 'nnnnn', 'nnnnn', 'mgmmg', '.mgm.'],
        eggs: ['.nnn.', 'nnnnn', 'nnnnn', 'nnnnn', 'nnnnn', 'nwnwn', 'mgmmg', '.mgm.'],
        build: ['.nnn.', 'nnnnn', 'nnnnn', 'nnnnn', 'nnnnn', 'nnnnn', 'nmgmn', '.mgm.']
      }[at];
      /* two dots by three: all there is room for in letters painted by hand */
      const tiny = {
        fly: 'nnccky',
        faces: open ? 'ccyryr' : 'cckyyo',
        feed: open ? 'nnynmg' : 'nnnnmg',
        eggs: 'nnnwmg',
        build: 'nnnnmg'
      }[at];
      const C1 = {
          n: '#1b1420',
          c: PAL.c,
          k: INK,
          y: '#ffd84f',
          o: '#e0a020',
          r: '#ee5a3a',
          m: '#6b8a45',
          g: '#a9713c',
          w: '#fffaf0'
        },
        r = small ? tiny.match(/../g) : l,
        p = new Px(r[0].length, r.length);
      r.forEach((s, y) => [...s].forEach((c, x) => c !== '.' && p.set(x, y, C1[c])));
      return p;
    });

  /* ---------- in the yard ---------- */
  /* where the top of the sign is, and the O. The first sign was painted by hand, so its O is somewhere else */
  const SIGN = g =>
      g.ch > 1 ? { y: 221, a: 306, b: 354, x: 329.5, h: 246 } : { y: 234, a: 306, b: 354, x: 317, h: 248, small: 1 },
    Z = 270;
  let birds = [],
    items = [],
    key = '',
    still = 0,
    was = [0, 0],
    open = 0;
  const clear = () => {
    if (items.length) W.extra = W.extra.filter(x => !items.includes(x));
    items = [];
    birds = [];
    key = '';
  };
  const away = (b, t) => {
    b.st = 'away';
    /* they stay in more when it's wet or cold, and when the player has asked for less movement */
    b.t = t * (W.calm ? 2.4 : 1) * (['rain', 'frost', 'snow'].includes(LL.Weather.now().k) ? 1.8 : 1);
  };
  const fly = (b, x, y, s, then) => {
    b.st = 'fly';
    b.p = 0;
    b.from = [b.x, b.y];
    b.to = [x, y];
    b.s = s;
    b.then = then;
    b.f = x >= b.x ? 1 : -1;
  };
  const leave = (b, t) => {
    const d = random() < 0.5 ? 1 : -1;
    fly(b, b.x + d * (190 + random() * 90), 120 + random() * 36, 1.25, () => away(b, t));
  };
  const visit = (g, b, q) => {
    const d = random() < 0.5 ? 1 : -1,
      at = q.at;
    b.got = b.young ? '' : at === 'build' ? 'moss' : at === 'eggs' ? '' : 'worm';
    b.x = q.s.x + d * (200 + random() * 80);
    b.y = 118 + random() * 34;
    const X = b.young ? b.home : q.s.a + random() * (q.s.b - q.s.a);
    fly(b, X, q.s.y, 1.35, () => {
      b.st = 'sit';
      b.t = b.young ? 4 + random() * 6 : 1.8 + random() * 1.9;
      b.n = 0.3;
      if (!b.young && ['feed', 'faces'].includes(at)) open = 5;
    });
  };
  const step = (g, b, dt, q) => {
    if (b.st === 'away') {
      if ((b.t -= dt) <= 0 && !q.scare) visit(g, b, q);
      return;
    }
    if (b.st === 'fly') {
      b.p = min(1, b.p + dt / b.s);
      const u = b.p,
        [x0, y0] = b.from,
        [x1, y1] = b.to;
      b.x = x0 + (x1 - x0) * u;
      /* small birds bounce along rather than fly straight */
      b.y = y0 + (y1 - y0) * u * (2 - u) - Math.abs(sin(u * PI * 3)) * 9 * (1 - u * 0.6);
      if (u >= 1) b.then();
      return;
    }
    if (b.st === 'in') {
      /* down off the top, and into the O */
      b.p = min(1, b.p + dt / 0.28);
      b.x = b.from[0] + (q.s.x - b.from[0]) * b.p;
      b.y = b.from[1] + (q.s.h - b.from[1]) * b.p;
      if (b.p < 1) return;
      b.st = 'gone';
      b.t = q.at === 'build' ? 2.4 + random() * 2 : q.at === 'eggs' ? 5 + random() * 5 : 1.1 + random();
      if (['feed', 'faces'].includes(q.at) && near(q, 170)) {
        W.say(q.s.x + 1, q.s.y - 6, 'cheep', '#fff6df');
        A.play('cheeps', 0.6);
      }
      return;
    }
    if (b.st === 'gone') {
      if ((b.t -= dt) > 0) return;
      b.x = q.s.x;
      b.y = q.s.h;
      b.got = '';
      leave(b, 5 + random() * 8);
      return;
    }
    /* sitting on top of the sign: a look about, a hop along, and in */
    if (q.scare) {
      if (near(q, 170)) A.play('flit', 0.6);
      return leave(b, 7 + random() * 7);
    }
    b.hop = max(0, (b.hop || 0) - dt * 5);
    if ((b.n -= dt) <= 0) {
      b.n = 0.35 + random() * 0.7;
      const k = random();
      if (k < 0.4) b.f = -b.f;
      else if (k < 0.65) b.look = 1 - (b.look || 0);
      else {
        b.hop = 1;
        b.x = max(q.s.a, min(q.s.b, b.x + b.f * (3 + random() * 4)));
      }
    }
    if ((b.t -= dt) > 0) return;
    if (b.young) {
      if (random() < 0.5) {
        b.t = 3 + random() * 5;
        b.hop = 1;
      } else leave(b, 4 + random() * 6);
      return;
    }
    if (q.at === 'fly') {
      /* nobody is going to bring it to them now */
      return leave(b, 5 + random() * 7);
    }
    b.st = 'in';
    b.p = 0;
    b.from = [b.x, b.y];
  };
  const near = (q, r) => !W.nobody && hypot(W.player.x - q.s.x, W.player.y - 268) < r;
  const tick = (dt, on) => {
    const g = M.g,
      at = on && W.scene.id === 'yard' ? S.nestAt(g) : '';
    if (!at) return items.length ? clear() : 0;
    const k = M.run + at + g.day + W.mapNo;
    if (k !== key) {
      clear();
      key = k;
      birds = [0, 1].map(i => ({ i, st: 'away', t: 1.2 + i * 5, x: 0, y: 0, f: 1 }));
      const s = SIGN(g);
      /* the last day of spring: they are out, and all over the place */
      if (at === 'fly')
        for (let i = 0; i < 4; i++)
          birds.push({
            i: i + 2,
            young: 1,
            st: 'sit',
            t: 3 + i * 2.2,
            n: i * 0.3,
            f: i % 2 ? 1 : -1,
            y: s.y,
            home: s.a + 2 + i * 14,
            x: s.a + 2 + i * 14
          });
      items = [{ k: 'st_nest' }, ...birds.map(() => ({ k: 'bird' }))].map(e => ({ ...e, scene: 'yard', up: 0, z: Z }));
    }
    const p = W.player,
      q = { s: SIGN(g), at };
    still = hypot(p.x - was[0], p.y - was[1]) > 0.4 ? 0 : still + dt;
    was = [p.x, p.y];
    /* keep still, and they stop minding you */
    q.scare = near(q, 74) && still < 4;
    const night = asleep();
    open = max(0, open - dt);
    const h = items[0];
    h.c = hole(at, !night && open > 0 && floor(W.t * 5) % 2 ? 1 : 0, q.s.small || 0);
    h.x = q.s.x;
    h.y = q.s.h;
    h.z = Z - 1;
    birds.forEach((b, i) => {
      if (night) {
        if (b.st !== 'away') b.st = 'away';
        b.t = 2 + i * 3;
      } else step(g, b, dt, q);
      const e = items[i + 1],
        out = b.st !== 'away' && b.st !== 'gone';
      if (out) {
        const flap =
          b.st === 'fly' ? (floor(W.t * 13 + i) % 2 ? 'up' : 'down') : b.st === 'in' ? 'down' : b.look ? 'look' : 'sit';
        e.c = b.young
          ? spr(`titch${b.f}`, () => (b.f > 0 ? rows(TIT.chick) : flip(rows(TIT.chick))))
          : tit(flap, b.f, b.got);
        e.x = b.x;
        e.y = b.y;
        e.up = b.hop ? round(sin(b.hop * PI) * 4) : 0;
      }
      const has = W.extra.includes(e);
      if (out && !has) W.extra.push(e);
      if (!out && has) W.extra = W.extra.filter(x => x !== e);
    });
    if (!W.extra.includes(h)) W.extra.push(h);
  };

  /* ---------- the nest, from close to ---------- */
  const pic = (k, f) => spr('wild:' + k, f);
  /* the O off the sign, as big as the screen. z: how much bigger than on a phone */
  const board = (w, h, z, own) => {
    const p = new Px(w, h),
      cx = round(w / 2),
      cy = round(h * 0.53),
      ink = own ? '#3a2418' : '#17131d',
      c = own ? ['#d9c9ac', '#fff6df', '#ffffff'] : ['#a93325', '#ee4630', '#ff8a6e'];
    if (own) LL.planks(p, 0, 0, w, h, WOOD, 0, round(31 * z));
    else {
      p.rect(0, 0, w, h, '#fff6df');
      for (let i = 0; i < 220; i++)
        p.rect(rnd(i, 1, 90) * w, rnd(i, 2, 90) * h, 8 + rnd(i, 3, 90) * 26, 1, '#eadfbf', 0.7);
      p.rect(0, 0, w, round(5 * z), '#ffffff');
    }
    const box = (x, y, a, b, q) => p.rect(round(cx + x * z), round(cy + y * z), round(a * z), round(b * z), q),
      o = (x, y, a, b, q, k) => p.oval(cx + x * z, cy + y * z, a * z, b * z, q, k);
    /* an L on one side and a P on the other */
    for (const [d, q] of [
      [2, ink],
      [0, c[1]]
    ]) {
      box(-164 - d, -72 - d, 30 + d * 2, 142 + d * 2, q);
      box(-164 - d, 42 - d, 84 + d * 2, 28 + d * 2, q);
      box(82 - d, -72 - d, 30 + d * 2, 142 + d * 2, q);
      box(82 - d, -72 - d, 66 + d * 2, 84 + d * 2, q);
      o(148, -30, 26 + d, 42 + d, q);
    }
    box(-164, -72, 30, 5, c[2]);
    box(-134, 42, 54, 5, c[2]);
    box(82, -72, 66, 5, c[2]);
    box(-164, 62, 84, 8, c[0]);
    o(136, -30, 14, 19, ink);
    o(137, -29, 12, 17, own ? '#8b5439' : '#fff6df');
    o(0, 0, 66, 76, ink);
    o(0, 0, 64, 74, c[1]);
    o(3, 5, 60, 68, c[0], 0.55);
    o(-3, -4, 58, 67, c[1]);
    for (let i = 0; i < 90; i++) {
      const a = PI + rnd(i, 4, 90) * 1.5;
      p.rect(cx + cos(a) * 57 * z, cy + sin(a) * 67 * z, 3 * z, 2 * z, c[2], 0.8);
    }
    /* and somewhere to live in the middle of it */
    o(0, 0, 42, 51, ink);
    o(0, 0, 40, 49, '#4a3327');
    o(0, 3, 38, 47, '#241a22');
    o(0, 8, 35, 42, '#17111a');
    for (let i = 0; i < 26; i++) {
      const a = rnd(i, 5, 90) * PI * 2;
      p.line(cx + cos(a) * 39 * z, cy + sin(a) * 48 * z, cx + cos(a) * 34 * z, cy + sin(a) * 43 * z, '#6b4a33', 0.8);
    }
    return p;
  };
  /* the front edge of the nest: moss, dry grass, and a surprising amount of rabbit */
  const cup = (z, full) => {
    const w = round(84 * z),
      h = round(40 * z),
      p = new Px(w, h),
      inside = (x, y) => ((x - w / 2) / (39 * z)) ** 2 + ((y + 10 * z) / (47 * z)) ** 2 < 1;
    for (let i = 0; i < 520 * z * z; i++) {
      const x = 4 + rnd(i, 1, 91) * (w - 8),
        y = 6 * z + rnd(i, 2, 91) * (h - 8 * z) + ((x - w / 2) / (w / 2)) ** 2 * -4 * z;
      if (!inside(x, y) || (full < 1 && rnd(i, 7, 91) > full)) continue;
      const c = ['#4c6b34', '#6b8a45', '#8aa05a', '#a9713c', '#c9a24a', '#5a7a3a', '#d9c9ac'][floor(rnd(i, 3, 91) * 7)];
      p.line(x, y, x + (rnd(i, 4, 91) - 0.5) * 13 * z, y + (rnd(i, 5, 91) - 0.5) * 4 * z, c);
    }
    for (let i = 0; i < 26 * z * full; i++) {
      const x = w / 2 + (rnd(i, 1, 92) - 0.5) * w * 0.7,
        y = 6 * z + rnd(i, 2, 92) * 7 * z;
      p.line(x, y, x + (rnd(i, 3, 92) - 0.5) * 9 * z, y - rnd(i, 4, 92) * 4 * z, i % 3 ? '#cfc9cc' : '#ffffff');
    }
    return p;
  };
  const eggs = z => {
    const p = new Px(round(56 * z), round(22 * z));
    [
      [18, 8],
      [38, 8],
      [10, 13],
      [28, 14],
      [46, 13]
    ].forEach(([x, y], i) => {
      p.oval(x * z, y * z, 8 * z, 6.4 * z, '#c9b8a8');
      p.oval(x * z, y * z - z * 0.6, 7.4 * z, 5.6 * z, '#fffaf0');
      for (let j = 0; j < 9; j++)
        p.rect((x - 5 + rnd(i, j, 93) * 10) * z, (y - 4 + rnd(j, i, 94) * 7) * z, max(1, z), max(1, z), '#c07a5a');
    });
    return p;
  };
  /* one of the five. k: shut, wide (open), or zz (asleep) */
  const chick = (z, k, n) => {
    const p = new Px(round(30 * z), round(28 * z)),
      o = (x, y, a, b, c) => p.oval(x * z, y * z, a * z, b * z, c),
      r = (x, y, a, b, c) => p.rect(round(x * z), round(y * z), max(1, round(a * z)), max(1, round(b * z)), c);
    o(15, 16, 11.5, 10.5, '#f3cf5a');
    o(14, 17, 10, 9, '#ffe98a');
    o(15, 9, 10.5, 5.4, '#6f9a94');
    o(14, 8, 8, 3.4, '#93b9b0');
    for (let i = 0; i < 5; i++) r(9 + i * 3 + rnd(i, n, 95) * 2, 2 + rnd(i, n, 96) * 2, 1, 3, '#cfd8cc');
    if (k === 'wide') {
      r(4, 11, 22, 1.4, '#3f4a5c');
      o(15, 17, 9, 8.4, '#e0a020');
      o(15, 17, 8.4, 7.6, '#ffd84f');
      o(15, 17.6, 6, 5.4, '#c93a2a');
      o(15, 18.4, 4, 3.4, '#ff7a5a');
      for (const x of [7.5, 22.5]) o(x, 11.4, 1.9, 1.9, '#17131d');
    } else {
      r(4, 13, 22, 1.4, '#3f4a5c');
      for (const x of [9, 21]) {
        if (k === 'zz') r(x - 2, 14, 4, 1.2, '#17131d');
        else {
          o(x, 13.6, 2.6, 2.8, '#17131d');
          r(x - 1, 12, 1, 1, '#ffffff');
        }
      }
      o(15, 18.6, 4.6, 2.4, '#e0a020');
      o(15, 18, 3.8, 1.5, '#ffd84f');
      r(11, 18.6, 8, 0.8, '#8a5a12');
    }
    return p.outline(INK);
  };
  /* a grown one, facing left. k: sit, look, up, down */
  const parent = (z, k, got) => {
    const p = new Px(round(76 * z), round(60 * z)),
      o = (x, y, a, b, c, q) => p.oval(x * z, y * z, a * z, b * z, c, q),
      r = (x, y, a, b, c) => p.rect(round(x * z), round(y * z), max(1, round(a * z)), max(1, round(b * z)), c),
      ln = (x, y, a, b, c, n = 1) => {
        for (let i = 0; i < n * z; i++) p.line(x * z, y * z + i, a * z, b * z + i, c);
      };
    ln(54, 34, 72, 41, '#2f6a94', 5);
    ln(54, 34, 72, 41, '#4f96cc', 1);
    if (k === 'up') {
      o(50, 14, 8, 15, '#2f6a94');
      o(48, 13, 6, 13, '#4f96cc');
    }
    o(40, 34, 18, 12.5, '#e8b92f');
    o(38, 35, 16, 11, '#ffd84f');
    o(35, 38, 12, 7, '#fff0a0');
    o(46, 28, 13, 7.5, '#7f9a52');
    o(44, 26, 10, 4.6, '#a3bb70');
    if (k === 'down') {
      o(48, 44, 9, 13, '#2f6a94');
      o(47, 42, 7, 11, '#4f96cc');
      ln(42, 34, 50, 36, '#ffffff', 2);
    } else if (k !== 'up') {
      o(49, 32, 13, 6.6, '#2f6a94');
      o(47, 30.6, 12, 5.4, '#4f96cc');
      ln(38, 27, 42, 35, '#ffffff', 2);
      for (let i = 0; i < 3; i++) ln(46 + i * 4, 33, 56 + i * 3, 36, '#22557a');
    }
    const q = k === 'look' ? 3 : 0;
    o(22 + q, 21, 12, 11, '#c9d3dc');
    o(21 + q, 20.4, 11.4, 10.4, '#fffaf0');
    o(22 + q, 13.4, 10.6, 5.6, '#2f6a94');
    o(21 + q, 12.4, 9, 4.2, '#4f96cc');
    r(10 + q, 19, 23, 2.2, '#22304a');
    ln(31 + q, 21, 26 + q, 30, '#22304a', 2);
    o(18 + q, 30, 3.4, 2.2, '#22304a');
    if (k === 'look') {
      for (const x of [17, 28]) {
        o(x + 2, 20.4, 2.5, 2.7, '#17131d');
        r(x + 1, 18.6, 1.2, 1.2, '#ffffff');
      }
      o(24.5, 25, 2.6, 2, '#3b3547');
    } else {
      o(17, 20.2, 2.7, 2.9, '#17131d');
      r(15.4, 18.4, 1.3, 1.3, '#ffffff');
      for (let i = 0; i < 5; i++) r(6 + i, 21 - i * 0.4, 1, 1 + i * 0.8, '#3b3547');
    }
    if (k === 'sit' || k === 'look')
      for (const x of [34, 41]) {
        ln(x, 45, x - 2, 51, '#47506a');
        ln(x - 5, 51, x, 51, '#47506a');
      }
    if (got) {
      const [x, y] = k === 'look' ? [24.5, 26] : [6, 22];
      if (got === 'worm') {
        ln(x - 4, y - 1, x + 1, y, '#5f9a4a', 3);
        ln(x - 4, y - 1, x - 5, y + 6, '#74b155', 3);
        r(x - 5, y + 5, 2, 2, '#c3ea88');
      } else
        for (let i = 0; i < 14; i++)
          ln(
            x - 1,
            y + 1,
            x - 9 + rnd(i, 1, 97) * 14,
            y - 4 + rnd(i, 2, 97) * 13,
            ['#5a7a3a', '#8aa05a', '#cfc9cc', '#6b8a45'][i % 4]
          );
    }
    return p.outline(INK);
  };

  const SPOT = [
    [-16, -6, 0],
    [15, -7, 1],
    [-25, 9, 2],
    [0, 11, 3],
    [24, 9, 4]
  ];
  /* resolves when you leave */
  P.nestLook = () =>
    new Promise(done => {
      const g = M.g,
        at = S.nestAt(g),
        zz = asleep(),
        L = WORDS.wild.nest[zz ? 'night' : at],
        v = { st: 'away', t: zz ? 1e9 : 1.6, got: '', who: -1, full: [0, 0, 0, 0, 0], n: 0, hot: 0 };
      const go = async () => {
        if (v.shut) return;
        v.shut = 1;
        await C.close(() => W.refresh());
        done();
      };
      const o = {
        id: 'nest',
        ui: () =>
          `<div class="c-tl"><p class="say1">${L[(g.snest || 0) % L.length]}</p></div><div class="c-br">${C.btn('out', WORDS.rooms.leaveThemToIt, 'soft')}</div>`,
        on: { out: go },
        act: go,
        back: go,
        up(x, y, tap) {
          /* you are not lunch, but they are willing to be persuaded */
          if (tap && !zz && ['feed', 'faces', 'fly'].includes(at)) {
            v.hot = 1.6;
            A.play('cheeps');
          }
        },
        draw(x, w, h, t, dt) {
          const z = round((h / 180) * 4) / 4,
            cx = round(w / 2),
            cy = round(h * 0.53),
            own = g.ch > 1 ? 0 : 1,
            put = (c, X, Y, f) => {
              const a = round(cx + X * z - c.width / 2),
                b = round(cy + Y * z - c.height / 2);
              if (!f) return x.drawImage(c, a, b);
              x.save();
              x.translate(a + c.width, b);
              x.scale(-1, 1);
              x.drawImage(c, 0, 0);
              x.restore();
            };
          x.drawImage(
            pic(`board${own}${w}x${h}`, () => board(w, h, z, own)),
            0,
            0
          );
          v.t -= dt;
          v.hot = max(0, v.hot - dt);
          const feeds = at === 'feed' || at === 'faces',
            PERCH = [58, 2];
          /* one visit: in, a look round, the business, and away */
          if (v.t <= 0) {
            v.n++;
            if (v.st === 'away') {
              v.st = 'in';
              v.t = 0.75;
              v.got = at === 'build' ? 'moss' : at === 'eggs' ? '' : 'worm';
              v.side = v.n % 2;
              A.play('flit');
            } else if (v.st === 'in') {
              v.st = 'look';
              v.t = 1.3 + random() * 0.7;
              if (feeds) A.play('cheeps');
            } else if (v.st === 'look') {
              v.st = feeds ? 'give' : at === 'fly' ? 'wait' : 'nest';
              v.t = feeds ? 0.75 : at === 'fly' ? 3 : at === 'eggs' ? 5 : 2.6;
              if (feeds) {
                /* whoever has waited longest */
                v.who = v.full.indexOf(min(...v.full));
                v.full[v.who] = t + 1;
              }
            } else if (v.st === 'give' || v.st === 'nest') {
              v.st = 'look2';
              v.t = 0.7;
              v.got = '';
              if (feeds) A.play('munch', 0.5);
            } else if (v.st === 'look2' || v.st === 'wait') {
              v.st = 'out';
              v.t = 0.65;
              A.play('flit');
            } else {
              v.st = 'away';
              v.who = -1;
              v.t = 2.4 + random() * 2.6;
            }
          }
          const here = ['in', 'look', 'give'].includes(v.st) || v.hot > 0;
          if (at === 'eggs' && v.st !== 'nest')
            x.drawImage(
              pic('eggs' + z, () => eggs(z)),
              round(cx - 28 * z),
              round(cy + 9 * z)
            );
          if (at === 'feed')
            for (const [X, Y, i] of SPOT) {
              /* too small to see yet, apart from the important part */
              if (!here || zz) continue;
              const up = Math.abs(sin(t * 7 + i * 1.9)) * 7;
              if (i === v.who && v.st === 'give') continue;
              const c = pic('gape' + z, () => {
                const p = new Px(round(17 * z), round(17 * z));
                p.oval(8.5 * z, 8 * z, 7.4 * z, 6.6 * z, '#ffd84f');
                p.oval(8.5 * z, 8.6 * z, 5 * z, 4.6 * z, '#d9452f');
                p.oval(8.5 * z, 9.4 * z, 3 * z, 2.6 * z, '#ff8f6a');
                return p.outline(INK);
              });
              put(c, X * 0.9, Y + 6 - up);
            }
          if (at === 'faces' || at === 'fly')
            for (const [X, Y, i] of at === 'fly' ? [[0, 6, 3]] : SPOT) {
              const ate = t - v.full[i] < 4 && v.full[i],
                wide = here && !ate && !zz && (at !== 'fly' || v.hot > 0),
                up = zz
                  ? sin(t * 1.1 + i) * 0.8
                  : wide
                    ? Math.abs(sin(t * 6.5 + i * 1.7)) * 5 + 2
                    : sin(t * 1.6 + i * 2) > 0.9
                      ? 2
                      : 0,
                k = zz || (!wide && sin(t * 0.9 + i * 2.4) > 0.985) ? 'zz' : wide ? 'wide' : 'shut';
              put(
                pic(`chick${k}${i}${z}`, () => chick(z, k, i)),
                X + (at === 'fly' ? sin(t * 0.8) * 4 : 0),
                Y - up
              );
            }
          if (zz && (at === 'build' || at === 'eggs' || at === 'feed'))
            put(
              pic('psleep' + z, () => {
                const p = parent(z, 'sit', '');
                p.rect(round(13 * z), round(18 * z), round(7 * z), round(5 * z), '#22304a');
                p.rect(round(13 * z), round(20 * z), round(7 * z), max(1, round(z)), '#8c97aa');
                return p;
              }),
              2,
              8 + sin(t * 1.1) * 0.8
            );
          if (v.st === 'nest')
            put(
              pic(`par${at === 'eggs' ? 'look' : 'sit'}moss${at}${z}`, () =>
                parent(z, at === 'eggs' ? 'look' : 'sit', at === 'eggs' ? '' : 'moss')
              ),
              4 + (at === 'build' ? sin(t * 15) * 2 : 0),
              8,
              at === 'build' && floor(t * 1.4) % 2
            );
          x.drawImage(
            pic(`cup${at === 'build' ? S.momStay(g, 'nest') : 9}${z}`, () =>
              cup(z, at === 'build' ? 0.35 + S.momStay(g, 'nest') * 0.2 : 1)
            ),
            round(cx - 42 * z),
            round(cy + 14 * z)
          );
          if (['in', 'out', 'look', 'look2', 'give', 'wait'].includes(v.st)) {
            const q = v.st === 'in' ? 1 - v.t / 0.75 : v.st === 'out' ? v.t / 0.65 : 1,
              u = max(0, min(1, q)),
              fl = v.st === 'in' || v.st === 'out',
              X0 = w / z / 2 + 40,
              X =
                PERCH[0] + (X0 - PERCH[0]) * (1 - u) ** 1.4 - (v.st === 'give' ? 20 * sin(min(1, v.t / 0.75) * PI) : 0),
              Y = PERCH[1] - 56 * (1 - u) + (v.st === 'give' ? 5 : 0) - (fl ? Math.abs(sin(u * PI * 2)) * 8 : 0),
              k = fl
                ? floor(t * 14) % 2
                  ? 'up'
                  : 'down'
                : v.st === 'give'
                  ? 'sit'
                  : floor(t * 1.7) % 3 === 1
                    ? 'look'
                    : 'sit';
            put(
              pic(`par${k}${v.got}${z}`, () => parent(z, k, v.got)),
              X,
              Y,
              v.st === 'out'
            );
          }
          /* the four who have worked it out, going past to show the fifth */
          if (at === 'fly' && !zz)
            for (let i = 0; i < 2; i++) {
              const u = (t * (0.16 + i * 0.05) + i * 0.55) % 1.7;
              if (u > 1) continue;
              const c = tit(floor(t * 13 + i) % 2 ? 'up' : 'down', i ? 1 : -1);
              x.drawImage(
                c,
                round(i ? u * (w + 40) - 20 : w + 20 - u * (w + 40)),
                round(h * (0.16 + i * 0.7) - Math.abs(sin(u * PI * 5)) * 10),
                c.width * 2,
                c.height * 2
              );
            }
          C.outdoors(x, w, h, t, { sky: 0 });
        }
      };
      C.open(o);
    });
  LL.Wild = { tick, clear, birds: () => birds, flying: p => rows(TIT[p]) };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
