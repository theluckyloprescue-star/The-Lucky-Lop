/* The Lucky Lop: small things used by the game: pen fittings, office furniture, icons. Needs scene.js and yard.js */
(LL => {
  const { Px, INK, WOOD, thing, rnd, R } = LL,
    HAY = ['#b5842f', '#d5a946', '#f0cf73', '#fae39d'];
  const T = (LL.T = {});
  T.rack = lv =>
    thing(30, 26, p => {
      p.rect(3, 4, 2, 20, WOOD[1]);
      p.rect(25, 4, 2, 20, WOOD[1]);
      p.rect(3, 4, 1, 20, WOOD[3]);
      p.rect(25, 4, 1, 20, WOOD[3]);
      p.rect(3, 17, 24, 3, WOOD[2]);
      p.rect(3, 17, 24, 1, WOOD[4]);
      const n = [0, 16, 60][lv];
      if (n) {
        p.oval(15, 12 + (lv < 2 ? 4 : 0), 9.5, lv < 2 ? 2 : 6, HAY[1]);
        for (let i = 0; i < n; i++)
          p.rect(5 + rnd(i, 1) * 19, (lv < 2 ? 13 : 5) + rnd(i, 2) * (lv < 2 ? 4 : 12), 3, 1, HAY[(rnd(i, 3) * 4) | 0]);
      }
      for (let x = 6; x < 25; x += 4) p.rect(x, 7, 1, 10, '#8c93a5', 0.8);
    });
  T.water = full =>
    thing(16, 10, p => {
      p.oval(8, 6, 7, 3, '#5b6a86');
      p.oval(8, 5, 7, 2.8, '#e4e8ee');
      p.oval(8, 5, 5.4, 1.9, full ? '#4aa3d8' : '#a9b2c2');
      if (full) {
        p.rect(5, 4, 3, 1, '#bfe6f7');
      }
    });
  /* a tunnel with a way out at both ends, so nobody gets stuck in it with somebody they're cross with */
  T.tunnel = () =>
    thing(38, 20, p => {
      p.rect(4, 5, 30, 13, WOOD[2]);
      p.rect(4, 3, 30, 3, WOOD[4]);
      p.rect(4, 6, 30, 1, WOOD[1]);
      p.rect(4, 12, 30, 1, WOOD[1]);
      for (const x of [12, 20, 27]) p.rect(x, 7, 1, 11, WOOD[1], 0.6);
      p.rect(14, 8, 8, 1, WOOD[4], 0.7);
      for (const x of [5, 33]) {
        p.oval(x, 11, 3.6, 7, WOOD[3]);
        p.oval(x, 11, 2.5, 5.6, '#1d1423');
      }
      for (let i = 0; i < 9; i++) p.rect(3 + rnd(i, 8) * 30, 17 + rnd(i, 9) * 2, 3, 1, HAY[2]);
    });
  T.tray = clean =>
    thing(24, 16, p => {
      p.rect(2, 4, 20, 10, '#47506a');
      p.rect(2, 4, 20, 1, '#8c97aa');
      p.rect(4, 6, 16, 6, clean ? '#e9e0cc' : '#9a8364');
      for (let i = 0; i < 16; i++) p.set(4 + rnd(i, 4) * 16, 6 + rnd(i, 5) * 6, clean ? '#cfc4a8' : '#5e4a33');
      for (let i = 0; i < (clean ? 7 : 2); i++) p.rect(5 + rnd(i, 6) * 10, 5 + rnd(i, 7) * 3, 4, 1, HAY[2]);
    });
  T.pile = () => {
    const p = new Px(20, 12);
    for (const [x, y, c] of [
      [4, 7, 0],
      [9, 5, 1],
      [14, 7, 2],
      [7, 9, 1],
      [12, 9, 0],
      [16, 9, 1]
    ])
      p.soft(
        [[x, y, 3.4, 2.4]],
        [
          ['#22503f', '#33714a', '#4b9150', '#74b155', '#a5cf68'],
          ['#22503f', '#2f7a4c', '#55a552', '#8ccb5d', '#c3ea88'],
          ['#33714a', '#4b9150', '#74b155', '#a5cf68', '#d8ec8d']
        ][c],
        { depth: 3, fur: 1.4 }
      );
    return p.outline(INK);
  };
  T.hide = () =>
    thing(32, 24, p => {
      LL.planks(p, 3, 5, 26, 17, WOOD, 0, 5);
      p.rect(2, 3, 28, 3, WOOD[4]);
      p.rect(2, 5, 28, 1, WOOD[1]);
      p.oval(16, 18, 6, 6.4, '#1b1420');
      p.rect(10, 18, 12, 4, '#1b1420');
    });
  T.carrier = open =>
    thing(38, 30, p => {
      p.rect(3, 8, 32, 20, '#4a90bd');
      p.rect(3, 8, 32, 3, '#79b9dc');
      p.rect(3, 25, 32, 3, '#2f6a94');
      p.rect(14, 2, 10, 3, '#2f6a94');
      p.rect(14, 2, 2, 7, '#2f6a94');
      p.rect(22, 2, 2, 7, '#2f6a94');
      if (open) p.rect(8, 12, 22, 13, '#1b1420');
      else {
        p.rect(8, 12, 22, 13, '#1b1420');
        for (let x = 8; x < 30; x += 4) p.rect(x, 12, 1, 13, '#cbd2de');
        p.rect(8, 18, 22, 1, '#cbd2de');
      }
    });
  /* the photo from the man with the cat carrier: a run on the drive, where the car used to go */
  T.drive = coat =>
    thing(118, 86, p => {
      /* the front of the house, and the garage door */
      p.rect(0, 0, 118, 34, '#a5583f');
      for (let y = 0; y < 34; y += 4)
        for (let x = (y / 4) % 2 ? -4 : 0; x < 118; x += 9) p.rect(x, y, 8, 3, rnd(x, y) < 0.4 ? '#b86a4c' : '#c07a58');
      p.rect(26, 3, 66, 31, '#6d6a78');
      p.rect(28, 5, 62, 29, '#e9e4d8');
      for (let y = 10; y < 34; y += 6) p.rect(28, y, 62, 1, '#bdb6a6');
      p.rect(56, 25, 6, 2, '#6d6a78');
      /* the drive, and what the car left behind */
      p.rect(0, 34, 118, 52, '#8d8b96');
      for (let y = 34; y < 86; y += 6)
        for (let x = ((y - 34) / 6) % 2 ? -6 : 0; x < 118; x += 12)
          p.rect(x, y, 11, 5, rnd(x, y, 3) < 0.35 ? '#a3a1ab' : '#99979f');
      p.oval(62, 60, 12, 4.4, '#5f5c68', 0.7);
      p.oval(70, 63, 6, 2.4, '#4c4955', 0.7);
      /* the back of the run, a box to sit in, and some hay */
      LL.beam(p, 4, 38, 110, 2);
      LL.mesh(p, 4, 26, 110, 13, 0.5);
      LL.beam(p, 4, 24, 110, 3);
      p.blit(T.hide(), 7, 32);
      p.oval(101, 50, 8, 3, HAY[0]);
      p.oval(101, 48, 7, 3, HAY[2]);
      for (let i = 0; i < 9; i++) p.rect(94 + rnd(i, 1) * 13, 46 + rnd(i, 2) * 5, 3, 1, HAY[3]);
      /* off he goes */
      p.blit(LL.rabbit(coat, 'hop1', 1.05), 44, 28);
      /* the laps, in chalk: two lots of five, and two more */
      for (let k = 0; k < 2; k++) {
        for (let i = 0; i < 4; i++) p.rect(16 + k * 14 + i * 2, 68, 1, 6, '#fffaf0');
        p.line(15 + k * 14, 73, 23 + k * 14, 69, '#fffaf0');
      }
      p.rect(44, 68, 1, 6, '#fffaf0');
      p.rect(46, 68, 1, 6, '#fffaf0');
      /* the front of the run */
      LL.mesh(p, 4, 62, 110, 17, 0.28);
      for (const x of [3, 58, 112]) LL.beam(p, x, 60, 3, 22);
      LL.beam(p, 3, 60, 112, 3);
      LL.beam(p, 3, 79, 112, 3);
    });
  /* ---------- what people at the gate have brought with them ---------- */
  /* two ears and a nose, looking out of the top of a coat */
  T.coat = coat =>
    thing(26, 26, p => {
      const b = LL.rabbit(coat, 'front', 0.72),
        w = b.w || b.width;
      p.blit(b, Math.round(13 - w / 2), 0);
      p.rect(3, 15, 20, 10, '#97302a');
      p.rect(3, 15, 20, 2, '#c4453a');
      p.rect(12, 15, 2, 10, '#ffd400');
      p.rect(3, 24, 20, 1, '#6b1d1b');
    });
  T.stick = () =>
    thing(14, 34, p => {
      p.rect(6, 13, 2, 20, '#5b6a86');
      p.rect(6, 13, 1, 20, '#8c97aa');
      p.rect(2, 1, 10, 14, '#2a2430');
      p.rect(3, 2, 8, 11, '#79b9dc');
      p.rect(3, 2, 8, 3, '#bfe6f7');
      p.rect(10, 3, 1, 2, '#ee4630');
    });
  T.list = () =>
    thing(16, 20, p => {
      p.rect(1, 1, 14, 18, '#fffaf0');
      p.rect(1, 18, 14, 1, '#d8cdb4');
      for (let i = 0; i < 6; i++) p.rect(3, 3 + i * 2.6, [9, 7, 10, 6, 9, 5][i], 1, i === 2 ? '#c4453a' : '#6d6a78');
    });
  T.box = () =>
    thing(26, 18, p => {
      p.rect(2, 5, 22, 12, '#4a90bd');
      p.rect(1, 3, 24, 4, '#79b9dc');
      p.rect(2, 16, 22, 1, '#2f6a94');
      for (const x of [8, 12, 16]) p.rect(x, 10, 2, 2, '#1b1420');
    });
  /* ---------- a guinea pig. He is not a rabbit ---------- */
  const PIG = ['#5f3216', '#8a4d25', '#b8743a', '#d99c5c', '#f0c793'],
    CREAM = ['#b3a68f', '#d8cdb8', '#f2eadb', '#fffaf0', '#ffffff'],
    SOOT = ['#1d1a22', '#322d3a', '#4b4555', '#6b6478', '#918a9c'];
  const pig = (p, x, y, a, b) => {
    const at = l => l.map(([u, v, w, h]) => [x + u, y + v, w, h]);
    p.part(t => t.soft(at([[21, 14, 13, 8.6]]), a, { depth: 6, fur: 1.4 }), INK, 0.5);
    p.part(t => t.soft(at([[9, 13, 8, 7.6]]), b, { depth: 5, fur: 0.8 }), INK, 0.4);
    p.soft(at([[21, 12, 5, 7]]), CREAM, { depth: 3, fur: 1 });
    for (const u of [12, 4.6]) p.part(t => t.soft(at([[u, 6.6, 2.6, 2]]), R.pink, { depth: 2 }), INK, 0.4);
    for (const u of [5, 11]) {
      p.rect(x + u, y + 11, 2, 3, '#1b1420');
      p.set(x + u, y + 11, '#ffffff');
    }
    p.rect(x + 7, y + 15, 3, 1, '#c96a72');
    p.rect(x + 8, y + 16, 1, 2, '#7a4a3a');
    for (const u of [7, 13, 24, 30]) p.rect(x + u, y + 21, 4, 2, '#e8a0a0');
  };
  T.gary = () => thing(38, 26, p => pig(p, 1, 1, PIG, PIG));
  /* Gary, Linda and Sandra */
  T.garys = () =>
    thing(118, 82, p => {
      p.rect(0, 0, 118, 46, '#cfe3c4');
      for (let x = 0; x < 118; x += 10) p.rect(x, 0, 5, 46, '#c2d9b6');
      p.rect(0, 46, 118, 36, '#c99a63');
      p.rect(0, 46, 118, 2, '#e3bd88');
      for (let i = 0; i < 90; i++) p.rect(rnd(i, 1) * 114, 50 + rnd(i, 2) * 30, 4, 1, HAY[(rnd(i, 3) * 4) | 0]);
      p.blit(T.hide(), 82, 24);
      pig(p, 74, 34, CREAM, SOOT);
      pig(p, 8, 36, SOOT, CREAM);
      pig(p, 40, 50, PIG, PIG);
      /* a pepper, with a bite out of it */
      p.oval(24, 71, 7, 5, '#c4362a');
      p.oval(22, 69, 3, 2, '#ff8a6a');
      p.rect(23, 64, 2, 3, '#33714a');
      p.oval(31, 71, 3, 3, '#c99a63');
    });
  /* the wedding, with no animals in it. icing: the rabbit on the cake that somebody ate */
  const party = icing =>
    thing(118, 86, p => {
      p.rect(0, 0, 118, 58, '#e9d9e6');
      p.rect(0, 58, 118, 28, '#a9805c');
      p.rect(0, 58, 118, 1, '#c79f78');
      for (let i = 0; i < 9; i++) {
        const x = 3 + i * 13,
          y = 5 + Math.round(Math.sin(i * 0.8) * 2);
        p.rect(x - 3, y - 1, 13, 1, '#8d7a92');
        for (let j = 0; j < 6; j++)
          p.rect(x + j / 2, y + j, 7 - j, 1, ['#ee4630', '#ffd400', '#4aa3d8', '#74b155'][i % 4]);
      }
      p.rect(18, 60, 82, 20, '#ffffff');
      p.rect(18, 60, 82, 2, '#efe6da');
      for (let x = 20; x < 100; x += 8) p.rect(x, 62, 1, 18, '#e6dccd');
      for (const [y, w] of [
        [48, 44],
        [37, 32],
        [27, 20]
      ].map(([y, w]) => [y, w + icing * 12])) {
        p.rect(59 - w / 2, y, w, 12, '#fffaf0');
        p.rect(59 - w / 2, y, w, 2, '#ffffff');
        p.rect(59 - w / 2, y + 10, w, 2, '#e8dccb');
        for (let x = 59 - w / 2; x < 58 + w / 2; x += 5) p.oval(x + 2, y + 10, 1.8, 1.6, '#f3a6b8');
      }
      /* the two of them, on the top */
      const x = icing ? 45 : 52;
      p.rect(x, 16, 5, 11, '#ffffff');
      p.oval(x + 2.5, 14, 2.6, 2.8, '#c98a5e');
      p.rect(x, 11, 5, 2, '#2a2430');
      p.rect(x + 7, 16, 5, 11, '#35405e');
      p.oval(x + 9.5, 14, 2.6, 2.8, '#e8b58c');
      p.rect(x + 7, 11, 5, 2, '#8a5a2b');
      if (icing) {
        const r = LL.rabbit(
          { ear: 'up', body: 'white', head: 'white', ears: 'white', chest: 'white', feet: 'white', fur: 1 },
          'front',
          0.42
        );
        let foot = r.h - 1;
        while (foot && !r.d.subarray(foot * r.w * 4, (foot + 1) * r.w * 4).some((v, i) => i % 4 === 3 && v > 90))
          foot--;
        p.blit(r, 60, 27 - foot);
      } else {
        /* your tin, next to the cake */
        p.rect(88, 48, 11, 13, '#c4453a');
        p.rect(88, 48, 11, 2, '#e0705c');
        p.rect(91, 47, 5, 1, '#1b1420');
        p.rect(90, 53, 7, 5, '#fff6df');
        p.rect(92, 54, 3, 3, '#ee4630');
      }
      for (let i = 0; i < 40; i++)
        p.set(rnd(i, 4) * 118, 40 + rnd(i, 5) * 44, ['#ee4630', '#ffd400', '#4aa3d8', '#ffffff'][i % 4], 0.8);
    });
  T.wedding = () => party(0);
  T.topper = () => party(1);
  /* the rabbit a boy in Class 5 drew: a lop, asleep, with one ear in the water */
  T.crayon = () =>
    thing(118, 82, p => {
      p.rect(0, 0, 118, 82, '#fffdf4');
      const wax = (x0, y0, x1, y1, c) => {
        const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
        for (let i = 0; i <= n; i++)
          if (rnd(x0 + i, y0, 7) < 0.86)
            p.rect(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n + (rnd(i, y1) < 0.3 ? 1 : 0), 2, 2, c);
      };
      const ring = (x, y, a, b, c, from = 0, to = 6.3) => {
        for (let t = from; t < to; t += 0.045)
          if (rnd(t * 90, x) < 0.9) p.rect(x + Math.cos(t) * a, y + Math.sin(t) * b, 2, 2, c);
      };
      for (let y = 36; y < 62; y += 3) wax(40, y, 84, y - 4, '#d9a066');
      ring(62, 50, 30, 17, '#7a4a24');
      ring(34, 52, 13, 11, '#7a4a24');
      for (let y = 47; y < 60; y += 3) wax(26, y, 43, y - 2, '#d9a066');
      /* one ear along the ground, and one in the bowl */
      ring(45, 62, 5, 12, '#7a4a24');
      ring(20, 62, 5, 11, '#7a4a24');
      ring(17, 73, 13, 4, '#3f86c4');
      wax(6, 74, 28, 74, '#79b9dc');
      wax(28, 51, 33, 51, '#2a2430');
      wax(24, 56, 26, 56, '#d9606a');
      for (const x of [62, 74]) ring(x, 67, 7, 3.4, '#7a4a24');
      for (let x = 2; x < 116; x += 7) wax(x, 79, x + 3, 76, '#55a552');
      ring(102, 14, 8, 8, '#f0b429');
      for (let i = 0; i < 3; i++) wax(48 + i * 8, 26 - i * 6, 54 + i * 8, 26 - i * 6, '#8d8b96');
    });
  /* who does what, and on which day. Blue is him, and red is his mum */
  T.chart = () =>
    thing(118, 82, p => {
      p.rect(0, 0, 118, 82, '#fffdf4');
      LL.text && LL.text(p, 'TURBO', 40, 3, '#c4362a');
      for (let r = 0; r <= 5; r++) p.rect(6, 16 + r * 12, 106, 1, '#6d6a78');
      for (let c = 0; c <= 7; c++) p.rect(6 + c * 15.1, 16, 1, 61, '#6d6a78');
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 7; c++) {
          const mum = (r * 7 + c) % 11 === 4,
            x = 9 + c * 15.1,
            y = 19 + r * 12;
          for (let i = 0; i < 4; i++) p.rect(x + rnd(i, r + c) * 2, y + i * 2, 9, 1, mum ? '#d9483a' : '#3f86c4');
        }
      p.rect(96, 2, 11, 11, '#ffd400');
      p.rect(99, 5, 1, 2, '#2a2430');
      p.rect(103, 5, 1, 2, '#2a2430');
      p.rect(99, 9, 5, 1, '#2a2430');
    });
  T.cardbox = () =>
    thing(24, 20, p => {
      p.rect(2, 5, 20, 13, '#b98a55');
      p.rect(2, 5, 20, 3, '#dcb079');
      p.rect(10, 5, 4, 13, '#8a6038');
    });
  T.postbox = () =>
    thing(16, 34, p => {
      p.rect(2, 4, 12, 26, '#c4453a');
      p.oval(8, 5, 6.5, 3.6, '#e0705c');
      p.rect(2, 4, 2, 26, '#e0705c');
      p.rect(12, 5, 2, 25, '#97302a');
      p.rect(4, 11, 8, 2, '#1b1420');
      p.rect(5, 15, 6, 5, '#fff6df');
      p.rect(1, 29, 14, 4, '#2a2430');
    });
  T.gate = () =>
    thing(38, 26, p => {
      for (const y of [5, 10, 15, 20]) {
        p.rect(2, y, 33, 3, WOOD[2]);
        p.rect(2, y, 33, 1, WOOD[4]);
      }
      for (const x of [2, 32]) {
        p.rect(x, 3, 3, 21, WOOD[1]);
        p.rect(x, 3, 1, 21, WOOD[3]);
      }
      p.line(5, 21, 31, 6, WOOD[1]);
      p.line(5, 22, 31, 7, WOOD[3]);
    });
  T.bench = () =>
    thing(56, 26, p => {
      for (const y of [3, 8]) {
        p.rect(3, y, 50, 4, WOOD[2]);
        p.rect(3, y, 50, 1, WOOD[4]);
      }
      p.rect(2, 13, 52, 5, WOOD[3]);
      p.rect(2, 13, 52, 1, WOOD[4]);
      p.rect(2, 17, 52, 1, WOOD[1]);
      for (const x of [6, 46]) {
        p.rect(x, 2, 3, 22, WOOD[1]);
        p.rect(x, 2, 1, 22, WOOD[3]);
      }
    });
  T.heap = n =>
    thing(44, 26, p => {
      p.rect(2, 10, 40, 14, WOOD[1]);
      p.rect(2, 10, 40, 1, WOOD[3]);
      p.oval(22, 11, 17, 4 + n * 5, '#4b3029');
      for (let i = 0; i < 40; i++) p.rect(7 + rnd(i, 1) * 28, 5 + rnd(i, 2) * 8, 2, 1, i % 3 ? '#6b4a3a' : HAY[1]);
      LL.planks(p, 2, 13, 40, 11, WOOD, 0, 6);
    });
  /* four flowers, one for each of Ivy's sisters. Always four, all different, and in bloom in every season */
  T.flowerbed = (se, n = 1) =>
    thing(48, 26, p => {
      const cold = se === 'winter';
      p.oval(24, 18, 22, 6.6, '#6e6a75');
      p.oval(24, 17.4, 20, 5, '#4b3029');
      p.oval(20, 16.4, 13, 2.6, '#5f3f33');
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * 6.28;
        p.oval(24 + Math.cos(a) * 21, 18 + Math.sin(a) * 5.8, 2.6, 1.9, i % 2 ? '#afa8a0' : '#8f8a8c');
      }
      if (cold)
        for (const [x, y, a] of [
          [8, 16, 4],
          [23, 20, 5],
          [38, 17, 4],
          [30, 14, 3]
        ])
          p.oval(x, y, a, 1.6, '#e8f0f6');
      if (se === 'autumn')
        for (const [x, y, c] of [
          [7, 19, '#c9622a'],
          [17, 21, '#d99a3a'],
          [30, 21, '#b8502a'],
          [41, 18, '#d99a3a']
        ]) {
          p.rect(x, y, 3, 1, c);
          p.rect(x + 1, y - 1, 1, 3, c);
        }
      if (n)
        [
          [8, 8, '#ffd400', '#fff09a', '#b5722a'],
          [18.6, 4.6, '#ff8fb0', '#ffc4d4', '#ffd400'],
          [29.4, 7.4, '#fff6df', '#ffffff', '#f0b429'],
          [40, 4.8, '#7fc4ea', '#c4e8fb', '#ffd400']
        ].forEach(([x, y, c, hi, mid], i) => {
          const b = 17 + (i % 2);
          p.rect(x, y + 2, 1, b - y - 2, '#33714a');
          p.oval(x - 1.8, b - 2.4, 2, 1.1, '#4f9a52');
          p.oval(x + 2.8, b - 3.6, 2, 1.1, '#6cb36a');
          for (const [u, v] of [
            [0, -2.3],
            [2.2, -0.4],
            [1.4, 2],
            [-1.4, 2],
            [-2.2, -0.4]
          ])
            p.oval(x + 0.5 + u, y + 0.5 + v, 1.5, 1.5, c);
          p.set(x - 1, y - 2, hi);
          p.set(x - 2, y, hi);
          p.oval(x + 0.5, y + 0.6, 1.1, 1.1, mid);
          if (se === 'spring') {
            /* and one more on the way */
            p.rect(x + 3, b - 6, 1, 3, '#33714a');
            p.rect(x + 3, b - 8, 1, 2, c);
          }
        });
    });
  T.crate = () =>
    thing(30, 24, p => {
      LL.planks(p, 2, 3, 26, 19, WOOD, 0, 5);
      p.rect(2, 3, 2, 19, WOOD[1]);
      p.rect(26, 3, 2, 19, WOOD[1]);
    });
  T.stallTable = () =>
    thing(66, 42, p => {
      LL.awn(p, 2, 2, 62, '#ee4630');
      p.rect(4, 14, 2, 25, WOOD[1]);
      p.rect(60, 14, 2, 25, WOOD[1]);
      p.rect(2, 24, 62, 5, '#fff6df');
      p.rect(2, 28, 62, 10, '#d9c39a');
      [
        ['#8fd6f5', 8],
        ['#ee4630', 18],
        ['#ffd400', 28],
        ['#6cb36a', 40],
        ['#a14b6f', 50]
      ].forEach(([c, x], i) => {
        p.rect(x, 19 - (i % 2) * 2, 6, 6 + (i % 2) * 2, c);
        p.rect(x, 19 - (i % 2) * 2, 6, 1, '#ffffff', 0.5);
      });
    });
  /* office */
  const METAL = {
    gold: ['#8a5a12', '#c98d1e', '#f3c23c', '#ffe58a'],
    silver: ['#5a6072', '#8c93a5', '#bcc4d2', '#eef2f7'],
    bronze: ['#6b3a1e', '#9d5a2c', '#c98148', '#efb27e'],
    off: ['#7a5a40', '#8a6848', '#8a6848', '#94714f']
  };
  T.cup = (m = 'gold', kind = 'cup') => {
    const p = new Px(22, 26),
      c = METAL[m];
    p.rect(6, 21, 10, 3, m === 'off' ? c[0] : '#3b2a24');
    if (kind === 'cup') {
      p.rect(9, 15, 4, 6, c[1]);
      p.oval(11, 9, 6, 7, c[2]);
      p.rect(5, 2, 12, 5, c[2]);
      p.rect(5, 2, 12, 1, c[3]);
      p.rect(6, 4, 2, 8, c[3]);
      p.oval(3.6, 7, 2.2, 3, c[1]);
      p.oval(18.4, 7, 2.2, 3, c[1]);
    } else if (kind === 'ears') {
      p.rect(8, 15, 6, 6, c[1]);
      p.oval(11, 12, 5.4, 5, c[2]);
      p.oval(8, 5, 1.8, 4.4, c[2]);
      p.oval(14, 5, 1.8, 4.4, c[2]);
      p.rect(8, 9, 2, 3, c[3]);
    } else if (kind === 'watch') {
      /* a wristwatch, stood up on its strap */
      for (let y = 1; y < 21; y++) {
        const o = y < 3 ? 1 : 0;
        for (let x = 8 + o; x < 14 - o; x++) p.set(x, y, c[y % 3 === 0 ? 0 : x < 9 ? 3 : x < 12 ? 2 : 1]);
      }
      p.rect(17, 9, 2, 2, c[2]);
      p.oval(11, 10, 7, 7, c[1]);
      p.oval(10.7, 9.6, 6.4, 6.4, c[2]);
      p.oval(10.3, 9.2, 5.6, 5.6, c[3]);
      p.oval(11, 10, 5, 5, c[1]);
      p.oval(11, 10, 4.2, 4.2, m === 'off' ? c[1] : '#fffaf0');
      if (m !== 'off') {
        for (const [x, y] of [
          [10, 10],
          [11, 10],
          [12, 9],
          [9, 9],
          [8, 9],
          [7, 8]
        ])
          p.set(x, y, INK);
        p.rect(10, 11, 1, 2, '#d9402e');
        p.set(6, 6, '#ffffff');
      }
    } else {
      p.rect(10, 13, 2, 8, c[1]);
      p.oval(11, 9, 6.4, 6.4, c[2]);
      p.oval(11, 9, 4, 4, c[1]);
      p.oval(11, 9, 2.6, 2.6, c[3]);
    }
    return m === 'off' ? p : p.outline(INK);
  };
  T.desk = () =>
    thing(172, 66, q => {
      LL.planks(q, 2, 2, 168, 16, WOOD, 0, 6);
      q.rect(2, 17, 168, 3, WOOD[1]);
      q.rect(6, 20, 52, 42, WOOD[2]);
      q.rect(114, 20, 52, 42, WOOD[2]);
      for (const x of [6, 114])
        for (const y of [23, 42]) {
          q.rect(x + 3, y, 46, 16, WOOD[3]);
          q.rect(x + 3, y, 46, 1, WOOD[4]);
          q.oval(x + 26, y + 8, 3, 2, '#d5a946');
        }
      q.rect(58, 20, 56, 22, '#4a3024');
    });
  T.crates = () =>
    thing(172, 56, q => {
      for (const x of [2, 60, 118]) {
        LL.planks(q, x, 14, 52, 40, WOOD, 0, 7);
        q.rect(x, 14, 3, 40, WOOD[1]);
        q.rect(x + 49, 14, 3, 40, WOOD[1]);
      }
      q.rect(1, 7, 170, 8, '#b98a55');
      q.rect(1, 7, 170, 1, '#dcb079');
    });
  T.pc = on =>
    thing(52, 46, q => {
      q.rect(3, 2, 46, 34, '#d9d2c0');
      q.rect(3, 2, 46, 2, '#fffaf0');
      q.rect(6, 5, 40, 27, '#24335c');
      if (on) {
        [
          ['#ee4630', 9, 8],
          ['#ffd400', 21, 8],
          ['#6cb36a', 33, 8],
          ['#8fd6f5', 9, 20],
          ['#ff8fb0', 21, 20],
          ['#fff6df', 33, 20]
        ].forEach(([c, x, y]) => {
          q.rect(x, y, 10, 9, c);
          q.rect(x, y, 10, 1, '#ffffff', 0.5);
        });
      }
      q.rect(20, 36, 12, 4, '#a9a08c');
      q.rect(12, 40, 28, 4, '#d9d2c0');
    });
  T.phone = up =>
    thing(30, up ? 24 : 21, q => {
      const o = up ? 3 : 0;
      q.oval(15, 14 + o, 12, 5, '#8f2a28');
      q.oval(15, 11 + o, 11, 5, '#c4453a');
      q.oval(15, 10 + o, 4, 3, '#fff6df');
      q.rect(3, 3, 24, 4, '#c4453a');
      q.oval(5, 6, 3.4, 3.4, '#c4453a');
      q.oval(25, 6, 3.4, 3.4, '#c4453a');
      q.rect(5, 3, 20, 1, '#ffa48c');
    });
  T.book = () =>
    thing(36, 16, q => {
      q.rect(2, 5, 32, 9, '#a93325');
      q.rect(3, 3, 14, 9, '#fffaf0');
      q.rect(19, 3, 14, 9, '#fffaf0');
      for (let i = 0; i < 3; i++) {
        q.rect(5, 5 + i * 2, 10, 1, '#b9a583');
        q.rect(21, 5 + i * 2, 10, 1, '#b9a583');
      }
    });
  T.kettle = () =>
    thing(24, 24, q => {
      q.rect(4, 8, 13, 13, '#8c97aa');
      q.rect(4, 8, 13, 2, '#d3d9dd');
      q.oval(10, 7, 5.6, 2, '#66718a');
      q.rect(8, 3, 4, 3, '#111111');
      q.rect(17, 11, 4, 2, '#66718a');
      q.rect(19, 12, 2, 6, '#66718a');
    });
  T.cabinet = c =>
    thing(40, 56, q => {
      q.rect(2, 2, 36, 52, c ? '#66718a' : WOOD[2]);
      q.rect(2, 2, 36, 2, c ? '#aab4c6' : WOOD[4]);
      for (const y of [6, 30]) {
        q.rect(5, y, 30, 20, c ? '#8c97aa' : WOOD[3]);
        q.rect(5, y, 30, 1, c ? '#c4ccd9' : WOOD[4]);
        q.rect(16, y + 9, 8, 2, c ? '#47506a' : '#d5a946');
      }
    });
  T.cushion = () =>
    thing(78, 28, q => {
      q.oval(39, 17, 36, 9.6, '#8f2a28');
      q.oval(39, 14, 36, 9.6, '#c4453a');
      q.oval(39, 13, 30, 7, '#e0705c');
      for (const x of [6, 72]) q.oval(x, 14, 2.6, 2.6, '#ffd400');
    });
  T.mat = () =>
    thing(52, 16, q => {
      q.rect(2, 2, 48, 12, '#8a6038');
      q.rect(4, 4, 44, 8, '#b98a55');
      LL.text(q, WORDS.things.wipeFeet, 8, 4, '#50301f');
    });
  T.plant = () =>
    thing(22, 32, q => {
      q.rect(6, 20, 10, 10, '#b8573a');
      q.rect(5, 19, 12, 3, '#d9784f');
      for (let i = 0; i < 9; i++)
        q.soft(
          [[11 + (rnd(i, 1) - 0.5) * 13, 12 + (rnd(i, 2) - 0.5) * 12, 4, 3]],
          ['#22503f', '#33714a', '#4b9150', '#74b155', '#a5cf68'],
          { depth: 3 }
        );
    });
  /* job and mood icons, 13 x 13, drawn on a small white bubble */
  const I = (LL.I = {});
  const ic = f =>
    Object.assign(
      () => {
        const p = new Px(15, 17);
        p.oval(7.5, 7.5, 7.4, 7.4, INK);
        p.oval(7.5, 7.5, 6.4, 6.4, '#fff6df');
        p.rect(6, 14, 3, 1, INK);
        p.rect(7, 15, 1, 1, INK);
        f(p);
        return p;
      },
      { on: f }
    );
  I.water = ic(p => {
    p.oval(7.5, 9, 3, 3, '#4aa3d8');
    p.rect(7, 4, 1, 3, '#4aa3d8');
    p.rect(6, 6, 3, 2, '#4aa3d8');
    p.set(6, 9, '#d5eef7');
  });
  I.hay = I.hay2 = ic(p => {
    p.rect(3, 6, 9, 5, HAY[1]);
    p.rect(3, 6, 9, 1, HAY[3]);
    p.rect(5, 6, 1, 5, '#ee4630');
    p.rect(9, 6, 1, 5, '#ee4630');
  });
  I.greens = I.greens2 = ic(p => {
    p.oval(5.6, 6.6, 2.4, 2.8, '#4b9150');
    p.oval(9.4, 6.6, 2.4, 2.8, '#74b155');
    p.rect(7, 7, 1, 5, '#33714a');
  });
  I.tidy = ic(p => {
    p.line(10, 3, 6, 8, WOOD[2]);
    p.line(11, 3, 7, 8, WOOD[2]);
    p.rect(4, 8, 5, 4, HAY[1]);
    p.rect(4, 8, 5, 1, '#ee4630');
  });
  I.wound = I.wound2 = ic(p => {
    p.rect(6, 4, 3, 8, '#ee4630');
    p.rect(4, 6, 7, 3, '#ee4630');
  });
  I.nest = ic(p => {
    p.oval(7.5, 9, 4, 2.4, HAY[1]);
    p.oval(6, 8, 1.4, 1.4, '#e2a09f');
    p.oval(9, 8, 1.4, 1.4, '#e2a09f');
  });
  I.ice = ic(p => {
    p.rect(7, 3, 1, 9, '#4aa3d8');
    p.rect(3, 7, 9, 1, '#4aa3d8');
    p.line(4, 4, 10, 10, '#8fd6f5');
    p.line(10, 4, 4, 10, '#8fd6f5');
  });
  I.dry = ic(p => {
    for (const [x, y] of [
      [4, 4],
      [9, 3],
      [7, 8]
    ]) {
      p.rect(x, y, 1, 1, '#4aa3d8');
      p.rect(x - 1, y + 1, 3, 2, '#4aa3d8');
      p.rect(x, y + 1, 1, 1, '#d5eef7');
    }
  });
  I.spade = ic(p => {
    p.rect(6, 2, 4, 1, WOOD[2]);
    p.rect(7, 3, 2, 4, WOOD[2]);
    p.rect(5, 7, 6, 4, '#66718a');
    p.rect(6, 11, 4, 1, '#66718a');
    p.rect(5, 7, 2, 4, '#a9b0c4');
  });
  I.talk = ic(p => {
    for (const x of [4, 7, 10]) p.rect(x, 7, 2, 2, INK);
  });
  I.bang = ic(p => {
    p.rect(7, 3, 2, 6, '#ee4630');
    p.rect(7, 10, 2, 2, '#ee4630');
  });
  I.what = ic(p => {
    LL.text(p, '?', 6, 4, '#a93325');
  });
  I.vet = I.wound;
  I.care = I.care2 = ic(p => {
    const c = '#ff6f8e';
    p.oval(5.4, 6.2, 2.6, 2.6, c);
    p.oval(9.6, 6.2, 2.6, 2.6, c);
    for (let j = 0; j < 5; j++) p.rect(3 + j, 7 + j, 9 - j * 2, 1, c);
    p.rect(7, 5, 1, 5, '#ffffff');
    p.rect(5, 7, 5, 1, '#ffffff');
  });
  I.ring = ic(p => {
    p.rect(3, 5, 9, 2, '#c4453a');
    p.rect(3, 5, 2, 4, '#c4453a');
    p.rect(10, 5, 2, 4, '#c4453a');
    p.rect(5, 9, 5, 2, '#c4453a');
  });
  I.heart = ic(p => {
    p.oval(5.7, 6.4, 2.2, 2.2, '#ee4630');
    p.oval(9.3, 6.4, 2.2, 2.2, '#ee4630');
    for (let j = 0; j < 4; j++) p.rect(4 + j, 7 + j, 8 - j * 2, 1, '#ee4630');
  });
  /* an empty one: two friends who aren't getting on */
  I.heart0 = ic(p => {
    I.heart.on(p);
    p.oval(5.7, 6.4, 1, 1, '#fff6df');
    p.oval(9.3, 6.4, 1, 1, '#fff6df');
    for (let j = 0; j < 3; j++) p.rect(5 + j, 7 + j, 6 - j * 2, 1, '#fff6df');
  });
  I.sleep = ic(p => {
    LL.text(p, 'z', 6, 4, '#4a90bd');
  });
  LL.heart = (c = '#ee4630', hi = '#ff8a6e') => {
    const p = new Px(9, 8);
    p.oval(2.7, 2.7, 2.3, 2.3, c);
    p.oval(6.3, 2.7, 2.3, 2.3, c);
    for (let j = 0; j < 4; j++) p.rect(1 + j, 3 + j, 7 - j * 2, 1, c);
    p.rect(2, 1, 1, 2, hi);
    return p.outline(INK);
  };
  LL.arrow = () => {
    const p = new Px(15, 18);
    p.rect(5, 1, 5, 7, '#ffd400');
    for (let j = 0; j < 6; j++) p.rect(2 + j, 8 + j, 11 - j * 2, 1, '#ffd400');
    p.rect(5, 1, 1, 7, '#fff2a0');
    return p.outline(INK);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
