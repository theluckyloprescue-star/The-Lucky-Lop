/* The Lucky Lop: the photos stuck in the scrapbook. Each one is drawn from what the book remembers, at whatever size it's wanted.
   LL.snapOf(e, w, h) gives a picture for anything in S.bookAll. Sizes are in the game's own pixels, so nothing's ever stretched */
(LL => {
  const { Px, rnd } = LL,
    UI = LL.UI,
    W = LL.World,
    M = LL.Main,
    P = LL.Panels,
    T = LL.T,
    K = LL.K,
    S = globalThis.Sim,
    D = globalThis.LD,
    { min, max, round, floor } = Math,
    G = () => M.g;

  /* ---------- the small things you noticed ---------- */
  const COAT = c =>
      c === 'ivy'
        ? c
        : { ear: 'lop', body: 'agouti', head: 'agouti', ears: 'brown', chest: 'fawn', feet: 'fawn', fur: 1 },
    bun =
      (coat, pose, k = 0.62) =>
      () =>
        LL.rabbit(COAT(coat), pose, k),
    man = k => () => {
      const q = LL.walker(LL.who(k), 'd', 0, '', 0, 0),
        o = new Px(q.w, 26);
      for (let y = 0; y < 26; y++)
        for (let x = 0; x < q.w; x++) {
          const i = (y * q.w + x) * 4;
          if (q.d[i + 3] > 80) o.set(x, y, '#' + [0, 1, 2].map(n => q.d[i + n].toString(16).padStart(2, '0')).join(''));
        }
      return o;
    };
  const ICON = {
    deliv: () => LL.bale(),
    dig: K.hole,
    spoon: K.spoon,
    glove: K.glove,
    wave: man('femi'),
    tea: K.mug,
    rhub: man('keith'),
    spar: K.sparrow,
    kseat: man('keith'),
    roof: bun('brown', 'stand'),
    towel: K.towel,
    duck: K.duck,
    snow: () => K.snowr(),
    prints: K.mound,
    nose: () => LL.butterfly('#ff8fb0'),
    robin: K.robin,
    balloon: K.balloon,
    icevan: K.lolly,
    apple: K.apple,
    leaves: () => K.leaves(2),
    noses: bun('brown', 'side'),
    snap: () => LL.P.photo(),
    news: man('mum'),
    hat: K.hat,
    snails: K.snail,
    web: () => {
      const p = new Px(36, 28);
      p.rect(0, 0, 36, 28, '#4a6b8f');
      p.blit(K.web(), 1, 1);
      return p;
    },
    drawing: K.drawing,
    lamb: K.lamb,
    mug: K.mug,
    sunfl: K.sunfl,
    bees: K.bee,
    ringer: () => K.bbird(1),
    cat: K.cat,
    brave: bun('brown', 'front'),
    pillow: bun('brown', 'flop'),
    hedg: K.hoglet,
    kite: K.kite,
    bats: () => K.bat(1),
    nest: () => K.tit(),
    dog: K.dog,
    hen: K.hen,
    swallow: () => K.swift(1),
    smell: man('teacher'),
    proud: man('nora'),
    sunp: bun('ivy', 'flop', 0.7),
    geese: () => K.goose(1)
  };
  for (const k in ICON) LL.P['mo_' + k] = ICON[k];

  /* ---------- where it was taken ---------- */
  const SE = ['spring', 'summer', 'autumn', 'winter'],
    seOf = d => SE[S.season(d)],
    kept = new Map(),
    keep = (k, f) => {
      if (!kept.has(k)) {
        const p = f();
        kept.set(k, p.canvas ? p.canvas() : p);
      }
      return kept.get(k);
    };
  /* the pictures are only wanted while the book's open */
  LL.snapsAway = () => kept.clear();
  const PLACE = {
    /* the yard: sky, the hedge, and grass */
    out(p, w, h, se, k) {
      const hy = round(h * 0.36);
      LL.Weather.sky(p, w, hy + 6, k);
      for (let x = -12, i = 0; x < w + 20; i++, x += 25) p.blit(LL.bush(se, i % 5, 15), x, hy - 21 + (i % 2) * 2);
      LL.grass(p, se, 0, hy + 5, w, h - hy - 5);
      for (let i = 0; i < w / 26; i++)
        p.blit(LL.tuft(se, i + 2), round(rnd(i, 3) * w), round(hy + 12 + rnd(i, 5) * (h - hy - 22)));
    },
    gate(p, w, h, se, k) {
      PLACE.out(p, w, h, se, k);
      const y = round(h * 0.36) - 3,
        g = T.gate();
      for (let x = (w >> 1) - 19 - 24; x > -24; x -= 24) rail(p, x, y);
      for (let x = (w >> 1) + 19; x < w; x += 24) rail(p, x, y);
      p.blit(g, (w >> 1) - 19, y - 1);
    },
    /* the shed: painted boards, a floor, and Ivy's rug */
    shed(p, w, h) {
      const y = round(h * 0.56),
        c = LL.PAINT[((G() || {}).style || {}).room || 'sage'];
      p.rect(0, 0, w, y, c[2]);
      for (let x = 0; x < w; x += 24) p.rect(x, 0, 12, y, c[3], 0.4);
      p.rect(0, y - 4, w, 4, '#f4ead2');
      LL.planks(p, 0, y, w, h - y, ['#6b4a3a', '#8b6248', '#a87a58', '#bd9069'], 0, 13);
    },
    rug(p, w, h) {
      PLACE.shed(p, w, h);
      const y = h * 0.84;
      p.oval(w / 2, y, w * 0.4, h * 0.13, '#97302a');
      p.oval(w / 2, y - 1, w * 0.38, h * 0.11, '#c4453a');
      p.oval(w / 2, y - 1, w * 0.28, h * 0.07, '#e0705c');
    },
    /* somebody's front room, a long way from here */
    room(p, w, h) {
      const y = round(h * 0.62);
      p.rect(0, 0, w, y, '#f3cdb8');
      for (let x = 4; x < w; x += 14)
        for (let j = 5 + (((x / 14) % 2) | 0) * 7; j < y - 6; j += 14) p.rect(x, j, 2, 2, '#e3a98f');
      p.rect(0, y - 4, w, 4, '#fff6df');
      p.rect(0, y, w, h - y, '#8a9a6a');
      for (let i = 0; i < w * 0.8; i++) p.rect(round(rnd(i, 1) * w), round(y + rnd(i, 2) * (h - y)), 2, 1, '#9dad7a');
      /* the sofa they've been given */
      const W1 = round(w * 0.86),
        x0 = (w - W1) >> 1,
        t = round(h * 0.34);
      p.rect(x0, t, W1, h * 0.5, '#2d5f73');
      p.rect(x0 + 3, t + 2, W1 - 6, h * 0.3, '#4a8ba3');
      p.rect(x0 + 3, t + 2, W1 - 6, 2, '#79b4c8');
      p.rect(x0 - 3, t + h * 0.14, 9, h * 0.4, '#3c7489');
      p.rect(x0 + W1 - 6, t + h * 0.14, 9, h * 0.4, '#3c7489');
      p.rect(x0 + 6, t + h * 0.32, W1 - 12, h * 0.14, '#5f9fb6');
      p.rect(x0 + 6, t + h * 0.32, W1 - 12, 2, '#8fc6d8');
      p.rect(w >> 1, t + h * 0.32, 1, h * 0.14, '#2d5f73');
    },
    /* Rebecca's table */
    vet(p, w, h) {
      p.rect(0, 0, w, h, '#cfe6e4');
      for (let x = 0; x < w; x += 12) p.rect(x, 0, 1, h, '#b4d3d2');
      for (let y = 4; y < h; y += 12) p.rect(0, y, w, 1, '#b4d3d2');
      const y = round(h * 0.7);
      p.rect(0, y, w, h - y, '#8fa3b5');
      p.rect(0, y, w, 3, '#dfe8ef');
      p.rect(0, y + 3, w, 1, '#6d8194');
    },
    /* a table with a cloth on it, for anything that was put down to have its picture taken */
    table(p, w, h) {
      LL.planks(p, 0, 0, w, round(h * 0.6), LL.WOOD, 1, 11);
      const y = round(h * 0.6);
      p.rect(0, y, w, h - y, '#f6e7c4');
      p.rect(0, y, w, 1, '#fffdf6');
      for (let x = 0; x < w; x += 16) p.rect(x, y + 1, 8, h - y, '#ee8f7c', 0.55);
      for (let j = y + 8; j < h; j += 16) p.rect(0, j, w, 8, '#ee8f7c', 0.4);
    },
    night(p, w, h, se) {
      p.rect(0, 0, w, h, '#24305f');
      p.rect(0, h * 0.4, w, h, '#33407a');
      for (let i = 0; i < 30; i++) p.set(rnd(i, 1, 8) * w, rnd(i, 2, 8) * h * 0.5, '#fff6df');
      LL.grass(p, se, 0, round(h * 0.7), w, h);
      p.rect(0, round(h * 0.7), w, h, '#24305f', 0.55);
      p.blit(LL.Grow.bunting(162), round((w - 162) / 2), 3);
    }
  };
  const rail = (p, x, y) => {
    for (const j of [6, 14]) {
      p.rect(x, y + j, 24, 4, LL.WOOD[2]);
      p.rect(x, y + j, 24, 1, LL.WOOD[4]);
    }
    p.rect(x + 10, y + 2, 4, 22, LL.WOOD[1]);
    p.rect(x + 10, y + 2, 1, 22, LL.WOOD[3]);
  };
  const scenery = (k, w, h, se = 'summer', we = 'sun') =>
    keep(['bg', k, w, h, se, we].join(), () => {
      const p = new Px(w, h);
      PLACE[k](p, w, h, se, we);
      return p;
    });
  const place = (k, w, h, day) => {
    const se = seOf(day),
      out = k === 'out' || k === 'gate',
      we = out ? S.weather(G(), day).k : '';
    return keep(['at', k, w, h, out || k === 'night' ? se : '', we].join(), () => {
      const p = new Px(w, h);
      PLACE[k](p, w, h, se, we);
      return p;
    });
  };

  /* ---------- who's in it ---------- */
  const rab = (r, pose, k, o) => UI.rabbitPic(r.id === 'ivy' ? 'ivy' : r.coat, pose, k, o),
    icon = n => keep('ic' + n, () => (LL.P[n] || LL.P.star)()),
    face = (who, tall) =>
      keep('fc' + JSON.stringify([who, tall]), () => LL.face({ ...LL.who(who), tall }, 0, 0, 'happy')),
    shade = (w, h) =>
      keep('sh' + w + ',' + h, () => {
        const p = new Px(w, h);
        p.oval(w / 2 - 0.5, h / 2 - 0.5, w / 2, h / 2, '#101c2c');
        return p;
      });
  /* put something down, with its feet at x, y. s: how many times bigger. up: off the ground */
  const put = (c, p, x, y, { s = 1, flip = 0, up = 0, sh = 1 } = {}) => {
    const w = p.width * s,
      h = p.height * s;
    if (sh) {
      const q = shade(max(6, round(w * (up ? 0.6 : 0.86))), max(3, round(min(10, h * 0.14))));
      c.globalAlpha = 0.28;
      c.drawImage(q, round(x - q.width / 2), round(y - q.height * 0.62));
      c.globalAlpha = 1;
    }
    c.save();
    c.translate(round(x - w / 2) + (flip ? w : 0), round(y - h - up));
    c.scale(flip ? -s : s, s);
    c.drawImage(p, 0, 0);
    c.restore();
  };
  /* a carrier, and whoever's looking out of it */
  const carrier = (c, X, Y, w, h, l, shut) => {
    [X, Y, w, h] = [X, Y, w, h].map(round);
    const x = round(X - w / 2),
      y = round(Y - h),
      B = ['#17131d', '#2f6a94', '#4a90bd', '#79b9dc'],
      r = (a, b, d, e, q) => ((c.fillStyle = q), c.fillRect(round(a), round(b), round(d), round(e))),
      hw = round(w * 0.34),
      b = max(4, round(w * 0.09)),
      t = max(5, round(h * 0.16));
    c.globalAlpha = 0.28;
    c.drawImage(shade(w + 6, 9), x - 3, Y - 6);
    c.globalAlpha = 1;
    r(X - hw / 2 - 1, y - 6, hw + 2, 8, B[0]);
    r(X - hw / 2, y - 5, hw, 3, B[1]);
    r(X - hw / 2, y - 3, 3, 5, B[1]);
    r(X + hw / 2 - 3, y - 3, 3, 5, B[1]);
    r(x + 1, y, w - 2, h, B[0]);
    r(x, y + 1, w, h - 2, B[0]);
    r(x + 1, y + 1, w - 2, h - 2, B[2]);
    r(x + 1, y + 1, w - 2, 2, B[3]);
    r(x + 1, y + h - 4, w - 2, 3, B[1]);
    const ox = x + b,
      oy = y + t,
      ow = w - b * 2,
      oh = h - t - b;
    r(ox - 1, oy - 1, ow + 2, oh + 2, B[0]);
    r(ox, oy, ow, oh, '#2a2136');
    r(ox, oy + oh - 4, ow, 4, '#d5a946');
    c.save();
    c.beginPath();
    c.rect(ox, oy, ow, oh);
    c.clip();
    const k = min(1.8, oh / (l.length > 1 ? 42 : 34));
    l.forEach((q, i) => {
      const p = rab(q, i ? 'loaf' : 'front', k);
      put(c, p, X + (l.length > 1 ? (i ? 1 : -1) * ow * 0.23 : 0), oy + oh + round(p.height * 0.06), {
        flip: i,
        sh: 0
      });
    });
    c.restore();
    if (shut) for (let i = ox + 5; i < ox + ow - 1; i += 7) r(i, oy, 1, oh, '#cbd2de');
    else {
      /* the door, swung back out of the way */
      r(x + w, oy, 5, oh, B[0]);
      for (let j = oy + 2; j < oy + oh - 1; j += 4) r(x + w + 1, j, 3, 2, '#cbd2de');
    }
  };
  const heart = (c, x, y, s = 1) => {
    const p = keep('heart', () => LL.heart());
    c.drawImage(p, round(x - (p.width * s) / 2), round(y), p.width * s, p.height * s);
  };
  /* the bandstand in the orchard, with whatever flowers are on it */
  const stand = (c, w, h, d, posy) => {
    const p = keep('bst' + seOf(d), () => LL.Land.band(seOf(d))),
      s = min(1.4, (h * 0.94) / p.height),
      y = h * (h > 90 ? 0.86 : 0.98);
    put(c, p, w / 2, y, { s });
    if (posy)
      put(
        c,
        keep('posy' + posy, () => LL.BandArt.posy(posy)),
        w / 2,
        y - 2,
        { s, sh: 0 }
      );
  };
  /* who's sat in front of you at the bandstand. You only ever see the backs of them */
  const BACKS = [
    ['a', 'ginger', 'plaits', 'long:green'],
    ['c', 'black', 'short', 'long:yellow'],
    ['b', 'grey', 'bun', 'long:purple'],
    ['d', 'black', 'curly', 'long:red'],
    ['a', 'blonde', 'bob', 'long:navy'],
    ['e', 'black', 'quiff', 'long:cream'],
    ['b', 'brown', 'crop', 'long:blue'],
    ['a', 'brown', 'pony', 'long:pink']
  ].map(([skin, hair, style, top]) => ({ n: '', skin, hair, style, on: { top, legs: 'jeans:denim' } }));
  /* anybody whose day it was. h: how tall the photo is, so a small one's closer in */
  const person = (c, who, x, h) => {
    const tall = h > 90,
      p = face(who, tall ? 1 : 0);
    put(c, p, x, h + (tall ? 4 : h < 56 ? 14 : 6), { sh: 0 });
  };
  /* something small, made bigger, but not so big that it's all squares */
  const item = (c, n, x, y, w, h, o = {}) => {
    const p = typeof n === 'string' ? icon(n) : n.canvas ? n.canvas() : n,
      s = max(1, min(h > 80 ? 3 : 2, floor(min((w * 0.7) / p.width, (h * 0.72) / p.height))));
    put(c, p, x, y, { s: p.width > w || p.height > h ? min(w / p.width, h / p.height) * 0.9 : s, ...o });
  };
  /* some people standing about, with room for what they're holding */
  const crowd = (c, l, w, h) => {
    const s = h > 90 ? 2 : 1,
      gap = min(30 * s, w / (l.length + 0.4));
    l.forEach(([who, dir, it], i) => {
      const x = w / 2 + (i - (l.length - 1) / 2) * gap,
        y = h * (i % 2 ? 0.95 : 0.98),
        q = keep('wk' + JSON.stringify([who, dir]), () => LL.walker(LL.who(who), dir, 0, '', i % 2, 0));
      put(c, q, x, y, { s });
      if (it) put(c, it, x, y - 14 * s, { s, sh: 0 });
    });
  };

  /* ---------- what's in each sort of photo ---------- */
  const BIG = [
      'poster',
      'shop',
      'care',
      'barn',
      'class',
      'garden',
      'play',
      'workshop',
      'cottage',
      'glass',
      'tea',
      'band',
      'winter',
      'farm',
      'summer'
    ],
    WHERE = {
      fitout: 'shed',
      office: 'shed',
      quietroom: 'shed',
      insulation: 'shed',
      aircon: 'shed',
      hut: 'shed',
      tin: 'table',
      camera: 'out'
    },
    THING = { hut: 'mugs', field: 'gate' },
    WHOSE = {
      vethi: 'vet',
      pem1: 'pemberton',
      sam2: 'sam',
      dave2: 'dave',
      foster1: 'robin',
      pet1: 'manager',
      carrier: 'paul',
      pem3: 'pemberton',
      pet3: 'manager',
      wedding: 'bride',
      class5: 'class5',
      turbo: 'lad',
      fluffy: 'gloves',
      film: 'filmer',
      abbott: 'abbott',
      gary: 'miss',
      coin: 'coin'
    };
  /* a picture that was drawn bigger, made to fit, like a real photo. It's kept at four times the size, so that it's sharp */
  const FINE = 4,
    shrunk = (c, big, w, h, [bx, by, bw] = [0, 0, big.width]) => {
      const x2 = document.createElement('canvas'),
        f = 3,
        bh = (bw * h) / w;
      x2.width = bw * f;
      x2.height = round(bh * f);
      const q = x2.getContext('2d');
      q.imageSmoothingEnabled = false;
      q.drawImage(big, bx, by, bw, bh, 0, 0, x2.width, x2.height);
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'high';
      c.drawImage(x2, 0, 0, w, h);
      c.imageSmoothingEnabled = false;
    },
    site = (c, k, w, h, day) => {
      const big = keep(['big', k, seOf(day)].join(), () => LL.sitePic(k, 150, 112, seOf(day)));
      if (w >= 150) c.drawImage(big, 0, 0, 150, round((150 * h) / w), 0, 0, w, h);
      else {
        const bw = min(150, round((112 * w) / h));
        shrunk(c, big, w, h, [(150 - bw) >> 1, 112 - round((bw * h) / w), bw]);
      }
    };
  const DRAW = {
    in(c, w, h, e, r) {
      c.drawImage(place('shed', w, h, e.d), 0, 0);
      const H = round(h * 0.76);
      carrier(c, w * 0.5, h * 0.94, min(w * 0.82, H * (r.length > 1 ? 1.5 : 1.26)), H, r);
    },
    moved(c, w, h, e, r) {
      c.drawImage(place('gate', w, h, e.d), 0, 0);
      const H = round(h * 0.66);
      carrier(c, w * 0.5, h * 0.95, min(w * 0.82, H * (r.length > 1 ? 1.5 : 1.26)), H, r, 1);
    },
    home(c, w, h, e, r) {
      c.drawImage(place('gate', w, h, e.d), 0, 0);
      const f = e.y !== undefined && e.k === 'home' ? e.y : r[0].fam,
        big = h > 90,
        k = big ? 1.12 : h > 55 ? 0.74 : 0.62;
      const L = M.famLook(f || 0);
      if (big) {
        person(c, L, w * 0.36, h);
        /* a family's more than one person */
        if (/^The | and /.test(L.n)) person(c, other(L), w * 0.66, h);
      } else person(c, L, w * 0.36, h);
      r.forEach((q, i) =>
        put(
          c,
          rab(q, i ? 'loaf' : 'front', k),
          w * (big ? 0.51 : 0.72) + (r.length > 1 ? (i ? 1 : -1) * h * (big ? 0.24 : 0.16) : 0),
          h - 1,
          { flip: i }
        )
      );
    },
    back(c, w, h, e, r) {
      c.drawImage(place('out', w, h, e.d), 0, 0);
      const k = h / 66;
      item(c, T.rack(2), w * 0.8, h * 0.72, w * 0.4, h * 0.7);
      r.forEach((q, i) =>
        put(c, rab(q, i ? 'loaf' : 'eat', k), w * (r.length > 1 ? (i ? 0.28 : 0.58) : 0.44), h * (0.95 - i * 0.05), {})
      );
    },
    pair(c, w, h, e, r) {
      /* the last of the photos Lorna sent */
      if (e.y !== undefined && r[1]) {
        const im = LL.Panels.lornaPic({ i: 3, s: e.y, end: 'ok' }, 340, round((340 * h) / w), r),
          k = max(1, 1.12 * (w > h * 1.4 ? 1 : 1.2));
        return void c.drawImage(im, (w - w * k) * 0.45, (h - h * k) * 0.8, w * k, h * k);
      }
      c.drawImage(place('out', w, h, e.d), 0, 0);
      const k = h / 64;
      put(c, rab(r[0], 'loaf', k), w * 0.5 - h * 0.24, h * 0.93);
      put(c, rab(r[1] || r[0], 'front', k), w * 0.5 + h * 0.2, h * 0.95, { flip: 1 });
      heart(c, w * 0.5, h * 0.06, h > 90 ? 2 : 1);
    },
    kits(c, w, h, e, r) {
      c.drawImage(place('shed', w, h, e.d), 0, 0);
      const k = h / 62;
      put(c, rab(r[0], 'loaf', k), w * 0.36, h * 0.93);
      const coats = Object.values(D.STARS).map(s => s.coat);
      [0, 1, 2].forEach(i =>
        put(
          c,
          UI.rabbitPic(coats[i + 1], ['front', 'side', 'loaf'][i], k * 0.48),
          w * (0.62 + i * 0.13),
          h * (0.94 - (i % 2) * 0.04)
        )
      );
    },
    off(c, w, h, e, r) {
      c.drawImage(place('out', w, h, e.d), 0, 0);
      put(c, rab(r[0], 'back', h / 64), w * 0.5, h * 0.94);
    },
    ok(c, w, h, e, r) {
      c.drawImage(place('vet', w, h, e.d), 0, 0);
      put(c, rab(r[0], 'happy', h / 66), w * 0.5, h * 0.92);
    },
    shot(c, w, h, e, r) {
      const ivy = r[0].id === 'ivy',
        pose = { binky: 'hop1', flop: 'flop', thump: 'side' }[e.x] || (e.x === 'ivy' ? LL.sits(e) : 'front'),
        k = h / (pose === 'flop' ? 52 : pose === 'hop1' ? 62 : ivy ? 60 : 62);
      c.drawImage(place(ivy ? 'rug' : 'out', w, h, e.d), 0, 0);
      /* sitting for a portrait: as much of the picture as those ears will let them have */
      if (e.x === 'front') {
        const p = rab(r[0], pose, h / 46),
          most = min((h * 0.94) / p.height, (w * 0.86) / p.width);
        return void put(c, most < 1 ? rab(r[0], pose, (h / 46) * most) : p, w * 0.5, h * 0.97);
      }
      const p = rab(r[0], pose, k),
        up = pose === 'hop1' ? round(h * 0.24) : 0;
      put(c, p, w * 0.5, h * 0.93, { up, flip: e.d % 2 });
      c.fillStyle = '#fff6df';
      if (up)
        for (const [a, b, l] of [
          [-0.36, 0.5, 0.12],
          [-0.42, 0.62, 0.16],
          [-0.34, 0.74, 0.1]
        ])
          c.fillRect(round(w * (0.5 + a * (e.d % 2 ? -1 : 1))), round(h * b), round(w * l * 0.6), 1);
      if (e.x === 'thump')
        for (const [a, b] of [
          [0.24, 0.98],
          [0.3, 0.9],
          [0.2, 0.86]
        ])
          c.fillRect(round(w * 0.5 + (e.d % 2 ? a : -a) * h), round(h * b), 4, 1);
    },
    all(c, w, h, e) {
      const l = S.bookGroup(G(), e.x);
      if (h > 90)
        return void c.drawImage(
          keep('grp' + e.id + w, () => LL.groupPic({ day: e.d, l }, w, h, 0)),
          0,
          0
        );
      shrunk(
        c,
        keep('grp' + e.id, () => LL.groupPic({ day: e.d, l }, 150, 104, 0)),
        w,
        h
      );
    },
    met(c, w, h, e) {
      const who = WHOSE[e.x] || e.x;
      c.drawImage(place(e.x === 'vethi' ? 'vet' : 'gate', w, h, e.d), 0, 0);
      person(c, who, w * 0.5, h);
    },
    beat(c, w, h, e) {
      if (WHOSE[e.x]) return DRAW.met(c, w, h, e);
      if (e.x === 'gopen') return site(c, 'garden', w, h, e.d);
      if (e.x === 'fourteen' || e.x === 'bigdone') {
        c.drawImage(place(e.x === 'fourteen' ? 'shed' : 'gate', w, h, e.d), 0, 0);
        const H = round(h * 0.34),
          l = [...G().rab, ...G().gone].filter(r => /Fourteen/.test(r.from || '')).slice(0, 6);
        [0, 1, 2, 3, 4].forEach(i => {
          const up = i > 2 ? 1 : 0;
          carrier(
            c,
            w * (up ? 0.36 + (i - 3) * 0.28 : 0.2 + i * 0.3),
            h * (up ? 0.52 : 0.95),
            H * 1.26,
            H,
            l[i] ? [l[i]] : [],
            1
          );
        });
        return;
      }
      if (e.x === 'cuppa') {
        /* the two of you on the bench, with a mug each */
        const k = h > 90 ? 2 : 1,
          y = h * 0.9;
        c.drawImage(place('out', w, h, e.d), 0, 0);
        put(
          c,
          keep('bench', () => T.bench()),
          w * 0.5,
          y,
          { s: k }
        );
        for (const hers of [1, 0]) {
          const x = w * 0.5 + (hers ? -13 : 13) * k;
          put(
            c,
            keep('hold' + hers, () => LL.walker(hers ? LL.who('brenda') : W.player.look, 'd', 0, 'hold', 0, 0)),
            x,
            y + 6 * k,
            { s: k, sh: 0 }
          );
          put(
            c,
            keep('cup' + hers, () => LL.thing(13, 11, q => LL.fortArt.cup(q, 2, 1, hers))),
            x + k,
            y,
            { s: k, sh: 0 }
          );
        }
        return;
      }
      if (e.x === 't_xmas') {
        c.drawImage(place('gate', w, h, e.d), 0, 0);
        return item(c, 'board', w * 0.5, h * 0.94, w, h);
      }
      c.drawImage(place('shed', w, h, e.d), 0, 0);
      item(
        c,
        keep('map' + h, () => pins(round(w * 0.74), round(h * 0.72))),
        w * 0.5,
        h * 0.88,
        w * 4,
        h * 4,
        { s: 1, sh: 0 }
      );
    },
    half(c, w, h, e) {
      const a = LL.halfArt;
      if (e.x === 'map') {
        c.drawImage(place('table', w, h, e.d), 0, 0);
        const p = keep('halfmap', a.map),
          s = min((w * 0.94) / p.width, (h * 0.86) / p.height);
        c.imageSmoothingEnabled = true;
        c.drawImage(
          p,
          round((w - p.width * s) / 2),
          round((h - p.height * s) / 2),
          round(p.width * s),
          round(p.height * s)
        );
        c.imageSmoothingEnabled = false;
        return;
      }
      c.drawImage(place('out', w, h, e.d), 0, 0);
      /* in a little one they stand further back, or there's no room for what they found */
      const little = h < 56,
        x = w * (little ? 0.66 : 0.62),
        who = k => (little ? put(c, face(k, 0), w * 0.21, h + 5, { sh: 0, s: 0.75 }) : person(c, k, w * 0.2, h));
      if (e.x === 'sun') {
        item(
          c,
          keep('halfsun', () => a.flowers(4, 0)),
          x,
          h * 0.97,
          w * 0.8,
          h * 0.94
        );
        return who('keith');
      }
      if (e.x === 'watch') return item(c, keep('halfwatch', a.watch), w * 0.5, h * 0.92, w * 0.8, h * 0.8);
      if (e.x === 'cash') {
        item(c, keep('halfcash', a.cash), x, h * 0.92, w * 0.66, h * 0.72);
        return who('willie');
      }
      item(c, keep('halfsign', a.enamel), x, h * 0.9, w * 0.66, h * 0.72);
      who('keith');
    },
    sat(c, w, h, e) {
      c.drawImage(place(e.x === 'night' ? 'night' : e.x === 'cake' ? 'table' : 'out', w, h, e.d), 0, 0);
      if (e.x === 'boot') return item(c, 'stall', w * 0.5, h * 0.96, w * 1.3, h * 1.3);
      if (e.x === 'cake') return item(c, 'whole', w * 0.5, h * 0.92, w, h);
      const help = G().help.map(q => q.k),
        l = ['sam', 'keith', 'femi', 'tess', 'dave', 'ash'].filter(k => help.includes(k)).slice(0, h > 90 ? 3 : 1);
      crowd(
        c,
        [
          ...(l.length ? l : ['keith']).map((k, i) => [k, 'd', i ? null : keep('gtr', () => T.guitar())]),
          ['brenda', 'd']
        ],
        w,
        h
      );
    },
    /* the bandstand, and as many backs of heads as there's room for */
    show(c, w, h, e) {
      c.drawImage(place(D.SHOWS[e.x].eve ? 'night' : 'out', w, h, e.d), 0, 0);
      stand(c, w, h, e.d);
      /* no two the same next to each other, and never so close that they're only hair */
      const gap = h > 90 ? 24 : h > 50 ? 20 : 18,
        n = min(floor((w - 4) / gap), max(2, round(e.z / 4))),
        from = floor(rnd(e.d, 1, 3) * BACKS.length);
      for (let i = 0; i < n; i++) {
        const k = (from + i) % BACKS.length,
          p = keep('bk' + k, () => LL.walker(LL.who(BACKS[k]), 'u', 0, '', 0, 0)),
          q = p.canvas ? p.canvas() : p;
        put(
          c,
          q,
          w / 2 + (i - (n - 1) / 2) * gap,
          h + q.height - (h > 90 ? 28 : h > 50 ? 26 : 21) - round(rnd(i, e.d, 5) * 3),
          { sh: 0 }
        );
      }
    },
    wed(c, w, h, e) {
      c.drawImage(place('out', w, h, e.d), 0, 0);
      stand(c, w, h, e.d, e.x);
      const l = [LL.Wed.josie, LL.Wed.amir];
      if (h > 90) return l.forEach((who, i) => person(c, who, w * (i ? 0.68 : 0.32), h));
      l.forEach((who, i) => {
        const p = keep('wed' + i, () => LL.walker(LL.who(who), 'd', 0, '', 0, 0)),
          q = p.canvas ? p.canvas() : p;
        /* in a very small one it's their feet that don't fit */
        put(c, q, w / 2 + (i ? 11 : -11), max(h * 0.98, q.height + 2));
      });
    },
    /* everybody's photos, on Brenda's washing line */
    meet(c, w, h, e) {
      c.drawImage(place('out', w, h, e.d), 0, 0);
      const big = h > 90,
        s = big ? 2 : 1,
        n = min(e.x, floor(w / (22 * s))),
        y = x => h * 0.24 + h * 0.16 * 4 * (x / w) * (1 - x / w);
      c.fillStyle = '#fff6df';
      for (let x = 0; x < w; x++) c.fillRect(x, round(y(x)), 1, s);
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n) * w,
          p = keep('bph' + i, () => LL.BandArt.photo(i)),
          q = p.canvas ? p.canvas() : p;
        put(c, q, x, y(x) + q.height * s - 2 * s, { s, sh: 0 });
      }
    },
    sp(c, w, h, e) {
      if (e.x === 'walk') {
        c.drawImage(place('out', w, h, e.d), 0, 0);
        for (let i = 0; i < w / 15; i++)
          put(
            c,
            keep('dan', () => LL.dandelion()),
            w * rnd(i, 4),
            h * (0.62 + rnd(i, 6) * 0.36),
            { sh: 0 }
          );
        return item(c, 'basket', w * 0.5, h * 0.94, w, h);
      }
      c.drawImage(place('gate', w, h, e.d), 0, 0);
      const H = round(h * 0.42),
        l = Object.values(D.STARS);
      [0, 1, 2].forEach(i => carrier(c, w * (0.2 + i * 0.3), h * (0.95 - (i % 2) * 0.05), H * 1.26, H, [l[i]], 1));
    },
    first(c, w, h, e, r) {
      if (e.x === 'made') {
        c.drawImage(place('table', w, h, e.d), 0, 0);
        const l = (G().made || []).length ? ['toy', 'pot'] : ['toy', 'flags'];
        l.forEach((n, i) => item(c, n, w * (0.3 + i * 0.4), h * (0.84 + i * 0.08), w * 0.8, h));
        return;
      }
      c.drawImage(place(e.x === 'three' ? 'shed' : 'out', w, h, e.d), 0, 0);
      if (e.x === 'three') {
        /* you, from the knees down */
        const m = LL.walker(LL.who({ n: '', me: (G().me || {}).look }), 'd', 0, '', 0, 0),
          q = m.canvas ? m.canvas() : m,
          s = h > 90 ? 3 : 2;
        c.drawImage(
          q,
          0,
          q.height - 13,
          q.width,
          13,
          round(w * 0.68 - (q.width * s) / 2),
          round(h * 0.95 - 13 * s),
          q.width * s,
          13 * s
        );
        return put(c, rab(r[0], 'front', h / 64), w * 0.34, h * 0.95);
      }
      item(c, 'mo_snow', w * 0.72, h * 0.92, w * 0.7, h);
      put(c, UI.rabbitPic('ivy', 'back', h / 74), w * 0.3, h * 0.95);
    },
    land(c, w, h, e) {
      if (e.x === 'field') return site(c, 'field', w, h, e.d);
      c.drawImage(place(e.x === 'meadow' ? 'gate' : 'out', w, h, e.d), 0, 0);
      const se = seOf(e.d);
      if (e.x === 'meadow')
        for (let i = 0; i < w / 7; i++)
          put(
            c,
            keep('mf' + (i % 5) + se, () => (i % 5 > 2 ? LL.dandelion() : LL.tuft(se, i % 5))),
            w * rnd(i, 14),
            h * (0.66 + rnd(i, 16) * 0.34),
            { sh: 0 }
          );
      else
        for (const [i, x] of (h > 90 ? [0.18, 0.5, 0.82] : [0.28, 0.74]).entries()) {
          const t = keep('apple' + se + i, () => LL.Land.apple(se, i));
          put(c, t, w * x, h * (0.94 - (i % 2) * 0.03), { s: t.height > h ? (h * 0.9) / t.height : 1 });
        }
    },
    proj(c, w, h, e) {
      c.drawImage(place(e.x === 'mural' || e.x === 'books' ? 'shed' : 'out', w, h, e.d), 0, 0);
      item(
        c,
        keep('pj' + e.x + seOf(e.d), () => LL.projPic(e.x, seOf(e.d))),
        w * 0.5,
        h * 0.95,
        w * 1.2,
        h * 1.2
      );
    },
    built(c, w, h, e) {
      if (BIG.includes(e.x)) return site(c, e.x, w, h, e.d);
      c.drawImage(place(WHERE[e.x] || 'out', w, h, e.d), 0, 0);
      /* an air con's up on the wall */
      if (e.x === 'aircon') return item(c, 'aircon', w * 0.5, h * 0.48, w, h, { sh: 0 });
      item(c, THING[e.x] || D.SHOP[e.x].pic, w * 0.5, h * 0.94, w * 1.2, h * 1.2);
    },
    ch(c, w, h, e) {
      c.drawImage(place('gate', w, h, e.d), 0, 0);
      const p = keep('sign', () => LL.sign());
      put(c, p, w * 0.5, h * 0.97, { s: min(1, (h * 0.86) / p.height, (w * 0.9) / p.width) });
    },
    foster(c, w, h, e) {
      c.drawImage(place('room', w, h, e.d), 0, 0);
      item(c, 'her_bed_cushion', w * 0.5, h * 0.95, w * 0.9, h);
    },
    card(c, w, h, e, r) {
      c.drawImage(place('room', w, h, e.d), 0, 0);
      put(c, rab(r[0], ['loaf', 'flop', 'front', 'happy'][e.d % 4], h / 74), w * 0.5, h * 0.8, { flip: e.d % 2 });
    },
    hers(c, w, h, e) {
      c.drawImage(place('shed', w, h, e.d), 0, 0);
      item(c, 'her_' + e.x.replace(':', '_'), w * 0.5, h * 0.93, w * 1.3, h);
    },
    wear(c, w, h, e) {
      c.drawImage(place('shed', w, h, e.d), 0, 0);
      const p = LL.wearPic(e.x),
        q = p.canvas ? keep('wr' + e.x, () => p) : p;
      item(c, q, w * 0.5, h * 0.92, w * 1.2, h * 1.2);
    },
    gift(c, w, h, e) {
      c.drawImage(place('gate', w, h, e.d), 0, 0);
      item(c, (D.LEFT.find(x => x.t === e.x) || { pic: 'box' }).pic, w * 0.5, h * 0.93, w, h);
    },
    tro(c, w, h, e) {
      c.drawImage(place('shed', w, h, e.d), 0, 0);
      const t = D.TROPHIES.find(x => x[0] === e.x),
        y = round(h * 0.86);
      c.fillStyle = LL.WOOD[1];
      c.fillRect(0, y, w, 5);
      c.fillStyle = LL.WOOD[4];
      c.fillRect(0, y, w, 1);
      item(
        c,
        keep('cup' + t[3], () => T.cup('gold', t[3])),
        w * 0.5,
        y,
        w,
        h * 0.98,
        { sh: 0 }
      );
    },
    stash(c, w, h, e) {
      c.drawImage(place('rug', w, h, e.d), 0, 0);
      put(c, UI.rabbitPic('ivy', ['back', 'side', 'front'][e.x % 3], h / 62), w * 0.5, h * 0.94);
    },
    mom(c, w, h, e) {
      const cut = /^(wave|rhub|kseat|news|smell|proud)$/.test(e.x);
      c.drawImage(place('out', w, h, e.d), 0, 0);
      const up = /^(bats|swallow|geese)$/.test(e.x) ? round(h * 0.4) : 0;
      item(c, 'mo_' + e.x, w * 0.5, cut ? h + 1 : h * 0.93, w * 0.9, h, cut ? { sh: 0 } : { up });
    },
    won(c, w, h, e) {
      c.drawImage(place('table', w, h, e.d), 0, 0);
      item(
        c,
        keep('ph0', () => T.phone(0)),
        w * 0.5,
        h * 0.88,
        w,
        h
      );
    },
    yard(c, w, h, e) {
      const v = S.yardWeek(G(), S.weekOf(e.d)) || { ...S.yardNow(G()), day: e.d };
      shrunk(
        c,
        keep('yard' + e.d, () => LL.oldYard(v)),
        w,
        h,
        [130, 24, 640]
      );
    }
  };
  /* the county, on the office wall */
  const pins = (w, h) => {
    const p = new Px(w, h);
    p.rect(0, 0, w, h, '#fffaf0');
    p.rect(2, 2, w - 4, h - 4, '#cfe3b4');
    for (let i = 0; i < 7; i++)
      p.oval(
        rnd(i, 1, 5) * w,
        rnd(i, 2, 5) * h,
        w * 0.09 + rnd(i, 3, 5) * w * 0.1,
        h * 0.1 + rnd(i, 4, 5) * h * 0.08,
        i % 2 ? '#b4d39a' : '#e6dfae'
      );
    for (let x = 2; x < w - 2; x++) p.rect(x, round(h * 0.6 + Math.sin(x / 9) * h * 0.09), 1, 2, '#8fc6e8');
    for (let x = 2; x < w - 2; x++) p.rect(x, round(h * 0.32 + Math.sin(x / 15 + 2) * h * 0.12), 1, 1, '#c9a77a');
    for (let i = 0; i < 26; i++) {
      const x = round(4 + rnd(i, 7, 5) * (w - 10)),
        y = round(5 + rnd(i, 8, 5) * (h - 12));
      p.rect(x + 1, y + 2, 1, 2, '#55576d');
      p.rect(x, y, 3, 2, ['#ee4630', '#ffd400', '#4a90bd', '#ff8fb0'][i % 4]);
    }
    return p.outline('#17131d');
  };
  /* who else is in the family: the same smile, and somebody else's hair */
  const other = l => ({
    ...l,
    hair:
      {
        black: 'brown',
        brown: 'black',
        blonde: 'ginger',
        ginger: 'blonde',
        grey: 'brown',
        pink: 'black',
        blue: 'brown'
      }[l.hair] || 'brown',
    style: { short: 'long', long: 'short', curly: 'short', bun: 'short', bald: 'long' }[l.style] || 'curly',
    top: { red: 'cream', blue: 'yellow', green: 'purple', yellow: 'navy' }[l.top] || 'green',
    glasses: l.glasses ? 0 : 1
  });
  /* the same brushes, for the pictures in the help boxes */
  LL.snapKit = { scenery, keep, put, item, carrier, heart, icon, person, rab, COAT };
  DRAW.stay = DRAW.in;
  DRAW.bye = DRAW.moved;
  DRAW.news = DRAW.card;
  /* which ones are a real photo of something big, and have to be kept sharp */
  const fine = (e, w) =>
    e.k === 'yard' ||
    (w < 150 &&
      (e.k === 'all' ||
        (e.k === 'built' && BIG.includes(e.x)) ||
        (e.k === 'land' && e.x === 'field') ||
        e.k === 'half' ||
        e.k === 'ch' ||
        (e.k === 'beat' && e.x === 'gopen')));
  /* how Ivy was sitting when you took it */
  LL.sits = e => ['front', 'loaf', 'side', 'flop'][floor(rnd(e.d, 3, 17) * 4)];
  const nameOf = (e, w, h) => ['snap', e.id, e.d, w, h].join();
  /* true when it's been drawn already */
  LL.snapHas = (e, w, h) => kept.has(nameOf(e, w, h));
  LL.snapOf = (e, w, h) =>
    keep(nameOf(e, w, h), () => {
      const c = document.createElement('canvas'),
        x = c.getContext('2d'),
        f = fine(e, w) ? FINE : 1;
      c.width = w * f;
      c.height = h * f;
      if (f > 1) c.className = 'fine';
      x.scale(f, f);
      x.imageSmoothingEnabled = false;
      const r = (e.r || []).map(id => S.bookWho(G(), id)).filter(Boolean);
      (DRAW[e.k] || DRAW.yard)(x, w, h, e, r);
      return c;
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
