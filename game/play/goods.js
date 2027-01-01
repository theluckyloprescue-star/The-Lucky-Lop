/* The Lucky Lop: things on a table, drawn large. Used for setting prices, for baking and making, and on the stall */
(LL => {
  const { Px, rnd, INK } = LL,
    { max, round, floor, sin, cos, PI } = Math;
  const G = (LL.goods = {}),
    mk = (w, h, f, line = 1) => {
      const p = new Px(w, h);
      f(p);
      return line ? p.outline(INK) : p;
    };

  const plate = (p, x, y, a) => {
    p.oval(x, y + 2, a, 6, '#98a2b6');
    p.oval(x, y + 1, a, 5.4, '#c6cedb');
    p.oval(x, y, a, 5.4, '#ffffff');
    p.oval(x, y, a - 5, 3.6, '#e6ebf2');
  };
  LL.plateOn = plate;
  /* one cupcake, x is the middle and y the bottom. c: the icing, top: what is on it */
  const cake1 = (p, x, y, c = '#ff8fb0', top = 1) => {
    p.rect(x - 7, y - 8, 14, 8, '#c98f4a');
    for (let i = -6; i < 7; i += 3) p.rect(x + i, y - 7, 1, 7, '#9a6630');
    p.rect(x - 7, y - 1, 14, 1, '#9a6630');
    if (c) {
      p.oval(x, y - 10, 8.6, 5.4, c);
      p.oval(x, y - 14, 5, 3.4, c);
      p.oval(x - 3, y - 13, 2.6, 1.8, '#ffffff', 0.6);
      p.oval(x + 3, y - 8, 4, 2, '#5a2450', 0.12);
    } else p.oval(x, y - 9, 8, 4, '#eac27c');
    if (top === 1) p.oval(x, y - 18, 1.9, 1.9, '#c4453a');
    else if (top === 2)
      for (let i = 0; i < 7; i++)
        p.rect(
          x - 6 + rnd(i, x, 1) * 12,
          y - 15 + rnd(i, x, 2) * 6,
          2,
          1,
          ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a'][i % 4]
        );
    else if (top === 3) {
      p.rect(x - 2, y - 21, 1, 5, '#6cb36a');
      p.rect(x + 1, y - 21, 1, 5, '#6cb36a');
      p.rect(x - 2, y - 17, 4, 5, '#f08a3a');
    }
  };
  LL.cupcake = cake1;
  G.cup = () =>
    mk(86, 50, p => {
      plate(p, 43, 41, 38);
      cake1(p, 25, 31, '#ff8fb0');
      cake1(p, 43, 28, '#fff2a0', 2);
      cake1(p, 61, 31, '#ff8fb0');
      cake1(p, 34, 41, '#a7d8ee', 2);
      cake1(p, 53, 41, '#fff2a0');
    });
  G.slice = () =>
    mk(86, 50, p => {
      plate(p, 43, 41, 38);
      for (const [x, y] of [
        [24, 37],
        [44, 34],
        [62, 38],
        [33, 29],
        [54, 27]
      ]) {
        p.rect(x - 9, y - 9, 19, 9, '#b9772f');
        p.rect(x - 9, y - 9, 19, 5, '#e0a24a');
        p.rect(x - 9, y - 9, 19, 1, '#f6cf7c');
        for (let i = 0; i < 12; i++)
          p.rect(x - 8 + rnd(i, x, 3) * 17, y - 8 + rnd(i, x, 4) * 7, 2, 1, i % 3 ? '#f6cf7c' : '#8e5a30');
        p.rect(x + 9, y - 8, 1, 8, '#8e5a30');
      }
    });
  /* the whole cake. o: icing colour, sprinkles, carrots, letters */
  G.whole = (o = {}) =>
    mk(96, 68, p => {
      plate(p, 48, 57, 45);
      p.oval(48, 49, 35, 9.4, '#a9713c');
      p.rect(13, 25, 70, 24, '#d99a55');
      p.rect(13, 25, 6, 24, '#eab97a');
      p.rect(75, 25, 8, 24, '#b9772f');
      for (let i = 0; i < 26; i++)
        p.rect(15 + rnd(i, 1, 6) * 64, 28 + rnd(i, 2, 6) * 22, 2, 1, i % 3 ? '#b9772f' : '#f08a3a');
      p.rect(13, 35, 70, 3, '#fffaf0');
      p.rect(13, 38, 70, 1, '#d9c39a');
      p.oval(48, 25, 35, 9.4, '#fffaf0');
      for (let i = 0; i < 9; i++) p.rect(15 + i * 7.6, 25, 5, 5 + rnd(i, 3, 6) * 6, '#fffaf0');
      p.oval(48, 24, 31, 7.4, o.ice || '#fff2dc');
      for (let i = 0; i < (o.car ?? 5); i++) {
        const a = (i / 5) * PI * 2 + 0.4,
          x = 48 + cos(a) * 21,
          y = 23 + sin(a) * 4.6;
        p.rect(x - 1, y - 6, 1, 3, '#6cb36a');
        p.rect(x + 1, y - 6, 1, 3, '#6cb36a');
        p.rect(x - 1, y - 3, 3, 4, '#f08a3a');
        p.set(x, y + 1, '#d9702a');
      }
    });
  G.bits = () =>
    mk(104, 60, p => {
      /* a goose lamp, a teapot, and a jigsaw with a piece missing */ p.rect(9, 49, 20, 5, '#8c97aa');
      p.oval(20, 42, 12, 8, '#ffffff');
      p.oval(12, 44, 5, 3, '#dfe6ee');
      p.rect(24, 22, 5, 18, '#ffffff');
      p.rect(28, 24, 1, 14, '#c4ccd9');
      p.rect(16, 6, 20, 13, '#ffd98a');
      p.rect(18, 4, 16, 3, '#ffe9b8');
      p.rect(16, 17, 20, 2, '#e0a24a');
      p.oval(27, 22, 4, 4, '#ffffff');
      p.rect(30, 22, 6, 2, '#f08a3a');
      p.set(28, 21, INK);
      p.oval(56, 44, 13, 10, '#4a90bd');
      p.oval(52, 40, 5, 4, '#79b9dc');
      p.rect(67, 40, 7, 3, '#4a90bd');
      p.rect(72, 36, 3, 5, '#4a90bd');
      p.rect(40, 38, 3, 9, '#2f6a94');
      p.rect(40, 38, 5, 2, '#2f6a94');
      p.rect(40, 46, 5, 2, '#2f6a94');
      p.oval(56, 34, 7, 2.4, '#2f6a94');
      p.oval(56, 31, 2, 2, '#ffd400');
      p.rect(76, 38, 25, 17, '#6cb36a');
      p.rect(76, 34, 25, 5, '#8ccb5d');
      p.rect(80, 42, 17, 10, '#a7d8ee');
      p.oval(89, 50, 6, 3.4, '#43855a');
      p.rect(86, 44, 4, 4, '#6cb36a');
    });
  const card = (p, x, y, c, k) => {
    p.rect(x, y, 25, 33, INK);
    p.rect(x + 1, y + 1, 23, 31, '#fffdf6');
    p.rect(x + 1, y + 1, 2, 31, '#d9cdb4');
    p.rect(x + 4, y + 4, 18, 18, c);
    if (k === 0) {
      p.rect(x + 9, y + 6, 3, 6, '#fffdf6');
      p.rect(x + 14, y + 6, 3, 6, '#fffdf6');
      p.oval(x + 13, y + 15, 6, 5, '#fffdf6');
      p.rect(x + 11, y + 14, 1, 2, INK);
      p.rect(x + 15, y + 14, 1, 2, INK);
    } else if (k === 1) {
      p.oval(x + 10, y + 10, 4, 4, '#ee4630');
      p.oval(x + 16, y + 10, 4, 4, '#ee4630');
      for (let j = 0; j < 7; j++) p.rect(x + 7 + j, y + 12 + j, 13 - j * 2, 1, '#ee4630');
    } else {
      for (const [a, b] of [
        [13, 8],
        [9, 12],
        [17, 12],
        [11, 17],
        [15, 17]
      ])
        p.oval(x + a, y + b, 3, 3, '#ffffff');
      p.oval(x + 13, y + 13, 2.4, 2.4, '#ffd400');
    }
    for (let i = 0; i < 2; i++) p.rect(x + 6, y + 25 + i * 3, 14 - i * 5, 1, '#b9a583');
  };
  LL.cardOn = card;
  G.card = () =>
    mk(
      92,
      46,
      p => {
        card(p, 4, 9, '#a7d8ee', 0);
        card(p, 34, 5, '#fff2a0', 1);
        card(p, 63, 9, '#8ccb5d', 2);
      },
      0
    );
  /* a flower pot, x is the middle and y the bottom */
  const pot = (p, x, y, c, k) => {
    const s = {
      '#ee4630': ['#a93325', '#ff8a6e'],
      '#4a90bd': ['#2f6a94', '#79b9dc'],
      '#ffd400': ['#c98d1e', '#fff2a0'],
      '#6cb36a': ['#43855a', '#a5d684'],
      '#c9764a': ['#8f4a2c', '#e39a6c'],
      '#ff8fb0': ['#c46f80', '#ffd2de']
    }[c] || ['#8f4a2c', '#e39a6c'];
    for (let j = 0; j < 22; j++) p.rect(round(x - 13 + j * 0.22), y - 22 + j, round(26 - j * 0.44), 1, c);
    for (let j = 0; j < 22; j++) {
      p.rect(round(x - 13 + j * 0.22), y - 22 + j, 4, 1, s[1]);
      p.rect(round(x + 13 - j * 0.22) - 5, y - 22 + j, 5, 1, s[0]);
    }
    p.rect(x - 15, y - 28, 30, 7, c);
    p.rect(x - 15, y - 28, 30, 1, s[1]);
    p.rect(x - 15, y - 28, 4, 7, s[1]);
    p.rect(x + 10, y - 28, 5, 7, s[0]);
    p.rect(x - 13, y - 21, 26, 1, s[0]);
    if (k === 1) for (let i = 0; i < 4; i++) p.oval(x - 7 + i * 5, y - 11 + (i % 2) * 5, 1.8, 1.8, '#fffaf0');
    else if (k === 2) for (const j of [15, 9]) p.rect(x - 11, y - j, 22, 3, '#fffaf0');
    else if (k === 3) {
      p.rect(x - 4, y - 18, 3, 6, '#fffaf0');
      p.rect(x + 2, y - 18, 3, 6, '#fffaf0');
      p.oval(x + 0.5, y - 9, 5.4, 4.4, '#fffaf0');
      p.set(x - 2, y - 10, INK);
      p.set(x + 2, y - 10, INK);
    }
  };
  LL.potOn = pot;
  G.pot = () =>
    mk(80, 42, p => {
      pot(p, 22, 38, '#4a90bd', 1);
      pot(p, 57, 38, '#ffd400', 3);
    });
  const leaves = (p, x, y, n = 22, w = 13) => {
    for (let i = 0; i < n; i++) {
      const a = rnd(i, x, 5) * PI,
        r = 0.4 + rnd(i, x, 6) * 0.6;
      p.oval(x + cos(a) * w * r, y - 3 - sin(a) * w * r, 3.4, 2.8, ['#2f6a3c', '#43854a', '#5fa75a', '#86c86e'][i % 4]);
    }
  };
  LL.leavesOn = leaves;
  G.herb = () =>
    mk(80, 58, p => {
      leaves(p, 22, 28);
      pot(p, 22, 54, '#c9764a', 0);
      leaves(p, 57, 28);
      pot(p, 57, 54, '#c9764a', 0);
      p.rect(50, 40, 14, 8, '#fffaf0');
      p.rect(52, 43, 9, 1, '#6cb36a');
    });
  /* a paper bag of greens, with the top turned over. x is the middle and y the bottom. The greens are the ones from the patch */
  const bag1 = (p, x, y, s = 1, i = 0) => {
    const R = v => round(v * s),
      w = R(28),
      h = R(21),
      l = round(x - w / 2),
      t = y - h,
      g = LL.patchArt.px.plant('green', 3, 1.35 * s, i, 0),
      side = LL.patchArt.px.plant('green', 3, 1.05 * s, i + 1, 0);
    p.blit(side, l - R(1), t - side.h + R(11));
    p.blit(side, l + w - side.w + R(1), t - side.h + R(11), true);
    p.blit(g, round(x - g.w / 2), t - g.h + R(13));
    const q = new Px(w + 2, h + 2);
    q.rect(1, 1, w, h, '#cf9f63');
    q.rect(1, 1, R(5), h, '#e2b87c');
    q.rect(1 + w - R(7), 1, R(7), h, '#ad7d45');
    q.rect(1 + w - R(7), 1, 1, h, '#9a6c38');
    q.rect(1, 1 + h - R(3), w, R(3), '#a87842', 0.6);
    /* the top's been cut with the good scissors */
    for (let k = 0; k < w; k++) if (floor(k / max(1, R(2))) % 2) q.rect(1 + k, 1, 1, max(1, R(2)), '#8a5e30');
    q.rect(1, 1 + R(4), w, 1, '#b78649');
    /* creases */
    for (const [a, b, c] of [
      [6, 8, 5],
      [15, 13, 4],
      [9, 15, 3]
    ])
      q.rect(1 + R(a), 1 + R(b), 1, R(c), '#b98a4e');
    /* and a label, with a leaf on it */
    const a = round(w / 2 - R(5)) + 1,
      b = 1 + R(7);
    q.rect(a, b, R(10), R(9), '#fff8e6');
    q.rect(a, b + R(9) - 1, R(10), 1, '#d9c79c');
    q.oval(a + R(5) - 0.5, b + R(4.5), R(3), R(2.4), '#5fa75a');
    q.rect(a + R(5) - R(2), b + R(4.5), R(4), 1, '#2f6a3c');
    p.blit(q.outline(INK), l - 1, t - 1);
  };
  LL.bagOn = bag1;
  G.bag = () =>
    mk(
      84,
      46,
      p => {
        bag1(p, 23, 44, 1.15, 0);
        bag1(p, 60, 44, 1.15, 2);
      },
      0
    );
  G.flags = () =>
    mk(98, 46, p => {
      for (let i = 0; i < 7; i++) {
        const x = 4 + i * 13,
          y = 7 + sin((i / 6) * PI) * 9,
          c = ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a', '#ff8fb0'][i % 5];
        for (let j = 0; j < 17; j++) p.rect(round(x + j * 0.36), round(y + j), max(1, round(12 - j * 0.72)), 1, c);
        p.rect(x, round(y), 12, 2, '#fffaf0');
        if (i % 2) p.oval(x + 6, y + 7, 1.6, 1.6, '#fffaf0');
        p.rect(x - 1, round(y) - 1, 14, 1, '#a99c84');
      }
    });
  G.toy = () =>
    mk(94, 48, p => {
      /* a willow ball, a stuffed tube and a grass mat */ p.oval(22, 30, 15, 15, '#c98f4a');
      for (let i = 0; i < 7; i++) {
        p.line(9 + i * 2, 18 + i * 4, 35 - i, 22 + i * 3.4, i % 2 ? '#8e5a30' : '#eac27c');
        p.line(12 + i * 3, 42 - i, 16 + i * 3, 17 + i, i % 2 ? '#a9713c' : '#8e5a30');
      }
      p.oval(17, 25, 4, 3, '#f6dda0', 0.5);
      p.rect(44, 27, 24, 14, '#b57a45');
      p.rect(44, 27, 24, 3, '#d9a463');
      p.oval(44, 34, 3, 7, '#8e5a30');
      p.oval(68, 34, 4, 7, '#7a4a26');
      for (let i = 0; i < 8; i++) {
        p.line(68, 30 + i, 74 + rnd(i, 4) * 6, 24 + i * 2.4, i % 2 ? '#d5a946' : '#f0cf73');
        p.line(44, 30 + i, 39 - rnd(i, 5) * 4, 26 + i * 2, i % 2 ? '#d5a946' : '#fae39d');
      }
      p.rect(76, 36, 17, 8, '#d5a946');
      for (let i = 0; i < 6; i++) p.rect(76 + i * 3, 36, 1, 8, '#a87a2a');
    });
  /* three tickets in a fan, with two words on the one in front */
  const tickets = (back, mid, front, ink, l) =>
    mk(98, 56, p => {
      for (const [x, y, c] of [
        [32, 1, back],
        [20, 8, mid],
        [8, 16, front]
      ]) {
        p.rect(x, y, 56, 34, c);
        p.rect(x, y, 56, 2, '#ffffff', 0.5);
        p.rect(x + 42, y + 2, 1, 30, '#17131d', 0.35);
        for (let j = 3; j < 32; j += 4) p.rect(x + 42, y + j, 1, 2, c);
        p.rect(x, y + 33, 56, 1, '#17131d', 0.25);
        if (x === 8) l.forEach((w, i) => LL.text(p, w, x + 6, y + 5 + i * 12, ink));
      }
    });
  G.night = () => tickets('#a7d8ee', '#ff8fb0', '#ffd400', '#7a2422', ['MUSIC', 'NIGHT']);
  G.picnic = () => tickets('#ffe58a', '#ff8fb0', '#a5d684', '#1d3d33', ['THE', 'PICNIC']);
  G.poetry = () => tickets('#a5d684', '#ffe58a', '#e6d5f0', '#5a3a6b', ['POEMS', 'TODAY']);
  G.fair = () => tickets('#ffd400', '#a7d8ee', '#ff9f8a', '#6b1d1b', ['THE', 'FAIR']);
  G.dance = () => tickets('#ff8fb0', '#cdb4dc', '#a7d8ee', '#1f2a4d', ['DANCE', 'NIGHT']);
  G.tea = () =>
    mk(104, 52, p => {
      p.oval(28, 32, 19, 15, '#80609a');
      p.oval(21, 26, 7, 5, '#a688bd');
      p.rect(44, 25, 11, 5, '#80609a');
      p.rect(51, 17, 4, 10, '#80609a');
      p.rect(4, 24, 4, 15, '#5a3a6b');
      p.rect(4, 24, 8, 3, '#5a3a6b');
      p.rect(4, 37, 8, 3, '#5a3a6b');
      p.oval(28, 17, 11, 3, '#5a3a6b');
      p.oval(28, 13, 3, 3, '#ffd400');
      p.oval(68, 45, 13, 4, '#dfe6ee');
      p.rect(60, 30, 17, 11, '#ffffff');
      p.oval(68, 41, 8, 3, '#ffffff');
      p.oval(68, 30, 8.4, 2.4, '#b9772f');
      p.rect(77, 32, 4, 2, '#dfe6ee');
      p.rect(80, 33, 2, 5, '#dfe6ee');
      p.rect(60, 34, 17, 2, '#ff8fb0');
      for (const [x, y] of [
        [90, 44],
        [94, 39],
        [87, 38]
      ]) {
        p.oval(x, y, 6, 4, '#d9a463');
        p.oval(x, y - 1, 5, 3, '#eac27c');
        p.set(x - 2, y - 1, '#8e5a30');
        p.set(x + 1, y, '#8e5a30');
      }
    });
  /* two sheets of paper on the desk: what the vet costs, and what a family pays towards it */
  G.fee = () =>
    mk(120, 78, p => {
      p.rect(6, 10, 46, 62, '#fffdf6');
      p.rect(6, 10, 46, 14, '#a7d8ee');
      LL.text(p, 'Vet', 10, 11, '#1f4a6b');
      for (let i = 0; i < 4; i++) p.rect(11, 29 + i * 5, 36 - (i % 2) * 9, 1, '#b9a583');
      p.rect(9, 52, 40, 16, '#ffe1d6');
      LL.text(p, '£188', 14, 54, '#a93325');
      p.rect(62, 4, 52, 68, '#fffdf6');
      p.rect(62, 4, 52, 14, '#8ccb5d');
      LL.text(p, 'Home', 66, 5, '#23502f');
      p.rect(67, 22, 18, 18, '#a7d8ee');
      p.rect(72, 24, 2, 5, '#fffdf6');
      p.rect(77, 24, 2, 5, '#fffdf6');
      p.oval(75.5, 33, 5, 4.4, '#fffdf6');
      p.set(74, 32, INK);
      p.set(77, 32, INK);
      for (let i = 0; i < 4; i++) p.rect(89, 24 + i * 5, 20 - (i % 2) * 6, 1, '#b9a583');
      p.oval(103, 60, 7, 7, '#ee4630', 0.75);
      p.oval(103, 60, 5, 5, '#fffdf6');
      p.oval(101, 59, 2, 2, '#ee4630');
      p.oval(105, 59, 2, 2, '#ee4630');
      for (let j = 0; j < 4; j++) p.rect(99 + j, 60 + j, 9 - j * 2, 1, '#ee4630');
    });

  /* the table itself, and what is behind it. kind: cake | boot | made | night | tea | fee */
  const HILLS = {
    winter: ['#d5e0ea', '#e6eef5', '#bccad8'],
    autumn: ['#a8903f', '#bca352', '#8c7734'],
    dark: ['#233b46', '#2a4650', '#1f3540'],
    darkwinter: ['#5d6d96', '#6f80aa', '#4f5e85']
  };
  G.table = (w, h, kind, ty, k, se) => {
    const p = new Px(w, h);
    if (kind === 'fee') {
      p.blit(LL.Close.art.room(w, h, { fy: ty - 4, wx: w - 111 }), 0, 0);
      LL.planks(p, 0, ty, w, h - ty, ['#5a3d31', '#8b6248', '#a87a58', '#bd9069'], 0, 21);
      p.rect(0, ty, w, 3, '#d9a463');
      p.rect(0, ty + 3, w, 1, INK);
      return p;
    }
    const night = kind === 'night',
      cl = ['#24305f', '#2f3d74', '#3f5090'],
      hill = HILLS[night ? (se === 'winter' ? 'darkwinter' : 'dark') : se] || ['#6ba155', '#7db565', '#578b48'];
    if (kind === 'tea') {
      p.rect(0, 0, w, ty, '#f6d5d5');
      for (let x = 0; x < w; x += 26) p.rect(x, 0, 13, ty, '#fff0ee');
      p.rect(0, ty - 26, w, 26, '#e9b8bb');
      p.rect(0, ty - 27, w, 2, '#c98f95');
      for (const x of [w * 0.1, w * 0.78]) {
        p.rect(x - 3, 13, 84, 56, INK);
        p.rect(x, 16, 78, 50, '#fffaf0');
        LL.Weather.hole(p, round(x + 4), 20, 70, 42);
        p.rect(x + 37, 20, 3, 42, '#fffaf0');
        p.rect(x + 4, 39, 70, 3, '#fffaf0');
      }
    } else {
      if (night) {
        for (let y = 0; y < ty; y++) p.rect(0, y, w, 1, y < ty * 0.42 ? cl[0] : y < ty * 0.74 ? cl[1] : cl[2]);
        if (!['rain', 'snow', 'cloud'].includes(k))
          for (let i = 0; i < 40; i++) p.set(rnd(i, 1, 8) * w, rnd(i, 2, 8) * ty * 0.6, '#fff6df');
      } else LL.Weather.sky(p, w, ty, k);
      for (let i = 0; i * 52 < w + 40; i++) p.oval(20 + i * 52, ty - 14, 36, 20 + rnd(i, 2, 8) * 12, hill[i % 2]);
      p.rect(0, ty - 18, w, 18, hill[0]);
      for (let i = 0; i < w; i += 2)
        p.rect(rnd(i, 5, 8) * w, ty - 17 + rnd(i, 6, 8) * 16, 2, 1, i % 4 ? hill[2] : hill[1]);
      const n = Math.ceil(w / 29);
      for (let i = 0; i < n; i++) {
        const x = i * 29,
          y = round(5 + sin((i / n) * PI) * 12);
        p.rect(x, y, 29, 1, INK);
        if (night) {
          p.rect(x + 13, y + 1, 1, 2, INK);
          p.oval(x + 13.5, y + 6, 9, 9, '#ffd98a', 0.16);
          p.oval(x + 13.5, y + 5, 3, 3.4, ['#ffd98a', '#ff8fb0', '#a7d8ee', '#fff2a0'][i % 4]);
        } else
          for (let j = 0; j < 13; j++)
            p.rect(
              x + 5 + j * 0.7,
              y + 1 + j,
              18 - j * 1.4,
              1,
              ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a', '#ff8fb0'][i % 5]
            );
      }
    }
    const c = {
      cake: ['#c4453a', '#e89a90', '#fffaf0'],
      boot: ['#4a90bd', '#a3c9e2', '#fffaf0'],
      made: ['#5fa06a', '#abd2a8', '#fffaf0'],
      night: ['#5a3a6b', '#80609a', '#a688bd'],
      tea: ['#80609a', '#c7b3d4', '#fffaf0']
    }[kind] || ['#c4453a', '#e89a90', '#fffaf0'];
    p.rect(0, ty, w, h - ty, c[0]);
    for (let y = 0; ty + y < h; y += 14)
      for (let x = 0; x < w; x += 14) {
        const a = (x / 14) % 2,
          b = (y / 14) % 2;
        if (a || b) p.rect(x, ty + y, 14, 14, a && b ? c[2] : c[1]);
      }
    p.rect(0, ty - 1, w, 2, INK);
    return p;
  };
  /* a paper label with a price on it */
  G.tag = s => {
    const w = LL.width(s) + 10,
      p = new Px(w, 17);
    p.rect(0, 0, w, 17, INK);
    p.rect(1, 1, w - 2, 15, '#fffaf0');
    p.rect(1, 14, w - 2, 2, '#e3d3b0');
    LL.text(p, s, 5, 2, '#a93325');
    return p;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
