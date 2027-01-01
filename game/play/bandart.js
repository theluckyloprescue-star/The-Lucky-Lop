/* The Lucky Lop: what's on the grass when something's on at the bandstand. The bandstand itself, close up, and everything round it:
   food, stalls, a tent, chairs that don't match, the fair, the wedding and the washing line of photos.
   Pictures only. band.js decides where they all go. Needs scene.js, things.js, goods.js */
(LL => {
  const { Px, INK, WOOD, thing, rnd, planks } = LL,
    { round, sin, cos, floor, min, abs, PI } = Math,
    B = (LL.BandArt = {});
  const SNOW = '#f4f8fb',
    dim = c =>
      '#' +
      [1, 3, 5]
        .map(i =>
          round(parseInt(c.slice(i, i + 2), 16) * 0.72)
            .toString(16)
            .padStart(2, '0')
        )
        .join('');

  /* ---------- the bandstand ----------
     It's in two halves, so people can stand in it. The steps are at the bottom, and the floor they stand on is from 98 to 112 dots down */
  B.W = 220;
  B.H = 130;
  B.back = () =>
    thing(B.W, B.H, p => {
      /* the underneath of the roof, and a bit of fancy work along the back */
      p.rect(16, 42, 188, 8, '#2a5a80');
      for (let i = 0; i < 24; i++) p.rect(16 + i * 8, 42, 4, 8, '#356a92');
      for (const x of [58, 160]) {
        p.rect(x, 50, 3, 46, '#cfd8de');
        p.rect(x + 2, 50, 1, 46, '#9fabb5');
      }
      /* the rail round the back */
      p.rect(14, 78, 192, 2, '#e6edf0');
      for (let x = 18; x < 204; x += 5) p.rect(x, 80, 1, 16, '#cfd8de');
      planks(p, 10, 95, 200, 18, ['#8b6248', '#a87a58', '#bd9069', '#d2a980'], 0, 7);
      p.rect(10, 95, 200, 2, '#6f4d3c', 0.5);
    });
  /* o: { swept, glove } */
  B.front = (se, o = {}) =>
    thing(B.W, B.H, p => {
      const c = se === 'winter' ? ['#dfe8ef', '#ffffff'] : ['#2f6a94', '#fff6df'],
        d = se === 'winter' ? ['#c6d3de', '#e6edf2'] : ['#24567a', '#e3d6b6'];
      for (let j = 0; j < 33; j++) {
        const w = 26 + j * 5.7,
          x = 110 - w / 2,
          n = 12;
        for (let i = 0; i < n; i++) p.rect(round(x + (w * i) / n), 9 + j, Math.ceil(w / n), 1, (j > 27 ? d : c)[i % 2]);
      }
      p.rect(97, 7, 26, 3, '#ffffff');
      p.rect(109, 3, 2, 5, '#a99c84');
      p.oval(110, 3.4, 3, 3, '#ffd400');
      p.set(109, 2, '#fff6df');
      p.rect(6, 41, 208, 5, '#ffffff');
      p.rect(6, 45, 208, 1, '#a99c84');
      if (se === 'winter') for (let i = 0; i < 26; i++) p.oval(10 + i * 8, 41, 4, 1.6 + rnd(i, 1, 4), SNOW);
      for (const x of [12, 204]) {
        p.rect(x, 46, 4, 66, '#ffffff');
        p.rect(x + 3, 46, 1, 66, '#b9c4cd');
      }
      /* the corners, where the posts meet the roof */
      for (let i = 0; i < 8; i++) {
        p.rect(16 + i, 46 + i, 1, 8 - i, '#e6edf0');
        p.rect(203 - i, 46 + i, 1, 8 - i, '#e6edf0');
      }
      /* a low rail either side of the steps */
      for (const [a, b] of [
        [12, 82],
        [138, 208]
      ]) {
        p.rect(a, 97, b - a, 2, '#ffffff');
        for (let x = a + 4; x < b; x += 6) {
          p.rect(x, 99, 1, 13, '#e6edf0');
          if (((x - a) / 6) % 2 < 1) p.set(x + 3, 105, '#ffffff');
        }
        p.rect(b - 2, 94, 4, 18, '#ffffff');
        p.rect(b + 1, 94, 1, 18, '#b9c4cd');
        p.oval(b, 93, 2.6, 2.4, '#ffd400');
      }
      p.rect(4, 111, 212, 4, WOOD[4]);
      p.rect(4, 114, 212, 1, WOOD[1]);
      planks(p, 4, 115, 212, 11, ['#6e6a75', '#8f8a8c', '#b7afa4', '#ddd6ca'], 0, 5);
      for (let j = 0; j < 3; j++) {
        p.rect(82 - j * 3, 112 + j * 5, 56 + j * 6, 5, '#ddd6ca');
        p.rect(82 - j * 3, 112 + j * 5, 56 + j * 6, 1, '#fffaf0');
        p.rect(82 - j * 3, 116 + j * 5, 56 + j * 6, 1, '#8f8a8c');
      }
      /* the leaves nobody's swept, and the glove somebody might come back for */
      if (!o.swept)
        for (let i = 0; i < 20; i++)
          p.rect(
            70 + rnd(i, 1, 9) * 80,
            113 + rnd(i, 2, 9) * 13,
            3,
            2,
            se === 'winter' ? '#a08d74' : ['#cf6a2e', '#e99a3f', '#9d432b'][i % 3]
          );
      if (o.glove) {
        p.rect(46, 92, 5, 8, '#c4453a');
        p.rect(46, 99, 5, 2, '#fff6df');
        p.rect(44, 95, 2, 3, '#c4453a');
      }
    });

  /* a string of bulbs or little flags, sagging in the middle. It's drawn from its left end. d: how far it sags, up: how much higher the far end is */
  const sag = (i, w, d, up) => round(4 * d * (i / w) * (1 - i / w) - up * (i / w));
  B.wire = (w, d, up = 0, lit = 0, tint) => {
    const p = new Px(w, d + abs(up) + 10),
      y0 = max0(up) + 1,
      C = tint || ['#ffe58a', '#ffd98a', '#fff2b0'];
    for (let x = 0; x < w; x++) p.set(x, y0 + sag(x, w, d, up), '#3b3547');
    for (let x = 6; x < w - 3; x += 11) {
      const y = y0 + sag(x, w, d, up) + 1;
      if (lit) p.oval(x + 0.5, y + 2, 5, 5, C[((x / 11) | 0) % C.length], 0.3);
      p.rect(x, y, 2, 1, '#3b3547');
      p.rect(x, y + 1, 2, 3, lit ? C[((x / 11) | 0) % C.length] : '#d9d3c4');
      if (lit) p.set(x, y + 1, '#ffffff');
    }
    return p;
  };
  const max0 = v => (v > 0 ? v : 0);
  B.bunting = (w, d, up = 0) => {
    const p = new Px(w, d + abs(up) + 12),
      y0 = max0(up) + 1,
      c = ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a', '#fff6df', '#a14b6f'];
    for (let x = 0; x < w; x++) p.set(x, y0 + sag(x, w, d, up), '#fff6df');
    for (let i = 0; i * 11 + 10 < w; i++) {
      const x = 4 + i * 11,
        y = y0 + sag(x + 3, w, d, up) + 1;
      for (let j = 0; j < 7; j++) p.rect(x + j * 0.5, y + j, 7 - j, 1, c[i % 6]);
    }
    return p;
  };

  /* ---------- food ----------
     k: which of the five it is. n: how many people it's for. There's a plate for every twenty */
  const FOOD = {
    picnic: (p, x) => {
      p.rect(x - 8, 12, 16, 6, '#fff6df');
      p.rect(x - 8, 14, 16, 2, '#6cb36a');
      p.rect(x - 7, 7, 14, 5, '#ffe9b8');
      p.rect(x - 7, 9, 14, 1, '#ee4630');
      p.rect(x - 5, 3, 10, 4, '#fff6df');
      p.rect(x - 5, 5, 10, 1, '#f0a02c');
    },
    poetry: (p, x) => {
      p.rect(x - 9, 9, 18, 9, '#8fd6f5');
      p.rect(x - 9, 9, 18, 2, '#ffffff');
      p.oval(x, 8, 8.6, 4.6, '#c98d4a');
      for (let i = 0; i < 9; i++)
        p.rect(x - 7 + rnd(i, x, 3) * 13, 5 + rnd(i, x, 4) * 5, 2, 1, i % 2 ? '#f0cf8a' : '#8a5a30');
    },
    music: (p, x) => {
      for (const [a, b] of [
        [-6, 14],
        [6, 14],
        [0, 7]
      ]) {
        p.oval(x + a, b, 5.6, 3.8, '#c98d3e');
        p.oval(x + a, b - 1.4, 5, 2.6, '#eab765');
        p.rect(x + a - 1, b - 3, 2, 1, '#8a5a30');
      }
    },
    fair: (p, x) => {
      p.rect(x - 7, 6, 14, 12, '#e3b061');
      p.rect(x - 7, 11, 14, 2, '#c4453a');
      p.rect(x - 7, 5, 14, 3, '#fff6df');
      p.oval(x, 4, 2, 2, '#ee4630');
    },
    dance: (p, x) => {
      p.oval(x, 14, 9, 4.6, '#8c5a34');
      p.oval(x, 12, 7.6, 3.4, '#c9764a');
      for (let i = 0; i < 6; i++)
        p.oval(x - 6 + i * 2.4, 11 + (i % 2) * 2, 1.4, 1.2, ['#6cb36a', '#f08a3a', '#fff6df'][i % 3]);
    }
  };
  B.food = (k, n) =>
    thing(150, 52, p => {
      const c = { 0: 0, 20: 1, 40: 2, 80: 4, 120: 6 }[n] || 1;
      for (let i = 0; i < c; i++) {
        const x = 12 + i * 18;
        p.oval(x, 19, 10, 2.4, '#eef2f7');
        FOOD[k](p, x);
      }
      /* the urn, and the cups */
      p.rect(124, 1, 14, 20, '#cbd2de');
      p.rect(124, 1, 4, 20, '#ffffff');
      p.rect(135, 1, 3, 20, '#8c93a5');
      p.rect(121, 14, 4, 2, '#47506a');
      for (let i = 0; i < (c > 5 ? 0 : 1); i++) {
        p.rect(111, 15, 5, 5, '#ffffff');
        p.rect(105, 15, 5, 5, '#ffffff');
        p.rect(108, 11, 5, 4, '#ffffff');
      }
      p.rect(2, 20, 146, 6, '#fff6df');
      p.rect(2, 20, 146, 1, '#ffffff');
      for (let j = 0; j < 24; j++)
        for (let i = 0; i < 146; i++) {
          const a = (i >> 2) % 2,
            b = (j >> 2) % 2;
          p.set(2 + i, 26 + j, a && b ? '#4a90bd' : a || b ? '#a3c9e2' : '#fff6df');
        }
    });

  /* the tent. It's open at the front, and it came from Rotherham. It's in two halves, so people can get inside it */
  B.tentBack = () =>
    thing(208, 100, p => {
      p.rect(12, 14, 184, 84, '#dbe2e8');
      p.rect(12, 14, 184, 14, '#aeb9c4');
      for (let x = 12; x < 196; x += 23) {
        p.rect(x, 14, 1, 84, '#bcc7d0');
        p.rect(x + 1, 14, 1, 84, '#e9eef2');
      }
      /* two windows, made of something you can nearly see through */
      for (const x of [34, 126]) {
        p.rect(x, 36, 44, 22, '#ffffff');
        p.rect(x + 2, 38, 40, 18, '#bfe0ee');
        p.rect(x + 14, 38, 1, 18, '#ffffff');
        p.rect(x + 28, 38, 1, 18, '#ffffff');
      }
    });
  B.tentFront = () =>
    thing(216, 172, p => {
      const a = '#ffffff',
        b = '#e4e9ee',
        c = '#c6cfd8';
      for (let j = 0; j < 42; j++) {
        const w = 60 + j * 3.6;
        for (let i = 0; i < 9; i++) p.rect(round(108 - w / 2 + (w * i) / 9), 8 + j, Math.ceil(w / 9), 1, i % 2 ? b : a);
      }
      p.rect(3, 49, 210, 3, a);
      for (let i = 0; i < 21; i++) p.oval(8 + i * 10, 54, 5, 4.4, i % 2 ? b : a);
      for (const x of [5, 208]) {
        p.rect(x, 54, 3, 114, a);
        p.rect(x + 2, 54, 1, 114, c);
      }
      for (const x of [78, 138]) {
        p.rect(x, 2, 1, 8, INK);
        for (let j = 0; j < 4; j++) p.rect(x + 1, 2 + j, 7 - j * 2, 1, '#ee4630');
      }
    });

  /* ---------- stalls: books, jam and plants, things people have knitted, and a tombola ---------- */
  const AWN = [
    ['#ee4630', '#fff6df', '#c4362a', '#e3d6b6'],
    ['#6cb36a', '#fff6df', '#4b9150', '#e3d6b6'],
    ['#ffd400', '#fff6df', '#d9a820', '#e3d6b6'],
    ['#a14b6f', '#fff6df', '#7a3f6b', '#e3d6b6']
  ];
  const TAT = ['#8fd6f5', '#ee4630', '#ffd400', '#6cb36a', '#a14b6f', '#d5a946', '#fff6df', '#f0872c'];
  B.stall = i =>
    thing(80, 82, p => {
      const [a, b, c, d] = AWN[i % 4];
      for (const x of [5, 72]) {
        p.rect(x, 18, 3, 60, WOOD[2]);
        p.rect(x, 18, 1, 60, WOOD[4]);
      }
      for (let j = 0; j < 9; j++) {
        p.rect(2 + j * 8.5, 3, 9, 13, j % 2 ? b : a);
        p.rect(2 + j * 8.5, 12, 9, 5, j % 2 ? d : c);
        p.oval(6 + j * 8.5, 17, 4, 3, j % 2 ? d : c);
      }
      if (i % 4 === 0)
        for (let k = 0; k < 13; k++) {
          const h = 7 + rnd(k, 3, 5) * 6;
          p.rect(9 + k * 5, 53 - h, 4, h, TAT[(k * 3) % 8]);
          p.rect(9 + k * 5, 53 - h + 2, 4, 1, '#fff6df');
        }
      else if (i % 4 === 1) {
        for (let k = 0; k < 4; k++) {
          p.rect(10 + k * 8, 45, 6, 8, ['#a93325', '#5a3a6b', '#c4453a', '#d5a946'][k]);
          p.rect(10 + k * 8, 43, 6, 3, k % 2 ? '#fff6df' : '#8fd6f5');
        }
        for (let k = 0; k < 3; k++) {
          p.rect(45 + k * 9, 47, 6, 6, '#c9764a');
          p.oval(48 + k * 9, 43, 4, 4, '#4b9150');
          p.oval(48 + k * 9, 41, 2, 2, ['#ff8fb0', '#ffd400', '#ffffff'][k]);
        }
      } else if (i % 4 === 2) {
        for (const [x, y, c] of [
          [15, 48, '#ff8fb0'],
          [28, 48, '#8fd6f5'],
          [41, 48, '#ffd400']
        ]) {
          p.oval(x, y, 5, 5, c);
          p.rect(x - 3, y - 9, 2, 6, '#fff6df');
          p.rect(x + 1, y - 9, 2, 6, '#fff6df');
          p.oval(x, y - 3, 3, 2.6, '#fff6df');
          p.set(x - 1, y - 3, INK);
          p.set(x + 1, y - 3, INK);
        }
        p.rect(50, 41, 18, 12, '#ee4630');
        for (let k = 0; k < 4; k++) p.rect(50, 42 + k * 3, 18, 1, '#fff6df');
      } else {
        p.oval(25, 43, 12, 10, '#d5a946');
        p.oval(25, 43, 8, 7, '#f0cf73');
        p.rect(36, 42, 6, 2, '#8a5a30');
        for (let k = 0; k < 4; k++) p.rect(48 + k * 5, 43 + (k % 2) * 2, 4, 10 - (k % 2) * 2, TAT[(k * 3 + 1) % 8]);
        p.oval(56, 38, 4, 4, '#8fd6f5');
      }
      p.rect(3, 53, 74, 5, WOOD[4]);
      p.rect(3, 57, 74, 1, WOOD[1]);
      p.rect(5, 58, 70, 19, b);
      for (let k = 0; k < 9; k++) p.rect(5 + k * 8, 58, 4, 19, a);
    });

  /* ---------- somewhere to sit ---------- */
  B.rug = i => {
    const c = [
        ['#a93325', '#d6574a', '#fff6df'],
        ['#2f6a94', '#79b9dc', '#fff6df'],
        ['#43855a', '#8ccb5d', '#fff6df'],
        ['#7a3f6b', '#c98fb0', '#fff6df']
      ][i % 4],
      p = new Px(78, 30);
    for (let y = 0; y < 26; y++) {
      const k = 7 - y * 0.26;
      for (let x = round(k); x < 78 - k; x++) {
        const a = (((x - k) / (78 - 2 * k)) * 9) | 0,
          b = ((y / 26) * 5) | 0;
        p.set(x, y + 2, c[a % 2 && b % 2 ? 0 : a % 2 || b % 2 ? 1 : 2]);
      }
    }
    p.rect(1, 28, 76, 1, c[0], 0.7);
    return p;
  };
  /* out of every kitchen in the village. dir: which way whoever's on it is facing */
  B.chair = (i, dir) => {
    const c = ['#a87a58', '#4a90bd', '#6cb36a', '#c4453a', '#fff6df', '#d5a946', '#a14b6f'][i % 7],
      dk = dim(c);
    return dir === 'u'
      ? thing(24, 28, p => {
          const y = i % 2 ? 3 : 1;
          p.rect(3, y, 18, 4, c);
          p.rect(3, y, 3, 18 - y, c);
          p.rect(18, y, 3, 18 - y, c);
          if (i % 3) p.rect(11, y + 3, 2, 15 - y, c);
          else p.rect(5, 8, 14, 3, c);
          p.rect(3, 15, 18, 3, dk);
          p.rect(4, 18, 2, 8, dk);
          p.rect(18, 18, 2, 8, dk);
        })
      : thing(24, 30, p => {
          p.rect(3, 1, 3, 17, c);
          p.rect(3, 14, 17, 4, c);
          p.rect(3, 17, 17, 1, dk);
          p.rect(4, 18, 2, 10, dk);
          p.rect(17, 18, 2, 10, dk);
        });
  };

  /* ---------- on the stage ---------- */
  B.kit = () =>
    thing(56, 36, p => {
      p.oval(28, 24, 11, 10, '#fffaf0');
      p.oval(28, 24, 8.6, 7.8, '#e6ebf2');
      p.oval(28, 24, 4, 3.6, '#f0b429');
      p.oval(28, 24, 2, 1.8, '#fff2a0');
      for (const [x, y, c] of [
        [13, 22, '#c4453a'],
        [43, 22, '#c4453a'],
        [21, 12, '#c4453a'],
        [35, 12, '#c4453a']
      ]) {
        p.rect(x - 6, y, 12, 7, c);
        p.oval(x, y, 6, 2, '#ffffff');
      }
      for (const x of [6, 50]) {
        p.rect(x, 8, 1, 26, '#8c93a5');
        p.oval(x, 7, 6, 1.6, '#f0b429');
      }
    });
  B.amp = () =>
    thing(22, 28, p => {
      p.rect(2, 2, 18, 24, '#3b3547');
      p.rect(2, 2, 18, 2, '#5a5468');
      p.oval(11, 17, 7, 7, '#1b1420');
      p.oval(11, 17, 3, 3, '#5a5468');
      p.oval(11, 7, 3, 2, '#1b1420');
      p.set(17, 5, '#ee4630');
    });
  B.horn = () =>
    thing(24, 10, p => {
      p.rect(2, 4, 15, 2, '#f0b429');
      p.oval(9, 6, 4, 2.4, '#c98d1e');
      for (let i = 0; i < 6; i++) p.rect(16 + i, 4 - i * 0.6, 1, 3 + i * 1.1, '#ffe58a');
    });
  B.records = () =>
    thing(44, 38, p => {
      p.rect(3, 18, 38, 4, WOOD[4]);
      p.rect(5, 22, 2, 14, WOOD[1]);
      p.rect(37, 22, 2, 14, WOOD[1]);
      p.rect(8, 9, 28, 9, '#8b4a2f');
      p.rect(8, 9, 28, 1, '#c98d5a');
      p.oval(20, 9, 10, 3, '#1b1420');
      p.oval(20, 9, 3, 1.2, '#ee4630');
      p.line(32, 4, 25, 8, '#cbd2de');
      p.rect(31, 3, 3, 5, '#8c93a5');
    });
  B.stand = () =>
    thing(18, 34, p => {
      p.rect(8, 10, 2, 20, '#5b3423');
      p.rect(4, 30, 10, 2, '#3f2318');
      p.rect(2, 4, 14, 8, WOOD[3]);
      p.rect(3, 2, 12, 7, '#fffaf0');
      p.rect(5, 4, 8, 1, '#8a7b63');
      p.rect(5, 6, 6, 1, '#8a7b63');
    });

  /* the sign, up on the front of the roof, with a small carrot in one corner */
  B.sign = w => {
    const W1 = LL.width(w) + 24;
    return thing(W1, 19, p => {
      p.rect(2, 2, W1 - 4, 15, WOOD[2]);
      p.rect(3, 3, W1 - 6, 13, '#fff6df');
      p.rect(3, 15, W1 - 6, 1, '#d8c8a0');
      LL.text(p, w, 8, 5, '#a93325');
      const x = W1 - 12;
      p.rect(x, 7, 4, 2, '#f08a3a');
      p.rect(x + 1, 9, 2, 3, '#f08a3a');
      p.set(x + 1, 12, '#d9702a');
      p.set(x, 5, '#6cb36a');
      p.set(x + 3, 5, '#6cb36a');
      p.set(x + 1, 6, '#6cb36a');
    });
  };

  /* ---------- the fair ---------- */
  /* Keith's ducks. One of them floats */
  B.ducks = f =>
    thing(104, 50, p => {
      p.oval(52, 30, 48, 17, '#c4453a');
      p.oval(52, 28, 48, 17, '#ee4630');
      p.oval(52, 28, 43, 13.4, '#2f6a94');
      p.oval(52, 27, 41, 12, '#79b9dc');
      for (let i = 0; i < 9; i++) p.rect(20 + rnd(i, f, 2) * 60, 20 + rnd(i, f, 3) * 14, 7, 1, '#d9f0fb');
      [
        [28, 24],
        [48, 32],
        [70, 23],
        [80, 31],
        [38, 18]
      ].forEach(([x, y], i) => {
        const up = i === 2 ? (f ? -1 : 0) : 5;
        if (i !== 2) {
          /* only a head, and a ring going round it */
          p.oval(x, y + 3, 6, 2, '#a9d8ee');
          p.oval(x, y, 2.6, 2.4, '#ffd400');
          p.rect(x + 2, y, 3, 1, '#f0872c');
          p.set(x, y - 1, INK);
          return;
        }
        p.oval(x, y + up, 6, 4, '#ffd400');
        p.oval(x + 4, y + up - 4, 3, 3, '#ffe25e');
        p.rect(x + 7, y + up - 4, 3, 1, '#f0872c');
        p.set(x + 5, y + up - 5, INK);
      });
    });
  B.slide = () =>
    thing(86, 150, p => {
      const c = ['#ee4630', '#fff6df'];
      /* a striped tower with a pointed hat, and the slide going round it to a doormat */
      for (let y = 34; y < 140; y++) {
        const w = 30 + (y - 34) * 0.16;
        for (let x = round(43 - w / 2); x < 43 + w / 2; x++) p.set(x, y, c[(((x - y * 0.5 + 400) / 8) | 0) % 2]);
        p.set(round(43 + w / 2) - 1, y, '#a93325', 0.5);
        p.set(round(43 + w / 2) - 2, y, '#a93325', 0.3);
      }
      for (let j = 0; j < 24; j++) p.rect(43 - j * 0.85, 9 + j, j * 1.7 + 1, 1, j % 6 < 3 ? '#4a90bd' : '#2f6a94');
      p.rect(42, 2, 1, 8, INK);
      p.rect(43, 2, 8, 4, '#ffd400');
      p.rect(36, 38, 14, 16, '#3f2318');
      for (let t = 0; t < 1; t += 0.002) {
        const a = -0.3 + t * PI * 4.4,
          r = 23 + t * 16,
          x = 43 + sin(a) * r,
          y = 52 + t * 82 + cos(a) * 5;
        if (cos(a) > -0.15 || t > 0.97) {
          p.rect(x - 1, y, 3, 6, '#ffd400');
          p.rect(x - 1, y, 3, 1, '#fff2a0');
          p.rect(x - 1, y + 5, 3, 1, '#c98d1e');
        }
      }
      p.rect(66, 138, 18, 5, '#8a5a30');
      p.rect(66, 138, 18, 1, '#c98d5a');
    });
  /* a horse, a swan, and something that might be a pig. a: how far round it's got, 0 to 1 */
  const ride = {
    horse: p => {
      p.oval(9, 10, 7, 4, '#ffffff');
      p.rect(13, 3, 3, 7, '#ffffff');
      p.oval(17, 3, 3, 2, '#ffffff');
      p.rect(12, 2, 1, 7, '#a14b6f');
      p.rect(4, 13, 2, 5, '#ffffff');
      p.rect(12, 13, 2, 5, '#ffffff');
      p.rect(1, 8, 2, 5, '#a14b6f');
      p.set(17, 2, INK);
      p.rect(7, 6, 5, 2, '#ee4630');
    },
    swan: p => {
      p.oval(8, 12, 7, 5, '#fff6df');
      p.oval(6, 10, 4, 3, '#ffffff');
      p.rect(13, 3, 2, 9, '#fff6df');
      p.oval(15, 3, 2.4, 2, '#fff6df');
      p.rect(17, 3, 2, 1, '#f0872c');
      p.set(15, 2, INK);
    },
    pig: p => {
      p.oval(9, 11, 7, 5, '#ffb3c2');
      p.oval(16, 9, 4, 3.6, '#ffb3c2');
      p.rect(18, 8, 3, 3, '#e88a9f');
      p.rect(14, 5, 2, 2, '#e88a9f');
      p.set(16, 8, INK);
      p.rect(4, 15, 2, 3, '#e88a9f');
      p.rect(12, 15, 2, 3, '#e88a9f');
      p.rect(1, 9, 2, 1, '#e88a9f');
    }
  };
  const RIDES = ['horse', 'swan', 'pig'].map(k => thing(22, 20, ride[k]));
  B.round = f =>
    thing(132, 98, p => {
      const a = (f / 12) * PI * 2,
        l = [0, 1, 2, 3, 4, 5].map(i => {
          const q = a + (i * PI) / 3;
          return { i, x: 66 + sin(q) * 46, y: 78 + cos(q) * 9, z: cos(q), b: sin(a * 2 + i * 2) * 3 };
        });
      p.oval(66, 82, 60, 13, WOOD[1]);
      p.oval(66, 80, 60, 13, WOOD[3]);
      p.oval(66, 79, 56, 11, WOOD[4]);
      const put = o => {
        const c = RIDES[o.i % 3],
          back = o.z < 0;
        p.rect(round(o.x), 32, 2, round(o.y) - 34, '#f0cf73');
        p.blit(c, round(o.x - 11), round(o.y - 20 + o.b), back);
      };
      l.filter(o => o.z < 0).forEach(put);
      p.rect(58, 32, 16, 46, '#a14b6f');
      for (let j = 0; j < 4; j++) p.rect(58, 36 + j * 11, 16, 3, '#ffd400');
      l.filter(o => o.z >= 0)
        .sort((m, n) => m.z - n.z)
        .forEach(put);
      for (let j = 0; j < 22; j++) {
        const w = 20 + j * 4.9;
        for (let i = 0; i < 10; i++)
          p.rect(
            round(66 - w / 2 + (w * i) / 10),
            8 + j,
            Math.ceil(w / 10),
            1,
            i % 2 ? '#fff6df' : j > 17 ? '#c4362a' : '#ee4630'
          );
      }
      for (let i = 0; i < 13; i++) p.oval(8 + i * 9.7, 31, 4.6, 3.4, i % 2 ? '#fff6df' : '#ffd400');
      p.oval(66, 6, 3, 3, '#ffd400');
    });

  /* ---------- the wedding ---------- */
  B.box = (i, open) =>
    thing(40, 34, p => {
      const y = i % 2 ? 10 : 6;
      p.rect(3, y, 34, 32 - y, '#c98d5a');
      p.rect(3, y, 34, 2, '#e0ac78');
      p.rect(33, y, 4, 32 - y, '#a86a38');
      p.rect(17, y, 5, 32 - y, '#e8d3a8');
      if (open) {
        p.rect(3, y - 3, 15, 3, '#e0ac78');
        p.rect(21, y - 3, 16, 3, '#e0ac78');
        for (let k = 0; k < 5; k++) p.oval(8 + k * 6, y - 1, 3, 2.4, ['#ffd400', '#ff8fb0', '#ffffff'][(i + k) % 3]);
      } else {
        p.rect(8, y + 9, 8, 6, '#fffaf0');
        p.rect(9, y + 11, 5, 1, '#8a7b63');
      }
    });
  const bloom = {
    sun: (p, x, y) => {
      for (let k = 0; k < 8; k++) p.oval(x + cos((k * PI) / 4) * 4, y + sin((k * PI) / 4) * 4, 2, 2, '#ffd400');
      p.oval(x, y, 2.8, 2.8, '#6b3a1e');
    },
    rose: (p, x, y, i) => {
      p.oval(x, y, 3.8, 3.6, i % 3 ? '#e0506a' : '#fff0f2');
      p.oval(x - 0.6, y - 0.6, 1.8, 1.6, i % 3 ? '#ff8fb0' : '#ffd2de');
      p.set(x, y, i % 3 ? '#a93350' : '#e39aac');
    },
    hedge: (p, x, y, i) => {
      if (i % 3 === 0)
        for (let k = 0; k < 5; k++) p.oval(x + cos(k * 1.26) * 2.6, y + sin(k * 1.26) * 2.6, 1.4, 1.4, '#ffffff');
      else if (i % 3 === 1) for (let k = 0; k < 5; k++) p.oval(x + (k % 2) * 2, y - 4 + k * 2, 1.4, 1.2, '#b58fd0');
      else p.oval(x, y, 2.4, 2.4, '#ffb3c8');
      p.set(x, y, '#f0b429');
    }
  };
  /* leaves and flowers up the posts and along the gutter. It goes on top of the front of the bandstand */
  B.garland = k => {
    const p = new Px(B.W, B.H);
    const leaf = (x, y, i) =>
      p.oval(x + (rnd(i, 1, 6) - 0.5) * 3, y, 3.4, 2.6, ['#4b9150', '#74b155', '#33714a'][i % 3]);
    let n = 0;
    for (const x of [14, 206]) for (let y = 48; y < 110; y += 4) leaf(x, y, n++);
    for (let x = 8; x < 214; x += 5) leaf(x, 46 + sin(x / 9) * 2, n++);
    n = 0;
    for (const x of [14, 206]) for (let y = 52; y < 108; y += 11) bloom[k](p, x + (n % 2 ? 2 : -2), y, n++);
    for (let x = 14; x < 210; x += 13) bloom[k](p, x, round(47 + sin(x / 9) * 2), n++);
    for (const x of [84, 138]) {
      for (let i = 0; i < 6; i++) leaf(x + (i % 3) * 3 - 2, 92 + ((i / 3) | 0) * 4, i);
      bloom[k](p, x, 91, n++);
      bloom[k](p, x + 4, 95, n++);
    }
    return p.outline ? p.outline(INK) : p;
  };
  /* the same thing, small, for the bandstand out in the orchard */
  B.posy = k => {
    const p = new Px(104, 58);
    let n = 0;
    for (let x = 4; x < 100; x += 4) p.oval(x, 6 + sin(x / 6), 2.6, 2, ['#4b9150', '#74b155', '#33714a'][n++ % 3]);
    for (const x of [11, 93])
      for (let y = 8; y < 44; y += 3) p.oval(x, y, 2.4, 2, ['#4b9150', '#74b155', '#33714a'][n++ % 3]);
    const c = { sun: ['#ffd400', '#6b3a1e'], rose: ['#e0506a', '#ffd2de'], hedge: ['#ffffff', '#b58fd0'] }[k];
    const dot = (x, y) => {
      p.oval(x, y, 2.4, 2.4, c[0]);
      p.rect(x, y, 1, 1, c[1]);
    };
    for (let x = 8; x < 100; x += 9) dot(x, 6 + sin(x / 6));
    for (const x of [11, 93]) for (let y = 14; y < 44; y += 9) dot(x, y);
    return p;
  };
  /* a candle in a jam jar. f: 0 or 1 is it burning, and -1 is before anybody's lit it */
  B.jar = f =>
    thing(12, 18, p => {
      p.rect(2, 5, 8, 11, '#cfe9ff');
      p.rect(3, 6, 6, 9, '#fff2c0');
      p.rect(2, 4, 8, 2, '#8c93a5');
      p.rect(5, 11, 2, 4, '#fffaf0');
      if (f < 0) return p.set(5, 10, '#6b3a1e');
      p.rect(5, 8 - f, 2, 3 + f, '#ffb13a');
      p.set(5, 8, '#fff6c0');
    });
  B.bouquet = k =>
    thing(20, 20, p => {
      for (let i = 0; i < 5; i++) p.line(7 + i, 11, 9 + (i % 2), 18, i % 2 ? '#4b9150' : '#74b155');
      for (const [x, y, i] of k === 'sun'
        ? [
            [7, 8, 0],
            [14, 7, 1]
          ]
        : [
            [5, 9, 0],
            [10, 5, 1],
            [15, 9, 2],
            [10, 10, 3]
          ])
        bloom[k](p, x, y, i);
    });

  /* ---------- the washing line, and the cake ---------- */
  B.cake = () =>
    thing(44, 40, p => {
      p.oval(22, 34, 20, 4, '#eef2f7');
      p.oval(22, 26, 13, 8, '#fff6df');
      p.oval(22, 17, 9, 7, '#fff6df');
      p.rect(15, 2, 4, 12, '#fff6df');
      p.rect(25, 2, 4, 12, '#fff6df');
      p.rect(16, 4, 2, 8, '#ffb3c2');
      p.rect(26, 4, 2, 8, '#ffb3c2');
      p.rect(18, 16, 2, 2, INK);
      p.rect(25, 16, 2, 2, INK);
      p.oval(22, 20, 1.6, 1.2, '#ff8fb0');
      for (let i = 0; i < 7; i++) p.oval(11 + i * 3.7, 31, 1.6, 1.4, i % 2 ? '#f08a3a' : '#6cb36a');
    });
  B.photo = i =>
    thing(18, 22, p => {
      p.rect(2, 3, 14, 17, '#fffdf6');
      p.rect(4, 5, 10, 9, ['#8fd6f5', '#a9d68a', '#ffe58a', '#ffcbd8'][i % 4]);
      const c = ['#a87a58', '#ffffff', '#5a5468', '#c9b8a4', '#8a7560'][i % 5];
      p.oval(9, 12, 3, 2.4, c);
      p.rect(7, 7, 1, 4, c);
      p.rect(10, 7, 1, 4, c);
      p.rect(8, 1, 2, 4, WOOD[4]);
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
