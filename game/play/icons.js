/* The Lucky Lop: pictures used by the menus. UI.pic(name) turns these into little canvases */
(LL => {
  const { Px, INK, WOOD, thing, rnd } = LL,
    T = LL.T,
    P = (LL.P = {}),
    mk =
      (w, h, f, line = 1) =>
      () => {
        const p = new Px(w, h);
        f(p);
        return line ? p.outline(INK) : p;
      };
  const HAY = ['#b5842f', '#d5a946', '#f0cf73', '#fae39d'];
  /* small signs for the edges of the screen */
  P.coin = mk(13, 13, p => {
    p.oval(6.5, 6.5, 5.4, 5.4, '#c98d1e');
    p.oval(6.5, 6, 5, 5, '#ffd400');
    p.oval(6.5, 6, 3.4, 3.4, '#f0b429');
    p.rect(6, 3, 1, 6, '#fff2a0');
    p.rect(3, 4, 1, 2, '#fff2a0');
  });
  const heart = n =>
    mk(13, 12, p => {
      const f = c => {
        p.oval(4, 4.2, 3, 3, c);
        p.oval(9, 4.2, 3, 3, c);
        for (let j = 0; j < 6; j++) p.rect(1 + j, 5 + j, 11 - j * 2, 1, c);
      };
      f('#8a7560');
      if (n) {
        const q = new Px(13, 12),
          g = c => {
            q.oval(4, 4.2, 3, 3, c);
            q.oval(9, 4.2, 3, 3, c);
            for (let j = 0; j < 6; j++) q.rect(1 + j, 5 + j, 11 - j * 2, 1, c);
            q.rect(3, 2, 2, 2, '#ffb39a');
          };
        g('#ee4630');
        for (let y = 0; y < 12; y++)
          for (let x = 0; x < 13; x++)
            if (q.on(x, y) && x < 1 + n * 11.4) {
              const i = (y * 13 + x) * 4;
              p.set(x, y, '#' + [0, 1, 2].map(k => q.d[i + k].toString(16).padStart(2, '0')).join(''));
            }
      }
    });
  for (let i = 0; i <= 4; i++) P['heart' + i] = heart(i / 4);
  P.mug = mk(13, 13, p => {
    p.rect(2, 4, 7, 8, '#4a90bd');
    p.rect(2, 4, 7, 1, '#a7d8ee');
    p.rect(2, 5, 1, 6, '#79b9dc');
    p.rect(9, 6, 2, 1, '#4a90bd');
    p.rect(10, 7, 1, 2, '#4a90bd');
    p.rect(9, 9, 2, 1, '#4a90bd');
    p.rect(4, 1, 1, 2, '#ffffff');
    p.rect(6, 0, 1, 3, '#ffffff');
  });
  P.sun = mk(15, 15, p => {
    for (const [a, b] of [
      [7, 1],
      [7, 13],
      [1, 7],
      [13, 7],
      [3, 3],
      [11, 3],
      [3, 11],
      [11, 11]
    ])
      p.rect(a, b, 1, 1, '#f0b429');
    p.oval(7.5, 7.5, 4.4, 4.4, '#ffd400');
    p.rect(5, 5, 2, 2, '#fff2a0');
  });
  P.hot = mk(15, 15, p => {
    for (const [a, b] of [
      [7, 1],
      [7, 13],
      [1, 7],
      [13, 7],
      [3, 3],
      [11, 3],
      [3, 11],
      [11, 11]
    ])
      p.rect(a, b, 1, 1, '#ee4630');
    p.oval(7.5, 7.5, 5, 5, '#ff7a3c');
    p.oval(7.5, 7.5, 3.4, 3.4, '#ffd400');
  });
  const cl = (p, y, c = '#ffffff', d = '#c4ccd9') => {
    p.oval(5, y + 4, 3.4, 3, d);
    p.oval(9.5, y + 3, 4, 4, d);
    p.oval(5, y + 3.4, 3.2, 2.8, c);
    p.oval(9.5, y + 2.4, 3.8, 3.8, c);
    p.rect(3, y + 5, 9, 2, d);
  };
  P.cloud = mk(15, 13, p => cl(p, 2));
  /* something to wash your hands with, and the bubbles */
  P.soap = mk(16, 15, p => {
    p.rect(2, 6, 8, 8, '#5bb0a0');
    p.rect(2, 6, 2, 8, '#8fd6c6');
    p.rect(3, 9, 6, 3, '#fffaf0');
    p.rect(5, 3, 2, 3, '#e9e0cc');
    p.rect(1, 1, 7, 2, '#e9e0cc');
    p.oval(12.5, 5.5, 2, 2, '#bfe6f7');
    p.rect(12, 4, 1, 1, '#ffffff');
    p.oval(13, 11, 1.6, 1.6, '#bfe6f7');
  });
  P.rain = mk(15, 15, p => {
    cl(p, 1, '#dfe6ee', '#9fb0c4');
    for (const x of [4, 7, 10]) p.rect(x, 10 + (x % 2), 1, 3, '#4aa3d8');
  });
  P.snow = mk(15, 15, p => {
    cl(p, 1);
    for (const [x, y] of [
      [4, 11],
      [7, 12],
      [10, 11]
    ])
      p.rect(x, y, 2, 2, '#ffffff');
  });
  P.frost = mk(15, 15, p => {
    p.rect(7, 2, 1, 11, '#8fd6f5');
    p.rect(2, 7, 11, 1, '#8fd6f5');
    p.line(4, 4, 10, 10, '#d5eef7');
    p.line(10, 4, 4, 10, '#d5eef7');
  });
  P.moon = mk(13, 13, p => {
    p.oval(6.5, 6.5, 5, 5, '#fff2b0');
    p.oval(9, 5, 4.2, 4.2, '#4a5c8d');
  });
  P.menu = mk(15, 13, p => {
    for (const y of [1, 5, 9]) {
      p.rect(1, y, 13, 3, '#fff6df');
      p.rect(1, y + 2, 13, 1, '#d9c39a');
    }
  });
  P.hand = mk(15, 16, p => {
    const s = '#ffd8b4';
    p.rect(4, 6, 8, 8, s);
    for (const [x, y, h] of [
      [4, 3, 5],
      [6, 1, 6],
      [8, 1, 6],
      [10, 3, 5]
    ])
      p.rect(x, y, 2, h, s);
    p.rect(1, 8, 4, 2, s);
    p.rect(4, 13, 8, 1, '#efb68d');
    p.rect(4, 14, 8, 1, '#2f3e6b');
  });
  P.eye = mk(17, 12, p => {
    p.oval(8.5, 6, 7.4, 4.4, '#ffffff');
    p.oval(8.5, 6, 3.2, 3.2, '#4a90bd');
    p.oval(8.5, 6, 1.6, 1.6, INK);
    p.rect(9, 4, 1, 1, '#ffffff');
  });
  P.door = mk(12, 16, p => {
    p.rect(1, 1, 10, 14, '#f4ead2');
    p.rect(2, 2, 8, 13, '#4a90bd');
    p.rect(2, 2, 1, 13, '#79b9dc');
    p.rect(8, 8, 1, 2, '#ffd400');
  });
  P.phone = mk(15, 13, p => {
    p.rect(2, 1, 11, 3, '#c4453a');
    p.rect(1, 2, 4, 4, '#c4453a');
    p.rect(10, 2, 4, 4, '#c4453a');
    p.oval(7.5, 8.5, 5.6, 3.6, '#c4453a');
    p.oval(7.5, 8, 2, 1.6, '#fff6df');
    p.rect(3, 1, 8, 1, '#ffa48c');
  });
  P.talk = mk(15, 14, p => {
    p.oval(7.5, 6, 6.4, 5, '#ffffff');
    p.rect(4, 10, 3, 2, '#ffffff');
    p.rect(4, 12, 1, 1, '#ffffff');
    for (const x of [4, 7, 10]) p.rect(x, 5, 2, 2, INK);
  });
  P.paw = mk(
    13,
    13,
    p => {
      const c = '#6b4a3a';
      p.oval(6.5, 8.5, 3.6, 3, c);
      for (const [x, y] of [
        [2.6, 5],
        [5, 2.6],
        [8, 2.6],
        [10.4, 5]
      ])
        p.oval(x, y, 1.5, 1.8, c);
    },
    0
  );
  /* a big back foot, coming down hard */
  P.thump = mk(19, 17, p => {
    const [FUR, PALE, PAD] = ['#b9aeb6', '#ddd4da', '#f09aad'];
    p.oval(9.5, 10, 4.6, 6, FUR);
    p.oval(9.5, 5, 5.2, 3, FUR);
    p.rect(5, 1, 2, 3, FUR);
    p.rect(8, 0, 3, 3, FUR);
    p.rect(12, 1, 2, 3, FUR);
    p.rect(6, 3, 1, 9, PALE);
    p.oval(9.5, 11, 2.4, 3, PAD);
    for (const [x, y] of [
      [5, 4],
      [8, 3],
      [10, 3],
      [13, 4]
    ])
      p.rect(x, y, 1, 2, PAD);
  });
  /* Ivy's face, for her review: in colour for each one she's given, and faded for the rest */
  const ivyFace = on => p => {
    const [EAR, IN, HEAD, LIGHT, EYE, NOSE] = on
      ? ['#6f6974', '#8d8690', '#b9b2ba', '#dcd6dc', INK, '#e8718a']
      : ['#cdbb98', '#d6c6a6', '#e6d8bb', '#efe4cc', '#a8936c', '#bda983'];
    p.oval(9, 7, 5.4, 5.6, HEAD);
    p.oval(9, 10, 4.4, 3.6, LIGHT);
    p.rect(8, 2, 2, 4, LIGHT);
    for (const s of [0, 1]) {
      const X = (x, w) => (s ? 18 - x - w : x);
      p.rect(X(3, 4), 1, 4, 3, EAR);
      p.rect(X(1, 4), 3, 4, 7, EAR);
      p.rect(X(1, 3), 10, 3, 2, EAR);
      p.rect(X(2, 1), 5, 1, 4, IN);
      p.rect(X(5, 2), 6, 2, 2, EYE);
      if (on) {
        p.rect(X(5, 1), 6, 1, 1, '#ffffff');
        p.rect(X(6, 1), 11, 1, 1, '#ffb3c1');
      }
    }
    p.rect(8, 9, 2, 1, NOSE);
    p.rect(7, 11, 4, 1, on ? '#7d7780' : NOSE);
  };
  P.ivyOn = mk(18, 14, ivyFace(1));
  P.ivyOff = mk(18, 14, ivyFace(0), 0);
  P.tick = mk(13, 11, p => {
    p.line(2, 5, 5, 8, '#43855a');
    p.line(2, 6, 5, 9, '#43855a');
    p.line(5, 8, 10, 2, '#43855a');
    p.line(5, 9, 11, 2, '#43855a');
    p.line(2, 4, 5, 7, '#6cb36a');
  });
  P.back = mk(12, 12, p => {
    for (let i = 0; i < 5; i++) p.rect(1 + i, 5 - i, 2, 2 + i * 2, '#a93325');
    p.rect(6, 4, 5, 4, '#a93325');
    p.rect(6, 4, 5, 1, '#ee4630');
    for (let i = 1; i < 5; i++) p.rect(1 + i, 5 - i, 1, 1, '#ee4630');
  });
  P.down = mk(14, 9, p => {
    for (let i = 0; i < 5; i++) p.rect(2 + i, 1 + i, 10 - i * 2, 2, '#a93325');
    p.rect(2, 1, 10, 1, '#ee4630');
  });
  P.cross = mk(12, 12, p => {
    for (const d of [0, 1]) {
      p.line(2 + d, 2, 9, 9 - d, '#ee4630');
      p.line(9 - d, 2, 2, 9 - d, '#ee4630');
      p.line(2, 2 + d, 9 - d, 9, '#c4453a');
      p.line(9, 2 + d, 2 + d, 9, '#c4453a');
    }
  });
  P.star = mk(15, 15, p => {
    p.rect(7, 1, 1, 3, '#ffd400');
    p.rect(6, 3, 3, 3, '#ffd400');
    p.rect(1, 5, 13, 2, '#ffd400');
    p.rect(3, 7, 9, 2, '#ffd400');
    p.rect(4, 9, 7, 2, '#ffd400');
    p.rect(3, 11, 3, 2, '#f0b429');
    p.rect(9, 11, 3, 2, '#f0b429');
    p.rect(6, 4, 1, 3, '#fff2a0');
  });
  P.camera = mk(17, 14, p => {
    p.rect(1, 3, 15, 10, '#47506a');
    p.rect(5, 1, 6, 3, '#47506a');
    p.rect(1, 3, 15, 1, '#8c97aa');
    p.oval(8.5, 8, 4, 4, '#1b1420');
    p.oval(8.5, 8, 2.6, 2.6, '#4aa3d8');
    p.rect(7, 6, 1, 1, '#ffffff');
    p.rect(13, 5, 2, 1, '#ee4630');
  });
  P.lock = mk(12, 14, p => {
    p.rect(3, 1, 6, 2, '#8c97aa');
    p.rect(2, 2, 2, 5, '#8c97aa');
    p.rect(8, 2, 2, 5, '#8c97aa');
    p.rect(1, 6, 10, 7, '#d5a946');
    p.rect(1, 6, 10, 1, '#fae39d');
    p.rect(5, 8, 2, 3, INK);
  });
  P.house = mk(15, 14, p => {
    for (let j = 0; j < 6; j++) p.rect(7 - j, 1 + j, 1 + j * 2, 1, '#c4453a');
    p.rect(3, 7, 9, 6, '#fff6df');
    p.rect(6, 9, 3, 4, '#4a90bd');
  });
  P.post = mk(15, 11, p => {
    p.rect(1, 1, 13, 9, '#ffffff');
    for (let i = 0; i < 6; i++) {
      p.set(1 + i, 1 + i, '#c4453a');
      p.set(13 - i, 1 + i, '#c4453a');
    }
    p.rect(2, 9, 11, 1, '#d9c9ac');
  });
  P.people = mk(17, 13, p => {
    p.oval(6, 4, 2.8, 2.8, '#ffd8b4');
    p.oval(6, 11, 5, 4, '#ee4630');
    p.oval(12, 5, 2.4, 2.4, '#965f49');
    p.oval(12, 12, 4, 4, '#ffd400');
  });
  P.gate = mk(17, 14, p => {
    for (const x of [1, 14]) {
      p.rect(x, 1, 2, 12, WOOD[1]);
      p.rect(x, 1, 1, 12, WOOD[3]);
    }
    for (const y of [4, 7, 10]) p.rect(3, y, 11, 1, WOOD[4]);
    p.line(3, 10, 13, 4, WOOD[3]);
  });
  P.spade = mk(12, 18, p => {
    p.rect(3, 1, 6, 2, WOOD[3]);
    p.rect(3, 1, 6, 1, WOOD[4]);
    p.rect(5, 3, 2, 7, WOOD[3]);
    p.rect(5, 3, 1, 7, WOOD[4]);
    p.rect(2, 9, 8, 6, '#8c97aa');
    p.rect(3, 15, 6, 1, '#8c97aa');
    p.rect(4, 16, 4, 1, '#66718a');
    p.rect(2, 9, 2, 6, '#dfe6ee');
    p.rect(9, 9, 1, 6, '#66718a');
  });
  P.tools = mk(15, 15, p => {
    p.rect(6, 5, 2, 9, WOOD[3]);
    p.rect(6, 5, 1, 9, WOOD[4]);
    p.rect(3, 1, 9, 4, '#8c97aa');
    p.rect(3, 1, 9, 1, '#dfe6ee');
    p.rect(11, 2, 3, 1, '#66718a');
  });
  P.crown = mk(16, 13, p => {
    for (const [x, h] of [
      [2, 7],
      [7, 9],
      [12, 7]
    ])
      for (let j = 0; j < h; j++) p.rect(x + 1 - j * 0.28, 10 - h + j, 1 + j * 0.56, 1, '#ffd400');
    p.rect(2, 8, 12, 3, '#f0b429');
    p.rect(2, 8, 12, 1, '#fff2a0');
    for (const x of [3, 7, 11]) p.rect(x, 9, 2, 1, '#c4453a');
  });
  P.flower = mk(15, 15, p => {
    p.rect(7, 8, 1, 6, '#43855a');
    p.rect(8, 11, 3, 1, '#6cb36a');
    for (const [x, y] of [
      [7.5, 2.6],
      [4, 5],
      [11, 5],
      [5.4, 8],
      [9.6, 8]
    ])
      p.oval(x, y, 2.4, 2.4, '#ff8fb0');
    p.oval(7.5, 5.6, 2, 2, '#ffd400');
  });
  P.ticket = mk(17, 11, p => {
    p.rect(1, 2, 15, 7, '#ffd400');
    p.rect(1, 2, 15, 1, '#fff2a0');
    for (let j = 3; j < 9; j += 2) p.rect(11, j, 1, 1, '#a8741c');
    p.rect(4, 5, 5, 1, '#a93325');
  });
  P.jar = mk(15, 17, p => {
    p.rect(3, 1, 9, 3, '#c4453a');
    p.rect(3, 1, 9, 1, '#ff8a6e');
    p.rect(2, 4, 11, 12, '#dff0f5');
    p.rect(3, 9, 9, 6, '#ffd400');
    p.rect(3, 9, 9, 1, '#fff2a0');
    for (const [x, y] of [
      [4, 11],
      [8, 13],
      [10, 11]
    ])
      p.rect(x, y, 2, 1, '#c98d1e');
    p.rect(3, 5, 1, 9, '#ffffff');
  });
  P.brush = mk(17, 13, p => {
    p.rect(1, 2, 7, 3, WOOD[3]);
    p.rect(1, 2, 7, 1, WOOD[4]);
    p.oval(11, 4, 4.6, 3.2, WOOD[3]);
    p.oval(11, 3.4, 4, 2, WOOD[4]);
    for (let x = 8; x < 15; x += 2) p.rect(x, 7, 1, 4, '#fff6df');
  });
  P.stake = () => LL.Land.stake();
  P.tune = () =>
    thing(20, 24, p => {
      p.rect(6, 4, 2, 15, INK);
      p.rect(15, 2, 2, 15, INK);
      p.rect(6, 2, 11, 4, INK);
      p.oval(5, 19, 3.6, 2.8, INK);
      p.oval(14, 17, 3.6, 2.8, INK);
      p.oval(4.4, 18.4, 1.4, 1, '#ee4630');
      p.oval(13.4, 16.4, 1.4, 1, '#ee4630');
    });
  P.herb = () =>
    thing(28, 32, p => {
      for (const [x, y, a, b] of [
        [14, 8, 5, 6],
        [7, 12, 5, 4],
        [21, 12, 5, 4],
        [10, 16, 5, 4],
        [18, 16, 5, 4]
      ]) {
        p.oval(x, y, a, b, '#437a42');
        p.oval(x - 1, y - 1, a - 1.6, b - 1.4, '#8ccb5d');
      }
      p.rect(13, 14, 2, 6, '#5f9a4a');
      for (let j = 0; j < 11; j++) p.rect(6 + j * 0.3, 19 + j, 16 - j * 0.6, 1, j < 3 ? '#e39a6c' : '#c9764a');
    });
  /* carrier, sack and so on: supplies */
  P.bale = () => LL.bale();
  P.bag = () =>
    thing(24, 28, p => {
      p.rect(3, 5, 18, 22, '#4a90bd');
      p.rect(3, 5, 3, 22, '#79b9dc');
      p.rect(18, 5, 3, 22, '#2f6a94');
      p.rect(5, 2, 14, 4, '#2f6a94');
      p.rect(6, 11, 12, 10, '#fff6df');
      p.oval(12, 16, 3.4, 3, '#a9743f');
    });
  P.litter = () =>
    thing(26, 24, p => {
      p.rect(2, 3, 22, 19, '#d9c39a');
      p.rect(2, 3, 22, 3, '#f0e4c4');
      p.rect(2, 12, 22, 2, '#b59c78');
      for (let i = 0; i < 16; i++) p.rect(4 + rnd(i, 1) * 17, 7 + rnd(i, 2) * 13, 2, 1, i % 2 ? '#fffaf0' : '#b59c78');
    });
  P.greens = () =>
    thing(28, 24, p => {
      p.soft(
        [
          [9, 8, 6, 5],
          [18, 8, 6, 5]
        ],
        ['#2f5d34', '#43854a', '#5fa75a', '#86c86e', '#b5e389'],
        { depth: 5 }
      );
      for (const y of [11, 16]) {
        p.rect(2, y, 24, 4, WOOD[3]);
        p.rect(2, y, 24, 1, WOOD[4]);
      }
      p.rect(2, 11, 2, 11, WOOD[1]);
      p.rect(24, 11, 2, 11, WOOD[1]);
    });
  /* upgrades */
  P.shelf = () =>
    thing(44, 36, p => {
      p.rect(2, 2, 40, 32, '#7b9a85');
      for (const y of [12, 24]) {
        p.rect(2, y, 40, 3, WOOD[2]);
        p.rect(2, y, 40, 1, WOOD[4]);
      }
      p.rect(6, 5, 8, 7, '#d5a946');
      p.rect(17, 7, 5, 5, '#ee4630');
      p.rect(25, 4, 4, 8, '#4a90bd');
      p.rect(30, 5, 4, 7, '#fff6df');
      p.rect(7, 18, 12, 6, '#b98a55');
      p.oval(28, 21, 4, 3, '#74b155');
      p.rect(2, 30, 40, 4, WOOD[1]);
    });
  P.run = () => {
    const p = new Px(64, 58);
    LL.runParts.runBack(p, 5, 25, 54, 28, 'summer');
    const r = LL.rabbit('agouti' in {} ? 'x' : LD.STARS.nutmeg.coat, 'side', 0.55);
    p.blit(r, 22, 30);
    LL.runParts.runFront(p, 5, 25, 54, 28);
    return p;
  };
  P.tunnel = () => LL.tunnel();
  P.bed = () => LL.bed('summer');
  P.tin = () =>
    thing(22, 28, p => {
      p.rect(3, 4, 16, 22, '#ee4630');
      p.oval(11, 4, 8, 2.4, '#ffa48c');
      p.rect(8, 3, 6, 1, INK);
      p.rect(3, 11, 16, 9, '#fff6df');
      LL.text(p, '£', 8, 12, '#a93325');
      p.rect(3, 5, 2, 20, '#ff7a5c');
    });
  P.stall = () => T.stallTable();
  P.shade = () =>
    thing(50, 34, p => {
      for (let j = 0; j < 14; j++) p.rect(4 + j, 4 + j, 42 - j * 2, 1, j % 6 < 3 ? '#fff6df' : '#8fd6f5');
      p.rect(4, 4, 2, 28, WOOD[2]);
      p.rect(44, 4, 2, 28, WOOD[2]);
      p.oval(25, 30, 18, 2.6, '#33714a');
    });
  /* a clear sheet with ribs in it, on two posts */
  P.cover = () =>
    thing(50, 34, p => {
      for (let j = 0; j < 11; j++) p.rect(3 + j * 0.4, 5 + j, 44 - j * 0.8, 1, '#cfe8f2', 0.85);
      for (let x = 6; x < 46; x += 5) p.rect(x, 5, 1, 11, '#8fb6c8');
      p.rect(3, 4, 44, 2, '#8c97aa');
      p.rect(4, 15, 42, 1, '#ffffff');
      p.rect(5, 6, 2, 26, WOOD[2]);
      p.rect(43, 6, 2, 26, WOOD[2]);
    });
  P.towel = () =>
    thing(30, 18, p => {
      p.rect(2, 4, 26, 5, '#8fd6f5');
      p.rect(2, 4, 26, 1, '#d5eef7');
      p.rect(2, 9, 26, 6, '#6fb9dc');
      p.rect(2, 11, 26, 1, '#ffffff');
      p.rect(2, 6, 26, 1, '#ffffff');
      for (let x = 3; x < 28; x += 3) p.rect(x, 15, 1, 2, '#d5eef7');
    });
  P.tarp = () =>
    thing(44, 22, p => {
      p.rect(3, 5, 38, 13, '#3c6aa8');
      p.rect(3, 5, 38, 2, '#6b95c9');
      for (const x of [8, 19, 30]) p.line(x, 6, x + 4, 17, '#2d5488');
      for (const [x, y] of [
        [5, 7],
        [38, 7],
        [5, 15],
        [38, 15]
      ])
        p.rect(x, y, 2, 2, '#d3d9dd');
    });
  P.fan = () =>
    thing(30, 38, q => {
      q.rect(13, 20, 4, 14, '#8c97aa');
      q.oval(15, 34, 9, 3, '#66718a');
      q.oval(15, 13, 12, 12, '#d3d9dd');
      q.oval(15, 13, 9.5, 9.5, '#8c97aa');
      q.oval(10, 10, 4.4, 3.4, '#e9edf0');
      q.oval(19, 10, 3.4, 4.4, '#e9edf0');
      q.oval(15, 18, 3.4, 4.4, '#e9edf0');
      q.oval(15, 13, 2.2, 2.2, '#47506a');
    });
  P.nightcam = () =>
    thing(26, 36, p => {
      p.rect(12, 14, 3, 20, WOOD[1]);
      p.rect(3, 3, 20, 13, '#47506a');
      p.rect(3, 3, 20, 1, '#8c97aa');
      p.oval(9, 9.5, 4, 4, '#1b1420');
      p.oval(9, 9.5, 2.6, 2.6, '#4aa3d8');
      p.rect(18, 6, 2, 2, '#ee4630');
    });
  P.roll = () =>
    thing(42, 34, p => {
      p.oval(13, 18, 11, 13, '#e79aa8');
      p.oval(13, 18, 7, 9, '#f6c5cc');
      p.oval(13, 18, 3, 4, '#c46f80');
      p.rect(13, 5, 26, 26, '#e79aa8');
      p.rect(13, 5, 26, 4, '#f6c5cc');
      for (let i = 0; i < 24; i++) p.rect(14 + rnd(i, 1) * 23, 9 + rnd(i, 2) * 20, 3, 1, i % 2 ? '#f6c5cc' : '#c46f80');
      p.oval(13, 18, 11, 13, '#d9808f', 0.5);
      p.oval(13, 18, 6, 8, '#f6c5cc');
    });
  P.aircon = () =>
    thing(50, 28, p => {
      p.rect(2, 2, 46, 20, '#e4e8ee');
      p.rect(2, 2, 46, 2, '#ffffff');
      p.rect(2, 18, 46, 4, '#b8c0cc');
      for (let i = 0; i < 4; i++) p.rect(6, 7 + i * 2, 30, 1, '#b8c0cc');
      p.rect(40, 7, 4, 3, '#6cb36a');
      for (let i = 0; i < 3; i++) p.line(12 + i * 12, 23, 9 + i * 12, 27, '#8fd6f5');
    });
  P.quiet = () =>
    thing(40, 34, p => {
      p.rect(2, 6, 36, 26, '#dceef2');
      p.rect(2, 6, 36, 2, '#ffffff');
      p.rect(2, 28, 36, 4, WOOD[2]);
      p.oval(20, 26, 13, 4, '#ff8fb0');
      p.rect(29, 10, 5, 13 - 6, '#ee4630');
      p.rect(31, 9, 1, 9, '#fff6df');
      p.rect(28, 13, 7, 1, '#fff6df');
      p.blit(LL.rabbit(LD.STARS.clover.coat, 'loaf', 0.5, { eyes: 'shut' }), 8, 11);
    });
  P.files = () => T.cabinet(1);
  P.mugs = () =>
    thing(40, 34, p => {
      LL.planks(p, 3, 12, 34, 20, WOOD, 1, 6);
      for (let j = 0; j < 10; j++) p.rect(1 + j * 0.4, 11 - j, 38 - j * 0.8, 1, '#64895a');
      p.rect(8, 17, 9, 15, '#ebb52f');
      p.rect(21, 17, 12, 9, '#8fc4e0');
    });
  P.shop = () => LL.shopHouse('summer');
  P.box = () => T.cardbox();
  P.carrier = () => T.carrier(0);
  P.photo = mk(17, 17, p => {
    p.rect(1, 1, 15, 15, '#ffffff');
    p.rect(3, 3, 11, 9, '#8fd6f5');
    p.rect(3, 9, 11, 3, '#6cb36a');
    p.oval(8.5, 9, 3, 2, '#c4bfc3');
  });
  P.basket = mk(22, 20, p => {
    p.soft(
      [
        [8, 7, 5, 4],
        [14, 7, 5, 4]
      ],
      ['#2f5d34', '#43854a', '#5fa75a', '#86c86e', '#b5e389'],
      { depth: 4 }
    );
    p.rect(2, 10, 18, 8, WOOD[2]);
    p.rect(2, 10, 18, 1, WOOD[4]);
    for (let x = 4; x < 20; x += 4) p.rect(x, 11, 1, 7, WOOD[1]);
  });
  P.note = mk(22, 18, p => {
    p.rect(1, 1, 20, 16, '#fffaf0');
    p.rect(1, 1, 20, 2, '#ff8fb0');
    for (let i = 0; i < 3; i++) p.rect(4, 6 + i * 3, 14 - i * 4, 1, '#b9a583');
    p.oval(17, 14, 1.6, 1.6, '#ee4630');
  });
  P.key = mk(18, 22, p => {
    p.rect(2, 2, 14, 4, WOOD[2]);
    p.rect(2, 2, 14, 1, WOOD[4]);
    p.oval(9, 10, 3, 3, '#ffd400');
    p.oval(9, 10, 1.4, 1.4, '#6b4a3a');
    p.rect(8, 13, 2, 7, '#ffd400');
    p.rect(10, 17, 2, 1, '#ffd400');
  });
  P.apphay = () => LL.bale();
  P.appmoney = P.coin;
  /* computer programs */
  const app = (bg, f) =>
    mk(30, 30, p => {
      p.rect(2, 1, 26, 28, bg);
      p.rect(1, 2, 28, 26, bg);
      p.rect(2, 2, 26, 2, '#ffffff', 0.4);
      f(p);
    });
  P.appOrders = app('#ebb52f', p => p.blit(LL.bale(), 2, 6));
  P.appFund = app('#ee4630', p => {
    p.blit(P.tin(), 4, 1);
  });
  P.appFam = app('#6cb36a', p => {
    p.blit(P.people(), 6, 9);
  });
  P.appGuide = app('#4a90bd', p => {
    p.rect(7, 6, 16, 19, '#fff6df');
    p.rect(7, 6, 3, 19, '#c4453a');
    for (let i = 0; i < 4; i++) p.rect(12, 10 + i * 3, 9 - i, 1, '#b9a583');
  });
  P.appMsg = app('#ff8fb0', p => p.blit(P.post(), 8, 10));
  P.appThump = app('#80609a', p => {
    p.blit(P.thump(), 7, 10);
  });
  P.appGrant = app('#4b9150', p => {
    p.rect(6, 5, 15, 20, '#fffaf0');
    p.rect(6, 24, 15, 1, '#d9c39a');
    p.rect(8, 8, 8, 2, '#ee4630');
    for (let i = 0; i < 4; i++) p.rect(8, 13 + i * 3, 10 - (i % 2) * 3, 1, '#b9a583');
    p.oval(21, 21, 5.6, 5.6, INK);
    p.oval(21, 21, 4.6, 4.6, '#ffd400');
    p.rect(20, 19, 2, 5, '#a8741c');
    p.rect(19, 21, 4, 1, '#a8741c');
  });
  /* a clock with a coin for a face */
  P.appLoan = app('#6a4a8c', p => {
    p.oval(15, 16, 9.6, 9.6, INK);
    p.oval(15, 16, 8.4, 8.4, '#c98f1c');
    p.oval(15, 15.4, 7.8, 7.8, '#ffd400');
    p.oval(15, 16, 6, 6, '#ffe98a');
    p.rect(14, 11, 2, 6, INK);
    p.rect(14, 15, 6, 2, INK);
    for (const [x, y] of [[14, 9], [14, 22], [8, 15], [21, 15]]) p.rect(x, y, 2, 1, '#a8741c');
    p.rect(11, 3, 8, 2, INK);
    p.rect(13, 5, 4, 2, INK);
  });
  P.appThanks = app('#8fd6f5', p => p.blit(P.note(), 4, 6));
  /* a shopping bag, and a star */
  P.shopbag = mk(18, 20, p => {
    p.rect(5, 0, 8, 1, INK);
    p.rect(4, 1, 1, 5, INK);
    p.rect(13, 1, 1, 5, INK);
    p.rect(0, 5, 18, 15, INK);
    p.rect(1, 6, 16, 13, '#fffaf0');
    p.rect(1, 17, 16, 2, '#e3d3b0');
    p.rect(4, 9, 10, 5, '#ffd400');
    p.rect(4, 9, 10, 1, '#fff2a0');
  });
  P.appShops = app('#e06c8a', p => p.blit(P.shopbag(), 6, 5));
  P.appBuild = app('#5aa0c8', p => p.blit(P.star(), 7, 7));
  P.appList = app('#e99a3f', p => {
    p.rect(8, 6, 15, 20, WOOD[2]);
    p.rect(10, 9, 11, 15, '#fffaf0');
    p.rect(12, 4, 7, 4, '#47506a');
    for (let i = 0; i < 4; i++) {
      p.rect(11, 11 + i * 3, 2, 2, i < 2 ? '#6cb36a' : '#d9c39a');
      p.rect(14, 11 + i * 3, 6 - (i % 2), 1, '#b9a583');
    }
  });
  P.appHelp = app('#4a90bd', p => {
    for (const [x, y, s, c] of [
      [10, 13, '#ffd8b4', '#ebb52f'],
      [20, 12, '#965f49', '#6cb36a']
    ]) {
      p.oval(x, y, 3.6, 3.6, s);
      p.oval(x, y + 10, 5.4, 5, c);
      p.oval(x, y - 2.4, 3.6, 2, x > 12 ? '#2a2430' : '#b1aeb2');
    }
  });
  P.appVet = app('#e6edf0', p => {
    p.rect(12, 6, 7, 19, '#ee4630');
    p.rect(6, 12, 19, 7, '#ee4630');
    p.rect(12, 6, 7, 1, '#ff8a6e');
    p.rect(6, 12, 6, 1, '#ff8a6e');
    p.oval(15.5, 17, 2.6, 2.2, '#fff6df');
    for (const [x, y] of [
      [13, 13],
      [15.5, 12.4],
      [18, 13]
    ])
      p.oval(x, y, 1, 1.2, '#fff6df');
  });
  P.appFoster = app('#ff9d6b', p => {
    p.blit(P.house(), 8, 5);
    p.oval(12, 22, 2.6, 2.6, '#ee4630');
    p.oval(17, 22, 2.6, 2.6, '#ee4630');
    for (let j = 0; j < 5; j++) p.rect(10 + j, 23 + j, 10 - j * 2, 1, '#ee4630');
  });
  P.appBig = app('#a14b6f', p => {
    p.rect(6, 12, 18, 14, '#7a5a4a');
    for (let j = 0; j < 7; j++) p.rect(15 - j * 1.6, 5 + j, 1 + j * 3.2, 1, '#3b2a34');
    for (const [x, y] of [
      [8, 14],
      [14, 14],
      [19, 14],
      [8, 20],
      [19, 20]
    ]) {
      p.rect(x, y, 4, 4, '#ffd98a');
      p.rect(x, y - 2, 1, 2, '#e9ded0');
      p.rect(x + 2, y - 2, 1, 2, '#e9ded0');
    }
    p.rect(14, 20, 4, 6, '#3b2a34');
  });
  P.appMap = app('#a5d684', p => {
    p.rect(5, 7, 20, 17, '#e3f3d3');
    p.rect(11, 7, 1, 17, '#8fb878');
    p.rect(18, 7, 1, 17, '#8fb878');
    p.line(6, 20, 13, 14, '#c98d1e');
    p.line(13, 14, 24, 17, '#c98d1e');
    p.oval(17, 11, 3, 3, '#ee4630');
    p.rect(16, 13, 2, 4, '#ee4630');
    p.oval(17, 11, 1, 1, '#ffffff');
  });
  P.appPet = app('#6b7fd6', p => {
    p.rect(6, 13, 18, 12, '#f4ead2');
    for (let i = 0; i < 5; i++) {
      p.rect(5 + i * 4, 8, 4, 6, i % 2 ? '#fff6df' : '#ee4630');
      p.oval(7 + i * 4, 14, 2, 1.6, i % 2 ? '#fff6df' : '#ee4630');
    }
    p.rect(9, 17, 5, 8, '#4a90bd');
    p.rect(16, 17, 6, 5, '#33506e');
  });
  /* a piece of a building, close up, in a frame */
  const bit =
    (f, x, y, w = 56, h = 44) =>
    () => {
      const p = new LL.Px(w, h),
        b = f();
      p.rect(0, 0, w, h, '#74b155');
      p.blit(b, -x, -y);
      p.rect(0, 0, w, 1, INK);
      p.rect(0, h - 1, w, 1, INK);
      p.rect(0, 0, 1, h, INK);
      p.rect(w - 1, 0, 1, h, INK);
      return p;
    };
  P.care = bit(() => LL.Grow.care('summer'), 40, 47);
  P.barn = bit(() => LL.Grow.barn('summer'), 28, 47);
  P.class = bit(() => LL.Grow.class('summer'), 7, 48);
  P.garden = bit(() => LL.Grow.arch('summer'), 4, 2);
  /* things for later chapters */
  P.solar = () =>
    thing(56, 40, p => {
      p.oval(47, 7, 5, 5, '#ffd400');
      for (const [a, b] of [
        [47, 0],
        [54, 7],
        [52, 13],
        [41, 12]
      ])
        p.rect(a, b, 1, 1, '#f0b429');
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 22; j++) {
          const x = 3 + i * 23 + (21 - j) * 0.25;
          p.rect(x, 11 + j, 20, 1, j % 7 === 0 ? '#9db8e4' : j < 6 ? '#35598f' : '#24406b');
          for (let k = 1; k < 4; k++) p.set(x + k * 5, 11 + j, '#6f8fc0');
        }
      for (const x of [12, 36]) p.rect(x, 33, 3, 6, '#8c97aa');
    });
  P.van = () => LL.van();
  P.trophy = () => T.cup('gold');
  P.gary = () => T.gary();
  P.flowers = () => LL.Grow.border('summer', 3, 56);
  P.board = () =>
    thing(48, 42, p => {
      p.rect(9, 30, 3, 11, WOOD[1]);
      p.rect(36, 30, 3, 11, WOOD[1]);
      p.rect(3, 3, 42, 28, WOOD[2]);
      p.rect(3, 3, 42, 1, WOOD[4]);
      p.rect(6, 6, 36, 22, '#2c5f48');
      p.oval(19, 20, 6, 4.4, '#e3f3d3');
      p.oval(26, 16, 3, 3, '#e3f3d3');
      p.rect(25, 8, 1, 6, '#e3f3d3');
      p.rect(27, 8, 1, 6, '#e3f3d3');
      p.line(32, 11, 38, 11, '#ffd400');
      p.line(32, 15, 38, 15, '#fff6df');
      p.line(32, 19, 36, 19, '#fff6df');
    });
  /* things found in the night, 34 x 22 */
  const N = (LL.NIGHTPIC = {}),
    dark = f =>
      mk(56, 34, p => {
        p.rect(1, 1, 54, 32, '#1f3d33');
        p.rect(1, 20, 54, 13, '#2c5f48');
        for (let i = 0; i < 24; i++) p.rect(2 + rnd(i, 1) * 52, 21 + rnd(i, 2) * 10, 2, 1, '#43855a');
        f(p);
        for (let y = 1; y < 33; y += 2) p.rect(1, y, 54, 1, '#0c1c18', 0.28);
        p.rect(44, 3, 2, 2, '#ee4630');
        LL.text(p, 'REC', 4, 3, '#a5d684');
      });
  N.hedgehog = dark(p => {
    p.oval(27, 23, 8, 5, '#5a7a5e');
    for (let i = 0; i < 12; i++)
      p.line(20 + i * 1.3, 20 + Math.abs(i - 6) * 0.3, 19 + i * 1.4, 16 + Math.abs(i - 6) * 0.5, '#a5d684');
    p.oval(35, 25, 3, 2.4, '#a5d684');
    p.set(36, 24, INK);
  });
  N.fox = dark(p => {
    p.oval(26, 21, 9, 4, '#8ccb5d');
    p.oval(36, 17, 4, 3.4, '#8ccb5d');
    p.rect(33, 12, 2, 3, '#8ccb5d');
    p.rect(38, 12, 2, 3, '#8ccb5d');
    p.oval(14, 21, 5, 2.4, '#a5d684');
    for (const x of [20, 24, 30, 33]) p.rect(x, 24, 1, 5, '#8ccb5d');
    p.rect(37, 16, 2, 1, '#ffffff');
  });
  N.cat = dark(p => {
    p.oval(26, 21, 7, 4, '#6aa57a');
    p.oval(34, 16, 3.6, 3.4, '#6aa57a');
    p.rect(31, 11, 2, 3, '#6aa57a');
    p.rect(36, 11, 2, 3, '#6aa57a');
    p.line(19, 20, 15, 11, '#6aa57a');
    p.line(20, 20, 16, 11, '#6aa57a');
    p.rect(33, 15, 1, 1, '#ffffff');
    p.rect(36, 15, 1, 1, '#ffffff');
    for (const x of [22, 25, 29, 31]) p.rect(x, 24, 1, 4, '#6aa57a');
  });
  N.owl = dark(p => {
    p.rect(12, 22, 32, 2, '#6aa57a');
    p.oval(28, 16, 5, 7, '#8ccb5d');
    p.oval(26, 13, 2, 2, '#ffffff');
    p.oval(30, 13, 2, 2, '#ffffff');
    p.set(26, 13, INK);
    p.set(30, 13, INK);
    p.rect(28, 15, 1, 2, '#ffd400');
  });
  N.keith = dark(p => {
    p.oval(28, 12, 4, 4, '#a5d684');
    p.rect(22, 7, 12, 3, '#6aa57a');
    p.rect(23, 16, 10, 13, '#8ccb5d');
    p.rect(27, 16, 2, 13, '#6aa57a');
  });
  N.badger = dark(p => {
    p.oval(24, 22, 9, 4.6, '#6aa57a');
    p.oval(35, 22, 4.4, 3, '#dff3d6');
    p.rect(31, 21, 8, 1, '#22503f');
    for (const x of [18, 22, 28, 31]) p.rect(x, 26, 2, 3, '#6aa57a');
  });
  /* Ivy, looking out. The window's bars are behind her, and she's got her feet on the sill */
  N.ivy = dark(p => {
    const q = LL.rabbit('ivy', 'front', 0.6, { eyes: 'half' });
    p.rect(20, 11, 34, 21, '#8ccb5d');
    p.rect(22, 13, 30, 19, '#4f8a67');
    p.rect(36, 13, 2, 19, '#8ccb5d');
    p.rect(22, 19, 30, 2, '#8ccb5d');
    p.blit(q, 37 - (q.w >> 1), 32 - q.h);
    p.rect(18, 30, 37, 3, '#a5d684');
    p.rect(18, 32, 37, 1, '#6aa57a');
  });
  N.nothing = dark(p => {
    p.oval(30, 24, 2, 1, '#a5d684');
  });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
