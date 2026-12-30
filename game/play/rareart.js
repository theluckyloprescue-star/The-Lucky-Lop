/* The Lucky Lop: what you see when you look up. The sun's come out behind you and it's still raining over the hills, so there's a rainbow, and another one round it.
   It's right, as well: the sky's lighter inside the bow and darker between the two, the second one's fainter and wider, and its colours go the other way round.
   rare.js moves it about. Everything's painted once, a bit at a time, while you're still in the yard */
(LL => {
  const { Px, rnd } = LL,
    { dots } = LL.Daylight,
    { floor, round, max, min, sin, cos, hypot, abs, sqrt } = Math,
    A = (LL.rareArt = {});

  const clamp = (v, a = 0, b = 1) => max(a, min(b, v)),
    lerp = (a, b, t) => a + (b - a) * t,
    ease = t => t * t * (3 - 2 * t),
    /* a tone somewhere along a row of colours, dotted from one to the next */
    tone = (C, v, x, y, k = 1) => C[clamp(floor(v + 0.5 + dots(x, y) * k), 0, C.length - 1)],
    /* cloud: soft lumps, with smaller lumps on them */
    lump = (x, y, s) => {
      const a = floor(x),
        b = floor(y),
        u = ease(x - a),
        v = ease(y - b);
      return lerp(lerp(rnd(a, b, s), rnd(a + 1, b, s), u), lerp(rnd(a, b + 1, s), rnd(a + 1, b + 1, s), u), v);
    },
    cloudy = (x, y, s) =>
      lump(x, y, s) * 0.5 + lump(x * 2.1, y * 2.1, s + 1) * 0.28 + lump(x * 4.3, y * 4.3, s + 2) * 0.22;

  /* where everything is, for a screen this big. hy: where the sky meets the hills. R: how big the bow is */
  A.plan = (w, h) => {
    const k = h / 270,
      hy = round(h * 0.66),
      cx = round(w * (w / h > 1.9 ? 0.57 : 0.54)),
      cy = hy + round(16 * k),
      R = round(min((cy - 9 * k) / 1.27, w * 0.36));
    return { w, h, k, hy, cx, cy, R, R2: round(R * 1.215), band: max(2, round(2.1 * k)) };
  };

  /* ---------- the sky ---------- */
  const STORM = [
    '#2f3652',
    '#39415e',
    '#444d6c',
    '#515b7a',
    '#606b88',
    '#727d97',
    '#8892a5',
    '#a5a9b1',
    '#c6c0b4',
    '#e3d2ae',
    '#f7e6b6'
  ];
  A.sky = function* (q) {
    const { w, hy, k } = q,
      p = new Px(w, hy + 10);
    for (let y = 0; y < p.h; y++) {
      const v = y / hy;
      for (let x = 0; x < w; x++) {
        /* long banks of it, leaning the way the wind's going */
        const n = cloudy((x + y * 0.7) / (96 * k), y / (25 * k), 5) - 0.5,
          /* and rain coming down out of it, a long way off */
          s =
            (lump((x + y * 0.34) / (6 * k), y / (90 * k), 8) - 0.5) * clamp((v - 0.3) * 2.4) * clamp((x / w - 0.3) * 2);
        p.set(
          x,
          y,
          tone(
            STORM,
            0.9 + v ** 1.7 * 5.6 + (1 - x / w) ** 1.6 * v ** 2.4 * 4.6 + n * (6.4 - v * 2.6) + s * 1.7,
            x,
            y,
            0.95
          )
        );
      }
      if (y % 5 === 4) yield;
    }
    return p;
  };
  /* a great heap of cloud a long way off, with the sun full on one side of it. It grows the way they do: big lumps, with smaller ones coming out of them, and smaller ones out of those */
  const HEAP = ['#5b6684', '#6d7893', '#858ca2', '#a5a2ab', '#c9b9ab', '#e9cfa6', '#fbe6b8', '#fff6da'];
  A.heap = function* (seed, size) {
    const w = round(size * 2.9),
      h = round(size * 1.35),
      p = new Px(w, h),
      L = [];
    let n = 0;
    const grow = (x, y, z, r, lv, nx, ny, nz) => {
      L.push([x, y, z, r, nx, ny, nz, lv]);
      if (lv === 2) return;
      const m = lv ? 6 : 10;
      for (let i = 0; i < m; i++) {
        const j = ++n,
          a = -3.3 + ((i + rnd(j, seed, 11)) / m) * 3.46,
          b = rnd(j, seed, 12) ** 1.4 * 1.15,
          X = cos(a) * cos(b),
          Y = sin(a) * cos(b),
          Z = sin(b);
        grow(
          x + X * r * 0.84,
          y + Y * r * 0.84,
          z + Z * r * 0.84,
          r * (0.36 + rnd(j, seed, 13) * 0.2),
          lv + 1,
          X,
          Y,
          Z
        );
      }
    };
    for (let i = 0; i < 6; i++) {
      const u = (i + 0.5) / 6,
        tall = sin(u * 3.14) ** 0.9 * (0.72 + 0.4 * rnd(i, seed, 14)),
        r = size * (0.15 + tall * 0.24);
      grow(w * (0.14 + u * 0.72), h - r * (0.3 + tall * 0.75), rnd(i, seed, 15) * size * 0.1, r, 0, 0, 0, 1);
    }
    const Z = new Float32Array(w * h).fill(-1e9),
      V = new Float32Array(w * h);
    let done = 0;
    for (const [a, c, z0, r, nx, ny, nz, lv] of L) {
      if (++done % 60 === 0) yield;
      for (let y = max(0, floor(c - r)); y < min(h, c + r + 1); y++)
        for (let x = max(0, floor(a - r)); x < min(w, a + r + 1); x++) {
          const dx = (x + 0.5 - a) / r,
            dy = (y + 0.5 - c) / r,
            d = dx * dx + dy * dy;
          if (d > 1) continue;
          const dz = sqrt(1 - d),
            z = z0 + dz * r,
            i = y * w + x;
          if (z <= Z[i]) continue;
          Z[i] = z;
          /* the little ones take most of their light from the big one they're on, so it still looks like one thing */
          const m = lv ? 0.5 : 0;
          V[i] = -(dx * (1 - m) + nx * m) * 0.8 - (dy * (1 - m) + ny * m) * 0.5 + (dz * (1 - m) + nz * m) * 0.18;
        }
    }
    yield;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (Z[i] < -1e8) continue;
        /* flat along the bottom, and gone before it gets to the hills */
        const f = (h - y) / (size * 0.42);
        if (f + dots(x, y) * 0.8 < 0.5) continue;
        p.set(x, y, tone(HEAP, 2.5 + V[i] * 4.6 + (0.42 - x / w) * 1.9 + (min(f, 1.8) - 1.8) * 1.1, x, y, 0.9));
      }
    return p;
  };

  /* ---------- the bows ----------
     Each colour's a picture of its own, so they can come in one at a time. two: the outside one */
  const COLOURS = ['#ff5648', '#ff9a3c', '#ffe25a', '#6fe07c', '#54b4ff', '#6f7dff', '#c06cf0'];
  A.band = (q, i, two) => {
    const { w, cx, cy, R, R2, band } = q,
      B = two ? band * 1.45 : band,
      /* red's on the outside of the first one, and on the inside of the second */
      r1 = two ? R2 - B * 3.5 + B * i : R + B * 3.5 - B * i,
      top = max(0, floor(cy - (two ? R2 : R) - B * 5)),
      p = new Px(w, min(q.h, q.hy + round(30 * q.k)) - top);
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < w; x++) {
        const r = hypot(x - cx, y + top - cy),
          u = two ? (r - r1) / B : (r1 - r) / B;
        if (u < -0.6 || u > 1.6) continue;
        /* each one runs into the next */
        const e = u + dots(x, y) * 0.95;
        if (e < 0 || e >= 1) continue;
        /* strongest near the ground, where there's most rain to look through. Then it fades away into somebody's field */
        const low = clamp((y + top) / q.hy),
          foot = clamp(1 - (y + top - q.hy + 4 * q.k + dots(x, y) * 7) / (27 * q.k)),
          a = (two ? 0.46 : 0.94) * (0.8 + 0.2 * low) * foot;
        if (a > 0.03) p.set(x, y, COLOURS[i], a);
      }
    return { c: p.canvas(), y: top };
  };
  /* what the light does to the rest of the sky: lighter inside, darker in between */
  A.inside = q => {
    const { w, cx, cy, R, R2, band } = q,
      p = new Px(w, min(q.h, cy + 2));
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < w; x++) {
        const r0 = hypot(x - cx, y - cy),
          r = r0 + dots(x, y) * 7,
          e = (R - band * 3.4 - r0) / band + dots(x, y);
        if (r0 < R - band * 2.6) {
          const a = floor((0.06 + 0.24 * (r0 / R) ** 5) * 24 + 0.5 + dots(x, y)) / 24;
          /* a bright one's got a second go at green and pink just inside the violet */
          if (a > 0) p.set(x, y, e < 0.8 ? '#e6c4ff' : e < 2 ? '#c9f5cf' : e < 3.2 ? '#ffd0e2' : '#ffeccb', a);
        } else if (r > R + band * 3.4 && r < R2 - band * 4.6) p.set(x, y, '#262c49', 0.24);
      }
    return p.canvas();
  };

  /* ---------- the land ---------- */
  const GOLD = {
    spring: ['#43564c', '#62744a', '#8a9448', '#b5b352', '#dcca66', '#f7e594'],
    summer: ['#3b5449', '#566f45', '#7c8f45', '#a9ab4d', '#d6c661', '#f5e18c'],
    autumn: ['#54503f', '#77683f', '#9c8443', '#c2a04c', '#e2c065', '#f6dd90'],
    winter: ['#54503f', '#77683f', '#9c8443', '#c2a04c', '#e2c065', '#f6dd90']
  };
  const MOOR = ['#4d5876', '#5b6681', '#6d768c', '#878a94', '#a69f94', '#c6b794'],
    WALL = [
      ['#7a5c56', '#b28a6c', '#e2bb85', '#fbdfa4'],
      ['#6d5a60', '#a08878', '#cfb391', '#f2d8ab'],
      ['#7c4c48', '#b0705a', '#d9956c', '#f4bd86']
    ],
    SLATE = ['#39415c', '#4b5573', '#66708d', '#9a9aa6', '#cdbfae'];
  /* the shape of each hill */
  const hills = q => {
    const { k, hy, w } = q;
    return {
      moor: x =>
        hy - k * (13 + 9 * sin((x * 0.0085) / k + 4.2) + 5 * sin((x * 0.021) / k + 1) + 1.4 * sin((x * 0.07) / k)),
      town: x => hy + k * (4 - 13 * sin(clamp((x / w) * 1.25 - 0.02) * 3.14) ** 1.2 + 1.6 * sin((x * 0.03) / k)),
      near: x => hy + k * (27 + 7 * sin((x * 0.0095) / k + 0.6) + 2 * sin((x * 0.031) / k + 2))
    };
  };
  const house = (p, x, y, w, h, i, C, wet) => {
    const rh = max(3, round(h * 0.72)),
      s = 0.4 + rnd(i, 1, 21) * 1.2;
    for (let a = 0; a < w; a++)
      for (let b = 0; b < h; b++)
        p.set(x + a, y - h + b, a === w - 1 ? C[0] : b === 0 ? C[1] : C[min(3, floor(1.4 + s + (a < 1 ? 0.8 : 0)))]);
    /* the roof's wet, so it's shining along the top */
    for (let b = 0; b < rh; b++) {
      const u = b / (rh - 1);
      for (let a = -1; a <= w; a++)
        p.set(x + a, y - h - rh + b, SLATE[b === 0 ? 4 : u < 0.4 && (a + b + i) % 3 ? 3 : u < 0.75 ? 2 : 1]);
    }
    /* chimney */
    if (i % 2) {
      const cx = x + (i % 4 === 1 ? 0 : w - 3);
      p.rect(cx, y - h - rh - 3, 3, 4, C[1]);
      p.rect(cx, y - h - rh - 3, 1, 4, C[3]);
      p.rect(cx, y - h - rh - 4, 1, 1, '#e0a070');
      p.rect(cx + 2, y - h - rh - 4, 1, 1, '#a8644c');
    }
    /* windows. A few of them have caught the sun */
    const n = w > 8 ? 2 : 1;
    for (let j = 0; j < n; j++) {
      const wx = x + 2 + j * 4,
        sun = rnd(i, j, 23) > 0.7;
      p.rect(wx, y - h + 2, 2, 2, sun ? '#fff6c8' : '#3d4560');
      if (sun) wet.push([wx, y - h + 2]);
    }
    if (w > 8) p.rect(x + w - 4, y - 4, 2, 4, ['#7c3f3a', '#3f6a72', '#4d5a3c'][i % 3]);
  };
  A.land = function* (q, se) {
    const { w, k, hy } = q,
      /* down behind the trees, so there's never a gap while you're still looking up */
      h = q.h + UNDER + 12,
      p = new Px(w, h),
      H = hills(q),
      G = GOLD[se],
      wet = [],
      /* in spring only some of them are in blossom */
      far = (se === 'spring' ? ['summer', 'spring', 'summer', 'summer'] : [se]).map(s => LL.SEASON[s].leaf.map(warm));
    let tufts = 0;
    /* the moors, with the light coming and going on them */
    for (let x = 0; x < w; x++) {
      if (x % 80 === 79) yield;
      const t = H.moor(x),
        s = H.moor(x + 3) - t;
      for (let y = round(t); y < hy + 22 * k; y++) {
        const d = (y - t) / k;
        p.set(
          x,
          y,
          tone(
            MOOR,
            1.2 + s * 0.9 + (cloudy(x / 46, y / 15, 31) - 0.42) * 6 * (1 - (x / w) * 0.5) - d * 0.03 + (d < 1 ? 1 : 0),
            x,
            y
          )
        );
      }
    }
    yield;
    /* the hill with the village on it */
    for (let x = 0; x < w; x++) {
      if (x % 80 === 79) yield;
      const t = H.town(x),
        s = H.town(x + 4) - t;
      for (let y = round(t); y < h; y++) {
        const d = (y - t) / k;
        p.set(
          x,
          y,
          tone(G, 2.6 + s * 0.5 + (cloudy(x / 30, y / 9, 41) - 0.5) * 3 - d * 0.035 + (d < 1 ? 1.2 : 0), x, y)
        );
      }
    }
    yield;
    /* terraces, row on row, following the hill round */
    const x0 = round(w * 0.11),
      x1 = round(w * 0.66);
    let i = 0;
    const tuft = (x, y, r) => {
      const j = tufts++,
        C = far[j % far.length];
      /* its shadow goes a long way */
      for (let a = 0; a < r * 4.4; a++) {
        const e = r * 0.42 * (1 - (a / (r * 4.4)) ** 2);
        for (let b = -e; b <= e; b++)
          if (a < r * 3 || (x + a + round(y + b)) % 2) p.set(x + a, y + b, '#454a5c', 0.4 - a / (r * 16));
      }
      p.rect(x, y - 2, 1, 3, '#4a3844');
      const l = [];
      for (let a = 0; a < 6; a++)
        l.push([
          x + (rnd(a, j, 71) - 0.5) * r * 1.5,
          y - r * (0.75 + rnd(a, j, 72) * 0.85),
          r * (0.42 + rnd(a, j, 73) * 0.24),
          r * (0.4 + rnd(a, j, 74) * 0.2)
        ]);
      p.soft(l, C, { depth: r * 0.8, seed: j, k: 1, fur: 0.8, bias: 0.04 });
    };
    for (let r = 0; r < 4; r++) {
      const hw = 7 + r,
        hh = 5 + (r >> 1);
      let x = x0 - r * 12 * k + rnd(r, 1, 24) * 20;
      while (x < x1 + r * 16 * k) {
        const n = 4 + floor(rnd(i, r, 25) * 5),
          C = WALL[floor(rnd(i, r, 26) * 2.99)];
        for (let j = 0; j < n; j++, i++) {
          const y = H.town(x) + k * (9 + r * 12.5);
          house(p, round(x), round(y), hw, hh, i, C, wet);
          x += hw;
        }
        const gap = 7 + rnd(i, r, 27) * 13;
        if (rnd(i, r, 28) > 0.3) tuft(round(x + gap / 2), round(H.town(x) + k * (9 + r * 12.5)), 3 + (r >> 1));
        x += gap;
      }
      yield;
    }
    /* the church, on top, where they always are */
    {
      const x = round(w * 0.43),
        y = round(H.town(x) + 5 * k),
        C = WALL[1];
      for (let b = 0; b < 17; b++) for (let a = 0; a < 7; a++) p.set(x + a, y - 17 + b, C[a < 2 ? 3 : a < 5 ? 2 : 1]);
      for (let b = 0; b < 14; b++) {
        const e = (b / 14) * 3.6;
        for (let a = -floor(e); a <= floor(e); a++) p.set(x + 3 + a, y - 31 + b, SLATE[a < 0 ? 4 : a < 1 ? 3 : 1]);
      }
      p.rect(x + 3, y - 33, 1, 3, '#ffe9a0');
      p.rect(x + 2, y - 12, 2, 4, '#3d4560');
      for (let b = 0; b < 8; b++) for (let a = 0; a < 17; a++) p.set(x + 7 + a, y - 8 + b, C[b < 1 ? 1 : 2]);
      for (let b = 0; b < 6; b++)
        for (let a = 0; a < 18; a++) p.set(x + 7 + a, y - 14 + b, SLATE[b < 1 ? 4 : b < 3 ? 3 : 2]);
      for (let a = 0; a < 3; a++) p.rect(x + 10 + a * 5, y - 6, 2, 4, a === 1 ? '#fff6c8' : '#3d4560');
      wet.push([x + 15, y - 6]);
    }
    /* fields, with walls round them, and shadows that go on for ever */
    for (let x = 0; x < w; x++) {
      if (x % 80 === 79) yield;
      const t = H.near(x),
        s = H.near(x + 4) - t;
      for (let y = round(t); y < h; y++) {
        const d = (y - t) / k,
          far = 1 + d * 0.035,
          fx = (x - w * 0.5 + d * 1.5) / (58 * k * far),
          fy = (sqrt(d + 1) - 1) * 0.62,
          a = floor(fx),
          b = floor(fy),
          u = (fx - a) * 58 * k * far,
          v = fy - b,
          c = rnd(a, b, 33);
        const wall = u < 1.6 || (v * (12 + d * 0.5) < 1 && b > 0),
          shade = !wall && u < 7 + 3 * sin(y * 0.4);
        p.set(
          x,
          y,
          wall
            ? (x + y) % 3
              ? '#b5a68c'
              : '#8a8078'
            : tone(
                G,
                (shade ? 0.9 : 2.5 + c * 1.5) +
                  s * 0.6 +
                  (cloudy(x / 26, y / 7, 51) - 0.5) * 1.6 +
                  (d < 1 ? 1.3 : 0) +
                  ((y + floor(x / 9)) % 4 === 0 && c > 0.6 ? 0.5 : 0),
                x,
                y
              )
        );
      }
    }
    yield;
    /* sheep, and trees along the walls */
    for (let j = 0; j < 15; j++) {
      const x = round(w * (0.06 + rnd(j, 1, 35) * 0.9)),
        y = round(H.near(x) + k * (7 + rnd(j, 2, 35) * 17));
      p.rect(x + 3, y, 7, 1, '#4f5548', 0.7);
      p.rect(x, y - 2, 4, 3, '#fff3d6');
      p.rect(x + 3, y - 1, 1, 2, '#d3bda0');
      p.set(x - 1, y - 2, '#4a4450');
    }
    for (let j = 0; j < 11; j++) {
      const x = round(w * (0.02 + (j + rnd(j, 1, 36) * 0.7) / 11.4)),
        y = round(H.near(x) + k * (2 + rnd(j, 2, 36) * 12));
      tuft(x, y, 4 + round(rnd(j, 3, 36) * 3) + round(k * 2));
    }
    q.glints = wet;
    return p;
  };
  /* anything, with the evening sun on it: gold where it's light, blue where it isn't */
  const CACHE = {};
  const warm = c =>
    CACHE[c] ||
    (CACHE[c] =
      '#' +
      [1, 3, 5]
        .map((i, n) => {
          const v = [1, 3, 5].map(j => parseInt(c.slice(j, j + 2), 16)),
            l = (v[0] * 0.3 + v[1] * 0.55 + v[2] * 0.15) / 255,
            t = clamp((l - 0.22) / 0.5),
            m = lerp([0.66, 0.68, 0.9][n], [1.14, 1.04, 0.76][n], t);
          return round(clamp(v[n] * m, 0, 255))
            .toString(16)
            .padStart(2, '0');
        })
        .join(''));
  const gild = p => {
    const d = p.d,
      hex = v => v.toString(16).padStart(2, '0');
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue;
      const c = warm('#' + hex(d[i]) + hex(d[i + 1]) + hex(d[i + 2]));
      for (let j = 0; j < 3; j++) d[i + j] = parseInt(c.slice(1 + j * 2, 3 + j * 2), 16);
    }
    return p;
  };
  /* how far down past the bottom of the picture the trees go, and how much of that's in front of the yard */
  const UNDER = 62,
    LAP = 18;
  /* the tops of the trees along the back wall. They go on down past the bottom of the picture, so they run into the ones in the yard */
  A.trees = function* (q, se) {
    const { w, h, k } = q,
      top = round(h * 0.78),
      p = new Px(w, h - top + UNDER),
      lit = [],
      /* five sorts, and they're all used more than once */
      T = [];
    for (let s = 2; s < 7; s++) {
      T[s] = gild(LL.tree(se, s, 23 + (s % 3) * 3));
      yield;
    }
    /* a row behind, and a row in front of that. You only see the very tops of the front ones once you're looking up */
    for (let r = 0; r < 2; r++)
      for (let i = -1; i * 41 < w + 50; i++) {
        const c = T[2 + (abs(i + r * 2) % 5)],
          x = round((i + r * 0.5) * 41 + (rnd(i, r, 62) - 0.5) * 10),
          y = round((r ? h - top - 15 * k : 2 * k) + rnd(i, r + 5, 62) * 11 * k);
        p.blit(c, x - (c.w >> 1), y);
        /* and it's still dripping */
        for (let j = 0; j < 4; j++)
          lit.push([x + round((rnd(i, j, 65 + r) - 0.5) * 34), top + y + 5 + round(rnd(i, j, 67 + r) * 25)]);
      }
    q.drops = lit;
    return { p, y: top };
  };
  /* all of it. Give it a push now and again, and it says when it's ready */
  A.make = function* (w, h, se) {
    const q = A.plan(w, h),
      o = { q };
    o.sky = (yield* A.sky(q)).canvas();
    yield;
    o.heaps = [];
    for (const [X, Y, s, z] of [
      [0.87, 0.625, 1, 76],
      [0.09, 0.64, 2, 46],
      [0.6, 0.645, 3, 27]
    ]) {
      const c = (yield* A.heap(s, z * q.k)).canvas();
      o.heaps.push([c, round(w * X - c.width / 2), round(h * Y - c.height)]);
      yield;
    }
    o.land = (yield* A.land(q, se)).canvas();
    yield;
    const t = yield* A.trees(q, se);
    o.trees = t.p.canvas();
    o.treesY = t.y;
    yield;
    o.one = [];
    o.two = [];
    for (let i = 0; i < 7; i++) {
      o.one.push(A.band(q, i, 0));
      yield;
      o.two.push(A.band(q, i, 1));
      yield;
    }
    o.inside = A.inside(q);
    return o;
  };

  /* ---------- and everything that moves ----------
     s: { t: seconds, one, two: how many colours of each bow there are so far, up to 7, calm,
          up: how far you've looked up, 0 to 1. At 0 it's all still off the top of the screen. yard: a picture of what's going off the bottom } */
  A.far = h => h + UNDER - LAP;
  A.show = (x, o, s) => {
    const { q } = o,
      { w, h, k } = q,
      { t, calm } = s,
      left = 1 - (s.up === undefined ? 1 : s.up),
      /* what's nearest goes by quickest */
      near = -round(left * A.far(h)),
      mid = -round(left * h * 0.75),
      off = -round(left * h * 0.3);
    x.drawImage(o.sky, 0, off);
    o.heaps.forEach(([c, X, Y], i) => x.drawImage(c, X + (calm ? 0 : round(t * (0.9 - i * 0.2))), Y + off));
    const lit = clamp(s.one / 7);
    x.globalAlpha = ease(lit);
    x.drawImage(o.inside, 0, off);
    x.globalAlpha = 1;
    x.drawImage(o.land, 0, mid);
    /* windows that have caught the sun */
    q.glints.forEach(([X, Y], i) => {
      const v = calm ? 0.5 : sin(t * (1.1 + (i % 5) * 0.23) + i * 2.4);
      if (v < 0.35) return;
      x.globalAlpha = (v - 0.35) * 1.4;
      x.fillStyle = '#fffbe0';
      x.fillRect(X - 1, Y + mid, 4, 1);
      x.fillRect(X, Y + mid - 1, 1, 4);
      x.globalAlpha = 1;
    });
    /* both of them breathe a bit, the way they do */
    const breathe = i => (calm ? 1 : 0.95 + 0.05 * sin(t * 0.8 + i * 0.5));
    for (let i = 0; i < 7; i++) {
      const a = clamp(s.one - i),
        /* the second one comes in from the outside */
        b = clamp(s.two - (6 - i));
      if (a > 0) {
        x.globalAlpha = ease(a) * breathe(i);
        x.drawImage(o.one[i].c, 0, o.one[i].y + off);
      }
      if (b > 0) {
        x.globalAlpha = ease(b) * breathe(i + 3);
        x.drawImage(o.two[i].c, 0, o.two[i].y + off);
      }
    }
    x.globalAlpha = 1;
    /* somebody else going home */
    x.fillStyle = '#2b3048';
    for (let i = 0; i < 9 && !calm; i++) {
      const X = round(w * 1.02 - t * 11 * k + (i < 5 ? i : 9 - i) * 8 - (i > 4 ? 5 : 0) + sin(t + i) * 1.5),
        Y = round(h * 0.36 + i * 3.4 + sin(t * 1.7 + i) * 1.6) + off,
        f = floor(t * 4.4 + i * 0.7) % 2;
      x.fillRect(X - 2, Y - f, 2, 1);
      x.fillRect(X + 1, Y - f, 2, 1);
      x.fillRect(X, Y, 1, 1);
    }
    if (s.yard && left > 0) x.drawImage(s.yard, 0, near + A.far(h));
    x.drawImage(o.trees, 0, o.treesY + near);
    /* what's left of the rain, with the sun in it */
    for (let i = 0; i < (calm ? 26 : 74); i++) {
      const z = rnd(i, 7, 31),
        u = (rnd(i, 5, 31) + (t * (190 + z * 90)) / h) % 1,
        y = round(u * (h + 8) - 8),
        l = 2 + floor(z * 2.9),
        X = floor((rnd(i, 6, 31) * w + w * 4 - u * h * 0.16) % w);
      x.fillStyle = z > 0.6 ? 'rgba(255,244,206,.62)' : 'rgba(236,226,206,.36)';
      x.fillRect(X + 1, y, 1, l);
      x.fillRect(X, y + l, 1, l);
    }
    q.drops.forEach(([X, Y], i) => {
      const v = calm ? (i % 4 ? 0 : 0.8) : sin(t * (1.6 + (i % 4) * 0.4) + i * 1.9);
      if (v < 0.6) return;
      x.fillStyle = '#ffffff';
      x.fillRect(X, Y + near, 1, 1);
      if (v > 0.9) {
        x.fillRect(X - 1, Y + near, 3, 1);
        x.fillRect(X, Y + near - 1, 1, 3);
      }
    });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
