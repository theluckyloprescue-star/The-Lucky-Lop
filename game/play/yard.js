/* The rescue yard: one scene, any season, any time of day, three stages of growth (lvl 1, 2, 3).
   Care rules drawn in: runs have at least 6 x 4 clear tiles (3m x 2m) besides the shelter, mesh sides, a mesh roof, a lock
   and slabs so nothing digs in. Rabbits are only loose in the daytime with a person beside them. */
(LL => {
  const { Px, rabbit, shadow, thing, WOOD, INK } = LL;
  const MESH = '#dfe4ea',
    H1 = 24;
  const mesh = (p, x, y, w, h, k, st = 3) => {
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) if (i % st === 0 || j % st === 0) p.set(x + i, y + j, MESH, k);
  };
  const beam = (p, x, y, w, h) => {
    p.rect(x - 1, y - 1, w + 2, h + 2, INK);
    p.rect(x, y, w, h, WOOD[2]);
    if (w > h) {
      p.rect(x, y, w, 1, WOOD[4]);
      p.rect(x, y + h - 1, w, 1, WOOD[1]);
    } else {
      p.rect(x, y, 1, h, WOOD[4]);
      p.rect(x + w - 1, y, 1, h, WOOD[1]);
    }
  };
  const runBack = (p, x, y, w, h, se) => {
    p.rect(x - 3, y - 2, w + 6, h + 6, se === 'winter' ? '#9aa3b8' : '#8f8a8c');
    for (let i = 0; i < w + 6; i += 9) {
      p.rect(x - 3 + i, y - 2, 1, h + 6, '#5d5966');
    }
    for (let j = 0; j < h + 6; j += 9) p.rect(x - 3, y - 2 + j, w + 6, 1, '#5d5966');
    const g = LL.SEASON[se].g;
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) p.set(x + i, y + j, LL.rnd(i >> 1, j >> 1, 77) > 0.8 ? g[2] : g[1]);
    for (let i = 0; i < 26; i++) p.rect(x + LL.rnd(i, 1, x) * (w - 3), y + LL.rnd(i, 2, x) * (h - 2), 2, 1, g[3]);
    p.rect(x, y - H1, w, H1, '#2a2136', 0.22);
    mesh(p, x, y - H1, w, H1, 0.4);
    beam(p, x, y - H1, w, 3);
  };
  const runFront = (p, x, y, w, h) => {
    const b = y + h;
    mesh(p, x, y - H1 + 3, w, h - 3, 0.12, 4);
    for (const X of [x, x + w - 3]) {
      beam(p, X, y - H1, 3, h);
    }
    beam(p, x + (w >> 1), y - H1 + 3, 2, h - 4);
    mesh(p, x, b - H1, w, H1, 0.3);
    beam(p, x, b - H1, w, 3);
    beam(p, x, b - 3, w, 3);
    for (const X of [x, x + (w >> 1), x + w - 3]) beam(p, X, b - H1, 3, H1);
    const d = x + (w >> 1) + 8;
    beam(p, d, b - H1 + 3, 2, H1 - 5);
    beam(p, d + 20, b - H1 + 3, 2, H1 - 5);
    p.rect(d + 16, b - 14, 4, 5, INK);
    p.rect(d + 17, b - 13, 2, 3, '#ffd400');
  };
  const awn = (p, x, y, w, c) => {
    for (let i = 0; i * 8 < w; i++) {
      const k = i % 2 ? '#fff6df' : c;
      p.rect(x + i * 8, y, Math.min(8, w - i * 8), 11, k);
      p.oval(x + 4 + i * 8, y + 11, 4, 3, k);
    }
    p.rect(x, y, w, 1, '#ffffff');
  };
  const shopHouse = se =>
    thing(86, 92, p => {
      LL.planks(p, 4, 36, 78, 53, ['#5b6b62', '#7d9084', '#a3b8a8', '#c4d6c4', '#e3efdf'], 1, 7);
      for (let j = 0; j < 32; j++)
        for (let i = 0; i < 82; i++)
          p.set(
            2 + i,
            4 + j,
            j % 6 === 5 || (i + (((j / 6) | 0) % 2) * 5) % 10 === 0
              ? se === 'winter'
                ? '#b9c8da'
                : '#6b2d2a'
              : se === 'winter'
                ? '#e8eff5'
                : j % 6 === 0
                  ? '#c9684f'
                  : '#a8432f'
          );
      awn(p, 4, 38, 78, '#ee4630');
      p.rect(9, 56, 38, 22, '#f4ead2');
      p.rect(11, 58, 34, 18, '#33506e');
      [
        ['#ff8fb0', 14],
        ['#ffd400', 22],
        ['#8fd6f5', 30],
        ['#ee4630', 37]
      ].forEach(([c, x]) => {
        p.rect(x, 66, 6, 10, c);
        p.rect(x, 66, 6, 2, '#ffffff', 0.5);
      });
      p.rect(9, 78, 38, 3, WOOD[1]);
      p.rect(54, 54, 22, 35, '#f4ead2');
      LL.planks(p, 56, 56, 18, 33, ['#8f2a28', '#a8322c', '#c4453a', '#e0705c', '#ffa48c'], 1, 6);
      p.rect(69, 72, 3, 3, '#ffd400');
      p.rect(26, 18, 34, 13, '#fff6df');
      p.rect(26, 30, 34, 1, '#d9c39a');
      LL.text(p, 'Shop', 34, 21, '#111111');
    });
  const table = c =>
    thing(44, 52, p => {
      p.rect(21, 12, 2, 34, '#8c97aa');
      for (let j = 0; j < 14; j++) {
        const w = 6 + j * 2.4;
        for (let i = -w / 2; i < w / 2; i++) p.set(22 + i, 2 + j, (((i + 40) / 6) | 0) % 2 ? '#fff6df' : c);
      }
      p.oval(22, 36, 13, 5, WOOD[1]);
      p.oval(22, 34.6, 13, 5, WOOD[3]);
      p.oval(16, 33, 3, 2, '#ffffff');
      p.oval(28, 34, 3, 2, '#ffffff');
      p.rect(4, 38, 8, 3, WOOD[2]);
      p.rect(5, 41, 1, 8, WOOD[0]);
      p.rect(10, 41, 1, 8, WOOD[0]);
      p.rect(32, 38, 8, 3, WOOD[2]);
      p.rect(33, 41, 1, 8, WOOD[0]);
      p.rect(38, 41, 1, 8, WOOD[0]);
    });
  const tarp = () =>
    thing(34, 24, p => {
      p.soft([[17, 13, 14, 8]], ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc', '#a7d8ee'], { depth: 6 });
      p.rect(5, 18, 24, 4, '#d5a946');
      p.rect(5, 18, 24, 1, '#f0cf73');
    });
  const handSign = () =>
    thing(60, 40, p => {
      p.rect(28, 24, 4, 14, WOOD[1]);
      LL.planks(p, 2, 3, 56, 22, WOOD, 0, 7);
      LL.text(p, WORDS.yard.theLucky, 10, 5, '#fff6df');
      LL.text(p, 'Lop', 10, 14, '#fff6df');
      p.oval(43, 19, 2.6, 2, '#a9a3a8');
      for (const [a, b] of [
        [40, 16],
        [43, 15],
        [46, 16]
      ])
        p.oval(a, b, 1, 1.2, '#a9a3a8');
    });
  LL.runParts = { runBack, runFront };
  Object.assign(LL, { handSign, shopHouse, stallTable: table, tarp, awn, beam, mesh });
  LL.yard = (se = 'summer', time = 'day', W = 480, H = 270, o = {}) => {
    const L = o.lvl || 2,
      sx = L === 3 ? 196 : 258,
      p = new Px(W, H),
      Z = [],
      put = (s, x, y, q = {}) =>
        Z.push({
          s,
          x: Math.round(x - s.w / 2),
          y: Math.round(y - s.h + 2),
          z: q.z ?? y,
          sh: q.sh,
          cx: x,
          cy: y,
          flip: q.flip
        }),
      bun = (...a) => {
        if (!o.empty) put(...a);
      };
    LL.grass(p, se);
    const mud = L === 1;
    LL.path(
      p,
      [
        [-10, 218],
        [90, 212],
        [sx - 58, 202],
        [sx + 4, 176],
        [sx + 4, 142]
      ],
      mud ? 7 : 11,
      se
    );
    if (!mud)
      LL.path(
        p,
        [
          [sx + 4, 182],
          [350, 216],
          [500, 226]
        ],
        9,
        se
      );
    if (L === 3)
      LL.path(
        p,
        [
          [318, 206],
          [322, 150]
        ],
        8,
        se
      );
    if (mud)
      for (let i = 0; i < 7; i++) {
        const x = 180 + LL.rnd(i, 4) * 220,
          y = 196 + LL.rnd(i, 5) * 54;
        p.oval(x, y, 13 + LL.rnd(i, 6) * 9, 4, '#8a6b4a', 0.55);
        p.oval(x + 2, y, 7, 2, '#6f543a', 0.6);
      }
    p.rect(0, 0, W, 60, LL.SEASON[se].g[0], 0.55);
    for (let i = 0; i < 9; i++) {
      const t = LL.tree(se, i + 30, 17);
      LL.light(t, [0.72, 0.78, 0.92]);
      put(t, -8 + i * 62, 44 + ((i * 11) % 7), { z: 0.5 });
    }
    for (let i = 0; i < 9; i++)
      put(LL.tree(se, i + 2, 20 + ((i * 7) % 6)), 20 + i * 57, 68 + ((i * 13) % 7), { z: 1 + i * 0.01 });
    for (let x = 0; x < W; x += 80) put(LL.wall(80, se, x), x + 40, 82, { z: 70 });
    put(LL.shed(se, o.style), sx, 150, { sh: 54 });
    const st = o.style || {},
      ex = st.extra;
    if (L === 3)
      Z.push({
        z: 150.5,
        fn: () => {
          for (let i = 0; i < 3; i++) {
            p.rect(sx - 48 + i * 20, 50, 18, 20, INK);
            p.rect(sx - 47 + i * 20, 51, 16, 18, '#24406b');
            for (let k = 1; k < 3; k++) {
              p.rect(sx - 47 + i * 20 + k * 5, 51, 1, 18, '#6f8fc0');
              p.rect(sx - 47 + i * 20, 51 + k * 6, 16, 1, '#6f8fc0');
            }
          }
          p.rect(sx + 31, 122, 22, 16, INK);
          p.rect(sx + 32, 123, 20, 14, '#e4e8ee');
          p.oval(sx + 39, 130, 5, 5, '#8c93a5');
          p.oval(sx + 39, 130, 2, 2, '#3b3547');
          for (let k = 0; k < 4; k++) p.rect(sx + 47, 125 + k * 3, 4, 1, '#8c93a5');
        }
      });
    if (!o.quiet)
      L === 1
        ? put(handSign(), 176, 160, { sh: 14 })
        : L === 3
          ? put(LL.sign(), 442, 264, { sh: 24 })
          : put(LL.sign(), 168, 156, { sh: 24 });
    const pen = (x, y, w, h, fill) => {
      Z.push({ z: 84, fn: () => runBack(p, x, y, w, h, se) });
      Z.push({ z: y + h + 1, fn: () => runFront(p, x, y, w, h) });
      fill(x, y);
    };
    pen(8, 100, 120, 92, (x, y) => {
      put(LL.hutch(se), x + 33, y + 26, { sh: 26, z: y + 2 });
      put(LL.tunnel(), x + 92, y + 34, { sh: 18 });
      bun(rabbit('squinkie', 'side', 0.64), x + 38, y + 58, { sh: 10 });
      bun(rabbit('squidgy', 'front', 0.64), x + 80, y + 62, { sh: 8 });
      put(LL.bowl(), x + 20, y + 50);
    });
    if (L > 1)
      pen(352, 100, 120, 92, (x, y) => {
        put(LL.hutch(se), x + 86, y + 26, { sh: 26, z: y + 2 });
        put(LL.box(), x + 22, y + 32, { sh: 13 });
        bun(rabbit('ziggy', 'loaf', 0.64), x + 30, y + 60, { sh: 11 });
        bun(rabbit('poppy', 'side', 0.64), x + 76, y + 60, { sh: 10, flip: 1 });
        put(LL.bowl(), x + 104, y + 52);
      });
    if (L === 1) {
      put(tarp(), 334, 150, { sh: 15 });
      put(LL.lamp(), 306, 196, { sh: 4 });
    } else if (L === 2) {
      put(LL.bale(), 333, 142, { sh: 12 });
      put(LL.bale(), 330, 153, { sh: 12 });
      put(LL.barrow(), 322, 176, { sh: 14, z: 170 });
      put(LL.lamp(), 216, 178, { sh: 4 });
      put(LL.lamp(), 306, 196, { sh: 4 });
      put(LL.lamp(), 62, 250, { sh: 4 });
      put(LL.bed(se), 28, 264, { sh: 24 });
      if (se !== 'winter') put(LL.washing(), 436, 264, { sh: 32 });
    } else {
      put(shopHouse(se), 302, 150, { sh: 40 });
      put(LL.lamp(), 150, 182, { sh: 4 });
      put(LL.lamp(), 262, 186, { sh: 4 });
      put(LL.lamp(), 344, 204, { sh: 4 });
      put(table('#ee4630'), 34, 262, { sh: 16 });
      put(table('#4a90bd'), 86, 266, { sh: 16 });
      put(LL.bed(se), 380, 266, { sh: 24 });
    }
    if (!o.quiet) {
      if (time === 'night') {
        Z.push({
          z: 151,
          fn: () => {
            const w = new Px(16, 12),
              v = rabbit('ivy', 'front', 0.62, { eyes: 'half' });
            w.rect(0, 0, 16, 12, '#ffd98a');
            w.blit(v, 8 - (v.w >> 1), 1);
            p.blit(w, sx + 27, 102);
            p.rect(sx + 34, 102, 1, 12, '#f4ead2');
          }
        });
        put(LL.person({ crouch: 1 }), sx - 26, 172, { sh: 11 });
      } else {
        if (ex === 'throne') put(LL.throne(), 196, 248, { sh: 28, z: 241 });
        put(rabbit('ivy', 'side', 0.86), 196, 242, { sh: ex === 'throne' ? 0 : 17 });
        put(LL.person({ crouch: 1 }), 244, 244, { sh: 11 });
        if (se !== 'winter') put(LL.dandelion(), 226, 237, { z: 245, flip: 1 });
      }
      if (L > 1 && !o.solo)
        put(
          LL.person({ long: 1, hair: ['#6b2d2a', '#9d432b', '#cf6a2e', '#e99a3f', '#f8cc63'] }),
          time === 'night' ? 318 : 368,
          time === 'night' ? 226 : 246,
          { sh: 8 }
        );
      if (L > 1 && time !== 'night') {
        put(rabbit('tink', 'front', 0.64), 338, 248, { sh: 9 });
        put(rabbit('sweep', 'side', 0.62), 312, 252, { sh: 9 });
      }
      if (L === 3) {
        const f = (h, t, long) => LL.person({ hair: h, top: t, long, logoOn: 0 }),
          G = ['#5c5a66', '#85838c', '#b1aeb2', '#d5d2d0', '#f4f1ea'],
          D = ['#17131d', '#2a2430', '#453c49', '#655a66', '#8c808a'];
        put(f(G, ['#3d2a4f', '#5c4272', '#80609a', '#a688bd', '#cdb4dc'], 1), 290, 178, { sh: 8 });
        put(f(D, ['#1d3d33', '#2c5f48', '#43855a', '#6cb36a', '#a5d684'], 0), 124, 246, { sh: 8 });
      }
    }
    (L === 1
      ? [
          [476, 204, 8],
          [52, 262, 7]
        ]
      : L === 3
        ? [
            [476, 206, 8],
            [146, 268, 7]
          ]
        : [
            [96, 266, 5],
            [476, 206, 8],
            [286, 268, 2],
            [148, 268, 7]
          ]
    ).forEach(([x, y, s]) => put(LL.bush(se, s, 9 + (s % 3)), x, y, { sh: 11 }));
    for (let i = 0; i < 30; i++) {
      const x = LL.rnd(i, 51) * W,
        y = 100 + LL.rnd(i, 52) * 168;
      if (y < 200 && (x < 142 || x > 336 || (x > sx - 66 && x < sx + 70))) continue;
      if (Math.abs(y - 208) < 16) continue;
      put(i % 3 || L === 1 ? LL.tuft(se, i) : LL.flowers(se, i), x, y, { z: y - 2 });
    }
    if (time === 'day' && (se === 'summer' || se === 'spring') && L > 1)
      [
        [150, 226, '#ffffff'],
        [282, 224, '#ff8fb0']
      ].forEach(([x, y, c]) => put(LL.butterfly(c), x, y, { z: 999 }));
    Z.sort((a, b) => a.z - b.z).forEach(o => {
      if (o.fn) return o.fn();
      if (o.sh) shadow(p, o.cx + 2, o.cy - 1, o.sh);
      p.blit(o.s, o.x, o.y, o.flip);
    });
    if (L === 3 && !o.quiet) {
      const c = ['#ee4630', '#ffd400', '#fff6df', '#8fd6f5', '#ff8fb0'];
      for (let k = 0; k < 15; k++) {
        const t = (k + 0.5) / 15,
          x = 140 + t * 206,
          y = Math.round(98 - 0 + Math.sin(t * 3.14) * 5);
        for (let j = 0; j < 6; j++) p.rect(Math.round(x - (3 - j / 2)), y + j, Math.max(1, 6 - j), 1, c[k % 5]);
      }
      for (let x = 140; x < 346; x++) p.set(x, Math.round(97 + Math.sin(((x - 140) / 206) * 3.14) * 5), INK);
    }
    LL.deco(p, ex, sx);
    const lamps =
      L === 1
        ? [[306, 150]]
        : L === 3
          ? [
              [150, 136],
              [262, 140],
              [344, 158]
            ]
          : [
              [216, 132],
              [306, 150],
              [62, 204]
            ];
    if (time === 'dusk')
      LL.light(
        p,
        [1.0, 0.79, 0.74],
        [...lamps.map(([x, y]) => [x, y, 40, 0.8]), [sx - 32, 124, 26, 0.6], [sx + 40, 124, 26, 0.6]],
        1
      );
    if (time === 'night')
      LL.light(
        p,
        [0.34, 0.42, 0.72],
        [
          ...lamps.map(([x, y]) => [x, y + 12, 68]),
          [sx - 32, 126, 40, 0.9],
          [sx + 40, 126, 40, 0.9],
          [sx + 14, 158, 60, 0.75]
        ],
        1
      );
    if (se === 'winter')
      for (let i = 0; i < 170; i++) {
        const x = LL.rnd(i, 1, 3) * W,
          y = LL.rnd(i, 2, 3) * H;
        p.rect(x, y, i % 4 ? 1 : 2, i % 4 ? 1 : 2, '#ffffff', 0.9);
      }
    if (se === 'autumn')
      for (let i = 0; i < 60; i++)
        p.rect(LL.rnd(i, 1, 9) * W, 60 + LL.rnd(i, 2, 9) * (H - 60), 2, 1, LL.SEASON.autumn.leaf[2 + (i % 3)]);
    if (se === 'spring')
      for (let i = 0; i < 50; i++) p.rect(LL.rnd(i, 1, 9) * W, LL.rnd(i, 2, 9) * H, 1 + (i % 2), 1, '#ffdbe0');
    return p;
  };
})(typeof LL !== 'undefined' ? LL : require('./scene.js'));
if (typeof module !== 'undefined') module.exports = globalThis.LL || LL;
