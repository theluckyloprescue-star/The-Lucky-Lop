/* The Lucky Lop: the world you walk about in. Map, movement, rabbits, people, weather and light. It reads the rules' state and never changes it. */
(LL => {
  const { Px, rnd, INK, WOOD } = LL,
    T = LL.T,
    S = globalThis.Sim,
    W = (LL.World = {}),
    SE = ['spring', 'summer', 'autumn', 'winter'],
    { floor, round, abs, sin, cos, min, max, hypot, random } = Math;
  /* the yard's being laid out */
  let laying = 0;
  const cache = new Map(),
    spr = (k, f) => {
      let c = cache.get(k);
      if (!c) {
        const p = f();
        c = p.canvas();
        /* what its windows look like with a light on inside: daylight.js */
        if (p.glass) c.lit = LL.Daylight.lit(p);
        /* what it's a picture of */
        c.what = k;
        cache.set(k, c);
      }
      /* and how to draw it again, for anybody who's looking at the yard from somewhere else: windowyard.js. Only for what's in the yard. f holds on to
         whatever it was made in, so one from an evening out or the bedtime window would keep all of that evening's pictures for good */
      if (laying && !c.how) c.how = f;
      return c;
    };
  W.spr = spr;
  const flipped = (k, c) => {
    const q = k + '~';
    let f = cache.get(q);
    if (!f) {
      f = document.createElement('canvas');
      f.width = c.width;
      f.height = c.height;
      const x = f.getContext('2d');
      x.translate(c.width, 0);
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      cache.set(q, f);
    }
    return f;
  };
  const shade = r =>
    spr('sh' + r, () =>
      new Px(r * 2 + 2, max(4, round(r * 0.7) + 2)).oval(
        r + 1,
        max(2, r * 0.35 + 1),
        r,
        max(1.4, r * 0.33),
        '#101c2c',
        0.3
      )
    );
  const words = (t, c = '#ffffff') =>
    spr('w' + c + t, () => {
      const p = new Px(LL.width(t) + 3, 12);
      LL.text(p, t, 1, 1, c);
      return p.outline(INK);
    });
  W.g = null;
  W.scene = null;
  W.view = { w: 480, h: 270 };
  W.cam = { x: 0, y: 0 };
  W.t = 0;
  W.min = 600;
  W.fx = [];
  W.npcs = [];
  W.buns = {};
  W.marks = [];
  W.quake = 0;
  W.calm = 0;
  W.wind = 0;
  W.grey = W.black = 0;

  /* ---------- the yard ---------- */
  const YW = 960,
    YH = 560,
    LW = 1440,
    PENS = (W.PENS = { A: [254, 104], B: [586, 104], C: [112, 104], D: [728, 104], E: [112, 306], X: [276, 300] }),
    PW = 120,
    PH = 92,
    SHX = 480,
    Gr = LL.Grow,
    dim = id => (id === 'X' ? [88, 54] : [PW, PH]);
  const penXY = (W.penXY = id => PENS[id] || PENS.X);
  W.extra = [];
  /* things rabbits sit in, on or next to, from props.js: {n: which, scene, x, y: where the rabbit's feet go, k: how big, flip, coat} */
  W.things = [];
  /* where to stand for a pen, how big it is, and where its little sign floats */
  W.penAt = id => {
    if (id === 'ivy') return { at: [396, 226], box: [384, 170, 88, 60], top: [424, 172] };
    if (id === 'Q') return { at: [214, 222], box: [92, 172, 108, 80], top: [146, 170] };
    /* inside the new arrivals cottage */
    if (id === 'N') return { at: [830, 718], box: [784, 666, 92, 42], top: [830, 640] };
    const [x, y] = penXY(id),
      [w, h] = dim(id);
    return { at: [x + w / 2, y + h + 14], box: [x - 4, y - 8, w + 8, h + 12], top: [x + w / 2, y - 26], low: y > 230 };
  };
  W.PLACE = {
    door: [SHX, 162],
    gate: [44, 228],
    sign: [330, 280],
    flowers: [392, 352],
    bed: [664, 352],
    beds2: [736, 352],
    heap: [882, 436],
    bench: [560, 352],
    cushion: [470, 340],
    stall: [150, 268]
  };
  /* the sign moves along a bit once there's a stall by the gate */
  W.signAt = g => (S.stallUp(g) ? 380 : 330);
  /* any number of paths at once, so there isn't a line across where two of them meet. list: [[where it goes], how wide] */
  const ways = (p, list, se, loose = 0) => {
    const c =
        se === 'winter' ? ['#8b8ea3', '#b3b8c8', '#cfd4de', '#e6e9ee'] : ['#9a7a58', '#bd9a6c', '#d3b384', '#e5cb9e'],
      /* how far each spot is from the nearest edge. Less than nothing is on a path */
      near = new Float32Array(p.w * p.h).fill(9),
      rough = (x, y) => (rnd(x >> 1, y >> 1, 7) - 0.5) * (loose ? 4.6 : 2.4),
      flat = [];
    for (const [pts, r] of list) {
      let x0 = 1e9,
        y0 = 1e9,
        x1 = -1e9,
        y1 = -1e9;
      for (const [a, b] of pts) {
        x0 = min(x0, a);
        y0 = min(y0, b);
        x1 = max(x1, a);
        y1 = max(y1, b);
      }
      const f = (x, y) => {
        let m = 1e9;
        for (let i = 0; i < pts.length - 1; i++) {
          const [a, b] = pts[i],
            [q, s] = pts[i + 1],
            L = (q - a) ** 2 + (s - b) ** 2 || 1,
            t = max(0, min(1, ((x - a) * (q - a) + (y - b) * (s - b)) / L));
          m = min(m, hypot(x - a - t * (q - a), (y - b - t * (s - b)) * 1.25));
        }
        return m - r;
      };
      for (let y = max(0, (y0 - r) | 0); y < min(p.h, y1 + r); y++)
        for (let x = max(0, (x0 - r) | 0); x < min(p.w, x1 + r); x++) {
          const k = y * p.w + x;
          near[k] = min(near[k], f(x, y));
        }
      /* flat stones, here and there along it, on one side or the other */
      const long = pts.slice(1).map(([q, s], i) => hypot(q - pts[i][0], s - pts[i][1])),
        all = long.reduce((n, d) => n + d, 0);
      for (let i = 0; i < (loose ? 0 : all / 9); i++) {
        let d = rnd(i, 21, r + pts[0][0]) * all,
          j = 0;
        while (j < long.length - 1 && d > long[j]) d -= long[j++];
        const [a, b] = pts[j],
          [q, s] = pts[j + 1],
          L = long[j] || 1,
          o = (rnd(i, 22, r + pts[0][1]) - 0.5) * (r + 1),
          x = round(a + ((q - a) * d - (s - b) * o) / L),
          y = round(b + ((s - b) * d + (q - a) * o * 0.8) / L);
        if (f(x, y) + rough(x, y) < -4 && !flat.some(([a, b]) => abs(a - x) < 13 && abs(b - y) < 8)) flat.push([x, y]);
      }
    }
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        if (near[y * p.w + x] > 2) continue;
        const d = near[y * p.w + x] + rough(x, y);
        if (d < 0)
          p.set(
            x,
            y,
            d > -1.6 ? c[0] : d > -3 ? c[1] : rnd(x >> 1, y, 5) > 0.93 ? c[1] : rnd(x >> 1, y, 6) > 0.95 ? c[3] : c[2]
          );
      }
    for (const [x, y] of flat) {
      p.oval(x, y, 3, 1.8, c[0]);
      p.oval(x - 0.4, y - 0.6, 2.4, 1.4, c[3]);
    }
  };
  /* the same brush, moved: x and y are always places in the whole yard */
  const moved = (p, ox, oy) => ({
    w: ox + p.w,
    h: oy + p.h,
    set: (x, y, c, a) => p.set((x | 0) - ox, (y | 0) - oy, c, a),
    oval: (x, y, a, b, c, o) => p.oval(x - ox, y - oy, a, b, c, o)
  });
  /* where all the paths go: [[the points along one], how wide] */
  W.ways = (g, lack) => {
    const gx = S.halfOpen(g) && LL.Field.GATE[0],
      l = [
        [
          [
            [SHX, 150],
            [SHX, 232]
          ],
          11
        ],
        [
          [
            [-12, 228],
            [120, 226],
            [300, 224],
            [480, 226],
            [660, 224],
            [830, 228],
            [900, 228]
          ],
          12
        ],
        [
          [
            [172, 232],
            [172, 300]
          ],
          7
        ],
        ...Gr.paths(g.own),
        ...LL.Land.ways(g)
      ];
    /* nobody has walked to her cushion or the heap yet, on the first night */
    if (!lack)
      l.push(
        [
          [
            [SHX, 226],
            [474, 300],
            [470, 332]
          ],
          8
        ],
        [
          [
            [640, 228],
            [676, 276],
            [700, 312],
            [701, 366],
            [868, 430]
          ],
          8
        ]
      );
    /* once the old gate's open there's a path to it, and it goes off into the trees on the other side */
    if (gx)
      l.push([
        [
          [gx, -20],
          [gx, 228]
        ],
        8
      ]);
    return l;
  };
  const buildGround = (se, g, lack) => {
    const own = g.own,
      p = new Px(YW, YH);
    LL.grass(p, se);
    p.rect(0, 0, YW, 62, LL.SEASON[se].g[0], 0.55);
    LL.Yard.ground(p, se, g);
    const gx = S.halfOpen(g) && LL.Field.GATE[0],
      l = W.ways(g, lack);
    ways(p, LL.Yard.narrow(g, l), se, LL.Yard.is(g) < 2);
    W.paths = l;
    if (gx)
      for (let y = 0; y < 62; y++)
        for (let i = -17; i < 18; i++) p.set(gx + i, y, LL.SEASON[se].g[0], 0.6 * (1 - y / 62) * (1 - abs(i) / 18));
    if (own.garden) p.oval(742, 496, 108, 38, LL.SEASON[se].g[3], 0.3);
    if (!lack) p.oval(470, 344, 46, 15, LL.SEASON[se].g[0], 0.35);
    return p;
  };
  /* the ground past the hedge */
  const farGround = (se, g, ox, oy, w, h) => {
    const p = new Px(w, h),
      q = moved(p, ox, oy);
    LL.grass(q, se, ox, oy, w, h);
    if (oy < 62) p.rect(0, 0, w, 62 - oy, LL.SEASON[se].g[0], 0.55);
    for (const k in LL.Land.WILD) {
      const [a, b, c, d] = LL.Land.WILD[k];
      if (LL.Land.stage(g, k) < 1) LL.Land.rough(p, a - 6, b - 4, c + 12, d + 20, se, ox, oy);
    }
    ways(q, LL.Land.ways(g), se);
    return p;
  };
  /* drawn in three pieces, so that only the piece that has changed is drawn again. Only the newest is kept */
  const pieces = new Map();
  let whole = null,
    wholeKey = '';
  const groundFor = (se, g, lack) => {
    const Ld = LL.Land,
      [w, h] = Ld.size(g),
      st = k => Ld.stage(g, k),
      k2 = Ld.key(g),
      ka =
        'a' +
        se +
        Gr.key(g.own, g.specs) +
        k2.slice(0, 2) +
        (S.halfOpen(g) ? 'gate' : '') +
        'l' +
        LL.Yard.is(g) +
        (lack ? 'bare' : ''),
      kb = 'b' + se + k2 + st('meadow') + w,
      kc = 'c' + se + k2 + st('field') + st('orchard') + w + h,
      key = ka + kb + kc + LL.Yard.worn(g);
    if (key === wholeKey) return whole;
    const get = (k, f) => {
        if (!pieces.has(k)) pieces.set(k, f().canvas());
        return pieces.get(k);
      },
      c = document.createElement('canvas'),
      x = c.getContext('2d');
    c.width = w;
    c.height = h;
    x.drawImage(
      get(ka, () => buildGround(se, g, lack)),
      0,
      0
    );
    x.drawImage(
      get(kb, () => farGround(se, g, YW, 0, w - YW, YH)),
      YW,
      0
    );
    x.drawImage(
      get(kc, () => farGround(se, g, 0, YH, w, h - YH)),
      0,
      YH
    );
    LL.Yard.trod(x, g, se);
    /* in the opening, the finished yard is painted while the screen's dark, and kept until the last thing's gone up */
    for (const k of [...pieces.keys()]) if (![ka, kb, kc].includes(k) && !(lack && k + 'bare' === ka)) pieces.delete(k);
    whole = c;
    wholeKey = key;
    return c;
  };
  const trees = se => {
    const l = [],
      big = i => spr('tr' + se + (i % 6), () => LL.tree(se, 2 + (i % 6), 20 + (i % 6))),
      far = i =>
        spr('tf' + se + (i % 4), () => {
          const t = LL.tree(se, 30 + (i % 4), 17);
          LL.light(t, [0.72, 0.78, 0.92]);
          return t;
        }),
      bu = i => spr('bu' + se + (i % 5), () => LL.bush(se, 2 + (i % 5), 9 + (i % 3)));
    /* the ones right at the back, for when you look up */
    for (let i = 0; i < 17; i++) l.push([far(i + 1), 22 + i * 61, 6 + ((i * 17) % 9), 0.2]);
    /* they leave a gap behind the old gate */
    for (let i = 0; i < 17; i++) if (i !== 15) l.push([far(i), -8 + i * 61, 44 + ((i * 11) % 7), 0.5]);
    for (let i = 0; i < 18; i++) l.push([big(i), i === 16 ? 942 : 18 + i * 56, 69 + ((i * 13) % 7), 1 + i * 0.01]);
    for (const [x, y, i] of [
      [24, 330, 1],
      [18, 430, 3],
      [66, 500, 0],
      [932, 300, 2],
      [944, 392, 4],
      [918, 520, 1],
      [300, 536, 5],
      [770, 540, 3],
      [540, 548, 2]
    ])
      l.push([big(i), x, y, y, 14, 1]);
    for (let y = 104, i = 0; y < 548; y += 13, i++) {
      if (y < 204 || y > 262) l.push([bu(i), 3, y, y, 0]);
      l.push([bu(i + 2), 957, y, y, 0]);
    }
    for (let x = 16, i = 0; x < 950; x += 17, i++) l.push([bu(i * 3), x, 556 - (i % 2) * 3, 556, 0]);
    for (const [x, y, i] of [
      [44, 296, 4],
      [250, 272, 2],
      [590, 264, 3],
      [860, 300, 1],
      [150, 470, 0],
      [820, 500, 4]
    ])
      l.push([bu(i), x, y, y, 11, 1]);
    return l;
  };
  /* the spare crate: small, covered, and only ever for a night or two */
  const spare = (sc, put, se, x, y) => {
    const [w, h] = dim('X');
    sc.items.push({
      c: spr('xb' + se, () => {
        const q = new Px(w + 8, h + 34);
        LL.runParts.runBack(q, 4, 27, w, h, se);
        return q;
      }),
      x: x - 4,
      y: y - 27,
      z: y - 26
    });
    sc.items.push({
      c: spr('xf', () => {
        const q = new Px(w + 8, h + 34);
        LL.runParts.runFront(q, 4, 27, w, h);
        return q;
      }),
      x: x - 4,
      y: y - 27,
      z: y + h + 1
    });
    sc.items.push({ c: spr('xc', () => Gr.cover()), x: x - 4, y: y - 29, z: y + h + 2 });
    sc.solids.push([x - 4, y - 24, w + 8, h + 26]);
    put(
      spr('hide', () => T.hide()),
      x + 22,
      y + 26,
      y + 2,
      14
    );
  };
  /* everything bigger that has been bought, each with its own place */
  const grown = (sc, put, se, own, g) => {
    const b = Gr.built(own, g.specs),
      A = Gr.AT,
      house = (k, c, w, deep = 40) => {
        const [x, y] = A[k];
        put(c, x, y, y, w >> 1);
        sc.solids.push([x - w / 2, y - deep, w, deep]);
        return [x, y];
      };
    if (own.solar) sc.items.push({ c: spr('solar', () => Gr.solar()), x: SHX - 50, y: 49, z: 150.6 });
    if (own.aircon) sc.items.push({ c: spr('cool', () => Gr.cool()), x: SHX + 30, y: 122, z: 150.6 });
    if (b.shop) {
      const [x, y] = house(
        'shop',
        spr('gshop' + se, () => LL.shopHouse(se)),
        80
      );
      sc.lamps.push([x - 14, y - 50]);
      if (g.ch > 3 || g.won)
        for (const [a, c] of [
          [64, '#ee4630'],
          [186, '#4a90bd']
        ])
          put(
            spr('tab' + c, () => LL.stallTable(c)),
            a,
            y + 14,
            y + 14,
            16,
            26
          );
    }
    if (b.van) {
      const [x, y] = A.van;
      put(
        spr('van', () => Gr.van()),
        x,
        y,
        y,
        40
      );
      sc.solids.push([x - 43, y - 22, 86, 22]);
    }
    if (b.hut) {
      const [x, y] = house(
        'hut',
        spr('ghut' + se, () => Gr.hut(se)),
        74
      );
      sc.lamps.push([x - 16, y - 46]);
    }
    if (b.spec) {
      const [x, y] = house(
        'spec',
        spr('g' + b.spec + se, () => Gr[b.spec](se)),
        b.spec === 'barn' ? 104 : 92
      );
      sc.lamps.push([x - 26, y - 50], [x + 26, y - 50]);
    }
    if (b.shop && b.hut && (g.ch > 3 || g.won)) {
      for (const x of [192, 354])
        put(
          spr('bpost', () =>
            LL.thing(6, 46, p => {
              p.rect(1, 1, 3, 44, WOOD[2]);
              p.rect(1, 1, 1, 44, WOOD[4]);
            })
          ),
          x,
          452,
          452,
          3,
          8
        );
      sc.items.push({ c: spr('bunt', () => Gr.bunting(162)), x: 193, y: 408, z: 452.5 });
    }
    if (b.garden) {
      const [x, y] = A.garden;
      for (const [a, c, n, w] of [
        [x - 62, y - 26, 1, 78],
        [x + 62, y - 26, 2, 78],
        [x - 80, y + 22, 3, 56],
        ...(g.beats.gopen ? [] : [[x + 80, y + 22, 4, 56]])
      ])
        put(
          spr('bord' + se + n, () => Gr.border(se, n, w)),
          a,
          c,
          c,
          0,
          w - 12
        );
      put(
        spr('arch' + se, () => Gr.arch(se)),
        x,
        y - 32,
        y - 32,
        0
      );
      sc.solids.push([x - 28, y - 37, 8, 6], [x + 20, y - 37, 8, 6]);
      put(
        spr('seat', () => Gr.seat()),
        x,
        y + 36,
        y - 6,
        0
      );
      put(
        spr('gsign', () => Gr.gsign()),
        x - 62,
        y - 48,
        y - 48,
        0,
        10
      );
      put(
        spr('bath', () => Gr.bath()),
        x + 62,
        y + 4,
        y + 4,
        8,
        14
      );
    }
  };
  const layYard = () => {
    const g = W.g,
      se = SE[S.season(g.day)],
      own = g.own,
      st = g.style || {},
      /* what the first delivery hasn't brought yet. 4: there's nothing for rabbits at all. 3: the pen's up. 2: there's a hutch in it. 1: there's a food store */
      lack = W.lack ?? (S.bare(g) ? 4 : 0),
      [fullW, fullH] = LL.Land.size(g),
      near = k => LL.Land.near(g, k),
      sc = {
        id: 'yard',
        w: fullW,
        h: fullH,
        head: 34,
        se,
        items: [],
        solids: [
          [-40, 0, LW + 80, 94],
          [SHX - 58, 100, 116, 50],
          [-30, 100, 34, 104],
          [-30, 252, 34, 290]
        ],
        lamps: []
      };
    sc.ground = groundFor(se, g, lack);
    sc.lack = lack;
    const put = (c, x, y, z = y, sh = 0, solid) => {
      const a = { c, x: round(x - c.width / 2), y: round(y - c.height + 2), z, sh, cx: x, cy: y };
      sc.items.push(a);
      if (solid) {
        const w = solid === 1 ? 12 : solid;
        sc.solids.push([x - w / 2, y - 5, w, 6]);
      }
      return a;
    };
    for (const a of trees(se)) {
      /* the bush by the gate, where the stall goes */
      if (a[1] === 250 && a[2] === 272 && S.stallUp(g)) continue;
      if (near('meadow') && ((a[1] === 957 && a[2] > 198 && a[2] < 264) || a[1] === 932)) continue;
      if (near('field') && ((a[3] === 556 && a[1] > 450 && a[1] < 510) || (a[1] === 540 && a[2] === 548))) continue;
      if (LL.Yard.gap(g, a[1], a[3])) continue;
      if (!a[4] || !Gr.off(own, a[1], a[2])) {
        const b = put(...a);
        /* the hedge down each side keeps the low sun off, the way a hedge does */
        if (a[1] === 3 || a[1] === 957) b.cast = 14;
      }
    }
    for (let x = 0; x < YW; x += 80)
      put(
        spr('wa' + se + (x % 240), () => LL.wall(80, se, x % 240)),
        x + 40,
        82,
        70
      );
    LL.Field.gate(g, put, spr, se);
    const k = se + JSON.stringify(st);
    put(
      spr('shed' + k, () => {
        const p = LL.shed(se, st);
        if (st.extra) {
          const q = new Px(p.w + 10, p.h + 8);
          q.blit(p, 5, 0);
          q.glass = p.glass.map(g => ({ ...g, x: g.x + 5 }));
          LL.deco(q, st.extra, 64, 122);
          return q;
        }
        return p;
      }),
      SHX,
      150,
      150,
      54
    );
    for (const id in PENS) {
      const p = S.pen(g, id),
        [x, y] = PENS[id];
      if (id === 'X') {
        if (p) spare(sc, put, se, x, y);
        continue;
      }
      if (lack > 3) continue;
      if (!p) {
        if ((g.build || []).some(b => b.k === 'run') && id === ['B', 'C', 'D', 'E'][S.has(g, 'run')])
          for (const [a, b] of [
            [0, 0],
            [PW, 0],
            [0, PH],
            [PW, PH]
          ])
            put(
              spr('peg', () =>
                LL.thing(5, 12, q => {
                  q.rect(1, 1, 3, 10, WOOD[2]);
                  q.rect(1, 1, 3, 2, '#ee4630');
                })
              ),
              x + a,
              y + b,
              y + b
            );
        continue;
      }
      sc.items.push({
        c: spr('pb' + se, () => {
          const q = new Px(PW + 8, PH + 34);
          LL.runParts.runBack(q, 4, 27, PW, PH, se);
          return q;
        }),
        x: x - 4,
        y: y - 27,
        z: y - 26
      });
      sc.items.push({
        c: spr('pf', () => {
          const q = new Px(PW + 8, PH + 34);
          LL.runParts.runFront(q, 4, 27, PW, PH);
          return q;
        }),
        x: x - 4,
        y: y - 27,
        z: y + PH + 1
      });
      sc.solids.push([x - 4, y - 24, PW + 8, PH + 26]);
      const no = 'ABCDE'.indexOf(id) + 1;
      put(
        spr('pl' + no, () => Gr.plate(no)),
        x + 14,
        y + PH - 4,
        y + PH + 1.5
      );
      if (lack > 2) continue;
      put(
        spr('hu' + se, () => LL.hutch(se)),
        x + 33,
        y + 26,
        y + 2,
        26
      );
      if (own.comfort)
        put(
          spr('tunnel', () => LL.tunnel()),
          x + 34,
          y + 76,
          y + 70,
          17
        );
      else
        put(
          spr('hide', () => T.hide()),
          x + 24,
          y + 78,
          y + 72,
          14
        );
      const over =
        (own.cover || 0) > Object.keys(PENS).indexOf(id) ? 1 : S.weather(g).k !== 'sun' && g.tarp === g.day ? 2 : 0;
      if (over)
        sc.items.push({
          c: spr('cover' + over, () => {
            const q = new Px(PW + 6, 34);
            if (over < 2) {
              q.rect(1, 1, PW + 4, 31, '#d9eef6', 0.42);
              for (let i = 4; i < PW + 2; i += 6) {
                q.rect(i, 1, 1, 31, '#8fb6c8', 0.7);
                q.rect(i + 1, 1, 1, 31, '#ffffff', 0.35);
              }
              q.rect(0, 0, PW + 6, 2, '#8c97aa');
              q.rect(0, 31, PW + 6, 2, '#ffffff', 0.9);
              q.rect(0, 33, PW + 6, 1, '#66718a', 0.8);
              return q;
            }
            /* two bricks and a flowerpot */
            q.rect(2, 3, PW + 2, 29, '#3c6aa8');
            q.rect(2, 3, PW + 2, 2, '#6b95c9');
            for (let i = 12; i < PW - 8; i += 17) q.line(i, 5, i + 6, 31, '#2d5488');
            for (let i = 0; i < PW + 2; i += 4) q.rect(2 + i, 31 + ((i / 4) % 2), 4, 1, '#2d5488');
            for (const x of [6, PW - 12]) {
              q.rect(x, 1, 10, 5, '#b5533c');
              q.rect(x, 1, 10, 1, '#d97b5f');
            }
            q.rect(PW / 2 - 4, 0, 9, 2, '#d98452');
            q.rect(PW / 2 - 3, 2, 7, 6, '#c26a3c');
            return q.outline(INK);
          }),
          x: x - 3,
          y: y - 30,
          z: y + PH + 1.8
        });
      if ((own.shade || 0) > Object.keys(PENS).indexOf(id))
        sc.items.push({
          c: spr('sail', () => {
            const q = new Px(100, 40);
            for (let j = 0; j < 38; j++) q.rect(j * 0.5, 1 + j, 98 - j, 1, j % 6 < 3 ? '#fff6df' : '#8fd6f5');
            return q.outline(INK);
          }),
          x: x + 14,
          y: y - 28,
          z: y + PH + 2,
          a: 0.8
        });
    }
    LL.Yard.gate(sc, put, se, g, spr);
    put(
      spr('pbox', () => T.postbox()),
      66,
      206,
      206,
      8,
      1
    );
    for (const [x, y] of [
      [S.stallUp(g) ? 430 : 410, 250],
      [226, 250],
      [552, 250],
      [704, 250],
      [600, 380]
    ].slice(0, LL.Yard.lamps(g))) {
      put(
        spr('lamp', () => LL.lamp()),
        x,
        y,
        y,
        4,
        8
      );
      sc.lamps.push([x, y - 46]);
    }
    if (g.opening >= 6 || g.day > 2)
      put(
        spr(g.ch > 1 ? 'sign' : 'hsign', () => (g.ch > 1 ? LL.sign() : LL.handSign())),
        W.signAt(g),
        268,
        268,
        20,
        40
      );
    const fb = g.beats.gopen ? [800, 502] : [392, 334];
    const fl = g.beats.flowers ? 1 : 0;
    W.flowerAt = fb;
    put(
      spr('fbed' + se + fl, () => T.flowerbed(se, fl)),
      fb[0],
      fb[1],
      fb[1],
      0,
      40
    );
    if (!fl && g.opening >= 9)
      put(
        spr('fpots', () => T.pots()),
        fb[0] - 2,
        fb[1] + 14,
        fb[1] + 14,
        0,
        0
      );
    if (!lack) LL.herYard(g, put, spr);
    LL.myYard(g, put, spr, sc);
    LL.halfYard(g, put, spr);
    LL.gateYard(g, put, spr, sc);
    LL.myPatch(g, put, spr, sc);
    LL.landSign(g, put, spr, sc);
    put(
      spr('bench', () => T.bench()),
      560,
      336,
      336,
      24,
      52
    );
    if (own.greensbed)
      put(
        spr('bed' + se, () => LL.bed(se)),
        664,
        334,
        334,
        24,
        50
      );
    if (own.beds) {
      put(
        spr('bed' + se, () => LL.bed(se)),
        736,
        334,
        334,
        24,
        50
      );
      put(
        spr('bed' + se, () => LL.bed(se)),
        800,
        334,
        334,
        24,
        50
      );
    }
    if (!lack)
      put(
        spr('heap' + (g.muckpile > 6 ? 1 : 0), () => T.heap(g.muckpile > 6 ? 1 : 0)),
        882,
        420,
        420,
        20,
        42
      );
    if (lack < 2) LL.Land.stores(sc, put, se, g, spr);
    LL.Land.workAt(g, put, spr);
    if (!lack && (!LL.Main || !LL.Main.barrow || LL.UI.onTitle))
      put(
        spr('barrow', () => LL.barrow()),
        836,
        416,
        416,
        14,
        26
      );
    if (LL.Land.special) LL.Land.special(put, g, spr, sc);
    if (LL.Land.tools) LL.Land.tools(put, g, spr);
    if (!lack && se !== 'winter' && S.weather(g).k !== 'rain')
      put(
        spr('wash', () => LL.washing()),
        ...(own.shop && own.hut && g.ch >= 4 ? [548, 412, 412] : [300, 424, 424]),
        32,
        66
      );
    if (own.camera)
      put(
        spr('cam', () =>
          LL.thing(16, 40, p => {
            p.rect(7, 12, 2, 26, WOOD[1]);
            p.rect(2, 3, 12, 9, '#47506a');
            p.oval(5, 7, 2.6, 2.6, '#8fd6f5');
            p.rect(11, 4, 2, 2, '#ee4630');
          })
        ),
        96,
        262,
        262,
        5,
        8
      );
    grown(sc, put, se, own, g);
    LL.Land.yard(sc, put, se, g, spr);
    LL.Land.pebbles && LL.Land.pebbles(put, g);
    LL.Land.little && LL.Land.little(sc, put, se, g);
    {
      const j = !g.over && g.opening >= 9 && S.jar(g);
      if (j)
        put(
          spr('jar' + round(j.f * 17), () => LL.Land.jar(j.f)),
          527,
          166,
          166,
          9,
          16
        );
    }
    LL.Yard.put(sc, put, se, g, spr);
    for (let i = 0; i < LL.Yard.tufts(g); i++) {
      const x = 20 + rnd(i, 51) * 920,
        y = 262 + rnd(i, 52) * 260;
      if (sc.solids.some(s => x > s[0] - 8 && x < s[0] + s[2] + 8 && y > s[1] - 4 && y < s[1] + s[3] + 10)) continue;
      if (hypot(x - 470, (y - 340) * 2) < 56 || (own.garden && hypot(x - 742, (y - 500) * 1.6) < 80)) continue;
      put(
        i % 3
          ? spr('tu' + se + (i % 7), () => LL.tuft(se, i % 7))
          : spr('fl' + se + (i % 5), () => LL.flowers(se, i % 5)),
        x,
        y,
        y - 2
      );
    }
    sc.items.sort((a, b) => a.z - b.z);
    return grid(sc);
  };
  const yard = () => {
    laying++;
    try {
      return layYard();
    } finally {
      laying--;
    }
  };
  W.yardScene = yard;

  /* ---------- the office, inside the shed ---------- */
  const OW = 500,
    OH = 268,
    OP = (W.OPLACE = {
      board: [86, 128],
      trophies: [408, 128],
      computer: [248, 168],
      phone: [212, 166],
      book: [300, 168],
      kettle: [140, 153],
      ivy: [420, 214],
      door: [250, 246],
      window: [240, 128]
    });
  const office = () => {
    const g = W.g,
      fit = !!g.own.fitout,
      st = g.style || {},
      wall = LL.PAINT[st.room || 'sage'],
      sc = {
        id: 'office',
        w: OW,
        h: OH,
        se: SE[S.season(g.day)],
        inside: 1,
        items: [],
        solids: [
          [-20, 0, OW + 40, 118],
          [-20, 118, 32, 200],
          [OW - 12, 118, 40, 200],
          [-20, OH - 14, 258 + 0, 30],
          [272, OH - 14, 260, 30],
          [160, 118, 176, 38],
          [122, 118, 36, 26]
        ],
        lamps: []
      };
    sc.ground = spr('of' + fit + (st.room || '') + g.day * 0, () => {
      const p = new Px(OW, OH);
      if (fit) {
        p.rect(0, 0, OW, 112, wall[2]);
        for (let x = 0; x < OW; x += 24) p.rect(x, 0, 12, 112, wall[3], 0.4);
        p.rect(0, 104, OW, 9, '#f4ead2');
        p.rect(0, 112, OW, 3, '#b9a583');
        LL.planks(p, 0, 115, OW, OH - 115, ['#6b4a3a', '#8b6248', '#a87a58', '#bd9069'], 0, 13);
        for (const [a, b] of [[250, 157]]) p.rect(a - 84, b - 3, 168, 7, '#1c1420', 0.28);
        p.oval(250, 212, 62, 22, '#97302a');
        p.oval(250, 212, 58, 19, '#c4453a');
        p.oval(250, 212, 46, 13, '#e0705c');
        p.oval(250, 212, 40, 10, '#c4453a');
      } else {
        LL.planks(p, 0, 0, OW, 112, WOOD, 1, 11);
        for (const x of [0, 164, 332, 494]) {
          p.rect(x, 0, 6, 112, WOOD[1]);
          p.rect(x, 0, 1, 112, WOOD[3]);
        }
        p.rect(0, 108, OW, 5, WOOD[0]);
        for (let y = 113; y < OH; y++)
          for (let x = 0; x < OW; x++)
            p.set(
              x,
              y,
              rnd(x >> 1, y >> 1, 9) > 0.9 ? '#8b8790' : rnd(x >> 3, y >> 3, 8) > 0.8 ? '#777480' : '#7f7c87'
            );
        for (let i = 0; i < 70; i++) p.rect(rnd(i, 1, 4) * OW, 118 + rnd(i, 2, 4) * 140, 4, 1, '#d5a946');
      }
      p.rect(0, 0, 12, OH, '#50301f');
      p.rect(11, 0, 1, OH, WOOD[3]);
      p.rect(OW - 12, 0, 12, OH, '#50301f');
      p.rect(OW - 12, 0, 1, OH, WOOD[3]);
      p.rect(0, OH - 14, OW, 14, '#50301f');
      p.rect(0, OH - 14, OW, 1, WOOD[3]);
      p.rect(226, OH - 14, 48, 14, '#1b1420');
      p.rect(228, OH - 14, 44, 14, '#6b4a3a');
      p.rect(188, 12, 124, 84, INK);
      p.rect(189, 13, 122, 82, '#f4ead2');
      p.rect(195, 19, 110, 68, '#4a6b8f');
      p.rect(182, 94, 136, 5, '#d9c9ac');
      p.rect(182, 99, 136, 1, '#9a8566');
      return p;
    });
    const put = (c, x, y, z = y, sh = 0) =>
        sc.items.push({ c, x: round(x - c.width / 2), y: round(y - c.height + 2), z, sh, cx: x, cy: y }),
      tro = Object.keys(g.tro).length;
    sc.items.push({
      c: spr('board' + g.ch + fit, () => {
        const p = new Px(136, 82);
        p.rect(0, 0, 136, 82, INK);
        p.rect(1, 1, 134, 80, WOOD[3]);
        p.rect(5, 5, 126, 72, '#d2a46c');
        for (let i = 0; i < 90; i++) p.set(6 + rnd(i, 1) * 124, 6 + rnd(i, 2) * 70, i % 2 ? '#b98a55' : '#e3bd88');
        const P = [
          [8, 9],
          [50, 8],
          [92, 11],
          [28, 45],
          [72, 47]
        ];
        [
          [24, 12, 66, 11],
          [66, 11, 108, 14],
          [108, 14, 88, 50],
          [88, 50, 44, 48]
        ].forEach((a, i) => {
          if (i < g.ch) p.line(...a, '#c4453a');
        });
        P.forEach(([x, y], i) => {
          p.rect(x + 1, y + 1, 32, 26, '#111111', 0.25);
          p.rect(x, y, 32, 26, i < g.ch ? '#fffaf0' : '#cfbb94');
          if (i < g.ch) {
            for (let k = 0; k < 3; k++) p.rect(x + 4, y + 15 + k * 3, 24 - k * 5, 1, '#b9a583');
            p.oval(x + 16, y + 9, 4, 4, i < g.ch - 1 ? '#6cb36a' : '#ffd400');
          } else LL.text(p, '?', x + 14, y + 9, '#8a7b63');
          p.oval(x + 16, y + 1, 2, 2, '#ee4630');
        });
        return p;
      }),
      x: 18,
      y: 14,
      z: 1
    });
    sc.items.push({
      c: spr('troph' + JSON.stringify(g.tro), () => {
        const p = new Px(146, 100);
        for (let r = 0; r < 3; r++) {
          const y = 26 + r * 33;
          S.trophies(g)
            .slice(r * 9, r * 9 + 9)
            .forEach((t, i) =>
              p.blit(
                T.cup(g.tro[t[0]] ? ['gold', 'silver', 'bronze'][(i + r) % 3] : 'off', t[3]),
                round(i * 15.4) - 1,
                y - 24
              )
            );
          p.rect(0, y, 145, 5, INK);
          p.rect(1, y + 1, 143, 3, WOOD[3]);
          p.rect(1, y + 1, 143, 1, WOOD[4]);
        }
        return p;
      }),
      x: 344,
      y: 6,
      z: 1
    });
    /* every rosette you've got, pinned to one long ribbon */
    const lv = Sim.level(g);
    sc.items.push({ c: spr('lvrib' + lv, () => LL.levelRibbon(lv)), x: 316, y: 4, z: 1 });
    /* your mug, the key, and Brenda's mug once she's helping. It moves out when there's a hut for it to go in */
    const her = Sim.helper(g, 'brenda') ? 1 : 0,
      up = her && !g.own.hut ? 1 : 0;
    put(
      spr('keys' + her + up, () => LL.fortArt.hooks(her, up)),
      172,
      86,
      1
    );
    const dk = spr(fit ? 'desk' : 'crates', () => (fit ? T.desk() : T.crates()));
    put(dk, 248, 156, 156, 0);
    put(
      spr('pc', () => T.pc(1)),
      248,
      fit ? 112 : 114,
      156.1
    );
    put(
      spr('book', () => T.book()),
      304,
      fit ? 108 : 110,
      156.1
    );
    sc.phoneAt = [196, fit ? 108 : 110];
    put(
      spr('cab' + fit, () => T.cabinet(!!g.own.office)),
      140,
      142,
      142,
      20
    );
    put(
      spr('kettle', () => T.kettle()),
      140,
      90,
      142.1
    );
    put(
      spr('mat', () => T.mat()),
      250,
      254,
      120
    );
    if (fit) {
      put(
        spr('plant', () => T.plant()),
        30,
        146,
        146,
        9
      );
      sc.items.push({
        c: spr('shade', () => {
          const p = new Px(26, 14);
          p.rect(12, 0, 2, 5, INK);
          for (let j = 0; j < 7; j++) p.rect(8 - j, 5 + j, 10 + j * 2, 1, '#ffd400');
          return p.outline(INK);
        }),
        x: 237,
        y: 0,
        z: 1
      });
      sc.lamps.push([250, 30], [90, 120], [410, 120]);
    } else sc.lamps.push([250, 60]);
    put(
      spr('scrapt', () => T.scrapt()),
      76,
      146,
      146,
      20
    );
    /* the calendar, and everybody's photo, one under the other */
    const cal = LL.weeksOffice(g, put, spr);
    if (g.group && g.group.length && LL.groupFrame) {
      const q = g.group[g.group.length - 1];
      put(
        spr('grpf' + g.seed + q.day, () => LL.groupFrame(q)),
        171,
        cal ? 59 : 50,
        30,
        0
      );
    }
    sc.solids.push([54, 134, 44, 12]);
    /* Ivy's corner */ LL.herOffice(g, put, spr);
    LL.myOffice(g, put, spr, sc);
    LL.myTins(g, put, spr);
    LL.mySunday(g, put, spr);
    LL.myParcels(g, put, spr);
    LL.halfOffice(g, put, spr);
    LL.radioOffice(g, put, spr, sc);
    const iv = S.pen(g, 'ivy'),
      bi = boxOf('ivy');
    sc.ivy = { hay: bi.hay, water: bi.water, tray: bi.tray };
    if (S.pen(g, 'Q')) {
      sc.items.push({
        c: spr('qb', () => {
          const p = new Px(108, 80);
          p.rect(2, 16, 104, 62, INK);
          p.rect(3, 17, 102, 60, '#e9e0cc');
          for (let i = 0; i < 60; i++)
            p.rect(5 + rnd(i, 7) * 96, 20 + rnd(i, 8) * 52, 3, 1, i % 3 ? '#cfc4a8' : '#f0cf73');
          p.rect(3, 2, 102, 16, '#2a2136', 0.2);
          LL.mesh(p, 3, 2, 102, 16, 0.4);
          LL.beam(p, 3, 2, 102, 2);
          return p;
        }),
        x: 92,
        y: 172,
        z: 174
      });
      sc.items.push({
        c: spr('qf', () => {
          const p = new Px(108, 80);
          for (const X of [2, 104]) LL.beam(p, X, 2, 2, 74);
          LL.mesh(p, 3, 58, 102, 18, 0.3);
          LL.beam(p, 3, 56, 102, 2);
          LL.beam(p, 3, 75, 102, 2);
          return p;
        }),
        x: 92,
        y: 172,
        z: 251
      });
      sc.solids.push([90, 170, 112, 82]);
      put(
        spr('hide', () => T.hide()),
        118,
        208,
        196,
        0
      );
      sc.items.push({
        c: spr('qkit', () => {
          const p = new Px(34, 24);
          /* the notebook, on its string */
          p.line(8, 0, 6, 5, '#8a7b63');
          p.line(8, 0, 11, 5, '#8a7b63');
          p.rect(2, 5, 13, 16, '#97302a');
          p.rect(4, 6, 10, 14, '#fffaf0');
          for (let i = 0; i < 4; i++) p.rect(5, 9 + i * 3, 7 - (i % 2) * 2, 1, '#8a7b9a');
          for (let i = 0; i < 4; i++) p.rect(2, 7 + i * 4, 2, 1, '#e9e0cc');
          /* the soap, in a bottle with a pump */
          p.rect(24, 10, 8, 11, '#5bb0a0');
          p.rect(24, 10, 2, 11, '#8fd6c6');
          p.rect(25, 14, 6, 4, '#fffaf0');
          p.rect(27, 7, 2, 3, '#e9e0cc');
          p.rect(23, 5, 6, 2, '#e9e0cc');
          p.rect(20, 21, 14, 2, '#9a6638');
          p.outline(INK);
          return p;
        }),
        x: 158,
        y: 222,
        z: 252
      });
      if (S.has(g, 'quietroom'))
        sc.items.push(
          {
            c: spr('qroof', () => {
              const p = new Px(116, 34);
              for (let j = 0; j < 24; j++) p.rect(2, 2 + j, 112, 1, j < 2 ? '#7f8fd0' : j < 20 ? '#46549a' : '#39457f');
              for (let i = 0; i < 14; i++) {
                p.oval(6 + i * 8, 25, 4, 3, '#39457f');
                p.rect(2 + i * 8, 2, 1, 22, '#39457f', 0.5);
              }
              for (const [x, y] of [
                [12, 8],
                [27, 16],
                [44, 7],
                [63, 17],
                [80, 9],
                [98, 15],
                [106, 6]
              ]) {
                p.rect(x - 1, y, 3, 1, '#ffe58a');
                p.rect(x, y - 1, 1, 3, '#ffe58a');
              }
              p.outline(INK);
              return p;
            }),
            x: 88,
            y: 164,
            z: 174.5
          },
          {
            c: spr('shh', () => {
              const p = new Px(30, 20);
              p.rect(7, 0, 1, 5, '#8a7b63');
              p.rect(22, 0, 1, 5, '#8a7b63');
              p.rect(2, 5, 26, 13, '#fffaf0');
              LL.text(p, 'Shh', 8, 8, '#c4453a');
              p.outline(INK);
              return p;
            }),
            x: 130,
            y: 226,
            z: 252
          }
        );
    }
    /* what you have bought for the shed */ if (S.has(g, 'insulation'))
      sc.items.push({
        c: spr('insul', () => {
          const p = new Px(OW - 24, 11);
          p.rect(0, 0, OW - 24, 9, '#ee9fb8');
          for (let x = 0; x < OW - 24; x++) {
            p.rect(x, 0, 1, 2 + (x % 14 < 7 ? x % 14 : 13 - (x % 14)) / 3, '#ffc4d4');
            if (x % 14 === 13) p.rect(x, 0, 1, 9, '#c56f8c');
          }
          p.rect(0, 8, OW - 24, 1, '#c56f8c');
          p.rect(0, 9, OW - 24, 2, WOOD[2]);
          p.rect(0, 9, OW - 24, 1, WOOD[4]);
          return p;
        }),
        x: 12,
        y: 0,
        z: 0.5
      });
    if (S.has(g, 'fan'))
      put(
        spr('fan', () =>
          LL.thing(24, 38, p => {
            p.rect(11, 20, 2, 12, '#8c93a5');
            p.oval(12, 33, 7, 2.4, '#5a6072');
            p.oval(12, 32, 6, 1.6, '#8c93a5');
            p.oval(12, 12, 9.4, 9.4, '#5a6072');
            p.oval(12, 12, 8, 8, '#dfe7f2');
            for (let i = 0; i < 3; i++) {
              const a = i * 2.09 + 0.5;
              p.oval(12 + Math.cos(a) * 4, 12 + sin(a) * 4, 3, 3, '#8fd6f5');
            }
            p.oval(12, 12, 2, 2, '#ee4630');
            for (let i = -2; i < 3; i++) p.rect(12 + i * 3, 4 + abs(i), 1, 16 - abs(i) * 2, '#5a6072', 0.35);
          })
        ),
        214,
        248,
        248,
        9
      );
    sc.items.sort((a, b) => a.z - b.z);
    return grid(sc);
  };
  /* where you can walk, in squares. A place with walk: 1 is away from home, but you can still go where you like in it */
  const grid = (W.grid = sc => {
    const C = 8,
      gw = Math.ceil(sc.w / C),
      gh = Math.ceil(sc.h / C),
      a = new Uint8Array(gw * gh);
    for (const s of sc.solids)
      for (let j = max(0, floor((s[1] - 6) / C) - 1); j < min(gh, Math.ceil((s[1] + s[3]) / C) + 1); j++)
        for (let i = max(0, floor((s[0] - 10) / C) - 1); i < min(gw, Math.ceil((s[0] + s[2] + 2) / C) + 1); i++) {
          const x = i * C + 4,
            y = j * C + 4;
          if (x + 6 > s[0] && x - 6 < s[0] + s[2] && y + 2 > s[1] && y - 3 < s[1] + s[3]) a[j * gw + i] = 1;
        }
    for (let j = 0; j < gh; j++)
      for (let i = 0; i < gw; i++) {
        const x = i * C + 4,
          y = j * C + 4;
        if (x < 6 || y < 6 || x > sc.w - 4 || y > sc.h - 3) a[j * gw + i] = 1;
      }
    sc.grid = a;
    sc.gw = gw;
    sc.gh = gh;
    return sc;
  });
  const hit = (sc, x, y) => {
    if (sc.away && !sc.walk) return 0;
    for (const s of sc.solids || [])
      if (x + 6 > s[0] && x - 6 < s[0] + s[2] && y + 2 > s[1] && y - 3 < s[1] + s[3]) return 1;
    return x < 6 || y < 6 || x > sc.w - 4 || y > sc.h - 3;
  };
  W.hit = (x, y) => hit(W.scene, x, y);
  /* the shortest way across the squares, nearest first. The waiting squares are kept as a heap, so a long walk is as quick as a short one */
  const search = (G, gw, gh, s, e) => {
    const N = gw * gh,
      cost = new Float32Array(N).fill(1e9),
      from = new Int32Array(N).fill(-1),
      shut = new Uint8Array(N),
      ex = e % gw,
      ey = (e / gw) | 0,
      keys = [],
      nodes = [];
    const swap = (a, b) => {
      const k = keys[a],
        n = nodes[a];
      keys[a] = keys[b];
      nodes[a] = nodes[b];
      keys[b] = k;
      nodes[b] = n;
    };
    const push = (k, n) => {
      let i = keys.push(k) - 1;
      nodes.push(n);
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (keys[p] <= keys[i]) break;
        swap(i, p);
        i = p;
      }
    };
    const pop = () => {
      const n = nodes[0],
        k = keys.pop(),
        m = nodes.pop();
      if (keys.length) {
        keys[0] = k;
        nodes[0] = m;
        let i = 0;
        for (;;) {
          const l = i * 2 + 1,
            r = l + 1;
          let j = i;
          if (l < keys.length && keys[l] < keys[j]) j = l;
          if (r < keys.length && keys[r] < keys[j]) j = r;
          if (j === i) break;
          swap(i, j);
          i = j;
        }
      }
      return n;
    };
    cost[s] = 0;
    push(0, s);
    while (keys.length) {
      const c = pop();
      if (c === e) break;
      if (shut[c]) continue;
      shut[c] = 1;
      const cx = c % gw,
        cy = (c / gw) | 0;
      for (let j = -1; j <= 1; j++)
        for (let i = -1; i <= 1; i++) {
          if (!i && !j) continue;
          const X = cx + i,
            Y = cy + j;
          if (X < 0 || Y < 0 || X >= gw || Y >= gh) continue;
          const k = Y * gw + X;
          if (G[k] || (i && j && (G[cy * gw + X] || G[Y * gw + cx]))) continue;
          const q = cost[c] + (i && j ? 1.414 : 1);
          if (q < cost[k] - 0.001) {
            cost[k] = q;
            from[k] = c;
            push(q + hypot(X - ex, Y - ey), k);
          }
        }
    }
    return from;
  };
  /* the shortest way round things */
  W.route = (sc, x0, y0, x1, y1) => {
    if (!sc.grid) return [[x1, y1]];
    const C = 8,
      { gw, gh, grid: G } = sc,
      id = (x, y) => max(0, min(gh - 1, (y / C) | 0)) * gw + max(0, min(gw - 1, (x / C) | 0)),
      free = n => {
        if (!G[n]) return n;
        const cx = n % gw,
          cy = (n / gw) | 0;
        for (let r = 1; r < 14; r++) {
          let b = -1,
            bd = 1e9;
          for (let j = -r; j <= r; j++)
            for (let i = -r; i <= r; i++) {
              if (max(abs(i), abs(j)) !== r) continue;
              const X = cx + i,
                Y = cy + j;
              if (X < 0 || Y < 0 || X >= gw || Y >= gh || G[Y * gw + X]) continue;
              const d = i * i + j * j * (j > 0 ? 0.5 : 1.5);
              if (d < bd) {
                bd = d;
                b = Y * gw + X;
              }
            }
          if (b >= 0) return b;
        }
        return n;
      };
    /* start from the nearest square that can be stepped into without going through anything */
    const clear = n => {
        const X = (n % gw) * C + 4,
          Y = ((n / gw) | 0) * C + 4,
          k = Math.ceil(hypot(X - x0, Y - y0) / 2) || 1;
        for (let i = 1; i <= k; i++) if (hit(sc, x0 + ((X - x0) * i) / k, y0 + ((Y - y0) * i) / k)) return 0;
        return 1;
      },
      begin = n => {
        if (!G[n] && clear(n)) return n;
        const cx = n % gw,
          cy = (n / gw) | 0;
        let b = -1,
          bd = 1e9;
        for (let j = -3; j <= 3; j++)
          for (let i = -3; i <= 3; i++) {
            const X = cx + i,
              Y = cy + j,
              k = Y * gw + X;
            if (X < 0 || Y < 0 || X >= gw || Y >= gh || G[k]) continue;
            const d = hypot(X * C + 4 - x0, Y * C + 4 - y0);
            if (d < bd && clear(k)) {
              bd = d;
              b = k;
            }
          }
        return b < 0 ? free(n) : b;
      };
    const s = begin(id(x0, y0)),
      e = free(id(x1, y1));
    if (s === e) return [[x1, y1]];
    const from = search(G, gw, gh, s, e);
    if (from[e] < 0) return null;
    const r = [];
    for (let c = e; c !== s && c >= 0; c = from[c]) r.push([(c % gw) * C + 4, ((c / gw) | 0) * C + 4]);
    r.reverse();
    const o = [r[0]];
    for (let i = 1; i < r.length; i++) {
      const a = o[o.length - 1],
        b = r[i],
        nx = r[i + 1];
      if (
        nx &&
        Math.sign(nx[0] - b[0]) === Math.sign(b[0] - a[0]) &&
        Math.sign(nx[1] - b[1]) === Math.sign(b[1] - a[1]) &&
        abs(nx[0] - b[0]) === abs(b[0] - r[i - 1][0]) &&
        abs(nx[1] - b[1]) === abs(b[1] - r[i - 1][1])
      )
        continue;
      o.push(b);
    }
    if (!hit(sc, x1, y1)) o.push([x1, y1]);
    return o;
  };

  /* ---------- people ---------- */
  const human = (look, x, y) => ({
    look,
    x,
    y,
    dir: 'd',
    flip: 0,
    f: 0,
    ft: 0,
    move: 0,
    path: null,
    act: '',
    t: random() * 9,
    say: 0,
    sp: 96,
    carry: null,
    a: 1
  });
  W.player = human(null, SHX, 190);
  W.me = look => {
    W.player.look = LL.me(look);
    W.player.lk = LL.meKey(look);
    for (const k of [...cache.keys()]) if (k.startsWith('me:')) cache.delete(k);
  };
  const lookKey = h => {
    if (h.keyFor !== h.look) {
      h.keyFor = h.look;
      h.key = 'n:' + JSON.stringify(h.look) + ':';
    }
    return h.key;
  };
  const bunKey = (W.bunKey = (coat, sc) => 'r:' + JSON.stringify(coat) + sc + ':');
  /* drop the pictures of anybody who is no longer here. all: a different rescue has been opened */
  W.tidy = all => {
    const here = new Set(all || !W.g ? [] : W.g.rab.flatMap(r => [bunKey(r.coat, 0.64), bunKey(r.coat, 0.7)]));
    here.add(bunKey('ivy', 0.86));
    for (const k of [...cache.keys()])
      if (k.startsWith('n:') || (k.startsWith('r:') && ![...here].some(h => k.startsWith(h)))) cache.delete(k);
    LL.UI.forget(all);
  };
  const pframe = h => {
    const act = (h.umb ? 'umb' : '') + (h.act || (h.carry ? 'carry' : '')),
      f = h.move ? floor(h.ft * 8) % 4 : h.act === 'wave' ? floor(h.t * 5) % 4 : 0,
      bl = !h.move && (h.nap || h.t % 3.4 < 0.12) ? 1 : 0,
      say = h.say && floor(h.t * 8) % 2 ? 1 : 0,
      d = h.dir === 'l' ? 'r' : h.dir,
      k = (h.id ? lookKey(h) : 'me:' + (h.lk || '')) + d + f + act + say + bl,
      c = spr(k, () => LL.walker(h.look, d, f, act, say, bl));
    return h.dir === 'l' ? flipped(k, c) : c;
  };
  /* the top of somebody's umbrella, and the inside of it, for behind their head. n.umb: which one they've got, from 1 */
  const gamp = n => {
    const d = n.dir === 'l' || n.dir === 'r' ? 'r' : 'd';
    return ['over', 'under'].map(h => {
      const k = 'umb' + h + n.umb + d,
        c = spr(k, () => LL.umbrella(n.umb - 1, d)[h]);
      return n.dir === 'l' ? flipped(k, c) : c;
    });
  };
  const step = (h, dt, vx, vy) => {
    const m = hypot(vx, vy);
    h.t += dt;
    h.move = m > 0.12 && !h.act ? 1 : 0;
    if (!h.move) return;
    if (m > 1) {
      vx /= m;
      vy /= m;
    }
    const sp = h.sp * (h.carry ? 0.62 : 1) * (h.slow || 1) * (h.path ? 1 - 0.14 * abs(vy) : 1);
    h.ft += (dt * max(0.6, min(1, m)) * sp) / 92;
    /* somebody walking corner to corner on the slant faces one way the whole time, and doesn't keep changing their mind */
    const side = h.dir === 'l' || h.dir === 'r',
      k = h.path ? (side ? 0.75 : 1.35) : 1.05;
    if (abs(vx) > abs(vy) * k) h.dir = vx > 0 ? 'r' : 'l';
    else h.dir = vy > 0 ? 'd' : 'u';
    const nx = h.x + vx * sp * dt,
      sc = W.scene;
    if (h.ghost || !hit(sc, nx, h.y)) h.x = nx;
    else if (abs(vx) > 0.3)
      for (const q of vy > 0 ? [1, -1] : [-1, 1])
        if (!hit(sc, nx, h.y + q * 5)) {
          h.y += q * 40 * dt;
          break;
        }
    const ny = h.y + vy * sp * (h.path ? 1 : 0.86) * dt;
    if (h.ghost || !hit(sc, h.x, ny)) h.y = ny;
    else if (abs(vy) > 0.3)
      for (const q of vx > 0 ? [1, -1] : [-1, 1])
        if (!hit(sc, h.x + q * 7, ny)) {
          h.x += q * 40 * dt;
          break;
        }
    const q = floor(h.ft * 4);
    if (q !== h.lastStep) {
      h.lastStep = q;
      if (h === W.player) {
        W.sound && W.sound(W.scene.inside ? 'stepin' : 'step');
        if (!W.scene.inside && random() < 0.5) W.puff(h.x, h.y, 1);
      }
    }
  };
  const follow = (h, dt) => {
    if (!h.path) return 0;
    const n = h.path[0];
    if (!n) {
      h.path = null;
      h.move = 0;
      const f = h.then;
      h.then = null;
      f && f();
      return 0;
    }
    const dx = n[0] - h.x,
      dy = n[1] - h.y,
      d = hypot(dx, dy);
    /* turn exactly at the corners: some of the gaps are only just wide enough */ if (d <= max(1, h.sp * dt * 1.05)) {
      h.x = n[0];
      h.y = n[1];
      h.path.shift();
      return follow(h, dt);
    }
    const bx = h.x,
      by = h.y;
    step(h, dt, dx / d, dy / d);
    h.stuck = hypot(h.x - bx, h.y - by) < 0.1 ? (h.stuck || 0) + dt : 0;
    if (h.stuck > 0.3) {
      h.stuck = 0;
      /* caught on something: find another way, a few times, before giving up */ const e =
          h.path && h.path[h.path.length - 1],
        r = e && (h.tries = (h.tries || 0) + 1) < 5 ? W.route(W.scene, h.x, h.y, e[0], e[1]) : null;
      if (r) h.path = r;
      else {
        h.tries = 0;
        h.path = null;
        h.move = 0;
        const f = h.then;
        h.then = null;
        f && f();
      }
    }
    return 1;
  };
  /* cut the corners wherever there's nothing in the way, so nobody walks like the squares on a board */
  const straight = (sc, x, y, l) => {
    const open = (a, b, c, d) => {
        const n = Math.ceil(hypot(c - a, d - b) / 3) || 1;
        for (let i = 1; i < n; i++) {
          const X = a + ((c - a) * i) / n,
            Y = b + ((d - b) * i) / n;
          if (hit(sc, X, Y) || hit(sc, X - 2, Y) || hit(sc, X + 2, Y) || hit(sc, X, Y - 2) || hit(sc, X, Y + 2))
            return 0;
        }
        return 1;
      },
      o = [];
    let i = 0;
    while (i < l.length) {
      let j = l.length - 1;
      while (j > i && !open(x, y, ...l[j])) j--;
      o.push(l[j]);
      [x, y] = l[j];
      i = j + 1;
    }
    return o;
  };
  /* nobody walks through anybody who's standing about: they step round them, behind or in front */
  const around = (h, l) => {
    if (h === W.player || !l.length) return l;
    const end = l[l.length - 1],
      still = [...W.npcs.filter(n => n !== h && n.where === W.scene.id && !n.path), W.player].filter(
        m => hypot(m.x - end[0], m.y - end[1]) > 16 && hypot(m.x - h.x, m.y - h.y) > 16
      ),
      o = [];
    let [a, b] = [h.x, h.y];
    for (const [c, d] of l) {
      const L = (c - a) ** 2 + (d - b) ** 2 || 1,
        meet = [];
      for (const m of still) {
        const t = ((m.x - a) * (c - a) + (m.y - b) * (d - b)) / L;
        if (t <= 0 || t >= 1) continue;
        const Y = b + (d - b) * t;
        if (hypot(m.x - a - (c - a) * t, m.y - Y) > 14) continue;
        const up = Y <= m.y ? -1 : 1,
          s = [up, -up].find(s => !hit(W.scene, m.x, m.y + s * 17));
        if (s) meet.push([t, m.x, m.y + s * 17]);
      }
      meet.sort((p, q) => p[0] - q[0]);
      o.push(...meet.map(p => [p[1], p[2]]), [c, d]);
      [a, b] = [c, d];
    }
    return o;
  };
  W.walk = (h, x, y, then) => {
    const r = W.route(W.scene, h.x, h.y, x, y);
    if (!r) {
      then && then();
      return;
    }
    h.path = around(h, straight(W.scene, h.x, h.y, r));
    h.tries = 0;
    h.then = then || null;
  };
  W.person = (id, look, x, y, scene = 'yard') => {
    const h = human(LL.who(look), x, y);
    h.id = 'n:' + id + ':';
    h.name = id;
    h.sp = 58;
    h.where = scene;
    W.npcs.push(h);
    return h;
  };
  W.gone = id => {
    W.npcs = W.npcs.filter(n => n.name !== id);
  };
  W.npc = id => W.npcs.find(n => n.name === id);

  /* ---------- rabbits ---------- */
  const POSE = {
    side: [
      ['side', {}],
      ['side', { breath: 1.6 }],
      ['side', { twitch: 1 }]
    ],
    front: [
      ['front', {}],
      ['front', { breath: 1.6 }],
      ['front', { twitch: 1 }]
    ],
    munch: [
      ['side', { nod: 2 }],
      ['side', { nod: 4 }]
    ],
    loaf: [
      ['loaf', {}],
      ['loaf', { breath: 1.5 }]
    ],
    shut: [
      ['loaf', { eyes: 'shut' }],
      ['loaf', { eyes: 'shut', breath: 1.5 }]
    ],
    half: [
      ['loaf', { eyes: 'half' }],
      ['loaf', { eyes: 'half', breath: 1.5 }]
    ],
    flop: [
      ['flop', {}],
      ['flop', { breath: 1.8 }]
    ],
    eat: [
      ['eat', {}],
      ['eat', { dip: 1.6 }]
    ],
    wash: [
      ['wash', {}],
      ['wash', { nod: 1.8 }],
      ['wash', {}],
      ['wash', { nod: -1.8 }]
    ],
    stand: [
      ['stand', {}],
      ['stand', { breath: 1.6 }]
    ],
    back: [['back', {}]],
    hop1: [['hop1', {}]],
    hop2: [['hop2', {}]],
    chin: [
      ['side', { nod: 1 }],
      ['side', { nod: 3 }]
    ],
    happy: [
      ['front', { eyes: 'happy' }],
      ['front', { eyes: 'happy', breath: 1.6 }]
    ]
  };
  class Bun {
    constructor(r, sc = 0.64) {
      this.r = r;
      this.sc = sc;
      this.x = this.y = 0;
      this.z = 0;
      this.flip = 0;
      this.pose = 'side';
      this.t = random() * 2;
      this.a = random() * 9;
      this.cue = 3 + random() * 5;
      this.hops = [];
    }
    frame() {
      const L = POSE[this.pose] || POSE.side;
      let i = 0;
      if (this.pose === 'munch' || this.pose === 'eat' || this.pose === 'wash' || this.pose === 'chin')
        i = floor(this.a * (this.r.id === 'ivy' ? 9 : 6)) % L.length;
      else if (L.length > 1) {
        i = floor(this.a * 1.3) % 2;
        if (L.length > 2 && floor(this.a * 9) % 5 === 0 && floor(this.a / 1.1) % 2) i = 2;
      }
      /* a head over on one side only shows from the front */
      const a = LL.tilt(this.r),
        lean = a && (L[i][0] === 'front' || (a > 0.4 && ['side', 'loaf'].includes(L[i][0]))) ? a : 0,
        k = bunKey(this.r.coat, this.sc) + this.pose + i + (lean ? 't' + lean : ''),
        c = spr(k, () =>
          LL.rabbit(this.r.coat, lean ? 'front' : L[i][0], this.sc, {
            ...L[i][1],
            ...(lean ? { tilt: lean, ...(lean > 0.4 ? { eyes: 'half' } : {}) } : {})
          })
        );
      return this.flip ? flipped(k, c) : c;
    }
    /* sitting in or on something, or getting out of it again */
    into(n, k) {
      const t = (n && LL.PROPS[n]) || {};
      this.up = (t.up || 0) * (k || 0);
      this.dx = (t.x || 0) * (k || 0) * (this.flip ? -1 : 1);
      this.over = t.over ? 1 : 0;
      if (t.pose) this.pose = t.pose;
    }
    go(x, y, fast, then) {
      this.into();
      const d = hypot(x - this.x, y - this.y),
        len = this.r.id === 'ivy' ? 15 : 13,
        n = max(1, Math.ceil(d / (len * (fast ? 1.7 : 1))));
      this.hops = [];
      for (let i = 1; i <= n; i++) this.hops.push([this.x + ((x - this.x) * i) / n, this.y + ((y - this.y) * i) / n]);
      this.hd = fast ? 0.2 : this.r.id === 'ivy' ? 0.4 : 0.34;
      this.hh = (fast ? 7 : 5) * (this.r.id === 'ivy' ? 1 : 0.8);
      this.then = then;
      this.hp = 0;
      this.fx = this.x;
      this.fy = this.y;
      this.rest = fast ? 0 : 0.06;
      if (abs(x - this.x) > 1.5) this.flip = x < this.x ? 1 : 0;
    }
    binky() {
      this.into();
      this.pose = 'hop1';
      this.bk = 0.62;
      this.t = 1.4;
      W.moment(this, 'binky');
      W.sound && W.sound('binky', this);
    }
    tick(dt) {
      this.a += dt;
      if (this.lift && this.pose !== 'stand') this.lift = 0;
      if (this.dig) {
        if (this.pose !== 'eat') this.dig = 0;
        else if (random() < dt * 5) W.puff(this.x + (this.flip ? -9 : 9), this.y - 2, 1);
      }
      if (this.bk > 0) {
        this.bk -= dt;
        const p = 1 - max(0, this.bk) / 0.62;
        this.z = sin(p * 3.14) * 17;
        this.rot = sin(p * 6.28) * 0.7;
        if (this.bk <= 0) {
          this.z = 0;
          this.rot = 0;
          this.flip ^= 1;
          this.pose = 'side';
          W.puff(this.x, this.y, 4);
        }
        return;
      }
      if (this.hops.length) {
        if (this.wait > 0) {
          this.wait -= dt;
          this.pose = 'side';
          return;
        }
        this.hp += dt / this.hd;
        const [x, y] = this.hops[0],
          p = min(1, this.hp);
        this.x = this.fx + (x - this.fx) * p;
        this.y = this.fy + (y - this.fy) * p;
        this.z = sin(p * 3.14) * this.hh;
        this.pose = p < 0.72 ? 'hop1' : 'hop2';
        if (p >= 1) {
          this.hops.shift();
          this.fx = this.x;
          this.fy = this.y;
          this.hp = 0;
          this.z = 0;
          this.wait = this.rest + (this.sign('foot') ? 0.3 : 0);
          if (this.r.id === 'ivy') {
            W.puff(this.x, this.y, 2);
            W.sound && W.sound('hop', this);
          }
          if (this.sign('nails') && random() < 0.5) W.say(this.x, this.y - 22, 'click', '#fff2b0');
          if (!this.hops.length) {
            this.pose = 'side';
            this.t = 0.5 + random();
            const f = this.then;
            this.then = null;
            f && f();
          }
        }
        return;
      }
      this.t -= dt;
      this.cue -= dt;
      if (this.cue < 0) {
        this.cue = 5 + random() * 5;
        this.show();
      }
      if (this.t <= 0 && this.brain) this.brain(this);
    }
    sign(k) {
      return this.r.sign && this.r.sign.k === k;
    }
    show() {
      const s = this.r.sign && this.r.sign.k;
      if (!s || this.hidden) return;
      const y = this.y - 24;
      if (s === 'ears') {
        this.shake = 0.7;
        W.say(this.x, y, 'flap flap', '#fff2b0');
      } else if (s === 'foot') W.say(this.x, y, '...', '#fff2b0');
      else if (s === 'chest') W.say(this.x, y, 'hff', '#fff2b0');
      else if (s === 'gut' || s === 'drops' || s === 'teeth') W.say(this.x, y, '...', '#fff2b0');
      else if (s === 'tilt') this.shake = 0.5;
      else if (s === 'mat') W.say(this.x, y, 'scratch', '#fff2b0');
    }
  }
  W.Bun = Bun;
  const pick = a => a[(random() * a.length) | 0];
  /* what a rabbit in a pen feels like doing */
  const penBrain = (id, box) => b => {
    const g = W.g,
      p = S.pen(g, id);
    if (!p) return;
    const r = b.r,
      /* on edge after a fight is much the same: the far corner, and leave me alone */
      ill = (r.sign && ['gut', 'chest', 'drops', 'flies', 'tilt'].includes(r.sign.k)) || r.edge > g.day,
      night = W.min > 1200 || W.min < 415,
      wet = !box.inside && S.weather(g).k === 'rain' && W.shine < 0.5,
      near = W.player && hypot(W.player.x - b.x, W.player.y - b.y) < 60;
    /* they've all got the same idea this afternoon, and nobody's getting up yet: rare.js */
    if (b.lies) {
      b.pose = 'flop';
      b.t = 2;
      return;
    }
    if (b.hidden && !(night || wet)) b.hidden = 0;
    if (b.hidden) {
      b.t = 4;
      return;
    }
    b.into();
    if ((night || wet) && !box.inside)
      return b.go(box.hut[0], box.hut[1], 0, () => {
        b.hidden = 1;
      });
    if (night) {
      b.pose = 'shut';
      b.t = 8;
      return;
    }
    if (ill) {
      if (hypot(b.x - box.far[0], b.y - box.far[1]) > 10) return b.go(box.far[0], box.far[1]);
      b.pose = 'half';
      b.flip = random() < 0.5 ? 1 : 0;
      b.t = 6;
      return;
    }
    /* two who aren't getting on. The first morning one of them won't leave the other alone, then it's keeping the hay to itself,
       and after that it's a corner each, with their backs turned by the end */
    const wob = r.pair && W.buns[r.pair] && S.wobOf(g, r),
      q0 = wob && W.buns[r.pair],
      boss = wob && wob.by === r.id;
    b.idle = 0;
    /* what they make of you being there: trust.js. Not while two of them have got something to sort out */
    if (!wob && LL.Trust.brain(b, box)) return;
    if (wob && wob.w > 2) {
      const [X, Y] = boss ? [box.x0 + 4, box.y0 + 2] : [box.x1 - 4, box.y1 - 9];
      if (hypot(b.x - X, b.y - Y) > 10) return b.go(X, Y);
      b.flip = boss ? 1 : 0;
      b.pose = wob.w > 3 ? pick(['back', 'back', 'back', 'loaf']) : pick(['loaf', 'half', 'wash', 'back']);
      b.t = 5 + random() * 4;
      return;
    }
    if (wob && random() < 0.55) {
      if (wob.w > 1 && boss)
        return b.go(box.hay[0] - 15, box.hay[1] + 7, 0, () => {
          b.flip = random() < 0.5 ? 1 : 0;
          b.pose = pick(['munch', 'loaf']);
          b.t = 6;
        });
      if (wob.w > 1)
        return b.go(box.far[0] + random() * 10, box.y1 - random() * 8, 0, () => ((b.pose = 'loaf'), (b.t = 4)));
      if (boss && !q0.hidden) {
        /* round and round the pen */
        const far = q0.x < (box.x0 + box.x1) / 2 ? box.x1 : box.x0,
          y = box.y0 + random() * (box.y1 - box.y0);
        q0.into();
        q0.go(far, y, 1);
        return b.go(far + (far > q0.x ? -20 : 20), y, 1);
      }
    }
    const joy = (r.well - 50) / 50 + r.hearts * 0.12,
      w = [
        ['hay', p.j.hay || p.j.hay2 ? 3 : 0.6],
        ['wander', 2.4],
        ['wash', 1.3],
        ['loaf', 1.6],
        ['stand', near ? 2 : 0.8],
        ['water', p.j.water ? 0.7 : 0.2],
        ['front', near ? 2.4 : 0.6],
        ['flop', joy > 0.7 ? 1.3 : 0],
        ['binky', joy > 0.8 ? 0.8 : joy > 0.45 ? 0.25 : 0],
        ['pal', r.pair && !wob ? 2.4 : 0],
        ['pile', (p.j.greens && W.min - p.j.greens < 70) || (p.j.greens2 && W.min - p.j.greens2 < 70) ? 9 : 0],
        /* what this one does and nobody else would: plots.js */
        ...(W.own ? W.own(b, box, id) : [])
      ];
    let n = random() * w.reduce((a, x) => a + x[1], 0),
      k = 'wander';
    for (const x of w) {
      n -= x[1];
      if (n <= 0) {
        k = x[0];
        break;
      }
    }
    if (typeof k === 'function') return k();
    b.idle = 1;
    const at = (q, f) => b.go(q[0] + (random() - 0.5) * 5, q[1] + (random() - 0.5) * 3, 0, f);
    if (k === 'hay')
      at([box.hay[0] - 15, box.hay[1] + 7], () => {
        b.flip = 0;
        b.pose = 'munch';
        b.t = 3 + random() * 4;
      });
    else if (k === 'pile')
      at([box.pile[0] - 13, box.pile[1] + 2], () => {
        b.flip = 0;
        b.pose = 'munch';
        b.t = 4;
      });
    else if (k === 'water')
      at([box.water[0] - 12, box.water[1] + 3], () => {
        b.flip = 0;
        b.pose = 'chin';
        b.t = 2;
      });
    else if (k === 'pal') {
      const q = W.buns[r.pair];
      if (q)
        at([q.x + (b.x < q.x ? -12 : 12), q.y + 1], () => {
          b.flip = q.x < b.x ? 1 : 0;
          b.pose = pick(['loaf', 'shut', 'chin']);
          b.t = 4;
          if (b.pose === 'chin') saw('groom', b);
          if (random() < 0.4) W.hearts(b.x, b.y - 16, 1);
        });
    } else if (k === 'binky') b.binky();
    else if (k === 'wander') b.go(box.x0 + random() * (box.x1 - box.x0), box.y0 + random() * (box.y1 - box.y0));
    else {
      b.pose = k;
      b.t = { flop: 7, loaf: 5, wash: 3, stand: 2.2, front: 3 }[k];
      if (k === 'flop') W.moment(b, 'flop');
      else if (k === 'stand') saw('stand', b);
    }
  };
  /* out in the play run: mostly doing the thing they love best */
  const playBrain = box => b => {
    const r = b.r,
      best = S.spotOf(r),
      n = random(),
      k = n < 0.5 ? best : n < 0.62 ? 'binky' : n < 0.8 ? 'wander' : pick(['dig', 'look', 'tube', 'sun']);
    b.z0 = 0;
    if (b.hidden) b.hidden = 0;
    if (k === 'binky') return b.binky();
    if (k === 'wander') {
      const fast = random() < 0.4;
      if (fast) saw('zoom', b);
      return b.go(box.x0 + random() * (box.x1 - box.x0), box.y0 + random() * (box.y1 - box.y0), fast);
    }
    const [x, y] = box[k];
    if (k === 'look')
      return b.go(x, y + 14, 0, () => {
        b.flip = random() < 0.5 ? 1 : 0;
        b.pose = 'stand';
        b.lift = 15;
        b.t = 5 + random() * 3;
        saw('stand', b);
      });
    b.go(x + (random() - 0.5) * 10, y + (random() - 0.5) * 3, k === 'tube', () => {
      if (k === 'dig') {
        b.pose = 'eat';
        b.t = 4 + random() * 3;
        b.dig = 1;
        W.puff(b.x + 8, b.y, 3);
        saw('dig', b);
      } else if (k === 'tube') {
        b.pose = 'loaf';
        b.t = 3 + random() * 3;
      } else {
        b.pose = 'flop';
        b.t = 7;
        W.moment(b, 'flop');
      }
    });
  };
  const boxOf = id => {
    if (id === 'PL' || id === 'PR') return LL.Land.box(id[1]);
    const lux = id === 'ivy' && W.g && LL.herPoster(W.g);
    if (id === 'ivy')
      return {
        inside: 1,
        x0: 390,
        y0: 190,
        x1: 450,
        y1: 230,
        hay: lux ? [474, 190] : [464, 172],
        water: lux ? [370, 196] : [384, 176],
        tray: lux ? [470, 244] : [464, 236],
        pile: [408, 218],
        far: [420, 200],
        hut: [420, 200]
      };
    if (id === 'Q')
      return {
        inside: 1,
        x0: 114,
        y0: 212,
        x1: 180,
        y1: 240,
        hay: [178, 205],
        water: [146, 200],
        tray: [178, 244],
        pile: [154, 226],
        far: [124, 224],
        hut: [120, 216]
      };
    if (id === 'N')
      return {
        x0: 818,
        y0: 706,
        x1: 842,
        y1: 712,
        hay: [838, 700],
        water: [826, 700],
        tray: [822, 704],
        pile: [830, 702],
        far: [830, 702],
        hut: [830, 700]
      };
    const [x, y] = penXY(id);
    if (id === 'X')
      return {
        x0: x + 16,
        y0: y + 26,
        x1: x + 70,
        y1: y + 44,
        hay: [x + 68, y + 16],
        water: [x + 46, y + 15],
        tray: [x + 74, y + 50],
        pile: [x + 46, y + 38],
        far: [x + 24, y + 32],
        hut: [x + 24, y + 27]
      };
    return {
      x0: x + 16,
      y0: y + 40,
      x1: x + PW - 18,
      y1: y + PH - 12,
      hay: [x + 98, y + 20],
      water: [x + 72, y + 24],
      tray: [x + 102, y + 80],
      pile: [x + 70, y + 60],
      bowl2: [x + 91, y + 39],
      tunnel: [x + 73, y + 85],
      far: [x + 24, y + 44],
      hut: [x + 38, y + 33]
    };
  };
  /* Ivy: mostly near her cushion, unless you are more interesting */
  const ivyBrain = b => {
    const g = W.g,
      sc = W.scene,
      P = W.player,
      lv = g.ivy.lv,
      d = hypot(P.x - b.x, P.y - b.y);
    if (b.lies) {
      b.pose = 'flop';
      b.t = 2;
      return;
    }
    if (W.ivyBusy) {
      b.t = 0.5;
      return;
    } /* long moves always go round things. On the new land she keeps you company, and comes home when you do */
    const along = (x, y, end) => {
      const q = W.route(sc, b.x, b.y, x, y);
      if (!q || !q.length) return 0;
      const mp = W.mapNo,
        step = i => () => {
          if (W.ivyBusy || W.ivyRide || W.mapNo !== mp) return;
          if (i >= q.length) {
            end && end();
            return;
          }
          b.go(q[i][0], q[i][1], 0, step(i + 1));
          if (d > 260) {
            b.hd = 0.27;
            b.rest = 0.02;
          }
        };
      step(0)();
      return 1;
    };
    if (sc.inside || W.campNo !== W.mapNo) {
      W.camp = null;
      W.campNo = W.mapNo;
    }
    if (!sc.inside) {
      const out = P.x > 960 || P.y > 566,
        there = b.x > 965 || b.y > 570;
      if (out && lv >= 2 && (!there || d > 260) && !P.move && random() < 0.7) {
        for (const s of [-44, 44, -70, 70])
          if (!hit(sc, P.x + s, P.y + 10)) {
            const at = [P.x + s, P.y + 10];
            if (
              along(...at, () => {
                b.pose = 'front';
                b.t = 5;
              })
            ) {
              W.camp = at;
              return;
            }
          }
      }
      if (!out && (there || W.camp)) {
        W.camp = null;
        if (
          along(470, 344, () => {
            b.pose = 'loaf';
            b.t = 5;
          })
        )
          return;
      }
      if (
        !W.camp &&
        !out &&
        W.min > 540 &&
        S.daysLeft(g, 'hay') < 1.2 &&
        !S.coming(g, 'hay') &&
        hypot(b.x - 559, b.y - 176) > 30 &&
        random() < 0.4 &&
        along(559, 176, () => {
          b.pose = 'back';
          b.t = 9;
          W.say(b.x, b.y - 30, '...', '#fff2b0');
        })
      )
        return;
    }
    const home = W.camp
        ? W.camp
        : sc.inside
          ? [420, 200]
          : g.own.garden && (g.day + ((W.min / 200) | 0)) % 3
            ? [742, 500]
            : [470, 340],
      R = sc.inside ? 44 : 110;
    if (sc.inside && (W.min > 1230 || W.min < 415)) {
      if (hypot(b.x - 420, b.y - 200) > 8) return b.go(420, 200);
      b.pose = 'shut';
      b.t = 6;
      return;
    }
    const al = lv >= 2 && !sc.inside && g.rab.find(r => r.sign && !r.sign.seen && r.pen !== 'Q' && !S.away(r));
    if (al && random() < 0.55) {
      const [x, y] = W.penAt(al.pen).at;
      if (hypot(b.x - x, b.y - y) > 20) {
        const q = W.route(sc, b.x, b.y, x, y);
        if (q && q.length)
          return b.go(...q[0], 0, () => {
            const nx = q[1];
            b.t = nx ? 0.05 : 0.4;
          });
      }
      b.pose = 'back';
      b.t = 1.6;
      W.thump(b);
      return;
    }
    if (lv >= 2 && d > 70 && d < 360 && random() < 0.6 && !hit(sc, P.x - 34, P.y + 8)) {
      const tx = P.x + (b.x < P.x ? -40 : 40),
        ty = P.y + 8;
      if (!hit(sc, (b.x + tx) / 2, (b.y + ty) / 2) && !hit(sc, tx, ty))
        return b.go(tx, ty, 0, () => {
          b.pose = 'back';
          b.t = 2.4;
        });
    }
    const k = random();
    if (k < 0.2) {
      b.pose = lv >= 3 ? 'front' : 'half';
      b.t = 4;
    } else if (k < 0.34) {
      b.pose = 'stand';
      b.t = 2;
    } else if (k < 0.48) {
      b.pose = 'wash';
      b.t = 3;
    } else if (k < 0.6 && lv >= 3) {
      b.pose = 'flop';
      b.t = 7;
      W.moment(b, 'flop');
    } else if (k < 0.66 && lv >= 4) b.binky();
    else if (hypot(b.x - home[0], b.y - home[1]) > R || k < 0.74)
      b.go(home[0] + (random() - 0.5) * 20, home[1] + random() * 4, 0, () => {
        b.pose = pick(['loaf', 'half', 'loaf']);
        b.t = 6;
      });
    else {
      const x = home[0] + (random() - 0.5) * R * 1.8,
        y = home[1] + (random() - 0.4) * R * 0.7;
      if (!hit(sc, x, y)) b.go(x, y);
      else b.t = 0.3;
    }
  };
  /* match the drawn rabbits to the rules' rabbits */
  /* where a rabbit is right now: in a run of its own, or out in the play run */
  W.where = r => (S.isOut(W.g, r) ? 'P' + (W.g.play.R.includes(r.id) ? 'R' : 'L') : r.pen);
  W.sync = () => {
    const g = W.g,
      L = {};
    for (const r of g.rab) {
      /* somebody who's still in a carrier outside isn't in their pen yet */
      if (!r.pen || S.away(r) || r.pen === 'N' || (g.held && g.held.ids.includes(r.id))) continue;
      const at = W.where(r);
      let b = W.buns[r.id];
      if (!b || b.r !== r || b.pen !== at) {
        b = new Bun(r, r.kits ? 0.7 : 0.64);
        const q = boxOf(at);
        b.pen = at;
        b.x = q.x0 + random() * (q.x1 - q.x0);
        b.y = q.y0 + random() * (q.y1 - q.y0);
        b.box = q;
        b.brain = q.play ? playBrain(q) : penBrain(r.pen, q);
      }
      L[r.id] = b;
    }
    if (!W.ivy) {
      W.ivy = new Bun(g.ivy, 0.86);
      W.ivy.x = 470;
      W.ivy.y = 342;
      W.ivy.brain = ivyBrain;
    }
    W.ivy.r = g.ivy;
    W.buns = L;
  };
  W.boxOf = boxOf;

  /* ---------- little effects ---------- */
  const add = o => {
    if (W.fx.length < 260) W.fx.push(o);
  };
  W.puff = (x, y, n) => {
    const c = W.scene && W.scene.inside ? '#d9c9ac' : W.scene && W.scene.se === 'winter' ? '#ffffff' : '#d9c39a';
    for (let i = 0; i < n; i++)
      add({
        x: x + (random() - 0.5) * 8,
        y: y - 1,
        vx: (random() - 0.5) * 16,
        vy: -random() * 9,
        l: 0.35 + random() * 0.25,
        m: 0.6,
        c,
        s: (1 + random() * 2) | 0,
        g: 0
      });
  };
  W.hearts = (x, y, n = 3) => {
    for (let i = 0; i < n; i++)
      add({
        k: spr('heart', () => LL.heart()),
        x: x + (random() - 0.5) * 16,
        y,
        vx: (random() - 0.5) * 8,
        vy: -20 - random() * 12,
        l: 1.1 + random() * 0.5,
        m: 1.6,
        top: 1
      });
  };
  W.sparks = (x, y, n = 8, c = ['#ffd400', '#fff2a0', '#ffffff']) => {
    for (let i = 0; i < n; i++) {
      const a = random() * 6.28,
        v = 20 + random() * 40;
      add({
        x,
        y,
        vx: cos(a) * v,
        vy: sin(a) * v * 0.7 - 20,
        l: 0.5 + random() * 0.4,
        m: 0.9,
        c: pick(c),
        s: (1 + random() * 2) | 0,
        g: 70,
        top: 1
      });
    }
  };
  W.confetti = (x, y, n = 40) => W.sparks(x, y, n, ['#ee4630', '#ffd400', '#8fd6f5', '#ff8fb0', '#6cb36a']);
  W.say = (x, y, t, c) => add({ k: words(t, c), x, y, vx: 0, vy: -9, l: 1.3, m: 1.3, top: 1 });
  /* somebody's done something there might be a word for. newcomers.js wants to know */
  const saw = (k, b) => W.saw && W.saw(k, b);
  W.thump = b => {
    saw('thump', b);
    b.pose = 'side';
    b.t = 1;
    W.quake = W.calm ? 0 : 3;
    W.sound && W.sound('thump', b);
    W.say(b.x, b.y - 40, 'THUMP', '#ffd400');
    W.puff(b.x, b.y, 6);
  };
  W.toss = (c, x0, y0, x1, y1, done) =>
    add({ k: c, toss: [x0, y0, x1, y1], x: x0, y: y0, l: 0.34, m: 0.34, done, top: 1 });
  W.moments = [];
  W.moment = (b, k) => {
    if (!W.scene || (b.pen && (b.pen === 'Q') !== !!W.scene.inside)) return;
    W.moments = W.moments.filter(m => m.l > 0 && m.b !== b);
    W.moments.push({ b, k, l: k === 'flop' ? 6 : 2.6 });
    saw(k, b);
  };

  /* ---------- what is out there ---------- */
  W.mapNo = 0;
  const place = id => (id === 'office' ? office() : id === 'yard' ? yard() : LL.Away[id]());
  W.go = (id, x, y) => {
    W.mapNo++;
    LL.Main.want = null;
    W.scene = place(id);
    W.fx = [];
    W.moments = [];
    const P = W.player;
    P.x = x;
    P.y = y;
    P.path = null;
    P.then = null;
    W.sync();
    const b = W.ivy;
    b.hops = [];
    b.then = null;
    b.z = 0;
    b.bk = 0;
    b.rot = 0;
    W.ivyOut = id === 'yard' && W.min < 1230 && S.weather(W.g).k !== 'rain' && !W.ivyIn;
    if (id === 'office') {
      b.x = 420;
      b.y = 200;
    } else {
      b.x = 470;
      b.y = 342;
    }
    b.pose = 'loaf';
    b.t = 1;
    W.snap();
  };
  W.refresh = () => {
    if (!W.scene) return;
    if (W.scene.away && !W.scene.walk) return;
    W.scene = place(W.scene.id);
    W.sync();
  };
  W.snap = () => {
    const c = aim();
    W.cam.x = c[0];
    W.cam.y = c[1];
  };
  const aim = () => {
    const { w, h } = W.view,
      s = W.scene,
      P = W.focus || W.player,
      f = (p, v, m) => (m <= v ? (m - v) / 2 : max(0, min(m - v, p - v / 2))),
      /* how far past the edge it can go, when there's a page standing on that side (side.js) */
      e = P.past;
    /* there's a bit of room to look up over the shed, so the top of it isn't behind the buttons */
    const y = h < s.h && P.y - 24 - h / 2 < 0 ? max(-(s.head || 0), P.y - 24 - h / 2) : f(P.y - 24, h, s.h);
    return [
      e ? max(-e[0], min(max(-e[0], s.w - w + e[1]), P.x - w / 2)) : f(P.x, w, s.w),
      W.talk && !W.focus ? max(y, P.y + 16 - h * W.talk) : y
    ];
  };
  /* everything holds still, with a light on whoever's done something. W.still = { b, t } */
  const spotlight = (x, w, h) => {
    const { b } = W.still,
      X = b.x - floor(W.cam.x),
      Y = b.y - 10 - (b.z || 0) - floor(W.cam.y),
      a = min(1, W.still.t * 4),
      R = 46 + (W.calm ? 0 : (1 - a) * 60);
    x.fillStyle = `rgba(18,13,24,${0.5 * a})`;
    x.beginPath();
    x.rect(0, 0, w, h);
    x.arc(round(X), round(Y), R, 0, 7, true);
    x.fill('evenodd');
    x.strokeStyle = `rgba(255,242,176,${0.9 * a})`;
    x.lineWidth = 2;
    x.beginPath();
    x.arc(round(X), round(Y), R, 0, 7);
    x.stroke();
  };
  W.update = (dt, vx, vy) => {
    if (W.still) {
      W.still.t += dt;
      return;
    }
    W.t += dt;
    const P = W.player;
    W.quake = max(0, W.quake - dt * 12);
    if (P.path && ((W.scene.away && !W.scene.walk) || hypot(vx, vy) > 0.2)) {
      P.path = null;
      P.then = null;
    }
    if (!follow(P, dt)) step(P, dt, vx, vy);
    for (const n of [...W.npcs])
      if (!n.ghost && n.where !== W.scene.id) n.move = 0;
      else if (!follow(n, dt)) {
        n.t += dt;
        n.move = 0;
        if (n.brain && !n.say && n.where === W.scene.id) n.brain(n, dt);
      }
    if (P.act && P.actT > 0) {
      P.actT -= dt;
      if (P.actT <= 0) {
        P.act = P.keep || '';
        const f = P.done;
        P.done = null;
        f && f();
      }
    }
    if (!W.scene.away) {
      for (const k in W.buns) {
        const b = W.buns[k];
        if ((b.pen === 'Q') === !!W.scene.inside && !b.gone) {
          LL.Trust.notice(b);
          b.tick(dt);
        }
        /* dripping, until somebody comes with a towel */
        if (W.damp && W.damp.includes(b.pen) && !b.hidden && !W.scene.inside && random() < dt * 2.5)
          add({
            x: b.x + (random() - 0.5) * 16,
            y: b.y - 9,
            vx: 0,
            vy: 6,
            l: 0.45,
            m: 0.45,
            c: '#cfe9ff',
            s: 1,
            g: 60
          });
      }
      if (W.scene.inside || W.ivyOut) W.ivy.tick(dt);
    }
    if (W.fx.length)
      W.fx = W.fx.filter(f => {
        f.l -= dt;
        if (f.toss) {
          const p = 1 - max(0, f.l) / f.m,
            [a, b, c, d] = f.toss;
          f.x = a + (c - a) * p;
          f.y = b + (d - b) * p - sin(p * 3.14) * 18;
        } else {
          f.x += f.vx * dt;
          f.y += f.vy * dt;
          if (f.g) f.vy += f.g * dt;
        }
        if (f.l <= 0) {
          f.done && f.done();
          return 0;
        }
        return 1;
      });
    for (const m of W.moments) m.l -= dt;
    const [cx, cy] = aim(),
      k = 1 - Math.exp(-dt * 7);
    W.cam.x += (cx - W.cam.x) * k;
    W.cam.y += (cy - W.cam.y) * k;
    sky(dt);
  };
  /* how much of the sun's got through the rain, 0 to 1. It's 0 nearly every day there is: rare.js */
  W.shine = 0;
  /* what it's doing outside. It's the day's weather nearly everywhere, but something on at the bandstand can have the rain stop halfway through (band.js) */
  W.sky = (sc = W.scene) => (sc && sc.sky) || S.weather(W.g).k;
  /* weather bits live in screen space, but drift with the camera */
  const bits = [];
  const sky = dt => {
    const g = W.g;
    if (W.scene.inside || !g) return;
    const { w, h } = W.view,
      k = W.sky(),
      se = W.scene.se,
      n =
        k === 'rain' ? 130 : k === 'snow' ? 80 : se === 'autumn' ? 14 : se === 'spring' ? 16 : se === 'summer' ? 10 : 0,
      want = ((W.calm ? n * 0.4 : n) * (k === 'rain' ? 1 - W.shine * 0.55 : 1)) | 0;
    while (bits.length < want)
      bits.push({ x: W.cam.x + random() * w, y: W.cam.y + random() * h, p: random() * 9, s: random() });
    if (bits.length > want) bits.length = want;
    for (const b of bits) {
      b.p += dt;
      if (k === 'rain') {
        b.y += (260 + b.s * 110) * dt;
        b.x -= (50 + b.s * 21) * dt;
      } else if (k === 'snow') {
        b.y += (18 + b.s * 16) * dt;
        b.x += sin(b.p * 1.3) * 12 * dt;
      } else if (se === 'summer') {
        b.y += sin(b.p * 0.9) * 6 * dt;
        b.x += cos(b.p * 0.7) * 8 * dt;
      } else {
        b.y += (10 + b.s * 10) * dt;
        b.x += (14 + sin(b.p) * 14) * dt;
      }
      /* off one side and in at the other. If we've gone somewhere else altogether they're thrown about afresh, or they'd come down in one straight line for ever */
      const X = b.x - W.cam.x,
        Y = b.y - W.cam.y;
      if (abs(X - w / 2) > w / 2 + 60 || abs(Y - h / 2) > h / 2 + 60) {
        b.x = W.cam.x + random() * w;
        b.y = W.cam.y + random() * h;
      } else if (Y > h + 8) {
        b.y -= h + 16;
        b.x = W.cam.x + random() * w;
      } else if (Y < -10) b.y += h + 16;
      else if (X < -10) b.x += w + 20;
      else if (X > w + 10) b.x -= w + 20;
    }
  };
  /* where the rain lands: a dot, then a ring getting wider. It's worked out from the time, and it stays put on the ground when we don't */
  const splashes = (x, cx, cy, w, h) => {
    const n = (W.calm ? 24 : 66) * (1 - W.shine * 0.6),
      TW = 660,
      TH = 420;
    for (let i = 0; i < n; i++) {
      const T = W.t * (1.5 + rnd(i, 1, 171) * 0.7) + rnd(i, 2, 171),
        u = T % 1,
        c = floor(T);
      if (u > 0.55) continue;
      const X = floor((((rnd(i, c, 172) * TW - cx) % TW) + TW) % TW),
        Y = floor((((rnd(i, c, 173) * TH - cy) % TH) + TH) % TH);
      if (X > w + 4 || Y > h + 4) continue;
      x.fillStyle = u < 0.3 ? 'rgba(226,240,250,.75)' : 'rgba(214,232,246,.42)';
      if (u < 0.14) x.fillRect(X, Y - 1, 1, 2);
      else if (u < 0.3) {
        x.fillRect(X - 1, Y - 2, 1, 1);
        x.fillRect(X + 1, Y - 2, 1, 1);
        x.fillRect(X - 1, Y, 3, 1);
      } else {
        const r = u < 0.42 ? 2 : 3;
        x.fillRect(X - r + 1, Y - 1, r * 2 - 1, 1);
        x.fillRect(X - r + 1, Y + 1, r * 2 - 1, 1);
        x.fillRect(X - r, Y, 1, 1);
        x.fillRect(X + r, Y, 1, 1);
      }
    }
  };

  /* ---------- light ---------- */
  const KEY = [
    [360, [0.52, 0.5, 0.78]],
    [420, [0.97, 0.85, 0.8]],
    [510, [1, 1, 1]],
    [960, [1, 1, 1]],
    [1050, [1, 0.93, 0.78]],
    [1110, [1, 0.86, 0.64]],
    [1145, [0.98, 0.73, 0.6]],
    [1180, [0.78, 0.6, 0.72]],
    [1215, [0.55, 0.49, 0.74]],
    [1260, [0.38, 0.42, 0.74]],
    [1500, [0.3, 0.36, 0.68]]
  ];
  /* the minute, by the sun: it's up late and off early in winter, and the other way round in summer */
  W.solar = m => {
    const se = W.g ? S.season(W.g.day) : 0;
    return m + (se === 3 ? (m > 700 ? 75 : -35) : se === 1 ? (m > 700 ? -40 : 30) : 0);
  };
  W.ambient = m => {
    const g = W.g,
      q = W.solar(m);
    let a = KEY[0],
      b = KEY[KEY.length - 1];
    for (let i = 0; i < KEY.length - 1; i++)
      if (q >= KEY[i][0] && q <= KEY[i + 1][0]) {
        a = KEY[i];
        b = KEY[i + 1];
      }
    const t = max(0, min(1, (q - a[0]) / (b[0] - a[0] || 1))),
      c = a[1].map((v, i) => v + (b[1][i] - v) * t),
      k = g && W.sky();
    /* and gold, when the sun's come out in the middle of it */
    if (k === 'rain') return c.map((v, i) => v * ([0.8, 0.85, 0.94][i] + [0.2, 0.07, -0.21][i] * W.shine));
    if (k === 'cloud') return c.map((v, i) => v * [0.94, 0.96, 0.99][i]);
    if (k === 'hot') return c.map((v, i) => min(1, v * [1.04, 1, 0.9][i]));
    return c;
  };
  /* tint: something that isn't an ordinary warm light */
  const WARM = [255, 206, 132],
    AMBER = [255, 222, 158],
    LAMP = [255, 236, 204],
    SCREEN = [150, 186, 214];
  const glow = (r, tint = WARM) => {
    const k = 'glow' + r + (tint === WARM ? '' : tint);
    let c = cache.get(k);
    if (!c) {
      const p = new Px(r * 2, (r * 1.7) | 0);
      for (let y = 0; y < p.h; y++)
        for (let x = 0; x < p.w; x++) {
          const q = 1 - hypot(x - r, (y - p.h / 2) * 1.18) / r;
          if (q > 0) {
            const s = round(q * 7 + LL.Daylight.dots(x, y)) / 7,
              i = (y * p.w + x) * 4;
            [p.d[i], p.d[i + 1], p.d[i + 2]] = tint;
            p.d[i + 3] = max(0, min(255, s * 235));
          }
        }
      c = p.canvas();
      cache.set(k, c);
    }
    return c;
  };
  let lc, lx;
  const lights = (x, w, h, cx, cy, sc) => {
    let a = sc.dim ? [sc.dim, sc.dim * 0.92, sc.dim * 1.12] : W.ambient(sc.min || W.min),
      late = 0;
    /* indoors: a bit of whatever's coming in at the window, until the lamps go on. Then it's their light in the middle, and soft brown corners */
    if (sc.inside && !sc.dim) {
      late = max(0, min(1, (1 - (a[0] + a[1] + a[2]) / 3 - 0.07) * 3.2));
      a = a.map((v, i) => {
        const d = v + (1 - v) * [0.62, 0.56, 0.42][i];
        return d + ([0.64, 0.52, 0.54][i] - d) * late;
      });
    }
    const dark = 1 - (a[0] + a[1] + a[2]) / 3;
    if (dark < 0.015) return dark;
    if (!lc) {
      lc = document.createElement('canvas');
      lx = lc.getContext('2d');
    }
    if (lc.width !== w || lc.height !== h) {
      lc.width = w;
      lc.height = h;
    }
    lx.globalCompositeOperation = 'source-over';
    lx.globalAlpha = 1;
    lx.fillStyle = `rgb(${a.map(v => round(min(1, v) * 255))})`;
    lx.fillRect(0, 0, w, h);
    const on = late || max(0, min(1, sc.inside ? (dark - 0.1) * 3.2 : (dark - 0.17) * 3.6));
    if (on > 0) {
      const put = (X, Y, r, k = 1, tint) => {
        const c = glow(r, tint);
        lx.globalAlpha = on * k;
        lx.drawImage(c, round(X - cx - r), round(Y - cy - c.height / 2));
      };
      /* outdoors a lamp makes the ground its own colour. Adding it to the blue would only give you white */
      if (!sc.inside) {
        for (const [X, Y] of sc.lamps) put(X, Y + 26, 78, 1, AMBER);
        /* light with nothing to show for it: what reaches the people sitting on the grass (band.js) */
        for (const [X, Y, r, k] of sc.spill || []) put(X, Y, r, k, AMBER);
        if (!sc.away) {
          put(SHX - 32, 160, 40, 0.75, AMBER);
          put(SHX + 38, 160, 40, 0.75, AMBER);
          put(SHX, 172, 58, 0.6, AMBER);
        }
      } else if (late)
        for (const [X, Y] of sc.lamps) {
          put(X, Y + 124, 240, 0.9, LAMP);
          put(X, Y + 110, 140, 0.75, LAMP);
        }
      lx.globalCompositeOperation = 'lighter';
      if (sc.inside && !late) for (const [X, Y] of sc.lamps) put(X, Y + 40, 130, 0.5);
      const party = W.lit && sc === W.scene;
      if (W.lanternOn && sc === W.scene && W.lanternOn())
        put(W.player.x + 6, W.player.y - 6, party ? 58 : 88, party ? 0.62 : 1);
      /* everybody else's, and anything else that's been lit for the evening (lantern.js) */
      if (party) {
        for (const n of W.npcs)
          if (n.lamp && n.where === sc.id)
            put(n.x + (n.dir === 'l' ? -10 : 10), n.y - 7, 54, 0.6 * W.flick(n.lamp.n), n.lamp.tint);
        for (const b of W.lit) if (b.k > 0) put(b.x, b.y, b.r, b.k, b.tint);
      }
      /* the computer's own, which is colder */
      if (sc.inside && !sc.away) put(248, 108, 52, 0.42, SCREEN);
    }
    lx.globalAlpha = 1;
    x.globalCompositeOperation = 'multiply';
    x.drawImage(lc, 0, 0);
    x.globalCompositeOperation = 'source-over';
    if (late > 0 && !sc.away) {
      /* the bulb, and a bit of it in the glass behind */
      x.globalCompositeOperation = 'lighter';
      for (const [r, k, Y] of [
        [20, 0.5, 13],
        [74, 0.2, 20],
        [11, 0.16, 45]
      ]) {
        const c = glow(r);
        x.globalAlpha = late * k;
        x.drawImage(c, round(250 - cx - r), round(Y - cy - c.height / 2));
      }
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
    }
    if (on > 0 && !sc.inside) {
      LL.Daylight.windows(x, sc, cx, cy, w, h, on, glow);
      x.globalCompositeOperation = 'lighter';
      for (const [X, Y] of sc.lamps) {
        const c = glow(22),
          b = glow(60);
        x.globalAlpha = on * 0.34;
        x.drawImage(c, round(X - cx - 22), round(Y - cy - c.height / 2));
        x.globalAlpha = on * 0.13;
        x.drawImage(b, round(X - cx - 60), round(Y + 26 - cy - b.height / 2));
      }
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
    }
    return dark;
  };

  /* ---------- drawing ---------- */
  const cloudy = () =>
    spr('cloud', () => {
      const p = new Px(190, 90);
      for (let i = 0; i < 9; i++)
        p.oval(35 + rnd(i, 1) * 120, 25 + rnd(i, 2) * 40, 22 + rnd(i, 3) * 16, 12 + rnd(i, 4) * 10, '#16304a');
      for (let i = 3; i < p.d.length; i += 4) if (p.d[i]) p.d[i] = 26;
      return p;
    });
  /* her at the window, waiting for you. It's drawn twice of a night: once with the shed, and once on top of the light */
  const ivyWin = (x, cx, cy) => {
    const c = spr('ivw', () => {
      const q = new Px(16, 12),
        v = LL.rabbit('ivy', 'front', 0.62, { eyes: 'half' });
      q.rect(0, 0, 16, 12, '#ffd98a');
      q.blit(v, 8 - (v.w >> 1), -9);
      return q;
    });
    x.drawImage(c, SHX + 27 - cx, 102 - cy);
    x.fillStyle = '#f4ead2';
    x.fillRect(SHX + 34 - cx, 102 - cy, 1, 12);
  };
  const paint = (W.paint = (x, sc, cx, cy, w, h, o = {}) => {
    const g = W.g,
      L = [],
      /* where the sun is, and everybody who's in it: daylight.js */
      sun = sc.inside && sc.id !== 'office' ? 0 : LL.Daylight.now(sc.min || W.min),
      cast = (L.cast = []),
      I = (c, X, Y, z, e) => L.push({ c, x: X, y: Y, z, ...e }),
      person = n => {
        if (n.sings) n.say = 1;
        const c = pframe(n),
          hd = n.held || n.held2;
        cast.push([c, round(n.x - c.width / 2), n.y + 2]);
        L.push({ c: shade(8), x: round(n.x - 9), y: round(n.y - 3), z: n.y - 0.2 });
        if (n.carry && n.dir === 'u')
          I(n.carry, round(n.x - n.carry.width / 2), round(n.y - 28 - n.carry.height / 2), n.y - 0.1);
        if (n.lit) I(edge(c), round(n.x - c.width / 2) - 4, round(n.y - c.height + 4) - 4, n.y - 0.15, { al: n.lit });
        I(c, round(n.x - c.width / 2), round(n.y - c.height + 4), n.y);
        /* a guitar, or a tambourine in the air */ if (hd)
          I(
            hd,
            round(n.x + (n.held ? 1 : 10) - hd.width / 2),
            round(n.y - (n.held ? 21 : 41) - hd.height / 2 + (n.held2 ? (floor(n.t * 5) % 2) * 2 : 0)),
            n.y + 0.1
          );
        if (n.umb) {
          const [a, b] = gamp(n),
            [dx, dy] = LL.umbrellaAt(n.dir, n.act === 'sit' || n.act === 'hold', n.look.kid),
            X = round(n.x + dx - a.width / 2),
            Y = round(n.y - c.height + 4 + dy) - 25;
          I(b, X, Y, n.y - 0.05);
          I(a, X, Y, n.y + 0.2);
        }
        /* a flower behind one ear: [the picture, how far across when they're facing you, how far down from the top of their head]. From the side it's
           nearer the back of their head (wedding.js) */
        if (n.over) {
          const [f, across, down] = n.over;
          I(
            f,
            round(n.x + { d: across, u: -across, r: -2, l: 2 }[n.dir] - f.width / 2),
            round(n.y - c.height + 4 + down),
            n.y + 0.2
          );
        }
        if (n.carry && n.dir !== 'u')
          I(
            n.carry,
            round(n.x - n.carry.width / 2 + (n.dir === 'r' ? 9 : n.dir === 'l' ? -9 : 0)),
            round(n.y - 24 - n.carry.height / 2 + (floor(n.ft * 8) % 2)),
            n.y + 0.1
          );
        /* somebody else with a lantern (lantern.js) */
        if (n.lamp) {
          const c = n.lamp.c,
            l = n.dir === 'l' ? -1 : 1;
          I(
            c,
            round(n.x + l * (n.dir === 'u' || n.dir === 'd' ? 12 : 10) - c.width / 2),
            round(n.y - 19 + (n.move ? floor(n.ft * 8) % 2 : 0)),
            n.y + (n.dir === 'u' ? -0.1 : 0.15)
          );
        }
        if (n === W.player && W.propOf) {
          const q = W.propOf(n);
          if (q) I(q.c, round(q.x - q.c.width / 2), round(q.y - q.c.height), n.y + 0.15, { rot: q.rot });
          else if (W.lanternOn() && n.act !== 'tend') {
            const c = W.lanternPic(),
              l = n.dir === 'l' ? -1 : 1;
            I(
              c,
              round(n.x + l * (n.dir === 'u' || n.dir === 'd' ? 11 : 9) - c.width / 2),
              round(n.y - 19 + (n.move ? floor(n.ft * 8) % 2 : 0)),
              n.y + (n.dir === 'u' ? -0.1 : 0.15)
            );
          }
        }
      };
    const home = !sc.away;
    if (cy < 0) {
      x.fillStyle = LL.SEASON[sc.se].g[0];
      x.fillRect(0, 0, w, -cy);
    }
    x.drawImage(sc.ground, floor(cx), floor(cy), w, h, 0, 0, w, h);
    if (!sc.inside && o.window !== 0 && W.sky(sc) === 'rain') splashes(x, floor(cx), floor(cy), w, h);
    for (const e of W.extra)
      if (e.scene === sc.id) I(e.c, round(e.x - e.c.width / 2), round(e.y - e.c.height + 2 - (e.up || 0)), e.z || e.y);
    for (const e of W.things)
      if (e.scene === sc.id)
        for (const half of ['back', 'front']) {
          if (!LL.PROPS[e.n][half]) continue;
          const key = 'pp' + e.n + half + e.k + (e.coat ? bunKey(e.coat, 1) : ''),
            c0 = spr(key, () => LL.propPic(e.n, half, e.k, e.coat)),
            c = e.flip ? flipped(key, c0) : c0;
          I(
            c,
            round(e.x - c.width / 2),
            round(e.y - c.height + 1 + LL.propFoot(e.k)),
            e.y + (half === 'back' ? -0.35 : 0.3)
          );
        }
    for (const p of home ? g.pens : []) {
      const id = p.id;
      if (id === 'ivy' || id === 'N' || (id === 'Q') !== !!sc.inside || sc.lack > 2) continue;
      const q = boxOf(id),
        n = S.inPen(g, p).length,
        J = p.j;
      if (!n && p.spare) continue;
      if (!n) {
        I(
          spr('rack0', () => T.rack(0)),
          q.hay[0] - 15,
          q.hay[1] - 24,
          q.hay[1] - 8
        );
        continue;
      }
      const lv = J.hay2 || (J.hay && W.min - J.hay < 420) ? 2 : 1;
      I(
        spr('rack' + lv, () => T.rack(lv)),
        q.hay[0] - 15,
        q.hay[1] - 24,
        q.hay[1] - 8
      );
      I(
        spr('wat' + !!J.water, () => T.water(J.water)),
        q.water[0] - 8,
        q.water[1] - 8,
        q.water[1] - 6
      );
      I(
        spr('tra' + (J.tidy || p.muck < 1 ? 1 : 0), () => T.tray(J.tidy || p.muck < 1)),
        q.tray[0] - 12,
        q.tray[1] - 14,
        q.tray[1] - 6
      );
      /* two friends: a bowl each, and a tunnel with a way out at both ends */
      const tie = n > 1 && q.bowl2 && S.tieOf(g, S.inPen(g, p)[0].id);
      if (tie && tie.bowl)
        I(
          spr('wat' + !!J.water, () => T.water(J.water)),
          q.bowl2[0] - 8,
          q.bowl2[1] - 8,
          q.bowl2[1] - 6
        );
      if (tie && tie.hide)
        I(
          spr('waysout', () => T.tunnel()),
          q.tunnel[0] - 19,
          q.tunnel[1] - 19,
          q.tunnel[1] - 4
        );
      const gt = max(J.greens || 0, J.greens2 || 0);
      if (gt && W.min - gt < 60)
        I(
          spr('pile', () => T.pile()),
          q.pile[0] - 10,
          q.pile[1] - 10,
          q.pile[1] - 4
        );
    }
    if (sc.inside && home) {
      const p = S.pen(g, 'ivy'),
        J = p.j,
        q = sc.ivy,
        lv = J.hay2 || (J.hay && W.min - J.hay < 420) ? 2 : 1;
      I(
        spr('rack' + lv, () => T.rack(lv)),
        q.hay[0] - 15,
        q.hay[1] - 24,
        q.hay[1]
      );
      const wb = spr('wat' + !!J.water + S.hers(g).on.bowl, () => LL.herBowl(g, J.water));
      I(wb, q.water[0] - (wb.width >> 1), q.water[1] - wb.height + 2, q.water[1] - 6);
      I(
        spr('tra' + (J.tidy ? 1 : 0), () => T.tray(J.tidy)),
        q.tray[0] - 12,
        q.tray[1] - 14,
        q.tray[1] - 8
      );
      const gt = max(J.greens || 0, J.greens2 || 0);
      if (gt && W.min - gt < 25)
        I(
          spr('pile', () => T.pile()),
          398,
          210,
          214
        );
      I(
        spr('ph' + (g.call ? 1 : 0), () => T.phone(g.call ? 1 : 0)),
        181 + (g.call && floor(W.t * 18) % 2),
        sc.phoneAt[1] - (g.call ? 22 : 19),
        156.2
      );
      if (o.window !== 0) {
        if (!W.pane) {
          W.pane = document.createElement('canvas');
          W.pane.width = 110;
          W.pane.height = 68;
          W.paneT = -1;
        }
        if (W.t - W.paneT > 0.12) {
          W.paneT = W.t;
          if (!W.yardNow || W.yardKey !== g.day + '-' + Object.keys(g.own).length + g.pens.length) {
            W.yardNow = yard();
            W.yardKey = g.day + '-' + Object.keys(g.own).length + g.pens.length;
          }
          const px = W.pane.getContext('2d');
          px.imageSmoothingEnabled = false;
          paint(px, W.yardNow, 270, 118, 110, 68, { window: 0, player: 0 });
          LL.Weather.fall(px, 0, 0, 110, 68, W.t, { k: S.weather(g).k });
        }
        x.drawImage(W.pane, 195 - cx, 19 - cy);
        x.fillStyle = '#f4ead2';
        x.fillRect(248 - cx, 19 - cy, 4, 68);
        x.fillRect(195 - cx, 50 - cy, 110, 3);
      }
    }
    for (const k in home ? W.buns : {}) {
      const b = W.buns[k];
      if ((b.pen === 'Q') !== !!sc.inside || b.gone) continue;
      if (b.hidden) {
        const q = boxOf(b.pen);
        if ((W.t + b.a * 0.1) % 4 > 0.2) L.push({ eyes: 1, x: q.hut[0] + 7, y: q.hut[1] - 24, z: q.hut[1] - 28 });
        continue;
      }
      bun(L, b);
    }
    if (home && ((sc.inside && !W.ivyAway) || (W.ivyOut && !W.ivyRide)) && o.window !== 0) bun(L, W.ivy);
    const ivyIn = home && !sc.inside && !W.ivyOut && !o.nov && g.opening >= 5;
    if (ivyIn) L.push({ ivywin: 1, z: 150.5 });
    if (o.player !== 0) {
      if (!W.nobody) person(W.player);
      for (const n of W.npcs) if (n.where === sc.id) person(n);
    }
    if (sun && sc.inside) LL.Daylight.floor(x, floor(cx), floor(cy), sun);
    else if (sun) {
      LL.Daylight.shadows(x, sc, floor(cx), floor(cy), w, h, sun, cast);
      LL.Daylight.mist(L, sc, cx, cy, w, h, sun);
    }
    L.sort((a, b) => a.z - b.z);
    let i = 0;
    const S2 = sc.items,
      /* nothing past the edge of the picture gets drawn. A bit over, for the shadow it's standing on */
      off = a => a.x > cx + w + 24 || a.y > cy + h + 24 || a.x + a.c.width < cx - 24 || a.y + a.c.height < cy - 24,
      dr = a => {
        if (off(a)) return;
        if (a.lit) {
          x.globalAlpha = a.lit;
          x.drawImage(edge(a.c), a.x - 4 - cx, a.y - 4 - cy);
          x.globalAlpha = 1;
        }
        if (a.sh) {
          const s = shade(a.sh);
          x.drawImage(s, round(a.cx + 2 - s.width / 2 - cx), round(a.cy - s.height / 2 - cy));
        }
        if (a.a) {
          x.globalAlpha = a.a;
          x.drawImage(a.c, a.x - cx, a.y - cy);
          x.globalAlpha = 1;
        } else x.drawImage(a.c, a.x - cx, a.y - cy);
      },
      dyn = a => {
        if (a.eyes) {
          x.fillStyle = '#ffffff';
          x.fillRect(a.x - cx, a.y - cy, 1, 2);
          x.fillRect(a.x + 4 - cx, a.y - cy, 1, 2);
        } else if (a.ivywin) ivyWin(x, cx, cy);
        else if (off(a)) return;
        else if (a.rot) {
          x.save();
          x.translate(round(a.x + a.c.width / 2 - cx), round(a.y + a.c.height / 2 - cy));
          x.rotate(a.rot);
          x.drawImage(a.c, (-a.c.width / 2) | 0, (-a.c.height / 2) | 0);
          x.restore();
        } else if (a.al) {
          x.globalAlpha = a.al;
          x.drawImage(a.c, a.x - cx, a.y - cy);
          x.globalAlpha = 1;
        } else x.drawImage(a.c, a.x - cx, a.y - cy);
      };
    cx = floor(cx);
    cy = floor(cy);
    for (const a of S2) {
      while (i < L.length && L[i].z <= a.z) dyn(L[i++]);
      dr(a);
    }
    while (i < L.length) dyn(L[i++]);
    for (const f of W.fx)
      if (!f.top) {
        x.globalAlpha = min(1, f.l * 3);
        x.fillStyle = f.c;
        x.fillRect(round(f.x - cx), round(f.y - cy), f.s, f.s);
        x.globalAlpha = 1;
      }
    if (!sc.inside) {
      const k = W.sky(sc),
        se = sc.se;
      if ((k === 'sun' || k === 'cloud' || k === 'hot') && W.min < 1120) {
        const c = cloudy(),
          D = (W.t * 7) % 1700;
        for (const [a, b] of [
          [0, 40],
          [520, 230],
          [900, 380],
          [1300, 120],
          [260, 610],
          [1080, 660]
        ])
          x.drawImage(c, round(((a + D) % 1700) - 200 - cx), round(b - cy));
      }
      if (o.window !== 0)
        for (const b of bits) {
          const X = round(b.x - cx),
            Y = round(b.y - cy);
          if (k === 'rain') {
            /* it comes down on a slant, and what's nearest is longest */
            const l = 2 + floor(b.s * 2.99);
            x.fillStyle =
              W.shine > b.s * 0.8 + 0.1
                ? b.s > 0.5
                  ? 'rgba(255,243,200,.72)'
                  : 'rgba(250,232,190,.46)'
                : b.s > 0.66
                  ? 'rgba(216,234,248,.66)'
                  : b.s > 0.33
                    ? 'rgba(200,225,245,.5)'
                    : 'rgba(190,216,238,.36)';
            x.fillRect(X + 1, Y, 1, l);
            x.fillRect(X, Y + l, 1, l);
          } else if (k === 'snow') {
            x.fillStyle = '#ffffff';
            x.fillRect(X, Y, b.s > 0.7 ? 2 : 1, b.s > 0.7 ? 2 : 1);
          } else if (se === 'summer') {
            if (W.min > 1150) continue;
            x.fillStyle = 'rgba(255,250,200,.6)';
            x.fillRect(X, Y, 1, 1);
          } else {
            x.fillStyle = se === 'spring' ? '#ffdbe0' : pick2(LL.SEASON.autumn.leaf, b.s);
            x.fillRect(X, Y, 2, (floor(b.p * 3) % 2) + 1);
          }
        }
    }
    const dark = lights(x, w, h, cx, cy, sc);
    if (ivyIn && dark > 0.17) {
      x.globalAlpha = min(1, (dark - 0.17) * 3.6);
      ivyWin(x, cx, cy);
      x.globalAlpha = 1;
    }
    if (sun && sc.inside) LL.Daylight.dust(x, cx, cy, sun);
    else if (sun) LL.Daylight.beams(x, sc, cx, cy, w, h, sun);
    if (sc.live) sc.live(x, cx, cy, W.t);
    if (!sc.inside && sc.se === 'summer' && dark > 0.3 && o.window !== 0)
      for (const b of bits) {
        const q = (sin(b.p * 2.2) + 1) / 2;
        if (q > 0.5) {
          x.globalAlpha = (q - 0.5) * 2;
          x.fillStyle = '#e8ff8a';
          x.fillRect(round(b.x - cx), round(b.y - cy), 1, 1);
          x.globalAlpha = 1;
        }
      }
  });
  const pick2 = (a, s) => a[1 + ((s * 3.99) | 0)];
  /* the edge of a picture, lit up, for something that's waiting to be touched. It's four dots bigger all the way round. lit: how bright */
  const edges = new WeakMap(),
    edge = c => {
      let e = edges.get(c);
      if (!e) {
        const sheet = () => {
          const s = document.createElement('canvas');
          s.width = c.width + 8;
          s.height = c.height + 8;
          return [s, s.getContext('2d')];
        };
        const [to, x] = sheet();
        for (const [r, col] of [
          [4, 'rgba(255,214,64,.22)'],
          [3, 'rgba(255,220,84,.5)'],
          [2, '#ffe066'],
          [1, '#fffbe0']
        ]) {
          const [s, y] = sheet();
          for (let a = -r; a <= r; a++)
            for (let b = -r; b <= r; b++) if (abs(a) + abs(b) <= r + (r > 2)) y.drawImage(c, 4 + a, 4 + b);
          y.globalCompositeOperation = 'source-in';
          y.fillStyle = col;
          y.fillRect(0, 0, s.width, s.height);
          x.drawImage(s, 0, 0);
        }
        edges.set(c, (e = to));
      }
      return e;
    };
  /* the same picture with the bottom few rows gone: somebody down a hole */
  const low = new Map(),
    sunk = (c, n) => {
      let m = low.get(c);
      if (!m) low.set(c, (m = {}));
      if (!m[n]) {
        m[n] = document.createElement('canvas');
        m[n].width = c.width;
        m[n].height = max(1, c.height - n);
        m[n].getContext('2d').drawImage(c, 0, 0);
      }
      return m[n];
    };
  const bun = (L, b) => {
    if (b.over) return;
    const up = round(b.up || 0),
      c0 = b.frame(),
      c = up < 0 ? sunk(c0, -up) : c0,
      s = b.r.id === 'ivy' ? 14 : 9,
      X = round(b.x + (b.dx || 0) - c.width / 2 + (b.shake > 0 ? sin(b.a * 60) * 1.5 : 0)),
      Y = round(b.y - c0.height + 3 - b.z - (b.lift || 0) - up);
    if (b.shake > 0) b.shake -= 0.016;
    if (!up && L.cast) L.cast.push([c, X, round(b.y) + 2]);
    if (!up)
      L.push({
        c: shade(max(4, round(s - b.z * 0.2))),
        x: round(b.x + (b.dx || 0) - s - 1),
        y: round(b.y - s * 0.33),
        z: b.y - 0.3
      });
    if (b.lit) L.push({ c: edge(c), x: X - 4, y: Y - 4, z: b.y - 0.1, al: b.lit });
    L.push({ c, x: X, y: Y, z: b.y, rot: b.rot ? b.rot * (b.flip ? -1 : 1) : 0 });
    if (b.sign('mat'))
      L.push({
        c: spr('mat1', () => new Px(5, 4).oval(2.5, 2, 2.4, 1.9, '#4a3024')),
        x: round(b.x + (b.flip ? 3 : -8)),
        y: round(b.y - 13 - b.z),
        z: b.y + 0.05
      });
    if (b.sign('flies'))
      for (let i = 0; i < 3; i++)
        L.push({
          c: spr('fly', () => new Px(1, 1).rect(0, 0, 1, 1, '#111111')),
          x: round(b.x + cos(W.t * 5 + i * 2) * 10),
          y: round(b.y - 14 + sin(W.t * 7 + i * 2.4) * 6),
          z: b.y + 1
        });
  };
  /* somebody else has got the whole screen for a minute, and the scene's still going on underneath */
  W.over = null;
  W.draw = (x, o = {}) => {
    if (W.over) {
      x.imageSmoothingEnabled = false;
      return W.over(x, W.view.w, W.view.h);
    }
    if (W.scene.screen) {
      x.imageSmoothingEnabled = false;
      return W.scene.screen(x, W.view.w, W.view.h, W.t);
    }
    const { w, h } = W.view,
      sc = W.scene,
      q = W.quake > 0 ? round(sin(W.t * 70) * W.quake * 0.6) : 0,
      cx = floor(W.cam.x),
      cy = floor(W.cam.y) + q;
    x.imageSmoothingEnabled = false;
    const out = cx < 0 || cy < -(sc.head || 0) || cx + w > sc.w || cy + h > sc.h;
    if (out) {
      x.fillStyle = '#17131d';
      x.fillRect(0, 0, w, h);
    }
    if (out) {
      x.save();
      const X = max(0, -cx),
        Y = max(0, -cy),
        ww = min(w - X, sc.w - max(0, cx)),
        hh = min(h - Y, sc.h - max(0, cy));
      x.beginPath();
      x.rect(X, Y, ww, hh);
      x.clip();
      x.translate(X, Y);
      paint(x, sc, max(0, cx), max(0, cy), ww, hh);
      x.restore();
    } else paint(x, sc, cx, cy, w, h);
    if (W.still) spotlight(x, w, h);
    /* the colour going out of everything, and then the light (closed.js) */
    if (W.grey > 0) {
      x.globalCompositeOperation = 'saturation';
      x.fillStyle = `rgba(128,128,128,${W.grey})`;
      x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'source-over';
      x.fillStyle = `rgba(38,42,66,${W.grey * 0.26})`;
      x.fillRect(0, 0, w, h);
    }
    /* things that must stay readable: bubbles, words, hearts, arrows */
    for (const f of W.fx)
      if (f.top) {
        x.globalAlpha = f.toss ? 1 : min(1, f.l * 2.5);
        if (f.k) x.drawImage(f.k, round(f.x - f.k.width / 2 - cx), round(f.y - f.k.height / 2 - cy));
        else {
          x.fillStyle = f.c;
          x.fillRect(round(f.x - cx), round(f.y - cy), f.s, f.s);
        }
        x.globalAlpha = 1;
      }
    for (const m of W.marks) {
      const c = m.c || spr('arrow', () => LL.arrow()),
        bob = m.still ? 0 : round(sin(W.t * 4 + (m.o || 0)) * 2);
      if (!m.c) {
        const sx = m.x - cx,
          sy = m.y - cy,
          px = max(20, min(w - 20, sx)),
          py = max(58, min(h - 20, sy));
        if (abs(px - sx) > 10 || sy < 22 || sy > h + 6) {
          m.sx = px;
          m.sy = py;
          const side = abs(px - sx) > 10 ? (sx < px ? 1 : 3) : sy < py ? 2 : 0;
          x.save();
          x.translate(
            round(px + (side === 1 ? -1 : side === 3 ? 1 : 0) * bob),
            round(py + (side === 2 ? -1 : side === 0 ? 1 : 0) * bob)
          );
          x.rotate((side * Math.PI) / 2);
          x.drawImage(c, -(c.width >> 1), -(c.height >> 1));
          x.restore();
          continue;
        }
      }
      m.sx = m.x - cx;
      m.sy = m.y - c.height / 2 - cy;
      x.drawImage(c, round(m.x - c.width / 2 - cx), round(m.y - c.height + bob - cy));
    }
    if (W.black > 0) {
      x.fillStyle = `rgba(23,19,29,${W.black})`;
      x.fillRect(0, 0, w, h);
    }
  };
  W.toWorld = (px, py) => [px + floor(W.cam.x), py + floor(W.cam.y)];
  W.prewarm = function* () {
    for (const p of Object.keys(POSE))
      for (let i = 0; i < POSE[p].length; i++) {
        const L = POSE[p][i];
        spr(bunKey('ivy', 0.86) + p + i, () => LL.rabbit('ivy', L[0], 0.86, { ...L[1] }));
        yield;
      }
  };
  W.clearRabbit = () => {
    /* a rabbit whose coat has changed gets new pictures by itself */
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
