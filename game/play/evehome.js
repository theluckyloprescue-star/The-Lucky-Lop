/* The Lucky Lop: evenings at yours, and round the pens. The telly and its fifteen films, the kitchen, your bed, Brenda's soup, and the yard by torchlight.
   The house itself is in eveart.js, and the words are in words/evening.js. The films are in the same order as D.FILMS */
(LL => {
  const { Px, INK, rnd, thing } = LL,
    W = LL.World,
    S = globalThis.Sim,
    E = LL.Eve,
    { round, floor, min, max, sin, cos, PI, abs } = Math,
    { spr, rects, HOME, dim, man, bun, put, steam, glow, F, R, WOOD, DARK, CREAM, sprite, tree, LIT, NIGHT, slide } =
      E.kit;
  const got = k => ((W.g.nights && W.g.nights.got) || {})[k] || 0,
    MINE = { brick: 'cream', roof: 'tile', chim: 0.82 };

  /* ---------- things for a house ---------- */
  /* kitchen cupboards in a row, w across, with a worktop on. (X, Y) is the top left of the worktop, and they're 28 tall */
  F.units = (p, X, Y, w, c, top = ['#8c93a5', '#cbd2de', '#eef2f7']) => {
    p.rect(X - 1, Y - 1, w + 2, 30, INK);
    p.rect(X, Y + 4, w, 22, c[1]);
    const n = max(1, round(w / 22)),
      e = w / n;
    for (let i = 0; i < n; i++) {
      const x = round(X + i * e),
        d = round(X + (i + 1) * e) - x;
      p.rect(x, Y + 4, 1, 22, c[0]);
      p.rect(x + 3, Y + 7, d - 6, 16, c[2]);
      p.rect(x + 3, Y + 7, d - 6, 1, c[3]);
      p.rect(x + 3, Y + 22, d - 6, 1, c[0]);
      p.rect(i % 2 ? x + 4 : x + d - 7, Y + 11, 2, 4, '#c98d1e');
    }
    p.rect(X, Y + 26, w, 2, c[0]);
    p.rect(X - 1, Y, w + 2, 3, top[1]);
    p.rect(X - 1, Y, w + 2, 1, top[2]);
    p.rect(X - 1, Y + 3, w + 2, 1, top[0]);
  };
  /* a cooker with its light on */
  F.cooker = (p, X, Y, c, on) => {
    p.rect(X - 1, Y - 1, 36, 31, INK);
    p.rect(X, Y, 34, 28, c[1]);
    p.rect(X, Y, 34, 2, '#47506a');
    p.rect(X, Y + 2, 34, 5, c[2]);
    for (let i = 0; i < 5; i++) p.rect(X + 4 + i * 6, Y + 3, 3, 3, INK);
    p.rect(X + 3, Y + 9, 28, 14, INK);
    p.rect(X + 4, Y + 10, 26, 12, on ? '#f0872c' : '#33384c');
    if (on) (p.rect(X + 4, Y + 17, 26, 5, '#ffc566'), p.rect(X + 4, Y + 15, 26, 1, '#8a4a1c'));
    p.rect(X + 5, Y + 24, 24, 2, '#eef2f7');
    p.rect(X + 1, Y + 28, 32, 1, c[0]);
    for (const x of [X + 4, X + 20]) p.rect(x, Y - 2, 10, 2, INK);
  };
  F.pan = (c, w = 15, h = 9) =>
    sprite(w + 10, h + 5, p => {
      p.rect(1, 4, w, h - 1, c[1]);
      p.rect(1, 4, w, 2, c[2]);
      p.rect(1, h + 1, w, 2, c[0]);
      p.rect(w + 1, 5, 7, 2, INK);
      p.rect(3, 2, w - 4, 2, c[2]);
      p.rect(round(w / 2) - 1, 1, 3, 1, INK);
    });
  F.radiator = (p, X, Y, w) => {
    p.rect(X - 1, Y - 1, w + 2, 20, INK);
    p.rect(X, Y, w, 18, '#dfe4ec');
    for (let i = 0; i < w; i += 4) (p.rect(X + i, Y, 1, 18, '#aab3c4'), p.rect(X + i + 1, Y + 1, 1, 15, '#ffffff'));
    p.rect(X, Y, w, 1, '#ffffff');
    p.rect(X, Y + 16, w, 2, '#aab3c4');
  };
  /* w across and h tall, full of books */
  F.bookcase = (p, X, Y, w, h, seed = 1, wood = WOOD) => {
    p.rect(X - 1, Y - 1, w + 2, h + 2, INK);
    p.rect(X, Y, w, h, wood[2]);
    p.rect(X, Y, w, 2, wood[4]);
    const n = floor((h - 3) / 16);
    for (let i = 0; i < n; i++) {
      const y = Y + 3 + i * 16;
      p.rect(X + 3, y, w - 6, 14, wood[0]);
      let x = X + 4;
      for (let k = 0; x < X + w - 7; k++) {
        const bw = 3 + floor(rnd(k, i + seed, 1) * 3),
          bh = 8 + floor(rnd(k, i + seed, 2) * 5),
          c = ['#c4453a', '#2f6d94', '#4b9150', '#c98d1e', '#7a4a8c', '#e9dfc4', '#33506e', '#d58bb0'][
            floor(rnd(k, i + seed, 3) * 8)
          ];
        if (rnd(k, i + seed, 4) > 0.86) {
          x += 5;
          continue;
        }
        if (x + bw > X + w - 4) break;
        p.rect(x, y + 14 - bh, bw - 1, bh, c);
        p.rect(x, y + 16 - bh, bw - 1, 1, '#ffe27a', 0.55);
        p.rect(x + bw - 1, y + 14 - bh, 1, bh, INK, 0.6);
        x += bw;
      }
      p.rect(X + 1, y + 14, w - 2, 2, wood[3]);
    }
  };
  F.door = (p, X, Y, c, f) => {
    p.rect(X - 4, Y - 4, 42, 66, INK);
    p.rect(X - 3, Y - 3, 40, 65, CREAM[2]);
    p.rect(X - 3, Y - 3, 40, 1, CREAM[3]);
    p.rect(X, Y, 34, 62, c[1]);
    p.rect(X, Y, 1, 62, c[2]);
    for (const [a, b, h] of [
      [4, 5, 22],
      [19, 5, 22],
      [4, 33, 24],
      [19, 33, 24]
    ]) {
      p.rect(X + a, Y + b, 11, h, c[0]);
      p.rect(X + a + 1, Y + b + 1, 10, h - 1, c[2]);
      p.rect(X + a + 1, Y + b + 1, 9, h - 2, c[1]);
    }
    p.rect(X + 29, Y + 30, 3, 3, '#ffd400');
    f && f(X, Y);
  };
  /* a lamp on a tall stand */
  F.standard = (p, X, Y, c) => {
    p.rect(X, Y + 14, 2, 56, WOOD[1]);
    p.rect(X, Y + 14, 1, 56, WOOD[3]);
    p.oval(X + 1, Y + 71, 8, 2.4, WOOD[1]);
    p.oval(X + 1, Y + 70, 8, 2, WOOD[3]);
    for (let j = 0; j < 15; j++) p.rect(X + 1 - 6 - j * 0.45, Y + j, 12 + j * 0.9, 1, c[j < 2 ? 2 : j < 11 ? 1 : 0]);
    p.rect(X - 6, Y - 1, 14, 1, INK);
    p.rect(X - 12, Y + 15, 26, 1, INK);
  };
  F.wireless = () =>
    sprite(24, 17, p => {
      p.rect(2, 4, 20, 11, WOOD[2]);
      p.rect(2, 4, 20, 1, WOOD[4]);
      p.rect(4, 6, 9, 7, '#d9c49a');
      for (let i = 0; i < 4; i++) p.rect(4 + i * 2 + 1, 6, 1, 7, '#8a6d3b');
      p.rect(15, 6, 5, 3, '#ffd98a');
      p.rect(15, 11, 2, 2, INK);
      p.rect(18, 11, 2, 2, INK);
      p.line(18, 3, 22, 0, '#cbd2de');
    });

  /* ---------- fifteen films. Each is 100 by 48. q.r is a block, q.o a circle, q.sky a few colours from the top down ----------
     c: the light it throws on the room */
  const brush = (x, X, Y) => ({
      r(a, b, w, h, c, o = 1) {
        if (w <= 0 || h <= 0) return;
        x.globalAlpha = o;
        x.fillStyle = c;
        x.fillRect(X + round(a), Y + round(b), round(w) || 1, round(h) || 1);
        x.globalAlpha = 1;
      },
      o(a, b, rx, ry, c, o = 1) {
        x.globalAlpha = o;
        x.fillStyle = c;
        for (let j = -floor(ry); j <= ry; j++) {
          const w = rx * Math.sqrt(max(0, 1 - (j / (ry + 0.4)) ** 2));
          x.fillRect(X + round(a - w), Y + round(b + j), max(1, round(w * 2)), 1);
        }
        x.globalAlpha = 1;
      },
      sky(c, h = 48) {
        const n = c.length;
        for (let i = 0; i < n; i++) {
          this.r(0, (h * i) / n, 100, h / n + 1, c[i]);
          if (i) for (let a = i % 2; a < 100; a += 2) this.r(a, (h * i) / n - 1, 1, 1, c[i]);
        }
      }
    }),
    /* somebody small, in one colour: head, body, legs that walk */
    bod = (q, X, Y, c, s = 0, k = 1) => {
      q.o(X, Y - 11 * k, 2 * k, 2 * k, c[0]);
      q.r(X - 2 * k, Y - 9 * k, 4 * k, 5 * k, c[1]);
      q.r(X - 2 * k + (s ? 1 : 0), Y - 4 * k, 1.5 * k, 4 * k, c[2] || c[1]);
      q.r(X + 0.7 * k - (s ? 1 : 0), Y - 4 * k, 1.5 * k, 4 * k, c[2] || c[1]);
    };
  const FILM = [
    /* The Last Tractor */
    {
      c: '#f08a4b',
      f(q, t) {
        q.sky(['#3b2450', '#6f3560', '#b94e5a', '#ee834a', '#ffc66b']);
        q.o(72, 30, 9, 9, '#ffe9a0');
        q.r(0, 34, 100, 14, '#3a1f2c');
        for (let i = 0; i < 9; i++) q.r(0, 35 + i * i * 0.2, 100, 1, '#5a2f36', 0.6);
        const X = 18 + ((t * 3.2) % 96),
          b = floor(t * 6) % 2;
        q.r(X, 25 - b, 14, 6, '#1a0f1c');
        q.r(X + 1, 18 - b, 6, 8, '#1a0f1c');
        q.r(X + 2, 20 - b, 4, 3, '#c85a55');
        q.r(X + 10, 20 - b, 1, 5, '#1a0f1c');
        q.o(X + 3, 32, 5, 5, '#1a0f1c');
        q.o(X + 3, 32, 2, 2, '#7a3b45');
        q.o(X + 13, 34, 3, 3, '#1a0f1c');
        for (let i = 0; i < 3; i++)
          q.o(X + 10 - i * 4 - ((t * 5) % 4), 17 - i * 3, 1 + i, 1 + i, '#e9b9a0', 0.6 - i * 0.15);
        bod(q, 11, 41, ['#1a0f1c', '#1a0f1c']);
        q.r(13, floor(t * 2) % 2 ? 26 : 28, 1, 6, '#1a0f1c');
      }
    },
    /* The Long Grass. They've got the ears wrong */
    {
      c: '#9ccf6a',
      f(q, t) {
        q.sky(['#8fc9ec', '#b5def2', '#dff0dc']);
        q.o(80, 12, 6, 6, '#fff2c4');
        q.r(0, 30, 100, 18, '#5f9a4a');
        for (const [X, y, c, k] of [
          [34, 30 + sin(t * 1.3), ['#a8784a', '#c99a68'], 1],
          [62, 31 + sin(t * 1.1 + 2), ['#8c8c98', '#b6b6c2'], -1]
        ]) {
          q.o(X, y + 6, 10, 7, c[0]);
          q.o(X + 7 * k, y - 2, 6, 5, c[1]);
          q.r(X + 3 * k - (k < 0 ? 2 : 0), y - 8, 9, 3, c[0]);
          q.r(X + 8 * k - (k < 0 ? 8 : 0), y - 9, 9, 3, c[1]);
          q.r(X + 9 * k, y - 3, 2, 2, '#1a0f1c');
          q.r(X + 12 * k, y, 1, 1, '#e2817f');
        }
        for (let i = 0; i < 50; i++) {
          const a = i * 2 + rnd(i, 1, 3) * 2,
            h = 8 + rnd(i, 2, 3) * 13,
            s = sin(t * 1.4 + i * 0.4) * 2;
          q.r(a + s, 48 - h, 1, h * 0.5, i % 3 ? '#79b155' : '#a4cf6c');
          q.r(a, 48 - h * 0.5, 2, h * 0.5, i % 3 ? '#4b8a3c' : '#69a24c');
        }
      }
    },
    /* Murder at the Village Fete */
    {
      c: '#c9b6e6',
      f(q, t) {
        const fl = t % 5 > 4.75 || (t % 5 > 4.5 && t % 5 < 4.6);
        q.sky(fl ? ['#e8e4ff', '#d5cff5', '#bdb6e6'] : ['#241d3d', '#35294f', '#4d3a5e']);
        q.r(0, 35, 100, 13, fl ? '#8fae6c' : '#2f4a35');
        /* the tent, and flags */
        for (let i = 0; i < 9; i++) q.r(56 + i * 4, 16, 4, 20, i % 2 ? '#c4453a' : '#f1e6cf');
        for (let j = 0; j < 9; j++) q.r(56 + j * 2, 16 - j, 36 - j * 4, 1, '#c4453a');
        q.r(71, 22, 7, 14, '#1a0f1c');
        for (let i = 0; i < 12; i++)
          q.r(i * 9 + 2, 6 + abs(((i * 9) % 50) - 25) * 0.12, 5, 4, ['#ffd400', '#ee4630', '#4a90bd'][i % 3]);
        /* a pair of legs behind the tombola, and what's certainly jam */
        q.o(26, 40, 13, 3, '#8f1f2c');
        q.r(28, 36, 13, 3, '#33384c');
        q.r(40, 34, 3, 5, '#1a0f1c');
        q.r(12, 26, 16, 12, '#7a4a2c');
        q.o(20, 25, 7, 5, '#c98d1e');
        for (let i = 0; i < 4; i++) q.r(15 + ((i * 4 + t * 7) % 12), 21, 1, 9, '#8a5a12');
        /* the detective */
        const X = 52 + sin(t * 0.7) * 5;
        bod(q, X, 45, ['#e8b98f', '#8a7a5a', '#5a4a36'], floor(t * 3) % 2);
        q.r(X - 3, 31, 7, 2, '#5a4a36');
        q.o(X - 7, 38, 3, 3, '#cbd2de');
        q.o(X - 7, 38, 2, 2, '#6f8a9c');
      }
    },
    /* Love on the 4.15 */
    {
      c: '#e8a08a',
      f(q, t) {
        q.r(0, 0, 100, 48, '#6b2f36');
        q.r(0, 0, 100, 4, '#8f434a');
        /* the window, and England going past it */
        q.r(16, 6, 68, 27, '#2a1622');
        q.r(18, 8, 64, 23, '#f3c08a');
        q.r(18, 8, 64, 6, '#f7d9a0');
        for (let i = 0; i < 9; i++) {
          const a = 18 + ((((i * 15 - t * 26) % 134) + 134) % 134) - 40;
          for (let k = 0; k < 8; k++) if (a + k >= 18 && a + k < 82) q.r(a + k, 22 - (4 - abs(k - 4)), 1, 9, '#7a5a5e');
        }
        q.r(18, 25, 64, 6, '#94786a');
        /* the two of them */
        const n = 3 * (0.5 - 0.5 * cos(min(PI, (t % 14) * 0.3)));
        q.o(30 + n, 24, 6, 7, '#3a241e');
        q.o(32 + n, 25, 5, 6, '#e8b98f');
        q.r(22 + n, 32, 16, 16, '#2f5a72');
        q.o(70 - n, 24, 6, 7, '#8a3a24');
        q.o(68 - n, 25, 5, 6, '#c98f68');
        q.r(62 - n, 32, 16, 16, '#d5a946');
        q.r(35 + n, 24, 1, 1, '#1a0f1c');
        q.r(64 - n, 24, 1, 1, '#1a0f1c');
        q.r(0, 40, 100, 8, '#4a1f26');
        if (t % 14 > 8) {
          const y = 12 - ((t % 14) - 8);
          q.r(47, y + 6, 3, 3, '#ff6a7a');
          q.r(51, y + 6, 3, 3, '#ff6a7a');
          q.r(48, y + 8, 5, 3, '#ff6a7a');
          q.r(50, y + 11, 1, 1, '#ff6a7a');
        }
      }
    },
    /* The Haunted Bungalow. The ghost's always just in the next room */
    {
      c: '#8f9be0',
      f(q, t) {
        q.sky(['#0f1230', '#181c44', '#262a58']);
        q.o(84, 10, 6, 6, '#e8e4c4');
        q.o(87, 9, 5, 5, '#141838');
        q.r(0, 40, 100, 8, '#14202c');
        for (let j = 0; j < 8; j++) q.r(6 - j * 0.6, 22 - j, 88 + j * 1.2 - j * 2, 1, '#2a1d2c');
        q.r(8, 22, 84, 19, '#4a3a4c');
        q.r(46, 27, 8, 14, '#2a1d2c');
        const at = floor(t / 2.2) % 4;
        [13, 29, 59, 75].forEach((X, i) => {
          q.r(X, 26, 11, 10, '#1a0f1c');
          q.r(X + 1, 27, 9, 8, i === at ? '#ffd98a' : '#2b3358');
          if (i === at) bod(q, X + 5 + sin(t * 3), 40, ['#5a3a36', '#5a3a36']);
          if (i === (at + 1) % 4) {
            const y = sin(t * 4);
            q.o(X + 5.5, 30 + y, 3, 3, '#f1f4ff', 0.92);
            q.r(X + 2.5, 30 + y, 6, 5 - y, '#f1f4ff', 0.92);
            q.r(X + 4, 29 + y, 1, 2, '#1a0f1c');
            q.r(X + 7, 29 + y, 1, 2, '#1a0f1c');
          }
          q.r(X, 36, 11, 5, '#4a3a4c');
          q.r(X + 5, 26, 1, 10, '#1a0f1c');
        });
      }
    },
    /* Attack of the Giant Marrow. You can see the string */
    {
      c: '#b8d8a0',
      f(q, t) {
        q.sky(['#59605a', '#7d857b', '#a5ab9c']);
        q.r(0, 38, 100, 10, '#4a4f46');
        /* the church */
        q.r(66, 22, 22, 17, '#6f746b');
        q.r(60, 14, 9, 25, '#7d8278');
        for (let j = 0; j < 10; j++) q.r(60 + j * 0.45, 13 - j, 9 - j * 0.9, 1, '#4a4f46');
        q.r(63, 20, 3, 5, '#33382f');
        q.r(74, 28, 4, 6, '#33382f');
        const y = 14 + abs(sin(t * 1.7)) * -7 + 9,
          X = 34 + sin(t * 0.5) * 7;
        q.r(X - 9, 0, 1, y, '#e8ebdf');
        q.r(X + 11, 0, 1, y, '#e8ebdf');
        q.o(X, y + 5, 22, 10, '#2a3a22');
        q.o(X, y + 5, 21, 9, '#4f8a3a');
        for (let i = -2; i < 3; i++)
          q.r(X - 18 + abs(i) * 3, y + 5 + i * 3.4, 36 - abs(i) * 6, 1, i % 2 ? '#a8d47a' : '#2f6a2c');
        q.r(X + 20, y + 2, 4, 3, '#2a3a22');
        q.o(X - 9, y + 3, 2.4, 2.4, '#fffaf0');
        q.r(X - 9, y + 3, 2, 2, '#1a0f1c');
        q.o(X - 1, y + 3, 2.4, 2.4, '#fffaf0');
        q.r(X - 1, y + 3, 2, 2, '#1a0f1c');
        q.r(X - 10, y + 9, 11, 2, '#1a0f1c');
        for (let i = 0; i < 5; i++) {
          const a = ((i * 23 + t * 17) % 118) - 8;
          bod(
            q,
            a,
            46 - (floor(t * 8 + i) % 2),
            ['#e8ebdf', i % 2 ? '#8a9082' : '#c2c7b8', '#33382f'],
            floor(t * 8 + i) % 2,
            0.7
          );
          q.r(a - 2, 36, 1, 3, '#e8ebdf');
          q.r(a + 2, 36, 1, 3, '#e8ebdf');
        }
      }
    },
    /* The Goose Who Would Be King */
    {
      c: '#ffd6ea',
      f(q, t) {
        q.sky(['#ff9fc4', '#ffb9cc', '#ffd9c8', '#fff0c8']);
        for (const [a, w] of [
          [58, 10],
          [72, 14],
          [88, 9]
        ]) {
          q.r(a, 40 - w * 1.5, w, w * 1.5, '#b79be0');
          for (let j = 0; j < w; j += 3) q.r(a + j, 38 - w * 1.5, 2, 2, '#b79be0');
          q.r(a + w / 2 - 1, 32, 3, 4, '#7a5cae');
        }
        q.o(20, 52, 40, 14, '#8fd86a');
        q.o(80, 54, 40, 14, '#74c455');
        const b = abs(sin(t * 4)) * 2,
          X = 34,
          near = t % 16 > 9;
        /* the goose, with the crown on, and then without it */
        q.o(X, 36 - b, 9, 6, '#ffffff');
        q.r(X + 5, 22 - b, 4, 13, '#ffffff');
        q.o(X + 8, 21 - b, 4, 3, '#ffffff');
        q.r(X + 11, 21 - b, 5, 2, '#ff9a2e');
        q.r(X + 9, 20 - b, 1, 1, '#1a0f1c');
        q.r(X - 11, 32 - b, 4, 3, '#ffffff');
        q.r(X - 2, 41, 2, 4, '#ff9a2e');
        q.r(X + 3, 41, 2, 4, '#ff9a2e');
        const k = near ? min(1, ((t % 16) - 9) / 2) : 0,
          cx = X + 5 + k * 21,
          cy = 15 - b * (1 - k) + k * 12 - sin(k * PI) * 7;
        q.r(cx, cy, 7, 3, '#ffcf1e');
        for (const i of [0, 3, 6]) q.r(cx + i, cy - 2, 1, 2, '#ffcf1e');
        q.r(cx + 3, cy + 1, 1, 1, '#ee4630');
        /* the duck */
        q.o(62, 39, 6, 4, '#ffd54a');
        q.o(61, 33, 3.4, 3, '#4b9150');
        q.r(55, 33, 4, 2, '#ff9a2e');
        q.r(60, 32, 1, 1, '#1a0f1c');
        q.r(61, 43, 2, 3, '#ff9a2e');
      }
    },
    /* Fence. Nobody speaks */
    {
      c: '#d5dfe8',
      f(q, t) {
        q.sky(['#a9bccb', '#c3d1da', '#dbe3e4']);
        q.r(0, 34, 100, 14, '#7c9468');
        const n = (t / 5) % 11;
        for (let i = 0; i < 11; i++) {
          const c = i < floor(n) ? ['#f4f6f2', '#d5dcd6'] : ['#9a7a58', '#7c5f43'],
            d = i === floor(n) ? (n % 1) * 24 : 0;
          q.r(3 + i * 9, 16, 7, 24, c[0]);
          q.r(3 + i * 9, 16, 1, 24, c[1]);
          q.r(5 + i * 9, 14, 3, 2, c[0]);
          if (d) q.r(3 + i * 9, 16, 7, d, '#f4f6f2');
        }
        q.r(0, 20, 100, 2, '#8a6d4e');
        q.r(0, 33, 100, 2, '#8a6d4e');
        const X = 3 + floor(n) * 9 + 12,
          up = sin(t * 3) * 3;
        bod(q, X, 47, ['#e0b08a', '#33506e', '#5a5044'], 0, 1.35);
        q.r(X - 3, 30, 7, 2, '#8a7a5a');
        q.r(X - 8, 30 + up, 6, 2, '#33506e');
        q.r(X - 10, 27 + up, 2, 5, '#5a5044');
        q.r(X + 6, 42, 5, 5, '#8c93a5');
        q.r(X + 6, 42, 5, 1, '#f4f6f2');
      }
    },
    /* Fast Vans 6 */
    {
      c: '#ffae5a',
      f(q, t) {
        q.sky(['#2b1a3c', '#6a2a4a', '#c4502f', '#ff9a3a']);
        for (let i = 0; i < 12; i++)
          q.r(((((i * 13 - t * 30) % 130) + 130) % 130) - 15, 12 + (i % 4) * 3, 9, 16, '#2a1628');
        q.r(0, 28, 100, 20, '#3a3444');
        for (let i = 0; i < 8; i++) q.r(((((i * 16 - t * 130) % 128) + 128) % 128) - 16, 37, 9, 2, '#ffe27a');
        const van = (X, y, c) => {
          const b = floor(t * 16) % 2;
          q.r(X, y - 14 - b, 25, 12, c[0]);
          q.r(X, y - 14 - b, 25, 2, '#ffffff');
          q.r(X + 25, y - 10 - b, 6, 8, c[0]);
          q.r(X + 22, y - 12 - b, 5, 5, '#33506e');
          q.r(X, y - 6 - b, 31, 1, c[1]);
          for (const w of [6, 24]) (q.o(X + w, y - 1, 3, 3, '#1a0f1c'), q.o(X + w, y - 1, 1, 1, '#cbd2de'));
          for (let i = 0; i < 3; i++) q.r(X - 9 - ((t * 60 + i * 7) % 18), y - 12 + i * 4, 8, 1, '#ffffff', 0.7);
          q.r(X - 5 - b * 2, y - 4, 5 + b * 2, 2, '#ffd400');
        };
        const k = sin(t * 0.9);
        van(30 + k * 9, 35, ['#d5dbe4', '#c4453a']);
        van(38 - k * 12, 47, ['#f1f4f8', '#2f6d94']);
        const z = t % 7;
        if (z > 6.2) {
          const r = (z - 6.2) * 40;
          q.o(14, 28, r, r * 0.8, '#ffd400', 0.9 - (z - 6.2));
          q.o(14, 28, r * 0.6, r * 0.5, '#fffaf0', 0.9 - (z - 6.2));
        }
      }
    },
    /* The Duchess of Crumble */
    {
      c: '#dcebb8',
      f(q, t) {
        q.sky(['#a6cfe8', '#c6e0ea', '#e8eedc']);
        q.r(0, 34, 100, 14, '#74a552');
        q.r(30, 10, 66, 26, '#d8c39a');
        q.r(30, 8, 66, 3, '#efe0bf');
        for (let i = 0; i < 6; i++) {
          q.r(36 + i * 10, 14, 5, 7, '#6f8a9c');
          q.r(36 + i * 10, 25, 5, 8, '#6f8a9c');
        }
        /* the only window that's open, and who's in it */
        q.r(54, 12, 9, 11, '#3a2a3c');
        q.o(58.5, 15.5, 2, 2, '#f0c8a8');
        q.r(56.5, 12, 4, 2, '#f1e6cf');
        q.r(55.5, 18, 6, 5, '#c97fa6');
        if (floor(t) % 4 > 1) q.r(61, 17 + (floor(t * 3) % 2), 3, 2, '#ffffff');
        /* a very good hedge */
        const s = floor(t * 2.4) % 2;
        q.o(19, 34, 14, 11, '#2f6a3c');
        q.o(17, 31, 10, 8, '#3f8a4a');
        q.o(14, 28, 5, 4, '#5fae5c');
        q.o(14, 19, 5, 5, '#2f6a3c');
        q.o(13, 18, 3.6, 3.6, '#3f8a4a');
        bod(q, 41, 46, ['#e0b08a', '#8a6a3a', '#4a5a72'], 0, 1.25);
        q.r(38, 31, 7, 2, '#d8b25a');
        q.r(32, 35 - s, 7, 1, '#cbd2de');
        q.r(32, 37 + s, 7, 1, '#cbd2de');
        for (let i = 0; i < 4; i++) q.r(28 + i * 2, 38 + ((t * 9 + i * 5) % 9), 1, 1, '#8fd86a');
      }
    },
    /* Captain Cardigan */
    {
      c: '#a8c4ff',
      f(q, t) {
        q.sky(['#2a3f8a', '#4a68b8', '#8aa6dc', '#cfdcf2']);
        for (let i = 0; i < 14; i++) {
          const a = ((((i * 11 - t * 14) % 154) + 154) % 154) - 20,
            h = 9 + rnd(i, 1, 5) * 16;
          q.r(a, 48 - h, 9, h, '#2a2f58');
          for (let k = 0; k < 4; k++)
            if (rnd(i, k, 6) > 0.4) q.r(a + 2 + (k % 2) * 4, 48 - h + 3 + floor(k / 2) * 5, 2, 2, '#ffe27a');
        }
        const y = 16 + sin(t * 1.6) * 4,
          X = 42;
        /* the cardigan, going like a cape */
        for (let i = 0; i < 22; i++) {
          const v = sin(t * 7 + i * 0.5) * (i * 0.13);
          q.r(X - 2 - i, y - 3 + v, 1, 8 + i * 0.14, i % 4 < 2 ? '#c4453a' : '#a93325');
        }
        q.r(X - 14, y + 1, 12, 3, '#33506e');
        q.r(X - 18, y + 1, 5, 3, '#1a0f1c');
        q.r(X - 2, y - 2, 12, 7, '#c4453a');
        for (let i = 0; i < 3; i++) q.r(X + i * 4, y + 3, 1, 1, '#ffe27a');
        q.o(X + 13, y, 4, 4, '#f0c8a8');
        q.r(X + 11, y - 4, 6, 2, '#5a3a26');
        q.r(X + 14, y - 1, 3, 1, '#1a0f1c');
        q.r(X + 10, y + 4, 13, 2, '#c4453a');
        q.o(X + 24, y + 4.5, 1.6, 1.6, '#f0c8a8');
        /* the button */
        const z = (t % 6) / 6;
        if (z > 0.4) {
          const b = (z - 0.4) / 0.6;
          q.o(X + 8 - b * 20, y + 8 + b * 34, 1.6, 1.6, '#ffd400');
        }
      }
    },
    /* The Quiet Lighthouse */
    {
      c: '#9fc3d6',
      f(q, t) {
        q.sky(['#23344a', '#365068', '#557890', '#86a6b4'], 32);
        q.r(0, 31, 100, 17, '#26485c');
        for (let i = 0; i < 26; i++) {
          const y = 32 + (i % 7) * 2.1;
          q.r(
            ((((rnd(i, 1, 8) * 100 + t * (2 + (i % 7))) % 112) + 112) % 112) - 8,
            y,
            5 + (i % 7),
            1,
            i % 3 ? '#4f7f92' : '#a8c8d0'
          );
        }
        const a = t * 0.8,
          c = cos(a);
        /* the beam goes round */
        x: for (let i = 0; i < 60; i++) {
          if (abs(c) < 0.12) break x;
          const X = 70 + (c > 0 ? i : -i) * (0.4 + abs(c));
          if (X < 0 || X > 100) break;
          q.r(X, 11 - i * 0.07, 1, 3 + i * 0.22, '#fff6c8', 0.42 * (1 - i / 66));
        }
        q.o(70, 38, 13, 5, '#1c2a34');
        for (let j = 0; j < 21; j++)
          q.r(66 - j * 0.09, 15 + j, 8 + j * 0.18, 1, floor(j / 5) % 2 ? '#c4453a' : '#eef2f7');
        q.r(65, 13, 10, 2, '#1c2a34');
        q.r(67, 8, 6, 5, sin(a * 2) > 0.2 ? '#fff6c8' : '#e8d58a');
        q.r(66, 6, 8, 2, '#1c2a34');
        /* a very small boat with one man in it, looking at it */
        const b = sin(t * 1.1);
        q.r(20, 34 + b, 14, 3, '#3a2a26');
        q.r(22, 37 + b, 10, 1, '#3a2a26');
        bod(q, 27, 36 + b, ['#d8a888', '#c98d1e'], 0, 0.8);
        /* the words you can't turn into any others */
        q.r(24, 43, 52, 4, '#0f1820', 0.65);
        for (let i = 0; i < 7; i++) q.r(27 + i * 7 - (i > 3 ? 1 : 0), 44, 4 + (i % 2), 1, '#f4f6f2');
        for (let i = 0; i < 7; i++) q.r(27 + i * 7 + (i % 3), 45, 2 + (i % 3), 1, '#f4f6f2');
      }
    },
    /* Escape From Allotment 9 */
    {
      c: '#b9c48a',
      f(q, t) {
        q.sky(['#0f1420', '#18202e', '#232e3c']);
        q.r(0, 34, 100, 14, '#2c2620');
        /* the guard's shed, up on legs */
        q.r(76, 24, 2, 16, '#3f3024');
        q.r(90, 24, 2, 16, '#3f3024');
        q.r(73, 11, 22, 14, '#5b4632');
        q.r(71, 9, 26, 3, '#3f3024');
        q.r(80, 14, 9, 7, '#ffd98a');
        q.o(84.5, 18, 2, 2, '#5a3a36');
        q.r(82, 20, 5, 1, '#33506e');
        for (let i = 0; i < 15; i++) q.r(i * 7, 22, 1, 13, '#8c93a5', 0.6);
        for (let j = 0; j < 3; j++) q.r(0, 24 + j * 4, 100, 1, '#8c93a5', 0.5);
        /* the light goes over, and the head goes down */
        const L = 38 + sin(t * 0.8) * 34,
          near = abs(L - 30) < 17;
        for (let j = 0; j < 30; j++)
          q.r(81 + (L - 81) * (j / 30) - j * 0.3, 15 + j * 0.86, 2 + j * 0.62, 1, '#fff6c8', 0.2);
        q.o(L, 42, 11, 3, '#fff6c8', 0.42);
        const up = near ? 0 : 6;
        q.o(30, 44, 8, 2.6, '#120d0a');
        if (up) {
          q.o(30, 44 - up, 3, 3, '#d8a888');
          q.r(27, 40 - up, 7, 2, '#5a4a36');
          q.r(31, 44 - up, 1, 1, '#1a0f1c');
        }
        for (const [a, k] of [
          [20, 1],
          [38, 1],
          [48, 0.8],
          [10, 0.7]
        ]) {
          for (let i = -1; i < 2; i++) q.r(a + i * 3, 44 - 8 * k, 1, 8 * k, '#c4506a');
          q.o(a, 35 + (1 - k) * 8, 6 * k, 3 * k, '#2f6a3c');
          q.o(a - 1, 34 + (1 - k) * 8, 4 * k, 2 * k, '#4b9150');
        }
        q.r(0, 46, 100, 2, '#1c1712');
      }
    },
    /* A Christmas Jumper for Colin */
    {
      c: '#ffcf9a',
      f(q, t) {
        q.r(0, 0, 100, 48, '#7a3b36');
        for (let i = 0; i < 12; i++) q.r(i * 9, 0, 4, 36, '#87443d');
        q.r(0, 36, 100, 12, '#5b3a2a');
        q.r(8, 6, 20, 16, '#efe0bf');
        q.r(10, 8, 16, 12, '#26305c');
        for (let i = 0; i < 12; i++) q.r(10 + ((i * 5) % 16), 8 + ((i * 3 + t * 4) % 12), 1, 1, '#ffffff');
        /* the tree */
        for (let k = 0; k < 4; k++)
          for (let j = 0; j < 9; j++)
            q.r(82 - 3 - j - k * 1.2, 6 + k * 7 + j, 6 + j * 2 + k * 2.4, 1, j > 6 ? '#1f5a38' : '#2f7a48');
        for (let i = 0; i < 12; i++)
          q.r(
            74 + rnd(i, 1, 4) * 16,
            14 + rnd(i, 2, 4) * 23,
            2,
            2,
            floor(t * 1.6 + i) % 3 ? ['#ffd400', '#ee4630', '#8fd6f5'][i % 3] : '#1f5a38'
          );
        q.r(80, 3, 5, 4, '#ffd400');
        q.r(80, 42, 5, 5, '#7a4a2c');
        /* his nan holds it up. He folds his arms. He'd quite like it */
        bod(q, 34, 46, ['#f0c8a8', '#8a6aa8', '#4a4a72'], 0, 1.4);
        q.o(34, 29, 3, 2.4, '#e8e8ee');
        const y = 30 + sin(t * 2);
        q.r(39, y, 13, 11, '#2f7a48');
        q.r(36, y, 19, 4, '#2f7a48');
        q.r(43, y - 1, 5, 2, '#fffaf0');
        for (let i = 0; i < 4; i++) q.r(40 + i * 3, y + 5, 2, 2, i % 2 ? '#ffd400' : '#ee4630');
        const h = t % 9 > 6 ? 1 : 0;
        bod(q, 64, 47, ['#e0b08a', '#4a5a72', '#33384c'], 0, 1.5);
        q.r(61, 28, 7, 3, '#6b4a2c');
        q.r(60, 38, 9, 2, '#e0b08a');
        q.r(62 - h, 31, 1, 1, '#1a0f1c');
        q.r(65 - h, 31, 1, 1, '#1a0f1c');
        q.r(62, 34, 3, 1, h ? '#ee4630' : '#8a4a3a');
      }
    },
    /* The one you always put on */
    {
      c: '#d5dbe4',
      f(q, t) {
        q.sky(['#1c1f26', '#2a2e37', '#3d424d', '#565c69']);
        q.r(0, 38, 100, 10, '#2a2e37');
        q.r(0, 38, 100, 1, '#8c93a5');
        /* a platform, a lamp and a lot of steam */
        q.r(76, 6, 2, 33, '#14161b');
        q.r(70, 6, 14, 2, '#14161b');
        q.r(73, 8, 8, 6, '#f4f6f8');
        for (let j = 0; j < 25; j++) q.r(75 - j * 0.6, 14 + j, 4 + j * 1.2, 1, '#f4f6f8', 0.12);
        q.r(0, 12, 16, 26, '#14161b');
        for (let i = 0; i < 3; i++) q.r(3, 16 + i * 8, 9, 5, '#cbd2de');
        for (let i = 0; i < 9; i++) {
          const k = (t * 0.13 + i / 9) % 1;
          q.o(12 + k * 58, 40 - k * 16 + sin(i * 3) * 4, 3 + k * 9, 2 + k * 5, '#cbd2de', 0.22 * (1 - k));
        }
        const n = 5 * min(1, (t % 18) / 9);
        /* the hat, the coat, the other hat */
        const X = 40 + n * 0.6,
          Z = 62 - n;
        q.r(X - 4, 26, 9, 20, '#14161b');
        q.o(X, 22, 3.4, 4, '#cbd2de');
        q.r(X - 5, 18, 11, 2, '#14161b');
        q.r(X - 3, 14, 7, 4, '#14161b');
        q.r(X - 3, 17, 7, 1, '#8c93a5');
        q.r(Z - 3, 28, 7, 11, '#8c93a5');
        q.r(Z - 4, 37, 9, 9, '#8c93a5');
        q.o(Z, 24, 3, 3.6, '#eef2f7');
        q.o(Z + 1, 22, 3.6, 3, '#3d424d');
        q.r(Z - 4, 19, 8, 2, '#565c69');
        if (E.say === 'me' || E.line === 1) q.r(X + 2, floor(t * 6) % 2 ? 24 : 25, 2, 1, '#14161b');
        for (let i = 0; i < 16; i++)
          q.r((i * 37 + floor(t * 9) * 23) % 100, (i * 19 + floor(t * 9) * 11) % 48, 1, 1, '#ffffff', 0.35);
      }
    }
  ];

  /* ---------- a film. You're on the sofa, with your back to us, and so's Ivy ---------- */
  const TX = 110,
    TY = 9,
    SOFA = ['#7a5a1c', '#a87e2a', '#c99a3c', '#e3bb62'];
  R.film = {
    hear: 'telly',
    peek: () => [122, 33],
    shell: MINE,
    room: {
      paper: ['flower', ['#1d4450', '#26545f', '#2f636e', '#c98f58', '#ffe0a0']],
      floor: ['boards', ['#4a2c20', '#6f4329', '#835233', '#a3683c']]
    },
    lamp: [160, 40, 210],
    dark: 0.62,
    tint: '#0d0a26',
    still(p, X, Y, n) {
      F.window(p, X + 18, Y + 15, 40, 32, ['#7e221b', '#a93325', '#cf4b38'], n, { moon: 1 });
      F.radiator(p, X + 16, Y + 59, 44);
      F.plant(p, X + 68, Y + 84);
      F.frame(p, X + 80, Y + 15, 17, 21, '#c98d1e', (a, b, w, h) => {
        p.rect(a, b, w, h, '#8fc9ec');
        p.oval(a + w / 2, b + h - 3, 5, 5, '#8c7f86');
        p.oval(a + w / 2, b + h - 8, 3.4, 3, '#b9b0a9');
        p.rect(a + w / 2 - 4, b + h - 10, 2, 7, '#5a5058');
        p.rect(a + w / 2 + 3, b + h - 10, 2, 7, '#5a5058');
      });
      F.bookcase(p, X + 256, Y + 16, 46, 67, 4);
      F.standard(p, X + 240, Y + 13, ['#a8543c', '#d9784f', '#f3b25a']);
      /* the cabinet, and what goes round the picture */
      p.rect(X + 98, Y + 64, 124, 22, INK);
      p.rect(X + 99, Y + 65, 122, 18, WOOD[2]);
      p.rect(X + 99, Y + 65, 122, 2, WOOD[4]);
      for (const a of [102, 142, 182])
        (p.rect(X + a, Y + 69, 36, 12, WOOD[1]),
          p.rect(X + a + 1, Y + 70, 34, 10, WOOD[2]),
          p.rect(X + a + 16, Y + 74, 4, 2, '#ffd98a'));
      p.rect(X + 102, Y + 83, 5, 3, WOOD[0]);
      p.rect(X + 213, Y + 83, 5, 3, WOOD[0]);
      p.rect(X + TX - 4, Y + TY - 4, 108, 57, INK);
      p.rect(X + TX - 3, Y + TY - 3, 106, 54, '#33384c');
      p.rect(X + TX - 3, Y + TY - 3, 106, 1, '#565c73');
      p.rect(X + TX + 88, Y + TY + 49, 3, 1, '#ee4630');
      p.rect(X + 146, Y + 61, 28, 4, INK);
      F.rug(p, X + 160, Y + 100, 86, 9, ['#8f2a28', '#c4453a', '#e0705c']);
      /* a box of old films, if Keith's brought it round */
      if (got('film') > 1) {
        p.rect(X + 226, Y + 71, 26, 17, INK);
        p.rect(X + 227, Y + 75, 24, 12, '#a87245');
        p.rect(X + 227, Y + 75, 24, 1, '#d9b27a');
        for (let i = 0; i < 6; i++)
          p.rect(X + 228 + i * 4, Y + 71 + (i % 2), 3, 5, ['#c4453a', '#33506e', '#e9dfc4', '#4b9150'][i % 4]);
      }
    },
    live(x, X, Y, t, e) {
      const f = FILM[e.i] || FILM[0];
      x.save();
      x.beginPath();
      x.rect(X + TX, Y + TY, 100, 48);
      x.clip();
      f.f(brush(x, X + TX, Y + TY), t);
      x.fillStyle = '#ffffff';
      x.globalAlpha = 0.07;
      x.fillRect(X + TX + 6, Y + TY, 22, 48);
      x.restore();
      const fl = W.calm ? 0 : sin(t * 9) * 0.007 + sin(t * 23) * 0.005;
      glow(x, X + 160, Y + 40, 120, f.c, 0.055 + fl);
      x.globalCompositeOperation = 'lighter';
      x.fillStyle = f.c;
      x.globalAlpha = 0.05 + fl;
      x.beginPath();
      x.moveTo(X + 104, Y + 88);
      x.lineTo(X + 216, Y + 88);
      x.lineTo(X + 262, Y + 109);
      x.lineTo(X + 58, Y + 109);
      x.fill();
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
      /* the two of you */
      const n = got('film'),
        up = E.line > 0 && t % 5 < 0.4 ? 1 : 0;
      man(x, 'me', X + 138, Y + 100, 'u', 'sit', t, { wear: HOME, dim: 0.34 });
      if (n < 3)
        bun(x, 'ivy', 'back', 0.9, X + 182, Y + 86 - up, floor(t * 0.7) % 5 === 4 ? { twitch: 1 } : {}, 0, 0.34);
      put(
        x,
        spr('sofaB', () => dimmed(F.sofaBack(SOFA), 0.3)),
        X + 98,
        Y + 72
      );
      if (n > 0)
        put(
          x,
          spr('sleeves', () =>
            dimmed(
              sprite(46, 30, p => {
                for (let y = 2; y < 27; y++)
                  for (let a = 2; a < 44 - (y % 9 === 0 ? 1 : 0); a++)
                    p.set(
                      a,
                      y,
                      (floor(a / 5) + floor(y / 5)) % 2 ? '#c4453a' : floor(a / 5) % 2 ? '#e9dfc4' : '#8f2a28'
                    );
                p.rect(2, 27, 42, 1, '#e9dfc4');
              }),
              0.3
            )
          ),
          X + 115,
          Y + 82
        );
      if (n > 2) {
        put(
          x,
          spr('footstool', () =>
            dimmed(
              sprite(48, 18, p => {
                p.rect(3, 12, 4, 5, WOOD[1]);
                p.rect(41, 12, 4, 5, WOOD[1]);
                p.rect(2, 4, 44, 9, WOOD[2]);
                p.rect(2, 2, 44, 5, '#c4453a');
                p.rect(3, 2, 42, 1, '#e0705c');
              }),
              0.3
            )
          ),
          X + 232,
          Y + 93
        );
        bun(x, 'ivy', 'back', 0.9, X + 256, Y + 98 - up, floor(t * 0.7) % 5 === 4 ? { twitch: 1 } : {}, 0, 0.34);
      }
      /* a table, a mug, and most of a bowl of popcorn */
      put(
        x,
        spr('side', () => dimmed(F.table(38, 22, WOOD), 0.25)),
        X + 56,
        Y + 87
      );
      put(
        x,
        spr('popcorn', () =>
          sprite(20, 13, p => {
            for (let i = 0; i < 12; i++) p.oval(4 + ((i * 5) % 13), 4 - (i % 3), 2, 1.8, i % 4 ? '#fff6df' : '#f3d983');
            p.rect(2, 5, 16, 3, '#c4453a');
            p.rect(3, 8, 14, 2, '#a93325');
            p.rect(5, 10, 10, 1, '#7e221b');
          })
        ),
        X + 58,
        Y + 76
      );
      put(
        x,
        spr('mugA', () => F.mug()),
        X + 81,
        Y + 79
      );
      steam(x, X + 85, Y + 78, t, { a: 0.4, h: 13 });
    }
  };
  /* a picture with the light turned down, for things that stand in the dark */
  const dimmed = (p, a, c = '#130c2c') => {
    for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) if (p.on(i, j)) p.set(i, j, c, a);
    return p;
  };
  E.kit.dimmed = dimmed;

  /* ---------- the kitchen ---------- */
  const UNIT = ['#2f5a5c', '#3f7678', '#4f8b8c', '#74aeac'],
    kitchen = (p, X, Y, n, o) => {
      F.window(p, X + 92, Y + 12, 52, 32, null, n, { fog: o.fog });
      /* gingham along the top of it */
      for (let a = 0; a < 62; a++)
        for (let b = 0; b < 9 - (a % 8 < 4 ? 0 : 2); b++)
          p.set(X + 87 + a, Y + 8 + b, (floor(a / 4) + floor(b / 3)) % 2 ? '#fffaf0' : '#d2584c');
      p.rect(X + 86, Y + 7, 64, 1, INK);
      /* the sill, wide enough for a cake */
      p.rect(X + 86, Y + 47, 64, 5, INK);
      p.rect(X + 87, Y + 48, 62, 3, CREAM[3]);
      F.units(p, X + 6, Y + 57, 214, UNIT);
      F.cooker(p, X + 226, Y + 57, ['#8f2a28', '#c4453a', '#e0705c'], o.oven);
      F.units(p, X + 266, Y + 57, 48, UNIT);
      /* the sink, and one tap */
      p.rect(X + 104, Y + 57, 28, 3, '#6a7286');
      p.rect(X + 117, Y + 50, 2, 7, '#8c93a5');
      p.rect(X + 117, Y + 50, 7, 2, '#cbd2de');
      p.rect(X + 122, Y + 52, 2, 2, '#8c93a5');
      F.shelf(p, X + 14, Y + 26, 62, [
        [3, (a, b) => F.jar(p, a, b, '#e9b872', 9, 13, 1)],
        [15, (a, b) => F.jar(p, a, b, '#c9793f', 9, 11, 1)],
        [27, (a, b) => F.jar(p, a, b, '#fff6df', 9, 13, 1)],
        [40, (a, b) => F.books(p, a, b, 5, 7)]
      ]);
      F.shelf(p, X + 178, Y + 26, 42, [
        [4, (a, b) => p.blit(F.mug(['#8f2a28', '#c4453a', '#e0705c']), a, b - 8)],
        [16, (a, b) => p.blit(F.mug(['#a87e2a', '#e3bb62', '#ffe58a']), a, b - 8)],
        [28, (a, b) => p.blit(F.mug(['#33714a', '#4b9150', '#8fd06a']), a, b - 8)]
      ]);
      /* a rail over the cooker, with things hanging off it */
      p.rect(X + 224, Y + 22, 40, 2, INK);
      p.rect(X + 224, Y + 22, 40, 1, '#cbd2de');
      p.rect(X + 230, Y + 24, 1, 5, INK);
      p.oval(X + 230.5, Y + 34, 5, 5, INK);
      p.oval(X + 230.5, Y + 34, 4, 4, '#47506a');
      p.rect(X + 243, Y + 24, 1, 11, WOOD[3]);
      p.oval(X + 243.5, Y + 37, 2.4, 3.4, WOOD[3]);
      p.rect(X + 254, Y + 24, 1, 9, '#cbd2de');
      p.rect(X + 252, Y + 33, 5, 6, '#cbd2de');
      p.rect(X + 253, Y + 34, 1, 4, INK);
      p.rect(X + 255, Y + 34, 1, 4, INK);
      F.frame(p, X + 278, Y + 14, 26, 20, '#fffaf0', (a, b, w, h) => {
        p.rect(a, b, w, h, '#8fc9ec');
        p.rect(a, b + h - 6, w, 6, '#6cb36a');
        p.oval(a + 7, b + h - 6, 3, 3, '#fffaf0');
        p.oval(a + 15, b + h - 5, 3, 3, '#a8784a');
      });
      F.lamp(p, X + 160, Y + 3, ['#a87e2a', '#e3bb62', '#ffe58a']);
    };
  const KITCH = {
    shell: MINE,
    room: { paper: ['tiles', ['#c9b48c', '#e6d5b0', '#f5ead0']], floor: ['check', ['#6b3f34', '#a8543c', '#d9b28a']] },
    lamp: [160, 34, 175],
    dark: 0.42,
    tint: '#2a1030'
  };
  /* what comes out of the oven, on the sill */
  const SILL = { cup: 'good_cup', slice: 'good_slice', whole: 'good_whole' };
  R.bake = {
    hear: 'pots',
    peek: () => [122, 38],
    ...KITCH,
    still(p, X, Y, n) {
      kitchen(p, X, Y, n, { fog: 1, oven: 1 });
      p.blit(F.wireless(), X + 272, Y + 41);
      /* two bags, and a rolling pin */
      rects(p, [
        [X + 20, Y + 40, 14, 17, INK],
        [X + 21, Y + 41, 12, 15, '#e9dfc4'],
        [X + 21, Y + 41, 12, 3, '#cdbd94'],
        [X + 23, Y + 47, 8, 4, '#2f6d94'],
        [X + 38, Y + 45, 12, 12, INK],
        [X + 39, Y + 46, 10, 10, '#f0a08a'],
        [X + 41, Y + 49, 6, 4, '#fffaf0'],
        [X + 58, Y + 53, 26, 4, INK],
        [X + 61, Y + 53, 20, 3, WOOD[4]],
        [X + 58, Y + 54, 3, 1, WOOD[2]],
        [X + 81, Y + 54, 3, 1, WOOD[2]]
      ]);
      if (got('bake') > 0) {
        p.rect(X + 192, Y + 40, 17, 17, INK);
        p.rect(X + 193, Y + 41, 15, 15, '#7a4a8c');
        p.rect(X + 195, Y + 43, 11, 8, '#fff6df');
        for (const j of [44, 46, 48]) p.rect(X + 197, Y + j, 7, 1, '#7a4a8c');
      }
      if (got('bake') > 1) {
        p.rect(X + 160, Y + 51, 28, 6, INK);
        p.rect(X + 161, Y + 52, 26, 4, '#8c93a5');
        p.rect(X + 161, Y + 52, 26, 1, '#eef2f7');
      }
    },
    live(x, X, Y, t, e) {
      /* the oven's light comes and goes a bit */
      glow(x, X + 243, Y + 74, 26, '#ff9a3a', 0.08 + (W.calm ? 0 : sin(t * 3) * 0.02));
      glow(x, X + 160, Y + 26, 74, '#ffd98a', 0.05);
      if (e.cake && E.line > 0) {
        const c = spr('sill' + e.cake, () => LL.P[SILL[e.cake]]());
        put(x, c, X + 118 - (c.width >> 1), Y + 49 - c.height);
        steam(x, X + 118, Y + 49 - c.height, t, { n: 5, h: 15, a: 0.55 });
        glow(x, X + 118, Y + 40, 24, '#ffe9b0', 0.06);
      }
      /* you, with a bowl, and flour as far as the wireless */
      const st = sin(t * 5),
        done = E.line > 0 ? 1 : 0;
      man(x, 'me', X + 160, Y + 97, 'd', 'carry', t, { wear: apron, key: 'ap' });
      put(
        x,
        spr('ktable', () => F.table(104, 25, WOOD, ['#c4453a', '#efdfba', '#fff6df'])),
        X + 108,
        Y + 86
      );
      put(
        x,
        spr('bowl' + done, () =>
          sprite(26, 14, p => {
            p.rect(2, 3, 22, 4, '#7fb9d6');
            p.rect(2, 3, 22, 1, '#d8eff8');
            p.rect(3, 7, 20, 3, '#5a9cc0');
            p.rect(6, 10, 14, 2, '#3f7fa4');
            p.rect(4, 2, 18, 1, done ? '#5a9cc0' : '#f3dca0');
          })
        ),
        X + 147,
        Y + 77
      );
      if (!done) {
        x.fillStyle = INK;
        x.fillRect(X + 159 + round(st * 5), Y + 66, 4, 13);
        x.fillStyle = got('bake') > 2 ? '#e3b077' : '#c78a52';
        x.fillRect(X + 160 + round(st * 5), Y + 67, 2, 12);
      }
      put(
        x,
        spr('flourbag', () =>
          sprite(18, 20, p => {
            p.rect(2, 3, 14, 15, '#f1e6cf');
            p.rect(2, 3, 14, 3, '#d9c49a');
            p.rect(4, 9, 10, 5, '#c4453a');
            p.rect(6, 11, 6, 1, '#fffaf0');
          })
        ),
        X + 116,
        Y + 70
      );
      for (let i = 0; i < 3; i++)
        put(
          x,
          spr('egg', () => sprite(8, 9, p => p.oval(4, 4.6, 2.7, 3.3, '#e8b98f').oval(3.4, 3.8, 1, 1.2, '#ffe3c8'))),
          X + 183 + i * 7,
          Y + 79 + (i % 2)
        );
      /* the rabbit you drew in the flour */
      x.fillStyle = '#fffaf0';
      for (const [a, b] of [
        [138, 89],
        [141, 90],
        [176, 90],
        [180, 89],
        [173, 88],
        [134, 90]
      ])
        x.fillRect(X + a, Y + b, 2, 1);
      if (!done)
        for (let i = 0; i < 7; i++) {
          const q = (t * 0.45 + i / 7) % 1;
          x.globalAlpha = 0.7 * (1 - q);
          x.fillRect(X + 158 + round(sin(i * 5 + q * 4) * (5 + q * 13)), Y + 78 - round(q * 18), 1, 1);
        }
      x.globalAlpha = 1;
      moth(x, X + 160, Y + 25, t);
      if (E.line === 0) E.kit.notes(x, X + 286, Y + 38, t);
    }
  };
  /* your jumper, with an apron over it */
  const apron = l => ({ ...HOME(l), apron: 1 });
  const moth = (x, X, Y, t) => {
    if (W.calm) return;
    const a = t * 2.3,
      mx = X + cos(a) * 17 + sin(a * 2.7) * 4,
      my = Y + sin(a * 1.3) * 7 + cos(a * 3.1) * 3;
    x.fillStyle = '#e9dfc4';
    x.fillRect(round(mx), round(my), 1, 2);
    if (floor(t * 14) % 2) {
      x.fillRect(round(mx) - 2, round(my) - 1, 2, 2);
      x.fillRect(round(mx) + 1, round(my) - 1, 2, 2);
    } else {
      x.fillRect(round(mx) - 1, round(my), 1, 2);
      x.fillRect(round(mx) + 1, round(my), 1, 2);
    }
  };
  /* ---------- soup ---------- */
  R.soup = {
    hear: 'pots',
    ...KITCH,
    still(p, X, Y, n) {
      kitchen(p, X, Y, n, {});
      p.blit(F.pan(['#8f2a28', '#c4453a', '#e0705c'], 20, 12), X + 230, Y + 41);
    },
    live(x, X, Y, t) {
      glow(x, X + 160, Y + 26, 84, '#ffd98a', 0.06);
      steam(x, X + 241, Y + 40, t, { n: 5, h: 18, a: 0.4 });
      const c = spr('chairK', () => F.chair());
      put(x, c, X + 98, Y + 62);
      x.save();
      x.translate(X + 222, Y + 62);
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      x.restore();
      man(x, 'me', X + 118, Y + 93, 'r', 'sit', t, { wear: HOME });
      man(x, 'brenda', X + 202, Y + 93, 'l', 'sit', t);
      put(
        x,
        spr('ktable2', () => F.table(68, 25, WOOD, ['#7a4a8c', '#efdfba', '#fff6df'])),
        X + 126,
        Y + 79
      );
      put(
        x,
        spr('soupbowl', () =>
          sprite(20, 10, p => {
            p.rect(2, 2, 16, 3, '#fffaf0');
            p.rect(4, 2, 12, 1, '#a8cf7a');
            p.rect(3, 5, 14, 2, '#d9dee6');
            p.rect(6, 7, 8, 1, '#aab3c4');
          })
        ),
        X + 134,
        Y + 72
      );
      steam(x, X + 144, Y + 71, t, { n: 6, h: 20, a: 0.6 });
      put(
        x,
        spr('mugP', () => F.mug(['#5a3370', '#7a4a8c', '#a87abc'])),
        X + 176,
        Y + 72
      );
      put(
        x,
        spr('loaf', () =>
          sprite(18, 9, p => {
            p.rect(2, 3, 14, 4, '#c98148');
            p.oval(9, 3.6, 7, 2.6, '#e3a868');
            p.rect(5, 2, 1, 2, '#a3683c');
            p.rect(9, 1, 1, 2, '#a3683c');
            p.rect(13, 2, 1, 2, '#a3683c');
          })
        ),
        X + 155,
        Y + 73
      );
    }
  };

  /* ---------- an early night ---------- */
  const PJ = l => ({
    ...HOME(l),
    glasses: 0,
    wear: { top: LL.cut('stripe:blue'), legs: LL.cut('work:blue'), feet: null, head: null }
  });
  /* you, on your side with your eyes shut. It's the front of you, laid down */
  const asleep = () =>
    spr('asleep' + W.player.lk, () => {
      const c = LL.walker(PJ(W.player.look), 'd', 0, '', 0, 1),
        q = new Px(34, c.w);
      for (let y = 0; y < 34; y++)
        for (let a = 0; a < c.w; a++) {
          const i = (y * c.w + a) * 4,
            o = ((c.w - 1 - a) * 34 + y) * 4;
          for (let k = 0; k < 4; k++) q.d[o + k] = c.d[i + k];
        }
      return q;
    });
  R.early = {
    hear: 'clock',
    peek: () => [178, 38],
    shell: MINE,
    room: {
      paper: ['stripe', ['#4a4470', '#575082', '#625b90']],
      floor: ['boards', ['#4a2c20', '#6f4329', '#835233', '#a3683c']]
    },
    lamp: [92, 58, 150],
    dark: 0.6,
    tint: '#0c0f30',
    still(p, X, Y, n) {
      const g3 = got('early');
      F.window(p, X + 66, Y + 12, 52, 36, ['#33407c', '#46559a', '#6474b8'], n, { moon: 1 });
      F.radiator(p, X + 66, Y + 60, 52);
      /* your socks, on the radiator, for tomorrow */
      for (const a of [78, 92]) {
        p.rect(X + a - 1, Y + 57, 8, 13, INK);
        p.rect(X + a, Y + 58, 6, 11, '#c4453a');
        p.rect(X + a, Y + 60, 6, 2, '#fff6df');
        p.rect(X + a, Y + 64, 6, 2, '#fff6df');
        p.rect(X + a + 5, Y + 66, 4, 4, INK);
        p.rect(X + a + 5, Y + 66, 3, 3, '#c4453a');
      }
      F.door(p, X + 16, Y + 20, ['#8a6d4a', '#a88a62', '#c4a67c'], (a, b) => {
        if (g3 > 1) {
          p.rect(a + 5, b + 11, 24, 13, INK);
          p.rect(a + 6, b + 12, 22, 11, '#fff6df');
          LL.text(p, 'NOT', a + 11, b + 13, '#c4453a');
          p.rect(a + 9, b + 20, 16, 1, INK);
        }
      });
      /* the wardrobe */
      p.rect(X + 262, Y + 12, 46, 74, INK);
      p.rect(X + 263, Y + 13, 44, 70, WOOD[2]);
      p.rect(X + 261, Y + 11, 48, 4, INK);
      p.rect(X + 262, Y + 12, 46, 2, WOOD[4]);
      p.rect(X + 284, Y + 16, 1, 58, WOOD[0]);
      for (const a of [266, 287])
        (p.rect(X + a, Y + 19, 16, 52, WOOD[1]),
          p.rect(X + a + 1, Y + 20, 14, 50, WOOD[3]),
          p.rect(X + a + 1, Y + 21, 13, 49, WOOD[2]));
      p.rect(X + 281, Y + 44, 2, 5, '#ffd98a');
      p.rect(X + 286, Y + 44, 2, 5, '#ffd98a');
      p.rect(X + 263, Y + 75, 44, 8, WOOD[1]);
      F.frame(p, X + 160, Y + 14, 28, 20, '#8f6a3a', (a, b, w, h) => {
        p.rect(a, b, w, h, '#f3cdbf');
        p.oval(a + w / 2, b + h, 11, 7, '#4b9150');
        p.rect(a + 11, b + 6, 2, 8, WOOD[1]);
        p.oval(a + 12, b + 5, 4, 3.4, '#33714a');
      });
      F.rug(p, X + 122, Y + 101, 60, 7, ['#33407c', '#6474b8', '#a8b4e0']);
      /* the bedside table, the lamp that's off, and your phone on its face */
      p.rect(X + 240, Y + 66, 20, 23, INK);
      p.rect(X + 241, Y + 67, 18, 20, WOOD[2]);
      p.rect(X + 241, Y + 67, 18, 2, WOOD[4]);
      p.rect(X + 243, Y + 72, 14, 6, WOOD[3]);
      p.rect(X + 249, Y + 74, 2, 2, '#ffd98a');
      p.rect(X + 250, Y + 58, 2, 8, '#c98d1e');
      for (let j = 0; j < 8; j++) p.rect(X + 247 - j * 0.6, Y + 50 + j, 8 + j * 1.2, 1, j < 2 ? '#d9c49a' : '#b9a27c');
      p.rect(X + 242, Y + 64, 7, 2, INK);
    },
    live(x, X, Y, t) {
      const g3 = got('early'),
        b = W.calm ? 0 : sin(t * 1.5) * 1.4;
      /* moonlight, over the end of the bed */
      x.globalCompositeOperation = 'lighter';
      x.fillStyle = '#8fa8ff';
      x.globalAlpha = 0.09;
      x.beginPath();
      x.moveTo(X + 66, Y + 12);
      x.lineTo(X + 118, Y + 12);
      x.lineTo(X + 214, Y + 108);
      x.lineTo(X + 122, Y + 108);
      x.fill();
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
      /* the owl's got the night shift */
      const oy = Y + 30,
        ox = X + 104;
      x.fillStyle = '#1c1622';
      x.fillRect(ox - 12, oy + 9, 26, 2);
      put(
        x,
        spr('owl', () =>
          sprite(12, 14, p => {
            p.oval(6, 8, 4.4, 5, '#7a5a3c');
            p.oval(6, 9.5, 2.8, 3.4, '#c9a878');
            p.rect(2, 1, 2, 3, '#7a5a3c');
            p.rect(8, 1, 2, 3, '#7a5a3c');
          })
        ),
        ox - 5,
        oy - 4
      );
      x.fillStyle = (t + 1) % 4.4 < 0.18 ? '#7a5a3c' : '#ffd400';
      x.fillRect(ox - 2, oy + 1, 2, 2);
      x.fillRect(ox + 2, oy + 1, 2, 2);
      /* the bed: the head of it, the pillow, you, and a blanket that goes up and down */
      put(
        x,
        spr('bed', () =>
          sprite(116, 50, p => {
            p.rect(108, 3, 6, 45, WOOD[2]);
            p.rect(108, 3, 6, 2, WOOD[4]);
            p.rect(109, 6, 1, 40, WOOD[3]);
            p.rect(2, 22, 5, 26, WOOD[2]);
            p.rect(2, 22, 5, 2, WOOD[4]);
            p.rect(7, 32, 101, 11, WOOD[1]);
            p.rect(7, 32, 101, 1, WOOD[3]);
            p.rect(7, 27, 101, 6, '#e9dfc4');
            p.oval(94, 24, 14, 6, '#fffaf0');
            p.oval(94, 26, 13, 4, '#dfe4ec');
            p.oval(95, 22, 11, 3, '#ffffff');
          })
        ),
        X + 124,
        Y + 53
      );
      const c = asleep();
      x.save();
      x.translate(X + 233, Y + 53);
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      x.restore();
      if (g3 > 2) {
        /* an eye mask, with ears on */
        x.fillStyle = '#ff8fb0';
        x.fillRect(X + 219, Y + 63, 4, 14);
        x.fillRect(X + 223, Y + 65, 6, 3);
        x.fillRect(X + 223, Y + 72, 6, 3);
      }
      const q = spr('blanket' + round(b), () => blanket(round(b)));
      put(x, q, X + 126, Y + 83 - q.height);
      if (g3 > 0) {
        /* a hot water bottle, in a jumper */
        put(
          x,
          spr('hwb', () =>
            sprite(13, 18, p => {
              p.rect(4, 1, 5, 3, '#c4453a');
              p.rect(2, 4, 9, 12, '#7a4a8c');
              for (let j = 5; j < 16; j += 3) p.rect(2, j, 9, 1, '#a87abc');
              p.rect(5, 8, 3, 3, '#fff6df');
            })
          ),
          X + 188,
          Y + 58 - round(b)
        );
      }
      /* a book, slid onto the floor, and slippers that haven't moved */
      put(
        x,
        spr('fell', () =>
          sprite(22, 8, p => {
            p.rect(2, 4, 18, 2, '#c4453a');
            p.rect(3, 2, 8, 2, '#fffaf0');
            p.rect(11, 2, 8, 2, '#e9dfc4');
            p.rect(10, 2, 2, 3, '#8f2a28');
          })
        ),
        X + 206,
        Y + 97
      );
      put(
        x,
        spr('slip', () =>
          sprite(24, 9, p => {
            for (const a of [2, 13]) {
              p.rect(a, 4, 9, 3, '#8c93a5');
              p.rect(a, 4, 9, 1, '#cbd2de');
              p.rect(a + 5, 2, 1, 2, '#cbd2de');
              p.rect(a + 7, 2, 1, 2, '#cbd2de');
            }
          })
        ),
        X + 150,
        Y + 98
      );
      zzz(x, X + 214, Y + 50, t);
    }
  };
  /* u: how far up it's gone */
  const blanket = u =>
    sprite(92, 36, p => {
      const base = 33;
      for (let a = 0; a < 88; a++) {
        const k = a / 87,
          /* feet at this end, and a shoulder at the other */
          h = 9 + 9 * sin(min(1, k * 1.15) * PI * 0.62) + (a < 14 ? 4 * sin((a / 14) * PI) : 0) + u * sin(k * PI) * 0.8,
          y = round(base - h);
        for (let j = y; j < base; j++) {
          const sq = (floor(a / 11) + floor((j - y) / 7)) % 4,
            c = [
              ['#c4453a', '#e0705c'],
              ['#e3bb62', '#ffe08a'],
              ['#3f7678', '#74aeac'],
              ['#efdfba', '#fff6df']
            ][sq];
          p.set(a + 2, j, j === y ? c[1] : c[0]);
          if (a % 11 === 0 || (j - y) % 7 === 0) p.set(a + 2, j, j === y ? '#fff6df' : '#7a4a5c', 0.55);
        }
      }
      p.rect(80, 14 - max(0, u), 10, 19 + max(0, u), '#fffaf0');
      p.rect(80, 14 - max(0, u), 2, 19 + max(0, u), '#d9dee6');
    });
  const zzz = (x, X, Y, t) => {
    if (W.calm) return;
    const Z = spr('zed', () => {
      const p = new Px(7, 7);
      p.rect(0, 0, 6, 1, '#dbe4ff');
      p.rect(4, 1, 1, 1, '#dbe4ff');
      p.rect(3, 2, 1, 1, '#dbe4ff');
      p.rect(2, 3, 1, 1, '#dbe4ff');
      p.rect(1, 4, 1, 1, '#dbe4ff');
      p.rect(0, 5, 6, 1, '#dbe4ff');
      return p;
    });
    for (let i = 0; i < 3; i++) {
      const q = (t * 0.24 + i / 3) % 1;
      x.globalAlpha = min(1, q * 5) * (1 - q);
      x.drawImage(Z, round(X + q * 14 + sin(q * 6) * 2), round(Y - q * 26));
    }
    x.globalAlpha = 1;
  };
  E.kit.zzz = zzz;

  /* ---------- round the pens again, with a torch ---------- */
  R.catch = {
    peek: () => [62, 107, 2],
    wide(x, w, h, t, e, n, keep, key) {
      const fy = round(h * (h < 300 ? 0.645 : 0.7)),
        g = W.g,
        PW = 78,
        many = floor(w / PW) + 1,
        /* whoever really lives there */
        who = g.rab.filter(r => !S.away(r)),
        step = e.left ? 1 : 0;
      const line = fy + 2;
      put(
        x,
        keep('yard', key, () => {
          const p = new Px(w, h),
            c = NIGHT(n);
          for (let y = 0; y < fy; y++) slide(p, 0, y, w, c, (y / fy) * 4.2);
          /* a very big moon */
          if (n.dull < 2) {
            const mx = round(w * 0.74),
              my = round(fy * 0.3);
            p.oval(mx, my, 34, 34, '#ffe9a0', 0.07);
            p.oval(mx, my, 27, 27, '#ffe9a0', 0.09);
            p.oval(mx, my, 20, 20, '#fff2c4');
            for (const [a, b, r] of [
              [-7, -5, 4],
              [5, 6, 5],
              [8, -8, 3],
              [-4, 9, 2.4],
              [1, -1, 2]
            ])
              p.oval(mx + a, my + b, r, r, '#f0d58a');
          }
          if (n.dull)
            for (let i = 0; i < 14; i++)
              p.oval(
                rnd(i, 1, 95) * w,
                fy * (0.05 + rnd(i, 2, 95) * 0.36),
                34 + rnd(i, 3, 95) * 42,
                6 + rnd(i, 4, 95) * 7,
                i % 3 ? '#333a55' : '#414865',
                0.55
              );
          for (let a = 0; a < w; a++) {
            const H = 34 + sin(a * 0.012 + 2) * 9 + sin(a * 0.04) * 3;
            p.rect(a, fy - H, 1, H, n.snow ? '#4a5a86' : '#1c2446');
            p.rect(a, fy - H, 1, 1, n.snow ? '#a9b9d8' : '#2d3660');
          }
          tree(p, round(w * 0.05), fy, 26, n, 3);
          tree(p, round(w * 0.93), fy, 30, n, 8);
          /* the shed, with the light on and the door open */
          const sx = round(w * 0.4),
            sy = fy - 6;
          for (let j = 0; j < 18; j++)
            p.rect(
              sx - 8 + j * 1.5,
              sy - 52 - j,
              118 - j * 3,
              1,
              n.snow && j > 4 ? '#c6d3e6' : j % 5 === 4 ? '#5a6a7a' : '#33405a'
            );
          p.rect(sx - 1, sy - 52, 104, 56, INK);
          for (let a = 0; a < 102; a++)
            p.rect(sx + a, sy - 51, 1, 54, a % 9 === 0 ? '#2c1a16' : a % 9 === 1 ? '#6b4128' : '#4f3222');
          p.rect(sx + 9, sy - 40, 30, 22, INK);
          p.rect(sx + 11, sy - 38, 26, 18, '#ffd98a');
          p.rect(sx + 11, sy - 38, 26, 4, '#fff2c4');
          p.rect(sx + 23, sy - 38, 2, 18, INK);
          p.rect(sx + 58, sy - 43, 28, 47, INK);
          p.rect(sx + 60, sy - 41, 24, 45, '#ffcf7a');
          p.rect(sx + 60, sy - 41, 24, 9, '#fff2c4');
          p.rect(sx + 60, sy - 10, 24, 14, '#e9a95a');
          p.rect(sx + 66, sy - 18, 12, 14, '#c98d1e');
          p.rect(sx + 66, sy - 18, 12, 2, '#ffe58a');
          /* the grass, or the snow */
          const gr = n.snow ? ['#5d6c93', '#7f8fb4', '#a9b7d2'] : ['#13241f', '#1c3428', '#2c4c36'];
          for (let y = fy; y < h; y++) slide(p, 0, y, w, [gr[1], gr[0], '#0b131a'], ((y - fy) / (h - fy)) * 2.4);
          for (let i = 0; i < w * 0.8; i++) p.rect(rnd(i, 1, 77) * w, fy + rnd(i, 2, 77) * 34, 1, 2, gr[2], 0.8);
          for (let j = 0; j < 26; j++)
            p.rect(sx + 58 - j * 1.4, fy + j, 28 + j * 2.8, 1, '#ffd98a', 0.24 * (1 - j / 26));
          return p;
        }),
        0,
        0
      );
      if (n.dull < 2) E.twinkle(x, w, fy * 0.5, t);
      /* where you've got to. Along the front of them, a stop at each, and back */
      const legs = many * 2.6,
        z = (t % (legs * 2)) / legs,
        out = z < 1,
        k = (out ? z : 2 - z) * many,
        i0 = floor(k),
        fr = k - i0,
        stop = fr > 0.55,
        mx = round((i0 + (stop ? 1 : fr / 0.55)) * PW - 8),
        my = fy + 36,
        dir = out ? 'r' : 'l',
        d = out ? 1 : -1,
        head = got('catch') > 0,
        lx = mx + d * (head ? 9 : 15),
        ly = my - (head ? 46 : 28);
      /* the pens, and who's looking out of them */
      for (let i = 0; i < many; i++) {
        const X = i * PW + 5,
          r = who.length ? who[(i * 3 + g.day) % who.length] : null,
          lit = abs(X + 34 - (lx + d * 52)) < 40;
        put(
          x,
          spr('npen' + (lit ? 1 : 0) + n.snow, () => dimmed(pen(n), lit ? 0.12 : 0.5, '#0c1030')),
          X - 2,
          line - 40
        );
        if (r) {
          const c = r.coat,
            pose = lit ? 'front' : 'loaf',
            Xr = X + 38 + (i % 2 ? 8 : -6);
          bun(
            x,
            c,
            pose,
            0.74,
            Xr,
            line - 5,
            lit && (t + i) % 3 < 0.14 ? { eyes: 'shut' } : {},
            i % 2,
            lit ? 0.1 : 0.56
          );
          /* only the eyes, where the light hasn't got to */
          if (!lit && (t * 0.7 + i) % 4 > 0.2) {
            x.fillStyle = '#ffe9a0';
            x.fillRect(Xr + (i % 2 ? -9 : 8), line - 15, 2, 2);
          }
        }
        put(
          x,
          spr('nmesh' + (lit ? 1 : 0), () => dimmed(mesh(), lit ? 0.1 : 0.5, '#0c1030')),
          X - 2,
          line - 40
        );
      }
      /* the torch: a beam from your hand, and a pool of light where it lands */
      const px = lx + d * 52,
        py = line - 14,
        beam = x.createLinearGradient(lx, ly, px, py);
      beam.addColorStop(0, 'rgba(255,240,190,0.42)');
      beam.addColorStop(1, 'rgba(255,233,160,0.1)');
      x.globalCompositeOperation = 'lighter';
      x.fillStyle = beam;
      x.beginPath();
      x.moveTo(lx, ly - 1);
      x.lineTo(px - d * 6, py - 23);
      x.lineTo(px + d * 14, py + 20);
      x.lineTo(lx, ly + 1);
      x.fill();
      x.globalCompositeOperation = 'source-over';
      glow(x, px + d * 2, py, 40, '#ffe9a0', 0.13);
      man(x, 'me', mx, my, dir, 'carry', t, { f: stop ? 0 : floor(t * 7) % 4, wear: l => l, key: 'out', dim: 0.16 });
      /* a torch in your hand, or on your head if Dave's been round. The other hand's got the bucket */
      x.fillStyle = INK;
      if (head) {
        x.fillRect(mx - 7, my - 50, 15, 3);
        x.fillStyle = '#c4453a';
        x.fillRect(mx - 6, my - 49, 13, 1);
        x.fillStyle = '#fff2c4';
        x.fillRect(mx + d * 7 - 1, my - 50, 3, 3);
      } else {
        x.fillRect(mx + d * 10 - (d < 0 ? 7 : 0), my - 31, 8, 5);
        x.fillStyle = '#8c93a5';
        x.fillRect(mx + d * 10 - (d < 0 ? 6 : -1), my - 30, 6, 3);
        x.fillStyle = '#fff2c4';
        x.fillRect(mx + d * 17 - (d < 0 ? 1 : 0), my - 31, 2, 5);
      }
      put(
        x,
        spr('nbuck' + step, () =>
          sprite(16, 16, p => {
            p.rect(3, 6, 10, 8, '#5a8fb0');
            p.rect(3, 6, 10, 2, '#a8d4ea');
            p.rect(4, 14, 8, 1, '#33607c');
            p.line(3, 6, 7, 1, '#cbd2de');
            p.line(12, 6, 8, 1, '#cbd2de');
            for (let i = 0; i < 6; i++) p.rect(4 + i * 1.6, 3 + (i % 3), 1, 4, i % 2 ? '#e3c46a' : '#b9973c');
          })
        ),
        mx - d * 12 - 8,
        my - 17
      );
      /* a clipboard under your arm, and a flask next to the bucket */
      if (got('catch') > 1)
        put(
          x,
          spr('nclip', () =>
            sprite(12, 14, p => {
              p.rect(2, 2, 8, 11, '#a87245');
              p.rect(3, 4, 6, 8, '#ffffff');
              p.rect(4, 1, 4, 2, '#8c93a5');
              for (const y of [5, 7, 9]) p.rect(4, y, 4, 1, '#5a6477');
            })
          ),
          mx - d * 7 - 6,
          my - 33
        );
      if (got('catch') > 2)
        put(
          x,
          spr('nflask', () =>
            sprite(9, 16, p => {
              p.rect(2, 5, 5, 10, '#2f6b43');
              p.rect(2, 5, 1, 10, '#8fd19a');
              p.rect(2, 9, 5, 1, '#e9dfc4');
              p.rect(2, 1, 5, 4, '#cbd2de');
              p.rect(2, 1, 5, 1, '#f4f7fb');
            })
          ),
          mx - d * 25 - 4,
          my - 16
        );
      if (n.k === 'rain' || n.k === 'snow')
        LL.Weather.fall(x, 0, 0, w, h, t, { k: n.k, most: n.k === 'rain' ? 130 : 80 });
      else if (n.se === 1 && !W.calm)
        for (let i = 0; i < 9; i++) {
          if (sin(t * 1.7 + i * 3) < 0.3) continue;
          x.fillStyle = '#e8ff8a';
          x.fillRect(
            round(w * rnd(i, 6, 92) + sin(t * 0.4 + i) * 12),
            round(fy + 6 + rnd(i, 7, 92) * 26 + sin(t * 0.6 + i * 2) * 5),
            1,
            1
          );
        }
    }
  };
  /* the scrapbook, on the table in the shed, with somebody else's mug next to yours. It only needs a card: the book itself opens */
  R.book = {
    card(p, w, h, n, e) {
      const cx = round(w / 2),
        ty = round(h * 0.3),
        all = [W.g.ivy, ...W.g.rab, ...W.g.gone].filter(r => r && r.coat).slice(0, 5),
        coats = ['ivy', ...all.slice(1).map(r => r.coat), 'cream', 'orange', 'silver', 'choc'];
      /* the shed wall, and the table coming towards you */
      for (let y = 0; y < ty; y++)
        for (let x = 0; x < w; x++)
          p.rect(x, y, 1, 1, (x + 4) % 13 === 0 ? '#3a2219' : (x + 4) % 13 === 1 ? '#7a4d30' : '#5e3a26');
      for (let y = ty; y < h; y++) {
        const k = (y - ty) % 11;
        p.rect(0, y, w, 1, y === ty ? '#e3a46c' : k === 10 ? '#8a5530' : k === 0 ? '#cf9560' : '#b97b48');
      }
      for (let i = 0; i < w * 0.7; i++)
        p.rect(
          rnd(i, 1, 31) * w,
          ty + 2 + rnd(i, 2, 31) * (h - ty),
          2 + rnd(i, 3, 31) * 5,
          1,
          i % 2 ? '#a96b3c' : '#c98a54',
          0.6
        );
      /* the book, open */
      const bw = 27,
        top = ty - 3,
        bh = h - ty - 1;
      p.rect(cx - bw - 4, top + 3, bw * 2 + 10, bh, '#3a1712', 0.35);
      p.rect(cx - bw - 3, top - 1, bw * 2 + 6, bh + 2, INK);
      p.rect(cx - bw - 2, top, bw * 2 + 4, bh, '#b9473a');
      p.rect(cx - bw - 2, top, bw * 2 + 4, 1, '#ea7462');
      for (const s of [-1, 1]) {
        const X = s < 0 ? cx - bw : cx + 1;
        p.rect(X, top + 2, bw - 1, bh - 5, '#e0cfa4');
        p.rect(X, top + 1, bw - 1, bh - 5, '#fbf2dc');
        p.rect(s < 0 ? cx - 4 : cx + 1, top + 1, 3, bh - 5, '#e6d6b0');
      }
      p.rect(cx - 1, top, 2, bh - 2, '#8a5a34');
      /* photos, taped in, and somebody who lives here in each of them */
      const snap = (x, y, i, sky, tape) => {
        p.rect(x - 1, y, 17, 19, '#d8c598');
        p.rect(x, y, 16, 18, '#ffffff');
        p.rect(x + 1, y + 1, 14, 14, sky);
        p.rect(x + 1, y + 12, 14, 3, '#7cab54');
        const q = LL.rabbit(coats[i], 'front', 0.34),
          s = new Px(14, 14);
        s.blit(q, 7 - (q.w >> 1), 15 - q.h);
        p.blit(s, x + 1, y + 1);
        p.rect(x - 2, y - 1, 6, 3, tape, 0.92);
      };
      snap(cx - 25, top + 4, 0, '#bfe3f2', '#f08a9a');
      snap(cx + 9, top + 3, 1, '#ffe2a8', '#8fd19a');
      if (bh > 46) snap(cx - 22, top + 26, 2, '#d9cff0', '#ffcf66');
      /* what's written next to them */
      const pen = (x, y, w) => p.rect(x, y, w, 1, '#8a7aa8', 0.8);
      for (const [x, y, w] of [
        [cx - 7, top + 7, 3],
        [cx - 7, top + 10, 2],
        [cx - 7, top + 13, 3],
        [cx + 4, top + 7, 3],
        [cx + 4, top + 10, 2],
        [cx + 4, top + 13, 3],
        [cx + 4, top + 26, 18],
        [cx + 4, top + 29, 14],
        [cx + 4, top + 32, 16]
      ])
        if (y < top + bh - 6) pen(x, y, w);
      /* two mugs */
      const mug = (x, y, c) => {
        p.rect(x - 1, y - 1, 12, 13, INK);
        p.rect(x + 10, y + 2, 4, 7, INK);
        p.rect(x + 11, y + 4, 1, 3, '#b97b48');
        p.rect(x, y, 10, 11, c[1]);
        p.rect(x, y, 3, 11, c[2]);
        p.rect(x + 8, y, 2, 11, c[0]);
        p.rect(x, y, 10, 2, '#6b3a1c');
        p.rect(x + 1, y, 5, 1, '#b9763d');
        for (const [a, b] of [
          [3, 4],
          [4, 6],
          [3, 8],
          [7, 5],
          [6, 7],
          [7, 10]
        ])
          p.rect(x + a, y - b, 1, 1, '#f4ead8', 0.55);
      };
      mug(cx - bw - 18, ty + 3, ['#2f6d94', '#4a90bd', '#82c0e0']);
      mug(cx + bw + 7, ty + 10, ['#2f6b43', '#4f9a5f', '#8fd19a']);
      /* the lamp's over the middle */
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const d = min(1, Math.hypot((x - cx) / (w * 0.62), (y - h * 0.45) / (h * 0.9)));
          p.set(x, y, '#1c1030', d * d * 0.42);
        }
    }
  };
  /* a pen in the dark, and the wire that goes over the front of whoever's in it */
  const pen = n =>
    sprite(74, 44, p => {
      p.rect(2, 8, 70, 32, '#3a4a3c');
      p.rect(2, 8, 70, 3, '#2a3a30');
      p.rect(3, 30, 68, 10, '#b9973c');
      for (let i = 0; i < 40; i++)
        p.rect(3 + rnd(i, 1, 12) * 66, 30 + rnd(i, 2, 12) * 9, 3, 1, i % 2 ? '#e3c46a' : '#8a6a2a');
      p.rect(50, 14, 20, 18, WOOD[1]);
      p.rect(50, 14, 20, 2, WOOD[3]);
      p.rect(55, 21, 11, 11, '#1a1016');
      for (let j = 0; j < 5; j++) p.rect(1 + j, 7 - j, 72 - j * 2, 1, n.snow && j > 1 ? '#dfe7f2' : '#5a6a7a');
    });
  const mesh = () => {
    const p = new Px(74, 44);
    for (let a = 4; a < 72; a += 5) p.rect(a, 9, 1, 31, '#aab3c4', 0.5);
    for (let b = 12; b < 40; b += 5) p.rect(2, b, 70, 1, '#aab3c4', 0.5);
    for (const a of [1, 35, 70]) (p.rect(a, 7, 3, 35, INK), p.rect(a + 1, 7, 1, 34, WOOD[3]));
    p.rect(1, 39, 72, 3, INK);
    p.rect(2, 40, 70, 1, WOOD[3]);
    return p;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
