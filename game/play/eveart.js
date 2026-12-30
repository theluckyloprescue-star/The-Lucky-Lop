/* The Lucky Lop: what an evening looks like. A house with its front off, all lit up, and the dark outside it.
   LL.Eve.show(what) puts one up behind the words, and LL.Eve.say is whoever's talking. What happens on each of them is in words/evening.js.
   Every room is 320 across: 80 of wall, and 30 of floor. (X, Y) is the top left corner of it, and people stand with their feet at Y + 88 or so */
(LL => {
  const { Px, INK, rnd, thing } = LL,
    W = LL.World,
    UI = LL.UI,
    T = LL.T,
    S = globalThis.Sim,
    { round, floor, min, max, sin, cos, PI, abs, hypot } = Math,
    E = (LL.Eve = { on: null, say: '', line: 0 }),
    R = {},
    RW = 320,
    WALL = 80,
    DEEP = 30,
    RH = WALL + DEEP;
  const spr = (k, f) => W.spr('eve' + k, f),
    BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
    dot = (x, y) => (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16,
    /* a colour that slides from one to the next down the page, in dots */
    slide = (p, x0, y, w, c, k) => {
      const q = max(0, min(c.length - 1.001, k)),
        a = floor(q),
        f = q - a;
      for (let x = 0; x < w; x++) p.set(x0 + x, y, c[a + (f > dot(x0 + x, y) ? 1 : 0)]);
    },
    WOOD = ['#50301f', '#7a4a2c', '#a3683c', '#c78a52', '#e3b077'],
    DARK = ['#2c1a16', '#4a2c20', '#6b4128', '#8a5834', '#a87245'],
    CREAM = ['#b9a27c', '#d9c49a', '#efdfba', '#fff6df'],
    /* a row of things to draw with: x, y, across, down, colour */
    rects = (p, l) => {
      for (const [x, y, w, h, c, a] of l) p.rect(x, y, w, h, c, a);
    };

  /* ---------- people, and who's got their mouth open ---------- */
  const look = k => (k === 'me' ? W.player.look : typeof k === 'string' ? LL.who(k) : k),
    /* nobody keeps their hat on indoors. home: in your slippers. bed: in your pyjamas */
    IN = l => ({ ...l, hat: '', wear: l.wear && { ...l.wear, head: null } }),
    HOME = l => ({ ...IN(l), wear: { ...IN(l).wear, feet: LL.cut('slippers:grey') } }),
    /* the same picture with less light on it */
    dim = (k, c, a, col = '#130c2c') =>
      spr('dim' + a + col + k, () => {
        const q = new Px(c.width, c.height),
          x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        q.d.set(x);
        for (let j = 0; j < q.h; j++) for (let i = 0; i < q.w; i++) if (q.on(i, j)) q.set(i, j, col, a);
        return q;
      }),
    /* X: the middle of them. Y: their feet. dir: d, u, l or r. o.at: which step they're on. o.dim: how dark. o.cut: how much of them shows, from the top */
    man = (x, k, X, Y, dir, act = '', t = 0, o = {}) => {
      const l = dir === 'l',
        d = l ? 'r' : dir,
        id = typeof k === 'string' ? k : k.id,
        n = id.length * 1.7 + id.charCodeAt(0),
        bl = o.shut || (t + n) % 3.9 < 0.13 ? 1 : 0,
        say = E.say === k && !o.mum && floor(t * 7) % 2 ? 1 : 0,
        f = o.f || 0,
        wear = o.wear || IN,
        key = [
          k === 'me' ? 'me' + W.player.lk : id,
          d,
          f,
          act,
          say,
          bl,
          wear === IN ? '' : wear === HOME ? 'h' : o.key
        ].join();
      let c = spr(key, () => LL.walker(wear(look(k)), d, f, act, say, bl));
      if (o.dim) c = dim(key, c, o.dim);
      const h = o.cut || c.height;
      x.save();
      x.translate(round(X), round(Y) - c.height);
      if (l) x.scale(-1, 1);
      x.drawImage(c, 0, 0, c.width, h, -17, 0, c.width, h);
      x.restore();
    },
    bun = (x, coat, pose, k, X, Y, o = {}, flip, dark) => {
      const key = 'bun' + JSON.stringify([coat, pose, k, o]);
      let c = spr(key, () => LL.rabbit(coat, pose, k, o));
      if (dark) c = dim(key, c, dark);
      x.save();
      x.translate(round(X), round(Y) - c.height);
      if (flip) x.scale(-1, 1);
      x.drawImage(c, -(c.width >> 1), 0);
      x.restore();
    },
    put = (x, c, X, Y) => x.drawImage(c, round(X), round(Y)),
    /* steam, or smoke: a few soft squares going up */
    steam = (x, X, Y, t, o = {}) => {
      const { n = 4, h = 16, c = '#ffffff', a = 0.5, s = 0.32, big = 2 } = o;
      x.fillStyle = c;
      for (let i = 0; i < n; i++) {
        const q = (t * s + i / n) % 1;
        x.globalAlpha = a * (1 - q) * min(1, q * 5);
        const r = 1 + floor(q * big);
        x.fillRect(round(X + sin(q * 6 + i * 2) * (1 + q * 3)), round(Y - q * h), r, r);
      }
      x.globalAlpha = 1;
    },
    /* light, softer the further out it gets */
    glow = (x, X, Y, r, c, a = 0.1) => {
      const q = x.createRadialGradient(0, 0, 0, 0, 0, r),
        [R1, G, B] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
      for (const [at, k] of [
        [0, 2.4],
        [0.35, 1.5],
        [0.7, 0.5],
        [1, 0]
      ])
        q.addColorStop(at, `rgba(${R1},${G},${B},${a * k})`);
      x.save();
      x.globalCompositeOperation = 'lighter';
      x.translate(round(X), round(Y));
      x.scale(1, 0.8);
      x.fillStyle = q;
      x.fillRect(-r, -r, r * 2, r * 2);
      x.restore();
    },
    note = i =>
      spr('note' + i, () =>
        thing(9, 11, p => {
          const c = ['#ee4630', '#2f6d94', '#7a4a8c'][i];
          p.rect(5, 1, 1, 7, c);
          p.rect(5, 1, 3, 2, c);
          p.oval(4, 8, 2, 1.6, c);
        })
      ),
    /* notes coming out of something that's playing */
    notes = (x, X, Y, t, n = 3) => {
      for (let i = 0; i < n; i++) {
        const q = (t * 0.28 + i / n) % 1;
        x.globalAlpha = min(1, q * 6) * (1 - q);
        put(x, note(i % 3), X + sin(q * 7 + i * 2) * 7 + q * 14, Y - q * 34);
      }
      x.globalAlpha = 1;
    };

  /* ---------- the night outside ---------- */
  const weather = g => {
      const k = S.weather(g).k;
      return {
        k,
        dull: k === 'rain' ? 2 : k === 'cloud' || k === 'snow' ? 1 : 0,
        se: S.season(g.day),
        snow: S.season(g.day) === 3
      };
    },
    NIGHT = n =>
      n.dull
        ? ['#161a2e', '#1f243c', '#2a3049', '#394058', '#4a5069']
        : n.snow
          ? ['#121838', '#1b244e', '#273262', '#384978', '#52658f']
          : ['#121434', '#1a1e4a', '#272b5e', '#3b3c72', '#5a5186'],
    LIT = ['#ffd98a', '#ffc566', '#ffe9b0', '#f3b25a'];
  /* a tree, bare in winter and in blossom in the spring */
  const tree = (p, X, Y, r, n, seed = 1) => {
    p.rect(X - 2, Y - r * 1.6, 4, r * 1.6, '#1c1622');
    p.rect(X - 2, Y - r * 1.6, 1, r * 1.6, '#2c2433');
    const c = n.snow
      ? null
      : n.se === 0
        ? ['#4a3450', '#6b4a68', '#8d6684']
        : n.se === 2
          ? ['#4a2c22', '#6b3f28', '#8a5630']
          : ['#16302e', '#1f423a', '#2d5846'];
    if (!c) {
      for (let i = 0; i < 9; i++) {
        const a = -PI / 2 + (i - 4) * 0.34,
          l = r * (0.8 + rnd(i, seed, 3) * 0.7);
        for (let q = 0; q < l; q++) {
          const xx = X + cos(a) * q,
            yy = Y - r * 1.4 + sin(a) * q;
          p.rect(xx, yy, q < l * 0.4 ? 2 : 1, 1, '#1c1622');
          if (rnd(i, q | 0, 5) > 0.5) p.rect(xx, yy - 1, 1, 1, '#c6d3e6');
        }
      }
      return;
    }
    for (let i = 0; i < 9; i++) {
      const a = rnd(i, seed, 1) * PI * 2,
        d = rnd(i, seed, 2) * r * 0.6;
      p.oval(X + cos(a) * d, Y - r * 1.9 + sin(a) * d * 0.7, r * 0.55, r * 0.48, c[0]);
    }
    for (let i = 0; i < 26; i++) {
      const a = rnd(i, seed, 4) * PI * 2,
        d = rnd(i, seed, 5) * r * 0.9,
        yy = sin(a) * d * 0.7;
      p.oval(X + cos(a) * d, Y - r * 2 + yy, 2.6, 2, c[yy < 0 ? 2 : 1]);
    }
  };
  /* a cloud in the daytime, flat underneath. (X, Y) is the bottom left of it */
  const cloud = (p, X, Y, w, seed = 1) => {
    const n = 5 + (seed % 3),
      l = [];
    for (let i = 0; i < n; i++) {
      const m = sin((PI * (i + 0.8)) / (n + 0.6));
      l.push([X + (w * (i + 0.5)) / n, w * (0.07 + 0.11 * m + rnd(i, seed, 5) * 0.03)]);
    }
    const c = ['#c3d9ea', '#e4eff7', '#ffffff'];
    for (const [k, dy, q] of [
      [0, 0, 1],
      [1, -1, 0.93],
      [2, -2.4, 0.78]
    ])
      for (const [a, r] of l)
        for (let y = floor(Y - r * 2.1); y < Y; y++)
          for (let x = floor(a - r * 1.4); x <= a + r * 1.4; x++)
            if (((x + 0.5 - a + k * 0.6) / (r * 1.25 * q)) ** 2 + ((y + 0.5 - (Y - r * 0.9 + dy)) / (r * q)) ** 2 <= 1)
              p.set(x, y, c[k]);
  };
  /* the rest of the street: roofs, chimneys, and people who've still got a light on */
  const street = (p, w, Y, n) => {
    for (let x = -8, i = 0; x < w; i++) {
      const bw = 26 + floor(rnd(i, 1, 61) * 22),
        bh = 15 + floor(rnd(i, 2, 61) * 13),
        r = 7 + floor(rnd(i, 3, 61) * 4),
        c = ['#191c33', '#1c1f38', '#171a2f'][i % 3];
      p.rect(x, Y - bh, bw, bh, c);
      for (let j = 0; j < r; j++) {
        p.rect(x - 2 + j * 1.3, Y - bh - j, bw + 4 - j * 2.6, 1, '#13152a');
        if (n.snow && n.k !== 'rain') p.rect(x - 2 + j * 1.3, Y - bh - j, 2, 1, '#aebbd4');
      }
      if (n.snow) p.rect(x - 2 + r * 1.3, Y - bh - r, bw + 4 - r * 2.6, 1, '#c6d3e6');
      p.rect(x + bw * 0.7, Y - bh - r - 4, 4, 7, '#13152a');
      for (let q = 0; q < 3; q++)
        if (rnd(i, q, 63) > 0.52) {
          const wx = x + 4 + q * (bw / 3.2),
            wy = Y - bh + 5 + (rnd(i, q, 64) > 0.5 && bh > 21 ? 9 : 0);
          p.rect(wx, wy, 4, 5, LIT[(i + q) % 4]);
          p.rect(wx + 2, wy, 1, 5, '#6b4a3a', 0.5);
        }
      x += bw + 3 + floor(rnd(i, 4, 61) * 9);
    }
  };
  const outside = (w, h, fy, n) => {
    const p = new Px(w, h),
      c = NIGHT(n);
    for (let y = 0; y < fy + 4; y++) slide(p, 0, y, w, c, (y / fy) * 4.4);
    const mx = round(w * 0.075) + 4,
      my = round(h * 0.09) + 8;
    if (n.dull < 2) {
      p.oval(mx, my, 17, 17, '#ffe9a0', 0.08);
      p.oval(mx, my, 10, 10, '#ffe9a0');
      p.oval(mx - 3, my - 2, 2, 2, '#f0cf73');
      p.oval(mx + 3, my + 3, 1.6, 1.6, '#f0cf73');
    }
    if (n.dull)
      for (let i = 0; i < 14; i++)
        p.oval(
          rnd(i, 1, 93) * w,
          h * (0.02 + rnd(i, 2, 93) * 0.24),
          34 + rnd(i, 3, 93) * 42,
          6 + rnd(i, 4, 93) * 7,
          i % 3 ? '#333a55' : '#414865',
          0.55
        );
    for (let x = 0; x < w; x++) {
      const H = h * 0.13 + sin(x * 0.013 + 1) * 8 + sin(x * 0.037) * 3;
      p.rect(x, fy - H - 8, 1, H + 8, n.snow ? '#3d4b76' : '#20284c');
      p.rect(x, fy - H - 8, 1, 1, n.snow ? '#8fa2c8' : '#2d3660');
    }
    street(p, w, fy - 1, n);
    /* the front: a verge, and the road */
    const g = n.snow ? ['#5d6c93', '#7f8fb4', '#a9b7d2'] : ['#121f26', '#1a2d30', '#25403c'];
    for (let y = fy - 2; y < h; y++) slide(p, 0, y, w, [g[1], g[0], '#0d1220'], ((y - fy) / (h - fy)) * 2.4);
    for (let i = 0; i < w / 2; i++) p.rect(rnd(i, 1, 71) * w, fy + 1 + rnd(i, 2, 71) * 13, 1, 2, g[2], 0.7);
    return p;
  };

  /* ---------- the house ---------- */
  const BRICK = {
      red: ['#5c2a26', '#7e3a30', '#96493a', '#b35f49'],
      brown: ['#4a3428', '#684a36', '#7d5b42', '#977052'],
      cream: ['#a08a68', '#c3ad86', '#d9c6a0', '#efe0bf'],
      white: ['#9aa3b0', '#c1c8d2', '#dde2e8', '#f3f5f7'],
      grey: ['#454b58', '#5f6674', '#757d8b', '#929aa8'],
      wood: DARK
    },
    ROOF = {
      slate: ['#262b3d', '#343b52', '#444d67', '#5b6581'],
      tile: ['#5a241e', '#7a3026', '#984032', '#b85946'],
      brown: ['#3a261e', '#523629', '#6b4836', '#85604a'],
      green: ['#1d3a34', '#28504a', '#37695e', '#4d8474'],
      tin: ['#4a525c', '#65707b', '#83909b', '#a8b4bd']
    };
  const bricks = (p, x, y, w, h, c, plank) => {
    p.rect(x, y, w, h, c[2]);
    for (let j = 0; j < h; j++) {
      if (plank) {
        if (j % 7 === 0) p.rect(x, y + j, w, 1, c[0]);
        else if (j % 7 === 1) p.rect(x, y + j, w, 1, c[3]);
        continue;
      }
      if (j % 4 === 0) p.rect(x, y + j, w, 1, c[1]);
      else for (let i = 0; i < w; i++) if ((i + (floor(j / 4) % 2) * 4) % 8 === 0) p.set(x + i, y + j, c[1]);
      if (j % 4 === 1) for (let i = 1 + (floor(j / 4) % 2) * 4; i < w; i += 8) p.set(x + i, y + j, c[3]);
    }
  };
  /* o: brick, roof, no (the number by the door), chim (0 for none), sign */
  const house = (p, X, Y, o, n) => {
    const b = BRICK[o.brick || 'red'],
      r = ROOF[o.roof || 'slate'],
      rh = o.rh || 32,
      pk = o.brick === 'wood',
      TH = 10;
    /* the light that gets out: over the grass, under where the front would be */
    for (let j = 0; j < 22; j++)
      p.rect(X - 6 - j * 1.6, Y + RH + 6 + j, RW + 12 + j * 3.2, 1, '#ffd98a', 0.17 * (1 - j / 22));
    if (o.chim !== 0) {
      const cx = X + round(RW * (o.chim || 0.8)),
        s = new Px(p.w, p.h);
      bricks(s, cx, Y - rh - 18, 20, 30, b, pk);
      s.rect(cx - 2, Y - rh - 20, 24, 4, b[1]);
      s.rect(cx - 2, Y - rh - 20, 24, 1, n.snow ? '#eef3fa' : b[3]);
      s.rect(cx + 4, Y - rh - 25, 5, 5, '#a8543c');
      s.rect(cx + 12, Y - rh - 25, 5, 5, '#a8543c');
      p.blit(s.outline(INK), 0, 0);
    }
    const q = new Px(p.w, p.h);
    for (let j = 0; j < rh; j++) {
      const inx = j * (o.slope ?? 1.25),
        y = Y - 7 - j,
        x0 = X - 20 + inx,
        x1 = X + RW + 20 - inx,
        row = floor(j / 5);
      for (let x = floor(x0); x < x1; x++) {
        const e = j % 5,
          v = (x + (row % 2) * 4) % 8;
        q.set(
          x,
          y,
          e === 0
            ? r[0]
            : v === 0
              ? r[0]
              : e === 4
                ? r[3]
                : v < 3
                  ? r[2]
                  : rnd(floor((x + (row % 2) * 4) / 8), row, 9) > 0.7
                    ? r[2]
                    : r[1]
        );
      }
      if (n.snow && j > rh * 0.3)
        q.rect(x0 + 2, y, x1 - x0 - 4, 1, j % 5 ? '#dfe7f2' : '#b9c7dd', j > rh * 0.55 ? 1 : 0.6);
    }
    q.rect(X - 20, Y - 8, RW + 40, 2, r[0]);
    q.outline(INK);
    p.blit(q, 0, 0);
    /* cut through: both walls, the ceiling and the floor */
    const c = new Px(p.w, p.h);
    bricks(c, X - TH, Y - 6, TH, RH + 12, b, pk);
    bricks(c, X + RW, Y - 6, TH, RH + 12, b, pk);
    c.rect(X - TH, Y - 6, RW + TH * 2, 6, DARK[1]);
    c.rect(X - TH, Y - 6, RW + TH * 2, 1, DARK[3]);
    c.rect(X - TH, Y + RH, RW + TH * 2, 6, DARK[1]);
    c.rect(X - TH, Y + RH, RW + TH * 2, 1, DARK[4]);
    for (let i = 0; i < 9; i++) c.rect(X + 14 + i * 36, Y + RH + 1, 5, 5, DARK[0]);
    c.outline(INK);
    p.blit(c, 0, 0);
    if (o.sign) {
      const w = LL.width(o.sign) + 22,
        sx = X + round((RW - w) / 2);
      p.rect(sx - 1, Y - 30, w + 2, 17, INK);
      p.rect(sx, Y - 29, w, 15, '#c4453a');
      p.rect(sx, Y - 29, w, 1, '#f0806a');
      p.rect(sx, Y - 15, w, 1, '#8f2a28');
      p.rect(sx + 2, Y - 27, w - 4, 1, '#ffd98a');
      p.rect(sx + 2, Y - 17, w - 4, 1, '#ffd98a');
      LL.text(p, o.sign, sx + 11, Y - 25, '#fff6df', '#8f2a28');
      for (const a of [sx + 8, sx + w - 10]) (p.rect(a, Y - 34, 2, 4, INK), p.rect(a - 2, Y - 36, 6, 3, '#ffd98a'));
    }
    /* the doorstep light, and whose house it is */
    if (o.no) {
      const lx = X - TH - 13,
        ly = Y + 40;
      p.rect(lx + 9, ly + 3, 5, 2, INK);
      p.rect(lx + 2, ly, 8, 10, INK);
      p.rect(lx + 3, ly + 2, 6, 7, '#ffd98a');
      p.rect(lx + 4, ly + 3, 3, 4, '#fff2c4');
      p.rect(X - TH + 1, Y + 38, 8, 11, INK);
      p.rect(X - TH + 1, Y + 39, 8, 9, '#fff6df');
      LL.text(p, o.no, X - TH + 2 + (o.no.length < 2 ? 2 : 0), Y + 41, INK);
    }
  };
  /* the room, with nothing in it yet */
  const PAPER = {
    stripe: (p, X, Y, c) => {
      for (let x = 0; x < RW; x++) p.rect(X + x, Y, 1, WALL, x % 16 < 8 ? c[1] : c[2]);
      for (let x = 0; x < RW; x += 8) p.rect(X + x, Y, 1, WALL, c[0], 0.4);
    },
    flower: (p, X, Y, c) => {
      p.rect(X, Y, RW, WALL, c[1]);
      for (let y = 0; y < WALL; y += 10)
        for (let x = (y / 10) % 2 ? 4 : 12; x < RW - 2; x += 16) {
          rects(p, [
            [X + x, Y + y + 3, 1, 1, c[3]],
            [X + x - 1, Y + y + 4, 3, 1, c[3]],
            [X + x, Y + y + 4, 1, 1, c[4] || '#ffd98a'],
            [X + x, Y + y + 5, 1, 1, c[3]],
            [X + x + 1, Y + y + 6, 1, 2, c[0]]
          ]);
        }
    },
    plain: (p, X, Y, c) => {
      p.rect(X, Y, RW, WALL, c[1]);
      for (let i = 0; i < 150; i++)
        p.rect(X + rnd(i, 1, 41) * RW, Y + rnd(i, 2, 41) * WALL, 3, 1, i % 2 ? c[2] : c[0], 0.35);
    },
    spots: (p, X, Y, c) => {
      p.rect(X, Y, RW, WALL, c[1]);
      for (let y = 4; y < WALL; y += 8)
        for (let x = (y / 8) & 1 ? 3 : 9; x < RW; x += 12) p.rect(X + x, Y + y, 2, 2, c[2]);
    },
    tiles: (p, X, Y, c) => {
      p.rect(X, Y, RW, WALL, c[1]);
      for (let y = 0; y < WALL; y += 9) {
        p.rect(X, Y + y, RW, 1, c[0]);
        for (let x = (y / 9) % 2 ? 0 : 9; x < RW; x += 18) p.rect(X + x, Y + y, 1, 9, c[0]);
        for (let x = (y / 9) % 2 ? 2 : 11; x < RW; x += 18) p.rect(X + x, Y + y + 2, 6, 1, c[2]);
      }
    },
    planks: (p, X, Y, c) => {
      for (let x = 0; x < RW; x++) {
        const k = floor(x / 13),
          e = x % 13;
        p.rect(X + x, Y, 1, WALL, e === 0 ? c[0] : e === 1 ? c[3] : rnd(k, 3, 51) > 0.5 ? c[2] : c[1]);
      }
      for (let i = 0; i < 90; i++)
        p.rect(X + floor(rnd(i, 1, 52) * RW), Y + rnd(i, 2, 52) * WALL, 1, 4 + rnd(i, 3, 52) * 9, c[0], 0.3);
    }
  };
  const FLOOR = {
    boards: (p, X, Y, c) => {
      for (let y = 0; y < DEEP; y++) {
        const k = floor(y / 6);
        p.rect(X, Y + y, RW, 1, y % 6 === 5 ? c[0] : k % 2 ? c[2] : c[1]);
        if (y % 6 === 0) p.rect(X, Y + y, RW, 1, c[3], 0.4);
      }
      for (let i = 0; i < 34; i++) p.rect(X + rnd(i, 1, 55) * RW, Y + floor(i % 5) * 6, 1, 5, c[0]);
      for (let i = 0; i < 70; i++) p.rect(X + rnd(i, 2, 55) * (RW - 9), Y + rnd(i, 3, 55) * DEEP, 8, 1, c[0], 0.22);
    },
    check: (p, X, Y, c) => {
      for (let y = 0; y < DEEP; y++) {
        const k = floor(y / 8);
        for (let x = 0; x < RW; x++) p.set(X + x, Y + y, (floor((x + y * 0.4) / 14) + k) % 2 ? c[1] : c[2]);
      }
      for (let y = 7; y < DEEP; y += 8) p.rect(X, Y + y, RW, 1, c[0], 0.5);
    },
    carpet: (p, X, Y, c) => {
      p.rect(X, Y, RW, DEEP, c[1]);
      for (let i = 0; i < 900; i++)
        p.rect(X + rnd(i, 1, 56) * RW, Y + rnd(i, 2, 56) * DEEP, 2, 1, i % 2 ? c[0] : c[2], 0.5);
    },
    stone: (p, X, Y, c) => {
      p.rect(X, Y, RW, DEEP, c[1]);
      for (let y = 0, k = 0; y < DEEP; y += 10, k++) {
        p.rect(X, Y + y, RW, 1, c[0]);
        for (let x = (k % 2) * 13; x < RW; x += 26)
          (p.rect(X + x, Y + y, 1, 10, c[0]), p.rect(X + x + 2, Y + y + 1, min(20, RW - x - 2), 1, c[2]));
      }
    }
  };
  const room = (p, X, Y, o) => {
    PAPER[o.paper[0]](p, X, Y, o.paper[1]);
    /* the bottom of the wall */
    const sk = o.skirt || CREAM;
    p.rect(X, Y + WALL - 7, RW, 7, sk[2]);
    p.rect(X, Y + WALL - 7, RW, 1, sk[3]);
    p.rect(X, Y + WALL - 2, RW, 2, sk[0]);
    if (o.rail) (p.rect(X, Y + o.rail, RW, 3, sk[2]), p.rect(X, Y + o.rail + 2, RW, 1, sk[0]));
    p.rect(X, Y, RW, 3, sk[2]);
    p.rect(X, Y + 3, RW, 1, sk[0]);
    FLOOR[o.floor[0]](p, X, Y + WALL, o.floor[1]);
    p.rect(X, Y + WALL, RW, 2, '#1a1020', 0.35);
  };
  /* darker the further it is from the lamp, in dots, so the corners go cosy */
  const cosy = (p, X, Y, lx, ly, far, most = 0.5, tint = '#1b1236') => {
    for (let y = 0; y < RH; y++)
      for (let x = 0; x < RW; x++) {
        const d = hypot(x - lx, (y - ly) * 1.5) / far - 0.35,
          k = max(0, min(3, d * 3)),
          s = floor(k) + (k % 1 > dot(x, y) ? 1 : 0);
        if (s) p.set(X + x, Y + y, tint, (s / 3) * most);
      }
  };

  /* ---------- things to put in a room. Each gives back a picture, and (x, y) is where its top left goes ---------- */
  const F = {};
  /* a window with the night in it */
  F.window = (p, X, Y, w, h, c, n, o = {}) => {
    const s = NIGHT(n);
    p.rect(X - 4, Y - 4, w + 8, h + 9, INK);
    p.rect(X - 3, Y - 3, w + 6, h + 6, CREAM[3]);
    p.rect(X - 3, Y + h + 1, w + 6, 2, CREAM[1]);
    for (let y = 0; y < h; y++) slide(p, X, Y + y, w, s, 1 + (y / h) * 3);
    if (!n.dull)
      for (let i = 0; i < 9; i++)
        p.rect(X + 2 + rnd(i, 1, w) * (w - 4), Y + 2 + rnd(i, 2, w) * (h * 0.7), 1, 1, '#fff6df');
    if (!n.dull && o.moon) {
      p.oval(X + w * 0.7, Y + h * 0.32, 4, 4, '#ffe9a0');
      p.oval(X + w * 0.7 + 2, Y + h * 0.32 - 1, 3.4, 3.4, s[2]);
    }
    for (let x = 0; x < w; x++) {
      const H = 5 + sin(x * 0.2 + w) * 2;
      p.rect(X + x, Y + h - H, 1, H, n.snow ? '#8fa2c8' : '#17223a');
    }
    if (o.fog)
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) if (dot(x, y) < 0.5 + (y / h) * 0.3) p.set(X + x, Y + y, '#b9c3d4', 0.5);
    p.rect(X + round(w / 2) - 1, Y, 2, h, CREAM[3]);
    if (h > 26) p.rect(X, Y + round(h * 0.45), w, 2, CREAM[3]);
    /* curtains */
    if (c)
      for (const q of [0, 1])
        for (let i = 0; i < 9; i++) {
          const x = q ? X + w + 4 - i : X - 5 + i,
            H = h + 9 - (i > 6 ? 3 : 0);
          p.rect(x, Y - 5, 1, H, c[[0, 1, 2, 1, 0, 1, 2, 1, 0][i]]);
        }
    if (c) (p.rect(X - 9, Y - 8, w + 18, 3, INK), p.rect(X - 8, Y - 7, w + 16, 1, '#c98d1e'));
  };
  F.frame = (p, X, Y, w, h, c, f) => {
    p.rect(X - 1, Y - 1, w + 2, h + 2, INK);
    p.rect(X, Y, w, h, c || '#c98d1e');
    p.rect(X, Y, w, 1, '#ffe27a', 0.6);
    p.rect(X + 2, Y + 2, w - 4, h - 4, '#fff6df');
    f && f(X + 2, Y + 2, w - 4, h - 4);
  };
  F.rug = (p, cx, cy, rx, ry, c) => {
    p.oval(cx, cy + 1, rx + 1, ry + 1, INK, 0.4);
    p.oval(cx, cy, rx, ry, c[0]);
    p.oval(cx, cy, rx - 5, ry - 1.6, c[1]);
    p.oval(cx, cy, rx - 9, ry - 2.8, c[0]);
    if (c[2]) p.oval(cx, cy, rx - 16, ry - 4.4, c[2]);
  };
  /* a lamp hanging from the ceiling */
  F.lamp = (p, X, Y, c) => {
    p.rect(X, Y, 1, 11, INK);
    for (let j = 0; j < 9; j++) p.rect(X - 4 - j, Y + 11 + j, 9 + j * 2, 1, c[j < 2 ? 2 : j < 6 ? 1 : 0]);
    p.rect(X - 13, Y + 20, 27, 1, INK);
    p.rect(X - 3, Y + 20, 7, 3, '#fff2c4');
  };
  F.shelf = (p, X, Y, w, l) => {
    p.rect(X - 1, Y, w + 2, 4, INK);
    p.rect(X, Y + 1, w, 2, WOOD[3]);
    p.rect(X, Y + 1, w, 1, WOOD[4]);
    for (const x of [X + 5, X + w - 7]) p.rect(x, Y + 4, 2, 5, INK);
    for (const [x, f] of l) f(X + x, Y);
  };
  /* y is the shelf it stands on */
  F.books = (p, X, Y, n, seed = 1) => {
    for (let i = 0, x = X; i < n; i++) {
      const w = 3 + floor(rnd(i, seed, 1) * 2.9),
        h = 9 + floor(rnd(i, seed, 2) * 5),
        c = ['#c4453a', '#2f6d94', '#4b9150', '#c98d1e', '#7a4a8c', '#fff6df', '#33506e'][floor(rnd(i, seed, 3) * 7)];
      p.rect(x, Y - h - 1, w + 1, h + 1, INK);
      p.rect(x + 1, Y - h, w - 1, h, c);
      p.rect(x + 1, Y - h + 2, w - 1, 1, '#ffe27a', 0.7);
      x += w;
    }
  };
  F.jar = (p, X, Y, c, w = 8, h = 11, label) => {
    p.rect(X, Y - h, w, h, INK);
    p.rect(X + 1, Y - h + 3, w - 2, h - 4, c);
    p.rect(X + 1, Y - h + 3, 1, h - 5, '#ffffff', 0.5);
    p.rect(X + 1, Y - h + 1, w - 2, 2, '#c4453a');
    if (label) (p.rect(X + 1, Y - h + 5, w - 2, 4, '#fffaf0'), p.rect(X + 2, Y - h + 6, w - 4, 1, INK));
  };
  F.plant = (p, X, Y) => p.blit(T.plant(), X, Y - 32);
  const sprite = (w, h, f) => thing(w, h, f);
  /* a sofa from behind: what you'd see if you were stood at the back of the room */
  F.sofaBack = c =>
    sprite(124, 40, p => {
      p.soft([[62, 26, 56, 14]], [c[0], c[0], c[1], c[2], c[3]], { depth: 8 });
      p.rect(6, 17, 112, 19, c[1]);
      p.rect(6, 17, 112, 2, c[2]);
      p.rect(8, 13, 108, 5, c[2]);
      p.rect(10, 12, 104, 2, c[3]);
      for (const x of [2, 110]) {
        p.rect(x, 18, 12, 18, c[1]);
        p.rect(x, 17, 12, 3, c[3]);
        p.rect(x + (x > 50 ? 9 : 0), 20, 3, 16, c[0]);
      }
      p.rect(6, 33, 112, 3, c[0]);
      for (let i = 0; i < 5; i++) p.rect(22 + i * 19, 20, 1, 12, c[0], 0.6);
      p.rect(8, 36, 5, 3, WOOD[1]);
      p.rect(111, 36, 5, 3, WOOD[1]);
    });
  /* a sofa from the front, w across */
  F.sofa = (c, w = 86) =>
    sprite(w, 40, p => {
      p.rect(6, 4, w - 12, 20, c[1]);
      p.rect(7, 2, w - 14, 4, c[2]);
      p.rect(8, 2, w - 16, 1, c[3]);
      p.rect(w / 2 - 1, 5, 1, 17, c[0]);
      p.rect(6, 21, w - 12, 9, c[2]);
      p.rect(6, 21, w - 12, 2, c[3]);
      p.rect(w / 2 - 1, 21, 1, 9, c[0]);
      p.rect(6, 30, w - 12, 5, c[0]);
      for (const x of [2, w - 12]) {
        p.rect(x, 13, 10, 22, c[1]);
        p.oval(x + 5, 14, 5, 4, c[2]);
        p.rect(x + 2, 12, 5, 1, c[3]);
        p.rect(x, 33, 10, 2, c[0]);
      }
      p.rect(5, 35, 5, 3, WOOD[1]);
      p.rect(w - 10, 35, 5, 3, WOOD[1]);
    });
  F.table = (w, h, c = WOOD, cloth) =>
    sprite(w, h, p => {
      p.rect(5, 6, 4, h - 8, c[1]);
      p.rect(w - 9, 6, 4, h - 8, c[1]);
      p.rect(5, 6, 1, h - 8, c[3]);
      p.rect(w - 9, 6, 1, h - 8, c[3]);
      p.rect(2, 1, w - 4, 4, c[3]);
      p.rect(2, 1, w - 4, 1, c[4]);
      p.rect(2, 5, w - 4, 2, c[1]);
      if (cloth) {
        p.rect(2, 1, w - 4, 4, cloth[1]);
        p.rect(2, 1, w - 4, 1, cloth[2]);
        for (let x = 2; x < w - 2; x++)
          p.rect(x, 5, 1, 5 + abs((x % 12) - 6) * 0.7, floor(x / 4) % 2 ? cloth[0] : cloth[1]);
      }
    });
  /* a wooden chair, side on. It faces right */
  F.chair = (c = WOOD) =>
    sprite(24, 38, p => {
      p.rect(3, 2, 3, 33, c[2]);
      p.rect(3, 2, 1, 33, c[3]);
      p.rect(3, 6, 5, 2, c[1]);
      p.rect(3, 11, 5, 2, c[1]);
      p.rect(3, 20, 17, 4, c[3]);
      p.rect(3, 20, 17, 1, c[4]);
      p.rect(17, 24, 3, 11, c[1]);
      p.rect(5, 29, 13, 1, c[1]);
    });
  F.mug = (c = ['#2f6d94', '#4a90bd', '#82c0e0']) =>
    sprite(10, 9, p => {
      p.rect(1, 1, 6, 7, c[1]);
      p.rect(1, 1, 1, 7, c[2]);
      p.rect(6, 1, 1, 7, c[0]);
      p.rect(7, 3, 1, 1, c[1]);
      p.rect(8, 3, 1, 3, c[1]);
      p.rect(7, 5, 1, 1, c[1]);
    });

  E.kit = {
    spr,
    dot,
    slide,
    rects,
    look,
    IN,
    HOME,
    dim,
    man,
    bun,
    put,
    steam,
    glow,
    notes,
    note,
    F,
    R,
    WOOD,
    DARK,
    CREAM,
    RW,
    WALL,
    DEEP,
    RH,
    NIGHT,
    sprite,
    weather,
    tree,
    cloud,
    street,
    LIT
  };

  /* ---------- putting one up ----------
     R[k]: { shell, room, still(p, X, Y, n, e): what doesn't move, live(x, X, Y, t, e, n): what does }. wide: no house, only the outdoors, and it does it all itself.
     turn(e, line): somewhere else for that line, if there is somewhere. peek(e): the corner of it that goes on the card, as [x, y] in the room. card(p, w, h, n, e): or a picture of its own */
  const last = {};
  const keep = (slot, key, f) => {
    if (!last[slot] || last[slot][0] !== key) last[slot] = [key, f().canvas()];
    return last[slot][1];
  };
  /* round at somebody's, it's their room. Anything else is yours, whoever's brought the soup */
  const home = e => (e.book ? 'book' : e.k === 'friend' ? e.who : e.k);
  const place = (e, line) => {
      const k = home(e),
        r = R[k] || R.early,
        o = r.turn && r.turn(e, line);
      return R[o] ? o : R[k] ? k : 'early';
    },
    inside = (p, X, Y, r, n, e) => {
      room(p, X, Y, r.room);
      r.still(p, X, Y, n, e);
      const l = r.lamp || [160, 24, 170];
      cosy(p, X, Y, l[0], l[1], l[2], r.dark, r.tint);
    };
  E.show = e => {
    E.on = e;
    E.say = '';
    E.line = 0;
    const g = W.g,
      n = weather(g),
      t0 = W.t;
    let at = '',
      since = -9;
    W.scene = {
      id: 'eve',
      away: 1,
      inside: 1,
      hear: '',
      mood: 'night',
      w: 900,
      h: 400,
      se: ['spring', 'summer', 'autumn', 'winter'][n.se],
      screen(x, w, h, T1) {
        const t = T1 - t0,
          k = place(e, E.line),
          r = R[k],
          fy = round(h * (h < 300 ? 0.645 : 0.7)),
          X = round((w - RW) / 2),
          Y = fy - RH,
          key = [w, h, k, e.i, e.m, g.day].join();
        if (k !== at) {
          if (at) since = t;
          at = k;
          /* what you can hear: audio.js. The band's only playing if you can see it */
          this.hear = r.hear || '';
          this.inside = r.wide ? 0 : 1;
          this.mood = k === 'dance' ? 'band' : 'night';
        }
        x.imageSmoothingEnabled = false;
        if (r.wide) r.wide(x, w, h, t, e, n, keep, key);
        else {
          put(
            x,
            keep('out', key, () => {
              const p = outside(w, h, fy, n);
              r.out && r.out(p, w, h, fy, n);
              return p;
            }),
            0,
            0
          );
          if (n.dull < 2 && !r.out) twinkle(x, w, fy * 0.5, t);
          if (n.k === 'rain' || n.k === 'snow')
            LL.Weather.fall(x, 0, 0, w, h, t, { k: n.k, most: n.k === 'rain' ? 130 : 80 });
          if (r.shell.chim !== 0)
            steam(x, X + round(RW * (r.shell.chim || 0.8)) + 7, Y - (r.shell.rh || 32) - 26, t, {
              n: 7,
              h: 34,
              c: '#aeb6cc',
              a: 0.34,
              s: 0.16,
              big: 4
            });
          put(
            x,
            keep('in', key, () => {
              const p = new Px(w, h);
              house(p, X, Y, r.shell, n);
              inside(p, X, Y, r, n, e);
              return p;
            }),
            0,
            0
          );
          r.live(x, X, Y, t, e, n);
        }
        /* somewhere else: the lights go down for a moment, and come up again */
        if (t - since < 0.7) {
          x.globalAlpha = 1 - (t - since) / 0.7;
          x.fillStyle = '#0b0818';
          x.fillRect(0, 0, w, h);
          x.globalAlpha = 1;
        }
      }
    };
  };
  /* a small window onto one, for its card. It's always their own front room, so nothing's given away. A bigger card sees more of it */
  E.peek = (e, w, h) => {
    const n = weather(W.g),
      r = R[home(e)] || R.early,
      c = document.createElement('canvas'),
      x = c.getContext('2d'),
      was = [E.line, E.say];
    c.width = w;
    c.height = h;
    x.imageSmoothingEnabled = false;
    if (r.card) {
      const p = new Px(w, h);
      r.card(p, w, h, n, e);
      put(x, p.canvas(), 0, 0);
      return c;
    }
    const [a0, b0, t = 1] = r.peek(e),
      a = round(a0 - (w - 78) / 2),
      b = round(b0 - (h - 46) / 2);
    E.line = -1;
    E.say = '';
    if (r.wide) {
      x.translate(-a, -b);
      r.wide(x, 400, 220, t, e, n, (slot, key, f) => f().canvas(), '');
    } else {
      const p = new Px(w, h);
      inside(p, -a, -b, r, n, e);
      put(x, p.canvas(), 0, 0);
      r.live(x, -a, -b, t, e, n);
    }
    [E.line, E.say] = was;
    return c;
  };
  const twinkle = (E.twinkle = (x, w, h, t) => {
    x.fillStyle = '#fff6df';
    for (let i = 0; i < 60; i++) {
      const b = (sin(t * (0.6 + rnd(i, 3, 90)) + i * 2) + 1) / 2;
      if (b < 0.24) continue;
      x.globalAlpha = 0.3 + b * 0.7;
      x.fillRect(round(rnd(i, 1, 90) * w), round(rnd(i, 2, 90) * h), 1, 1);
    }
    x.globalAlpha = 1;
  });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
