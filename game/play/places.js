/* The Lucky Lop: the land beyond the hedge, and everything that can be built on it.
   Drawings, the one set place each thing has, and how it looks while it is going up */
(LL => {
  const { Px, thing, WOOD, INK, planks, rnd, text } = LL,
    T = LL.T,
    Gr = LL.Grow,
    S = globalThis.Sim,
    K = Gr.kit,
    L = (LL.Land = {}),
    { round, max, min, sin, cos, PI, hypot } = Math;
  L.W = 1440;
  L.H = 848;

  /* ---------- where everything stands: the middle of its front edge ---------- */
  L.AT = {
    hut: [402, 502],
    shop: [130, 508],
    garden: [742, 484],
    play: [1210, 426],
    glass: [1010, 380],
    workshop: [640, 706],
    cottage: [830, 706],
    tea: [96, 706],
    winter: [366, 702],
    summer: [1376, 206],
    band: [1184, 722],
    farm: [1152, 98],
    field: [480, 536]
  };
  L.SPEC = [
    [566, 506],
    [1060, 206],
    [1240, 204]
  ];
  L.WIDE = {
    hut: 74,
    shop: 80,
    garden: 180,
    play: 240,
    glass: 84,
    workshop: 96,
    cottage: 92,
    tea: 88,
    winter: 116,
    summer: 88,
    band: 84,
    farm: 50,
    care: 90,
    barn: 102,
    class: 94,
    spec: 92
  };
  L.PLAY = [1090, 298, 240, 128];
  L.at = (g, k) => {
    if (k === 'spec') return L.SPEC[(g.specs || []).length] || L.SPEC[2];
    if (S.SPEC.includes(k)) {
      const i = (g.specs || []).indexOf(k);
      return L.SPEC[i < 0 ? min(2, (g.specs || []).length) : i];
    }
    return L.AT[k];
  };

  /* ---------- small things ---------- */
  /* a tangle of it: canes that go up and over and down again, leaves in threes, and whatever's out on it at this time of year */
  const BRAMBLE = {
    spring: ['#1f4a38', '#2f6b45', '#4b9150', '#83c45c', '#c3ea88'],
    summer: ['#1b4034', '#28593f', '#3f7f45', '#64a551', '#9bcf68'],
    autumn: ['#3f2030', '#74302f', '#b04a2e', '#dc8438', '#f4c25e'],
    winter: ['#2b3440', '#3f4f4c', '#5d7466', '#d3e0ec', '#ffffff']
  };
  L.bramble = (i, se = 'summer') =>
    thing(52, 36, p => {
      const G = 33,
        C = BRAMBLE[se],
        CANE = ['#4a2433', '#84414a', '#c07a68'],
        ends = [];
      /* underneath, it's all shadow */
      p.soft(
        [
          [14, G - 4, 10, 4.4],
          [38, G - 4, 10, 4.2],
          [26, G - 7, 15, 7]
        ],
        [C[0], C[0], C[0], C[1], C[1]],
        { depth: 5, fur: 2.4, seed: i }
      );
      const threes = (x, y, a, up) =>
        p.part(
          t => {
            for (const [d, l] of [
              [-1.15, 2.6],
              [1.15, 2.6],
              [0, 3.4]
            ])
              t.soft([[x + cos(a + d) * l, y + sin(a + d) * l * 0.9, 2.9, 1.9, a + d]], C, { depth: 1.7, bias: up });
          },
          C[0],
          0.9
        );
      for (let k = 0; k < 8; k++) {
        const q = k % 2 ? 1 : -1,
          x0 = 26 - q * (8 - ((k * 3) % 8) * 2) + (rnd(k, i, 1) - 0.5) * 7,
          w = 8 + rnd(k, i, 2) * 6,
          h = 10 + ((k * 5) % 8) * 1.3 + rnd(k, i, 3) * 3,
          at = u => [max(8, min(44, x0 + q * w * (u * 1.1))), G - 3 - sin(u * PI * 0.86) * h];
        for (let u = 0; u <= 1; u += 0.02) {
          const [x, y] = at(u);
          p.set(round(x), round(y) + 1, CANE[0]);
          p.set(round(x), round(y), CANE[u > 0.25 && u < 0.7 ? 2 : 1]);
        }
        /* thorns */
        for (const u of [0.24, 0.42, 0.6]) {
          const [x, y] = at(u);
          p.set(round(x) - q, round(y) - 1, CANE[2]);
        }
        for (const u of se === 'winter' ? [0.36, 0.86] : [0.2, 0.44, 0.68, 0.94]) {
          const [x, y] = at(u);
          threes(
            x,
            y,
            (u < 0.4 ? -PI / 2 : q > 0 ? 0.3 : PI - 0.3) + (rnd(k, i, u * 50) - 0.5) * 1.5,
            0.02 + (0.5 - k / 16) * -0.2
          );
        }
        ends.push(at(0.56 + rnd(k, i, 4) * 0.3));
      }
      /* and more of it along the front, where it's rooted */
      for (let k = 0; k < 6; k++)
        threes(9 + k * 6.8 + rnd(k, i, 7) * 3, G - 3 - rnd(k, i, 8) * 4, -PI / 2 + (rnd(k, i, 9) - 0.5) * 2, -0.16);
      /* flowers, then green ones, then red, then black, and then nothing but snow */
      ends.forEach(([x, y], k) => {
        x = round(x);
        y = round(y) + 2;
        if (se === 'spring') {
          if (k % 2) return;
          for (const [a, b] of [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1]
          ])
            p.set(x + a, y + b, b < 0 ? '#ffffff' : '#ffdbe6');
          p.set(x, y, '#f0b429');
        } else if (se !== 'winter')
          for (const [a, b] of [
            [0, 0],
            [2, 1],
            [-1, 2]
          ]) {
            const ripe = se === 'autumn' ? k % 4 : k % 3 === 0,
              c = ripe ? ['#241630', '#4a2a5c', '#a98ac8'] : ['#7a1f2c', '#c4453a', '#ff9a82'];
            p.rect(x + a, y + b, 3, 2, c[0]);
            p.rect(x + a, y + b, 2, 2, c[1]);
            p.set(x + a, y + b, c[2]);
          }
      });
      if (se === 'winter') LL.FieldArt.settle(p, 3);
    });
  L.stake = () =>
    thing(30, 38, p => {
      p.rect(13, 14, 4, 22, WOOD[1]);
      p.rect(13, 14, 1, 22, WOOD[4]);
      planks(p, 2, 2, 26, 16, WOOD, 0, 8);
      p.oval(12.4, 8.4, 2.8, 2.6, '#ee4630');
      p.oval(17.6, 8.4, 2.8, 2.6, '#ee4630');
      for (let j = 0; j < 6; j++) p.rect(10 + j, 9 + j, 11 - j * 2, 1, '#ee4630');
    });
  L.peg = () =>
    thing(5, 12, q => {
      q.rect(1, 1, 3, 10, WOOD[2]);
      q.rect(1, 1, 3, 2, '#ee4630');
    });
  L.timber = (n = 7) =>
    thing(46, 24, p => {
      for (let i = 0; i < n; i++) {
        const r = (i / 3) | 0;
        p.rect(3 + r * 2, 18 - r * 5 - (i % 3), 40 - r * 4, 4, WOOD[2 + (i % 3)]);
        p.rect(3 + r * 2, 18 - r * 5 - (i % 3), 40 - r * 4, 1, WOOD[4]);
      }
    });
  L.apple = (se, i) => {
    const t = LL.tree(se, 2 + i, 17),
      c = se === 'spring' ? ['#ffdbe0', '#ffffff'] : se === 'winter' ? null : ['#ee4630', '#ffd400'];
    if (c)
      for (let k = 0; k < (se === 'spring' ? 22 : 11); k++)
        t.oval(t.w * (0.2 + rnd(k, i, 1) * 0.6), t.h * (0.12 + rnd(k, i, 2) * 0.4), 2, 2, k % 3 ? c[0] : c[1]);
    return t;
  };
  L.digbox = () =>
    thing(40, 24, p => {
      p.rect(2, 6, 36, 15, WOOD[1]);
      p.rect(4, 6, 32, 11, '#6f4a34');
      p.rect(2, 5, 36, 2, WOOD[4]);
      p.oval(16, 11, 6, 3, '#4b3029');
      p.oval(27, 10, 5, 3, '#8a6248');
    });
  L.ramp = () =>
    thing(48, 32, p => {
      p.rect(20, 6, 24, 5, WOOD[4]);
      p.rect(20, 11, 24, 2, WOOD[2]);
      p.rect(23, 13, 3, 16, WOOD[2]);
      p.rect(39, 13, 3, 16, WOOD[2]);
      for (let i = 0; i < 20; i++) p.rect(2 + i, 27 - i, 3, 3, i % 4 ? WOOD[3] : WOOD[1]);
    });
  L.pond = () =>
    thing(100, 52, p => {
      p.oval(50, 28, 47, 21, '#8f8a8c');
      p.oval(50, 27, 43, 18, '#2f6a94');
      p.oval(50, 26, 40, 15.6, '#4a90bd');
      p.oval(38, 21, 16, 4, '#79b9dc');
      for (const [x, y] of [
        [28, 32],
        [64, 24],
        [72, 33]
      ]) {
        p.oval(x, y, 6, 3, '#4b9150');
        p.oval(x + 1, y - 2, 2, 2, '#ffb7cf');
      }
    });
  /* a big red bow, waiting for you to undo it */
  L.bow = () =>
    thing(40, 30, p => {
      p.rect(0, 11, 40, 5, '#c4453a');
      p.rect(0, 11, 40, 1, '#ff8a6e');
      for (const s of [-1, 1]) {
        p.oval(20 + s * 9, 10, 8, 6, '#ee4630');
        p.oval(20 + s * 9, 10, 4, 3, '#a93325');
        p.oval(20 + s * 10, 7, 4, 1.6, '#ff8a6e');
        for (let j = 0; j < 12; j++)
          p.rect(20 + s * (3 + j * 0.5) - 2, 15 + j, 5, 1, j % 5 === 4 ? '#c4453a' : '#ee4630');
      }
      p.oval(20, 12, 4, 4, '#c4453a');
      p.oval(19, 11, 1.6, 1.4, '#ff8a6e');
    });
  L.pebble = c =>
    thing(10, 8, p => {
      p.oval(5, 4, 3.6, 2.6, c);
      p.oval(4, 3.2, 1.6, 1, '#ffffff', 0.55);
    });

  /* ---------- the buildings. look: one of the paint colours ---------- */
  const ROOF = {
    green: ['#1f5a48', '#2f7a5c', '#4a9d77'],
    rose: ['#8f3f55', '#b95a72', '#d98a9c'],
    blue: ['#24507a', '#2f6a94', '#4a90bd'],
    plum: ['#5a3a6b', '#80609a', '#a688bd'],
    mint: ['#2f6a5c', '#4a9d8a', '#7cc4b0'],
    sun: ['#a8741c', '#d99c2e', '#f0c054'],
    slate: ['#4b4a58', '#6a6878', '#8c8a9a']
  };
  const WALL = {
    green: ['#2c4a3a', '#3b6350', '#4f7f68', '#699c84', '#8fbca6'],
    red: K.RED,
    blue: K.BLUE,
    pink: ['#8a5a5e', '#c98f95', '#e9b8bb', '#f6d5d5', '#fff0ee']
  };
  L.workshop = (se, look = 'green') =>
    thing(108, 92, p => {
      planks(p, 6, 38, 96, 51, WALL[look], 1, 8);
      K.tiles(p, 3, 5, 102, 35, ROOF.slate, se);
      K.sign(p, 'Workshop', 20, '#24507a');
      p.rect(12, 48, 50, 41, '#2a1c18');
      p.rect(14, 50, 46, 39, '#4a3024');
      for (const [x, c] of [
        [18, '#8c97aa'],
        [26, '#ee4630'],
        [34, '#ffd400'],
        [42, '#8c97aa'],
        [50, '#4a90bd']
      ]) {
        p.rect(x, 53, 2, 9, WOOD[3]);
        p.rect(x - 1, 53, 4, 3, c);
      }
      p.rect(16, 70, 42, 4, WOOD[4]);
      p.rect(16, 74, 42, 2, WOOD[2]);
      p.rect(18, 76, 3, 13, WOOD[2]);
      p.rect(53, 76, 3, 13, WOOD[2]);
      p.rect(24, 65, 10, 5, '#c4453a');
      p.rect(40, 66, 8, 4, '#ffd400');
      K.door(p, 72, 50, 22, 39, K.YELL);
      p.rect(66, 84, 36, 3, WOOD[3]);
    });
  L.cottage = (se, look = 'green') =>
    thing(104, 88, p => {
      planks(p, 6, 38, 92, 47, K.WHITE, 1, 9);
      K.tiles(p, 3, 5, 98, 35, ROOF[look], se);
      K.sign(p, WORDS.places.newArrivals, 20, ROOF[look][0]);
      K.win(p, 11, 48, 26, 22, '#ffd98a');
      K.win(p, 67, 48, 26, 22, '#ffd98a');
      K.door(p, 41, 46, 22, 39, { green: K.BLUE, rose: K.CREAM, blue: K.YELL }[look]);
      p.rect(9, 76, 30, 5, ROOF[look][1]);
      p.rect(9, 76, 30, 1, ROOF[look][2]);
      for (let i = 0; i < 8; i++) p.oval(11 + i * 3.7, 75, 2, 2, ['#ff8fb0', '#ffffff', '#ffd400'][i % 3]);
    });
  L.tea = (se, look = 'plum') =>
    thing(100, 90, p => {
      planks(p, 6, 36, 88, 51, look === 'plum' ? WALL.pink : K.CREAM, 1, 8);
      K.tiles(p, 3, 5, 94, 33, ROOF[look], se);
      K.sign(p, WORDS.places.teaRoom, 19, ROOF[look][0]);
      LL.awn(p, 8, 40, 48, ROOF[look][1]);
      p.rect(10, 56, 44, 20, '#f4ead2');
      p.rect(12, 58, 40, 16, '#ffd98a');
      for (const [x, c] of [
        [16, '#ffffff'],
        [26, '#ff8fb0'],
        [36, '#ffffff'],
        [44, '#8a5a2a']
      ])
        p.rect(x, 67, 6, 7, c);
      K.door(p, 66, 48, 22, 39, K.CREAM);
    });
  L.glass = (se, look = 'white') => {
    const f = { white: ['#f4f8f8', '#ffffff'], black: ['#3b3547', '#66718a'], green: ['#3f7a58', '#6cb36a'] }[look];
    return thing(92, 72, p => {
      for (let j = 0; j < 24; j++)
        p.rect(
          4 + (23 - j) * 0.5,
          4 + j,
          84 - (23 - j),
          1,
          j % 8 === 7 ? f[1] : se === 'winter' && j < 14 ? '#eef4f8' : '#a9d8dc'
        );
      p.rect(4, 28, 84, 40, '#8ec6c9');
      for (let i = 0; i < 7; i++) p.rect(4 + i * 14, 6, 2, 62, f[0]);
      p.rect(4, 27, 84, 2, f[1]);
      p.rect(4, 48, 84, 1, f[0]);
      for (let i = 0; i < 22; i++)
        p.oval(9 + rnd(i, 3) * 74, 55 + rnd(i, 4) * 9, 4, 4, ['#2f6a3c', '#4b9150', '#74b155', '#8ccb5d'][i % 4]);
      for (let i = 0; i < 6; i++) p.oval(12 + i * 13, 52 + (i % 2) * 4, 2, 2, i % 2 ? '#ee4630' : '#ffd400');
      p.rect(4, 64, 84, 4, '#b7afa4');
      p.rect(38, 38, 16, 30, '#d5eef0');
      p.rect(38, 38, 16, 1, f[1]);
      p.rect(38, 38, 1, 30, f[0]);
      p.rect(53, 38, 1, 30, f[0]);
      p.rect(45, 38, 1, 30, f[0]);
    });
  };
  /* the luxuries. No use at all, and all the better for it */
  L.summer = se =>
    thing(100, 94, p => {
      K.tiles(p, 4, 14, 92, 26, ROOF.rose, se);
      for (let j = 0; j < 14; j++)
        p.rect(50 - j * 1.6, 2 + j, 1 + j * 3.2, 1, j < 1 ? '#ffd400' : j % 5 === 4 ? ROOF.rose[0] : ROOF.rose[1]);
      p.oval(50, 3, 2, 2, '#ffd400');
      planks(p, 10, 40, 80, 42, K.WHITE, 1, 8);
      K.sign(p, "Ivy's", 27, '#a93325');
      K.win(p, 16, 48, 22, 20, '#ffd98a');
      K.win(p, 62, 48, 22, 20, '#ffd98a');
      p.rect(40, 46, 20, 36, '#7a5a4a');
      p.rect(42, 48, 16, 34, '#ffe9b8');
      for (const x of [4, 24, 72, 92]) {
        p.rect(x, 40, 3, 46, '#ffffff');
        p.rect(x + 2, 40, 1, 46, '#c3d0d8');
      }
      p.rect(2, 82, 96, 5, WOOD[4]);
      p.rect(2, 87, 96, 3, WOOD[2]);
      for (const [a, b] of [
        [4, 24],
        [72, 92]
      ]) {
        p.rect(a, 70, b - a, 2, '#ffffff');
        for (let x = a + 4; x < b; x += 4) p.rect(x, 72, 1, 10, '#e6edf0');
      }
      p.oval(50, 80, 9, 3.4, '#c4453a');
      p.oval(50, 79, 7, 2.2, '#e0705c');
      for (let i = 0; i < 9; i++) {
        p.rect(8 + i * 10, 40, 8, 3, ['#ee4630', '#ffd400', '#4a90bd'][i % 3]);
        p.rect(10 + i * 10, 43, 4, 2, ['#ee4630', '#ffd400', '#4a90bd'][i % 3]);
      }
    });
  L.band = se =>
    thing(100, 96, p => {
      const c = se === 'winter' ? ['#dfe8ef', '#ffffff'] : ['#2f6a94', '#fff6df'];
      for (let j = 0; j < 26; j++) {
        const w = 8 + j * 3.3,
          x = 50 - w / 2,
          n = 8;
        for (let i = 0; i < n; i++) p.rect(round(x + (w * i) / n), 8 + j, Math.ceil(w / n), 1, c[i % 2]);
      }
      p.oval(50, 6, 3, 3, '#ffd400');
      p.rect(4, 34, 92, 4, '#ffffff');
      p.rect(4, 38, 92, 1, '#a99c84');
      for (let i = 0; i < 12; i++) p.oval(8 + i * 7.6, 41, 2, 2, ['#ffd98a', '#ff8fb0', '#a7d8ee'][i % 3]);
      for (const x of [8, 34, 64, 90]) {
        p.rect(x, 39, 3, 40, '#ffffff');
        p.rect(x + 2, 39, 1, 40, '#b9c4cd');
      }
      p.rect(8, 64, 26, 2, '#ffffff');
      p.rect(67, 64, 26, 2, '#ffffff');
      for (const a of [8, 67]) for (let x = a + 4; x < a + 26; x += 4) p.rect(x, 66, 1, 13, '#e6edf0');
      p.rect(4, 79, 92, 4, WOOD[4]);
      planks(p, 4, 83, 92, 9, ['#6e6a75', '#8f8a8c', '#b7afa4', '#ddd6ca'], 0, 5);
      p.rect(38, 83, 26, 9, '#c9c2b8');
      p.rect(38, 87, 26, 1, '#8f8a8c');
    });
  L.winter = se =>
    thing(126, 104, p => {
      const a = '#a9d8dc',
        b = '#8ec6c9',
        f = '#f4f8f8';
      for (let j = 0; j < 30; j++) {
        const w = 46 * Math.sqrt(1 - ((29 - j) / 30) ** 2);
        p.rect(63 - w / 2, 6 + j, w, 1, se === 'winter' && j < 9 ? '#eef4f8' : a);
      }
      for (let j = 0; j < 22; j++) p.rect(5 + (21 - j) * 0.7, 36 + j, 116 - (21 - j) * 1.4, 1, a);
      p.rect(5, 58, 116, 42, b);
      for (let i = 0; i < 26; i++) {
        const x = 10 + rnd(i, 3, 9) * 104,
          y = 80 + rnd(i, 4, 9) * 15;
        p.oval(x, y, 5, 4, ['#2f6a3c', '#4b9150', '#74b155', '#8ccb5d'][i % 4]);
      }
      for (const [x, h] of [
        [63, 58],
        [28, 34],
        [98, 36]
      ]) {
        p.rect(x - 1, 96 - h, 3, h, '#8e5a30');
        for (let k = 0; k < 7; k++) {
          const an = PI + (k / 6) * PI;
          for (let r = 0; r < 14; r++)
            p.rect(x + cos(an) * r, 96 - h + sin(an) * r * 0.5 + r * r * 0.035, 3, 2, k % 2 ? '#43854a' : '#74b155');
        }
      }
      for (let i = 0; i < 8; i++)
        p.oval(12 + i * 14, 88 + (i % 2) * 4, 2.4, 2.4, ['#ff8fb0', '#ffd400', '#ee4630', '#ffffff'][i % 4]);
      for (let i = 0; i < 9; i++) p.rect(5 + i * 14.4, i > 1 && i < 7 ? 38 : 46, 2, 62, f);
      for (const x of [48, 63, 77]) p.rect(x, 14 + Math.abs(x - 63) * 0.5, 1, 26, f);
      p.rect(5, 57, 116, 2, '#ffffff');
      p.rect(40, 35, 46, 2, '#ffffff');
      p.rect(5, 78, 116, 1, f);
      p.rect(61, 1, 4, 6, '#ffd400');
      p.rect(5, 96, 116, 5, '#b7afa4');
      p.rect(52, 66, 22, 35, '#7fb8bb');
      p.rect(52, 66, 22, 2, '#ffffff');
      p.rect(52, 66, 2, 35, '#ffffff');
      p.rect(72, 66, 2, 35, '#ffffff');
      p.rect(62, 66, 2, 35, '#ffffff');
      p.rect(59, 84, 2, 3, '#ffd400');
      p.rect(65, 84, 2, 3, '#ffd400');
    });
  /* the house on the hill. lit: somebody lives there now */
  L.farm = (se, lit) => {
    const p = new Px(190, 62),
      g = LL.SEASON[se].g;
    p.oval(95, 66, 94, 30, g[0]);
    p.oval(95, 68, 88, 28, g[1]);
    const h = thing(82, 50, q => {
      const s = lit ? ['#7f7466', '#a99a86', '#cbbca6'] : ['#5b5a62', '#706e78', '#85838d'],
        r = lit ? ['#5a2f2a', '#7d443a', '#9a5a4c'] : ['#3b3a46', '#4a4957', '#5a5968'],
        w = lit ? '#ffd98a' : '#22202a';
      for (const x of [12, 64]) {
        q.rect(x, 1, 7, 14, s[1]);
        q.rect(x, 1, 7, 2, s[2]);
      }
      K.tiles(q, 4, 8, 74, 17, r, se);
      q.rect(6, 25, 70, 23, s[1]);
      for (let i = 0; i < 40; i++) q.rect(7 + rnd(i, 1, 7) * 65, 26 + rnd(i, 2, 7) * 20, 4, 2, i % 2 ? s[0] : s[2]);
      for (const x of [11, 24, 52, 65]) {
        q.rect(x, 29, 8, 8, '#f4ead2');
        q.rect(x + 1, 30, 6, 6, w);
        q.rect(x + 4, 30, 1, 6, '#f4ead2');
      }
      q.rect(36, 32, 11, 16, '#f4ead2');
      q.rect(38, 34, 7, 14, lit ? '#a93325' : '#3a3038');
      if (!lit) {
        q.rect(10, 31, 10, 2, '#5a4a3a');
        q.rect(51, 34, 10, 2, '#5a4a3a');
      } else
        for (let i = 0; i < 9; i++)
          q.oval(33 + i * 2.2, 31 - sin((i / 8) * PI) * 3, 1.6, 1.4, i % 2 ? '#ff8fb0' : '#6cb36a');
    });
    p.blit(h, 54, 4);
    return p;
  };
  L.gate = () =>
    thing(44, 34, p => {
      for (const x of [1, 38]) {
        p.rect(x, 4, 5, 28, '#8f8a8c');
        p.rect(x, 4, 5, 2, '#ddd6ca');
        p.oval(x + 2.5, 3, 2.6, 2, '#c9c2b8');
      }
      for (let x = 8; x < 37; x += 5) p.rect(x, 9 + Math.abs(x - 22) * 0.25, 2, 21, '#fff6df');
      p.rect(6, 14, 32, 2, '#dccca2');
      p.rect(6, 25, 32, 2, '#dccca2');
    });
  /* ---------- while it is going up ---------- */
  L.base = w =>
    thing(w + 6, 20, p => {
      p.rect(3, 8, w, 9, '#8f8a8c');
      p.rect(3, 8, w, 1, '#c9c2b8');
      for (let i = 0; i < w / 9; i++) p.rect(4 + i * 9, 9, 1, 8, '#6e6a75');
      planks(p, 3, 3, round(w * 0.6), 6, WOOD, 0, 6);
    });
  L.frame = w =>
    thing(w + 12, 86, p => {
      p.rect(4, 76, w + 4, 6, '#8f8a8c');
      const n = w > 150 ? 5 : 3;
      for (let i = 0; i <= n; i++) {
        const x = round(6 + ((w - 4) * i) / n);
        p.rect(x, 26, 4, 54, WOOD[3]);
        p.rect(x, 26, 1, 54, WOOD[4]);
      }
      p.rect(5, 26, w + 2, 4, WOOD[3]);
      p.rect(5, 26, w + 2, 1, WOOD[4]);
      p.rect(5, 52, w + 2, 3, WOOD[2]);
      if (w < 150) {
        const h = 20,
          k = (w / 2 - 4) / h;
        for (let i = 0; i < h; i++) {
          p.rect(round(6 + i * k), 26 - i, 4, 3, WOOD[3]);
          p.rect(round(w + 2 - i * k), 26 - i, 4, 3, WOOD[3]);
        }
        p.rect(round(w / 2 + 3), 6, 4, 21, WOOD[2]);
        planks(p, 7, 56, round(w * 0.3), 22, WOOD, 0, 6);
      }
    });

  /* ---------- the land itself ---------- */
  L.WILD = {
    meadow: [966, 94, 468, 452, 62, 1],
    field: [8, 566, 944, 266, 74, 2],
    orchard: [966, 566, 468, 266, 40, 3]
  };
  /* the eight that you can pull up yourself */
  L.PULL = {
    meadow: [
      [1010, 262],
      [1070, 316],
      [1150, 268],
      [1230, 340],
      [1130, 420],
      [1320, 300],
      [1020, 460],
      [1270, 470]
    ],
    field: [
      [452, 600],
      [530, 640],
      [400, 690],
      [610, 706],
      [300, 660],
      [720, 660],
      [200, 716],
      [820, 720]
    ],
    orchard: [
      [1384, 610],
      [1330, 660],
      [1260, 620],
      [1190, 690],
      [1110, 640],
      [1050, 720],
      [1140, 790],
      [1300, 780]
    ]
  };
  L.stage = (g, id) => S.landStage(g, id);
  L.near = (g, id) => L.stage(g, id) >= 0;
  L.size = g => [
    L.near(g, 'meadow') || L.near(g, 'orchard') ? L.W : 1070,
    L.near(g, 'field') || L.near(g, 'orchard') ? L.H : 630
  ];
  /* a word for what is built and open, so the ground is only drawn again when something has changed */
  L.key = g =>
    ['meadow', 'field', 'orchard'].map(k => (L.stage(g, k) < 0 ? 0 : 1)).join('') +
    ['play', 'glass', 'workshop', 'cottage', 'tea', 'winter', 'summer', 'band']
      .filter(k => g.own[k] || g.build.some(b => b.k === k))
      .map(k => k.slice(0, 2))
      .join('') +
    (g.specs || []).length;
  L.ways = g => {
    const m = L.near(g, 'meadow'),
      f = L.near(g, 'field'),
      o = L.near(g, 'orchard'),
      l = [],
      on = k => g.own[k] || g.build.some(b => b.k === k);
    if (m) {
      l.push([
        [
          [880, 228],
          [1000, 230],
          [1200, 226],
          [1400, 230]
        ],
        12
      ]);
      if (on('play'))
        l.push([
          [
            [1210, 226],
            [1210, 272]
          ],
          9
        ]);
      if (on('glass'))
        l.push([
          [
            [1070, 230],
            [1068, 330],
            [1064, 396],
            [1010, 396]
          ],
          7
        ]);
    }
    if (f) {
      l.push(
        [
          [
            [470, 350],
            [474, 420],
            [478, 520],
            [482, 600],
            [480, 742]
          ],
          10
        ],
        [
          [
            [50, 744],
            [300, 740],
            [600, 746],
            [906, 742]
          ],
          12
        ]
      );
      for (const k of ['workshop', 'cottage', 'tea', 'winter'])
        if (on(k))
          l.push([
            [
              [L.AT[k][0], 700],
              [L.AT[k][0], 742]
            ],
            8
          ]);
    }
    if (o)
      l.push(
        [
          [
            [906, 742],
            [1150, 746],
            [1384, 740]
          ],
          11
        ],
        [
          [
            [1380, 230],
            [1392, 420],
            [1386, 600],
            [1384, 740]
          ],
          11
        ]
      );
    return l;
  };
  L.rough = (p, x, y, w, h, se, ox = 0, oy = 0) => {
    const c = LL.SEASON[se].g;
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++)
        if (rnd(i >> 2, j >> 2, 31) > 0.28) p.set(i - ox, j - oy, c[rnd(i, j >> 1, 32) > 0.5 ? 0 : 1]);
  };

  L.trees = [
    [1004, 654],
    [1072, 690],
    [1112, 636],
    [1282, 692],
    [1336, 644],
    [1040, 806],
    [1116, 822],
    [1262, 822],
    [1334, 804]
  ];
  /* everything past the hedge. put(picture, x, y, z, shadow, solid) */
  L.yard = (sc, put, se, g, spr, grown = 0) => {
    const [W, H] = [sc.w, sc.h],
      m = L.stage(g, 'meadow'),
      f = L.stage(g, 'field'),
      o = L.stage(g, 'orchard'),
      see = (x, y) => x < W + 60 && y < H + 90,
      own = g.own;
    const bush = (x, y, i) =>
      see(x, y) &&
      put(
        spr('bu' + se + (i % 5), () => LL.bush(se, 2 + (i % 5), 9 + (i % 3))),
        x,
        y
      );
    /* trees, the wall and the hedges */
    for (let i = 17; i < 25; i++)
      if (see(i * 61 - 8, 0) && Math.abs(i * 61 - 8 - 1152) > 70)
        put(
          spr('tf' + se + (i % 4), () => {
            const t = LL.tree(se, 30 + (i % 4), 17);
            LL.light(t, [0.72, 0.78, 0.92]);
            return t;
          }),
          -8 + i * 61,
          44 + ((i * 11) % 7),
          0.5
        );
    for (let i = 18; i < 27; i++)
      if (see(18 + i * 56, 0) && Math.abs(18 + i * 56 - 1152) > 62)
        put(
          spr('tr' + se + (i % 6), () => LL.tree(se, 2 + (i % 6), 20 + (i % 6))),
          18 + i * 56,
          69 + ((i * 13) % 7),
          1 + i * 0.01
        );
    for (let x = 960; x < W; x += 80)
      put(
        spr('wa' + se + (x % 240), () => LL.wall(80, se, x % 240)),
        x + 40,
        82,
        70
      );
    if (W === L.W) for (let y = 104, i = 0; y < H; y += 13, i++) bush(L.W - 3, y, i + 2);
    if (H === L.H) {
      for (let y = 574, i = 0; y < H; y += 13, i++) {
        bush(3, y, i);
        if (!(o >= 0 && y > 706 && y < 776)) bush(957, y, i + 1);
      }
      for (let x = 8, i = 0; x < W; x += 17, i++) bush(x, L.H - 4 - (i % 2) * 3, i * 3);
    }
    for (let x = 974, i = 0; x < W - 10; x += 17, i++)
      if (!(o >= 0 && x > 1352 && x < 1422)) bush(x, 556 - (i % 2) * 3, i * 3);
    if (W === L.W)
      sc.items.push({
        c: spr('farm' + se + (own.farm ? 1 : 0), () => L.farm(se, own.farm)),
        x: 1152 - 95,
        y: -2,
        z: 0.6
      });
    if (own.farm && m >= 0) {
      put(
        spr('fgate', () => L.gate()),
        1152,
        96,
        96,
        0
      );
      sc.lamps.push([1130, 6], [1172, 6]);
    }
    /* what is still growing there */
    for (const k in L.WILD) {
      const n = L.stage(g, k);
      if (n === 2) continue;
      const [x, y, w, h, c, s] = L.WILD[k],
        pulled = g.pulled || [];
      for (let i = 0; i < c; i++) {
        if ((n === 1 && i % 2) || (n >= 0 && i % 5 === 0)) continue;
        const X = round(x + 14 + rnd(i, s, 1) * (w - 28)),
          Y = round(y + 22 + rnd(i, s, 2) * (h - 30));
        if (n >= 0 && L.PULL[k].some(q => hypot(q[0] - X, q[1] - Y) < 26)) continue;
        if (n >= 0 && k === 'meadow' && Y > 204 && Y < 250) continue;
        if (n >= 0 && k === 'field' && Math.abs(X - 480) < 26) continue;
        if (!see(X, Y)) continue;
        i % 3
          ? put(
              spr('br' + se + (i % 5), () => L.bramble(i % 5, se)),
              X,
              Y,
              Y,
              15
            )
          : bush(X, Y, i);
      }
      if (n >= 0)
        L.PULL[k].forEach(([X, Y], i) => {
          if (!pulled.includes(k + i))
            put(
              spr('br' + se + (i % 5), () => L.bramble(i % 5, se)),
              X,
              Y,
              Y,
              15
            );
        });
    }
    const soft = [],
      tuft = (x, y, w, h, n, s) => {
        for (let i = 0; i < n; i++) soft.push([x + rnd(i, s, 5) * w, y + rnd(i, s, 6) * h, i]);
      },
      tree = (x, y, i) =>
        put(
          spr('tr' + se + (i % 6), () => LL.tree(se, 2 + (i % 6), 20 + (i % 6))),
          x,
          y,
          y,
          14,
          1
        ),
      lamp = (x, y) => {
        put(
          spr('lamp', () => LL.lamp()),
          x,
          y,
          y,
          4,
          8
        );
        sc.lamps.push([x, y - 46]);
      };
    if (m === 2) {
      tuft(980, 258, 440, 280, 46, 6);
      tree(1406, 330, 1);
      tree(1000, 524, 2);
      tree(1408, 520, 4);
      lamp(1140, 254);
      lamp(1350, 254);
    }
    if (f === 2) {
      tuft(30, 590, 900, 236, 64, 4);
      lamp(420, 772);
      lamp(740, 772);
      tree(30, 630, 1);
      tree(934, 650, 3);
      tree(120, 836, 5);
      tree(560, 640, 0);
    }
    if (o === 2) {
      tuft(980, 590, 440, 236, 44, 8);
      lamp(1030, 768);
      lamp(1330, 768);
      const n = S.trees(g);
      L.trees.forEach(([x, y], i) => {
        if (i < max(3, n))
          put(
            spr('ap' + se + (i % 4), () => L.apple(se, i % 4)),
            x,
            y,
            y,
            14,
            1
          );
      });
      put(
        spr('bench', () => T.bench()),
        1184,
        800,
        800,
        24,
        52
      );
    }
    /* buildings that are finished */
    const look = k => S.lookOf(g, k),
      house = (k, c, lampAt = 46) => {
        const [x, y] = L.at(g, k),
          w = L.WIDE[k];
        put(c, x, y, y, w >> 1);
        sc.solids.push([x - w / 2, y - 38, w, 38]);
        if (lampAt) sc.lamps.push([x - w * 0.28, y - lampAt], [x + w * 0.28, y - lampAt]);
        if (g.ribbon && g.ribbon[k])
          put(
            spr('bow', () => L.bow()),
            x + (k === 'workshop' ? 26 : k === 'tea' ? 26 : 0),
            y - 6,
            y + 0.6
          );
      };
    if (own.workshop)
      house(
        'workshop',
        spr('ws' + se + look('workshop'), () => L.workshop(se, look('workshop')))
      );
    if (own.cottage) {
      house(
        'cottage',
        spr('cot' + se + look('cottage'), () => L.cottage(se, look('cottage')))
      );
      /* whoever's in there, looking out of the window. Not while they're still in the carrier */
      const r = (LL.Main || {}).due !== 'N' && (g.rab.find(r => r.pen === 'N' && !S.away(r)) || S.cotNew(g)[0]);
      if (r)
        sc.items.push({
          c: spr('cotr' + JSON.stringify(r.coat), () => {
            const q = new Px(22, 16),
              v = LL.rabbit(r.coat, 'loaf', 0.42, {});
            q.blit(v, 11 - (v.w >> 1), 16 - v.h);
            return q;
          }),
          x: 830 + 16,
          y: 706 - 36,
          z: 706.4
        });
    }
    if (own.tea) {
      house(
        'tea',
        spr('tea' + se + look('tea'), () => L.tea(se, look('tea')))
      );
      for (const [x, y, c] of [
        [182, 716, '#ee4630'],
        [234, 706, '#4a90bd'],
        [176, 806, '#4a90bd'],
        [244, 812, '#ee4630']
      ])
        put(
          spr('tab' + c, () => LL.stallTable(c)),
          x,
          y,
          y,
          16,
          26
        );
      for (const x of [146, 277])
        put(
          spr('bpost', () =>
            thing(6, 46, p => {
              p.rect(1, 1, 3, 44, WOOD[2]);
              p.rect(1, 1, 1, 44, WOOD[4]);
            })
          ),
          x,
          640,
          640,
          3,
          8
        );
      sc.items.push({ c: spr('bunt130', () => Gr.bunting(130)), x: 147, y: 596, z: 640.5 });
    }
    if (own.glass)
      house(
        'glass',
        spr('gls' + se + look('glass'), () => L.glass(se, look('glass'))),
        26
      );
    if (own.winter)
      house(
        'winter',
        spr('wng' + se, () => L.winter(se)),
        40
      );
    if (own.summer)
      house(
        'summer',
        spr('smh' + se, () => L.summer(se))
      );
    if (own.band) {
      house(
        'band',
        spr('bnd' + se, () => L.band(se)),
        0
      );
      for (const d of [-34, 0, 34]) sc.lamps.push([1184 + d, 722 - 70]);
      /* the boxes for the wedding, and the flowers once you've put them up (wedding.js) */
      const wed = (g.bs && g.bs.wed) || {};
      if (wed.st === 'here')
        for (const i of [0, 1, 2])
          put(
            spr('wbox' + (i % 2), () => LL.BandArt.box(i % 2)),
            1096 + [0, 26, 12][i],
            724 + [0, 3, 14][i],
            724 + [0, 3, 14][i]
          );
      if (wed.st === 'set')
        put(
          spr('posy' + wed.pick.flowers, () => LL.BandArt.posy(wed.pick.flowers)),
          1184,
          722,
          723
        );
    }
    if (own.play) L.run(sc, put, se, look('play'), spr, g);
    (g.specs || []).forEach((k, i) => {
      if (i && m === 2)
        house(
          k,
          spr('g' + k + se, () => Gr[k](se)),
          50
        );
    });
    /* the ones on the way */
    for (const b of S.building(g)) {
      if (b.k === 'poster') continue;
      const [x, y] = L.at(g, b.k),
        w = L.WIDE[b.k],
        h = b.k === 'play' ? 128 : b.k === 'farm' ? 12 : 36;
      if (b.k === 'farm') {
        put(
          spr('tim7', () => L.timber(7)),
          x + 46,
          y + 14,
          y + 14,
          20
        );
        continue;
      }
      if (b.at === 0) {
        for (const [a, c] of [
          [-w / 2, 0],
          [w / 2, 0],
          [-w / 2, -h],
          [w / 2, -h]
        ])
          put(
            spr('peg', () => L.peg()),
            x + a,
            y + c,
            y + c
          );
        const s = new Px(w, h + 2);
        s.rect(0, 0, w, 1, '#fff6df');
        s.rect(0, h, w, 1, '#fff6df');
        s.rect(0, 0, 1, h, '#fff6df');
        s.rect(w - 1, 0, 1, h, '#fff6df');
        sc.items.push({ c: spr('str' + w + h, () => s), x: x - w / 2, y: y - h - 6, z: y - h - 1 });
      } else if (b.at === 1)
        put(
          spr('base' + w, () => L.base(w)),
          x,
          y,
          y,
          0,
          w
        );
      else {
        put(
          spr('frm' + w, () => L.frame(w)),
          x,
          y,
          y,
          0
        );
        sc.solids.push([x - w / 2, y - 30, w, 30]);
      }
      put(
        spr('tim' + (8 - b.at * 2), () => L.timber(8 - b.at * 2)),
        x + w / 2 + (b.k === 'summer' ? -w - 24 : 26),
        y + 6,
        y + 6,
        20
      );
    }
    /* the ones that could be next */
    if (g.opening >= 9 && !grown)
      for (const k of S.signs(g)) {
        /* Mr Oddy's got a sign of his own there already */
        if (k === S.landSign(g)) continue;
        const [x, y] = L.sign(g, k);
        put(
          spr('stake', () => L.stake()),
          x,
          y,
          y,
          5,
          8
        );
      }
    /* grass and flowers go in last, and never through a wall */
    for (const [x, y, i] of soft) {
      if (
        !see(x, y) ||
        sc.solids.some(s => x > s[0] - 8 && x < s[0] + s[2] + 8 && y > s[1] - 4 && y < s[1] + s[3] + 10)
      )
        continue;
      put(
        i % 3
          ? spr('tu' + se + (i % 7), () => LL.tuft(se, i % 7))
          : spr('fl' + se + (i % 5), () => LL.flowers(se, i % 5)),
        x,
        y,
        y - 2
      );
    }
    /* where you cannot walk */
    const s = sc.solids;
    if (W === L.W) s.push([1430, 90, 40, H]);
    else s.push([950, 90, 200, H]);
    if (H === L.H) s.push([-30, 826, W + 60, 40], [-30, 556, 34, 300]);
    else s.push([-30, 536, W + 60, 120]);
    if (m >= 0) s.push([950, 90, 14, 106], [950, 266, 14, 292]);
    else if (W === L.W) s.push([950, 90, 480, 470]);
    if (f >= 0) s.push([-30, 538, 478, 24], [512, 538, 452, 24]);
    else if (H === L.H) s.push([-30, 538, 990, 300]);
    if (W === L.W && H === L.H) {
      if (o >= 0) s.push([956, 538, 394, 24], [1424, 538, 30, 24], [948, 556, 18, 146], [948, 780, 18, 60]);
      else s.push([948, 538, 500, 300]);
    } else if (W === L.W) s.push([950, 538, 500, 100]);
  };
  L.sign = (g, k) => {
    if (k === 'gate') return [100, 260];
    const [x, y] = L.at(g, k);
    return k === 'field'
      ? [480, 530]
      : k === 'play'
        ? [1210, 300]
        : k === 'garden'
          ? [742, 470]
          : k === 'farm'
            ? [1152, 112]
            : [x, y + 2];
  };
  /* the play run: two halves, with a little gate between them */
  L.run = (sc, put, se, look, spr, g) => {
    const [x, y, w, h] = L.PLAY,
      tint = q => {
        const to = {
          white: ['#8a94a0', '#a9b4be', '#c3d0d8', '#e6edf0', '#ffffff'],
          green: ['#234a34', '#2c5f40', '#3f7a58', '#5a9a72', '#8cc49c']
        }[look];
        if (!to) return q;
        const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)),
          m = WOOD.map(hx),
          t = to.map(hx);
        for (let i = 0; i < q.d.length; i += 4) {
          const k = m.findIndex(c => c[0] === q.d[i] && c[1] === q.d[i + 1] && c[2] === q.d[i + 2]);
          if (k >= 0) {
            const c = t[min(k, t.length - 1)];
            q.d[i] = c[0];
            q.d[i + 1] = c[1];
            q.d[i + 2] = c[2];
          }
        }
        return q;
      };
    sc.items.push(
      {
        c: spr('prB' + se + look, () => {
          const q = new Px(w + 8, h + 34);
          LL.runParts.runBack(q, 4, 27, w, h, se);
          return tint(q);
        }),
        x: x - 4,
        y: y - 27,
        z: y - 26
      },
      {
        c: spr('prF' + look, () => {
          const q = new Px(w + 8, h + 34);
          LL.runParts.runFront(q, 4, 27, w, h);
          return tint(q);
        }),
        x: x - 4,
        y: y - 27,
        z: y + h + 1
      }
    );
    sc.items.push({
      c: spr('prM' + look, () => {
        const q = new Px(4, h - 6);
        q.rect(0, 0, 4, h - 6, INK);
        q.rect(1, 1, 2, h - 8, WOOD[3]);
        for (let j = 4; j < h - 8; j += 9) q.rect(1, j, 2, 1, WOOD[1]);
        return tint(q);
      }),
      x: x + w / 2 - 2,
      y: y + 4,
      z: y + 3
    });
    for (const [k, a, b] of [
      ['digbox', 32, 104],
      ['digbox', 152, 106]
    ])
      put(
        spr(k, () => L[k]()),
        x + a,
        y + b,
        y + b - 6
      );
    for (const [a, b] of [
      [92, 42],
      [208, 40]
    ])
      put(
        spr('ramp', () => L.ramp()),
        x + a,
        y + b,
        y + b - 2
      );
    for (const [a, b] of [
      [36, 48],
      [156, 52]
    ])
      put(
        spr('tunnel', () => LL.tunnel()),
        x + a,
        y + b,
        y + b - 4,
        17
      );
    sc.solids.push([x - 4, y - 24, w + 8, h + 26]);
    if (g.ribbon && g.ribbon.play)
      put(
        spr('bow', () => L.bow()),
        x + w / 2,
        y - 6,
        y + h + 2
      );
  };
  /* where each half is, for the rabbits in it */
  L.box = side => {
    const [x, y] = L.PLAY,
      a = side === 'R' ? 120 : 0;
    return {
      play: 1,
      x0: x + a + 16,
      y0: y + 36,
      x1: x + a + 104,
      y1: y + 116,
      hay: [x + a + 100, y + 60],
      water: [x + a + 100, y + 78],
      tray: [0, 0],
      pile: [x + a + 60, y + 90],
      far: [x + a + 20, y + 70],
      hut: [x + a + 34, y + 44],
      dig: [x + a + 32, y + 100],
      look: [x + a + 100, y + 26],
      tube: [x + a + 36, y + 47],
      sun: [x + a + 74, y + 92]
    };
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
