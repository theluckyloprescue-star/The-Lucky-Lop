/* The Lucky Lop: pictures for the last look out of the window. The room with the light off, the window itself, what's on the sill,
   the sky, and whoever goes past. The yard outside is your real one: windowyard.js paints that, and window.js puts it all together.
   Everything indoors is painted twice, by the lamp and by the moon, so the light can go out without anything moving */
(LL => {
  const { Px, INK, WOOD, rnd, thing } = LL,
    W = LL.World,
    { round, floor, sin, cos, min, max, abs, hypot, PI } = Math,
    A = (LL.paneArt = {});
  const CREAM = ['#8a7a5c', '#b9a583', '#d9c9ac', '#f4ead2', '#fffaf0'],
    SE = ['spring', 'summer', 'autumn', 'winter'];

  /* ---------- where everything goes ----------
     o: the hole in the wall you look out of. sill: the top of the sill. floor: where the wall stops */
  A.plan = (w, h) => {
    const oh = 2 * round(h * 0.302),
      ow = 2 * round(min(w * 0.31, oh * 0.95)),
      ox = (w - ow) >> 1,
      oy = round(h * 0.075) + 3,
      side = w - ox - ow - 9;
    return { w, h, ox, oy, ow, oh, side, sill: oy + oh + 7, floor: h - 15 };
  };

  /* ---------- light ----------
     Both of these say how bright a spot is and what colour, in steps, so it looks painted and not blurred */
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
    step = (v, x, y, n) => max(0, min(1, floor(v * n + (BAY[(x & 3) + (y & 3) * 4] + 0.5) / 16) / n)),
    mix = (a, b, v) => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, a[2] + (b[2] - a[2]) * v];
  A.lamplight = (q, at) => (x, y) => {
    const v = 1 - hypot(x - at[0], (y - at[1]) * 1.12) / (q.ow * 1.12);
    return mix([0.3, 0.2, 0.27], [1.08, 0.94, 0.74], step(max(0, v) ** 0.8, x, y, 9));
  };
  /* shut: it's coming through rain or cloud, so there's less of it and it hasn't got edges */
  A.moonlight = (q, dull) => (x, y) => {
    /* off the window: the sill's brightest, then what's near it */
    const dx = max(0, q.ox - x, x - q.ox - q.ow),
      dy = max(0, y - q.sill),
      v = 1 - hypot(dx * 1.05, dy * 0.8) / (q.ow * 0.62);
    return mix([0.13, 0.14, 0.28], dull ? [0.42, 0.47, 0.68] : [0.56, 0.62, 0.92], step(max(0, v) * 0.92, x, y, 8));
  };
  /* p, standing with its top left at X, Y, in that light. up: how much a top edge catches it */
  A.bake = (p, X, Y, light, up = 0) => {
    const o = new Px(p.w, p.h),
      a = p.d,
      b = o.d;
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const i = (y * p.w + x) * 4;
        if (!a[i + 3]) continue;
        const l = light(X + x, Y + y),
          top = up && (y === 0 || !a[i - p.w * 4 + 3]) ? 0 : up && y > 0 && (y === 1 || !a[i - p.w * 8 + 3]) ? up : 0;
        for (let k = 0; k < 3; k++) b[i + k] = a[i + k] * l[k] + top * [120, 140, 190][k];
        b[i + 3] = a[i + 3];
      }
    return o;
  };

  /* ---------- the room ---------- */
  A.room = (q, g) => {
    const p = new Px(q.w, q.h),
      fit = !!g.own.fitout,
      st = g.style || {},
      C = LL.PAINT[st.room || 'sage'],
      { w, h, ox, oy, ow, oh, sill, floor: fy } = q;
    if (fit) {
      p.rect(0, 0, w, fy, C[2]);
      const at = (ox % 32) - 32;
      for (let x = at; x < w; x += 32) p.rect(x, 0, 16, fy, C[3], 0.4);
      /* a bit of life in the paint */
      for (let i = 0; i < (w * h) / 130; i++)
        p.rect(rnd(i, 1, 201) * w, rnd(i, 2, 201) * fy, 2, 1, rnd(i, 3, 201) > 0.5 ? C[3] : C[1], 0.18);
      p.rect(0, fy - 11, w, 11, CREAM[3]);
      p.rect(0, fy - 11, w, 1, CREAM[4]);
      p.rect(0, fy - 8, w, 1, CREAM[2]);
      p.rect(0, fy - 1, w, 1, CREAM[1]);
    } else {
      LL.planks(p, 0, 0, w, fy, WOOD, 1, 15);
      for (const x of [ox - 34, ox + ow + 26]) {
        p.rect(x, 0, 8, fy, WOOD[1]);
        p.rect(x, 0, 1, fy, WOOD[3]);
        p.rect(x + 7, 0, 1, fy, WOOD[0]);
      }
      p.rect(0, fy - 6, w, 6, WOOD[0]);
      p.rect(0, fy - 6, w, 1, WOOD[2]);
    }
    if (fit) LL.planks(p, 0, fy, w, h - fy, ['#6b4a3a', '#8b6248', '#a87a58', '#bd9069'], 0, 8);
    else
      for (let y = fy; y < h; y++)
        for (let x = 0; x < w; x++) p.set(x, y, rnd(x >> 1, y >> 1, 9) > 0.86 ? '#8b8790' : '#7f7c87');
    door(p, q, st, fit);
    /* the window: a deep frame, painted a good few times */
    const f = 8;
    p.rect(ox - f - 1, oy - f - 1, ow + f * 2 + 2, oh + f * 2 + 2, INK);
    p.rect(ox - f, oy - f, ow + f * 2, oh + f * 2, CREAM[3]);
    p.rect(ox - f, oy - f, ow + f * 2, 1, CREAM[4]);
    p.rect(ox - f, oy - f, 1, oh + f * 2, CREAM[4]);
    p.rect(ox + ow + f - 1, oy - f, 1, oh + f * 2, CREAM[2]);
    p.rect(ox - 3, oy - 3, ow + 6, oh + 6, CREAM[1]);
    p.rect(ox - 2, oy - 2, ow + 4, oh + 4, CREAM[2]);
    p.rect(ox - 1, oy - 1, ow + 2, oh + 2, INK);
    /* and the sill, wide enough for a cup of tea */
    p.rect(ox - 17, sill - 1, ow + 34, 13, INK);
    p.rect(ox - 16, sill, ow + 32, 7, CREAM[4]);
    p.rect(ox - 16, sill + 7, ow + 32, 4, CREAM[2]);
    p.rect(ox - 16, sill + 7, ow + 32, 1, CREAM[3]);
    p.rect(ox - 12, sill + 12, ow + 24, 3, '#1c1420', 0.35);
    p.rect(ox - 8, sill + 15, ow + 16, 2, '#1c1420', 0.16);
    LL.Weather.hole(p, ox, oy, ow, oh);
    return p;
  };
  /* the way out, on the left. There's a flap in the bottom for Ivy */
  const door = (p, q, st, fit) => {
    const C = LL.PAINT[st.door || 'blue'],
      r = q.ox - 9 - max(12, round(q.side * 0.17)),
      l = r - 104,
      t = q.oy - 12,
      b = q.floor;
    p.rect(l - 8, t - 8, 120, b - t + 8, INK);
    p.rect(l - 7, t - 7, 118, b - t + 7, fit ? CREAM[3] : WOOD[3]);
    p.rect(r + 1, t - 7, 1, b - t + 7, fit ? CREAM[1] : WOOD[1]);
    p.rect(l, t, 104, b - t, INK);
    LL.planks(p, l + 1, t + 1, 102, b - t - 1, C, 1, 13);
    for (const y of [t + 18, t + round((b - t) * 0.52)]) {
      p.rect(l + 1, y, 102, 11, C[2]);
      p.rect(l + 1, y, 102, 1, C[3]);
      p.rect(l + 1, y + 10, 102, 1, C[0]);
      for (let x = l + 9; x < r - 4; x += 13) p.rect(x, y + 5, 2, 2, C[0]);
    }
    /* the latch, on the side you'd reach for */
    const y = t + round((b - t) * 0.6);
    p.rect(r - 17, y, 8, 20, INK);
    p.rect(r - 16, y + 1, 6, 18, '#8c97aa');
    p.rect(r - 16, y + 1, 1, 18, '#c5ccd8');
    p.oval(r - 13, y + 6, 3.4, 3.4, '#ffd400');
    p.oval(r - 14, y + 5, 1.3, 1.3, '#fff2b0');
    p.rect(r - 14, y + 13, 2, 3, INK);
    q.door = { l, r, t, b };
    const fx = r - 62;
    p.rect(fx - 1, b - 30, 28, 30, INK);
    p.oval(fx + 13, b - 28, 13, 11, INK);
    p.rect(fx + 1, b - 28, 24, 28, C[1]);
    p.oval(fx + 13, b - 28, 12, 10, C[1]);
    p.rect(fx + 3, b - 27, 20, 27, '#2a2136');
    p.oval(fx + 13, b - 27, 10, 8, '#2a2136');
  };

  /* ---------- the window: two halves that open outwards ----------
     turn: 0 shut, up to 1 for wide open. It's drawn where it is, so it goes straight on top */
  A.leaf = (q, right, turn) => {
    const p = new Px(q.ow, q.oh),
      half = q.ow / 2,
      a = turn * 1.38,
      wide = max(7, round(half * cos(a))),
      far = sin(a) * q.oh * 0.075,
      sh = turn * 0.34;
    const dim = c => {
      const v = parseInt(c.slice(1), 16);
      return (
        '#' +
        [16, 8, 0]
          .map(s =>
            round(((v >> s) & 255) * (1 - sh))
              .toString(16)
              .padStart(2, '0')
          )
          .join('')
      );
    };
    const T = CREAM.map(dim);
    for (let i = 0; i < wide; i++) {
      const u = (i + 0.5) / wide,
        m = u * half,
        x = right ? q.ow - 1 - i : i,
        y0 = round(u * far),
        y1 = q.oh - round(u * far),
        n = y1 - y0,
        edge = turn > 0.7 ? 1.4 : 1;
      if (m < 6 * edge || m > half - 6 * edge) {
        p.rect(x, y0, 1, n, m < 1.2 || m > half - 1.2 ? T[1] : m < 3 || (m > half - 6 && m < half - 4) ? T[4] : T[3]);
        p.set(x, y0, T[4]);
        p.set(x, y1 - 1, T[1]);
        continue;
      }
      const bar = y0 + round(n * 0.37);
      for (const [y, t] of [
        [y0, 6],
        [bar, 4],
        [y1 - 7, 7]
      ]) {
        p.rect(x, y, 1, t, T[3]);
        p.set(x, y, T[4]);
        p.set(x, y + t - 1, T[1]);
      }
      /* the glass: next to nothing, with a stripe of light across it */
      for (let y = y0 + 6; y < y1 - 7; y++) {
        if (y >= bar && y < bar + 4) continue;
        const s = (m * 1.1 + (y - y0) * 0.55) % 92;
        if (s < 7 || (s > 11 && s < 14)) p.set(x, y, '#cfe4ff', 0.1);
      }
    }
    return p;
  };

  /* ---------- on the sill ---------- */
  /* the lamp. It's the one off the desk. on: lit */
  A.lamp = on =>
    thing(34, 52, p => {
      p.oval(17, 47, 9.5, 3.4, '#7a5a1c');
      p.oval(17, 46, 9.5, 3.2, '#c98d1e');
      p.oval(16, 45.4, 6, 1.6, '#f3c23c');
      p.rect(16, 27, 3, 18, '#c98d1e');
      p.rect(16, 27, 1, 18, '#ffe488');
      p.oval(17.5, 33, 3.6, 4, '#c98d1e');
      p.oval(16.6, 32, 1.6, 2, '#ffe488');
      const C = on ? ['#e8a640', '#ffc862', '#ffe49a', '#fff6d0'] : ['#8a6a4a', '#b3906a', '#d0b086', '#e6cfa8'];
      for (let j = 0; j < 23; j++) {
        const h = 6 + j * 0.42;
        for (let i = -h; i <= h; i++) {
          const u = i / h;
          p.set(17 + i, 4 + j, C[u < -0.55 ? 2 : u < 0 ? 3 : u < 0.55 ? 2 : 1]);
        }
      }
      p.rect(11, 4, 13, 1, C[0]);
      p.rect(2, 26, 31, 1, C[0]);
      for (let i = 0; i < 31; i += 3) p.set(2 + i, 27, C[1]);
    });
  A.LAMP = [17, 26];

  /* four small cakes on a wire rack, or a big one, or slices in a tin */
  const bun = (p, x, y, k) => {
    const I = [
      ['#c04a72', '#ef7fa4', '#ffb3cb', '#ffe4ec'],
      ['#c9a24a', '#f4dc8c', '#fff0ba', '#fffdf0'],
      ['#6a4632', '#96684a', '#b98762', '#dcb491']
    ][k % 3];
    p.soft([[x + 9, y + 9, 8.6, 6.4]], [I[0], I[1], I[1], I[2], I[3]], { depth: 5 });
    p.soft([[x + 9.6, y + 4.6, 5.2, 4]], [I[0], I[1], I[2], I[2], I[3]], { depth: 4 });
    p.oval(x + 10, y + 1.6, 2.2, 2, k % 3 === 1 ? '#c4453a' : '#ee4630');
    p.set(x + 9, y + 1, '#ffb0a0');
    for (let i = 0; i < 14; i++) {
      const h = i % 3;
      p.rect(x + 2 + i, y + 13, 1, 9 - (i < 1 || i > 12 ? 1 : 0), ['#d9c9ac', '#f4ead2', '#b9a583'][h]);
    }
    for (let i = 0; i < 6; i++)
      p.set(x + 3 + rnd(i, k, 71) * 12, y + 5 + rnd(i, k, 72) * 6, ['#ffd400', '#8fd6f5', '#ffffff'][i % 3]);
  };
  A.cakes = l => {
    const big = l.includes('whole'),
      tin = !big && l.includes('slice'),
      small = l.includes('cup') || (!big && !tin);
    return thing((big ? 60 : tin ? 72 : 0) + (small ? 90 : 0) + 4, 52, p => {
      let x = 3;
      const rack = (a, n) => {
        p.rect(a, 45, n, 2, '#8c97aa');
        p.rect(a, 45, n, 1, '#dfe4ea');
        for (let i = 3; i < n; i += 5) p.rect(a + i, 45, 1, 2, '#5c6675');
        p.rect(a + 5, 47, 2, 3, '#5c6675');
        p.rect(a + n - 7, 47, 2, 3, '#5c6675');
      };
      if (big) {
        /* on the good plate */
        p.oval(x + 28, 45, 27, 4.4, '#8fa6b8');
        p.oval(x + 28, 44, 27, 4.2, '#e8eff5');
        p.oval(x + 28, 43.4, 22, 3, '#c5d3df');
        for (let j = 0; j < 22; j++)
          for (let i = -21; i <= 21; i++) {
            const e = abs(i) > 19 && (j < 1 || j > 20);
            if (e) continue;
            p.set(
              x + 28 + i,
              21 + j,
              j > 9 && j < 13
                ? j === 11
                  ? '#c4453a'
                  : '#fff6df'
                : i < -15
                  ? '#e0b070'
                  : i > 12
                    ? '#a8743c'
                    : rnd(i, j, 73) > 0.85
                      ? '#b98544'
                      : '#c99552'
            );
          }
        p.oval(x + 28, 21, 21.5, 6, '#e6d8b8');
        p.oval(x + 28, 20, 21.5, 5.6, '#fffaf0');
        for (const [i, d] of [
          [-20, 7],
          [-14, 4],
          [-7, 9],
          [2, 5],
          [9, 8],
          [16, 4],
          [20, 6]
        ])
          p.rect(x + 27 + i, 22, 3, d, '#fffaf0');
        for (const [i, j] of [
          [-12, 18],
          [0, 16.6],
          [12, 18],
          [-5, 21],
          [7, 21]
        ]) {
          p.oval(x + 28 + i, j, 2.8, 2.6, '#c4453a');
          p.set(x + 27 + i, j - 1, '#ff9c88');
          p.set(x + 28 + i, j - 3, '#4b9150');
        }
        x += 60;
      } else if (tin) {
        for (let i = 0; i < 4; i++) {
          const X = x + 4 + i * 15,
            y = i === 2 ? 16 : 19;
          p.rect(X, y, 14, 18, '#7c4a2c');
          p.rect(X, y, 14, 4, '#d99a2b');
          p.rect(X, y, 14, 1, '#ffe08a');
          for (let k = 0; k < 3; k++) p.rect(X + 2 + k * 4, y + 3 + (k % 2), 2, 2, '#d99a2b');
          for (let k = 0; k < 8; k++)
            p.set(X + 1 + rnd(k, i, 74) * 12, y + 6 + rnd(k, i, 75) * 7, k % 3 ? '#a5683c' : '#5a3420');
          p.rect(X + 13, y + 1, 1, 17, '#5a3420');
          p.rect(X, y + 1, 1, 17, '#96603a');
        }
        p.rect(x, 33, 68, 13, '#5c6675');
        p.rect(x, 33, 68, 1, '#dfe4ea');
        p.rect(x, 34, 68, 1, '#a9b4c2');
        p.rect(x + 2, 45, 64, 2, '#3f4756');
        x += 72;
      }
      if (small) {
        rack(x, 86);
        for (let i = 0; i < 4; i++) bun(p, x + 3 + i * 20, 23, i + 1);
      }
    });
  };
  /* what the table made: coins, and a note or two if it went well */
  A.jar = n =>
    thing(30, 42, p => {
      p.rect(7, 3, 16, 5, '#c4453a');
      p.rect(7, 3, 16, 1, '#ff8a6e');
      p.rect(7, 7, 16, 1, '#8f2a28');
      p.rect(9, 8, 12, 2, '#b4cfd8');
      for (let j = 0; j < 30; j++) {
        const h = j < 3 ? 9 + j : j > 27 ? 11 : 12;
        for (let i = -h; i < h; i++) p.set(15 + i, 10 + j, i < -h + 2 ? '#f2fbff' : i > h - 3 ? '#7ba3ad' : '#a9c6ce');
      }
      const top = 38 - min(24, 8 + n * 5);
      for (let j = top; j < 38; j++)
        for (let i = -10; i < 10; i++) if (j > top + abs(sin(i * 1.7)) * 3) p.set(15 + i, j, '#a8701a');
      for (let i = 0; i < 9 + n * 10; i++) {
        const x = 6 + rnd(i, 1, 76) * 17,
          y = top + 2 + rnd(i, 2, 76) * (36 - top);
        p.oval(x, y, 2.6, 1.7, ['#d99a2b', '#f3c23c', '#c5ccd8'][i % 3]);
        p.rect(x - 1, y - 1, 2, 1, ['#ffe488', '#fff2b0', '#ffffff'][i % 3]);
      }
      if (n > 1) {
        p.rect(9, top - 6, 8, 9, '#6fae9c');
        p.rect(9, top - 6, 8, 1, '#b9e0d2');
        p.rect(11, top - 4, 4, 3, '#e6f4ea');
      }
      p.rect(5, 14, 2, 20, '#ffffff', 0.6);
      /* a label, in felt tip */
      p.rect(8, 23, 14, 9, '#fffaf0');
      p.rect(8, 31, 14, 1, '#d9c9ac');
      LL.text(p, '£', 12, 24, '#97302a');
    });
  /* your phone, face up. lit: it's got something to say. n: how many it's said */
  A.phone = lit =>
    thing(52, 20, p => {
      /* lying on the sill, so it's wide and thin */
      for (let j = 0; j < 14; j++) {
        const x = 3 + round((13 - j) * 0.36);
        p.rect(x, 3 + j, 44, 1, j > 12 ? '#0d0b12' : '#2b2633');
        if (j > 0 && j < 12) p.rect(x + 3, 3 + j, 38, 1, lit ? (j < 3 ? '#ffffff' : '#dff2ff') : '#17131d');
      }
      p.rect(2, 16, 45, 2, '#0d0b12');
      if (lit) {
        for (let i = 0; i < 3; i++) {
          p.rect(12 + (i % 2) * 5, 6 + i * 3, 24, 2, ['#ee4630', '#4a90bd', '#4b9150'][i], 0.75);
          p.rect(9 + (i % 2) * 5, 6 + i * 3, 2, 2, '#c98d1e');
        }
      } else p.line(12, 5, 8, 14, '#4a4456');
    });

  /* ---------- against the wall ---------- */
  A.table = () =>
    thing(134, 46, p => {
      LL.planks(p, 3, 4, 126, 38, WOOD, 0, 10);
      p.rect(3, 4, 126, 1, WOOD[4]);
      p.rect(3, 40, 126, 2, WOOD[0]);
      p.rect(64, 4, 2, 38, WOOD[0]);
      p.rect(66, 4, 1, 38, WOOD[4]);
      /* the legs, folded in, and the handle you carry it by */
      for (const x of [14, 84]) {
        p.rect(x, 10, 32, 3, '#5c6675');
        p.rect(x, 10, 32, 1, '#b4bdca');
        p.rect(x + 2, 13, 3, 22, '#5c6675');
        p.rect(x + 2, 13, 1, 22, '#b4bdca');
        p.rect(x + 27, 13, 3, 22, '#5c6675');
        p.rect(x + 27, 13, 1, 22, '#b4bdca');
        p.line(x + 5, 34, x + 27, 14, '#444b58');
      }
      p.rect(57, 1, 16, 2, '#5c6675');
      p.rect(57, 1, 2, 4, '#5c6675');
      p.rect(71, 1, 2, 4, '#5c6675');
      for (const x of [58, 68]) {
        p.rect(x, 20, 4, 6, '#d99a2b');
        p.rect(x, 20, 4, 1, '#ffe488');
      }
      /* the cloth, over the end of it */
      for (let j = 0; j < 30; j++)
        for (let i = 0; i < 24; i++) {
          const a = (i >> 2) % 2,
            b = (j >> 2) % 2;
          if (j > 27 && i % 5 > 2) continue;
          p.set(100 + i, 3 + j, a && b ? '#3f7cab' : a || b ? '#86b4d8' : '#f2f5f8');
        }
      p.rect(100, 3, 24, 1, '#ffffff');
      p.rect(123, 4, 1, 27, '#5c86a8');
    });

  /* the hooks by the kettle: yours, the key, and hers next to yours if she's got one. on: hers is hanging up */
  const mug = (p, x, y, C, heart) => {
    p.rect(x, y, 17, 18, C[1]);
    p.rect(x, y, 17, 2, C[2]);
    p.rect(x + 2, y + 1, 13, 1, C[0]);
    p.rect(x, y + 2, 2, 15, C[2]);
    p.rect(x + 14, y + 2, 3, 16, C[0]);
    p.rect(x + 1, y + 17, 15, 1, C[0]);
    p.rect(x + 17, y + 4, 4, 2, C[1]);
    p.rect(x + 20, y + 5, 2, 7, C[1]);
    p.rect(x + 17, y + 11, 4, 2, C[0]);
    if (heart) {
      p.oval(x + 6.2, y + 8.4, 2.4, 2.2, C[3]);
      p.oval(x + 10.2, y + 8.4, 2.4, 2.2, C[3]);
      for (let j = 0; j < 5; j++) p.rect(x + 4 + j, y + 9 + j, 9 - j * 2, 1, C[3]);
    } else {
      p.oval(x + 8, y + 11.4, 3.2, 2.5, C[3]);
      for (const [a, b] of [
        [4.4, 8],
        [8, 6.6],
        [11.6, 8]
      ])
        p.oval(x + a, y + b, 1.3, 1.5, C[3]);
    }
  };
  A.hooks = her =>
    thing(76, 46, p => {
      LL.planks(p, 2, 3, 71, 8, WOOD, 0, 8);
      p.rect(2, 3, 71, 1, WOOD[4]);
      p.rect(2, 10, 71, 1, WOOD[0]);
      const hook = x => {
        p.rect(x, 7, 2, 8, '#d99a2b');
        p.rect(x, 7, 1, 8, '#ffe488');
        p.rect(x - 2, 14, 3, 2, '#d99a2b');
      };
      hook(26);
      mug(p, 6, 17, ['#2f6a94', '#4a90bd', '#8cc4e4', '#d6eef8']);
      p.rect(27, 15, 1, 4, '#d99a2b');
      p.line(25, 19, 27, 15, '#2f6a94');
      hook(62);
      if (her) {
        mug(p, 48, 17, ['#c98d1e', '#efb92e', '#ffe58a', '#c4453a'], 1);
        p.line(65, 20, 63, 15, '#c98d1e');
      }
      /* the key, on its bit of string */
      hook(38);
      p.rect(38, 16, 1, 6, '#c4453a');
      p.oval(38.5, 25, 3.6, 3.6, '#c98d1e');
      p.oval(38.5, 25, 1.5, 1.5, '#5a3a10');
      p.rect(38, 28, 2, 11, '#d99a2b');
      p.rect(40, 33, 2, 2, '#d99a2b');
      p.rect(40, 37, 3, 2, '#d99a2b');
    });

  /* the new arrivals' pen, in the corner. There's somebody in the dark bit, and all you can see is the light in her eyes. window.js puts the eyes in */
  A.pen = () =>
    thing(120, 58, p => {
      p.rect(3, 8, 113, 46, '#2a2136');
      p.rect(3, 40, 113, 14, '#4a3c34');
      for (let i = 0; i < 80; i++)
        p.rect(4 + rnd(i, 1, 77) * 108, 41 + rnd(i, 2, 77) * 12, 4, 1, i % 3 ? '#b98a3c' : '#e2bd66');
      /* a box to be shy in */
      LL.planks(p, 14, 14, 58, 32, WOOD, 0, 8);
      p.rect(12, 11, 62, 4, WOOD[3]);
      p.rect(12, 11, 62, 1, WOOD[4]);
      p.rect(24, 22, 36, 24, '#120d18');
      p.oval(42, 23, 18, 9, '#120d18');
      /* water, and a rack with hay in */
      p.oval(92, 47, 11, 3.4, '#5c6675');
      p.oval(92, 46, 11, 3.2, '#b4bdca');
      p.oval(92, 46, 8.6, 2.2, '#4a90bd');
      for (let i = 0; i < 40; i++)
        p.line(
          84 + rnd(i, 3, 77) * 22,
          26 - rnd(i, 4, 77) * 9,
          82 + rnd(i, 5, 77) * 26,
          30,
          i % 2 ? '#d5a946' : '#8fae4a'
        );
      p.rect(82, 28, 28, 2, WOOD[3]);
      /* and the wire in front */
      for (let x = 3; x < 117; x += 7) p.rect(x, 5, 1, 49, '#b4bdca');
      for (const y of [5, 20, 36, 53]) p.rect(3, y, 113, 1, '#8c97aa');
      p.rect(3, 5, 113, 1, '#e8eff5');
      for (const x of [3, 59, 115]) {
        p.rect(x, 3, 2, 52, '#8c97aa');
        p.rect(x, 3, 1, 52, '#e8eff5');
      }
    });
  A.PENEYES = [
    [35, 34],
    [48, 36]
  ];

  /* ---------- the calendar ----------
     It's got a square for every week of the year, two to a season. n: how many weeks are on it so far. put: draws what's in a square */
  A.calendar = (n, se, put) =>
    thing(56, 70, p => {
      const year = max(0, floor((n - 1) / 8)),
        at = n - year * 8,
        C = {
          spring: ['#e0708a', '#ffc0d0', '#fff0f4'],
          summer: ['#4b9150', '#a8d86a', '#f0ffd8'],
          autumn: ['#c8602c', '#f0a860', '#fff0d8'],
          winter: ['#4a78a8', '#a8d0ec', '#f0f8ff']
        };
      p.rect(3, 7, 50, 60, '#c9b78e');
      p.rect(3, 6, 50, 59, '#fffaf0');
      p.rect(3, 6, 50, 14, C[se][0]);
      p.rect(3, 6, 50, 1, C[se][1]);
      for (let x = 7; x < 52; x += 6) {
        p.rect(x, 3, 2, 6, '#5c6675');
        p.rect(x, 3, 1, 6, '#dfe4ea');
      }
      const s = 'Week ' + max(1, n);
      LL.text(p, s, round(28 - LL.width(s) / 2), 10, '#ffffff');
      SE.forEach((s, i) => {
        const X = 5 + (i % 2) * 24,
          Y = 22 + (i >> 1) * 21;
        p.rect(X, Y, 22, 19, C[s][2]);
        p.rect(X, Y, 22, 3, C[s][1]);
        for (let k = 0; k < 2; k++) {
          const w = i * 2 + k + 1,
            x = X + 1 + k * 10,
            y = Y + 4;
          p.rect(x, y, 10, 14, '#d9c9ac');
          p.rect(x + 1, y + 1, 8, 12, '#fffdf6');
          if (w > at || !n) continue;
          put(p, x + 1, y + 1, 8, 9, year * 8 + w);
        }
      });
    });
  /* the square the newest one's in */
  A.today = n => {
    const at = (n - 1) % 8,
      i = at >> 1;
    return [5 + (i % 2) * 24 + 1 + (at % 2) * 10, 22 + (i >> 1) * 21 + 4, 10, 14];
  };

  /* ---------- the sky ----------
     Everything that doesn't move. w: the weather that's coming */
  const NIGHTS = {
      clear: ['#0d1030', '#131a42', '#1c2756', '#2a3869', '#41507e', '#5f6a92'],
      winter: ['#0c1230', '#132046', '#1e315f', '#314a7c', '#4d6a99', '#7d95b8'],
      dull: ['#14182c', '#1b2138', '#252c46', '#323a56', '#424b66', '#525b74']
    },
    dull = w => w === 'rain' || w === 'cloud' || w === 'snow';
  A.sky = (vw, sh, o) => {
    const p = new Px(vw, sh),
      C = NIGHTS[dull(o.w) ? 'dull' : o.se === 'winter' ? 'winter' : 'clear'];
    for (let y = 0; y < sh; y++)
      for (let x = 0; x < vw; x++) {
        const v = (y / (sh - 12)) * (C.length - 1),
          a = floor(v),
          b = v - a > (BAY[(x & 3) + (y & 3) * 4] + 0.5) / 16 ? 1 : 0;
        p.set(x, y, C[min(C.length - 1, a + b)]);
      }
    return p;
  };
  /* the long pale cloud of stars right across the sky, that you only get on the clearest nights. It's got a dark lane down the middle, like the real one */
  const soft = (x, y, s) => {
    const a = floor(x),
      b = floor(y),
      e = t => t * t * (3 - 2 * t),
      u = e(x - a),
      v = e(y - b),
      row = j => rnd(a, j, s) + (rnd(a + 1, j, s) - rnd(a, j, s)) * u;
    return row(b) + (row(b + 1) - row(b)) * v;
  };
  A.way = (vw, sh) => {
    const p = new Px(vw, sh),
      C = ['#26315f', '#33407a', '#475698', '#6675b4'],
      /* it leans: low on the left, and off the top on the right */
      lean = -0.5,
      n = hypot(1, lean);
    for (let y = 0; y < sh; y++)
      for (let x = 0; x < vw; x++) {
        const mid = sh * 0.78 + (x - vw * 0.1) * lean,
          along = x * 0.9 + y * lean,
          d = (y - mid + (soft(along / 34, 2, 61) - 0.5) * 16) / n,
          wide = sh * (0.13 + soft(along / 60, 5, 62) * 0.07),
          lumps = 0.45 + soft(x / 15, y / 10, 63) * 0.7 + soft(x / 6, y / 5, 64) * 0.3,
          lane = max(0, 1 - abs(d + 1 + (soft(along / 17, 8, 65) - 0.5) * 9) / (3.4 + soft(along / 12, 9, 66) * 4)),
          v = max(0, 1 - (d / wide) ** 2) * lumps * (1 - lane * 0.72) * min(1, (sh * 1.02 - y) / (sh * 0.3));
        if (v <= 0.05) continue;
        const k = floor(v * 3.7 + (BAY[(x & 3) + (y & 3) * 4] + 0.5) / 16 - 0.5);
        if (k >= 0) p.set(x, y, C[min(3, k)], 0.3 + min(3, k) * 0.1);
        /* and what it's made of */
        if (rnd(x, y, 67) < v * 0.075) p.set(x, y, rnd(x, y, 68) < 0.2 ? '#ffe9c8' : '#dfe8ff', 0.3 + v * 0.45);
      }
    return p;
  };
  /* A sky full of falling ones: where each of them starts, which way it goes, how far and how long it takes.
     They all come out of the same bit of sky, like the real ones do, so the nearer to it one starts the shorter it looks.
     vw, sh: the sky. low: how far down it you can see before you look up */
  const WHEN = [
    3.7, 5.1, 6.2, 7, 7.6, 8.1, 8.5, 8.8, 9.05, 9.35, 9.55, 9.85, 10.05, 10.4, 10.65, 11, 11.45, 11.9, 12.6, 13.5, 14.6
  ];
  A.BIG = 15.6;
  A.shower = (vw, sh, low) => {
    const X0 = vw * 0.3,
      Y0 = sh * 0.12,
      l = WHEN.map((at, i) => {
        /* never two running in the same direction */
        const a = -0.18 + ((i * 0.618 + 0.13) % 1) * (PI + 0.3),
          from = 12 + rnd(i, 1, 71) * sh * 0.62,
          len = (13 + from * 0.62) * (0.75 + rnd(i, 2, 71) * 0.6),
          tint = [0, 0, 1, 0, 2, 0, 0][i % 7];
        return {
          at,
          x: X0 + cos(a) * from,
          y: Y0 + sin(a) * from,
          a,
          len,
          for: 0.36 + len / 150,
          tail: 0.62 + rnd(i, 3, 71) * 0.36,
          tint,
          glow: i % 5 === 3
        };
      });
    /* the first one's low down over the trees, because you haven't looked up yet */
    const a = Math.atan2(low + 7 - Y0, vw * 0.6 - X0);
    Object.assign(l[0], { x: vw * 0.6, y: low + 7, a, len: 46, for: 0.6, tail: 0.6, tint: 0, glow: 0 });
    /* and the last one's slow, and goes nearly all the way across */
    l.push({ at: A.BIG, x: X0 + 8, y: Y0 + 4, a: 0.4, len: vw * 0.6, for: 1.9, tail: 0.44, tint: 1, glow: 1, big: 1 });
    return l;
  };
  /* one of them, t seconds after it started. still: a photograph of it instead, with the whole of its trail */
  const TRAIL = [
    ['#ffffff', '#f1f5ff', '#cfdfff', '#9dbcf5', '#6f90d8', '#4e69b4'],
    ['#ffffff', '#fff4d6', '#ffe2a6', '#d9c3c0', '#8f97d0', '#4e69b4'],
    ['#ffffff', '#e6fff2', '#b4f5dc', '#86cfe0', '#6592d4', '#4e69b4']
  ];
  A.streak = (x, m, t, still) => {
    const C = TRAIL[m.tint],
      dx = cos(m.a),
      dy = sin(m.a),
      by = max(abs(dx), abs(dy)),
      u = still ? 1 : t / m.for,
      long = m.len * (still ? 1 : m.tail),
      /* it slows down a bit, and then the tail catches it up */
      head = m.len * min(1, u) ** 0.9,
      gone = still ? 0 : max(0, t - m.for),
      dot = (s, c, a, w = 1) => {
        x.globalAlpha = max(0, min(1, a));
        x.fillStyle = c;
        x.fillRect(round(m.x + dx * s), round(m.y + dy * s), w, w);
      };
    /* what it leaves behind it, that hangs about for a second or two and breaks up */
    if (m.glow && !still) {
      const b = min(1, u * 1.4) * (1 - gone / (m.big ? 2.6 : 1.3));
      if (b > 0)
        for (let s = m.len * 0.12; s < head * 0.94; s += 1 / by) {
          const e = sin((s / m.len) * PI),
            i = round(s * by);
          if (b * e < (BAY[(i & 3) + ((i >> 2) & 3) * 4] + 1) / 17) continue;
          dot(s, gone > 0.5 ? C[4] : C[3], 0.34 + b * 0.3);
        }
    }
    if (gone > 0.3) return;
    const left = 1 - gone / 0.3;
    for (let i = 0; i < long * by; i++) {
      const s = head - i / by;
      if (s < 0) break;
      const v = i / (long * by);
      if (still ? 0 : v > left) break;
      dot(
        s,
        C[min(5, floor(v * 5.6 + (i & 1) * 0.5))],
        (1 - v) ** 1.25 * (still ? 0.8 : 0.4 + left * 0.6),
        m.big && (v < 0.3 || (v < 0.52 && i % 3)) ? 2 : 1
      );
    }
    if (still || gone > 0.12) return;
    /* the front of it */
    const X = round(m.x + dx * head),
      Y = round(m.y + dy * head);
    x.globalAlpha = left;
    x.fillStyle = '#ffffff';
    x.fillRect(X, Y, m.big ? 3 : 2, m.big ? 3 : 2);
    if (m.big) {
      x.globalAlpha = 0.55 * left;
      x.fillStyle = C[2];
      x.fillRect(X - 2, Y + 1, 7, 1);
      x.fillRect(X + 1, Y - 2, 1, 7);
      /* bits come off it */
      for (const [k, o] of [
        [0.5, 1],
        [0.72, -1]
      ]) {
        const s = u - k;
        if (s < 0 || s > 0.4) continue;
        x.globalAlpha = 1 - s * 2.5;
        x.fillStyle = C[1];
        x.fillRect(
          round(m.x + dx * m.len * (k + s * 0.72)),
          round(m.y + dy * m.len * (k + s * 0.72) + o * s * 26),
          1,
          1
        );
      }
    }
  };
  /* the moon: twenty-eight days round, like the real one */
  A.moon = (d, r = 9) => {
    const n = d % 28,
      z = r / 9,
      m = round(23 * z),
      p = new Px(m * 2, m * 2),
      full = n > 11 && n < 17;
    /* its light, going off into the sky */
    for (let y = 0; y < m * 2; y++)
      for (let x = 0; x < m * 2; x++) {
        const v = step((1 - hypot(x - m, y - m) / m) ** 1.5 * (full ? 0.5 : 0.36), x, y, 22);
        if (v > 0) p.set(x, y, '#cfdcff', v);
      }
    /* how far across the shadow's got. New at 0, half at 7, full at 14 */
    const k = cos((n / 28) * 2 * PI),
      wax = n < 14;
    for (let y = -r; y <= r; y++) {
      const e = Math.sqrt(max(0, r * r - y * y));
      for (let x = -r; x <= r; x++) {
        if (hypot(x, y) > r + 0.2) continue;
        const lit = wax ? x > e * k : x < -e * k;
        p.set(
          m + x,
          m + y,
          lit || full ? (x + y < -5 * z ? '#fffdf0' : x + y > 9 * z ? '#f7e2a6' : '#fff2c4') : '#2c3560'
        );
      }
    }
    for (const [a, b, q] of [
      [-3, -2, 2],
      [3, 2, 2.4],
      [1, -5, 1.3],
      [-4, 4, 1.4],
      ...(z > 1
        ? [
            [5.4, -2.6, 1],
            [-1, 6, 1.1]
          ]
        : [])
    ])
      for (let y = -round(q * z) - 1; y <= q * z + 1; y++)
        for (let x = -round(q * z) - 1; x <= q * z + 1; x++)
          if (hypot(x, y) < q * z) {
            const X = m + round(a * z) + x,
              Y = m + round(b * z) + y,
              i = (Y * p.w + X) * 4;
            if (p.d[i] > 200) p.set(X, Y, z > 1 && x + y < -q * z * 0.6 ? '#d8c07e' : '#e6d294');
          }
    return p;
  };
  /* flat underneath and heaped up on top, with the moon along the edge of it. wet: the sort with something in it */
  A.CLOUD = (i, wet) =>
    W.spr('paneCloud' + i + (wet ? 'w' : ''), () => {
      const w = 82 + i * 20,
        h = 40,
        base = h - 7,
        p = new Px(w, h),
        C = wet
          ? ['#1a2038', '#232a46', '#303a59', '#46527a', '#7382a8']
          : ['#262e49', '#323b5a', '#434e70', '#61709a', '#98a7c9'],
        n = 6 + i,
        L = [];
      for (let k = 0; k < n; k++) {
        const u = (k + 0.5) / n,
          up = sin(u * PI) ** 0.8,
          r = 5 + up * (8 + rnd(k, i, 83) * 6);
        L.push([8 + u * (w - 16) + (rnd(k, i, 84) - 0.5) * 6, base - up * (5 + rnd(k, i, 85) * 9), r * 1.15, r]);
      }
      const at = (x, y) => {
        let b = 9;
        for (const [a, c, q, r] of L) b = min(b, hypot((x - a) / q, (y - c) / r));
        return b < 1 && y <= base + sin(x * 0.4) * 1.2;
      };
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          if (!at(x, y)) continue;
          /* how far in from the top edge: the rim's lit and it gets darker as it goes down */
          let d = 0;
          while (d < 11 && at(x - d * 0.35, y - d - 1)) d++;
          const v = d < 1 ? 4 : d < 3 ? 3 : d + (BAY[(x & 3) + (y & 3) * 4] / 16) * 3 < 8 ? 2 : y > base - 4 ? 0 : 1;
          p.set(x, y, C[v]);
        }
      return p;
    });

  /* ---------- on the glass ----------
     Four panes to a window: where the glass is in the two halves when they're shut (see leaf) */
  A.panes = q => {
    const half = q.ow / 2,
      bar = round(q.oh * 0.37);
    return [0, 1].flatMap(s => [
      [s * half + 6, 6, half - 12, bar - 6],
      [s * half + 6, bar + 4, half - 12, q.oh - bar - 11]
    ]);
  };
  /* frost, coming in from the corners like ferns. n: how far it's got, 0 to 5 */
  A.frost = (q, n) => {
    const p = new Px(q.ow, q.oh);
    A.panes(q).forEach(([X, Y, w, h], pi) => {
      const put = (x, y, a) =>
        x >= X && y >= Y && x < X + w && y < Y + h && p.set(floor(x), floor(y), a > 0.75 ? '#ffffff' : '#d6e8ff', a);
      [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ].forEach(([i, j], ci) => {
        const x0 = X + i * (w - 1),
          y0 = Y + j * (h - 1),
          dx = i ? -1 : 1,
          dy = j ? -1 : 1,
          /* more along the bottom, where it's coldest */
          big = (j ? 1 : 0.62) * (0.75 + rnd(pi, ci, 96) * 0.5),
          far = min(w, h) * 0.62 * big;
        /* a mist of it */
        for (let y = 0; y < far; y++)
          for (let x = 0; x < far * 1.3; x++) {
            const v = 1 - hypot(x / 1.3, y) / (far * (0.3 + n * 0.12));
            if (v > 0 && v * 1.5 > (BAY[(x & 3) + (y & 3) * 4] + 0.5) / 16)
              put(x0 + x * dx, y0 + y * dy, 0.16 + v * 0.22);
          }
        /* and the ferns */
        for (let k = 0; k < 6; k++) {
          const a = ((k + 0.35 + rnd(k, pi * 4 + ci, 97) * 0.4) / 6) * (PI / 2),
            len = far * (0.7 + rnd(k, pi * 4 + ci, 98) * 0.7) * (n / 5),
            bend = (rnd(k, pi * 4 + ci, 99) - 0.5) * 0.02;
          for (let s = 0; s < len; s += 0.7) {
            const t = a + s * bend,
              x = cos(t) * s * 1.15,
              y = sin(t) * s;
            put(x0 + x * dx, y0 + y * dy, 0.85 - (s / len) * 0.35);
            if (floor(s) % 4 || s < 3) continue;
            /* side shoots, shorter towards the tip */
            const b = (len - s) * 0.3;
            for (const e of [-0.95, 0.95])
              for (let m = 1; m < b; m += 0.8)
                put(x0 + (x + cos(t + e) * m) * dx, y0 + (y + sin(t + e) * m) * dy, 0.55 - (m / b) * 0.25);
          }
        }
      });
    });
    return p;
  };
  /* snow on the outside of the sill, and drifted into the corners */
  A.drift = (q, n) => {
    const p = new Px(q.ow, q.oh);
    A.panes(q).forEach(([X, Y, w, h], pi) => {
      const low = pi % 2;
      for (let x = 0; x < w; x++) {
        const u = x / w,
          v =
            (low ? 4.6 : 1.8) * n * (0.55 + 1.5 * abs(u - 0.5) ** 1.6 * 2) +
            (sin(x * 0.21 + pi) + sin(x * 0.09 + pi * 2)) * 0.8 * n;
        for (let y = 0; y < v; y++)
          p.set(X + x, Y + h - 1 - y, y + 1 >= v ? '#ffffff' : y + 2.4 >= v ? '#c9d8f0' : '#94a9d0');
      }
    });
    return p;
  };

  /* ---------- out in the yard ---------- */
  /* f: 0 and 1 walking, 2 having a sniff */
  A.hedgehog = f =>
    thing(26, 16, p => {
      const S = ['#4a3528', '#6e513c', '#93714f', '#bf9a72', '#ecd6b0'],
        F = ['#8a6848', '#b98f68', '#dcb58c', '#f0d2ac', '#fff0d8'];
      p.soft([[11, 8.4, 9, 6]], S, { depth: 5, fur: 1.4, seed: 5 });
      /* in rows, all pointing back the way it came */
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 7 - (j >> 1); i++) {
          const x = 4 + i * 2.4 + (j % 2) * 1.2,
            y = 4 + j * 2.4 + abs(i - 3) * 0.5;
          if (y > 12) continue;
          p.set(x, y, S[4]);
          p.set(x + 1, y + 1, S[1]);
        }
      const y = f === 2 ? 8 : 10;
      p.soft([[20, y, 3.8, 2.7, f === 2 ? -0.35 : 0.25]], F, { depth: 3 });
      p.rect(f === 2 ? 23 : 23, f === 2 ? 6 : 11, 2, 2, INK);
      p.rect(20, y - 1, 1, 2, INK);
      p.set(20, y - 1, '#ffffff');
      p.oval(16.6, y - 1.6, 1.4, 1.6, F[1]);
      const k = f === 1 ? 1 : 0;
      for (const [x, d] of [
        [6 + k, 0],
        [9 - k, 1],
        [15 + k, 0],
        [18 - k, 1]
      ])
        p.rect(x, 13, 2, 2 - (d && f < 2 ? k : 0), F[1]);
    });
  /* f: 0 and 1 walking along something, 2 sitting looking at you */
  const FUR = ['#2a2530', '#3d3744', '#57505e', '#756e7c', '#968f9c'];
  A.cat = f =>
    f === 2
      ? thing(24, 27, p => {
          p.soft(
            [
              [12, 19, 6.4, 6.6],
              [12, 14, 4.6, 5]
            ],
            FUR,
            { depth: 5, fur: 0.5 }
          );
          p.soft([[11.5, 7.8, 5.4, 4.6]], FUR, { depth: 4 });
          for (const x of [6, 14]) {
            p.rect(x, 1, 3, 4, FUR[2]);
            p.rect(x + 1, 2, 1, 2, '#c98a98');
          }
          p.rect(11, 9, 2, 1, '#e39aa8');
          p.rect(8, 22, 3, 3, FUR[3]);
          p.rect(13, 22, 3, 3, FUR[3]);
          p.line(18, 24, 22, 22, FUR[2]);
          p.line(18, 23, 22, 21, FUR[2]);
        })
      : thing(36, 25, p => {
          p.soft([[16, 13, 10, 4.4]], FUR, { depth: 4, fur: 0.4 });
          p.soft([[28.4, 9.4, 4, 3.6]], FUR, { depth: 3 });
          p.rect(26, 3, 2, 4, FUR[2]);
          p.rect(30, 3, 2, 4, FUR[2]);
          p.rect(31, 9, 1, 2, INK);
          p.rect(32, 11, 1, 1, '#e39aa8');
          /* up like a flagpole */
          p.line(7, 12, 4, 4, FUR[2]);
          p.line(6, 12, 3, 4, FUR[1]);
          p.line(4, 4, 6, 1, FUR[2]);
          const k = f ? 2 : 0;
          for (const [x, c] of [
            [9 + k, 1],
            [13 - k, 2],
            [20 + k, 1],
            [24 - k, 2]
          ])
            p.rect(x, 15, 2, 8, FUR[c]);
        });
  /* f: which way he's looking. 0 at you, 1 along the wall, 2 the other way */
  A.owl = f =>
    thing(18, 24, p => {
      const O = ['#4a3524', '#6e4f34', '#96704a', '#c09a6c', '#e4c79c'];
      p.soft([[8.6, 15, 6, 7]], O, { depth: 5, fur: 0.8, seed: 4 });
      for (let i = 0; i < 18; i++) p.set(5 + rnd(i, 1, 93) * 8, 12 + rnd(i, 2, 93) * 8, i % 2 ? O[1] : O[4]);
      const d = [0, 2, -2][f];
      p.soft([[8.6, 7, 6.6, 5.4]], O, { depth: 4 });
      p.oval(6 + d, 7.4, 3.2, 3.4, '#f0dcb8');
      p.oval(11 + d, 7.4, 3.2, 3.4, '#f0dcb8');
      p.rect(8 + d, 8, 1, 3, '#c98d1e');
      p.rect(3, 1, 2, 3, O[1]);
      p.rect(12, 1, 2, 3, O[1]);
      p.rect(6, 21, 2, 2, '#c98d1e');
      p.rect(10, 21, 2, 2, '#c98d1e');
    });

  /* ---------- Ivy's bed ----------
     A round one with a rim. The front of the rim goes on after her */
  const rim = (p, front) => {
    const R = ['#5a1a22', '#8a2b30', '#b13c3a', '#d3604e', '#f0947a'];
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * 2 * PI;
      if (sin(a) > 0 !== front) continue;
      p.soft([[36 + cos(a) * 30, 17 + sin(a) * 8.4, 5.4, 4.6]], R, { depth: 4, bias: front ? 0 : -0.18 });
    }
  };
  A.bed = () =>
    thing(74, 34, p => {
      p.oval(36, 18, 30, 9, '#6b2028');
      p.oval(36, 18, 27, 7.4, '#fff1da');
      p.oval(36, 17, 25, 5.6, '#e6d3b4');
      rim(p, false);
    });
  A.bedFront = () => {
    const p = new Px(74, 34);
    rim(p, true);
    return p.outline(INK);
  };
  /* in, and out: the top half goes down a dot */
  A.breathe = p => {
    const o = new Px(p.w, p.h),
      cut = round(p.h * 0.62);
    for (let y = p.h - 1; y >= 0; y--) {
      const f = y > cut ? y : y - 1;
      if (f < 0) continue;
      for (let x = 0; x < p.w; x++) {
        const i = (f * p.w + x) * 4,
          j = (y * p.w + x) * 4;
        for (let k = 0; k < 4; k++) o.d[j + k] = p.d[i + k];
      }
    }
    return o;
  };

  /* ---------- the land next door ---------- */
  /* lying down, with her legs put away */
  A.lamb = i => {
    const p = new Px(26, 17),
      WOOL = ['#8f897d', '#bcb5a6', '#ddd6c6', '#f3eee2', '#ffffff'],
      F = ['#17131d', '#2b2633', '#3b3547', '#554d63', '#6e6680'];
    p.soft([[11.5, 10, 9.4, 5.2]], WOOL, { k: 2, depth: 4, fur: 2, seed: 3 + i });
    p.soft([[21, 10 + (i % 2) * 2, 3.4, 2.6, 0.5]], F, { k: 2, depth: 2 });
    p.soft([[18.6, 8.4 + (i % 2) * 2, 2, 1, -0.4]], F, { k: 2, depth: 1 });
    return p.outline(INK);
  };
  A.mix = mix;
  A.step = step;
  A.dull = dull;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
