/* The Lucky Lop: Ivy's things, drawn. Every one is a function of a size, so the same bed is right in the office,
   out at her sunny spot, and close up with her sitting on it */
(LL => {
  const { Px, thing, INK, WOOD, rnd } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    P = LL.Panels,
    C = LL.Close,
    S = globalThis.Sim,
    D = globalThis.LD,
    T = LL.T;
  const { min, max, round, floor, sin, cos, PI, sqrt, abs } = Math,
    HAY = ['#b5842f', '#d5a946', '#f0cf73', '#fae39d'],
    G = () => M.g;
  /* o: an oval, b: a box, both measured from X, Y at size s */
  const pen = (p, X, Y, s) => ({
    o: (x, y, a, b, c, k) => p.oval(X + x * s, Y + y * s, max(0.8, a * s), max(0.7, b * s), c, k),
    b: (x, y, w, h, c, k) =>
      p.rect(round(X + x * s), round(Y + y * s), max(1, round(w * s)), max(1, round(h * s)), c, k)
  });
  /* write a word, larger when there is room */
  const word = (p, t, cx, y, c, f) => {
    const w = LL.width(t);
    if (f < 2) return LL.text(p, t, round(cx - w / 2), round(y), c);
    const q = new Px(w + 2, 13);
    LL.text(q, t, 0, 0, c);
    for (let j = 0; j < q.h; j++)
      for (let i = 0; i < q.w; i++)
        if (q.d[(j * q.w + i) * 4 + 3]) p.rect(round(cx - (w * f) / 2) + i * f, round(y) + j * f, f, f, c);
  };

  const bed = {
    cushion: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s);
      o(0, 4, 36, 9.6, '#8f2a28');
      o(0, 1, 36, 9.6, '#c4453a');
      o(0, 0, 30, 7, '#e0705c');
      if (s > 2) {
        o(0, 1, 27, 5.6, '#c4453a');
        o(-9, -2.4, 11, 1.4, '#ee8f7c', 0.5);
      }
      for (const x of [-33, 33]) o(x, 1, 2.6, 2.6, '#ffd400');
    },
    basket: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s);
      o(0, 6, 37, 10.6, '#6b3a1e');
      o(0, 3, 38, 10.6, '#a9682f');
      for (let i = 0; i < 40 * min(2.4, s); i++) {
        const a = (i / (40 * min(2.4, s))) * PI,
          x = cos(a) * 37,
          y = 4 + sin(a) * 10;
        o(x, y, 1.1, 1.6, i % 2 ? '#dba55c' : '#8a4f22');
      }
      o(0, 0, 38, 10.4, '#dba55c');
      o(0, 0, 36, 9.4, '#a9682f');
      o(0, 1, 32, 8, '#2f6a94');
      o(0, 0, 31, 7.2, '#4a90bd');
      o(-7, -2, 15, 2.2, '#79b9dc', 0.7);
      if (s > 2) for (let i = 0; i < 9; i++) o(-24 + i * 6, 1 + (i % 2) * 2.2, 1.1, 0.7, '#fff6df');
    },
    cloud: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s);
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * PI * 2;
        o(cos(a) * 29, 4 + sin(a) * 6, 9, 5, '#8fa6cc');
      }
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * PI * 2;
        o(cos(a) * 29, 1 + sin(a) * 5.6, 9, 5, '#dbe6f6');
      }
      o(0, 0, 32, 8, '#eef4fc');
      o(-10, -2.4, 14, 3, '#ffffff');
      if (s > 2)
        for (const [x, y, w] of [
          [-20, 3, 7],
          [4, 4, 9],
          [20, 1, 6]
        ])
          o(x, y, w, 0.5, '#c3d2ea');
    },
    straw: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s),
        n = round(150 * min(3.4, s));
      o(0, 4, 38, 10.4, '#8a6428');
      o(0, 1.4, 37, 10, HAY[1]);
      for (let i = 0; i < n; i++) {
        const a = rnd(i, 1, 81) * PI * 2,
          d = sqrt(rnd(i, 2, 81)) * 1.06,
          x = X + cos(a) * d * 36 * s,
          y = Y + (1.4 + sin(a) * d * 9.4) * s,
          l = (3 + rnd(i, 3, 81) * 4) * min(2, s);
        p.line(
          x - l / 2,
          y + (rnd(i, 4, 81) - 0.5) * l * 0.7,
          x + l / 2,
          y - (rnd(i, 4, 81) - 0.5) * l * 0.7,
          HAY[floor(rnd(i, 5, 81) * 4)]
        );
      }
      o(0, 0.6, 20, 4.4, HAY[0], 0.28);
    },
    quilt: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s),
        c = ['#c4453a', '#4a90bd', '#ffd98a', '#6cb36a', '#fff6df', '#b95a86'],
        a = 37 * s,
        b = 9.8 * s;
      o(0, 4, 37, 9.8, '#7a2f55');
      for (let y = -round(b); y <= b; y++) {
        const w = a * sqrt(max(0, 1 - (y / b) ** 2));
        for (let x = -round(w); x < w; x++) {
          const i = floor((x + 400 * s) / (9 * s)),
            j = floor((y + 90 * s) / (4.6 * s)),
            ex = (x + 400 * s) % (9 * s) < 1,
            ey = (y + 90 * s) % (4.6 * s) < 1;
          p.set(round(X + x), round(Y + s + y), ex || ey ? '#8a5a4a' : c[(i * 2 + j * 3) % 6]);
          if (s > 2 && !ex && !ey && (i + j) % 3 === 0 && (x + y) % 7 === 0)
            p.set(round(X + x), round(Y + s + y), '#ffffff');
        }
      }
    },
    poster: (p, X, Y, s) => {
      const { o, b } = pen(p, X, Y, s);
      o(0, 5, 40, 10.6, '#4a2038');
      o(0, 1.6, 40, 10.6, '#98406c');
      o(0, 0.4, 36, 8.4, '#fff6df');
      o(0, -0.4, 32, 6.8, '#ffffff');
      for (let i = 0; i < 17; i++) {
        const a = (i / 16) * PI;
        o(cos(a) * 39, 3 + sin(a) * 10, 1.4, 1.3, '#ffd400');
      }
      void b;
    }
  };
  const bowl = (p, X, Y, s, k, full) => {
    const { o, b } = pen(p, X, Y, s),
      z = k === 'big' ? 1.35 : 1,
      c = {
        plain: ['#e4e8ee', '#5b6a86'],
        stripe: ['#fffaf0', '#2f6a94'],
        flower: ['#fff2dc', '#b98a55'],
        big: ['#e0705c', '#97302a'],
        china: ['#ffffff', '#b98d2e']
      }[k] || ['#e4e8ee', '#5b6a86'];
    o(0, -2, 7 * z, 3 * z, c[1]);
    o(0, -3, 7 * z, 2.8 * z, c[0]);
    if (k === 'stripe') for (let i = -2; i < 3; i++) b(i * 2.6 - 0.4, -1.2 + abs(i) * -0.3, 0.9, 1.4, '#4a90bd');
    if (k === 'flower')
      for (const x of [-4.6, 0, 4.4]) {
        o(x, -0.6 - abs(x) * 0.12, 1, 0.8, '#ff8fb0');
      }
    if (k === 'china') {
      o(0, -3, 6.4 * z, 2.3 * z, '#ffd98a');
      if (s > 2) for (let i = 0; i < 5; i++) b(-4.6 + i * 0.3, -2 + i * 0.55, 0.3, 0.6, '#8a7b63');
    }
    o(0, -3, 5.4 * z, 1.9 * z, full ? '#4aa3d8' : '#a9b2c2');
    if (full) b(-3 * z, -4 * z, 3, 0.9, '#bfe6f7');
    if (k === 'big' && s > 2) word(p, 'IVY', X, Y - 1.2 * s, '#fff6df', 1);
  };
  const hide = {
    '': () => {},
    box: (p, X, Y, s) => {
      const { b, o } = pen(p, X, Y, s);
      b(-15, -19, 30, 19, '#c08f58');
      b(-15, -19, 30, 2, '#dcb079');
      b(-15, -1.4, 30, 1.4, '#8a6038');
      b(-18, -21, 9, 3, '#dcb079');
      b(9, -21, 9, 3, '#a97a48');
      o(5, -5, 6, 6.6, '#1b1420');
      b(-1, -5, 12, 5, '#1b1420');
      b(-1, -5, 1, 5, '#8a6038');
      word(p, 'IVY', X - 8 * s, Y - (s > 2 ? 15 : 14) * s, '#3b2a24', s > 2 ? 1 : 1);
    },
    tent: (p, X, Y, s) => {
      const { b } = pen(p, X, Y, s);
      for (let j = 0; j < 26 * s; j++) {
        const w = 1.4 * s + j * 0.62;
        for (let x = -w; x < w; x++) {
          const st = floor((x / w + 1) * 3.5);
          p.set(round(X + x), round(Y - 26 * s + j), st % 2 ? '#fff6df' : '#ee4630');
        }
      }
      for (let j = 0; j < 17 * s; j++) {
        const w = j * 0.3;
        p.rect(round(X - w), round(Y - 17 * s + j), max(1, round(w * 2)), 1, '#33203a');
      }
      for (let j = 0; j < 17 * s; j++)
        p.rect(round(X + j * 0.3), round(Y - 17 * s + j), max(1, round(1.6 * s)), 1, '#ffb08a');
      b(-0.6, -33, 1.2, 8, WOOD[2]);
      for (let j = 0; j < 5 * s; j++)
        p.rect(round(X + 0.6 * s), round(Y - 33 * s + j), max(1, round(7 * s - abs(j - 2.5 * s) * 2.4)), 1, '#ffd400');
    },
    house: (p, X, Y, s) => {
      const { b, o } = pen(p, X, Y, s);
      LL.planks(p, round(X - 14 * s), round(Y - 15 * s), round(28 * s), round(15 * s), WOOD, 0, max(4, round(4 * s)));
      for (let j = 0; j < 11 * s; j++)
        p.rect(
          round(X - 18 * s + (11 * s - j) * 0.62),
          round(Y - 25 * s + j),
          round(36 * s - (11 * s - j) * 1.24),
          1,
          j < s ? '#ff8a6e' : floor(j / (3 * s)) % 2 ? '#c4453a' : '#b03a30'
        );
      b(-18, -14.4, 36, 1.2, '#7a2422');
      o(0, -5, 6, 6.6, '#1b1420');
      b(-6, -5, 12, 5, '#1b1420');
      o(0, -19, 2.4, 2, '#ffe9b0');
      b(9.4, -10, 3, 3, '#8fd6f5');
    },
    log: (p, X, Y, s) => {
      const { b, o } = pen(p, X, Y, s);
      o(14, -8, 6, 8, '#5b3a26');
      b(-14, -16, 28, 16, '#7d5641');
      b(-14, -16, 28, 3, '#a87a58');
      b(-14, -3, 28, 3, '#4e3222');
      for (let i = 0; i < 16 * min(2, s); i++)
        b(-13 + rnd(i, 1, 82) * 24, -15 + rnd(i, 2, 82) * 13, 3, 0.6, i % 2 ? '#5b3a26' : '#976b4d');
      o(-14, -8, 7, 8, '#d9a463');
      o(-14, -8, 6, 6.9, '#b57a45');
      o(-14, -8, 4.9, 5.7, '#1b1420');
      for (const [x, y] of [
        [-2, -16],
        [5, -15.4],
        [9, -16.4]
      ])
        o(x, y, 2.8, 1.5, '#5fa75a');
    },
    castle: (p, X, Y, s) => {
      const { b, o } = pen(p, X, Y, s),
        c = '#c39a63',
        h = '#dcb981',
        d = '#94703f';
      for (const x of [-18, 9]) {
        b(x, -26, 9, 26, c);
        b(x, -26, 2, 26, h);
        b(x + 7.4, -26, 1.6, 26, d);
        for (let i = 0; i < 3; i++) b(x + i * 3.4, -29, 2.2, 3.4, c);
        b(x + 3.4, -20, 2.2, 4, '#33203a');
      }
      b(-9, -17, 18, 17, c);
      b(-9, -17, 18, 1.2, h);
      for (let i = 0; i < 4; i++) b(-8.4 + i * 4.8, -19.6, 2.4, 2.8, c);
      o(0, -6, 5.4, 6, '#1b1420');
      b(-5.4, -6, 10.8, 6, '#1b1420');
      b(-14.2, -37, 0.9, 8.4, WOOD[1]);
      for (let j = 0; j < 4.4 * s; j++)
        p.rect(
          round(X - 13.3 * s),
          round(Y - 37 * s + j),
          max(1, round(6.4 * s - abs(j - 2.2 * s) * 2.4)),
          1,
          '#ee4630'
        );
      if (s > 2) {
        b(-18, -13, 36, 0.4, d, 0.5);
        word(p, 'IVY', X, Y - 15.6 * s, '#5b3a26', 1);
      }
    }
  };
  const toy = {
    '': () => {},
    ball: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s);
      o(0, -6, 6.4, 6.4, '#a9713c');
      for (let i = 0; i < 9 * min(2, s); i++) {
        const a = rnd(i, 1, 83) * PI,
          q = rnd(i, 2, 83) * 2 - 1;
        for (let t = -1; t < 1; t += 0.12 / s) {
          const x = cos(a) * t * 6 - sin(a) * q * 5 * sqrt(1 - t * t),
            y = sin(a) * t * 6 + cos(a) * q * 5 * sqrt(1 - t * t);
          p.set(round(X + x * s), round(Y + (y - 6) * s), i % 3 ? '#eac27c' : '#6b3a1e');
        }
      }
      o(-2, -9, 2, 1.4, '#f6dda0', 0.6);
    },
    cups: (p, X, Y, s) => {
      const { b, o } = pen(p, X, Y, s);
      [
        ['#4a90bd', '#79b9dc', 5.4],
        ['#ffd400', '#fff2a0', 4.6],
        ['#ee4630', '#ff8a6e', 3.8]
      ].forEach(([c, h, a], i) => {
        const y = -4.6 - i * 4.6;
        b(-a, y, a * 2, 4.6, c);
        b(-a, y, 1.2, 4.6, h);
        o(0, y, a, 1.4, h);
      });
      b(8, -3.4, 5.4, 3.4, '#6cb36a');
      o(8, -1.7, 1.2, 1.7, '#a5d684');
    },
    pins: (p, X, Y, s) => {
      const { b, o } = pen(p, X, Y, s);
      for (const [x, y] of [
        [-6, -1],
        [0, -2.4],
        [6, -1]
      ]) {
        b(x - 1.7, y - 6, 3.4, 6, '#fff6df');
        o(x, y - 1.8, 2.3, 2.6, '#fff6df');
        o(x, y - 8.4, 1.8, 1.9, '#fff6df');
        b(x - 1.4, y - 7, 2.8, 0.9, '#ee4630');
        b(x + 1, y - 5, 0.7, 4.4, '#d9c9ac');
      }
      o(12, -2.4, 2.6, 2.6, '#4a90bd');
      o(11.2, -3.2, 0.9, 0.8, '#bfe6f7');
    },
    carrot: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s);
      for (let j = 0; j < 15 * s; j++) {
        const w = max(1, (4.4 - (j / s) * 0.26) * s);
        p.rect(
          round(X - 7 * s + j),
          round(Y - 4 * s - w / 2),
          1,
          round(w),
          floor(j / (1.6 * s)) % 2 ? '#d5a946' : '#e08a3a'
        );
      }
      for (let i = 0; i < 7; i++)
        p.line(
          X - 7 * s,
          Y - 4 * s,
          X - (11 + rnd(i, 1, 84) * 3) * s,
          Y - (1 + i * 1.1) * s,
          i % 2 ? '#86a86a' : '#b9c86a'
        );
      void o;
    }
  };
  /* the sign: X is the middle, Y the bottom of the plate */
  const sign = (p, X, Y, s, k) => {
    const { b, o } = pen(p, X, Y, s),
      f = s > 2 ? 2 : 1,
      big = s > 2;
    if (k === 'tape') {
      b(-11, -11, 22, 10, '#ece2bd');
      b(-11, -11, 22, 1, '#fffbe6');
      for (let i = 0; i < 5; i++) {
        b(-11.6, -11 + i * 2, 0.8, 1, '#ece2bd');
        b(10.8, -10 + i * 2, 0.8, 1, '#ece2bd');
      }
      word(p, 'IVY', X, Y - (big ? 10 : 11) * s, '#2a2136', f);
    } else if (k === 'wood') {
      b(-13, -12, 26, 12, WOOD[2]);
      b(-13, -12, 26, 1, WOOD[4]);
      b(-13, -1, 26, 1, WOOD[1]);
      b(-13, -7, 26, 0.5, WOOD[1], 0.6);
      word(p, 'Ivy', X, Y - 11 * s, '#fff6df', f);
    } else if (k === 'slate') {
      const h = big ? 17 : 12;
      b(-14, -h, 28, h, WOOD[2]);
      b(-12.6, -h + 1.2, 25.2, h - 2.4, '#3b4356');
      word(p, 'Ivy', X, Y - (h - 1.6) * s, '#eef2f7', f);
      if (big) word(p, WORDS.her.doNotArgue, X, Y - 6.4 * s, '#b9c4d2', 1);
    } else if (k === 'brass') {
      const h = big ? 17 : 12;
      b(-14, -h, 28, h, '#d5a946');
      b(-14, -h, 28, 1.2, '#ffe58a');
      b(-14, -1.2, 28, 1.2, '#8a5a12');
      for (const x of [-12.6, 11.4]) for (const y of [-h + 1.6, -3]) o(x + 0.5, y + 0.5, 0.7, 0.7, '#8a5a12');
      word(p, 'Ivy', X, Y - (h - 1.6) * s, '#5b3a0c', f);
      if (big) word(p, 'Manager', X, Y - 6.4 * s, '#5b3a0c', 1);
    } else if (k === 'month') {
      b(-9, -20, 18, 20, '#c98d1e');
      b(-9, -20, 18, 1, '#ffe58a');
      b(-7.6, -18.6, 15.2, 13, '#a7d8ee');
      o(0, -9.6, 4.6, 4.2, '#a9a3a8');
      o(-4.6, -9.4, 1.8, 4.4, '#77717a');
      o(4.6, -9.4, 1.8, 4.4, '#77717a');
      o(0, -8, 2.4, 2, '#eee9ee');
      b(-2.6, -11, 0.9, 1.1, INK);
      b(1.8, -11, 0.9, 1.1, INK);
      o(0, -8.8, 0.6, 0.4, '#e08a8f');
      b(-7.6, -5.2, 15.2, 4, '#fffaf0');
      if (big) word(p, 'No. 1', X, Y - 6 * s, '#a93325', 1);
      else b(-4, -3.6, 8, 0.8, '#a93325');
    }
  };
  const rug = {
    '': () => {},
    rag: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s),
        c = ['#4a5f8a', '#c4453a', '#fff6df', '#d9a463', '#4a90bd', '#fff6df', '#a14b6f', '#d9a463'];
      o(0, 1.4, 57, 19.6, '#33406a');
      for (let i = 0; i < 8; i++) o(0, 0, 57 - i * 6.6, 19.6 - i * 2.3, c[i]);
      for (let i = 0; i < 90 * min(2.4, s); i++) {
        const a = rnd(i, 1, 85) * PI * 2,
          d = 0.2 + rnd(i, 2, 85) * 0.78;
        o(cos(a) * 56 * d, sin(a) * 19 * d, 1.4, 0.5, i % 2 ? '#2a2136' : '#ffffff', 0.22);
      }
    },
    stars: (p, X, Y, s) => {
      const { o, b } = pen(p, X, Y, s);
      o(0, 1.4, 57, 19.6, '#1c2550');
      o(0, 0, 57, 19.6, '#ffe58a');
      o(0, 0, 55.4, 18.6, '#2f3e7b');
      o(8, 2, 34, 10, '#3d4f94', 0.5);
      for (let i = 0; i < 30; i++) {
        const a = rnd(i, 1, 86) * PI * 2,
          d = sqrt(rnd(i, 2, 86)) * 0.9,
          x = cos(a) * 54 * d,
          y = sin(a) * 17.6 * d;
        if (i % 3) b(x, y, 0.8, 0.7, '#fff6df');
        else {
          b(x - 1.4, y, 3.6, 0.8, '#ffe58a');
          b(x, y - 1.2, 0.8, 3.2, '#ffe58a');
        }
      }
      o(-34, -6, 5, 3.4, '#ffe58a');
      o(-32, -7, 4, 2.8, '#2f3e7b');
    },
    meadow: (p, X, Y, s) => {
      const { o, b } = pen(p, X, Y, s);
      o(0, 1.4, 57, 19.6, '#2f5a34');
      o(0, 0, 57, 19.6, '#5fa75a');
      for (let i = 0; i < 120 * min(2.4, s); i++) {
        const a = rnd(i, 1, 87) * PI * 2,
          d = sqrt(rnd(i, 2, 87)) * 0.97;
        b(cos(a) * 56 * d, sin(a) * 19 * d, 0.7, 1.6, i % 2 ? '#86c86e' : '#43854a');
      }
      for (let i = 0; i < 24; i++) {
        const a = i * 2.4,
          d = 0.5 + rnd(i, 3, 87) * 0.44,
          x = cos(a) * 54 * d,
          y = sin(a) * 18 * d;
        for (let q = 0; q < 5; q++) o(x + cos(q * 1.257) * 1.5, y + sin(q * 1.257) * 0.9, 1, 0.7, '#ffffff');
        o(x, y, 0.8, 0.6, '#ffd400');
      }
    },
    round: (p, X, Y, s) => {
      const { o } = pen(p, X, Y, s),
        c = ['#ffc9d6', '#fff6df', '#b9e0a5', '#ffe58a', '#a7d8ee', '#fff6df', '#d9c7ea', '#ff8fb0'];
      for (let i = 0; i < 30; i++) {
        const a = (i / 30) * PI * 2;
        o(cos(a) * 55, 1 + sin(a) * 18.6, 4.4, 2.2, '#e08fa6');
      }
      for (let i = 0; i < 8; i++) {
        o(0, 0, 55 - i * 6.6, 18.6 - i * 2.2, c[i]);
        const n = round(30 - i * 3);
        for (let j = 0; j < n; j++) {
          const a = (j / n) * PI * 2;
          o(cos(a) * (53 - i * 6.6), sin(a) * (17.8 - i * 2.2), 0.8, 0.5, '#8a7b8a', 0.5);
        }
      }
    }
  };

  /* ---------- in the office, and out in the yard ---------- */
  const on = g => ({ ...S.hers(g).on });
  LL.herPoster = g => !!S.has(g, 'poster') && S.hers(g).on.bed === 'poster';
  LL.thingsKey = g => Object.values(on(g)).join('/');
  const small = (w, h, f) => thing(w, h, f),
    flat = (w, h, f) => {
      const p = new Px(w, h);
      f(p);
      return p;
    };
  LL.herBowl = (g, full) => {
    const k = S.hers(g).on.bowl;
    return k === 'plain'
      ? T.water(full)
      : small(k === 'big' ? 22 : 16, k === 'big' ? 13 : 10, p => bowl(p, p.w / 2, p.h - 1, 1, k, full));
  };
  LL.herOffice = (g, put, spr) => {
    const h = on(g),
      lux = h.bed === 'poster';
    if (g.day < 2) return;
    if (h.rug) {
      const c = spr('hrug' + h.rug, () => flat(120, 46, p => rug[h.rug](p, 60, 22, 1)));
      put(c, 420, 238, 1.4);
    }
    if (lux)
      put(
        spr('poster', () => LL.poster()),
        424,
        226,
        195,
        38
      );
    else
      put(
        spr('hbed' + h.bed, () => (h.bed === 'cushion' ? T.cushion() : small(82, 32, p => bed[h.bed](p, 41, 15, 1)))),
        420,
        213,
        196,
        30
      );
    if (h.hide)
      put(
        spr('hhide' + h.hide, () => small(44, 42, p => hide[h.hide](p, 22, 40, 1))),
        346,
        176,
        172,
        16,
        20
      );
    if (h.toy)
      put(
        spr('htoy' + h.toy, () => small(34, 22, p => toy[h.toy](p, 15, 20, 1))),
        396,
        246,
        240,
        0
      );
    if (h.sign)
      put(
        spr('hsgn' + h.sign, () =>
          small(32, 28, p => {
            if (h.sign !== 'month') {
              p.rect(9, 20, 2, 7, WOOD[1]);
              p.rect(21, 20, 2, 7, WOOD[1]);
            }
            sign(p, 16, h.sign === 'month' ? 26 : 21, 1, h.sign);
          })
        ),
        lux ? 344 : 364,
        lux ? 224 : 216,
        lux ? 216 : 208,
        0
      );
  };
  LL.herGrass = (p, g, cx, by) => {
    const k = S.hers(g).on.toy;
    if (!k) return;
    const q = new Px(p.w, p.h);
    toy[k](q, round(min(p.w - 60, cx + 168)), by - 58, 3);
    q.outline(INK);
    p.blit(q, 0, 0);
  };
  /* what she sleeps on, at any size. The four-poster stays indoors */
  LL.herBed = (p, g, X, Y, s) => bed[on(g).bed === 'poster' ? 'cushion' : on(g).bed](p, X, Y, s);
  LL.herYard = (g, put, spr) => {
    const h = on(g),
      k = h.bed === 'poster' ? 'cushion' : h.bed;
    put(
      spr('hbed' + k, () => (k === 'cushion' ? T.cushion() : small(82, 32, p => bed[k](p, 41, 15, 1)))),
      470,
      352,
      338,
      30
    ).flat = 1;
    if (h.toy)
      put(
        spr('htoy' + h.toy, () => small(34, 22, p => toy[h.toy](p, 15, 20, 1))),
        520,
        362,
        361,
        0
      );
  };

  /* ---------- close up, with room for her in the middle ---------- */
  LL.dressRoom = (p, g, cx, by, use) => {
    const h = use || on(g),
      w = p.w,
      y = by - 16,
      fy = round(p.h * 0.43);
    if (h.rug) rug[h.rug](p, cx, y + 2, 4.1);
    const layer = (f, ln = 1) => {
      const q = new Px(w, p.h);
      f(q);
      if (ln) q.outline(INK);
      p.blit(q, 0, 0);
    };
    if (h.hide) layer(q => hide[h.hide](q, round(max(56, cx - 208)), fy + 60, 2.7));
    layer(q => bowl(q, w > 500 ? cx - 138 : 46, w > 500 ? fy + 68 : fy + 92, 2.7, h.bowl, 1));
    if (h.toy) layer(q => toy[h.toy](q, round(min(w - 66, cx + 206)), fy + 66, 3));
    if (h.bed === 'poster') {
      for (const X of [cx - 190, cx + 178]) {
        layer(q => {
          LL.planks(q, X, 0, 12, y + 14, WOOD, 1, 12);
          q.oval(X + 6, y + 12, 8, 5, WOOD[3]);
          const s = X < cx ? 1 : -1;
          for (let j = 0; j < y - 30; j++) {
            const k = 40 - sin((j / (y - 30)) * 3.1) * 18;
            q.rect(s > 0 ? X + 10 : X + 2 - k, j, k, 1, floor((j + X) / 9) % 3 ? '#98406c' : '#7a2f55');
          }
        });
      }
      layer(q => {
        q.rect(cx - 196, 0, 392, 13, '#7a2f55');
        q.rect(cx - 196, 0, 392, 2, '#b95a86');
        for (let i = 0; i < 22; i++) q.oval(cx - 187 + i * 18, 13, 9, 7, '#7a2f55');
        for (let i = 0; i < 22; i++) q.rect(cx - 188 + i * 18, 18, 3, 3, '#ffd400');
      });
    }
    layer(q => bed[h.bed](q, cx, y, 4.9), h.bed !== 'straw');
    if (h.sign)
      layer(q => {
        const X = round(min(w - 158, cx + 116)),
          H = { tape: 27, wood: 30, slate: 42, brass: 42, month: 50 }[h.sign],
          Y = 34 + H;
        for (const d of [-1, 1]) for (const e of [0, 1]) p.line(X, 20 + e, X + d * 22, 34 + e, '#4a3a30');
        p.rect(X - 1, 18, 3, 3, INK);
        sign(q, X, Y, 2.5, h.sign);
      });
  };

  /* ---------- choosing ---------- */
  const PIC = {},
    tile = (pl, k) => 'her_' + pl + '_' + (k || 'none');
  for (const pl in D.HERS)
    for (const u of D.HERS[pl])
      LL.P[tile(pl, u.k)] = () => {
        const b = { bed: [82, 32], bowl: [40, 20], hide: [46, 44], toy: [36, 24], sign: [34, 26], rug: [120, 46] }[pl],
          q = LL.thing(b[0], b[1], p => {
            if (!u.k) {
              p.rect(p.w / 2 - 6, p.h / 2, 12, 2, '#cbb88f');
              return;
            }
            if (pl === 'bed') bed[u.k](p, 41, 15, 1);
            else if (pl === 'bowl') bowl(p, 20, 18, 2, u.k, 1);
            else if (pl === 'hide') hide[u.k](p, 23, 42, 1);
            else if (pl === 'toy') toy[u.k](p, 15, 22, 1);
            else if (pl === 'sign') sign(p, 17, 24, 1, u.k);
            else rug[u.k](p, 60, 22, 1);
          });
        if (pl !== 'rug' && pl !== 'bed') return q;
        /* the wide ones, at half size */ const n = pl === 'rug' ? 0.42 : 0.56,
          o = new Px(round(q.w * n), round(q.h * n));
        for (let y = 0; y < o.h; y++)
          for (let x = 0; x < o.w; x++) {
            const i = (min(q.h - 1, floor(y / n)) * q.w + min(q.w - 1, floor(x / n))) * 4;
            if (q.d[i + 3] > 80)
              o.set(x, y, '#' + [0, 1, 2].map(j => q.d[i + j].toString(16).padStart(2, '0')).join(''));
          }
        return o;
      };
  LL.P.herthings = LL.P[tile('bed', 'basket')];
  P.things = (cb, from) => {
    const g = G(),
      h0 = S.hers(g);
    let pl = from || h0.fresh || 'bed',
      pick = null,
      said = '';
    delete h0.fresh;
    const { btn } = P.h;
    const h = UI.open({
      title: WORDS.her.herThings,
      icon: 'herthings',
      w: 60,
      html: '',
      on: {
        close() {
          h.close();
          cb && cb();
        }
      }
    });
    const preview = use => {
      const w = 330,
        hh = 190,
        p = C.art.room(w, hh, { fy: round(hh * 0.43), wx: w - 104 }),
        cx = round(w / 2),
        by = hh - 12;
      LL.dressRoom(p, g, cx, by, use);
      const c = document.createElement('canvas'),
        x = c.getContext('2d');
      c.width = w;
      c.height = hh;
      x.imageSmoothingEnabled = false;
      C.room(x, p.canvas(), w, { fy: round(hh * 0.43), wx: w - 104 }, 0);
      const s = 3.4,
        r = C.big(['ivy', 'front', 0, {}], s);
      C.sit(x, r, cx, by - 2, s);
      c.className = 'pre';
      return c;
    };
    const show = () => {
      const now = S.hers(g).on,
        k = pick === null ? now[pl] : pick,
        u = S.herItem(pl, k),
        own = S.herOwn(g, pl, k),
        no = S.herNo(g, pl, k),
        put = now[pl] === k;
      h.set({
        title: WORDS.her.herThings,
        help: 'ivy',
        icon: 'herthings',
        keep: 1,
        html: `<div class="tabs">${Object.keys(D.HERPLACE)
          .map(q => `<button data-a="tab" data-v="${q}" class="soft ${q === pl ? 'on' : ''}">${D.HERPLACE[q]}</button>`)
          .join(
            ''
          )}</div><div class="cols her"><div class="fix prebox"></div><div class="gap"><div class="grid3 hergrid">${D.HERS[
          pl
        ]
          .map(q => {
            const o = S.herOwn(g, pl, q.k),
              n = S.herNo(g, pl, q.k);
            return `<button data-a="pick" data-v="${q.k}" class="opt soft ${q.k === k ? 'on' : ''} ${n && !n.startsWith('Costs') ? 'far' : ''}"><span class="ico">${UI.pic(tile(pl, q.k), 1)}</span><span>${q.n}</span><small>${now[pl] === q.k ? WORDS.her.outNow : o ? 'Hers' : q.lux ? WORDS.her.aLuxury : q.gift ? WORDS.her.aPresent : '£' + q.c}</small></button>`;
          })
          .join(
            ''
          )}</div><p class="soft-t hersay">${said || (put ? '' : no ? no + '.' : own ? '' : WORDS.her.shownInThePicture)}</p></div></div>`,
        foot: `<span class="grow soft-t">${WORDS.her.thingsOfHerOwn(S.herCount(g))}</span>${put || (no && !no.startsWith('Costs')) ? '' : no ? btn('put', no, '', 'off') : btn('put', own ? WORDS.her.putItOut : WORDS.her.buyItForHer, own ? '' : '£' + (u.c || 0))}${btn('close', 'Done', '', 'soft')}`,
        on: {
          close() {
            h.close();
            W.refresh();
            cb && cb();
          },
          tab(v) {
            pl = v;
            pick = null;
            said = '';
            show();
          },
          pick(v) {
            pick = v;
            said = '';
            show();
          },
          put() {
            if (S.herNo(g, pl, k)) return A.play('no');
            const r = S.herPut(g, pl, k);
            if (!r) return;
            said = r.say;
            pick = null;
            A.play(r.paid ? 'coin' : 'hang');
            W.refresh();
            const b = W.ivy;
            if (W.scene.inside && !W.ivyBusy) {
              b.go(
                pl === 'hide' ? 372 : pl === 'toy' ? 404 : 420,
                pl === 'hide' ? 186 : pl === 'toy' ? 236 : 200,
                1,
                () => {
                  b.pose = 'front';
                  b.t = 3;
                }
              );
            }
            M.save();
            show();
          }
        }
      });
      const use = { ...on(g), [pl]: k };
      h.pan.querySelector('.prebox').appendChild(preview(use));
    };
    show();
    return h;
  };
  /* a present for her has arrived */
  P.herNews = e => {
    const u = S.herItem(e.p, e.i);
    W.refresh();
    UI.toast(u.tell, { pic: tile(e.p, e.i), cls: 'good', sound: 'yes', ms: 5200 });
  };
  void PIC;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
