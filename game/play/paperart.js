/* The Lucky Lop: the pictures on the front page of the paper. They're drawn in colour like everything else, and then printed: a handful of greys,
   and dots. LL.paperArt.pic(id) gives one ready to go on the page. sunday.js puts it there */
(LL => {
  const { Px, rnd, INK } = LL,
    T = LL.T,
    F = LL.FieldArt,
    G = LL.goods,
    { max, min, round, floor, sin, cos, abs, PI } = Math;
  const N = (LL.paperArt = {}),
    W1 = 156,
    H1 = 96;

  /* ---------- printing ---------- */
  const TONES = ['#3b3440', '#625b66', '#8d868b', '#b7afab', '#d7cebf', '#ece4d0'].map(c =>
    [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))
  );
  const print = p => {
    const d = p.d;
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const i = (y * p.w + x) * 4;
        let l = d[i + 3] ? (d[i] * 0.33 + d[i + 1] * 0.52 + d[i + 2] * 0.15) / 255 : 1;
        /* a bit more light and dark than there really was, and dots on the slant */
        l = min(1, max(0, (l - 0.1) * 1.16));
        const dot = (x + y) % 4 === 0 && (x - y + 400) % 4 === 0 ? 0.085 : (x + y) % 2 ? 0.012 : -0.02,
          t = TONES[min(5, max(0, floor((l - dot) * 5.99)))];
        for (let k = 0; k < 3; k++) d[i + k] = t[k];
        d[i + 3] = 255;
      }
    return p;
  };

  /* ---------- bits to build them out of ---------- */
  const SKY = ['#c9dbe6', '#e3edf0'],
    GRASS = ['#6f9a58', '#86b169', '#5a8148'],
    ROAD = ['#77747f', '#8b8892', '#625f6b'],
    WALL = ['#c9b79a', '#dccbae', '#a8957a'];
  const sky = (p, a = SKY[0], b = SKY[1], h = p.h) => {
    for (let y = 0; y < h; y++) p.rect(0, y, p.w, 1, y < h * 0.45 ? a : b);
  };
  const cloud = (p, x, y, s = 1, c = '#ffffff') => {
    p.oval(x, y, 9 * s, 5 * s, c);
    p.oval(x + 9 * s, y + 1 * s, 8 * s, 4 * s, c);
    p.oval(x - 8 * s, y + 2 * s, 6 * s, 3 * s, c);
  };
  const grass = (p, y, h = p.h - y) => {
    p.rect(0, y, p.w, h, GRASS[0]);
    for (let i = 0; i < (p.w * h) / 26; i++)
      p.rect(rnd(i, y, 1) * p.w, y + 1 + rnd(i, y, 2) * (h - 2), 2, 1, GRASS[1 + (i % 2)]);
    p.rect(0, y, p.w, 1, GRASS[2]);
  };
  const road = (p, y, h) => {
    p.rect(0, y, p.w, h, ROAD[0]);
    for (let i = 0; i < (p.w * h) / 24; i++) p.rect(rnd(i, y, 3) * p.w, y + rnd(i, y, 4) * h, 2, 1, ROAD[1 + (i % 2)]);
    p.rect(0, y, p.w, 1, '#b9b4b0');
  };
  /* a house a bit further away. r: the roof */
  const house = (p, x, y, w, h, wall = WALL, r = '#7d4a3c') => {
    p.rect(x, y - h, w, h, wall[1]);
    p.rect(x, y - h, 2, h, wall[0]);
    p.rect(x + w - 4, y - h, 4, h, wall[2]);
    for (let j = 0; j < 12; j++) p.rect(x - 3 + j, y - h - 1 - j, w + 6 - j * 2, 1, j ? r : '#4a2c26');
    p.rect(x + w * 0.7, y - h - 19, 5, 10, wall[2]);
    for (const q of [0.16, 0.62]) {
      p.rect(x + w * q, y - h + 5, w * 0.22, 9, '#4a5a6a');
      p.rect(x + w * q, y - h + 5, w * 0.22, 1, '#ffffff');
      p.rect(x + w * q + w * 0.1, y - h + 5, 1, 9, '#ffffff');
    }
    p.rect(x + w * 0.42, y - 13, 7, 13, '#5a3d31');
  };
  const hedge = (p, x, y, w, h = 10) => {
    for (let i = 0; i < w; i += 4)
      p.oval(x + i, y - h / 2 + (rnd(i, y, 5) - 0.5) * 3, 5, h / 2 + 1, i % 8 ? '#4e7a45' : '#5f8f50');
    p.rect(x, y - 2, w, 2, '#3a5c36');
  };
  const tree = (p, x, y, s = 1, lean = 0) => {
    for (let j = 0; j < 22 * s; j++)
      p.rect(x - 2 * s + (lean * j * j) / 240, y - j, 4 * s, 1, j % 5 ? '#6b4a3a' : '#8a6a4c');
    const X = x + lean * 2;
    p.oval(X, y - 30 * s, 13 * s, 11 * s, '#4e7a45');
    p.oval(X - 6 * s, y - 25 * s, 9 * s, 7 * s, '#5f8f50');
    p.oval(X + 4 * s, y - 34 * s, 8 * s, 6 * s, '#79ab62');
  };
  /* lent: anything that's drawn as a picture already. x is the middle, y the feet */
  const stand = (p, s, x, y, flip = 0, shade = 1) => {
    if (shade) p.oval(x, y - 1, s.w * 0.36, 2.6, '#1c1420', 0.3);
    p.blit(s, round(x - s.w / 2), round(y - s.h + 1), flip);
  };
  const man = (o, dir = 'd', f = 0, act = '', say = 0) =>
    LL.walker(LL.who({ skin: 'b', hair: 'brown', top: 'navy', style: 'short', ...o }), dir, f, act, say, 0);
  const pic = (w, h, f) => {
    const p = new Px(w, h);
    f(p);
    return p.outline(INK);
  };
  /* half as big again, or half as big, for something in front or behind */
  const size = (s, k) => {
    const p = new Px(round(s.w * k), round(s.h * k));
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const i = (floor(y / k) * s.w + floor(x / k)) * 4;
        for (let q = 0; q < 4; q++) p.d[(y * p.w + x) * 4 + q] = s.d[i + q];
      }
    return p;
  };
  const wheel = (p, x, y, r) => {
    p.oval(x, y, r + 1, r + 1, INK);
    p.oval(x, y, r, r, '#3a3744');
    p.oval(x, y, r * 0.5, r * 0.5, '#b9c0cc');
  };
  const flags = (p, x0, y0, x1, y1, sag = 6, n = 7) => {
    for (let i = 0; i <= n * 6; i++) {
      const t = i / (n * 6),
        x = x0 + (x1 - x0) * t,
        y = y0 + (y1 - y0) * t + sin(t * PI) * sag;
      p.rect(x, y, 2, 1, INK);
      if (i % 6 === 3)
        for (let j = 0; j < 7; j++)
          p.rect(x - 3 + j / 2, y + 1 + j, 7 - j, 1, ['#c4453a', '#ffffff', '#4a90bd'][((i / 6) | 0) % 3]);
    }
  };
  const marrow = (p, x, y, a, b) => {
    p.oval(x, y + 1, a + 1, b + 1, INK);
    p.oval(x, y, a, b, '#5d8a4c');
    for (let i = -2; i < 3; i++)
      for (let q = -a; q < a; q++) {
        const e = Math.sqrt(max(0, 1 - (q / a) ** 2)) * b;
        if (abs((i / 2.6) * e) < e - 0.6) p.set(x + q, y + (i / 2.6) * e, i % 2 ? '#c4dba0' : '#7fae63');
      }
    p.oval(x - a * 0.3, y - b * 0.45, a * 0.35, b * 0.16, '#e6f2cc', 0.6);
    p.rect(x + a - 1, y - 2, 6, 3, '#7a6a3c');
  };
  const vanSide = (c = ['#e8e4da', '#c9c4b8', '#fffdf6'], words = '') =>
    pic(66, 44, p => {
      p.rect(3, 4, 44, 30, c[0]);
      p.rect(3, 4, 44, 3, c[2]);
      p.rect(3, 28, 60, 6, c[1]);
      for (let j = 0; j < 14; j++) p.rect(47, 8 + j, 5 + j * 0.62, 1, c[0]);
      p.rect(47, 21, 15, 9, c[0]);
      for (let j = 0; j < 9; j++) p.rect(49, 11 + j, 3 + j * 0.62, 1, '#4a5a6a');
      p.rect(60, 24, 3, 3, '#ffe58a');
      if (words) LL.text(p, words, 25 - (LL.width(words) >> 1), 14, '#4a3a5a');
      wheel(p, 14, 36, 6);
      wheel(p, 50, 36, 6);
    });
  const cone = pic(12, 14, p => {
    for (let j = 0; j < 11; j++)
      p.rect(5.5 - j * 0.34, 1 + j, 1.6 + j * 0.68, 1, j > 3 && j < 7 ? '#ffffff' : '#ee6a30');
    p.rect(0, 11, 12, 2, '#c9501c');
  });
  const rosette = (p, x, y, c = '#c4453a') => {
    for (const q of [-3, 1])
      for (let j = 0; j < 9; j++) p.rect(x + q + (q < 0 ? -j * 0.2 : j * 0.2), y + 3 + j, 3, 1, c);
    for (let i = 0; i < 10; i++)
      p.oval(x + cos((i / 10) * 2 * PI) * 5, y + sin((i / 10) * 2 * PI) * 5, 2.4, 2.4, i % 2 ? c : '#e0705c');
    p.oval(x, y, 4, 4, '#fff6df');
  };

  /* ---------- the pictures ---------- */
  const DRAW = {
    /* it's on a table, in two halves, with string round it. Two judges are looking at it */
    marrow(p) {
      p.rect(0, 0, 156, 60, '#d9cba8');
      for (let x = 0; x < 156; x += 22) p.rect(x, 0, 11, 60, '#cdbd96');
      flags(p, -4, 6, 160, 8, 9, 13);
      p.rect(0, 58, 156, 38, '#a98a62');
      stand(p, man({ hair: 'grey', top: 'green', glasses: 1, hat: 'flat', skin: 'a' }, 'd', 0, ''), 28, 76);
      stand(p, man({ hair: 'white', top: 'purple', style: 'bun', skin: 'b' }, 'd', 0, ''), 128, 76);
      p.rect(6, 62, 144, 5, '#ffffff');
      p.rect(6, 67, 144, 29, '#e6dfcf');
      for (let x = 6; x < 150; x += 12) p.rect(x, 67, 1, 29, '#c4bba6');
      p.rect(6, 61, 144, 1, INK);
      marrow(p, 57, 51, 23, 10);
      marrow(p, 100, 51, 23, 10);
      /* and this is what he'd rather they hadn't noticed */
      for (const y of [44, 47, 55, 58]) p.line(72, y, 86, y, '#fff6df');
      for (const [a, b] of [
        [74, 84],
        [84, 74]
      ])
        p.line(a, 43, b, 60, '#fff6df');
      rosette(p, 78, 74);
      p.line(68, 66, 88, 86, INK);
      p.line(69, 66, 89, 86, INK);
      p.line(88, 66, 68, 86, INK);
      p.line(89, 66, 69, 86, INK);
    },
    /* the scarecrow, in a hat that suits him */
    hat(p) {
      sky(p);
      cloud(p, 30, 16, 1.1);
      cloud(p, 122, 12, 0.8);
      hedge(p, 0, 58, 156, 12);
      p.rect(0, 58, 156, 38, '#8a6a4c');
      for (let y = 60; y < 96; y += 6) {
        p.rect(0, y, 156, 2, '#6b4a3a');
        for (let x = (y * 7) % 11; x < 156; x += 11) p.oval(x, y - 1, 2.6, 2, '#6c9a55');
      }
      const s = F.clive('summer');
      stand(p, s, 78, 92);
      const X = 78,
        Y = 92 - s.h + 1;
      /* the hat that went missing: a proper one, with a feather */
      p.oval(X, Y + 15, 16, 3.4, INK);
      p.oval(X, Y + 14, 15, 2.8, '#6a4f7a');
      p.rect(X - 9, Y + 3, 18, 11, INK);
      p.rect(X - 8, Y + 4, 16, 10, '#8a6a9c');
      p.rect(X - 8, Y + 11, 16, 2, '#fff6df');
      p.line(X + 7, Y + 11, X + 15, Y - 2, '#ffffff');
      p.line(X + 8, Y + 11, X + 16, Y, '#ffffff');
      stand(p, man({ hair: 'grey', style: 'bald', top: 'red', skin: 'a' }, 'r', 0, 'wave'), 26, 92);
      stand(p, F.crow(0), 126, 82);
      stand(p, F.crow(1), 140, 88, 1);
    },
    /* everybody's waiting, and she's looking at the bus */
    duck(p) {
      sky(p);
      house(p, 6, 40, 34, 22);
      house(p, 112, 40, 38, 20, ['#d9d2c4', '#ece4d4', '#b5ab98'], '#5a5f6e');
      hedge(p, 40, 41, 74, 9);
      grass(p, 40, 8);
      road(p, 47, 49);
      for (let x = 4; x < 156; x += 26) p.rect(x, 71, 13, 2, '#f4ead2');
      const bus = pic(74, 48, q => {
        q.rect(2, 3, 70, 37, '#c4453a');
        q.rect(2, 3, 70, 2, '#e0705c');
        q.rect(2, 22, 70, 3, '#fff6df');
        for (let i = 0; i < 5; i++) q.rect(6 + i * 12, 8, 10, 11, '#3e4c5c');
        for (let i = 0; i < 5; i++) q.rect(6 + i * 12, 8, 10, 2, '#a9c0cf');
        q.rect(66, 8, 6, 18, '#3e4c5c');
        q.rect(50, 27, 14, 9, '#fff6df');
        LL.text(q, '9', 55, 28, INK);
        wheel(q, 14, 41, 6);
        wheel(q, 58, 41, 6);
      });
      stand(p, bus, 32, 88);
      /* the duck, much bigger than she really is, because that's how it felt */
      p.oval(108, 87, 17, 3, '#1c1420', 0.3);
      const d = pic(36, 32, q => {
        q.oval(20, 20, 13, 8, '#f4efe2');
        q.oval(24, 18, 8, 5, '#d9d0bc');
        q.oval(9, 8, 6, 6, '#f4efe2');
        q.rect(9, 10, 6, 9, '#f4efe2');
        q.rect(1, 8, 5, 3, '#e08a2c');
        q.rect(8, 6, 2, 2, INK);
        q.line(30, 15, 34, 11, '#f4efe2');
        q.rect(16, 27, 2, 4, '#e08a2c');
        q.rect(23, 27, 2, 4, '#e08a2c');
      });
      stand(p, d, 108, 89, 0, 0);
      for (let i = 0; i < 3; i++) {
        const c = pic(13, 12, q => {
          q.oval(7, 8, 5, 3.4, '#f0d060');
          q.oval(4, 4, 3, 3, '#f0d060');
          q.rect(0, 4, 2, 1, '#e08a2c');
          q.set(3, 3, INK);
        });
        stand(p, c, 130 + i * 11, 89 - (i % 2), 0);
      }
    },
    bins(p) {
      sky(p);
      house(p, 4, 50, 44, 28);
      house(p, 58, 50, 40, 26, ['#d9d2c4', '#ece4d4', '#b5ab98'], '#5a5f6e');
      house(p, 108, 50, 44, 28, ['#b98a72', '#cf9f86', '#96694f'], '#4a4650');
      p.rect(0, 50, 156, 20, '#c4beb4');
      for (let x = 0; x < 156; x += 20) p.rect(x, 50, 1, 20, '#a49d94');
      road(p, 70, 26);
      const bin = (a, b, lid) =>
        pic(30, 42, q => {
          for (let j = 0; j < 30; j++) q.rect(3 + j * 0.09, 9 + j, 24 - j * 0.18, 1, a);
          q.rect(4, 10, 3, 28, b);
          q.rect(1, 5, 28, 5, lid);
          q.rect(1, 5, 28, 1, '#ffffff', 0.4);
          q.rect(11, 18, 8, 6, b);
          wheel(q, 7, 38, 3);
          wheel(q, 23, 38, 3);
        });
      stand(p, bin('#4f8a52', '#7ab677', '#3a6a40'), 26, 86);
      stand(p, bin('#7a5a40', '#a5825f', '#54392a'), 62, 88);
      stand(p, bin('#4a78a8', '#86aed4', '#2f557d'), 98, 86);
      stand(p, man({ hair: 'brown', top: 'yellow', style: 'curly', skin: 'c' }, 'd', 0, ''), 134, 90);
      LL.text(p, '?', 96, 30, '#ffffff');
      LL.text(p, '?', 97, 30, INK);
    },
    /* at night, going away, with ninety feet of bunting coming out of the sack */
    thief(p) {
      sky(p, '#4c5274', '#62688a');
      for (let i = 0; i < 26; i++) p.set(rnd(i, 1, 9) * 156, rnd(i, 2, 9) * 40, '#e8ecff');
      p.oval(126, 17, 10, 10, '#f4efd8');
      p.oval(122, 14, 2.4, 2, '#d8d0b4');
      p.oval(129, 21, 1.8, 1.4, '#d8d0b4');
      house(p, 2, 66, 48, 32, ['#4a4a62', '#55566e', '#3a3a50'], '#2a2a3e');
      p.rect(8, 40, 11, 9, '#f8dc8a');
      hedge(p, 50, 66, 108, 14);
      for (let x = 54; x < 156; x += 9) p.rect(x, 50, 5, 18, '#8d8494');
      p.rect(50, 55, 106, 2, '#a79eae');
      p.rect(0, 66, 156, 30, '#6a7a72');
      for (let i = 0; i < 60; i++)
        p.rect(rnd(i, 3, 9) * 156, 68 + rnd(i, 4, 9) * 26, 3, 1, i % 2 ? '#7d8d84' : '#58675f');
      flags(p, 4, 80, 74, 62, 14, 9);
      const m = LL.walker(
        LL.who({ skin: 'b', hair: 'black', top: 'navy', style: 'short', hat: 'woolly' }),
        'r',
        1,
        'carry',
        0,
        0
      );
      /* you can't see who it is. That's the trouble */
      for (let i = 0; i < m.d.length; i += 4)
        if (m.d[i + 3]) for (let k = 0; k < 3; k++) m.d[i + k] = m.d[i + k] * 0.18 + 18;
      stand(p, m, 98, 92);
      p.oval(82, 62, 15, 17, INK);
      p.oval(82, 62, 13, 15, '#8a765a');
      p.oval(78, 57, 6, 7, '#a8936f');
      p.rect(79, 43, 7, 6, '#6b5a42');
      p.oval(116, 78, 10, 6, '#8d9aa8');
      p.rect(106, 70, 20, 9, '#8d9aa8');
      p.line(124, 73, 136, 66, '#8d9aa8');
      p.line(124, 74, 136, 67, '#5f6b80');
    },
    hay(p) {
      sky(p);
      cloud(p, 118, 14, 1);
      hedge(p, 0, 52, 156, 10);
      grass(p, 51);
      /* his barn's empty, and you can see right through it */
      p.rect(8, 24, 54, 40, '#8f4a3c');
      for (let x = 8; x < 62; x += 6) p.rect(x, 24, 1, 40, '#6f382e');
      for (let j = 0; j < 16; j++) p.rect(5 + j * 1.4, 24 - j, 60 - j * 2.8, 1, j ? '#6a6472' : '#4a4452');
      p.rect(18, 36, 34, 28, '#2c2434');
      p.rect(24, 40, 22, 20, '#a9c49a');
      p.rect(18, 60, 34, 4, '#4a3a3a');
      p.rect(30, 61, 5, 2, '#e2c06a');
      /* and next door's got all of it */
      const bale = pic(24, 13, q => {
        q.rect(1, 1, 22, 11, '#d5a946');
        q.rect(1, 1, 22, 2, '#f0cf73');
        for (let i = 0; i < 18; i++)
          q.rect(1 + rnd(i, 5, 2) * 20, 2 + rnd(i, 6, 2) * 9, 3, 1, i % 2 ? '#b98a30' : '#eac765');
        q.rect(7, 1, 1, 11, '#8a5a1e');
        q.rect(16, 1, 1, 11, '#8a5a1e');
      });
      for (let r = 0; r < 5; r++)
        for (let i = 0; i < 4 - (r > 2 ? r - 2 : 0); i++)
          p.blit(bale, 78 + i * 18 + (r % 2) * 5 + (r > 2 ? (r - 2) * 8 : 0), 78 - r * 11);
      const boss = man({ hair: 'ginger', beard: 1, top: 'blue', hat: 'sun', skin: 'a' }, 'd', 0, 'sit');
      p.blit(boss, round(112 - boss.w / 2), round(39 - boss.h + 6));
      stand(p, man({ hair: 'grey', top: 'green', hat: 'flat', skin: 'b' }, 'u', 0, ''), 62, 92);
    },
    drivers(p) {
      sky(p);
      p.rect(0, 20, 156, 34, '#b9b2aa');
      for (let y = 20; y < 54; y += 5) for (let x = (y % 2) * 6; x < 156; x += 12) p.rect(x, y, 11, 4, '#c6bfb6');
      p.rect(0, 18, 156, 3, '#7d7680');
      p.rect(0, 53, 156, 43, '#8b8892');
      for (let x = 10; x < 156; x += 48) p.rect(x, 56, 2, 30, '#f4ead2');
      stand(p, vanSide(['#e8dcc0', '#c4b48e', '#fffdf6'], 'PARCELS'), 38, 72);
      stand(p, vanSide(['#d9d9e4', '#a9a9be', '#ffffff'], 'HAY'), 124, 72, 0);
      const sign = (x, y, a, b) => {
        p.rect(x - 1, y, 3, 56, '#6b4a3a');
        const w = max(LL.width(a), LL.width(b)) + 6;
        p.rect(x - (w >> 1) - 1, y - 13, w + 2, 22, INK);
        p.rect(x - (w >> 1), y - 12, w, 20, '#fffaf0');
        LL.text(p, a, x - (LL.width(a) >> 1), y - 11, INK);
        LL.text(p, b, x - (LL.width(b) >> 1), y - 2, INK);
      };
      sign(57, 17, 'WE WANT', 'KETTLES');
      stand(p, man({ hair: 'black', top: 'red', skin: 'd', hat: 'flat' }, 'd', 0, '', 1), 40, 92);
      stand(p, man({ hair: 'blonde', top: 'red', long: 1, skin: 'a' }, 'd', 0, '', 0), 76, 94);
      stand(p, man({ hair: 'brown', top: 'red', beard: 1, skin: 'b' }, 'd', 0, '', 1), 112, 92);
      sign(130, 17, 'AND A', 'BISCUIT');
      stand(p, size(T.kettle(), 0.8), 94, 94);
    },
    storm(p) {
      sky(p, '#5a6472', '#7c8794');
      for (const [x, y, s, c] of [
        [20, 12, 1.9, '#48505e'],
        [66, 8, 2, '#525b69'],
        [112, 13, 2.1, '#48505e'],
        [148, 8, 1.7, '#525b69']
      ])
        cloud(p, x, y, s, c);
      house(p, 8, 70, 38, 26);
      grass(p, 69);
      tree(p, 132, 82, 1.35, 7);
      /* somebody's trampoline, on its way to somebody else */
      const X = 82,
        Y = 42;
      p.oval(X, Y, 27, 10, INK);
      p.oval(X, Y, 25, 8.4, '#4a90bd');
      p.oval(X, Y, 20, 6, '#2c2a38');
      for (const [a, b] of [
        [-19, 5],
        [-4, 9],
        [13, 8],
        [22, 4]
      ]) {
        p.line(X + a, Y + b, X + a + 6, Y + b + 11, '#c9d1da');
        p.line(X + a + 1, Y + b, X + a + 7, Y + b + 11, INK);
      }
      for (let i = 0; i < 5; i++) p.line(28 + i * 5, 36 + i * 6, 46 + i * 5, 32 + i * 6, '#e8eef4', 0.8);
      for (let i = 0; i < 120; i++) {
        const x = rnd(i, 7, 3) * 170 - 6,
          y = rnd(i, 8, 3) * 96;
        p.line(x, y, x - 3, y + 6, '#dfe8f0', 0.6);
      }
      const h = man({ hair: 'grey', top: 'blue', skin: 'a', style: 'bald' }, 'r', 1, 'wave', 1);
      stand(p, h, 62, 94);
    },
    road(p) {
      sky(p);
      house(p, 108, 44, 40, 24);
      hedge(p, 0, 46, 108, 12);
      grass(p, 45, 8);
      road(p, 52, 44);
      /* the hole. It's a very good hole */
      p.oval(98, 80, 36, 12, '#b08a62');
      p.oval(98, 79, 32, 10, '#5a4030');
      p.oval(98, 81, 29, 7.6, '#2e2028');
      const dig = pic(82, 66, q => {
        q.rect(4, 26, 30, 22, '#f0b62c');
        q.rect(4, 26, 30, 3, '#ffd76a');
        q.rect(10, 8, 22, 20, '#f0b62c');
        q.rect(13, 11, 16, 14, '#4a5a6a');
        q.rect(13, 11, 16, 2, '#b9cbd8');
        q.rect(4, 44, 32, 5, '#b9801a');
        q.rect(1, 50, 38, 12, INK);
        q.rect(3, 52, 34, 8, '#4a4652');
        for (let i = 0; i < 5; i++) q.oval(7 + i * 6.6, 56, 2.6, 2.6, '#8d8894');
        for (let i = 0; i < 26; i++) q.rect(33 + i, 24 - i * 0.68, 5, 5, '#d99c1c');
        for (let i = 0; i < 30; i++) q.rect(57 + i * 0.42, 7 + i, 5, 3, '#f0b62c');
        q.oval(72, 41, 8, 7, '#5f6b80');
        q.rect(63, 34, 17, 5, '#8c97aa');
        for (let i = 0; i < 4; i++) q.rect(65 + i * 4, 47, 2, 4, '#c6cedb');
      });
      stand(p, dig, 44, 84);
      stand(p, cone, 70, 94);
      stand(p, cone, 130, 92);
      stand(p, cone, 146, 78);
      /* the arrow he drew, pointing at a different road */
      const r = '#ffe58a';
      p.rect(6, 88, 26, 4, r);
      for (let j = 0; j < 6; j++) {
        p.rect(6 + j, 89 - j, 3, 1, r);
        p.rect(6 + j, 90 + j, 3, 1, r);
      }
      stand(p, man({ hair: 'brown', top: 'yellow', hat: 'woolly', skin: 'b' }, 'd', 0, ''), 122, 76);
    },
    company(p) {
      p.rect(0, 0, 156, 96, '#b9a583');
      for (let x = 0; x < 156; x += 16) p.rect(x, 0, 8, 96, '#c4b292');
      p.rect(0, 80, 156, 16, '#7d5641');
      p.rect(0, 80, 156, 2, '#a87a58');
      /* on the telly */
      p.rect(9, 5, 138, 78, INK);
      p.rect(10, 6, 136, 76, '#4a4452');
      p.rect(16, 12, 124, 62, '#9fc4d8');
      for (let x = 16; x < 140; x += 20) p.rect(x, 12, 10, 62, '#b2d2e2');
      p.rect(16, 58, 124, 16, '#c4453a');
      p.rect(16, 56, 124, 3, '#e0705c');
      const v = LL.face(LL.who({ skin: 'c', hair: 'black', style: 'bun', top: 'cream', glasses: 1 }), 0, 0, 'worry');
      p.blit(v, 48, 16);
      p.rect(16, 74, 124, 2, INK);
      const a = LL.rabbit('squinkie', 'front', 0.95),
        b = LL.rabbit('luna', 'loaf', 0.95);
      p.blit(a, round(36 - a.w / 2), 75 - a.h);
      p.blit(b, round(121 - b.w / 2), 75 - b.h);
      /* her notes, or what's left of them */
      p.rect(84, 66, 15, 9, INK);
      p.rect(85, 67, 13, 8, '#fffaf0');
      for (const [x, y, r] of [
        [98, 67, 3],
        [96, 73, 2.4],
        [86, 67, 1.6]
      ])
        p.oval(x, y, r, r, '#c4453a');
      p.rect(87, 70, 7, 1, '#8d8894');
      p.rect(22, 78, 8, 2, '#c4453a');
      p.rect(126, 78, 4, 2, '#b9c0cc');
      p.rect(133, 78, 4, 2, '#b9c0cc');
    },
    /* two people who aren't speaking, and the scone they aren't speaking about */
    cake(p) {
      p.rect(0, 0, 156, 62, '#cfc4a4');
      for (let x = 0; x < 156; x += 26) p.rect(x, 0, 13, 62, '#c2b592');
      flags(p, -4, 4, 160, 4, 10, 13);
      p.rect(0, 60, 156, 36, '#96694f');
      for (let x = 0; x < 156; x += 18) p.rect(x, 60, 1, 36, '#7d5641');
      p.rect(60, 24, 36, 17, INK);
      p.rect(61, 25, 34, 15, '#fffaf0');
      LL.text(p, 'CAKES', 78 - (LL.width('CAKES') >> 1), 27, INK);
      p.line(62, 39, 94, 26, '#c4453a');
      p.line(62, 38, 94, 25, '#c4453a');
      stand(p, man({ hair: 'white', style: 'curly', top: 'purple', skin: 'a', glasses: 1 }, 'r', 0, ''), 22, 90, 1);
      stand(p, man({ hair: 'grey', style: 'bun', top: 'green', skin: 'b' }, 'r', 0, ''), 134, 90);
      p.rect(44, 66, 68, 4, '#ffffff');
      p.rect(44, 65, 68, 1, INK);
      p.rect(44, 70, 68, 26, '#e9dfcb');
      for (let x = 50; x < 112; x += 12) p.rect(x, 70, 1, 26, '#c4bba6');
      LL.plateOn(p, 78, 62, 24);
      const scone = (x, jam) => {
        p.oval(x, 57, 10, 5, INK);
        p.oval(x, 56, 9, 4.4, '#d9a863');
        p.rect(x - 9, 52, 18, 4, '#e8c486');
        p.oval(x, 51, 9, 3, jam ? '#a8283a' : '#fffdf6');
        p.oval(x, 48, 7, 2.6, jam ? '#fffdf6' : '#a8283a');
        p.oval(x, 46, 4, 1.6, jam ? '#ffffff' : '#c4453a');
      };
      scone(67, 1);
      scone(90, 0);
    },
    coach(p) {
      sky(p);
      cloud(p, 26, 12, 0.9);
      hedge(p, 0, 44, 156, 12);
      grass(p, 43);
      p.rect(0, 58, 156, 38, '#a39a8c');
      for (let i = 0; i < 60; i++)
        p.rect(rnd(i, 5, 7) * 156, 60 + rnd(i, 6, 7) * 34, 3, 1, i % 2 ? '#b5ac9e' : '#8f8678');
      const c = pic(104, 48, q => {
        q.rect(2, 3, 100, 36, '#e8e4da');
        q.rect(2, 3, 100, 2, '#ffffff');
        q.rect(2, 23, 100, 11, '#3a78a4');
        for (let i = 0; i < 6; i++) q.rect(6 + i * 14, 8, 12, 13, '#3e4c5c');
        for (let i = 0; i < 6; i++) q.oval(12 + i * 14, 17, 3, 4, '#d8b294');
        q.rect(91, 8, 11, 20, '#3e4c5c');
        LL.text(q, 'TOURS', 8, 24, '#ffffff');
        wheel(q, 20, 40, 6);
        wheel(q, 82, 40, 6);
      });
      stand(p, c, 60, 64);
      /* the famous waterfall. It's a gutter */
      p.rect(132, 14, 22, 50, '#b98a72');
      p.rect(130, 11, 26, 4, '#6a6472');
      p.rect(136, 14, 3, 34, '#e8eef4');
      for (let j = 0; j < 14; j++) p.rect(136 - j * 0.15, 48 + j, 3 + j * 0.3, 1, j % 3 ? '#cfe4f0' : '#ffffff');
      p.oval(137, 64, 11, 3, '#7fa8c0');
      p.oval(137, 63.6, 8, 2, '#cfe4f0');
      [
        [{ hair: 'white', style: 'bob', top: 'purple', skin: 'a' }, 112],
        [{ hair: 'grey', style: 'bald', top: 'yellow', skin: 'c', hat: 'flat' }, 92],
        [{ hair: 'blonde', style: 'curly', top: 'blue', skin: 'b' }, 72]
      ].forEach(([o, x], i) => {
        stand(p, man(o, 'r', 0, i % 2 ? '' : 'carry'), x, 94 - (i % 2) * 2);
        p.rect(x + 9, 62 - (i % 2) * 2, 9, 6, INK);
        p.rect(x + 16, 63 - (i % 2) * 2, 3, 4, '#d9e6ee');
      });
    },
    clear(p) {
      sky(p);
      house(p, 6, 62, 52, 38);
      house(p, 98, 62, 52, 36, ['#d9d2c4', '#ece4d4', '#b5ab98'], '#5a5f6e');
      hedge(p, 60, 62, 40, 12);
      p.rect(0, 62, 156, 34, '#c4beb4');
      for (let x = 0; x < 156; x += 26) p.rect(x, 62, 1, 34, '#a49d94');
      const box = (x, y, w, h, c = '#b98a55') => {
        p.rect(x - 1, y - h - 1, w + 2, h + 2, INK);
        p.rect(x, y - h, w, h, c);
        p.rect(x, y - h, w, 2, '#d9ae76');
        p.rect(x + w - 3, y - h + 2, 3, h - 2, '#96694f');
        p.rect(x + w / 2 - 2, y - h, 4, h, '#a87a48');
      };
      box(8, 90, 26, 18);
      box(14, 71, 20, 15);
      box(118, 92, 30, 20);
      box(124, 71, 20, 13);
      /* a standard lamp, a chair with three legs, a picture of a horse, and one of the fondue sets */
      p.rect(49, 48, 2, 42, INK);
      p.oval(50, 90, 8, 2.4, INK);
      for (let j = 0; j < 14; j++) p.rect(43 - j * 0.5, 36 + j, 14 + j, 1, j === 0 || j === 13 ? INK : '#d8a0a8');
      p.rect(62, 58, 3, 32, '#7d5641');
      p.rect(62, 74, 20, 4, '#96694f');
      p.rect(79, 76, 3, 14, '#7d5641');
      for (const y of [60, 65, 70]) p.rect(62, y, 18, 2, '#96694f');
      p.rect(77, 58, 3, 18, '#7d5641');
      p.rect(86, 66, 28, 24, INK);
      p.rect(88, 68, 24, 20, '#dcc79a');
      p.oval(99, 80, 7, 3.6, '#6b4a3a');
      p.rect(103, 73, 3, 7, '#6b4a3a');
      p.rect(104, 72, 5, 3, '#6b4a3a');
      for (const x of [94, 97, 101, 104]) p.rect(x, 82, 1, 5, '#6b4a3a');
      p.oval(24, 49, 9, 6, INK);
      p.oval(24, 49, 8, 5, '#c4573a');
      p.rect(17, 43, 14, 2, '#e6b8a0');
      p.line(30, 43, 38, 36, INK);
      p.line(20, 43, 16, 34, INK);
      const m = man({ hair: 'brown', top: 'cream', skin: 'b' }, 'd', 0, 'carry');
      stand(p, m, 68, 95);
      box(56, 82, 24, 12);
    },
    /* somebody's right in there, up to the shoulder */
    sofa(p) {
      p.rect(0, 0, 156, 70, '#a9b8a0');
      for (let x = 0; x < 156; x += 20) p.rect(x, 0, 10, 70, '#b5c4ac');
      p.rect(0, 68, 156, 28, '#96694f');
      p.rect(0, 67, 156, 2, '#f4ead2');
      p.rect(100, 6, 38, 24, INK);
      p.rect(102, 8, 34, 20, '#cfe3d8');
      p.oval(119, 24, 14, 6, '#7fae63');
      p.oval(119, 14, 4, 4, '#ffe58a');
      const c = ['#7a3a48', '#96505e', '#b36a76', '#cc8a92'];
      p.oval(78, 90, 66, 4, '#1c1420', 0.35);
      p.rect(17, 30, 122, 44, INK);
      p.rect(18, 31, 120, 42, c[1]);
      p.rect(18, 31, 120, 3, c[3]);
      for (const x of [58, 98]) p.rect(x, 34, 1, 30, c[0]);
      p.rect(10, 60, 136, 28, INK);
      p.rect(11, 61, 134, 26, c[2]);
      p.rect(30, 58, 96, 14, INK);
      p.rect(31, 59, 47, 12, c[3]);
      p.rect(79, 59, 46, 12, c[3]);
      p.rect(31, 72, 95, 15, c[1]);
      for (const x of [8, 126]) {
        p.rect(x, 48, 22, 40, INK);
        p.rect(x + 1, 49, 20, 38, c[2]);
        p.rect(x + 1, 49, 20, 4, c[3]);
        p.oval(x + 11, 57, 6, 5, c[1]);
      }
      /* all you can see is legs */
      for (const [x, lean] of [
        [70, -5],
        [84, 6]
      ]) {
        for (let j = 0; j < 31; j++) {
          const X = x + (lean * j) / 31;
          p.rect(X - 1, 62 - j, 11, 1, INK);
          p.rect(X, 62 - j, 9, 1, '#4a6b9c');
          p.rect(X, 62 - j, 3, 1, '#6b8fc0');
          if (j > 26) p.rect(X + 1, 62 - j, 7, 1, '#e8c0a0');
        }
        const X = x + lean;
        p.rect(X - 1, 22, 11, 11, INK);
        p.rect(X, 23, 9, 9, '#c4453a');
        p.rect(X, 22, 9, 2, '#fffaf0');
        p.rect(X + 2, 27, 5, 1, '#ffffff');
        p.rect(X + 2, 30, 5, 1, '#ffffff');
      }
      p.rect(62, 60, 38, 3, c[0]);
      /* what's come out so far */
      for (const [x, y] of [
        [44, 57],
        [50, 56],
        [47, 53],
        [40, 92],
        [60, 91],
        [112, 93]
      ]) {
        p.oval(x, y, 3.4, 2.6, INK);
        p.oval(x, y - 0.4, 2.6, 1.9, '#f3c23c');
      }
      p.rect(28, 90, 9, 5, INK);
      p.rect(29, 91, 7, 3, '#d9a863');
      p.line(118, 56, 122, 46, INK);
      p.oval(119, 57, 2.6, 1.8, INK);
      p.rect(120, 47, 5, 3, '#4a90bd');
    },
    scare(p) {
      sky(p);
      cloud(p, 80, 14, 1);
      hedge(p, 0, 54, 156, 12);
      grass(p, 53);
      stand(p, F.clive('summer'), 30, 90);
      stand(p, F.clive('summer'), 128, 90, 1);
      /* he's only sitting down */
      p.rect(62, 70, 36, 4, '#96694f');
      p.rect(62, 69, 36, 1, INK);
      for (const x of [65, 92]) p.rect(x, 74, 4, 16, '#7d5641');
      const m = man({ hair: 'ginger', beard: 1, top: 'cream', skin: 'b', hat: 'sun' }, 'd', 0, 'sit');
      p.blit(m, round(80 - m.w / 2), round(88 - m.h));
      rosette(p, 101, 60);
      const s = (x, t) => {
        p.rect(x - 1, 80, 2, 12, '#6b4a3a');
        p.rect(x - 8, 73, 16, 11, INK);
        p.rect(x - 7, 74, 14, 9, '#fffaf0');
        LL.text(p, t, x - (LL.width(t) >> 1), 74, INK);
      };
      s(54, '2');
      s(106, '3');
    }
  };
  N.ids = Object.keys(DRAW);
  const kept = {};
  N.pic = id =>
    (kept[id] =
      kept[id] ||
      (() => {
        const p = new Px(W1, H1);
        DRAW[id](p);
        print(p);
        /* a thin black edge, the way they do it */
        p.rect(0, 0, W1, 1, '#3b3440');
        p.rect(0, H1 - 1, W1, 1, '#3b3440');
        p.rect(0, 0, 1, H1, '#3b3440');
        p.rect(W1 - 1, 0, 1, H1, '#3b3440');
        return p.canvas ? p.canvas() : p;
      })());
  /* before it's printed, for looking at while it's being drawn */
  N.raw = id => {
    const p = new Px(W1, H1);
    DRAW[id](p);
    return p;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
