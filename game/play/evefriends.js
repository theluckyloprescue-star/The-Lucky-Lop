/* The Lucky Lop: evenings round at somebody's. Ten front rooms, sheds and kitchens, each with whatever that person's story is about in it, so it changes as the story does.
   Three of them have a picture of their own for the last bit: Keith and the bus, Mr Pemberton at the tea dance, and Femi's lot at the sea.
   The house is in eveart.js, the furniture's there and in evehome.js, and the stories are in words/evening.js. e.i: how far their story's got, from 0. e.m: which of the evenings after that */
(LL => {
  const { Px, INK, rnd } = LL,
    W = LL.World,
    S = globalThis.Sim,
    E = LL.Eve,
    { round, floor, min, max, sin, cos, PI, abs } = Math,
    { spr, rects, dimmed, man, bun, put, steam, glow, notes, F, R, WOOD, DARK, CREAM, sprite, cloud, slide, NIGHT } =
      E.kit;
  const got = k => ((W.g.nights && W.g.nights.got) || {})[k] || 0,
    turn = (x, c, X, Y) => {
      x.save();
      x.translate(round(X) + c.width, round(Y));
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      x.restore();
    },
    /* a chair you can see is comfy. It faces right */
    armchair = (c, p2) =>
      spr('armch' + c[1], () =>
        sprite(44, 46, p => {
          p.rect(4, 5, 10, 34, c[1]);
          p.oval(9, 6, 5, 4, c[2]);
          p.rect(4, 8, 2, 30, c[2]);
          p.rect(12, 26, 26, 8, c[2]);
          p.rect(12, 26, 26, 2, c[3]);
          p.rect(12, 34, 26, 7, c[0]);
          p.rect(10, 20, 26, 5, c[1]);
          p.oval(35, 23, 4, 4, c[2]);
          p.rect(32, 24, 7, 16, c[1]);
          p.rect(32, 24, 1, 16, c[3]);
          p.rect(6, 41, 4, 3, WOOD[1]);
          p.rect(33, 41, 4, 3, WOOD[1]);
        })
      ),
    /* somebody sat in one. The near arm goes over them */
    sat = (x, k, X, Y, dir, c, t, o) => {
      const im = armchair(c),
        arm = spr('arm' + c[1], () => {
          const p = new Px(44, 46);
          p.rect(12, 32, 26, 9, c[0]);
          p.rect(12, 30, 25, 3, c[2]);
          p.rect(12, 30, 25, 1, c[3]);
          p.oval(35, 32, 4, 4, c[2]);
          p.rect(32, 32, 7, 10, c[1]);
          p.outline(INK);
          return p;
        });
      if (dir === 'r') put(x, im, X - 16, Y - 45);
      else turn(x, im, X - 28, Y - 45);
      man(x, k, X, Y - 9, dir, 'sit', t, o);
      if (dir === 'r') put(x, arm, X - 16, Y - 45);
      else turn(x, arm, X - 28, Y - 45);
    },
    /* a bit of paper with squiggles on it */
    paper = (p, X, Y, w, h, c = '#fffaf0', ink = '#8a7b9a') => {
      p.rect(X - 1, Y - 1, w + 2, h + 2, INK);
      p.rect(X, Y, w, h, c);
      for (let j = 2; j < h - 1; j += 2) p.rect(X + 1, Y + j, w - 2 - ((j * 3) % 4), 1, ink);
    },
    /* the back of a chair and its legs, upside down on a table */
    upchair = () =>
      spr('upchair', () =>
        sprite(24, 28, p => {
          p.rect(3, 19, 18, 4, WOOD[3]);
          p.rect(3, 19, 18, 1, WOOD[4]);
          p.rect(4, 2, 2, 17, WOOD[2]);
          p.rect(17, 2, 2, 17, WOOD[2]);
          p.rect(8, 5, 2, 14, WOOD[1]);
          p.rect(14, 5, 2, 14, WOOD[1]);
          p.rect(4, 23, 2, 4, WOOD[2]);
          p.rect(17, 23, 2, 4, WOOD[2]);
        })
      ),
    /* flames: tallest in the middle, and never the same twice */
    fire = (x, X, Y, t) => {
      const T = W.calm ? 1.3 : t;
      for (let i = 0; i < 24; i++) {
        const up = sin((PI * (i + 0.8)) / 24.6) ** 0.7,
          h = 17 * up * (0.66 + 0.2 * sin(T * 5.1 + i * 0.8) + 0.16 * sin(T * 8.3 - i * 1.55));
        for (const [k, c] of [
          [1, '#d93a26'],
          [0.8, '#ff7a24'],
          [0.56, '#ffb32e'],
          [0.3, '#ffee9a']
        ]) {
          const q = round(h * k * (k < 0.5 ? up : 1));
          if (q < 1) continue;
          x.fillStyle = c;
          x.fillRect(X - 1 + i, round(Y - q), 1, q);
        }
      }
      /* sparks, on their way up the chimney */
      if (!W.calm)
        for (let i = 0; i < 4; i++) {
          const q = (t * 0.55 + i * 0.27) % 1;
          x.globalAlpha = 1 - q;
          x.fillStyle = '#ffd98a';
          x.fillRect(round(X + 5 + i * 5 + sin(t * 3 + i) * 2), round(Y - 11 - q * 15), 1, 1);
          x.globalAlpha = 1;
        }
      glow(x, X + 10, Y - 6, 66, '#ff8a3a', 0.07 + (W.calm ? 0 : sin(t * 7) * 0.012));
    };

  /* ---------- Brenda, and her mum's piano ---------- */
  R.brenda = {
    peek: e => (e.i === 1 || e.i === 3 ? [180, 30] : [140, 32]),
    shell: { brick: 'red', roof: 'slate', chim: 0.18, no: '9' },
    room: {
      paper: ['flower', ['#7d4157', '#96586e', '#a8697f', '#f3cdbf', '#ffe9b0']],
      floor: ['carpet', ['#4a2f56', '#5a3a66', '#6b4a78']]
    },
    lamp: [96, 40, 210],
    dark: 0.5,
    tint: '#1f0c30',
    still(p, X, Y, n, e) {
      F.window(p, X + 26, Y + 14, 38, 34, ['#4a2a62', '#6a3f86', '#8a5aa8'], n, { moon: 1 });
      F.frame(p, X + 118, Y + 12, 18, 22, '#c98d1e', (a, b, w, h) => {
        /* her mum, at that same piano */
        p.rect(a, b, w, h, '#d9c49a');
        p.rect(a + 1, b + 9, 6, 8, '#6b4a2c');
        p.oval(a + 10, b + 6, 2.4, 2.4, '#8a6a4a');
        p.rect(a + 8, b + 9, 5, 8, '#4a3a2c');
      });
      F.frame(p, X + 142, Y + 18, 15, 13, '#8f6a3a', (a, b, w, h) => {
        p.rect(a, b, w, h, '#8fc9ec');
        p.rect(a, b + 6, w, 3, '#6cb36a');
      });
      F.frame(p, X + 252, Y + 13, 22, 17, '#c98d1e', (a, b, w, h) => {
        p.rect(a, b, w, h, '#f3cdbf');
        for (const i of [2, 8, 13]) p.rect(a + i, b + 4, 3, 9, ['#c4453a', '#2f6d94', '#4b9150'][i % 3]);
      });
      /* the piano */
      const x = X + 178,
        y = Y + 33;
      rects(p, [
        [x - 1, y - 1, 82, 58, INK],
        [x, y, 80, 55, DARK[2]],
        [x, y, 80, 2, DARK[4]],
        [x + 2, y + 5, 76, 18, DARK[1]],
        [x + 4, y + 7, 34, 14, DARK[3]],
        [x + 42, y + 7, 34, 14, DARK[3]],
        [x + 5, y + 8, 32, 12, DARK[2]],
        [x + 43, y + 8, 32, 12, DARK[2]],
        [x - 3, y + 25, 86, 9, INK],
        [x - 2, y + 26, 84, 3, '#fffaf0'],
        [x - 2, y + 29, 84, 4, DARK[2]],
        [x - 2, y + 29, 84, 1, DARK[4]],
        [x + 3, y + 35, 74, 17, DARK[1]],
        [x + 5, y + 37, 70, 13, DARK[2]],
        [x + 34, y + 51, 4, 3, '#c98d1e'],
        [x + 42, y + 51, 4, 3, '#c98d1e']
      ]);
      for (let i = 0; i < 28; i++) p.rect(x - 2 + i * 3, y + 26, 1, 3, '#b9a27c');
      for (let i = 0; i < 27; i++) if (![2, 6].includes(i % 7)) p.rect(x + i * 3, y + 26, 2, 2, INK);
      if (!e.i) {
        /* it's very good for jumpers */
        for (const [a, w, c, d] of [
          [2, 24, '#c4453a', '#e0705c'],
          [28, 22, '#4b9150', '#8fd06a'],
          [54, 24, '#2f6d94', '#7fb9d6']
        ])
          for (let k = 0; k < 3; k++) {
            const j = y - 6 - k * 5;
            p.rect(x + a - 1, j - 1, w + 2, 7, INK);
            p.rect(x + a, j, w, 5, k === 1 ? '#efdfba' : c);
            p.rect(x + a, j, w, 1, k === 1 ? '#fffaf0' : d);
          }
        for (const [a, c] of [
          [8, '#fff6df'],
          [40, '#ffd400'],
          [66, '#ff8fb0']
        ]) {
          p.rect(x + a - 1, y + 1, 8, 15, INK);
          p.rect(x + a, y + 1, 6, 13, c);
          p.rect(x + a, y + 4, 6, 1, INK, 0.3);
          p.rect(x + a + 5, y + 11, 4, 4, INK);
          p.rect(x + a + 5, y + 11, 3, 3, c);
        }
      } else {
        /* the music's out, and there's a vase where the jumpers were */
        paper(p, x + 26, y + 7, 13, 16, '#fff6df');
        paper(p, x + 40, y + 7, 13, 16, '#fffaf0');
        p.rect(x + 66, y - 9, 7, 9, INK);
        p.rect(x + 67, y - 8, 5, 8, '#7fb9d6');
        for (const [a, b, c] of [
          [64, -15, '#ffd400'],
          [69, -18, '#ff8fb0'],
          [73, -14, '#fff6df']
        ])
          (p.rect(x + 69, y - 12, 1, 4, '#4b9150'),
            p.oval(x + a + 1, y + b + 1, 2.6, 2.6, c),
            p.rect(x + a, y + b, 1, 1, '#c98d1e'));
        p.rect(x + 5, y - 12, 10, 12, INK);
        p.rect(x + 6, y - 11, 8, 10, '#c98d1e');
        p.rect(x + 7, y - 10, 6, 8, '#d9c49a');
      }
      F.standard(p, X + 92, Y + 12, ['#6a3f86', '#a87abc', '#e8c4f0']);
      F.rug(p, X + 150, Y + 101, 74, 8, ['#7a4a8c', '#c9a0d8', '#7a4a8c']);
      /* a basket with the next thing in it */
      p.oval(X + 146, Y + 90, 11, 6, INK);
      p.oval(X + 146, Y + 90, 10, 5, '#c98148');
      p.oval(X + 142, Y + 85, 5, 4.4, '#7a4a8c');
      p.oval(X + 150, Y + 85, 5, 4.4, '#a87abc');
      p.line(X + 140, Y + 86, X + 150, Y + 74, '#cbd2de');
      p.line(X + 151, Y + 85, X + 143, Y + 74, '#cbd2de');
    },
    live(x, X, Y, t, e) {
      const plays = e.i === 1 || e.i === 3 || (e.i > 3 && e.m === 3);
      glow(x, X + 93, Y + 24, 60, '#ffd98a', 0.07);
      sat(x, 'me', X + 72, Y + 101, 'r', ['#4a3a1c', '#8a6a2c', '#b18a3e', '#d8b25a'], t);
      put(
        x,
        spr('soupB', () => bowl()),
        X + 86,
        Y + 74
      );
      steam(x, X + 96, Y + 73, t, { n: 5, h: 15, a: 0.5 });
      if (plays) {
        const sway = W.calm ? 0 : round(sin(t * 1.9) * 1.2);
        put(
          x,
          spr('stool', () =>
            sprite(34, 16, p => {
              p.rect(2, 2, 30, 5, '#7a4a8c');
              p.rect(2, 2, 30, 1, '#a87abc');
              p.rect(5, 7, 3, 7, DARK[3]);
              p.rect(26, 7, 3, 7, DARK[3]);
            })
          ),
          X + 201,
          Y + 82
        );
        man(x, 'brenda', X + 218 + sway, Y + 92, 'u', 'sit', t);
        notes(x, X + 224, Y + 30, t, 4);
      } else {
        man(x, 'brenda', X + 168, Y + 94, 'l', '', t);
        if (e.i > 3 && e.m === 0)
          put(
            x,
            spr('plate', () => plate()),
            X + 146,
            Y + 66
          );
      }
    }
  };
  const bowl = () =>
      sprite(20, 10, p => {
        p.rect(2, 2, 16, 3, '#fffaf0');
        p.rect(4, 2, 12, 1, '#a8cf7a');
        p.rect(3, 5, 14, 2, '#d9dee6');
        p.rect(6, 7, 8, 1, '#aab3c4');
      }),
    plate = () =>
      sprite(16, 16, p => {
        p.oval(8, 8, 6.4, 6.4, '#fffaf0');
        p.oval(8, 8, 4, 4, '#dfe4ec');
        p.oval(8, 8, 3, 3, '#fffaf0');
      });

  /* ---------- Keith, in his shed, with the sun going down behind the beans ---------- */
  const SUN = ['#33265c', '#6a3b70', '#b4526a', '#ec8650', '#ffc872'];
  R.keith = {
    peek: e => (e.i === 0 || e.i === 3 ? [168, 30] : [186, 48]),
    /* the last bit isn't in the shed at all, until he rings the bell */
    turn: (e, line) => (e.i === 3 && line < 2 ? 'keithbus' : ''),
    shell: { brick: 'wood', roof: 'tin', chim: 0, rh: 22, slope: 0.7 },
    room: {
      skirt: WOOD,
      paper: ['planks', ['#4a3222', '#7d5a3a', '#8a6643', '#a37c54']],
      floor: ['boards', ['#3f2a1c', '#5f4229', '#6e4d30', '#8a6643']]
    },
    lamp: [160, 50, 230],
    dark: 0.4,
    tint: '#2a1020',
    /* the allotments, instead of the street */
    out(p, w, h, fy, n) {
      for (let y = 0; y < fy + 2; y++)
        slide(p, 0, y, w, n.dull > 1 ? ['#3d3f5c', '#5a5a74', '#7d768a', '#a08f98', '#c0a8a0'] : SUN, (y / fy) * 4.4);
      const sx = round(w * 0.86),
        sy = fy - 26;
      if (n.dull < 2) {
        p.oval(sx, sy, 34, 34, '#ffe9a0', 0.12);
        p.oval(sx, sy, 24, 24, '#ffe9a0', 0.2);
        p.oval(sx, sy, 16, 16, '#fff2c4');
      }
      for (let a = 0; a < w; a++) {
        const H = 20 + sin(a * 0.015) * 7 + sin(a * 0.05) * 2;
        p.rect(a, fy - H, 1, H, '#6a4060');
        p.rect(a, fy - H, 1, 1, '#a0586a');
      }
      const g = n.snow ? ['#8f86a8', '#b3a9c4', '#d6cbdc'] : ['#33331f', '#4a4a28', '#6f6a38'];
      for (let y = fy - 2; y < h; y++) slide(p, 0, y, w, [g[1], g[0], '#1c1420'], ((y - fy) / (h - fy)) * 2.4);
      /* beans up their poles, and everybody else's cabbages */
      for (let i = 0; i < 13; i++) {
        const X = w * 0.72 + i * 14;
        for (const d of [-5, 5]) p.line(X + d, fy + 3, X - d * 0.2, fy - 36, '#4a2c2c');
        if (!n.snow)
          for (let k = 0; k < 15; k++)
            p.oval(X - 5 + rnd(i, k, 5) * 11, fy - 32 + rnd(i, k, 6) * 34, 2.6, 2, k % 3 ? '#33452a' : '#57702f');
        if (!n.snow && n.se === 1)
          for (let k = 0; k < 5; k++) p.rect(X - 4 + rnd(i, k, 7) * 9, fy - 28 + rnd(i, k, 8) * 26, 1, 2, '#ee4630');
      }
      for (let i = 0; i < 9; i++) {
        const X = 6 + i * 17;
        if (X > w * 0.16) break;
        p.oval(X, fy + 1, 7, 5, n.snow ? '#e6dcea' : '#3c5a34');
        p.oval(X - 1, fy - 1, 4.4, 3, n.snow ? '#ffffff' : '#6f9a4a');
      }
      /* a scarecrow, waving at nobody */
      const cx = round(w * 0.07);
      p.rect(cx, fy - 34, 2, 36, '#3a2420');
      p.rect(cx - 11, fy - 25, 24, 2, '#3a2420');
      p.rect(cx - 6, fy - 26, 14, 13, '#4a5a86');
      p.oval(cx + 1, fy - 33, 4.4, 4.4, '#d8b25a');
      p.rect(cx - 6, fy - 38, 15, 2, '#3a2420');
      p.rect(cx - 3, fy - 43, 9, 5, '#3a2420');
    },
    still(p, X, Y, n, e) {
      F.window(p, X + 30, Y + 16, 44, 28, null, n);
      /* it looks out at the sunset */
      for (let y = 0; y < 28; y++) slide(p, X + 30, Y + 16 + y, 44, SUN, 1.6 + (y / 28) * 2.8);
      p.oval(X + 62, Y + 36, 5, 5, '#fff2c4');
      for (let i = 0; i < 5; i++)
        for (const d of [-3, 3]) p.line(X + 35 + i * 9 + d, Y + 43, X + 35 + i * 9, Y + 26, '#4a2c2c');
      p.rect(X + 51, Y + 16, 2, 28, CREAM[3]);
      p.rect(X + 30, Y + 28, 44, 2, CREAM[3]);
      /* the bench under it, and what's growing on it */
      p.rect(X + 12, Y + 52, 88, 5, INK);
      p.rect(X + 13, Y + 53, 86, 3, WOOD[3]);
      p.rect(X + 13, Y + 53, 86, 1, WOOD[4]);
      for (const a of [16, 92]) (p.rect(X + a - 1, Y + 57, 6, 28, INK), p.rect(X + a, Y + 57, 4, 27, WOOD[1]));
      for (let i = 0; i < 5; i++) {
        const a = X + 18 + i * 15;
        p.rect(a - 1, Y + 43, 11, 10, INK);
        p.rect(a, Y + 43, 9, 9, '#b8573a');
        p.rect(a - 1, Y + 42, 11, 3, INK);
        p.rect(a, Y + 43, 9, 1, '#e08a64');
        for (let k = 0; k < 3; k++)
          p.oval(a + 4 + (k - 1) * 3, Y + 40 - (k % 2) * 3, 2.4, 1.8, k % 2 ? '#8fd06a' : '#4b9150');
      }
      /* a sack, a can, and a spare bucket under the bench */
      rects(p, [
        [X + 24, Y + 66, 20, 20, INK],
        [X + 25, Y + 67, 18, 18, '#b9973c'],
        [X + 25, Y + 67, 18, 3, '#d8b25a'],
        [X + 29, Y + 74, 10, 6, '#fff6df'],
        [X + 56, Y + 70, 18, 16, INK],
        [X + 57, Y + 71, 16, 14, '#4b9150'],
        [X + 57, Y + 71, 16, 2, '#8fd06a'],
        [X + 73, Y + 72, 7, 2, INK],
        [X + 79, Y + 69, 4, 4, INK]
      ]);
      /* tools, one behind another */
      p.rect(X + 236, Y + 16, 70, 3, INK);
      p.rect(X + 237, Y + 17, 68, 1, WOOD[4]);
      for (const [a, k] of [
        [242, 0],
        [256, 1],
        [270, 2]
      ]) {
        p.rect(X + a, Y + 19, 3, 44, INK);
        p.rect(X + a + 1, Y + 19, 1, 44, WOOD[3]);
        if (k === 0)
          (p.rect(X + a - 4, Y + 62, 11, 16, INK),
            p.rect(X + a - 3, Y + 63, 9, 13, '#8c93a5'),
            p.rect(X + a - 3, Y + 63, 2, 13, '#cbd2de'));
        else if (k === 1)
          for (let i = 0; i < 4; i++)
            (p.rect(X + a - 4 + i * 3, Y + 63, 2, 13, '#8c93a5'), p.rect(X + a - 4, Y + 62, 11, 2, INK));
        else (p.rect(X + a - 1, Y + 62, 10, 6, INK), p.rect(X + a, Y + 63, 8, 4, '#8c93a5'));
      }
      /* onions, and a rosette */
      for (let i = 0; i < 6; i++)
        p.oval(X + 292 + (i % 2) * 5, Y + 24 + i * 5, 3.6, 3.2, i % 2 ? '#d8903a' : '#e8ad5a');
      p.rect(X + 294, Y + 18, 1, 5, '#8a6a2a');
      p.oval(X + 218, Y + 24, 7, 7, '#c4453a');
      p.oval(X + 218, Y + 24, 4, 4, '#fff6df');
      p.rect(X + 213, Y + 30, 4, 10, '#c4453a');
      p.rect(X + 219, Y + 30, 4, 10, '#a93325');
      LL.text(p, '1', X + 217, Y + 22, INK);
      /* the 52, and in the end, him driving it */
      F.frame(p, X + 92, Y + 18, 34, 22, '#7a4a2c', (a, b, w, h) => {
        p.rect(a, b, w, h, '#8fc9ec');
        p.rect(a, b + h - 4, w, 4, '#8c93a5');
        p.rect(a + 3, b + 4, 23, 11, '#c4453a');
        p.rect(a + 3, b + 9, 23, 1, '#fff6df');
        for (let i = 0; i < 5; i++) p.rect(a + 5 + i * 4, b + 5, 3, 3, '#33506e');
        for (const i of [7, 20]) p.oval(a + i, b + 15, 2, 2, INK);
        if (e.i > 3) (p.oval(a + 24, b + 7, 1.6, 1.6, '#f0c8a8'), p.rect(a + 22, b + 5, 4, 1, '#6b5d4c'));
      });
      /* the bell, off a bus, on a post of its own */
      p.rect(X + 176, Y + 20, 8, 62, INK);
      p.rect(X + 177, Y + 20, 6, 61, '#ffd400');
      p.rect(X + 177, Y + 20, 2, 61, '#fff3a8');
      p.rect(X + 171, Y + 28, 18, 17, INK);
      p.rect(X + 172, Y + 29, 16, 15, '#c4453a');
      p.rect(X + 172, Y + 29, 16, 1, '#e0705c');
      p.oval(X + 180, Y + 39, 4, 4, INK);
      p.oval(X + 180, Y + 39, 3, 3, '#fff6df');
      p.rect(X + 175, Y + 31, 10, 2, '#fff6df');
      F.lamp(p, X + 140, Y + 3, ['#33506e', '#4a7a9c', '#8fc9ec']);
    },
    live(x, X, Y, t, e) {
      glow(x, X + 140, Y + 26, 70, '#ffd98a', 0.06);
      x.globalCompositeOperation = 'lighter';
      x.fillStyle = '#ff9a4a';
      x.globalAlpha = 0.07;
      x.beginPath();
      x.moveTo(X + 30, Y + 16);
      x.lineTo(X + 74, Y + 16);
      x.lineTo(X + 170, Y + 108);
      x.lineTo(X + 96, Y + 108);
      x.fill();
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
      const press = e.i === 0 || e.i === 3,
        two = e.i === 3 && E.line > 1,
        q = press ? (t % 3.2) / 3.2 : 1,
        b = spr('bucket', () =>
          sprite(24, 18, p => {
            for (let j = 0; j < 13; j++) p.rect(6 - j * 0.28, 3 + j, 12 + j * 0.56, 1, j < 2 ? '#cbd2de' : '#8c93a5');
            p.rect(4, 13, 16, 1, '#5a6072');
            p.rect(8, 4, 1, 11, '#cbd2de');
          })
        );
      put(x, b, X + 118, Y + 85);
      put(x, b, X + 212, Y + 85);
      man(x, 'me', X + 130, Y + 97, 'r', 'sit', t);
      if (press) {
        man(x, 'keith', X + 204, Y + 95, 'l', q < 0.45 ? 'tend' : '', t);
        if (q < 0.5) ring(x, X + 180, Y + 39, q * 2, two);
      } else {
        man(x, 'keith', X + 224, Y + 97, 'l', 'sit', t);
        if (e.i === 2)
          put(
            x,
            spr('leek', () => leek()),
            X + 194,
            Y + 62
          );
      }
      put(
        x,
        spr('kbox', () =>
          sprite(26, 16, p => {
            p.rect(2, 2, 22, 12, WOOD[2]);
            for (let j = 2; j < 14; j += 4) p.rect(2, j, 22, 1, WOOD[4]);
            p.rect(2, 5, 22, 1, WOOD[0]);
            p.rect(2, 9, 22, 1, WOOD[0]);
            p.rect(4, 2, 2, 12, WOOD[1]);
            p.rect(20, 2, 2, 12, WOOD[1]);
          })
        ),
        X + 152,
        Y + 87
      );
      put(
        x,
        spr('mugK', () => F.mug(['#8a5a12', '#c98d1e', '#f3c23c'])),
        X + 154,
        Y + 80
      );
      put(
        x,
        spr('mugK2', () => F.mug(['#33714a', '#4b9150', '#8fd06a'])),
        X + 166,
        Y + 80
      );
      steam(x, X + 158, Y + 79, t, { a: 0.4, h: 12 });
    }
  };
  const leek = () =>
      sprite(14, 34, p => {
        p.rect(5, 14, 4, 16, '#f4f6ea');
        p.rect(5, 14, 1, 16, '#ffffff');
        p.rect(5, 12, 4, 5, '#c5e08a');
        for (const [a, b, c] of [
          [3, 2, '#4b9150'],
          [6, 1, '#6cb36a'],
          [9, 3, '#33714a']
        ])
          p.rect(a, b, 2, 12, c);
        p.rect(4, 30, 6, 1, '#d9c49a');
      }),
    /* once for stop, and twice for go */
    ring = (x, X, Y, q, two) => {
      for (const d of two ? [0, 0.35] : [0]) {
        const k = q - d;
        if (k < 0 || k > 0.65) continue;
        const r = 6 + k * 24;
        x.globalAlpha = 1 - k / 0.65;
        x.fillStyle = '#fff3a8';
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * PI * 2 + 0.2;
          x.fillRect(round(X + cos(a) * r), round(Y + sin(a) * r), 2, 2);
        }
        x.globalAlpha = 1;
      }
    };
  /* he had a go in it. Just round the yard */
  const BUS = f =>
    spr('bus' + f, () =>
      sprite(132, 66, p => {
        const c = ['#7e1f1a', '#b8362a', '#d94c3a', '#f0806a'];
        p.rect(6, 5, 120, 49, c[1]);
        p.rect(6, 5, 120, 2, c[3]);
        p.rect(8, 3, 116, 3, '#efe0bf');
        p.rect(6, 28, 120, 3, '#efe0bf');
        p.rect(6, 45, 120, 9, c[0]);
        for (let i = 0; i < 6; i++) {
          p.rect(12 + i * 15, 10, 13, 14, INK);
          p.rect(13 + i * 15, 11, 11, 12, '#8fc9ec');
          p.rect(13 + i * 15, 11, 11, 4, '#d8eff8');
          if (i < 5)
            (p.rect(12 + i * 15, 33, 13, 11, INK),
              p.rect(13 + i * 15, 34, 11, 9, '#7fb9d6'),
              p.rect(13 + i * 15, 34, 11, 3, '#c6e6f4'));
        }
        /* where the driver sits, on the side you can see him */
        p.rect(101, 9, 24, 16, INK);
        p.rect(102, 10, 22, 14, '#8fc9ec');
        p.rect(98, 32, 27, 15, INK);
        p.rect(99, 33, 25, 13, '#bfe2f2');
        p.rect(88, 32, 8, 22, c[0]);
        p.rect(89, 33, 6, 21, '#5a1613');
        p.rect(104, 1, 20, 8, INK);
        p.rect(105, 2, 18, 6, '#1a1016');
        LL.text(p, '52', 110, 2, '#ffd400');
        p.rect(124, 48, 5, 5, '#ffe9a0');
        p.rect(3, 50, 4, 5, '#ee4630');
        for (const a of [28, 106]) {
          p.oval(a, 55, 10, 9, INK);
          p.oval(a, 56, 7.4, 7.4, '#33384c');
          p.oval(a, 56, 3.4, 3.4, '#cbd2de');
          p.rect(a + (f ? -5 : 4), 55, 2, 2, '#8c93a5');
          p.rect(a - 1, 56 + (f ? 4 : -6), 2, 2, '#8c93a5');
        }
      })
    );
  const WIFE = {
    id: 'mrskeith',
    skin: 'b',
    hair: 'grey',
    style: 'bun',
    sex: 'f',
    glasses: 1,
    on: { top: 'cardigan:green', legs: 'skirt:brown', neck: 'scarf:red' }
  };
  const lady = o =>
    LL.me({
      skin: o.skin,
      hair: o.hair,
      style: o.style,
      sex: o.sex,
      glasses: o.glasses,
      on: { head: '', neck: '', wrist: '', ...o.on }
    });
  R.keithbus = {
    hear: 'bus',
    wide(x, w, h, t, e, n, keep, key) {
      const fy = round(h * (h < 300 ? 0.62 : 0.68));
      put(
        x,
        keep('depot', key, () => {
          const p = new Px(w, h);
          for (let y = 0; y < fy; y++) slide(p, 0, y, w, ['#74b4e4', '#95cbee', '#b9dff4', '#dcf0f6'], (y / fy) * 3);
          cloud(p, w * 0.1, h * 0.2, 74, 1);
          cloud(p, w * 0.3, h * 0.13, 46, 5);
          cloud(p, w * 0.62, h * 0.23, 88, 3);
          /* the depot, and its big doors */
          const bw = round(w * 0.62),
            bx = round(w * 0.05),
            by = fy - 84;
          p.rect(bx - 1, by - 1, bw + 2, 86, INK);
          for (let j = 0; j < 84; j++)
            for (let a = 0; a < bw; a++)
              p.set(
                bx + a,
                by + j,
                j % 4 === 0 ? '#8a4538' : (a + (floor(j / 4) % 2) * 4) % 8 === 0 ? '#8a4538' : '#a8584a'
              );
          p.rect(bx - 4, by - 6, bw + 8, 7, INK);
          p.rect(bx - 3, by - 5, bw + 6, 5, '#d9c49a');
          for (let i = 0; i < 3; i++) {
            const a = bx + 16 + i * ((bw - 20) / 3);
            p.rect(a - 1, by + 25, 82, 59, INK);
            p.rect(a, by + 26, 80, 58, i === 1 ? '#241a2a' : '#4a7a6a');
            if (i !== 1) for (let j = 0; j < 58; j += 5) p.rect(a, by + 26 + j, 80, 1, '#33594d');
            else {
              p.rect(a + 12, by + 46, 56, 38, '#3a2c3c');
              p.rect(a + 12, by + 58, 56, 2, '#5a4a58');
            }
          }
          p.rect(bx + bw / 2 - 42, by + 5, 84, 14, INK);
          p.rect(bx + bw / 2 - 41, by + 6, 82, 12, '#c4453a');
          LL.text(p, 'BUS DEPOT', round(bx + bw / 2 - 20), by + 9, '#fff6df');
          /* the yard, with lines painted on it */
          for (let y = fy; y < h; y++)
            slide(p, 0, y, w, ['#a5a9b4', '#8f94a2', '#6f7484', '#4a4e60'], ((y - fy) / (h - fy)) * 3.6);
          for (let i = 0; i < w / 3; i++)
            p.rect(rnd(i, 1, 21) * w, fy + rnd(i, 2, 21) * (h - fy), 2, 1, i % 2 ? '#7d8292' : '#b9bdc8', 0.6);
          for (let i = 0; i < 5; i++)
            for (let j = 0; j < 12; j++) p.rect(w * 0.08 + i * 60 - j * 1.5, fy + 8 + j, 3, 1, '#ffe27a', 0.7);
          /* the gate, and a bus stop that somebody's very proud of */
          const gx = round(w * 0.86);
          p.rect(gx - 1, fy - 52, 8, 58, INK);
          p.rect(gx, fy - 51, 6, 56, '#8c93a5');
          p.rect(gx, fy - 51, 2, 56, '#cbd2de');
          p.rect(gx + 6, fy - 40, w - gx, 3, INK);
          p.rect(gx + 6, fy - 12, w - gx, 3, INK);
          for (let a = gx + 12; a < w; a += 9) p.rect(a, fy - 40, 2, 42, INK);
          const sx = round(w * 0.79);
          p.rect(sx, fy - 58, 3, 66, INK);
          p.rect(sx - 8, fy - 70, 19, 17, INK);
          p.rect(sx - 7, fy - 69, 17, 15, '#c4453a');
          p.oval(sx + 1.5, fy - 61.5, 6, 6, '#fffaf0');
          LL.text(p, '52', sx - 2, fy - 64, INK);
          return p;
        }),
        0,
        0
      );
      /* eleven miles an hour. It stops for her */
      const end = w * 0.79 - 142;
      e.go = min(1, (e.go || 0) + (max(0, t - (e.was || 0)) / 8) * (E.line ? 3 : 1));
      e.was = t;
      const q = e.go,
        X = round(-140 + (end + 140) * (1 - (1 - q) ** 1.7)),
        going = q < 0.985,
        bob = going && !W.calm ? floor(t * 9) % 2 : 0,
        y = fy + 14;
      const gx = w * 0.79 + 18;
      man(x, WIFE, gx, y + 2, 'l', 'tend', t, { wear: lady, key: 'wife' });
      x.fillStyle = 'rgba(30,24,40,0.28)';
      x.fillRect(X + 8, y - 3, 118, 5);
      /* him at the wheel, behind the glass */
      put(x, BUS(going && floor(t * 6) % 2 ? 1 : 0), X, y - 64 + bob);
      x.save();
      x.beginPath();
      x.rect(X + 99, y - 31 + bob, 25, 13);
      x.clip();
      man(x, 'keith', X + 108, y + 16 + bob, 'r', 'carry', t, { wear: l => l, key: 'hat', mum: 0 });
      x.fillStyle = 'rgba(191,226,242,0.25)';
      x.fillRect(X + 99, y - 31 + bob, 25, 13);
      x.restore();
      if (going)
        for (let i = 0; i < 3; i++) steam(x, X + 2 - i * 5, y - 8, t + i, { n: 2, h: 9, c: '#e8e8ee', a: 0.4 });
      else if (E.line > 0) notes(x, X + 116, y - 60, t, 2);
    }
  };

  /* ---------- Maureen, when the café's shut ---------- */
  R.maureen = {
    hear: 'pots',
    peek: () => [22, 44],
    shell: { brick: 'white', roof: 'slate', chim: 0.86, sign: "MAUREEN'S" },
    room: { paper: ['tiles', ['#b9c9c4', '#d9e6e0', '#eef6f2']], floor: ['check', ['#3a2a36', '#4a3a48', '#e8dfd0']] },
    lamp: [92, 40, 200],
    dark: 0.5,
    tint: '#1c1232',
    still(p, X, Y, n, e) {
      p.rect(X, Y + 44, 320, 4, '#c4453a');
      p.rect(X, Y + 47, 320, 1, '#8f2a28');
      /* the big window, with the name on it the wrong way round */
      F.window(p, X + 20, Y + 12, 92, 42, null, n, { moon: 1 });
      for (let a = 0; a < 100; a++)
        for (let b = 0; b < 8 - (a % 10 < 5 ? 0 : 2); b++)
          p.set(X + 16 + a, Y + 8 + b, floor(a / 5) % 2 ? '#c4453a' : '#fff6df');
      p.rect(X + 15, Y + 7, 102, 1, INK);
      /* the counter, the urn and the cakes nobody had */
      F.units(p, X + 206, Y + 56, 106, ['#8f2a28', '#b8483c', '#cf5f50', '#ec8a78'], ['#8a6d3b', '#d9b27a', '#f3dca0']);
      rects(p, [
        [X + 288, Y + 26, 22, 31, INK],
        [X + 289, Y + 27, 20, 29, '#aab3c4'],
        [X + 289, Y + 27, 4, 29, '#eef2f7'],
        [X + 292, Y + 23, 14, 4, INK],
        [X + 293, Y + 24, 12, 3, '#cbd2de'],
        [X + 296, Y + 46, 5, 3, INK],
        [X + 297, Y + 49, 3, 3, INK]
      ]);
      p.oval(X + 232, Y + 53, 13, 11, INK);
      p.oval(X + 232, Y + 53, 12, 10, '#d8eff8');
      p.rect(X + 218, Y + 54, 29, 10, '#d9b27a');
      p.rect(X + 218, Y + 56, 29, 3, '#d9b27a');
      p.rect(X + 219, Y + 55, 27, 1, INK);
      p.rect(X + 224, Y + 48, 8, 7, '#c98148');
      p.rect(X + 224, Y + 48, 8, 2, '#ffb6d0');
      p.rect(X + 234, Y + 49, 6, 6, '#8a4a2c');
      p.oval(X + 232, Y + 41, 2, 2, '#c98d1e');
      F.units(p, X + 206, Y + 56, 106, ['#8f2a28', '#b8483c', '#cf5f50', '#ec8a78'], ['#8a6d3b', '#d9b27a', '#f3dca0']);
      /* the menu, in chalk */
      p.rect(X + 196, Y + 9, 56, 29, INK);
      p.rect(X + 197, Y + 10, 54, 27, WOOD[2]);
      p.rect(X + 199, Y + 12, 50, 23, '#26332e');
      LL.text(p, 'PIES', X + 215, Y + 13, '#fff6df');
      for (let j = 0; j < 4; j++) {
        p.rect(X + 202, Y + 21 + j * 3, 20 + ((j * 7) % 9), 1, '#c9d6cc');
        p.rect(X + 240, Y + 21 + j * 3, 6, 1, '#ffe27a');
      }
      F.shelf(p, X + 260, Y + 20, 50, [
        [3, (a, b) => p.blit(F.mug(['#8c93a5', '#eef2f7', '#ffffff']), a, b - 8)],
        [14, (a, b) => p.blit(F.mug(['#8c93a5', '#eef2f7', '#ffffff']), a, b - 8)],
        [25, (a, b) => p.blit(F.mug(['#8c93a5', '#eef2f7', '#ffffff']), a, b - 8)],
        [36, (a, b) => p.blit(F.mug(['#8c93a5', '#eef2f7', '#ffffff']), a, b - 8)]
      ]);
      for (const a of [66, 160]) F.lamp(p, X + a, Y + 3, ['#33594d', '#4a7a6a', '#8fc4ae']);
      if (e.i !== 3)
        /* the tables that are finished for the day */
        for (const a of [134, 172]) {
          p.blit(sprite2(upchair()), X + a + 4, Y + 38);
          p.blit(F.table(34, 24), X + a, Y + 64);
        }
    },
    live(x, X, Y, t, e, n) {
      for (const a of [66, 160]) glow(x, X + a, Y + 26, 58, '#ffd98a', 0.055);
      const c = spr('chairM', () => F.chair(['#3a1c18', '#8f2a28', '#c4453a', '#e0705c', '#ffa48c'])),
        full = e.i === 3,
        T = spr('ctable', () => F.table(50, 24, WOOD, ['#c4453a', '#fff6df', '#ffffff']));
      if (full) {
        /* six people in aprons, and one who hasn't got one on */
        const l = ['brenda', 'keith', 'sam', 'dave', 'tess', 'pemberton', 'femi', 'ash']
            .filter(k => S.metOn(W.g, k))
            .slice(0, 5),
          at = [140, 164, 188, 262, 292];
        l.forEach((k, i) =>
          man(
            x,
            k,
            X + at[i],
            Y + (i > 2 ? 88 : 90 + (i % 2) * 4),
            i > 2 ? 'l' : i % 2 ? 'l' : 'd',
            i === 0 ? 'carry' : '',
            t + i,
            { wear: aproned, key: 'ap' }
          )
        );
      }
      put(x, c, X + 24, Y + 65);
      turn(x, c, X + 92, Y + 65);
      const boss = full || e.i === 2;
      man(x, 'maureen', X + 44, Y + 95, 'r', 'sit', t);
      if (full) man(x, 'me', X + 116, Y + 96, 'l', 'tend', t, { wear: aproned, key: 'ap' });
      else man(x, 'me', X + 96, Y + 95, 'l', 'sit', t);
      put(x, T, X + 45, Y + 82);
      /* a sign that's been there since the day she opened */
      put(
        x,
        spr('resv', () =>
          sprite(24, 11, p => {
            p.rect(2, 2, 20, 7, '#fffaf0');
            p.rect(4, 4, 16, 1, '#c4453a');
            p.rect(6, 6, 12, 1, '#c4453a');
          })
        ),
        X + (full ? 74 : 66),
        Y + 73
      );
      put(
        x,
        spr('pot', () => teapot()),
        X + 46,
        Y + 71
      );
      put(
        x,
        spr('mugM', () => F.mug(['#8c93a5', '#eef2f7', '#ffffff'])),
        X + 62,
        Y + 75
      );
      steam(x, X + 66, Y + 74, t, { n: full ? 6 : 4, a: 0.5, h: 15 });
      if (e.i === 2)
        /* she's got her shoes off */
        put(
          x,
          spr('shoes', () =>
            sprite(20, 8, p => {
              p.rect(2, 3, 7, 3, '#fffaf0');
              p.rect(11, 3, 7, 3, '#fffaf0');
              p.rect(2, 5, 7, 1, '#aab3c4');
              p.rect(11, 5, 7, 1, '#aab3c4');
            })
          ),
          X + 26,
          Y + 100
        );
      if (boss) glow(x, X + 56, Y + 66, 40, '#ffe9b0', 0.05);
    }
  };
  /* anybody, with an apron over whatever they've got on */
  const aproned = l => ({ ...E.kit.IN(l), apron: 1 });
  const teapot = () =>
    sprite(18, 13, p => {
      p.oval(8, 7, 5, 4, '#4a7a9c');
      p.oval(7, 6, 2, 1.6, '#8fc9ec');
      p.rect(6, 2, 4, 1, '#4a7a9c');
      p.rect(7, 1, 2, 1, '#c98d1e');
      p.line(12, 8, 15, 4, '#4a7a9c');
      p.line(12, 9, 15, 5, '#33506e');
      p.rect(1, 5, 1, 4, '#4a7a9c');
      p.rect(2, 4, 2, 1, '#4a7a9c');
      p.rect(2, 9, 2, 1, '#4a7a9c');
    });
  /* a canvas, back as something that can go into a still picture */
  const sprite2 = c => {
    const q = new Px(c.width, c.height);
    q.d.set(c.getContext('2d').getImageData(0, 0, c.width, c.height).data);
    return q;
  };

  /* ---------- Mr Pemberton, one record, and the tea dance ---------- */
  const horn = () =>
    sprite(36, 42, p => {
      /* the horn, opening towards us */
      p.oval(20, 12, 13, 10, '#8a5a12');
      p.oval(20, 12, 12, 9, '#c98d1e');
      p.oval(20, 12, 10, 7, '#f3c23c');
      p.oval(21, 13, 7, 5, '#8a5a12');
      p.oval(21, 13, 4, 3, '#3a2410');
      for (let i = 0; i < 6; i++) p.line(20, 12, 20 + cos(i * 1.05) * 11, 12 + sin(i * 1.05) * 8, '#8a5a12', 0.5);
      p.line(14, 20, 11, 29, '#c98d1e');
      p.line(15, 20, 12, 29, '#8a5a12');
      p.rect(3, 31, 30, 9, DARK[2]);
      p.rect(3, 31, 30, 2, DARK[4]);
      p.rect(5, 34, 26, 4, DARK[1]);
      p.rect(31, 34, 3, 1, '#cbd2de');
    });
  const cat = f =>
    spr('cat' + f, () =>
      sprite(26, 15, p => {
        p.soft([[14, 9, 9, 4.6]], ['#2a2530', '#3d3744', '#57505e', '#756e7c', '#968f9c'], { depth: 4, fur: 0.4 });
        p.soft([[6, 7.6, 4, 3.6]], ['#2a2530', '#3d3744', '#57505e', '#756e7c', '#968f9c'], { depth: 3 });
        p.rect(3, 2, 2, 3, '#57505e');
        p.rect(7, 2, 2, 3, '#57505e');
        p.rect(3, 7, 2, 1, INK);
        p.rect(7, 7, 2, 1, INK);
        p.rect(5, 9, 2, 1, '#e39aa8');
        p.rect(22 - f, 11, 3, 2, '#57505e');
        p.rect(3, 3, 1, 1, '#c98a98');
        p.rect(8, 3, 1, 1, '#c98a98');
      })
    );
  R.pemberton = {
    hear: 'fire',
    peek: e => (e.i === 2 ? [206, 34] : [218, 39]),
    turn: (e, line) => (e.i === 3 && line > 0 ? 'dance' : ''),
    shell: { brick: 'grey', roof: 'slate', chim: 0.5, rh: 30 },
    room: {
      paper: ['stripe', ['#1c3a33', '#27493f', '#2f564a']],
      rail: 46,
      skirt: ['#3a2418', '#5b3a26', '#7a5236', '#a07048'],
      floor: ['boards', ['#33201a', '#50321f', '#5f3d26', '#7a5236']]
    },
    lamp: [160, 60, 190],
    dark: 0.55,
    tint: '#0f0a22',
    still(p, X, Y, n, e) {
      F.window(p, X + 22, Y + 12, 34, 34, ['#5a1a22', '#7e2a32', '#a03f45'], n, { moon: 1 });
      F.frame(p, X + 146, Y + 7, 28, 25, '#c98d1e', (a, b, w, h) => {
        /* somebody who'd be disappointed in most of us */
        p.rect(a, b, w, h, '#4a3a2c');
        p.oval(a + w / 2, b + 8, 4, 5, '#e0b08a');
        p.rect(a + w / 2 - 6, b + 13, 12, 8, '#1a1016');
        p.rect(a + w / 2 - 2, b + 13, 4, 3, '#fffaf0');
        p.rect(a + w / 2 - 4, b + 3, 8, 2, '#cbd2de');
        p.rect(a + w / 2 - 3, b + 10, 6, 1, '#cbd2de');
      });
      /* the fire, and the mantelpiece over it */
      rects(p, [
        [X + 122, Y + 38, 76, 4, INK],
        [X + 123, Y + 39, 74, 2, '#eef2f7'],
        [X + 128, Y + 42, 64, 42, INK],
        [X + 129, Y + 42, 62, 41, '#d5dbe4'],
        [X + 129, Y + 42, 62, 2, '#aab3c4'],
        [X + 142, Y + 52, 36, 32, INK],
        [X + 144, Y + 54, 32, 30, '#2a1a1c'],
        [X + 144, Y + 54, 32, 3, '#120a10'],
        [X + 146, Y + 80, 28, 4, '#1a1016'],
        [X + 148, Y + 78, 24, 3, WOOD[1]],
        [X + 126, Y + 84, 68, 4, INK],
        [X + 127, Y + 85, 66, 2, '#8c93a5']
      ]);
      /* a candlestick each side, and whatever he's filed there */
      for (const a of [130, 187])
        (p.rect(X + a, Y + 28, 4, 10, INK),
          p.rect(X + a + 1, Y + 29, 2, 9, '#fffaf0'),
          p.rect(X + a - 1, Y + 36, 6, 2, '#c98d1e'));
      if (e.i > 1) {
        p.rect(X + 153, Y + 33, 14, 6, INK);
        F.frame(p, X + 152, Y + 24 + 9, 16, 1, '#c98d1e');
      }
      if (e.i > 1) {
        p.rect(X + 138, Y + 24, 13, 15, INK);
        p.rect(X + 139, Y + 25, 11, 13, '#c98d1e');
        p.rect(X + 141, Y + 27, 7, 9, '#ffb6d0');
        p.rect(X + 142, Y + 29, 5, 1, INK);
        p.rect(X + 142, Y + 32, 5, 1, INK);
      }
      if (e.i > 3) {
        p.rect(X + 169, Y + 25, 16, 14, INK);
        p.rect(X + 170, Y + 26, 14, 12, '#c98d1e');
        p.rect(X + 172, Y + 28, 10, 8, '#d9c49a');
        p.rect(X + 175, Y + 30, 2, 5, INK);
        p.rect(X + 178, Y + 30, 2, 5, '#8a5a6a');
      }
      F.bookcase(p, X + 66, Y + 20, 44, 66, 11, DARK);
      /* the box with a label on. 'Shoes, Thursday' */
      F.shelf(p, X + 208, Y + 27, 46, [
        [
          4,
          (a, b) => {
            p.rect(a, b - 11, 25, 11, INK);
            p.rect(a + 1, b - 10, 23, 9, e.i > 2 ? '#7a5236' : '#a07048');
            p.rect(a + 1, b - 10, 23, 3, '#c49a6a');
            p.rect(a + 7, b - 6, 12, 4, '#fffaf0');
            p.rect(a + 8, b - 4, 9, 1, INK);
          }
        ],
        [33, (a, b) => F.books(p, a, b, 3, 5)]
      ]);
      /* a little table for the gramophone */
      p.blit(F.table(44, 26, DARK), X + 262, Y + 62);
      F.rug(p, X + 160, Y + 101, 88, 8, ['#5a1a22', '#a03f45', '#c98d1e']);
      /* a saucer. He isn't saying */
      p.oval(X + 206, Y + 95, 7, 2.6, INK);
      p.oval(X + 206, Y + 94.6, 6, 2, '#fffaf0');
      p.oval(X + 206, Y + 94.6, 3.6, 1, '#e8ecf2');
    },
    live(x, X, Y, t, e) {
      fire(x, X + 150, Y + 79, t);
      put(x, spr('horn', horn), X + 266, Y + 23);
      if (e.i !== 2) notes(x, X + 284, Y + 26, t, 3);
      put(x, cat(floor(t * 1.4) % 5 === 0 ? 1 : 0), X + 178, Y + 78);
      const c = ['#3a1418', '#6b2228', '#8a3238', '#b04a4c'];
      sat(x, 'me', X + 92, Y + 104, 'r', c, t);
      if (e.i === 2) {
        /* is this tie too much? */
        man(x, 'pemberton', X + 236, Y + 98, 'd', 'carry', t);
      } else sat(x, 'pemberton', X + 238, Y + 104, 'l', c, t);
      /* his left foot. He looks at it, and it stops */
      if (!e.i && !W.calm && t % 4 < 2.6 && floor(t * 5) % 2) {
        x.fillStyle = '#2a2136';
        x.fillRect(X + 219, Y + 92, 5, 2);
      }
      if (e.i > 3 && e.m === 1)
        put(
          x,
          spr('chess', () =>
            sprite(36, 24, p => {
              p.rect(2, 10, 32, 3, WOOD[3]);
              for (let i = 0; i < 8; i++) p.rect(2 + i * 4, 10, 4, 2, i % 2 ? '#fff6df' : INK);
              for (const [a, h, c] of [
                [5, 5, '#fff6df'],
                [10, 7, '#fff6df'],
                [22, 6, '#5a4a58'],
                [28, 8, '#5a4a58']
              ])
                (p.rect(a, 10 - h, 3, h, c), p.rect(a - 1, 9, 5, 1, c));
              p.rect(16, 13, 4, 10, WOOD[1]);
            })
          ),
          X + 148,
          Y + 78
        );
    }
  };
  const ABBOTT = {
    id: 'missabbott',
    skin: 'b',
    hair: 'white',
    style: 'bob',
    sex: 'f',
    on: { top: 'cardigan:red', legs: 'skirt:navy', feet: 'boots:red' }
  };
  /* everybody else is a bit blurred. Those two are perfectly still */
  R.dance = {
    shell: { brick: 'red', roof: 'tile', chim: 0, rh: 34 },
    room: {
      paper: ['plain', ['#c9a878', '#dcc194', '#ead6b0']],
      rail: 50,
      floor: ['boards', ['#7a4a2c', '#b9854f', '#c99660', '#e3b077']]
    },
    lamp: [160, 60, 260],
    dark: 0.3,
    tint: '#3a1a3c',
    still(p, X, Y, n) {
      for (const a of [18, 258]) F.window(p, X + a, Y + 14, 38, 32, ['#7e221b', '#a93325', '#cf4b38'], n);
      /* the stage, with a very small band on it */
      p.rect(X + 100, Y + 12, 120, 58, INK);
      p.rect(X + 101, Y + 13, 118, 56, '#5a1a22');
      for (let a = 0; a < 118; a += 6) p.rect(X + 101 + a, Y + 13, 2, 56, '#7e2a32');
      for (const a of [101, 205])
        for (let i = 0; i < 14; i++)
          p.rect(X + a + i, Y + 13, 1, 56, ['#8f2a28', '#c4453a', '#e0705c', '#c4453a'][i % 4]);
      for (let a = 0; a < 118; a++)
        p.rect(X + 101 + a, Y + 13, 1, 7 + abs((a % 20) - 10) * 0.4, a % 20 < 10 ? '#c4453a' : '#a93325');
      p.rect(X + 98, Y + 64, 124, 14, INK);
      p.rect(X + 99, Y + 65, 122, 12, WOOD[2]);
      p.rect(X + 99, Y + 65, 122, 2, WOOD[4]);
      /* flags, all the way across */
      for (let a = 0; a < 320; a++) p.rect(X + a, Y + 5 + round(abs(((a % 80) - 40) / 40) * -4 + 4), 1, 1, INK);
      for (let i = 0; i < 26; i++) {
        const a = 6 + i * 12,
          y = Y + 6 + round(abs(((a % 80) - 40) / 40) * -4 + 4);
        for (let j = 0; j < 6; j++)
          p.rect(X + a + j * 0.5, y + j, 6 - j, 1, ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a'][i % 4]);
      }
      /* tea, at the back, in the big pot */
      p.blit(F.table(48, 24, WOOD, ['#4a7a9c', '#fff6df', '#ffffff']), X + 262, Y + 58);
      p.blit(teapot(), X + 268, Y + 47);
      for (let i = 0; i < 3; i++) p.blit(F.mug(['#8c93a5', '#eef2f7', '#ffffff']), X + 286 + i * 7, Y + 51);
    },
    live(x, X, Y, t) {
      const folk = [
        ['brenda', 42, 90, 'r'],
        ['keith', 96, 92, 'l'],
        ['maureen', 232, 91, 'r'],
        ['vet', 284, 93, 'l']
      ];
      /* a three-piece, on the stage */
      man(
        x,
        { id: 'band1', skin: 'e', hair: 'black', style: 'short', on: { top: 'work:black' } },
        X + 140,
        Y + 76,
        'd',
        'carry',
        t,
        { wear: o => lady({ ...o, on: { top: 'wax:navy', legs: 'work:black' } }), key: 'b1', cut: 44 }
      );
      man(x, { id: 'band2', skin: 'c', hair: 'grey', style: 'bald' }, X + 182, Y + 76, 'd', 'carry', t, {
        wear: o => lady({ ...o, on: { top: 'wax:navy', legs: 'work:black', neck: 'bowtie:red' } }),
        key: 'b2',
        cut: 44
      });
      put(
        x,
        spr('gband', () => sprite2(LL.T.guitar().canvas())),
        X + 130,
        Y + 44
      );
      glow(x, X + 160, Y + 40, 70, '#ffd98a', 0.06);
      /* the others go round. They're a blur */
      folk.forEach(([k, a, b, d], i) => {
        const s = W.calm ? 0 : sin(t * 2.2 + i * 1.7) * 7;
        x.globalAlpha = 0.24;
        man(x, k, X + a + s - 3, Y + b, d, 'tend', t, { mum: 1, f: floor(t * 5 + i) % 4 });
        x.globalAlpha = 0.34;
        man(x, k, X + a + s, Y + b, d, 'tend', t, { mum: 1, f: floor(t * 5 + i) % 4 });
        x.globalAlpha = 0.24;
        man(x, k, X + a + s + 3, Y + b, d, 'tend', t, { mum: 1, f: floor(t * 5 + i) % 4 });
      });
      x.globalAlpha = 1;
      glow(x, X + 160, Y + 74, 62, '#fff2c4', 0.12);
      const sw = floor(t / 3.4) % 2;
      man(x, 'pemberton', X + 160 - (sw ? -9 : 9), Y + 101, sw ? 'l' : 'r', 'tend', t, { f: 0 });
      man(x, ABBOTT, X + 160 + (sw ? -9 : 9), Y + 101, sw ? 'r' : 'l', 'tend', t, { wear: lady, key: 'abb' });
      notes(x, X + 176, Y + 40, t, 4);
      /* the glitter ball, and what it does to everything */
      const cx = X + 160,
        cy = Y + 14;
      put(
        x,
        spr('ball', () =>
          sprite(17, 21, p => {
            p.rect(8, 0, 1, 5, INK);
            for (let b = -7; b <= 7; b++)
              for (let a = -7; a <= 7; a++) {
                const d = a * a + b * b;
                if (d > 47) continue;
                /* little mirrors, brighter where the light is */
                const seam = (b + 7) % 3 === 0 || abs(a * (1 + d / 90)) % 3.2 < 0.8,
                  k = (a + 3) ** 2 + (b + 3) ** 2;
                p.set(
                  8 + a,
                  12 + b,
                  seam ? '#7d8599' : k < 6 ? '#ffffff' : k < 24 ? '#e4eaf2' : k < 70 ? '#b9c2d0' : '#8c93a5'
                );
              }
          })
        ),
        cx - 8,
        cy - 11
      );
      x.fillStyle = '#fffaf0';
      for (let i = 0; i < 26; i++) {
        const a = rnd(i, 1, 33) * PI * 2 + (W.calm ? 0 : t * 0.25),
          d = 40 + rnd(i, 2, 33) * 118,
          px = cx + cos(a) * d,
          py = Y + 54 + sin(a) * d * 0.42;
        if (px < X + 4 || px > X + 314 || py < Y + 8 || py > Y + 106) continue;
        x.globalAlpha = 0.16 + 0.24 * abs(sin(t * 2 + i));
        x.fillRect(round(px), round(py), 2, 2);
      }
      x.globalAlpha = 1;
    }
  };

  /* ---------- Sam, one good thing a day ---------- */
  R.sam = {
    hear: 'pots',
    peek: e => (e.i ? [150, 46] : [38, 32]),
    shell: { brick: 'brown', roof: 'slate', chim: 0.12, rh: 26 },
    room: {
      paper: ['plain', ['#6d8aa0', '#84a0b5', '#97b1c4']],
      floor: ['boards', ['#8a6643', '#b98f62', '#c79f72', '#dcb98c']]
    },
    lamp: [168, 36, 200],
    dark: 0.45,
    tint: '#141a3c',
    still(p, X, Y, n, e) {
      F.window(p, X + 124, Y + 12, 76, 36, ['#c98d1e', '#e3b04a', '#f6cf78'], n, { moon: 1 });
      /* little lights along the top of the wall */
      for (let a = 0; a < 320; a += 1) p.rect(X + a, Y + 6 + round(sin((a / 40) * PI) ** 2 * 3), 1, 1, '#33506e');
      F.units(p, X + 10, Y + 57, 70, ['#8c93a5', '#c6cfda', '#dde3ea', '#ffffff'], ['#8a6643', '#c79f72', '#e8cfa4']);
      F.shelf(p, X + 14, Y + 30, 60, [
        [4, (a, b) => p.blit(F.mug(['#33506e', '#4a7a9c', '#8fc9ec']), a, b - 8)],
        [15, (a, b) => p.blit(F.mug(['#33506e', '#4a7a9c', '#8fc9ec']), a, b - 8)],
        [28, (a, b) => F.jar(p, a, b, '#e9b872', 8, 11, 1)],
        [38, (a, b) => F.jar(p, a, b, '#c9793f', 8, 11, 1)],
        [48, (a, b) => F.jar(p, a, b, '#6cb36a', 8, 11, 1)]
      ]);
      p.blit(LL.T.kettle(), X + 20, Y + 35);
      /* eight books, in order of how tall they are */
      p.rect(X + 232, Y + 41, 66, 4, INK);
      p.rect(X + 233, Y + 42, 64, 2, WOOD[4]);
      for (let i = 0; i < 9; i++) {
        const h = 9 + i * 1.6;
        p.rect(X + 236 + i * 5, Y + 41 - h, 5, h, INK);
        p.rect(
          X + 237 + i * 5,
          Y + 42 - h,
          3,
          h - 1,
          ['#c4453a', '#d9784f', '#e3b04a', '#6cb36a', '#4b9150', '#4a90bd', '#2f6d94', '#7a4a8c', '#a87abc'][i]
        );
      }
      F.plant(p, X + 288, Y + 86);
      F.frame(p, X + 92, Y + 16, 20, 24, '#fffaf0', (a, b, w, h) => {
        /* gran, who started it */
        p.rect(a, b, w, h, '#c9d6e4');
        p.oval(a + w / 2, b + 8, 4, 4.4, '#8a5a3c');
        p.oval(a + w / 2, b + 5, 5, 3, '#e8e8ee');
        p.rect(a + 2, b + 13, w - 4, 7, '#c4453a');
      });
      /* a low bed that's a sofa in the day, with the blanket folded */
      p.blit(F.sofa(['#33506e', '#4a6f8c', '#6a90ac', '#94b6cc'], 72), X + 226, Y + 53);
      p.rect(X + 262, Y + 66, 24, 9, INK);
      p.rect(X + 263, Y + 67, 22, 7, '#e3b04a');
      p.rect(X + 263, Y + 70, 22, 1, '#fff6df');
      F.rug(p, X + 162, Y + 101, 66, 7.4, ['#4a7a9c', '#94b6cc', '#e8eef4']);
      /* shoes, side by side */
      p.rect(X + 88, Y + 83, 7, 4, INK);
      p.rect(X + 97, Y + 83, 7, 4, INK);
      p.rect(X + 89, Y + 84, 5, 2, '#eef2f7');
      p.rect(X + 98, Y + 84, 5, 2, '#eef2f7');
    },
    live(x, X, Y, t, e, n) {
      for (let i = 0; i < 16; i++) {
        const a = 10 + i * 20,
          on = W.calm || floor(t * 0.7 + i * 1.7) % 5;
        x.fillStyle = on ? ['#ffd98a', '#ffb6a0', '#a8dcff', '#c8f0a8'][i % 4] : '#5a6a7c';
        x.fillRect(X + a, Y + 8 + round(sin((a / 40) * PI) ** 2 * 3), 2, 3);
        if (on) glow(x, X + a, Y + 10, 9, '#ffd98a', 0.05);
      }
      if (n.k === 'rain' || (e.i > 3 && e.m === 1)) {
        /* drops down the glass. One of them's Sam's */
        for (let i = 0; i < 9; i++) {
          const q = (t * (0.1 + rnd(i, 1, 44) * 0.12) + rnd(i, 2, 44)) % 1;
          x.fillStyle = i === 3 ? '#ffe27a' : '#cfe4f4';
          x.fillRect(X + 128 + i * 8, Y + 13 + round(q * 32), 1, 3);
        }
      }
      const c = spr('chairS', () => F.chair(['#5a4a3a', '#a07a50', '#c79f72', '#dcb98c', '#f0d8b0'])),
        stand = !e.i;
      put(x, c, X + 116, Y + 66);
      if (!stand) turn(x, c, X + 186, Y + 66);
      man(x, 'me', X + 136, Y + 96, 'r', 'sit', t);
      if (stand) man(x, 'sam', X + 74, Y + 95, 'r', '', t);
      else man(x, 'sam', X + 190, Y + 96, 'l', 'sit', t);
      put(
        x,
        spr('stable', () => F.table(52, 24, ['#5a4a3a', '#a07a50', '#c79f72', '#dcb98c', '#f0d8b0'])),
        X + 137,
        Y + 83
      );
      const jig = e.i > 3 && e.m === 0;
      if (jig)
        put(
          x,
          spr('jig', () =>
            sprite(34, 8, p => {
              for (let a = 0; a < 30; a++)
                for (let b = 0; b < 4; b++)
                  p.set(a + 2, b + 2, (floor(a / 4) + floor(b / 2)) % 2 ? '#8fc9ec' : a < 16 ? '#6cb36a' : '#e3b04a');
              p.rect(18, 3, 4, 2, INK);
            })
          ),
          X + 146,
          Y + 78
        );
      /* the notebook: by the kettle to begin with, and then on the table between you */
      const nb = spr('nbook' + (stand ? 0 : 1) + (e.i === 3 ? 'f' : ''), () =>
        stand
          ? sprite(12, 8, p => {
              p.rect(2, 2, 8, 4, '#c4453a');
              p.rect(2, 5, 8, 1, '#fffaf0');
            })
          : sprite(24, 9, p => {
              p.rect(2, 4, 20, 3, '#c4453a');
              p.rect(3, 2, 8, 4, '#fffaf0');
              p.rect(13, 2, 8, 4, '#fff6df');
              for (const a of [4, 14]) (p.rect(a, 3, 6, 1, '#8a9ac0'), p.rect(a, 5, 4, 1, '#8a9ac0'));
            })
      );
      put(x, nb, stand ? X + 48 : jig ? X + 180 : X + 152, stand ? Y + 51 : jig ? Y + 78 : Y + 76);
      put(
        x,
        spr('mugS1', () => F.mug(['#33506e', '#4a7a9c', '#8fc9ec'])),
        X + 141,
        Y + 76
      );
      steam(x, X + 145, Y + 75, t, { a: 0.45, h: 12 });
      if (!stand && !jig)
        (put(
          x,
          spr('mugS1', () => F.mug()),
          X + 177,
          Y + 76
        ),
          steam(x, X + 181, Y + 75, t + 1, { a: 0.45, h: 12 }));
      if (stand || e.i === 2) steam(x, X + 40, Y + 40, t, { n: 7, h: 20, a: 0.55, big: 3 });
      if (e.i === 3 && E.line > 0)
        /* 'They picked up.' */
        put(
          x,
          spr('torn', () =>
            sprite(13, 15, p => {
              p.rect(2, 2, 9, 11, '#fffaf0');
              for (let a = 2; a < 11; a += 2) p.rect(a, 1, 1, 1, '#fffaf0');
              p.rect(3, 6, 7, 1, '#4a6aa8');
              p.rect(3, 8, 4, 1, '#4a6aa8');
            })
          ),
          X + 160,
          Y + 60 + (W.calm ? 0 : round(sin(t * 1.6)))
        );
    }
  };

  /* ---------- Dave, a workbench, and somebody on the sofa ---------- */
  const BARRY = {
    ear: 'lop',
    body: 'orange',
    head: 'orange',
    ears: 'brown',
    chest: 'cream',
    feet: 'cream',
    blaze: 0.8,
    fur: 1.2
  };
  /* your place, in matchsticks. s: how much of it there is. lit: the little windows are on */
  const model = (s, lit) =>
    sprite(74, 36, p => {
      const M1 = lit ? ['#5a3a24', '#8a623c', '#a87c4e', '#c89a64'] : ['#8a5a30', '#c9975a', '#e3b87c', '#f6dcaa'];
      p.rect(2, 28, 70, 5, lit ? '#42583a' : '#5a7a4a');
      p.rect(2, 28, 70, 1, lit ? '#6f8a4c' : '#8fb86a');
      /* the shed, a match at a time */
      p.rect(24, 13, 28, 15, M1[1]);
      for (let i = 0; i < 28; i += 2) p.rect(24 + i, 13, 1, 15, M1[2]);
      for (let j = 0; j < 7; j++) p.rect(21 + j * 1.5, 12 - j, 34 - j * 3, 1, j % 2 ? M1[0] : M1[1]);
      p.rect(44, 3, 4, 6, M1[0]);
      p.rect(28, 17, 6, 5, lit ? '#ffe27a' : INK);
      p.rect(40, 17, 6, 11, lit ? '#ffb84a' : INK);
      for (let i = 0; i < 6; i++) p.rect(29 + i * 3, 13, 1, 1, '#c4453a');
      /* pens, and the fence somebody sat on */
      for (let i = 0; i < 3; i++) {
        p.rect(53 + i * 6, 22, 5, 6, M1[1]);
        p.rect(54 + i * 6, 23, 3, 3, lit ? '#ffe27a' : INK);
      }
      if (s !== 2)
        for (let i = 0; i < 9; i++) (p.rect(4 + i * 2.2, 21, 1, 8, M1[i % 2 ? 2 : 1]), p.rect(4, 23, 19, 1, M1[0]));
      else for (let i = 0; i < 9; i++) p.rect(3 + i * 2.2, 26 + (i % 3), 4, 1, M1[i % 2 ? 2 : 1]);
      /* you, carrying something. Keith isn't to scale */
      p.rect(18, 24, 2, 4, '#33506e');
      p.rect(18, 22, 2, 2, '#e0b08a');
      p.rect(20, 25, 2, 2, '#c4453a');
      if (s > 2) (p.rect(12, 19, 3, 9, '#4b9150'), p.rect(12, 16, 3, 3, '#e0b08a'), p.rect(11, 15, 5, 1, '#6b5d4c'));
    });
  R.dave = {
    peek: e => (!e.i ? [138, 32] : e.i > 3 && e.m === 2 ? [80, 56] : [180, 32]),
    shell: { brick: 'wood', roof: 'brown', chim: 0, rh: 26, slope: 1 },
    room: {
      skirt: ['#2c2a34', '#3d3a44', '#4c4956', '#7d7a88'],
      paper: ['planks', ['#3d3a44', '#5d5a66', '#686572', '#7d7a88']],
      floor: ['stone', ['#4a4654', '#66616f', '#7d7886']]
    },
    lamp: [166, 44, 190],
    dark: 0.5,
    tint: '#120f26',
    still(p, X, Y, n, e) {
      F.window(p, X + 20, Y + 14, 36, 26, null, n, { moon: 1 });
      /* everything he's got, with its shape drawn round it */
      p.rect(X + 104, Y + 9, 108, 32, INK);
      p.rect(X + 105, Y + 10, 106, 30, '#c79f72');
      for (let a = 0; a < 106; a += 5) for (let b = 0; b < 30; b += 5) p.set(X + 107 + a, Y + 12 + b, '#8a6643');
      const T1 = [
        [112, 15, 3, 17, WOOD[3]],
        [109, 13, 9, 5, '#8c93a5'],
        [128, 14, 20, 9, '#cbd2de'],
        [146, 14, 6, 9, WOOD[2]],
        [128, 27, 3, 11, '#c4453a'],
        [129, 19, 1, 9, '#cbd2de'],
        [138, 27, 3, 11, '#ffd400'],
        [139, 24, 1, 4, '#cbd2de'],
        [162, 14, 3, 22, '#8c93a5'],
        [159, 13, 9, 4, '#8c93a5'],
        [178, 16, 24, 3, '#ffd400'],
        [178, 24, 14, 12, '#8c93a5'],
        [181, 27, 8, 6, '#c79f72']
      ];
      for (const [a, b, w, h] of T1) p.rect(X + a - 1, Y + b - 1, w + 2, h + 2, INK);
      for (const [a, b, w, h, c] of T1) p.rect(X + a, Y + b, w, h, c);
      /* hutches, waiting to go out */
      for (let i = 0; i < 2; i++) {
        const y = Y + 24 + i * 31;
        p.rect(X + 262, y, 46, 30, INK);
        p.rect(X + 263, y + 1, 44, 28, WOOD[2]);
        p.rect(X + 263, y + 1, 44, 3, i ? WOOD[3] : '#4b9150');
        p.rect(X + 266, y + 7, 24, 18, INK);
        for (let a = 0; a < 24; a += 3) p.rect(X + 266 + a, y + 7, 1, 18, '#8c93a5');
        for (let b = 0; b < 18; b += 3) p.rect(X + 266, y + 7 + b, 24, 1, '#8c93a5');
        p.rect(X + 293, y + 7, 12, 18, WOOD[1]);
        p.rect(X + 295, y + 15, 2, 3, '#ffd98a');
      }
      F.lamp(p, X + 166, Y + 3, ['#33594d', '#4a7a6a', '#8fc4ae']);
      /* the bench */
      p.rect(X + 118, Y + 58, 100, 6, INK);
      p.rect(X + 119, Y + 59, 98, 4, WOOD[3]);
      p.rect(X + 119, Y + 59, 98, 1, WOOD[4]);
      for (const a of [124, 204])
        (p.rect(X + a - 1, Y + 64, 10, 24, INK),
          p.rect(X + a, Y + 64, 8, 23, WOOD[2]),
          p.rect(X + a, Y + 64, 2, 23, WOOD[3]));
      p.rect(X + 133, Y + 76, 71, 3, INK);
      p.rect(X + 133, Y + 77, 71, 1, WOOD[3]);
      for (let i = 0; i < 26; i++) p.rect(X + 126 + rnd(i, 1, 71) * 92, Y + 90 + rnd(i, 2, 71) * 12, 2, 1, '#e3b87c');
    },
    live(x, X, Y, t, e) {
      const dark = e.i === 3 && E.line >= 0,
        stage = e.i > 3 ? 3 : e.i;
      if (!dark) glow(x, X + 166, Y + 26, 80, '#ffe9b0', 0.06);
      /* the sofa. It's Barry's */
      put(
        x,
        spr('dsofa', () => dimmed(F.sofa(['#4a5a34', '#66784a', '#82965f', '#a4b884'], 76), 0.12)),
        X + 14,
        Y + 50
      );
      const nap = e.i === 2 ? {} : (t * 0.5) % 6 < 0.4 ? { twitch: 1 } : {};
      bun(x, BARRY, e.i === 2 ? 'wash' : 'front', 1, X + (e.i > 3 && e.m === 2 ? 52 : 38), Y + 76, nap);
      /* the thing on the bench */
      if (stage === 0)
        put(
          x,
          spr('sheet', () =>
            sprite(80, 36, p => {
              for (let a = 0; a < 76; a++) {
                const h = 14 + 11 * sin((a / 76) * PI) + (a > 46 && a < 53 ? 7 : 0) + sin(a * 0.5) * 1.2;
                p.rect(a + 2, 34 - h, 1, h, a % 9 < 2 ? '#c6cfda' : '#e8ecf2');
                p.rect(a + 2, 34 - h, 1, 1, '#ffffff');
              }
              for (let a = 6; a < 72; a += 11) p.rect(a, 20 + ((a * 3) % 7), 1, 12, '#aab3c4');
            })
          ),
          X + 128,
          Y + 25
        );
      else {
        put(
          x,
          spr('model' + stage + (dark ? 'l' : ''), () => model(stage, dark)),
          X + 131,
          Y + 25
        );
        if (e.i > 3 && e.m === 3) glow(x, X + 168, Y + 44, 46, '#ffc85a', 0.12);
      }
      const sit = e.i > 3 && e.m === 2;
      if (sit) {
        man(x, 'me', X + 100, Y + 104, 'l', 'sit', t);
        man(x, 'dave', X + 136, Y + 105, 'l', 'sit', t + 1);
      } else {
        man(x, 'me', X + 112, Y + 96, 'r', e.i === 2 ? 'tend' : '', t);
        man(x, 'dave', X + (stage ? 232 : 176), Y + 97, stage ? 'l' : 'd', e.i === 2 ? 'tend' : '', t);
      }
      if (e.i > 3 && e.m === 0) {
        x.fillStyle = INK;
        x.fillRect(X + 118, Y + 69, 108, 6);
        x.fillStyle = WOOD[3];
        x.fillRect(X + 119, Y + 70, 106, 4);
        x.fillStyle = WOOD[4];
        x.fillRect(X + 119, Y + 70, 106, 1);
      }
      if (dark) {
        /* he's turned the big light off */
        x.fillStyle = '#0b0820';
        x.globalAlpha = 0.5;
        x.fillRect(X, Y, 320, 110);
        x.globalAlpha = 1;
        put(
          x,
          spr('modell3', () => model(3, 1)),
          X + 131,
          Y + 25
        );
        glow(x, X + 168, Y + 46, 84, '#ffc85a', 0.1);
        glow(x, X + 172, Y + 49, 18, '#ffe9a0', 0.1);
      }
    }
  };

  /* ---------- Tess, revising ---------- */
  R.tess = {
    peek: () => [138, 60],
    shell: { brick: 'red', roof: 'tile', chim: 0.14, rh: 28 },
    room: { paper: ['spots', ['#c98f7a', '#dba68e', '#f0c4ac']], floor: ['carpet', ['#2f6a6c', '#3f8082', '#549698']] },
    lamp: [120, 44, 210],
    dark: 0.42,
    tint: '#2a1236',
    still(p, X, Y, n, e) {
      F.window(p, X + 16, Y + 13, 34, 32, ['#33714a', '#4b9150', '#74b155'], n, { moon: 1 });
      /* a whole rabbit, on cards. You're the one who had to move the liver */
      const x = X + 108,
        y = Y + 7;
      p.oval(x + 30, y + 27, 25, 14, '#fff6df');
      p.oval(x + 30, y + 27, 24, 13, '#8c7f86');
      p.oval(x + 30, y + 27, 23, 12, '#fff6df');
      p.oval(x + 63, y + 17, 11, 9, '#8c7f86');
      p.oval(x + 63, y + 17, 10, 8, '#fff6df');
      p.rect(x + 57, y - 1, 4, 13, '#8c7f86');
      p.rect(x + 58, y, 2, 12, '#fff6df');
      p.rect(x + 65, y - 2, 4, 12, '#8c7f86');
      p.rect(x + 66, y - 1, 2, 11, '#fff6df');
      p.rect(x + 67, y + 15, 2, 2, INK);
      p.oval(x + 4, y + 22, 5, 5, '#8c7f86');
      p.oval(x + 4, y + 22, 4, 4, '#fff6df');
      for (const [a, b, c, w, h] of [
        [42, 18, '#ee8a8a', 11, 10],
        [30, 26, '#c4453a', 11, 9],
        [17, 24, '#e3b04a', 11, 10],
        [12, 13, '#8fc9ec', 10, 8],
        [27, 14, '#a8d47a', 11, 9],
        [58, 22, '#c9a0d8', 9, 7]
      ]) {
        p.rect(x + a - 1, y + b - 1, w + 2, h + 2, INK);
        p.rect(x + a, y + b, w, h, '#fffaf0');
        p.rect(x + a + 1, y + b + 1, w - 2, h - 5, c);
        p.rect(x + a + 1, y + b + h - 3, w - 4, 1, INK);
        p.rect(x + a + (w >> 1), y + b - 1, 2, 2, '#ee4630');
      }
      /* the light switch, which isn't part of a rabbit */
      p.rect(X + 200, Y + 36, 9, 11, INK);
      p.rect(X + 201, Y + 37, 7, 9, '#fffaf0');
      p.rect(X + 203, Y + 39, 3, 4, '#aab3c4');
      F.door(p, X + 214, Y + 20, ['#b98f62', '#d9b27a', '#efcf9c'], (a, b) => {
        if (e.i >= 3) {
          /* the uniform. It says Tass */
          p.rect(a + 15, b + 3, 4, 4, INK);
          p.rect(a + 5, b + 7, 24, 30, INK);
          p.rect(a + 6, b + 8, 22, 28, '#4b9150');
          p.rect(a + 6, b + 8, 22, 2, '#8fd06a');
          p.rect(a + 3, b + 9, 4, 11, INK);
          p.rect(a + 27, b + 9, 4, 11, INK);
          p.rect(a + 4, b + 10, 3, 9, '#4b9150');
          p.rect(a + 27, b + 10, 3, 9, '#4b9150');
          p.rect(a + 15, b + 9, 4, 5, '#fff6df');
          p.rect(a + 16, b + 17, 10, 6, INK);
          p.rect(a + 17, b + 18, 8, 4, '#fffaf0');
          p.rect(a + 18, b + 19, 6, 1, '#c4453a');
        } else {
          p.rect(a + 11, b + 5, 12, 9, '#ffd400');
          p.rect(a + 13, b + 8, 8, 1, INK);
        }
      });
      /* a bed under a lot of books */
      p.rect(X + 258, Y + 58, 56, 28, INK);
      p.rect(X + 259, Y + 59, 54, 12, '#7fb9d6');
      for (let a = 0; a < 54; a += 9) p.rect(X + 259 + a, Y + 59, 4, 12, '#fff6df');
      p.rect(X + 259, Y + 71, 54, 10, WOOD[2]);
      p.rect(X + 300, Y + 53, 13, 8, INK);
      p.rect(X + 301, Y + 54, 11, 6, '#fffaf0');
      for (let i = 0; i < 4; i++) {
        p.rect(X + 266 - (i % 2) * 2, Y + 53 - i * 6, 26, 6, INK);
        p.rect(X + 267 - (i % 2) * 2, Y + 54 - i * 6, 24, 4, ['#c4453a', '#2f6d94', '#e3b04a', '#7a4a8c'][i]);
        p.rect(X + 267 - (i % 2) * 2, Y + 57 - i * 6, 24, 1, '#fffaf0');
      }
      F.rug(p, X + 144, Y + 101, 62, 7, ['#ff8fb0', '#ffd0dc', '#ff8fb0']);
      F.shelf(p, X + 58, Y + 28, 42, [
        [3, (a, b) => F.books(p, a, b, 4, 9)],
        [24, (a, b) => F.jar(p, a, b, '#a8dcff', 9, 12)]
      ]);
    },
    live(x, X, Y, t, e) {
      glow(x, X + 146, Y + 30, 74, '#ffe0b0', 0.05);
      /* the good chair, and who's in it */
      put(x, armchair(['#5a2f6a', '#7a4a8c', '#a06ab4', '#c898d8']), X + 46, Y + 55);
      put(
        x,
        spr('bones', () => bones()),
        X + 50,
        Y + 54
      );
      man(x, 'me', X + 122, Y + 103, 'r', 'sit', t);
      const late = e.i === 2;
      man(x, 'tess', X + 184, Y + 103, 'l', 'sit', t);
      if (e.i === 1)
        /* eleven stitches, and it's doing well */
        put(
          x,
          spr('banana', () =>
            sprite(30, 13, p => {
              p.oval(15, 9, 12, 2.6, '#eef2f7');
              for (let a = 0; a < 18; a++)
                p.rect(6 + a, 6 - round(sin((a / 17) * PI) * -2), 1, 3, a < 2 || a > 15 ? '#8a6a2a' : '#ffd84a');
              for (let a = 3; a < 15; a += 2) p.rect(6 + a, 6 - round(sin((a / 17) * PI) * -2), 1, 3, INK);
            })
          ),
          X + 139,
          Y + 92
        );
      else if (e.i > 3 && e.m === 3)
        put(
          x,
          spr('tbandage', () => {
            const p = teapot();
            p.rect(4, 5, 8, 2, '#fffaf0');
            p.rect(5, 8, 7, 2, '#fffaf0');
            p.rect(6, 3, 3, 7, '#fffaf0');
            p.rect(9, 6, 2, 2, '#ee4630');
            return p;
          }),
          X + 145,
          Y + 88
        );
      else
        put(
          x,
          spr('cardsT', () =>
            sprite(34, 12, p => {
              for (let i = 0; i < 6; i++) {
                p.rect(2 + i * 5, 3 + (i % 2) * 2, 6, 6, INK);
                p.rect(3 + i * 5, 4 + (i % 2) * 2, 4, 4, ['#fffaf0', '#ffd0dc', '#d0e8ff'][i % 3]);
              }
            })
          ),
          X + 136,
          Y + 95
        );
      put(
        x,
        spr('mugT', () => F.mug(['#a83a68', '#e06a96', '#ffb6d0'])),
        X + 196,
        Y + 95
      );
      steam(x, X + 200, Y + 94, t, { a: 0.4, h: 12 });
      if (late) {
        x.fillStyle = '#1a0f38';
        x.globalAlpha = 0.26;
        x.fillRect(X, Y, 320, 110);
        x.globalAlpha = 1;
        glow(x, X + 152, Y + 86, 46, '#ffd98a', 0.1);
      }
    }
  };
  /* the cat gets out more than he does (lantern.js) */
  E.kit.cat = cat;
  /* a skeleton that's been given a scarf, because it looked cold */
  const bones = () =>
    sprite(38, 42, p => {
      const B = '#f4efdc',
        d = '#c9bfa0';
      p.oval(17, 8, 6, 6, B);
      p.rect(13, 12, 9, 4, B);
      p.rect(17, 7, 3, 3, INK);
      p.rect(21, 7, 2, 3, INK);
      p.rect(20, 11, 1, 1, INK);
      for (let a = 14; a < 22; a += 2) p.rect(a, 14, 1, 2, d);
      p.rect(11, 17, 13, 3, '#c4453a');
      p.rect(12, 19, 3, 9, '#c4453a');
      p.rect(12, 26, 3, 2, '#fff6df');
      p.rect(17, 20, 2, 12, B);
      for (let j = 0; j < 3; j++) (p.rect(13, 21 + j * 3, 11, 1, B), p.rect(23, 21 + j * 3, 1, 2, B));
      p.rect(13, 31, 9, 3, B);
      p.rect(20, 32, 13, 2, B);
      p.rect(32, 31, 2, 9, B);
      p.rect(32, 39, 4, 2, B);
      p.rect(22, 22, 8, 1, B);
      p.rect(29, 22, 1, 7, B);
      p.rect(28, 28, 4, 2, B);
    });

  /* ---------- Femi, and the last walk of the day ---------- */
  const COAT = {
    gravy: ['#3a2014', '#5a3420', '#7d4c2e', '#a06a42', '#c08c60'],
    susan: ['#9a8468', '#c9b492', '#e8dcc4', '#f8f2e4', '#ffffff'],
    duke: ['#120e14', '#241c26', '#37303c', '#524a58', '#746b7a']
  };
  /* k: gravy is the big shaggy one, Susan is small and very sure of herself, and you can't tell the Dukes apart. f: which feet are down. bark: mouth open */
  const dog = (k, f, bark = 0) =>
    spr('dog' + k + f + bark, () => {
      const c = COAT[k],
        far = c.map((q, i) => c[max(0, i - 1)]),
        big = k === 'gravy',
        wee = k === 'susan';
      return sprite(44, 32, p => {
        const y = big ? 0 : wee ? 5 : 2,
          g = 28,
          fur = big ? 1.5 : wee ? 0.7 : 0.1,
          leg = (a, up, q) => {
            p.part(
              t =>
                t.soft(
                  [
                    [a, 21, big ? 2.6 : 2, 4],
                    [a + (up ? 1.4 : 0), 25, big ? 2 : 1.6, 3.4]
                  ],
                  q,
                  { depth: 2.4, k: 2, fur: big ? 0.8 : 0 }
                ),
              INK,
              0.6
            );
            p.rect(round(a - 1 + (up ? 1.4 : 0)), g - (up ? 1 : 0), 4, 1, q[1]);
          };
        leg(14, f, far);
        leg(28, !f, far);
        /* tails. Susan's stands up, and Gravy's is mostly wind */
        p.soft(
          [
            [big ? 4.6 : 6, (wee ? 11 : f ? 10 : 12) + y * 0.4, big ? 5 : 4, big ? 2.6 : 1.4, wee ? 1.1 : f ? 0.7 : 0.2]
          ],
          c,
          { depth: 2, fur }
        );
        p.soft(
          [
            [17, 15 + y * 0.6, 11, big ? 6.4 : wee ? 4.6 : 5, 0.02],
            [27, 14 + y * 0.6, 5.4, big ? 6.4 : wee ? 4.8 : 5.6, -0.2]
          ],
          c,
          { depth: 6, k: 4, fur }
        );
        leg(10, !f, c);
        leg(25, f, c);
        const hx = 33,
          hy = 7.6 + y;
        p.soft([[30, 11 + y * 0.8, 3.4, 4.6, 0.5]], c, { depth: 4, k: 3, fur });
        p.part(t => t.soft([[hx, hy, big ? 5.4 : 4.6, big ? 5 : 4.2]], c, { depth: 5, fur: fur * 0.6 }), c[0], 0.5);
        const muz =
          k === 'duke'
            ? ['#6b3a1c', '#8f5228', '#b06c38', '#c98a52', '#dca874']
            : k === 'gravy'
              ? ['#5a3420', '#8a5a38', '#b08258', '#c9a078', '#dcbc98']
              : c;
        p.soft([[hx + 4.2, hy + 2 - (bark ? 1 : 0), 3.4, 2]], muz, { depth: 3 });
        p.soft([[hx + 2.6, hy + 4 + (bark ? 2 : 0), 2.8, 1.5]], muz, { depth: 2 });
        if (bark) p.rect(hx + 3, hy + 3, 4, 2, '#8f2a3a');
        p.rect(hx + 6, hy - 1 - (bark ? 1 : 0), 2, 2, INK);
        p.rect(hx + 1, hy - 1.6, 2, 2, INK);
        p.set(hx + 1, hy - 2, '#ffffff');
        if (k === 'duke') (p.rect(hx + 1, hy - 4, 2, 1, muz[3]), p.rect(26, 18 + y * 0.6, 4, 2, muz[2]));
        if (wee) {
          /* ears up, one tan patch, and a red collar */
          p.soft([[14, 13 + y * 0.6, 5, 3]], ['#7a4a22', '#a86c34', '#c98d50', '#dca86c', '#ecc494'], { depth: 3 });
          p.part(
            t =>
              t.soft([[hx - 2.4, hy - 4.8, 1.7, 3.4, -0.25]], ['#7a4a22', '#a86c34', '#c98d50', '#dca86c', '#ecc494'], {
                depth: 2
              }),
            INK,
            0.7
          );
          p.part(
            t =>
              t.soft([[hx + 1.6, hy - 5, 1.7, 3.4, 0.15]], ['#7a4a22', '#a86c34', '#c98d50', '#dca86c', '#ecc494'], {
                depth: 2
              }),
            INK,
            0.7
          );
        } else
          p.part(
            t =>
              t.soft([[hx - 3.2, hy + 1.4, big ? 2.8 : 2.1, big ? 5.6 : 4.4, 0.12]], far, {
                depth: 2.6,
                fur: big ? 0.8 : 0
              }),
            INK,
            0.8
          );
        const col = { gravy: '#4a90bd', susan: '#ee4630', duke: '#ffd400' }[k];
        for (let j = 0; j < 6; j++) p.rect(28 + (j >> 1), 11 + y * 0.8 + j, 2, 1, col);
      });
    });
  /* and so do the dogs */
  E.kit.dog = dog;
  R.femi = {
    peek: () => [120, 100],
    turn: (e, line) => (e.i === 3 && !line ? 'femisea' : ''),
    wide(x, w, h, t, e, n, keep, key) {
      const fy = round(h * (h < 300 ? 0.645 : 0.7)),
        LONG = 560,
        go = W.calm ? 0 : t * 15,
        my = fy + 20;
      /* one long row of houses, and it goes round again */
      const row = keep('street', key, () => {
        const p = new Px(LONG, h),
          c = NIGHT(n);
        for (let y = 0; y < fy + 2; y++) slide(p, 0, y, LONG, c, (y / fy) * 4.2);
        for (let a = 0; a < LONG; a++) {
          const H = 60 + sin((a / LONG) * PI * 4) * 9;
          p.rect(a, fy - H, 1, H, n.snow ? '#3d4b76' : '#1e264a');
        }
        const B = [
            ['#5c2a26', '#7e3a30', '#8f4538'],
            ['#4a3428', '#684a36', '#7a5840'],
            ['#6d6450', '#8f8468', '#a3977a'],
            ['#5c2a26', '#7e3a30', '#8f4538'],
            ['#3f4552', '#5a606e', '#6b7180']
          ],
          HW = LONG / 5;
        for (let i = 0; i < 5; i++) {
          const X = round(i * HW),
            bw = round((i + 1) * HW) - X,
            b = B[i],
            top = fy - 92;
          for (let j = 0; j < 20; j++)
            p.rect(X, top - j, bw, 1, j % 5 === 0 ? '#1c2032' : n.snow && j > 5 ? '#c6d3e6' : '#2c3248');
          p.rect(X, top - 21, bw, 1, n.snow ? '#eef3fa' : '#454d68');
          p.rect(X + bw - 20, top - 32, 14, 24, b[0]);
          p.rect(X + bw - 21, top - 34, 16, 3, b[2]);
          for (let j = 0; j < 92; j++)
            for (let a = 0; a < bw; a++)
              p.set(
                X + a,
                top + j,
                a < 1 ? '#1a1424' : j % 4 === 0 ? b[0] : (a + (floor(j / 4) % 2) * 4) % 8 === 0 ? b[0] : b[1]
              );
          p.rect(X, top, bw, 2, '#1a1424');
          /* upstairs. Not everybody's still up */
          for (const a of [16, bw - 44]) {
            const on = rnd(i, a, 9) > 0.45;
            p.rect(X + a - 1, top + 11, 28, 25, INK);
            p.rect(X + a, top + 12, 26, 23, CREAM[2]);
            p.rect(X + a + 2, top + 14, 22, 19, on ? '#ffcf7a' : '#26305a');
            if (on) (p.rect(X + a + 2, top + 14, 6, 19, '#d9785a'), p.rect(X + a + 18, top + 14, 6, 19, '#d9785a'));
            p.rect(X + a + 12, top + 14, 2, 19, CREAM[2]);
          }
          /* downstairs, and what they're having for their tea */
          const wx = X + 38,
            wy = top + 47;
          p.rect(wx - 1, wy - 1, 56, 34, INK);
          p.rect(wx, wy, 54, 32, CREAM[2]);
          p.rect(wx + 2, wy + 2, 50, 28, '#ffd98a');
          p.rect(wx + 2, wy + 2, 50, 7, '#ffe9b0');
          p.rect(wx + 26, wy + 2, 1, 6, INK);
          p.rect(wx + 22, wy + 8, 9, 2, '#c4453a');
          const who = [
            ['#7a4a2c', '#4a6fa0'],
            ['#d8d8e0', '#8a4a6a'],
            ['#2a2430', '#4b9150'],
            ['#c96a2a', '#c98d1e'],
            ['#4a3428', '#6a3f86']
          ];
          for (const [d, k] of [
            [12, i],
            [40, i + 2]
          ]) {
            const q = who[k % 5];
            p.oval(wx + d, wy + 15, 4, 4, '#d8a07a');
            p.oval(wx + d, wy + 12.6, 4.4, 2.6, q[0]);
            p.rect(wx + d - 5, wy + 19, 10, 11, q[1]);
          }
          p.rect(wx + 14, wy + 24, 25, 6, '#8a5834');
          p.rect(wx + 14, wy + 24, 25, 1, '#c78a52');
          p.oval(wx + 27, wy + 22.4, 5, 2, ['#fffaf0', '#c98148', '#ffe27a', '#c4453a', '#8fd06a'][i]);
          p.rect(wx + 26, wy + 2, 2, 28, CREAM[2], 0.0);
          /* a front door each */
          const dx = X + 8;
          p.rect(dx - 1, top + 49, 24, 43, INK);
          p.rect(dx, top + 50, 22, 42, ['#c4453a', '#2f6d94', '#4b9150', '#c98d1e', '#7a4a8c'][i]);
          p.rect(dx + 3, top + 54, 16, 9, '#ffd98a');
          p.rect(dx + 10, top + 54, 1, 9, INK);
          p.rect(dx + 17, top + 72, 2, 3, '#ffe27a');
          p.rect(dx - 3, top + 89, 28, 4, '#8c93a5');
          p.rect(dx - 3, top + 89, 28, 1, '#cbd2de');
        }
        /* walls, then the pavement, the kerb and the road */
        for (let a = 0; a < LONG; a++) {
          const d = (a % HW) - 6;
          if (d > 0 && d < 26) continue;
          p.rect(a, fy - 9, 1, 11, a % 9 === 0 ? '#3f3444' : '#5a4c5c');
          p.rect(a, fy - 11, 1, 2, n.snow ? '#eef3fa' : '#8a7a8a');
        }
        const g = n.snow ? ['#8a98b8', '#a9b7d2', '#c6d3e6'] : ['#4a4a60', '#5a5a72', '#6d6d86'];
        for (let y = fy + 2; y < fy + 26; y++)
          for (let a = 0; a < LONG; a++)
            p.set(a, y, (a + (y - fy) * 0.6) % 28 < 1 || (y - fy) % 12 === 2 ? g[0] : g[1]);
        p.rect(0, fy + 26, LONG, 3, g[2]);
        for (let y = fy + 29; y < h; y++)
          slide(p, 0, y, LONG, ['#232438', '#1a1b2c', '#10111e'], ((y - fy - 29) / (h - fy - 29)) * 2.4);
        /* two lamps */
        for (const a of [100, 380]) {
          p.rect(a - 1, fy - 78, 4, 84, INK);
          p.rect(a, fy - 78, 1, 84, '#5a6a7a');
          p.rect(a - 6, fy - 90, 14, 13, INK);
          p.rect(a - 5, fy - 89, 12, 10, '#ffe9a0');
          p.rect(a - 4, fy - 92, 10, 3, INK);
          for (let j = 0; j < 80; j++)
            for (let q = -j * 0.42; q < j * 0.42; q++)
              if ((q + j) % 2 < 1) p.set(a + 1 + q, fy - 77 + j, '#ffe9a0', 0.08);
          p.oval(a + 1, fy + 12, 38, 9, '#ffe9a0', 0.13);
        }
        return p;
      });
      const off = floor(go) % LONG;
      for (let a = -off; a < w; a += LONG) put(x, row, a, 0);
      if (n.dull < 2) E.twinkle(x, w, fy * 0.24, t);
      const f = floor(t * 6) % 4,
        d = floor(t * 7) % 2,
        cx = round(w * 0.44);
      /* everybody's on a lead. You've got Susan, because Susan knows the way */
      const pack = [
          ['duke', cx + 58, my - 6, 1],
          ['gravy', cx + 92, my - 1, 0],
          ['duke', cx + 34, my + 3, 0],
          ['susan', cx + 126, my + 4, 1]
        ],
        hands = [
          [cx - 14, my - 28],
          [cx + 12, my - 25]
        ];
      const lead = (k, i) => {
        const [, X, Y] = pack[i],
          [a, b] = hands[k === 'susan' ? 1 : 0],
          bx = X + 8,
          by = Y - (k === 'gravy' ? 18 : k === 'susan' ? 13 : 16);
        x.fillStyle = { gravy: '#4a90bd', susan: '#ee4630', duke: '#ffd400' }[k];
        const N = round(max(abs(bx - a), abs(by - b))) + 6;
        for (let j = 0; j <= N; j++) {
          const q = j / N;
          x.fillRect(round(a + (bx - a) * q), round(b + (by - b) * q + sin(q * PI) * 6), 1, 1);
        }
      };
      man(x, 'femi', cx - 24, my, 'r', 'tend', t, { f, wear: l => l, key: 'out' });
      for (const i of [0, 1])
        (lead(pack[i][0], i), put(x, dog(pack[i][0], (d + pack[i][3]) % 2), pack[i][1] - 22, pack[i][2] - 30));
      man(x, 'me', cx + 2, my + 5, 'r', 'tend', t + 1, { f: (f + 2) % 4, wear: l => l, key: 'out' });
      for (const i of [2, 3])
        (lead(pack[i][0], i), put(x, dog(pack[i][0], (d + pack[i][3]) % 2), pack[i][1] - 22, pack[i][2] - 30));
      if (n.k === 'rain' || n.k === 'snow')
        LL.Weather.fall(x, 0, 0, w, h, t, { k: n.k, most: n.k === 'rain' ? 130 : 80 });
    }
  };
  /* Gravy barked at it, all of it, all day, and it kept coming back */
  R.femisea = {
    hear: 'sea',
    wide(x, w, h, t, e, n, keep, key) {
      const sea = round(h * 0.34),
        sand = round(h * 0.52);
      put(
        x,
        keep('beach', key, () => {
          const p = new Px(w, h);
          for (let y = 0; y < sea; y++)
            slide(p, 0, y, w, ['#5aa7e0', '#7fbfec', '#a8d8f4', '#d4eef6'], (y / sea) * 3.2);
          p.oval(w * 0.82, h * 0.1, 15, 15, '#fff6c8', 0.3);
          p.oval(w * 0.82, h * 0.1, 11, 11, '#fff2a8');
          cloud(p, w * 0.1, h * 0.17, 80, 4);
          cloud(p, w * 0.47, h * 0.2, 96, 2);
          cloud(p, w * 0.33, h * 0.1, 44, 6);
          for (let y = sea; y < sand + 14; y++)
            slide(p, 0, y, w, ['#2f7fae', '#3f95c0', '#5ab0d0', '#8ad0dc'], ((y - sea) / (sand + 10 - sea)) * 3.2);
          p.rect(0, sea, w, 1, '#8ad0dc');
          /* a cliff with a light on it, and one small boat */
          for (let a = 0; a < 90; a++) {
            const H = max(0, 26 - a * 0.24 + sin(a * 0.3) * 2);
            p.rect(a, sea - H, 1, H + 1, a % 7 < 3 ? '#c9b48c' : '#d9c6a0');
            p.rect(a, sea - H, 1, 4, '#6fae58');
          }
          p.rect(26, sea - 42, 7, 22, '#ffffff');
          p.rect(26, sea - 36, 7, 4, '#c4453a');
          p.rect(26, sea - 27, 7, 4, '#c4453a');
          p.rect(25, sea - 46, 9, 4, '#33384c');
          const bx = round(w * 0.66);
          p.rect(bx, sea + 1, 20, 4, '#c4453a');
          p.rect(bx + 9, sea - 17, 1, 18, INK);
          for (let j = 0; j < 14; j++) p.rect(bx + 11, sea - 16 + j, j * 0.7, 1, '#fffaf0');
          for (let y = sand; y < h; y++)
            slide(p, 0, y, w, ['#c9a468', '#e3c284', '#f0d49a', '#d9b678', '#a8854e'], ((y - sand) / (h - sand)) * 4.2);
          for (let i = 0; i < w; i++)
            p.rect(rnd(i, 1, 31) * w, sand + 14 + rnd(i, 2, 31) * (h - sand), 1, 1, i % 2 ? '#b98f52' : '#fff0c4');
          /* feet that have been round and round, and a castle somebody's proud of */
          for (let i = 0; i < 44; i++) {
            const a = (i / 44) * PI * 2.6;
            p.rect(w * 0.56 + cos(a) * (40 + i * 1.6), sand + 34 + sin(a) * 9, 2, 1, '#a8854e');
          }
          const c = round(w * 0.12),
            y = sand + 66,
            SA = ['#a37c42', '#d9b272', '#edcd92', '#fbe8ba'],
            tower = (a, tw, H) => {
              p.rect(c + a - 1, y - H - 1, tw + 2, H + 2, SA[0]);
              for (let j = 0; j < H; j++) {
                const o = j > H - 4 ? -1 : 0;
                p.rect(c + a + o, y - H + j, tw - o * 2, 1, SA[1]);
                p.rect(c + a + o, y - H + j, 3, 1, SA[3]);
                p.rect(c + a + 3, y - H + j, 3, 1, SA[2]);
              }
              for (let q = 0; q < tw; q += 4)
                (p.rect(c + a + q - 1, y - H - 4, 4, 4, SA[0]), p.rect(c + a + q, y - H - 3, 2, 3, q ? SA[2] : SA[3]));
              p.rect(c + a + (tw >> 1) - 1, y - H + 5, 2, 4, SA[0]);
            };
          p.oval(c + 26, y + 1, 36, 6, '#b98f52');
          p.oval(c + 26, y, 34, 5, '#cfa765');
          tower(18, 16, 27);
          p.rect(c + 5, y - 13, 42, 13, SA[0]);
          p.rect(c + 5, y - 12, 42, 12, SA[1]);
          p.rect(c + 5, y - 12, 42, 1, SA[3]);
          p.oval(c + 26, y - 3, 4, 5, SA[0]);
          p.rect(c + 22, y - 3, 8, 3, SA[0]);
          tower(0, 11, 18);
          tower(41, 11, 18);
          p.rect(c + 26, y - 45, 1, 15, INK);
          p.rect(c + 27, y - 45, 9, 6, '#ee4630');
          p.rect(c + 27, y - 45, 9, 1, '#ffa48c');
          for (const [a, b] of [
            [-9, 2],
            [57, 1],
            [62, 4]
          ])
            (p.oval(c + a, y + b, 2.4, 1.6, '#fffaf0'), p.rect(c + a, y + b - 1, 1, 2, '#e8b8a8'));
          return p;
        }),
        0,
        0
      );
      /* in it comes, and out it goes, and in it comes */
      const tide = W.calm ? 0.5 : (sin(t * 1.3) + 1) / 2,
        edge = sand + 2 + tide * 13;
      for (let a = 0; a < w; a += 1) {
        const y = edge + sin(a * 0.06 + t) * 2 + sin(a * 0.17 - t * 1.4) * 1.2;
        x.fillStyle = '#6cc0d6';
        x.fillRect(a, sand - 1, 1, max(0, round(y - sand)));
        x.fillStyle = '#ffffff';
        x.fillRect(a, round(y), 1, 2 + (floor(a / 5) % 3 === 0 ? 1 : 0));
        x.fillStyle = '#b98f52';
        x.globalAlpha = 0.35;
        x.fillRect(a, round(y) + 3, 1, 5);
        x.globalAlpha = 1;
      }
      for (let i = 0; i < 16; i++) {
        x.fillStyle = '#d4f0f4';
        x.fillRect(round((rnd(i, 1, 81) * w + t * 5) % w), sea + 4 + (i % 7) * 5, 7 + (i % 3) * 3, 1);
      }
      for (let i = 0; i < 3; i++) {
        const a = ((t * 13 + i * 90) % (w + 60)) - 30,
          y = h * 0.14 + i * 11 + sin(t * 1.4 + i) * 4,
          u = floor(t * 4 + i) % 2;
        x.fillStyle = '#fffaf0';
        x.fillRect(round(a), round(y), 3, 1);
        x.fillRect(round(a) - 3, round(y) - (u ? 1 : -1), 3, 1);
        x.fillRect(round(a) + 3, round(y) - (u ? 1 : -1), 3, 1);
      }
      const my = sand + 48,
        back = tide > 0.55,
        gx = round(w * 0.5 + (W.calm ? 0 : (0.5 - tide) * 20)),
        b = !W.calm && floor(t * 5) % 3 !== 0 ? 1 : 0;
      /* Femi, with a bucket, and Susan, who's found a stone */
      man(x, 'femi', round(w * 0.32), my - 4, 'r', 'wave', t, { f: floor(t * 3) % 2, wear: l => l, key: 'out' });
      put(
        x,
        spr('sbuck', () =>
          sprite(14, 14, p => {
            p.rect(2, 4, 10, 8, '#ee4630');
            p.rect(2, 4, 10, 2, '#ffa48c');
            p.line(2, 4, 7, 1, '#fffaf0');
            p.line(11, 4, 7, 1, '#fffaf0');
          })
        ),
        w * 0.32 - 28,
        my - 16
      );
      const run = floor(t * 9) % 2;
      put(x, dog('duke', run), w * 0.62 + sin(t * 0.9) * 46, my - 20);
      put(x, dog('duke', 1 - run), w * 0.62 + sin(t * 0.9 - 0.7) * 46, my - 12);
      put(x, dog('susan', 0), w * 0.39, my - 24);
      put(
        x,
        spr('stone', () =>
          sprite(13, 10, p => {
            p.oval(6, 5.4, 4.4, 3, '#7d8599');
            p.oval(5.6, 4.6, 3.4, 2.2, '#aab3c4');
            p.rect(4, 3, 3, 1, '#dfe5ee');
          })
        ),
        w * 0.39 + 40,
        my - 9
      );
      /* he's facing it. He won't back down. He does back down a bit */
      put(x, dog('gravy', back ? run : 0, b), gx, my - 41);
      if (b) {
        x.fillStyle = '#fffaf0';
        for (const [a, c, l] of [
          [44, 6, 5],
          [45, 11, 6],
          [44, 16, 5]
        ])
          x.fillRect(gx + a, my - 41 + c, l, 1);
      }
    }
  };

  /* ---------- Ash, and the drawer with nothing written on it ---------- */
  const tag = (p, X, Y, w, s) => {
    p.rect(X - 1, Y - 1, w + 2, 7, INK);
    p.rect(X, Y, w, 5, '#fffaf0');
    if (s) LL.text(p, s, X + 1, Y, INK);
    else p.rect(X + 1, Y + 2, w - 2, 1, INK);
  };
  R.ash = {
    hear: 'clock',
    peek: () => [178, 44],
    shell: { brick: 'white', roof: 'green', chim: 0.88, rh: 28 },
    room: { paper: ['tiles', ['#a8bccc', '#d4e2ec', '#eef5fa']], floor: ['check', ['#6a8296', '#8aa4b8', '#e8eff4']] },
    lamp: [150, 34, 210],
    dark: 0.36,
    tint: '#16204a',
    still(p, X, Y, n, e) {
      F.window(p, X + 100, Y + 12, 50, 32, null, n, { moon: 1 });
      p.rect(X + 96, Y + 8, 58, 6, INK);
      p.rect(X + 97, Y + 9, 56, 4, '#4a7ab8');
      p.rect(X + 97, Y + 11, 56, 1, '#8fb4e0');
      tag(p, X + 117, Y + 49, 17);
      F.units(p, X + 8, Y + 57, 212, ['#33507a', '#4a6f9c', '#5f86b4', '#8fb4d8']);
      /* one on every door */
      for (let i = 0; i < 10; i++) if (i !== 4) tag(p, X + 13 + i * 21.2, Y + 70, 11);
      /* and the one that hasn't got one */
      p.rect(X + 94, Y + 61, 19, 12, INK);
      p.rect(X + 95, Y + 62, 17, 10, e.i === 1 ? '#a8c8ec' : '#8fb4d8');
      p.rect(X + 101, Y + 66, 5, 2, '#c98d1e');
      p.rect(X + 114, Y + 57, 24, 3, '#6a7286');
      F.shelf(p, X + 5, Y + 34, 90, [
        [0, (a, b) => jarred(p, a, b, 20, '#c9793f', ['TEA'])],
        [21, (a, b) => jarred(p, a, b, 36, '#6b4128', ['COFFEE'])],
        [58, (a, b) => jarred(p, a, b, 31, '#d9b27a', ['OTHER', 'TEA'])]
      ]);
      /* the pegs, a mug on each, and a label under each */
      p.rect(X + 164, Y + 16, 52, 5, INK);
      p.rect(X + 165, Y + 17, 50, 3, WOOD[3]);
      const l = [
        ['#2f6d94', '#4a90bd', '#82c0e0'],
        ['#33714a', '#4b9150', '#8fd06a'],
        ...(e.i > 2 ? [['#a87e2a', '#ffd400', '#fff3a8']] : [])
      ];
      l.forEach((c, i) => {
        p.rect(X + 171 + i * 16, Y + 20, 2, 4, '#8c93a5');
        p.blit(F.mug(c), X + 167 + i * 16, Y + 23);
        tag(p, X + 166 + i * 16, Y + 35, 11);
      });
      /* a plan of the week, in columns */
      paper(p, X + 236, Y + 12, 68, 36, '#fffaf0', '#fffaf0');
      for (let i = 0; i <= 7; i++) p.rect(X + 236 + i * 9.6, Y + 12, 1, 36, '#aab8cc');
      for (let j = 0; j < 6; j++) p.rect(X + 236, Y + 12 + j * 7, 68, 1, j ? '#d4dfea' : '#4a7ab8');
      for (let i = 0; i < 22; i++)
        p.rect(
          X + 238 + floor(rnd(i, 1, 14) * 7) * 9.6,
          Y + 15 + floor(rnd(i, 2, 14) * 5) * 7,
          6,
          3,
          ['#ff9aa8', '#8fd06a', '#ffd98a', '#8fc9ec'][i % 4]
        );
      p.rect(X + 236, Y + 12, 68, 3, '#4a7ab8');
      /* a plant that knows it's a plant */
      F.plant(p, X + 288, Y + 87);
      tag(p, X + 291, Y + 80, 13);
      p.rect(X + 232, Y + 53, 42, 34, INK);
      p.rect(X + 233, Y + 54, 40, 32, '#eef2f7');
      p.rect(X + 233, Y + 66, 40, 1, '#aab3c4');
      p.rect(X + 268, Y + 58, 2, 6, '#8c93a5');
      p.rect(X + 268, Y + 70, 2, 9, '#8c93a5');
      tag(p, X + 238, Y + 58, 17);
      tag(p, X + 238, Y + 71, 15);
      F.lamp(p, X + 166, Y + 3, ['#33507a', '#5f86b4', '#a8c8ec']);
    },
    live(x, X, Y, t, e) {
      glow(x, X + 166, Y + 26, 84, '#fff2d0', 0.05);
      if (e.i === 2) {
        /* a tap drips */
        const q = (t % 1.7) / 1.7;
        x.fillStyle = '#5ab0d0';
        x.fillRect(X + 126, Y + 50 + round(q * q * 7), 1, 2);
      }
      p1(x, X, Y);
      const c = spr('chairA', () => F.chair(['#33507a', '#4a6f9c', '#5f86b4', '#8fb4d8', '#c4dcf0']));
      put(x, c, X + 136, Y + 65);
      turn(x, c, X + 220, Y + 65);
      man(x, 'me', X + 156, Y + 95, 'r', 'sit', t);
      man(x, 'ash', X + 224, Y + 95, 'l', 'sit', t);
      put(
        x,
        spr('atable', () => F.table(66, 24, ['#5a6a7a', '#a8b8c6', '#c6d3de', '#dde6ee', '#ffffff'])),
        X + 157,
        Y + 82
      );
      if (e.i > 3 && e.m === 1)
        for (let i = 0; i < 5; i++)
          put(
            x,
            spr('spice' + i, () =>
              sprite(9, 11, p => F.jar(p, 1, 10, ['#c4453a', '#e3b04a', '#8a5a2c', '#6cb36a', '#d9784f'][i], 7, 9, 1))
            ),
            X + 168 + i * 9,
            Y + 73
          );
      else if (e.i > 3 && !e.m)
        put(
          x,
          spr('board', () =>
            sprite(34, 9, p => {
              p.rect(2, 3, 30, 4, '#4b9150');
              for (let i = 0; i < 9; i++)
                p.rect(3 + i * 3, 3 + (i % 2) * 2, 2, 2, ['#ffd400', '#ee4630', '#fffaf0'][i % 3]);
              p.rect(8, 1, 2, 3, '#ee4630');
              p.rect(20, 1, 2, 3, '#4a90bd');
            })
          ),
          X + 172,
          Y + 77
        );
      else {
        /* the label maker, which is labelled */
        put(
          x,
          spr('maker', () =>
            sprite(20, 13, p => {
              p.rect(2, 3, 16, 8, '#33507a');
              p.rect(4, 5, 7, 2, '#a8e0c0');
              p.rect(13, 5, 3, 1, '#ffd400');
              p.rect(4, 8, 10, 2, '#fffaf0');
              p.rect(5, 9, 8, 1, INK);
            })
          ),
          X + 180,
          Y + 73
        );
      }
      const mine = e.i >= 3 ? ['#a87e2a', '#ffd400', '#fff3a8'] : undefined;
      put(
        x,
        spr('mugY' + (mine ? 1 : 0), () => F.mug(mine)),
        X + 162,
        Y + 75
      );
      steam(x, X + 166, Y + 74, t, { a: 0.45, h: 12 });
      put(
        x,
        spr('mugG', () => F.mug(['#33714a', '#4b9150', '#8fd06a'])),
        X + 208,
        Y + 75
      );
      steam(x, X + 212, Y + 74, t + 1.3, { a: 0.45, h: 12 });
    }
  };
  const jarred = (p, X, Y, w, c, l) => {
      const h = 11 + l.length * 7;
      p.rect(X, Y - h, w, h, INK);
      p.rect(X + 1, Y - h + 3, w - 2, h - 4, c);
      p.rect(X + 1, Y - h + 3, 1, h - 4, '#ffffff', 0.5);
      p.rect(X + 1, Y - h + 1, w - 2, 2, '#4a7ab8');
      p.rect(X + 2, Y - h + 5, w - 4, l.length * 7 + 1, '#fffaf0');
      l.forEach((s, i) => LL.text(p, s, X + round((w - LL.width(s)) / 2), Y - h + 6 + i * 7, INK));
    },
    p1 = (x, X, Y) => {
      x.fillStyle = '#8c93a5';
      x.fillRect(X + 124, Y + 48, 2, 9);
      x.fillRect(X + 124, Y + 48, 5, 2);
      x.fillStyle = '#eef2f7';
      x.fillRect(X + 124, Y + 48, 1, 9);
    };

  /* ---------- Rebecca, not on call, and Douglas, on his way over ---------- */
  const douglas = (f, up) =>
    spr('doug' + f + up, () =>
      sprite(38, 22, p => {
        const G1 = ['#5a5a34', '#77784a', '#949660', '#b0b27c'];
        for (const [a, d] of [
          [9, f],
          [24, 1 - f]
        ])
          (p.rect(a + d, 15, 6, 4, G1[1]), p.rect(a + d, 18, 6, 1, G1[0]));
        p.oval(31, 12 - up * 2, 4.4, 3, G1[2]);
        p.rect(26, 12 - up, 5, 4, G1[1]);
        p.rect(33, 11 - up * 2, 1, 1, INK);
        p.rect(32, 14 - up * 2, 3, 1, G1[0]);
        p.rect(3, 14, 4, 2, G1[1]);
        p.soft([[17, 12, 12, 9]], ['#4a3420', '#6b4c2c', '#8f6a3c', '#b18a54', '#d0ac74'], { depth: 7 });
        p.rect(4, 15, 26, 3, '#8f6a3c');
        p.rect(4, 17, 26, 1, '#4a3420');
        for (const [a, b] of [
          [11, 8],
          [17, 6],
          [23, 8],
          [14, 12],
          [20, 12]
        ])
          (p.oval(a, b, 2.6, 2.2, '#4a3420'), p.oval(a, b, 1.6, 1.3, '#d0ac74'));
      })
    );
  R.vet = {
    hear: 'clock',
    peek: () => [140, 42],
    shell: { brick: 'brown', roof: 'slate', chim: 0.8, rh: 30 },
    room: {
      paper: ['plain', ['#8fa184', '#a3b497', '#b5c4a8']],
      rail: 0,
      floor: ['check', ['#7a6a52', '#a8926c', '#d9c8a4']]
    },
    lamp: [186, 40, 200],
    dark: 0.48,
    tint: '#161c36',
    still(p, X, Y, n, e) {
      F.window(p, X + 134, Y + 12, 48, 32, ['#4a6a4a', '#64885e', '#82a878'], n, { moon: 1 });
      F.units(p, X + 118, Y + 57, 86, ['#8a7a5a', '#c3b288', '#d6c79e', '#f0e4c0']);
      F.cooker(p, X + 208, Y + 57, ['#8c93a5', '#dfe4ec', '#ffffff'], 0);
      /* three days of washing up, all of it cups */
      for (let i = 0; i < 6; i++)
        p.blit(
          F.mug(
            [
              ['#2f6d94', '#4a90bd', '#82c0e0'],
              ['#8f2a28', '#c4453a', '#e0705c'],
              ['#33714a', '#4b9150', '#8fd06a']
            ][i % 3]
          ),
          X + 122 + (i % 4) * 9 + (i > 3 ? 5 : 0),
          Y + (i > 3 ? 41 : 49)
        );
      /* the fridge, and what's stuck to it */
      p.rect(X + 254, Y + 24, 42, 63, INK);
      p.rect(X + 255, Y + 25, 40, 60, '#eef2f7');
      p.rect(X + 255, Y + 25, 3, 60, '#ffffff');
      p.rect(X + 255, Y + 45, 40, 1, '#8c93a5');
      p.rect(X + 290, Y + 34, 2, 8, '#8c93a5');
      p.rect(X + 290, Y + 50, 2, 12, '#8c93a5');
      paper(p, X + 261, Y + 29, 11, 12, '#ffe9b0');
      paper(p, X + 276, Y + 31, 9, 9, '#d0e8ff');
      paper(p, X + 262, Y + 52, 14, 17, '#fffaf0');
      p.rect(X + 265, Y + 28, 3, 2, '#ee4630');
      p.rect(X + 279, Y + 30, 3, 2, '#4a90bd');
      p.rect(X + 267, Y + 51, 3, 2, '#ffd400');
      if (e.i >= 3) {
        /* the donkey sent a card */
        p.rect(X + 279, Y + 53, 9, 11, INK);
        p.rect(X + 280, Y + 54, 7, 9, '#8fc9ec');
        p.rect(X + 281, Y + 58, 5, 4, '#8c8c98');
        p.rect(X + 281, Y + 55, 1, 3, '#8c8c98');
        p.rect(X + 284, Y + 55, 1, 3, '#8c8c98');
      }
      /* the phone on the wall */
      p.rect(X + 98, Y + 22, 16, 25, INK);
      p.rect(X + 99, Y + 23, 14, 23, '#c4453a');
      p.rect(X + 99, Y + 23, 14, 2, '#e0705c');
      p.oval(X + 108, Y + 36, 4, 4, '#fffaf0');
      p.oval(X + 108, Y + 36, 1.6, 1.6, '#c4453a');
      /* a hook, a coat, and boots that have been somewhere */
      p.rect(X + 16, Y + 16, 44, 4, INK);
      p.rect(X + 17, Y + 17, 42, 2, WOOD[4]);
      if (e.i !== 1)
        p.blit(
          sprite(32, 46, q => {
            const G1 = ['#22301f', '#2f4733', '#3f5a44', '#557559', '#6f9073'];
            /* a loop, a hood, and two sleeves with nobody in them */
            q.rect(15, 1, 2, 4, INK);
            for (const [a, k] of [
              [4, 1],
              [24, 0]
            ])
              for (let j = 0; j < 27; j++)
                q.rect(
                  a + (k ? -j * 0.06 : j * 0.06),
                  10 + j,
                  5,
                  1,
                  j > 23 ? G1[0] : j % 9 === 8 ? G1[1] : G1[k ? 3 : 1]
                );
            for (let j = 0; j < 38; j++) {
              const w = 14 + min(8, j * 0.7);
              q.rect(16 - w / 2, 6 + j, w, 1, G1[2]);
              q.rect(16 - w / 2, 6 + j, 2, 1, G1[3]);
              q.rect(16 + w / 2 - 2, 6 + j, 2, 1, G1[1]);
            }
            q.rect(9, 4, 14, 5, G1[3]);
            q.rect(11, 6, 10, 3, G1[0]);
            q.rect(15, 9, 2, 34, G1[0]);
            for (const j of [14, 21, 28]) q.rect(17, j, 2, 1, '#e3c46a');
            for (const a of [7, 19]) (q.rect(a, 27, 6, 7, G1[1]), q.rect(a, 27, 6, 1, G1[4]));
          }),
          X + 22,
          Y + 17
        );
      for (const a of [20, 32]) {
        p.rect(X + a, Y + 68, 9, 18, INK);
        p.rect(X + a + 1, Y + 69, 7, 14, '#33714a');
        p.rect(X + a + 1, Y + 69, 7, 2, '#6cb36a');
        p.rect(X + a + 1, Y + 83, 9, 3, INK);
        p.rect(X + a + 1, Y + 80, 7, 3, '#8a6643');
      }
      F.frame(p, X + 70, Y + 18, 20, 20, '#8a6643', (a, b, w, h) => {
        p.rect(a, b, w, h, '#d9c49a');
        p.oval(a + 8, b + 10, 5, 4, '#8f6a3c');
        p.rect(a + 12, b + 9, 3, 2, '#77784a');
      });
      F.lamp(p, X + 186, Y + 3, ['#8a5a12', '#c98d1e', '#ffe58a']);
      /* his dinner, under the window */
      p.oval(X + 292, Y + 98, 9, 3, INK);
      p.oval(X + 292, Y + 97.4, 8, 2.2, '#c98148');
      for (let i = 0; i < 6; i++) p.oval(X + 286 + i * 2.4, Y + 95.6 - (i % 2), 2, 1.4, i % 2 ? '#8fd06a' : '#4b9150');
    },
    live(x, X, Y, t, e) {
      glow(x, X + 186, Y + 26, 82, '#ffe0a8', 0.055);
      const gone = e.i === 1 && E.line > 0,
        rings = e.i === 2 && E.line < 3;
      if (rings) {
        const k = !W.calm && t % 2 < 1.1 && floor(t * 22) % 2 ? 1 : 0;
        x.fillStyle = INK;
        x.fillRect(X + 96 + k, Y + 23, 6, 22);
        x.fillStyle = '#e0705c';
        x.fillRect(X + 97 + k, Y + 24, 4, 20);
        if (t % 2 < 1.1) ring(x, X + 105, Y + 32, (t % 1.1) / 1.1, 0);
      } else {
        x.fillStyle = INK;
        x.fillRect(X + 96, Y + 23, 6, 22);
        x.fillStyle = '#e0705c';
        x.fillRect(X + 97, Y + 24, 4, 20);
      }
      const c = spr('chairV', () => F.chair());
      put(x, c, X + 92, Y + 64);
      turn(x, c, X + 176, Y + 64);
      man(x, 'me', X + 112, Y + 94, 'r', 'sit', t);
      man(x, 'vet', X + 180, Y + 94 + (gone ? 1 : 0), 'l', 'sit', t, { shut: gone, mum: gone });
      if (gone) {
        /* her coat, over her */
        put(
          x,
          spr('vcoat', () =>
            sprite(26, 28, p => {
              p.soft([[13, 13, 10, 11]], ['#2a3a2c', '#3f5a44', '#4c6a50', '#5a7a5e', '#74967a'], { depth: 5 });
              p.rect(5, 12, 16, 13, '#3f5a44');
              p.rect(5, 12, 2, 13, '#5a7a5e');
              p.rect(9, 4, 9, 3, '#8a6643');
            })
          ),
          X + 170,
          Y + 67
        );
        E.kit.zzz(x, X + 184, Y + 48, t);
      }
      put(
        x,
        spr('vtable', () => F.table(62, 24)),
        X + 113,
        Y + 81
      );
      if (e.i > 3 && !e.m)
        put(
          x,
          spr('toast', () =>
            sprite(22, 9, p => {
              p.oval(11, 6, 8, 2, '#fffaf0');
              p.rect(6, 2, 9, 4, '#d9a25a');
              p.rect(6, 2, 9, 1, '#f3cc88');
            })
          ),
          X + 148,
          Y + 74
        );
      else if (e.i > 3 && e.m === 2)
        put(
          x,
          spr('xword', () =>
            sprite(
              18,
              9,
              p => (
                p.rect(2, 3, 14, 4, '#fffaf0'),
                p.rect(3, 4, 2, 1, INK),
                p.rect(7, 4, 3, 1, INK),
                p.rect(12, 5, 2, 1, INK),
                p.rect(5, 5, 2, 1, INK)
              )
            )
          ),
          X + 136,
          Y + 75
        );
      else if (e.i === 3)
        put(
          x,
          spr('rock', () =>
            sprite(26, 8, p => {
              p.rect(2, 2, 22, 4, '#ff8fb0');
              p.rect(2, 2, 22, 1, '#ffd0dc');
              p.rect(2, 2, 3, 4, '#fffaf0');
              p.rect(3, 3, 1, 2, '#c4453a');
            })
          ),
          X + 132,
          Y + 76
        );
      put(
        x,
        spr('mugV', () => F.mug()),
        X + 118,
        Y + 74
      );
      steam(x, X + 122, Y + 73, t, { a: 0.45, h: 12 });
      if (!(gone && E.line > 0))
        put(
          x,
          spr('mugV2', () => F.mug(['#33714a', '#4b9150', '#8fd06a'])),
          X + 158,
          Y + 74
        );
      /* it takes a while */
      const q = W.calm ? 0.55 : min(1, t / 46),
        dx = X + 288 - q * 152,
        going = q < 1 && !W.calm;
      turn(x, douglas(going ? floor(t * 1.6) % 2 : 0, !going || (t % 7 < 1.6 ? 1 : 0) ? 1 : 0), dx, Y + 87);
    }
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
