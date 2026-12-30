/* The Lucky Lop: pictures for the long path down to Willie's. The trees, the ferns, the stream and its bridge, his signs, and a wild rabbit who lives in the hedge.
   Pictures only: field.js puts them where they go. They all join the list that fieldart.js starts */
(LL => {
  const { Px, INK, WOOD, rnd, thing } = LL,
    { round, floor, min, max, sin, cos, abs, hypot, PI, sqrt } = Math,
    F = LL.FieldArt,
    { STONE, OLD, IRON, DIRT } = F.pal,
    snow = se => se === 'winter',
    W4 = ['#a9bfd6', '#d3e0ec', '#eef4fa', '#ffffff'],
    BARK = ['#2f1f1c', '#4b3228', '#6e4a34', '#946a48', '#b98d62'],
    OAK = {
      spring: ['#1f4a38', '#2f6d40', '#549b46', '#8bc355', '#c4e47e'],
      summer: ['#1a4034', '#285d41', '#3f7f48', '#66a54e', '#9cca64'],
      autumn: ['#5a2626', '#8f3d2a', '#c4652d', '#e6983c', '#f7c95f'],
      winter: ['#43566d', '#71879e', '#b9c8d6', '#e3ebf1', '#ffffff']
    },
    BIRCH = {
      spring: ['#3a6a37', '#5d9241', '#8bbb50', '#bcda6b', '#e4f29c'],
      summer: ['#315d3a', '#4c8443', '#76ab50', '#a5cc63', '#d5e990'],
      autumn: ['#8a5a1e', '#bb8427', '#e0ae36', '#f5d25a', '#fff0a0'],
      winter: ['#5a6c82', '#8ea2b6', '#c6d3df', '#eaf1f6', '#ffffff']
    },
    FIR = ['#112f2c', '#1a463d', '#28604c', '#3f7c5b', '#69a273'],
    FERN = {
      spring: ['#27563a', '#3f7f3f', '#66a748', '#9bcf5c', '#d0ec8e'],
      summer: ['#1f4c37', '#33713f', '#54964a', '#83bd59', '#bbdd80'],
      autumn: ['#5c3222', '#8e5127', '#bf7a32', '#dfa348', '#f3cf78'],
      winter: ['#4d3a35', '#7a5c49', '#a68566', '#e2eaf2', '#ffffff']
    };

  /* ---------- paths, any number at once, so where they meet there isn't a line. list: [[points], how wide] ---------- */
  F.paths = (p, list, se) => {
    const c = snow(se) ? ['#8b8ea3', '#b3b8c8', '#cfd4de', '#e6e9ee'] : ['#9a7a58', '#bd9a6c', '#d3b384', '#e5cb9e'],
      near = new Float32Array(p.w * p.h).fill(1e9);
    for (const [pts, r] of list)
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = pts[i],
          [q, s] = pts[i + 1],
          L = (q - a) ** 2 + (s - b) ** 2 || 1,
          m = r + 4;
        for (let y = max(0, floor(min(b, s) - m)); y < min(p.h, max(b, s) + m); y++)
          for (let x = max(0, floor(min(a, q) - m)); x < min(p.w, max(a, q) + m); x++) {
            const t = max(0, min(1, ((x - a) * (q - a) + (y - b) * (s - b)) / L)),
              d = hypot(x - a - t * (q - a), (y - b - t * (s - b)) * (abs(s - b) > abs(q - a) ? 1 : 1.25)) - r,
              k = y * p.w + x;
            if (d < near[k]) near[k] = d;
          }
      }
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        let d = near[y * p.w + x];
        if (d > 3) continue;
        d += (rnd(x >> 1, y >> 1, 7) - 0.5) * 2.4;
        if (d < 0)
          p.set(
            x,
            y,
            d > -1.6 ? c[0] : d > -3 ? c[1] : rnd(x >> 1, y, 5) > 0.93 ? c[1] : rnd(x >> 1, y, 6) > 0.95 ? c[3] : c[2]
          );
      }
    /* flat stones, here and there */
    for (let i = 0; i < (p.w * p.h) / 700; i++) {
      const x = (rnd(i, 21) * p.w) | 0,
        y = (rnd(i, 22) * p.h) | 0;
      if (near[y * p.w + x] < -5) {
        p.oval(x, y, 3, 1.8, c[0]);
        p.oval(x - 0.4, y - 0.6, 2.4, 1.4, c[3]);
      }
    }
  };
  /* under the trees it's darker, and it's all old leaves. at(y): where the path is, room: how far it stays clear */
  F.floor = (p, se, y0, y1, at, room) => {
    const D = { spring: '#1f4a38', summer: '#1a4034', autumn: '#6b4a2c', winter: '#8ea6c0' }[se],
      L = {
        spring: ['#7a8f45', '#4f7a3c', '#a88a52'],
        summer: ['#5f8443', '#3d6b3c', '#94804a'],
        autumn: ['#c4652d', '#e6983c', '#8f3d2a', '#f0bd52'],
        winter: ['#dfe9f2', '#c3d2e2']
      }[se];
    for (let y = y0; y < y1; y++) {
      const c = at(y),
        r = room(y);
      for (let x = 0; x < p.w; x++) {
        const d = abs(x - c) - r,
          n = rnd(x >> 1, y >> 1, 61),
          t = min(1, max(0, (d + (n - 0.5) * 16) / 52)),
          e = min(1, min(y - y0, y1 - y) / 40);
        if (t > 0) p.set(x, y, D, (t > 0.66 ? 0.5 : t > 0.33 ? 0.34 : 0.17) * (e > 0.6 ? 1 : e > 0.2 ? 0.6 : 0.25));
      }
    }
    for (let i = 0; i < ((y1 - y0) * p.w) / 150; i++) {
      const x = floor(rnd(i, 1, 62) * p.w),
        y = y0 + floor(rnd(i, 2, 62) * (y1 - y0)),
        d = abs(x - at(y)) - room(y);
      if (d < 4 - rnd(i, 3, 62) * 26) continue;
      const k = L[i % L.length];
      p.rect(x, y, 2, 1, k);
      if (i % 3 === 0) p.set(x + 1, y - 1, k);
    }
    /* where the sun gets through */
    if (!snow(se))
      for (let i = 0; i < (y1 - y0) / 13; i++) {
        const y = y0 + 20 + rnd(i, 4, 62) * (y1 - y0 - 40),
          x = at(y) + (rnd(i, 5, 62) - 0.5) * 120,
          r = 6 + rnd(i, 6, 62) * 11;
        p.oval(x, y, r, r * 0.5, '#fff2a8', 0.12);
        p.oval(x - 1, y - 0.6, r * 0.66, r * 0.3, '#fff6c4', 0.12);
      }
  };

  /* ---------- trees ---------- */
  /* a clump of leaves, built up from the dark ones at the back */
  const clump = (p, cx, cy, r, ramp, seed, o = {}) => {
    const { d = 3.7, n = 4.6, up = 0, sq = 0.86 } = o;
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < r * n; i++) {
        const a = rnd(i, k, seed) * 6.283,
          q = sqrt(rnd(i, k + 9, seed)) * r * (1 - k * 0.17),
          x = cx + cos(a) * q - k * r * 0.13,
          y = cy + sin(a) * q * sq - k * r * 0.19;
        p.soft([[x, y, d - k * 0.5, d * 0.84 - k * 0.45]], ramp, {
          depth: 3,
          bias: up - 0.34 + k * 0.2 - ((y - cy) / r) * 0.24
        });
      }
  };
  const bark = (p, l, ramp = BARK, o = {}) => p.soft(l, ramp, { fur: 1.3, depth: 4, k: 4, ...o });
  /* an old oak. n: which one */
  F.oak = (se, n = 0) =>
    thing(112, 122, p => {
      const L = OAK[se],
        s = n * 17 + 3,
        G = 118,
        w = (k, a) => (rnd(k, n, 63) - 0.5) * a;
      /* what's round the back */
      for (const [x, y, r] of [
        [30, 34, 16],
        [82, 34, 16],
        [56, 22, 19]
      ])
        clump(p, x + w(x, 5), y + w(y, 4), r, L, s + x, { up: -0.16 });
      /* the trunk, and roots that go off by themselves */
      bark(
        p,
        [
          [56, 88, 8.4, 30],
          [47, G - 4, 9, 4, -0.35],
          [66, G - 4, 9.4, 4, 0.32],
          [57, G - 2, 7, 4]
        ],
        BARK,
        { depth: 7 }
      );
      bark(p, [[43, 69, 3.4, 17, -0.72]]);
      bark(p, [[70, 68, 3.4, 18, 0.74]]);
      bark(p, [[57, 60, 4, 14]]);
      for (let i = 0; i < 26; i++) {
        const x = 49 + rnd(i, n, 64) * 13,
          y = 66 + rnd(i, n, 65) * 46;
        if (p.on(round(x), round(y)))
          p.rect(x, y, 1, 3 + rnd(i, n, 66) * 5, i % 3 ? BARK[1] : BARK[4], i % 3 ? 0.8 : 0.5);
      }
      /* a hole that somebody lives in */
      if (n % 2) {
        p.oval(56, 88, 3.8, 5, BARK[3]);
        p.oval(56, 88.6, 2.7, 4, '#1a1016');
      }
      /* moss up one side */
      if (!snow(se))
        for (let i = 0; i < 22; i++) {
          const y = G - 3 - rnd(i, n, 67) * 32,
            x = 46 + rnd(i, n, 68) * 7;
          if (p.on(round(x), round(y))) p.rect(x, y, 2, 1, i % 3 ? '#6f8a4c' : '#9ab765');
        }
      for (const [x, y, r, u] of [
        [23, 50, 15, -0.05],
        [89, 49, 15, -0.12],
        [42, 42, 19, 0.04],
        [71, 41, 18, -0.02],
        [37, 62, 11, -0.04],
        [77, 61, 11, -0.1],
        [55, 26, 18, 0.1],
        [57, 54, 13, 0.02]
      ])
        clump(p, x + w(x, 6), y + w(y, 5), r, L, s + x * 3, { up: u });
      if (se === 'spring' || se === 'summer')
        for (let i = 0; i < 12; i++) p.rect(20 + rnd(i, n, 69) * 66, 16 + rnd(i, n, 70) * 42, 2, 1, L[4]);
    });
  /* a silver birch, or two of them, sharing */
  F.birch = (se, n = 0) =>
    thing(66, 112, p => {
      const L = BIRCH[se],
        W = ['#6f6a78', '#a49fa8', '#d6d1cf', '#f2eee6', '#ffffff'],
        G = 108,
        s = n * 23 + 7,
        trunk = (x, l, top) => {
          for (let y = top; y < G; y++) {
            const u = (y - top) / (G - top),
              X = x + l * (1 - u) ** 1.6 + sin(u * 5 + n) * 0.8,
              r = 1.5 + u * 1.7 + (u > 0.93 ? (u - 0.93) * 26 : 0);
            for (let i = -r; i <= r; i += 1)
              p.set(round(X + i), y, i < -r + 1 ? W[4] : i > r - 1.2 ? W[1] : i > 0 ? W[2] : W[3]);
            /* the marks only ever go part of the way round */
            const q = rnd(y, n, 71);
            if (u < 0.3 || q < 0.72) continue;
            const m = 1 + round(rnd(y, n, 89) * 2),
              e = q > 0.86 ? round(X - r) : round(X + r) - m + 1;
            p.rect(e, y, m, 1, q > 0.8 && q < 0.95 ? '#3a3440' : W[0]);
            if (u > 0.86 && q > 0.8) p.rect(round(X - 1), y, 2, 2, W[0]);
          }
        };
      for (const [x, y, r] of [
        [33, 20, 13],
        [21, 36, 11],
        [46, 34, 11]
      ])
        clump(p, x + (rnd(x, n, 72) - 0.5) * 5, y, r, L, s + x, { d: 3, up: -0.16 });
      trunk(31, -2 + (n % 3) * 2, 26);
      if (n % 2) trunk(37, 7, 52);
      for (const [x, y, r, u] of [
        [18, 48, 9, -0.04],
        [48, 48, 9, -0.12],
        [31, 30, 12, 0.06],
        [24, 60, 7, -0.04],
        [43, 61, 7, -0.1],
        [34, 15, 10, 0.12],
        [37, 45, 9, 0]
      ])
        clump(p, x + (rnd(x, n, 73) - 0.5) * 5, y + (rnd(y, n, 74) - 0.5) * 4, r, L, s + x * 5, {
          d: 2.7,
          n: 4.4,
          up: u
        });
      /* the ends hang down */
      if (!snow(se))
        for (let i = 0; i < 16; i++) {
          const x = 10 + rnd(i, n, 75) * 46,
            y = 50 + rnd(i, n, 76) * 14;
          if (p.on(round(x), round(y)))
            for (let j = 0; j < 5 + rnd(i, n, 77) * 6; j += 2)
              p.rect(round(x + (j % 4 ? 1 : 0)), round(y + j), 2, 1, L[1 + (j % 3)]);
        }
    });
  F.fir = (se, n = 0) =>
    thing(60, 104, p => {
      const G = 100,
        s = n * 31 + 5;
      bark(p, [[30, G - 7, 3.6, 9]], BARK, { depth: 3 });
      for (let k = 6; k >= 0; k--) {
        const y = 14 + k * 11.6,
          r = 6 + k * 3.5 + rnd(k, n, 78) * 1.6;
        for (let i = 0; i < 16 + k * 7; i++) {
          const u = i % 3 ? (rnd(i, k, s) - 0.5) * 2 : (rnd(i, k, s) - 0.5) * 0.9,
            v = rnd(i, k + 9, s),
            X = 30 + u * r * (0.35 + v * 0.65),
            Y = y - 6 + v * 12 + abs(u) * 4.5 * v;
          p.soft([[X, Y, 3.4, 1.9, u * 0.62]], FIR, { depth: 2, bias: -0.16 + (1 - v) * 0.26 - u * 0.14 });
        }
        if (snow(se))
          for (let i = 0; i < 4 + k * 2; i++) {
            const u = (rnd(i, k, s + 1) - 0.5) * 2;
            p.soft(
              [[30 + u * r * 0.82, y - 2 + abs(u) * 5, 3.6, 1.5, u * 0.55]],
              ['#a9bfd6', '#cfdcea', '#eaf1f7', '#ffffff', '#ffffff'],
              { depth: 1.4 }
            );
          }
      }
    });

  /* ---------- what grows underneath ---------- */
  /* it all comes up from one place, and every frond goes up, over and down again. The ones at the back are darkest */
  F.fern = (se, n = 0) => {
    const p = new Px(54, 40),
      L = FERN[se],
      BX = 27,
      BY = 37;
    const frond = (i, len, back) => {
      const th = i * 0.37 + (rnd(i * 10 + 40, n, 79) - 0.5) * 0.2,
        l = len * (0.9 + rnd(i * 10 + 40, n, 80) * 0.18),
        sag = 0.22 + abs(i) * 0.12,
        at = u => [BX + sin(th) * l * (u + u * u * 0.12), BY - cos(th * 0.74) * l * (u - sag * u * u)],
        way = u => {
          const [x, y] = at(u),
            [X, Y] = at(min(1, u + 0.04));
          return [
            x,
            y,
            Math.atan2(Y - y, X - x),
            u < 0.16 ? 0 : sin(min(1, 0.24 + u * 0.78) * PI) ** (back ? 0.8 : 1.3) * (back === 2 ? 3.4 : back ? 5 : 4.6)
          ];
        };
      p.part(
        t => {
          /* the dark in between */
          for (let j = 2; j < l; j += 0.7) {
            const [x, y, A, w] = way(j / l);
            for (const q of [-1, 1])
              for (let e = 0; e < w - 0.8; e += 0.5)
                t.set(round(x + cos(A + q * 1.2) * e), round(y + sin(A + q * 1.2) * e), L[0]);
          }
          /* a pair of leaves every so often, all the way to the end */
          for (let j = 3; j < l; j += 2.9) {
            const [x, y, A, w] = way(j / l);
            for (const q of [-1, 1]) {
              const lit = sin(A + q) < sin(A - q);
              for (let e = 0; e <= w; e += 0.5)
                t.set(
                  round(x + cos(A + q * 0.95) * e),
                  round(y + sin(A + q * 0.95) * e),
                  L[(lit ? 3 : 2) - (back ? 0 : 1) + (lit && e > w * 0.55 ? 1 : 0)]
                );
            }
          }
          for (let j = 0; j < l; j += 0.4) {
            const [x, y] = at(j / l);
            t.set(round(x), round(y), L[back ? 2 : 1]);
          }
        },
        L[0],
        0.9
      );
    };
    for (const [i, l, b] of [
      [-0.45, 31, 0],
      [0.75, 30, 0],
      [-3.3, 21, 0],
      [3.4, 21, 0],
      [-1.6, 29, 1],
      [1.75, 29, 1],
      [-2.7, 25, 1],
      [2.8, 25, 1],
      [0.15, 25, 1],
      [-1.2, 15, 2],
      [1.3, 15, 2]
    ])
      frond(i, l, b);
    return p.outline(L[0]);
  };
  /* something different every season. Bluebells, cow parsley, toadstools, snowdrops */
  F.drift = (se, n = 0) => {
    const p = new Px(44, 30),
      at = i => [4 + rnd(i, n, 81) * 36, 24 + rnd(i, n, 82) * 5],
      G = {
        spring: ['#27563a', '#357a41', '#8ccb5d'],
        summer: ['#22503f', '#2f6b45', '#8cc15a'],
        autumn: ['#6d7a3a', '#8b9145', '#a5a550'],
        winter: ['#4f7a5c', '#6f9a74', '#a4c49a']
      }[se];
    const l = Array.from({ length: se === 'autumn' ? 5 : 13 }, (_, i) => at(i)).sort((a, b) => a[1] - b[1]);
    l.forEach(([x, y], i) => {
      x = round(x);
      y = round(y);
      if (se === 'spring') {
        const h = 9 + rnd(i, n, 83) * 6,
          q = i % 2 ? 1 : -1;
        for (let j = 0; j < h; j++) p.set(round(x + (j > h - 4 ? (j - h + 4) * 0.8 * q : 0)), y - j, G[1]);
        p.line(x, y, x - 3 * q, y - 5, G[0]);
        p.line(x + 1, y, x + 3 * q, y - 4, G[2]);
        for (let k = 0; k < 4; k++) {
          const X = round(x + (3 - k) * 0.9 * q) + (k % 2 ? q : 0),
            Y = round(y - h + 1 + k * 1.8);
          p.rect(X, Y, 2, 2, k % 2 ? '#5b62c9' : '#7a80e0');
          p.set(X, Y + 2, '#a9acf5');
        }
      } else if (se === 'summer') {
        const h = 14 + rnd(i, n, 83) * 9;
        p.line(x, y, x + (i % 3) - 1, round(y - h), G[1]);
        p.line(x, round(y - h * 0.4), x - 4, round(y - h * 0.4 - 4), G[0]);
        p.line(x, round(y - h * 0.3), x + 4, round(y - h * 0.3 - 3), G[2]);
        if (i % 4 === 3) {
          for (const [a, b] of [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1]
          ])
            p.rect(x + a * 2, round(y - h) + b * 2, 2, 2, '#e8638f');
          p.rect(x, round(y - h), 2, 2, '#ffd0e0');
        } else
          for (const [a, b] of [
            [-5, 2],
            [5, 2],
            [-2, 0],
            [2, 0],
            [0, -2],
            [-4, -1],
            [4, -1]
          ]) {
            p.line(x, round(y - h + 5), x + a, round(y - h + b), G[1]);
            p.oval(x + a + 0.5, round(y - h + b), 1.9, 1.2, (a + b) % 2 ? '#ffffff' : '#eef3e2');
          }
      } else if (se === 'autumn') {
        const r = 3.4 + rnd(i, n, 83) * 2.6,
          h = 5 + r,
          red = i % 3 !== 2;
        p.part(
          t => {
            t.rect(x - 1, round(y - h + 1), 3, round(h), '#f4ead2');
            t.rect(x + 1, round(y - h + 1), 1, round(h), '#cdbb98');
            t.rect(x - 2, y - 1, 5, 2, '#e3d6bb');
          },
          INK,
          0.7
        );
        p.part(
          t =>
            t.soft(
              [[x + 0.5, y - h, r + 1, r * 0.72]],
              red
                ? ['#7a1f1b', '#ab2e25', '#dd4632', '#f47a5a', '#ffb39a']
                : ['#6b4327', '#94602f', '#bd8543', '#dcae6a', '#f1d39c'],
              { depth: 3 }
            ),
          INK,
          0.8
        );
        if (red)
          for (const [a, b] of [
            [-0.5, -0.1],
            [0.1, -0.45],
            [0.55, 0],
            [-0.05, 0.2]
          ])
            p.rect(round(x + a * r), round(y - h + b * r), 2, 1, '#ffffff');
      } else {
        const h = 7 + rnd(i, n, 83) * 5,
          q = i % 2 ? 1 : -1;
        for (let j = 0; j < h; j++) p.set(round(x + (j > h - 3 ? q : 0)), y - j, G[1]);
        p.line(x, y, x - 2 * q, y - 5, G[0]);
        p.rect(x + q * 2 - 1, round(y - h), 3, 2, '#ffffff');
        p.rect(x + q * 2 - 1, round(y - h + 2), 1, 2, '#ffffff');
        p.rect(x + q * 2 + 1, round(y - h + 2), 1, 2, '#dfe9f2');
        p.set(x + q * 2, round(y - h + 2), '#8ccb5d');
      }
    });
    return p;
  };
  F.nettles = (se, n = 0) =>
    thing(38, 36, p => {
      const L = snow(se)
        ? FERN.winter
        : se === 'autumn'
          ? ['#4a4a26', '#6d7a3a', '#8b9145', '#b3ae58', '#d6cc7a']
          : ['#1c4634', '#2a6540', '#438548', '#6fab54', '#a5d070'];
      for (const [k, x, h] of [
        [0, 10, 21],
        [1, 28, 20],
        [2, 19, 27],
        [3, 14, 16],
        [4, 24, 15]
      ]) {
        const H = h - rnd(k, n, 85) * 4,
          l = (rnd(k, n, 86) - 0.5) * 5;
        p.part(
          t => {
            for (let j = 0; j < H; j++) t.set(round(x + l * (j / H)), 33 - j, L[1]);
            for (let j = 4; j < H + 3; j += 5) {
              const X = x + l * (j / H),
                r = 4.8 - (j / H) * 2.2;
              for (const q of [-1, 1]) {
                t.soft([[X + q * r * 0.8, 33 - j + 1, r, 1.9, q * 0.42]], L, {
                  depth: 1.7,
                  bias: (j / H) * 0.2 - 0.06
                });
                /* the teeth */
                for (let e = 1; e < r * 1.6; e += 2) t.set(round(X + q * e), round(33 - j + 2.6 + e * 0.42), L[0]);
              }
            }
            t.soft([[x + l, 33 - H - 1, 2, 2]], L, { depth: 1.5, bias: 0.2 });
          },
          L[0],
          0.9
        );
      }
    });
  /* a tree that came down before anybody was born */
  F.log = se =>
    thing(96, 42, p => {
      const G = 38;
      bark(
        p,
        [
          [50, G - 11, 40, 10.4, -0.05],
          [20, G - 9, 13, 10.6]
        ],
        BARK,
        { depth: 8 }
      );
      for (let i = 0; i < 44; i++) {
        const x = 22 + rnd(i, 1, 87) * 66,
          y = G - 21 + rnd(i, 2, 87) * 19;
        if (p.on(round(x), round(y)))
          p.rect(x, y, 4 + rnd(i, 3, 87) * 7, 1, i % 3 ? BARK[1] : BARK[4], i % 3 ? 0.8 : 0.5);
      }
      /* a branch stump */
      bark(p, [[66, G - 24, 3.4, 7, 0.4]]);
      p.oval(68.8, G - 30, 2.8, 1.9, '#d9ab74');
      p.oval(68.8, G - 30, 1.4, 0.9, '#a87845');
      /* the end, with a ring for every year */
      p.oval(12, G - 9.6, 7.4, 9.8, BARK[1]);
      p.oval(12, G - 9.6, 6, 8.4, '#d9ab74');
      for (const r of [6.6, 4.6, 2.4]) {
        p.oval(12, G - 9.6, r * 0.72, r, '#b98652');
        p.oval(12, G - 9.6, r * 0.72 - 0.9, r - 1, '#e0b680');
      }
      p.oval(12, G - 9.6, 0.9, 1.2, '#a87845');
      p.line(12, G - 9, 15, G - 4, '#a87845');
      /* moss, and shelves of fungus */
      if (snow(se))
        for (let i = 0; i < 40; i++) {
          const x = 20 + i * 1.8;
          p.soft([[x, G - 21 + sin(i * 0.4) * 0.8, 4, 2.2]], ['#a9bfd6', '#cfdcea', '#eaf1f7', '#ffffff', '#ffffff'], {
            depth: 1.6
          });
        }
      else
        for (let i = 0; i < 60; i++) {
          const x = 20 + rnd(i, 4, 87) * 66,
            y = G - 21 + rnd(i, 5, 87) ** 2 * 11;
          if (p.on(round(x), round(y) + 1))
            p.soft([[x, y, 3, 1.7]], ['#3f5a30', '#587a3a', '#7a9c4a', '#a3c264', '#cfe08f'], { depth: 1.5 });
        }
      for (const [x, y, r] of [
        [30, G - 7, 4],
        [35, G - 11, 3],
        [40, G - 6, 3.4],
        [78, G - 8, 3.6],
        [83, G - 12, 2.8]
      ])
        p.part(
          t => {
            t.oval(x, y, r, r * 0.6, '#c98a4a');
            t.oval(x, y - 0.6, r - 0.8, r * 0.42, '#f1c98c');
            t.rect(x - r + 1, y + 1, r * 2 - 2, 1, '#fff0cf');
          },
          INK,
          0.7
        );
    });
  F.stump = se =>
    thing(36, 28, p => {
      bark(
        p,
        [
          [18, 17, 10.4, 8],
          [8, 23, 6, 2.8, -0.3],
          [28, 23, 6, 2.8, 0.3],
          [18, 24, 6, 2.6]
        ],
        BARK,
        { depth: 5 }
      );
      for (let i = 0; i < 12; i++)
        p.rect(9 + rnd(i, 1, 88) * 18, 13 + rnd(i, 2, 88) * 7, 1, 3, i % 3 ? BARK[1] : BARK[4], 0.8);
      p.oval(18, 10, 10.4, 5, BARK[1]);
      p.oval(18, 9.8, 9, 4, '#d9ab74');
      p.oval(18, 9.8, 6, 2.6, '#b98652');
      p.oval(18, 9.8, 5, 2, '#e0b680');
      p.oval(18, 9.8, 2.4, 1, '#b98652');
      if (snow(se)) {
        p.oval(17, 8.6, 9, 3.4, W4[2]);
        p.oval(16, 8, 7, 2.2, W4[3]);
      } else
        for (const [x, y] of [
          [8, 14],
          [10, 18],
          [7, 20],
          [12, 22],
          [25, 21]
        ])
          p.rect(x, y, 3, 1, '#7a9c4a');
    });

  /* ---------- the stream, straight on to the ground. at(x): the middle of it ---------- */
  F.stream = (p, at, half, se) => {
    const I = snow(se),
      C = I ? ['#7fa3c0', '#a9c8dc', '#cfe3ef', '#f6fbff'] : ['#235a80', '#3179a6', '#4d9bc6', '#bfe6f4'];
    for (let x = 0; x < p.w; x++) {
      const m = at(x),
        h = half + sin(x * 0.07) * 1.6 + sin(x * 0.19 + 2) * 0.9;
      for (let y = floor(m - h - 11); y < m + h + 7; y++) {
        const d = y - m,
          n = rnd(x >> 1, y >> 1, 91);
        if (d < -h - 5) {
          if (n > 0.5) p.set(x, y, LL.SEASON[se].g[0], 0.6);
        } else if (d < -h)
          p.set(x, y, d < -h - 3.6 ? (I ? '#e6eef6' : DIRT[4]) : d < -h - 1.4 ? DIRT[n > 0.6 ? 2 : 1] : DIRT[0]);
        else if (d < h) {
          const u = (d + h) / (h * 2);
          p.set(
            x,
            y,
            u < 0.16 ? C[0] : u < 0.46 ? (n > 0.8 ? C[2] : C[1]) : u < 0.86 ? (n > 0.86 ? C[1] : C[2]) : C[1]
          );
        } else if (d < h + 2.4) p.set(x, y, I ? '#dfe9f2' : DIRT[n > 0.5 ? 3 : 4]);
        else if (n > 0.4) p.set(x, y, LL.SEASON[se].g[3], 0.5);
      }
    }
    for (let i = 0; i < p.w / 9; i++) {
      const x = rnd(i, 1, 92) * p.w,
        y = at(x) + (rnd(i, 2, 92) - 0.45) * half * 1.4;
      p.rect(x, y, 5 + rnd(i, 3, 92) * 11, 1, C[3], 0.7);
    }
    /* stones that have been there long enough to go round */
    for (let i = 0; i < p.w / 26; i++) {
      const x = rnd(i, 4, 92) * p.w,
        y = at(x) + (rnd(i, 5, 92) - 0.4) * half * 1.7,
        r = 2.6 + rnd(i, 6, 92) * 3;
      p.oval(x, y + 1.4, r + 1.4, r * 0.7, C[3], 0.7);
      p.part(t => t.soft([[x, y, r, r * 0.72]], STONE, { depth: 2.4 }), INK, 0.6);
      if (I) p.rect(x - r * 0.6, y - r * 0.7, r, 1, '#ffffff');
    }
  };
  /* the bridge: what you walk on. w across, h along */
  F.deck = (p, x, y, w, h, se) => {
    p.rect(x - 3, y - 1, w + 6, h + 5, INK, 0.28);
    for (let j = 0; j < h; j++) {
      const b = floor(j / 6),
        a = j % 6,
        off = round((rnd(b, 1, 93) - 0.5) * 3),
        R = b % 5 === 2 ? WOOD : OLD;
      for (let i = 0; i < w; i++) {
        const n = rnd((i + b * 7) >> 3, b * 6 + a, 94);
        p.set(
          x + i + off,
          y + j,
          a === 5 ? INK : a === 0 ? R[4] : a === 4 ? R[1] : n > 0.8 ? R[2] : n < 0.12 ? R[4] : R[3]
        );
      }
      if (a < 5) {
        p.set(x + off, y + j, R[1]);
        p.set(x + off - 1, y + j, INK);
        p.set(x + off + w - 1, y + j, R[1]);
        p.set(x + off + w, y + j, INK);
      }
      if (a === 2) for (const i of [3, w - 5]) p.rect(x + i + off, y + j, 1, 1, IRON[1]);
      if (snow(se) && a < 3)
        for (let i = 0; i < w; i++) if (rnd(i >> 2, b, 95) > 0.34) p.set(x + i + off, y + j, W4[a === 0 ? 3 : 2]);
    }
  };
  /* and something to hold on to: one side of it. h: how far it goes */
  F.rail = (se, h) =>
    thing(9, h + 20, p => {
      p.rect(3, 5, 3, h - 2, WOOD[3]);
      p.rect(3, 5, 1, h - 2, WOOD[4]);
      p.rect(5, 5, 1, h - 2, WOOD[1]);
      if (snow(se)) p.rect(3, 5, 2, h - 2, W4[3]);
      for (const y of [2, round(h / 2), h]) {
        p.rect(2, y, 5, 17, WOOD[2]);
        p.rect(2, y, 1, 17, WOOD[4]);
        p.rect(6, y, 1, 17, WOOD[0]);
        p.rect(2, y, 5, 2, snow(se) ? W4[3] : WOOD[4]);
      }
    });

  /* ---------- Willie's signs. words: a line each. o.goose: he's drawn it. o.back: which way he'd like you to go ---------- */
  F.sign = (words, o = {}) => {
    const w = max(34, ...words.map(s => LL.width(s) + 12)),
      h = words.length * 9 + (o.goose ? 17 : 0) + (o.back ? 10 : 0) + 8,
      t = o.tilt || 0;
    return thing(w + 8, h + 24, p => {
      const x = 3,
        y = 4,
        cx = x + (w >> 1);
      p.rect(cx - 2, y + 4, 5, h + 15, WOOD[2]);
      p.rect(cx - 2, y + 4, 1, h + 15, WOOD[4]);
      p.rect(cx + 2, y + 4, 1, h + 15, WOOD[0]);
      const slant = i => round((i / w - 0.5) * t);
      for (let i = 0; i < w; i++) {
        const s = slant(i);
        for (let j = 0; j < h; j++) {
          const a = j % 9,
            n = rnd((i + floor(j / 9) * 11) >> 3, j, 96);
          /* whitewash, and it's going round the edges */
          const worn = n > 0.8 && (j < 4 || j > h - 5 || i < 5 || i > w - 6);
          p.set(
            x + i,
            y + j + s,
            j === h - 1
              ? OLD[1]
              : worn
                ? OLD[n > 0.9 ? 2 : 3]
                : a === 8
                  ? '#d9ccb0'
                  : j === 0
                    ? '#ffffff'
                    : i === w - 1
                      ? '#d9ccb0'
                      : '#fbf2dc'
          );
        }
        p.set(x + i, y + s - 1, INK);
        p.set(x + i, y + h + s, INK);
      }
      const put = (s, Y, c) => {
        let X = cx - (LL.width(s) >> 1);
        for (const ch of s) {
          const n = LL.width(ch);
          LL.text(p, ch, X, Y + slant(X - x) + (o.wob ? round(sin(X * 1.7) * 0.8) : 0), c);
          X += ch === ' ' ? 3 : n + 1;
        }
      };
      words.forEach((s, i) => put(s, y + 5 + i * 9, '#a02c20'));
      let Y = y + 5 + words.length * 9;
      if (o.goose) {
        const c = '#fffaf0',
          k = '#3b3346',
          X = cx - 8;
        const g = [
          '.........kk....',
          '........kcckoo.',
          '........kcckoo.',
          '........kck....',
          '.kk.....kck....',
          '.kckkkkkkcck...',
          '..kccccccccck..',
          '..kccckkccck...',
          '...kcccccck....',
          '....kkkkkk.....',
          '.....o...o.....',
          '.....oo..oo....'
        ];
        g.forEach((r, j) =>
          [...r].forEach(
            (q, i) => q !== '.' && p.set(X + i, Y + 2 + j + slant(X + i - x), q === 'k' ? k : q === 'c' ? c : '#d97a24')
          )
        );
        Y += 22;
      }
      if (o.back) {
        for (let i = 0; i < 5; i++) p.rect(cx - 1, Y + i, 3, 1, '#a02c20');
        for (let i = 0; i < 4; i++) p.rect(cx - 3 + i, Y + 5 + i, 7 - i * 2, 1, '#a02c20');
      }
      /* a drip, where he was in a hurry */
      if (o.drip) {
        p.rect(x + 9, y + 12, 1, 4, '#a02c20');
        p.rect(x + w - 12, y + 12, 1, 3, '#a02c20');
      }
      for (const i of [3, w - 4]) for (const j of [3, h - 4]) p.set(x + i, y + j + slant(i), IRON[1]);
      if (snow(o.se)) F.settle(p, 4);
    });
  };

  /* half of somebody's bed. It makes a very good gate */
  F.bed = se =>
    thing(52, 46, p => {
      const G = 42,
        B = ['#6a4310', '#a06a1c', '#d79c33', '#f5cd62', '#fff0b0'],
        R = ['#5f2a20', '#874030', '#ad5a3e'];
      for (const x of [4, 44]) {
        p.rect(x, 9, 4, G - 9, IRON[2]);
        p.rect(x, 9, 1, G - 9, IRON[4]);
        p.rect(x + 3, 9, 1, G - 9, IRON[0]);
        p.oval(x + 2, 6, 3.4, 3.4, B[2]);
        p.oval(x + 1.4, 5.2, 1.6, 1.6, B[4]);
        p.rect(x, 9, 4, 1, B[1]);
      }
      /* the top goes over in a curve */
      for (let i = 0; i <= 36; i++) {
        const y = round(14 - sin((i / 36) * PI) * 8);
        p.rect(8 + i, y, 1, 3, IRON[2]);
        p.set(8 + i, y, IRON[4]);
        p.set(8 + i, y + 2, IRON[0]);
        for (const Y of [20, 35]) {
          p.rect(8 + i, Y, 1, 2, IRON[2]);
          p.set(8 + i, Y, IRON[4]);
        }
      }
      for (let i = 0; i < 6; i++) {
        const x = 11 + i * 6,
          t = round(16 - sin(((x - 6) / 36) * PI) * 8);
        p.rect(x, t, 2, 36 - t, IRON[2]);
        p.rect(x, t, 1, 36 - t, IRON[4]);
        p.oval(x + 1, 28, 1.8, 1.8, B[2]);
        p.set(x, 27, B[4]);
      }
      for (let i = 0; i < 22; i++) {
        const x = 4 + rnd(i, 1, 97) * 44,
          y = 12 + rnd(i, 2, 97) * 30;
        if (p.on(round(x), round(y))) p.rect(x, y, 1, 2, R[i % 3]);
      }
      if (snow(se)) for (let i = 0; i <= 36; i++) p.set(8 + i, round(13 - sin((i / 36) * PI) * 8), W4[3]);
      /* baler twine. It holds up most of the countryside */
      for (const y of [18, 21]) p.rect(3, y, 6, 1, '#4a90bd');
      p.line(3, 21, 1, 27, '#4a90bd');
    });
  /* a lamp on a crook, for when he's late back */
  F.lamp = se =>
    thing(22, 50, p => {
      p.rect(5, 8, 2, 39, IRON[2]);
      p.rect(5, 8, 1, 39, IRON[4]);
      for (let i = 0; i <= 14; i++) {
        const a = PI + (i / 14) * PI;
        p.rect(round(10 + cos(a) * 5), round(8 + sin(a) * 5), 2, 2, i < 7 ? IRON[4] : IRON[2]);
      }
      p.rect(15, 9, 1, 3, IRON[3]);
      p.rect(11, 12, 9, 2, IRON[2]);
      p.rect(12, 11, 7, 1, IRON[4]);
      p.rect(12, 14, 7, 9, '#ffd98a');
      p.rect(14, 15, 3, 7, '#fff6d0');
      p.rect(12, 14, 1, 9, IRON[2]);
      p.rect(18, 14, 1, 9, IRON[1]);
      p.rect(11, 23, 9, 2, IRON[2]);
      p.rect(11, 23, 9, 1, IRON[4]);
      if (snow(se)) p.rect(12, 10, 7, 2, W4[3]);
    });

  /* ---------- a wild one. f: 0 sat, 1 listening, 2 off the ground, 3 landing ---------- */
  F.wild = f =>
    thing(34, 34, p => {
      const C = ['#4a3426', '#745238', '#9c7850', '#c2a072', '#e2c99c'],
        B = ['#b9a183', '#d8c5a4', '#f2e6cc', '#fffaf0', '#ffffff'],
        ear = (x, y, a, l) => {
          p.part(
            t => t.soft([[x + cos(a) * l * 0.5, y + sin(a) * l * 0.5, l * 0.55, 1.9, a]], C, { depth: 2 }),
            INK,
            0.5
          );
          p.set(round(x + cos(a) * l), round(y + sin(a) * l), INK);
          p.set(round(x + cos(a) * l * 0.86), round(y + sin(a) * l * 0.86), '#33241c');
        };
      if (f < 2) {
        const hy = f ? 16 : 18.6;
        p.oval(5.6, 26, 3, 2.8, '#ffffff');
        p.oval(5, 26.8, 2, 1.8, '#dfe3ec');
        p.soft(
          [
            [12.6, 24, 8, 6.6, -0.1],
            [18.6, 23, 5.4, 6, 0.2]
          ],
          C,
          { depth: 6 }
        );
        p.part(t => t.soft([[10.6, 25.6, 5.4, 4.6]], C, { depth: 4, bias: 0.05 }), INK, 0.4);
        p.soft([[19.6, 27, 3, 2.6]], B, { depth: 3 });
        p.rect(17, 29, 6, 2, C[3]);
        p.rect(17, 30, 6, 1, C[1]);
        p.rect(5, 29, 10, 2, C[2]);
        p.rect(5, 30, 10, 1, C[1]);
        ear(21, hy - 3, f ? -1.75 : -2.5, 10);
        ear(23.4, hy - 3, f ? -1.35 : -2.2, 10);
        p.soft([[23.6, hy, 4.8, 3.9, 0.18]], C, { depth: 4 });
        p.soft([[26.6, hy + 2, 2, 1.4]], B, { depth: 2 });
        p.rect(24, round(hy) - 2, 2, 2, INK);
        p.set(24, round(hy) - 2, '#ffffff');
        p.set(28, round(hy), '#6b3a34');
      } else {
        const y = f === 2 ? 1 : 6;
        p.oval(4.6, 19 + y, 3, 2.8, '#ffffff');
        p.soft(f === 2 ? [[14, 22, 10.4, 4.6, -0.08]] : [[13, 24, 8, 5.6, 0.1]], C, { depth: 5 });
        if (f === 2) {
          p.soft(
            [
              [5.4, 25, 5, 1.7, 0.55],
              [21, 25.4, 4.4, 1.5, -0.4]
            ],
            C,
            { depth: 2 }
          );
          p.soft([[14, 24.8, 6, 1.6]], B, { depth: 2 });
        } else {
          p.soft(
            [
              [9, 28.4, 5.4, 1.8],
              [21, 27.4, 1.8, 3.6, 0.2]
            ],
            C,
            { depth: 2 }
          );
        }
        ear(21, 12 + y, -2.75, 10);
        ear(22.4, 12.6 + y, -2.5, 10);
        p.soft([[24, 15 + y, 4.6, 3.7, 0.12]], C, { depth: 4 });
        p.soft([[27, 17 + y, 2, 1.3]], B, { depth: 2 });
        p.rect(24, 13 + y, 2, 2, INK);
        p.set(24, 13 + y, '#ffffff');
        p.set(28, 15 + y, '#6b3a34');
      }
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
