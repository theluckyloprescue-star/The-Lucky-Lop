/* The Lucky Lop: pictures for the first fortnight. Mr Oddy's sign, what's on the other side of the hedge, and the hooks by the kettle.
   fortnight.js puts them where they go. What's painted on the sign is in words/fortnight.js */
(LL => {
  const { Px, INK, WOOD, rnd, thing } = LL,
    { round, floor, sin } = Math,
    D = globalThis.LD,
    T = (LL.fortArt = {});

  /* ---------- the sign ----------
     His wife painted it, so it's got daisies on. He'd have put 'Field' */
  const daisy = (p, x, y) => {
    for (const [a, b] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1]
    ])
      p.set(x + a, y + b, '#ffffff');
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1]
    ])
      p.set(x + a, y + b, '#e9dfc4');
    p.set(x, y, '#f0b429');
  };
  /* price: once he's made his mind up, there's another bit of wood under it, and he did that one himself */
  T.sign = (price = '') =>
    thing(68, 60, p => {
      const x = 5,
        y = 3,
        w = 58,
        h = 41,
        l = D.LANDSIGN.board;
      for (const a of [x + 8, x + w - 13]) {
        p.rect(a, y + h - 2, 5, 17, WOOD[2]);
        p.rect(a, y + h - 2, 1, 17, WOOD[4]);
        p.rect(a + 4, y + h - 2, 1, 17, WOOD[1]);
        p.rect(a, y + h, 5, 1, WOOD[1]);
      }
      /* four boards, and she's gone over them twice */
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
          const b = j % 10,
            n = rnd((i + floor(j / 10) * 13) >> 3, j, 41);
          p.set(
            x + i,
            y + j,
            j === h - 1 || i === w - 1
              ? '#c9b78e'
              : j === 0
                ? '#ffffff'
                : b === 9
                  ? '#dccca6'
                  : n > 0.86
                    ? '#f3e7c8'
                    : '#fbf2dc'
          );
        }
      for (const [a, b] of [
        [x + 2, y + 2],
        [x + w - 4, y + 2],
        [x + 2, y + h - 4],
        [x + w - 4, y + h - 4]
      ])
        p.set(a, b, '#9a8a68');
      l.forEach((s, i) => LL.text(p, s, x + 5, y + 3 + i * 9, '#2a6140'));
      /* what was left of the space, and she's filled it */
      const r = x + 9 + LL.width(l[l.length - 1]),
        Y = y + 33;
      for (const [a, b] of [
        [5, 1],
        [13, -2],
        [21, 1]
      ]) {
        p.line(r + a, Y + b + 2, r + a - 1, Y + 5, '#5aa04a');
        p.set(r + a + 1, Y + 4, '#5aa04a');
        daisy(p, r + a, Y + b);
      }
      if (price) {
        const n = LL.width(price) + 10,
          X = round(x + (w - n) / 2);
        p.rect(X, y + h + 2, n, 11, WOOD[3]);
        p.rect(X, y + h + 2, n, 1, WOOD[4]);
        p.rect(X, y + h + 12, n, 1, WOOD[1]);
        p.rect(X, y + h + 1, n, 1, INK);
        p.rect(X, y + h + 13, n, 1, INK);
        p.rect(X - 1, y + h + 2, 1, 11, INK);
        p.rect(X + n, y + h + 2, 1, 11, INK);
        LL.text(p, price, X + 5, y + h + 4, '#fffaf0', INK);
      }
    });

  /* ---------- three sheep called Janet ----------
     n: 0 having something to eat, 1 side on, 2 looking straight at you */
  const WOOL = ['#8f897d', '#bcb5a6', '#ddd6c6', '#f3eee2', '#ffffff'],
    FACE = ['#17131d', '#2b2633', '#3b3547', '#554d63', '#6e6680'];
  T.sheep = n => {
    const p = new Px(28, 23),
      legs = l => l.forEach(x => p.rect(x, 15, 2, 6, FACE[1]));
    if (n === 2) {
      legs([9, 16]);
      p.soft([[13.5, 11, 9, 7]], WOOL, { k: 2, depth: 4, fur: 2, seed: 7 });
      p.soft([[13.5, 11, 3.4, 4.4]], FACE, { k: 2, depth: 2 });
      p.soft(
        [
          [8.6, 8.6, 2.6, 1.3, 0.3],
          [18.4, 8.6, 2.6, 1.3, -0.3]
        ],
        FACE,
        { k: 2, depth: 1 }
      );
      p.oval(13.5, 5.8, 3.6, 1.8, WOOL[4]);
      for (const x of [11, 15]) {
        p.rect(x, 10, 2, 1, '#ffe9a8');
        p.set(x + (x > 12 ? 0 : 1), 10, INK);
      }
    } else {
      legs([5, 8, 14, 17]);
      p.soft([[11.5, 10, 9.5, 6.5]], WOOL, { k: 2, depth: 4, fur: 2, seed: 3 + n });
      const y = n ? 7 : 15;
      p.soft([[22, y, 3.6, 2.8, n ? 0.25 : 0.9]], FACE, { k: 2, depth: 2 });
      p.soft([[19.4, y - 2, 2.2, 1.1, n ? -0.5 : 0.5]], FACE, { k: 2, depth: 1 });
      p.rect(n ? 22 : 21, y - 1, 1, 1, '#ffe9a8');
    }
    return p.outline(INK);
  };

  /* ---------- what's on the other side of the hedge ----------
     The land as you'd see it over the top, with his sign in front of it */
  const GRASS = {
    spring: ['#4d8f43', '#66a94e', '#86c25c', '#b4dc7c'],
    summer: ['#5f9242', '#7faa4b', '#a7c25b', '#d6da84'],
    autumn: ['#7a7a3b', '#9a9345', '#bdab54', '#ddc77c'],
    winter: ['#9fb4c4', '#c2d2dd', '#e0eaf0', '#ffffff']
  };
  const TREES = {
    any: ['#25523c', '#2f6a45', '#43844f', '#5f9f58', '#86bd68'],
    autumn: ['#5a3d22', '#7d5428', '#a06b2e', '#c48a3c', '#e0b060'],
    winter: ['#5d7688', '#7f97a6', '#a9bcc8', '#dbe6ec', '#ffffff']
  };
  T.land = (k, w, h, se) => {
    const p = new Px(w, h),
      C = GRASS[se],
      hz = round(h * 0.34),
      hedge = round(h * 0.76),
      A = LL.FieldArt,
      snow = se === 'winter';
    LL.Weather.sky(p, w, hz + 14, LL.Weather.now().k);
    /* the hills, and the line of trees along the top of it */
    for (let x = 0; x < w; x++) {
      const a = hz - 7 + round(sin(x / 23) * 4 + sin(x / 9) * 1.4),
        b = hz + 1 + round(sin(x / 31 + 2) * 3);
      p.rect(x, a, 1, h - a, snow ? '#c3d2de' : '#8fb7a0');
      p.rect(x, b, 1, h - b, snow ? '#d6e2ea' : '#74a06e');
    }
    for (let i = 0; i < w / 9; i++) {
      const x = i * 9 + rnd(i, 1, 61) * 5,
        r = 3.4 + rnd(i, 2, 61) * 2.4;
      p.soft([[x, hz + 5 - r * 0.6, r + 1.4, r]], TREES[se] || TREES.any, { k: 1, depth: 2.4, fur: 1, seed: i });
    }
    /* the ground, lighter where the wind's been through it */
    for (let y = hz + 6; y < h; y++)
      for (let x = 0; x < w; x++) {
        const n = rnd(x >> 1, y, 62) * 0.7 + (sin(x / 17 + y / 5) + 1) * 0.24;
        p.set(x, y, C[n > 0.93 ? 3 : n > 0.62 ? 2 : n > 0.26 ? 1 : 0]);
      }
    const at = (s, x, y) => p.blit(s, round(x - s.w / 2), round(y - s.h));
    if (k === 'meadow') {
      /* long grass, and what's growing in it */
      const dots = {
        spring: ['#ffd400', '#ffffff'],
        summer: ['#ee4630', '#ffd400'],
        autumn: ['#c98d1e', '#a35a2c'],
        winter: ['#9fb4c4', '#ffffff']
      }[se];
      for (let i = 0; i < w * 0.9; i++) {
        const x = floor(rnd(i, 3, 63) * w),
          y = hz + 9 + floor(rnd(i, 4, 63) * (hedge - hz - 12));
        p.line(
          x,
          y,
          x + (rnd(i, 5, 63) > 0.5 ? 1 : -1),
          y - 2 - floor(rnd(i, 6, 63) * 2),
          C[rnd(i, 7, 63) > 0.5 ? 3 : 0]
        );
        if (i % 4 === 0) p.set(x, y - 3, dots[i % 8 ? 0 : 1]);
      }
      at(T.sheep(1), w * 0.64, hz + 27);
      at(T.sheep(0), w * 0.88, hz + 33);
      at(T.sheep(2), w * 0.77, hz + 45);
    } else if (k === 'field') {
      for (let r = 0; r < 4; r++)
        for (let i = 0; i < 9; i++) {
          const s = A.nettles(se, (i + r) % 2);
          at(s, i * 20 + (r % 2) * 10 + rnd(i, r, 64) * 5, hz + 20 + r * 11 + rnd(i, r, 65) * 3);
        }
    } else
      for (const [i, x, y] of [
        [0, 0.52, 22],
        [1, 0.8, 27],
        [2, 0.98, 21],
        [1, 0.66, 46]
      ])
        at(LL.Land.apple(se, i), w * x, hz + y);
    /* the hedge in front, with a gate in it nobody's opened for years */
    const gx = round(w * 0.74);
    for (let i = -1; i * 15 < w + 16; i++) {
      const x = i * 15 + 4;
      if (Math.abs(x - gx) < 20) continue;
      at(LL.bush(se, (i + 5) % 5, 10), x, hedge + 11 + (i % 2) * 2);
    }
    const gate = LL.Land.gate();
    at(gate, gx, hedge + 12);
    if (k === 'orchard') {
      /* he didn't stop when he got to the latch */
      for (const [x, n] of [
        [-3, 5],
        [0, 9],
        [4, 6]
      ])
        p.rect(gx + x, hedge - 8, 2, n, '#fffaf0');
    }
    LL.grass(p, se, 0, hedge + 12, w, h - hedge - 12);
    for (let i = 0; i < 7; i++) at(LL.tuft(se, i), 8 + i * 23 + rnd(i, 1, 66) * 8, h - 1 - (i % 3) * 3);
    /* and the sign */
    const s = T.sign();
    p.oval(37, h - 5, 25, 3, '#101c2c', 0.3);
    p.blit(s, 3, h - 4 - s.h);
    return p;
  };

  /* ---------- the hooks by the kettle ----------
     Your mug and the key. her: Brenda's helping, so there's a third hook. mug: hers is on it. Once there's a hut, it lives in there */
  const BLUE = ['#2f6d94', '#4a90bd', '#82c0e0', '#d6eef8'],
    YELLOW = ['#c98d1e', '#efb92e', '#ffe58a', '#c4453a'];
  const mug = (q, x, y, [d, m, l, k], paw) => {
    q.rect(x, y, 7, 8, m);
    q.rect(x, y, 7, 1, l);
    q.rect(x, y + 1, 1, 6, l);
    q.rect(x + 6, y + 1, 1, 7, d);
    q.rect(x, y + 7, 7, 1, d);
    q.rect(x + 7, y + 2, 2, 1, m);
    q.rect(x + 8, y + 3, 1, 2, m);
    q.rect(x + 7, y + 5, 2, 1, d);
    if (paw) {
      q.rect(x + 2, y + 4, 3, 2, k);
      q.set(x + 2, y + 2, k);
      q.set(x + 4, y + 2, k);
    } else {
      /* a heart, and it's been through the dishwasher */
      q.set(x + 2, y + 3, k);
      q.set(x + 4, y + 3, k);
      q.rect(x + 2, y + 4, 3, 1, k);
      q.set(x + 3, y + 5, k);
    }
  };
  /* the same two, off their hooks: yours, or hers */
  T.cup = (q, x, y, hers) => mug(q, x, y, hers ? YELLOW : BLUE, !hers);
  T.hooks = (her, on) =>
    thing(36, 25, q => {
      q.rect(1, 2, 34, 5, WOOD[2]);
      q.rect(1, 2, 34, 1, WOOD[4]);
      q.rect(1, 6, 34, 1, WOOD[1]);
      const hook = x => {
        q.rect(x, 4, 2, 1, '#ffe58a');
        q.rect(x, 5, 1, 5, '#d5a946');
        q.set(x + 1, 10, '#c98d1e');
      };
      hook(10);
      hook(17);
      if (her) hook(33);
      mug(q, 2, 11, BLUE, 1);
      if (her && on) mug(q, 25, 11, YELLOW, 0);
      /* the key */
      q.oval(17.6, 11.4, 2.8, 2.8, '#ffd400');
      q.rect(17, 11, 1, 1, '#6b4a3a');
      q.rect(17, 14, 2, 8, '#ffd400');
      q.rect(18, 14, 1, 8, '#d5a946');
      q.rect(19, 18, 2, 1, '#ffd400');
      q.rect(19, 20, 2, 1, '#ffd400');
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
