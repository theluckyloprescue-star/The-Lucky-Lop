/* The Lucky Lop: things rabbits sit on, in, under and next to. Drawn once each, for the yard (small) and for the close-up (big).
   Everything is measured in close-up pixels from the middle of the rabbit's feet: x to the right, y upwards is less than nothing.
   A thing has two halves, the part behind the rabbit and the part in front, and says how far it lifts them up (or lets them down) */
(LL => {
  const { Px, INK, WOOD, rnd, R } = LL,
    HAY = ['#b5842f', '#d5a946', '#f0cf73', '#fae39d'],
    { round, max, ceil, sin, cos, PI } = Math,
    W = 190,
    H = 100,
    FOOT = 12;
  /* a pen that draws at any size */
  const pen = (p, k) => {
    const X = x => p.w / 2 + x * k,
      Y = y => p.h - FOOT * k + y * k,
      q = {
        k,
        big: k > 0.8,
        r(x, y, w, h, c, a) {
          p.rect(round(X(x)), round(Y(y)), max(1, round(w * k)), max(1, round(h * k)), c, a);
          return q;
        },
        o(x, y, a, b, c, t) {
          p.oval(X(x), Y(y), max(0.9, a * k), max(0.9, b * k), c, t);
          return q;
        },
        l(x0, y0, x1, y1, c, w = 1) {
          const n = max(1, round(w * k));
          for (let i = 0; i < n; i++) p.line(X(x0) + i, Y(y0), X(x1) + i, Y(y1), c);
          return q;
        },
        /* four corners, filled in */
        quad(a, b, c, d, col) {
          const n = ceil(max(Math.abs(a[1] - d[1]), Math.abs(b[1] - c[1]), Math.abs(a[0] - d[0])) * k * 1.6) + 1;
          for (let i = 0; i <= n; i++) {
            const t = i / n;
            p.line(
              X(a[0] + (d[0] - a[0]) * t),
              Y(a[1] + (d[1] - a[1]) * t),
              X(b[0] + (c[0] - b[0]) * t),
              Y(b[1] + (c[1] - b[1]) * t),
              col
            );
          }
          return q;
        },
        soft(l, ramp, o = {}) {
          p.soft(
            l.map(([x, y, a, b, t]) => [X(x), Y(y), max(1, a * k), max(1, b * k), t || 0]),
            ramp,
            { depth: 4, ...o, k: (o.k || 2.5) * k }
          );
          return q;
        },
        /* a bite out of it */
        cut(x, y, a, b) {
          for (let j = Math.floor(Y(y) - b * k); j <= Y(y) + b * k; j++)
            for (let i = Math.floor(X(x) - a * k); i <= X(x) + a * k; i++)
              if (
                i >= 0 &&
                j >= 0 &&
                i < p.w &&
                j < p.h &&
                ((i + 0.5 - X(x)) / (a * k)) ** 2 + ((j + 0.5 - Y(y)) / (b * k)) ** 2 <= 1
              )
                p.d[(j * p.w + i) * 4 + 3] = 0;
          return q;
        },
        /* writing. Too small to read in the yard, so it is only a smudge there */
        w(x, y, s, c) {
          if (q.big) LL.text(p, s, round(X(x)), round(Y(y)), c);
          else p.rect(round(X(x)), round(Y(y + 3)), max(2, round(s.length * 4.6 * k)), 1, c);
          return q;
        },
        /* loose hay, round about a spot */
        hay(x, y, a, b, n, s = 1) {
          for (let i = 0; i < n * (q.big ? 1 : 0.45); i++) {
            const t = rnd(i, s, 5) * PI * 2,
              d = Math.sqrt(rnd(i, s, 6)),
              u = X(x + cos(t) * a * d),
              v = Y(y + sin(t) * b * d),
              m = max(2, 9 * k),
              e = (rnd(i, s, 7) - 0.5) * m;
            p.line(u - m / 2, v - e / 2, u + m / 2, v + e / 2, HAY[1 + ((rnd(i, s, 8) * 3) | 0)]);
          }
          return q;
        }
      };
    return q;
  };
  const CARD = ['#8e5a30', '#b57a45', '#c98f52', '#d9a463', '#e8bd80'],
    SOIL = ['#3a2418', '#5b3a22', '#7a4f2e', '#96683f', '#b08457'],
    GREEN = ['#1f4d33', '#2d6b45', '#3f8a59', '#5fa75a', '#8ccb5d'];

  /* a cardboard box with a rabbit in it. eaten: how much of the front is left, 1 is all of it */
  const carton = (c, a, b, ink, eaten = 1, band) => ({
    up: 9,
    back: q => {
      q.r(-39, -36, 78, 34, c[0]);
      if (eaten > 0.7) q.quad([-39, -36], [-50, -42], [-50, -22], [-39, -24], c[3]);
      if (eaten === 1) q.quad([39, -36], [50, -42], [50, -22], [39, -24], c[1]);
    },
    front: q => {
      const w = 80 * eaten;
      q.r(-40, -25, w, 27, c[2]).r(-40, -25, w, 2, c[4]).r(-40, -1, w, 3, c[1]).r(-40, -25, 2, 27, c[3]);
      if (band) q.r(-40, -6, w, 4, band);
      q.w(-34, b ? -21 : -16, a, ink);
      if (b) q.w(-34, -11, b, ink);
      if (eaten < 1) for (let i = 0; i < 4; i++) q.cut(-40 + w + (i % 2) * 2, -23 + i * 8, 4.6, 5);
    }
  });
  const check = (q, x, y, w, h, a, b, c) => {
    q.quad([x + 8, y], [x + w - 8, y], [x + w, y + h], [x, y + h], a);
    for (let i = 1; i < 5; i++) {
      const u = i / 5;
      q.l(x + 8 + (w - 16) * u, y, x + w * u, y + h, i % 2 ? b : c, 2);
    }
    for (let i = 1; i < 3; i++) q.l(x + 6, y + (h * i) / 3, x + w - 6, y + (h * i) / 3, i % 2 ? c : b, 1);
  };
  const pail = (q, x, y, c = ['#7c8798', '#a7b2c2', '#d3dbe6']) => {
    q.quad([x - 13, y - 25], [x + 13, y - 25], [x + 10, y], [x - 10, y], c[1]);
    q.quad([x - 13, y - 25], [x - 7, y - 25], [x - 6, y], [x - 10, y], c[2]);
    q.quad([x + 7, y - 25], [x + 13, y - 25], [x + 10, y], [x + 6, y], c[0]);
    q.o(x, y - 25, 13, 3.6, c[0]).o(x, y - 24.4, 10.6, 2.4, '#2b2633');
    q.l(x - 12, y - 26, x - 8, y - 36, c[0])
      .l(x - 8, y - 36, x + 8, y - 36, c[0])
      .l(x + 8, y - 36, x + 12, y - 26, c[0]);
  };
  const wcan = (q, x, y) => {
    const c = ['#2f6a94', '#4a90bd', '#79b9dc'];
    q.l(x + 11, y - 8, x + 27, y - 24, c[0], 3).o(x + 28, y - 25, 4, 3, c[2]);
    q.r(x - 12, y - 24, 24, 24, c[1])
      .r(x - 12, y - 24, 4, 24, c[2])
      .r(x + 8, y - 24, 4, 24, c[0]);
    q.o(x, y - 24, 12, 3.4, c[0]).o(x, y, 12, 2.6, c[0]);
    q.l(x - 10, y - 25, x - 6, y - 35, c[0], 2)
      .l(x - 6, y - 35, x + 6, y - 35, c[0], 2)
      .l(x + 6, y - 35, x + 9, y - 25, c[0], 2);
    q.l(x - 13, y - 20, x - 20, y - 14, c[0], 2).l(x - 20, y - 14, x - 13, y - 5, c[0], 2);
  };
  const hill = (q, a, b, y = 2) => {
    q.o(0, y - b * 0.42, a, b, HAY[0])
      .o(0, y - b * 0.52, a * 0.92, b * 0.86, HAY[1])
      .o(-a * 0.12, y - b * 0.62, a * 0.7, b * 0.66, HAY[2]);
    q.hay(0, y - b * 0.42, a * 0.95, b * 0.9, 90, a | 0);
  };
  const mug = (q, x, y) => {
    q.r(x - 7, y - 13, 14, 13, '#ee4630')
      .r(x - 7, y - 13, 3, 13, '#ff8a6e')
      .r(x + 4, y - 13, 3, 13, '#a93325');
    q.o(x, y - 13, 7, 2.4, '#7a4326');
    q.r(x + 7, y - 10, 4, 2, '#a93325')
      .r(x + 10, y - 9, 2, 5, '#a93325')
      .r(x + 7, y - 4, 4, 2, '#a93325');
  };
  const leaf = (q, x, y, s = 1, c = GREEN) => {
    q.l(x, y, x + 3 * s, y - 13 * s, c[1], 2);
    for (const [a, b, r] of [
      [-4, -12, 4.4],
      [4, -16, 5],
      [9, -11, 4],
      [2, -8, 3.6]
    ])
      q.o(x + a * s, y + b * s, r * s, r * 0.8 * s, c[3]).o(
        x + (a - 1) * s,
        y + (b - 1) * s,
        r * 0.5 * s,
        r * 0.4 * s,
        c[4]
      );
  };

  /* up: how high they sit. x: how far along they move. over: 1 when there is no rabbit to be seen, only what the thing shows.
     pose: how they sit in it, whatever else they were doing */
  const THINGS = {
    /* ---------- in the rabbits' runs ---------- */
    box0: carton(CARD, 'CHEESE', 'AND ON', '#a93325', 0.82),
    box1: {
      x: 12,
      up: 2,
      front: q => {
        q.r(-52, -19, 42, 21, CARD[2]).r(-52, -19, 42, 2, CARD[4]).r(-52, -1, 42, 3, CARD[1]);
        q.w(-49, -13, 'CHEESE', '#a93325');
        for (let i = 0; i < 4; i++) q.cut(-10 + (i % 2) * 2, -18 + i * 7, 4, 4.6);
        for (let i = 0; i < 4; i++) q.cut(-46 + i * 9, -20, 3.6, 2.6);
      }
    },
    box2: carton(['#a9a3a8', '#cfcad0', '#e9e4ee', '#f4f1f6', '#ffffff'], 'PRINTER', 'PAPER', '#2f6a94', 1),
    box3: carton(['#b8860b', '#d9a41a', '#ffd400', '#ffe04d', '#fff2a0'], 'BANANAS', '', '#2f6a94', 1, '#2f6a94'),
    blanket: { up: 3, back: q => check(q, -56, -9, 112, 15, '#c4453a', '#ffd9a0', '#7d211c') },
    blanket2: {
      up: 6,
      back: q => {
        check(q, -62, -7, 124, 15, '#4a90bd', '#d8eef7', '#2f6a94');
        check(q, -48, -12, 94, 13, '#c4453a', '#ffd9a0', '#7d211c');
      }
    },
    post: {
      x: -3,
      front: q => {
        q.quad([30, -66], [40, -66], [50, 4], [40, 4], WOOD[2]).quad([30, -66], [33, -66], [43, 4], [40, 4], WOOD[4]);
        q.quad([28, -70], [42, -70], [42, -65], [28, -65], WOOD[3]);
        q.o(47, 4, 11, 3, GREEN[2]);
      }
    },
    post2: {
      x: -20,
      back: q => {
        q.r(58, -66, 10, 70, WOOD[2]).r(58, -66, 3, 70, WOOD[4]).r(66, -66, 2, 70, WOOD[1]).r(56, -70, 14, 5, WOOD[3]);
        q.o(63, 4, 11, 3, GREEN[2]);
      }
    },
    nest: {
      up: 6,
      back: q => q.o(0, -6, 52, 15, HAY[0]).o(0, -8, 48, 13, HAY[1]).hay(0, -8, 48, 12, 60, 3),
      front: q => {
        q.o(0, 2, 52, 9, HAY[0]).o(0, 0, 50, 8, HAY[1]).hay(0, 0, 48, 7, 70, 4);
        for (let i = 0; i < 9; i++) q.o(-38 + i * 9.4, -5 + (i % 3) * 3, 4, 2.6, i % 2 ? '#fffaf0' : '#e9e0d2');
        q.quad([26, -5], [40, -9], [42, -3], [28, 1], '#f0962c').quad(
          [29, -4],
          [36, -6],
          [36.6, -4],
          [29.6, -2],
          '#fff6df'
        );
      }
    },
    barrow: {
      up: 20,
      x: -4,
      back: q => {
        q.quad([-44, -34], [34, -34], [26, -12], [-32, -12], GREEN[0]);
        q.l(-46, -31, -74, -36, WOOD[2], 3);
      },
      front: q => {
        q.o(36, -8, 11, 11, '#2b2633').o(36, -8, 6, 6, '#a9a3a8').o(36, -8, 2, 2, '#2b2633');
        q.l(24, -10, 36, -8, WOOD[1], 2);
        q.quad([-46, -30], [36, -30], [24, -8], [-32, -8], GREEN[2]);
        q.quad([-46, -30], [36, -30], [35, -27], [-44, -27], GREEN[4]);
        q.quad([-34, -12], [27, -12], [24, -8], [-32, -8], GREEN[1]);
        q.l(-44, -28, -76, -33, WOOD[4], 3).r(-80, -36, 9, 4, '#2b2633');
        q.l(-24, -8, -28, 3, '#3b3547', 3).l(-8, -8, -8, 3, '#3b3547', 3);
      }
    },
    hole1: {
      x: -16,
      back: q => {
        q.soft(
          [
            [66, -5, 14, 8],
            [58, 0, 9, 5]
          ],
          SOIL,
          { fur: 1.6, seed: 4 }
        );
        q.o(32, 1, 19, 5.6, SOIL[2]).o(32, 2, 16, 4.2, SOIL[0]).o(32, 3, 13, 3, '#1b1420');
      }
    },
    hole2: {
      up: -13,
      back: q => q.o(0, -6, 48, 11, SOIL[1]).o(0, -4, 44, 9, '#1b1420'),
      front: q =>
        q.soft(
          [
            [-32, 1, 19, 8],
            [30, 1, 21, 9],
            [0, 4, 30, 6],
            [58, -3, 15, 9]
          ],
          SOIL,
          { fur: 1.8, seed: 9 }
        )
    },
    holesign: {
      up: -13,
      back: q => {
        q.o(0, -6, 48, 11, SOIL[1]).o(0, -4, 44, 9, '#1b1420');
        q.r(-66, -26, 4, 30, WOOD[2]).r(-84, -54, 42, 30, '#ee4630').r(-81, -51, 36, 24, '#fffaf0');
        q.w(-73, -49, 'ROAD', '#2b2633').w(-77, -39, 'WORKS', '#2b2633');
      },
      front: q =>
        q.soft(
          [
            [-32, 1, 19, 8],
            [30, 1, 21, 9],
            [0, 4, 30, 6],
            [58, -3, 15, 9]
          ],
          SOIL,
          { fur: 1.8, seed: 9 }
        )
    },
    /* first only a pair of eyes, then the ears as well, then most of a face */
    hay1: {
      over: 1,
      front: q => {
        hill(q, 52, 27, 6);
        q.o(2, -11, 19, 7, '#4a2e16').o(2, -10, 17, 5.6, '#1b1420');
        for (const x of [-7, 10])
          q.o(x, -10, 4, 4, '#6b3a1e')
            .o(x, -10, 2.4, 3, '#17131d')
            .r(x - 2, -13, 2, 2, '#ffffff');
        q.hay(2, -17, 20, 3, 14, 12);
      }
    },
    hay2: { pose: 'front', up: -15, front: q => hill(q, 52, 24, 6) },
    hay3: { pose: 'front', up: -7, front: q => hill(q, 50, 18, 7) },
    can: { x: -10, front: q => wcan(q, 36, 3) },
    can2: { x: -14, back: q => wcan(q, 58, -4) },
    chair: {
      x: 12,
      back: q => {
        const c = WOOD;
        q.r(-78, -58, 4, 60, c[2]).r(-56, -58, 4, 60, c[1]).r(-78, -56, 26, 6, c[4]).r(-78, -44, 26, 5, c[3]);
        q.quad([-78, -28], [-52, -28], [-44, -20], [-72, -20], '#ee4630').r(-72, -20, 28, 3, '#a93325');
        q.r(-71, -18, 4, 22, c[3]).r(-49, -18, 4, 22, c[2]);
      }
    },
    latch: {
      x: -14,
      back: q => {
        q.r(44, -76, 6, 80, WOOD[3])
          .r(44, -76, 2, 80, WOOD[4])
          .r(52, -72, 34, 74, WOOD[1])
          .r(56, -68, 26, 66, '#8aa07c');
        for (let i = 0; i < 6; i++) q.l(56 + i * 5, -68, 56 + i * 5, -2, '#5c6f55');
        for (let i = 0; i < 12; i++) q.l(56, -66 + i * 5.6, 81, -66 + i * 5.6, '#5c6f55');
        for (const y of [-58, -26])
          q.r(42, y, 20, 5, '#7c8798')
            .r(42, y, 20, 2, '#d3dbe6')
            .r(50, y - 4, 3, 5, '#d3dbe6');
      }
    },
    mess: {
      back: q => {
        q.hay(-30, -12, 52, 9, 40, 2).hay(48, -6, 30, 8, 24, 3);
        q.o(-66, -12, 15, 13, WOOD[1])
          .o(-66, -11, 10, 9, '#1b1420')
          .quad([-66, -25], [-46, -27], [-46, 1], [-66, 1], WOOD[2])
          .o(-66, -12, 14, 12.6, WOOD[2])
          .o(-66, -11, 10, 9, '#1b1420');
        q.quad([50, -16], [84, -24], [88, -14], [54, -4], '#79b9dc').quad(
          [53, -13],
          [81, -20],
          [84, -14],
          [56, -8],
          '#2f6a94'
        );
      },
      front: q => {
        q.o(38, 3, 12, 4, '#a93325').o(38, 0, 11, 5, '#ee4630').o(36, -2, 6, 2, '#ff8a6e');
        q.hay(0, 3, 60, 3, 22, 7);
      }
    },
    bucket: { x: -14, front: q => pail(q, 40, 4) },
    /* head first, with two back feet showing */
    bucket2: {
      over: 1,
      front: (q, coat) => {
        const f = R[(coat && coat.feet) || 'fawn'] || R.fawn;
        for (const s of [-1, 1])
          q.soft([[s * 9, -35, 7, 9, s * 0.3]], f, { depth: 4 }).soft([[s * 20, -44, 13, 4.6, s * -0.35]], f, {
            depth: 3
          });
        q.o(0, -37, 7, 6, '#e9e0d2').o(-1, -39, 5, 4, '#fffaf0');
        q.hay(0, -28, 20, 5, 30, 5);
        q.quad([-20, -30], [20, -30], [15, 4], [-15, 4], '#a7b2c2')
          .quad([-20, -30], [-11, -30], [-9, 4], [-15, 4], '#d3dbe6')
          .quad([12, -30], [20, -30], [15, 4], [9, 4], '#7c8798');
        q.r(-20, -31, 40, 3, '#7c8798').hay(0, 4, 38, 4, 30, 6);
      }
    },

    /* ---------- with Ivy ---------- */
    letter: {
      up: 2,
      back: q => {
        q.quad([-38, -8], [40, -8], [50, 5], [-46, 5], '#fffaf0')
          .l(-38, -8, 2, 0, '#cbb88f')
          .l(40, -8, 2, 0, '#cbb88f');
        q.r(34, -6, 7, 6, '#ee4630');
      }
    },
    parcel: {
      x: -12,
      front: q => {
        q.r(22, -28, 38, 32, CARD[2]).r(22, -28, 38, 5, CARD[4]).r(22, -28, 3, 32, CARD[3]).r(56, -28, 4, 32, CARD[1]);
        q.r(39, -28, 3, 32, '#fff6df')
          .r(22, -14, 38, 3, '#fff6df')
          .o(37, -29, 4, 3, '#fff6df')
          .o(44, -29, 4, 3, '#fff6df');
      }
    },
    book: {
      x: -10,
      front: q => {
        q.quad([18, -8], [40, -5], [40, 5], [16, 2], '#fffaf0').quad([40, -5], [62, -8], [64, 2], [40, 5], '#efe6d2');
        q.o(28, -2, 5, 3, GREEN[3])
          .o(51, -2, 5, 3, '#f0962c')
          .l(40, -5, 40, 5, '#cbb88f')
          .l(22, 1, 34, 2, '#cbb88f')
          .l(46, 2, 58, 1, '#cbb88f');
        q.cut(17, 3, 4, 3);
      }
    },
    photo: {
      x: -8,
      front: q => {
        q.quad([24, -24], [48, -27], [50, 1], [26, 4], '#fffaf0').quad(
          [27, -21],
          [46, -23],
          [47, -7],
          [28, -5],
          '#8fd6f5'
        );
        q.o(37, -11, 6, 5, '#b8743a').o(37, -17, 6, 3, '#ee4630').o(37, -21, 2, 2, '#fffaf0');
      }
    },
    soil: {
      up: -9,
      back: q => q.o(0, -4, 48, 10, SOIL[1]).o(0, -3, 44, 8, '#1b1420'),
      front: q =>
        q.soft(
          [
            [-32, 2, 19, 7],
            [30, 2, 21, 8],
            [0, 5, 30, 5]
          ],
          SOIL,
          { fur: 1.8, seed: 9 }
        )
    },
    herb: { x: -8, front: q => (leaf(q, 34, 3, 1.1), leaf(q, 48, 4, 0.9)) },
    slug: {
      x: -12,
      front: q => {
        q.o(46, 0, 20, 7, GREEN[2]).o(44, -2, 16, 5, GREEN[4]).l(28, 1, 62, -1, GREEN[3]);
        q.o(46, -6, 9, 3.4, '#6b4a3a')
          .o(44, -7, 6, 2, '#96683f')
          .l(53, -8, 57, -13, '#6b4a3a')
          .l(55, -7, 61, -11, '#6b4a3a');
      }
    },
    seeds: {
      x: -8,
      front: q => {
        for (const [x, y] of [
          [26, -1],
          [36, 2],
          [46, -2],
          [55, 2]
        ])
          q.o(x, y, 3, 2, '#2b2633').o(x - 0.6, y - 0.6, 1.2, 0.8, '#fff6df');
        q.quad([62, -20], [78, -22], [80, 1], [64, 3], '#fff6df')
          .o(71, -11, 4.6, 4.6, '#ffd400')
          .l(71, -7, 71, 0, GREEN[2]);
      }
    },
    cake: {
      x: -10,
      front: q => {
        q.o(44, 2, 21, 5, '#cbd2de').o(44, 0, 19, 4, '#f7f9fc');
        q.r(30, -14, 28, 14, '#2b2633').o(44, -14, 14, 4, '#4b4555').r(30, -6, 28, 3, '#6b3a1e');
        q.l(38, -20, 36, -30, '#a9a3a8').l(48, -20, 51, -32, '#a9a3a8');
      }
    },
    apron: {
      up: 2,
      back: q => {
        q.quad([-36, -9], [36, -9], [48, 6], [-48, 6], '#fffaf0');
        for (let i = -2; i < 3; i++) q.l(i * 14, -9, i * 18, 6, '#ee4630', 2);
        q.l(-36, -7, -62, 0, '#a93325', 2).l(36, -7, 64, -2, '#a93325', 2);
      }
    },
    wool: {
      up: 3,
      back: q => {
        q.quad([-34, -8], [30, -8], [38, 5], [-42, 5], '#d9669a');
        for (let i = 0; i < 6; i++) q.l(-36 + i * 12, -6, -38 + i * 13, 4, '#ff8fb0', 2);
      },
      front: q => {
        q.o(50, -6, 11, 10.6, '#b0457a')
          .o(49, -8, 8, 7.6, '#ff8fb0')
          .l(42, -9, 57, -4, '#b0457a')
          .l(44, -14, 56, -9, '#b0457a')
          .l(40, 2, 32, 4, '#ff8fb0');
        q.l(40, -20, 56, -2, '#cbd2de', 2).o(39, -21, 2.4, 2.4, '#ee4630');
      }
    },
    brush: {
      front: q =>
        q
          .l(16, -22, 58, -26, WOOD[4], 3)
          .r(54, -28, 7, 5, '#a7b2c2')
          .quad([61, -29], [71, -28], [73, -23], [61, -22], '#4a90bd')
    },
    coat: {
      up: 3,
      back: q => {
        q.quad([-44, -10], [30, -10], [40, 6], [-52, 6], '#2f6a94').quad(
          [28, -9],
          [62, -3],
          [62, 5],
          [34, 3],
          '#4a90bd'
        );
        q.quad([-44, -10], [-30, -10], [-32, 6], [-52, 6], '#4a90bd').l(-6, -10, -6, 6, '#1f4d6e', 2);
        for (let i = 0; i < 3; i++) q.o(-1, -6 + i * 5, 2, 1.6, '#ffd400');
      }
    },
    rug: { x: 34, up: 3, back: q => check(q, -84, -11, 130, 18, '#5fa75a', '#d8f0c0', '#2d6b45') },
    carrier: {
      up: 6,
      back: q => q.r(-46, -56, 92, 58, '#1b1420'),
      front: q => {
        q.r(-50, -62, 100, 8, '#79b9dc')
          .r(-50, -62, 10, 66, '#4a90bd')
          .r(40, -62, 10, 66, '#2f6a94')
          .r(-50, -8, 100, 12, '#4a90bd')
          .r(-50, 0, 100, 4, '#2f6a94');
        q.r(-14, -72, 28, 4, '#2f6a94').r(-14, -72, 4, 10, '#2f6a94').r(10, -72, 4, 10, '#2f6a94');
      }
    },
    mug: { x: -8, front: q => (mug(q, 38, 3), q.l(35, -16, 33, -24, '#fff6df').l(40, -17, 42, -26, '#fff6df')) },
    spoon: {
      x: -6,
      front: q => q.o(32, 1, 6, 3.6, '#d8dde6').o(31, 0, 3, 1.6, '#f7f9fc').l(38, 1, 58, -3, '#b9c2cf', 2)
    },
    box: {
      up: 13,
      back: q => {
        q.r(-34, -13, 68, 15, '#2b2633').r(-34, -13, 68, 3, '#4b4555');
        for (let i = 0; i < 4; i++) q.r(-26 + i * 9, -6, 4, 3, i === 2 ? '#ee4630' : '#5fa75a');
        q.l(30, -13, 34, -34, '#4b4555', 2).l(-30, -13, -34, -34, '#4b4555', 2);
      }
    },
    papers: {
      up: 9,
      back: q => {
        for (let i = 0; i < 4; i++)
          q.quad(
            [-36 + (i % 2) * 4, -8 - i * 1.4],
            [34 + (i % 2) * 5, -9 - i * 1.2],
            [44 - i * 2, 4 - i * 2.6],
            [-46 + i * 3, 4 - i * 2.6],
            i % 2 ? '#fffaf0' : '#e9e0cc'
          );
        q.l(-30, -1, 20, -2, '#8fa6c0').l(-30, 2, 8, 2, '#8fa6c0');
      }
    },
    bale: {
      up: 30,
      back: q => {
        q.r(-46, -31, 92, 34, HAY[1]).r(-46, -31, 92, 8, HAY[2]).r(-46, -2, 92, 5, HAY[0]).hay(0, -14, 46, 15, 110, 8);
        q.r(-22, -31, 3, 34, '#ee4630').r(18, -31, 3, 34, '#ee4630');
      }
    },
    bowl: {
      x: -10,
      front: q => q.o(44, 1, 17, 6, '#2f6a94').o(44, -4, 17, 5, '#79b9dc').o(44, -4, 13, 3.4, '#d8eef7')
    },
    broom: {
      back: q => {
        q.l(-80, -14, 30, -6, WOOD[4], 3);
        q.quad([28, -11], [38, -12], [40, 0], [29, -1], '#a93325').quad([38, -14], [62, -18], [66, 6], [40, 2], HAY[1]);
        for (let i = 0; i < 5; i++) q.l(40, -11 + i * 3, 63, -14 + i * 5, HAY[3]);
      }
    },
    hay: { back: q => q.hay(0, -4, 62, 12, 60, 2), front: q => q.hay(0, 3, 56, 4, 26, 9).hay(12, -44, 12, 3, 8, 11) },
    brolly: {
      back: q => {
        q.o(0, -26, 60, 44, '#c4332a');
        q.o(0, -24, 42, 40, '#ffd400').o(0, -22, 20, 37, '#c4332a').cut(0, 8, 74, 12);
        q.o(0, -13, 50, 12, '#7d211c').r(-1, -74, 3, 8, '#2b2633');
      },
      front: q => q.l(46, -10, 66, 4, '#2b2633', 2).l(66, 4, 72, 0, WOOD[2], 3)
    },
    leaves: {
      pose: 'front',
      up: -9,
      front: q => {
        const c = ['#a9542a', '#d9822b', '#f0b429', '#c4453a', '#8a4326', '#e8a13a'];
        for (let i = 0; i < (q.big ? 170 : 90); i++) {
          const t = rnd(i, 1, 91) * PI,
            d = Math.sqrt(rnd(i, 2, 91));
          q.o(cos(t) * 54 * d, 6 - sin(t) * 26 * d, 5, 3.4, c[i % 6]);
        }
      }
    }
  };
  LL.PROPS = THINGS;
  /* the picture of one half, at size k. half: 'back' or 'front' */
  LL.propPic = (n, half, k, coat) => {
    const t = THINGS[n];
    if (!t || !t[half]) return null;
    const p = new Px(ceil(W * k), ceil(H * k));
    t[half](pen(p, k), coat);
    return p.outline(INK);
  };
  /* where its bottom is, measured up from the bottom of the picture */
  LL.propFoot = k => round(FOOT * k);
  void sin;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
