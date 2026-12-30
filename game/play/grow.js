/* The Lucky Lop: what the yard grows into. Every drawing here belongs to something the player worked for */
(LL => {
  const { Px, INK, WOOD, thing, rnd, planks, text } = LL,
    Gr = (LL.Grow = {});
  /* a tiled roof, a sign, a warm window */
  const tiles = (p, x, y, w, h, c, se) => {
    if (p.tiles) return p.tiles(x, y, w, h, c, se);
    const W = ['#b9c8da', '#e8eff5', '#ffffff'];
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const k = j % 6,
          e = k === 5 || (i + (((j / 6) | 0) % 2) * 5) % 10 === 0;
        p.set(
          x + i,
          y + j,
          se === 'winter' && j < h - 7 ? (e ? W[0] : k === 0 ? W[2] : W[1]) : e ? c[0] : k === 0 ? c[2] : c[1]
        );
      }
    p.rect(x - 1, y + h - 1, w + 2, 2, c[0]);
  };
  const sign = (p, t, y, c = '#111111', mid = p.w >> 1) => {
    const w = LL.width(t) + 7,
      x = Math.round(mid - w / 2);
    p.rect(x, y, w, 12, '#fff6df');
    p.rect(x, y + 11, w, 1, '#d9c39a');
    p.rect(x, y, w, 1, '#ffffff');
    text(p, t, x + 4, y + 2, c);
  };
  const win = (p, x, y, w, h, glass = '#33506e') => {
    p.rect(x, y, w, h, '#f4ead2');
    p.rect(x + 2, y + 2, w - 4, h - 4, glass);
    p.rect(x + 2, y + 2, w - 4, 1, '#ffffff', 0.25);
    p.rect(x + (w >> 1) - 1, y + 2, 2, h - 4, '#f4ead2');
    if (LL.glass) LL.glass(p, x + 2, y + 2, w - 4, h - 4);
    p.rect(x - 1, y + h, w + 2, 2, WOOD[1]);
  };
  const door = (p, x, y, w, h, c) => {
    p.rect(x, y, w, h, '#f4ead2');
    planks(p, x + 2, y + 2, w - 4, h - 2, c, 1, 6);
    p.rect(x + w - 6, y + (h >> 1) + 1, 2, 3, '#ffd400');
  };
  const BLUE = ['#24507a', '#2f6a94', '#4a90bd', '#79b9dc', '#a7d8ee'],
    RED = ['#7a2422', '#8f2a28', '#b13a30', '#cf5f4a', '#ee8f74'],
    CREAM = ['#8a6438', '#b98a55', '#dcb079', '#ecca98', '#f8e3bd'],
    WHITE = ['#9fb0bd', '#c3d0d8', '#e6edf0', '#f5f8f9', '#ffffff'],
    YELL = ['#a8741c', '#cf9a2e', '#ecc054', '#f7d987', '#fdedbd'];

  Gr.kit = { tiles, sign, win, door, BLUE, RED, CREAM, WHITE, YELL };
  /* the helpers' hut: a kettle, two mugs and a door that sticks */
  Gr.hut = se =>
    thing(82, 84, p => {
      p.rect(62, 0, 6, 12, '#66718a');
      p.rect(60, 0, 10, 2, '#8c97aa');
      planks(p, 5, 34, 72, 47, CREAM, 1, 7);
      tiles(p, 3, 5, 76, 31, ['#2b4f57', '#3f6f7a', '#5b929c'], se);
      sign(p, 'Helpers', 17, '#24507a');
      win(p, 10, 44, 28, 21, '#ffd98a');
      for (const [x, c] of [
        [15, '#4a90bd'],
        [27, '#ee4630']
      ]) {
        p.rect(x, 57, 6, 6, c);
        p.rect(x, 57, 6, 1, '#ffffff', 0.6);
        p.rect(x + 6, 58, 1, 3, c);
      }
      door(p, 49, 46, 21, 35, BLUE);
      p.rect(12, 70, 24, 6, WOOD[2]);
      p.rect(12, 70, 24, 1, WOOD[4]);
      /* the hook she asked for, and what's on it */
      p.rect(41, 48, 5, 2, '#8a6438');
      p.set(43, 50, '#f0b429');
      p.set(44, 51, '#f0b429');
      p.set(43, 52, '#c98d1e');
      p.rect(41, 54, 5, 6, '#efb92e');
      p.rect(41, 54, 5, 1, '#ffe58a');
      p.rect(45, 55, 1, 5, '#c98d1e');
      p.rect(43, 52, 1, 2, '#c98d1e');
      p.rect(42, 56, 2, 2, '#c4453a');
    });
  /* the van. It has a dent. The dent has a name */
  LL.van = Gr.van = () =>
    thing(92, 54, p => {
      const w = ['#b9bdc6', '#dcdfe4', '#f4f3ee', '#ffffff'];
      p.rect(3, 8, 60, 33, w[2]);
      p.rect(4, 6, 58, 3, w[3]);
      p.rect(3, 38, 60, 3, w[0]);
      for (let j = 0; j < 14; j++) p.rect(62, 12 + j, 10 + j * 0.55, 1, w[2]);
      p.rect(62, 25, 25, 16, w[2]);
      p.rect(62, 38, 26, 3, w[0]);
      for (let j = 0; j < 11; j++) p.rect(65, 14 + j, 6 + j * 0.55, 1, j < 2 ? '#d5eef7' : '#6fa9cc');
      p.rect(3, 30, 84, 4, '#ee4630');
      p.rect(3, 30, 84, 1, '#ff8a6e');
      p.rect(84, 26, 3, 4, '#ffe58a');
      p.rect(3, 26, 2, 4, '#c4453a');
      p.rect(85, 36, 5, 4, '#47506a');
      p.rect(1, 36, 4, 4, '#47506a');
      p.rect(62, 9, 1, 31, w[0]);
      p.rect(60, 27, 3, 1, '#47506a');
      text(p, WORDS.grow.theLucky, 7, 11, '#a93325');
      text(p, 'Lop', 7, 20, '#a93325');
      [
        '....RRRRR....',
        '..RRRRRRRRR..',
        '.RRRRRRRRRRR.',
        'RRwRRRRRRRwRR',
        'RRwRRRRRRRwRR',
        'RRwRWRRRWRwRR',
        'RRwRRRRRRRwRR',
        'RRwRRRWRRRwRR',
        'RRwRRWWWRRwRR',
        'RR.RRRRRRR.RR',
        '.R..RRRRR..R.'
      ].forEach((l, j) =>
        [...l].forEach((k, i) => k !== '.' && p.set(47 + i, 16 + j, k === 'R' ? '#c4453a' : '#f4f3ee'))
      );
      p.oval(12, 36, 5, 2, w[0]);
      p.oval(12, 35.4, 3, 1, '#9298a5');
      for (const x of [17, 71]) {
        p.oval(x, 42, 8.4, 8.4, INK);
        p.oval(x, 42, 6.8, 6.8, '#33303c');
        p.oval(x, 42, 3.4, 3.4, '#b9bdc6');
        p.oval(x, 42, 1.4, 1.4, '#66718a');
      }
    });
  /* chapter four: one of these three */
  Gr.care = se =>
    thing(100, 96, p => {
      planks(p, 5, 40, 90, 53, WHITE, 1, 9);
      tiles(p, 3, 5, 94, 37, ['#3d4f78', '#566b99', '#7f95c0'], se);
      sign(p, WORDS.grow.theCareRoom, 22, '#a93325');
      win(p, 9, 51, 26, 22, '#ffd98a');
      win(p, 65, 51, 26, 22, '#ffd98a');
      p.blit(LL.rabbit(globalThis.LD.STARS.clover.coat, 'loaf', 0.42, { eyes: 'shut' }), 66, 57);
      door(p, 39, 50, 22, 43, ['#1f5a48', '#2f7a5c', '#4a9d77', '#7cc49e', '#b5e3c8']);
      for (const f of [[4, '#ee4630']]) {
        p.oval(48, 62, 3, 3, f[1]);
        p.oval(53, 62, 3, 3, f[1]);
        for (let j = 0; j < 5; j++) p.rect(46 + j, 63 + j, 10 - j * 2, 1, f[1]);
      }
      for (const x of [9, 69]) {
        p.rect(x, 78, 20, 7, WOOD[2]);
        p.rect(x, 78, 20, 1, WOOD[4]);
        for (let i = 0; i < 6; i++) p.oval(x + 2 + i * 3.2, 77, 2, 2, ['#c79be0', '#ffffff', '#ff8fb0'][i % 3]);
      }
    });
  Gr.barn = se =>
    thing(112, 100, p => {
      for (let j = 0; j < 40; j++) {
        const w = j < 20 ? 34 + j * 2.1 : 76 + (j - 20) * 1.4;
        planks(p, Math.round(56 - w / 2), 6 + j, Math.round(w), 1, RED, 1, 7);
      }
      planks(p, 5, 45, 102, 52, RED, 1, 7);
      const edge = '#fff6df';
      for (let j = 0; j < 40; j++) {
        const w = j < 20 ? 34 + j * 2.1 : 76 + (j - 20) * 1.4,
          c = se === 'winter' ? '#ffffff' : edge;
        p.rect(Math.round(56 - w / 2) - 2, 5 + j, 4, 2, c);
        p.rect(Math.round(56 + w / 2) - 2, 5 + j, 4, 2, c);
      }
      p.rect(37, 3, 38, 4, se === 'winter' ? '#ffffff' : edge);
      p.rect(46, 14, 20, 15, edge);
      p.rect(48, 16, 16, 13, '#2a1c18');
      p.rect(49, 22, 14, 7, '#d5a946');
      p.rect(49, 22, 14, 1, '#fae39d');
      sign(p, WORDS.grow.friendshipBarn, 32, '#7a2422');
      p.rect(28, 48, 56, 49, edge);
      for (const x of [31, 57]) {
        planks(p, x, 51, 24, 46, ['#5e1c1b', '#7a2422', '#983029', '#b9503f', '#d5745c'], 1, 6);
        p.line(x, 51, x + 23, 96, edge);
        p.line(x + 1, 51, x + 24, 96, edge);
        p.line(x + 23, 51, x, 96, edge);
        p.line(x + 24, 51, x + 1, 96, edge);
        p.rect(x, 73, 24, 2, edge);
      }
      for (const x of [10, 90]) {
        p.rect(x, 80, 13, 16, '#d5a946');
        p.rect(x, 80, 13, 1, '#fae39d');
        p.rect(x + 3, 80, 1, 16, '#ee4630');
        p.rect(x + 9, 80, 1, 16, '#ee4630');
      }
    });
  Gr.class = se =>
    thing(104, 98, p => {
      p.rect(47, 0, 10, 10, WOOD[1]);
      p.oval(52, 6, 3, 3, '#ffd400');
      p.rect(45, 0, 14, 2, WOOD[3]);
      planks(p, 5, 42, 94, 53, YELL, 0, 8);
      tiles(p, 3, 9, 98, 35, ['#7a3a1f', '#a5542c', '#cf7c48'], se);
      sign(p, WORDS.grow.theClassroom, 24, '#24507a');
      win(p, 8, 51, 28, 25, '#cfe8f2');
      p.rect(11, 54, 22, 17, '#2c5f48');
      p.rect(11, 54, 22, 1, WOOD[3]);
      p.oval(20, 65, 4, 3, '#e3f3d3');
      p.oval(25, 62, 2, 2, '#e3f3d3');
      p.rect(24, 56, 1, 5, '#e3f3d3');
      p.rect(26, 56, 1, 5, '#e3f3d3');
      win(p, 69, 51, 28, 25, '#cfe8f2');
      for (const [x, c] of [
        [73, '#6b4a3a'],
        [81, '#f0b429'],
        [88, '#2a2430']
      ]) {
        p.oval(x + 1, 69, 3, 3, '#ffd8b4');
        p.rect(x - 2, 65, 6, 3, c);
      }
      door(p, 41, 52, 22, 43, RED);
      for (const x of [10, 74]) {
        p.rect(x, 82, 20, 3, WOOD[3]);
        p.rect(x + 2, 85, 2, 8, WOOD[1]);
        p.rect(x + 16, 85, 2, 8, WOOD[1]);
      }
    });
  /* solar panels and the cooling box, fixed to the shed */
  Gr.solar = () =>
    thing(64, 24, p => {
      for (let i = 0; i < 3; i++) {
        p.rect(1 + i * 21, 1, 20, 21, '#1b2f50');
        p.rect(2 + i * 21, 2, 18, 19, '#24406b');
        p.rect(2 + i * 21, 2, 18, 5, '#35598f');
        for (let k = 1; k < 3; k++) {
          p.rect(2 + i * 21 + k * 6 - 1, 2, 1, 19, '#6f8fc0');
          p.rect(2 + i * 21, 2 + k * 6, 18, 1, '#6f8fc0');
        }
      }
    });
  Gr.cool = () =>
    thing(24, 18, p => {
      p.rect(1, 1, 22, 15, '#e4e8ee');
      p.rect(1, 1, 22, 1, '#ffffff');
      p.oval(9, 9, 5.4, 5.4, '#8c93a5');
      p.oval(9, 9, 2, 2, '#3b3547');
      p.line(5, 6, 13, 12, '#66718a');
      p.line(13, 6, 5, 12, '#66718a');
      for (let k = 0; k < 4; k++) p.rect(17, 4 + k * 3, 4, 1, '#8c93a5');
    });
  /* Ivy's Garden */
  Gr.arch = se =>
    thing(64, 66, p => {
      for (const x of [6, 54]) {
        p.rect(x, 18, 4, 46, WOOD[1]);
        p.rect(x, 18, 1, 46, WOOD[3]);
      }
      for (let i = 0; i <= 44; i++) {
        const a = Math.PI - (i / 44) * Math.PI,
          x = 32 + Math.cos(a) * 24,
          y = 22 - Math.sin(a) * 15;
        p.rect(x - 1, y - 1, 4, 3, WOOD[2]);
      }
      const G =
        se === 'winter'
          ? ['#6f8a8c', '#93aeb0', '#dfe9ee']
          : se === 'autumn'
            ? ['#7a4a22', '#b06a2c', '#e2a64a']
            : ['#2c6a3c', '#4b9150', '#8ccb5d'];
      for (let i = 0; i < 46; i++) {
        const a = Math.PI - (i / 45) * Math.PI,
          x = 32 + Math.cos(a) * (24 + rnd(i, 1) * 5 - 2),
          y = 21 - Math.sin(a) * (16 + rnd(i, 2) * 4 - 2);
        p.oval(x, y, 3.2, 2.6, G[i % 3 === 0 ? 2 : i % 2]);
      }
      for (let i = 0; i < 34; i++) {
        const s = i % 2 ? 6 : 56;
        p.oval(s + rnd(i, 3) * 5 - 1, 24 + rnd(i, 4) * 36, 2.8, 2.6, G[i % 3 === 0 ? 2 : i % 2]);
      }
      if (se !== 'winter')
        for (let i = 0; i < 20; i++) {
          const a = Math.PI - rnd(i, 5) * Math.PI,
            side = i % 3 === 0,
            x = side ? (i % 2 ? 7 : 57) + rnd(i, 6) * 3 : 32 + Math.cos(a) * 25,
            y = side ? 26 + rnd(i, 7) * 32 : 21 - Math.sin(a) * 17;
          p.oval(x, y, 2, 2, ['#ff8fb0', '#fff6df', '#ee4630'][i % 3]);
          p.set(x, y, '#f0b429');
        }
    });
  Gr.border = (se, n = 0, w = 78) =>
    thing(w, 26, p => {
      p.oval(w / 2, 17, w / 2 - 2, 7.4, '#6e6a75');
      p.oval(w / 2, 16.4, w / 2 - 4, 5.8, se === 'winter' ? '#e2ebf2' : '#4b3029');
      const k = Math.round(w / 4.2);
      for (let i = 0; i < k; i++) {
        const a = (i / k) * 6.283;
        p.oval(w / 2 + Math.cos(a) * (w / 2 - 3), 17 + Math.sin(a) * 6.6, 2.6, 1.9, i % 2 ? '#afa8a0' : '#8f8a8c');
      }
      if (se === 'winter') {
        for (let i = 0; i < 12; i++) {
          const x = 8 + rnd(i, 1, n) * (w - 16),
            y = 9 + rnd(i, 2, n) * 7;
          p.line(x, y, x, y + 6, '#33714a');
          p.oval(x, y, 1.8, 2, '#ffffff');
        }
        return;
      }
      const C = {
        spring: ['#ffd400', '#ff8fb0', '#fff6df', '#b79be0'],
        summer: ['#ee4630', '#ffd400', '#8fa8ee', '#ff8fb0'],
        autumn: ['#cf6a2e', '#f0b429', '#a14b6f', '#e99a3f']
      }[se];
      for (let i = 0; i < w / 2.6; i++) {
        const x = 7 + rnd(i, 3, n) * (w - 14),
          y = 4 + rnd(i, 4, n) * 11;
        p.line(x, y, x, y + 7, i % 2 ? '#33714a' : '#4b9150');
        p.oval(x + 2, y + 4, 1.6, 1, '#74b155');
        p.oval(x, y, 2.2, 2, C[i % 4]);
        p.set(x, y, '#fff2a0');
      }
    });
  Gr.seat = () =>
    thing(98, 40, p => {
      p.oval(49, 28, 46, 10.6, '#8f8a8c');
      p.oval(49, 25, 46, 10.6, '#c9c2b8');
      p.oval(49, 24, 41, 8.6, '#ddd6ca');
      for (let i = 0; i < 9; i++) p.line(8 + i * 10, 21 + (i % 2) * 2, 12 + i * 10, 29 - (i % 2) * 2, '#b7afa4');
      p.oval(49, 21, 33, 9, '#8f2a28');
      p.oval(49, 18, 33, 9, '#c4453a');
      p.oval(49, 17, 27, 6.6, '#e0705c');
      for (const x of [18, 80]) p.oval(x, 18, 2.6, 2.6, '#ffd400');
    });
  Gr.gsign = () =>
    thing(58, 32, p => {
      p.rect(27, 14, 4, 16, WOOD[1]);
      planks(p, 2, 2, 54, 15, WOOD, 0, 7);
      text(p, WORDS.grow.ivysGarden, 4, 6, '#fff6df');
    });
  Gr.bath = () =>
    thing(26, 32, p => {
      p.oval(13, 28, 7, 2.6, '#8f8a8c');
      p.rect(11, 12, 4, 16, '#b7afa4');
      p.rect(11, 12, 1, 16, '#ddd6ca');
      p.oval(13, 11, 11, 4.4, '#8f8a8c');
      p.oval(13, 9, 11, 4.4, '#ddd6ca');
      p.oval(13, 9, 8.4, 3, '#4aa3d8');
      p.rect(8, 8, 4, 1, '#bfe6f7');
    });
  /* a number for every run, so "Run 3" means something */
  Gr.plate = n =>
    thing(13, 13, p => {
      p.rect(1, 1, 11, 11, '#fff6df');
      p.rect(1, 10, 11, 2, '#d9c39a');
      text(p, String(n), 7 - (LL.width(String(n)) >> 1), 2, '#a93325');
    });
  /* the spare crate, with its cover on */
  Gr.cover = () => {
    const p = new Px(96, 30);
    for (let j = 0; j < 26; j++)
      p.rect(
        3 - (j > 20 ? 1 : 0),
        2 + j,
        90 + (j > 20 ? 2 : 0),
        1,
        j === 0 ? '#a7d8ee' : j % 9 === 8 ? '#2f6a94' : '#4a90bd'
      );
    for (let i = 0; i < 10; i++) p.line(8 + i * 9, 4, 5 + i * 9, 27, '#3b7ba8');
    for (const x of [5, 47, 88]) p.oval(x, 25, 1.4, 1.4, '#fff6df');
    return p.outline(INK);
  };
  /* bunting between two posts, for the good chapters */
  Gr.bunting = (w = 120) => {
    const p = new Px(w, 30),
      C = ['#ee4630', '#ffd400', '#fff6df', '#8fd6f5', '#ff8fb0'],
      n = Math.round(w / 12);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        x = t * w,
        y = Math.round(3 + Math.sin(t * Math.PI) * 9);
      for (let j = 0; j < 8; j++) p.rect(Math.round(x - (4 - j / 2)), y + j, Math.max(1, 8 - j), 1, C[i % 5]);
    }
    p.outline(INK);
    for (let x = 0; x < w; x++) p.set(x, Math.round(2 + Math.sin((x / w) * Math.PI) * 9), INK);
    return p;
  };

  /* where things stand, the grass they need cleared, and the paths that lead to them */
  Gr.AT = { shop: [130, 508], van: [246, 506], hut: [402, 502], spec: [566, 506], garden: [742, 484] };
  Gr.built = (own, specs) => ({
    shop: !!own.shop,
    van: !!own.van,
    hut: !!own.hut,
    spec: (specs && specs[0]) || (own.care ? 'care' : own.barn ? 'barn' : own.class ? 'class' : ''),
    garden: !!own.garden
  });
  Gr.key = (own, specs) => {
    const b = Gr.built(own, specs);
    return [b.shop, b.van, b.hut, b.spec, b.garden].map(x => (x ? (x === true ? 1 : x) : 0)).join('');
  };
  /* true when a tree or a bush would be in the way */
  Gr.off = (own, x, y) => {
    const b = Gr.built(own),
      A = Gr.AT;
    for (const k in A)
      if (b[k]) {
        const [a, c] = A[k],
          w = k === 'garden' ? 104 : k === 'spec' ? 74 : 62;
        if (Math.abs(x - a) < w && y > c - (k === 'garden' ? 66 : 96) && y < c + 58) return 1;
      }
    return 0;
  };
  Gr.paths = own => {
    const b = Gr.built(own),
      l = [];
    if (b.shop || b.van)
      l.push([
        [
          [92, 236],
          [96, 300],
          [92, 400],
          [104, 516],
          [250, 520]
        ],
        8
      ]);
    if (b.shop || b.van || b.hut || b.spec) {
      if (b.hut || b.spec)
        l.push([
          [
            [470, 350],
            [474, 420],
            [440, 516]
          ],
          8
        ]);
      if (b.hut)
        l.push([
          [
            [440, 514],
            [398, 514]
          ],
          8
        ]);
      if (b.spec)
        l.push([
          [
            [474, 420],
            [560, 518],
            [600, 518]
          ],
          8
        ]);
      if ((b.shop || b.van) && (b.hut || b.spec))
        l.push([
          [
            [250, 520],
            [398, 516]
          ],
          7
        ]);
    }
    if (b.garden)
      l.push([
        [
          [701, 366],
          [738, 420],
          [742, 446]
        ],
        8
      ]);
    return l;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
