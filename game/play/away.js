/* The Lucky Lop: places away from home. The car boot field, the village hall, the music night, the road to the vet,
   and the yard asleep at the end of the day. Pictures only: the rules decide what happens. Needs world.js, things.js, grow.js, main.js */
(LL => {
  const { Px, INK, WOOD, thing, rnd } = LL,
    W = LL.World,
    M = LL.Main,
    UI = LL.UI,
    T = LL.T,
    D = globalThis.LD,
    S = globalThis.Sim,
    { round, sin, min, max, floor, random } = Math,
    A = (LL.Away = {});
  const AW = 660,
    AH = 360,
    CX = 330,
    spr = (k, f) => W.spr('aw:' + k, f),
    SE = D.SEASONS;
  const make = (id, inside, ground, fill, w = AW) => {
    const g = W.g,
      se = SE[S.season(g.day)],
      sc = {
        id,
        away: 1,
        inside,
        w,
        h: AH,
        se,
        items: [],
        solids: [],
        lamps: [],
        ground: spr('g' + id + se, () => {
          const p = new Px(w, AH);
          ground(p, se);
          return p;
        })
      };
    const put = (c, x, y, z = y, sh = 0) =>
      sc.items.push({ c, x: round(x - c.width / 2), y: round(y - c.height + 2), z, sh, cx: x, cy: y });
    fill(sc, put, se);
    sc.items.sort((a, b) => a.z - b.z);
    return sc;
  };

  A.make = make;

  /* one row of a sky that runs smoothly from colour to colour */
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
    dither = (p, w, y, c, k) => {
      const q = min(4, k),
        a = floor(q),
        f = q - a;
      for (let X = 0; X < w; X++) p.set(X, y, c[min(4, a + (f > (BAY[(y & 3) * 4 + (X & 3)] + 0.5) / 16 ? 1 : 0))]);
    };

  /* ---------- the car boot field ---------- */
  const PAINTS = [
      ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc'],
      ['#6b1d1b', '#97302a', '#c4453a', '#e0705c'],
      ['#24503a', '#33714a', '#4b9150', '#74b155'],
      ['#8a5a12', '#c98d1e', '#f3c23c', '#ffe58a'],
      ['#5a6072', '#8c93a5', '#bcc4d2', '#eef2f7'],
      ['#4a2a4a', '#7a3f6b', '#a14b6f', '#d58bb0']
    ],
    TAT = ['#8fd6f5', '#ee4630', '#ffd400', '#6cb36a', '#a14b6f', '#d5a946', '#fff6df', '#f0872c'];
  const car = i => {
    const c = PAINTS[i % 6];
    return thing(66, 56, p => {
      p.rect(9, 3, 48, 16, c[1]);
      p.rect(9, 3, 48, 1, c[3]);
      p.rect(12, 6, 42, 9, '#33506e');
      p.rect(13, 7, 40, 3, '#6fa9cc', 0.8);
      p.rect(7, 18, 2, 12, '#47506a');
      p.rect(57, 18, 2, 12, '#47506a');
      p.rect(6, 19, 54, 16, '#1b1420');
      for (let k = 0; k < 6; k++) {
        const h = (7 + rnd(k, i, 1) * 6) | 0;
        p.rect(9 + k * 8, 34 - h, 7, h, TAT[(k + i * 3) % 8]);
        p.rect(9 + k * 8, 34 - h, 7, 1, '#ffffff', 0.5);
      }
      p.rect(3, 33, 60, 13, c[2]);
      p.rect(3, 33, 60, 2, c[3]);
      p.rect(3, 44, 60, 2, c[0]);
      for (const x of [4, 55]) {
        p.rect(x, 36, 7, 6, '#ee4630');
        p.rect(x, 36, 7, 2, '#ffb08a');
      }
      p.rect(25, 37, 16, 6, '#ffe9a0');
      for (let k = 0; k < 5; k++) p.rect(27 + k * 3 - (k > 2 ? 0 : 1), 39, 2, 2, INK);
      p.rect(1, 45, 64, 4, '#47506a');
      p.rect(1, 45, 64, 1, '#8c97aa');
      p.rect(7, 49, 10, 4, '#1b1420');
      p.rect(49, 49, 10, 4, '#1b1420');
    });
  };
  const trestle = i =>
    thing(58, 26, p => {
      p.rect(3, 9, 52, 4, WOOD[3]);
      p.rect(3, 9, 52, 1, WOOD[4]);
      p.rect(3, 13, 52, 1, WOOD[1]);
      for (const x of [7, 49]) p.rect(x, 14, 2, 10, WOOD[1]);
      for (let k = 0; k < 7; k++) {
        const h = (3 + rnd(k, i, 5) * 6) | 0,
          w = (3 + rnd(k, i, 6) * 4) | 0;
        p.rect(6 + k * 7, 9 - h, w, h, TAT[(k * 3 + i) % 8]);
        p.rect(6 + k * 7, 9 - h, w, 1, '#ffffff', 0.5);
      }
    });
  const canopy = () =>
    thing(156, 96, p => {
      for (const x of [6, 147]) {
        p.rect(x, 22, 3, 72, WOOD[2]);
        p.rect(x, 22, 1, 72, WOOD[4]);
      }
      for (let i = 0; i < 19; i++) {
        const c = i % 2 ? '#fff6df' : '#ee4630',
          d = i % 2 ? '#e3d6b6' : '#c4362a';
        p.rect(2 + i * 8, 3, 8, 19, c);
        p.rect(2 + i * 8, 15, 8, 7, d);
        p.oval(6 + i * 8, 22, 4, 4, d);
      }
      p.rect(2, 3, 152, 1, '#ffffff', 0.7);
    });
  const goods = {
    boot: p => {
      /* a goose lamp, a gnome, a teapot, books, a jigsaw, a picture, a clock, and the rabbits you knitted */ p.oval(
        12,
        24,
        6,
        4.4,
        '#ffffff'
      );
      p.rect(15, 13, 2, 9, '#ffffff');
      p.oval(16, 12, 2.6, 2.2, '#ffffff');
      p.rect(19, 12, 3, 1, '#f0a02c');
      for (let j = 0; j < 6; j++) p.rect(13 - j * 0.6, 4 + j, 7 + j * 1.2, 1, j > 4 ? '#d5a946' : '#ffe58a');
      p.oval(34, 24, 4.4, 5, '#4a90bd');
      p.oval(34, 20, 3.2, 3.6, '#ffffff');
      p.rect(33, 17, 3, 2, '#f0b48e');
      for (let j = 0; j < 8; j++) p.rect(34 - j * 0.5, 8 + j, 1 + j, 1, '#ee4630');
      p.oval(52, 24, 6.4, 5, '#8fd6f5');
      p.rect(49, 18, 6, 2, '#4a90bd');
      p.rect(51, 16, 2, 2, '#4a90bd');
      p.rect(58, 21, 4, 2, '#8fd6f5');
      p.rect(61, 19, 2, 3, '#8fd6f5');
      p.rect(66, 26, 14, 3, '#c4453a');
      p.rect(67, 23, 12, 3, '#6cb36a');
      p.rect(66, 20, 13, 3, '#ffd400');
      p.rect(84, 18, 15, 11, '#a14b6f');
      p.rect(85, 19, 13, 6, '#8fd6f5');
      p.oval(91, 25, 5, 2, '#6cb36a');
      p.rect(103, 14, 13, 15, WOOD[2]);
      p.rect(105, 16, 9, 11, '#ffe58a');
      p.oval(110, 24, 5, 3, '#4b9150');
      for (const x of [123, 132]) {
        p.oval(x, 25, 3.4, 3.8, x > 130 ? '#d9cfc4' : '#a9a3a8');
        p.oval(x, 20, 2.8, 2.6, x > 130 ? '#eee6dc' : '#c1bbc0');
        p.rect(x - 2, 14, 1, 5, x > 130 ? '#eee6dc' : '#c1bbc0');
        p.rect(x + 1, 14, 1, 5, x > 130 ? '#eee6dc' : '#c1bbc0');
        p.set(x - 1, 20, INK);
        p.set(x + 1, 20, INK);
      }
    },
    cake: p => {
      const plate = (x, w) => {
        p.rect(x, 27, w, 2, '#e4e8ee');
        p.rect(x + w / 2 - 1, 28, 2, 2, '#8c93a5');
      };
      plate(4, 20);
      p.rect(6, 14, 16, 13, '#e3b061');
      p.rect(6, 20, 16, 1, '#ffffff');
      p.rect(6, 21, 16, 2, '#c4453a');
      p.rect(6, 14, 16, 2, '#fff6df');
      p.oval(14, 13, 2, 1.6, '#ee4630');
      for (let i = 0; i < 4; i++) {
        const x = 29 + i * 8;
        p.rect(x, 23, 6, 5, '#c98d5a');
        p.rect(x + 1, 23, 1, 5, '#8a5a30');
        p.rect(x + 4, 23, 1, 5, '#8a5a30');
        p.oval(x + 3, 22, 3.6, 2.8, ['#ff8fb0', '#fff6df', '#8fd6f5', '#ffe58a'][i]);
        p.set(x + 3, 19, '#ee4630');
      }
      plate(62, 18);
      for (const [a, b] of [
        [64, 22],
        [72, 22],
        [68, 17]
      ]) {
        p.rect(a, b, 7, 5, '#7a4a26');
        p.rect(a, b, 7, 1, '#a86a38');
      }
      plate(84, 18);
      p.rect(86, 15, 14, 12, '#c98d4a');
      p.rect(86, 15, 14, 3, '#fff6df');
      p.rect(86, 20, 14, 1, '#fff6df');
      for (let i = 0; i < 3; i++) p.rect(88 + i * 4, 14, 2, 2, '#f0872c');
      p.oval(112, 25, 7, 4, '#d9a650');
      p.rect(106, 23, 12, 1, '#f0cf73');
      p.rect(123, 17, 12, 12, '#ee4630');
      p.rect(123, 17, 12, 2, '#fff6df');
      p.rect(127, 17, 4, 1, INK);
      LL.text(p, '£', 126, 20, '#fff6df');
    }
  };
  const table = kind =>
    thing(146, 56, p => {
      goods[kind](p);
      p.rect(2, 29, 142, 6, '#fff6df');
      p.rect(2, 29, 142, 1, '#ffffff');
      if (kind === 'cake') {
        for (let j = 0; j < 19; j++)
          for (let i = 0; i < 142; i++) {
            const a = (i >> 2) % 2,
              b = (j >> 2) % 2;
            p.set(2 + i, 35 + j, a && b ? '#c4453a' : a || b ? '#e89a8c' : '#fff6df');
          }
      } else {
        p.rect(2, 35, 142, 19, '#e3d6b6');
        for (let i = 0; i < 18; i++) p.oval(6 + i * 8, 35, 4, 3, i % 2 ? '#fff6df' : '#ee4630');
      }
      const w = LL.width(WORDS.away.theLuckyLop);
      p.rect(10, 38, w + 11, 13, '#fff6df');
      p.rect(10, 50, w + 11, 1, '#b9a583');
      LL.text(p, WORDS.away.theLuckyLop, 15, 40, '#c4362a');
    });
  const flags = (p, x0, x1, y, d = 8) => {
    const c = ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a', '#fff6df', '#a14b6f'],
      n = floor((x1 - x0) / 11);
    for (let x = x0; x < x1; x++) p.set(x, y + d * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0)), '#fff6df');
    for (let i = 0; i < n; i++) {
      const x = x0 + 4 + i * 11,
        k = (x - x0) / (x1 - x0),
        Y = round(y + d * 4 * k * (1 - k)) + 1;
      for (let j = 0; j < 6; j++) p.rect(x + j * 0.5, Y + j, 6 - j, 1, c[i % 6]);
    }
  };
  /* a tea van, a picnic, and bales to sit on: the near side of the field */
  const teaVan = () =>
    thing(112, 84, p => {
      p.rect(36, 1, 40, 13, '#c4453a');
      p.rect(36, 1, 40, 1, '#ff8a6e');
      LL.text(p, 'TEA', 56 - (LL.width('TEA') >> 1), 4, '#fff6df');
      p.rect(6, 14, 96, 6, '#fffaf0');
      p.rect(5, 18, 98, 42, '#f3e6c8');
      p.rect(5, 18, 98, 2, '#d9c9ac');
      p.rect(5, 48, 98, 12, '#4a90bd');
      p.rect(5, 48, 98, 1, '#bfe6f7');
      p.rect(5, 58, 98, 2, '#2f6a94');
      p.rect(20, 23, 58, 20, '#5b3a2c');
      p.rect(20, 23, 58, 4, '#3f2318');
      for (const [x, c] of [
        [24, '#ffd98a'],
        [30, '#eef2f7'],
        [36, '#ee4630'],
        [60, '#6cb36a'],
        [66, '#eef2f7'],
        [72, '#8fd6f5']
      ]) {
        p.rect(x, 29, 4, 5, c);
        p.rect(x, 29, 4, 1, '#ffffff', 0.6);
      }
      p.rect(22, 34, 54, 1, '#a3683f');
      LL.awn(p, 17, 20, 64, '#ee4630');
      p.rect(16, 42, 66, 4, WOOD[3]);
      p.rect(16, 42, 66, 1, WOOD[4]);
      for (const x of [26, 33, 68]) {
        p.rect(x, 38, 4, 4, '#ffffff');
        p.rect(x + 1, 38, 2, 1, '#8a5a30');
      }
      p.rect(52, 34, 8, 8, '#cbd2de');
      p.rect(53, 34, 2, 8, '#ffffff');
      p.rect(86, 24, 13, 20, '#fffaf0');
      for (let i = 0; i < 5; i++) p.rect(88, 27 + i * 3, 6 + (i % 2) * 3, 1, '#8a7b63');
      p.rect(103, 60, 7, 2, '#47506a');
      p.rect(108, 58, 2, 8, '#47506a');
      p.oval(36, 62, 9, 9, '#1b1420');
      p.oval(36, 62, 5, 5, '#8c93a5');
      p.oval(36, 62, 2, 2, '#eef2f7');
      p.oval(76, 62, 9, 9, '#1b1420');
      p.oval(76, 62, 5, 5, '#8c93a5');
      p.oval(76, 62, 2, 2, '#eef2f7');
    });
  const rug = () => {
    const p = new Px(92, 40);
    for (let y = 0; y < 34; y++) {
      const k = 8 - y * 0.22;
      for (let x = round(k); x < 92 - k; x++) {
        const a = (((x - k) / (92 - 2 * k)) * 10) | 0,
          b = ((y / 34) * 6) | 0;
        p.set(x, y + 3, a % 2 && b % 2 ? '#a93325' : a % 2 || b % 2 ? '#d6574a' : '#fff6df');
      }
    }
    p.rect(1, 37, 90, 1, '#7a2a22', 0.6);
    return p;
  };
  const hamper = () =>
    thing(24, 20, p => {
      p.rect(2, 8, 20, 10, '#c98d3e');
      p.rect(2, 8, 20, 2, '#e8b769');
      for (let i = 0; i < 6; i++) p.rect(4 + i * 3, 11, 1, 6, '#8a5a30');
      p.rect(2, 14, 20, 1, '#8a5a30');
      p.rect(5, 3, 5, 6, '#4a90bd');
      p.rect(5, 3, 5, 1, '#bfe6f7');
      p.rect(13, 5, 7, 4, '#fff6df');
    });
  const bale = () =>
    thing(44, 26, p => {
      p.rect(2, 4, 40, 19, '#d5a946');
      p.rect(2, 4, 40, 7, '#f0cf73');
      for (let i = 0; i < 46; i++)
        p.rect(3 + rnd(i, 1, 5) * 36, 5 + rnd(i, 2, 5) * 17, 3, 1, i % 3 ? '#b9862e' : '#ffe9a0');
      for (const x of [13, 30]) {
        p.rect(x, 4, 1, 19, '#8a5a30');
      }
    });
  A.boot = () =>
    make(
      'boot',
      0,
      (p, se) => {
        LL.grass(p, se);
        p.rect(0, 0, AW, 22, LL.SEASON[se].g[0], 0.6);
        const mud = se === 'winter' ? '#cfd4de' : '#a88a5e';
        for (let i = 0; i < 700; i++) p.rect(rnd(i, 1, 40) * AW, 100 + rnd(i, 2, 40) * 34, 5, 1, mud, 0.35);
        for (const y of [66, 71])
          for (let x = 0; x < AW; x += 3) if (rnd(x, y, 3) > 0.3) p.rect(x, y + sin(x / 40) * 1.4, 3, 1, mud, 0.6);
      },
      (sc, put, se) => {
        for (let i = 0; i < 13; i++)
          put(
            spr('tr' + se + (i % 5), () => LL.tree(se, (i % 5) + 3, 17 + (i % 3) * 2)),
            4 + i * 55,
            30 + ((i * 13) % 7),
            1 + i * 0.01
          );
        [22, 96, 172, 490, 566, 640].forEach((x, i) => {
          put(
            spr('car' + i, () => car(i)),
            x,
            62,
            62,
            34
          );
          put(
            spr('tre' + i, () => trestle(i)),
            x + (i % 2 ? 4 : -4),
            86,
            86,
            28
          );
        });
        put(spr('canopy', canopy), CX, 106, 20, 0);
        put(
          spr('tabboot', () => table('boot')),
          CX,
          108,
          104,
          62
        );
        put(spr('teav', teaVan), 128, 196, 194, 58);
        if (se === 'spring' || se === 'summer') {
          put(spr('rug', rug), 516, 206, 3);
          put(spr('hamp', hamper), 520, 190, 190);
        } else
          for (const [i, x, y] of [
            [0, 480, 184],
            [1, 548, 196]
          ])
            put(spr('bale', bale), x, y, y - 6, 40);
        put(
          spr('tabx', () => trestle(3)),
          268,
          214,
          214,
          28
        );
        put(
          spr('taby', () => trestle(5)),
          396,
          220,
          220,
          28
        );
        sc.min = 640;
        const bn = spr('bunt', () => {
          const p = new Px(220, 44);
          flags(p, 0, 108, 2, 5);
          flags(p, 112, 220, 2, 5);
          return p;
        });
        for (const x of [CX - 292, CX + 72]) sc.items.push({ c: bn, x, y: 22, z: 88 });
      }
    );

  /* ---------- the village hall ---------- */
  const hall = p => {
    p.rect(0, 0, AW, 60, '#efe3c6');
    p.rect(0, 38, AW, 24, '#7d9084');
    p.rect(0, 38, AW, 1, '#c4d6c4');
    p.rect(0, 36, AW, 2, '#fff6df');
    for (let x = 0; x < AW; x += 13) p.rect(x, 40, 1, 20, '#5b6b62', 0.5);
    p.rect(0, 60, AW, 3, '#5b4634');
    LL.planks(p, 0, 63, AW, AH - 63, ['#9a6f45', '#b98a55', '#d2a46c', '#e3bd88'], 0, 11);
    /* every village hall has a badminton court */ for (const y of [108, 230]) p.rect(60, y, 540, 2, '#c4453a', 0.45);
    for (const x of [60, 200, 460, 598]) p.rect(x, 108, 2, 250, '#c4453a', 0.45);
    p.rect(0, 160, AW, 2, '#4a90bd', 0.3);
  };
  const pane = () =>
    thing(46, 32, p => {
      p.rect(2, 2, 42, 28, '#fff6df');
      for (const x of [4, 24]) LL.Weather.hole(p, x, 4, 18, 24);
      p.rect(2, 28, 42, 2, '#d9c9ac');
    });
  const notice = () =>
    thing(38, 26, p => {
      p.rect(2, 2, 34, 22, WOOD[2]);
      p.rect(4, 4, 30, 18, '#d2a46c');
      [
        [6, 6, 9, 11, '#fffaf0'],
        [17, 5, 8, 9, '#ffe58a'],
        [26, 8, 7, 10, '#bfe6f7'],
        [17, 15, 8, 6, '#ffcbd8']
      ].forEach(([x, y, w, h, c]) => {
        p.rect(x, y, w, h, c);
        p.rect(x + 1, y + 3, w - 3, 1, '#8a7b63');
        p.rect(x + 1, y + 5, w - 4, 1, '#8a7b63');
        p.set(x + w / 2, y, '#ee4630');
      });
    });
  const urn = () =>
    thing(24, 34, p => {
      p.rect(5, 6, 14, 24, '#cbd2de');
      p.rect(5, 6, 4, 24, '#ffffff');
      p.rect(16, 6, 3, 24, '#8c93a5');
      p.oval(12, 6, 7, 2.4, '#8c93a5');
      p.rect(10, 2, 4, 3, '#47506a');
      p.rect(2, 23, 5, 2, '#47506a');
      p.rect(2, 25, 2, 3, '#47506a');
      p.rect(3, 30, 18, 2, '#47506a');
    });
  const sideTable = () =>
    thing(56, 30, p => {
      p.oval(28, 12, 25, 8, '#e3d6b6');
      p.oval(28, 10, 25, 8, '#fff6df');
      for (const [x, y] of [
        [16, 8],
        [38, 10],
        [27, 13]
      ]) {
        p.oval(x, y, 3.4, 2.4, '#ffffff');
        p.oval(x, y - 1, 2.4, 1.4, '#8a5a30');
      }
      p.rect(27, 18, 3, 9, WOOD[1]);
      p.oval(28, 27, 8, 2, WOOD[0]);
    });
  const chairs = () =>
    thing(22, 44, p => {
      for (let i = 0; i < 5; i++) {
        p.rect(3, 6 + i * 6, 16, 4, i % 2 ? '#c4453a' : '#a93325');
        p.rect(3, 6 + i * 6, 16, 1, '#e0705c');
      }
      for (const x of [4, 17]) p.rect(x, 8, 1, 34, '#8c93a5');
    });
  A.cake = () =>
    make(
      'cake',
      1,
      p => hall(p),
      (sc, put) => {
        /* four windows, each a small picture of its own that is painted again as the weather moves */
        const wins = [96, 222, 438, 564].map(x => {
          const c = document.createElement('canvas');
          c.width = 46;
          c.height = 32;
          put(c, x, 34, 1);
          return c;
        });
        let last = -1;
        const look = t => {
          if (last >= 0 && t - last < 0.1 && t >= last) return;
          last = t;
          wins.forEach((c, i) => {
            const x = c.getContext('2d');
            x.imageSmoothingEnabled = false;
            x.clearRect(0, 0, 46, 32);
            LL.Weather.view(x, 4, 4, 38, 24, t + i * 37);
            x.drawImage(spr('pane', pane), 0, 0);
          });
        };
        sc.live = (x, cx, cy, t) => look(t);
        put(spr('notice', notice), 160, 33, 1);
        put(spr('notice', notice), 502, 33, 1);
        sc.items.push({
          c: spr('hbunt', () => {
            const p = new Px(AW, 34);
            for (let i = 0; i < 4; i++) flags(p, i * 165, i * 165 + 165, 1, 4);
            return p;
          }),
          x: 0,
          y: 0,
          z: 2
        });
        put(spr('chairs', chairs), 26, 88, 88, 20);
        put(spr('chairs', chairs), 640, 86, 86, 20);
        put(spr('sidet', sideTable), 128, 104, 104, 30);
        put(spr('sidet', sideTable), 600, 104, 104, 30);
        put(
          spr('tabcake', () => table('cake')),
          CX,
          108,
          104,
          62
        );
        for (const [x, y] of [
          [172, 178],
          [330, 196],
          [488, 178]
        ])
          put(spr('sidet', sideTable), x, y, y, 30);
        sc.min = 640;
        put(spr('urn', urn), CX + 92, 98, 98, 16);
        sc.lamps.push([160, 40], [330, 40], [500, 40]);
      }
    );

  /* ---------- the music night ---------- */
  const back = p => {
    p.rect(0, 0, AW, AH, '#3a2a3c');
    LL.planks(p, 0, 92, AW, AH - 92, ['#5b3f34', '#6f4d3c', '#875f47', '#a3775a'], 0, 11);
    p.rect(0, 60, AW, 32, '#54414f');
    p.rect(0, 60, AW, 1, '#7a6070');
    /* the painted night at the back of the stage */ for (let y = 8; y < 64; y++)
      p.rect(172, y, 316, 1, ['#1c2450', '#232c60', '#2c3872', '#3a4a86', '#4a5f9a'][min(4, ((y - 8) / 12) | 0)]);
    for (let i = 0; i < 46; i++) p.set(178 + rnd(i, 1, 8) * 304, 10 + rnd(i, 2, 8) * 36, i % 5 ? '#c8d4f5' : '#ffffff');
    p.oval(434, 25, 10, 10, '#ffe9a0');
    p.oval(431, 23, 2, 2, '#f0cf73');
    p.oval(438, 28, 1.6, 1.6, '#f0cf73');
    p.soft(
      [
        [214, 66, 60, 14],
        [330, 70, 90, 16],
        [446, 67, 60, 14]
      ],
      ['#1b3a34', '#24503a', '#2f6a48', '#3a7a4b', '#4b9150'],
      { depth: 5 }
    );
    const c = '#e9e2ea';
    p.oval(366, 46, 13, 10, c);
    p.oval(376, 37, 8, 7, c);
    p.oval(371, 27, 3, 8, c);
    p.oval(380, 27, 3, 8, c);
    p.oval(354, 48, 4, 4, '#ffffff');
    p.set(379, 36, INK);
    LL.planks(p, 156, 63, 348, 26, ['#8b6248', '#a87a58', '#bd9069', '#d2a980'], 0, 9);
    p.rect(156, 88, 348, 14, '#6b3a2a');
    p.rect(156, 88, 348, 2, '#c98d5a');
    for (let x = 160; x < 500; x += 16) p.rect(x, 91, 1, 11, '#4b2820');
  };
  const curtain = side => {
    const p = new Px(56, 92);
    for (let x = 0; x < 48; x++) {
      const k = floor((sin(x / 2.6) + 1) * 1.5),
        c = ['#6b1d1b', '#97302a', '#c4453a', '#e0705c'][k];
      p.rect(side ? 8 + x : x, 0, 1, 88 - (side ? (x < 10 ? 0 : 0) : 0), c);
    }
    p.rect(side ? 8 : 0, 56, 48, 3, '#d5a946');
    p.rect(side ? 8 : 0, 86, 48, 2, '#d5a946');
    return p;
  };
  const pelmet = () => {
    const p = new Px(360, 22);
    for (let i = 0; i < 15; i++) {
      for (let j = 0; j < 14; j++) p.rect(i * 24, j, 24, 1, j < 3 ? '#e0705c' : '#a93325');
      p.oval(12 + i * 24, 14, 12, 6, '#97302a');
      p.oval(12 + i * 24, 13, 9, 4, '#c4453a');
      p.rect(i * 24, 0, 1, 16, '#6b1d1b');
    }
    p.rect(0, 0, 360, 1, '#ffb08a');
    return p;
  };
  const mic = () =>
    thing(12, 40, p => {
      p.rect(5, 8, 2, 28, '#8c93a5');
      p.oval(6, 6, 2.8, 3.4, '#47506a');
      p.set(5, 5, '#cbd2de');
      p.oval(6, 36, 4.4, 1.6, '#47506a');
    });
  const piano = () =>
    thing(52, 44, p => {
      p.rect(3, 6, 46, 34, '#5b3423');
      p.rect(3, 6, 46, 3, '#a3683f');
      p.rect(3, 9, 46, 10, '#6f4129');
      p.rect(3, 22, 46, 5, '#ffffff');
      for (let i = 0; i < 11; i++) p.rect(5 + i * 4, 22, 1, 5, '#8c93a5');
      for (let i = 0; i < 10; i++) if (i % 7 !== 2 && i % 7 !== 6) p.rect(7 + i * 4, 22, 2, 3, INK);
      p.rect(3, 27, 46, 2, '#3f2318');
      p.rect(20, 11, 12, 7, '#fffaf0');
      p.rect(22, 13, 8, 1, '#8a7b63');
      p.rect(22, 15, 6, 1, '#8a7b63');
    });
  const guitar = () =>
    thing(24, 18, p => {
      p.oval(8, 11, 6, 5, '#c98148');
      p.oval(13, 9, 4.4, 4, '#c98148');
      p.oval(9, 10, 2, 2, '#3f2318');
      p.line(12, 8, 21, 3, '#6b3a1e');
      p.line(12, 9, 21, 4, '#8a5a30');
      p.rect(20, 1, 3, 4, '#6b3a1e');
    });
  LL.T.guitar = guitar;
  const tamb = () =>
    thing(14, 14, p => {
      p.oval(7, 7, 5, 5, '#d5a946');
      p.oval(7, 7, 3.4, 3.4, '#fff6df');
      for (const [x, y] of [
        [2, 7],
        [11, 7],
        [7, 2],
        [7, 11]
      ])
        p.rect(x, y, 2, 2, '#eef2f7');
    });
  const chair = () =>
    thing(30, 26, p => {
      p.rect(3, 3, 24, 15, '#a93325');
      p.rect(3, 3, 24, 2, '#e0705c');
      p.rect(3, 16, 24, 2, '#6b1d1b');
      p.rect(5, 18, 2, 6, '#8c93a5');
      p.rect(23, 18, 2, 6, '#8c93a5');
    });
  /* what the bandstand borrows (band.js) */
  A.bits = { bale, hamper, mic, guitar, tamb };
  A.night = () =>
    make('night', 1, back, (sc, put) => {
      sc.items.push(
        { c: spr('curl', () => curtain(0)), x: 152, y: 2, z: 90 },
        { c: spr('curr', () => curtain(1)), x: 452, y: 2, z: 90 },
        { c: spr('pel', pelmet), x: 150, y: 0, z: 91 }
      );
      put(spr('mic', mic), 336, 85, 85);
      put(spr('piano', piano), 422, 82, 81, 40);
      const n = min(26, (10 + W.g.S / 18) | 0);
      sc.seats = [];
      for (let i = 0; i < 36; i++) {
        const r = (i / 12) | 0,
          c = i % 12,
          x = 66 + c * 48 + (r % 2) * 20,
          y = 132 + r * 46;
        put(spr('chair', chair), x, y + 6, y + 4, 14);
        sc.seats.push([x, y, rnd(i, W.g.day, 3)]);
      }
      sc.seats = sc.seats
        .map((s, i) => [...s, i])
        .sort((a, b) => a[2] - (a[3] < 12 ? 0.45 : 0) - b[2] + (b[3] < 12 ? 0.45 : 0))
        .slice(0, n);
      sc.dim = 0.52;
      sc.live = (x, cx, cy, t) => {
        /* fairy lights along the stage, and a spotlight */ for (let i = 0; i < 29; i++) {
          const on = floor(t * 1.6 + i) % 3;
          x.fillStyle = on ? ['#ffd98a', '#ffb08a', '#bfe6f7', '#d8ec8d'][i % 4] : '#7a6070';
          x.fillRect(round(162 + i * 12 - cx), round(97 - cy + (i % 2)), 2, 2);
        }
      };
      sc.lamps.push([336, 40], [250, 50], [420, 50]);
    });

  /* ---------- who is there ---------- */
  const folk = () => M.famLook((random() * 26) | 0),
    bag = () =>
      spr('bagc', () =>
        thing(12, 14, p => {
          p.rect(1, 4, 10, 9, '#ee4630');
          p.rect(1, 4, 10, 1, '#ff8a6e');
          p.rect(3, 1, 1, 4, '#fff6df');
          p.rect(8, 1, 1, 4, '#fff6df');
          p.oval(6, 9, 2, 1.6, '#fff6df');
        })
      );
  const QX = i => (i ? 398 + i * 27 : 372),
    QY = i => (i ? 112 + (i % 2) * 2 : 117);
  let line = [],
    kind = null,
    was = null;
  const stand = (k, look, x, y, dir, act = '') => {
    const n = W.person(k, look, x, y, kind);
    n.ghost = 1;
    n.dir = dir;
    n.act = act;
    n.sp = 78;
    return n;
  };
  /* set the place up. cs: the people who will come to the table, in order */
  A.open = (k, cs = []) => {
    kind = k;
    was = null;
    W.npcs = W.npcs.filter(n => n.where !== k);
    const g = W.g,
      P = W.player;
    W.go(k, k === 'night' ? 196 : 290, k === 'night' ? 100 : 92);
    P.dir = k === 'night' ? 'r' : 'd';
    P.act = '';
    P.carry = null;
    line = [];
    W.focus = { x: CX, y: 0 };
    W.snap();
    if (k === 'night') {
      const h = g.help.map(x => x.k),
        cast = ['sam', 'keith', 'femi', 'tess', 'dave', 'ash'].filter(x => h.includes(x)),
        at = (i, d) => D.PEOPLE[cast[i] || d];
      const a = stand('m1', at(0, 'sam'), 264, 82, 'd', ''),
        b = stand('m2', at(2, 'femi'), 337, 82, 'd'),
        c = stand('m3', at(1, 'keith'), 296, 80, 'd', 'wave'),
        d = stand('m4', D.PEOPLE.brenda, 402, 88, 'r', 'tend');
      a.held = spr('guitar', guitar);
      b.sings = 1;
      c.held2 = spr('tamb', tamb);
      void d;
      for (const [x, y, , i] of W.scene.seats) {
        const n = stand('a' + i, folk(), x, y, 'u', 'sit');
        n.fan = 1;
      }
      return;
    }
    if (k === 'cake') stand('m1', D.PEOPLE.brenda, 330, 90, 'd');
    else {
      const h = g.help.find(x => x.duty !== 'off' && x.k !== 'pemberton');
      if (h) stand('m1', D.PEOPLE[h.k], 330, 90, 'd');
    }
    cs.forEach((c, i) => {
      const n = stand('c' + i, M.famLook(c.face), i ? QX(i) : 420, QY(i), i ? 'l' : 'l');
      if (!i) step(n, 0);
      line.push(n);
    });
    /* other people, looking round */ if (k === 'boot')
      for (let i = 0; i < 5; i++) {
        const n = stand('w' + i, folk(), [70, 150, 210, 570, 625][i], 98 + (i % 3) * 3, i % 2 ? 'u' : 'r');
        n.brain = roam;
        n.wait = random() * 4;
        n.sp = 34;
      }
    else
      for (const [i, x, d, y] of [
        [0, 96, 'r', 108],
        [1, 160, 'l', 108],
        [2, 568, 'r', 108],
        [3, 632, 'l', 108],
        [4, 140, 'r', 182],
        [5, 204, 'l', 182],
        [6, 298, 'r', 200],
        [7, 456, 'r', 182],
        [8, 520, 'l', 182]
      ]) {
        stand('w' + i, folk(), x, y, d, 'sit');
      }
    if (k === 'boot') {
      const warm = /spring|summer/.test(W.scene.se);
      for (const [i, x, y, d, a] of [
        [5, 104, 208, 'u', ''],
        [6, 134, 211, 'u', ''],
        [7, warm ? 496 : 478, warm ? 200 : 189, 'r', 'sit'],
        [8, warm ? 542 : 550, warm ? 202 : 201, 'l', 'sit'],
        [9, 262, 226, 'u', ''],
        [10, 402, 232, 'u', '']
      ])
        stand('w' + i, folk(), x, y, d, a);
      for (const i of [11, 12, 13]) {
        const n = stand('w' + i, folk(), [236, 318, 452][i - 11], 150 + (i % 3) * 6, 'l');
        n.brain = stroll;
        n.wait = random() * 3;
        n.sp = 30;
      }
    }
  };
  const stroll = (n, dt) => {
    n.wait -= dt;
    if (n.wait > 0) return;
    n.wait = 6 + random() * 7;
    n.path = [[70 + random() * 500, 146 + random() * 18]];
    n.then = () => {
      n.dir = random() < 0.5 ? 'd' : 'u';
    };
  };
  const roam = (n, dt) => {
    n.wait -= dt;
    if (n.wait > 0) return;
    n.wait = 3 + random() * 6;
    const x = n.x < CX ? 20 + random() * 200 : 556 + random() * 90;
    n.path = [[x, 96 + random() * 8]];
    n.then = () => {
      n.dir = random() < 0.6 ? 'u' : 'd';
    };
  };
  const step = (n, i) => {
    n.path = [[QX(i), QY(i)]];
    n.then = () => {
      n.dir = i ? 'l' : 'u';
    };
  };
  /* what the person at the front does next: goes off with a bag, or without one */
  A.served = got => {
    if (kind === 'night') {
      for (const n of W.npcs)
        if (n.fan && random() < (got ? 0.7 : 0.06)) {
          n.act = 'wave';
          setTimeout(
            () => {
              n.act = 'sit';
            },
            900 + random() * 700
          );
        }
      if (got) for (let i = 0; i < 3; i++) W.sparks(260 + random() * 150, 50 + random() * 20, 6);
      return;
    }
    const n = line[0];
    if (!n) return;
    was = n;
    n.dir = 'l';
    if (got) {
      n.carry = bag();
      W.sparks(n.x, n.y - 46, 5);
    }
    n.sp = got ? 74 : 60;
  };
  A.next = () => {
    if (kind === 'night') return;
    const n = line.shift();
    if (n) {
      n.path = [[-30, 118 + random() * 6]];
      n.then = () => W.gone(n.name);
    }
    line.forEach((q, i) => step(q, i));
  };
  A.shut = () => {
    W.focus = null;
    W.npcs = W.npcs.filter(n => n.where !== kind);
    kind = null;
  };
  /* things held by the people on the stage, and singing */
  W.extraHeld = n => (n.held ? [n.held, 2, -21] : n.held2 ? [n.held2, 10, -42] : null);

  /* ---------- the road: to the vet and back ---------- */
  const strip = (k, h, fn) =>
    spr('rd' + k, () => {
      const p = new Px(AW, h);
      fn(p);
      return p;
    });
  const bus = () =>
    thing(104, 56, p => {
      p.rect(3, 6, 98, 40, '#c4453a');
      p.rect(4, 4, 96, 3, '#e0705c');
      p.rect(3, 34, 98, 4, '#fff6df');
      p.rect(3, 44, 98, 3, '#97302a');
      for (let i = 0; i < 6; i++) {
        p.rect(8 + i * 13, 11, 11, 13, '#33506e');
        p.rect(8 + i * 13, 11, 11, 4, '#8fc3dc');
      }
      p.rect(86, 11, 13, 17, '#33506e');
      p.rect(86, 11, 13, 5, '#8fc3dc');
      p.rect(74, 27, 10, 19, '#e0705c');
      p.rect(76, 29, 6, 15, '#33506e');
      p.rect(98, 38, 4, 4, '#ffe58a');
      p.oval(33, 18, 3.4, 3.4, '#a9a3a8');
      p.rect(31, 11, 1, 6, '#a9a3a8');
      p.rect(34, 11, 1, 6, '#a9a3a8');
      p.set(33, 18, INK);
    });
  const wheel = f => {
    const p = new Px(18, 18);
    p.oval(9, 9, 8, 8, INK);
    p.oval(9, 9, 6.6, 6.6, '#33303c');
    p.oval(9, 9, 3.6, 3.6, '#8c93a5');
    p.rect(f % 2 ? 8 : 5, f % 2 ? 5 : 8, f % 2 ? 2 : 8, f % 2 ? 8 : 2, '#eef2f7');
    return p;
  };
  /* the sky for a drive, with a few clouds in it */
  const skyFor = (w, h, se, k) =>
    once('day' + w + 'x' + h + se + k, () => {
      const p = new Px(w, h),
        c =
          k === 'rain'
            ? ['#8e9fb5', '#9fb0c4', '#b0bfcf', '#c0ccd9', '#cfd8e2']
            : k === 'cloud' || k === 'snow'
              ? ['#a3b4c4', '#b2c1cf', '#c2ced9', '#d1dae2', '#dfe5ea']
              : se === 'winter'
                ? ['#a9bfdc', '#bccde4', '#cfdcec', '#dfe8f1', '#edf2f6']
                : ['#5fb8e8', '#7cc6ee', '#9ad5f3', '#bce4f7', '#dcf1fa'],
        hy = h * 0.62;
      for (let y = 0; y < h; y++) dither(p, w, y, c, (y / hy) * 4);
      return p;
    });
  const cloud = i =>
    spr('cl' + i, () => {
      const p = new Px(90, 30);
      for (const [x, y, a, b] of [
        [22, 21, 18, 7],
        [44, 14, 19, 12],
        [64, 20, 20, 8]
      ])
        p.oval(x, y + 2, a, b, '#dbe8f2');
      for (const [x, y, a, b] of [
        [22, 20, 18, 7],
        [44, 13, 19, 11],
        [64, 19, 20, 7]
      ])
        p.oval(x + i * 2, y, a - i, b - (i % 2) * 2, '#ffffff');
      return p;
    });
  const road = (own, home) => {
    const se = SE[S.season(W.g.day)],
      G = LL.SEASON[se].g,
      snow = se === 'winter',
      k = S.weather(W.g).k,
      wet = k === 'rain';
    let t0 = null;
    return {
      id: 'road',
      away: 1,
      w: AW,
      h: AH,
      se,
      screen(x, w, h, t) {
        if (t0 === null) t0 = t;
        const T0 = t - t0,
          q = (home ? -1 : 1) * T0 * 150,
          Y = h - 82,
          amb = W.ambient(W.min).map(v => max(0.5, v)),
          lay = (c, y, k) => {
            const X = (((-q * k) % AW) + AW) % AW;
            for (let a = -1; a < 2; a++) x.drawImage(c, round(X + a * AW), y);
          };
        x.drawImage(skyFor(w, h, se, ['rain', 'cloud', 'snow'].includes(k) ? k : ''), 0, 0);
        if (!wet)
          for (let i = 0; i < (k === 'cloud' ? 11 : 5); i++) {
            const X = ((((rnd(i, 1, 60) * 900 - q * 0.05 - T0 * 3) % (w + 120)) + w + 120) % (w + 120)) - 100;
            x.drawImage(
              cloud(i % 3).canvas ? cloud(i % 3).canvas() : cloud(i % 3),
              round(X),
              round(h * 0.06 + rnd(i, 2, 60) * h * 0.2)
            );
          }
        lay(
          strip('far' + se, 70, p => {
            for (let X = 0; X < AW; X++) {
              const H = 34 + sin((X / AW) * 6.283 * 2) * 15 + sin((X / AW) * 6.283 * 5 + 1) * 7;
              p.rect(X, 70 - H, 1, H, snow ? '#d3deea' : '#7fae9a');
              p.rect(X, 70 - H, 1, 2, snow ? '#ffffff' : '#94c0a8');
            }
          }),
          Y - 104,
          0.12
        );
        lay(
          strip('mid' + se, 84, p => {
            for (let X = 0; X < AW; X++) {
              const H = 38 + sin((X / AW) * 6.283 * 3 + 2) * 13 + sin((X / AW) * 6.283 * 7) * 4;
              p.rect(X, 84 - H, 1, H, G[1]);
              p.rect(X, 84 - H, 1, 2, G[3]);
              if (X % 88 < 1)
                for (let j = 0; j < H - 4; j++) p.rect(X + j * 0.3, 84 - H + 2 + j, 2, 1, snow ? '#9aa3b8' : '#8f8a8c');
            }
            for (let i = 0; i < 22; i++) {
              const X = rnd(i, 3, 70) * AW,
                H = 38 + sin((X / AW) * 6.283 * 3 + 2) * 13 + sin((X / AW) * 6.283 * 7) * 4,
                Yy = 84 - H * (0.35 + rnd(i, 4, 70) * 0.5);
              p.oval(X, Yy, 3, 2, '#fff6df');
              p.rect(X + 2, Yy - 2, 2, 2, '#3b3547');
            }
          }),
          Y - 84,
          0.34
        );
        lay(
          strip('trees' + se, 74, p => {
            for (let i = 0; i < 7; i++) {
              const t = LL.tree(se, (i % 5) + 3, 15 + (i % 3) * 3),
                X = round(20 + i * 94 + rnd(i, 1, 75) * 34);
              p.blit(t, X, 74 - t.h + 3);
            }
          }),
          Y - 88,
          0.6
        );
        lay(
          strip('wall' + se, 22, p => {
            p.rect(0, 5, AW, 17, '#6e6a75');
            for (let i = 0; i < 260; i++) {
              const X = rnd(i, 5, 71) * AW,
                Yy = 5 + rnd(i, 6, 71) * 14;
              p.oval(X, Yy, 4 + rnd(i, 7, 71) * 3, 2.4, i % 3 ? '#8f8a8c' : '#afa8a0');
              p.rect(X - 3, Yy + 2, 7, 1, '#54505c');
            }
            for (let X = 0; X < AW; X += 7) p.rect(X, 2 + rnd(X, 1, 71) * 2, 5, 5, snow ? '#ffffff' : '#a39d98');
          }),
          Y - 20,
          0.8
        );
        x.fillStyle = snow ? '#b3b8c8' : '#6e6a75';
        x.fillRect(0, Y + 2, w, 34);
        x.fillStyle = snow ? '#cfd4de' : '#827e88';
        x.fillRect(0, Y + 2, w, 2);
        x.fillStyle = '#fff6df';
        const D0 = ((-q % 56) + 56) % 56;
        for (let X = -56; X < w + 56; X += 56) x.fillRect(round(X + D0), Y + 18, 26, 2);
        x.fillStyle = G[1];
        x.fillRect(0, Y + 36, w, h);
        lay(
          strip('tuft' + se, 26, p => {
            for (let i = 0; i < 200; i++) {
              const X = rnd(i, 8, 72) * AW,
                H = 3 + rnd(i, 9, 72) * 8;
              p.line(X, 25, X + ((i % 3) - 1) * 2, 25 - H, G[i % 2 ? 2 : 3]);
            }
            if (!snow)
              for (let i = 0; i < 26; i++)
                p.oval(rnd(i, 1, 73) * AW, 14 + rnd(i, 2, 73) * 6, 1.6, 1.6, ['#ffffff', '#ffd400', '#ff8fb0'][i % 3]);
          }),
          Y + 28,
          1.3
        );
        x.fillStyle = 'rgba(23,19,29,.3)';
        x.fillRect(round(w / 2 - 46 + sin(T0 * 1.4) * 8), Y + 24, 96, 4);
        const c = own ? spr('vanrd', () => LL.van()) : spr('bus', bus),
          bob = round(sin(T0 * 22) * 0.6 + sin(T0 * 7) * 0.8),
          vx = round(w / 2 - c.width / 2 + sin(T0 * 1.4) * 8),
          vy = Y + 26 - c.height + bob;
        x.save();
        if (home) {
          x.translate(w, 0);
          x.scale(-1, 1);
        }
        x.drawImage(c, vx, vy);
        const wh = spr('whl' + (floor(T0 * 14) % 2), () => wheel(floor(T0 * 14) % 2));
        for (const X of own ? [8, 62] : [13, 77]) x.drawImage(wh, vx + X, vy - bob + (own ? 33 : 37));
        x.restore();
        if (wet || k === 'snow') {
          x.fillStyle = wet ? 'rgba(220,235,250,.6)' : '#ffffff';
          for (let i = 0; i < 90; i++) {
            const X = ((rnd(i, 1, 74) * (w + 60) - T0 * 60 * (home ? -1 : 1) + 6000) % (w + 60)) - 30,
              Yy = (rnd(i, 2, 74) * h + T0 * (wet ? 320 : 50)) % h;
            x.fillRect(round(X), round(Yy), wet ? 1 : 2, wet ? 6 : 2);
          }
        }
        if (amb.some(v => v < 0.98)) {
          x.globalCompositeOperation = 'multiply';
          x.fillStyle = `rgb(${amb.map(v => round(min(1, v) * 255))})`;
          x.fillRect(0, 0, w, h);
          x.globalCompositeOperation = 'source-over';
        }
      }
    };
  };
  /* the neutering morning: a table by the gate, the vet and a helper, and a row of carriers under a blanket each */
  const vetTable = () =>
    thing(74, 44, p => {
      p.rect(3, 14, 68, 6, '#ffffff');
      p.rect(3, 14, 68, 1, '#eef2f7');
      p.rect(3, 19, 68, 2, '#bcc4d2');
      p.rect(3, 21, 68, 14, '#8fd6f5');
      p.rect(3, 21, 68, 2, '#4a90bd');
      for (let i = 0; i < 9; i++) p.rect(7 + i * 8, 23, 1, 12, '#6fbfe4');
      p.rect(6, 35, 3, 7, '#8c93a5');
      p.rect(65, 35, 3, 7, '#8c93a5');
      p.rect(9, 6, 15, 9, '#ee4630');
      p.rect(9, 6, 15, 1, '#ff8a6e');
      p.rect(15, 8, 3, 6, '#ffffff');
      p.rect(13, 9, 7, 3, '#ffffff');
      p.rect(13, 4, 7, 2, '#97302a');
      p.oval(38, 13, 8, 3, '#fff6df');
      p.oval(38, 11, 8, 3, '#e3d6b6');
      p.rect(53, 7, 11, 8, '#fffaf0');
      p.rect(55, 9, 7, 1, '#8a7b63');
      p.rect(55, 11, 5, 1, '#8a7b63');
      p.rect(56, 5, 5, 3, '#8c93a5');
    });
  const kept = i =>
    thing(34, 30, p => {
      p.rect(4, 9, 26, 18, '#8c93a5');
      p.rect(4, 9, 26, 2, '#cbd2de');
      p.rect(4, 25, 26, 2, '#5a6072');
      p.rect(13, 5, 8, 4, '#5a6072');
      p.rect(15, 6, 4, 3, INK, 0);
      p.rect(3, 7, 28, 10, ['#a14b6f', '#4a90bd', '#6cb36a'][i % 3]);
      p.rect(3, 7, 28, 2, ['#d58bb0', '#8fd6f5', '#a9d68a'][i % 3]);
      for (let x = 5; x < 30; x += 5) p.rect(x, 9, 2, 8, '#ffffff', 0.25);
      p.rect(20, 18, 8, 7, '#1b1420');
      for (let x = 21; x < 28; x += 2) p.rect(x, 18, 1, 7, '#cbd2de');
      p.rect(6, 19, 11, 6, '#fff6df');
      p.rect(8, 21, 7, 1, '#8a7b63');
    });
  A.morn = on => {
    const P = W.player;
    W.extra = W.extra.filter(e => e.k !== 'morn');
    for (const id of ['mv', 'mh']) W.gone(id);
    W.focus = null;
    if (!on) {
      W.refresh();
      W.go('yard', 100, 232);
      P.dir = 'r';
      return;
    }
    W.go('yard', 112, 208);
    P.dir = 'r';
    const put = (c, x, y, z = y) => W.extra.push({ k: 'morn', scene: 'yard', c, x, y, z });
    put(spr('vtab', vetTable), 170, 228, 226);
    for (let i = 0; i < 6; i++)
      put(
        spr('kept' + (i % 3), () => kept(i)),
        236 + i * 33,
        226 + (i % 2) * 3
      );
    const v = W.person('mv', D.PEOPLE.vet, 158, 206, 'yard');
    v.ghost = 1;
    v.dir = 'd';
    v.act = 'tend';
    const h = W.g.help.find(x => x.duty !== 'off' && x.k !== 'pemberton'),
      n = W.person('mh', D.PEOPLE[h ? h.k : 'brenda'], 200, 208, 'yard');
    n.ghost = 1;
    n.dir = 'r';
    W.focus = { x: 230, y: 172 + W.view.h / 2 };
    W.snap();
  };
  /* a short drive. home: 1 on the way back. A tap cuts it short */
  A.drive = async (own, home, ms = 1500) => {
    if (W.calm || UI.set.calm) return UI.wait(300);
    W.scene = road(own, home);
    W.nobody = 1;
    let tap = 0;
    const f = () => {
      tap = 1;
    };
    addEventListener('pointerdown', f);
    await M.fade(0);
    const t = performance.now();
    while (!tap && performance.now() - t < ms / (UI.quick || 1)) await new Promise(r => requestAnimationFrame(r));
    removeEventListener('pointerdown', f);
    await M.fade(1);
    W.nobody = 0;
  };
  /* out and back again, with whatever happens in between. The player ends up where they were */
  A.trip = async (own, act, o = {}) => {
    const P = W.player,
      at = [W.scene.id, P.x, P.y, P.dir];
    M.cut = 1;
    await M.fade(1);
    LL.Audio.play('door');
    await A.drive(own, 0, o.ms);
    if (o.stop) await M.safe(o.stop);
    const r = act();
    W.min = W.g.min;
    if (o.back) await A.drive(own, 1, o.ms);
    if (o.to) W.go(...o.to);
    else W.go(at[0], at[1], at[2]);
    P.dir = o.to ? 'r' : at[3];
    await M.fade(0);
    M.cut = 0;
    return r;
  };

  /* ---------- the yard asleep: behind the page at the end of the day ---------- */
  let skyC = null,
    skyK = '';
  const once = (k, f) => {
    if (skyK !== k) {
      skyK = k;
      skyC = f().canvas();
    }
    return skyC;
  };
  /* shut: the rescue's closed, so there's nobody at the window and no light on */
  A.sleep = shut => {
    const g = W.g,
      se = SE[S.season(g.day)],
      snow = se === 'winter',
      k = S.weather(g).k,
      dull = k === 'rain' ? 2 : k === 'cloud' || k === 'snow' ? 1 : 0,
      ph = g.day % 28;
    W.scene = {
      id: 'sleep',
      away: 1,
      w: AW,
      h: AH,
      se,
      screen(x, w, h, t) {
        x.drawImage(
          once(w + 'x' + h + se + k + g.day + (shut ? 'x' : ''), () => {
            const p = new Px(w, h),
              c = dull
                ? ['#1a1e33', '#22273f', '#2d334d', '#3b425c', '#4b526b']
                : snow
                  ? ['#141a3a', '#1c2550', '#283463', '#394a7a', '#536691']
                  : ['#15173a', '#1d2150', '#2a2f64', '#3d3f76', '#5b5288'],
              hy = round(h * 0.8);
            for (let y = 0; y < h; y++) dither(p, w, y, c, (y / hy) * 4.6);
            const mx = round(w * 0.07) + 4,
              my = round(h * 0.1) + 6;
            if (dull < 2) {
              p.oval(mx, my, 15, 15, '#ffe9a0', 0.1);
              p.oval(mx, my, 10, 10, '#ffe9a0');
              p.oval(mx - 3, my - 2, 2, 2, '#f0cf73');
              p.oval(mx + 3, my + 3, 1.6, 1.6, '#f0cf73');
              if (ph > 4 && ph < 24) {
                /* a full enough moon */
              } else p.oval(mx + 5, my - 2, 9, 9, c[0]);
            }
            if (dull)
              for (let i = 0; i < 16; i++)
                p.oval(
                  rnd(i, 1, 93) * w,
                  h * (0.02 + rnd(i, 2, 93) * 0.36),
                  38 + rnd(i, 3, 93) * 46,
                  7 + rnd(i, 4, 93) * 9,
                  i % 3 ? '#363d58' : '#454c68',
                  0.55
                );
            const hill = (b, a, f, q, col, top) => {
              for (let X = 0; X < w; X++) {
                const H = b + sin(X * f + q) * a + sin(X * f * 2.7 + q) * a * 0.3;
                p.rect(X, h - H, 1, H, col);
                p.rect(X, h - H, 1, 1, top);
              }
            };
            hill(h * 0.24, 9, 0.014, 1, snow ? '#4a5a86' : '#26305a', snow ? '#8fa2c8' : '#34406e');
            hill(h * 0.16, 6, 0.02, 4, snow ? '#6f80aa' : '#1c2a3c', snow ? '#b9c8e0' : '#2c4050');
            hill(h * 0.085, 2, 0.03, 2, snow ? '#9fb0cc' : '#16252c', snow ? '#d3deea' : '#24403c');
            /* the shed with a light on, and somebody at the window */ const sx = w - 38,
              sy = h - round(h * 0.1);
            p.rect(sx - 2, sy - 44, 56, 46, '#120f1c');
            for (let j = 0; j < 12; j++)
              p.rect(sx - 6 + j * 0.4, sy - 45 - j, 64 - j * 0.8, 1, snow ? '#c6d3e6' : '#1a1626');
            p.rect(sx + 6, sy - 34, 22, 18, shut ? '#26304d' : '#ffd98a');
            p.rect(sx + 6, sy - 34, 22, 3, shut ? '#34406a' : '#ffeebc');
            if (!shut) {
              p.oval(sx + 17, sy - 20, 6, 5, '#2b2233');
              p.oval(sx + 17, sy - 25, 4.4, 4, '#2b2233');
              p.oval(sx + 12, sy - 23, 1.8, 5, '#2b2233');
              p.oval(sx + 22, sy - 23, 1.8, 5, '#2b2233');
            }
            p.rect(sx + 16, sy - 34, 1, 18, '#3a2e44', 0.5);
            p.rect(sx + 4, sy - 15, 26, 2, '#3a2e44');
            if (!shut) for (let i = 0; i < 5; i++) p.oval(sx + 17, sy + 2, 22 - i * 4, 3, '#ffd98a', 0.06);
            /* pens, and a tree */ for (let i = 0; i < 2 + min(3, (g.pens.length / 2) | 0); i++) {
              const X = round(w * 0.03) + i * 34,
                Yy = h - round(h * 0.055) - (i % 2) * 2;
              p.rect(X, Yy - 14, 28, 1, '#0f1720');
              p.rect(X, Yy - 1, 28, 1, '#0f1720');
              for (let k = 0; k <= 28; k += 4) p.rect(X + k, Yy - 14, 1, 14, '#0f1720', k % 28 ? 0.55 : 1);
            }
            return p;
          }),
          0,
          0,
          w,
          h
        );
        for (let i = 0; i < (dull > 1 ? 0 : dull ? 12 : 64); i++) {
          const b = (sin(t * (0.6 + rnd(i, 3, 90)) + i * 2) + 1) / 2;
          if (b < 0.22) continue;
          x.globalAlpha = 0.35 + b * 0.65;
          x.fillStyle = i % 6 ? '#dbe4ff' : '#ffffff';
          const X = round(rnd(i, 1, 90) * w),
            Yy = round(rnd(i, 2, 90) * h * 0.62);
          x.fillRect(X, Yy, 1, 1);
          if (i % 11 === 0 && b > 0.8) {
            x.fillRect(X - 1, Yy, 3, 1);
            x.fillRect(X, Yy - 1, 1, 3);
          }
        }
        x.globalAlpha = 1;
        if (dull && k !== 'cloud') LL.Weather.fall(x, 0, 0, w, h, t, { k, most: k === 'rain' ? 130 : 80 });
        else if (se === 'summer' && !dull)
          for (let i = 0; i < 9; i++) {
            const q = sin(t * 1.7 + i * 3);
            if (q > 0.3) {
              x.fillStyle = '#e8ff8a';
              x.fillRect(
                round(w * (0.04 + rnd(i, 6, 92) * 0.92) + sin(t * 0.4 + i) * 12),
                round(h * (0.82 + rnd(i, 7, 92) * 0.13) + sin(t * 0.6 + i * 2) * 5),
                1,
                1
              );
            }
          }
      }
    };
  };
  /* ---------- the rescue from the hill: sunrise at the start of a chapter, sunset at the end of the story ---------- */
  const shots = new Map(),
    keepC = (k, f) => {
      if (!shots.has(k)) {
        if (shots.size > 7) shots.clear();
        shots.set(k, f().canvas());
      }
      return shots.get(k);
    };
  const big = (t, s, c, hi) => {
    const n = LL.width(t) + 2,
      q = new Px(n, 13);
    LL.text(q, t, 1, 3, c);
    const p = new Px(n * s + 6, 13 * s + 6);
    for (let y = 0; y < 13; y++)
      for (let x = 0; x < n; x++)
        if (q.on(x, y)) {
          p.rect(3 + x * s, 3 + y * s, s, s, c);
          if (!q.on(x, y - 1)) p.rect(3 + x * s, 3 + y * s, s, 1, hi);
        }
    p.outline(INK);
    return p;
  };
  const LIGHT = {
    dawn: {
      sky: ['#4f6cab', '#8b86bd', '#d79bb0', '#f7c096', '#ffe7b0'],
      sun: '#fff1b8',
      glow: '#ffd98a',
      far: ['#8f8fbe', '#7382b0'],
      cloud: ['#ffd9c2', '#e9a9b4']
    },
    dusk: {
      sky: ['#2b2a5e', '#5b3f7a', '#a9507a', '#ee7f5f', '#ffc46b'],
      sun: '#ffdf8a',
      glow: '#ff9a5a',
      far: ['#6a4a7e', '#513a6c'],
      cloud: ['#ff9f7a', '#a9507a']
    }
  };
  const sky = (w, h, k) => {
    const p = new Px(w, h),
      hy = h * 0.66;
    for (let y = 0; y < h; y++) dither(p, w, y, LIGHT[k].sky, (y / hy) * 4);
    return p;
  };
  /* a tiny rescue, with everything you have built so far */
  const village = (p, w, h, se, n, k) => {
    const snow = se === 'winter',
      G = LL.SEASON[se].g,
      L = LIGHT[k],
      dk = k === 'dusk',
      y0 = round(h * 0.7),
      box = (x, y, a, b, c, hi) => {
        p.rect(x, y, a, b, c);
        if (hi) p.rect(x, y, a, 1, hi);
      },
      roof = (x, y, a, b, c, hi) => {
        for (let j = 0; j < b; j++)
          p.rect(x - 2 + round(j * 0.5), y - 1 - j, a + 4 - round(j), 1, snow ? '#e8eff5' : j === b - 1 ? hi : c);
      },
      win = (x, y) => p.rect(x, y, 3, 3, dk ? '#ffd98a' : '#bfe6f7');
    const hill = (b, a, f, q, col, top) => {
      for (let X = 0; X < w; X++) {
        const H = round(b + sin(X * f + q) * a + sin(X * f * 2.7 + q) * a * 0.3);
        p.rect(X, h - H, 1, H, col);
        p.rect(X, h - H, 1, 2, top);
      }
    };
    hill(h * 0.4, 11, 0.012, 1, L.far[1], L.far[0]);
    hill(
      h * 0.345,
      7,
      0.019,
      3.4,
      snow ? '#a9b9d4' : dk ? '#4a5a52' : '#6f9a72',
      snow ? '#d9e3ef' : dk ? '#6b7a58' : '#a5c284'
    );
    /* the village: a church, some roofs, and smoke */ const vx = round(w * 0.1);
    for (const [x, a, b, c] of [
      [0, 14, 9, '#b98a7a'],
      [17, 11, 8, '#cbb39a'],
      [52, 13, 9, '#a87a70'],
      [68, 10, 8, '#d2bfa0'],
      [82, 14, 9, '#b98a7a']
    ]) {
      const y = h - round(h * 0.34) + (x % 3);
      box(vx + x, y - b, a, b, dk ? '#7a5a68' : c);
      roof(vx + x, y - b, a, 6, dk ? '#4b3550' : '#8a4b44', '#a86a5c');
      win(vx + x + 3, y - 6);
      if (a > 12) win(vx + x + 8, y - 6);
    }
    {
      const x = vx + 33,
        y = h - round(h * 0.34);
      box(x, y - 24, 9, 24, dk ? '#6e6078' : '#b3aca6');
      for (let j = 0; j < 12; j++) p.rect(x + j * 0.38, y - 25 - j, 9 - j * 0.75, 1, snow ? '#e8eff5' : '#5a6072');
      p.rect(x + 3, y - 19, 3, 5, dk ? '#ffd98a' : '#6fa9cc');
    }
    for (let X = 0; X < w; X++) {
      const H = round(h * 0.27 + sin(X * 0.008 + 2) * 7);
      for (let j = 0; j < H; j++)
        p.set(
          X,
          h - H + j,
          snow ? (rnd(X >> 1, j, 4) > 0.93 ? '#cdd8e8' : '#e6edf5') : G[j < 2 ? 3 : rnd(X >> 1, j, 4) > 0.84 ? 2 : 1]
        );
    }
    const X0 = round(w * 0.5),
      at = x => h - round(h * 0.27 + sin(x * 0.008 + 2) * 7),
      pen = (x, d, sail) => {
        const y = at(x) + d;
        p.rect(x, y - 11, 24, 11, snow ? '#d5deea' : G[2], 0.9);
        box(x + 2, y - 9, 8, 8, '#8a5a30', '#c2935f');
        p.rect(x + 3, y - 10, 7, 2, snow ? '#ffffff' : '#4b7a5a');
        for (let i = 0; i <= 24; i += 6) p.rect(x + i, y - 12, 1, 13, '#6b4423');
        p.rect(x, y - 12, 25, 1, '#a3683f');
        p.rect(x, y, 25, 1, '#6b4423');
        if (sail)
          for (let i = 0; i < 24; i++)
            p.rect(x + i, y - 17 + (i % 12 < 6 ? ((i % 6) / 3) | 0 : 1), 1, 3, i % 6 < 3 ? '#ffffff' : '#8fd6f5');
        p.rect(x + 15, y - 4, 4, 3, ['#ffffff', '#c98d3e', '#8c93a5'][x % 3]);
        p.rect(x + 18, y - 5, 2, 2, ['#ffffff', '#c98d3e', '#8c93a5'][x % 3]);
      },
      man = (x, d, c) => {
        const y = at(x) + d;
        p.rect(x, y - 10, 3, 3, '#e8b48c');
        p.rect(x, y - 11, 3, 1, '#5a3a28');
        p.rect(x - 1, y - 7, 5, 4, c);
        p.rect(x, y - 3, 1, 3, '#33303c');
        p.rect(x + 2, y - 3, 1, 3, '#33303c');
      };
    for (const [i, x] of [-96, -78, 122, 140, 158].entries())
      p.blit(LL.tree(se, i + 2, 8 + (i % 3)), X0 + x, at(X0 + x) - 30 + (i % 2) * 3);
    {
      const x = X0,
        y = at(x) + 8;
      box(x, y - 21, 40, 21, '#a3683f', '#c98148');
      for (let i = 4; i < 40; i += 5) p.rect(x + i, y - 20, 1, 20, '#7b4a2c', 0.6);
      roof(x, y - 20, 40, 13, '#5a6a86', '#8c9ab4');
      box(x + 17, y - 14, 8, 14, '#2f6a94', '#4a90bd');
      win(x + 6, y - 14);
      win(x + 31, y - 14);
    }
    pen(X0 - 34, 20, n > 2);
    pen(X0 + 48, 14, n > 2);
    box(X0 - 52, at(X0 - 52) + 4, 14, 8, '#fff6df');
    p.rect(X0 - 50, at(X0 - 52) + 6, 10, 3, '#ee4630');
    p.rect(X0 - 49, at(X0 - 52) + 12, 1, 4, '#6b4423');
    p.rect(X0 - 41, at(X0 - 52) + 12, 1, 4, '#6b4423');
    if (n > 1) {
      pen(X0 + 14, 30, n > 2);
      man(X0 + 44, 14, '#ee4630');
      man(X0 - 6, 24, '#6a4c93');
    }
    if (n > 2) {
      pen(X0 + 80, 26, 1);
      pen(X0 - 68, 32, 1);
      man(X0 + 74, 20, '#3a7a4b');
    }
    if (n > 3) {
      const x = X0 + 92,
        y = at(x) + 4;
      box(x, y - 17, 26, 17, '#a3b8a8', '#e3efdf');
      roof(x, y - 17, 26, 9, '#a8432f', '#c9684f');
      for (let i = 0; i < 28; i += 4) p.rect(x - 1 + i, y - 16, 4, 4, i % 8 ? '#fff6df' : '#ee4630');
      win(x + 4, y - 9);
      win(x + 10, y - 9);
      p.rect(x + 18, y - 10, 5, 10, '#c4453a');
    }
    if (n > 4) {
      const x = X0 - 100,
        y = at(x) + 26;
      for (let i = 0; i < 40; i++)
        p.rect(
          x + rnd(i, 1, 6) * 30,
          y - rnd(i, 2, 6) * 12,
          2,
          2,
          snow ? '#ffffff' : ['#ee4630', '#ffd400', '#f4b3c2', '#ffffff', '#8fd6f5'][i % 5]
        );
      p.rect(x + 9, y - 20, 2, 20, '#8a5a30');
      p.rect(x + 21, y - 20, 2, 20, '#8a5a30');
      p.rect(x + 9, y - 21, 14, 2, '#c2935f');
      for (let i = 0; i < 7; i++) p.set(x + 9 + i * 2, y - 22, '#f4b3c2');
    }
    if (dk) p.tint && 0;
  };
  /* the bank at the front, where the two of you sit */
  const bank = (w, h, se, k) => {
    const p = new Px(w, h),
      snow = se === 'winter',
      c = snow
        ? ['#8ea0c0', '#aebcd4', '#cdd8e8']
        : k === 'dusk'
          ? ['#1d2f2c', '#2a4437', '#3f5e41']
          : ['#2c5a3d', '#3c7446', '#5b9450'],
      H = x => round(h * 0.115 + 26 * Math.exp(-(((x - w * 0.19) / (w * 0.17)) ** 2)));
    for (let X = 0; X < w; X++) {
      const t = H(X);
      p.rect(X, h - t, 1, t, c[0]);
      p.rect(X, h - t, 1, 3, c[1]);
      p.rect(X, h - t, 1, 1, c[2]);
      if (!snow && rnd(X, 1, 77) > 0.62)
        p.rect(X, h - t - 1 - ((rnd(X, 2, 77) * 4) | 0), 1, 5, c[rnd(X, 3, 77) > 0.5 ? 1 : 2]);
      if (!snow && rnd(X, 4, 77) > 0.965) {
        p.rect(X - 1, h - t - 5, 3, 2, LL.SEASON[se].fl[X % LL.SEASON[se].fl.length]);
        p.rect(X, h - t - 3, 1, 3, c[2]);
      }
      for (let j = 5; j < t; j++) {
        const r = rnd(X, j, 78);
        if (r > 0.972) {
          p.rect(X, h - t + j, 1, 3, c[1]);
          if (!snow && r > 0.994) p.rect(X, h - t + j - 1, 1, 1, c[2]);
        }
      }
    }
    p.top = H(w * 0.19);
    return p;
  };
  const hillTop = (k, n, o = {}) => {
    const g = W.g,
      se = SE[S.season(g.day)],
      L = LIGHT[k],
      sg = { id: 'hill', away: 1, w: AW, h: AH, se, title: o.title || null, names: o.names || null, since: null };
    sg.screen = (x, w, h, t) => {
      if (sg.since === null) sg.since = t;
      const T0 = t - sg.since,
        z = w + 'x' + h,
        ease = q => 1 - (1 - min(1, max(0, q))) ** 3,
        hy = h * 0.62;
      x.drawImage(
        keepC('sky' + k + z, () => sky(w, h, k)),
        0,
        0,
        w,
        h
      );
      /* the sun comes up, or goes down */ const up = k === 'dawn' ? ease(T0 / 4) : 1 - 0.62 * ease(T0 / 22),
        sx = round(w * 0.77),
        sy = round(hy + 16 - up * h * 0.24);
      for (const [r, a] of [
        [64, 0.1],
        [44, 0.14],
        [30, 0.2]
      ]) {
        x.globalAlpha = a + sin(t * 1.3) * 0.02;
        x.drawImage(
          keepC('gl' + k + r, () => {
            const p = new Px(r * 2, r * 2);
            p.oval(r, r, r - 1, r - 1, L.glow);
            return p;
          }),
          sx - r,
          sy - r
        );
      }
      x.globalAlpha = 1;
      x.drawImage(
        keepC('sun' + k, () => {
          const p = new Px(40, 40);
          p.oval(20, 20, 18, 18, L.sun);
          p.oval(18, 17, 12, 11, '#ffffff', 0.35);
          return p;
        }),
        sx - 20,
        sy - 20
      );
      /* clouds, and birds going to work or home */ for (let i = 0; i < 5; i++) {
        const cw = 60 + ((i * 17) % 40),
          X = round(((rnd(i, 1, 31) * (w + 120) + t * (1.6 + i * 0.5)) % (w + 120)) - 110),
          Yy = round(h * (0.08 + rnd(i, 2, 31) * 0.34));
        x.globalAlpha = 0.75;
        x.fillStyle = L.cloud[1];
        x.fillRect(X + 6, Yy + 3, cw - 8, 2);
        x.fillStyle = L.cloud[0];
        x.fillRect(X, Yy + 1, cw, 2);
        x.fillRect(X + 12, Yy - 1, cw * 0.5, 2);
        x.globalAlpha = 1;
      }
      if (k === 'dusk')
        for (let i = 0; i < 40; i++) {
          const b = (sin(t * (0.6 + rnd(i, 3, 90)) + i * 2) + 1) / 2;
          x.globalAlpha = ease(T0 / 9 - 0.3) * (0.3 + b * 0.7);
          x.fillStyle = '#ffffff';
          x.fillRect(round(rnd(i, 1, 90) * w), round(rnd(i, 2, 90) * h * 0.34), 1, 1);
        }
      x.globalAlpha = 1;
      x.fillStyle = k === 'dawn' ? '#4b4a78' : '#2b2040';
      for (let i = 0; i < 7; i++) {
        const X = round(w * 0.3 + T0 * 13 + (i < 4 ? i : 7 - i) * 9 - (i > 3 ? 5 : 0)),
          Yy = round(h * 0.3 + i * 4 + sin(t * 2 + i) * 2),
          f = floor(t * 5 + i) % 2;
        x.fillRect(X - 2, Yy - f, 2, 1);
        x.fillRect(X + 1, Yy - f, 2, 1);
        x.fillRect(X, Yy, 1, 1);
      }
      x.drawImage(
        keepC('land' + k + z + se + n, () => {
          const p = new Px(w, h);
          village(p, w, h, se, n, k);
          if (k === 'dusk')
            for (let y = 0; y < h; y++)
              for (let X = 0; X < w; X++) if (p.on(X, y) && (X + y) % 2) p.rect(X, y, 1, 1, '#3a2a5e', 0.5);
          return p;
        }),
        0,
        0,
        w,
        h
      );
      /* smoke, then the bank and the two of you */ x.fillStyle = k === 'dawn' ? '#fff6ee' : '#c9a3b8';
      for (let i = 0; i < 6; i++) {
        const q = (t * 0.22 + i / 6) % 1;
        x.globalAlpha = 0.5 * (1 - q);
        x.fillRect(round(w * 0.1 + 6 + sin(q * 5 + i) * 3 + q * 9), round(h * 0.6 - q * 30), 2 + q * 3, 2 + q * 2);
      }
      x.globalAlpha = 1;
      const bk = keepC('bank' + k + z + se, () => bank(w, h, se, k));
      x.drawImage(bk, 0, 0, w, h);
      const bx = round(w * 0.19),
        by = h - round(h * 0.115 + 26) + 5;
      {
        const me = W.spr('sitme' + W.player.lk, () => LL.walker(W.player.look, 'u', 0, 'sit')),
          iv = W.spr('ivback' + (floor(t * 0.8) % 5 === 4 ? 1 : 0), () =>
            LL.rabbit('ivy', 'back', 0.86, floor(t * 0.8) % 5 === 4 ? { twitch: 1 } : {})
          );
        x.drawImage(me, bx - 34, by - me.height + 4);
        x.drawImage(iv, bx - 5, by - iv.height + 6);
      }
      LL.Weather.fall(x, 0, 0, w, h, t, { most: 70 });
      /* the words */ if (sg.title) {
        const [a, b] = sg.title,
          s = LL.width(b) * 3 + 20 < w * 0.92 ? 3 : 2,
          A1 = W.spr('bw2' + a, () => big(a, 2, '#fff6df', '#ffffff')),
          B1 = W.spr('bw' + s + b, () => big(b, s, '#ffd400', '#fff3a8')),
          q = ease((T0 - 0.35) / 0.7),
          q2 = ease((T0 - 0.8) / 0.8);
        x.globalAlpha = q;
        x.drawImage(A1, round(w / 2 - A1.width / 2), round(h * 0.13 - (1 - q) * 6));
        x.globalAlpha = q2;
        x.drawImage(B1, round(w / 2 - B1.width / 2), round(h * 0.13 + 30 - (1 - q2) * 8));
        x.globalAlpha = 1;
      }
      if (sg.names) {
        const sp = sg.speed || 24,
          cx = round(w * 0.56),
          top = h * 0.06;
        let Y = 0;
        sg.names.forEach(nm => {
          const y = round(h * 0.8 + Y - T0 * sp);
          Y += nm[0] === '*' ? 34 : nm ? 15 : 12;
          if (!nm || y < top - 14 || y > h) return;
          const c = W.spr('nm' + nm, () =>
            nm[0] !== '*' ? big(nm, 1, '#fff6df', '#ffffff') : big(nm.slice(1), 2, '#ffd400', '#fff3a8')
          );
          x.globalAlpha = min(1, max(0, (y - top) / 22), max(0, (h * 0.8 - y) / 18));
          x.drawImage(c, round(cx - c.width / 2), y);
        });
        x.globalAlpha = 1;
        sg.over = h * 0.8 + Y - T0 * sp < h * 0.34;
      }
    };
    return sg;
  };
  /* wait for a while, or for a tap */
  const hold = async (ms, till) => {
    let tap = 0;
    const f = () => {
        tap = 1;
      },
      q = UI.quick || 1,
      t = performance.now();
    await UI.wait(160 / q);
    addEventListener('pointerdown', f);
    addEventListener('keydown', f);
    while (!tap && (till ? !till() : 1) && performance.now() - t < ms / q)
      await new Promise(r => requestAnimationFrame(r));
    removeEventListener('pointerdown', f);
    removeEventListener('keydown', f);
    return tap;
  };
  /* the title card: the words, then whatever page comes next, then back to where you were */
  A.card = async (title, n, page, k = 'dawn') => {
    const P = W.player,
      at = [W.scene.id, P.x, P.y, P.dir],
      run = M.run,
      here = !W.scene.away;
    M.cut = 1;
    UI.hush();
    await M.fade(1);
    UI.hidehud = 1;
    UI.hud(1);
    W.scene = hillTop(k, n, { title });
    W.nobody = 1;
    await M.fade(0);
    await hold(3300);
    W.scene.title = null;
    if (run !== M.run) {
      UI.hidehud = 0;
      return;
    }
    M.cut = 0;
    if (page) await page();
    if (run !== M.run) {
      UI.hidehud = 0;
      return;
    }
    M.cut = 1;
    await M.fade(1);
    W.nobody = 0;
    UI.hidehud = 0;
    W.go(here ? at[0] : 'office', here ? at[1] : 250, here ? at[2] : 234);
    P.dir = here ? at[3] : 'u';
    await M.fade(0);
    M.cut = 0;
  };
  /* the end of the story: everybody who went home */
  A.ending = async page => {
    const g = W.g,
      run = M.run,
      l = g.gone.map(r => r.name),
      names = [WORDS.away.theyAllWentHome];
    for (let i = 0; i < l.length; i += 3) names.push(l.slice(i, i + 3).join('   '));
    if (g.stats.kept) names.push('', '*And ' + g.stats.kept + ' more', WORDS.away.whoNeverHadTo);
    names.push('', '*And Ivy', WORDS.away.whoWasHomeAlready);
    M.cut = 1;
    UI.hush();
    await M.fade(1);
    UI.hidehud = 1;
    UI.hud(1);
    W.scene = hillTop('dusk', 5, { names });
    W.nobody = 1;
    await M.fade(0);
    if (UI.set.calm) W.scene.speed = 40;
    await hold(60000, () => W.scene.over);
    W.scene.names = null;
    if (run !== M.run) {
      UI.hidehud = 0;
      return;
    }
    M.cut = 0;
    await page();
    if (run !== M.run) {
      UI.hidehud = 0;
      return;
    }
    M.cut = 1;
    await M.fade(1);
    W.nobody = 0;
    UI.hidehud = 0;
    W.go('yard', 440, 350);
    W.player.dir = 'r';
    await M.fade(0);
    M.cut = 0;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
