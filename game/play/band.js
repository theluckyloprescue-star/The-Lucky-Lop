/* The Lucky Lop: what you see at the bandstand. The orchard from the front, with as many people on the grass as really came, and the day itself.
   The wedding, and the picnic for everybody you've found, are in here too. The pages where you pick something and get ready for it are in bandpage.js.
   The sums are in js/band.js, the words in words/band.js and words/screens/band.js, and the pictures in bandart.js */
(LL => {
  const P = LL.Panels,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    Aw = LL.Away,
    B = LL.BandArt,
    L = LL.Land,
    T = LL.T,
    S = globalThis.Sim,
    D = globalThis.LD,
    { rnd } = LL,
    { round, floor, sin, abs, min, max, random, hypot } = Math,
    { btn } = P.h,
    { pic, gbp } = UI,
    G = () => M.g,
    spr = (k, f) => W.spr('bs:' + k, f),
    X = D.SHOWS,
    wait = ms => UI.wait(ms / (UI.quick || 1));

  /* ---------- the orchard, from the front ----------
     CX: the middle. TOP: the bottom of the steps. FEET: where somebody on the bandstand is standing, at the front of it and at the back.
     ME: where you are, by the corner post */
  const CX = 330,
    TOP = 134,
    FEET = [114, 107],
    ME = [206, 136],
    HAIRS = ['black', 'brown', 'blonde', 'ginger', 'grey', 'grey'],
    TOPS = ['navy', 'green', 'purple', 'red', 'yellow', 'cream', 'blue'],
    STYLES = ['short', 'crop', 'quiff', 'curly', 'bob', 'long', 'pony', 'bun', 'plaits'];
  /* what's on: { k, n, sky, min, act, food, stalls, tent, eve, fams, kids, has(job) } */
  let on = null,
    at = '';

  const flip = p => new LL.Px(p.w, p.h).blit(p, 0, 0, 1),
    /* flat on the grass, under something */
    shadow = (put, x, y, w) =>
      put(
        spr('sh' + w, () => {
          const p = new LL.Px(w, 14);
          p.oval(w / 2, 7, w / 2, 7, '#17131d', 0.22);
          return p;
        }),
        x,
        y + 5,
        4
      );

  /* if it was raining when they left the house, they've dressed for it */
  const COATS = ['mac:yellow', 'wax:olive', 'mac:red', 'wax:navy', 'mac:teal', 'mac:navy', 'wax:brown', 'mac:green'],
    WELLIES = ['green', 'navy', 'red', 'black', 'yellow', 'purple'],
    forRain = (l, i) => ({
      ...l,
      hat: undefined,
      on: {
        ...l.on,
        top: COATS[(rnd(i, 3, 71) * 8) | 0],
        feet: 'wellies:' + WELLIES[(rnd(i, 4, 71) * 6) | 0],
        ...(rnd(i, 5, 71) < 0.35 && { head: 'bucket:' + ['olive', 'yellow', 'navy'][i % 3] })
      }
    });
  /* who's come. The families you've found are the first through the gate, and after that it's the village */
  const looks = () => {
    const g = G(),
      seed = g.day * 7,
      l = [];
    for (let i = 0; i < min(34, on.n); i++) {
      const h = k => rnd(i, seed, k);
      const who =
        on.fams && on.fams[i] !== undefined
          ? M.famLook(on.fams[i])
          : i % 3 === 0
            ? M.famLook((h(1) * 26) | 0)
            : {
                n: '',
                skin: 'abcd'[(h(2) * 4) | 0],
                hair: HAIRS[(h(3) * 6) | 0],
                top: TOPS[(h(4) * 7) | 0],
                style: STYLES[(h(5) * 9) | 0],
                glasses: h(6) < 0.2 ? 1 : 0,
                hat: h(7) < 0.12 ? (S.season(g.day) === 1 ? 'sun' : 'woolly') : undefined,
                kid: on.kids && h(8) < on.kids ? 1 : 0
              };
      l.push(on.sky === 'rain' ? forRain(who, i) : who);
    }
    return l;
  };

  /* where they sit, or stand, the best places first: [x, y, which way, what they're doing]. The middle's left clear, for the path */
  const face1 = (x, y) => (abs(x - CX) > (y - 84) * 1.7 ? (x < CX ? 'r' : 'l') : 'u'),
    clear = (x, y) => abs(x - ME[0]) > 24 || y > 186;
  const rows = (dx, dy, wob, far = 26) => {
    const l = [];
    for (let r = 0; r < 7; r++)
      for (let c = -9; c <= 9; c++) {
        const i = r * 19 + c + 9,
          x = CX + (c + (c < 0 ? -0.35 : c ? 0.35 : 99)) * dx + (rnd(i, 1, 21) - 0.5) * wob,
          y = 164 + r * dy + (rnd(i, 2, 21) - 0.5) * wob * 0.6 - max(0, abs(c) - 3) * 1.6;
        if (x > 34 && x < 626 && y < 350 && clear(x, y))
          l.push([x, y, abs(x - CX) * 0.42 + r * dy + rnd(i, G().day, 22) * far]);
      }
    return l.sort((a, b) => a[2] - b[2]);
  };
  const chair = (put, i, x, y, d) =>
    put(
      spr('ch' + (i % 7) + d, () => {
        const p = B.chair(i % 7, d === 'u' ? 'u' : 'r');
        return d === 'l' ? flip(p) : p;
      }),
      x,
      y + 6,
      d === 'u' ? y + 3 : y - 1,
      13
    );
  /* gives back the people's places, and puts whatever they're sitting on in the picture */
  const seat = {
    /* rugs, with three on each */
    rug(n, put) {
      const l = [];
      for (const [i, [x, y]] of rows(88, 44, 14).entries()) {
        if (l.length >= n) break;
        put(
          spr('rug' + (i % 4), () => B.rug(i)),
          x,
          y + 10,
          5 + i * 0.01
        );
        if (i % 3 === 0) put(spr('hamper', Aw.bits.hamper), x + 2, y + 1, y - 2);
        for (const [a, b, d] of [
          [-20, 2, 'r'],
          [22, 1, 'l'],
          [2, 9, 'u']
        ])
          if (l.length < n) l.push([x + a, y + b, d, 'sit']);
      }
      return l;
    },
    chair: (n, put) =>
      rows(34, 32, 5)
        .slice(0, n)
        .map(([x, y], i) => {
          const d = face1(x, y);
          chair(put, i, x, y, d);
          return [x, y, d, 'sit'];
        }),
    /* hay bales at the sides, and everybody else stands */
    bale: (n, put) =>
      rows(36, 30, 7)
        .slice(0, n)
        .map(([x, y], i) => {
          const d = face1(x, y),
            sit = d !== 'u' && i < 16;
          if (sit) put(spr('bale', Aw.bits.bale), x, y + 5, y - 1, 24);
          return [x, y, d, sit ? 'sit' : ''];
        }),
    /* the fair: everybody goes where they like */
    mill(n) {
      const l = [];
      for (let i = 0; l.length < n && i < 6000; i++) {
        const x = 34 + rnd(i, G().day, 31) * 592,
          y = 150 + rnd(i, G().day, 32) * (n > 60 ? 190 : 120),
          gap = n > 90 ? 13 : 20;
        if (on.full.some(([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h) || !clear(x, y)) continue;
        if (l.every(q => hypot(q[0] - x, (q[1] - y) * 1.6) > gap)) l.push([x, y, 'udrl'[(rnd(i, 1, 33) * 4) | 0], '']);
      }
      return l;
    },
    /* two by two on the grass in front, and everybody else round the edge */
    floor(n, put) {
      const two = floor((n * 0.6) / 2),
        l = [];
      for (let i = 0; i < two; i++) {
        const r = floor(i / 5),
          x = CX + [0, -62, 62, -124, 124][i % 5] + (r % 2) * 30,
          y = 164 + r * 34 + [6, 0, 2, 7, 3][i % 5];
        l.push([x - 10, y, 'r', '', i], [x + 10, y + 1, 'l', '', i]);
      }
      const deep = 176 + (two / 5) * 34;
      for (const [i, [x, y]] of rows(34, 30, 5)
        .filter(([x, y]) => abs(x - CX) > 172 || y > deep)
        .entries()) {
        if (l.length >= n) break;
        const d = face1(x, y);
        chair(put, i, x, y, d);
        l.push([x, y, d, 'sit']);
      }
      return l;
    }
  };
  /* in the tent: twenty-one of them, if they breathe in */
  const IN = Array.from({ length: 21 }, (_, i) => [
    34 + (i % 7) * 26 + (((i / 7) | 0) % 2) * 8,
    146 + ((i / 7) | 0) * 13,
    i % 7 > 3 ? 'r' : 'd'
  ]);

  /* the grass, the trees along the back, and the bandstand */
  const orchard = (p, se) => {
    LL.grass(p, se);
    p.rect(0, 0, p.w, 20, LL.SEASON[se].g[0], 0.6);
    /* the path up from the gate */
    const mud = se === 'winter' ? '#d5dae2' : '#c9b184';
    for (let y = TOP - 4; y < p.h; y++) {
      const w = 30 + (y - TOP) * 0.06 + sin(y / 17) * 3,
        m = CX + sin(y / 40) * 6;
      for (let x = round(m - w); x < m + w; x++) if (rnd(x >> 1, y >> 1, 41) > 0.22) p.set(x, y, mud, 0.55);
    }
  };
  /* o: { swept, glove, garland, bunting, bulbs, lit, tint } */
  const stage = (sc, put, se, o = {}) => {
    for (let i = 0; i < 12; i++)
      put(
        spr('tr' + se + (i % 4), () => L.apple(se, i % 4)),
        22 + i * 56,
        38 + ((i * 13) % 9),
        1 + i * 0.01
      );
    for (let i = 0; i < 16; i++)
      put(
        spr('bu' + se + (i % 5), () => LL.bush(se, 2 + (i % 5), 9 + (i % 3))),
        8 + i * 43,
        56 + (i % 3) * 2,
        3 + i * 0.01
      );
    shadow(put, CX, TOP, 238);
    put(spr('back', B.back), CX, TOP, 60);
    put(
      spr('front' + se + (o.swept ? 1 : 0) + (o.glove ? 1 : 0), () => B.front(se, o)),
      CX,
      TOP,
      116
    );
    if (o.garland)
      put(
        spr('gar' + o.garland, () => B.garland(o.garland)),
        CX,
        TOP,
        117
      );
    for (const d of [-74, 0, 74]) sc.lamps.push([CX + d, 58]);
    sc.spill = [
      [CX - 100, 190, 130, 0.62],
      [CX + 100, 190, 130, 0.62],
      [CX, 262, 170, 0.5],
      [92, 210, 110, 0.4],
      [568, 210, 110, 0.4]
    ];
    const hang = (c, x, y, z = 119) => sc.items.push({ c, x, y, z });
    if (o.bunting) {
      hang(
        spr('bun1', () => B.bunting(186, 12, -14)),
        34,
        30
      );
      hang(
        spr('bun0', () => B.bunting(186, 12, 14)),
        440,
        30
      );
    }
    if (o.bulbs) {
      const l = o.lit ? 1 : 0,
        k = l + (o.tint ? o.tint.join('') : ''),
        w = (n, a, b, c) => spr(n + k, () => B.wire(a, b, c, l, o.tint));
      hang(w('wr0', 196, 14, -8), 24, 42);
      hang(w('wr1', 196, 14, 8), 440, 42);
      /* and along the front of the roof */
      hang(w('wr2', 204, 5, 0), CX - 102, 50, 118);
      if (l) for (const x of [60, 120, 180, 480, 540, 600]) sc.lamps.push([x, x === 60 || x === 600 ? 48 : 55]);
    }
  };

  /* ---------- one of the five ---------- */
  Aw.show = () =>
    Aw.make('show', 0, orchard, (sc, put, se) => {
      const o = on,
        ride = o.k === 'fair' && o.act !== 'ducks',
        at1 = ride
          ? [
              [606, 238],
              [54, 238],
              [500, 268],
              [160, 268]
            ]
          : [
              [486, 126],
              [574, 126],
              [606, 238],
              [54, 238]
            ];
      sc.sky = o.sky;
      sc.min = o.min;
      stage(sc, put, se, {
        swept: o.has('sweep'),
        glove: o.has('sweep'),
        bunting: o.has('bunting'),
        bulbs: o.eve || o.has('bulbs'),
        lit: o.eve
      });
      if (o.tent) {
        shadow(put, 112, 172, 210);
        put(spr('tent0', B.tentBack), 112, 132, 88);
        put(spr('tent1', B.tentFront), 112, 176, 177);
      }
      if (o.food) {
        const y = o.tent ? 130 : 124;
        shadow(put, 112, y - 2, 158);
        put(
          spr('food' + o.k + o.food, () => B.food(o.k, o.food)),
          112,
          y,
          y - 2
        );
      }
      o.full = [[CX - 120, 90, 240, 60]];
      o.spots = at1.slice(0, [0, 2, 4][o.stalls]);
      o.spots.forEach(([x, y], i) => {
        shadow(put, x, y - 2, 84);
        put(
          spr('stall' + i, () => B.stall(i)),
          x,
          y,
          y - 2
        );
        o.full.push([x - 50, y - 26, 100, 34]);
      });
      if (o.has('sign'))
        put(
          spr('sign' + o.k, () => B.sign(X[o.k].n + ', ' + S.showAt(o.k)[3])),
          CX,
          46,
          118.5
        );
      if (o.k === 'fair') {
        /* the ducks are always there. One of them floats */
        sc.items.push((sc.ducks = { c: spr('duck0', () => B.ducks(0)), x: 366, y: 128, z: 168, sh: 0 }));
        o.full.push([348, 120, 132, 66]);
        if (o.act === 'slide') {
          shadow(put, 536, 156, 92);
          put(spr('slide', B.slide), 536, 160, 158);
        }
        if (o.act === 'round') {
          shadow(put, 536, 142, 136);
          sc.items.push((sc.ride = { c: spr('rd0', () => B.round(0)), x: 470, y: 52, z: 146, sh: 0 }));
        }
        if (ride) o.full.push([462, 100, 150, 66]);
      }
      sc.places = seat[{ picnic: 'rug', poetry: 'chair', music: 'bale', fair: 'mill', dance: 'floor' }[o.k]](o.n, put);
      sc.live = (x, cx, cy, t) => {
        if (sc.ducks) sc.ducks.c = spr('duck' + (floor(t * 1.4) % 2), () => B.ducks(floor(t * 1.4) % 2));
        if (sc.ride) {
          const f = floor(t * 5) % 12;
          sc.ride.c = spr('rd' + f, () => B.round(f));
        }
      };
    });

  /* who's on the bandstand: [look, x, which row, what they're holding, or waving, singing] */
  const RED = { top: 'red' },
    VILLAGE = [
      [{ skin: 'b', hair: 'grey', style: 'short', hat: 'flat', ...RED }, 276, 0, 'tuba'],
      [{ skin: 'd', hair: 'black', style: 'curly', ...RED }, 330, 0, 'fiddle'],
      [{ skin: 'a', hair: 'ginger', style: 'long', ...RED }, 384, 0, 'drum']
    ],
    behind = [250, 292, 408].map((x, i) => [VILLAGE[i][0], x, 1, VILLAGE[i][3]]),
    nine = (skin, hair, style, more) => ({
      skin,
      hair,
      style,
      on: { top: 'long:navy', legs: 'work:navy', neck: 'bowtie:red' },
      ...more
    }),
    look = (skin, hair, style, on, more) => ({ skin, hair, style, on, ...more });
  const CAST = {
    band: VILLAGE,
    magic: [
      ...behind,
      [
        look('c', 'black', 'quiff', { top: 'long:purple', legs: 'work:black', neck: 'bowtie:yellow' }, { beard: 1 }),
        350,
        0,
        '',
        'wand'
      ]
    ],
    choir: [
      ...[0, 1, 2, 3, 4, 5].map(i => [
        { skin: 'abcd'[i % 4], hair: HAIRS[(i * 5) % 6], style: STYLES[(i * 4) % 9], top: 'cream', kid: i % 2 },
        250 + i * 32,
        1,
        '',
        '',
        1
      ]),
      ...VILLAGE
    ],
    anyone: [[null, 330, 0, 'page', '', 1]],
    shelf: [[look('d', 'grey', 'bun', { neck: 'scarf:yellow' }, { top: 'green', glasses: 1 }), 330, 0, 'page', '', 1]],
    radio: [
      [
        look('b', 'brown', 'long', { top: 'wax:navy', neck: 'scarf:cream', legs: 'cords:brown' }, { beard: 1 }),
        330,
        0,
        'page',
        '',
        1
      ]
    ],
    folk: [
      [look('a', 'brown', 'long', { top: 'check:red', legs: 'cords:brown' }, { beard: 1 }), 280, 0, 'guitar'],
      [look('b', 'brown', 'short', { top: 'check:green', legs: 'jeans:denim' }, { beard: 1 }), 330, 0, 'fiddle', '', 1],
      [look('c', 'brown', 'curly', { top: 'check:blue', legs: 'cords:olive' }, { beard: 1 }), 382, 0, '', 'tamb']
    ],
    van: [
      [look('c', 'black', 'crop', { top: 'tee:black', legs: 'jeans:black' }), 330, 1, ''],
      [look('a', 'blonde', 'long', { top: 'loud:teal', legs: 'jeans:denim' }), 278, 0, 'guitar'],
      [look('d', 'black', 'afro', { top: 'jumper:yellow', legs: 'jeans:black' }), 330, 0, '', '', 1],
      [look('b', 'ginger', 'quiff', { top: 'stripe:red', legs: 'jeans:grey' }), 384, 0, 'guitar']
    ],
    record: [['keith', 354, 0, '']],
    singer: [...behind, [look('d', 'black', 'bun', { top: 'long:red', legs: 'skirt:red' }), 350, 0, '', '', 1]],
    swing: [
      [nine('b', 'grey', 'short'), 254, 1, 'horn'],
      [nine('d', 'black', 'crop'), 284, 1, 'horn'],
      [nine('a', 'brown', 'bun'), 376, 1, 'horn'],
      [nine('c', 'black', 'short'), 406, 1, 'horn'],
      [nine('a', 'grey', 'bald', { beard: 1 }), 330, 1, ''],
      [nine('b', 'ginger', 'curly'), 262, 0, 'tuba'],
      [nine('c', 'grey', 'quiff', { glasses: 1 }), 300, 0, 'fiddle'],
      [look('d', 'black', 'long', { top: 'long:red', legs: 'skirt:red' }), 350, 0, '', '', 1],
      [nine('a', 'blonde', 'pony'), 398, 0, 'guitar']
    ]
  };
  const HELD = {
    tuba: () => T.tuba(),
    fiddle: () => T.fiddle(),
    drum: () => T.drum(),
    guitar: () => T.guitar(),
    horn: () => B.horn(),
    page: () =>
      LL.thing(12, 12, p => {
        p.rect(1, 1, 10, 9, '#fffaf0');
        for (let i = 0; i < 3; i++) p.rect(3, 3 + i * 2, 6 - (i % 2) * 2, 1, '#8a7b63');
      }),
    tamb: () => Aw.bits.tamb(),
    wand: () =>
      LL.thing(6, 14, p => {
        p.rect(2, 2, 2, 11, '#17131d');
        p.rect(2, 1, 2, 3, '#ffffff');
      })
  };
  const add = (k, who, x, y, dir = 'd', act = '') => {
    const n = W.person(k, who, x, y, at);
    n.ghost = 1;
    n.dir = dir;
    n.act = act;
    n.sp = 78;
    return n;
  };
  const cast = l =>
    l.forEach(([who, x, r, held, over, sings], i) => {
      /* nobody's named: it's one of the families, or somebody from the village */
      const n = add(
        's' + i,
        !who
          ? M.famLook(on.fams && on.fams.length ? on.fams[0] : 7)
          : typeof who === 'string'
            ? D.PEOPLE[who]
            : { n: '', ...who },
        x,
        FEET[r]
      );
      if (held) n.held = spr('hold' + held, HELD[held]);
      if (over) {
        n.held2 = spr('hold' + over, HELD[over]);
        n.act = 'wave';
      }
      if (sings) n.sings = 1;
    });
  /* things that stand on the bandstand with them */
  const prop = (c, x, r, z = 0) => W.extra.push({ k: 'bs', scene: at, c, x, y: FEET[r], z: FEET[r] + z });

  /* ---------- the crowd ---------- */
  const settle = n => {
    [n.x, n.y, n.dir, n.act] = n.home;
    n.path = null;
    if (n.pair !== undefined) n.brain = dance;
  };
  /* round and round, a bit at a time */
  const dance = n => {
    if (n.path) return;
    const t = W.t * 0.8 + n.pair * 0.7,
      r = n.home[2] === 'r',
      f = floor(t) % 4;
    n.x = n.home[0] + [0, 1, 0, -1][f] * 3;
    n.y = n.home[1] + (floor(t * 2) % 2);
    n.dir = f === 1 ? (r ? 'u' : 'd') : f === 3 ? (r ? 'd' : 'u') : r ? 'r' : 'l';
  };
  /* off to have a look at something else */
  const roam = (n, dt) => {
    if (n.path || (n.wait -= dt) > 0) return;
    n.wait = 5 + random() * 12;
    const l = W.scene.places,
      q = l[(random() * l.length) | 0];
    n.sp = 38;
    n.path = [[q[0] + 7, min(346, q[1] + 6)]];
    n.then = () => {
      n.dir = 'udrl'[(random() * 4) | 0];
    };
  };
  const fans = () => W.npcs.filter(n => n.fan && n.where === at);
  /* the rain's come on, or it's stopped. As many as will fit get in the tent, if there is one. Out on the grass the umbrellas go up, as many as
     there's room for, and there's one between two for anybody dancing */
  const weather = k => {
    const sc = W.scene,
      wet = k === 'rain',
      up = [],
      room = ([x, y]) => up.every(q => abs(q[0] - x) > 43 || abs(q[1] - y) > 15) && up.push([x, y]);
    sc.sky = k;
    /* you've got one as well, unless you're under the edge of the tent */
    W.player.umb = wet && !on.tent ? 2 : 0;
    const keith = W.npcs.find(n => n.name === 'k' && n.where === at);
    if (keith) keith.umb = wet && room(ME) && up.push([keith.x, keith.y]) ? 9 : 0;
    fans().forEach((n, i) => {
      if (wet && on.tent && i < IN.length) {
        const [x, y, d] = IN[i];
        n.inn = 1;
        n.act = '';
        n.brain = null;
        n.sp = 120;
        n.path = [[x, y]];
        n.then = () => (n.dir = d);
        return;
      }
      n.umb =
        wet && (n.pair !== undefined ? n.home[2] === 'r' : room(n.home)) ? 1 + ((rnd(i, 7, 61) * LL.GAMPS) | 0) : 0;
      if (wet || !n.inn) return;
      n.inn = 0;
      n.path = [[n.home[0], n.home[1]]];
      n.then = () => settle(n);
    });
  };
  /* what they make of it. q: 1 they love it, a half is polite, and nothing means one or two of them go home */
  const cheer = q => {
    const l = fans().filter(n => !n.path);
    for (const n of l)
      if (random() < (q > 0.9 ? 0.75 : q > 0.3 ? 0.22 : 0)) {
        const was = n.act;
        n.act = 'wave';
        setTimeout(() => n.act === 'wave' && (n.act = was), 900 + random() * 900);
      }
    if (q > 0.3) A.play('clap', 1, l.length * q);
    if (q > 0.9) for (let i = 0; i < 4; i++) W.sparks(CX - 90 + random() * 180, 60 + random() * 30, 6);
    if (q < 0.3)
      for (const n of l.filter(n => n.pair === undefined).slice(-max(1, round(l.length * 0.07)))) {
        n.act = '';
        n.brain = null;
        n.fan = 0;
        n.path = [
          [CX + 20, n.y + 14],
          [CX + 14, 390]
        ];
        n.then = () => W.gone(n.name);
      }
  };

  /* go there. The crowd walks in from the gate, and they each know where they're going. o.here: they're there already */
  const enter = (id, o = {}) => {
    at = id;
    W.npcs = W.npcs.filter(n => n.where !== id);
    W.extra = W.extra.filter(e => e.k !== 'bs');
    W.go(id, ...ME);
    const me = W.player;
    me.dir = 'r';
    me.act = '';
    me.carry = null;
    W.focus = { x: CX, y: 0 };
    W.snap();
    const l = looks(),
      gap = min(9, 260 / on.n);
    (W.scene.places || []).forEach((q, i) => {
      const n = add('a' + i, q[5] || l[i % l.length], CX + (rnd(i, 3, 51) - 0.5) * 44, 372 + i * gap, 'u');
      n.fan = 1;
      n.sp = 92 + rnd(i, 4, 51) * 22;
      n.home = q;
      if (q[4] !== undefined) n.pair = q[4];
      if (on.k === 'fair') {
        n.brain = roam;
        n.wait = 3 + random() * 9;
      }
      if (o.here) return settle(n);
      n.path = [
        [CX + (rnd(i, 5, 51) - 0.5) * 40, max(TOP + 30, q[1] + 6)],
        [q[0], q[1]]
      ];
      n.then = () => settle(n);
    });
    weather(on.sky);
  };
  const leave = () => {
    W.player.umb = 0;
    if (at) {
      W.npcs = W.npcs.filter(n => n.where !== at);
      W.extra = W.extra.filter(e => e.k !== 'bs');
      W.focus = W.lit = null;
    }
    at = '';
    on = null;
  };
  /* back to the orchard, where you were all along */
  const back = async () => {
    const g = G();
    await M.fade(1);
    leave();
    UI.hidehud = 0;
    M.mood = null;
    W.min = g.min;
    W.go('yard', 1150, 792);
    W.player.dir = 'u';
    M.cut = 0;
    await M.fade(0);
    M.save();
  };

  /* what it's doing as the gate opens */
  const SKY = { wet: 'rain', shower: 'cloud', stop: 'rain', snow: 'snow', cold: 'frost', sun: 'sun', dry: 'cloud' };
  const go = (p, sky, here) => {
    const g = G(),
      e = X[p.k];
    on = {
      ...p,
      act: e.acts[p.act].id,
      eve: e.eve,
      min: max(g.min, S.showAt(p.k)[0]),
      sky: SKY[sky],
      fams: S.meetWho(g).map(x => x.fam),
      kids: { picnic: 0.25, fair: 0.4 }[p.k] || 0,
      has: k => !!p.did[k] || g.help.length > 0
    };
    enter('show', { here });
    /* whoever's behind the table, and the stalls */
    const team = g.help.filter(h => h.duty !== 'off').map(h => h.k),
      l = ['brenda', ...team.filter(k => !['brenda', 'keith', 'pemberton'].includes(k)), 'maureen'].filter(
        k => D.PEOPLE[k]
      );
    if (p.food) add('t0', D.PEOPLE[l[0]], 128, p.tent ? 117 : 111);
    if (p.food > 40) add('t1', D.PEOPLE[l[1]], 84, p.tent ? 117 : 111);
    on.spots.forEach(([x, y], i) => add('t' + (i + 2), M.famLook(3 + i * 6), x, y - 13));
    if (p.k === 'fair') {
      add('k', D.PEOPLE.keith, 352, 172, 'r');
      cast([['pemberton', 356, 0, 'page', '', 1]]);
      prop(spr('prize', B.cake), 292, 0);
    } else cast(CAST[on.act]);
    if (p.k === 'poetry') prop(spr('lect', B.stand), 312, 0, 0.5);
    if (['van', 'swing'].includes(on.act)) prop(spr('kit', B.kit), 330, 1, 0.5);
    if (on.act === 'van') for (const x of [246, 414]) prop(spr('amp', B.amp), x, 0);
    if (['van', 'singer', 'swing'].includes(on.act))
      prop(spr('mic', Aw.bits.mic), on.act === 'van' ? 336 : 356, 0, 0.6);
    if (on.act === 'record') prop(spr('rec', B.records), 312, 0, 0.5);
  };

  /* ---------- the day itself ---------- */
  const MOOD = { poetry: 'soft', fair: 'busy' };
  P.show = async () => {
    const g = G(),
      run = M.run,
      live = () => run === M.run,
      p = g.bs.plan;
    if (UI.busy() || M.cut || !S.canShow(g)) return;
    const e = X[p.k],
      left = S.left(g);
    if (left) {
      const v = await UI.ask(WORDS.band.openNow, WORDS.band.stillToDo(left, e.eve), [
        [WORDS.band.openAnyway, '', 'red'],
        [WORDS.band.jobsFirst]
      ]);
      if (v !== 0 || !live()) return;
    }
    M.cut = 1;
    await M.fade(1);
    UI.closeAll();
    UI.hidehud = 1;
    const o = S.showGo(g),
      was = g.bs.last && g.bs.last.n,
      got = [];
    let extra = 0;
    M.mood = MOOD[p.k] || 'band';
    go({ ...p, n: o.n }, o.sky);
    await M.fade(0);
    await wait(700);
    await UI.tell([e.start, D.SHOWSKY[e.eve && o.sky === 'sun' ? 'clear' : o.sky]]);
    if (!live()) return;
    if (o.sky === 'stop') weather('cloud');
    await wait(500);
    await UI.tell(WORDS.band.cameToday(o.n, was));
    /* however late in the year it is, it's dark by the time it's over */
    const dark = 1215 - (W.solar(1000) - 1000),
      from = W.scene.min;
    for (const [i, s] of o.snags.entries()) {
      if (!live()) return;
      if (e.eve) W.scene.min = max(from, from + ((dark - from) * (i + 1)) / o.snags.length);
      if (o.sky === 'shower' && i < 2) weather(i ? 'cloud' : 'rain');
      await wait(1100);
      const a =
        s.a[
          max(
            0,
            await UI.tell(
              s.t,
              s.a.map(a => [a.t])
            )
          )
        ];
      if (!live()) return;
      got.push(a.q);
      extra += a.c;
      cheer(a.q);
      await wait(450);
      await UI.tell(a.say);
      if (a.c)
        UI.toast(a.c > 0 ? WORDS.band.inTheTin(gbp(a.c)) : WORDS.band.outOfIt(gbp(-a.c)), {
          pic: 'coin',
          sound: a.c > 0 ? 'coin' : 'spend'
        });
    }
    if (!live()) return;
    const r = S.showDone(
      g,
      got,
      extra,
      o.snags.map(s => s.id)
    );
    cheer(r.how / 2 + 0.31);
    M.save();
    await wait(900);
    await P.showOver(r);
    if (!live()) return;
    if (!e.eve) return back();
    /* it's gone nine by the time the last chair's folded up */
    W.min = g.min;
    UI.hidehud = 0;
    M.mood = null;
    M.cut = 0;
    return M.lockUp('show');
  };
  /* how it went, and who you thank */
  P.showOver = r => {
    const g = G(),
      e = X[r.k],
      a = e.acts.find(x => x.id === r.act),
      card = (t, v) => `<div class="card mid"><small class="soft-t">${t}</small><br>${gbp(v)}</div>`,
      thank = D.SHOWTHANK;
    A.play(r.net < 0 ? 'sad' : 'trophy');
    const h = UI.open({
      title: e.n,
      icon: e.pic,
      veil: 'clear low',
      w: 48,
      close: false,
      html: `<div class="gap"><p class="big">${WORDS.band.people(r.n)} <span class="${r.net < 0 ? 'bad-t' : 'good-t'}">${r.net < 0 ? WORDS.band.youLost(gbp(-r.net)) : WORDS.band.youMade(gbp(r.net))}</span></p><p>${r.bye}</p><div class="grid4">${card(WORDS.band.tickets, r.in.tickets)}${card(e.food, r.in.food)}${card(WORDS.band.stalls, r.in.stalls)}${card(WORDS.band.theTin, r.in.tin)}</div><p class="soft-t">${WORDS.band.itCost(gbp(r.out))}</p><div class="showwhy">${r.why.map(t => `<div class="line2 tight">${pic('leaf')}<span class="grow">${t}</span></div>`).join('')}${r.upset ? `<div class="line2 tight">${pic('paw')}<span class="grow bad-t">${WORDS.band.itWasLoudFor(r.upset)}</span></div>` : ''}</div></div>`,
      foot: btn('on', WORDS.band.sayThanks),
      on: {
        on() {
          h.set({
            title: WORDS.band.whoFirst,
            icon: 'heart4',
            keep: 0,
            html: `<div class="grid3">${['act', 'help', 'all']
              /* and somebody who came for nothing can't come for less */
              .filter(k => (k !== 'help' || g.help.length) && (k !== 'act' || a.c))
              .map(k =>
                P.h.row('thank', k, thank[k].n.replace('{act}', a.n.replace(/ as well$/, '')), thank[k].small, '', {
                  c: ''
                })
              )
              .join('')}</div>`,
            foot: ''
          });
        },
        async thank(v) {
          S.showThank(g, v, r.act);
          h.close();
          await UI.tell(thank[v].t);
          over();
        }
      }
    });
    let over;
    return new Promise(f => (over = f));
  };

  /* a word when they've started turning up, and another when they've been stood there a while */
  LL.YOUNEWS.showsoon = e => {
    const g = M.g;
    if (!S.canShow(g)) return;
    const t = S.showAt(g.bs.plan.k);
    UI.toast(e.i ? WORDS.band.stillThere(t[3]) : WORDS.band.theyreHere(t[4]), {
      pic: X[g.bs.plan.k].pic,
      sound: 'knock',
      cls: e.i ? 'bad' : 'good',
      ms: 5200
    });
  };
  LL.Band = {
    CX,
    TOP,
    FEET,
    looks,
    rows,
    chair,
    orchard,
    stage,
    shadow,
    add,
    cast,
    prop,
    enter,
    leave,
    back,
    weather,
    cheer,
    fans,
    face1,
    spr,
    VILLAGE,
    behind,
    seat,
    set: o => (on = o),
    on: () => on,
    /* for the pictures and the tests: any of the five, at any size */
    see(k, o = {}, sky = 'dry', here = 1) {
      go(
        { k, act: 0, food: 40, stalls: 1, tent: 0, n: 20, did: { sweep: 1, bunting: 1, bulbs: 1, sign: 1 }, ...o },
        sky,
        here
      );
      if (sky === 'shower') weather('rain');
    }
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
