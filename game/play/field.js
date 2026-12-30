/* The Lucky Lop: the old gate in the back wall, the long path on the other side of it, and the field at the end, which is where Willie lives.
   The pictures are in fieldart.js and laneart.js. What's buried where, and what he remembers, is in js/half.js. What anybody says is in words/half.js */
(LL => {
  const { Px, INK, rnd } = LL,
    M = LL.Main,
    W = LL.World,
    C = LL.Close,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    Art = LL.FieldArt,
    { round, floor, min, max, sin, cos, abs, hypot, PI, random } = Math,
    S = globalThis.Sim,
    D = globalThis.LD,
    H = D.HALF,
    WORDS = globalThis.WORDS,
    ID = 'willie',
    G = () => M.g,
    pic = (k, f) => W.spr('field:' + k, f),
    /* you go in by the gate in your own back wall, a bit past the last pen */
    GATE = [897, 83],
    HOME = ['yard', GATE[0], 112],
    Field = (LL.Field = { GATE, HOME, open: 0 });

  /* ---------- in the yard ---------- */
  Field.gate = (g, put, spr, se) => {
    const open = S.halfOpen(g);
    put(
      spr('ogate' + se + open, () => Art.gate(se, open)),
      GATE[0],
      GATE[1],
      71
    );
  };

  /* ---------- the long path, and the field at the end of it ----------
     It's all one place. Your gate's at the bottom, and it's a good walk through the trees before there's a gap in the hedge, and the field */
  const FW = 720,
    /* the hedge, and how far it is from there to your gate */
    LY = 486,
    LONG = 1000,
    FH = LY + LONG + 22,
    /* the path goes straight up the middle of the field, from the gap to the gate he keeps locked */
    PX = 350,
    IN = [PX, FH - 48],
    HUT = [572, 210],
    DOOR = [546, 218],
    TRACTOR = [436, 228],
    CLIVE = [648, 306],
    POND = [150, 326, 62, 24],
    /* his patch: where it is, and how big a square is */
    BED = { x: 456, y: 272, w: 24, h: 21 },
    bedW = BED.w * S.PATCHW,
    bedH = BED.h * S.PATCHH,
    STAND = [BED.x - 26, BED.y + bedH + 4],
    MOLES = [440, 386];
  const seat = i => [BED.x + (i % S.PATCHW) * BED.w + BED.w / 2, BED.y + floor(i / S.PATCHW) * BED.h + BED.h - 4];
  /* which way it winds: how far down from the hedge, and how far over */
  const BENDS = [
      [0, 0],
      [64, 0],
      [222, -82],
      [392, 58],
      [546, -30],
      [712, 76],
      [884, -28],
      [962, 0],
      [LONG + 99, 0]
    ],
    at = y => {
      const u = y - LY;
      if (u <= 0) return PX;
      for (let i = 1; i < BENDS.length; i++) {
        const [a, p] = BENDS[i - 1],
          [b, q] = BENDS[i];
        if (u <= b) return PX + p + (q - p) * (0.5 - cos(((u - a) / (b - a)) * PI) / 2);
      }
      return PX;
    },
    /* a stream halfway, with a bridge over it, and a clearing further on with a log to sit on */
    STREAM = LY + 546,
    BRIDGE = at(STREAM),
    CLEAR = LY + 392,
    stream = x => STREAM + 6 * sin((x - BRIDGE) / 58) + 3 * sin((x - BRIDGE) / 23),
    bump = (y, m, w) => (abs(y - m) > w ? 0 : (1 + cos(((y - m) / w) * PI)) / 2),
    /* how much room there is each side of the path */
    room = y => (abs(y - STREAM) < 27 ? 13 : 25 + 3 * sin(y * 0.021) + 40 * bump(y, CLEAR, 92) - 8 * bump(y, LY, 60)),
    /* his signs: how far down, which side, and what else he's done to them */
    SIGNS = [
      [904, 1, { tilt: 3, drip: 1 }],
      [598, 1, { tilt: -3 }],
      [296, 1, { tilt: 4, wob: 1 }],
      [150, -1, { tilt: -2, goose: 1 }],
      [36, 1, { tilt: 2, wob: 1, back: 1 }]
    ].map(([u, side, o]) => ({ x: at(LY + u) + side * (room(LY + u) + 12), y: LY + u, side, o })),
    LAMPS = [
      [948, -1],
      [584, -1],
      [246, -1]
    ].map(([u, side]) => [at(LY + u) + side * (room(LY + u) + 8), LY + u]),
    LOG = [at(CLEAR) - 54, CLEAR + 10],
    STUMP = [at(CLEAR) + 52, CLEAR + 32],
    WILD = [at(CLEAR - 26) + 40, CLEAR - 26];
  const ground = se =>
    pic('ground' + se, () => {
      const p = new Px(FW, FH),
        g0 = LL.SEASON[se].g[0],
        way = [];
      LL.grass(p, se, 0, 0, FW, FH);
      p.rect(0, 0, FW, 78, g0, 0.5);
      Art.floor(p, se, LY - 6, FH - 16, at, y => room(y) + 6);
      Art.stream(p, stream, 10, se);
      for (let y = LY; y <= FH + 30; y += 10) way.push([at(y), y]);
      Art.paths(
        p,
        [
          [
            [
              [PX, -30],
              [PX, LY]
            ],
            11
          ],
          [way, 9.6],
          [
            [
              [PX, 252],
              [474, 251],
              [530, 240],
              [DOOR[0], 212]
            ],
            7
          ]
        ],
        se
      );
      p.rect(0, 0, FW, 74, g0, 0.3);
      Art.deck(p, BRIDGE - 18, STREAM - 24, 36, 48, se);
      /* it's worn away round the hut and the tractor, and there's a drip under her */
      p.oval(HUT[0], 211, 74, 6, INK, 0.2);
      p.oval(TRACTOR[0], 227, 53, 7, INK, 0.3);
      p.oval(TRACTOR[0] + 26, 231, 6, 2, '#2a2430', 0.5);
      Art.pond(p, ...POND, se);
      Art.edging(p, BED.x, BED.y, bedW, bedH, 3);
      Art.soil(p, BED.x, BED.y, bedW, bedH, BED.h, se, 3);
      p.rect(BED.x - 4, BED.y + bedH + 6, bedW + 8, 2, INK, 0.16);
      /* the shade under the hedge. There's none where the path goes through it */
      p.rect(0, LY - 6, PX - 25, 3, INK, 0.14);
      p.rect(PX + 25, LY - 6, FW - PX - 25, 3, INK, 0.14);
      /* your own grass, just inside the wall */
      p.rect(0, FH - 14, FW, 3, INK, 0.2);
      return p;
    });
  const bush = (se, i) => W.spr('bu' + se + (i % 5), () => LL.bush(se, 2 + (i % 5), 9 + (i % 3))),
    tree = (se, i) => W.spr('tr' + se + (i % 6), () => LL.tree(se, 2 + (i % 6), 20 + (i % 6))),
    dim = (k, f, d) =>
      pic(k + (d ? 'd' : ''), () => {
        const t = f();
        if (d) LL.light(t, [0.7, 0.77, 0.88]);
        return t;
      }),
    far = (se, i) =>
      W.spr('tf' + se + (i % 4), () => {
        const t = LL.tree(se, 30 + (i % 4), 17);
        LL.light(t, [0.72, 0.78, 0.92]);
        return t;
      }),
    /* the woods. How far across each one is, how tall, and how to draw it. d: it's further in, where it's darker */
    WOODS = [
      [50, 116, 14, (se, i, d) => dim('oak' + se + (i % 3), () => Art.oak(se, i % 3), d)],
      [26, 106, 9, (se, i, d) => dim('birch' + se + (i % 4), () => Art.birch(se, i % 4), d)],
      [25, 98, 9, (se, i, d) => dim('fir' + se + (i % 3), () => Art.fir(se, i % 3), d)]
    ],
    under = (se, i) => {
      const k = i % 12;
      return k < 4
        ? pic('fern' + se + (i % 3), () => Art.fern(se, i % 3))
        : k < 6
          ? bush(se, i)
          : k < 9
            ? pic('drift' + se + (i % 4), () => Art.drift(se, i % 4))
            : k < 10 && se !== 'winter'
              ? pic('nettle' + se + (i % 2), () => Art.nettles(se, i % 2))
              : W.spr('tu' + se + (i % 7), () => LL.tuft(se, i % 7));
    };
  /* he's in, and he's asleep, until you wake him up. After that it depends what you said to him */
  const asleep = g => !S.half(g).end,
    outside = g => S.halfWillie(g);
  LL.Away[ID] = () => {
    const g = W.g,
      m = S.half(g),
      se = D.SEASONS[S.season(g.day)],
      sc = {
        id: ID,
        away: 1,
        walk: 1,
        back: HOME,
        w: FW,
        h: FH,
        se,
        ground: ground(se),
        items: [],
        lamps: [[HUT[0] + 14, 170], ...LAMPS.map(([x, y]) => [x + 4, y - 32])],
        solids: [
          [-40, 0, PX + 8, 112],
          [PX + 32, 0, 500, 112],
          [PX - 34, 0, 70, 104],
          [-30, 100, 40, 380],
          [FW - 10, 100, 40, 380],
          /* the hut, and what's leaning on it */
          [HUT[0] - 70, 120, 142, 92],
          [TRACTOR[0] - 52, 196, 104, 32],
          [BED.x - 5, BED.y - 4, bedW + 10, bedH + 10],
          [CLIVE[0] - 5, CLIVE[1] - 5, 10, 6],
          [POND[0] - POND[2] - 4, POND[1] - POND[3], POND[2] * 2 + 8, POND[3] * 2],
          /* the hedge */
          [-40, LY - 20, PX + 16, 18],
          [PX + 24, LY - 20, 500, 18],
          /* the wall, with your gate in it */
          [-40, FH - 24, PX + 14, 40],
          [PX + 26, FH - 24, 500, 40],
          [PX - 34, FH - 14, 70, 30],
          [LOG[0] - 44, LOG[1] - 12, 88, 12],
          [STUMP[0] - 12, STUMP[1] - 8, 24, 8]
        ],
        spots: () => spots(G()),
        marks: () => marks(G()),
        tick: dt => tick(G(), dt),
        live: (x, cx, cy, t) => live(x, cx, cy, t, se)
      };
    for (let y = LY - 4; y < FH - 20; y += 12) {
      const c = at(y + 6),
        r = room(y + 6);
      sc.solids.push([-40, y, c - r + 40, 12], [c + r, y, FW - c - r + 40, 12]);
    }
    const put = (c, x, y, z = y, sh = 0, solid = 0) => {
      sc.items.push({ c, x: round(x - c.width / 2), y: round(y - c.height + 2), z, sh, cx: x, cy: y });
      if (solid) sc.solids.push([x - solid / 2, y - 5, solid, 6]);
    };

    /* ---------- the woods ---------- */
    /* nothing's allowed to stand in front of these */
    const keep = [
        ...SIGNS.map(s => [s.x, s.y, 30]),
        ...LAMPS.map(([x, y]) => [x, y, 14]),
        [...LOG, 54],
        [...STUMP, 20],
        [...WILD, 30],
        [BRIDGE, STREAM + 30, 44]
      ],
      hides = (x, y, w, h) => keep.some(([a, b, r]) => abs(x - a) < r + w && y > b && y - h < b - 4),
      /* whether you'd still be able to see the path past it */
      over = (x, y, w, h) => {
        for (let q = 0; q < h; q += 12) if (abs(x - at(y - q)) < w + 10 + (q ? 0 : 12)) return 1;
        return 0;
      },
      wet = (x, y, w) => abs(y - 5 - stream(x)) < w;
    for (let j = 0, y = LY + 34; y < FH - 34; j++, y += 23)
      for (let i = 0; i < 14; i++) {
        const x = i * 56 - 8 + (j % 2) * 28 + (rnd(i, j, 11) - 0.5) * 24,
          Y = round(y + (rnd(i, j, 12) - 0.5) * 14),
          d = abs(x - at(Y)) - room(Y),
          n = floor(rnd(i, j, 13) * 60);
        if (d < 26 || wet(x, Y, 16)) continue;
        const l = d > 64 ? [0, 0, 1, 2, 1, 0][n % 6] : [1, 2, 1, 1][n % 4],
          t = [l, 1, 2].find(k => !over(x, Y, WOODS[k][0], WOODS[k][1]) && !hides(x, Y, WOODS[k][0], WOODS[k][1]));
        if (t === undefined) {
          if (!hides(x, Y, 18, 26)) put(under(se, n), x, Y);
        } else put(WOODS[t][3](se, n, d > 130), x, Y, Y, WOODS[t][2]);
      }
    /* what grows along the edge of the path */
    for (let y = LY + 16, i = 0; y < FH - 30; y += 9, i++)
      for (const q of [-1, 1]) {
        const n = floor(rnd(i, q, 14) * 60),
          Y = y + (q > 0 ? 4 : 0),
          x = at(Y) + q * (room(Y) + 8 + rnd(i, q, 15) * 26);
        if (rnd(i, q, 16) < 0.24 || wet(x, Y, 17) || hides(x, Y, 14, 20)) continue;
        put(under(se, n), x, Y);
      }
    /* reeds down by the water */
    for (let i = 0; i < 9; i++) {
      const x = 30 + i * 84 + (rnd(i, 1, 17) - 0.5) * 40,
        Y = stream(x) + (i % 2 ? 19 : -9);
      if (abs(x - BRIDGE) > 44)
        put(
          pic('reeds' + se + (i % 3), () => Art.reeds(se, i % 3)),
          x,
          Y
        );
    }
    for (const q of [-1, 1])
      put(
        pic('rail' + se, () => Art.rail(se, 46)),
        BRIDGE + q * 18,
        STREAM + 27,
        STREAM + 27
      );
    put(
      pic('log' + se, () => Art.log(se)),
      ...LOG,
      LOG[1],
      40
    );
    put(
      pic('stump' + se, () => Art.stump(se)),
      ...STUMP,
      STUMP[1],
      13
    );
    SIGNS.forEach(({ x, y, o }, i) =>
      put(
        pic('sign' + se + i, () => Art.sign(WORDS.half.signs[i], { ...o, se })),
        x,
        y,
        y,
        7
      )
    );
    for (const [x, y] of LAMPS)
      put(
        pic('lamp' + se, () => Art.lamp(se)),
        x,
        y,
        y,
        6
      );
    /* the hedge at the end of it, and somebody's bed for a gate */
    for (let i = 0; i < 49; i++) {
      const x = 2 + i * 15;
      if (abs(x - PX) > 27) put(bush(se, i * 3 + 1), x, LY - 5 - (i % 2) * 4, LY - 5 - (i % 2) * 4);
    }
    put(
      pic('bed' + se, () => Art.bed(se)),
      PX - 46,
      LY + 3,
      LY + 3,
      8
    );
    /* your own wall, from the back */
    const wall = (x, k, end = 0) =>
      put(
        pic('wall' + se + k + end, () => LL.wall(80, se, k, end)),
        x + 40,
        FH - 14,
        FH - 14
      );
    for (let i = 0; i < 5; i++) {
      wall(PX - 33 - 80 * (i + 1), 7 + i * 80, i ? 0 : 2);
      wall(PX + 33 + 80 * i, i * 80, i ? 0 : 1);
    }
    put(
      pic('back' + se, () => Art.gateBack(se)),
      PX,
      FH - 13,
      FH - 13.5
    );

    /* ---------- the field ---------- */
    /* the hedge along the top, and the trees that come right up to it */
    for (let i = 0; i < 13; i++)
      if (abs(i * 61 + 6 - PX) > 26) put(far(se, i + 1), i * 61 + 6, 46 + ((i * 11) % 7), 0.5);
    for (let i = 0; i < 14; i++) {
      const x = 14 + i * 54;
      if (abs(x - PX) > 44) put(tree(se, i + 3), x, 82 + ((i * 13) % 6), 1 + i * 0.01);
    }
    for (let i = 0; i < 43; i++) {
      const x = 4 + i * 17;
      if (abs(x - PX) > 54) put(bush(se, i * 3), x, 101 - (i % 2) * 5, 60 + (i % 2 ? 0 : 1));
    }
    for (let y = 112, i = 0; y < LY - 14; y += 13, i++) {
      put(bush(se, i), 3, y);
      put(bush(se, i + 2), FW - 3, y);
    }
    put(
      pic('lock' + se, () => Art.locked(se, WORDS.half.keepOut)),
      PX,
      106,
      106
    );
    /* where he lives */
    put(
      pic('hut' + se + Field.open, () => Art.hut(se, { open: Field.open, no: WORDS.half.no })),
      HUT[0],
      HUT[1],
      HUT[1] - 2
    );
    put(
      pic('tractor' + se, () => Art.tractor(WORDS.half.doreen, se)),
      TRACTOR[0],
      TRACTOR[1] + 2,
      TRACTOR[1]
    );
    put(
      pic('churn' + se, () => Art.churn(se)),
      652,
      222,
      222,
      7,
      12
    );
    put(
      pic('churn' + se, () => Art.churn(se)),
      667,
      217,
      217,
      7,
      12
    );
    put(
      pic('block' + se, () => Art.block(se)),
      676,
      250,
      250,
      10,
      22
    );
    put(
      pic('can' + se, () => Art.can(se)),
      672,
      330,
      330,
      9,
      18
    );
    put(
      pic('bucket' + se, () => Art.bucket(se)),
      652,
      352,
      352,
      8,
      14
    );
    /* what he's growing. It's a row of each, and he puts it all back, in time */
    const rows = Art.ROWS[se];
    for (let i = 0; i < S.PATCHW * S.PATCHH; i++) {
      const [x, y] = seat(i),
        k = S.halfCrop(g, i),
        v = rows[floor(i / S.PATCHW)];
      if (k === 2)
        put(
          pic(['veg', v, se, i % 3].join(), () => Art.veg(v, se, 0, i % 3)),
          x,
          y + 1,
          y
        );
      else {
        put(
          pic('hole' + (i % 4), () => Art.hole(0, i % 4)),
          x,
          y + 4,
          2
        );
        if (k)
          put(
            pic('shoot' + (i % 2), () => Art.shoot(0, i % 2)),
            x,
            y,
            y
          );
      }
    }
    rows.forEach((v, r) =>
      put(
        pic('packet' + se + v, () => Art.packet(v, se)),
        BED.x - 10,
        BED.y + r * BED.h + 17,
        BED.y + r * BED.h + 17
      )
    );
    put(
      pic('clive' + se, () => Art.clive(se)),
      ...CLIVE,
      CLIVE[1],
      9
    );
    if (S.halfMoles(g))
      put(
        pic('moles' + se, () => Art.board(WORDS.half.moles, se)),
        MOLES[0],
        MOLES[1],
        MOLES[1],
        7,
        8
      );
    /* the other side of the path */
    put(
      pic('reeds' + se + 1, () => Art.reeds(se, 1)),
      POND[0] + 44,
      POND[1] - 17,
      POND[1] - 17
    );
    put(
      pic('reeds' + se + 5, () => Art.reeds(se, 5)),
      POND[0] - 58,
      POND[1] + 20,
      POND[1] + 20
    );
    put(
      pic('trough' + se, () => Art.trough(se)),
      246,
      214,
      214,
      26,
      50
    );
    put(
      pic('bales' + se, () => Art.bales(se)),
      96,
      200,
      200,
      38,
      78
    );
    for (const [x, y, i] of [
      [52, 278, 2],
      [246, 436, 4],
      [44, 444, 1],
      [676, 446, 0],
      [424, 454, 5],
      [684, 176, 3]
    ])
      put(tree(se, i), x, y, y, 14, 12);
    for (const [x, y, i] of [
      [274, 154, 1],
      [184, 236, 3],
      [24, 362, 0],
      [150, 446, 2],
      [560, 442, 4],
      [694, 384, 1],
      [92, 392, 2],
      [404, 150, 0],
      [618, 454, 3]
    ])
      put(bush(se, i), x, y, y, 11, 12);
    for (let i = 0; i < 74; i++) {
      const x = 22 + rnd(i, 51, 5) * (FW - 44),
        y = 122 + rnd(i, 52, 5) * (LY - 150);
      if (sc.solids.some(s => x > s[0] - 10 && x < s[0] + s[2] + 10 && y > s[1] - 4 && y < s[1] + s[3] + 12)) continue;
      if (abs(x - PX) < 20 || (abs(y - 246) < 16 && x > PX && x < 600)) continue;
      put(
        i % 3
          ? W.spr('tu' + se + (i % 7), () => LL.tuft(se, i % 7))
          : W.spr('fl' + se + (i % 5), () => LL.flowers(se, i % 5)),
        x,
        y,
        y - 2
      );
    }
    sc.items.sort((a, b) => a.z - b.z);
    return W.grid(sc);
  };

  /* ---------- what moves ---------- */
  let gt = 0,
    zt = 0,
    told = 0;
  /* she keeps to two bits of grass, below the pond and beside it, and goes round the end of the water between them.
     Any nearer the tree, and she looks as if she's stood on top of it */
  const GOOSE = [168, 388],
    BELOW = () => [130 + random() * 60, 376 + random() * 24],
    BESIDE = () => [250 + random() * 68, 302 + random() * 44],
    ROUND = [228, 357],
    goose = { x: GOOSE[0], y: GOOSE[1], d: 'r', f: 0, t: 2, to: null, shy: 0, n: 0 },
    wild = { x: WILD[0], y: WILD[1], f: 0, off: 0, t: 1 };
  const show = (k, c, x, y, z, up = 0) => {
    const e = W.extra.find(e => e.k === k) || (W.extra.push({ k, scene: ID }), W.extra[W.extra.length - 1]);
    Object.assign(e, { scene: ID, c, x, y, z, up });
  };
  const flip = (k, c) =>
    pic(k + 'f', () => {
      const p = new Px(c.width, c.height),
        t = document.createElement('canvas');
      t.width = c.width;
      t.height = c.height;
      const x = t.getContext('2d');
      x.translate(c.width, 0);
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      p.d.set(x.getImageData(0, 0, c.width, c.height).data);
      return p;
    });
  /* she goes where she likes, on her own side of the path, and she doesn't like being followed */
  const waddle = dt => {
    const q = goose,
      me = W.player,
      d = hypot(me.x - q.x, me.y - q.y);
    q.t -= dt;
    if (d < 46 && q.shy <= 0) {
      q.shy = 4;
      q.to = null;
      q.f = 1;
      q.t = 1.6;
      q.d = me.x > q.x ? 'r' : 'l';
      W.say(q.x, q.y - 42, WORDS.half.honk, '#fff6df');
      A.play('honk');
    }
    q.shy -= dt;
    if (q.to) {
      const dx = q.to[0] - q.x,
        dy = q.to[1] - q.y,
        l = hypot(dx, dy);
      if (l < 2) {
        q.to = null;
        q.t = q.x > 200 && q.y > 350 ? 0 : 1 + random() * 2;
      } else {
        const v = d < 60 ? 46 : 20,
          nx = q.x + (dx / l) * v * dt,
          ny = q.y + (dy / l) * v * dt;
        if (W.hit(nx, ny)) q.to = null;
        else {
          q.x = nx;
          q.y = ny;
          q.n += dt * (v / 7);
          if (abs(dx) > 2) q.d = dx > 0 ? 'r' : 'l';
        }
      }
      q.f = 0;
    } else if (q.t <= 0) {
      const turn = q.x > 200 && q.y > 350,
        r = turn ? 1 : random();
      if (r < 0.4) {
        q.f = 2;
        q.t = 1.2 + random();
      } else if (r < 0.55) {
        q.f = 0;
        q.t = 1.5;
      } else if (turn) q.to = random() < 0.5 ? BELOW() : BESIDE();
      else q.to = random() < 0.35 ? ROUND : q.x > 200 ? BESIDE() : BELOW();
    }
    const c = pic('goose' + q.f, () => Art.goose(q.f));
    show('goose', q.d === 'l' ? flip('goose' + q.f, c) : c, q.x, q.y + 1, q.y, q.to ? floor(q.n) % 2 : 0);
  };
  /* a wild one, in the clearing. She lets you get so far, and then she's off */
  const hop = dt => {
    const q = wild,
      d = hypot(W.player.x - q.x, W.player.y - q.y);
    if (q.off > 1.1) return (W.extra = W.extra.filter(e => e.k !== 'wild'));
    if (q.off) {
      q.off += dt;
      q.x += 118 * dt;
      q.y -= 16 * dt;
      q.f = floor(q.off * 7) % 2 ? 2 : 3;
    } else if (d < 58) {
      q.off = 0.01;
      A.play('thump', 0.5);
    } else if ((q.t -= dt) < 0 || d < 110) {
      q.f = d < 110 ? 1 : q.f ? 0 : 1;
      q.t = 1.4 + random() * 2;
    }
    show(
      'wild',
      pic('wild' + q.f, () => Art.wild(q.f)),
      q.x,
      q.y + 1,
      q.y,
      q.f === 2 ? 5 : 0
    );
  };
  const tick = (g, dt) => {
    waddle(dt);
    hop(dt);
    /* the crow isn't frightened of Clive. Nobody's told Clive */
    const cr = floor(W.t / 1.7) % 4 === 1 ? 1 : 0;
    show(
      'crow',
      pic('crow' + cr, () => Art.crow(cr)),
      CLIVE[0] + 21,
      CLIVE[1],
      CLIVE[1] + 0.2,
      43
    );
    /* fast asleep, and you can hear it from here */
    if ((zt -= dt) < 0) {
      zt = 1.5;
      if (asleep(g) && !Field.open && hypot(W.player.x - HUT[0], W.player.y - HUT[1]) < 210)
        W.say(HUT[0] + 18 + random() * 10, 160, 'Z', '#fff2b0');
    }
    if ((gt -= dt) > 0) return;
    gt = 0.5;
    const w = W.npc(ID);
    if (outside(g) && !w && !Field.open) {
      const n = W.person(ID, D.PEOPLE.willie, STAND[0], STAND[1], ID);
      n.dir = 'r';
      n.brain = stand;
    }
    /* you'd hear the phone from here, and somebody at the gate */
    const now = g.call && !S.chatty(g.call) ? 1 : S.atGate(g) ? 2 : 0;
    if (now && now !== told)
      UI.toast(now === 1 ? WORDS.half.thePhone : WORDS.half.somebodyWaiting, { pic: now === 1 ? 'phone' : 'people' });
    told = now;
  };
  /* he's got his eye on them, and every so often he puts one straight that was straight already */
  const stand = (n, dt) => {
    n.bt = (n.bt ?? 2) - dt;
    if (n.bt > 0) return;
    n.act = n.act ? '' : random() < 0.5 ? 'tend' : '';
    n.dir = n.act || random() < 0.7 ? 'r' : random() < 0.5 ? 'd' : 'u';
    n.bt = n.act ? 1.4 : 2.4 + random() * 2;
  };
  const live = (x, cx, cy, t, se) => {
    const a = W.ambient(W.min),
      k = 0.42 + (a[0] + a[1] + a[2]) * 0.19,
      X = HUT[0] + Art.POT[0] - cx,
      Y = HUT[1] - 2 + Art.POT[1] - cy;
    /* smoke, and it leans whichever way the wind's going */
    for (let i = 0; i < 9; i++) {
      const u = ((W.calm ? 3 : t) * 0.16 + i / 9) % 1,
        r = 2 + u * 7,
        c = pic('puff' + round(r), () => {
          const p = new Px(round(r) * 2 + 2, round(r) * 2);
          p.oval(p.w / 2, p.h / 2, round(r), round(r) * 0.8, '#e8e6ee');
          p.oval(p.w / 2 - 1, p.h / 2 - 1, round(r) * 0.6, round(r) * 0.45, '#ffffff');
          return p;
        });
      x.globalAlpha = min(1, u * 8) * (1 - u) * 0.62 * k;
      x.drawImage(c, round(X + u * 26 + sin(u * 9 + i) * 3 - c.width / 2), round(Y - u * 58 - c.height / 2));
    }
    /* a bit of light on the water */
    if (se !== 'winter')
      for (let i = 0; i < 5; i++) {
        const u = (sin(t * 1.3 + i * 2.1) + 1) / 2;
        x.globalAlpha = u * 0.5 * k;
        x.fillStyle = '#dff4fb';
        x.fillRect(
          round(POND[0] - 40 + i * 19 + sin(t * 0.4 + i) * 4 - cx),
          round(POND[1] - 9 + ((i * 7) % 20) - cy),
          5 + ((i * 3) % 5),
          1
        );
      }
    /* and the stream goes by, under the bridge and off to somebody else's field */
    if (se !== 'winter')
      for (let i = 0; i < 26; i++) {
        const X = (i * 28.7 + (W.calm ? 0 : t) * (15 + (i % 3) * 5)) % (FW + 30),
          Y = stream(X) - 4 + ((i * 5) % 11);
        if (abs(X + 4 - BRIDGE) < 27) continue;
        x.globalAlpha = (0.32 + 0.3 * sin(t * 2 + i)) * k;
        x.fillStyle = '#e6f7fc';
        x.fillRect(round(X - cx), round(Y - cy), 4 + (i % 4) * 2, 1);
      }
    /* butterflies, if it's the weather for them */
    if (se < 'w' && se !== 'autumn' && !/rain|snow/.test(S.weather(G()).k) && W.min < 1080)
      for (let i = 0; i < 3; i++) {
        const u = t * (0.5 + i * 0.13) + i * 7,
          X = at(CLEAR) + sin(u) * 58 + sin(u * 2.3) * 14,
          Y = CLEAR - 24 + cos(u * 1.4) * 26 + sin(u * 5) * 3,
          f = floor(t * 9 + i) % 2;
        x.globalAlpha = k;
        x.fillStyle = ['#ffe25e', '#ffffff', '#f7a24a'][i];
        if (f) {
          x.fillRect(round(X - 3 - cx), round(Y - 2 - cy), 3, 3);
          x.fillRect(round(X + 1 - cx), round(Y - 2 - cy), 3, 3);
        } else {
          x.fillRect(round(X - 1 - cx), round(Y - 3 - cy), 1, 4);
          x.fillRect(round(X + 1 - cx), round(Y - 3 - cy), 1, 4);
        }
        x.fillStyle = INK;
        x.fillRect(round(X - cx), round(Y - 2 - cy), 1, 4);
      }
    x.globalAlpha = 1;
  };

  /* ---------- going in, and coming home ---------- */
  Field.go = async () => {
    const g = G(),
      m = S.half(g);
    if (!S.halfOpen(g) || M.cut) return;
    m.been = m.been || g.day;
    told = 0;
    Field.open = 0;
    Object.assign(goose, { x: GOOSE[0], y: GOOSE[1], to: null, f: 0, t: 2, shy: 1 });
    Object.assign(wild, { x: WILD[0], y: WILD[1], f: 0, off: 0, t: 1 });
    await M.move(ID, ...IN, 'creak');
    W.player.dir = 'u';
    M.save();
  };
  const tidy = () => {
    W.gone(ID);
    W.extra = W.extra.filter(e => e.scene !== ID);
    Field.open = 0;
  };
  Field.home = async () => {
    if (M.cut) return;
    await M.move(...HOME, 'creak');
    tidy();
    W.player.dir = 'd';
    M.save();
  };

  /* ---------- what you can do here ---------- */
  const tell = k => () => UI.tell(H.look[k]);
  const spots = g => {
    const L = [],
      m = S.half(g),
      why = S.halfWhy(g),
      add = s => L.push({ r: 30, icon: 'eye', label: WORDS.half.look, ...s });
    add({ id: 'home', at: [PX, FH - 30], r: 34, label: WORDS.half.backToTheYard, icon: 'gate', do: Field.home });
    add({ id: 'lock', at: [PX, 122], r: 30, box: [PX - 46, 60, 92, 44], do: tell('lock') });
    const w = W.npc(ID);
    if (w && !w.path)
      add({
        id: 'willie',
        at: [w.x - 24, w.y + 4],
        r: 46,
        first: 1,
        soft: 0,
        label: WORDS.half.talkToWillie,
        icon: 'talk',
        do: () => Field.chat()
      });
    add({
      id: 'patch',
      at: [BED.x + bedW / 2, BED.y + bedH + 18],
      r: 26,
      box: [BED.x - 8, BED.y - 2, bedW + 16, bedH + 4],
      far: 26,
      label: why ? WORDS.half.look : m.dug.length ? WORDS.half.keepDigging : WORDS.half.digUpTheVeg,
      icon: why ? 'eye' : 'spade',
      do: () =>
        why
          ? UI.tell(why === 'late' ? H.late : why === 'wet' ? H.wet : H.look[g.day - m.x > 9 ? 'patch' : 'mend'])
          : Field.dig(),
      alt: { id: 'halfmap', label: WORDS.half.lookAtTheMap, icon: 'note', do: () => LL.Half.map() }
    });
    add({
      id: 'hut',
      at: DOOR,
      r: 26,
      box: [DOOR[0] - 16, 150, 30, 60],
      label: WORDS.half.listen,
      do: tell(asleep(g) ? 'asleep' : m.end === 'all' ? 'sulk' : 'hut')
    });
    add({
      id: 'tractor',
      at: [TRACTOR[0], TRACTOR[1] + 10],
      r: 26,
      box: [TRACTOR[0] - 48, 170, 96, 58],
      do: tell('tractor')
    });
    add({
      id: 'crow',
      at: [CLIVE[0] + 4, CLIVE[1] + 8],
      r: 20,
      box: [CLIVE[0] - 14, CLIVE[1] - 60, 28, 56],
      do: tell('crow')
    });
    if (S.halfMoles(g)) add({ id: 'moles', at: [MOLES[0], MOLES[1] + 8], r: 18, do: tell('moles') });
    add({ id: 'goose', at: [goose.x, goose.y + 4], r: 28, do: tell('goose') });
    /* and all the way down the path */
    SIGNS.forEach((s, i) =>
      add({
        id: 'sign' + i,
        at: [s.x - s.side * 18, s.y + 5],
        r: 26,
        box: [s.x - 24, s.y - 46, 48, 46],
        do: () => UI.tell(H.signs[i])
      })
    );
    add({
      id: 'log',
      at: [LOG[0] + 20, LOG[1] + 10],
      r: 26,
      box: [LOG[0] - 44, LOG[1] - 30, 88, 32],
      do: () => UI.tell(H.log)
    });
    add({ id: 'bridge', at: [BRIDGE, STREAM + 4], r: 16, do: () => UI.tell(H.bridge) });
    add({ id: 'bed', at: [PX - 22, LY + 10], r: 18, box: [PX - 70, LY - 38, 48, 40], do: () => UI.tell(H.bed) });
    if (!wild.off)
      add({
        id: 'wild',
        at: [wild.x, wild.y],
        r: 104,
        soft: 1,
        box: [wild.x - 14, wild.y - 28, 30, 30],
        do: () => UI.tell(H.wild)
      });
    return L;
  };
  const marks = g => {
    if (UI.busy() || S.halfWhy(g)) return;
    W.marks.push({ x: BED.x + bedW / 2, y: BED.y - 16, id: 'patch', c: W.spr('icspade', () => LL.I.spade()) });
  };
  /* in the yard, it's a gate like any other, once it's open */
  const mom = P.momSpots;
  P.momSpots = (g, add) => {
    mom(g, add);
    if (W.scene.id !== 'yard') return;
    const open = S.halfOpen(g);
    add({
      id: 'backgate',
      at: [GATE[0], 104],
      r: 30,
      box: [GATE[0] - 22, 46, 44, 36],
      soft: open ? 0 : 1,
      label: open ? WORDS.half.throughTheGate : WORDS.half.look,
      icon: open ? 'gate' : 'eye',
      do: open ? Field.go : () => UI.tell(H.shut)
    });
  };

  /* the lines in the corner. From in here, the only way to any of them's back through the gate */
  const go = M.goTo;
  M.goTo = async q => {
    if (!W.scene || !W.scene.walk) return go(q);
    const g = G();
    if (!g || UI.busy() || M.cut) return;
    A.play('tap');
    if (q && q.w === 'half' && !S.halfKeith(g)) {
      M.want = 'patch';
      return W.walk(W.player, BED.x + bedW / 2, BED.y + bedH + 18);
    }
    /* it's a long way back, so that's done for you */
    await Field.home();
    go(q);
  };
  Field.at = { BED, seat, STAND, DOOR, HUT, PX };
  Field.kit = { pic, show, tidy };
  Field.dig = () => {};
  Field.chat = () => {};
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
