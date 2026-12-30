/* The Lucky Lop: pictures for the vegetable patch. The ground, Keith's sticks and string, his tin and his packets, and all three crops at every stage.
   Everything that grows is drawn from the same few lines at whatever size it's wanted: small for the yard, big for close up.
   patch.js puts them where they go, and what they're called is in words/patch.js */
(LL => {
  const { Px, INK, WOOD, rnd, thing } = LL,
    { round, floor, ceil, min, max, sin, cos, abs, hypot, PI } = Math,
    F = LL.FieldArt,
    W = () => LL.World,
    T = (LL.patchArt = {}),
    snow = se => se === 'winter';

  /* dark to light */
  const FROND = ['#24563a', '#357a41', '#56a34a', '#86c85c', '#c3ea92'],
    LEAF = ['#1c4a37', '#2b6c44', '#479350', '#79bd62', '#bfe694'],
    PALE = ['#2a5a2f', '#3f7d38', '#62a344', '#93c95c', '#cdeb92'],
    PARSLEY = ['#24573a', '#2f7a45', '#4fa052', '#7fc765', '#bdea93'],
    BASIL = ['#2f6b33', '#4a9242', '#73b953', '#a4d970', '#def7a8'],
    MINT = ['#1d4b41', '#2f6d50', '#4d9460', '#82bf79', '#c6e8ab'],
    DRY = ['#3a241d', '#543526', '#714a33', '#8f6343', '#ad8058'],
    WET = ['#271817', '#38221c', '#4c3026', '#654334', '#8a6249'],
    COLD = ['#4a3a3c', '#66504c', '#8c7a78', '#c3c4d0', '#eef3f8'],
    LINE = '#1f2f28';
  T.DRY = DRY;

  /* ---------- the ground ---------- */
  /* how far up a ridge you are, from its top edge: light on top, dark in the dip. rh: how deep a row is */
  const ridge = (i, j, rh, n) => {
    const v = (j % rh) / rh + sin(i * (4.4 / rh) + floor(j / rh) * 2.1) * 0.05;
    let c = v < 0.07 ? 1 : v < 0.3 ? 3 : v < 0.6 ? 2 : v < 0.87 ? 1 : 0;
    if (n > 0.87) c = min(4, c + 1);
    else if (n < 0.13) c = max(0, c - 1);
    return c;
  };
  /* earth, w by h. o.rows: it's been raked into that many. o.wet: watered. Without any rows it's all lumps, the way you leave it with a spade */
  T.earth = (w, h, o = {}) =>
    W().spr(['ptearth', w, h, o.rows || 0, o.wet ? 1 : 0, o.se, o.k || 1].join(), () => {
      const p = new Px(w, h),
        C = o.wet ? WET : snow(o.se) ? COLD : DRY,
        rh = o.rows ? h / o.rows : 0,
        z = o.k || 1;
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
          const n = rnd((i / z) >> 1, (j / z) >> 1, 81);
          p.set(i, j, C[rh ? ridge(i, j, rh, n) : n > 0.8 ? 2 : n < 0.3 ? 0 : 1]);
        }
      /* lumps, from the back to the front, each one lying where it fell */
      if (!rh) {
        const a = 8 * z,
          b = 5.2 * z;
        for (let r = -1; r * b < h + b; r++)
          for (let c = -1; c * a < w + a; c++) {
            const X = (c + 0.5 + (r % 2) * 0.5) * a + (rnd(c, r, 94) - 0.5) * 5 * z,
              Y = (r + 0.6) * b + (rnd(c, r, 95) - 0.5) * 3 * z,
              A = (3.4 + rnd(c, r, 96) * 2.4) * z,
              B = (2.3 + rnd(c, r, 97) * 1.5) * z,
              m = ceil(A) + 3,
              q = new Px(m * 2, m * 2);
            q.soft([[m, m, A, B, (rnd(c, r, 98) - 0.5) * 0.9]], C, { depth: 2.6 * z, fur: 0.7, seed: c * 7 + r, k: 1 });
            p.blit(q.outline(C[0]), round(X - m), round(Y - m));
          }
      }
      /* the odd stone, and a bit of root */
      for (let i = 0; i < (w * h) / (420 * z); i++) {
        const a = round(3 + rnd(i, 1, 83) * (w - 8)),
          b = round(3 + rnd(i, 2, 83) * (h - 7));
        if (i % 3) {
          p.rect(a, b, 2, 1, o.wet ? '#a99c96' : '#b5a596');
          p.rect(a, b + 1, 2, 1, '#5d4e49');
        } else p.rect(a, b, 3, 1, C[4]);
      }
      if (o.wet)
        for (let i = 0; i < (w * h) / 130; i++)
          p.set(round(rnd(i, 3, 83) * (w - 2)), round(rnd(i, 4, 83) * (h - 2)), '#a9b8c9', 0.55);
      return p;
    });
  /* the lumps round the outside, where it's gone over on to the grass. They go in under the earth */
  T.rim = (w, h, z = 1, se = 'spring') =>
    W().spr(['ptrim', w, h, z, se].join(), () => {
      const m = round(6 * z),
        p = new Px(w + m * 2, h + m * 2),
        C = snow(se) ? COLD : DRY,
        n = round((w + h) / (3.2 * z));
      p.rect(m - 1, m - 1, w + 2, h + 2, C[1]);
      for (let i = 0; i < n * 2; i++) {
        const u = (i / (n * 2)) * (w + h) * 2,
          [x, y] = u < w ? [u, 0] : u < w + h ? [w, u - w] : u < w * 2 + h ? [w * 2 + h - u, h] : [0, (w + h) * 2 - u],
          a = (1.4 + rnd(i, 1, 84) * 1.7) * z;
        p.oval(m + x, m + y + 0.6 * z, a, a * 0.7, C[0]);
        p.oval(m + x, m + y, a, a * 0.7, C[i % 3 ? 2 : 3]);
      }
      return p;
    });

  /* ---------- what grows in it ----------
     Each one stands on x, y. s: how big, 1 is what Willie's are. n: how many nights it's had, up to 3, when it's ready. i: which one in the row, so no two match */
  const dab = (p, x, y, a, b, r, c, s, bias = 0) =>
    p.soft([[x, y, max(0.7, a), max(0.6, b), r]], c, { depth: max(1, min(a, b) * 0.9), bias });
  const leaf = (p, x, y, a, l, w, c, s, vein) => {
    p.part(
      t =>
        t.soft([[x + cos(a) * l * 0.5, y + sin(a) * l * 0.5, l * 0.55, w, a]], c, {
          depth: 2.2 * s,
          seed: round(a * 9 + 40)
        }),
      INK,
      0.42
    );
    if (vein && s > 1.2)
      for (let i = 2; i < l - 2; i++) p.set(round(x + cos(a) * i), round(y + sin(a) * i), vein, 0.75);
  };
  const seedling = (p, x, y, s, c, lean, l = 4) => {
    const X = x + lean * s;
    p.line(round(x), round(y), round(X), round(y - l * s), c[1]);
    for (const q of [-1, 1])
      dab(p, X + (q * 1.5 + lean * 0.5) * s, y - (l + 0.5) * s, 1.7 * s, 0.95 * s, q * -0.45, c, s);
  };
  const GROW = {
    carrot(p, x, y, s, n, i) {
      if (n === 1) {
        /* green threads */
        for (const [d, l] of [
          [-3.4, 4],
          [-0.4, 5.2],
          [2.8, 4.4]
        ]) {
          const X = x + (d + rnd(i, d * 5, 85) - 0.5) * s,
            L = (l + rnd(i, d * 7, 85)) * s;
          p.line(round(X), round(y), round(X + 0.6 * s), round(y - L), FROND[2]);
          for (const q of [-1, 1])
            p.line(round(X + 0.5 * s), round(y - L * 0.72), round(X + q * 1.9 * s), round(y - L - 0.8 * s), FROND[3]);
        }
        return;
      }
      if (n >= 3) return F.VEG.carrot(p, x, y, s);
      for (const [q, l] of [
        [-2.6, 6],
        [2.6, 6.2],
        [-1.4, 8],
        [1.4, 7.8],
        [0, 9]
      ]) {
        const a = -PI / 2 + q * 0.34,
          L = l * s;
        p.part(
          t => {
            for (let j = 0; j < L; j += 0.5)
              t.rect(round(x + cos(a) * j), round(y - 0.6 * s + sin(a) * j), s > 1.5 ? 2 : 1, 1, FROND[1]);
            for (let k = 0; k < 4; k++) {
              const u = 0.4 + k * 0.18;
              for (const z of [-1, 1])
                dab(
                  t,
                  x + cos(a) * L * u + cos(a + z * 1.1) * 1.3 * s,
                  y - 0.6 * s + sin(a) * L * u + sin(a + z * 1.1) * 1.3 * s,
                  1.4 * s,
                  0.7 * s,
                  a + z * 0.8,
                  FROND,
                  s,
                  k * 0.06
                );
            }
          },
          FROND[0],
          0.6
        );
      }
    },
    green(p, x, y, s, n, i) {
      if (n === 1) {
        for (const d of [-3, 2.4]) seedling(p, x + (d + rnd(i, d * 3, 86) - 0.5) * s, y, s, PALE, 0.9, 3.4);
        return;
      }
      const V = '#d8efb6',
        l =
          n === 2
            ? [
                [-2.5, 6.4, 2],
                [-0.64, 6.4, 2],
                [-2, 7.6, 2.2],
                [-1.14, 7.6, 2.2],
                [-1.57, 8.2, 2.2]
              ]
            : [
                [-2.56, 10, 3],
                [-0.58, 10, 3],
                [-2.14, 12.4, 3.3],
                [-1, 12.4, 3.3],
                [-1.72, 13.6, 3.4],
                [-1.4, 13.4, 3.3]
              ],
        t = i % 2 ? 0.07 : -0.05;
      for (const [a, L, w] of l) leaf(p, x + cos(a) * s, y - 0.8 * s, a + t, L * s, w * s, LEAF, s, V);
      /* the young ones in the middle, and the ones that have flopped over at the front */
      if (n > 2) {
        for (const [a, L, w] of [
          [-1.95, 8.4, 2.7],
          [-1.2, 8.4, 2.7],
          [-1.57, 8, 2.6]
        ])
          leaf(p, x + cos(a) * 0.6 * s, y - 0.6 * s, a + t, L * s, w * s, PALE, s, '#eefad0');
        for (const [a, L, w] of [
          [-2.98, 8, 2.4],
          [-0.16, 8, 2.4]
        ])
          leaf(p, x + cos(a) * s, y - 0.4 * s, a, L * s, w * s, LEAF, s, V);
      } else leaf(p, x, y - 0.4 * s, -1.57 + t * 3, 4.6 * s, 1.8 * s, PALE, s, '#eefad0');
    },
    /* a row of each. which: 0 parsley, 1 basil, 2 mint */
    herb(p, x, y, s, n, i, which) {
      if (n === 1) {
        if (which === 1) return seedling(p, x + (rnd(i, 4, 87) - 0.5) * 2 * s, y, s, BASIL, 0.2, 2.6);
        for (const d of [-2.4, 0.4, 2.8]) {
          const X = x + d * s,
            L = (2.4 + rnd(i, d * 5, 87) * 1.6) * s,
            c = which ? MINT : PARSLEY;
          p.line(round(X), round(y), round(X), round(y - L), c[1]);
          dab(p, X, y - L, 1.3 * s, 1 * s, 0, c, s);
        }
        return;
      }
      const u = n === 2 ? 0.62 : 1;
      if (which === 0) {
        /* all curls */
        const l = [
          [-4.4, 5.6],
          [4.4, 5.8],
          [-2.2, 8.6],
          [2.4, 8.4],
          [0, 10],
          [-3.4, 3.4],
          [3.4, 3.4],
          [0, 5.4]
        ].slice(n === 2 ? 2 : 0);
        for (const [a, b] of l) p.line(round(x), round(y), round(x + a * u * s), round(y - b * u * s), PARSLEY[1]);
        l.forEach(([a, b], k) =>
          p.part(
            t =>
              t.soft(
                [
                  [x + a * u * s, y - b * u * s, 2.5 * s, 2.1 * s],
                  [x + (a * u - 1.5) * s, y - (b * u - 0.7) * s, 1.7 * s, 1.4 * s],
                  [x + (a * u + 1.6) * s, y - (b * u - 0.6) * s, 1.7 * s, 1.4 * s]
                ],
                PARSLEY,
                { k: 1, depth: 1.5 * s, fur: s > 0.8 ? 1.5 : 0.8, seed: k + i, bias: k === 4 ? 0.12 : 0 }
              ),
            PARSLEY[0],
            0.7
          )
        );
      } else if (which === 1) {
        /* big soft leaves, in pairs, and a small bunch at the top */
        const H = 9.6 * u;
        p.rect(round(x - 0.4 * s), round(y - H * s), max(1, round(0.9 * s)), round(H * s), BASIL[0]);
        for (const [b, a, L, w] of n === 2
          ? [
              [3, 0.1, 5, 2.2],
              [6, -0.5, 4.4, 2]
            ]
          : [
              [2, 0.2, 6, 2.7],
              [5.4, -0.18, 6.4, 2.8],
              [8.4, -0.62, 5.4, 2.4]
            ])
          for (const q of [-1, 1])
            leaf(p, x + q * 0.4 * s, y - b * s, q > 0 ? a : PI - a, L * s, w * s, BASIL, s, '#eafcc4');
        p.part(
          t =>
            t.soft(
              [
                [x - 1.4 * s, y - (H + 0.8) * s, 1.8 * s, 1.5 * s, 0.5],
                [x + 1.4 * s, y - (H + 0.8) * s, 1.8 * s, 1.5 * s, -0.5]
              ],
              BASIL,
              { depth: 1.6 * s, bias: 0.12 }
            ),
          BASIL[0],
          0.6
        );
      } else {
        /* it goes where it likes */
        for (const [d, h, lean] of n === 2
          ? [
              [-2.2, 6, -0.6],
              [2, 6.6, 0.8],
              [0, 8, 0]
            ]
          : [
              [-3.8, 9, -1.4],
              [3.6, 9.4, 1.6],
              [-1.4, 12, -0.4],
              [1.6, 11.4, 0.5]
            ]) {
          p.part(
            t => {
              t.line(round(x + d * 0.5 * s), round(y), round(x + (d + lean) * s), round(y - h * s), '#5d4a4c');
              const m = n === 2 ? 3 : 4;
              for (let k = 0; k < m; k++) {
                const v = (k + 0.8) / m,
                  X = x + (d * (0.5 + v * 0.5) + lean * v) * s,
                  Y = y - h * v * s,
                  L = (3.1 - v * 1.3) * s;
                for (const q of [-1, 1])
                  dab(t, X + q * L * 0.62, Y - 0.3 * s, L * 0.72, 1.1 * s, q * -0.3, MINT, s, v * 0.14);
              }
              /* a bit of flower at the top. The bees like it */
              if (n > 2)
                for (let k = 0; k < 3; k++)
                  dab(
                    t,
                    x + (d + lean) * s,
                    y - (h + k * 1.2) * s,
                    (1.4 - k * 0.3) * s,
                    0.8 * s,
                    0,
                    ['#5a3f78', '#7d5aa0', '#a583c4', '#c9aede', '#eadcf4'],
                    s
                  );
            },
            MINT[0],
            0.7
          );
        }
      }
    }
  };
  /* where it's in the ground, whatever it is: a small heap for it to stand in */
  const mound = (p, x, y, s, C) => {
    p.oval(x, y + 0.6 * s, 4.6 * s, 1.7 * s, C[0]);
    p.oval(x, y, 4.2 * s, 1.5 * s, C[2]);
    p.oval(x - 0.8 * s, y - 0.4 * s, 2.4 * s, 0.7 * s, C[3]);
  };
  /* one plant, with an outline round it. They all stand 4 up from the bottom of the picture, in the middle */
  T.plant = (k, n, s, i = 0, r = 0, se = 'spring', wet = 0) =>
    W().spr(['ptveg', k, n, round(s * 20), i % 3, r, snow(se) ? 1 : 0, wet ? 1 : 0].join(), () => {
      const p = new Px(round(30 * s) + 4, round(24 * s) + 8),
        x = p.w / 2,
        y = p.h - 4 - round(1.5 * s),
        m = new Px(p.w, p.h),
        C = wet ? WET : snow(se) ? COLD : DRY;
      mound(m, x, y, s, C);
      if (!n) return m;
      GROW[k](p, x, y, s * (0.95 + (i % 3) * 0.05), n, i, r);
      if (snow(se) && n > 1)
        for (let X = 0; X < p.w; X++)
          for (let Y = 0; Y < p.h; Y++)
            if (p.on(X, Y)) {
              if (rnd(X >> 1, i, 88) > 0.35) p.set(X, Y, '#ffffff');
              if (s > 1 && rnd(X >> 1, i, 89) > 0.5) p.set(X, Y + 1, '#d8e5f0');
              break;
            }
      p.outline(n === 1 ? LINE : INK);
      return m.blit(p, 0, 0);
    });

  /* once it's out of the ground, root and all. It hangs from the middle of the picture */
  T.pulled = (k, s, i = 0, r = 0) =>
    W().spr(['ptout', k, round(s * 20), i % 3, r].join(), () => {
      const p = new Px(round(34 * s) + 4, round(44 * s) + 4),
        x = p.w / 2,
        y = round(24 * s) + 2,
        z = s * (0.95 + (i % 3) * 0.05),
        o = new Px(p.w, p.h);
      if (k === 'carrot') {
        const O = ['#8a3a14', '#c05a1c', '#ea7f2a', '#ffa350'],
          root = (X, l, w, lean) => {
            for (let j = 0; j < l * z; j++) {
              const u = j / (l * z),
                H = max(0.5, w * z * (1 - u) ** 0.65),
                c = X + lean * u * u * z + sin(j * 0.3 + i) * u;
              for (let d = -H; d <= H; d += 0.5)
                o.set(round(c + d), round(y - 2 * z + j), O[d < -H * 0.5 ? 3 : d < H * 0.35 ? 2 : 1]);
            }
            for (let j = 0; j < 4; j++)
              o.rect(round(X - 1.4 * z + ((j * 5) % 3) * z), round(y + (j * 3.2 - 0.4) * z), round(1.8 * z), 1, O[1]);
          };
        /* one in three's got two legs */
        if (i % 3 === 2) {
          root(x - 0.8 * z, 13, 2.2, -4.4);
          root(x + 0.8 * z, 14, 2.2, 4.2);
        } else root(x, 16, 3.1, 0.6);
      } else {
        o.rect(
          round(x - 1.2 * z),
          round(y - 2 * z),
          round(2.6 * z),
          round(3.6 * z),
          k === 'green' ? '#cfe0a4' : '#7d6a4e'
        );
        for (let j = 0; j < 7; j++)
          o.line(
            round(x + (j - 3) * 0.5 * z),
            round(y + 1.2 * z),
            round(x + (j - 3) * 1.3 * z),
            round(y + (4 + rnd(j, i, 90) * 3.4) * z),
            j % 2 ? '#c9ab80' : '#94744f'
          );
      }
      for (let j = 0; j < 6; j++)
        o.rect(
          round(x + (rnd(j, i, 91) - 0.5) * 6 * z),
          round(y + rnd(j, i, 92) * 6 * z),
          max(1, round(z)),
          max(1, round(z)),
          DRY[j % 2 ? 1 : 2]
        );
      GROW[k](p, x, y - z, z, 3, i, r);
      o.blit(p, 0, 0);
      return o.outline(INK);
    });

  /* ---------- Keith's sticks and string ---------- */
  T.stick = (z = 1) =>
    W().spr('ptstick' + z, () =>
      thing(round(4 * z) + 2, round(15 * z) + 2, p => {
        const w = max(2, round(2.4 * z)),
          x = 2;
        p.rect(x, 1, w, p.h - 3, WOOD[2]);
        p.rect(x, 1, 1, p.h - 3, WOOD[4]);
        p.rect(x + w - 1, 2, 1, p.h - 4, WOOD[1]);
        p.rect(x, 1, w, 1, '#f3d9a8');
        /* the knot */
        p.rect(x - 1, round(4 * z), w + 2, max(1, round(1.4 * z)), '#fff6df');
        p.rect(x - 1, round(4 * z) + max(1, round(1.4 * z)) - 1, w + 2, 1, '#cbb892');
        p.line(x + w, round(4 * z) + 1, x + w + round(0.8 * z), round(7 * z), '#fff6df');
      })
    );
  /* string, from one stick to the next. It hangs down a bit in the middle. c: a canvas or a picture */
  T.string = (p, x0, y0, x1, y1, dip = 2, z = 1) => {
    const n = max(abs(x1 - x0), abs(y1 - y0));
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        X = round(x0 + (x1 - x0) * u),
        Y = round(y0 + (y1 - y0) * u + sin(u * PI) * dip);
      p.rect(X, Y, 1, z, floor(i / (3 * z)) % 2 ? '#fff6df' : '#dccba4');
      p.rect(X, Y + z, 1, 1, '#1b1d2b', 0.28);
    }
  };

  /* ---------- the tin. It had shortbread in it, a long time ago ---------- */
  T.tin = (z = 1, open) =>
    W().spr('pttin' + z + (open ? 1 : 0), () =>
      thing(round(22 * z) + 2, round((open ? 24 : 17) * z) + 2, p => {
        const w = round(20 * z),
          h = round(11 * z),
          x = 2,
          y = p.h - h - 2,
          R = ['#6b1d1b', '#97302a', '#c4453a', '#e0705c'],
          plaid = (X, Y, a, b) => {
            for (let j = 0; j < b; j++)
              for (let i = 0; i < a; i++) {
                const m = floor(i / z) % 8,
                  n = floor(j / z) % 8;
                p.set(
                  X + i,
                  Y + j,
                  m === 2 || n === 2
                    ? '#f0c95a'
                    : (m === 5 || m === 6) && (n === 5 || n === 6)
                      ? '#1f3a2e'
                      : m === 5 || m === 6 || n === 5 || n === 6
                        ? '#7c2a34'
                        : R[2]
                );
              }
          };
        /* the lid, on, or leaning up behind it */
        if (open) {
          p.rect(x + round(1 * z), 2, w - round(2 * z), round(12 * z), '#8c93a8');
          p.rect(x + round(1 * z), 2, w - round(2 * z), 1, '#e6ebf2');
          p.rect(x + round(2 * z), 2 + round(z), w - round(4 * z), round(10 * z), '#b9c0d0');
          p.rect(x + round(2 * z), 2 + round(9 * z), w - round(4 * z), round(2 * z), '#9aa1b5');
        }
        plaid(x, y, w, h);
        p.rect(x, y, 1, h, R[3], 0.7);
        p.rect(x + w - max(1, round(z)), y, max(1, round(z)), h, R[0], 0.55);
        p.rect(x, y + h - max(1, round(z)), w, max(1, round(z)), R[0], 0.6);
        /* a picture of a mountain, on the front */
        const a = round(9 * z),
          X = x + round((w - a) / 2),
          Y = y + round(2.4 * z),
          H = round(6.4 * z);
        p.rect(X - 1, Y - 1, a + 2, H + 2, '#e3bd62');
        p.rect(X, Y, a, H, '#cfe9f2');
        for (let i = 0; i < a; i++) {
          const u = i / a,
            t = round(H * (0.3 + abs(u - 0.42) * 1.1));
          p.rect(X + i, Y + t, 1, H - t, u < 0.42 ? '#8f7fae' : '#6f5f8e');
        }
        p.rect(X, Y + H - max(1, round(1.4 * z)), a, max(1, round(1.4 * z)), '#5f9c58');
        if (!open) {
          p.rect(x - 1, y - round(3 * z), w + 2, round(3.4 * z), R[1]);
          p.rect(x - 1, y - round(3 * z), w + 2, max(1, round(z)), '#f0c95a');
          p.rect(x - 1, y + round(0.4 * z) - 1, w + 2, 1, R[0]);
        } else {
          p.rect(x, y, w, max(1, round(1.6 * z)), '#3a2230');
          /* packets, standing up in it */
          ['#fff6df', '#e9d9b4', '#fff6df', '#d9ecc8'].forEach((c, i) => {
            const X1 = x + round((2.4 + i * 4.2) * z);
            p.rect(X1, y - round((3 + (i % 2)) * z), round(3.6 * z), round((4 + (i % 2)) * z), c);
            p.rect(
              X1,
              y - round((3 + (i % 2)) * z),
              round(3.6 * z),
              max(1, round(z)),
              ['#ea7f2a', '#479350', '#7d5aa0', '#c4453a'][i]
            );
          });
        }
      })
    );

  /* ---------- a packet of seeds ---------- */
  const BAND = { carrot: ['#d9691f', '#8a3a14'], green: ['#3f7d38', '#234a26'], herb: ['#7d5aa0', '#4a3266'] };
  /* the front. The name along the top, and what's on it is what you'll get, if you're Keith */
  T.packet = (k, w = 48, h = 62) =>
    W().spr(['ptpack', k, w, h].join(), () => {
      const p = new Px(w, h),
        [c, d] = BAND[k],
        a = LD.CROPS[k].n,
        lines = LL.width(a) <= w - 6 ? [a] : a.split(' '),
        t = lines.length > 1 ? 23 : 13,
        /* a smaller packet has smaller vegetables on it */
        q0 = min(1, (h - 13) / 49, w / 48);
      p.rect(1, 1, w - 2, h - 2, '#fbf1d6');
      /* the sun's out, on every packet there's ever been */
      for (let j = t + 1; j < h - 2; j++)
        for (let i = 2; i < w - 2; i++) {
          const q = Math.atan2(j - (h - 6), i - w / 2);
          p.set(i, j, floor((q / PI) * 14 + 40) % 2 ? '#fdeebb' : '#cfe9f2');
        }
      p.rect(2, h - 12, w - 4, 10, DRY[2]);
      for (let i = 2; i < w - 2; i++) p.set(i, h - 12 - (rnd(i >> 1, 2, 93) > 0.5 ? 1 : 0), DRY[3]);
      if (k === 'carrot') {
        const q = T.px.pulled('carrot', 1.02 * q0, 0);
        p.blit(q, round(w / 2 - q.w / 2), t + 2);
      } else {
        const s = (k === 'green' ? 1.5 : 1.22) * q0;
        for (const [X, r] of k === 'green'
          ? [[w / 2, 0]]
          : [
              [w * 0.24, 0],
              [w * 0.76, 2],
              [w * 0.5, 1]
            ]) {
          const q = T.px.plant(k, 3, s, 0, r);
          p.blit(q, round(X - q.w / 2), h - 6 - q.h + (r === 1 ? 3 : 0));
        }
      }
      p.rect(1, 1, w - 2, t, c);
      p.rect(1, 1, w - 2, 1, '#ffffff', 0.5);
      p.rect(1, t, w - 2, 1, d);
      lines.forEach((l, i) => LL.text(p, l, round((w - LL.width(l)) / 2), 4 + i * 10, '#fffdf0'));
      /* it's been opened, and folded over again */
      p.rect(1, 1, w - 2, 2, '#fffdf0', 0.35);
      p.rect(w - 3, t + 1, 2, h - t - 3, '#b59a6a', 0.35);
      p.rect(1, h - 3, w - 2, 2, '#b59a6a', 0.4);
      return p.outline(INK);
    });
  /* on a stick, at the end of the row, so you know which it was */
  T.marker = (k, z = 1, bare = 0) =>
    W().spr(['ptmark', k, z, bare].join(), () => {
      const w = round(9 * z),
        h = round(11 * z),
        p = new Px(w + 2, h + (bare ? 0 : round(7 * z)) + 2),
        [c, d] = BAND[k],
        m = round(1.6 * z);
      p.rect(round(w / 2), h, max(2, round(1.4 * z)), round(7 * z), WOOD[2]);
      p.rect(round(w / 2), h, 1, round(7 * z), WOOD[4]);
      p.rect(1, 1, w, h, '#fbf1d6');
      p.rect(1, 1, w, round(3 * z), c);
      p.rect(1, round(3 * z), w, 1, d);
      const x = w / 2 + 1,
        y = h - 1;
      if (k === 'carrot') {
        for (let j = 0; j < 5 * z; j++)
          p.rect(
            round(x - 1.7 * z * (1 - j / (5 * z))),
            round(y - 5 * z + j),
            max(1, round(3.4 * z * (1 - j / (5 * z)))),
            1,
            j % 3 ? '#ea7f2a' : '#ffa350'
          );
        p.rect(round(x - m), round(y - 6 * z), m * 2, m, '#56a34a');
      } else if (k === 'green') {
        p.oval(x, y - 2.8 * z, 3 * z, 2.6 * z, LEAF[1]);
        p.oval(x, y - 3.2 * z, 2 * z, 1.9 * z, LEAF[3]);
      } else
        for (const [q, g] of [
          [-1, PARSLEY],
          [1, MINT],
          [0, BASIL]
        ])
          p.oval(x + q * 2 * z, y - (2.6 + (q ? 0 : 1.4)) * z, 1.7 * z, 1.7 * z, g[2 + (q ? 0 : 1)]);
      return p.outline(INK);
    });

  /* ---------- the can, and the basket ---------- */
  /* green, and older than you are. The spout's on the left */
  T.can = (z = 1) =>
    W().spr('ptcan' + z, () => {
      const p = new Px(round(66 * z), round(44 * z)),
        C = ['#1f3a2e', '#2f5d45', '#46805a', '#6fa777', '#b0d7a4'],
        x = 26 * z,
        y = 14 * z,
        w = 26 * z,
        h = 26 * z;
      /* the spout, and the rose on the end of it */
      for (let i = 0; i < 26 * z; i++) {
        const u = i / (26 * z),
          t = (5.4 - u * 2.6) * z;
        p.rect(round(x - i * 0.84), round(y + h * 0.78 - i * 0.92 - t / 2), 2, round(t), u < 0.12 ? C[1] : C[2]);
        p.rect(round(x - i * 0.84), round(y + h * 0.78 - i * 0.92 - t / 2), 2, max(1, round(z)), C[4]);
      }
      p.oval(4.6 * z, 10.4 * z, 4.2 * z, 5 * z, C[1]);
      p.oval(3.8 * z, 9.8 * z, 3.2 * z, 4 * z, C[3]);
      for (const [a, b] of [
        [2.6, 7.6],
        [4.8, 8.4],
        [2.4, 10.6],
        [4.4, 11.4]
      ])
        p.rect(round(a * z), round(b * z), max(1, round(z)), max(1, round(z)), C[0]);
      /* the handle, round the back and over the top */
      for (let i = 0; i <= 60 * z; i++) {
        const a = -2.5 + (i / (60 * z)) * 3.7,
          X = x + w * 0.62 + cos(a) * 15 * z,
          Y = y + h * 0.36 + sin(a) * 16 * z;
        p.rect(round(X), round(Y), max(2, round(2.6 * z)), max(2, round(2.6 * z)), C[2]);
        p.rect(round(X), round(Y), max(1, round(z)), max(1, round(z)), C[4]);
      }
      /* the body */
      for (let i = 0; i < w; i++) {
        const u = i / w,
          c = u < 0.1 ? 3 : u < 0.24 ? 4 : u < 0.4 ? 3 : u < 0.72 ? 2 : 1,
          d = Math.sqrt(1 - (u * 2 - 1) ** 2) * 3.4 * z;
        p.rect(round(x + i), round(y), 1, round(h + d - 3.4 * z), C[c]);
      }
      for (const b of [0.28, 0.82])
        for (let i = 0; i < w; i++) {
          const d = Math.sqrt(1 - ((i / w) * 2 - 1) ** 2) * 3.4 * z - 3.4 * z;
          p.rect(round(x + i), round(y + h * b + d), 1, max(1, round(z)), C[i / w < 0.3 ? 4 : 1]);
        }
      p.oval(x + w / 2, y, w / 2, 3.4 * z, C[1]);
      p.oval(x + w / 2, y + 0.5 * z, w / 2 - 1.6 * z, 2.2 * z, '#8fd6f5');
      p.oval(x + w / 2 - 2 * z, y + 0.2 * z, 4 * z, 0.9 * z, '#e4f7ff');
      return p.outline(INK);
    });
  /* a wooden trug. The front of it goes on over whatever's in it */
  T.trug = (z = 1, front) =>
    W().spr('pttrug' + z + (front ? 1 : 0), () => {
      const p = new Px(round(96 * z), round(56 * z)),
        cx = 48 * z,
        y = 28 * z,
        B = ['#6a4326', '#8f6038', '#b98350', '#d9a86c', '#f1cd96'];
      if (!front) {
        /* the handle, and the inside */
        for (let i = 0; i <= 150 * z; i++) {
          const a = PI + (i / (150 * z)) * PI,
            X = cx + cos(a) * 25 * z,
            Y = y + 5 * z + sin(a) * 30 * z;
          p.rect(round(X - 2 * z), round(Y), round(4 * z), max(2, round(3 * z)), B[2]);
          p.rect(round(X - 2 * z), round(Y), max(1, round(1.4 * z)), max(1, round(1.4 * z)), B[4]);
        }
        p.oval(cx, y, 44 * z, 8 * z, B[1]);
        p.oval(cx, y + 1.4 * z, 41 * z, 6.4 * z, '#4a2d1c');
        return p.outline(INK);
      }
      const e = X => Math.sqrt(max(0, 1 - ((X - cx) / (44 * z)) ** 2));
      for (let X = round(cx - 44 * z); X <= cx + 44 * z; X++) {
        const k = e(X),
          t = y + k * 8 * z * 0.9,
          b = y + 4 * z + k * 20 * z;
        for (let j = round(t); j < b; j++) {
          const v = (j - t) / max(1, b - t),
            s = floor(v * 4);
          p.set(X, j, v < 0.06 ? B[4] : (v * 4) % 1 < 0.12 ? B[0] : B[s === 0 ? 3 : s < 3 ? 2 : 1]);
        }
      }
      for (const q of [-25, 25]) {
        p.rect(round(cx + (q - 2) * z), round(y + 6 * z), round(4 * z), round(16 * z), B[3]);
        p.rect(round(cx + (q - 2) * z), round(y + 6 * z), max(1, round(z)), round(16 * z), B[4]);
        for (const j of [9, 18])
          p.rect(
            round(cx + (q - 0.6) * z),
            round(y + j * z),
            max(1, round(1.4 * z)),
            max(1, round(1.4 * z)),
            '#6b5a56'
          );
      }
      return p.outline(INK);
    });
  /* on its side. q: which way up it was, 1 or -1 */
  const lie = (p, q) => {
    const o = new Px(p.h, p.w);
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const i = (y * p.w + x) * 4;
        if (!p.d[i + 3]) continue;
        const X = q > 0 ? p.h - 1 - y : y,
          Y = q > 0 ? x : p.w - 1 - x,
          j = (Y * o.w + X) * 4;
        for (let k = 0; k < 4; k++) o.d[j + k] = p.d[i + k];
      }
    return o;
  };
  /* the trug with n things in it. Carrots go in on their sides, and everything else stands up: how far over each one is, and how far back */
  const LAYER = [
    [-24, 0],
    [24, 1],
    [0, 0],
    [-13, 3],
    [14, 4],
    [-28, 5],
    [28, 5],
    [1, 7],
    [-18, 8],
    [19, 9],
    [-6, 11],
    [8, 12],
    [-16, 13],
    [16, 14],
    [0, 16]
  ];
  T.basket = (k, n, z = 1) =>
    W().spr(['ptbask', k, n, z].join(), () => {
      const up = round(34 * z),
        b = T.px.trug(z),
        f = T.px.trug(z, 1),
        p = new Px(b.w, b.h + up),
        put = i => {
          if (k === 'carrot') {
            /* the tops hang over the ends, so it's the carrots you see in the middle */
            const q = i % 2 ? 1 : -1,
              r = i >> 1,
              c = lie(T.px.pulled(k, 0.92 * z, i === 4 ? 2 : i % 2), q);
            return p.blit(
              c,
              round(b.w / 2 + q * (14 - r * 0.9 + (i % 3) * 1.8) * z - c.w / 2),
              up + round((28 - r * 3.1 - (i % 2) * 1.5) * z - c.h / 2)
            );
          }
          const [dx, dy] = LAYER[i],
            c = T.px.pulled(k, 0.98 * z, i, i % 3);
          p.blit(c, round(b.w / 2 + dx * z - c.w / 2), up + round((41 - dy * 0.86) * z) - round(c.h * 0.72));
        };
      p.blit(b, 0, up);
      /* what's at the back goes in first. The last few stand up above the rest */
      const l = [...Array(min(n, 15)).keys()];
      for (const i of k === 'carrot' ? l.reverse() : l.sort((a, b) => LAYER[b][1] - LAYER[a][1])) put(i);
      p.blit(f, 0, up);
      return p;
    });
  /* a rake, for the rows. It's pulled along from the left, so the head's upright. h: how much it has to do in one go */
  T.rake = h =>
    W().spr('ptrake' + h, () =>
      thing(round(h * 0.9) + 10, h + 4, p => {
        const M = ['#4a4f66', '#6c7390', '#9aa1b8', '#ccd2e0'];
        for (let i = 0; i < h * 0.86; i++) {
          const X = 8 + i,
            Y = h / 2 + i * 0.34;
          p.rect(X, round(Y), 1, 4, WOOD[2]);
          p.rect(X, round(Y), 1, 1, WOOD[4]);
          p.rect(X, round(Y) + 3, 1, 1, WOOD[1]);
        }
        p.rect(6, 2, 4, h, M[1]);
        p.rect(6, 2, 1, h, M[3]);
        p.rect(9, 2, 1, h, M[0]);
        for (let j = 3; j < h; j += 6) {
          p.rect(1, j, 6, 2, M[2]);
          p.rect(1, j, 6, 1, M[3]);
        }
      })
    );

  /* he's only here for the digging. f: 0 to 2 */
  T.worm = (f, z = 1) =>
    W().spr(['ptworm', f, z].join(), () => {
      const p = new Px(round(20 * z), round(12 * z)),
        C = ['#8a4650', '#c4727a', '#e79a98', '#ffc9bd'];
      for (let i = 0; i <= 40 * z; i++) {
        const u = i / (40 * z),
          X = (3 + u * 13) * z,
          Y = (7 + sin(u * 6.6 + f * 1.5) * 2.4) * z;
        p.oval(X + z, Y + z * 0.6, 1.5 * z, 1.4 * z, C[1]);
      }
      for (let i = 0; i <= 40 * z; i++) {
        const u = i / (40 * z),
          X = (3 + u * 13) * z,
          Y = (7 + sin(u * 6.6 + f * 1.5) * 2.4) * z;
        p.rect(
          round(X),
          round(Y - 0.4 * z),
          max(1, round(1.4 * z)),
          max(1, round(z)),
          u > 0.52 && u < 0.68 ? C[3] : C[2]
        );
      }
      return p.outline(C[0]);
    });

  /* the ones that go inside another picture have to be dots, not a canvas */
  const px = f => {
    const old = LL.World.spr;
    let got;
    LL.World.spr = (k, g) => (got = g());
    try {
      f();
    } finally {
      LL.World.spr = old;
    }
    return got;
  };
  T.px = {
    plant: (...a) => px(() => T.plant(...a)),
    stick: (...a) => px(() => T.stick(...a)),
    rim: (...a) => px(() => T.rim(...a)),
    earth: (...a) => px(() => T.earth(...a)),
    pulled: (...a) => px(() => T.pulled(...a)),
    marker: (...a) => px(() => T.marker(...a)),
    packet: (...a) => px(() => T.packet(...a)),
    tin: (...a) => px(() => T.tin(...a)),
    can: (...a) => px(() => T.can(...a)),
    trug: (...a) => px(() => T.trug(...a)),
    basket: (...a) => px(() => T.basket(...a))
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
