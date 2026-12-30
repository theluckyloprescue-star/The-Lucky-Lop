/* The Lucky Lop: pictures for the other side of the back wall. The old gate, Willie's hut, his tractor, his scarecrow, a goose, and everything he grows.
   Pictures only: field.js puts them where they go. Every se is a season, and every crop is drawn twice, small for the field and big for digging */
(LL => {
  const { Px, INK, WOOD, rnd, thing } = LL,
    { round, floor, min, max, sin, cos, abs, sqrt, hypot, PI } = Math,
    F = (LL.FieldArt = {});
  const STONE = ['#463f4b', '#6a6067', '#8e8480', '#b1a698', '#d5cbb6'],
    RUST = ['#5f2a20', '#874030', '#ad5a3e', '#c97a55', '#e4a27a'],
    PAINT = ['#1f3a2e', '#2c5540', '#417353', '#659769', '#9cc190'],
    FADED = ['#1f3448', '#305269', '#4b7b91', '#7ea9b6', '#bcd6d6'],
    OLD = ['#4a413f', '#6e625c', '#948678', '#b5a894', '#d6ccb7'],
    IRON = ['#1d1a24', '#33303c', '#55536a', '#83839a', '#b9bbcb'],
    DIRT = ['#3a241d', '#543526', '#714a33', '#8f6343', '#ad8058'],
    snow = se => se === 'winter',
    W4 = ['#a9bfd6', '#d3e0ec', '#eef4fa', '#ffffff'];
  F.pal = { STONE, RUST, PAINT, OLD, IRON, DIRT };

  /* a rough stone wall, a stone at a time */
  const stones = (F.stones = (p, x, y, w, h, seed = 1, S = STONE) => {
    p.rect(x, y, w, h, S[0]);
    let Y = y,
      r = 0;
    while (Y < y + h) {
      const H = 5 + ((rnd(r, seed, 11) * 4) | 0);
      let X = x - ((rnd(r, seed, 12) * 8) | 0),
        i = 0;
      while (X < x + w) {
        const L = 7 + ((rnd(i, r, seed + 13) * 9) | 0),
          t = rnd(i, r, seed + 14),
          c = t > 0.82 ? 3 : t > 0.24 ? 2 : 1;
        for (let b = 0; b < H - 1; b++)
          for (let a = 0; a < L - 1; a++) {
            const A = X + a,
              B = Y + b;
            if (A < x || A >= x + w || B >= y + h) continue;
            /* the corners are knocked off */
            if ((a === 0 || a === L - 2) && (b === 0 || b === H - 2)) continue;
            const e = b === 0 || a === 0 ? 1 : b === H - 2 || a === L - 2 ? -1 : 0,
              n = rnd(A, B, seed + 15);
            p.set(A, B, S[max(0, min(4, c + e + (e ? 0 : n > 0.9 ? 1 : n < 0.1 ? -1 : 0)))]);
          }
        X += L;
        i++;
      }
      Y += H;
      r++;
    }
  });
  /* wavy tin, in sheets, with rust where the rain gets in. sag: how far it's dropped in the middle */
  const tin = (p, x, y, w, h, R, se, sag = 0, seed = 1) => {
    for (let i = 0; i < w; i++) {
      const d = round(sin((i / w) * PI) * sag),
        m = i % 4,
        sheet = floor(i / 24),
        join = i % 24 === 0;
      for (let j = 0; j < h; j++) {
        const lap = floor(h * 0.52) + (sheet % 2) * 2,
          n = rnd(i >> 1, (j >> 2) + sheet * 3, seed + 21),
          st = rnd(i, 3, seed + 22) > 0.72 && j < 5 + rnd(i, 4, seed + 23) * h * 0.7;
        let c = join ? 0 : m === 0 ? 1 : m === 1 ? 3 : m === 2 ? 2 : 2;
        if (j === lap) c = 0;
        else if (j === lap + 1) c = min(4, c + 1);
        else if (n > 0.86) c = max(0, c - 1);
        else if (st) c = max(0, c - 1);
        if (j < 2) c = 4 - j;
        if (j > h - 3) c = j === h - 1 ? 0 : 1;
        let k = R[c];
        if (snow(se)) {
          /* it comes down in scallops, and there's a shadow under the edge of it */
          const deep = h * 0.72 + abs(sin(i * 0.17 + seed)) * 5 + sin(i * 0.06) * 2;
          if (j < deep)
            k =
              j > deep - 1.2
                ? W4[0]
                : j > deep - 3 || (m === 0 && j > deep - 8 - rnd(i, 8, seed) * 5)
                  ? W4[1]
                  : j < h * 0.2 || rnd(i >> 1, j, seed + 24) > 0.93
                    ? W4[3]
                    : W4[2];
          else if (j < deep + 1.4) k = R[0];
        }
        p.set(x + i, y + j + d, k);
      }
    }
  };
  /* a leaf or two, the sort that takes over a gatepost. n: how many */
  const LEAVES = {
      spring: ['#22503f', '#2f7a4c', '#55a552', '#8ccb5d', '#c3ea88'],
      summer: ['#1f4a38', '#2f6b45', '#4b9150', '#74b155', '#a5cf68'],
      autumn: ['#4a2320', '#7a3528', '#b4552f', '#dd8a3c', '#f4c25e'],
      winter: ['#2f4a4a', '#4a6b66', '#7d9a92', '#dfe9f2', '#ffffff']
    },
    leafy = (p, l, se, seed) => {
      const c = LEAVES[se];
      for (const [cx, cy, r, n] of l)
        for (let k = 0; k < 3; k++)
          for (let i = 0; i < n; i++) {
            const a = rnd(i, k, seed + cx) * 6.283,
              d = Math.sqrt(rnd(i, k + 5, seed + cy)) * r * (1 - k * 0.14);
            p.soft([[cx + cos(a) * d - k * 0.6, cy + sin(a) * d * 0.9 - k, 2.7 - k * 0.3, 2.2 - k * 0.2, a]], c, {
              depth: 2,
              seed: i,
              bias: -0.3 + k * 0.24
            });
          }
    };

  /* snow, on top of whatever's been drawn so far. It lies deep where it's flat and slides off where it's steep. deep: how much of it */
  const settle = (F.settle = (p, deep = 3, from = 0, to = p.w) => {
    const top = Array.from({ length: p.w }, (_, x) => {
      for (let y = 0; y < p.h; y++) if (p.on(x, y)) return y;
      return 1e3;
    });
    for (let x = from; x < to; x++) {
      const t = top[x];
      if (t > 900) continue;
      let flat = 0;
      for (const d of [-1, 1])
        for (let i = 1; i < 4 && abs((top[x + d * i] ?? 1e3) - t) <= (i > 1 ? 2 : 1); i++) flat++;
      if (flat < 2) continue;
      const n = max(1, round((deep * (1 + flat)) / 7 + sin(x * 0.7 + t) * 0.5)),
        up = flat > 4 ? 1 : 0;
      for (let j = -up; j < n; j++) p.set(x, t + j, j === n - 1 ? W4[1] : W4[3]);
    }
  });
  /* what hangs off the edge of a roof. l: how long */
  const icicle = (p, x, y, l) => {
    for (let j = 0; j < l; j++) {
      const w = j < l * 0.3 ? 3 : j < l * 0.7 ? 2 : 1;
      for (let i = 0; i < w; i++) p.set(x + i, y + j, i === 0 ? '#ffffff' : i === 1 ? '#cfe6f5' : '#9cc3dd');
    }
  };

  /* old boards with whitewash on, going at the ends. d: how deep each one is. short: which one doesn't quite reach */
  const boards = (p, x, y, w, h, d, seed, short = -1) => {
    p.rect(x - 1, y - 1, w + 2, h + 2, INK, 0.75);
    for (let i = 0; i < w; i++)
      for (let j = 0; j < h; j++) {
        const a = j % d,
          r = floor(j / d),
          n = rnd((i + r * 11) >> 3, j, seed);
        if ((r === short && i > w - 3) || (r === short - 1 && i < 1)) continue;
        const worn = n > 0.78 && (a < 1 || a > d - 3 || i < 5 || i > w - 7);
        p.set(
          x + i,
          y + j,
          a === d - 1 || j === h - 1
            ? OLD[0]
            : worn
              ? OLD[n > 0.9 ? 2 : 3]
              : a === 0
                ? '#ffffff'
                : a === d - 2 || i === w - 1
                  ? '#dccfb2'
                  : '#fbf2dc'
        );
      }
    for (const i of [2, w - 4]) for (let r = 0; r * d < h; r++) p.set(x + i, y + 3 + r * d, IRON[1]);
  };
  /* a chain, pulled tight. Every other link's edge on */
  const chain = (p, x, y, w) => {
    p.rect(x, y - 1, w, 5, INK);
    for (let i = 0; i < w - 1; i += 4) {
      p.rect(x + i, y, 3, 3, IRON[3]);
      p.rect(x + i, y, 3, 1, IRON[4]);
      p.set(x + i + 1, y + 1, INK);
      if (i + 3 < w) p.rect(x + i + 3, y + 1, 1, 1, IRON[4]);
    }
  };

  /* ---------- the old gate in the back wall. open: Keith's had a go at it ---------- */
  F.gate = (se, open) => {
    /* the ground shows through it once it's open, and the ground hasn't got a line round it */
    const o = new Px(66, 60);
    if (open) {
      const c =
        se === 'winter' ? ['#8b8ea3', '#b3b8c8', '#cfd4de', '#e6e9ee'] : ['#9a7a58', '#bd9a6c', '#d3b384', '#e5cb9e'];
      LL.grass(o, se, 14, 37, 38, 22);
      for (let y = 37; y < 60; y++)
        for (let x = 22; x < 44; x++) {
          const d = abs(x - 32.5) + (rnd(x >> 1, y >> 1, 7) - 0.5) * 2.4,
            n = rnd(x >> 1, y, 5);
          if (d < 9) o.set(x, y, d > 7.4 ? c[0] : d > 6 ? c[1] : n > 0.93 ? c[1] : n < 0.05 ? c[3] : c[2]);
        }
      /* it's darker right between the posts */
      o.rect(14, 37, 38, 3, INK, 0.12);
    }
    o.blit(gate(se, open), 0, 0);
    return o;
  };
  const gate = (se, open) =>
    thing(66, 60, p => {
      const P = STONE,
        G = 57,
        post = x => {
          stones(p, x, 13, 11, G - 13, x, P);
          p.rect(x, 13, 1, G - 13, P[4], 0.35);
          p.rect(x + 10, 13, 1, G - 13, P[0], 0.5);
          /* a cap, and a ball on the top that nobody's ever straightened */
          p.rect(x - 1, 10, 13, 4, P[2]);
          p.rect(x - 1, 10, 13, 1, P[4]);
          p.rect(x - 1, 13, 13, 1, P[0]);
          p.soft([[x + 5.5 + (x > 30 ? 0.6 : 0), 6.5, 4.4, 4.2]], P, { depth: 4 });
          if (snow(se)) {
            p.rect(x - 1, 9, 13, 2, W4[2]);
            p.oval(x + 5.5, 4, 3.8, 2, W4[3]);
          }
        };
      if (open) {
        /* the door, swung right back against the post */
        for (let j = 0; j < 36; j++) {
          const y = 20 + j;
          p.rect(44, y + 1, 6, 1, FADED[j % 9 === 8 ? 0 : 2]);
          p.set(44, y + 1, FADED[4]);
          p.set(49, y + 1, FADED[0]);
        }
        p.rect(43, 26, 7, 2, IRON[1]);
        p.rect(43, 47, 7, 2, IRON[1]);
      } else {
        /* boards, with a round top, and paint that's coming off */
        for (let i = 0; i < 34; i++) {
          const top = 19 + round((1 - Math.sqrt(max(0, 1 - ((i - 16.5) / 18) ** 2))) * 9),
            b = floor(i / 6),
            a = i % 6;
          for (let y = top; y < G; y++) {
            const bare = rnd(i >> 1, y >> 2, 33) > 0.8 - (y > G - 9 ? 0.4 : 0),
              R = bare ? OLD : FADED,
              c = a === 5 ? 0 : a === 0 ? 3 : rnd(b * 7 + a, y >> 3, 34) > 0.82 ? 1 : 2;
            p.set(16 + i, y, y === top ? R[4] : R[c]);
          }
          if (snow(se)) p.rect(16 + i, top - 1, 1, 2, W4[3]);
        }
        /* two rails and a brace */
        for (const y of [27, 46]) {
          p.rect(17, y, 32, 5, FADED[2]);
          p.rect(17, y, 32, 1, FADED[4]);
          p.rect(17, y + 4, 32, 1, FADED[0]);
        }
        for (let i = 0; i < 26; i++) {
          p.rect(20 + i, round(45 - i * 0.5), 1, 4, FADED[i % 7 === 3 ? 1 : 2]);
          p.set(20 + i, round(45 - i * 0.5), FADED[4]);
          p.set(20 + i, round(48 - i * 0.5), FADED[0]);
        }
        /* straps, a ring, and a bolt that's more rust than bolt */
        for (const y of [28, 47]) {
          p.rect(16, y, 15, 3, IRON[1]);
          p.rect(16, y, 15, 1, IRON[3]);
          p.rect(30, y - 1, 3, 5, IRON[1]);
          for (const x of [19, 25]) p.set(x, y + 1, IRON[4]);
        }
        p.rect(39, 36, 11, 4, RUST[1]);
        p.rect(39, 36, 11, 1, RUST[3]);
        p.rect(41, 35, 2, 6, RUST[0]);
        p.rect(47, 35, 2, 6, RUST[0]);
        p.oval(37, 41, 2.8, 3, IRON[1]);
        p.oval(37, 41, 1.4, 1.6, FADED[2]);
      }
      post(4);
      post(51);
      if (open) {
        leafy(
          p,
          [
            [7, 16, 5, 8],
            [10, 52, 5, 7],
            [58, 53, 6, 8]
          ],
          se,
          7
        );
      } else {
        /* brambles over the lot */
        const s = se === 'winter' ? '#5a4a44' : '#5b3a30';
        for (const [a, b, c, d] of [
          [2, 56, 26, 34],
          [64, 57, 42, 38],
          [6, 20, 27, 30],
          [60, 18, 45, 32]
        ])
          for (let i = 0; i <= 40; i++) {
            const u = i / 40,
              x = round(a + (c - a) * u),
              y = round(b + (d - b) * u - sin(u * PI) * 9);
            p.rect(x, y, 1, 2, s);
            if (i % 6 === 3) p.set(x + 1, y - 1, '#c98a6a');
          }
        leafy(
          p,
          [
            [7, 14, 7, 14],
            [16, 22, 6, 9],
            [58, 14, 7, 13],
            [51, 26, 5, 8],
            [9, 50, 7, 13],
            [22, 54, 6, 9],
            [44, 53, 6, 9],
            [57, 50, 7, 13]
          ],
          se,
          5
        );
        if (se === 'autumn' || se === 'summer')
          for (const [x, y] of [
            [12, 17],
            [19, 25],
            [54, 19],
            [48, 29],
            [13, 47],
            [26, 52],
            [55, 45],
            [42, 50],
            [6, 54]
          ]) {
            p.oval(x + 0.5, y + 0.5, 2, 2, se === 'autumn' ? '#33203f' : '#a4374a');
            p.set(x, y - 1, se === 'autumn' ? '#8a6aa8' : '#f3a6a0');
          }
        if (se === 'spring')
          for (const [x, y] of [
            [12, 17],
            [54, 19],
            [13, 47],
            [55, 45],
            [42, 50]
          ]) {
            p.rect(x - 1, y, 3, 1, '#ffffff');
            p.rect(x, y - 1, 1, 3, '#ffffff');
            p.set(x, y, '#ffd400');
          }
      }
    });
  /* the same gate from the other side: only its back, and the tops of the posts */
  F.gateBack = se =>
    thing(66, 60, p => {
      const P = STONE,
        G = 57;
      for (const x of [4, 51]) {
        stones(p, x, 13, 11, G - 13, x + 3, P);
        p.rect(x + 10, 13, 1, G - 13, P[0], 0.5);
        p.rect(x - 1, 10, 13, 4, P[2]);
        p.rect(x - 1, 10, 13, 1, P[4]);
        p.rect(x - 1, 13, 13, 1, P[0]);
        p.soft([[x + 5.5 + (x < 30 ? 0.6 : 0), 6.5, 4.4, 4.2]], P, { depth: 4 });
        if (snow(se)) {
          p.rect(x - 1, 9, 13, 2, W4[2]);
          p.oval(x + 5.5, 4, 3.8, 2, W4[3]);
        }
      }
      for (let j = 0; j < 36; j++) {
        p.rect(16, 21 + j, 6, 1, OLD[j % 9 === 8 ? 0 : 2]);
        p.set(16, 21 + j, OLD[0]);
        p.set(21, 21 + j, OLD[4]);
      }
      p.rect(16, 27, 7, 2, IRON[1]);
      p.rect(16, 48, 7, 2, IRON[1]);
      leafy(
        p,
        [
          [8, 16, 5, 8],
          [9, 52, 6, 9],
          [58, 15, 5, 7],
          [57, 53, 6, 9]
        ],
        se,
        9
      );
    });

  /* ---------- the gate at the top of the field: five bars, a chain and a padlock ---------- */
  F.locked = (se, words) =>
    thing(104, 58, p => {
      const G = 55;
      for (const x of [4, 90]) {
        LL.planks(p, x, 8, 10, G - 8, OLD, 1, 10);
        p.rect(x, 8, 2, G - 8, OLD[4], 0.6);
        p.rect(x + 8, 8, 2, G - 8, OLD[0], 0.7);
        for (let j = 0; j < 5; j++) p.rect(x + j, 7 - j, 10 - j * 2, 1, snow(se) ? W4[3] : OLD[3]);
        for (let i = 0; i < 5; i++) p.rect(x + 3 + (i % 2) * 2, 14 + i * 8, 1, 5, OLD[1]);
      }
      const bar = (y, h) => {
        for (let i = 0; i < 76; i++)
          for (let j = 0; j < h; j++) {
            const n = rnd(i >> 3, y + j, 41);
            p.set(
              14 + i,
              y + j,
              j === 0 ? OLD[4] : j === h - 1 ? OLD[0] : n > 0.8 ? OLD[1] : n < 0.15 ? OLD[3] : OLD[2]
            );
          }
        if (snow(se)) p.rect(14, y - 1, 76, 1, W4[3]);
      };
      /* the brace goes behind the bars */
      for (let i = 0; i < 70; i++) {
        const y = round(50 - i * 0.5);
        p.rect(17 + i, y, 1, 4, OLD[2]);
        p.set(17 + i, y, OLD[3]);
        p.set(17 + i, y + 3, OLD[0]);
      }
      for (const [y, h] of [
        [13, 5],
        [22, 4],
        [30, 4],
        [38, 4],
        [46, 5]
      ])
        bar(y, h);
      for (const x of [15, 50, 85]) {
        p.rect(x, 12, 4, 40, OLD[3]);
        p.rect(x, 12, 1, 40, OLD[4]);
        p.rect(x + 3, 12, 1, 40, OLD[0]);
      }
      for (const y of [16, 44]) {
        p.rect(8, y, 14, 3, IRON[1]);
        p.rect(8, y, 14, 1, IRON[3]);
      }
      /* the chain goes round three times. He's taking no chances */
      for (const y of [19, 24, 29]) chain(p, 82, y, 18);
      /* a padlock the size of his fist */
      for (const [x, y, h] of [
        [85, 34, 6],
        [91, 34, 6]
      ]) {
        p.rect(x - 1, y - 1, 4, h, INK);
        p.rect(x, y, 2, h, IRON[3]);
        p.rect(x, y, 1, h, IRON[4]);
      }
      p.rect(85, 32, 8, 4, INK);
      p.rect(86, 33, 6, 2, IRON[4]);
      p.rect(87, 35, 4, 4, IRON[1]);
      p.rect(82, 38, 14, 12, INK);
      p.rect(83, 39, 12, 10, '#c4831a');
      p.rect(83, 39, 12, 2, '#ffdc5e');
      p.rect(83, 39, 1, 10, '#ffdc5e');
      p.rect(84, 47, 11, 2, '#8a5208');
      p.rect(94, 40, 1, 9, '#8a5208');
      p.oval(89, 43, 1.6, 1.6, INK);
      p.rect(88, 43, 2, 4, INK);
      /* a sign, by hand, on whatever he had lying about. It's been there a good while, and so has he */
      const X = 24,
        Y = 13,
        Wd = 52;
      boards(p, X, Y, Wd, 30, 10, 97, 2);
      LL.text(p, words[0], X + (Wd >> 1) - (LL.width(words[0]) >> 1), Y + 1, '#a02c20');
      LL.text(p, words[1], X + (Wd >> 1) - (LL.width(words[1]) >> 1), Y + 11, '#a02c20');
      /* he's underlined it, twice, and it's run */
      for (let i = 0; i < 34; i++)
        p.rect(X + 9 + i, Y + 22 + round(sin(i * 0.4) * 0.6), 1, i > 5 && i < 29 ? 2 : 1, '#a02c20');
      p.rect(X + 14, Y + 24, 1, 4, '#a02c20');
      p.rect(X + 33, Y + 24, 1, 2, '#a02c20');
      if (snow(se)) {
        for (let i = -1; i <= Wd; i++) {
          const up = i > 3 && i < Wd - 6 ? 1 : 0;
          p.rect(X + i, Y - 3 - up, 1, 3 + up, W4[3]);
          p.set(X + i, Y - (sin(i * 0.5) > 0.3 ? 0 : 1), W4[1]);
        }
        settle(p, 3);
      }
    });

  /* ---------- Willie's hut. open: the door's been thrown back ---------- */
  F.hut = (se, o = {}) =>
    thing(138, 124, p => {
      const G = 120,
        no = o.no || 'NO';
      /* a chimney, with a pot on it */
      stones(p, 84, 8, 17, 26, 5);
      p.rect(82, 7, 21, 4, STONE[2]);
      p.rect(82, 7, 21, 1, STONE[4]);
      p.rect(82, 10, 21, 1, STONE[0]);
      p.rect(88, 1, 9, 7, RUST[2]);
      p.rect(87, 1, 11, 2, RUST[3]);
      p.rect(88, 1, 2, 7, RUST[4]);
      p.rect(95, 2, 2, 6, RUST[0]);
      /* the wood store, leaning on the end */
      p.rect(108, 80, 25, G - 80, '#2a1c20');
      for (let r = 0; r < 5; r++)
        for (let i = 0; i < 4; i++) {
          const x = 111.5 + i * 6 + (r % 2) * 1.6,
            y = G - 4 - r * 6;
          if (r === 4 && i > 1) continue;
          /* bark, the cut end, and a ring or two */
          p.oval(x, y, 3.5, 3.5, WOOD[0]);
          p.oval(x, y, 3, 3, WOOD[2]);
          p.oval(x, y, 2.4, 2.4, i % 2 ? '#e2b780' : '#d3a26c');
          p.set(x - 1, y - 1, '#f3d3a2');
          p.set(x, y, i % 2 ? '#b98652' : '#a87845');
          if (snow(se) && r === 4) p.rect(x - 2, y - 4, 5, 2, W4[3]);
        }
      for (const x of [106, 131]) {
        p.rect(x, 78, 4, G - 78, WOOD[2]);
        p.rect(x, 78, 1, G - 78, WOOD[4]);
        p.rect(x + 3, 78, 1, G - 78, WOOD[0]);
      }
      for (let i = 0; i < 33; i++) {
        const y = 68 + round(i * 0.34),
          m = i % 4;
        for (let j = 0; j < 9; j++)
          p.set(
            103 + i,
            y + j,
            snow(se) && j < 5 ? (j ? W4[2] : W4[3]) : j > 7 ? IRON[0] : m === 0 ? IRON[1] : m === 1 ? IRON[4] : IRON[3]
          );
      }
      /* the walls */
      stones(p, 10, 58, 96, G - 58, 2);
      p.rect(10, 58, 96, 7, INK, 0.35);
      p.rect(10, 65, 96, 2, INK, 0.16);
      p.rect(103, 60, 3, G - 60, INK, 0.2);
      /* bigger stones down the corners */
      for (let i = 0; i < 7; i++)
        for (const x of [10, 97]) {
          const w = i % 2 ? 9 : 6,
            X = x > 50 ? 106 - w : x;
          p.rect(X, 62 + i * 8, w, 7, STONE[2]);
          p.rect(X, 62 + i * 8, w, 1, STONE[4]);
          p.rect(X, 68 + i * 8, w, 1, STONE[0]);
          p.rect(x > 50 ? X : X + w - 1, 62 + i * 8, 1, 7, STONE[0]);
        }
      /* moss along the bottom, on the damp side */
      if (!snow(se))
        for (let i = 0; i < 46; i++) {
          const x = 10 + rnd(i, 1, 42) * 94;
          p.rect(x, G - 1 - rnd(i, 2, 42) * 6, 3, 1, i % 3 ? '#6f8a4c' : '#93ad62');
        }
      tin(p, 3, 18, 110, 42, RUST, se, 3, 3);
      /* one sheet blew off, so there's a different one there now */
      if (!snow(se))
        for (let i = 0; i < 23; i++)
          for (let j = 0; j < 21; j++) {
            const m = i % 4;
            p.set(
              29 + i,
              20 + j + round(sin(((i + 26) / 110) * PI) * 3),
              j > 19 ? '#2b3d44' : m === 0 ? '#4d6b74' : m === 1 ? '#9dbcc0' : j < 1 ? '#c5dcdc' : '#7395a0'
            );
          }
      for (const [x, y] of [
        [31, 24],
        [49, 25],
        [31, 38],
        [49, 39],
        [10, 40],
        [70, 42],
        [102, 39],
        [70, 24]
      ])
        if (!snow(se)) p.set(x, y, INK);
      /* a stone lintel, and the door */
      p.rect(24, 68, 36, 6, STONE[3]);
      p.rect(24, 68, 36, 1, STONE[4]);
      p.rect(24, 73, 36, 1, STONE[0]);
      p.rect(28, 74, 28, G - 74, INK);
      p.rect(29, 75, 26, G - 75, OLD[1]);
      if (o.open) {
        p.rect(31, 76, 22, G - 76, '#2a1a1e');
        for (let j = 0; j < 38; j++) p.rect(33 + (j >> 3), 80 + j, 18 - (j >> 2), 1, '#ffb861', 0.16 + (j / 38) * 0.22);
        /* the end of a shelf, with a kettle on it */
        p.rect(42, 92, 11, 2, WOOD[2]);
        p.oval(47, 89, 3.4, 3, IRON[3]);
        p.rect(46, 85, 3, 1, IRON[4]);
        for (let j = 0; j < G - 77; j++) {
          p.rect(23, 77 + j, 7, 1, PAINT[j % 11 === 10 ? 0 : 2]);
          p.set(23, 77 + j, PAINT[4]);
          p.set(29, 77 + j, INK);
        }
        p.rect(23, 97, 7, 2, INK);
      } else {
        LL.planks(p, 31, 76, 22, G - 77, PAINT, 1, 6);
        for (let i = 0; i < 60; i++) {
          const x = 31 + rnd(i, 1, 43) * 21,
            y = 78 + rnd(i, 2, 43) * 40;
          if (rnd(i, 3, 43) > 0.55) p.rect(x, y, 1, 2, i % 2 ? OLD[2] : PAINT[1]);
        }
        /* it opens in two halves, like a stable's */
        p.rect(31, 97, 22, 1, INK);
        p.rect(31, 98, 22, 1, PAINT[4]);
        for (const y of [80, 91, 102, 113]) {
          p.rect(31, y, 11, 2, IRON[1]);
          p.rect(31, y, 11, 1, IRON[3]);
        }
        p.rect(48, 100, 4, 3, IRON[1]);
        p.rect(48, 100, 3, 1, IRON[4]);
        /* everything he's got to say */
        const w = LL.width(no) + 5;
        p.rect(42 - (w >> 1), 84, w, 11, INK, 0.4);
        p.rect(42 - (w >> 1), 83, w, 11, '#fff6df');
        p.rect(42 - (w >> 1), 93, w, 1, '#c9b591');
        LL.text(p, no, 45 - (w >> 1), 85, '#a93325');
      }
      /* a horseshoe. It hasn't helped */
      for (const [x, y] of [
        [39, 68],
        [39, 69],
        [39, 70],
        [40, 71],
        [41, 72],
        [42, 72],
        [43, 71],
        [44, 70],
        [44, 69],
        [44, 68]
      ])
        p.set(x, y, IRON[1]);
      /* a string of onions, drying: a plait with a loop at the top, and one either side all the way down */
      p.rect(62, 70, 3, 1, '#e8d4a4');
      p.rect(61, 71, 1, 3, '#e8d4a4');
      p.rect(65, 71, 1, 3, '#b99a62');
      for (let i = 0; i < 20; i++) p.rect(62 + (i % 4 > 1 ? 1 : 0), 73 + i, 2, 1, i % 2 ? '#d9c08a' : '#a98850');
      for (let i = 0; i < 6; i++) {
        const x = 63.5 + (i === 5 ? 0 : i % 2 ? 2.7 : -2.7),
          y = 77.5 + i * 3.3,
          c =
            i % 3 === 1
              ? ['#5e2030', '#84304a', '#a94a62', '#cf7f8c', '#f0bcc0']
              : ['#7a3a16', '#a85a22', '#d18a3a', '#ecb563', '#fbe0a8'];
        p.part(t => t.soft([[x, y, 3, 2.9]], c, { depth: 2.6 }), INK, 0.75);
        p.set(round(x - 1), round(y - 3), '#e8d4a4');
      }
      /* the window, with somebody home */
      p.rect(69, 74, 28, 25, INK);
      p.rect(70, 75, 26, 23, '#f4ead2');
      p.rect(72, 77, 22, 19, '#ffd98a');
      p.rect(72, 77, 22, 5, '#ffeab8');
      p.rect(72, 90, 22, 6, '#e9a95a');
      /* a curtain, half drawn */
      for (let j = 0; j < 19; j++)
        for (let i = 0; i < 8; i++) {
          const a = (i >> 1) % 2,
            b = (j >> 1) % 2,
            c = a && b ? '#b13a30' : a || b ? '#d9776a' : '#fff6df';
          if (i < 8 - (j > 11 ? (j - 11) >> 1 : 0)) p.set(72 + i, 77 + j, c);
          if (i < 6 - (j > 11 ? (j - 11) >> 1 : 0)) p.set(93 - i, 77 + j, c);
        }
      p.rect(82, 77, 2, 19, '#f4ead2');
      p.rect(72, 86, 22, 2, '#f4ead2');
      p.rect(67, 98, 32, 4, STONE[3]);
      p.rect(67, 98, 32, 1, STONE[4]);
      p.rect(67, 101, 32, 1, STONE[0]);
      /* what he won it for is a sore point */
      p.oval(78, 92, 2.6, 2.6, '#4a90bd');
      p.oval(78, 92, 1.4, 1.4, '#fffaf0');
      p.rect(76, 94, 2, 4, '#2f6a94');
      p.rect(79, 94, 2, 4, '#2f6a94');
      if (snow(se)) {
        p.rect(67, 97, 32, 2, W4[3]);
        for (let i = 0; i < 16; i++)
          icicle(p, round(6 + i * 6.6 + rnd(i, 2, 44) * 2), 61, 3 + round(rnd(i, 1, 44) ** 1.6 * 8));
      }
      /* his wellies, by the door */
      for (const x of [58, 65]) {
        p.rect(x - 1, G - 12, 8, 12, INK);
        p.rect(x, G - 11, 4, 8, '#5f7a3c');
        p.rect(x, G - 11, 4, 1, '#c9d98a');
        p.rect(x, G - 10, 1, 7, '#8aa653');
        p.rect(x, G - 4, 6, 3, '#4c6331');
        p.rect(x, G - 4, 5, 1, '#8aa653');
        p.rect(x, G - 1, 6, 1, '#2c3b1f');
      }
      /* the water butt, and the pipe that nearly reaches it */
      p.rect(3, 60, 2, 24, IRON[2]);
      p.rect(3, 60, 1, 24, IRON[4]);
      for (let i = 0; i < 15; i++) {
        const b = round(sin((i / 14) * PI) * 0),
          c = i < 1 ? 3 : i < 5 ? 3 : i < 11 ? 2 : 1;
        for (let y = 90 - b; y < G; y++) p.set(1 + i, y, i % 5 === 4 ? WOOD[0] : WOOD[c]);
      }
      for (const y of [94, 110]) {
        p.rect(1, y, 15, 2, IRON[2]);
        p.rect(1, y, 8, 1, IRON[4]);
      }
      p.oval(8.5, 90, 7.5, 2.6, WOOD[1]);
      p.oval(8.5, 90, 6, 1.8, snow(se) ? '#e8f4fb' : '#4a90bd');
      p.rect(5, 89, 4, 1, '#d5eef7');
    });
  /* where the smoke comes out, from the middle of its feet */
  F.POT = [92.5 - 69, -119];

  /* ---------- the tractor. She's called Doreen ---------- */
  F.tractor = (name, se) =>
    thing(106, 78, p => {
      const B = ['#152f4b', '#21517f', '#3576ad', '#5ea0d1', '#a9d4ec'],
        O = ['#7c3514', '#b1521f', '#df7a30', '#f6a354', '#ffd096'],
        G = 74;
      const wheel = (cx, cy, r, rim, lugs) => {
        for (let i = 0; i < lugs; i++) {
          const a = (i / lugs) * PI * 2;
          p.oval(cx + cos(a) * r, cy + sin(a) * r, lugs > 18 ? 1.8 : 1.4, lugs > 18 ? 1.8 : 1.4, IRON[0]);
        }
        p.oval(cx, cy, r, r, IRON[0]);
        p.oval(cx - 0.5, cy - 0.5, r - 1.4, r - 1.4, '#2b2733');
        /* the tread, catching the light along the top */
        for (let i = 0; i < lugs; i++) {
          const a = (i / lugs) * PI * 2;
          p.line(
            cx + cos(a) * (r - 1),
            cy + sin(a) * (r - 1),
            cx + cos(a + 0.16) * (r - 4.4),
            cy + sin(a + 0.16) * (r - 4.4),
            sin(a) < -0.2 ? '#6c6678' : '#45404f'
          );
        }
        p.oval(cx, cy, rim + 2.4, rim + 2.4, '#3d3846');
        p.oval(cx, cy, rim + 1, rim + 1, IRON[0]);
        p.oval(cx, cy, rim, rim, O[1]);
        p.oval(cx - 0.6, cy - 0.6, rim - 1, rim - 1, O[2]);
        p.oval(cx + 0.6, cy + 0.8, rim - 2.4, rim - 2.4, O[1]);
        p.oval(cx, cy + 0.2, rim - 3.6, rim - 3.6, O[2]);
        for (let i = 0; i < 7; i++)
          p.set(round(cx - 1 + cos(2.6 + i * 0.2) * (rim - 1.2)), round(cy + sin(2.6 + i * 0.2) * (rim - 1.2)), O[4]);
      };
      /* what's underneath */
      p.rect(36, 46, 50, 10, IRON[1]);
      p.rect(36, 46, 50, 1, IRON[2]);
      p.rect(36, 55, 44, 2, IRON[0]);
      p.rect(78, 50, 9, 7, IRON[1]);
      p.rect(0, 52, 12, 3, IRON[2]);
      p.rect(0, 52, 12, 1, IRON[4]);
      p.rect(0, 50, 3, 7, IRON[2]);
      /* the engine: a block, some pipes and a fan */
      p.rect(50, 42, 34, 9, '#5a5f72');
      p.rect(50, 42, 34, 1, '#8a90a6');
      for (let i = 0; i < 4; i++) {
        p.rect(54 + i * 5, 43, 3, 7, '#7b8196');
        p.rect(54 + i * 5, 43, 1, 7, '#a9b0c4');
        p.rect(54 + i * 5, 49, 3, 1, IRON[1]);
      }
      p.oval(78, 48, 4, 4, IRON[1]);
      p.oval(78, 48, 2.4, 2.4, '#9aa0b4');
      p.line(74, 45, 66, 52, '#c4453a');
      p.rect(44, 49, 5, 5, '#c98d1e');
      p.rect(44, 49, 5, 1, '#ffe58a');
      /* the exhaust, with its lid up */
      p.rect(70, 12, 3, 18, IRON[2]);
      p.rect(70, 12, 1, 18, IRON[4]);
      p.rect(69, 15, 5, 10, '#6a5a58');
      p.rect(69, 15, 1, 10, '#b3a49a');
      p.rect(73, 15, 1, 10, IRON[0]);
      p.line(70, 11, 75, 8, IRON[3]);
      /* the bonnet. It's had a lot of polish */
      for (let j = 0; j < 15; j++) {
        const a = j < 3 ? 3 - j : 0,
          c = j < 1 ? 3 : j < 2 ? 4 : j < 4 ? 3 : j < 11 ? 2 : j < 13 ? 1 : 0;
        p.rect(47 + (j < 2 ? 1 : 0), 28 + j, 46 - a, 1, B[c]);
      }
      p.rect(52, 29, 30, 1, '#e4f4fb');
      p.rect(47, 41, 42, 1, O[2]);
      if (name) LL.text(p, name, 53, 32, '#fff6df', B[0]);
      /* the front: a grille and a lamp */
      p.rect(89, 30, 6, 18, IRON[1]);
      for (let j = 0; j < 8; j++) p.rect(90, 31 + j * 2, 4, 1, j < 2 ? '#eef2f7' : '#aeb5c6');
      p.rect(88, 29, 2, 19, B[1]);
      p.rect(88, 46, 8, 3, B[1]);
      p.oval(92, 26, 3.6, 3.6, IRON[2]);
      p.oval(93, 26, 2.6, 2.8, '#fff2b0');
      p.set(92, 25, '#ffffff');
      /* the wheel, and somewhere to sit */
      p.line(52, 30, 45, 19, IRON[1]);
      p.line(53, 30, 46, 19, IRON[3]);
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * PI * 2,
          u = cos(a) * 7,
          v = sin(a) * 2.2;
        p.rect(
          round(44.5 + u * 0.86 - v * 0.5),
          round(17.5 + u * 0.5 + v * 0.86),
          2,
          2,
          sin(a) < 0 ? IRON[3] : IRON[1]
        );
      }
      p.rect(30, 24, 3, 12, IRON[2]);
      p.rect(30, 24, 1, 12, IRON[4]);
      p.rect(19, 21, 19, 4, IRON[2]);
      p.rect(19, 21, 19, 1, IRON[4]);
      p.rect(16, 11, 4, 13, IRON[2]);
      p.rect(16, 11, 1, 13, IRON[4]);
      p.rect(16, 11, 4, 1, IRON[4]);
      /* an old sack for a cushion, and his flask */
      p.soft([[28, 19.4, 8, 2.8]], ['#6a4b2a', '#94703f', '#bb9458', '#d8b57c', '#ecd3a2'], { depth: 2 });
      p.rect(23, 8, 5, 10, '#a93325');
      p.rect(23, 8, 1, 10, '#ee8f74');
      p.rect(27, 8, 1, 10, '#6b1d1b');
      p.rect(23, 11, 5, 1, '#ffd400');
      p.rect(23, 14, 5, 1, '#ffd400');
      p.rect(23, 5, 5, 3, '#eef2f7');
      p.rect(27, 5, 1, 3, '#aeb5c6');
      wheel(29, 50, 22.6, 13, 22);
      p.oval(29, 50, 4.4, 4.4, O[0]);
      p.oval(28.6, 49.6, 3.4, 3.4, O[3]);
      for (let i = 0; i < 6; i++)
        p.rect(
          round(28.4 + cos(i * 1.047 + 0.4) * 7.4),
          round(49.6 + sin(i * 1.047 + 0.4) * 7.4),
          2,
          2,
          i < 3 ? O[0] : '#ffe9c0'
        );
      wheel(84, 61, 12, 6.4, 15);
      p.oval(84, 61, 2.4, 2.4, O[4]);
      p.set(84, 61, O[0]);
      /* a mudguard */
      for (let i = 0; i <= 70; i++) {
        const a = PI * 1.02 + (i / 70) * PI * 0.72,
          x = 29 + cos(a) * 25,
          y = 50 + sin(a) * 25.4;
        p.rect(round(x), round(y), 3, 4, B[2]);
        p.rect(round(x), round(y), 2, 1, i > 8 && i < 50 ? B[4] : B[3]);
        p.set(round(x) + 1, round(y) + 4, B[0]);
      }
      if (snow(se)) settle(p, 4);
    });

  /* ---------- what he grows. s: how big, 1 in the field and 2.1 close up. Each stands on x, y ---------- */
  const G1 = ['#1d4a3c', '#2b6a4b', '#479357', '#74b96b', '#b3dc8f'],
    G2 = ['#2a5a2f', '#3f7d38', '#62a344', '#93c95c', '#cdeb92'],
    BLU = ['#24504f', '#35706a', '#559487', '#86bba6', '#c5e4cb'],
    leaf = (p, x, y, a, l, w, c, s, vein) => {
      /* one leaf, from its stalk at x, y */
      p.part(
        t =>
          t.soft([[x + cos(a) * l * 0.5, y + sin(a) * l * 0.5, l * 0.55, w, a]], c, {
            depth: 2.2 * s,
            seed: round(a * 9 + 40)
          }),
        INK,
        0.42
      );
      if (vein && s > 1.5)
        for (let i = 2; i < l - 2; i++) p.set(round(x + cos(a) * i), round(y + sin(a) * i), vein, 0.75);
    };
  const VEG = (F.VEG = {
    cabbage(p, x, y, s) {
      const cy = y - 6.4 * s;
      for (const a of [-2.7, -0.44, -2.1, -1.04, 2.9, 0.24, -1.57])
        leaf(p, x + cos(a) * 2 * s, cy + sin(a) * 1.4 * s + s, a, 8.6 * s, 3.6 * s, G1, s, '#cfeab0');
      for (const a of [2.3, 0.84]) leaf(p, x + cos(a) * s, cy + 2.4 * s, a, 7 * s, 3.4 * s, G1, s, '#cfeab0');
      p.part(t => t.soft([[x, cy + 0.6 * s, 5 * s, 4.6 * s]], G2, { depth: 4 * s }), INK, 0.4);
      if (s > 1.5) {
        for (let i = 0; i < 9; i++) p.set(round(x - 5 + i * 0.6), round(cy - 6 + i * 1.3), G2[1]);
        for (let i = 0; i < 10; i++) p.set(round(x + 7 - i * 0.7), round(cy - 4 + i * 1.1), G2[1]);
        for (let i = 0; i < 8; i++) p.set(round(x + 3 + sin(i * 0.4) * 2), round(cy - 7 + i), G2[4], 0.8);
      } else p.line(round(x - 2), round(cy - 1), round(x + 1), round(cy + 3), G2[1]);
    },
    cauli(p, x, y, s) {
      const cy = y - 6 * s;
      for (const a of [-2.6, -0.54, -1.9, -1.24, -3.1, -0.04])
        leaf(p, x + cos(a) * 2.6 * s, cy + sin(a) * s + 1.4 * s, a, 9 * s, 3 * s, BLU, s, '#dcefd6');
      const W = ['#a99a86', '#d3c6ad', '#efe6cf', '#fbf6e6', '#ffffff'];
      p.part(
        t => {
          for (const [a, b, r] of [
            [-2.8, -1, 2.6],
            [0, -2.4, 3],
            [2.8, -1, 2.6],
            [-1.4, 0.8, 2.7],
            [1.6, 0.8, 2.7],
            [0, -0.4, 2.6]
          ])
            t.soft([[x + a * s, cy + b * s, r * s, r * 0.9 * s]], W, { depth: 1.8 * s, fur: s > 1.5 ? 1.2 : 0 });
        },
        INK,
        0.45
      );
      for (const a of [2.5, 0.64]) leaf(p, x + cos(a) * 1.6 * s, cy + 3.4 * s, a, 6 * s, 2.4 * s, BLU, s, '#dcefd6');
    },
    carrot(p, x, y, s) {
      const O = ['#8a3a14', '#c05a1c', '#ea7f2a', '#ffa350', '#ffd09a'],
        T = ['#24563a', '#357a41', '#56a34a', '#86c85c', '#c3ea92'];
      /* feathery tops: a stalk each, with little fronds up both sides, the ones at the back first */
      for (const [i, l] of [
        [-3, 9],
        [3, 9],
        [-2, 11.5],
        [2, 11.5],
        [-1, 13.4],
        [1, 13.2],
        [0, 14.4]
      ]) {
        const a = -PI / 2 + i * 0.31,
          bend = i * 0.035;
        p.part(
          t => {
            for (let j = 0; j < l * s; j += 0.5) {
              const u = j / (l * s),
                A = a + bend * u * 6;
              t.rect(round(x + cos(A) * j), round(y - 3 * s + sin(A) * j), s > 1.5 ? 2 : 1, 1, T[1]);
            }
            for (let k = 0; k < 5; k++) {
              const u = 0.34 + k * 0.16,
                A = a + bend * u * 6,
                X = x + cos(A) * l * s * u,
                Y = y - 3 * s + sin(A) * l * s * u,
                r = (1.7 - abs(k - 1.6) * 0.24) * s;
              for (const q of [-1, 1])
                t.soft([[X + cos(A + q * 1.1) * r, Y + sin(A + q * 1.1) * r, r, 0.72 * s, A + q * 0.8]], T, {
                  depth: 0.9 * s,
                  bias: k * 0.05
                });
            }
            t.soft([[x + cos(a + bend * 6) * l * s, y - 3 * s + sin(a + bend * 6) * l * s, 1.5 * s, 0.9 * s, a]], T, {
              depth: 0.9 * s,
              bias: 0.2
            });
          },
          T[0],
          0.6
        );
      }
      p.part(t => t.soft([[x, y - 1.6 * s, 3 * s, 2.5 * s]], O, { depth: 2.2 * s }), INK, 0.6);
      if (s > 1.5) {
        p.rect(round(x - 4), round(y - 2.4 * s), 4, 1, O[4]);
        p.rect(round(x + 1), round(y - s), 4, 1, O[1]);
        p.rect(round(x - 3), round(y - 0.4 * s), 3, 1, O[1]);
      }
    },
    leek(p, x, y, s) {
      for (const [a, l] of [
        [-2.35, 11],
        [-0.8, 11],
        [-2.0, 14],
        [-1.12, 14],
        [-1.72, 16],
        [-1.4, 15]
      ]) {
        const n = l * s;
        for (let j = 0; j < n; j++) {
          const u = j / n,
            X = x + cos(a) * j,
            Y = y - 5 * s + sin(a) * j + u * u * abs(cos(a)) * 5 * s,
            w = (1.9 - u * 1.3) * s;
          for (let k = -w; k <= w; k++)
            p.set(
              round(X + k),
              round(Y),
              k < -w + 1 ? BLU[4] : k > w - 1.2 ? BLU[0] : u > 0.7 ? BLU[2] : BLU[u > 0.3 ? 2 : 3]
            );
        }
      }
      for (let j = 0; j < 8 * s; j++) {
        const u = j / (8 * s),
          w = round(1.8 * s);
        for (let k = -w; k <= w; k++)
          p.set(
            round(x + k),
            round(y - 8 * s + j),
            k === -w ? '#ffffff' : k > w - 1 ? '#a9b48c' : u > 0.5 ? '#f4f3e2' : u > 0.25 ? '#dfe9c2' : '#b7d3a0'
          );
      }
      if (s > 1.5) for (const k of [-1, 2]) p.rect(round(x + k), round(y - 6 * s), 1, round(4 * s), '#d3dbb5');
    },
    beet(p, x, y, s) {
      const M = ['#4a1432', '#7a1f4a', '#a8305f', '#cf5c86', '#f0a3bb'];
      for (const a of [-2.5, -0.64, -2.05, -1.09, -1.57]) {
        for (let j = 0; j < 7 * s; j++)
          p.rect(round(x + cos(a) * j), round(y - 3 * s + sin(a) * j), s > 1.5 ? 2 : 1, 1, M[3]);
        leaf(
          p,
          x + cos(a) * 5 * s,
          y - 3 * s + sin(a) * 5 * s,
          a,
          9 * s,
          3 * s,
          ['#23422f', '#33603c', '#4f8748', '#7bae5c', '#b2d684'],
          s,
          M[3]
        );
      }
      p.part(t => t.soft([[x, y - 2.4 * s, 4 * s, 3.4 * s]], M, { depth: 3 * s }), INK, 0.6);
      if (s > 1.5) p.rect(round(x - 5), round(y - 3.6 * s), 3, 2, M[4]);
    },
    pumpkin(p, x, y, s) {
      const O = ['#8a3a14', '#c05a1c', '#e87c25', '#ffa445', '#ffd38a'];
      leaf(p, x - 6 * s, y - 4 * s, -2.7, 8 * s, 4 * s, G2, s, '#e2f3b0');
      leaf(p, x + 6 * s, y - 3 * s, -0.35, 7 * s, 3.4 * s, G2, s, '#e2f3b0');
      const cy = y - 6 * s;
      for (const [d, r] of [
        [-5, 4],
        [5, 4],
        [-2.8, 4.6],
        [2.8, 4.6],
        [0, 4.4]
      ])
        p.part(
          t =>
            t.soft([[x + d * s, cy + abs(d) * 0.1 * s, r * s * 0.92, 5.8 * s]], O, {
              depth: 3.2 * s,
              bias: -abs(d) * 0.012
            }),
          O[0],
          0.85
        );
      p.part(
        t => {
          t.rect(round(x - s), round(cy - 8.4 * s), round(2 * s), round(3.6 * s), '#6f8a3c');
          t.rect(round(x - s), round(cy - 8.4 * s), 1, round(3.6 * s), '#a9c368');
          t.rect(round(x - 1.6 * s), round(cy - 9 * s), round(2.4 * s), round(1.2 * s), '#8aa64c');
        },
        INK,
        0.7
      );
      if (s > 1.5)
        for (let i = 0; i < 16; i++) p.set(round(x + 4 + i * 0.7), round(cy - 6 * s + sin(i * 0.9) * 3), '#74b155');
    },
    sprout(p, x, y, s) {
      const n = s > 1.5 ? 6 : 5;
      p.rect(round(x - s), round(y - 15 * s), round(2 * s), round(15 * s), '#8aa86a');
      p.rect(round(x - s), round(y - 15 * s), 1, round(15 * s), '#c5dca0');
      for (const a of [-2.75, -0.4, -2.2, -0.94, -1.57])
        leaf(p, x + cos(a) * s, y - 14.4 * s, a, 7.6 * s, 2.8 * s, BLU, s, '#dcefd6');
      for (let i = 0; i < n; i++)
        for (const q of i % 2 ? [-1, 1] : [-1, 1, 0]) {
          const X = x + q * (2.7 + (i / n) * 0.7) * s,
            Y = y - 11.6 * s + ((i * 10) / n) * s + (q ? 0 : 0.8 * s);
          p.part(t => t.soft([[X, Y, 1.9 * s, 1.75 * s]], G2, { depth: 1.6 * s }), INK, 0.5);
          if (s > 1.5) p.set(round(X), round(Y), G2[1]);
        }
    }
  });
  /* what's in each row, from the back, by the time of year */
  F.ROWS = {
    spring: ['leek', 'cauli', 'carrot', 'cabbage'],
    summer: ['leek', 'beet', 'carrot', 'cabbage'],
    autumn: ['sprout', 'cabbage', 'carrot', 'pumpkin'],
    winter: ['sprout', 'leek', 'cauli', 'cabbage']
  };
  /* big: close up. n: a different one, so no two next to each other match */
  F.veg = (k, se, big, n = 0) => {
    const s = (big ? 2.1 : 1) * (0.94 + (n % 3) * 0.06),
      p = new Px(big ? 64 : 32, big ? 56 : 28),
      x = p.w / 2,
      y = p.h - (big ? 5 : 3);
    VEG[k](p, x, y, s);
    if (snow(se))
      for (let X = 0; X < p.w; X++)
        for (let Y = 0; Y < p.h; Y++)
          if (p.on(X, Y)) {
            for (let j = 0; j < (big ? 3 : 1) + (rnd(X >> 1, n, 51) > 0.5 ? 1 : 0); j++)
              if (p.on(X, Y + j)) p.set(X, Y + j, j ? '#d8e5f0' : '#ffffff');
            break;
          }
    return p.outline(INK);
  };
  /* the same, once it's out of the ground, with whatever was under it. Always big */
  F.pulled = (k, se, n = 0) => {
    const p = new Px(66, 82),
      o = new Px(66, 82),
      x = 33,
      y = 52,
      root = (l, c, w, wob = 1) => {
        for (let j = 0; j < l; j++) {
          const u = j / l,
            W = max(0.6, w * (1 - u) ** 0.7),
            X = x + sin(j * 0.3 + n) * u * 2 * wob;
          for (let i = -W; i <= W; i += 0.5) o.set(round(X + i), y - 6 + j, c[i < -W * 0.5 ? 3 : i < W * 0.3 ? 2 : 1]);
        }
      },
      hairs = (Y, c, m = 7) => {
        for (let i = 0; i < m; i++)
          o.line(
            x + (i - m / 2) * 1.2,
            Y,
            x + (i - m / 2) * 2.6 + (rnd(i, n, 52) - 0.5) * 3,
            Y + 6 + rnd(i, n, 53) * 6,
            c[i % 2]
          );
      };
    if (k === 'carrot') {
      root(30, ['#8a3a14', '#c05a1c', '#ea7f2a', '#ffa350'], 6.4, 0.5);
      for (let i = 0; i < 6; i++) o.rect(x - 4 + ((i * 5) % 6), y + i * 3.4, 4, 1, '#c05a1c');
    } else if (k === 'beet') {
      root(26, ['#4a1432', '#7a1f4a', '#a8305f', '#cf5c86'], 5);
    } else if (k === 'leek') {
      o.rect(x - 4, y - 8, 9, 16, '#f4f3e2');
      o.rect(x + 3, y - 8, 2, 16, '#a9b48c');
      o.rect(x - 4, y - 8, 1, 16, '#ffffff');
      hairs(y + 8, ['#efe6cf', '#c9b591'], 8);
    } else {
      o.rect(x - 3, y - 6, 7, 11, '#a5b47c');
      o.rect(x - 3, y - 6, 2, 11, '#cddba6');
      hairs(y + 4, ['#b89a74', '#8f6343'], 7);
    }
    for (let i = 0; i < 9; i++)
      if (k !== 'leek' || i % 2)
        o.rect(x - 5 + rnd(i, n, 54) * 10, y - 2 + rnd(i, n, 55) * 14, 2, 2, DIRT[i % 2 ? 1 : 2]);
    VEG[k](p, x, y, 2.1 * (0.94 + (n % 3) * 0.06));
    o.blit(p, 0, 0);
    return o.outline(INK);
  };
  /* one just coming up again. n: which */
  F.shoot = (big, n = 0) => {
    const s = big ? 2 : 1,
      p = new Px(14 * s, 12 * s),
      x = 7 * s,
      y = 11 * s;
    p.rect(x, y - 4 * s, s, 4 * s, G2[1]);
    for (const q of [-1, 1])
      p.soft([[x + q * 2.6 * s, y - (5 + (n % 2) * 0.8) * s, 2.6 * s, 1.5 * s, q * -0.5]], G2, { depth: 1.4 * s });
    return p.outline(INK);
  };

  /* ---------- Clive. He's doing his best ---------- */
  F.clive = se =>
    thing(62, 76, p => {
      const C = ['#33272a', '#54403a', '#7a5c4a', '#9c7a5e', '#c2a07c'],
        S = ['#8a5a1e', '#b5842f', '#dcb050', '#f3d27c', '#fdedb4'],
        straw = (x, y, a, n, l) => {
          for (let i = 0; i < n; i++) {
            const b = a + (rnd(i, x, 52) - 0.5) * 1.5,
              m = l * (0.6 + rnd(i, y, 53) * 0.5);
            p.line(x, y + (i % 3) - 1, x + cos(b) * m, y + sin(b) * m, S[1 + (i % 4)]);
          }
        };
      /* the pole */
      p.rect(28, 44, 4, 31, WOOD[2]);
      p.rect(28, 44, 1, 31, WOOD[4]);
      p.rect(31, 44, 1, 31, WOOD[0]);
      straw(30, 60, PI / 2, 14, 8);
      straw(10, 35, PI * 0.96, 18, 8);
      straw(50, 35, 0.12, 18, 8);
      /* somebody's good tweed coat */
      p.soft(
        [
          [17, 34, 9.4, 4.6, 0.05],
          [43, 34, 9.4, 4.6, -0.05],
          [30, 36, 9, 7]
        ],
        C,
        { depth: 4, k: 4 }
      );
      p.soft([[30, 47, 10.4, 14]], C, { depth: 5 });
      for (let y = 28; y < 62; y++)
        for (let x = 4; x < 56; x++)
          if (
            p.on(x, y) &&
            ((x + y) % 5 === 0 || (x - y + 100) % 7 === 0) &&
            rnd(x, y, 54) > 0.35 &&
            !(x > 27 && x < 33 && y > 60)
          )
            p.set(x, y, (x + y) % 2 ? C[1] : C[3], 0.7);
      p.rect(30, 34, 1, 26, C[0]);
      for (const y of [40, 47, 54]) p.oval(27.5, y, 1.4, 1.4, '#e3bd62');
      /* a patch, and a red scarf */
      p.rect(35, 48, 7, 7, '#4a90bd');
      p.rect(35, 48, 7, 1, '#a7d8ee');
      for (let i = 0; i < 4; i++) {
        p.set(34, 48 + i * 2, '#fff6df');
        p.set(42, 48 + i * 2, '#fff6df');
        p.set(35 + i * 2, 55, '#fff6df');
      }
      p.part(
        t => {
          t.soft([[30, 29, 8, 2.8]], ['#6b1d1b', '#97302a', '#c4453a', '#e0705c', '#ffa48c'], { depth: 2 });
          t.rect(23, 30, 5, 11, '#c4453a');
          t.rect(23, 30, 1, 11, '#e0705c');
          for (let i = 0; i < 3; i++) t.rect(23 + i * 2, 41, 1, 2, '#97302a');
        },
        INK,
        0.6
      );
      /* a sack for a head, and he's smiling, whatever happens */
      p.part(
        t => t.soft([[30, 19, 9, 9]], ['#8a6438', '#b48a55', '#d9b57c', '#efd4a2', '#fcebc8'], { depth: 6 }),
        INK,
        0.6
      );
      for (const x of [25, 34]) {
        p.rect(x, 16, 3, 4, INK);
        p.set(x, 16, '#ffffff');
      }
      p.rect(29, 18, 3, 3, '#ee7a2a');
      p.rect(31, 19, 3, 1, '#ffb04f');
      for (let i = 0; i < 11; i++) {
        const y = round(22 + sin((i / 10) * PI) * 2);
        p.set(25 + i, y, INK);
        if (i % 3 === 1) {
          p.set(25 + i, y - 1, INK);
          p.set(25 + i, y + 1, INK);
        }
      }
      straw(22, 14, PI * 0.8, 6, 6);
      straw(38, 14, 0.5, 6, 6);
      /* a hat with a hole in it */
      p.part(
        t => {
          t.soft([[30, 10.4, 14.5, 3]], S, { depth: 2 });
          t.soft([[30, 6, 8, 5.4]], S, { depth: 4 });
        },
        INK,
        0.7
      );
      for (let y = 1; y < 14; y++)
        for (let x = 14; x < 46; x++) if (p.on(x, y) && (x + y * 2) % 4 === 0) p.set(x, y, S[1], 0.55);
      p.rect(23, 8, 15, 2, '#4a90bd');
      p.rect(23, 8, 15, 1, '#79b9dc');
      p.oval(35, 4, 1.6, 1.4, INK);
      if (snow(se)) {
        const w = ['#a9bfd6', '#cfdcea', '#e6eef6', '#ffffff', '#ffffff'];
        p.soft([[29.6, 3, 7.4, 2.6]], w, { depth: 2 });
        p.soft([[19.6, 9.6, 3.6, 1.6]], w, { depth: 1.4 });
        p.soft([[40.6, 9.6, 3.4, 1.6]], w, { depth: 1.4 });
        p.soft([[15.6, 30.4, 6, 1.5]], w, { depth: 1.2 });
        p.soft([[44.6, 30.4, 6, 1.5]], w, { depth: 1.2 });
      }
    });
  /* a crow, who isn't scared of him. f: 0 sat there, 1 having a look round */
  F.crow = f =>
    thing(17, 14, p => {
      const K = ['#0f0d16', '#201d2e', '#35314a', '#55507a', '#8a86b0'];
      p.soft([[8, 7.4, 5, 3.6, 0.25]], K, { depth: 3 });
      p.rect(1, 8, 4, 2, K[1]);
      p.soft([[f ? 10.6 : 12, 4.4, 2.7, 2.5]], K, { depth: 2 });
      p.rect(f ? 6 : 14, 4, 2, 1, '#e3a93c');
      p.set(f ? 10 : 12, 3, '#ffffff');
      p.rect(7, 11, 1, 2, '#e3a93c');
      p.rect(10, 11, 1, 2, '#e3a93c');
    });
  /* the goose. They're not speaking. f: 0 looking, 1 neck out, 2 pecking about */
  F.goose = f =>
    thing(38, 38, p => {
      const W = ['#8f96b0', '#b8c1d4', '#e2e7ef', '#f8fafc', '#ffffff'],
        O = ['#a3521a', '#d97a24', '#f6a13c'];
      for (const x of [15, 20]) {
        p.rect(x, 30, 2, 5, O[1]);
        p.rect(x, 35, 4, 1, O[2]);
        p.rect(x, 36, 5, 1, O[0]);
      }
      p.soft(
        [
          [16, 25, 11, 7, -0.08],
          [6, 21, 4.4, 3, 0.5]
        ],
        W,
        { depth: 5, k: 3 }
      );
      p.part(t => t.soft([[14, 24, 7.6, 4.2, -0.1]], W, { depth: 3, bias: 0.05 }), INK, 0.3);
      for (const [x, y] of [
        [8, 26],
        [11, 27],
        [14, 27]
      ])
        p.rect(x, y, 3, 1, W[1]);
      const neck =
          f === 2
            ? [
                [25, 23, 3, 5, -0.9],
                [29.4, 28.4, 2.8, 4, -0.5]
              ]
            : f === 1
              ? [
                  [25, 18, 3, 6, 1],
                  [30, 14, 2.8, 4, 1.3]
                ]
              : [
                  [24.6, 17, 3, 8, 0.12],
                  [25.4, 9, 2.8, 5, 0]
                ],
        [hx, hy] = f === 2 ? [31, 32] : f === 1 ? [32, 12.6] : [26.4, 6];
      p.soft(neck, W, { depth: 3, k: 3 });
      p.soft([[hx, hy, 3.8, 3.1]], W, { depth: 3 });
      if (f === 2) {
        p.rect(hx + 1, hy + 1, 4, 2, O[2]);
        p.rect(hx + 1, hy + 2, 3, 1, O[0]);
      } else {
        p.rect(hx + 3, hy - 1, 4, 2, O[2]);
        p.rect(hx + 3, hy + (f === 1 ? 2 : 1), 4, 1, O[1]);
        if (f === 1) p.rect(hx + 3, hy + 1, 3, 1, '#7a2a2a');
      }
      p.rect(hx, hy - 1, 2, 2, INK);
      p.set(hx, hy - 1, '#7fb9e6');
      if (f === 1) p.rect(hx - 1, hy - 2, 4, 1, W[0]);
    });
  /* an old stone trough, and what's in it */
  F.trough = se =>
    thing(54, 26, p => {
      stones(p, 2, 9, 50, 15, 8);
      p.rect(2, 9, 50, 3, STONE[3]);
      p.rect(2, 9, 50, 1, STONE[4]);
      p.rect(1, 4, 52, 6, STONE[3]);
      p.rect(1, 4, 52, 1, STONE[4]);
      p.rect(4, 5, 46, 4, STONE[0]);
      p.rect(5, 6, 44, 3, snow(se) ? '#dcebf5' : '#3d7ba8');
      p.rect(9, 6, 12, 1, snow(se) ? '#ffffff' : '#9fd0ea');
      p.rect(30, 7, 9, 1, snow(se) ? '#ffffff' : '#7fbbe0');
      if (!snow(se)) for (const x of [6, 24, 41]) p.rect(x, 22, 5, 2, '#6f8a4c');
    });
  F.churn = se =>
    thing(18, 32, p => {
      const M = ['#4f566a', '#747d94', '#a3adc2', '#cfd6e4', '#f5f8fc'];
      for (let i = 0; i < 14; i++) {
        const c = i < 2 ? 2 : i < 4 ? 4 : i < 9 ? 2 : i < 12 ? 1 : 0;
        p.rect(2 + i, 12, 1, 18, M[c]);
        if (i > 1 && i < 12) p.rect(2 + i, 7, 1, 5, M[max(0, c - (i < 5 ? 0 : 1))]);
        if (i > 0 && i < 13) p.rect(2 + i, 3, 1, 4, M[c]);
      }
      p.rect(3, 2, 12, 2, M[3]);
      p.rect(7, 1, 4, 1, M[1]);
      for (const y of [13, 27]) {
        p.rect(2, y, 14, 1, M[4]);
        p.rect(2, y + 1, 14, 1, M[0]);
      }
      p.rect(0, 14, 2, 5, M[1]);
      p.rect(16, 14, 2, 5, M[0]);
      if (snow(se)) settle(p, 4);
    });
  /* a chopping block, with the axe still in it */
  F.block = se =>
    thing(32, 34, p => {
      p.rect(3, 20, 22, 12, WOOD[1]);
      for (let i = 0; i < 22; i++) p.rect(3 + i, 20, 1, 12, WOOD[i < 2 ? 3 : i % 4 === 0 ? 0 : i > 17 ? 0 : 1]);
      p.oval(14, 20, 11, 4, WOOD[1]);
      p.oval(14, 19.4, 10, 3.4, '#d9ab74');
      p.oval(14, 19.4, 6, 2, '#c08f58');
      p.oval(14, 19.4, 3, 1, '#d9ab74');
      p.line(15, 16, 29, 2, WOOD[3]);
      p.line(16, 16, 30, 2, WOOD[4]);
      p.line(17, 16, 30, 3, WOOD[1]);
      p.rect(9, 12, 9, 7, IRON[2]);
      p.rect(9, 12, 9, 1, IRON[4]);
      p.rect(9, 17, 7, 2, IRON[4]);
      p.rect(16, 11, 3, 6, IRON[1]);
      if (snow(se)) {
        /* it's all over the top of the block, bar where the axe went in */
        for (let i = 0; i < 21; i++) {
          const d = round(sqrt(1 - ((i - 10) / 10.6) ** 2) * 3.4);
          for (let j = -d; j <= d; j++) if (!(i > 4 && i < 17 && j < 0)) p.set(4 + i, 19 + j, j === d ? W4[1] : W4[3]);
        }
        settle(p, 3);
      }
    });
  /* a bit of board on a stick. words: what it says */
  F.board = (words, se) =>
    thing(48, 50, p => {
      p.rect(22, 32, 4, 17, WOOD[2]);
      p.rect(22, 32, 1, 17, WOOD[4]);
      p.rect(25, 32, 1, 17, WOOD[0]);
      boards(p, 2, 5, 44, 30, 10, 98, 1);
      words.forEach((t, i) => LL.text(p, t, 24 - (LL.width(t) >> 1), 6 + i * 10, i ? '#3b3440' : '#a02c20'));
      if (snow(se)) settle(p, 2);
    });

  /* ---------- the ground he grows it in ---------- */
  /* dug earth, in ridges. rh: how deep a row is */
  F.soil = (p, x, y, w, h, rh, se, seed = 1) => {
    const R = snow(se) ? ['#4a3a3c', '#66504c', '#8c7a78', '#c3c4d0', '#eef3f8'] : DIRT;
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const v = (j % rh) / rh + sin((x + i) * (4.4 / rh) + floor(j / rh) * 2.1) * 0.045,
          n = rnd((x + i) >> 1, (y + j) >> 1, seed + 80);
        let c = v < 0.08 ? 1 : v < 0.3 ? 3 : v < 0.62 ? 2 : v < 0.88 ? 1 : 0;
        if (n > 0.87) c = min(4, c + 1);
        else if (n < 0.13) c = max(0, c - 1);
        p.set(x + i, y + j, R[c]);
      }
    /* a few stones, and the odd bit of root */
    for (let i = 0; i < (w * h) / 420; i++) {
      const a = x + 2 + rnd(i, 1, seed + 81) * (w - 6),
        b = y + 2 + rnd(i, 2, seed + 81) * (h - 5);
      if (i % 3) {
        p.rect(a, b, 2, 1, '#b5a596');
        p.rect(a, b + 1, 2, 1, '#6a5a54');
      } else p.rect(a, b, 3, 1, R[4]);
    }
  };
  /* old boards round the edge, to keep it tidy. t: how thick */
  F.edging = (p, x, y, w, h, t) => {
    const side = (a, b, c, d) => {
      p.rect(a - 1, b - 1, c + 2, d + 2, INK, 0.75);
      for (let j = 0; j < d; j++)
        for (let i = 0; i < c; i++) {
          const n = rnd(c > d ? (a + i) >> 3 : a + i, c > d ? b + j : (b + j) >> 3, 83),
            top = c > d ? j === 0 : i === 0,
            low = c > d ? j === d - 1 : i === c - 1;
          p.set(a + i, b + j, top ? OLD[4] : low ? OLD[0] : n > 0.78 ? OLD[1] : n < 0.18 ? OLD[3] : OLD[2]);
        }
    };
    side(x - t, y - t, w + t * 2, t);
    side(x - t, y, t, h);
    side(x + w, y, t, h);
    side(x - t, y + h, w + t * 2, t + (t > 4 ? 2 : 1));
    for (const a of [x - t, x + w])
      for (const b of [y - t, y + h]) p.rect(a + (t >> 1), b + (t >> 1), t > 4 ? 2 : 1, t > 4 ? 2 : 1, IRON[1]);
  };
  /* where something's been dug up. The earth's thrown out round the edge */
  F.hole = (big, n = 0) => {
    const s = big ? 1 : 0.5,
      p = new Px(big ? 48 : 24, big ? 32 : 16),
      x = p.w / 2,
      y = p.h / 2 + s;
    for (let i = 0; i < 26; i++) {
      const a = rnd(i, n, 84) * 6.283,
        r = 1 + rnd(i, n, 85) * 0.22;
      p.oval(x + cos(a) * 18 * s * r, y + sin(a) * 10.4 * s * r, 3.4 * s, 2.3 * s, DIRT[i % 3 ? 2 : 3]);
    }
    p.oval(x, y - 1 * s, 19 * s, 11 * s, DIRT[3]);
    p.oval(x, y, 17.4 * s, 9.8 * s, DIRT[1]);
    p.oval(x, y + 1.4 * s, 15.6 * s, 8.4 * s, DIRT[0]);
    p.oval(x, y + 2.8 * s, 13 * s, 6.2 * s, '#24151a');
    if (big)
      for (let i = 0; i < 16; i++) {
        const a = rnd(i, n, 86) * 6.283;
        p.rect(round(x + cos(a) * 17), round(y - 1 + sin(a) * 9.6), 2, 1, i % 2 ? DIRT[4] : DIRT[2]);
      }
    return p;
  };
  /* a seed packet on a stick, so he knows which row's which. It's never made any difference to the slugs */
  const SEEDS = {
    k: INK,
    g: '#2f7a3c',
    G: '#7cc25a',
    o: '#d9691f',
    O: '#ffa350',
    w: '#ffffff',
    c: '#e2d6ba',
    l: '#b9d59a',
    r: '#96284f',
    R: '#d9648c',
    b: '#35706a'
  };
  const ON = {
    carrot: ['.g.G.g.', '..gGg..', '..oOo..', '..oOo..', '..ooo..', '...o...', '...o...'],
    cabbage: ['..gGg..', '.gGGGg.', 'gGgGgGg', 'gGGgGGg', 'gGgGGgg', '.gGGgg.', '..ggg..'],
    leek: ['b..G..b', '.b.G.b.', '.bbGbb.', '..lGl..', '..wlc..', '..wwc..', '..wwc..'],
    cauli: ['.wwcww.', 'bwwwwcb', 'bcwcwwb', 'bbwwcbb', 'gbbcbbg', '.gbbbg.', '..ggg..'],
    beet: ['.g...g.', '..gRg..', '..rRr..', '.rRRrr.', '.rRrrr.', '..rrr..', '...r...'],
    pumpkin: ['...g...', '..gg...', '.oOoOo.', 'oOoOoOo', 'oOoOoOo', 'oOoOoOo', '.ooooo.'],
    sprout: ['..bbb..', '.gG.gG.', '.gg.gg.', '...l...', '.gGlgG.', '.gg.gg.', '...l...']
  };
  F.packet = (k, se) =>
    thing(13, 21, p => {
      p.rect(6, 13, 2, 7, WOOD[3]);
      p.rect(7, 13, 1, 7, WOOD[1]);
      p.rect(1, 1, 11, 12, '#fff6df');
      p.rect(11, 1, 1, 12, '#dccfb2');
      p.rect(1, 12, 11, 1, '#dccfb2');
      p.rect(1, 1, 11, 2, '#c4453a');
      p.rect(1, 1, 11, 1, '#e2705f');
      p.rect(2, 4, 9, 8, '#cfe9f2');
      ON[k].forEach((r, j) => [...r].forEach((q, i) => q !== '.' && p.set(3 + i, 4 + j, SEEDS[q])));
      if (snow(se)) settle(p, 3);
    });
  F.bucket = se =>
    thing(20, 20, p => {
      const M = ['#4f566a', '#747d94', '#a3adc2', '#cfd6e4', '#f5f8fc'];
      for (let j = 0; j < 13; j++) {
        const a = floor(j / 4);
        for (let i = 2 + a; i < 18 - a; i++)
          p.set(i, 6 + j, M[i < 4 + a ? 3 : i < 7 + a ? 4 : i < 12 ? 2 : i < 15 - a ? 1 : 0]);
      }
      /* a couple of hoops round it */
      p.rect(3, 10, 14, 1, M[1]);
      p.rect(4, 10, 4, 1, M[3]);
      p.oval(10, 6, 8, 2.6, M[4]);
      p.oval(10, 6.3, 6.6, 1.8, snow(se) ? W4[3] : '#3b4152');
      if (snow(se)) p.oval(10, 5, 5, 1.8, W4[3]);
      p.line(2, 5, 6, 1, M[2]);
      p.line(6, 1, 14, 1, M[3]);
      p.line(14, 1, 17, 5, M[2]);
    });
  F.can = se =>
    thing(32, 24, p => {
      const C = PAINT;
      p.line(12, 5, 5, 13, C[2]);
      for (let i = 0; i < 8; i++) p.rect(1 + i, 6 + i, 3, 2, C[i < 2 ? 4 : 2]);
      p.rect(0, 4, 5, 2, C[4]);
      p.rect(9, 8, 15, 14, C[2]);
      p.rect(9, 8, 3, 14, C[3]);
      p.rect(21, 8, 3, 14, C[1]);
      p.oval(16.5, 8, 7.6, 2.4, C[4]);
      p.oval(16.5, 8.2, 5.6, 1.4, C[0]);
      for (let i = 0; i < 11; i++) p.rect(24 + round(sin((i / 10) * PI) * 5), 8 + i, 2, 1, C[i < 4 ? 4 : 2]);
      p.rect(9, 13, 15, 1, C[1]);
      p.rect(9, 20, 15, 2, C[1]);
      p.rect(10, 10, 1, 9, C[4]);
      if (snow(se)) settle(p, 4);
    });
  /* every blade comes up out of the wet, and leans, and gets thinner. The bulrushes are the ones that stand up straight */
  F.reeds = (se, n) =>
    thing(40, 44, p => {
      const C = snow(se)
          ? ['#5f4a30', '#8a6d42', '#b3935c', '#dcc391']
          : se === 'autumn'
            ? ['#5f4a26', '#8d6c36', '#bd9850', '#e6cb84']
            : ['#1f5040', '#2f6b45', '#4b9150', '#9bd06c'],
        G = 40,
        l = [];
      for (let i = 0; i < 11; i++)
        l.push([
          9 + i * 2.2 + (rnd(i, n, 88) - 0.5) * 2,
          15 + rnd(i, n, 87) * 17,
          (rnd(i, n, 89) - 0.5) * 15 + (i - 5) * 1.1,
          i
        ]);
      l.sort((a, b) => b[1] - a[1]);
      for (const [x, h, lean, i] of l) {
        p.part(
          t => {
            for (let j = 0; j < h; j += 0.5) {
              const u = j / h,
                X = round(x + lean * u ** 2.2),
                Y = round(G - ((i - 5) / 5) ** 2 * 5 - rnd(i, n, 90) * 1.6 - j + abs(lean) * 0.22 * u ** 4);
              t.set(X, Y, C[u > 0.8 ? 3 : 2]);
              if (u < 0.62) t.set(X + 1, Y, C[1]);
              if (u < 0.2) t.set(X - 1, Y, C[0]);
            }
          },
          C[0],
          0.8
        );
      }
      for (const [x, h] of [
        [13, 31],
        [21, 36],
        [28, 28]
      ]) {
        const q = x + round((rnd(x, n, 91) - 0.5) * 5),
          Y = G - h - round(rnd(x, n, 92) * 3);
        for (let y = Y; y < G; y++) p.set(q + 1, y, C[2]);
        p.part(
          t => {
            t.rect(q, Y + 3, 3, 8, '#7a4c2a');
            t.rect(q, Y + 3, 1, 8, '#a8703f');
            t.rect(q + 2, Y + 4, 1, 7, '#54311d');
            t.rect(q + 1, Y + 2, 1, 1, '#a8703f');
          },
          INK,
          0.7
        );
        p.set(q + 1, Y, C[3]);
        p.set(q + 1, Y + 1, C[3]);
        if (snow(se)) p.rect(q, Y + 2, 3, 2, W4[3]);
      }
    });
  /* a pond, painted straight on the ground */
  F.pond = (p, x, y, a, b, se) => {
    const I = snow(se),
      C = I ? ['#8fb0c9', '#b9d3e4', '#d9e9f3', '#f6fbff'] : ['#24527c', '#3271a3', '#4a93c4', '#a9dcef'];
    const f = (X, Y, k) => {
      const t = Math.atan2((Y - y) / b, (X - x) / a);
      return hypot((X - x) / (a + k), (Y - y) / (b + k * 0.7)) - 1 - sin(t * 3 + 1) * 0.05 - sin(t * 5) * 0.03;
    };
    for (let Y = floor(y - b - 14); Y < y + b + 14; Y++)
      for (let X = floor(x - a - 18); X < x + a + 18; X++) {
        const n = (rnd(X >> 1, Y >> 1, 89) - 0.5) * 0.05;
        if (f(X, Y, 0) + n * 0.4 < 0) {
          const deep = f(X, Y, 0);
          p.set(X, Y, deep > -0.09 ? C[0] : deep > -0.42 ? C[1] : C[2]);
          if (Y < y - b * 0.5 && deep > -0.2) p.set(X, Y, C[0]);
        } else if (f(X, Y, 4) + n < 0) p.set(X, Y, I ? '#a9b4c6' : Y < y ? '#5a3f30' : '#7a573c');
        else if (f(X, Y, 8) + n < 0) p.set(X, Y, I ? '#d3dce8' : '#94714d');
      }
    for (let i = 0; i < 9; i++) {
      const X = x + (rnd(i, 1, 90) - 0.5) * a * 1.4,
        Y = y + (rnd(i, 2, 90) - 0.5) * b * 1.1;
      if (f(X, Y, 0) < -0.25) p.rect(X, Y, 5 + rnd(i, 3, 90) * 9, 1, C[3], I ? 0.9 : 0.6);
    }
    if (!I)
      for (const [u, v, r, fl] of [
        [-0.52, 0.42, 5, 1],
        [-0.32, 0.6, 4, 0],
        [0.56, -0.2, 4.4, 0]
      ]) {
        const X = x + u * a,
          Y = y + v * b;
        p.oval(X, Y + 1, r, r * 0.55, '#1d3f5e');
        p.oval(X, Y, r, r * 0.55, '#4b9150');
        p.oval(X - 1, Y - 0.6, r * 0.6, r * 0.28, '#8ccb5d');
        p.rect(X, Y - 0.6, r, 1, C[1]);
        if (fl && se !== 'autumn') {
          p.oval(X - 1, Y - 2, 2.6, 2, '#ffd9e4');
          p.rect(X - 2, Y - 3, 2, 2, '#ffffff');
          p.set(X - 1, Y - 2, '#ffd400');
        }
      }
  };
  /* some flat-topped old bales, with string round them */
  F.bales = se =>
    thing(84, 50, p => {
      const S = ['#8a5a1e', '#b5842f', '#dcb050', '#f3d27c', '#fdedb4'],
        one = (x, y, w, h, n) => {
          for (let j = 0; j < h; j++)
            for (let i = 0; i < w; i++) {
              const q = rnd((x + i) >> 2, y + j, 91 + n);
              p.set(
                x + i,
                y + j,
                j < 5
                  ? q > 0.7
                    ? S[4]
                    : S[3]
                  : i > w - 3 || j === h - 1
                    ? S[0]
                    : q > 0.82
                      ? S[3]
                      : q < 0.2
                        ? S[1]
                        : S[2]
              );
            }
          p.rect(x, y + 5, w, 1, S[1]);
          for (const a of [0.28, 0.7]) {
            p.rect(x + round(w * a), y, 1, h, '#4a90bd');
            p.rect(x + round(w * a) + 1, y + 5, 1, h - 5, S[0], 0.6);
          }
          for (let i = 0; i < 7; i++) {
            const a = x + rnd(i, n, 95) * w;
            p.line(a, y + h - 1, a + (rnd(i, n, 96) - 0.5) * 6, y + h + 1, S[2]);
          }
          p.rect(x, y - 1, w, 1, INK, 0.7);
          p.rect(x - 1, y, 1, h, INK, 0.7);
          p.rect(x + w, y, 1, h, INK, 0.7);
        };
      one(2, 28, 38, 19, 1);
      one(43, 28, 38, 19, 2);
      one(22, 7, 38, 20, 3);
      if (snow(se)) {
        p.rect(22, 5, 38, 4, W4[3]);
        p.rect(2, 26, 19, 4, W4[3]);
        p.rect(62, 26, 19, 4, W4[3]);
      }
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
