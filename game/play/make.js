/* The Lucky Lop: making something for the stall. Baking happens in Brenda's kitchen next door, everything else
   at the work table in the yard. Half a minute, one thumb, and it looks the way you made it when it is sold */
(LL => {
  const { Px, thing, INK, WOOD, rnd } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    Gd = LL.goods,
    L = LL.Land;
  const { min, max, round, floor, sin, cos, PI, abs, hypot } = Math,
    G = () => M.g,
    soft = C.art.soft,
    pic = (k, f) => W.spr('make:' + k, f),
    { btn, row } = P.h,
    low = UI.low,
    clamp = (v, a = 0, b = 1) => max(a, min(b, v));

  /* ---------- the choices ---------- */
  const ICE = {
      pink: ['#ff8fb0', '#ffd2de', '#d76489'],
      cream: ['#fff2dc', '#ffffff', '#dcc7a0'],
      blue: ['#a7d8ee', '#e2f4fc', '#6faccb'],
      lemon: ['#ffe58a', '#fff7cf', '#d9b13f']
    },
    ICEN = ['pink', 'cream', 'blue', 'lemon'];
  const CLOTH = ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a', '#ff8fb0', '#fff6df'],
    CLOTHN = ['red', 'yellow', 'blue', 'green', 'pink', 'white'],
    POT = ['#ee4630', '#4a90bd', '#ffd400', '#6cb36a', '#ff8fb0', '#c9764a'],
    PAPER = ['#a7d8ee', '#fff2a0', '#b9e0a5', '#ffc9d6', '#d9c7ea'];
  const HERBS = {
    mint: ['Mint', ['#2f6a3c', '#43854a', '#5fa75a', '#86c86e']],
    basil: ['Basil', ['#3a7a3a', '#55a04a', '#7cc25c', '#a5d97e']],
    parsley: ['Parsley', ['#24573a', '#2f7a45', '#4b9a50', '#6cb95f']],
    thyme: ['Thyme', ['#4b6a55', '#67876b', '#8aa786', '#b3c9a4']]
  };
  /* what somebody says when they buy it. It has to be true of the one you made */
  D.MADEHEARD = {
    cup: m =>
      m.o && m.o.c && m.o.c.some(x => x && x[0] === 'pink') ? WORDS.make.thePinkOnePlease : WORDS.make.didYouIceAll,
    slice: () => WORDS.make.isThereACorner,
    whole: () => WORDS.make.isItForThe,
    card: m => (m.o && m.o.k === 0 ? WORDS.make.didYouMakeThe : WORDS.make.iAmSendingOne),
    pot: m => (m.o && m.o.p && m.o.p.some(x => x[1] === 3) ? WORDS.make.itHasAFace : WORDS.make.iHaveNothingTo),
    flags: m =>
      m.o && m.o.p ? WORDS.make.itGoesAndThen(m.o.p.map(i => CLOTHN[i]).join(', ')) : WORDS.make.howLongIsIt,
    herb: () => WORDS.make.isItTheSort,
    bag: () => WORDS.make.didYouGrowThese,
    toy: () => WORDS.make.whichPartDoThey
  };

  /* ---------- things to bake with ---------- */
  const sack = (c, d, w, mark) =>
    soft(38, 42, p => {
      p.rect(6, 8, 26, 32, c);
      p.rect(6, 8, 5, 32, '#ffffff', 0.45);
      p.rect(27, 8, 5, 32, d);
      for (let i = 0; i < 6; i++) p.rect(6 + i * 4.6, 5 + (i % 2), 4, 4, c);
      p.rect(6, 9, 26, 1, d);
      p.rect(10, 18, 18, 14, w);
      mark(p);
    });
  const FOOD = {
    flour: () =>
      sack('#f6efe0', '#d6c8a8', '#ffffff', p => {
        for (let i = 0; i < 4; i++) {
          p.rect(18, 20 + i * 3, 2, 2, '#c98d1e');
          p.rect(15 + (i % 2), 20 + i * 3, 2, 2, '#e3b04a');
          p.rect(21 - (i % 2), 20 + i * 3, 2, 2, '#e3b04a');
        }
      }),
    sugar: () =>
      sack('#a7d8ee', '#6faccb', '#ffffff', p => {
        for (const [a, b] of [
          [12, 21],
          [19, 21],
          [15, 26],
          [22, 26]
        ]) {
          p.rect(a, b, 5, 4, '#e6ebf2');
          p.rect(a, b, 5, 1, '#ffffff');
          p.rect(a, b + 3, 5, 1, '#b9c4d2');
        }
      }),
    eggs: () =>
      soft(44, 28, p => {
        for (const [x, y] of [
          [9, 11],
          [19, 11],
          [29, 11],
          [14, 13],
          [24, 13],
          [34, 13]
        ]) {
          p.oval(x, y, 5, 7, '#eab98c');
          p.oval(x - 1.4, y - 2, 2, 3, '#fbe0c4');
        }
        p.rect(3, 14, 38, 11, '#a9a3a8');
        p.rect(3, 14, 38, 2, '#c9c4c8');
        for (let i = 0; i < 6; i++) p.oval(8 + i * 5.8, 15, 3, 2, '#8c868b');
      }),
    butter: () =>
      soft(44, 26, p => {
        p.rect(4, 9, 36, 14, '#ffe58a');
        p.rect(4, 9, 36, 3, '#fff7cf');
        p.rect(4, 20, 36, 3, '#d9b13f');
        p.rect(18, 8, 23, 16, '#e6ebf2');
        p.rect(18, 8, 23, 3, '#ffffff');
        for (let i = 0; i < 5; i++) p.rect(20 + i * 4, 12, 1, 11, '#b9c4d2');
        p.rect(13, 9, 1, 14, '#e3c04e');
      }),
    oats: () =>
      soft(34, 42, p => {
        p.rect(6, 9, 22, 31, '#e8d6ac');
        for (let i = 0; i < 60; i++)
          p.oval(8 + rnd(i, 1, 60) * 18, 15 + rnd(i, 2, 60) * 23, 2, 1, ['#d2b276', '#f6e8c6', '#c09a5a'][i % 3]);
        p.rect(6, 9, 4, 31, '#ffffff', 0.55);
        p.rect(5, 4, 24, 7, '#c4453a');
        p.rect(5, 4, 24, 2, '#ff8a6e');
      }),
    syrup: () =>
      soft(34, 38, p => {
        p.rect(4, 8, 26, 28, '#4b9150');
        p.rect(4, 8, 5, 28, '#86c86e');
        p.rect(26, 8, 4, 28, '#2f6a3c');
        p.oval(17, 8, 13, 3, '#cbd2de');
        p.oval(17, 7.6, 9, 1.8, '#d99a2a');
        p.oval(17, 23, 9, 7, '#ffd98a');
        p.oval(17, 23, 6, 4, '#d99a2a');
        p.rect(27, 7, 2, 9, '#d99a2a');
      }),
    carrots: () =>
      soft(46, 40, p => {
        for (const [x, a] of [
          [12, -2],
          [22, 0],
          [32, 2]
        ]) {
          for (let j = 0; j < 22; j++)
            p.rect(
              x - 4 + j * 0.18 + a * j * 0.12,
              15 + j,
              max(1, 8 - j * 0.34),
              1,
              j % 6 === 4 ? '#c9601d' : '#f08a3a'
            );
          for (let i = -2; i < 3; i++) p.line(x, 15, x + i * 3, 3 + abs(i) * 2, i % 2 ? '#43854a' : '#6cb36a');
        }
      }),
    /* the ones that don't belong. They're all food, only not in a cake */
    fish: () =>
      soft(32, 32, p => {
        p.rect(5, 8, 22, 22, '#e3a58c');
        p.rect(5, 8, 4, 22, '#f8d3c2');
        p.rect(24, 8, 3, 22, '#b9745c');
        p.rect(5, 28, 22, 2, '#b9745c');
        p.rect(4, 3, 24, 6, '#d5a946');
        p.rect(4, 3, 24, 2, '#ffe9a0');
        p.rect(7, 13, 18, 11, '#fffaf0');
        p.oval(15, 18.5, 5, 3, '#4a90bd');
        p.rect(20, 16, 2, 6, '#4a90bd');
        p.rect(19, 17, 1, 4, '#4a90bd');
        p.set(12, 18, INK);
      }),
    cat: () =>
      soft(36, 30, p => {
        p.rect(4, 6, 28, 21, '#80609a');
        p.rect(4, 6, 4, 21, '#b493cb');
        p.rect(28, 6, 4, 21, '#5b3f7a');
        p.oval(18, 6, 14, 3, '#cbd2de');
        p.oval(18, 5.6, 11, 1.8, '#eef2f7');
        p.rect(17, 3, 5, 2, '#8c97aa');
        p.oval(18, 27, 14, 2, '#8c97aa');
        p.oval(18, 17, 7, 6, '#ffe58a');
        for (const s of [-1, 1])
          for (let j = 0; j < 4; j++) p.rect(18 + s * 5 - (s < 0 ? 0 : j), 9 + j, 1 + j, 1, '#ffe58a');
        for (const x of [15, 20]) p.rect(x, 15, 2, 3, INK);
        p.rect(17, 19, 2, 1, '#e08a8f');
      }),
    gravy: () =>
      soft(50, 32, p => {
        p.oval(24, 27, 17, 3, '#d9cdb4');
        p.oval(24, 25, 14, 3, '#fffaf0');
        for (let j = 0; j < 14; j++) p.rect(8 + j * 0.7, 11 + j, 32 - j * 1.3, 1, j > 10 ? '#d9cdb4' : '#fffaf0');
        for (let i = 0; i < 9; i++) p.rect(2 + i, 9 + i * 0.5, 2, 5, '#fffaf0');
        p.oval(23, 11, 17, 4, '#fffaf0');
        p.oval(23, 11, 14, 2.6, '#6b3f22');
        p.oval(20, 10.6, 7, 1.2, '#93602f');
        for (let a = -1.5; a < 1.6; a += 0.05) p.rect(39 + cos(a) * 7, 15 + sin(a) * 6, 2, 2, '#fffaf0');
        p.rect(12, 17, 20, 1, '#79b9dc');
      }),
    sprout: () =>
      soft(48, 32, p => {
        for (const [x, y] of [
          [16, 13],
          [27, 11],
          [36, 14],
          [10, 22],
          [21, 22],
          [32, 23],
          [41, 23]
        ]) {
          p.oval(x, y, 6, 6, '#4b8a3a');
          p.oval(x - 1, y - 1, 5, 5, '#7ab850');
          p.oval(x - 2, y - 2, 2.6, 2.8, '#b4dc7e');
          p.line(x - 1, y - 5, x, y + 4, '#d5eca8');
          p.line(x, y, x + 3, y - 3, '#d5eca8');
        }
      }),
    onion: () =>
      soft(32, 44, p => {
        p.rect(4, 10, 24, 32, '#d9a24a');
        p.rect(4, 10, 24, 5, '#f0d08a');
        for (const [x, y] of [
          [10, 20],
          [20, 19],
          [15, 28],
          [24, 28],
          [9, 36],
          [19, 37]
        ]) {
          p.oval(x, y, 4.6, 4.4, '#e8d6ac');
          p.oval(x - 1, y - 1, 3, 3, '#fffaf0');
          p.line(x, y - 4, x, y + 3, '#d2b276');
        }
        p.rect(4, 10, 3, 32, '#ffffff', 0.5);
        p.rect(3, 3, 26, 8, '#4b9150');
        p.rect(3, 3, 26, 2, '#86c86e');
        for (let i = 0; i < 6; i++) p.rect(5 + i * 4, 6, 1, 4, '#2f6a3c');
      }),
    sardine: () =>
      soft(50, 28, p => {
        p.rect(4, 12, 42, 13, '#cbd2de');
        p.rect(4, 12, 42, 2, '#ffffff');
        p.rect(4, 22, 42, 3, '#8c97aa');
        p.rect(4, 15, 42, 6, '#c4453a');
        p.rect(4, 15, 42, 1, '#ff8a6e');
        for (let i = 0; i < 4; i++) {
          p.oval(13 + i * 8, 10, 3.4, 4, '#8fb3c9');
          p.oval(12 + i * 8, 9, 1.6, 2.4, '#dbe8f2');
          for (const s of [-1, 1]) p.line(13 + i * 8, 6, 13 + i * 8 + s * 3, 2, '#5f87a0');
        }
        p.oval(41, 8, 5, 4, '#8c97aa');
        p.oval(41, 8, 3, 2.2, '#eef2f7');
      }),
    cheese: () =>
      soft(46, 36, p => {
        for (let i = 0; i < 38; i++) p.rect(4 + i, 24 - i * 0.36, 1, 10 + i * 0.36 - 3, i > 34 ? '#d9c06a' : '#fbeec0');
        for (let i = 0; i < 38; i++) p.rect(4 + i, 24 - i * 0.36, 1, 3, '#fff9df');
        for (let i = 0; i < 26; i++) {
          const x = 14 + rnd(i, 1, 98) * 25,
            y = 31 - rnd(i, 2, 98) * (x - 6) * 0.4;
          p.rect(x, y, 2 + rnd(i, 3, 98) * 3, 1, i % 3 ? '#5f87a0' : '#3f6a86');
        }
        for (const [x, y] of [
          [12, 9],
          [22, 5],
          [33, 3]
        ])
          for (let j = 0; j < 7; j++) p.set(x + sin(j * 1.2) * 1.6, y + j, '#8aa05a');
      }),
    peas: () =>
      soft(36, 36, p => {
        p.rect(5, 10, 26, 23, '#4b9150');
        p.rect(5, 10, 4, 23, '#86c86e');
        p.rect(27, 10, 4, 23, '#2f6a3c');
        p.rect(5, 15, 26, 2, '#fffaf0');
        p.rect(5, 27, 26, 2, '#fffaf0');
        for (let i = 0; i < 4; i++) {
          p.oval(10 + i * 5.4, 22, 2.4, 2.4, '#d8ec8d');
          p.set(9 + i * 5.4, 21, '#ffffff');
        }
        p.oval(18, 10, 13, 3.4, '#cbd2de');
        p.oval(18, 9, 11, 3, '#8dae3e');
        p.oval(15, 7.6, 6, 2.6, '#b4cf5c');
        p.oval(22, 8, 3, 1.6, '#a4c34e');
        p.oval(18, 33, 13, 2, '#8c97aa');
      }),
    relish: () =>
      soft(24, 46, p => {
        p.rect(5, 17, 14, 27, '#4a2a1c');
        p.rect(5, 17, 3, 27, '#8a5a3c');
        for (let j = 0; j < 6; j++) p.rect(5 + (6 - j) * 0.6, 12 + j, 14 - (6 - j) * 1.2, 1, '#4a2a1c');
        p.rect(9, 6, 6, 8, '#4a2a1c');
        p.rect(8, 2, 8, 6, '#2f6a94');
        p.rect(8, 2, 8, 2, '#79b9dc');
        p.rect(5, 23, 14, 14, '#fff2dc');
        p.rect(5, 23, 14, 2, '#c4453a');
        p.rect(5, 35, 14, 2, '#c4453a');
        p.oval(12, 30, 3.4, 3, '#c4453a');
        p.rect(11, 26, 2, 2, '#43855a');
      }),
    mustard: () =>
      soft(26, 42, p => {
        p.rect(5, 16, 16, 24, '#f3c23c');
        p.rect(5, 16, 4, 24, '#ffe58a');
        p.rect(18, 16, 3, 24, '#c98d1e');
        p.rect(5, 12, 16, 5, '#c98d1e');
        p.rect(5, 12, 16, 2, '#ffe58a');
        for (let j = 0; j < 9; j++) p.rect(13 - 1 - j * 0.3, 3 + j, 2 + j * 0.6, 1, '#c98d1e');
        p.rect(8, 22, 10, 11, '#fffaf0');
        p.oval(13, 27, 3, 3.6, '#e0a020');
      })
  };
  const SILLY = ['fish', 'sprout', 'relish', 'cat', 'peas', 'mustard', 'cheese', 'gravy', 'onion', 'sardine'];
  /* next door's cat, up on the outside windowsill. e: 0 watching, 1 a slow blink */
  const catFace = e =>
    soft(40, 34, p => {
      for (const s of [-1, 1])
        for (let j = 0; j < 9; j++) {
          p.rect(20 + s * 9 - (s < 0 ? 4 : j - 4), 2 + j, 1 + j, 1, '#d9822b');
          if (j > 3) p.rect(20 + s * 9 - (s < 0 ? 2 : j - 6), 2 + j, j - 3, 1, '#f4b3c2');
        }
      p.oval(20, 18, 15, 11.5, '#d9822b');
      p.oval(18, 16, 11, 8, '#e8983f');
      for (const x of [-4, 0, 4]) p.rect(20 + x - 1, 7 + abs(x) * 0.3, 2, 5, '#b9641c');
      for (const s of [-1, 1]) for (const y of [17, 21]) p.rect(20 + s * 12 - 2, y, 4, 1, '#b9641c');
      p.oval(20, 24, 7.5, 5, '#fff2dc');
      p.rect(18, 21, 4, 2, '#e08a8f');
      p.rect(20, 23, 1, 3, INK);
      p.rect(17, 26, 3, 1, INK);
      p.rect(21, 26, 3, 1, INK);
      for (const s of [-1, 1]) {
        const x = 20 + s * 6.5;
        if (e) p.rect(x - 3, 17, 6, 1, INK);
        else {
          p.oval(x, 16.5, 3.6, 3.9, '#fff2a0');
          p.oval(x, 17, 2.7, 3.2, INK);
          p.rect(x - 2, 14, 2, 2, '#ffffff');
        }
        for (const y of [-1, 1]) p.line(20 + s * 8, 24 + y, 20 + s * 17, 23 + y * 3, '#ffffff');
        p.oval(20 + s * 7, 31, 4, 2.6, '#fff2dc');
      }
    });

  /* ---------- places ---------- */
  /* Brenda's kitchen: a window, a shelf of jars, and an oven that is always warm */
  const kitchen = (w, h, bare) => {
    const ty = round(h * 0.46),
      p = new Px(w, h);
    p.rect(0, 0, w, ty, '#fbeccb');
    for (let x = 0; x < w; x += 24) p.rect(x, 0, 12, ty, '#fff6df');
    for (let x = 0; x < w; x += 15)
      for (let y = ty - 34; y < ty; y += 12) {
        p.rect(x, y, 14, 11, (x / 15 + y) % 5 ? '#e2f4fc' : '#a7d8ee');
        p.rect(x, y, 14, 1, '#ffffff');
      }
    p.rect(0, ty - 36, w, 2, '#6faccb');
    const wx = round(w * 0.5 - 40);
    p.rect(wx - 4, 8, 88, 70, WOOD[2]);
    /* the glass: LL.Weather.view shows through it */
    LL.Weather.hole(p, wx, 12, 80, 62);
    p.rect(wx + 38, 12, 3, 62, '#fffaf0');
    p.rect(wx, 40, 80, 3, '#fffaf0');
    p.rect(wx - 8, 76, 96, 5, '#fffaf0');
    for (let i = 0; i < 9; i++) p.oval(wx + i * 10, 12, 6, 6, i % 2 ? '#ffffff' : '#ff8fb0');
    pot1(p, wx + 66, 76, 0.6, '#c9764a', 0, ['#43854a', '#5fa75a', '#86c86e', '#2f6a3c']);
    const sx = round(w * 0.78);
    p.rect(sx, 52, 100, 4, WOOD[3]);
    p.rect(sx, 56, 100, 2, WOOD[1]);
    [
      ['#d9a65a', 16, 20],
      ['#ee4630', 14, 16],
      ['#a7d8ee', 18, 22],
      ['#6cb36a', 13, 14]
    ].forEach(([c, a, b], i) => {
      p.rect(sx + 7 + i * 23, 52 - b, a, b, c);
      p.rect(sx + 7 + i * 23, 52 - b, 3, b, '#ffffff', 0.5);
      p.rect(sx + 6 + i * 23, 49 - b, a + 2, 4, '#8c97aa');
    });
    const ox = round(w * 0.04);
    if (!bare) {
      p.rect(ox, 58, 76, ty - 58, INK);
      p.rect(ox + 1, 59, 74, ty - 60, '#fffaf0');
      p.rect(ox + 1, 59, 74, 4, '#ffffff');
      for (let i = 0; i < 4; i++) p.oval(ox + 13 + i * 17, 70, 4, 4, '#47506a');
      p.rect(ox + 9, 80, 58, ty - 88, '#33303c');
      p.rect(ox + 12, 83, 52, max(4, ty - 95), '#d9702a');
      p.rect(ox + 12, 83, 52, 3, '#ffb35c');
    }
    LL.planks(p, 0, ty, w, h - ty, ['#a9713c', '#c98f4a', '#d9a463', '#eac27c'], 0, 25);
    p.rect(0, ty, w, 3, '#f6dda0');
    p.rect(0, ty + 3, w, 1, '#8e5a30');
    for (let i = 0; i < 70; i++)
      p.rect(w * 0.3 + rnd(i, 1, 62) * w * 0.4, h * 0.72 + rnd(i, 2, 62) * 50, 3, 1, '#fffaf0', 0.5);
    return p;
  };
  /* the work table in the yard, or the bench in the workshop once there is one */
  const AWN = 13,
    damp = k => k === 'rain' || k === 'snow';
  const outside = (w, h, se, k) => {
    const ty = round(h * 0.46),
      p = new Px(w, h);
    LL.Weather.sky(p, w, ty, k);
    for (let i = 0; i * 34 < w + 40; i++) {
      const t = LL.tree(se, 40 + (i % 4), 18);
      p.blit(t, i * 34 - 18, ty - 34 - t.h + (i % 2) * 4);
    }
    LL.grass(p, se, 0, ty - 38, w, 40);
    for (let i = 0; i < 3; i++) {
      p.rect(0, ty - 34 + i * 9, w, 4, WOOD[3]);
      p.rect(0, ty - 34 + i * 9, w, 1, WOOD[4]);
      p.rect(0, ty - 30 + i * 9, w, 1, WOOD[1]);
    }
    for (let x = 24; x < w; x += 92) {
      p.rect(x, ty - 42, 7, 44, WOOD[2]);
      p.rect(x, ty - 42, 2, 44, WOOD[4]);
    }
    LL.planks(p, 0, ty, w, h - ty, ['#6b4a33', '#8b6248', '#a87a58', '#bd9069'], 0, 23);
    p.rect(0, ty, w, 3, '#d9a463');
    p.rect(0, ty + 3, w, 1, INK);
    const dab = (x, y, c, a) => {
      for (let i = 0; i < 5; i++)
        p.oval(x + rnd(i, x, 63) * 14, y + rnd(i, y, 63) * 7, 2 + rnd(i, 3, 63) * a, 1.4, c, 0.55);
    };
    dab(w * 0.12, h * 0.62, '#4a90bd', 4);
    dab(w * 0.84, h * 0.8, '#ee4630', 3);
    dab(w * 0.7, h * 0.56, '#ffd400', 3);
    dab(w * 0.22, h * 0.9, '#6cb36a', 4);
    if (damp(k)) {
      /* an awning over the table, so nothing gets wet but the grass */
      for (const x of [10, w - 16]) {
        p.rect(x, AWN, 6, ty - AWN + 2, WOOD[2]);
        p.rect(x, AWN, 2, ty - AWN + 2, WOOD[4]);
      }
      for (let x = 0, i = 0; x < w; x += 14, i++) {
        const c = i % 2 ? ['#ee4630', '#c4453a'] : ['#fffaf0', '#e3d3b0'];
        p.rect(x, 0, 14, AWN - 3, c[0]);
        p.oval(x + 7, AWN - 3, 7, 4, c[0]);
        p.rect(x, AWN - 4, 14, 1, c[1]);
        if (k === 'snow') p.oval(x + 7, 0, 9, 3 + (i % 3), '#ffffff');
      }
    }
    return p;
  };

  /* ---------- the things themselves, large ---------- */
  const cupcake = (p, x, y, s, ice, top) => {
    const c = ICE[ice],
      R = v => round(v * s);
    p.rect(x - R(15), y - R(17), R(30), R(17), '#c98f4a');
    for (let i = -14; i < 15; i += 5) p.rect(x + R(i), y - R(16), max(1, R(2)), R(16), '#9a6630');
    p.rect(x - R(15), y - 1, R(30), 1, '#8e5a30');
    if (c) {
      p.oval(x, y - R(20), R(18), R(10), c[2]);
      p.oval(x, y - R(21.4), R(18), R(9.4), c[0]);
      p.oval(x, y - R(28), R(12.4), R(7.4), c[2]);
      p.oval(x, y - R(29), R(12.4), R(7), c[0]);
      p.oval(x, y - R(35), R(6.6), R(4.6), c[0]);
      p.oval(x - R(6), y - R(28), R(4), R(2.4), c[1]);
      p.oval(x - R(9), y - R(20), R(4), R(2.2), c[1]);
    } else {
      p.oval(x, y - R(18), R(17), R(7), '#eac27c');
      p.oval(x - R(5), y - R(20), R(6), R(2.4), '#f8e0ae');
    }
    const ty = y - R(c ? 38 : 23);
    if (top === 'cherry') {
      p.oval(x, ty, R(4.2), R(4), '#c4453a');
      p.oval(x - R(1.4), ty - R(1.4), R(1.4), R(1.2), '#ffb0a0');
      p.line(x, ty - R(3), x + R(4), ty - R(9), '#43854a');
    } else if (top === 'sprinkles')
      for (let i = 0; i < 16; i++) {
        const a = rnd(i, 1, 64) * 6.3,
          d = rnd(i, 2, 64);
        p.rect(
          x + cos(a) * d * R(14),
          y - R(c ? 26 : 19) + sin(a) * d * R(c ? 9 : 4),
          max(2, R(3)),
          max(1, R(1.4)),
          ['#ee4630', '#4a90bd', '#6cb36a', '#ffd400', '#80609a'][i % 5]
        );
      }
    else if (top === 'carrot') {
      for (const i of [-2, 0, 2]) p.line(x, ty, x + R(i * 1.6), ty - R(7), '#43854a');
      for (let j = 0; j < R(9); j++) p.rect(x - R(3.4) + j * 0.36, ty + j - 1, max(1, R(7) - j * 0.74), 1, '#f08a3a');
    }
  };
  const flap = (p, x, y, driz, bits) => {
    p.rect(x - 28, y - 24, 56, 24, '#a9713c');
    p.rect(x - 28, y - 24, 56, 13, '#e0a24a');
    p.rect(x - 28, y - 24, 56, 2, '#f6cf7c');
    for (let i = 0; i < 54; i++)
      p.oval(
        x - 26 + rnd(i, 3, 65) * 52,
        y - 22 + rnd(i, 4, 65) * 20,
        2,
        1,
        ['#f6cf7c', '#8e5a30', '#eac27c', '#c98f4a'][i % 4]
      );
    const c = { choc: '#5a3423', white: '#fffaf0', honey: '#ffc94a' }[driz];
    if (c)
      for (let i = 0; i < 6; i++) {
        const a = x - 26 + i * 9;
        p.line(a, y - 24, a + 6, y - 12, c);
        p.line(a + 1, y - 24, a + 7, y - 12, c);
        p.oval(a + 7, y - 11 + (i % 2) * 3, 1.6, 2.4, c);
      }
    if (bits)
      for (let i = 0; i < 9; i++) {
        const X = x - 23 + rnd(i, 5, 65) * 46,
          Y = y - 22 + rnd(i, 6, 65) * 8;
        if (bits === 'seeds') {
          p.oval(X, Y, 2, 1.2, '#4b6a3a');
          p.set(X, Y - 1, '#86a86a');
        } else if (bits === 'fruit') {
          p.oval(X, Y, 2.6, 2, '#f0872c');
          p.set(X - 1, Y - 1, '#ffd98a');
        } else {
          p.oval(X, Y, 2.4, 2, '#a93345');
          p.set(X - 1, Y - 1, '#ff9aa8');
        }
      }
  };
  const topper = (p, x, y, k) => {
    if (k === 'carrot') {
      for (const i of [-2, 0, 2]) p.line(x, y - 3, x + i * 1.6, y - 9, '#43854a');
      for (let j = 0; j < 8; j++) p.rect(x - 3 + j * 0.34, y - 4 + j, max(1, 6 - j * 0.66), 1, '#f08a3a');
    } else if (k === 'flower') {
      for (let i = 0; i < 5; i++)
        p.oval(x + cos(i * 1.257 - 1.57) * 3.4, y + sin(i * 1.257 - 1.57) * 2.8, 2.4, 2, '#ffffff');
      p.oval(x, y, 1.8, 1.6, '#ffd400');
    } else if (k === 'bun') {
      p.rect(x - 3, y - 10, 2, 7, '#fffaf0');
      p.rect(x + 1, y - 10, 2, 7, '#fffaf0');
      p.oval(x, y - 1, 5, 4.4, '#fffaf0');
      p.oval(x, y + 1, 1.2, 1, '#ff8fb0');
      p.set(x - 2, y - 2, INK);
      p.set(x + 2, y - 2, INK);
      p.rect(x - 3, y - 11, 1, 1, '#d9cdb4');
    } else {
      p.rect(x - 1, y - 4, 2, 7, '#ffd400');
      p.rect(x - 4, y - 2, 8, 2, '#ffd400');
      p.rect(x - 2, y - 3, 4, 5, '#ffd400');
      p.set(x - 1, y - 2, '#fff7cf');
    }
  };
  const carrotCake = (ice, l) =>
    soft(156, 108, p => {
      const c = ICE[ice] || ICE.cream;
      LL.plateOn(p, 78, 92, 74);
      p.oval(78, 82, 60, 15, '#a9713c');
      p.rect(18, 40, 120, 42, '#d99a55');
      p.rect(18, 40, 10, 42, '#eab97a');
      p.rect(126, 40, 12, 42, '#b9772f');
      for (let i = 0; i < 70; i++)
        p.rect(21 + rnd(i, 1, 66) * 112, 44 + rnd(i, 2, 66) * 38, 3, 1, i % 3 ? '#b9772f' : '#f08a3a');
      p.rect(18, 58, 120, 5, c[0]);
      p.rect(18, 63, 120, 1, c[2]);
      p.oval(78, 40, 60, 16, c[0]);
      for (let i = 0; i < 13; i++) p.rect(20 + i * 9, 40, 8, 7 + rnd(i, 3, 66) * 11, c[0]);
      for (let i = 0; i < 13; i++) p.rect(20 + i * 9, 46 + rnd(i, 3, 66) * 11, 8, 1, c[2]);
      p.oval(78, 38, 55, 13, c[1]);
      p.oval(78, 39, 53, 12, c[0]);
      for (const [k, x, y] of [...l].sort((a, b) => a[2] - b[2])) topper(p, 78 + x, 38 + y, k);
    });
  /* a pot of any size, with the pattern painted round it. l: leaves */
  function pot1(p, x, y, s, c, k, l) {
    const [hi, lo] = {
        '#ee4630': ['#ff8a6e', '#a93325'],
        '#4a90bd': ['#79b9dc', '#2f6a94'],
        '#ffd400': ['#fff2a0', '#c98d1e'],
        '#6cb36a': ['#a5d684', '#43855a'],
        '#c9764a': ['#e39a6c', '#8f4a2c'],
        '#ff8fb0': ['#ffd2de', '#c46f80']
      }[c] || ['#e39a6c', '#8f4a2c'],
      H = round(26 * s),
      wt = 15 * s,
      wb = 10 * s,
      rim = round(9 * s);
    if (l)
      for (let i = 0; i < 26 * s + 8; i++) {
        const a = rnd(i, x, 5) * PI,
          r = 0.35 + rnd(i, x, 6) * 0.65;
        p.oval(
          x + cos(a) * 17 * s * r,
          y - H - rim * 0.6 - sin(a) * 20 * s * r,
          3.6 * s + 0.6,
          2.8 * s + 0.5,
          l[i % 4]
        );
      }
    for (let j = 0; j < H; j++) {
      const a = wt - ((wt - wb) * j) / H;
      p.rect(round(x - a), y - H + j, round(a * 2), 1, c);
      p.rect(round(x - a), y - H + j, round(a * 0.32), 1, hi);
      p.rect(round(x + a * 0.62), y - H + j, round(a * 0.38), 1, lo);
    }
    if (k === 1)
      for (let i = 0; i < 6; i++)
        p.oval(
          x - wt * 0.6 + (i % 3) * wt * 0.6 + (i > 2 ? wt * 0.1 : 0),
          y - H * (i > 2 ? 0.32 : 0.68),
          1.9 * s,
          1.9 * s,
          '#fffaf0'
        );
    else if (k === 2)
      for (const j of [0.72, 0.36]) {
        const a = wt - (wt - wb) * (1 - j);
        p.rect(round(x - a), round(y - H * j), round(a * 2), round(3.6 * s), '#fffaf0');
      }
    else if (k === 3) {
      p.rect(x - 5 * s, y - H * 0.9, 3 * s, 7 * s, '#fffaf0');
      p.rect(x + 2 * s, y - H * 0.9, 3 * s, 7 * s, '#fffaf0');
      p.oval(x, y - H * 0.44, 6.4 * s, 5.4 * s, '#fffaf0');
      p.oval(x - 2.2 * s, y - H * 0.5, 0.9 * s, 1.1 * s, INK);
      p.oval(x + 2.2 * s, y - H * 0.5, 0.9 * s, 1.1 * s, INK);
      p.oval(x, y - H * 0.36, 1.1 * s, 0.8 * s, '#ff8fb0');
    }
    p.rect(round(x - wt - 2 * s), y - H - rim, round(wt * 2 + 4 * s), rim, c);
    p.rect(round(x - wt - 2 * s), y - H - rim, round(wt * 2 + 4 * s), max(1, round(s)), hi);
    p.rect(round(x - wt - 2 * s), y - H - rim, round(4 * s), rim, hi);
    p.rect(round(x + wt - 3 * s), y - H - rim, round(5 * s), rim, lo);
    p.rect(round(x - wt), y - H, round(wt * 2), max(1, round(s)), lo);
  }
  const stampOn = (p, x, y, k, s, a = 1) => {
    if (k === 0) {
      p.rect(x - 7 * s, y - 15 * s, 5 * s, 14 * s, '#7a4a26', a);
      p.rect(x + 2 * s, y - 15 * s, 5 * s, 14 * s, '#7a4a26', a);
      p.oval(x, y + 2 * s, 10 * s, 9 * s, '#7a4a26', a);
      p.oval(x - 4 * s, y, 1.4 * s, 1.8 * s, '#fffaf0', a);
      p.oval(x + 4 * s, y, 1.4 * s, 1.8 * s, '#fffaf0', a);
      p.oval(x, y + 4 * s, 1.8 * s, 1.2 * s, '#ff8fb0', a);
    } else if (k === 1) {
      p.oval(x - 5 * s, y - 4 * s, 6.4 * s, 6 * s, '#d63a2a', a);
      p.oval(x + 5 * s, y - 4 * s, 6.4 * s, 6 * s, '#d63a2a', a);
      for (let j = 0; j < 12 * s; j++)
        p.rect(x - 11 * s + j * 0.92, y - 2 * s + j, max(1, 22 * s - j * 1.84), 1, '#d63a2a', a);
    } else if (k === 2) {
      p.rect(x - s, y + 2 * s, 2 * s, 11 * s, '#43854a', a);
      p.oval(x + 5 * s, y + 8 * s, 4 * s, 2 * s, '#5fa75a', a);
      for (let i = 0; i < 6; i++)
        p.oval(x + cos(i * 1.047) * 6.4 * s, y - 4 * s + sin(i * 1.047) * 6 * s, 3.8 * s, 3.6 * s, '#80609a', a);
      p.oval(x, y - 4 * s, 3.4 * s, 3.2 * s, '#ffd400', a);
    } else {
      for (let i = -2; i < 3; i++) p.line(x, y - 5 * s, x + i * 4 * s, y - (15 - abs(i) * 2) * s, '#43854a');
      for (let j = 0; j < 18 * s; j++)
        p.rect(
          x - 6 * s + j * 0.33,
          y - 5 * s + j,
          max(1, 12 * s - j * 0.68),
          1,
          floor(j / s) % 6 === 4 ? '#c9601d' : '#f08a3a',
          a
        );
    }
  };
  const bigCard = (c, k, m, a = 1, blot = 0) =>
    soft(98, 124, p => {
      p.rect(5, 5, 88, 116, '#d9cdb4');
      p.rect(4, 4, 86, 114, '#fffdf6');
      p.rect(4, 4, 4, 114, '#e8dcc2');
      p.rect(12, 11, 72, 72, PAPER[c]);
      p.rect(12, 11, 72, 2, '#ffffff', 0.6);
      for (let i = 0; i < 18; i++) p.rect(14 + i * 4, 80, 2, 1, '#ffffff');
      if (k !== undefined) {
        stampOn(p, 48, 48, k, 1.75, a);
        for (let i = 0; i < blot * 16; i++)
          p.oval(
            48 + (rnd(i, 1, 67) - 0.5) * 50,
            48 + (rnd(i, 2, 67) - 0.5) * 50,
            1 + rnd(i, 3, 67) * 3,
            1 + rnd(i, 4, 67) * 2.4,
            '#7a4a26',
            0.6
          );
      }
      if (m !== undefined) {
        const s = D.CARDSAY[m];
        LL.text(p, s, round(48 - LL.width(s) / 2), 94, '#7a2422');
        p.rect(26, 109, 44, 1, '#e3b04a');
      } else for (let i = 0; i < 2; i++) p.rect(26 + i * 6, 96 + i * 6, 44 - i * 12, 1, '#d9cdb4');
    });

  /* small enough for a box, or the stall table. m: one thing you made */
  const old = {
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
  const small = m => {
    const o = m.o || old[m.k];
    if (m.k === 'cup')
      return thing(44, 27, p => {
        p.rect(3, 22, 38, 2, '#ffffff');
        p.rect(3, 24, 38, 1, '#b9c4d2');
        o.c
          .slice(0, m.n || 6)
          .forEach((c, i) =>
            cupcake(p, 9 + (i % 3) * 13 + (i > 2 ? 0 : 0), i > 2 ? 23 : 17, 0.38, c && c[0], c && c[1])
          );
      });
    if (m.k === 'slice')
      return thing(44, 20, p => {
        p.rect(2, 16, 40, 2, '#ffffff');
        for (let i = 0; i < 3; i++) {
          const c = o.c[i] || ['', ''];
          p.rect(5 + i * 12, 7, 11, 9, '#a9713c');
          p.rect(5 + i * 12, 7, 11, 5, '#e0a24a');
          p.rect(5 + i * 12, 7, 11, 1, { choc: '#5a3423', white: '#fffaf0', honey: '#ffc94a' }[c[0]] || '#f6cf7c');
          if (c[1])
            for (let j = 0; j < 3; j++)
              p.set(7 + i * 12 + j * 3, 8 + (j % 2), { seeds: '#4b6a3a', fruit: '#f0872c', berries: '#a93345' }[c[1]]);
        }
      });
    if (m.k === 'whole')
      return thing(34, 30, p => {
        const c = ICE[o.i] || ICE.cream;
        p.rect(1, 25, 32, 2, '#ffffff');
        p.rect(15, 27, 4, 2, '#b9c4d2');
        p.rect(4, 12, 26, 13, '#d99a55');
        p.rect(4, 17, 26, 2, c[0]);
        p.oval(17, 12, 13, 4, c[0]);
        p.rect(4, 12, 26, 3, c[0]);
        p.oval(17, 11, 11, 3, c[1]);
        for (const [k, x, y] of o.l)
          p.rect(
            17 + x * 0.22,
            9 + y * 0.2,
            2,
            3,
            { carrot: '#f08a3a', flower: '#ffffff', bun: '#fffaf0', star: '#ffd400' }[k]
          );
      });
    if (m.k === 'card')
      return thing(36, 26, p => {
        for (let i = min(3, m.n || 3) - 1; i >= 0; i--) {
          const x = 3 + i * 9;
          p.rect(x, 3 + i, 13, 19, INK);
          p.rect(x + 1, 4 + i, 11, 17, '#fffdf6');
          p.rect(x + 2, 5 + i, 9, 10, PAPER[o.c]);
          if (o.k === 0) {
            p.rect(x + 4, 6 + i, 1, 4, '#7a4a26');
            p.rect(x + 7, 6 + i, 1, 4, '#7a4a26');
            p.oval(x + 6, 11 + i, 2.6, 2.4, '#7a4a26');
          } else p.oval(x + 6, 10 + i, 2.8, 2.6, ['', '#d63a2a', '#80609a', '#f08a3a'][o.k]);
        }
      });
    if (m.k === 'pot')
      return thing(44, 30, p => o.p.slice(0, m.n || 2).forEach((c, i) => pot1(p, 12 + i * 20, 27, 0.62, c[0], c[1])));
    if (m.k === 'herb')
      return thing(46, 38, p =>
        o.h.slice(0, m.n || 2).forEach((k, i) => pot1(p, 13 + i * 20, 36, 0.6, '#c9764a', 0, HERBS[k][1]))
      );
    if (m.k === 'bag') {
      const n = min(3, m.n || 3),
        p = new Px(4 + n * 18, 30);
      for (let i = 0; i < n; i++) LL.bagOn(p, 11 + i * 18, 28, 0.62, i);
      return p;
    }
    if (m.k === 'flags')
      return thing(64, 22, p => {
        for (let i = 0; i < 8; i++) {
          const x = 2 + i * 7.6,
            y = 3 + sin((i / 7) * PI) * 5;
          p.rect(x, y, 8, 1, '#fff6df');
          for (let j = 0; j < 8; j++) p.rect(x + j * 0.4, y + 1 + j, 7 - j * 0.8, 1, CLOTH[o.p[i % o.p.length]]);
        }
      });
    const t = LL.toyPic(o.t || 'ball');
    return { t };
  };
  /* one that went wrong. Baking's burnt, and anything else leans over */
  const sorry = (p, burnt) => {
    const d = p.d.slice(),
      { w, h } = p;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4,
          from = burnt ? x : x - round((h - y) * 0.16) + 2,
          j = (y * w + from) * 4,
          on = from >= 0 && from < w;
        for (let c = 0; c < 4; c++) p.d[i + c] = on ? d[j + c] : 0;
        /* the plate stays white */
        if (burnt && min(p.d[i], p.d[i + 1], p.d[i + 2]) < 180) for (let c = 0; c < 3; c++) p.d[i + c] *= 0.45;
      }
    return p;
  };
  /* the stall by the gate draws them bigger: www/stallart.js */
  LL.mk = { cupcake, flap, pot1, stampOn, sorry, ICE, PAPER, CLOTH, HERBS };
  LL.madePic = m =>
    W.spr('made:' + JSON.stringify([m.k, m.o || 0, m.n, m.q === 0 ? 1 : 0]), () => {
      const p = small(m);
      if (!p.t) return m.q === 0 ? sorry(p, D.MADE[m.k].bake) : p;
      const c = p.t,
        q = new Px(c.width, c.height),
        d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      for (let i = 0; i < d.length; i++) q.d[i] = d[i];
      return m.q === 0 ? sorry(q) : q;
    });

  /* ---------- hold, and let go in the good patch ---------- */
  /* o.u goes from 0 to 1 while a finger is down. The patch is the green part, and it's never in quite the same place twice. Letting go early is fine, twice */
  const PATCH = [0.62, 0.82],
    /* a: the soonest it can start, room: how much it moves about. Up against it has a smaller one, and Gentle a bigger one */
    aim = (n, a, room, size = 1) => {
      const g = M.g;
      PATCH[0] = a + S.hash(g.seed, g.day, 720 + n) * room;
      PATCH[1] = PATCH[0] + { gentle: 0.2, hard: 0.12 }[g.mode] * size || PATCH[0] + 0.16 * size;
    },
    meter = (x, cx, y, u, on) => {
      const w = 176;
      x.fillStyle = INK;
      x.fillRect(round(cx - w / 2 - 2), y - 2, w + 4, 16);
      x.fillStyle = '#fff6df';
      x.fillRect(round(cx - w / 2), y, w, 12);
      const bit = (c, a, b) => {
        x.fillStyle = c;
        x.fillRect(round(cx - w / 2 + w * a), y, round(cx - w / 2 + w * b) - round(cx - w / 2 + w * a), 12);
      };
      bit('#f2a03c', PATCH[0] - 0.1, PATCH[0]);
      bit('#5fa75a', PATCH[0], PATCH[1]);
      bit('#f2a03c', PATCH[1], min(1, PATCH[1] + 0.1));
      if (PATCH[1] < 0.9) bit('#d8432f', PATCH[1] + 0.1, 1);
      x.fillStyle = '#ffffff';
      x.globalAlpha = 0.4;
      x.fillRect(round(cx - w / 2), y, w, 3);
      x.globalAlpha = 1;
      const X = round(cx - w / 2 + w * u);
      x.fillStyle = INK;
      x.fillRect(X - 3, y - 5, 7, 22);
      x.fillStyle = on ? '#ffd400' : '#ffffff';
      x.fillRect(X - 1, y - 3, 3, 18);
    };
  /* 3 in the green, 2 in the orange, 1 past that, and 0 when it's gone all the way */
  const mark = u =>
    u >= PATCH[0] && u <= PATCH[1] ? 3 : u > PATCH[0] - 0.1 && u < PATCH[1] + 0.1 ? 2 : u < 0.98 ? 1 : 0;

  /* ---------- the steps ---------- */
  const dough = {
    cup: ['#f3dca0', '#e3c078', '#fbefcb'],
    slice: ['#d9a65a', '#b9823a', '#f0cd8a'],
    whole: ['#e2ae66', '#c98a3f', '#f3cf96']
  };
  const bowl = (kind, n, u, a) =>
    soft(172, 100, p => {
      p.oval(86, 34, 82, 28, '#2f6a94');
      p.oval(86, 32, 80, 26, '#79b9dc');
      p.oval(86, 34, 74, 23, '#2f6a94');
      const c = dough[kind],
        lv = min(1, n / 4);
      if (n) {
        const Y = 48 - lv * 12,
          rx = 46 + lv * 26,
          ry = 8 + lv * 13;
        p.oval(86, Y, rx, ry, c[1]);
        p.oval(86, Y - 1, rx - 2, ry - 1, c[0]);
        if (u >= 0) {
          for (let i = 0; i < 26 * (1 - u / 0.66); i++) {
            const an = rnd(i, 1, 68) * 6.3 + a * 0.3,
              d = Math.sqrt(rnd(i, 2, 68)) * 0.86;
            p.oval(86 + cos(an) * d * rx, Y + sin(an) * d * ry, 5, 3, i % 2 ? c[2] : c[1]);
          }
          for (let q = 0; q < 3; q++)
            for (let i = 0; i < 44; i++) {
              const an = a + q * 2.1 - i * 0.07,
                d = 0.2 + (i / 44) * 0.62;
              if (u > 0.16 + q * 0.12) p.rect(86 + cos(an) * d * rx, Y + sin(an) * d * ry, 4, 1, u > 0.9 ? c[1] : c[2]);
            }
          if (u > 0.9)
            for (let i = 0; i < 9; i++) p.oval(40 + rnd(i, 3, 68) * 92, Y - 8 + rnd(i, 4, 68) * 16, 3, 2, c[1]);
        } else
          for (let i = 0; i < n * 12; i++) {
            const an = rnd(i, 5, 68) * 6.3,
              d = Math.sqrt(rnd(i, 6, 68)) * 0.84;
            p.oval(
              86 + cos(an) * d * rx,
              Y + sin(an) * d * ry,
              4,
              2,
              ['#ffffff', '#ffe58a', c[2], '#f0a05a'][floor(i / 12) % 4]
            );
          }
      }
      for (let j = 0; j < 58; j++) {
        const ww = 82 * Math.sqrt(max(0, 1 - (j / 62) ** 2.4));
        for (let i = -ww; i < ww; i++) {
          const ed = 34 + 28 * Math.sqrt(max(0, 1 - (i / 82) ** 2));
          if (34 + j > ed - 2)
            p.set(
              86 + i,
              36 + j,
              i < -ww * 0.62 ? '#a3d3ea' : i > ww * 0.6 ? '#2f6a94' : j % 19 > 14 ? '#fff6df' : '#4a90bd'
            );
        }
      }
    });
  const spoonPic = () =>
    soft(20, 92, p => {
      p.rect(8, 2, 5, 66, WOOD[3]);
      p.rect(8, 2, 2, 66, WOOD[4]);
      p.oval(10, 74, 7, 12, WOOD[3]);
      p.oval(9, 72, 4, 8, WOOD[4]);
    });
  const canPic = () =>
    soft(86, 58, p => {
      p.rect(24, 18, 40, 36, '#4a90bd');
      p.rect(24, 18, 9, 36, '#79b9dc');
      p.rect(56, 18, 8, 36, '#2f6a94');
      p.oval(44, 18, 20, 4, '#2f6a94');
      for (let i = 0; i < 26; i++) p.rect(25 - i * 0.8, 44 - i * 1.2, 6, 4, '#4a90bd');
      p.rect(0, 10, 9, 8, '#79b9dc');
      for (let a = -1.4; a < 1.5; a += 0.04) p.rect(64 + cos(a) * 15, 33 + sin(a) * 15, 4, 3, '#2f6a94');
    });

  /* one go at making something. k: which */
  const go = async k => {
    const g = G(),
      u = D.MADE[k],
      run = M.run,
      look = {},
      st = { i: 0, q: 3, u: 0, on: 0, early: 0, t: 0, jump: [], say: '', a: 0 },
      seed = S.hash(g.seed, g.day, 700),
      se = D.SEASONS[S.season(g.day)];
    let me, steps;
    const step = () => steps[st.i],
      redraw = () => {
        if (C.on === me) C.ui(me.ui());
      },
      say = s => {
        st.say = s;
        redraw();
      };
    const next = () => {
      if (st.i >= steps.length - 1) return done();
      st.i++;
      st.t = 0;
      st.u = 0;
      st.on = 0;
      st.early = 0;
      st.say = '';
      const s = step();
      s.start && s.start();
      redraw();
    };
    const sw = (key, v, on, inner, name) =>
        `<button class="sw ${on ? 'on' : ''}" data-c="${key}" data-v="${v}" aria-label="${name}">${inner}</button>`,
      dot = c => `<i class="sq" style="background:${c}"></i>`,
      bar = (l, end) => `<div class="c-bm">${l}${end === undefined ? '' : C.btn('next', end || 'Done', 'main')}</div>`,
      word = (key, v, on, t) => `<button class="sw wd ${on ? 'on' : ''}" data-c="${key}" data-v="${v}">${t}</button>`,
      pk = (key, v, on, name) => sw(key, v, on, UI.pic(name, 1), v || 'Nothing');
    const finish = q => {
      st.q = min(st.q, q);
    };
    const hold = (text, o) => ({
      hold: 1,
      start() {
        aim(st.i, 0.48, 0.26);
      },
      say: () => st.say || (UI.set.calm ? o.calm : text),
      ui: () => (UI.set.calm ? `<div class="c-bm">${o.pick.map((t, i) => word('pickh', i, 0, t)).join('')}</div>` : ''),
      draw: o.draw,
      tick(dt) {
        if (!st.on || st.over) return;
        const was = st.u;
        st.u = min(1, st.u + dt / (o.time || 3.1));
        st.a += dt * 7;
        o.snd && floor(st.u * 9) !== floor(was * 9) && A.play(o.snd);
        if (was < PATCH[0] && st.u >= PATCH[0]) A.play('tick1');
        if (st.u >= 1) this.up();
      },
      down() {
        if (UI.set.calm || st.over) return;
        st.on = 1;
        if (st.say) say('');
      },
      up() {
        if (!st.on || st.over) return;
        st.on = 0;
        const q = mark(st.u);
        if (st.u < PATCH[0] - 0.1 && st.early < 2) {
          st.early++;
          A.play('tap');
          return say(st.u < 0.08 ? WORDS.make.keepYourFingerDown : o.soon);
        }
        st.over = 1;
        finish(q);
        A.play(q === 3 ? 'good' : q > 1 ? 'yes' : 'no');
        say(q === 3 ? o.good : st.u > PATCH[1] ? o.late : o.near);
        setTimeout(() => {
          if (C.on !== me || run !== M.run) return;
          st.over = 0;
          next();
        }, 1150);
      },
      on: {
        pickh(i) {
          if (st.over) return;
          st.over = 1;
          st.u = [PATCH[0] * 0.5, (PATCH[0] + PATCH[1]) / 2, 0.97][+i];
          const q = [1, 3, 0][+i];
          finish(q);
          A.play(q === 3 ? 'good' : 'no');
          say(q === 3 ? o.good : q ? o.near : o.late);
          setTimeout(() => {
            if (C.on !== me || run !== M.run) return;
            st.over = 0;
            next();
          }, 1150);
        }
      }
    });
    const put = (x, c, X, Y) => x.drawImage(c, round(X - c.width / 2), round(Y - c.height)),
      sh = (x, X, Y, a) => {
        x.fillStyle = 'rgba(40,20,10,.26)';
        x.beginPath();
        x.ellipse(round(X), round(Y - 2), a, a * 0.16, 0, 0, 7);
        x.fill();
      };

    /* ---- baking ---- */
    const shelf = () => {
      const no = floor(seed * SILLY.length),
        real = ['flour', 'eggs', 'butter', 'oats', 'syrup', 'carrots'].filter(x => !u.need.includes(x)),
        l = [...u.need, SILLY[no], SILLY[(no + 3) % SILLY.length], real[floor(seed * 97) % real.length]];
      return l
        .map((v, i) => [S.hash(g.seed, g.day, 710 + i), v])
        .sort((a, b) => a[0] - b[0])
        .map(x => x[1]);
    };
    const bake = () => {
      const l = shelf(),
        got = new Set(),
        told = {},
        at = (w, h, i) => [w * (0.13 + (i * 0.74) / (l.length - 1)), h * 0.56],
        cx = w => round(w / 2);
      const mix = {
        say: () => st.say || WORDS.make.tapWhatGoesIn(UI.list(u.need.map(x => D.LARDER[x].toLowerCase()))),
        ui: () => '',
        tap(x, y) {
          const { w, h } = W.view,
            i = l.findIndex((v, i) => {
              const [a, b] = at(w, h, i);
              return !got.has(v) && abs(x - a) < w * 0.058 && y > b - 58 && y < b + 20;
            });
          if (i < 0) return;
          const v = l[i];
          if (!u.need.includes(v)) {
            /* you pick it up, hold it over the bowl, think about it, and put it back */
            const [a, b] = at(w, h, i),
              n = (told[v] = (told[v] || 0) + 1);
            A.play('pick');
            st.hmm = { v, x: a, y: b, t: 0 };
            if (v === 'cat') st.cat = st.cat || 0.01;
            return say(D.LARDERNO[v][(g.day + n) % D.LARDERNO[v].length]);
          }
          got.add(v);
          A.play('pick');
          const [a, b] = at(w, h, i);
          st.jump.push({ v, x: a, y: b - 20, t: 0 });
          say(got.size < u.need.length ? '' : WORDS.make.thatIsEverything);
          if (got.size === u.need.length) setTimeout(() => C.on === me && run === M.run && st.i === 0 && next(), 1000);
        },
        draw(x, w, h, t, dt) {
          const n = got.size - st.jump.length;
          put(
            x,
            pic(`bowl${k}${n}`, () => bowl(k, n, -1, 0)),
            cx(w),
            h - 3
          );
          l.forEach((v, i) => {
            const [a, b] = at(w, h, i);
            if (got.has(v)) return;
            const away = st.hmm && st.hmm.v === v && !UI.set.calm;
            if (!away) {
              sh(x, a, b, 18);
              put(x, pic('food' + v, FOOD[v]), a, b);
            }
            /* a long name goes on two lines, so it never runs into the one next to it */
            const T = pic('fn' + v, () => {
              const s = D.LARDER[v].length > 8 ? D.LARDER[v].split(' ') : [D.LARDER[v]],
                q = new Px(max(...s.map(LL.width)) + 8, 4 + s.length * 10);
              q.rect(0, 0, q.w, q.h, '#fffaf0');
              s.forEach((z, j) => LL.text(q, z, round((q.w - LL.width(z)) / 2), 1 + j * 10, INK));
              return q.outline(INK);
            });
            x.drawImage(T, round(a - T.width / 2), round(b + 2));
          });
          if (st.hmm) {
            const m = st.hmm,
              e = q => q * q * (3 - 2 * q),
              q = (m.t += dt) < 0.4 ? e(m.t / 0.4) : m.t < 1.7 ? 1 : 1 - e(min(1, (m.t - 1.7) / 0.4)),
              c = pic('food' + m.v, FOOD[m.v]);
            if (!UI.set.calm) {
              x.save();
              x.translate(
                round(m.x + (w / 2 - m.x) * q),
                round(m.y - c.height / 2 + (h - 118 - m.y + c.height / 2) * q + sin(t * 3) * 2 * q)
              );
              x.rotate(q === 1 ? sin((m.t - 0.4) * 4.8) * 0.3 : 0);
              x.drawImage(c, -(c.width >> 1), -(c.height >> 1));
              x.restore();
            }
            if (m.t >= 2.1) {
              A.play('drop');
              st.hmm = null;
            }
          }
          for (const j of st.jump) {
            j.t += dt * 2.1;
            const q = min(1, j.t),
              X = j.x + (w / 2 - j.x) * q,
              Y = j.y + (h - 66 - j.y) * q - sin(q * PI) * 70,
              c = pic('food' + j.v, FOOD[j.v]);
            x.drawImage(c, round(X - c.width / 2), round(Y - c.height / 2));
            if (j.t >= 1) {
              A.play('drop');
              j.done = 1;
            }
          }
          st.jump = st.jump.filter(j => !j.done);
        }
      };
      const stir = hold(WORDS.make.holdToStirLet, {
        calm: WORDS.make.whichOneIsReady,
        pick: ['Lumpy', 'Smooth', 'Runny'],
        soon: WORDS.make.stillLumpyKeepGoing,
        good: WORDS.make.smoothThatIsJust,
        near: WORDS.make.nearlySmoothItWill,
        late: WORDS.make.thatIsVeryWell,
        snd: 'brush1',
        draw(x, w, h) {
          const f = floor(st.a * 4) % 25;
          put(
            x,
            pic(`mix${k}${floor(st.u * 12)}:${f}`, () => bowl(k, 4, st.u, f / 4)),
            cx(w),
            h - 3
          );
          const s = pic('spoon', spoonPic),
            X = cx(w) + cos(st.a) * 34,
            Y = h - 67 + sin(st.a) * 9;
          x.save();
          x.beginPath();
          x.rect(0, 0, w, Y + 14);
          x.clip();
          x.translate(round(X), round(Y));
          x.rotate(0.18 + cos(st.a) * 0.16);
          x.drawImage(s, -10, -74);
          x.restore();
          if (!UI.set.calm) meter(x, w / 2, round(h * 0.33), st.u, st.on);
        }
      });
      /* nobody tells you when. It changes colour, and you can smell it */
      const smell = () => {
          const u = st.u,
            [a, b] = PATCH;
          return u < a * 0.55 ? 0 : u < a ? 1 : u <= b ? 2 : u <= b + 0.12 ? 3 : 4;
        },
        out = q => {
          st.over = 1;
          finish(q);
          if (!q) st.burnt = 1;
          A.play(q === 3 ? 'good' : q > 1 ? 'yes' : 'no');
          say(WORDS.make.outOfTheOven[q]);
          setTimeout(() => {
            if (C.on !== me || run !== M.run) return;
            st.over = 0;
            next();
          }, 1500);
        };
      const oven = {
        bare: 1,
        say: () => st.say || (UI.set.calm ? WORDS.make.whenDoTheyCome : WORDS.make.smells[st.nose || 0]),
        ui: () =>
          st.over
            ? ''
            : `<div class="c-bm">${UI.set.calm ? WORDS.make.ovenPicks.map((t, i) => word('picko', i, 0, t)).join('') : C.btn('oven', WORDS.make.takeThemOut, 'main')}</div>`,
        start() {
          A.play('door');
          st.nose = 0;
          aim(st.i, 0.44, 0.2, 0.95);
        },
        tick(dt) {
          if (st.over || UI.set.calm) return;
          st.u = min(1, st.u + dt / 9);
          if (st.u >= 1) return out(0);
          const n = smell();
          if (n !== st.nose) {
            st.nose = n;
            st.say = '';
            redraw();
          }
        },
        on: {
          oven() {
            if (st.over) return;
            const u = st.u,
              [a, b] = PATCH;
            if (u < a - 0.08 && st.early < 2) {
              st.early++;
              A.play('tap');
              /* opening the door lets the heat out */
              st.u = max(0, u - 0.03);
              return say(WORDS.make.stillWobbly);
            }
            out(u < a - 0.08 ? 1 : u < a ? 2 : u <= b ? 3 : u <= b + 0.12 ? 2 : 1);
          },
          picko(i) {
            if (st.over) return;
            st.u = [PATCH[0] * 0.5, (PATCH[0] + PATCH[1]) / 2, 0.98][+i];
            out([1, 3, 0][+i]);
          }
        },
        draw(x, w, h, t) {
          const [a, b] = PATCH,
            u = st.u,
            /* 0 to 5: how far it's risen. The colour goes on after that */
            q = clamp(u / a),
            shade = u < a * 0.55 ? 0 : u < a ? 1 : u <= b ? 2 : u <= b + 0.12 ? 3 : u < 0.95 ? 4 : 5,
            O = pic('oven', () =>
              soft(236, 150, p => {
                p.rect(2, 2, 232, 146, '#fffaf0');
                p.rect(2, 2, 232, 5, '#ffffff');
                p.rect(2, 142, 232, 6, '#d9cdb4');
                for (let i = 0; i < 5; i++) {
                  p.oval(28 + i * 45, 17, 8, 8, '#47506a');
                  p.oval(27 + i * 45, 16, 6, 6, '#66718a');
                  p.rect(27 + i * 45, 10, 2, 6, '#ffffff');
                }
                p.rect(14, 32, 208, 6, '#8c97aa');
                p.rect(14, 32, 208, 2, '#dfe6ee');
                p.rect(20, 44, 196, 94, '#33303c');
                p.rect(26, 50, 184, 82, '#7a3420');
                for (let i = 9; i > 0; i--) p.oval(118, 128, 10 * i, 8 * i, '#ffb35c', 0.09);
                for (const y of [118]) {
                  p.rect(26, y, 184, 2, '#b9c4d2');
                  for (let i = 0; i < 23; i++) p.rect(28 + i * 8, y, 1, 5, '#8c97aa');
                }
              })
            );
          put(x, O, cx(w), h - 14);
          const Y = h - 46,
            g1 = pic('rise' + k + floor(q * 5) + shade, () =>
              soft(140, 46, p => {
                const r = floor(q * 5) / 5,
                  c = [dough[k][0], '#ecc583', '#d99a55', '#a9692f', '#6e4322', '#35231c'][shade];
                if (k === 'cup')
                  for (let i = 0; i < 6; i++) {
                    p.rect(6 + i * 22, 30, 18, 12, '#c98f4a');
                    p.oval(15 + i * 22, 30, 10, 3 + r * 7, c);
                  }
                else {
                  p.rect(12, 28 - r * 10, 116, 14 + r * 10, c);
                  p.oval(70, 28 - r * 10, 58, 2 + r * 6, c);
                  p.rect(8, 36, 124, 7, '#8c97aa');
                }
              })
            );
          x.drawImage(g1, round(cx(w) - 70), round(Y - 44));
          if (!st.over) {
            x.fillStyle = 'rgba(255,190,90,' + (0.08 + 0.05 * sin(t * 6)) + ')';
            x.fillRect(round(cx(w) - 92), h - 114, 184, 82);
          }
          /* smoke, once it's catching */
          if (shade > 3)
            for (let i = 0; i < 9; i++) {
              const s = (t * 0.5 + i * 0.37) % 1,
                r = round(4 + s * 9);
              x.fillStyle = `rgba(90,84,96,${0.4 * (1 - s)})`;
              x.fillRect(
                round(cx(w) - 70 + ((i * 53) % 140) + sin(t * 2 + i) * 5 - r / 2),
                round(h - 78 - s * 70),
                r,
                r
              );
            }
        }
      };
      return [mix, stir, oven];
    };
    let cur = {};
    const tipTop = t => ({ say: () => st.say || t });
    const FIN = {
      cup() {
        cur = { i: 'pink', t: 'cherry' };
        look.c = Array(6)
          .fill(0)
          .map(() => ['', '']);
        const at = (w, i) => [w / 2 + (i - 2.5) * min(58, w * 0.125), 0];
        return {
          ...tipTop(WORDS.make.chooseThenTapEach),
          ui: () =>
            bar(
              ICEN.map(c => sw('ice', c, cur.i === c, dot(ICE[c][0]), c + ' icing')).join('') +
                '<s></s>' +
                ['cherry', 'sprinkles', 'carrot'].map(c => pk('top', c, cur.t === c, 'mk_' + c)).join(''),
              'Done'
            ),
          on: {
            ice(v) {
              cur.i = v;
              redraw();
            },
            top(v) {
              cur.t = cur.t === v ? '' : v;
              redraw();
            }
          },
          tap(x) {
            const w = W.view.w,
              i = [0, 1, 2, 3, 4, 5].find(i => abs(x - at(w, i)[0]) < min(29, w * 0.0625));
            if (i === undefined) return;
            look.c[i] = [cur.i, cur.t];
            st.hop = [i, 0.3];
            A.play('drop');
          },
          draw(x, w, h, t, dt) {
            const Y = round(h * 0.72);
            x.drawImage(
              pic('tray' + w, () => {
                const p = new Px(w, 26);
                p.rect(w / 2 - min(180, w * 0.4), 6, min(360, w * 0.8), 10, '#dfe6ee');
                p.rect(w / 2 - min(180, w * 0.4), 6, min(360, w * 0.8), 2, '#ffffff');
                p.rect(w / 2 - min(180, w * 0.4), 15, min(360, w * 0.8), 2, '#8c97aa');
                return p;
              }),
              0,
              Y - 9
            );
            if (st.hop && (st.hop[1] -= dt) < 0) st.hop = null;
            look.c.forEach((c, i) => {
              const s = pic('cup' + c, () => soft(44, 58, p => cupcake(p, 22, 54, 1.1, c[0], c[1])));
              put(x, s, at(w, i)[0], Y + 2 - (st.hop && st.hop[0] === i ? sin((st.hop[1] / 0.3) * PI) * 8 : 0));
            });
          }
        };
      },
      slice() {
        cur = { i: 'choc', t: 'seeds' };
        look.c = Array(4)
          .fill(0)
          .map(() => ['', '']);
        const at = (w, i) => w / 2 + (i - 1.5) * min(76, w * 0.17),
          DR = { choc: '#5a3423', white: '#fffaf0', honey: '#ffc94a' };
        return {
          ...tipTop(WORDS.make.chooseThenTapEachPiece),
          ui: () =>
            bar(
              Object.keys(DR)
                .map(c =>
                  sw('ice', c, cur.i === c, dot(DR[c]), { choc: 'Chocolate', white: 'Icing', honey: 'Honey' }[c])
                )
                .join('') +
                '<s></s>' +
                ['seeds', 'fruit', 'berries'].map(c => pk('top', c, cur.t === c, 'mk_' + c)).join(''),
              'Done'
            ),
          on: {
            ice(v) {
              cur.i = cur.i === v ? '' : v;
              redraw();
            },
            top(v) {
              cur.t = cur.t === v ? '' : v;
              redraw();
            }
          },
          tap(x) {
            const w = W.view.w,
              i = [0, 1, 2, 3].find(i => abs(x - at(w, i)) < min(38, w * 0.085));
            if (i === undefined) return;
            look.c[i] = [cur.i, cur.t];
            st.hop = [i, 0.3];
            A.play('drop');
          },
          draw(x, w, h, t, dt) {
            const Y = round(h * 0.72);
            x.drawImage(
              pic('board' + w, () => {
                const p = new Px(w, 34),
                  a = min(172, w * 0.38);
                LL.planks(p, w / 2 - a, 4, a * 2, 24, ['#8e5a30', '#b57a45', '#c98f4a', '#d9a463'], 0, 24);
                p.rect(w / 2 - a, 26, a * 2, 3, '#7a4a26');
                return p;
              }),
              0,
              Y - 12
            );
            if (st.hop && (st.hop[1] -= dt) < 0) st.hop = null;
            look.c.forEach((c, i) => {
              const s = pic('flap' + c, () => soft(62, 32, p => flap(p, 31, 30, c[0], c[1])));
              put(x, s, at(w, i), Y + 4 - (st.hop && st.hop[0] === i ? sin((st.hop[1] / 0.3) * PI) * 7 : 0));
            });
          }
        };
      },
      whole() {
        cur = { t: 'carrot' };
        look.i = 'cream';
        look.l = [];
        return {
          ...tipTop(WORDS.make.putThingsOnTop),
          ui: () =>
            bar(
              ICEN.map(c => sw('ice', c, look.i === c, dot(ICE[c][0]), c + ' icing')).join('') +
                '<s></s>' +
                ['carrot', 'flower', 'bun', 'star'].map(c => pk('top', c, cur.t === c, 'mk_' + c)).join('') +
                (look.l.length ? C.btn('undo', 'Undo', 'soft') : ''),
              'Done'
            ),
          on: {
            ice(v) {
              look.i = v;
              redraw();
            },
            top(v) {
              cur.t = v;
              redraw();
            },
            undo() {
              look.l.pop();
              redraw();
            }
          },
          tap(x, y) {
            const { w, h } = W.view,
              dx = round(x - w / 2),
              dy = round(y - (round(h * 0.8) - 70));
            if (abs(dx) > 60 || dy < -24 || dy > 22 || look.l.length > 11) return;
            look.l.push([cur.t, max(-46, min(46, dx)), max(-9, min(9, dy))]);
            A.play('drop');
            redraw();
          },
          draw(x, w, h) {
            const c = pic('cake' + look.i + JSON.stringify(look.l), () => carrotCake(look.i, look.l));
            put(x, c, w / 2, round(h * 0.8));
          }
        };
      }
    };

    /* ---- crafts ---- */
    const flagPat = () => {
      const n = seed > 0.5 ? 4 : 3,
        l = [];
      for (let i = 0; i < n; i++) {
        let c = floor(S.hash(g.seed, g.day, 720 + i) * 5);
        while (l.includes(c)) c = (c + 1) % 5;
        l.push(c);
      }
      return l;
    };
    const CRAFT = {
      card() {
        look.c = 0;
        look.k = 0;
        const at = (w, h) => [w / 2, h * 0.82];
        return [
          {
            ...tipTop(WORDS.make.chooseThePaperAnd),
            ui: () =>
              bar(
                PAPER.map((c, i) => sw('pap', i, look.c === i, dot(c), 'Paper ' + (i + 1))).join('') +
                  '<s></s>' +
                  [0, 1, 2, 3]
                    .map(i =>
                      sw('stp', i, look.k === i, UI.pic('mk_s' + i, 1), ['Rabbit', 'Heart', 'Flower', 'Carrot'][i])
                    )
                    .join(''),
                'Next'
              ),
            on: {
              pap(v) {
                look.c = +v;
                redraw();
              },
              stp(v) {
                look.k = +v;
                redraw();
              }
            },
            draw(x, w, h) {
              put(
                x,
                pic('cd' + look.c + 'n', () => bigCard(look.c)),
                ...at(w, h)
              );
              x.globalAlpha = 0.28;
              put(
                x,
                pic('cdg' + look.k, () => soft(98, 124, p => stampOn(p, 48, 48, look.k, 1.75), null)),
                ...at(w, h)
              );
              x.globalAlpha = 1;
            }
          },
          hold(WORDS.make.holdTheStampDown, {
            calm: WORDS.make.howHardWillYou,
            pick: ['Gently', 'Firmly', WORDS.make.withBothHands],
            soon: WORDS.make.tooPalePressAgain,
            good: WORDS.make.lovelyAndClear,
            near: WORDS.make.aBitPaleAt,
            late: WORDS.make.itHasGoneA,
            snd: 'tick1',
            time: 2.4,
            draw(x, w, h) {
              const a = clamp(st.u / PATCH[0]) * 0.9 + 0.06,
                b = clamp((st.u - PATCH[1]) / 0.18),
                q = floor(a * 12) / 12,
                bb = floor(b * 4) / 4;
              put(
                x,
                pic(`cd${look.c}${look.k}${q}${bb}`, () => bigCard(look.c, look.k, undefined, q, bb)),
                ...at(w, h)
              );
              const s = pic('stamper', () =>
                soft(72, 58, p => {
                  p.rect(8, 40, 56, 14, WOOD[3]);
                  p.rect(8, 40, 56, 3, WOOD[4]);
                  p.rect(28, 20, 16, 22, WOOD[2]);
                  p.oval(36, 14, 14, 12, WOOD[3]);
                  p.oval(32, 10, 6, 5, WOOD[4]);
                })
              );
              if (!st.over) put(x, s, w / 2 - 1 + (st.on ? 0 : 74), h * 0.82 - (st.on ? 58 : 20));
              if (!UI.set.calm) meter(x, w / 2, round(h * 0.3) - 6, st.u, st.on);
            }
          }),
          {
            ...tipTop(WORDS.make.whatDoesItSay),
            start() {
              look.m = 0;
            },
            ui: () => bar(D.CARDSAY.map((s, i) => word('msg', i, look.m === i, s)).join(''), 'Done'),
            on: {
              msg(v) {
                look.m = +v;
                A.play('type');
                redraw();
              }
            },
            draw(x, w, h) {
              put(
                x,
                pic('cdf' + look.c + look.k + look.m, () => bigCard(look.c, look.k, look.m)),
                ...at(w, h)
              );
            }
          }
        ];
      },
      pot() {
        look.p = [
          ['#4a90bd', 1],
          ['#ffd400', 2]
        ];
        let sel = 0;
        const at = (w, i) => w / 2 + (i ? 62 : -62),
          one = c => pic('pt' + c, () => soft(84, 86, p => pot1(p, 42, 82, 2.2, c[0], c[1])));
        return [
          {
            ...tipTop(WORDS.make.tapAPotThen),
            ui: () =>
              bar(
                POT.map(c => sw('col', c, look.p[sel][0] === c, dot(c), CLOTHN[CLOTH.indexOf(c)] || 'brown')).join('') +
                  '<s></s>' +
                  [0, 1, 2, 3]
                    .map(i =>
                      sw(
                        'pat',
                        i,
                        look.p[sel][1] === i,
                        UI.pic('mk_p' + i, 1),
                        ['Plain', 'Spots', 'Stripes', 'Rabbit'][i]
                      )
                    )
                    .join(''),
                'Next'
              ),
            on: {
              col(v) {
                look.p[sel] = [v, look.p[sel][1]];
                A.play('brush1');
                redraw();
              },
              pat(v) {
                look.p[sel] = [look.p[sel][0], +v];
                A.play('brush1');
                redraw();
              }
            },
            tap(x) {
              sel = x > W.view.w / 2 ? 1 : 0;
              A.play('tap');
              redraw();
            },
            draw(x, w, h, t) {
              look.p.forEach((c, i) => {
                sh(x, at(w, i), h * 0.74, 34);
                put(x, one(c), at(w, i), h * 0.74 - (sel === i && !step().end ? abs(sin(t * 3)) * 2 : 0));
                if (sel === i && !step().end) {
                  x.fillStyle = INK;
                  for (let j = 0; j < 7; j++)
                    x.fillRect(round(at(w, i) - 8 + j), round(h * 0.74 - 96 + j), 16 - j * 2, 1);
                  x.fillStyle = '#ffd400';
                  for (let j = 1; j < 6; j++)
                    x.fillRect(round(at(w, i) - 8 + j + 1), round(h * 0.74 - 96 + j), 14 - j * 2, 1);
                }
              });
            }
          },
          hold(WORDS.make.holdToPaintA, {
            calm: WORDS.make.whereDoYouStop,
            pick: [WORDS.make.tooSoon, WORDS.make.whereTheEndsMeet, WORDS.make.twiceRound],
            soon: WORDS.make.thereIsAGap,
            good: WORDS.make.youCannotSeeThe,
            near: WORDS.make.thereIsASmall,
            late: WORDS.make.itWentRoundAnd,
            snd: 'brush1',
            time: 3.4,
            draw(x, w, h) {
              const c = look.p[0],
                Y = round(h * 0.82);
              put(
                x,
                pic('wheel', () =>
                  soft(190, 40, p => {
                    p.oval(95, 24, 90, 13, WOOD[1]);
                    p.oval(95, 19, 90, 13, WOOD[3]);
                    p.oval(95, 18, 84, 11, WOOD[4]);
                    p.oval(95, 18, 62, 8, WOOD[3]);
                  })
                ),
                w / 2,
                Y + 8
              );
              const a1 = (st.u / 0.72) * PI * 2,
                n = floor(a1 / 0.06);
              for (let pass = 0; pass < 2; pass++) {
                for (let i = 0; i < n; i++) {
                  const a = -PI / 2 + i * 0.06,
                    back = sin(a) < 0;
                  if (back !== !pass) continue;
                  x.fillStyle = i * 0.06 > PI * 2 ? '#c4453a' : '#fffaf0';
                  x.fillRect(round(w / 2 + cos(a) * 76), round(Y - 14 + sin(a) * 10), 6, 4);
                }
                if (!pass) put(x, one(c), w / 2, Y - 8);
              }
              const a = -PI / 2 + a1,
                b = pic('brushp', () =>
                  soft(14, 44, p => {
                    p.rect(5, 2, 4, 26, WOOD[3]);
                    p.rect(5, 26, 4, 5, '#b9c4d2');
                    p.rect(4, 31, 6, 9, '#fffaf0');
                  })
                );
              x.drawImage(b, round(w / 2 + cos(a) * 78 - 5), round(Y - 14 + sin(a) * 10 - 38));
              if (!UI.set.calm) meter(x, w / 2, round(h * 0.27), st.u, st.on);
            }
          })
        ];
      },
      flags() {
        const pat = (look.p = flagPat()),
          all = pat.length * 3,
          l = pat.slice();
        let miss = 0;
        const opts = [...pat, [0, 1, 2, 3, 4].find(i => !pat.includes(i))].sort((a, b) => a - b);
        return [
          {
            ...tipTop(WORDS.make.whichFlagComesNext),
            ui: () =>
              bar(
                l.length < all ? opts.map(i => sw('flag', i, 0, dot(CLOTH[i]), CLOTHN[i])).join('') : '',
                l.length < all ? undefined : 'Done'
              ),
            on: {
              flag(v) {
                if (l.length >= all) return;
                if (+v !== pat[l.length % pat.length]) {
                  miss++;
                  A.play('no');
                  finish(miss > 2 ? 1 : 2);
                  return say(
                    miss > 1
                      ? WORDS.make.lookAtTheStart
                      : WORDS.make.notItGoesA(CLOTHN[+v], pat.map(i => CLOTHN[i]).join(', '))
                  );
                }
                l.push(+v);
                st.hop = [l.length - 1, 0.3];
                A.play('pick');
                say(l.length < all ? '' : WORDS.make.itGoesOnAnd);
                if (l.length === all) A.play('good');
              }
            },
            draw(x, w, h, t, dt) {
              if (st.hop && (st.hop[1] -= dt) < 0) st.hop = null;
              const W1 = min(430, w * 0.84),
                x0 = w / 2 - W1 / 2,
                fw = W1 / all,
                y = i => h * 0.4 + sin(((i + 0.5) / all) * PI) * 26;
              x.fillStyle = '#fff6df';
              for (let i = 0; i < W1; i++)
                x.fillRect(round(x0 + i), round(h * 0.4 + sin((i / W1) * PI) * 26) - 2, 1, 2);
              for (let i = 0; i < all; i++) {
                const X = round(x0 + i * fw + 2),
                  Y = round(y(i)),
                  W2 = round(fw - 4),
                  H2 = 40;
                if (i < l.length) {
                  const c = CLOTH[l[i]],
                    up = st.hop && st.hop[0] === i ? round(sin((st.hop[1] / 0.3) * PI) * 6) : 0;
                  x.fillStyle = INK;
                  for (let j = -1; j < H2 + 2; j++) {
                    const b = max(1, W2 * (1 - max(0, j) / H2));
                    x.fillRect(round(X + (W2 - b) / 2) - 1, Y + j - up, round(b) + 2, 1);
                  }
                  x.fillStyle = c;
                  for (let j = 0; j < H2; j++) {
                    const b = W2 * (1 - j / H2);
                    x.fillRect(round(X + (W2 - b) / 2), Y + j - up, max(1, round(b)), 1);
                  }
                  x.globalAlpha = 0.4;
                  x.fillStyle = '#ffffff';
                  x.fillRect(X, Y - up, W2, 3);
                  x.globalAlpha = 1;
                } else if (i === l.length) {
                  x.fillStyle = floor(t * 2) % 2 ? INK : '#fff6df';
                  for (let j = 0; j < H2; j += 5) {
                    const b = W2 * (1 - j / H2);
                    x.fillRect(round(X + (W2 - b) / 2), Y + j, 2, 3);
                    x.fillRect(round(X + (W2 + b) / 2) - 2, Y + j, 2, 3);
                  }
                }
              }
            }
          }
        ];
      },
      herb() {
        look.h = ['', ''];
        const soil = [0, 0];
        cur = { h: 'mint' };
        const at = (w, i) => w / 2 + (i ? 62 : -62),
          one = i =>
            pic(`hp${soil[i]}${look.h[i]}`, () =>
              soft(96, 124, p => {
                if (!look.h[i] && soil[i]) p.oval(48, 122 - 57 - 20 + 2, 30, 4 + soil[i] * 1.6, '#5a3a28');
                pot1(p, 48, 120, 2.1, '#c9764a', 0, look.h[i] ? HERBS[look.h[i]][1] : null);
                if (!look.h[i] && soil[i])
                  for (let j = 0; j < 14 * soil[i]; j++)
                    p.oval(
                      22 + rnd(j, 1, 69) * 52,
                      45 - rnd(j, 2, 69) * soil[i] * 3,
                      3,
                      2,
                      j % 2 ? '#6f4a34' : '#4b3029'
                    );
              })
            );
        return [
          {
            ...tipTop(WORDS.make.tapThePotsTo),
            ui: () => '',
            tap(x) {
              const i = x > W.view.w / 2 ? 1 : 0;
              if (soil[i] > 1) return;
              soil[i]++;
              A.play('dig');
              if (soil[0] + soil[1] > 3) setTimeout(() => C.on === me && run === M.run && st.i === 0 && next(), 500);
            },
            draw(x, w, h) {
              [0, 1].forEach(i => {
                sh(x, at(w, i), h * 0.84, 32);
                put(x, one(i), at(w, i), h * 0.84);
              });
            }
          },
          {
            ...tipTop(WORDS.make.chooseAHerbThen),
            ui: () =>
              bar(
                Object.keys(HERBS)
                  .map(k => word('herb', k, cur.h === k, HERBS[k][0]))
                  .join(''),
                look.h[0] && look.h[1] ? 'Next' : undefined
              ),
            on: {
              herb(v) {
                cur.h = v;
                redraw();
              }
            },
            tap(x) {
              const i = x > W.view.w / 2 ? 1 : 0;
              look.h[i] = cur.h;
              A.play('greens');
              redraw();
            },
            draw(x, w, h) {
              [0, 1].forEach(i => {
                sh(x, at(w, i), h * 0.84, 32);
                put(x, one(i), at(w, i), h * 0.84);
              });
            }
          },
          hold(WORDS.make.holdToWaterLet, {
            calm: WORDS.make.howMuchWater,
            pick: [WORDS.make.aDrop, WORDS.make.upToTheLine, WORDS.make.allOfIt],
            soon: WORDS.make.stillDryABit,
            good: WORDS.make.justRightNotA,
            near: WORDS.make.nearlyToTheLine,
            late: WORDS.make.itIsSwimmingIt,
            snd: 'water',
            time: 3,
            draw(x, w, h, t) {
              [0, 1].forEach(i => {
                sh(x, at(w, i), h * 0.84, 32);
                put(x, one(i), at(w, i), h * 0.84);
              });
              const c = pic('can', canPic);
              x.save();
              const X = at(w, 0) + 70,
                Y = h * 0.84 - 150;
              x.translate(round(X), round(Y));
              x.rotate(st.on ? -0.42 : 0);
              x.drawImage(c, -20, 0);
              x.restore();
              if (st.on) {
                x.fillStyle = '#8fd6f5';
                for (let i = 0; i < 9; i++)
                  x.fillRect(
                    round(at(w, 0) + 40 + (i % 3) * 5 - i * 1.4),
                    round(Y + 40 + ((t * 160 + i * 17) % 54)),
                    2,
                    5
                  );
              }
              if (!UI.set.calm) meter(x, w / 2, round(h * 0.24), st.u, st.on);
            }
          })
        ];
      },
      toy() {
        look.t = 'ball';
        return [
          {
            ...tipTop(WORDS.make.whatWillItBe),
            ui: () =>
              bar(
                Object.keys(D.TOYS)
                  .map(k => word('toy', k, look.t === k, D.TOYS[k].n))
                  .join(''),
                'Next'
              ),
            on: {
              toy(v) {
                look.t = v;
                redraw();
              }
            },
            draw(x, w, h) {
              const c = LL.toyPic(look.t);
              x.globalAlpha = 0.45;
              x.drawImage(c, round(w / 2 - c.width), round(h * 0.78 - c.height * 2), c.width * 2, c.height * 2);
              x.globalAlpha = 1;
            }
          },
          hold(WORDS.make.holdToWeaveLet, {
            calm: WORDS.make.howTight,
            pick: ['Loose', 'Snug', WORDS.make.veryTight],
            soon: WORDS.make.stillLooseKeepGoing,
            good: WORDS.make.snugItWillLast,
            near: WORDS.make.aBitLooseThey,
            late: WORDS.make.thatIsVeryTight,
            snd: 'hay',
            time: 3.2,
            draw(x, w, h) {
              const c = LL.toyPic(look.t),
                q = clamp(st.u / PATCH[0]),
                H2 = max(1, floor(c.height * q)),
                X = round(w / 2 - c.width),
                Y = round(h * 0.78 - c.height * 2);
              x.globalAlpha = 0.22;
              x.drawImage(c, X, Y, c.width * 2, c.height * 2);
              x.globalAlpha = 1;
              x.drawImage(c, 0, c.height - H2, c.width, H2, X, Y + (c.height - H2) * 2, c.width * 2, H2 * 2);
              if (!UI.set.calm) meter(x, w / 2, round(h * 0.27), st.u, st.on);
            }
          })
        ];
      }
    };

    /* ---- the end: what you have made, and where it goes ---- */
    const done = async () => {
      const q = st.q,
        words = S.madeIt(g, k, q, look, '', 1);
      M.save();
      A.play(q ? 'trophy' : 'no');
      steps.push({
        end: 1,
        say: () =>
          `<b>${[WORDS.make.goneWrong, WORDS.make.itHasCharacter, 'Good', 'Lovely'][q]}.</b> ${words} <span class="soft-t">${WORDS.make.fetches[q]}</span>`,
        ui: () =>
          `<div class="c-br"><button class="big1" data-c="box"><span>${WORDS.make.putItInThe}<small>${WORDS.make.ofThingsForThe(g.made.length, D.MOST)}</small></span></button></div>`,
        on: {
          box: async () => {
            if (st.gone) return;
            st.gone = 1;
            await C.close(() => W.refresh());
            if (run !== M.run) return;
            await P.priceFirst([k], 'made');
            if (run !== M.run) return;
            S.madeTime(g);
            W.min = max(W.min, g.min - 45);
            M.save();
            W.refresh();
            P.pop(u.bake ? 'bake' : 'craft');
            UI.toast(WORDS.make.readyForTheStall(D.MADE[k].t), { img: 'good_' + k, pic: 'good_' + k });
          }
        },
        draw: last.draw || (() => {}),
        spark: q > 0
      });
      st.i = steps.length - 1;
      st.t = 0;
      st.say = '';
      redraw();
    };
    let last = {};
    if (u.bake) {
      const f = FIN[k]();
      steps = [...bake(), f];
      last = f;
    } else {
      steps = CRAFT[k]();
      last =
        k === 'card'
          ? steps[2]
          : k === 'toy'
            ? {
                draw(x, w, h) {
                  const c = LL.toyPic(look.t);
                  x.drawImage(c, round(w / 2 - c.width), round(h * 0.78 - c.height * 2), c.width * 2, c.height * 2);
                }
              }
            : steps[k === 'herb' ? 1 : 0];
    }
    const sparks = [];
    me = {
      id: 'make',
      cls: 'mk',
      inside: 1,
      ui: () => {
        const s = step();
        return `<div class="c-tl"><div class="nm"><b>${u.t}</b></div><p class="say1">${s.say()}</p></div>${s.ui()}${s.end || st.i ? '' : `<div class="${UI.short ? 'c-tr' : 'c-bl'}">${C.btn('out', WORDS.make.notToday, 'soft')}</div>`}`;
      },
      draw(x, w, h, t, dt) {
        st.t += dt;
        const k = S.weather(G()).k,
          ty = round(h * 0.46);
        if (u.bake) {
          const wx = round(w * 0.5 - 40);
          LL.Weather.view(x, wx, 12, 80, 62, t);
          if (st.cat) {
            /* up he comes, to see what is happening to his dinner. Then he remembers he is not interested */
            st.cat += dt;
            const up = min(1, st.cat / 0.5) * min(1, max(0, (9 - st.cat) / 0.5));
            x.save();
            x.beginPath();
            x.rect(wx, 12, 80, 62);
            x.clip();
            x.drawImage(
              pic('cat' + (sin(st.cat * 1.7) > 0.93 ? 1 : 0), () => catFace(sin(st.cat * 1.7) > 0.93 ? 1 : 0)),
              wx + 20,
              round(75 - 34 * up)
            );
            x.restore();
            if (st.cat > 9) st.cat = 0;
          }
          x.drawImage(
            pic(`kit${w}x${h}${step().bare || 0}`, () => kitchen(w, h, step().bare)),
            0,
            0
          );
          C.lamp = 1;
        } else {
          x.drawImage(
            pic(`out${se}${k}${w}x${h}`, () => outside(w, h, se, k)),
            0,
            0
          );
          C.outdoors(x, w, h, t, { sky: ty - 38, top: damp(k) ? AWN + 1 : 0, floor: ty });
        }
        const s = step();
        s.tick && s.tick(dt);
        /* a burnt one stays burnt, however much icing goes on it */
        if (st.burnt && !st.over && 'filter' in x) {
          x.filter = 'brightness(.5) sepia(.25)';
          step().draw(x, w, h, t, dt);
          x.filter = 'none';
        } else step().draw(x, w, h, t, dt);
        if (step().spark) {
          if (sparks.length < 14 && st.t < 1.4)
            sparks.push([w / 2 + (Math.random() - 0.5) * 220, h * 0.72 - Math.random() * 100, 0]);
          for (const p of sparks) {
            p[2] += dt;
            if (p[2] > 1) continue;
            const a = round(3 * sin(p[2] * PI));
            x.fillStyle = '#fff2a0';
            x.fillRect(round(p[0]) - a, round(p[1] - p[2] * 14), a * 2 + 1, 1);
            x.fillRect(round(p[0]), round(p[1] - p[2] * 14) - a, 1, a * 2 + 1);
          }
        }
      },
      down(x, y) {
        const s = step();
        s.hold && s.down(x, y);
      },
      up(x, y, tap) {
        const s = step();
        if (s.hold) return s.up();
        if (tap && s.tap) s.tap(x, y);
      },
      act() {
        const s = step();
        if (s.hold) {
          if (st.on) s.up();
          else s.down();
          return;
        }
        const b = document.querySelector('#close [data-c="next"]') || document.querySelector('#close [data-c="box"]');
        if (b) b.click();
      },
      back() {
        if (!st.i) me.on.out();
      },
      on: new Proxy(
        {},
        {
          get: (o, key) =>
            key === 'out' ? () => C.close(() => W.refresh()) : key === 'next' ? next : (step().on || {})[key]
        }
      )
    };
    M.mkStep = () => ({ i: st.i, n: steps.length, u: st.u, shelf: u.bake ? shelf() : 0, look, over: st.over });
    C.open(me);
  };
  /* small pictures for the buttons */
  const tiny = f => () => {
    const p = new Px(20, 20);
    f(p);
    return p;
  };
  for (const c of ['cherry', 'sprinkles', 'carrot'])
    LL.P['mk_' + c] =
      c === 'sprinkles'
        ? tiny(p => {
            for (let i = 0; i < 9; i++)
              p.rect(
                2 + rnd(i, 1, 71) * 14,
                3 + rnd(i, 2, 71) * 13,
                4,
                2,
                ['#ee4630', '#4a90bd', '#6cb36a', '#ffd400', '#80609a'][i % 5]
              );
          })
        : c === 'cherry'
          ? tiny(p => {
              p.line(10, 9, 14, 2, '#43854a');
              p.oval(9, 12, 6, 6, '#c4453a');
              p.oval(7, 10, 2, 2, '#ffb0a0');
            })
          : tiny(p => {
              for (const i of [-2, 0, 2]) p.line(10, 7, 10 + i * 2, 1, '#43854a');
              for (let j = 0; j < 13; j++) p.rect(6 + j * 0.3, 6 + j, max(1, 8 - j * 0.6), 1, '#f08a3a');
            });
  LL.P.mk_seeds = tiny(p => {
    for (let i = 0; i < 8; i++) {
      const x = 3 + (i % 3) * 6 + (i > 2 && i < 6 ? 2 : 0),
        y = 4 + floor(i / 3) * 6;
      p.oval(x, y, 2.4, 1.6, '#4b6a3a');
      p.set(x, y - 1, '#86a86a');
    }
  });
  LL.P.mk_fruit = tiny(p => {
    for (const [x, y] of [
      [6, 7],
      [14, 8],
      [9, 14]
    ]) {
      p.oval(x, y, 4, 3.4, '#f0872c');
      p.oval(x - 1, y - 1, 1.4, 1, '#ffd98a');
    }
  });
  LL.P.mk_berries = tiny(p => {
    for (const [x, y] of [
      [6, 7],
      [14, 7],
      [10, 13]
    ]) {
      p.oval(x, y, 3.8, 3.8, '#a93345');
      p.oval(x - 1, y - 1, 1.3, 1, '#ff9aa8');
    }
  });
  LL.P.mk_flower = tiny(p => {
    for (let i = 0; i < 5; i++)
      p.oval(10 + cos(i * 1.257 - 1.57) * 5, 10 + sin(i * 1.257 - 1.57) * 5, 3.6, 3.4, '#ffffff');
    p.oval(10, 10, 2.8, 2.6, '#ffd400');
    p.outline(INK);
  });
  LL.P.mk_bun = tiny(p => {
    p.rect(6, 2, 3, 9, '#fffaf0');
    p.rect(11, 2, 3, 9, '#fffaf0');
    p.oval(10, 13, 6.4, 5, '#fffaf0');
    p.rect(7, 12, 1, 2, INK);
    p.rect(12, 12, 1, 2, INK);
    p.outline(INK);
  });
  LL.P.mk_star = tiny(p => {
    p.rect(9, 2, 3, 15, '#ffd400');
    p.rect(3, 7, 15, 4, '#ffd400');
    p.rect(6, 5, 9, 10, '#ffd400');
    p.outline(INK);
  });
  for (let i = 0; i < 4; i++) {
    LL.P['mk_s' + i] = tiny(p => stampOn(p, 10, [12, 11, 10, 9][i], i, 0.62));
    LL.P['mk_p' + i] = tiny(p => pot1(p, 10, 19, 0.56, '#4a90bd', i));
  }
  LL.P.mktable = () => LL.workTable(1);

  /* ---------- the table in the yard ---------- */
  LL.workTable = n =>
    thing(48, 34, p => {
      p.rect(4, 14, 40, 5, WOOD[3]);
      p.rect(4, 14, 40, 1, WOOD[4]);
      p.rect(4, 19, 40, 1, WOOD[1]);
      for (const x of [6, 39]) {
        p.rect(x, 20, 3, 12, WOOD[2]);
        p.rect(x, 20, 1, 12, WOOD[4]);
      }
      p.rect(8, 26, 32, 2, WOOD[1]);
      /* a jar of brushes, two pots of paint, a roll of paper */ p.rect(8, 8, 6, 6, '#bce4f7');
      for (const [x, c] of [
        [8, '#ee4630'],
        [10, '#d9a463'],
        [12, '#4a90bd']
      ])
        p.rect(x, 3 + (x === 10 ? -1 : 0), 1, 6, c);
      p.rect(17, 10, 5, 4, '#cbd2de');
      p.rect(17, 9, 5, 2, '#ee4630');
      p.rect(23, 10, 5, 4, '#cbd2de');
      p.rect(23, 9, 5, 2, '#ffd400');
      p.rect(31, 10, 11, 4, '#fffaf0');
      p.oval(31, 12, 1.6, 2, '#d9cdb4');
      if (n) {
        p.rect(12, 21, 24, 9, '#b57a45');
        p.rect(12, 21, 24, 2, '#d9a463');
        for (let i = 0; i < min(4, n); i++)
          p.rect(14 + i * 5, 18, 4, 4, ['#ff8fb0', '#a7d8ee', '#ffd400', '#6cb36a'][i]);
      }
    });
  L.WORK = [612, 324];
  L.workAt = (g, put, spr) => {
    if (!S.bakeOpen(g)) return;
    const n = min(4, (g.made || []).length);
    put(
      spr('worktable' + n, () => LL.workTable(n)),
      L.WORK[0],
      L.WORK[1],
      L.WORK[1],
      22,
      28
    );
  };
  P.makeSpot = (g, add) => {
    if (!S.bakeOpen(g)) return;
    const no = S.canMake(g);
    add({
      id: 'make',
      at: [L.WORK[0], L.WORK[1] + 10],
      r: 34,
      box: [L.WORK[0] - 24, L.WORK[1] - 34, 48, 40],
      label: no ? WORDS.make.lookInTheBox : WORDS.make.makeSomething,
      icon: 'good_card',
      soft: 1,
      first: M.goal === 'make' ? 1 : 0,
      do: () => P.make()
    });
  };

  /* ---------- what will you make? ---------- */
  /* bake: only what you bake, because Brenda's asked you round for it */
  P.make = bake => {
    const g = G(),
      no = S.canMake(g),
      l = Object.keys(D.MADE).filter(k => !D.MADE[k].grown),
      box = g.made || [];
    const it = k =>
      row(
        'go',
        k,
        D.MADE[k].t,
        D.MADE[k].d +
          (S.makeCost(g, k) ? ', £' + S.makeCost(g, k) : S.ownCake(g, k) ? ', ' + WORDS.patch.yourOwnCarrots : '') +
          (S.lately(g, k) < 1 ? WORDS.make.soldLastWeekSo : ''),
        no || S.madeNo(g, k),
        { img: `<span class="fit3">${UI.pic('good_' + k, 0.8)}</span>` }
      );
    const h = UI.open({
      title: bake ? WORDS.fortnight.whatWillYouBake : WORDS.make.whatWillYouMake,
      help: 'make',
      icon: bake ? 'good_cup' : 'good_card',
      w: bake ? 34 : 54,
      html: `<div class="cols">${
        bake
          ? ''
          : `<div><p class="big">${WORDS.make.atTheTable}</p>${l
              .filter(k => !D.MADE[k].bake)
              .map(it)
              .join('')}</div>`
      }<div><p class="big">${WORDS.make.inBrendasKitchen}</p>${l
        .filter(k => D.MADE[k].bake)
        .map(it)
        .join(
          ''
        )}<div class="card gap" style="margin-top:.4em"><span>${WORDS.make.inTheBoxFor} <b>${box.length}</b> ${WORDS.make.ofA(D.MOST)}</span>${box.length ? '<span class="boxed"></span>' : `<span class="soft-t">${WORDS.make.nothingYetWhateverYou}</span>`}</div></div></div>`,
      foot:
        `<span class="grow soft-t">${no ? no + '.' : WORDS.make.oneADayIt}</span>` +
        btn('close', bake ? WORDS.fortnight.someOtherDay : WORDS.make.leaveIt, '', 'soft'),
      on: {
        go(k) {
          h.close();
          go(k);
        }
      }
    });
    const b = h.pan.querySelector('.boxed');
    if (b)
      for (const m of box) {
        const c = LL.madePic(m),
          q = document.createElement('canvas');
        q.width = c.width;
        q.height = c.height;
        q.getContext('2d').drawImage(c, 0, 0);
        q.className = 'mini';
        q.style.setProperty('--w', c.width);
        b.appendChild(q);
      }
  };
  P.makeGo = go;

  /* on the stall: every thing in its own place. sc: the scene, l: up to four things */
  LL.stallMade = (sc, l) => {
    let t = 0,
      f = 0;
    for (const m of l) {
      const c = LL.madePic(m),
        at =
          m.k === 'flags'
            ? [330, 40, 106]
            : m.k === 'pot' || m.k === 'herb' || m.k === 'toy'
              ? [
                  [234, 116, 113],
                  [190, 120, 117]
                ][f++ % 2]
              : [
                  [356, 87, 105],
                  [300, 87, 105],
                  [330, 87, 105]
                ][t++ % 3];
      sc.items.push({
        c,
        x: round(at[0] - c.width / 2),
        y: round(at[1] - c.height + 2),
        z: at[2],
        sh: at[1] > 100 ? round(c.width * 0.7) : 0,
        cx: at[0],
        cy: at[1]
      });
    }
    sc.items.sort((a, b) => a.z - b.z);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
