/* The Lucky Lop: what you see from the bench. It's a picture of its own, painted from where you're sitting: the moors, the fields over the way,
   one hedge, the lawn, and whatever the rescue has by now, each in its own place. So it starts nearly empty and fills up as the rescue does.
   Time slides by, the light goes with it, and birds go past. A tap gets you up. When it stops by itself is in M.rest, in main.js */
(LL => {
  const { Px, rnd, thing } = LL,
    W = LL.World,
    C = LL.Close,
    M = LL.Main,
    UI = LL.UI,
    X = LL.Weather,
    S = globalThis.Sim,
    D = globalThis.LD,
    { round, floor, min, max, sin, cos, PI, abs, random, hypot } = Math;
  const B = (LL.Bench = { on: 0 });

  /* ---------- colours ---------- */
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)),
    hex = a =>
      '#' +
      a
        .map(v =>
          round(max(0, min(255, v)))
            .toString(16)
            .padStart(2, '0')
        )
        .join(''),
    mix = (a, b, t) => {
      const p = rgb(a),
        q = rgb(b);
      return hex(p.map((v, i) => v + (q[i] - v) * t));
    },
    /* the spread of dots between two colours, so a few flat ones still look smooth */
    BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
    dot = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16,
    clear = k => k === 'sun' || k === 'hot' || k === 'frost',
    /* the hour, moved for the season the same way W.ambient moves it */
    hour = () => {
      const s = S.season(W.g.day),
        m = W.min;
      return m + (s === 3 ? (m > 700 ? 75 : -35) : s === 1 ? (m > 700 ? -40 : 30) : 0);
    },
    /* a list of [time, colours…]: what it is between two of them */
    between = (l, q) => {
      let i = 0;
      while (i < l.length - 2 && q > l[i + 1][0]) i++;
      const [a, b] = [l[i], l[i + 1]],
        t = max(0, min(1, (q - a[0]) / (b[0] - a[0])));
      return a.slice(1).map((v, n) => (typeof v === 'number' ? v + (b[n + 1] - v) * t : mix(v, b[n + 1], t)));
    };
  /* a clear sky through the day, from the top down to the hills */
  const DAY = ['#5aa7e0', '#74baeb', '#95cef1', '#b6e0f6', '#d8eff8'],
    CLEAR = [
      [360, '#39427c', '#5d5a94', '#9473a5', '#cf93a2', '#f3bd9b'],
      [420, '#6f93cf', '#98a9d8', '#c9bcd6', '#f3cdbf', '#ffe4b8'],
      [510, ...DAY],
      [985, ...DAY],
      [1060, '#5f9bd6', '#86b3dd', '#b5c9dc', '#edd5b6', '#ffdf9c'],
      [1120, '#5a6fb4', '#8784bb', '#c592ae', '#f3a283', '#ffcf7a'],
      [1180, '#30356b', '#4b4680', '#7f5b8f', '#c07a8b', '#eea57f'],
      [1255, '#151c40', '#1c2754', '#273768', '#37497d', '#4c5f92'],
      [1500, '#10163a', '#18224c', '#22305f', '#2f4074', '#415487']
    ],
    /* what the light does to a cloud, and how much */
    CLOUD = [
      [360, '#8a6fa0', 0.6],
      [420, '#f6b9a8', 0.42],
      [510, '#ffffff', 0],
      [985, '#ffffff', 0],
      [1060, '#ffd79c', 0.36],
      [1120, '#fb9b82', 0.56],
      [1180, '#74507f', 0.72],
      [1255, '#1f2a56', 0.86],
      [1500, '#1a234c', 0.9]
    ];
  /* where things go. sky: the line the hills stand on. foot: where the hedge meets the grass */
  const lay = (w, h) => ({ w, h, u: h / 270, sky: round(h * 0.33), foot: round(h * 0.55) });

  /* ---------- the sky ---------- */
  let heaven = null;
  const sky = (L, n) => {
    const q = hour(),
      fine = clear(n.k),
      key = [L.w, L.h, n.k, S.season(W.g.day), round(q / 4)].join();
    if (heaven && heaven.key === key) return heaven;
    const s = between(CLEAR, q),
      c = X.SKY[n.k] || X.SKY.sun,
      a = n.a.map((v, i) => max([0.24, 0.28, 0.42][i], v)),
      five = fine
        ? s
        : [mix(c[0], '#56677e', 0.16), c[0], c[1], c[2], mix(c[2], '#ffffff', 0.18)].map((v, i) =>
            mix(hex(rgb(v).map((p, k) => p * a[k])), s[i], 0.12)
          ),
      l = five.flatMap((v, i) => (i < 4 ? [v, mix(v, five[i + 1], 0.5)] : [v])).map(rgb),
      H = L.sky + 26,
      cv =
        (heaven && heaven.key && heaven.cv.width === L.w && heaven.cv.height === H && heaven.cv) ||
        document.createElement('canvas');
    cv.width = L.w;
    cv.height = H;
    const im = new ImageData(L.w, H);
    for (let y = 0; y < H; y++) {
      const t = (y / (H - 1)) * (l.length - 1),
        i = min(l.length - 2, floor(t)),
        f = (t - i - 0.28) / 0.44;
      for (let x = 0; x < L.w; x++) {
        const v = l[i + (f > dot(x, y) ? 1 : 0)],
          o = (y * L.w + x) * 4;
        im.data[o] = v[0];
        im.data[o + 1] = v[1];
        im.data[o + 2] = v[2];
        im.data[o + 3] = 255;
      }
    }
    cv.getContext('2d').putImageData(im, 0, 0);
    const [tint, much] = between(CLOUD, q);
    return (heaven = { key, cv, low: five[4], tint, much });
  };
  /* a big soft cloud, flat underneath: one puff in front of another, each with its own bit of shade. wet: one with rain in it */
  const puff = (i, w, wet) =>
    W.spr(`bpuff${i}${w}${wet}`, () => {
      const p = new Px(w, round(w * 0.42)),
        y = p.h - 2,
        c = wet ? ['#6d7d90', '#8393a4', '#97a6b4', '#a8b5c1'] : ['#bfd4e4', '#d8e6f0', '#eef5fa', '#ffffff'],
        l = [],
        n = 6 + (i % 2);
      for (let j = 0; j < n; j++) {
        const m = sin((PI * (j + 0.7)) / (n + 0.4)),
          r = w * (0.055 + 0.075 * m + rnd(j, i, 5) * 0.03);
        l.push([w * (0.13 + (0.74 * j) / (n - 1)), y - r * 0.55, r, 1]);
      }
      for (let j = 0; j < 3 + (i % 2); j++) {
        const r = w * (0.085 + rnd(j, i, 6) * 0.04);
        l.push([w * (0.33 + (0.36 * j) / 3 + rnd(j, i, 7) * 0.05), y - w * (0.12 + rnd(j, i, 8) * 0.06), r, 0]);
      }
      l.sort((a, b) => a[3] - b[3] || a[1] - b[1]);
      for (const [a, b, r] of l) {
        p.oval(a, b, r * 1.2, r, c[1]);
        p.oval(a - r * 0.08, b - r * 0.1, r * 1.08, r * 0.88, c[2]);
        p.oval(a - r * 0.16, b - r * 0.2, r * 0.88, r * 0.7, c[3]);
      }
      /* flat underneath, and a bit darker there */
      for (let x = 0; x < w; x++)
        for (let j = y - 7; j < p.h; j++)
          if (j > y - 1) p.d[(j * w + x) * 4 + 3] = 0;
          else if (p.on(x, j) && dot(x, j) < (j - y + 8) / 8) p.set(x, j, c[j > y - 3 ? 0 : 1]);
      return p;
    });
  let cl = null;
  const clouds = (x, L, t, n, hv) => {
    if (!cl || cl.width !== L.w || cl.height !== L.sky + 20) {
      cl = document.createElement('canvas');
      cl.width = L.w;
      cl.height = L.sky + 20;
    }
    const v = cl.getContext('2d'),
      wet = n.k === 'rain' ? 1 : 0,
      dull = !clear(n.k),
      go = W.calm ? 0.25 : 1;
    v.globalCompositeOperation = 'source-over';
    v.clearRect(0, 0, cl.width, cl.height);
    v.imageSmoothingEnabled = false;
    /* [where, how high, how wide, how fast]. The small ones are a long way off, so they're lower down and slower */
    const l = dull
      ? [
          [0.02, 0.3, 150, 3.2],
          [0.3, 0.12, 170, 3.8],
          [0.55, 0.34, 140, 3],
          [0.8, 0.16, 180, 4],
          [0.16, 0.62, 96, 2],
          [0.45, 0.68, 110, 1.8],
          [0.72, 0.6, 100, 2.1],
          [0.94, 0.7, 90, 1.9]
        ]
      : n.k === 'hot'
        ? [[0.62, 0.5, 74, 1.6]]
        : [
            [0.1, 0.34, 128, 4.2],
            [0.66, 0.2, 156, 5],
            [0.4, 0.66, 62, 1.9],
            [0.9, 0.72, 74, 2.2]
          ].slice(0, n.k === 'frost' ? 3 : 4);
    for (const [i, [a, b, w, s]] of l.entries()) {
      const q = round(w * (0.7 + L.u * 0.3)),
        c = puff(i, q, wet),
        far = L.w + q + 20;
      v.drawImage(c, floor((a * far + t * s * go) % far) - q, round(b * L.sky - c.height * 0.5));
    }
    v.globalCompositeOperation = 'source-atop';
    if (hv.much > 0.01 && !dull) {
      v.globalAlpha = hv.much;
      v.fillStyle = hv.tint;
      v.fillRect(0, 0, cl.width, cl.height);
      v.globalAlpha = 1;
    } else if (dull) {
      v.globalAlpha = 0.34;
      v.fillStyle = hv.low;
      v.fillRect(0, 0, cl.width, cl.height);
      v.globalAlpha = 1;
      if (n.dark > 0.02) {
        v.fillStyle = `rgba(20,26,54,${min(0.86, n.dark * 1.5)})`;
        v.fillRect(0, 0, cl.width, cl.height);
      }
    }
    v.globalCompositeOperation = 'source-over';
    x.globalAlpha = dull ? 0.8 : 1;
    x.drawImage(cl, 0, 0);
    x.globalAlpha = 1;
  };
  /* the sun comes up on your left and goes down on your right, lower in winter. The stars and the moon are there once it's dark */
  const lights = (x, L, t, n) => {
    if (!clear(n.k)) return;
    const late = S.season(W.g.day) === 3 ? 75 : 0,
      u = (W.min - 350) / (1186 - late - 350);
    if (n.dark > 0.3) {
      x.globalAlpha = min(1, (n.dark - 0.3) * 5);
      x.fillStyle = '#fff6df';
      for (let i = 0; i < L.w / 5; i++)
        if (W.calm || sin(t * 1.5 + i * 2.1) > -0.8)
          x.fillRect(floor(rnd(i, 3, 83) * L.w), floor(rnd(i, 4, 83) ** 1.4 * L.sky), 1, 1);
      for (let i = 0; i < 7; i++) {
        const a = floor((0.08 + rnd(i, 5, 83) * 0.84) * L.w),
          b = 4 + floor(rnd(i, 6, 83) * L.sky * 0.6);
        x.fillRect(a, b, 1, 1);
        x.globalAlpha *= 0.45;
        x.fillRect(a - 1, b, 3, 1);
        x.fillRect(a, b - 1, 1, 3);
        x.globalAlpha /= 0.45;
      }
      x.drawImage(
        W.spr('bmoon', () => {
          const p = new Px(21, 21);
          p.oval(10, 10, 9, 9, '#fff2c4');
          p.oval(9, 9, 7, 7, '#fff9e2');
          for (let j = 0; j < 21; j++)
            for (let i = 0; i < 21; i++) if ((i - 14.5) ** 2 + (j - 6.5) ** 2 < 58) p.d[(j * 21 + i) * 4 + 3] = 0;
          return p;
        }),
        round(L.w * 0.74),
        round(L.sky * 0.2)
      );
      x.globalAlpha = 1;
    }
    if (u <= 0 || u >= 1) return;
    const sx = round(L.w * (0.05 + 0.78 * u)),
      sy = round(L.sky + 4 - sin(PI * u) * L.sky * (late ? 0.6 : 0.88)),
      low = abs(u - 0.5) > 0.37;
    x.drawImage(
      W.spr('bhalo' + low, () => {
        const p = new Px(97, 97);
        for (let j = 0; j < 97; j++)
          for (let i = 0; i < 97; i++) {
            const d = 1 - hypot(i - 48, j - 48) / 48;
            if (d > 0) {
              const a = floor(d * 5 + dot(i, j) * 0.9) / 5;
              if (a > 0) p.set(i, j, low ? '#ffbf6e' : '#fff6d0', a * a * (low ? 0.75 : 0.5));
            }
          }
        return p;
      }),
      sx - 48,
      sy - 48
    );
    x.drawImage(
      W.spr('bsun' + low, () => {
        const p = new Px(21, 21);
        p.oval(10, 10, 9.4, 9.4, low ? '#ff9c4a' : '#ffe48c');
        p.oval(10, 10, 7.4, 7.4, low ? '#ffbe62' : '#fff6cb');
        return p;
      }),
      sx - 10,
      sy - 10
    );
  };

  /* ---------- a long way off ---------- */
  const LAND = {
      spring: {
        moor: ['#8b96ae', '#7d8aa5'],
        field: ['#93c96a', '#83bd60', '#a7d175', '#78b258', '#9dcc6c', '#ecdc62'],
        edge: '#4f8a4b',
        tree: ['#3f7f48', '#5f9f52', '#8cc264']
      },
      summer: {
        moor: ['#8f92b0', '#8187a6'],
        field: ['#86b95d', '#79ad56', '#9cc364', '#6ea351', '#cbca78', '#92bd60'],
        edge: '#3f7a48',
        tree: ['#2f6b47', '#45864f', '#6aa857']
      },
      autumn: {
        moor: ['#9d8fa3', '#8d8198'],
        field: ['#b5af60', '#a39d52', '#c5b56e', '#96934c', '#bba765', '#a8a256'],
        edge: '#7a6a3c',
        tree: ['#8a4a2c', '#b86a32', '#dd9a48']
      },
      winter: {
        moor: ['#c9d5e3', '#b9c8d9'],
        field: ['#e9f0f6', '#dfe8f0', '#f1f5f9', '#d6e1eb', '#e4ecf3', '#edf2f7'],
        edge: '#93a3b6',
        tree: ['#7f91a5', '#a9b8c7', '#dbe5ed']
      }
    },
    /* a hill's outline: long and easy, with a smaller bump or two on it */
    ridge = (y, a, l, s) => i => round(y + sin(i / l + s) * a + sin(i / (l * 0.41) + s * 2.7) * a * 0.36);
  const moor = (p, L, top, foot, [a, b], lean, hz) => {
    const c = [mix(a, '#ffffff', 0.1), a, b, mix(a, hz, 0.45)];
    for (let i = 0; i < L.w; i++) {
      const y0 = top(i);
      for (let y = y0; y < foot; y++) {
        /* one side of every slope's in the light */
        const u = i - (y - y0) * lean,
          s = (top(round(u) + 9) - top(round(u) - 9)) / 9 + (dot(i, y) - 0.5) * 0.16;
        p.set(
          i,
          y,
          y === y0 ? c[0] : (y - y0) / 30 > 0.55 + dot(i, y) * 0.6 ? c[3] : c[s > 0.13 ? 2 : s < -0.13 ? 0 : 1]
        );
      }
    }
  };
  /* three rows of fields, each one its own green, with hedges in between, or walls when it's snowed */
  const fields = (p, L, top, foot, c, hz, s) => {
    const F = c.field.map(v => mix(v, hz, 0.3)),
      E = mix(c.edge, hz, 0.36),
      T = c.tree.map(v => mix(v, hz, 0.32)),
      rows = [0, 0.27, 0.58, 1.2],
      line = (r, i) =>
        r === 3 ? foot : round(top(i) + (foot - top(i)) * rows[r] + (r ? sin(i / (58 + r * 20) + s + r * 2) * 2.4 : 0)),
      trees = [];
    for (let r = 0; r < 3; r++) {
      const lean = (rnd(r, 9, s) - 0.5) * 3.4,
        cuts = [];
      for (let q = -rnd(r, 8, s) * 70; q < L.w + 90; q += (58 + rnd(cuts.length, r, s) * 62) * (0.8 + r * 0.3))
        cuts.push(q);
      const which = q => {
        let n = 0;
        while (n < cuts.length - 1 && cuts[n + 1] < q) n++;
        return n;
      };
      for (let i = 0; i < L.w; i++) {
        const y0 = line(r, i),
          y1 = line(r + 1, i);
        for (let y = y0; y < y1; y++) {
          const at = i - lean * (y - y0),
            n = which(at),
            edge = at - cuts[n] < 1.1 && cuts[n] > 4,
            k = floor(rnd(n, r, s + 3) * F.length);
          p.set(i, y, edge || (y === y0 && r) ? E : F[k]);
        }
        if (r && rnd(i, r, s + 5) > 0.86) trees.push([i, y0, 1.6 + rnd(i, r, s + 6) * (1 + r * 0.7)]);
      }
    }
    for (const [x, y, q] of trees) {
      p.oval(x, y - q * 0.5, q, q, T[0]);
      p.oval(x - 0.4, y - q * 0.8, q * 0.75, q * 0.7, T[1]);
      if (q > 2) p.set(x - 1, y - q * 1.2, T[2]);
    }
    /* a wood on the skyline */
    const wx = L.w * (0.2 + rnd(1, 7, s) * 0.12);
    for (let i = 0; i < 26; i++) {
      const x = wx + rnd(i, 1, s + 7) * L.w * 0.13,
        q = 2.6 + rnd(i, 2, s + 7) * 2,
        y = top(round(x)) + 1;
      p.oval(x, y - q * 0.4, q, q, T[0]);
      p.oval(x - 0.6, y - q * 0.8, q * 0.7, q * 0.6, T[1]);
    }
  };
  /* somebody else's village, and the light in its windows */
  const village = (p, L, x0, y0, hz, white) => {
    const wall = ['#d8c8a8', '#cbb898', '#e2d4b8'].map(v => mix(v, hz, 0.2)),
      roof = white ? ['#dbe5ee', '#c6d3e0'] : ['#8a6258', '#6b7086'].map(v => mix(v, hz, 0.2)),
      dark = mix('#4a4f68', hz, 0.1),
      house = (x, y, w, h, r) => {
        p.rect(x, y - h, w, h, wall[r % 3]);
        p.rect(x - 1, y - h - 2, w + 2, 2, roof[r % 2]);
        p.rect(x, y - h - 3, w, 1, roof[r % 2]);
        for (let i = 1; i < w - 1; i += 3) {
          p.rect(x + i, y - h + 1, 1, 2, dark);
          B.lit.push([x + i, y - h + 1, 1, 2]);
        }
      };
    /* the church first, because it's at the back */
    p.rect(x0 + 24, y0 - 13, 5, 11, wall[1]);
    p.rect(x0 + 24, y0 - 14, 5, 1, dark);
    p.set(x0 + 26, y0 - 10, dark);
    house(x0 + 29, y0 - 2, 10, 5, 1);
    house(x0, y0, 7, 4, 0);
    house(x0 + 9, y0 + 1, 8, 5, 2);
    house(x0 + 19, y0 + 2, 7, 4, 1);
    house(x0 + 33, y0 + 3, 9, 5, 3);
    house(x0 + 45, y0 + 1, 7, 4, 4);
  };
  /* L.vx: where the village is, if you're not sat on the bench */
  const land = (L, se, k, s) => {
    const p = new Px(L.w, L.foot + 6),
      hz = X.SKY[k][2],
      c = LAND[se],
      u = L.u,
      foot = L.foot + 6,
      a = ridge(L.sky - 11 * u, 7 * u, 74 * u, s + 2),
      b = ridge(L.sky - 3 * u, 4 * u, 55 * u, s + 5),
      f = ridge(L.sky + 7 * u, 5 * u, 92 * u, s + 1);
    B.lit = [];
    moor(
      p,
      L,
      a,
      foot,
      c.moor.map(v => mix(v, hz, 0.5)),
      2.6,
      hz
    );
    moor(
      p,
      L,
      b,
      foot,
      c.moor.map(v => mix(mix(v, c.field[1], 0.3), hz, 0.32)),
      2,
      hz
    );
    fields(p, L, f, foot, c, hz, s);
    const vx = L.vx ?? round(L.w * 0.6);
    village(p, L, vx, f(vx + round(L.w * 0.04)) + round(12 * u), hz, se === 'winter');
    if (B.at !== 'bench3' || L.vx) {
      B.flock = Array.from({ length: 7 }, (_, i) => {
        const x = round(L.w * (0.77 + rnd(i, 1, 61) * 0.18));
        return [x, f(x) + round((4 + rnd(i, 2, 61) * 5) * u), i % 2];
      });
      return p;
    }
    /* next door's field, with next door's sheep in it */
    const e = ridge(L.sky + 31 * u, 3 * u, 88 * u, 4),
      G = [mix(c.field[2], hz, 0.16), mix(c.field[0], hz, 0.12), mix(c.field[1], hz, 0.1)];
    for (let i = 0; i < L.w; i++) {
      const y0 = e(i);
      for (let y = y0; y < foot; y++) {
        const v = ((y - y0) / (foot - y0)) * 2.4 + sin(i / 44 + y / 9) * 0.35,
          n = max(0, min(2, floor(v + dot(i, y) * 0.6 - 0.2)));
        p.set(i, y, G[n]);
      }
      p.rect(i, y0 - 1 - (rnd(i >> 2, 3, 5) > 0.6 ? 1 : 0), 1, 3, mix(c.tree[1], hz, 0.22));
    }
    for (let i = 0; i < 9; i++) {
      const x = rnd(i, 4, 71) * L.w,
        q = 3 + rnd(i, 5, 71) * 2.4;
      p.oval(x, e(round(x)) - q * 0.5, q * 1.1, q, mix(c.tree[0], hz, 0.22));
      p.oval(x - 0.7, e(round(x)) - q * 0.9, q * 0.8, q * 0.7, mix(c.tree[1], hz, 0.2));
    }
    B.flock = Array.from({ length: 6 }, (_, i) => {
      const x = round(L.w * (0.2 + i * 0.115 + rnd(i, 1, 62) * 0.06));
      return [x, e(x) + round((10 + rnd(i, 2, 62) * 9) * u), i % 2, 1];
    });
    return p;
  };
  const far = (...a) => land(...a).canvas();

  /* ---------- the yard ---------- */
  /* the yard's own drawings have a black line round them. From here they're further off, so the line goes soft and they take some of the sky's colour */
  const INK = rgb(LL.INK).join(),
    soften = (p, hz, k = 0.07) => {
      const q = new Px(p.w, p.h),
        d = p.d,
        z = rgb(hz),
        ink = i => `${d[i]},${d[i + 1]},${d[i + 2]}` === INK;
      for (let y = 0; y < p.h; y++)
        for (let x = 0; x < p.w; x++) {
          const i = (y * p.w + x) * 4;
          if (!d[i + 3]) continue;
          let c = [d[i], d[i + 1], d[i + 2]];
          if (ink(i)) {
            let n = 0;
            const m = [0, 0, 0];
            for (let b = -2; b <= 2; b++)
              for (let a = -2; a <= 2; a++) {
                const X1 = x + a,
                  Y1 = y + b;
                if (X1 < 0 || Y1 < 0 || X1 >= p.w || Y1 >= p.h) continue;
                const o = (Y1 * p.w + X1) * 4;
                if (!d[o + 3] || ink(o)) continue;
                const f = abs(a) + abs(b) < 2 ? 3 : 1;
                n += f;
                for (let e = 0; e < 3; e++) m[e] += d[o + e] * f;
              }
            c = n ? m.map((v, e) => (v / n) * 0.62 + [10, 8, 20][e]) : [70, 62, 88];
          }
          q.set(x, y, hex(c.map((v, e) => v + (z[e] - v) * k)));
        }
      return q;
    };
  const HEDGE = {
    spring: ['#2f6844', '#43864d', '#5fa455', '#88c561', '#b4df80'],
    summer: ['#26573f', '#36724a', '#4d8f51', '#72ad57', '#9dc968'],
    autumn: ['#5e3a2c', '#8a5230', '#b47838', '#d59f4b', '#ecc873'],
    winter: ['#71859b', '#9fb0c1', '#ccd8e2', '#ecf2f6', '#ffffff']
  };
  /* one long hedge, tidy on top. gap: where the gate is, if there's one */
  const hedge = (p, L, y, H, se, hz, s, gap) => {
    const R = HEDGE[se].map(v => mix(v, hz, 0.1)),
      out = i => gap && i > gap[0] && i < gap[1],
      top = i => y - H + sin(i / 41 + s) * 1.8 + sin(i / 15 + s * 2) * 0.8;
    for (let i = 0; i < L.w; i++) {
      if (out(i)) continue;
      p.rect(i, round(top(i) + H * 0.3), 1, round(y - top(i) - H * 0.3) - 2, R[1]);
      /* the shade it throws on the grass */
      for (let j = 0; j < 9; j++) if ((9 - j) / 9 > dot(i, y + j)) p.set(i, y + j, '#1b2a4a', 0.2);
    }
    for (const [n, at, r0, bias] of [
      [0, 0.3, 0.3, 0.02],
      [1, 0.58, 0.29, -0.2],
      [2, 0.84, 0.24, -0.42]
    ])
      for (let i = 0, x = -4; x < L.w + 8; i++) {
        const r = H * (r0 + rnd(i, n, s) * 0.1);
        if (!out(x - r) && !out(x + r))
          p.soft([[x, top(x) + H * at + (rnd(i, n + 4, s) - 0.5) * 2, r * 1.3, r]], R, {
            k: 1,
            depth: r * 0.9,
            fur: 0.7,
            bias
          });
        x += r * 1.5;
      }
    if (se !== 'spring' && se !== 'summer') return;
    /* may blossom in spring, dog roses after */
    for (let i = 0; i < L.w / 34; i++) {
      const x = (i + rnd(i, 1, s + 3) * 0.7) * 34,
        c = se === 'spring' ? ['#ffffff', '#fbeaf0'] : ['#f7b7c8', '#ffe3ea'];
      if (out(x - 8) || out(x + 8)) continue;
      const Y = top(x) + H * (0.24 + rnd(i, 2, s + 3) * 0.4);
      for (let j = 0; j < (se === 'spring' ? 9 : 4); j++)
        p.rect(x + rnd(i, j, s + 4) * 13 - 6, Y + rnd(i, j, s + 5) * 6 - 3, 2, se === 'spring' ? 1 : 2, c[j % 2]);
    }
  };
  /* the lawn: a few broad greens, lighter the further off it is */
  const lawn = (p, L, se, hz, s) => {
    const g = LL.SEASON[se].g,
      H = L.h - L.foot,
      T = [
        mix(mix(g[2], g[3], 0.45), hz, 0.08),
        g[2],
        mix(g[1], g[2], 0.55),
        mix(g[1], g[2], 0.12),
        mix(g[0], g[1], 0.72)
      ],
      warm = Array.from({ length: 7 }, (_, i) => {
        const v = (i + 0.5) / 7;
        return [
          rnd(i, 1, s) * L.w,
          L.foot + (0.08 + 0.9 * v) * H,
          (90 + rnd(i, 2, s) * 80) * (0.6 + v),
          (5 + rnd(i, 4, s) * 4) * (0.5 + v * 2.4),
          i % 2 ? -1 : 1
        ];
      });
    for (let y = L.foot; y < L.h; y++)
      for (let x = 0; x < L.w; x++) {
        let t = ((y - L.foot) / H) ** 0.8 * 3.9;
        for (const [a, b, c, d, f] of warm) {
          const m = 1 - hypot((x - a) / c, (y - b) / d);
          if (m > 0) t += f * m * 0.9;
        }
        t = max(0, min(3.999, t));
        const i = floor(t),
          f = (t - i - 0.3) / 0.4;
        p.set(x, y, T[i + (f > dot(x, y) ? 1 : 0)]);
      }
    /* blades of grass, longer the nearer they are */
    for (let i = 0; i < L.w / 5; i++) {
      const v = rnd(i, 6, s) ** 0.7,
        x = rnd(i, 5, s) * L.w,
        y = L.foot + 8 + v * (H - 8),
        n = 1 + v * 4.6,
        c = [T[4], g[3], T[1]];
      for (const [a, k, e] of [
        [-2, 0.7, 0],
        [0, 1, 1],
        [2, 0.8, 2]
      ])
        p.line(x + a * v, y, x + a * v * 1.6, y - n * k, c[(i + e) % 3], 0.9);
    }
  };
  const EARTH = {
    spring: ['#a98357', '#c8a273', '#dcbb8c'],
    summer: ['#ad875a', '#cda878', '#e2c394'],
    autumn: ['#94714c', '#b38f62', '#c9a878'],
    winter: ['#b9c0cc', '#d3dae3', '#e6ebf0']
  };
  /* a path going away from you. l: [x, y, how wide], nearest first */
  const path = (p, l, se) => {
    const c = EARTH[se];
    for (let n = 0; n < l.length - 1; n++) {
      const [a, b, w0] = l[n],
        [d, e, w1] = l[n + 1];
      for (let y = round(e); y <= round(b); y++) {
        const t = (b - y) / max(1, b - e),
          cx = a + (d - a) * (t * t * (3 - 2 * t)),
          w = (w0 + (w1 - w0) * t) / 2,
          /* stones look bigger and flatter the closer they are */
          z = max(1, round(w / 9)),
          o = sin(y * 0.9) * w * 0.03;
        for (let x = floor(cx - w + o); x <= cx + w + o; x++) {
          const m = (x - cx - o) / w,
            s = rnd(floor(x / (z * 2 + 1)), floor(y / z), 14);
          p.set(
            x,
            y,
            m < -0.84 || m > 0.93
              ? c[0]
              : s > 0.955
                ? c[2]
                : s < 0.035
                  ? c[0]
                  : m > -0.5 && m < 0.35 && dot(x, y) < 0.3
                    ? c[2]
                    : c[1]
          );
        }
      }
    }
  };
  const shade = (p, x, y, a, b, k = 0.24) => {
    for (let j = -b; j <= b; j++)
      for (let i = -a; i <= a; i++) {
        const m = 1 - hypot(i / a, j / b);
        if (m > 0 && (m > 0.3 || m * 3.3 > dot(x + i, y + j))) p.set(round(x + i), round(y + j), '#1b2a4a', k);
      }
  };
  const gate = () => {
    const p = new Px(48, 30),
      w = ['#5d4030', '#8a6142', '#b18358', '#cda273'];
    for (const x of [0, 43]) {
      p.rect(x, 3, 5, 26, w[1]);
      p.rect(x, 3, 2, 26, w[2]);
      p.rect(x + 4, 4, 1, 25, w[0]);
      p.rect(x, 2, 5, 2, w[3]);
    }
    for (let i = 0; i < 5; i++) {
      p.rect(5, 6 + i * 4.6, 38, 2, w[2]);
      p.rect(5, 6 + i * 4.6, 38, 1, w[3]);
    }
    p.rect(8, 6, 2, 20, w[1]);
    p.rect(38, 6, 2, 20, w[1]);
    p.line(10, 25, 37, 7, w[1]);
    p.line(10, 24, 37, 6, w[2]);
    return p;
  };
  const BLOOM = {
    spring: ['#ffd84a', '#ff9dbb', '#fff6df', '#b79be0'],
    summer: ['#ee5a44', '#ffd23c', '#8fa8ee', '#ff9dbb'],
    autumn: ['#cf6a2e', '#f0b429', '#b0587f', '#f8cc63'],
    winter: ['#ffffff', '#ffffff', '#dfe9f2', '#ffffff']
  };
  /* a flower bed from the side: a low heap of green, with each kind of flower keeping to itself */
  const bed = (p, x, y, w, se, hz, s) => {
    const R = (se === 'autumn' ? HEDGE.summer : HEDGE[se]).map(v => mix(v, hz, 0.05)),
      n = max(3, round(w / 11)),
      up = i => 5 + sin((PI * (i + 0.5)) / n) * 6;
    shade(p, x + w / 2, y + 1, round(w * 0.54), 4);
    p.rect(x + 1, y - 5, w - 1, 6, R[0]);
    for (let i = 0; i < w / 4.6; i++)
      p.soft([[x + 3 + i * 4.6, y - 3 - sin((PI * i) / (w / 4.6)) * 5 - rnd(i, 1, s) * 2, 5, 5]], R, {
        depth: 4,
        bias: -0.2,
        k: 1
      });
    for (let i = 0; i < n; i++) {
      const cx = x + (w * (i + 0.5)) / n,
        c = BLOOM[se][(i + s) % 4],
        d = mix(c, '#5a2a4a', 0.3);
      for (let j = 0; j < 5; j++) {
        const a = round(cx + [-3, 1, 4, -1, 2][j]),
          b = round(y - up(i) + [-1, -4, 0, 3, 5][j] - rnd(i, j, s) * 1.6);
        p.rect(a - 1, b - 1, 3, 3, c);
        p.rect(a - 1, b + 1, 3, 1, d);
        p.set(a, b, se === 'winter' ? '#cfdcea' : '#fff2a0');
      }
    }
    for (let i = 0; i < w / 6; i++) {
      p.oval(x + 3 + i * 6, y + 1, 3.4, 2.1, i % 2 ? '#a7a19d' : '#8e8a90');
      p.rect(x + 1 + i * 6, y - 1, 3, 1, i % 2 ? '#c9c3bb' : '#b0aaa8');
    }
  };
  /* a few flowers in the grass, close enough to see. l: [across, down, how many] */
  const daisies = (p, L, se, l) => {
    if (se === 'winter') return;
    const c = { spring: ['#ffe25e', '#fff6d8'], summer: ['#ffffff', '#fbf3f6'], autumn: ['#f8cc63', '#e8a13f'] }[se],
      g = LL.SEASON[se].g;
    for (const [n, [a, b, m]] of l.entries())
      for (let i = 0; i < m; i++) {
        const x = round(a * L.w + (rnd(i, n, 21) - 0.5) * 44),
          y = round(b * L.h + (rnd(i, n, 22) - 0.5) * 16);
        p.line(x, y + 1, x, y + 4, g[0]);
        p.rect(x - 1, y - 1, 3, 3, c[i % 2]);
        p.set(x - 1, y - 1, g[1]);
        p.set(x, y, se === 'spring' ? '#e8a13f' : '#f0b429');
      }
  };
  /* a roof or two over the hedge, a field away */
  const ROOFS = {
    workshop: [['#4b5468', '#69738a'], '#5c7d6b'],
    cottage: [['#3f6b58', '#5c8f78'], '#d5dee3'],
    tea: [['#7a4a68', '#a06a8c'], '#dcb0b3'],
    winter: [['#9fd0d3', '#dff2f2'], '#8ec6c9']
  };
  const roof = (p, x, y, k, se, hz) => {
    const [[a, b], c] = ROOFS[k].map(v => (Array.isArray(v) ? v.map(q => mix(q, hz, 0.18)) : mix(v, hz, 0.18))),
      snow = se === 'winter';
    p.rect(x + 3, y - 10, 34, 12, c);
    p.rect(x + 3, y - 10, 34, 2, mix(c, '#2a2a44', 0.25));
    for (let j = 0; j < 11; j++)
      p.rect(x + (10 - j) * 0.6, y - 21 + j, 40 - (10 - j) * 1.2, 1, snow && j < 8 ? '#eef3f8' : j < 1 ? b : a);
    if (k !== 'winter') {
      p.rect(x + 28, y - 26, 5, 8, mix('#8a6a5e', hz, 0.18));
      p.rect(x + 27, y - 27, 7, 2, snow ? '#ffffff' : mix('#a98474', hz, 0.18));
    }
    for (const q of [9, 25]) {
      p.rect(x + q, y - 7, 6, 5, '#ffd98a');
      B.lit.push([x + q, y - 7, 6, 5, 1]);
    }
  };
  /* the window by the shed door looks the same way as the bench, so it's got the same hills and the same hedge: windowyard.js */
  B.art = { land, mix, dot, HEDGE, EARTH, BLOOM };
  /* put one of the yard's drawings in the picture, and remember its windows for after dark */
  const place = (p, o, x, y, hz, k) => {
    const q = soften(o, hz, k),
      X0 = round(x - o.w / 2),
      Y0 = round(y - o.h + 2);
    p.blit(q, X0, Y0);
    B.pools.push([round(x), round(y) + 5]);
    for (let j = 0; j < o.h; j++)
      for (let i = 0; i < o.w; i++) {
        const n = (j * o.w + i) * 4;
        if (o.d[n + 3] && o.d[n] === 255 && o.d[n + 1] === 217 && o.d[n + 2] === 138)
          B.glass.set(X0 + i, Y0 + j, '#ffd98a');
      }
    return [X0, Y0];
  };
  const tree = (p, x, y, r, i, se, hz, k = 0.09) => {
    shade(p, x, y - 1, round(r * 1.05), 5);
    const t = soften(LL.tree(se, i, r), hz, k);
    p.blit(t, round(x - t.w / 2), round(y - t.h + 3));
  };
  /* from the first bench you see the rescue. Everything's got its own place, with grass in between.
     You're looking down the yard, so what's on the right on the map is on your left: the garden's to your left, and the hut's to your right */
  const yard = (p, L, se, hz) => {
    const g = W.g,
      b = LL.Grow.built(g.own, g.specs),
      open = LL.Land.near(g, 'field'),
      { w, h, foot } = L,
      H = round(25 * L.u),
      s = max(0, min(1, (w - 500) / 86)),
      hut = 36 + 24 * s,
      gx = round(hut + 41 + 30 + 14 * s),
      spec = gx + 27 + 50 + 8 * s,
      /* measured from the right */
      X = x => w - x;
    /* the orchard, over the hedge */
    if (S.hasLand(g, 'orchard'))
      for (let r = 0; r < 2; r++)
        for (let i = 0; i < 6; i++) {
          const t = LL.tree(se, 2 + ((i + r) % 5), 9 + r),
            c = se === 'spring' ? ['#ffdbe0', '#ffffff'] : se === 'winter' ? null : ['#ee4630', '#ffd400'];
          if (c)
            for (let k = 0; k < 7; k++)
              t.rect(t.w * (0.25 + rnd(k, i, 1) * 0.5), t.h * (0.14 + rnd(k, i, 2) * 0.34), 1, 1, c[k % 2]);
          p.blit(soften(t, hz, 0.24 - r * 0.06), round(w * (0.6 + i * 0.072 + r * 0.03)), foot - H - 14 + r * 7);
        }
    ['cottage', 'workshop', 'winter', 'tea']
      .filter(k => g.own[k])
      .slice(0, 2)
      .forEach((k, i, l) => roof(p, round(X(spec + 98 + (l.length - 1 - i) * 50)), foot - H + 6, k, se, hz));
    lawn(p, L, se, hz, 4);
    if (open) {
      const c = LL.SEASON[se].g;
      for (let y = foot - 18; y < foot; y++) p.rect(X(gx) - 22, y, 44, 1, mix(mix(c[2], c[3], 0.5), hz, 0.14));
      path(
        p,
        [
          [X(gx), foot, 13],
          [X(gx + 4), foot - 18, 5]
        ],
        se
      );
    }
    hedge(p, L, foot, H, se, hz, 3, open && [X(gx) - 21, X(gx) + 21]);
    if (open) {
      path(
        p,
        [
          [w * 0.61, h + 8, 62],
          [w * 0.675, foot + (h - foot) * 0.4, 28],
          [X(gx), foot - 1, 12]
        ],
        se
      );
      p.blit(gate(), X(gx) - 24, foot - 26);
    }
    if (!b.hut) tree(p, X(w * 0.1), foot + 9, 28, 5, se, hz);
    if (!b.garden) tree(p, X(w * 0.86), foot + 11, 29, 1, se, hz);
    if (b.hut) {
      shade(p, X(hut), foot + 16, 46, 6);
      place(p, LL.Grow.hut(se), X(hut), foot + 16, hz);
    }
    if (b.spec) {
      shade(p, X(spec), foot + 18, 56, 6);
      place(p, LL.Grow[b.spec](se), X(spec), foot + 18, hz);
    }
    if (b.garden) {
      const x = 98 + 16 * s,
        y = foot + 32;
      bed(p, round(x - 94), y - 4, 58, se, hz, 1);
      bed(p, round(x + 36), y - 4, 58, se, hz, 2);
      shade(p, x, y, 30, 3);
      p.blit(soften(LL.Grow.arch(se), hz, 0.03), round(x - 32), y - 63);
    }
    /* the washing's out, unless it's wet, or there isn't room for it */
    if (se !== 'winter' && S.weather(g).k !== 'rain' && !(b.spec && b.garden)) {
      const x = X(b.spec ? spec + 108 : w * 0.27);
      shade(p, x, foot + 30, 36, 3, 0.18);
      p.blit(soften(LL.washing(), hz, 0.05), round(x - 37), foot + 30 - 37);
    }
    daisies(p, L, se, [
      [0.3, 0.72, 9],
      [0.21, 0.86, 7],
      [0.38, 0.9, 6],
      [0.955, 0.78, 6],
      [0.7, 0.93, 4]
    ]);
  };
  /* clumps of leaf, for the bough over your head */
  const leafy = (p, cx, cy, r, ramp, s) => {
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < r * 4.6; i++) {
        const a = rnd(i, k, s) * 6.283,
          d = Math.sqrt(rnd(i, k + 9, s)) * r * (1 - k * 0.16),
          x = cx + cos(a) * d - k * r * 0.12,
          y = cy + sin(a) * d * 0.8 - k * r * 0.18;
        p.soft([[x, y, 4.2 - k * 0.5, 3.4 - k * 0.5]], ramp, {
          depth: 3,
          bias: -0.34 + k * 0.2 - ((y - cy) / r) * 0.22
        });
      }
  };
  /* the apple tree you're under, reaching in from the corner */
  const bough = se =>
    W.spr('bbough' + se, () => {
      const p = new Px(214, 84),
        ramp = LL.SEASON[se].leaf,
        bark = ['#3d2a26', '#5a3d30', '#7b5540', '#9b7052', '#bd9269'],
        limb = (x0, y0, x1, y1, a, b, bend) => {
          const n = round(hypot(x1 - x0, y1 - y0) / 2);
          for (let i = 0; i <= n; i++) {
            const t = i / n,
              r = a + (b - a) * t;
            p.oval(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sin(t * PI) * bend, r, r, bark[1]);
            p.oval(
              x0 + (x1 - x0) * t - 0.4,
              y0 + (y1 - y0) * t + sin(t * PI) * bend - r * 0.35,
              r * 0.7,
              r * 0.5,
              bark[3]
            );
          }
        };
      limb(214, 4, 40, 30, 5.4, 1.6, 7);
      limb(150, 16, 96, 58, 3, 1.2, 5);
      limb(182, 9, 172, 54, 2.6, 1, -4);
      limb(96, 27, 62, 10, 2, 1, -3);
      const at = [
        [204, 14, 20],
        [186, 30, 15],
        [170, 44, 13],
        [168, 14, 17],
        [148, 27, 14],
        [132, 12, 13],
        [128, 38, 12],
        [112, 50, 11],
        [96, 58, 9],
        [110, 20, 13],
        [90, 30, 12],
        [74, 16, 11],
        [64, 34, 10],
        [48, 24, 11],
        [36, 34, 8],
        [22, 34, 6]
      ];
      if (se === 'winter') {
        /* bare, with snow along the top */
        for (let x = 0; x < p.w; x++)
          for (let y = 0; y < p.h; y++)
            if (p.on(x, y)) {
              if (y > 2 && dot(x, 0) < 0.86) p.rect(x, y - 2, 1, 2, '#f4f8fb');
              break;
            }
        for (let i = 0; i < 26; i++) {
          const [a, b, r] = at[i % at.length],
            x = a + (rnd(i, 1, 6) - 0.5) * r * 2,
            y = b + (rnd(i, 2, 6) - 0.5) * r;
          p.line(x, y, x - 5, y + 7, bark[2]);
        }
        return p;
      }
      for (const [i, [a, b, r]] of at.entries()) leafy(p, a, b, r, ramp, 60 + i);
      const fruit =
        se === 'spring' ? ['#ffffff', '#ffe6ec'] : se === 'summer' ? ['#a9c85a', '#c7d46a'] : ['#d8402f', '#ee6a4a'];
      for (let i = 0; i < (se === 'spring' ? 60 : 15); i++) {
        const [a, b, r] = at[(i * 5) % at.length],
          x = round(a + (rnd(i, 3, 6) - 0.5) * r * 1.7),
          y = round(b + (rnd(i, 4, 6) - 0.2) * r * 0.9);
        if (se === 'spring') {
          p.rect(x, y, 2, 2, fruit[i % 2]);
          continue;
        }
        p.oval(x + 0.5, y + 0.5, 3.4, 3.4, mix(fruit[0], '#4a1a2a', 0.3));
        p.oval(x, y, 2.8, 2.8, fruit[0]);
        p.rect(x - 2, y - 2, 2, 1, fruit[1]);
      }
      return p;
    });
  /* long grass, with whatever's in flower */
  const tall = (p, L, se, x0, x1, s) => {
    const g = LL.SEASON[se].g,
      c = {
        spring: ['#ffe25e', '#fff6d8', '#e9b7d8'],
        summer: ['#ee4f3a', '#ffffff', '#ee4f3a'],
        autumn: ['#d6b06a', '#b98a4a', '#d6b06a'],
        winter: ['#ffffff', '#eef4f8', '#ffffff']
      }[se];
    for (let i = 0; i < (x1 - x0) / 1.7; i++) {
      const x = x0 + rnd(i, 1, s) * (x1 - x0),
        k = sin(((x - x0) / (x1 - x0)) * PI) ** 0.5,
        y = L.h + 2,
        n = (12 + rnd(i, 2, s) * 20) * k * L.u,
        lean = (rnd(i, 3, s) - 0.5) * 9;
      p.line(x, y, x + lean, y - n, i % 3 ? mix(g[0], g[1], 0.3 + rnd(i, 4, s) * 0.5) : g[2]);
      if (i % 6) continue;
      const X0 = round(x + lean),
        Y0 = round(y - n),
        f = c[((i / 6) % 3) | 0];
      p.rect(X0 - 1, Y0 - 2, 4, 3, f);
      p.rect(X0, Y0 - 3, 2, 5, f);
      if (se !== 'winter') p.rect(X0, Y0 - 1, 2, 1, se === 'summer' && f !== '#ffffff' ? '#5a2030' : '#f0b429');
    }
  };
  /* from the one in the orchard you see what's past the last hedge */
  const orchard = (p, L, se, hz) => {
    const { w, foot, u } = L,
      y = foot + round(8 * u);
    lawn(p, { ...L, foot: y - 2 }, se, hz, 9);
    hedge(p, L, y, round(17 * u), se, hz, 8);
    const t = LL.Land.apple(se, 1);
    shade(p, w * 0.13, y + 21, 26, 4);
    p.blit(soften(t, hz, 0.06), round(w * 0.13 - t.w / 2), y + 24 - t.h);
    if (se === 'autumn')
      for (let i = 0; i < 9; i++) {
        /* windfalls */
        const a = round(w * (0.7 + rnd(i, 1, 41) * 0.2)),
          b = round(y + (30 + rnd(i, 2, 41) * 46) * u);
        p.oval(a, b + 1, 2.6, 2.2, '#8f2f2a');
        p.oval(a, b, 2.4, 2, '#d8402f');
        p.set(a - 1, b - 1, '#f59a7a');
      }
    daisies(p, L, se, [
      [0.32, 0.72, 8],
      [0.64, 0.78, 7],
      [0.42, 0.88, 5]
    ]);
    tall(p, L, se, -14, w * 0.1, 3);
    tall(p, L, se, w * 0.62, w * 0.86, 4);
  };
  /* out in the lane, where the post box is */
  const LANE = ['#6f6b78', '#827e8a', '#94909b', '#a5a2ac'];
  const lane = (p, L, se, hz) => {
    const { w, h, foot, u } = L,
      white = se === 'winter',
      c = LANE.map(v => mix(white ? mix(v, '#e4ebf2', 0.55) : v, hz, 0.06)),
      top = x => foot + round(56 * u + sin(x / 90) * 2 + sin(x / 23) * 0.8);
    lawn(p, L, se, hz, 12);
    hedge(p, L, foot + round(9 * u), round(30 * u), se, hz, 4);
    for (let x = 0; x < w; x++) {
      const y0 = top(x);
      for (let y = y0; y < h; y++) {
        const v = 1.3 + ((y - y0) / (h - y0)) * 1.1 + (rnd(x >> 2, y >> 1, 14) - 0.5) * 0.7;
        p.set(x, y, c[max(0, min(3, floor(v + dot(x, y) * 0.5)))]);
      }
      /* the grass hangs over the edge of it */
      const g = LL.SEASON[se].g,
        n = 1 + floor(rnd(x, 1, 15) * 3.4);
      p.rect(x, y0 - 1, 1, n, mix(g[1], g[0], 0.3));
      p.rect(x, y0 + n - 1, 1, 2, c[0]);
    }
    daisies(p, L, se, [
      [0.14, 0.68, 7],
      [0.84, 0.66, 8],
      [0.3, 0.71, 5]
    ]);
  };
  const near = (L, se, k) => {
    const p = new Px(L.w, L.h);
    B.glass = new Px(L.w, L.h);
    B.pools = [];
    (B.at === 'lane' ? lane : B.at === 'bench3' ? orchard : yard)(p, L, se, X.SKY[k][2]);
    /* the windows a long way off as well, where there's nothing in front of them */
    for (const [x, y, w, h, own] of B.lit) if (own || !p.on(x, y)) B.glass.rect(x, y, w, h, '#ffd98a');
    B.glass = B.glass.canvas();
    return p.canvas();
  };

  /* ---------- what flies past ---------- */
  const PAL = {
      k: '#2f2a3c',
      d: '#4a4458',
      g: '#8b94a3',
      l: '#bcc5cf',
      w: '#fbf8f0',
      o: '#e8a13f',
      b: '#6b5a4a',
      n: '#8d7862',
      c: '#e9dcc0',
      t: '#b98f5a'
    },
    rows = l => () => {
      const p = new Px(l[0].length, l.length);
      l.forEach((s, y) => [...s].forEach((c, x) => c !== '.' && p.set(x, y, PAL[c])));
      return p;
    };
  const DRAW = {
    /* a long way up, so only a shape */
    speck: [rows(['k...k', '.k.k.', '..k..']), rows(['.....', 'kkkkk', '..k..']), rows(['..k..', '.k.k.', 'k...k'])],
    crow: [
      rows([
        '....kk.........',
        '.....kkk.......',
        '......kkkk.....',
        'kk...kkkkkkkk..',
        '.kkkkkkkkkkkkkd',
        '....kkkkkkk....'
      ]),
      rows([
        '...............',
        '...............',
        'kk...kkkkkkkk..',
        '.kkkkkkkkkkkkkd',
        '...kkkkkkkk....',
        '...............'
      ]),
      rows([
        'kk...kkkkkkkk..',
        '.kkkkkkkkkkkkkd',
        '....kkkkkkk....',
        '.....kkkk......',
        '....kkk........',
        '...kk..........'
      ])
    ],
    gull: [
      rows(['k.............k', 'gl...........lg', '.lww.......wwl.', '...wwwwwwwww...', '.....lwwwl.....']),
      rows(['...............', 'kg...........gk', '.lwww.....wwwl.', '...wwwwwwwww...', '.....lwwwl.....']),
      rows(['...............', '....wwwwwww....', '.llwwwwwwwwwll.', 'gl...lwwwl...lg', 'k.............k'])
    ],
    swift: [
      rows(['k...........k', '.kk.......kk.', '..kkkk.kkkk..', '....kkkkk....', '.....k.k.....']),
      rows(['.............', 'kkk.......kkk', '..kkkkkkkkk..', '....kkkkk....', '.....k.k.....']),
      rows(['.............', '..kkkkkkkkk..', '.kk.kkkkk.kk.', 'k...kk.kk...k', '.............'])
    ],
    goose: [
      rows([
        '....bb.........',
        '.....bbb.......',
        '......bbbb.....',
        'nn.bbbbbbb.....',
        '.bbbbbbbbbkkkkk',
        '...cccccc....kw'
      ]),
      rows([
        '...............',
        '...............',
        'nn.bbbbbbb.....',
        '.bbbbbbbbbkkkkk',
        '...ccccbb....kw',
        '......bbb......'
      ]),
      rows([
        'nn.bbbbbbb.....',
        '.bbbbbbbbbkkkkk',
        '...cccbbb....kw',
        '.....bbb.......',
        '....bbb........',
        '...bb..........'
      ])
    ],
    buzzard: [
      rows([
        'n...............n',
        '.nnb.........bnn.',
        '..nnbbb...bbbnn..',
        '....nbbbbbbbn....',
        '......bbbbb......',
        '.......bbb.......',
        '......nnnnn......'
      ])
    ],
    owl: [
      rows([
        '......tt..............',
        '......tttt............',
        '.......ttttt..........',
        '........tttttcc.......',
        '.tttt..ttttttccccc....',
        'ttttttttttttcccccwww..',
        '..cccccccccccccccwkwk.',
        '.....ccccccccccc.www..'
      ]),
      rows([
        '......................',
        '......................',
        '......................',
        '.tttt..ttttttccccc....',
        'ttttttttttttcccccwww..',
        '..ccccctttttcccccwkwk.',
        '.....ctttttcccc..www..',
        '.......ttt............'
      ]),
      rows([
        '......................',
        '.tttt..ttttttccccc....',
        'ttttttttttttcccccwww..',
        '..ccccccccccccccwkwk..',
        '.....ccttttccccc.www..',
        '.......ttttt..........',
        '......tttt............',
        '......tt..............'
      ])
    ],
    bat: [
      rows(['k.........k', 'kk..k.k..kk', '.kkkkkkkkk.', '..kkkkkkk..', '....kkk....']),
      rows(['....k.k....', '..kkkkkkk..', '.kkkkkkkkk.', 'kk.kkkkk.kk', 'k....k....k'])
    ],
    tit: [() => LL.Wild.flying('up'), () => LL.Wild.flying('down')],
    fly: [() => LL.butterfly('#ff9dbb'), () => LL.butterfly('#ff9dbb')]
  };
  /* k: which. n: how many. v: how fast. y: how far down the sky, 1 is the hills. beat: wingbeats a second. low: in front of the hedge, not behind the roofs.
     se: seasons. when: day, dusk or night. wet: out in the rain as well. round: goes round in circles */
  const FLY = [
    { k: 'swift', n: [2, 4], v: 74, y: [0.2, 0.7], beat: 5, se: [0, 1], when: 'day dusk', dip: 11 },
    { k: 'goose', n: [5, 9], v: 24, y: [0.16, 0.36], beat: 2.6, se: [2, 3], when: 'day dusk', wet: 1, vee: 1 },
    { k: 'gull', n: [1, 3], v: 28, y: [0.2, 0.6], beat: 1.5, when: 'day dusk', wet: 1, dip: 4, lazy: 1 },
    { k: 'crow', n: [1, 2], v: 32, y: [0.25, 0.7], beat: 2.8, when: 'day', wet: 1 },
    { k: 'crow', n: [5, 9], v: 27, y: [0.15, 0.5], beat: 2.6, se: [2, 3, 0], when: 'dusk', wet: 1, loose: 1 },
    { k: 'speck', n: [6, 14], v: 13, y: [0.35, 0.75], beat: 3, when: 'day dusk', loose: 1 },
    { k: 'buzzard', n: [1, 1], v: 5, y: [0.35, 0.5], beat: 0, when: 'day', dry: 1, round: 1, rare: 0.4 },
    { k: 'tit', n: [1, 2], v: 58, y: [1.35, 1.7], beat: 8, when: 'day', bounce: 9, low: 1 },
    { k: 'tit', n: [2, 5], v: 52, y: [1.2, 1.5], beat: 8, se: [2, 3], when: 'day dusk', bounce: 8, loose: 1, low: 1 },
    { k: 'bat', n: [1, 3], v: 48, y: [0.4, 1.2], beat: 9, se: [0, 1, 2], when: 'dusk night', dip: 15, low: 1 },
    { k: 'owl', n: [1, 1], v: 22, y: [1.1, 1.35], beat: 1.5, when: 'night', rare: 0.45, dip: 4, low: 1 },
    { k: 'fly', n: [1, 2], v: 13, y: [1.7, 2.1], beat: 6, se: [0, 1], when: 'day', bounce: 7, dry: 1, low: 1 },
    { k: 'flock', n: [90, 90], v: 19, y: [0.4, 0.6], beat: 0, se: [2, 3], when: 'dusk', dry: 1, rare: 0.6 }
  ];
  let birds = [],
    next = 1,
    last = '',
    leaves = [],
    hop = null;
  const send = (L, n) => {
    const se = S.season(W.g.day),
      now = n.dark < 0.1 ? 'day' : n.dark < 0.36 ? 'dusk' : 'night',
      wet = n.k === 'rain' || n.k === 'snow',
      l = FLY.filter(
        f =>
          f.when.includes(now) &&
          (!f.se || f.se.includes(se)) &&
          (!wet || f.wet) &&
          f.k + f.n[1] !== last &&
          (!f.rare || random() < f.rare)
      );
    if (!l.length) return;
    const f = l[floor(random() * l.length)],
      d = random() < 0.5 ? 1 : -1,
      many = f.n[0] + floor(random() * (f.n[1] - f.n[0] + 1)),
      head = floor(many * 0.4);
    last = f.k + f.n[1];
    birds.push({
      f,
      d,
      t: 0,
      y: L.sky * (f.y[0] + random() * (f.y[1] - f.y[0])),
      up: f.round ? 0 : (random() - 0.5) * 4,
      x: f.round ? L.w * (0.3 + random() * 0.5) : d > 0 ? -24 : L.w + 24,
      l: Array.from({ length: many }, (_, i) => ({
        x: f.vee ? -abs(i - head) * 14 : f.loose ? -random() * many * 13 : -i * (16 + random() * 14),
        y: f.vee ? (i - head) * 5 : f.loose ? (random() - 0.5) * 30 : (random() - 0.5) * 18,
        p: random() * 6
      }))
    });
  };
  const flight = (x, L, dt, low) => {
    for (const b of birds) {
      const f = b.f;
      if ((f.low || 0) !== low) continue;
      b.t += dt;
      b.x += b.d * f.v * dt;
      if (f.k === 'flock') {
        /* starlings, before they go to bed: one shape that keeps changing its mind */
        x.fillStyle = PAL.k;
        const cx = b.x + sin(b.t * 0.7) * 30,
          cy = b.y + sin(b.t * 0.9) * 10;
        for (const q of b.l) {
          const a = q.p + b.t * 0.8,
            r = 10 + 20 * abs(sin(q.p * 7.1 + b.t * 0.31));
          x.fillRect(
            floor(cx + cos(a + sin(b.t + q.p)) * r * (1.7 + 0.7 * sin(b.t * 0.6))),
            floor(cy + sin(a * 1.3) * r * (0.55 + 0.25 * cos(b.t * 0.8))),
            1,
            1
          );
        }
        continue;
      }
      for (const q of b.l) {
        const l = DRAW[f.k],
          /* a gull hardly bothers */
          idle = f.lazy && (b.t + q.p) % 4 > 1.4,
          u = floor(b.t * f.beat * l.length + q.p * 3),
          /* up, level, down, level */
          i = l.length === 3 ? (idle ? 1 : [0, 1, 2, 1][u % 4]) : l.length === 1 ? 0 : floor(b.t * f.beat + q.p) % 2,
          X0 = b.x + q.x * b.d + (f.round ? cos(b.t * 0.55) * 34 : 0),
          Y0 =
            b.y +
            q.y +
            b.up * b.t +
            (f.round ? sin(b.t * 0.55) * 7 : 0) +
            (f.dip ? sin(b.t * 1.5 + q.p) * f.dip : 0) +
            (f.bounce ? -abs(sin(b.t * 4 + q.p)) * f.bounce : 0),
          flip = f.round ? sin(b.t * 0.55) > 0 : b.d < 0,
          s = W.spr('bfly' + f.k + i, l[i]);
        if (X0 < -30 || X0 > L.w + 30) continue;
        x.save();
        x.translate(round(X0), round(Y0));
        x.scale((flip ? -1 : 1) * (f.k === 'fly' && i ? 0.5 : 1), 1);
        x.drawImage(s, -(s.width >> 1), -(s.height >> 1));
        x.restore();
      }
    }
    birds = birds.filter(b => (b.f.round ? b.t < 26 : b.d > 0 ? b.x - 170 < L.w : b.x + 170 > 0));
  };
  /* a blackbird on the grass, looking for its tea */
  const blackbird = (x, w, h, dt, n) => {
    if (!hop) {
      if (n.dark < 0.25 && random() < dt * 0.09)
        hop = {
          x: random() < 0.5 ? w * 0.4 : w * 0.72,
          y: h * 0.72,
          t: 0,
          d: random() < 0.5 ? 1 : -1,
          out: 9 + random() * 6
        };
      return;
    }
    hop.t += dt;
    const c = hop.t % 1.7,
      going = c < 0.36,
      peck = c > 0.9 && c < 1.5 && floor(hop.t / 1.7) % 2,
      off = max(0, hop.t - hop.out),
      down = max(0, 1 - hop.t * 1.6);
    if (going && !off) hop.x += hop.d * 22 * dt;
    const s = W.spr('bbb' + (peck ? 0 : floor(hop.t * 1.3) % 2), () => LL.K.bbird(peck ? 0 : floor(hop.t * 1.3) % 2)),
      Y = hop.y - (going ? sin((c / 0.36) * PI) * 4 : 0) - off * 60 - down * 34,
      X = hop.x + hop.d * off * 90 - hop.d * down * 26;
    x.save();
    x.translate(round(X), round(Y));
    x.scale(hop.d * 1.5, 1.5);
    if (peck) x.rotate(0.42 * (floor(hop.t * 7) % 2));
    if ((off || down) && floor(hop.t * 12) % 2) x.scale(1, 0.8);
    x.drawImage(s, -7, -11);
    x.restore();
    if (off > 1.6) hop = null;
  };

  /* blossom in spring, and leaves in autumn */
  const drift = (v, L, dt) => {
    if (B.se !== 'autumn' && B.se !== 'spring') return;
    if (leaves.length < (W.calm ? 3 : 10) && random() < dt * 1.6)
      leaves.push({
        x: random() * L.w * 1.2,
        y: -4,
        p: random() * 6,
        c:
          B.se === 'spring'
            ? ['#ffdbe0', '#f4b3c2'][floor(random() * 2)]
            : LL.SEASON.autumn.leaf[2 + floor(random() * 3)]
      });
    for (const l of leaves) {
      l.p += dt * 2;
      l.y += (16 + sin(l.p) * 6) * dt;
      l.x += (sin(l.p) * 14 - 8) * dt;
      v.fillStyle = l.c;
      v.fillRect(floor(l.x), floor(l.y), sin(l.p) > 0 ? 3 : 2, 2);
    }
    leaves = leaves.filter(l => l.y < L.h && l.x > -6);
  };
  /* Ivy comes and has a look as well, if she's out. Her bed's next to the bench in the yard */
  const her = (v, X0, Y0, t) => {
    if (B.at === 'bench')
      v.drawImage(
        W.spr('bhers' + LL.thingsKey(W.g), () => {
          const p = new Px(124, 44);
          LL.herBed(p, W.g, 62, 21, 1.55);
          return p.outline(LL.INK);
        }),
        X0 - 62,
        Y0 - 25
      );
    if (!B.ivy) return;
    const u = t % 23,
      pose = u < 15 ? 'back' : u < 19 ? 'loaf' : 'side',
      e = floor(t * 0.95) % 2 ? { breath: 1.6 } : {};
    C.sit(v, C.big(['ivy', pose, 0, { ...e, ...(pose === 'loaf' ? { eyes: 'half' } : {}) }], 1.9), X0, Y0, 1.9);
  };

  /* ---------- you: your legs stretched out in front, and your mug on the arm ---------- */
  const you = () =>
    W.spr('byou' + JSON.stringify((W.g.look || {}).on || {}), () => {
      const m = LL.me(W.g.look),
        T = m.wear.legs || { a: LL.DYE.denim },
        F = m.wear.feet || { kind: 'wellies', a: LL.DYE.green },
        bare = T.kind === 'shorts' || T.kind === 'skirt',
        k = m.skin,
        l = bare ? [k[0], k[1], k[2], k[3] || k[2], k[3] || k[2]] : T.a,
        a = F.a,
        p = new Px(150, 78),
        /* across a leg, or a boot: the light's on the left of it */
        tone = u => (u < -0.82 ? 2 : u < -0.38 ? 4 : u < 0.12 ? 3 : u < 0.55 ? 2 : u < 0.85 ? 1 : 0),
        tube = (q, c, y0, y1, x0, x1, w0, w1) => {
          for (let y = y0; y < y1; y++) {
            const t = (y - y0) / (y1 - y0),
              cx = x0 + (x1 - x0) * t,
              w = w0 + (w1 - w0) * t;
            for (let x = Math.ceil(cx - w); x < cx + w; x++)
              q.set(x, y, c[tone((x + 0.5 - cx) / w + (dot(x, y) - 0.5) * 0.12)]);
          }
        };
      for (const s of [-1, 1]) {
        const q = new Px(p.w, p.h),
          cx = 75 + s * 20,
          /* your toes point out a bit */
          fx = cx + s * 5,
          K = F.kind,
          foot = (y, w, h, sole) => {
            /* the sole's on the far side, so there's only the edge of it */
            q.soft([[fx + s * 0.6, y - 1.6, w + 1.4, h, s * 0.16]], [sole, sole, sole, sole, sole]);
            q.soft(
              [
                [fx, y, w, h, s * 0.16],
                [cx + s * 2.6, y + h * 0.85, w * 0.88, h * 0.7, s * 0.2]
              ],
              a,
              { k: 5, depth: 8, bias: 0.04 }
            );
          };
        let y0 = 64;
        if (K === 'wellies') {
          foot(15, 11.8, 12.6, '#3a3446');
          /* the toecap */
          for (let x = -10; x < 11; x++) q.set(fx + x, 19 - round(sin(((x + 10) / 20) * PI) * 5), a[1], 0.55);
          tube(q, a, 26, y0, cx + s * 2, cx - s * 2, 10.2, 12.6);
          /* the shine on them, the strap, and the top edge */
          q.rect(fx - 7, 8, 2, 6, a[4]);
          q.rect(fx - 6, 7, 3, 2, '#ffffff', 0.75);
          q.rect(cx - 6, 32, 2, 18, a[4], F.shine ? 1 : 0.7);
          if (F.shine) q.rect(cx - 5, 34, 1, 14, '#ffffff', 0.8);
          for (let x = 0; x < 3; x++) q.line(cx - 6 + x * 2, 27 + x, cx + 6 - x, 28 + x, a[1], 0.5);
          tube(q, a, y0 - 5, y0 - 2, cx - s * 1.8, cx - s * 2, 13.4, 13.6);
          q.rect(cx - s * 2 - 13, y0 - 5, 27, 1, a[4]);
          q.rect(cx + s * 8 - 2, y0 - 12, 4, 4, '#dfe3ee');
          q.rect(cx + s * 8 - 1, y0 - 11, 2, 2, a[0]);
        } else if (K === 'boots') {
          foot(15, 11.8, 12.4, '#373342');
          tube(q, a, 24, 40, cx + s * 2, cx, 9.8, 11);
          for (let i = 0; i < 5; i++) {
            q.line(fx - 4 - s * i * 0.6, 14 + i * 5, fx + 4 - s * i * 0.6, 15 + i * 5, '#ee5a44');
            q.set(fx - 5 - s * i * 0.6, 14 + i * 5, '#ffd23c');
            q.set(fx + 5 - s * i * 0.6, 15 + i * 5, '#ffd23c');
          }
          y0 = 45;
          tube(q, ['#b9a88a', '#d5c6a6', '#ece0c8', '#faf3e2', '#fffdf6'], 38, y0 + 1, cx, cx, 11.8, 12);
          for (let x = -10; x < 11; x += 3) q.rect(cx + x, 39, 1, 6, '#c9b899', 0.7);
        } else if (K === 'trainers') {
          foot(14, 11, 11.4, '#ffffff');
          q.oval(fx, 7, 7.4, 4, '#ffffff');
          q.rect(fx - 7, 9, 15, 1, a[0], 0.5);
          for (let i = 0; i < 4; i++)
            q.line(fx - 5, 13 + i * 3, fx + 5, 14 + i * 3, a[2] === '#ffffff' ? '#b8bfd2' : '#ffffff');
          y0 = 36;
          tube(q, ['#9aa3b8', '#c3cad8', '#e6eaf2', '#ffffff', '#ffffff'], 24, y0 + 1, cx + s * 2, cx, 8.4, 8.8);
        } else {
          /* they've got ears */
          for (const e of [-5, 5]) {
            q.soft([[fx + e, 11, 3.8, 10.4, e * 0.03]], a, { depth: 3 });
            q.rect(fx + e - 1, 4, 2, 11, '#f3a6c4');
          }
          q.soft(
            [
              [fx, 25, 12.6, 11, s * 0.16],
              [cx + s * 2, 33, 10, 6]
            ],
            a,
            { k: 4, depth: 8, fur: 0.9 }
          );
          y0 = 42;
          tube(q, l, 36, y0, cx + s * 2, cx, 8.6, 9);
        }
        /* and the rest of you, coming back */
        const w0 = bare ? 9 : K === 'wellies' ? 11.4 : 12.4;
        tube(q, l, y0, 78, cx - (K === 'wellies' ? s * 2 : 0), cx - s * 3, w0, bare ? 14 : 17.5);
        if (!bare && K !== 'wellies') {
          q.rect(cx - 12, y0, 25, 2, l[1]);
          for (const [i, w] of [
            [7, 8],
            [14, 12],
            [23, 9]
          ])
            q.line(cx + 8 - w, y0 + i, cx + 9, y0 + i - 2, l[1]);
        }
        if (bare) tube(q, T.a, 66, 78, cx - s * 2, cx - s * 3, 17.5, 19);
        q.outline(LL.INK);
        p.blit(q, 0, 0);
      }
      return p;
    });
  const arm = () =>
    W.spr('barm', () => {
      const p = new Px(92, 66),
        w = LL.WOOD;
      /* the arm of the bench */
      p.rect(14, 40, 78, 12, w[3]);
      p.rect(14, 40, 78, 2, w[4]);
      p.rect(14, 50, 78, 3, w[1]);
      for (let i = 0; i < 9; i++) p.rect(20 + rnd(i, 1, 66) * 60, 43 + rnd(i, 2, 66) * 6, 9, 1, w[2]);
      p.rect(20, 53, 9, 13, w[2]);
      p.rect(20, 53, 2, 13, w[3]);
      /* and your tea */
      p.oval(47, 39, 12, 3, '#120d18', 0.3);
      p.rect(36, 19, 20, 20, '#4a90bd');
      p.rect(36, 19, 4, 20, '#79b9dc');
      p.rect(52, 19, 4, 20, '#2f6a94');
      p.oval(45.5, 39, 9.6, 2.4, '#2f6a94');
      p.oval(45.5, 19, 9.6, 3, '#79b9dc');
      p.oval(45.5, 19.4, 7.6, 2, '#8a5a2a');
      for (const [a, b, c, d] of [
        [56, 23, 6, 3],
        [60, 25, 3, 9],
        [56, 32, 6, 3]
      ])
        p.rect(a, b, c, d, '#4a90bd');
      p.outline(LL.INK);
      return p;
    });
  const steam = (x, X0, Y0, t) => {
    x.fillStyle = 'rgba(255,255,255,.34)';
    for (let i = 0; i < 7; i++) {
      const u = (t * 0.34 + i / 7) % 1;
      x.fillRect(round(X0 + sin(u * 6 + i) * 3 + (i % 3) * 3), round(Y0 - u * 22), u > 0.6 ? 1 : 2, 2);
    }
  };
  /* it's raining, or it's snowing, and you've got the big umbrella up */
  const brolly = (w, k) =>
    W.spr('bbrolly' + w + k, () => {
      const p = new Px(w, 30),
        c = ['#97302a', '#c4453a', '#e0705c'];
      for (let i = 0; i < w; i++) {
        const u = i / w,
          b = 9 + abs(sin(u * PI * 5)) * 9 - sin(u * PI) * 4,
          n = floor(u * 5);
        p.rect(i, 0, 1, b, n % 2 ? '#fff6df' : c[1]);
        p.rect(i, b - 3, 1, 3, n % 2 ? '#d8cdb8' : c[0]);
      }
      for (let n = 1; n < 5; n++) p.rect(round((w * n) / 5), 0, 2, 12, '#47506a');
      if (k === 'snow') for (let i = 0; i < w; i += 5) p.oval(i, 0, 4, 1.6 + rnd(i, 2, 5) * 1.4, '#ffffff');
      return p;
    });

  /* ---------- the picture ---------- */
  let pads = {},
    base = null;
  /* a clean sheet to draw on. The same one's used again each time */
  const sheet = (k, w, h) => {
    let c = pads[k];
    if (!c || c.width !== w || c.height !== h) {
      c = pads[k] = document.createElement('canvas');
      c.width = w;
      c.height = h;
    }
    const v = c.getContext('2d');
    v.globalCompositeOperation = 'source-over';
    v.globalAlpha = 1;
    v.imageSmoothingEnabled = false;
    v.clearRect(0, 0, w, h);
    return c;
  };
  const css = a => `rgb(${a.map(c => round(c * 255)).join()})`;
  /* draw something with the light of the hour on it. k: a name for it, at: the bit of the picture it's in, a: how much light there is */
  const lit = (x, k, [X0, Y0, w, h], a, f) => {
    const c = sheet(k, w, h),
      v = c.getContext('2d');
    v.save();
    v.translate(-X0, -Y0);
    f(v);
    v.restore();
    x.drawImage(c, X0, Y0);
    if (min(...a) > 0.985) return;
    v.globalCompositeOperation = 'source-in';
    v.fillStyle = css(a);
    v.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'multiply';
    x.drawImage(c, X0, Y0);
    x.globalCompositeOperation = 'source-over';
  };
  /* next door's sheep. They don't do much */
  const EWE = [
    rows([
      '..wwwwwwww....',
      '.wwwwwwwwwwkk.',
      'wwwwwwwwwwwkkk',
      'wwwwwwwwwwwkk.',
      '.ccwwwwwwcc...',
      '..cccccccc....',
      '..kk....kk....'
    ]),
    rows([
      '..wwwwwwww....',
      '.wwwwwwwwww...',
      'wwwwwwwwwwwk..',
      'wwwwwwwwwwwkk.',
      '.ccwwwwwwcckkk',
      '..cccccccc.kk.',
      '..kk....kk....'
    ])
  ];
  const sheep = (v, t) => {
    for (const [a, b, f, big] of B.flock) {
      const m = floor(t / (big ? 5 : 7) + a) % (big ? 6 : 3),
        down = floor(t / 3 + a) % 4 ? 1 : 0;
      if (big) {
        const s = W.spr('bewe' + down, EWE[down]);
        v.save();
        v.translate(a + (f ? -m : m), b);
        if (f) v.scale(-1, 1);
        v.drawImage(s, -7, -7);
        v.restore();
        continue;
      }
      v.fillStyle = B.se === 'winter' ? '#cfc8bb' : '#fbf7ec';
      v.fillRect(a + m, b, 4, 2);
      v.fillRect(a + m + 1, b - 1, 2, 1);
      v.fillStyle = '#4b4358';
      v.fillRect(f ? a + m - 1 : a + m + 4, b + down, 1, 1);
    }
  };
  /* everything a long way off takes some of the sky's colour, more of it the later it is */
  const distance = (x, L, a, hv, n, t) => {
    const H = base.far.height;
    const off = sheet('far', L.w, H),
      v = off.getContext('2d');
    v.drawImage(base.far, 0, 0);
    sheep(v, t);
    if (min(...a) < 0.985) {
      v.globalCompositeOperation = 'multiply';
      v.fillStyle = css(a);
      v.fillRect(0, 0, L.w, H);
      v.globalCompositeOperation = 'destination-in';
      v.drawImage(base.far, 0, 0);
      v.globalCompositeOperation = 'source-atop';
      const G = v.createLinearGradient(0, L.sky - 18 * L.u, 0, L.foot - 10 * L.u),
        c = rgb(hv.low).join();
      G.addColorStop(0, `rgba(${c},${min(0.6, n.dark * 1.5)})`);
      G.addColorStop(1, `rgba(${c},${min(0.14, n.dark * 0.4)})`);
      v.fillStyle = G;
      v.fillRect(0, 0, L.w, H);
    }
    x.drawImage(off, 0, 0);
  };
  /* light lying on the grass */
  const pool = (a, b) =>
    W.spr(`bpool${a}x${b}`, () => {
      const p = new Px(a * 2, b * 2);
      for (let j = 0; j < p.h; j++)
        for (let i = 0; i < p.w; i++) {
          const m = 1 - hypot((i - a) / a, (j - b) / b),
            k = floor(m * 6 + dot(i, j) * 0.95) / 6;
          if (k > 0) p.set(i, j, '#ffca7a', k * 0.5);
        }
      return p;
    });
  /* the sky, the hills, and what's near, with the light of the hour on them */
  const scene = (x, w, h, t, dt) => {
    const L = lay(w, h),
      n = X.now(),
      hv = sky(L, n),
      key = [w, h, n.k, B.se, B.at].join();
    if (!base || base.key !== key)
      base = { key, far: far(L, B.se, n.k, B.at === 'bench3' ? 6 : 1), near: near(L, B.se, n.k) };
    /* snow goes pink when the light's warm, never brown */
    const warm = B.se === 'winter' ? max(0, n.a[0] - n.a[2]) : 0,
      a = [n.a[0], n.a[1] + warm * 0.2, n.a[2] + warm * 0.55].map((c, i) => max([0.34, 0.38, 0.56][i], c)),
      /* there's a lamp behind you, so you're never quite in the dark */
      by = n.a.map((c, i) => c + (1 - c) * [0.42, 0.34, 0.2][i]),
      late = max(0, min(1, (n.dark - 0.16) * 4));
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    x.drawImage(hv.cv, 0, 0);
    lights(x, L, t, n);
    clouds(x, L, t, n, hv);
    if ((next -= dt) <= 0) {
      next = (W.calm ? 9 : 3.5) + random() * 5;
      if (birds.length < 3) send(L, n);
    }
    if (birds.some(b => !b.f.low)) lit(x, 'birds', [0, 0, w, L.foot], a, v => flight(v, L, dt, 0));
    distance(x, L, a, hv, n, t);
    lit(x, 'near', [0, 0, w, h], a, v => {
      v.drawImage(base.near, 0, 0);
      flight(v, L, dt, 1);
      blackbird(v, w, h, dt, n);
      drift(v, L, dt);
    });
    if (late) {
      x.globalAlpha = late;
      x.drawImage(B.glass, 0, 0);
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = late * 0.5;
      for (const [q, r] of B.pools) x.drawImage(pool(62, 11), q - 62, r - 11);
      x.globalAlpha = late * 0.46;
      const c = pool(round(w * 0.56), round(h * 0.4));
      x.drawImage(c, round(w * 0.5 - c.width / 2), round(h * 1.03 - c.height / 2));
      x.globalCompositeOperation = 'source-over';
      x.globalAlpha = 1;
    }
    if (B.at === 'bench3')
      lit(x, 'bough', [w - 214, 0, 214, 90], a, v =>
        v.drawImage(bough(B.se), w - 206 + round(sin(t * 0.7) * 0.8), -8 + round(sin(t * 0.5 + 1)))
      );
    return { L, n, by };
  };
  const paint = (x, w, h, t, dt) => {
    if (!B.se) return;
    const { L, n, by } = scene(x, w, h, t, dt),
      q = round(w * 0.2);
    lit(x, 'her', [q - 72, h - 92, 144, 92], by, v => her(v, q, h - 17, t));
    X.fall(x, 0, 0, w, h, t, { k: n.k, most: 150 });
    if (n.k === 'frost') X.glint(x, 0, L.foot, w, h - L.foot, t);
    if (n.k === 'rain' || n.k === 'snow') x.drawImage(brolly(w, n.k), 0, 0);
    const me = round(w * 0.53 - 75);
    lit(x, 'you', [me, h - 64, 150, 64], by, v => v.drawImage(you(), me, h - 64));
    lit(x, 'arm', [w - 82, h - 58, 82, 58], by, v => v.drawImage(arm(), w - 82, h - 58));
    steam(x, w - 82 + 42, h - 58 + 15, t);
    const el = B.el || (B.el = document.querySelector('#close .bt'));
    if (el) {
      const now = S.clock(floor(min(W.min, S.END) / 5) * 5);
      if (el.textContent !== now) el.textContent = now;
    }
  };
  const start = at => {
    B.at = at;
    B.se = D.SEASONS[S.season(W.g.day)];
    B.el = base = hop = null;
    birds = [];
    leaves = [];
    next = 0.8;
  };
  B.clear = () => {
    pads = {};
    base = heaven = cl = B.se = null;
  };
  /* the same sky and hills from out in the lane, with something else in front. f draws it, and it's given a way to light it: www/cards.js */
  B.lane = (x, w, h, t, dt, f) => {
    if (B.at !== 'lane' || !B.se) start('lane');
    const { L, n, by } = scene(x, w, h, t, dt);
    f((k, box, g) => lit(x, 'lane' + k, box, by, g));
    X.fall(x, 0, 0, w, h, t, { k: n.k, most: 150 });
    if (n.k === 'frost') X.glint(x, 0, L.foot, w, h - L.foot, t);
  };
  /* at: which bench. say: something to read while you're there, or nothing */
  B.open = async (at, say) => {
    B.on = 1;
    start(at === 'bench3' ? at : 'bench');
    B.ivy = W.ivyOut && !W.ivyBusy && !W.ivyRide && !W.ivyAway && !S.mustWash(W.g, 'ivy') ? 1 : 0;
    const o = {
      id: 'bench',
      cls: 'seat',
      seat: 1,
      draw: paint,
      ui: () =>
        `<div class="c-tl"><p class="plaque bt">${S.clock(floor(W.min / 5) * 5)}</p></div><p class="bsay">${UI.esc(say || WORDS.main.tapToGetUp)}</p>`,
      down: () => C.t > 0.7 && M.getUp(),
      act: () => M.getUp(),
      back: () => M.getUp()
    };
    await (B.ready = C.open(o));
    if (C.on !== o) return;
    const tell = (t, s) =>
      setTimeout(() => {
        const e = C.on === o && document.querySelector('#close .bsay');
        if (!e) return;
        e.textContent = t;
        e.classList.toggle('off', !t);
      }, s);
    if (say) tell(WORDS.main.tapToGetUp, 5200);
    tell('', say ? 9600 : 4600);
  };
  B.shut = async () => {
    if (!B.on) return;
    B.on = 0;
    /* somebody's turned up before you'd even sat down */
    await B.ready;
    await C.close();
    if (!B.on) B.clear();
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
