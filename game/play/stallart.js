/* The Lucky Lop: the pictures for the stall by the gate. The odds and ends people leave, what's on the table, the honesty box,
   the table in the yard, and the view from behind it. gatestall.js puts them on the screen, and the rules are in js/gatestall.js */
(LL => {
  const { Px, rnd, INK } = LL,
    D = globalThis.LD,
    W = LL.World,
    { abs, max, min, round, floor, sin, cos, PI } = Math;
  const A = (LL.stallArt = {});

  /* dark to light, for anything round */
  const TIN = ['#5f6b80', '#8c97aa', '#b9c4d2', '#dfe6ee', '#ffffff'],
    CHINA = ['#a9b3c6', '#ccd5e2', '#e9eef5', '#fbfdff', '#ffffff'],
    BRASS = ['#7a5212', '#b07d1e', '#e0ab35', '#ffd45c', '#fff0a8'],
    OAK = ['#4a2f20', '#7a4a2a', '#a9713c', '#cf9555', '#ecc07e'],
    GLASS = ['#6fa3bd', '#9cc8dc', '#c5e4f0', '#e2f4fa', '#ffffff'],
    { blue: BLUE, red: RED, green: GREEN, yellow: YELLOW, purple: PURPLE, cream: CREAM } = D.TOP;

  const mk = (w, h, f) => () => {
    const p = new Px(w, h);
    f(p);
    return p.outline(INK);
  };
  /* a slab with a lit top and a dark right side */
  const slab = (p, x, y, w, h, c) => {
    p.rect(x, y, w, h, c[2]);
    p.rect(x, y, w, 2, c[4]);
    p.rect(x, y + 2, 2, h - 2, c[3]);
    p.rect(x + w - 3, y + 2, 3, h - 2, c[1]);
    p.rect(x, y + h - 2, w, 2, c[1]);
  };
  /* wide: how far out the edge is at each height, joined up with straight lines */
  const turned = (p, cx, y0, prof, c) => {
    for (let i = 1; i < prof.length; i++) {
      const [ya, a] = prof[i - 1],
        [yb, b] = prof[i];
      for (let y = ya; y < yb; y++) {
        const r = a + ((b - a) * (y - ya)) / (yb - ya),
          l = round(cx - r),
          n = round(r * 2);
        for (let j = 0; j < n; j++) {
          const u = j / max(1, n - 1);
          p.set(l + j, y0 + y, c[u < 0.12 ? 2 : u < 0.3 ? 4 : u < 0.55 ? 3 : u < 0.8 ? 2 : u < 0.94 ? 1 : 0]);
        }
      }
    }
  };

  /* ---------- the odds and ends ---------- */
  const ODD = {
    goose: mk(57, 66, p => {
      /* the flex, round the back */
      p.line(9, 62, 2, 58, '#5a3d31');
      p.line(2, 58, 3, 50, '#5a3d31');
      p.rect(20, 58, 3, 5, '#d9702a');
      p.rect(28, 58, 3, 5, '#d9702a');
      p.rect(17, 62, 8, 2, '#f08a3a');
      p.rect(26, 62, 8, 2, '#f08a3a');
      p.soft(
        [
          [22, 48, 16, 10, 0.06],
          [8, 45, 6, 4, -0.5]
        ],
        CHINA,
        { depth: 8, k: 5 }
      );
      p.part(
        q =>
          q.soft(
            [
              [33, 38, 5, 14, 0.12],
              [35, 27, 5.4, 5]
            ],
            CHINA,
            { depth: 5, k: 4 }
          ),
        INK,
        0.12
      );
      p.part(q => q.soft([[18, 48, 10, 6, 0.2]], CHINA, { depth: 5 }), INK, 0.3);
      for (let i = 0; i < 3; i++) p.line(12 + i * 4, 50 + i, 20 + i * 3, 52 + i, '#b9c4d2');
      p.rect(40, 27, 7, 3, '#f08a3a');
      p.rect(40, 27, 7, 1, '#ffb066');
      p.rect(40, 29, 6, 1, '#c9601d');
      p.rect(37, 25, 2, 2, INK);
      /* the shade, and the light coming out of the bottom of it */
      for (let j = 0; j < 19; j++) {
        const r = 9 + j * 0.5;
        for (let i = -r; i <= r; i++) {
          const u = (i + r) / (2 * r);
          p.set(35 + i, 3 + j, u < 0.16 ? '#e0a24a' : u < 0.5 ? '#ffe9b8' : u < 0.8 ? '#ffd98a' : '#e0a24a');
        }
      }
      p.rect(26, 3, 19, 1, '#c98d3a');
      p.rect(17, 21, 37, 1, '#c98d3a');
      for (let i = 0; i < 9; i++) p.rect(18 + i * 4, 22, 2, 2, '#fff2a0');
    }),
    kettle: mk(66, 60, p => {
      /* what's haunting it */
      p.soft(
        [
          [55, 11, 7.6, 8],
          [51, 21, 5, 4],
          [46, 27, 3, 3]
        ],
        ['#9cc8dc', '#c5e4f0', '#e2f4fa', '#f6fcff', '#ffffff'],
        { depth: 5, k: 5 }
      );
      p.rect(51, 8, 2, 4, '#3f5a70');
      p.rect(57, 8, 2, 4, '#3f5a70');
      p.oval(55.5, 15.5, 2, 1.8, '#3f5a70');
      p.soft([[24, 44, 19, 14]], TIN, { depth: 11 });
      p.rect(8, 54, 32, 4, TIN[1]);
      p.rect(8, 57, 32, 1, TIN[0]);
      /* the spout */
      for (let i = 0; i < 12; i++) p.rect(37 + i * 0.75, 44 - i * 1.5, 7 - i * 0.3, 2.4, TIN[i % 5 ? 2 : 3]);
      for (let i = 0; i < 12; i++) p.set(37 + i * 0.75, 44 - i * 1.5, TIN[4]);
      p.rect(44, 25, 6, 2, TIN[1]);
      p.oval(24, 32, 12, 3.4, TIN[1]);
      p.oval(24, 31, 11, 2.8, TIN[3]);
      p.soft([[24, 27, 2.8, 2.8]], RED, { depth: 2 });
      /* the handle, over the top */
      for (let a = 0; a <= 24; a++) {
        const t = PI + (a / 24) * PI;
        p.rect(24 + cos(t) * 16, 33 + sin(t) * 22, 3, 3, a < 9 ? '#5a4a52' : '#3a2f38');
      }
      p.rect(17, 11, 15, 4, '#7a4a2a');
      p.rect(17, 11, 15, 1, '#cf9555');
      p.oval(16, 40, 3, 6, '#ffffff', 0.8);
    }),
    photo: mk(48, 58, p => {
      for (let i = 0; i < 14; i++) p.rect(34 + i * 0.5, 40 + i, 4, 2, '#5a3d31');
      slab(p, 3, 3, 38, 50, BRASS);
      p.rect(7, 7, 30, 42, '#fffdf6');
      p.rect(9, 9, 26, 30, '#8a7f74');
      for (let j = 0; j < 30; j++) p.rect(9, 9 + j, 26, 1, ['#a89c8e', '#9a8e82', '#8a7f74'][floor(j / 10)]);
      /* nobody: a very good suit, and nothing where the face goes */
      p.oval(22, 40, 12, 10, '#3a3330');
      p.rect(9, 39, 26, 10, '#fffdf6');
      p.oval(22, 21, 6.6, 8, '#d9d0c2');
      p.oval(20, 18, 4, 5, '#ece4d6');
      p.oval(22, 14.5, 7.4, 4, '#4a403a');
      p.rect(20, 30, 5, 6, '#fffdf6');
      p.rect(21, 31, 3, 7, '#7a2422');
      p.line(12, 45, 16, 41, '#2f3d74');
      for (let i = 0; i < 16; i++) p.set(16 + i, 43 + round(sin(i * 1.3) * 2), '#2f3d74');
      p.line(18, 47, 33, 45, '#2f3d74');
    }),
    teapot: mk(60, 46, p => {
      p.oval(30, 42, 17, 2.6, BLUE[0]);
      /* the handle's on the left, as you'd hope */
      for (let a = 0; a <= 22; a++) {
        const t = PI * 0.52 + (a / 22) * PI * 0.96;
        p.rect(14 + cos(t) * 9.5, 26 + sin(t) * 10, 3.6, 3.6, a > 12 ? BLUE[3] : BLUE[1]);
      }
      for (let i = 0; i < 11; i++) p.rect(44 + i * 0.95, 32 - i * 1.5, 7 - i * 0.35, 2.6, BLUE[2]);
      for (let i = 0; i < 11; i++) p.rect(44 + i * 0.95, 32 - i * 1.5, 1, 2, BLUE[4]);
      p.rect(53, 15, 5, 2, BLUE[1]);
      p.soft([[30, 28, 17, 13]], BLUE, { depth: 11 });
      p.oval(30, 16, 9, 2.6, BLUE[1]);
      p.oval(30, 14, 8, 2.6, BLUE[3]);
      p.soft([[30, 9.5, 2.6, 2.6]], YELLOW, { depth: 2 });
      for (const [x, y] of [
        [24, 28],
        [33, 32],
        [38, 25]
      ]) {
        for (const [a, b] of [
          [0, -2.4],
          [2.3, -0.7],
          [1.4, 2],
          [-1.4, 2],
          [-2.3, -0.7]
        ])
          p.oval(x + a, y + b, 1.6, 1.6, '#ffffff');
        p.oval(x, y, 1.2, 1.2, '#ffd400');
      }
      p.oval(20, 22, 2.4, 4, '#e2f4fa', 0.75);
    }),
    soup: mk(64, 52, p => {
      slab(p, 2, 2, 60, 47, BRASS);
      for (const [x, y] of [
        [4, 4],
        [56, 4],
        [4, 43],
        [56, 43]
      ])
        p.oval(x + 2, y + 2, 3, 3, BRASS[4]);
      p.rect(8, 8, 48, 35, BRASS[0]);
      p.rect(9, 9, 46, 33, '#7a3a4a');
      p.rect(9, 9, 46, 20, '#96495a');
      p.rect(9, 30, 46, 12, '#5f7f99');
      p.rect(9, 30, 46, 1, '#8fb0c6');
      p.oval(32, 38, 17, 3, '#3f5a70');
      p.oval(32, 31, 16, 8, '#fff6df');
      p.rect(16, 20, 33, 9, '#96495a');
      p.oval(32, 28, 16, 4.4, '#ffffff');
      p.oval(32, 28.4, 14, 3.4, '#d9702a');
      p.oval(29, 28, 8, 1.8, '#f2a03c');
      for (const [x, y] of [
        [26, 28],
        [34, 29],
        [39, 28],
        [31, 27]
      ])
        p.rect(x, y, 2, 1, '#6cb36a');
      p.line(40, 26, 49, 15, '#dfe6ee');
      p.line(41, 26, 50, 15, '#8c97aa');
      for (const x of [27, 33])
        for (let i = 0; i < 7; i++) p.set(x + round(sin(i * 1.2) * 1.4), 22 - i, '#ffe1d6', 0.8);
      p.rect(48, 39, 5, 1, '#fff2a0');
    }),
    ship: mk(70, 46, p => {
      p.rect(10, 38, 10, 5, OAK[1]);
      p.rect(48, 38, 10, 5, OAK[1]);
      p.rect(8, 41, 52, 3, OAK[2]);
      p.rect(8, 41, 52, 1, OAK[4]);
      p.soft(
        [
          [28, 25, 25, 15],
          [44, 25, 12, 9]
        ],
        GLASS,
        { depth: 6, k: 6 }
      );
      p.oval(28, 26, 21, 11, '#d6eef6');
      p.rect(8, 27, 41, 1, '#4a90bd');
      for (let y = 28; y < 37; y++)
        for (let x = 6; x < 52; x++)
          if (((x - 28) / 21) ** 2 + ((y - 26) / 11) ** 2 < 1) p.set(x, y, (x + y * 2) % 7 < 2 ? '#79b9dc' : '#4a90bd');
      /* the ship */
      for (let i = 0; i < 5; i++) p.rect(17 + i, 26 + i, 24 - i * 2, 1, i ? OAK[1] : OAK[3]);
      p.rect(23, 14, 1, 12, OAK[0]);
      p.rect(32, 13, 1, 13, OAK[0]);
      for (let i = 0; i < 8; i++) {
        p.rect(24, 16 + i, 2 + i * 0.6, 1, '#fffaf0');
        p.rect(33, 15 + i, 2 + i * 0.7, 1, '#fffaf0');
        p.rect(22 - i * 0.5, 17 + i, 1 + i * 0.5, 1, '#e9dcc0');
      }
      p.rect(33, 11, 4, 2, '#ee4630');
      p.oval(14, 17, 5, 2.6, '#ffffff', 0.85);
      p.oval(40, 34, 5, 1.4, '#ffffff', 0.4);
      p.rect(56, 18, 5, 14, '#c5e4f0');
      p.rect(56, 18, 5, 2, '#ffffff');
      p.rect(60, 19, 7, 12, '#c98f4a');
      p.rect(60, 19, 7, 2, '#ecc07e');
      p.rect(63, 24, 2, 2, '#8e5a30');
    }),
    buttons: mk(56, 46, p => {
      /* the lid, leaning on the back of it */
      p.soft([[40, 18, 13, 15, 0.3]], RED, { depth: 4 });
      p.oval(40, 18, 9, 11, RED[2]);
      LL.text(p, 'TEA', 32, 12, '#fff2a0');
      for (let j = 0; j < 18; j++) p.rect(5, 24 + j, 36, 1, j < 2 ? RED[4] : j > 15 ? RED[0] : RED[2]);
      p.rect(5, 24, 4, 18, RED[3]);
      p.rect(35, 24, 6, 18, RED[1]);
      p.oval(23, 42, 18, 3, RED[1]);
      p.rect(5, 31, 36, 5, '#fff2a0');
      p.rect(35, 31, 6, 5, '#d9b13f');
      p.oval(23, 24, 18, 5.4, RED[4]);
      p.oval(23, 24, 16, 4.2, '#4a1a1a');
      const C = ['#4a90bd', '#ffd400', '#6cb36a', '#fffaf0', '#ff8fb0', '#80609a', '#f08a3a'];
      for (let i = 0; i < 17; i++) {
        const x = 9 + (i % 7) * 4.6 + (i > 6 ? 1.6 : 0),
          y = 25 - floor(i / 7) * 3 + rnd(i, 1, 90) * 2,
          c = C[i % 7];
        p.oval(x, y, 3.2, 2.6, INK, 0.5);
        p.oval(x, y - 0.6, 2.8, 2.2, c);
        p.rect(x - 1, y - 1, 1, 1, INK);
        p.rect(x + 1, y - 1, 1, 1, INK);
      }
      p.oval(50, 42, 4, 2.2, '#4a90bd');
      p.rect(49, 41, 1, 1, INK);
      p.rect(51, 41, 1, 1, INK);
    }),
    gnome: mk(66, 42, p => {
      p.oval(33, 38, 29, 3, '#5f8f4a');
      for (let i = 0; i < 16; i++)
        p.rect(6 + rnd(i, 1, 91) * 54, 35 + rnd(i, 2, 91) * 3, 1, 3, i % 2 ? '#8ccb5d' : '#43855a');
      /* boots, legs, middle, all lying down */
      p.soft([[59, 28, 3.4, 6]], ['#3a2620', '#5a3d31', '#7a5a48', '#96745c', '#b8947a'], { depth: 3 });
      p.soft([[53, 31, 5, 4.4]], ['#3a2620', '#5a3d31', '#7a5a48', '#96745c', '#b8947a'], { depth: 3 });
      p.soft([[38, 29, 14, 8]], BLUE, { depth: 7 });
      p.rect(38, 22, 3, 15, '#3a2620');
      p.rect(37, 27, 5, 5, '#ffd400');
      p.rect(38, 28, 3, 3, '#3a2620');
      p.soft([[23, 25, 6, 6.6]], D.SKIN.e, { depth: 5 });
      p.soft(
        [
          [27, 30, 8, 5.6, 0.2],
          [33, 32, 5, 3]
        ],
        ['#aeb4c4', '#d5d9e2', '#eef0f5', '#ffffff', '#ffffff'],
        { depth: 4 }
      );
      p.soft([[24, 25.5, 2, 1.8]], D.SKIN.a, { depth: 2 });
      p.line(20, 23, 22, 24, INK);
      p.line(26, 22, 28, 23, INK);
      /* the hat, all the way down to the grass */
      for (let i = 0; i < 17; i++) {
        const r = 8.4 * (1 - i / 17) + 1;
        p.rect(18 - i, 24 - r + i * 0.55, 1, r * 2, i % 6 === 5 ? RED[1] : RED[2]);
        p.rect(18 - i, 24 - r + i * 0.55, 1, 2, RED[4]);
        p.rect(18 - i, 24 + r - 2 + i * 0.55, 1, 2, RED[1]);
      }
      p.soft([[42, 24, 4, 2.6]], D.SKIN.e, { depth: 2 });
      LL.text(p, 'z', 30, 8, '#ffffff');
      LL.text(p, 'z', 37, 2, '#ffffff');
    }),
    clock: mk(56, 56, p => {
      p.rect(6, 48, 44, 5, OAK[1]);
      p.rect(6, 48, 44, 1, OAK[4]);
      p.soft(
        [
          [28, 26, 20, 21],
          [28, 40, 19, 9]
        ],
        OAK,
        { depth: 7, k: 5 }
      );
      p.rect(10, 44, 36, 4, OAK[2]);
      p.rect(10, 44, 36, 1, OAK[4]);
      p.oval(28, 26, 15, 15, BRASS[1]);
      p.oval(28, 26, 14, 14, BRASS[3]);
      p.oval(28, 26, 12.4, 12.4, '#fffaf0');
      p.oval(24, 22, 6, 5, '#ffffff');
      /* the numbers go round the other way */
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * PI * 2 - PI / 2;
        p.rect(28 + cos(a) * 10.4 - 0.5, 26 + sin(a) * 10.4 - 0.5, i % 3 ? 1 : 2, i % 3 ? 1 : 2, INK);
      }
      p.line(28, 26, 20, 20, INK);
      p.line(28, 27, 20, 21, INK);
      p.line(28, 26, 29, 17, '#a93325');
      p.oval(28, 26, 1.8, 1.8, '#a93325');
      /* and an arrow, for anybody who doesn't believe it */
      for (let i = 0; i < 9; i++) {
        const a = -PI * 0.16 + (i / 9) * PI * 0.5;
        p.set(28 + cos(a) * 6.4, 26 + sin(a) * 6.4, '#4a90bd');
      }
      p.rect(33, 21, 3, 1, '#4a90bd');
      p.rect(33, 21, 1, 3, '#4a90bd');
    }),
    toast: mk(52, 48, p => {
      const crust = ['#7a4a1e', '#9a6630', '#b9803c', '#d39a50', '#e8b56c'],
        bread = ['#d9a95a', '#e9bf74', '#f5d690', '#fde7b0', '#fff3cf'];
      p.soft(
        [
          [14, 13, 10, 9],
          [38, 13, 10, 9],
          [26, 28, 18, 17],
          [26, 14, 12, 8]
        ],
        crust,
        { depth: 9, k: 7 }
      );
      p.soft(
        [
          [15, 14, 7.4, 6.4],
          [37, 14, 7.4, 6.4],
          [26, 28, 14.4, 13.6],
          [26, 15, 10, 6]
        ],
        bread,
        { depth: 6, k: 6 }
      );
      for (let i = 0; i < 26; i++)
        p.set(13 + rnd(i, 1, 92) * 26, 12 + rnd(i, 2, 92) * 28, i % 3 ? '#d9a95a' : '#c98f4a');
      p.part(q => q.soft([[25, 24, 7, 5, -0.15]], YELLOW, { depth: 3 }), INK, 0.3);
      p.rect(20, 21, 8, 1, '#ffffff');
      /* stitches round the outside */
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * PI * 2;
        p.rect(26 + cos(a) * 16, 27 + sin(a) * 15, 1, 1, '#b9803c', 0.8);
      }
      p.oval(18, 33, 1.4, 1.6, INK);
      p.oval(33, 33, 1.4, 1.6, INK);
      p.line(23, 37, 25, 38, INK);
      p.line(25, 38, 28, 37, INK);
    }),
    trumpet: mk(72, 42, p => {
      for (const [y, c] of [
        [15, 3],
        [16, 2],
        [17, 1]
      ])
        p.rect(6, y, 46, 1, BRASS[c]);
      for (const [y, c] of [
        [29, 3],
        [30, 2],
        [31, 1]
      ])
        p.rect(20, y, 28, 1, BRASS[c]);
      for (let a = 0; a <= 16; a++) {
        const t = -PI / 2 + (a / 16) * PI;
        p.rect(47 + cos(t) * 8, 22 + sin(t) * 7, 3, 3, BRASS[a < 8 ? 3 : 1]);
        p.rect(20 - cos(t) * 8, 22 + sin(t) * 7, 3, 3, BRASS[a < 8 ? 3 : 2]);
      }
      /* the bell */
      for (let i = 0; i < 17; i++) {
        const r = 2 + (i / 16) ** 2.2 * 13;
        for (let j = -r; j <= r; j++) {
          const u = (j + r) / (2 * r);
          p.set(50 + i, 16 + j, BRASS[u < 0.2 ? 3 : u < 0.4 ? 4 : u < 0.7 ? 2 : 1]);
        }
      }
      p.oval(67, 16, 2.6, 15, BRASS[3]);
      p.oval(67.6, 16, 1.6, 12.6, BRASS[0]);
      for (let i = 0; i < 3; i++) {
        slab(p, 25 + i * 8, 10, 6, 25, BRASS);
        p.rect(27 + i * 8, 5, 2, 5, TIN[2]);
        p.oval(28 + i * 8, 4.6, 3, 1.8, '#fffaf0');
      }
      p.rect(2, 13, 4, 7, BRASS[2]);
      p.rect(2, 13, 1, 7, BRASS[4]);
      p.rect(35, 35, 1, 2, BRASS[1]);
      p.line(8, 32, 14, 38, '#8c97aa');
      p.oval(8, 32, 2, 2, '#b9c4d2');
    }),
    bell: mk(46, 56, p => {
      slab(p, 5, 3, 36, 50, CREAM);
      /* a cow's idea of a doorbell */
      for (const [x, y, a, b] of [
        [12, 11, 7, 5],
        [34, 24, 7, 9],
        [13, 43, 8, 7],
        [36, 47, 4, 4]
      ])
        p.oval(x, y, a, b, '#4a3530');
      p.rect(5, 3, 36, 2, '#fffaf0');
      for (const [x, y] of [
        [9, 7],
        [37, 7],
        [9, 49],
        [37, 49]
      ]) {
        p.oval(x, y, 2, 2, BRASS[2]);
        p.set(x - 1, y - 1, BRASS[4]);
      }
      p.oval(23, 28, 11.4, 11.4, BRASS[0]);
      p.soft([[23, 27, 10.6, 10.6]], BRASS, { depth: 4 });
      p.oval(23, 27, 6.6, 6.6, '#7a2422');
      p.soft([[23, 26, 5.8, 5.8]], RED, { depth: 4 });
      p.rect(8, 41, 30, 11, '#fffdf6');
      LL.text(p, 'PRESS', round(23 - LL.width('PRESS') / 2), 40, '#a93325');
    }),
    marbles: mk(46, 58, p => {
      p.rect(11, 6, 24, 7, BRASS[2]);
      p.rect(11, 6, 24, 2, BRASS[4]);
      p.rect(30, 6, 5, 7, BRASS[1]);
      for (let i = 0; i < 6; i++) p.rect(12 + i * 4, 9, 1, 3, BRASS[1]);
      p.oval(23, 6, 12, 2.6, BRASS[3]);
      p.rect(13, 13, 20, 4, '#c5e4f0');
      for (let j = 0; j < 37; j++) {
        const r = j < 5 ? 11 + j : j > 33 ? 17 - (j - 33) * 1.4 : 17;
        p.rect(23 - r, 17 + j, r * 2, 1, '#d6eef6');
      }
      const C = [BLUE, RED, GREEN, YELLOW, PURPLE, TIN];
      let n = 0;
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 5 - (j % 2); i++) {
          const x = 10.5 + i * 6.4 + (j % 2) * 3.2,
            y = 48 - j * 5.6,
            c = C[(n++ * 5 + j) % 6];
          p.oval(x, y, 3.5, 3.5, c[0]);
          p.oval(x, y, 3, 3, c[2]);
          p.oval(x + 0.8, y + 0.6, 1.5, 1, c[4]);
          p.set(x - 1.4, y - 1.6, '#ffffff');
        }
      p.rect(8, 20, 2, 26, '#ffffff', 0.8);
      p.rect(11, 20, 1, 14, '#ffffff', 0.5);
      p.rect(37, 22, 2, 28, '#9cc8dc', 0.7);
    }),
    gravel: mk(54, 54, p => {
      slab(p, 4, 4, 42, 45, ['#3d4a52', '#54646e', '#71838e', '#93a5af', '#bccad2']);
      p.rect(46, 6, 4, 43, '#fffaf0');
      for (let i = 0; i < 20; i++) p.rect(46, 7 + i * 2, 4, 1, '#d9cdb4');
      p.rect(4, 49, 45, 2, '#54646e');
      p.rect(4, 4, 6, 45, '#54646e');
      p.rect(9, 4, 1, 45, '#3d4a52');
      p.rect(11, 9, 34, 13, '#fff2a0');
      p.rect(11, 21, 34, 1, '#d9b13f');
      LL.text(p, 'GRAVEL', round(28 - LL.width('GRAVEL') / 2), 11, '#4a3530');
      const C = [
        TIN,
        ['#5a4a42', '#7a685e', '#9c897c', '#bba99b', '#dccdc0'],
        ['#6b5a3a', '#8f7a52', '#b39c70', '#d0bc92', '#eadcbc']
      ];
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 6; i++)
          p.soft(
            [[15 + i * 5 + (j % 2) * 2 + rnd(i, j, 93), 28 + j * 5.4, 2.8 + rnd(i, j, 94), 2.3]],
            C[(i * 2 + j) % 3],
            { depth: 2 }
          );
    }),
    towel: mk(56, 54, p => {
      p.rect(4, 4, 46, 46, '#fffdf6');
      p.rect(44, 4, 6, 46, '#e3dbc8');
      p.rect(26, 4, 1, 46, '#e3dbc8');
      for (const y of [6, 46]) p.rect(4, y, 46, 2, '#c4453a');
      p.rect(4, 9, 46, 1, '#ff8a6e');
      p.rect(4, 44, 46, 1, '#ff8a6e');
      /* a green shape that's meant to be Wales, and a leek */
      p.soft(
        [
          [26, 15, 8, 3.6],
          [29, 21, 7, 7],
          [24, 28, 10, 4.4],
          [15, 29, 5, 2],
          [16, 15, 4, 1.6, -0.4],
          [24, 21, 5, 4]
        ],
        ['#2f6a3c', '#43854a', '#5fa75a', '#86c86e', '#b5e0a0'],
        { depth: 3, k: 4 }
      );
      p.oval(28, 28, 1.4, 1.4, '#ee4630');
      p.rect(39, 26, 3, 12, '#ffffff');
      p.rect(39, 26, 1, 12, '#d6eef6');
      for (let i = 0; i < 4; i++) p.line(40, 27, 36 + i * 3, 18 - (i % 2) * 2, i % 2 ? '#43854a' : '#86c86e');
      for (let i = 0; i < 4; i++) p.set(39 + i, 38 + (i % 2), '#d9c39a');
      LL.text(p, 'WALES', 8, 32, '#a93325');
      for (let i = 0; i < 12; i++) p.rect(5 + i * 4, 50, 1, 2, '#fffdf6');
    }),
    ladder: mk(42, 62, p => {
      for (const [a, b] of [
        [10, 5],
        [28, 33]
      ])
        for (let j = 0; j < 56; j++) {
          const x = b + ((a - b) * (55 - j)) / 55;
          p.rect(x, 3 + j, 4, 1, OAK[2]);
          p.set(x, 3 + j, OAK[4]);
          p.set(x + 3, 3 + j, OAK[1]);
        }
      for (let i = 0; i < 6; i++) {
        const y = 9 + i * 9,
          e = (55 - (y - 3)) / 55,
          l = 5 + 5 * e + 3,
          r = 33 - 5 * e + 1;
        p.rect(l, y, r - l, 3, OAK[3]);
        p.rect(l, y, r - l, 1, OAK[4]);
        p.rect(l, y + 2, r - l, 1, OAK[1]);
      }
      /* how small it is, next to a mug's worth of string */
      p.rect(9, 26, 25, 12, INK);
      p.rect(10, 27, 23, 10, '#fffaf0');
      LL.text(p, '30cm', round(21.5 - LL.width('30cm') / 2), 27, '#a93325');
    }),
    trophy: mk(46, 58, p => {
      p.rect(9, 45, 28, 9, '#4a3530');
      p.rect(9, 45, 28, 2, '#7a5a4a');
      p.rect(13, 48, 20, 4, BRASS[3]);
      p.rect(15, 49, 13, 1, BRASS[0]);
      turned(
        p,
        23,
        32,
        [
          [0, 3],
          [8, 2.4],
          [11, 6],
          [13, 8]
        ],
        BRASS
      );
      for (const s of [-1, 1])
        for (let a = 0; a <= 16; a++) {
          const t = -PI * 0.42 + (a / 16) * PI * 0.9;
          p.rect(23 + s * (13 + cos(t) * 6) - 1, 17 + sin(t) * 8, 2.4, 2.4, BRASS[s < 0 ? 3 : 1]);
        }
      turned(
        p,
        23,
        5,
        [
          [0, 15],
          [3, 14],
          [12, 13],
          [20, 9],
          [28, 3]
        ],
        BRASS
      );
      p.oval(23, 5.5, 15, 3, BRASS[4]);
      p.oval(23, 6, 12.6, 2, BRASS[0]);
      /* a bowl, and the little white one */
      p.oval(21, 19, 5, 5, '#3a2f38');
      p.oval(19.4, 17.4, 1.5, 1.5, '#8a7f8e');
      p.oval(28, 22, 2, 2, '#ffffff');
    }),
    saucers: mk(58, 44, p => {
      const S = [
        [BLUE, 29, 38, 25],
        [YELLOW, 31, 33, 23],
        [RED, 27, 28, 22],
        [CHINA, 30, 23, 21],
        [GREEN, 28, 18, 19]
      ];
      for (const [c, x, y, r] of S) {
        p.oval(x, y + 2, r, 4.6, c[0]);
        p.oval(x, y + 1, r, 4.4, c[1]);
        p.oval(x, y, r, 4.2, c[3]);
        p.oval(x, y, r - 4, 2.8, c[2]);
      }
      p.oval(28, 18, 9, 1.8, GREEN[3]);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * PI * 2;
        p.oval(28 + cos(a) * 16.6, 18 + sin(a) * 3.4, 1, 0.8, '#fffaf0');
      }
      /* and one on its edge, which wanted to be different */
      p.soft([[45, 12, 8, 9, 0.2]], PURPLE, { depth: 3 });
      p.oval(45, 12, 4.6, 5.4, PURPLE[3]);
      p.oval(44, 11, 2, 2.4, PURPLE[4]);
    }),
    hinge: mk(56, 44, p => {
      for (const s of [0, 1]) {
        const x = s ? 31 : 4;
        slab(p, x, 6, 21, 32, BRASS);
        for (const y of [11, 21, 31]) {
          p.oval(x + 10, y + 1, 3.2, 3.2, BRASS[0]);
          p.oval(x + 10, y + 1, 2.4, 2.4, TIN[2]);
          p.rect(x + 8, y, 4, 1, TIN[0]);
        }
      }
      for (let i = 0; i < 5; i++) {
        const y = 4 + i * 7;
        for (let j = 0; j < 7; j++) p.rect(24, y + j, 8, 1, j === 6 ? BRASS[0] : BRASS[2]);
        p.rect(25, y, 2, 6, BRASS[4]);
        p.rect(30, y, 2, 6, BRASS[1]);
      }
      p.oval(28, 4, 4, 2, BRASS[3]);
      /* it knows it's a good one */
      for (const [x, y] of [
        [49, 3],
        [6, 41]
      ]) {
        p.rect(x - 2, y, 5, 1, '#ffffff');
        p.rect(x, y - 2, 1, 5, '#ffffff');
      }
    })
  };
  A.odd = k => W.spr('odd:' + k, ODD[k]);
  A.odds = Object.keys(ODD);

  /* ---------- what you've made, big enough to see what you did to it. m: one lot from g.made ---------- */
  const plain = {
    cup: { c: Array(6).fill(['pink', 'cherry']) },
    slice: { c: Array(4).fill(['', 'seeds']) },
    whole: {
      i: 'cream',
      l: [
        ['carrot', -20, 0],
        ['carrot', 20, 0],
        ['carrot', 0, 5]
      ]
    },
    card: { c: 0, k: 0, m: 0 },
    pot: {
      p: [
        ['#4a90bd', 1],
        ['#ffd400', 3]
      ]
    },
    flags: { p: [0, 1, 2] },
    herb: { h: ['mint', 'parsley'] },
    bag: {},
    toy: { t: 'ball' }
  };
  const MADE = {
    cup(p, o, n, K) {
      LL.plateOn(p, 35, 42, 33);
      const at =
        n > 3
          ? [
              [14, 34],
              [35, 32],
              [56, 34],
              [15, 44],
              [35, 45],
              [55, 44]
            ]
          : [
              [15, 41],
              [35, 43],
              [55, 41]
            ];
      /* the back row first */
      (n > 3
        ? at
            .slice(0, n - 3)
            .map((q, i) => [q, i + 3])
            .concat(at.slice(3).map((q, i) => [q, i]))
        : at
            .slice(n === 1 ? 1 : 0)
            .slice(0, n)
            .map((q, i) => [q, i])
      ).forEach(([[x, y], i]) => {
        const c = o.c[i] || o.c[0] || ['pink', 'cherry'];
        K.cupcake(p, x, y, 0.62, c[0], c[1]);
      });
    },
    slice(p, o, n, K) {
      LL.plateOn(p, 35, 42, 33);
      [
        [24, 38],
        [45, 40],
        [33, 27],
        [44, 16]
      ]
        .slice(0, n)
        .forEach(([x, y], i) => {
          const c = o.c[i] || ['', ''],
            q = new Px(62, 32);
          K.flap(q, 31, 30, c[0], c[1]);
          /* at three fifths of the size, so it's a slice and not a brick */
          p.part(
            t => {
              for (let j = 0; j < 16; j++)
                for (let k = 0; k < 34; k++) {
                  const a = (min(31, 6 + floor(j * 1.6)) * 62 + min(61, 3 + floor(k * 1.65))) * 4;
                  if (q.d[a + 3])
                    t.set(
                      x - 17 + k,
                      y - 14 + j,
                      '#' + [0, 1, 2].map(e => q.d[a + e].toString(16).padStart(2, '0')).join('')
                    );
                }
            },
            INK,
            0.9
          );
        });
    },
    whole(p, o, n, K) {
      const c = K.ICE[o.i] || K.ICE.cream;
      LL.plateOn(p, 35, 46, 33);
      p.oval(35, 41, 26, 7, '#a9713c');
      p.rect(9, 22, 52, 19, '#d99a55');
      p.rect(9, 22, 5, 19, '#eab97a');
      p.rect(54, 22, 7, 19, '#b9772f');
      for (let i = 0; i < 22; i++)
        p.rect(10 + rnd(i, 1, 6) * 48, 25 + rnd(i, 2, 6) * 18, 2, 1, i % 3 ? '#b9772f' : '#f08a3a');
      p.rect(9, 30, 52, 3, c[0]);
      p.rect(9, 33, 52, 1, c[2]);
      p.oval(35, 21.5, 26, 7.4, c[0]);
      for (let i = 0; i < 8; i++) p.rect(10 + i * 6.6, 22, 4, 3 + rnd(i, 3, 6) * 5, c[0]);
      p.oval(35, 20.5, 23, 5.8, c[1]);
      for (const [k, x, y] of o.l || []) {
        const X = 35 + x * 0.5,
          Y = 18 + y * 0.32;
        if (k === 'carrot') {
          p.rect(X - 1, Y - 5, 1, 3, '#43854a');
          p.rect(X + 1, Y - 5, 1, 3, '#6cb36a');
          for (let j = 0; j < 6; j++) p.rect(X - 2 + j * 0.3, Y - 2 + j, max(1, 5 - j * 0.7), 1, '#f08a3a');
        } else if (k === 'flower') {
          for (const [a, b] of [
            [0, -2],
            [2, 0],
            [0, 2],
            [-2, 0]
          ])
            p.oval(X + a, Y + b, 1.5, 1.5, '#ff8fb0');
          p.oval(X, Y, 1, 1, '#ffd400');
        } else if (k === 'bun') {
          p.rect(X - 2, Y - 5, 1, 4, '#fffaf0');
          p.rect(X + 1, Y - 5, 1, 4, '#fffaf0');
          p.oval(X, Y, 2.6, 2.2, '#fffaf0');
        } else p.oval(X, Y, 2, 2, '#ffd400');
      }
    },
    card(p, o, n, K) {
      for (let i = min(3, n) - 1; i >= 0; i--) {
        const x = (n > 1 ? 6 : 20) + i * 16,
          y = 8 + i * 2;
        p.part(
          q => {
            q.rect(x, y, 28, 36, '#fffdf6');
            q.rect(x, y, 2, 36, '#d9cdb4');
            q.rect(x + 27, y, 1, 36, '#e3dbc8');
            q.rect(x + 4, y + 4, 20, 20, K.PAPER[o.c] || K.PAPER[0]);
            K.stampOn(q, x + 14, y + 14, o.k, 0.55);
            for (let j = 0; j < 2; j++) q.rect(x + 7 + j * 2, y + 28 + j * 3, 14 - j * 4, 1, '#a93325');
          },
          INK,
          1
        );
      }
    },
    pot(p, o, n, K) {
      const l = o.p.slice(0, n);
      l.forEach((c, i) => K.pot1(p, l.length > 1 ? 18 + i * 34 : 35, 48, 1, c[0], c[1]));
    },
    herb(p, o, n, K) {
      const l = o.h.slice(0, n);
      l.forEach((k, i) => K.pot1(p, l.length > 1 ? 18 + i * 34 : 35, 56, 0.92, '#c9764a', 0, K.HERBS[k][1]));
    },
    bag(p, o, n) {
      (n > 2
        ? [
            [17, 42],
            [53, 42],
            [35, 52]
          ]
        : n > 1
          ? [
              [18, 50],
              [52, 50]
            ]
          : [[35, 50]]
      ).forEach(([x, y], i) => LL.bagOn(p, x, y, 0.98, i));
    },
    flags(p, o, n, K) {
      /* folded up in a heap, with one end hanging over */
      for (let r = 0; r < 3; r++)
        for (let i = 0; i < 6; i++) {
          const x = 3 + i * 10.6 + (r % 2) * 4,
            y = 12 + r * 11 + sin((i / 5) * PI) * 5;
          p.part(
            q => {
              for (let j = 0; j < 13; j++)
                q.rect(
                  round(x + j * 0.4),
                  round(y + j),
                  max(1, round(10 - j * 0.76)),
                  1,
                  K.CLOTH[o.p[(i + r) % o.p.length]] || '#ee4630'
                );
              q.rect(x, round(y), 10, 2, '#fff6df');
            },
            INK,
            0.7
          );
        }
    },
    toy(p, o, n) {
      const c = LL.toyPic(o.t || 'ball'),
        d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data,
        q = new Px(c.width, c.height);
      for (let i = 0; i < d.length; i++) q.d[i] = d[i];
      const w = c.width,
        k = min(2, n);
      for (let i = k - 1; i >= 0; i--)
        p.blit(q, round(35 - w / 2 + (k > 1 ? (i ? 11 : -11) : 0)), 54 - c.height - i * 3);
    }
  };
  A.made = m =>
    W.spr('gsmade:' + JSON.stringify([m.k, m.o || 0, m.n, m.q === 0 ? 1 : 0]), () => {
      const p = new Px(70, m.k === 'herb' ? 60 : 54);
      MADE[m.k](p, { ...plain[m.k], ...m.o }, m.n || 1, LL.mk);
      if (m.k !== 'toy' && m.k !== 'bag') p.outline(INK);
      return m.q === 0 ? LL.mk.sorry(p, D.MADE[m.k].bake) : p;
    });
  /* anything that's for sale */
  A.thing = m => (m.k === undefined ? A.odd(D.ODDS[m.o].k) : A.made(m));

  /* ---------- the honesty box ---------- */
  const tin = (p, x, y, s) => {
    const R = v => round(v * s);
    p.rect(x, y, R(44), R(30), '#a3322a');
    p.rect(x, y, R(5), R(30), '#c4453a');
    p.rect(x + R(38), y, R(6), R(30), '#7a2422');
    p.rect(x, y + R(27), R(44), max(1, R(3)), '#7a2422');
    p.rect(x - R(2), y - R(8), R(48), R(9), '#c4453a');
    p.rect(x - R(2), y - R(8), R(48), max(1, R(2)), '#ff8a6e');
    p.rect(x + R(38), y - R(6), R(8), R(7), '#97302a');
    p.rect(x - R(2), y, R(48), 1, INK);
    p.rect(x + R(13), y - R(6), R(18), max(1, R(3)), INK);
    p.rect(x + R(5), y + R(4), R(32), R(21), '#fffaf0');
    p.rect(x + R(5), y + R(23), R(32), max(1, R(2)), '#d9cdb4');
  };
  A.box = () =>
    W.spr('gsbox', () => {
      const p = new Px(56, 54);
      tin(p, 6, 20, 1);
      LL.text(p, 'THANK', round(27 - LL.width('THANK') / 2), 26, '#a93325');
      LL.text(p, 'YOU', round(27 - LL.width('YOU') / 2), 35, '#a93325');
      /* a coin, on its way in */
      p.oval(28, 9, 5, 5, '#c98d1e');
      p.oval(27.4, 8.6, 4, 4, '#ffd45c');
      p.rect(26, 6, 3, 5, '#e0ab35');
      return p.outline(INK);
    });
  LL.P.honesty = () => {
    const p = new Px(34, 32);
    tin(p, 4, 12, 0.6);
    p.rect(10, 18, 13, 1, '#a93325');
    p.rect(12, 21, 9, 1, '#a93325');
    p.oval(17, 4.5, 3, 3, '#ffd45c');
    p.set(16, 4, '#fff0a8');
    return p.outline(INK);
  };

  /* ---------- from behind the table ----------
     ty: where the table starts. kind: 1 the folding one, 2 the proper one. The gate, the lane, the village and the bus stop are out there */
  const HILL = { winter: ['#d5e0ea', '#e6eef5', '#bccad8'], autumn: ['#a8903f', '#bca352', '#8c7734'] },
    LAWN = { winter: ['#cdd9e6', '#e2eaf2', '#b4c3d4'], autumn: ['#8f9a4a', '#a5ae5a', '#75803a'] },
    HEDGE = { winter: ['#5a6a5e', '#8fa096', '#dfe8f0'], autumn: ['#6b5a2a', '#a07a32', '#cf9a3f'] };
  A.gateX = w => round(min(w * 0.36, 206));
  A.view = (w, h, ty, k, se) => {
    const p = new Px(w, h),
      hill = HILL[se] || ['#6ba155', '#7db565', '#578b48'],
      lawn = LAWN[se] || ['#6cab55', '#83c067', '#558f45'],
      hedge = HEDGE[se] || ['#2f6a3c', '#43854a', '#6cb35f'],
      snow = se === 'winter',
      hy = ty - 66,
      gx = A.gateX(w);
    LL.Weather.sky(p, w, hy + 14, k);
    for (let i = 0; i * 74 < w + 80; i++) p.oval(30 + i * 74, hy + 16, 58, 22 + rnd(i, 2, 8) * 15, hill[i % 2]);
    /* fields, with walls between them, the way they are round Sheffield */
    for (let i = 0; i * 74 < w + 80; i++) {
      p.line(4 + i * 74, hy + 12, 24 + i * 74, hy - 3, hill[2]);
      p.line(24 + i * 74, hy - 3, 58 + i * 74, hy + 1, hill[2]);
    }
    /* the village: three roofs and a chimney that's got something on */
    for (const [a, r, c] of [
      [0.045, '#8f4a3a', '#e9dcc0'],
      [0.53, '#6b5a66', '#e3c9a4'],
      [0.6, '#a3523c', '#f0e4c8'],
      [0.88, '#6b5a66', '#e9dcc0']
    ]) {
      const x = round(w * a),
        y = hy + 2;
      p.rect(x, y, 26, 14, c);
      p.rect(x + 20, y, 6, 14, '#b9a583');
      for (let j = 0; j < 9; j++) p.rect(x - 2 + j * 0.7, y - j, 30 - j * 1.4, 1, snow && j > 2 ? '#eef3f8' : r);
      p.rect(x + 19, y - 13, 4, 8, '#8f4a3a');
      for (const X of [4, 12]) p.rect(x + X, y + 4, 4, 4, '#fff2a0');
      p.rect(x + 8, y + 9, 3, 5, '#4a3530');
    }
    /* the lane */
    p.rect(0, hy + 14, w, 13, snow ? '#c3ccd9' : '#a89c8e');
    p.rect(0, hy + 14, w, 2, snow ? '#e6eef5' : '#c4b8a8');
    p.rect(0, hy + 25, w, 2, snow ? '#a3afc0' : '#8a7f74');
    for (let i = 0; i < w; i += 24) p.rect(i, hy + 20, 10, 1, '#fffaf0', 0.6);
    /* the bus stop, for the 9 */
    const bx = round(w * 0.955);
    p.rect(bx, hy - 24, 2, 46, '#5f6b80');
    p.rect(bx, hy - 24, 1, 46, '#b9c4d2');
    p.rect(bx - 12, hy - 30, 20, 15, INK);
    p.rect(bx - 11, hy - 29, 18, 13, '#c4453a');
    LL.text(p, '9', bx - 5, hy - 29, '#ffffff');
    /* the lawn, with the path coming in */
    p.rect(0, hy + 27, w, ty - hy - 27, lawn[0]);
    for (let i = 0; i < w * 0.9; i++)
      p.rect(rnd(i, 5, 8) * w, hy + 28 + rnd(i, 6, 8) * (ty - hy - 30), 2, 1, i % 3 ? lawn[1] : lawn[2]);
    const dirt = snow ? ['#cfd4de', '#b3b8c8', '#e6e9ee'] : ['#d3b384', '#bd9a6c', '#e5cb9e'];
    for (let y = hy + 25; y < ty; y++) {
      const u = (y - hy - 25) / (ty - hy - 25),
        l = gx - 15 - u * 34 + (rnd(y, 1, 8) - 0.5) * 2,
        r = gx + 15 + u * 66 + (rnd(y, 2, 8) - 0.5) * 2;
      p.rect(l, y, r - l, 1, dirt[0]);
      p.rect(l, y, 2, 1, dirt[1]);
      p.rect(r - 2, y, 2, 1, dirt[1]);
    }
    for (let i = 0; i < 40; i++) {
      const u = rnd(i, 3, 9),
        y = hy + 27 + u * (ty - hy - 29);
      p.rect(gx - 12 - u * 30 + rnd(i, 4, 9) * (24 + u * 90), y, 2, 1, i % 2 ? dirt[1] : dirt[2]);
    }
    /* the hedge, with a gap in it for the gate */
    for (let x = -4; x < w + 6; x += 7) {
      if (abs(x - gx) < 23) continue;
      const y = hy + 22 + (rnd(x, 1, 9) - 0.5) * 3;
      p.oval(x, y + 4, 7, 12, hedge[0]);
      p.oval(x, y, 7, 10, hedge[1]);
      p.oval(x - 2, y - 5, 4, 4, hedge[2]);
      for (let i = 0; i < 6; i++)
        p.rect(x - 5 + rnd(x, i, 10) * 10, y - 8 + rnd(x, i, 11) * 20, 2, 1, i % 2 ? hedge[2] : hedge[0]);
    }
    if (!snow && se !== 'autumn')
      for (let i = 0; i < w / 26; i++) {
        const x = rnd(i, 1, 12) * w;
        if (abs(x - gx) > 28) p.oval(x, hy + 14 + rnd(i, 2, 12) * 16, 1.6, 1.6, i % 2 ? '#ffffff' : '#ffc9d6');
      }
    /* the gate, open */
    for (const x of [gx - 22, gx + 18]) {
      p.rect(x - 1, hy + 5, 7, 33, INK);
      p.rect(x, hy + 6, 5, 31, OAK[2]);
      p.rect(x, hy + 6, 1, 31, OAK[4]);
      p.rect(x + 4, hy + 6, 1, 31, OAK[1]);
      p.rect(x - 1, hy + 4, 7, 2, snow ? '#ffffff' : OAK[4]);
    }
    for (let i = 0; i < 4; i++) {
      p.rect(gx + 24, hy + 12 + i * 6, 17, 3, INK);
      p.rect(gx + 24, hy + 12 + i * 6, 16, 2, OAK[3]);
    }
    p.rect(gx + 38, hy + 9, 3, 26, OAK[1]);
    return p;
  };
  A.front = (w, h, ty, kind) => {
    const p = new Px(w, h);
    A.table(p, w, h, ty, kind);
    if (kind > 1) A.roof(p, w, ty);
    return p;
  };
  /* the top of the table, going away from you, and the edge nearest you */
  A.table = (p, w, h, ty, kind) => {
    const edge = h - 15;
    p.rect(0, ty - 1, w, 1, INK);
    if (kind > 1) {
      LL.planks(p, 0, ty, w, edge - ty, [OAK[0], OAK[1], OAK[2], OAK[3], OAK[4]], 0, 13);
      p.rect(0, ty, w, 2, OAK[4]);
      /* a striped runner down the middle of it */
      for (let x = 0; x < w; x += 12) {
        const c = (x / 12) % 2 ? '#fff6df' : '#5fa06a';
        p.rect(x, ty + 12, 12, edge - ty - 24, c);
        p.rect(x, ty + 12, 12, 2, '#ffffff', 0.35);
        p.rect(x, edge - 15, 12, 3, INK, 0.18);
      }
    } else
      for (let y = ty; y < edge; y++)
        for (let x = 0; x < w; x++) {
          /* gingham, a bit bigger the nearer it gets */
          const u = (y - ty) / (edge - ty),
            s = 1 + u * 0.16,
            a = floor((x - w / 2) / (13 * s) + 50) % 2,
            b = floor(((y - ty) * (1.16 - u * 0.16)) / 11) % 2;
          p.set(x, y, a && b ? '#4a90bd' : a || b ? '#a3c9e2' : '#fffaf0');
        }
    const e = kind > 1 ? [OAK[3], OAK[2], OAK[1]] : ['#79b9dc', '#4a90bd', '#2f6a94'];
    p.rect(0, edge, w, 15, e[1]);
    p.rect(0, edge, w, 2, e[0]);
    p.rect(0, h - 3, w, 3, e[2]);
    p.rect(0, edge - 1, w, 1, INK);
    if (kind > 1) for (let x = 9; x < w; x += 58) p.oval(x, edge + 7, 1.4, 1.4, OAK[0]);
    else for (let x = 0; x < w; x += 7) p.oval(x + 3, edge + 13, 3.4, 4, '#fffaf0');
  };
  A.roof = (p, w, ty) => {
    for (const x of [3, w - 9]) {
      p.rect(x - 1, 14, 8, ty - 13, INK);
      p.rect(x, 14, 6, ty - 14, OAK[2]);
      p.rect(x, 14, 2, ty - 14, OAK[4]);
      p.rect(x + 5, 14, 1, ty - 14, OAK[1]);
    }
    for (let i = 0; i * 18 < w; i++) {
      const c = i % 2 ? ['#fff6df', '#e3d3b0'] : ['#5fa06a', '#437a50'];
      p.rect(i * 18, 0, 18, 12, c[0]);
      p.oval(i * 18 + 9, 12, 9, 7, INK);
      p.oval(i * 18 + 9, 11, 9, 7, c[0]);
      p.rect(i * 18, 9, 18, 1, c[1], 0.6);
      p.rect(i * 18, 0, 18, 3, c[1]);
    }
  };
  /* the only customer who never haggles */
  A.robin = up =>
    W.spr('gsrobin' + up, () => {
      const p = new Px(26, 24),
        y = up ? 0 : 2;
      p.rect(11, 18, 1, 4, '#7a4a2a');
      p.rect(15, 18, 1, 4, '#7a4a2a');
      p.soft([[13, 12 + y, 7.4, 6.6]], ['#6b4a30', '#8a6540', '#a98255', '#c39d70', '#dcbc92'], { depth: 5 });
      p.rect(2, 12 + y, 6, 3, '#8a6540');
      p.soft([[16, 8 + y, 5.4, 5]], ['#6b4a30', '#8a6540', '#a98255', '#c39d70', '#dcbc92'], { depth: 4 });
      p.oval(18, 11 + y, 4.6, 5, '#e0672c');
      p.oval(18.6, 9.4 + y, 3, 2.6, '#f08a3a');
      p.oval(16, 17 + y * 0.5, 4, 2, '#f4ead2');
      p.rect(22, 8 + y, 3, 1, '#4a3530');
      p.rect(18, 6 + y, 2, 2, INK);
      p.set(18, 6 + y, '#ffffff');
      return p.outline(INK);
    });
  /* a sleeve and a hand, coming in from the side. c: their skin, t: their top. bare: short sleeves, or none */
  A.arm = (c, t, bare) =>
    W.spr('gsarm' + c.join() + t.join() + (bare ? 1 : 0), () => {
      const p = new Px(42, 48),
        s = t.length > 4 ? t : [...t, t[t.length - 1]];
      p.soft(
        [
          [10, 42, 9, 9],
          [13, 34, 8.4, 8],
          [17, 26, 7.4, 7],
          [21, 19, 6.2, 6]
        ],
        bare ? c : s,
        { depth: 6, k: 5 }
      );
      if (!bare)
        for (let i = 0; i < 9; i++) {
          p.rect(20 + i * 0.6, 12 + i, 4, 1, s[1]);
          p.rect(20 + i * 0.6, 12 + i, 1, 1, s[3]);
        }
      p.part(q => q.soft([[29, 13.6, 5.8, 5]], c, { depth: 4 }), INK, 0.7);
      for (let i = 0; i < 3; i++) p.part(q => q.soft([[34, 10.4 + i * 3.1, 3.6, 2]], c, { depth: 1.6 }), INK, 0.35);
      return p.outline(INK);
    });
  /* twice the size, with the corners rounded off, so somebody standing close still has a fine edge */
  A.twice = im => {
    const w = im.width,
      h = im.height,
      a = new Uint32Array(im.getContext('2d').getImageData(0, 0, w, h).data.buffer),
      c = document.createElement('canvas');
    c.width = w * 2;
    c.height = h * 2;
    const x = c.getContext('2d'),
      o = x.createImageData(w * 2, h * 2),
      b = new Uint32Array(o.data.buffer),
      at = (i, j) => (i < 0 || j < 0 || i >= w || j >= h ? 0 : a[j * w + i]);
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const e = a[j * w + i],
          u = at(i, j - 1),
          d = at(i, j + 1),
          l = at(i - 1, j),
          r = at(i + 1, j),
          q = (j * 4 * w + i * 2) | 0,
          odd = u !== d && l !== r;
        b[q] = odd && l === u ? l : e;
        b[q + 1] = odd && u === r ? r : e;
        b[q + w * 2] = odd && l === d ? l : e;
        b[q + w * 2 + 1] = odd && d === r ? r : e;
      }
    x.putImageData(o, 0, 0);
    return c;
  };

  /* ---------- in the yard ---------- */
  /* a tiny one of anything for sale, twelve dots high: whichever colour there's most of in each little square */
  const minis = {};
  A.mini = m => {
    const k = S1(m);
    if (minis[k]) return minis[k];
    const im = A.thing(m),
      d = im.getContext('2d').getImageData(0, 0, im.width, im.height).data,
      z = max(im.height / 13, im.width / 14),
      w = max(3, floor(im.width / z)),
      h = max(3, floor(im.height / z)),
      p = new Px(w + 2, h + 2);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const n = {};
        let all = 0,
          full = 0;
        for (let j = floor(y * z); j < (y + 1) * z && j < im.height; j++)
          for (let i = floor(x * z); i < (x + 1) * z && i < im.width; i++) {
            const a = (j * im.width + i) * 4;
            all++;
            if (d[a + 3] < 100) continue;
            full++;
            const c = '#' + [0, 1, 2].map(e => d[a + e].toString(16).padStart(2, '0')).join('');
            n[c] = (n[c] || 0) + (c === INK ? 0.3 : 1);
          }
        if (full > all * 0.45) p.set(x + 1, y + 1, Object.keys(n).sort((a, b) => n[b] - n[a])[0]);
      }
    return (minis[k] = p.outline(INK));
  };
  const S1 = m => (m.k === undefined ? 'o' + m.o : JSON.stringify([m.k, m.o || 0, m.n, m.q ? 1 : 0]));
  A.key = l => l.map(S1).join('|');
  const putMini = (p, m, x, y) => {
    const q = A.mini(m);
    p.blit(q, round(x - q.w / 2), y - q.h);
  };
  const smallTin = (p, x, y) => {
    p.rect(x - 1, y - 14, 16, 14, INK);
    p.rect(x, y - 9, 14, 8, '#a3322a');
    p.rect(x, y - 9, 2, 8, '#c4453a');
    p.rect(x + 12, y - 9, 2, 8, '#7a2422');
    p.rect(x, y - 13, 14, 3, '#c4453a');
    p.rect(x, y - 13, 14, 1, '#ff8a6e');
    p.rect(x + 4, y - 12, 6, 1, INK);
    p.rect(x + 3, y - 7, 8, 5, '#fffaf0');
    p.rect(x + 4, y - 5, 6, 1, '#a93325');
  };
  /* l: what's on it, up to six. tin: the honesty box is out. pin: there's a picture up */
  A.inYard = (kind, l, tin, pin) =>
    kind > 1
      ? mk(108, 100, p => {
          /* the posts and the awning go up first, so the counter's in front of them */
          for (const x of [8, 95]) {
            p.rect(x, 18, 5, 78, OAK[2]);
            p.rect(x, 18, 1, 78, OAK[4]);
            p.rect(x + 4, 18, 1, 78, OAK[1]);
          }
          for (let i = 0; i < 9; i++) {
            const c = i % 2 ? ['#fff6df', '#e3d3b0'] : ['#5fa06a', '#437a50'],
              x = 5 + i * 11;
            for (let j = 0; j < 15; j++)
              p.rect(x + (4 - i) * (1 - j / 15) * 0.8, 3 + j, 11.5, 1, j < 2 ? '#ffffff' : c[0]);
            p.rect(x, 18, 11, 4, c[0]);
            p.oval(x + 5.5, 22, 5.5, 4, c[0]);
            p.rect(x, 17, 11, 1, c[1]);
          }
          LL.planks(p, 3, 66, 102, 30, OAK, 2, 10);
          p.rect(3, 66, 102, 1, OAK[0]);
          p.rect(1, 60, 106, 6, OAK[3]);
          p.rect(1, 60, 106, 2, OAK[4]);
          p.rect(1, 65, 106, 1, OAK[1]);
          /* a heart, painted on the front by somebody who meant it */
          for (const [x, y, a, b] of [
            [51, 77, 4, 4],
            [57, 77, 4, 4]
          ])
            p.oval(x, y, a, b, '#c4453a');
          for (let j = 0; j < 8; j++) p.rect(47 + j, 79 + j, 15 - j * 2, 1, '#c4453a');
          p.oval(50.5, 76, 1.4, 1.4, '#ff8a6e');
          l.forEach((m, i) => putMini(p, m, 13 + i * 14.2, 63));
          if (tin) smallTin(p, 90, 63);
          if (pin) card1(p, 76, 72);
        })()
      : mk(92, 46, p => {
          for (const [a, b] of [
            [14, 22],
            [22, 14],
            [70, 78],
            [78, 70]
          ]) {
            p.line(a, 22, b, 43, '#8c97aa');
            p.line(a + 1, 22, b + 1, 43, '#5f6b80');
          }
          /* the cloth, hanging down at the front */
          for (let y = 0; y < 21; y++)
            for (let x = 0; x < 84; x++) {
              const top = y < 6,
                a = floor(x / 6) % 2,
                b = floor((top ? y : y + 2) / 4) % 2;
              if (y === 20 && x % 6 > 3) continue;
              p.set(
                4 + x,
                14 + y,
                a && b
                  ? top
                    ? '#5a9fcb'
                    : '#3f80ad'
                  : a || b
                    ? top
                      ? '#b0d2e8'
                      : '#93bcd8'
                    : top
                      ? '#ffffff'
                      : '#ece5d6'
              );
            }
          p.rect(4, 19, 84, 1, '#7fa9c6');
          l.forEach((m, i) => putMini(p, m, 12 + i * 11.6, 18));
          if (tin) smallTin(p, 74, 18);
          if (pin) card1(p, 40, 23);
        })();
  const card1 = (p, x, y) => {
    p.rect(x - 1, y - 1, 11, 13, INK);
    p.rect(x, y, 9, 11, '#fffaf0');
    p.rect(x + 1, y + 1, 7, 6, '#a7d8ee');
    p.rect(x + 3, y + 2, 1, 2, '#8a6a4a');
    p.rect(x + 5, y + 2, 1, 2, '#8a6a4a');
    p.rect(x + 2, y + 4, 5, 3, '#8a6a4a');
    p.rect(x + 4, y - 1, 1, 2, '#ee4630');
  };
  /* where it stands. at: your feet, behind it. out: where somebody buying something stands */
  A.AT = {
    x: 292,
    y: 296,
    at: [292, 272],
    out: [
      [262, 312],
      [288, 315],
      [312, 312]
    ]
  };
  LL.gateYard = (g, put, spr, sc) => {
    const S = globalThis.Sim,
      kind = S.stallKind(g);
    if (!kind) return;
    const l = S.onTable(g).slice(0, kind > 1 && S.boxOut(g) ? 6 : 6),
      tin = S.boxOut(g) ? 1 : 0,
      pin = g.gs.pin ? 1 : 0,
      show = tin && kind < 2 ? l.slice(0, 5) : l,
      { x, y } = A.AT,
      c = spr(`gst${kind}${tin}${pin}${A.key(show)}`, () => A.inYard(kind, show, tin, pin));
    sc.items.push({ c, x: round(x - (kind > 1 ? 54 : 46)), y: y - (kind > 1 ? 97 : 43), z: y });
    sc.solids.push(kind > 1 ? [x - 52, y - 20, 104, 20] : [x - 42, y - 18, 84, 18]);
    if (kind > 1) sc.lamps.push([x, y - 60]);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
