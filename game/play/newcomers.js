/* The Lucky Lop: somebody new. The carrier, kneeling by the pen, your notebook, Rebecca's first look, and the ones who can't wait.
   The rules are in js/newcomers.js, and the words are in words/newcomers.js and words/screens/newcomers.js */
(LL => {
  const { Px, R, COATS, INK, WOOD, rnd } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD;
  const { min, max, round, floor, sin, cos, PI, abs, random } = Math,
    G = () => M.g,
    { btn, chip, cap, stage, kindOf, row } = P.h,
    { gbp, pic: icon } = UI,
    art = C.art,
    pic = (k, f) => W.spr('close:' + k, f),
    who = l => M.who(l),
    both = r => [r, S.partner(G(), r)].filter(Boolean),
    /* the next line from a pile, so that none comes round again before the others have had a turn */
    next = (k, l) => l[S.k.deal(G(), 'nu_' + k, l.length)];

  /* ---------- how it's drawn ----------
     Everything's drawn for a phone, and k makes it bigger for a tablet */
  const zoom = h => round((h / 92) * 10) / 10,
    big = (k, s) => ({
      rect: (x, y, w, h, c, a) => k.rect(x * s, y * s, w * s, h * s, c, a),
      oval: (x, y, a, b, c, d) => k.oval(x * s, y * s, a * s, b * s, c, d),
      line: (a, b, c, d, e, f) => {
        for (let i = 0; i < max(1, s); i++) k.line(a * s + i, b * s, c * s + i, d * s, e, f);
      }
    }),
    thing = (name, k, w, h, f, line = INK) =>
      pic(name + k, () => art.soft(round(w * k), round(h * k), p => f(big(p, k), p, k), line)),
    coatOf = r => (typeof r.coat === 'string' ? COATS[r.coat] : r.coat);
  /* a pet carrier from the front. The door's open or shut, and there's nothing to see inside but the dark */
  const CARR = { w: 150, h: 112, x: 27, y: 27, a: 96, b: 74 };
  const carrier = (k, open) =>
    thing('carr' + open, k, CARR.w, CARR.h, p => {
      p.rect(8, 14, 134, 92, '#3f7fae');
      p.rect(8, 14, 134, 5, '#79b9dc');
      p.rect(8, 19, 5, 87, '#5b9cc8');
      p.rect(137, 19, 5, 87, '#2f6a94');
      p.rect(8, 60, 134, 4, '#2f6a94');
      p.rect(8, 98, 134, 8, '#2f6a94');
      p.rect(52, 3, 46, 5, '#f4ead2');
      p.rect(52, 3, 5, 12, '#f4ead2');
      p.rect(93, 3, 5, 12, '#d8cdb8');
      for (const x of [14, 128]) for (const y of [56, 64]) p.rect(x, y, 6, 4, '#f4ead2');
      p.rect(CARR.x - 4, CARR.y - 4, CARR.a + 8, CARR.b + 8, '#2f6a94');
      p.rect(CARR.x, CARR.y, CARR.a, CARR.b, '#120d18');
      p.rect(CARR.x, CARR.y + CARR.b - 9, CARR.a, 9, '#4b3a2c');
      for (let i = 0; i < 26; i++)
        p.rect(
          CARR.x + 2 + rnd(i, 1, 71) * 88,
          CARR.y + CARR.b - 9 + rnd(i, 2, 71) * 7,
          5,
          1,
          i % 2 ? '#b5842f' : '#8a6428'
        );
      if (!open) {
        for (let x = CARR.x + 6; x < CARR.x + CARR.a - 2; x += 11) p.rect(x, CARR.y, 3, CARR.b, '#c9cfd6');
        for (let y = CARR.y + 10; y < CARR.y + CARR.b - 4; y += 21) p.rect(CARR.x, y, CARR.a, 3, '#e9edf1');
        p.rect(CARR.x + CARR.a - 13, CARR.y + 32, 10, 9, '#ffd400');
        p.rect(CARR.x + CARR.a - 13, CARR.y + 32, 10, 2, '#fff2b0');
      }
    });
  /* the door, folded back against the side */
  const door = k =>
    thing('carrdoor', k, 18, 82, p => {
      p.rect(2, 2, 13, 77, '#9aa3ad');
      for (const x of [2, 7, 12]) p.rect(x, 2, 3, 77, '#e9edf1');
      for (let y = 10; y < 76; y += 21) p.rect(2, y, 13, 3, '#c9cfd6');
    });
  const bowl = (k, full) =>
    thing('bowl' + full, k, 52, 24, p => {
      p.oval(26, 15, 24, 8, '#2f6a94');
      p.oval(26, 13, 24, 8, '#4a90bd');
      p.oval(26, 10, 21, 6, '#1f4a6b');
      if (full) {
        p.oval(26, 11, 19, 5, '#8fd0ea');
        p.oval(20, 10, 7, 1.5, '#e2f6ff');
      }
      p.rect(10, 17, 14, 2, '#79b9dc');
    });
  const rack = (k, full) =>
    thing('rack' + full, k, 62, 60, p => {
      if (full) {
        for (let i = 0; i < 90; i++)
          p.rect(
            8 + rnd(i, 1, 72) * 40,
            4 + rnd(i, 2, 72) * 40,
            8,
            1,
            ['#f0cf73', '#fae39d', '#b5842f', '#d5a946'][i % 4]
          );
      }
      for (const x of [6, 18, 30, 42, 54]) p.line(x, 6, 12 + x * 0.6, 50, '#c98f52');
      p.rect(3, 4, 56, 4, '#e0ad6c');
      p.rect(3, 7, 56, 1, '#9a6638');
      p.rect(13, 48, 36, 4, '#c98f52');
    });
  const tray = k =>
    thing('traybig', k, 118, 38, p => {
      p.rect(4, 4, 110, 24, '#6a5a8a');
      p.rect(8, 6, 102, 16, '#efe6d2');
      for (let i = 0; i < 70; i++)
        p.rect(9 + rnd(i, 1, 73) * 94, 7 + rnd(i, 2, 73) * 13, 4, 2, ['#fffaf0', '#d8cdb8', '#c7b994'][i % 3]);
    });
  const lip = k =>
    thing('traylip', k, 118, 16, p => {
      p.rect(2, 2, 114, 11, '#8a78ad');
      p.rect(2, 2, 114, 3, '#a99ac8');
    });
  const box = k =>
    thing('hidebox', k, 128, 98, p => {
      p.rect(6, 16, 116, 78, '#b57a45');
      for (const y of [36, 56, 76]) p.rect(6, y, 116, 2, '#8e5a30');
      p.rect(6, 90, 116, 4, '#9a6638');
      p.rect(1, 6, 126, 12, '#d9a463');
      p.rect(1, 16, 126, 3, '#a9713c');
      p.oval(64, 58, 38, 32, '#1d1423');
      p.rect(26, 58, 77, 36, '#1d1423');
    });
  const heap = (k, c) =>
    thing('heap' + c, k, 54, 22, p => {
      const [a, b, d] = c === 'green' ? ['#437a42', '#5f9a4a', '#8ccb5d'] : ['#b5842f', '#d5a946', '#fae39d'];
      p.oval(27, 14, 23, 7, a);
      for (let i = 0; i < 40; i++) p.oval(8 + rnd(i, 1, 74) * 38, 6 + rnd(i, 2, 74) * 10, 4, 2, [a, b, d][i % 3]);
    });
  /* a tuft of somebody's own fur, for a knot, or a fold under the chin */
  const tuft = (r, part, k, w, h) => {
    const c = coatOf(r);
    return pic('tuft' + JSON.stringify(c) + part + k + w, () =>
      art.soft(
        round((w + 6) * k),
        round((h + 6) * k),
        p =>
          p.soft([[(w / 2 + 3) * k, (h / 2 + 3) * k, (w / 2) * k, (h / 2) * k]], R[c[part]] || R.white, {
            k: 2,
            depth: 4 * k,
            fur: 2
          }),
        (R[c[part]] || R.white)[0]
      )
    );
  };

  /* where you are: the shed, the cottage, or outdoors by a run */
  const straw = (p, cx, y, a, b) => {
    p.oval(cx, y + 4, a + 4, b + 2, '#8a6428');
    p.oval(cx, y, a, b, '#d5a946');
    for (let i = 0; i < a * 2.4; i++) {
      const q = rnd(i, 1, 45) * 6.28,
        d = Math.sqrt(rnd(i, 2, 45));
      p.rect(cx + cos(q) * d * (a - 4), y + sin(q) * d * (b - 2), 6, 1, ['#f0cf73', '#fae39d', '#b5842f'][i % 3]);
    }
  };
  const shed = (w, h, k) => {
    const f = round(h * 0.46),
      p = art.room(w, h, { fy: f, blind: 1, wall: ['#5f6f86', '#73849c', '#93a4ba'] });
    /* the mesh along the back of the pen */
    p.rect(0, round(f * 0.34), w, 3 * k, WOOD[3]);
    p.rect(0, round(f * 0.34), w, 1, WOOD[4]);
    LL.mesh(p, 0, round(f * 0.34) + 3, w, f - round(f * 0.34) - 6, 0.3);
    for (let x = round(w * 0.1); x < w; x += round(w * 0.27)) {
      p.rect(x, round(f * 0.3), 5 * k, f - round(f * 0.3) + 4, WOOD[2]);
      p.rect(x, round(f * 0.3), 1, f - round(f * 0.3) + 4, WOOD[4]);
    }
    LL.rooms.light(p, w * 0.6, f * 0.2, w * 0.4, h * 0.6, '#ffd98a', 0.03, 9);
    straw(p, round(w * 0.55), h - 30 * k, w * 0.33, 25 * k);
    return p;
  };
  const backdrop = (x, w, h, t, id) => {
    const g = G(),
      k = zoom(h) / 2.3,
      f = round(h * 0.46);
    if (id === 'Q' || W.scene.inside) {
      x.drawImage(
        pic(`kneel${w}x${h}`, () => shed(w, h, k)),
        0,
        0
      );
      C.lamp = 1;
    } else if (id === 'N')
      C.room(
        x,
        pic(`nest${w}x${h}`, () => LL.rooms.nest(w, h, '')),
        w,
        { fy: f, wx: round(w * 0.5 - 40) },
        t
      );
    else {
      const se = D.SEASONS[S.season(g.day)];
      x.drawImage(
        pic(`mead${se}${S.weather(g).k}${w}x${h}`, () => LL.rooms.meadow(w, h, se)),
        0,
        0
      );
      x.drawImage(
        pic(`strawbed${w}x${h}`, () => {
          const p = new Px(w, round(66 * k));
          straw(p, round(w * 0.55), 32 * k, w * 0.3, 22 * k);
          return p;
        }),
        0,
        h - round(62 * k)
      );
      C.outdoors(x, w, h, t, { sky: round(h * 0.36) });
    }
  };

  /* ---------- what they look like doing it ----------
     at: where they go first. p: the pose. e: the small changes that make it move. x, z: sideways, and up off the floor.
     fx: the bits that fly about. ex: something drawn on top. sec: how long before it starts again. snd: what you hear */
  const two = (t, hz) => floor(t * hz) % 2,
    breath = t => (floor(t * 0.95) % 2 ? { breath: 1.6 } : {}),
    blink = t => (floor(t * 9) % 37 < 2 ? { eyes: 'shut' } : {}),
    walk = (t, n = 1) => ({ p: (t * n) % 0.5 < 0.36 ? 'hop1' : 'hop2', z: abs(sin((t * n * PI) / 0.5)) * 5 });
  const ACT = {
    eat: { at: 'rack', p: 'side', e: t => ({ nod: two(t, 5) ? 3.4 : 2 }), fx: 'hay', snd: 'munch' },
    drink: { at: 'bowl', p: 'side', e: t => ({ nod: two(t, 4) ? 6.4 : 5.2 }), fx: 'drip' },
    /* one cheek, then the other */
    wash: { p: 'wash', e: t => ({ nod: [0, 1.8, 0, -1.8][floor(t * 5) % 4] }) },
    loaf: { p: 'loaf', e: t => ({ eyes: 'half', ...breath(t) }) },
    sniff: { at: 'you', p: 'front', e: t => ({ twitch: two(t, 7) }) },
    binky: {
      sec: 3.4,
      snd: 'binky',
      f: t =>
        t < 0.75
          ? { p: 'hop1', z: sin((t / 0.75) * PI) * 40, turn: t > 0.36 ? 1 : 0, rot: sin((t / 0.75) * PI * 2) * 0.35 }
          : { p: 'side', turn: 1, e: { eyes: 'happy' } }
    },
    flop: { sec: 9, snd: 'drop', f: t => (t < 0.5 ? { p: 'loaf' } : { p: 'flop', e: breath(t) }) },
    zoom: {
      sec: 4.6,
      snd: 'hop',
      f: t => {
        if (t > 3) return { p: 'side', e: { eyes: t > 3.6 ? 'open' : 'happy' } };
        const u = (t * 1.5) % 2;
        return { ...walk(t, 2.4), x: (u < 1 ? u : 2 - u) * 96 - 48, turn: u < 1 ? 0 : 1 };
      }
    },
    purr: { p: 'loaf', e: () => ({ eyes: 'happy' }), x: t => (two(t, 11) ? 0.6 : 0), fx: 'heart', snd: 'purr' },
    nudge: { at: 'you', sec: 1.9, f: t => ({ p: 'front', y: t < 0.24 ? 7 : 0, e: t < 0.24 ? { eyes: 'shut' } : {} }) },
    chin: { at: 'bowl', p: 'side', e: () => ({ nod: 4.4, eyes: 'happy' }), x: t => sin(t * 7) * 2.4 },
    groom: {
      p: 'side',
      e: t => ({ nod: two(t, 5) ? 1.8 : 0.4, eyes: 'happy' }),
      pal: { p: 'loaf', e: { eyes: 'shut' } },
      near: 1
    },
    circle: {
      sec: 4.4,
      snd: 'hop',
      f: t =>
        t > 3.4
          ? { p: 'front', y: 8 }
          : { ...walk(t, 1.8), x: cos(t * 3.7) * 58, y: sin(t * 3.7) * 11, turn: sin(t * 3.7) > 0 ? 1 : 0 }
    },
    stand: { p: 'stand', e: t => ({ twitch: two(t, 6) }) },
    thump: {
      sec: 3,
      snd: 'thump',
      f: t => ({ p: 'side', z: t < 0.12 ? 7 : 0, shake: t > 0.12 && t < 0.4 ? 1 : 0, e: { eyes: 'open' } })
    },
    hide: { at: 'box', p: 'eyes' },
    dig: { p: 'eat', e: t => ({ dip: two(t, 7) ? 1.8 : 0 }), fx: 'hay2', snd: 'dig' },
    click: {
      sec: 3.6,
      snd: 'tick1',
      f: t => ({ ...walk(t, 0.9), x: (t < 1.8 ? t : 3.6 - t) * 36 - 32, turn: t < 1.8 ? 0 : 1 })
    },
    skid: {
      sec: 3.2,
      f: t =>
        t < 1
          ? { ...walk(t, 1.4), x: t * 40 - 34 }
          : {
              p: 'side',
              x: min(1, (t - 1) * 2.4) * 26 + 6,
              z: 0,
              rot: t < 1.6 ? -0.09 : 0,
              e: t < 1.6 ? { eyes: 'open', nod: -1 } : {}
            }
    },
    scratch: { p: 'scratch', e: t => ({ dip: two(t, 9) }), x: t => (two(t, 9) ? 0.7 : 0), fx: 'fluff' },
    shake: {
      sec: 1.7,
      f: t => ({
        p: 'front',
        x: t < 0.8 ? sin(t * 46) * 2.6 : 0,
        e: t < 0.8 ? { sway: sin(t * 46) * 2, eyes: 'shut' } : {}
      })
    },
    lump: { p: 'side', e: breath, ex: 'lump' },
    tug: { p: 'side', e: t => ({ nod: two(t, 4) ? 6 : 4.4 }), x: t => (two(t, 4) ? -1 : 1), ex: 'lump', fx: 'fluff' },
    side: {
      at: 'pile',
      p: 'front',
      e: t => ({ nod: two(t, 4) ? 1.4 : 0 }),
      x: t => (two(t, 4) ? 1.6 : 0),
      rot: 0.13,
      fx: 'green1',
      snd: 'munch'
    },
    drop: { at: 'pile', p: 'front', e: t => ({ nod: two(t, 3) ? 1.2 : 0 }), fx: 'plop', ex: 'bits', snd: 'munch' },
    wet: { p: 'front', e: blink, ex: 'wet', fx: 'drool' },
    bolt: {
      at: 'rack',
      p: 'side',
      e: t => ({ nod: two(t, 10) ? 4.4 : 2 }),
      x: t => (two(t, 10) ? 0.8 : 0),
      fx: 'hay',
      snd: 'munch'
    },
    bony: { p: 'side', e: breath, ex: 'bony' },
    /* only ever the one cheek. That's the sign */
    wipe: { p: 'wash', e: t => ({ nod: two(t, 7) ? 2 : 0 }), rot: -0.06 },
    squint: { p: 'front', e: () => ({ wink: 1 }) },
    knots: { p: 'side', e: breath, ex: 'knots' },
    itch: { p: 'loaf', e: t => ({ nod: two(t, 5) }), x: t => sin(t * 9) * 2.2, ex: 'knots' },
    lift: { p: 'side', e: t => ({ paw: t % 2.6 < 1.7 ? 3.4 : 0 }) },
    soft: { p: 'loaf', e: breath, ex: 'under' },
    flat: { p: 'loaf', e: () => ({ breath: -2.6 }) },
    behind: { at: 'rack', p: 'back', e: breath, ex: 'peek' },
    hum: {
      sec: 4.4,
      snd: 'purr',
      f: t => ({ ...walk(t, 1.5), x: cos(t * 2.9) * 50, y: sin(t * 2.9) * 9, turn: sin(t * 2.9) > 0 ? 1 : 0 })
    },
    spray: {
      sec: 2.8,
      f: t => (t < 0.5 ? { p: 'hop1', z: sin(t * 2 * PI) * 16, turn: 1 } : { p: 'side', turn: 1 }),
      fx: 'psst'
    },
    nest: {
      sec: 4,
      f: t => ({ ...walk(t, 1), x: (t < 2 ? t : 4 - t) * 34 - 34, turn: t < 2 ? 0 : 1 }),
      ex: 'mouthful'
    },
    round: { p: 'front', e: breath, wide: 1.14 },
    fluff: { p: 'eat', e: t => ({ dip: two(t, 4) ? 1.4 : 0 }), fx: 'fluff', ex: 'heap' },
    scar: { p: 'flop', e: breath, ex: 'scar' },
    calm: { p: 'flop', e: t => ({ eyes: 'shut', ...breath(t) }) },
    rattle: { at: 'you', p: 'stand', e: t => ({ twitch: two(t, 7) }) },
    door: { at: 'far', p: 'back', e: breath },
    scarf: { p: 'front', e: breath, ex: 'scarf' },
    tray: { at: 'tray', p: 'front', e: () => ({ eyes: 'half' }) },
    apart: { p: 'back', e: breath, pal: { p: 'back' }, far: 1 },
    chase: {
      sec: 3.4,
      snd: 'thump',
      f: t => (t < 1.5 ? { ...walk(t, 2.2), x: t * 40 - 20 } : { p: 'side', x: 40 }),
      pal: t => (t < 1.5 ? { ...walk(t + 0.1, 2.2), x: t * 40 } : { p: 'back', x: 54 })
    },
    grind: { p: 'loaf', e: () => ({ eyes: 'half', breath: -1.6 }), x: t => (two(t, 12) ? 0.6 : 0) },
    /* the things you do together: joyart.js */
    shove: { sec: 2.6, f: t => ({ p: 'side', e: { nod: t > 0.8 && t < 1.15 ? 5 : 1 } }) },
    rummage: { p: 'front', e: t => ({ dip: two(t, 6) ? 1.4 : 0, twitch: two(t, 3) }), fx: 'hay2', snd: 'dig' },
    rip: { p: 'front', e: t => ({ nod: two(t, 5) ? 2.4 : 0.4, eyes: 'happy' }), fx: 'paper', snd: 'page' },
    delve: { p: 'eat', e: t => ({ dip: two(t, 7) ? 1.8 : 0 }), fx: 'soil', snd: 'dig' },
    sway: { p: 'front', e: t => ({ eyes: 'happy', sway: sin(t * 2.4) * 1.4 }) },
    /* leaning into your hand, and sat up, so that you can see their face */
    rubbed: {
      p: 'front',
      e: t => ({ eyes: 'happy', sway: sin(t * 4.2) * 0.9 }),
      x: t => (two(t, 11) ? 0.5 : 0),
      fx: 'heart',
      snd: 'purr'
    },
    /* just being there, while you spend time with them */
    still: { p: 'side', e: t => ({ ...breath(t), ...blink(t) }) },
    look: { at: 'you', p: 'front', e: t => ({ ...breath(t), ...blink(t) }) },
    turned: { p: 'back', e: breath },
    pleased: { p: 'front', e: t => ({ eyes: 'happy', ...breath(t) }) },
    nap: { p: 'loaf', e: t => ({ eyes: 'shut', ...breath(t) }) }
  };
  P.ACTS = Object.keys(ACT);

  /* ---------- a pen with somebody in it, from the floor ----------
     stuff: { water, hay, green }: what's there. It moves everybody about, and says where they've got to */
  const pen = (id, l) => {
    const n = l.length,
      bits = [],
      H = [],
      love = LL.rooms.hearts(H),
      at = l.map((r, i) => ({ r, x: 0, y: 0, act: null, t: 0, flip: i, go: null }));
    let k = 1,
      s = 2.3,
      w0 = 0,
      h0 = 0,
      on = null,
      heard = 0;
    const spots = (w, h) => ({
      mid: [w * 0.56, h - 30 * k],
      left: [w * 0.47, h - 30 * k],
      right: [w * 0.67, h - 26 * k],
      you: [w * 0.55, h - 15 * k],
      rack: [w * 0.68, h - 40 * k],
      bowl: [w * 0.5, h - 24 * k],
      pile: [w * 0.55, h - 26 * k],
      box: [w * 0.9, h * 0.46 + 32 * k],
      tray: [w * 0.55, h * 0.46 + 24 * k],
      far: [w * 0.62, h * 0.46 + 30 * k]
    });
    const home = i => (n > 1 ? (i ? 'right' : 'left') : 'mid');
    const fit = (w, h) => {
      if (w === w0 && h === h0) return;
      w0 = w;
      h0 = h;
      s = round(zoom(h) * (n > 1 ? 0.8 : 1) * 10) / 10;
      k = zoom(h) / 2.3;
      const sp = spots(w, h);
      at.forEach((b, i) => {
        [b.x, b.y] = sp[(b.to && b.to !== 'x' && b.to) || home(i)];
        b.go = null;
      });
    };
    const send = (b, to, then) => {
      const [X, Y] = spots(w0, h0)[to];
      b.to = to;
      if (UI.set.calm || abs(X - b.x) + abs(Y - b.y) < 6 * k) {
        b.x = X;
        b.y = Y;
        return then();
      }
      b.go = { x: b.x, y: b.y, X, Y, t: 0, d: max(0.3, Math.hypot(X - b.x, (Y - b.y) * 1.6) / (150 * k)), then };
      if (abs(X - b.x) > 3) b.flip = X < b.x ? 1 : 0;
      A.play('hop');
    };
    const bit = (x, y, c, vx, vy, w = 3, hh = 1, life = 0.9) => bits.push({ x, y, c, vx, vy, w, h: hh, t: 0, life });
    const mouth = (b, a, c) => [b.x + (b.flip ? -1 : 1) * a * s, b.y + c * s];
    const FX = {
      hay: b => bit(...mouth(b, 17, -9), pick(['#f0cf73', '#fae39d', '#b5842f']), rand(16), -10, 5, 1),
      hay2: b =>
        bit(...mouth(b, rand(8), -3), pick(['#f0cf73', '#fae39d', '#b5842f']), rand(70), -70 * random() - 20, 6, 1),
      soil: b =>
        bit(
          b.x + rand(16) * k,
          b.y - 9 * s,
          pick(['#5b3a22', '#7a4f2e', '#96683f']),
          rand(90),
          -90 * random() - 30,
          3,
          3
        ),
      paper: b =>
        bit(
          b.x + rand(10) * k,
          b.y - 9 * s,
          pick(['#cf9c5f', '#e2b67c', '#b98247']),
          rand(60),
          -70 * random() - 20,
          7,
          3,
          1.2
        ),
      drip: b => bit(...mouth(b, 17, -6), '#8fd0ea', rand(14), -24, 2, 2, 0.5),
      drool: b => bit(b.x + rand(2), b.y - 12 * s, '#9fd4ee', 0, 6, 2, 3, 0.9),
      green1: b => bit(b.x - 3 * s, b.y - 12 * s, pick(['#5f9a4a', '#8ccb5d']), -14 - random() * 10, -6, 3, 2),
      plop: b => bit(b.x + rand(4), b.y - 12 * s, pick(['#5f9a4a', '#8ccb5d']), rand(10), 0, 5, 3, 0.75),
      fluff: b => bit(...mouth(b, rand(9), -10), R[coatOf(b.r).body][3], rand(30), -26 * random(), 4, 3, 1.3),
      psst: b =>
        b.T < 0.5 &&
        bit(...mouth(b, -13, -8), '#e8d36a', (b.flip ? 1 : -1) * (50 + random() * 70), -40 * random(), 2, 2, 0.7),
      heart: b => random() < 0.25 && love.add(b.x, b.y - 26 * s, 1)
    };
    const RATE = {
      hay: 7,
      hay2: 16,
      soil: 14,
      paper: 9,
      drip: 5,
      drool: 2,
      green1: 6,
      plop: 2.4,
      fluff: 4,
      psst: 30,
      heart: 2
    };
    /* the parts you're meant to notice */
    const tufts = (x, b, part, l) => {
      for (const [a, c, w, h] of l) {
        const im = tuft(b.r, part, s / 2.3, w, h),
          [X, Y] = mouth(b, a, c);
        x.drawImage(im, round(X - im.width / 2), round(Y - im.height / 2));
      }
    };
    const EX = {
      lump: (x, b) => tufts(x, b, 'body', [[-11, -12, 13, 10]]),
      knots: (x, b) =>
        tufts(x, b, 'body', [
          [-11, -11, 11, 9],
          [-4, -15, 11, 8],
          [-6, -6, 12, 8]
        ]),
      scarf: (x, b) => tufts(x, b, 'chest', [[0, -10.4, 32, 10]]),
      bony: (x, b) => {
        x.fillStyle = R[coatOf(b.r).body][1];
        for (let i = 0; i < 4; i++) {
          const [X, Y] = mouth(b, -12 + i * 2.3, -12.6 - (i % 2) * 0.6);
          x.fillRect(round(X), round(Y), max(1, round(0.5 * s)), round((3.6 - i * 0.4) * s));
        }
      },
      wet: (x, b) => {
        x.fillStyle = 'rgba(120,170,205,.75)';
        x.fillRect(round(b.x - 2.6 * s), round(b.y - 11.6 * s), round(5.2 * s), round(1.6 * s));
        x.fillRect(round(b.x - 1.6 * s), round(b.y - 10 * s), round(3.2 * s), round(1.6 * s));
      },
      scar: (x, b) => {
        const [X, Y] = mouth(b, -4, -4);
        x.fillStyle = '#c9808c';
        x.fillRect(round(X), round(Y), round(4 * s), max(1, round(0.5 * s)));
      },
      mouthful: (x, b) => {
        for (let i = 0; i < 7; i++) {
          const [X, Y] = mouth(b, 13 + (i % 3), -12 + i * 0.5);
          x.fillStyle = ['#f0cf73', '#fae39d', '#b5842f'][i % 3];
          x.fillRect(round(X - 4 * s + (i % 2) * s), round(Y - b.z), round(9 * s), max(1, round(0.5 * s)));
        }
      },
      heap: (x, b) => {
        const im = tuft(b.r, 'chest', s / 2.3, 40, 12);
        x.drawImage(im, round(b.x + 16 * s), round(b.y - im.height * 0.6));
      },
      bits: (x, b) => {
        for (let i = 0; i < 9; i++) {
          x.fillStyle = i % 2 ? '#5f9a4a' : '#8ccb5d';
          x.fillRect(
            round(b.x + (rnd(i, 1, 75) * 26 - 13) * s),
            round(b.y - 1 + rnd(i, 2, 75) * 2.4 * s),
            round(1.8 * s),
            round(s)
          );
        }
      }
    };
    const rand = n => (random() * 2 - 1) * n,
      pick = a => a[(random() * a.length) | 0];

    const me = {
      at,
      get k() {
        return k;
      },
      stuff: {},
      /* what the two of you are doing: { id, k: which of D.JOYS, go: 0 while you're getting it ready, and 1 after that, t } */
      joy: null,
      together(id, k, go) {
        me.joy = { id, k, go, t: 0 };
        /* their friend goes back to their own place, and watches */
        at.forEach((b, i) => b.r.id !== id && b.to && b.to !== home(i) && send(b, home(i), () => {}));
        me.play({ id, k: LL.Joys[k].go[go], joy: 1 });
      },
      /* somebody does something. then: once they've got to where they do it */
      play(o, then) {
        const b = at.find(b => b.r.id === o.id) || at[0],
          a = ACT[o.k] || ACT.loaf,
          i = at.indexOf(b);
        if (!o.joy) me.joy = null;
        for (const q of at) q.act = null;
        on = null;
        send(b, (o.joy && o.k !== 'hide' ? '' : a.at) || home(i), () => {
          b.act = o.k;
          b.t = 0;
          heard = -1;
          b.flip = me.joy && LL.Joys[me.joy.k].left ? 1 : ({ bowl: 1, rack: 0, tray: 0 }[b.to] ?? (n > 1 ? i : b.flip));
          on = b;
          then && then();
        });
      },
      /* where the words go: over the head of whoever's doing it */
      head() {
        const b = on || at[0];
        return [b.X ?? b.x, b.y - (b.to === 'box' ? 52 * k : 33 * s)];
      },
      hit(x, y) {
        return at.some(b => abs(x - b.x) < 30 * s && y < b.y + 10 * k && y > b.y - 36 * s);
      },
      love: (n = 3) => at.forEach(b => love.add(b.x, b.y - 26 * s, n)),
      put(j) {
        const sp = spots(w0, h0),
          to = { water: 'bowl', hay: 'rack', hay2: 'rack', greens: 'pile', greens2: 'pile', tidy: 'tray' }[j],
          [X, Y] = to === 'bowl' ? [w0 * 0.36, h0 - 22 * k] : to ? sp[to] : [at[0].x, at[0].y - 20 * s];
        const c = {
          water: '#8fd0ea',
          hay: '#f0cf73',
          hay2: '#f0cf73',
          greens: '#8ccb5d',
          greens2: '#8ccb5d',
          tidy: '#efe6d2'
        }[j];
        if (c)
          for (let i = 0; i < 18; i++)
            bit(X + rand(18 * k), Y - 60 * k - random() * 30 * k, c, rand(12), 90 + random() * 60, 4, 2, 0.6);
        else me.love(2);
      },
      draw(x, w, h, t, dt) {
        fit(w, h);
        backdrop(x, w, h, t, id);
        const u = me.stuff,
          fy = h * 0.46,
          put = (im, X, Y) => x.drawImage(im, round(X - im.width / 2), round(Y - im.height));
        put(tray(k), w * 0.55, fy + 26 * k);
        put(rack(k, u.hay ? 1 : 0), w * 0.79, h - 66 * k);
        put(box(k), w * 0.925, fy + 36 * k);
        let jolt = 0;
        const list = at.slice().sort((a, b) => a.y - b.y);
        const body = b => {
          b.t += dt;
          b.z = 0;
          let q = { p: 'front' },
            a = b.act && ACT[b.act];
          if (b.go) {
            const m = b.go;
            m.t += dt;
            const p = min(1, m.t / m.d),
              hop = (p * m.d) / 0.34;
            b.x = m.x + (m.X - m.x) * p;
            b.y = m.y + (m.Y - m.y) * p;
            q = { p: hop % 1 < 0.72 ? 'hop1' : 'hop2', z: abs(sin(hop * PI)) * 9 * k };
            if (p >= 1) {
              b.go = null;
              m.then();
            }
            a = null;
          } else if (a) {
            b.T = a.sec ? b.t % a.sec : b.t;
            const turn = a.sec ? floor(b.t / a.sec) : floor(b.t / 1.5);
            if (b === on && a.snd && turn !== heard && (a.sec || turn < 3)) {
              heard = turn;
              A.play(a.snd);
            }
            const f = a.f ? a.f(b.T) : {};
            q = {
              p: a.p,
              rot: a.rot,
              ...f,
              x: ((a.x ? a.x(b.t) : 0) + (f.x || 0)) * k,
              y: (f.y || 0) * k,
              z: (f.z || 0) * k,
              e: { ...(a.e ? a.e(b.t) : {}), ...(f.e || {}) },
              wide: a.wide
            };
            if (f.shake && !UI.set.calm) jolt = 2;
            if (a.fx && random() < dt * RATE[a.fx]) FX[a.fx](b);
          } else {
            const o = on && ACT[on.act];
            q = {
              p: 'front',
              e: { ...(floor(b.t * 6) % 23 < 2 ? { twitch: 1 } : breath(b.t)), ...blink(b.t + b.r.name.length) }
            };
            if (o && o.pal)
              q =
                typeof o.pal === 'function'
                  ? { ...o.pal(on.T || 0) }
                  : { p: o.pal.p, e: { ...(o.pal.e || {}), ...breath(b.t) } };
            if (q.x) q.x *= k;
            if (q.z) q.z *= k;
          }
          /* something you're doing together, and they're sitting in it, on it or next to it */
          const J = me.joy && me.joy.id === b.r.id && b.to !== 'box' ? me.joy : null,
            seat = J && !b.go ? LL.joySeat(J.k, J.go) : null,
            there = J && { k: J.k, go: J.go, t: J.t, s, X: b.go ? b.go.X : b.x, Y: b.go ? b.go.Y : b.y };
          if (seat) q = { ...q, p: seat.pose || q.p, x: (q.x || 0) + seat.x * s, z: (q.z || 0) + seat.up * s };
          if (q.p === 'eyes') {
            /* in the box, and all you can see is this */
            const o = floor(t * 7) % 31 < 2 ? 0 : 1;
            for (const d of [-5, 5])
              if (o) {
                x.fillStyle = '#fff6dc';
                x.fillRect(round(b.x + d * 1.3 * k - 2 * k), round(b.y - 32 * k), round(4 * k), round(5 * k));
                x.fillStyle = '#8fb7d8';
                x.fillRect(round(b.x + d * 1.3 * k), round(b.y - 30 * k), round(2 * k), round(2 * k));
              }
            return;
          }
          const c = C.big([b.r.coat, q.p || 'side', 0, q.e || {}], s),
            flip = q.turn ? !b.flip : b.flip,
            X = b.x + (q.x || 0) + (q.near || 0),
            Y = b.y + (q.y || 0);
          b.z = q.z || 0;
          b.X = X;
          if (J) LL.joyBack(x, there);
          if (a && a.ex === 'under') put(heap(k * 1.9, 'hay'), X, Y + 9 * k);
          const was = [b.x, b.y, b.flip];
          x.save();
          if (seat && seat.up < 0) {
            /* down in it: nothing shows below the ground */
            x.beginPath();
            x.rect(0, 0, w, round(Y + 2));
            x.clip();
          }
          if (q.rot || q.wide) {
            x.translate(round(X), round(Y - b.z - 10 * s));
            if (q.rot) x.rotate(q.rot * (flip ? -1 : 1));
            if (q.wide) x.scale(q.wide, 1);
            x.translate(-round(X), -round(Y - b.z - 10 * s));
          }
          C.sit(x, c, X, Y, s, flip, b.z);
          x.restore();
          if (a && EX[a.ex]) {
            b.x = X;
            b.y = Y;
            b.flip = flip;
            EX[a.ex](x, b);
            [b.x, b.y, b.flip] = was;
          }
          if (a && b.to === 'tray') put(lip(k), w * 0.55, fy + 32 * k);
          if (J) LL.joyFront(x, there);
        };
        if (me.joy) me.joy.t += dt;
        x.save();
        for (const b of list) body(b);
        /* the water's moved over while the two of you are busy */
        put(bowl(k, u.water ? 1 : 0), w * (me.joy ? (n > 1 ? 0.19 : 0.27) : 0.36), h - 14 * k);
        if (u.green) put(heap(k, 'green'), w * 0.55 + (n > 1 ? 14 * k : 0), h - 8 * k);
        x.restore();
        if (jolt) {
          x.fillStyle = '#fff2b0';
          for (let i = 0; i < 8; i++) {
            const q = i * 0.785 + 0.3;
            x.fillRect(
              round((on || at[0]).x - 8 * s + cos(q) * 20 * k),
              round((on || at[0]).y + sin(q) * 7 * k),
              round(6 * k),
              round(2 * k)
            );
          }
        }
        for (const e of bits) {
          e.t += dt;
          e.x += e.vx * dt;
          e.y += e.vy * dt;
          e.vy += 150 * dt;
          x.globalAlpha = min(1, (e.life - e.t) * 4);
          if (e.t < e.life) {
            x.fillStyle = e.c;
            x.fillRect(round(e.x), round(e.y), max(1, round(e.w * k)), max(1, round(e.h * k)));
          }
        }
        x.globalAlpha = 1;
        for (let i = bits.length; i--;) if (bits[i].t >= bits[i].life) bits.splice(i, 1);
        love.draw(x, dt);
      }
    };
    return me;
  };
  P.h.penScene = pen;

  /* ---------- the notebook ---------- */
  const lines = (r, day) => S.notesOn(G(), r).filter(x => (day ? x.n[0] === day : 1)),
    /* today's page: what you've written, and the lines still empty */
    today = r => {
      const g = G(),
        l = lines(r, g.day),
        left = S.linesLeft(g, r);
      return (
        l.map(x => `<p>${x.n[3] ? `<i>${S.nm(x.n[3])}: </i>` : ''}${S.noteText(g, x.r, x.n)}</p>`).join('') +
        '<p class="none"></p>'.repeat(left)
      );
    },
    due = r => {
      const g = G(),
        d = r.q.by;
      return g.day > d
        ? WORDS.newcomers.vetNow
        : g.day === d
          ? WORDS.newcomers.vetToday
          : WORDS.newcomers.vetByDay(S.dayName(d));
    };
  P.h.due = due;
  /* all of it, on the pen's page: a day at a time, the newest first */
  P.h.notebook = r => {
    const g = G(),
      two = both(r).length > 1,
      l = lines(r),
      days = [...new Set(l.map(x => x.n[0]))].reverse();
    return `<div class="line2"><b class="grow">${WORDS.newcomers.yourNotebook}</b><span class="${g.day >= r.q.by ? 'bad-t' : 'soft-t'}">${due(r)}</span></div><div class="page all">${
      days
        .map(
          d =>
            `<p class="on">${d === g.day ? WORDS.newcomers.today : S.dayName(d)}</p>` +
            l
              .filter(x => x.n[0] === d)
              .map(x => `<p>${x.n[3] ? `<i>${S.nm(x.n[3])}: </i>` : ''}${S.noteText(g, x.r, x.n)}</p>`)
              .join('')
        )
        .join('') || `<p>${S.say(two ? WORDS.newcomers.nothingYet2 : WORDS.newcomers.nothingYet, r)}</p>`
    }</div><p class="soft-t">${S.say(g.day === r.q.d ? (two ? WORDS.newcomers.theVetTomorrow2 : WORDS.newcomers.theVetTomorrow) : two ? WORDS.newcomers.theVetWillRead2 : WORDS.newcomers.theVetWillRead, r)}</p>`;
  };

  /* ---------- down by the pen, with anybody ----------
     You watch them, and you can spend half an hour with them. Somebody new, you write down what they do.
     Water, hay and greens are done from the yard, the same as every other pen */
  const POSE = {
    side: 'still',
    front: 'look',
    back: 'turned',
    happy: 'pleased',
    hop1: 'binky',
    half: 'loaf',
    nap: 'nap',
    munch: 'eat'
  };
  P.kneel = async id => {
    const g = G(),
      p = S.pen(g, id),
      l = p ? S.inPen(g, p) : [];
    if (!l.length || C.on) return;
    const nu = l.some(r => r.q),
      one = l.find(r => r.q) || l[0],
      /* who the half hour's for: the one you know least */
      known = r => S.knows(r) + (r.know.joy ? 1 : 0),
      whose = l.slice().sort((x, y) => known(x) - known(y) || x.hearts - y.hearts)[0],
      /* sign: a small sign of what somebody likes doing with you. j: the two of you are doing it. no: what they made of a wrong guess */
      v = { now: null, wrote: 0, busy: 0, q: null, i: 0, right: 0, did: -1, sign: null, j: null, no: '', found: 0 },
      sc = pen(id, l),
      run = M.run,
      on = () => C.on === me;
    let word;
    const left = () => (nu ? S.linesLeft(g, one) : 0),
      fresh = () => nu && v.now && !v.wrote,
      /* a thing there's a word for, and you're ready to learn it */
      odd = () => v.now && D.DOES[v.now.k].ph && S.canLearn(g, D.DOES[v.now.k].ph, S.rabbit(g, v.now.id));
    const line = t => (t ? `<p class="say1">${t}</p>` : '');
    /* the half hour: three moments, and what you do about each one */
    const moment = () => {
      const q = v.q[v.i],
        a = v.did < 0 ? null : q.a[v.did];
      return `<div class="c-tl"><div class="nm"><b>${UI.esc(whose.name)}</b><small>${WORDS.care.ofILength(v.i + 1, v.q.length)}</small></div>${line(
        a
          ? v.no
            ? `<span class="bad-t">${WORDS.joys.notThat}</span>${v.no}`
            : `${a.ok ? '' : `<span class="bad-t">${WORDS.care.notThat}</span>`}<b class="good-t">${S.say(q.a.find(x => x.ok).t, whose)}.</b> ${S.say(q.w, whose)}${v.word || ''}`
          : `${S.say(q.d, whose)}${q.ph && S.knowsWord(g, q.ph) ? ` <b class="know1">${S.say(D.PHRASE[q.ph].know, whose)}</b>` : ''}`
      )}</div><div class="c-br">${
        a
          ? C.btn('next', v.i < v.q.length - 1 ? WORDS.newcomers.andThen : WORDS.newcomers.thatsHalfAnHour, 'big1')
          : q.a
              .map(
                (x, k) =>
                  `<button class="big1 soft" data-c="pick" data-v="${k}" data-q="none"><span>${S.say(x.t, whose)}</span></button>`
              )
              .join('')
      }</div><div class="c-bl">${v.i || a ? '' : `<button class="big1 soft" data-c="quiet"><span>${WORDS.care.justSitQuietly}<small>${WORDS.care.noQuestionsLessTrust}</small></span></button>`}</div>`;
    };
    /* the thing they like best, while you're doing it */
    const together = () => {
      const { r, say, on } = v.j;
      return `<div class="c-tl"><div class="nm"><b>${UI.esc(r.name)}</b><small>${UI.hearts(r.hearts)}</small></div>${line(say)}</div><div class="noise">${v.j.go ? D.JOYS[S.joy(r)].w : ''}</div><div class="c-br">${C.btn('on', on, 'big1')}</div>`;
    };
    const ui = () => {
      if (v.q) return moment();
      if (v.j) return together();
      const w = fresh() && left() ? C.btn('write', WORDS.newcomers.writeItDown, 'write') : '',
        o = odd() ? C.btn('what', WORDS.newcomers.whatWasThat, 'write') : '',
        j = !w && S.joyIn(g, p),
        big = (c, t, sm, soft) =>
          `<button class="big1${soft ? ' soft' : ''}" data-c="${c}"><span>${t}<small>${sm}</small></span></button>`,
        i = v.now ? l.findIndex(r => r.id === v.now.id) : 0;
      return `<div class="c-tl nb"><div class="nm"><b>${who(l)}</b>${nu ? `<small>${due(one)}</small>` : `<small>${UI.hearts(min(...l.map(r => r.hearts)))}</small>`}</div>${
        nu
          ? `<div class="page">${today(one)}</div>`
          : line(
              v.sign
                ? `<b class="know1">${S.say(WORDS.joys.aSign, S.rabbit(g, v.sign.id))}</b> ${v.sign.t}`
                : v.now
                  ? S.noteText(g, S.rabbit(g, v.now.id), [g.day, v.now.k, v.now.i])
                  : P.h.seeing(g, l[max(0, i)], max(0, i))
            )
      }</div><div class="noise" aria-live="polite">${v.now ? UI.esc(S.sound(g, v.now.k)) : ''}</div><div class="c-br">${w}${o}${j ? big('joy', S.joyDoes(j), WORDS.joys.twentyMinutes, o) : ''}${big('time', WORDS.newcomers.spendTime, one.sat === g.day ? WORDS.newcomers.halfAnHourAgain : WORDS.newcomers.halfAnHour, w || o || j)}${big('watch', S.say(l.length > 1 ? WORDS.newcomers.watchThem : WORDS.newcomers.watchHer, one), WORDS.newcomers.fiveMinutes, 1)}</div><div class="c-bl">${C.btn('out', WORDS.newcomers.getUp, 'soft')}</div>`;
    };
    const show = () => {
        if (!on()) return;
        C.ui(ui());
        word = document.querySelector('#close .noise');
      },
      act = o => {
        v.now = v.sign = null;
        v.wrote = 0;
        show();
        if (!o) return;
        if (o.hint) return sign(o.hint);
        sc.play(o, () => {
          if (!on() || v.q || v.j) return;
          v.now = o;
          show();
        });
      },
      /* that might've been something they like: js/joys.js */
      sign = h => {
        v.now = null;
        v.sign = h;
        show();
        sc.play({ id: h.id, k: LL.Joys[S.joy(S.rabbit(g, h.id))].look });
        LL.Help.page(Object.assign(me, { help: 'joy' }));
      },
      /* and once you know, you can do it. five: they trust you with all five hearts, and they've started without you */
      joy = (r, five) => {
        if (v.busy > 0 || v.q || v.j) return;
        const knew = r.know.joy,
          o = five ? null : S.joyDo(g, r);
        v.now = v.sign = null;
        v.j = {
          r,
          five,
          knew,
          go: 0,
          say: five ? S.fiveAsk(r) : o.go,
          on: five ? S.joyDoes(r) : o.on,
          t: five ? '' : o.t
        };
        A.play(five ? 'heart' : 'pick');
        sc.together(r.id, S.joy(r), 0);
        UI.hud(1);
        show();
      },
      joyOn = async () => {
        const j = v.j;
        if (v.busy > 0) return;
        v.busy = 0.5;
        if (!j.go) {
          j.go = 1;
          j.say = j.five ? S.joyDo(g, j.r).t : j.t;
          j.on = j.five ? WORDS.care.stayABitLonger : WORDS.joys.sameAgainTomorrow;
          sc.together(j.r.id, S.joy(j.r), 1);
          sc.love(5);
          A.play('heart');
          UI.hud(1);
          M.save();
          return show();
        }
        v.j = null;
        sc.play({ id: j.r.id, k: 'pleased' });
        show();
        if (j.five) {
          const t = S.fiveDone(g, j.r);
          M.save();
          await P.learned(j.r, { five: t, joy: !j.knew });
          show();
        }
      };
    const write = async () => {
      if (!fresh()) return;
      const o = v.now,
        ph = odd() && D.DOES[o.k].ph;
      if (!S.write(g, o)) return;
      v.wrote = 1;
      A.play('type');
      LL.Hints.did('write');
      show();
      if (ph) {
        await UI.wait(650);
        if (on()) await P.newWord(ph, S.rabbit(g, o.id));
        show();
      }
    };
    const leave = async () => {
      if (v.q || v.j) return;
      M.save();
      await C.close(() => {
        W.min = max(W.min, g.min - 45);
        W.refresh();
      });
    };
    /* how they look while you make your mind up */
    const pose = (k, ph) => sc.play({ id: whose.id, k: ph ? P.WORDACT[ph] : POSE[k] || k || 'still' }),
      begin = () => {
        if (v.busy > 0 || v.q || v.j) return;
        v.q = S.sit(g, whose.id);
        v.i = v.right = v.found = 0;
        v.now = v.sign = null;
        next1();
        LL.Help.page(Object.assign(me, { help: 'know' }));
      },
      next1 = () => {
        v.did = -1;
        v.word = v.no = '';
        show();
        pose(v.q[v.i].pose, v.q[v.i].ph);
      },
      pick1 = k => {
        if (v.did >= 0) return;
        const q = v.q[v.i],
          a = q.a[k];
        v.did = k;
        if (q.joy) v.no = S.joyTry(g, whose, a.k);
        if (a.ok) {
          v.right++;
          A.play('heart');
          sc.love(5);
          if (q.joy) {
            v.found = 1;
            sc.together(whose.id, a.k, 1);
          } else pose(q.worry ? 'loaf' : q.pose === 'flop' ? 'flop' : 'happy');
        } else {
          A.play('no');
          pose('back');
        }
        v.word =
          q.ph && !q.other && S.learnWord(g, q.ph, whose)
            ? `<br><span class="know1">${icon('talk', 0.8)} ${WORDS.newcomers.inYourPhrasebook(D.PHRASE[q.ph].n)}</span>`
            : '';
        show();
      },
      end = async quiet => {
        const n = v.right,
          o = quiet ? S.sitQuiet(g, whose.id) : S.sitDone(g, whose.id, n),
          pal = S.partner(g, whose);
        v.q = null;
        me.help = nu ? 'notes' : 'hearts';
        M.save();
        P.pop('sat', { n: whose.name });
        if (n || quiet) sc.love(n + 1);
        show();
        pose(n || quiet ? 'happy' : 'front');
        UI.hud(1);
        if (v.found) o.joy = 1;
        if (o.first || o.learned || o.tale || o.joy) await P.learned(whose, o);
        else {
          UI.toast(
            /* the next heart's waiting for the days to go by, so it says that instead */
            o.slow
              ? S.say(g.day % 2 ? WORDS.joys.gladYouCame : WORDS.joys.gladYouCame2, whose)
              : quiet
                ? WORDS.care.youSatWithFor(whose.name)
                : n === 3
                  ? WORDS.care.trustsYouALot(whose.name)
                  : n === 2
                    ? WORDS.care.trustsYouMoreName(whose.name)
                    : n
                      ? WORDS.care.trustsYouALittle(whose.name)
                      : WORDS.care.isNotSureAbout(whose.name),
            { pic: 'heart' + (n + 1), cls: n > 1 || quiet ? 'good' : '' }
          );
          if (pal && n) UI.toast(pal.name + WORDS.care.wasWatchingAndAgrees, { pic: 'paw' });
        }
        show();
      },
      next = () => {
        if (v.did < 0) return;
        if (++v.i < v.q.length) next1();
        else end();
      };
    const me = {
      id: 'kneel',
      cls: 'kneel',
      inside: id === 'Q' || id === 'N',
      weather: S.weather(g).k,
      help: nu ? 'notes' : 'hearts',
      ui,
      draw(x, w, h, t, dt) {
        v.busy = max(0, v.busy - dt);
        sc.draw(x, w, h, t, dt);
        if (word) {
          const [X, Y] = sc.head(),
            b = UI.view.s;
          word.style.transform = `translate(${round(X * b)}px,${round(max(12, Y) * b)}px) translate(-50%,-100%)`;
        }
      },
      up(x, y, tap) {
        if (tap && !v.q && sc.hit(x, y)) fresh() && left() ? write() : 0;
      },
      act: () => (v.q ? next() : v.j ? joyOn() : fresh() && left() ? write() : leave()),
      back: () => (v.q ? next() : v.j ? joyOn() : leave()),
      on: {
        write,
        time: begin,
        joy: () => joy(S.joyIn(g, p)),
        on: joyOn,
        pick: k => pick1(+k),
        next,
        quiet: () => end(1),
        out: leave,
        what: async () => {
          await P.newWord(D.DOES[v.now.k].ph, S.rabbit(g, v.now.id));
          show();
        },
        watch: () => {
          if (v.busy > 0 || v.j) return;
          v.busy = 0.5;
          act(S.watch(g, p));
          UI.hud(1);
        }
      }
    };
    sc.stuff = {
      water: p.j.water,
      hay: p.j.hay || p.j.hay2,
      green: (p.j.greens && g.min - p.j.greens < 90) || (p.j.greens2 && g.min - p.j.greens2 < 90)
    };
    if (!(await C.open(me)) || run !== M.run) return;
    word = document.querySelector('#close .noise');
    /* what they're up to when you get down there. Somebody who trusts you with all five hearts might've been waiting for you */
    const five = S.fiveIn(g, p);
    if (five) setTimeout(() => on() && joy(five, 1), 700);
    else
      setTimeout(
        () => {
          if (!on() || v.q || v.j || v.sign) return;
          const h = S.joySign(g, p);
          if (h) sign(h);
          else act(S.does(g, p));
        },
        nu ? 0 : 1400
      );
  };

  /* ---------- the carrier ----------
     You don't know who's in it. You open the door and keep still, and they come out when they're ready. The shy ones take longest.
     It never takes more than a few seconds, and less once you've done it a few times */
  const SLOW = { shy: 5, thinker: 4.2, cuddly: 3.4, bossy: 2.2, zoomy: 2.2, chatty: 2.6, greedy: 2.8 };
  P.carrier = l =>
    new Promise(done => {
      const g = G(),
        one = l[0],
        duo = l.length > 1,
        id = one.pen,
        rush = l.find(r => r.q && r.q.now),
        n = (g.tally.doors = (g.tally.doors || 0) + 1),
        need = UI.set.calm ? 1.4 : (SLOW[one.trait] || 3.4) * (n > 3 ? 0.6 : 1),
        names = !one.star && !one.handed && !duo && !rush ? S.names(g, 3, one.sex) : [],
        T = D.CARRIER,
        /* the first one you ever open, and anybody with a story of their own, gets a bit of quiet (held.js) */
        held = !rush && LL.Held.due('door', one.star),
        v = { st: 0, t: 0, all: 0, gone: 0, say: next('c_shut', T.shut) },
        eyes = duo ? T.eyes2 : T.eyes;
      const text = t => `<p class="say1">${t}</p>`;
      const ui = () =>
        v.held
          ? ''
          : v.st < 3
            ? `<div class="c-tl"><div class="nm"><b>${WORDS.newcomers.somebodyNew}</b></div>${text(v.say)}</div><div class="c-br">${v.st ? '' : C.btn('open', WORDS.newcomers.openTheDoor, 'big1')}</div>`
            : `<div class="c-tl"><div class="nm"><b>${who(l)}</b><small>${duo ? WORDS.newcomers.theyCameTogether : one.sex === 'boy' ? 'Boy' : 'Girl'}</small></div>${text(cap(one.from) + '.')}${text(v.say)}${text(S.say(duo ? WORDS.newcomers.theyStayApart(S.dayName(one.q.by)) : WORDS.newcomers.staysApart(S.dayName(one.q.by)), one))}</div><div class="c-br">${names.length ? `<div class="names">${names.map(n => C.btn('nm', n, 'soft' + (n === one.name ? ' on' : ''), n)).join('')}</div>` : ''}${C.btn('in', WORDS.newcomers.welcomeName(who(l)), 'big1')}</div>`;
      const show = () => C.on === me && C.ui(ui()),
        step = (st, say) => {
          v.st = st;
          v.t = 0;
          if (say) v.say = say;
          show();
        },
        open = async () => {
          if (v.st) return;
          A.play('door');
          if (held) v.held = LL.Held.start();
          step(1, next(duo ? 'c_eyes2' : 'c_eyes', eyes));
          if (held) return v.held.to(...v.door, 1.7, need * 800, 1);
          if (!rush) return;
          await UI.wait(1300);
          if (C.on !== me) return done();
          await P.rush(rush.id, 1);
          done();
        },
        end = async () => {
          if (v.st < 3) return;
          await C.close(() => W.sync());
          done();
        };
      const me = {
        id: 'carrier',
        cls: 'arrive',
        inside: id === 'Q' || id === 'N' || W.scene.inside,
        weather: S.weather(g).k,
        ui,
        draw(x, w, h, t, dt) {
          const k = zoom(h) / 2.3,
            s = round(zoom(h) * (duo ? 0.8 : 1) * 10) / 10,
            cx = w * 0.56,
            by = h - 36 * k,
            fy = by - 13 * k,
            put = (im, X, Y) => x.drawImage(im, round(X - im.width / 2), round(Y - im.height)),
            /* the edges of the way in */
            X0 = round(cx + (CARR.x - CARR.w / 2) * k),
            Y0 = round(by - (CARR.h - CARR.y) * k),
            aw = round(CARR.a * k),
            ah = round(CARR.b * k);
          /* what the camera leans in on, and going past it brings them straight out */
          v.door = [X0 + aw / 2, Y0 + ah * 0.62];
          if (v.held && v.held.past && v.st === 1) v.t = need;
          v.t += dt;
          backdrop(x, w, h, t, id === 'Q' || id === 'N' ? id : 'A');
          x.fillStyle = 'rgba(18,13,24,.3)';
          x.beginPath();
          x.ellipse(cx, by, 80 * k, 9 * k, 0, 0, 7);
          x.fill();
          put(carrier(k, v.st ? 1 : 0), cx, by);
          if (v.st) put(door(k), X0 - 13 * k, by - 9 * k);
          else if (floor(t * 1.2) % 4 === 0 && t % 1 < 0.16 && !UI.set.calm) {
            /* something moves */
            x.drawImage(carrier(k, 0), round(cx - (CARR.w * k) / 2) + 1, round(by - CARR.h * k));
          }
          if (v.st === 1) {
            v.all += dt;
            v.gone = max(0, v.gone - dt);
            const p = rush ? 0.3 : v.t / need;
            x.save();
            x.beginPath();
            x.rect(X0, Y0, aw, ah);
            x.clip();
            l.forEach((r, i) => {
              const X = X0 + aw / 2 + (duo ? (i ? 24 : -24) * k : 0) + sin(t * 0.9 + i * 2) * 2 * k,
                deep = max(0, 1 - p * 1.3);
              if (p > 0.5 && !v.gone) {
                const c = C.big([r.coat, 'front', 0, floor(t * 6) % 9 ? {} : { twitch: 1 }], s);
                x.globalAlpha = min(1, (p - 0.5) * 3);
                x.drawImage(c, round(X - c.width / 2), round(fy - c.height + 3 * s + 6 * k * deep));
                x.globalAlpha = max(0, min(0.78, (1 - p) * 1.7));
                x.fillStyle = '#120d18';
                x.fillRect(X0, Y0, aw, ah);
                x.globalAlpha = 1;
              }
              if (p <= 0.78 && !v.gone && floor(t * 7 + i * 5) % 29 > 1) {
                const q = 1 - deep * 0.25;
                for (const d of [-1, 1]) {
                  const ex = X + d * 4.4 * s * q,
                    ey = fy - 17.6 * s * q;
                  x.fillStyle = '#fff6dc';
                  x.fillRect(round(ex - 2 * k), round(ey - 2 * k), round(4 * k), round(5 * k));
                  x.fillStyle = '#9ec9ea';
                  x.fillRect(round(ex), round(ey), round(2 * k), round(2 * k));
                }
              }
            });
            x.restore();
            if (p >= 1) {
              A.play('hop');
              step(2, S.say(next(duo ? 'c_out2' : 'c_out', duo ? T.out2 : T.out), one));
              /* the camera backs off as they come out, to make room for them */
              if (v.held) v.held.end(duo ? 1700 : 1100).then(() => (v.held = 0));
            }
          }
          if (v.st === 2 || v.st === 3)
            l.forEach((r, i) => {
              const u = v.st === 3 || UI.set.calm ? 1 : max(0, min(1, (v.t - i * 0.8) / 0.9)),
                X = cx + (duo ? (i ? 40 : -40) * k * u : 0),
                Y = fy + (h - 15 * k - fy) * u,
                z = u < 1 ? abs(sin(u * 2 * PI)) * 12 * k : 0;
              C.sit(
                x,
                C.big(
                  [
                    r.coat,
                    'front',
                    0,
                    u < 1
                      ? {}
                      : { ...(floor(t * 6 + i * 4) % 17 < 2 ? { twitch: 1 } : breath(t + i)), ...blink(t + i * 1.7) }
                  ],
                  s
                ),
                X,
                Y,
                s,
                i,
                z
              );
            });
          if (v.st === 2 && v.t > (duo ? 1.9 : 1.1) && !v.held) {
            A.play('good');
            step(3);
          }
        },
        /* reaching in too soon only means a longer wait */
        up(x, y, tap) {
          if (!tap || v.st !== 1 || rush || v.gone || v.all > 5) return;
          v.t = max(0, v.t - 1.1);
          v.gone = 0.7;
          v.say = next('c_back', T.back);
          show();
        },
        act: () => (v.st === 0 ? open() : end()),
        back: () => end(),
        on: {
          open,
          in: end,
          nm(q) {
            one.name = q;
            show();
          }
        }
      };
      C.open(me).then(ok => ok || done());
    });

  /* ---------- the ones who can't wait ----------
     One press, and the clock stops. In the carrier, or first thing in the morning */
  P.rush = async (id, at) => {
    const g = G(),
      run = M.run,
      r = S.rabbit(g, id);
    if (!r || !r.q || !r.q.now) return;
    const X = D.RUSH[r.q.now],
      l = both(r).filter(x => x.q),
      say = t => S.say(t, r);
    A.play('sad');
    const h = UI.open({
      title: WORDS.newcomers.thisCantWait,
      icon: 'carrier',
      w: 44,
      cls: 'rush',
      close: false,
      help: 'rush',
      html: `<div class="cols"><div class="stage tight"></div><div class="gap"><p class="big">${say(X.see[next('see_' + r.q.now, [0, 1])])}</p><p>${say(WORDS.newcomers.cantWaitTill)}</p></div></div>`,
      foot:
        btn('later', WORDS.newcomers.notYet, '', 'soft') +
        '<span class="grow"></span>' +
        btn('ring', WORDS.newcomers.ringTheVet, '', 'red'),
      on: { later: () => h.close(0), ring: () => h.close(1) }
    });
    stage(h.pan.querySelector('.stage'), l, kindOf(r)).all('half');
    const v = await h.wait;
    if (run !== M.run) return;
    if (at && C.on) await C.close(() => W.sync());
    if (!v || run !== M.run) return M.save();
    return P.rushGo(id);
  };
  /* ringing her about somebody new. She says what it'll cost first, and it's paid for on the day like everything else. Comes back with 1 if it got done */
  P.rushGo = async id => {
    const g = G(),
      run = M.run,
      r = S.rabbit(g, id);
    if (!r || !r.q || !r.q.now) return 0;
    const X = D.RUSH[r.q.now],
      l = both(r).filter(x => x.q),
      say = t => S.say(t, r);
    /* nothing else can be pressed while it's ringing, or she'd be rung twice */
    M.cut = 1;
    A.play('ring');
    await UI.wait(500);
    if (run !== M.run) return 0;
    M.cut = 0;
    for (;;) {
      const c = S.rushCost(g, r),
        no = g.cash < c,
        o2 = no && !S.loanNo(g),
        a = await UI.talk(
          'vet',
          [say(X.ring), ...(no ? [say(next('r_short', D.REBECCA.short)).replace('{cost}', gbp(c))] : [])],
          no
            ? [...(o2 ? [[WORDS.poorly.borrow]] : []), [WORDS.poorly.notNow, WORDS.poorly.youHave(gbp(round(g.cash)))]]
            : [
                [WORDS.poorly.goNow, gbp(c)],
                [WORDS.poorly.notNow, WORDS.poorly.youHave(gbp(round(g.cash)))]
              ],
          { why: WORDS.newcomers.onThePhone }
        );
      if (run !== M.run) return 0;
      if (!no && a === 0) break;
      if (!(no && o2 && a === 0)) {
        M.save();
        return 0;
      }
      await P.borrow();
      if (run !== M.run) return 0;
    }
    let q;
    const o = S.first(g, id),
      slow = (r.q.w || 0) > 1,
      hear = [
        ...(slow ? [X.found[0], next('r_worse', D.REBECCA.worse)] : X.found).map(say),
        ...told(g, o, 1),
        S.say(next('v_after', D.FIRST.after), r)
      ];
    await LL.Away.trip(
      S.has(g, 'van'),
      () => {
        q = S.rush(g, id);
      },
      { stop: () => LL.Away.vetRoom(l, () => UI.talk('vet', hear, null, { why: WORDS.care.atTheVets })) }
    );
    if (run !== M.run || !q) return 0;
    g.beats.vethi = g.beats.vethi || g.day;
    W.refresh();
    M.save();
    await P.seen(q);
    return 1;
  };

  /* ---------- what Rebecca says ----------
     Everything she's found, joined on to what you wrote. o comes from S.first. short: the rest of what she found, after something that couldn't wait */
  const told = (g, o, short) => {
    const F = D.FIRST,
      out = [],
      two = o.l.length > 1;
    let last = null;
    for (const f of o.finds) {
      const r = S.rabbit(g, f.r),
        X = D.FINDS[f.k],
        note = f.n >= 0 ? S.noteText(g, r, r.q.n[f.n], 1) : '',
        /* he's a she, from here on */
        x = f.k === 'isboy' ? { ...r, sex: 'boy' } : f.k === 'isgirl' ? { ...r, sex: 'girl' } : r,
        fill = t =>
          t
            .replace(/\{note\}/g, note)
            .replace(/\{Note\}/g, note && S.cap(note) + (/[.!?]$/.test(note) ? '' : '.'))
            .replace(/\{cost\}/g, S.NEUT)
            .replace(/\{since\}/g, D.SINCE[S.k.deal(g, 'since', D.SINCE.length)]),
        ill = D.ILL[f.k],
        more =
          ill && D.VETSAYS[f.k] && !g.beats['ill_' + f.k]
            ? D.VETSAYS[f.k].slice(1)
            : X[f.small && X.small ? 'small' : 'more']
              ? [next(f.k + '_more', X[f.small && X.small ? 'small' : 'more'])]
              : [];
      if (two && last !== f.r && f.k !== 'row') out.push(S.say(F.turn[last ? 1 : 0], r));
      else if (out.length || short) out.push(S.say(next('v_also', F.also), r));
      last = f.r;
      out.push(S.say(fill(next(f.k + (note ? '_yes' : '_no'), note ? X.yes : X.no)), r));
      for (const t of more) out.push(S.say(fill(t), x));
    }
    return out;
  };
  /* the whole visit. Comes back with what you said yes to */
  const visit = async (g, id, phone) => {
    const run = M.run,
      F = D.FIRST,
      v = D.PEOPLE.vet,
      o = S.first(g, id),
      l = o.l.map(i => S.rabbit(g, i)),
      two = l.length > 1,
      /* both their names, for the lines about the two of them */
      r = two ? { ...l[0], name: who(l) } : l[0],
      say = t => S.say(t, r),
      line = k => say(next('v_' + k + (two && F[k + 2] ? 2 : ''), F[k + (two && F[k + 2] ? 2 : '')])),
      about = { why: phone ? WORDS.newcomers.onThePhone : WORDS.care.atTheVets },
      hi = !g.beats.vethi && !phone,
      notes = S.notesOn(g, l[0]),
      talk = [];
    if (hi) {
      const b = D.VETHI,
        go = q => q.map(s => (Array.isArray(s) ? [s[0], say(s[1])] : say(s))),
        a = await P.answer(b, v, go(S.opens(g, b, l[0])), about, l[0], say);
      /* nobody answered: whatever was open got shut, or it's another rescue now */
      if (!a || run !== M.run) return null;
      talk.push(...go(S.them(g, a, l[0]) || []));
      S.vetMet(g, { hi: 1, k: '' }, a);
    } else talk.push(phone ? say(F.rang) : line('hi'));
    talk.push(say(next(notes.length ? 'v_read' : 'v_none', notes.length ? F.read : F.none)));
    const found = told(g, o);
    if (found.length) {
      /* a word about something that wasn't a sign of anything */
      const q = !o.finds.some(f => f.n >= 0) && notes.find(x => D.DOES[x.n[1]].r);
      if (q) talk.push(chat(g, q));
      talk.push(...found);
    } else {
      const q = notes.filter(x => D.DOES[x.n[1]].r).pop();
      if (q) talk.push(chat(g, q));
      talk.push(line('clear'));
    }
    for (const f of o.finds) if (D.ILL[f.k]) g.beats['ill_' + f.k] = g.beats['ill_' + f.k] || g.day;
    /* she tells you what it comes to before she starts. If you haven't got it, nothing's done, nothing's charged, and you go home till you have */
    if (g.cash < o.c) {
      for (const x of l) if (x.q) x.q.told = 1;
      talk.push(say(next('r_short', D.REBECCA.short)).replace('{cost}', gbp(o.c)));
      await UI.talk(v, talk.filter(Boolean), null, about);
      return null;
    }
    const yes = {},
      all = o.jabs + o.neut;
    if (o.wait || !all) {
      if (o.wait) talk.push(say(next('v_' + o.wait, F[o.wait])));
      if (!o.wait || o.wait === 'mum') talk.push(o.wait ? '' : line('out'));
      if (hi) talk.push(WORDS.newcomers.ringMeIf);
      await UI.talk(v, talk.filter(Boolean), null, about);
      return run === M.run ? yes : null;
    }
    talk.push(line('ask'));
    const opts = [],
      say2 = k => F[k + (two && F[k + 2] ? 2 : '')],
      add = (k, n, y) => {
        const a = next('v_' + k + (two ? 2 : ''), say2(k)),
          no = n ? S.restNo(g, o, n) : '';
        opts.push([[say(a[0]), no || (n ? gbp(n) : ''), k === 'no' ? 'soft' : '', no ? 1 : 0], say(a[1]), y]);
      };
    add('both', all, { jabs: 1, neut: 1 });
    if (o.jabs && o.neut) {
      add('jabs', o.jabs, { jabs: 1 });
      add('neut', o.neut, { neut: 1 });
    }
    {
      const a = say2('no')[S.restNo(g, o, min(o.jabs || all, o.neut || all)) ? 1 : 0];
      opts.push([[say(a[0]), '', 'soft'], say(a[1]), {}]);
    }
    const c = await UI.talk(
      v,
      talk,
      opts.map(x => x[0]),
      about
    );
    if (c < 0 || run !== M.run) return null;
    Object.assign(yes, opts[c][2]);
    await UI.talk(v, [opts[c][1], line('out'), ...(hi ? [WORDS.newcomers.ringMeIf] : [])], null, about);
    return run === M.run ? yes : null;
  };
  const chat = (g, q) => {
    const t = S.noteText(g, q.r, q.n);
    return S.say(next('r_' + q.n[1], D.DOES[q.n[1]].r).replace(/\{Note\}/g, t), q.r);
  };

  /* one of them, or both, side by side */
  const bunnies = (l, pose, k) =>
    `<div class="row" style="gap:0">${l.map(r => UI.bunny(r, pose, l.length > 1 ? k * 0.8 : k)).join('')}</div>`;

  /* ---------- the trip for somebody's first look ---------- */
  P.firstTrip = (r, h, back) => {
    const g = G(),
      l = both(r),
      two = l.length > 1,
      J = S.vetJob(g, r),
      t = S.vetTime(g, r),
      dr = S.on(g, 'drive'),
      no = S.vetCan(g, r),
      go = async () => {
        const run = M.run;
        h.close();
        let q, yes;
        const act = () => {
          if (yes) q = S.firstDo(g, r.id, yes);
          else S.tick(g, t);
        };
        if (dr) {
          M.cut = 1;
          await M.fade(1);
          A.play('door');
          await UI.wait(450);
          await M.fade(0);
          A.play('ring');
          await UI.wait(600);
          if (run !== M.run) return;
          yes = await M.safe(() => visit(g, r.id, 1));
          if (run !== M.run) return;
          await M.fade(1);
          act();
          W.min = g.min;
          W.refresh();
          await M.fade(0);
          M.cut = 0;
        } else
          await LL.Away.trip(S.has(g, 'van'), act, {
            stop: () =>
              LL.Away.vetRoom(l, async () => {
                yes = await visit(g, r.id);
              })
          });
        if (run !== M.run) return;
        W.refresh();
        M.save();
        if (!q) return UI.toast(WORDS.poorly.comeBack, { pic: 'coin', cls: 'bad', ms: 4200 });
        await P.seen(q);
        P.pop('home');
      };
    h.set({
      title: WORDS.newcomers.toTheVets,
      icon: 'carrier',
      help: 'first',
      html: `<div class="cols"><div class="gap"><div class="row">${bunnies(l, 'front', 1.5)}<p class="big grow">${S.say(two ? WORDS.newcomers.sheReadsYourNotes2 : WORDS.newcomers.sheReadsYourNotes, r)}</p></div>${J.first ? `<p class="good-t">${WORDS.care.yourFirstOneIs}</p>` : ''}<p class="soft-t">${J.c > S.first(g, r.id).look ? WORDS.newcomers.upTo(gbp(J.c)) : ''} ${WORDS.newcomers.backAtAbout(S.clock(min(S.END, g.min + t)), dr ? S.nm(dr.k) : '')}</p>${no ? `<p class="bad-t">${no}.</p>` : ''}</div><div class="gap"><b>${WORDS.newcomers.yourNotebook}</b><div class="page all">${
        lines(r)
          .map(x => `<p>${S.noteText(g, x.r, x.n)}</p>`)
          .join('') || `<p>${WORDS.newcomers.nothingWritten}</p>`
      }</div></div></div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        '<span class="grow"></span>' +
        btn('go', WORDS.care.goNow, '', '', no ? 'disabled' : ''),
      on: { back: () => back(), go }
    });
  };

  /* ---------- what she found, what it cost, and where they live now ---------- */
  P.seen = async q => {
    const g = G(),
      run = M.run,
      l = q.l.map(i => S.rabbit(g, i)).filter(Boolean),
      r = l[0];
    if (!r) return;
    const X = q.k && D.RUSH[q.k],
      swap = q.finds.find(f => /^is(boy|girl)$/.test(f.k)),
      names = swap ? S.names(g, 3, S.rabbit(g, swap.r).sex) : [],
      bill = (n, did, c, eye) =>
        `<div class="line2 bill"><span class="grow">${n}${did ? `<span class="soft-t">, ${did}</span>` : ''}${eye ? ` <span class="good-t saw1">${icon('eye', 0.8)} ${WORDS.newcomers.youNoticed}</span>` : ''}</span><span>${c ? gbp(c) : ''}</span></div>`,
      two = l.length > 1,
      name = f =>
        f.k === 'row'
          ? D.FINDS.row[f.small ? 'n2' : 'n']
          : two
            ? S.rabbit(g, f.r).name + ': ' + UI.low(D.FINDS[f.k].n)
            : D.FINDS[f.k].n,
      paid = q.paid ?? q.c;
    A.play('page');
    const home = l.filter(x => S.isQuar(x.pen) && !x.away),
      free = home.length ? S.homesFor(g, home[0]) : [];
    const h = UI.open({
      title: WORDS.newcomers.whatTheVetFound,
      icon: 'eye',
      w: 48,
      close: false,
      help: 'first',
      html: `<div class="cols"><div class="gap"><div class="stage tight"></div><p class="big nm mid">${who(l)}</p>${names.length ? `<p class="soft-t">${WORDS.newcomers.stillTheRightName}</p><div class="row wrap">${names.map(n => btn('nm', n, '', 'soft', `data-v="${n}" style="min-height:2em"`)).join('')}</div>` : `<div class="chips">${chip(icon('tick') + WORDS.newcomers.seenByTheVet, 'good')}${two ? '' : chip(r.sex === 'boy' ? 'Boy' : 'Girl')}</div>`}</div><div class="gap">${X ? bill(X.n, X.did, q.c - q.finds.reduce((n, f) => n + f.c, 0) - q.look) : ''}${q.finds.map(f => bill(name(f), D.FINDS[f.k].did, f.c, f.n >= 0)).join('')}${q.finds.length || X ? '' : `<p class="good-t">${WORDS.newcomers.nothingWrong}</p>`}${bill(WORDS.newcomers.aGoodLook, '', q.look)}${q.did && q.did.jabs ? bill('Jabs', '', q.jabs) : ''}${q.did && q.did.neut ? bill(WORDS.newcomers.neutering, '', q.neut) : ''}<hr><div class="line2"><b class="grow">${q.half ? WORDS.newcomers.halfPrice : WORDS.newcomers.altogether}</b><b>${gbp(paid)}</b></div>${q.nights ? `<p>${WORDS.poorly.homeOn(who(l), S.dayName(q.till), two)}</p>` : ''}${l.some(x => x.rest) ? `<p class="soft-t">${WORDS.care.checkTheStitchesEvery}</p>` : ''}${r.away === 'own' ? `<p>${S.say(WORDS.newcomers.familyComing(S.dayName(r.back)), r)}</p>` : ''}</div></div>`,
      foot: btn(
        'ok',
        free.length
          ? home.length > 1
            ? WORDS.newcomers.whereWillTheyLive
            : S.say(WORDS.newcomers.whereWillSheLive, home[0])
          : WORDS.newcomers.allRight
      ),
      on: {
        nm(n) {
          S.rabbit(g, swap.r).name = n;
          h.pan.querySelector('.nm').textContent = who(l);
        },
        ok: () => h.close()
      }
    });
    stage(h.pan.querySelector('.stage'), l, kindOf(r)).all(X || l.some(x => x.ill || x.rest) ? 'half' : 'front');
    await h.wait;
    if (run !== M.run) return;
    if (free.length) await P.newHome(home[0], free);
    if (run === M.run) M.save();
  };
  P.newHome = async (r, free) => {
    const g = G(),
      l = both(r),
      two = l.length > 1,
      h = UI.open({
        title: two ? WORDS.newcomers.whereWillTheyLive : S.say(WORDS.newcomers.whereWillSheLive, r),
        icon: 'house',
        w: 42,
        close: false,
        help: 'room',
        html: `<div class="row" style="align-items:flex-start">${bunnies(l, 'front', 1.3)}<div class="grow gap"><div class="${free.length > 2 ? 'grid2' : 'gap'}">${free.map(p => row('go', p.id, P.penName(p.id), P.h.penSay(p, r), '', { pic: p.spare ? 'box' : 'house' })).join('')}</div>${row('stay', '', S.say(two ? WORDS.newcomers.stayPut2 : WORDS.newcomers.stayPut, r), S.say(two ? WORDS.newcomers.nobodyNewThen2 : WORDS.newcomers.nobodyNewThen, r), '', { pic: 'heart4', c: 'soft' })}</div></div>`,
        on: {
          go(v) {
            h.close();
            S.settle(g, r, v);
            W.refresh();
          },
          stay: () => h.close()
        }
      });
    return h.wait;
  };

  /* ---------- the rabbit phrasebook: a new word ----------
     Everything holds still, and somebody shows you what it looks like and what it means */
  P.h.actor = (host, r, k, id = 'Q') => {
    const c = document.createElement('canvas'),
      x = c.getContext('2d'),
      sc = pen(id, D.DOES[k].two ? pairOf(r) : [r]);
    c.width = 210;
    c.height = UI.short ? 96 : 116;
    host.append(c);
    let t = 0,
      n = 0;
    const lamp = C.lamp,
      draw = () => {
        if (!c.isConnected && n > 5) return clearInterval(iv);
        n++;
        x.imageSmoothingEnabled = false;
        sc.draw(x, c.width, c.height, (t += 0.066), 0.066);
        C.lamp = lamp;
      };
    draw();
    sc.play({ id: r.id, k });
    const iv = setInterval(draw, 66);
    return sc;
  };
  /* two of them, for the ones it takes two to do: them and their friend, or any two who live here */
  const pairOf = r => {
    const g = G(),
      f = S.partner(g, r),
      q = g.rab.find(x => S.partner(g, x)),
      o = g.rab.find(x => x.id !== r.id);
    return f ? [r, f] : q ? [q, S.partner(g, q)] : [r, o || { ...r, id: 'pal' }];
  };
  /* which of the things they do shows which word */
  P.WORDACT = Object.fromEntries(
    Object.keys(D.PHRASE).map(k => [k, Object.keys(D.DOES).find(d => D.DOES[d].ph === k) || k])
  );
  P.newWord = async (k, r, again) => {
    const g = G();
    if (!again && !S.learnWord(g, k, r)) return;
    const X = D.PHRASE[k],
      n = S.PHRASES.filter(q => S.knowsWord(g, q)).length,
      by = again && g.lingo[k] && g.lingo[k][1],
      all = !again && n === S.PHRASES.length;
    if (!again) A.play(all ? 'trophy' : 'chime');
    const h = UI.open({
      title: X.n,
      icon: 'talk',
      w: 42,
      cls: 'word1',
      nobox: 1,
      html: `<div class="cols"><div class="stage act"></div><div class="gap"><p class="soft-t">${S.say(X.look, r)}</p><p class="big">${S.say(X.is, r)}</p></div></div>`,
      foot:
        `<span class="grow soft-t">${all ? WORDS.newcomers.allOfThem : by ? WORDS.newcomers.showedYou(by) : n > 1 ? WORDS.newcomers.wordsFound(n, S.PHRASES.length) : WORDS.newcomers.firstWord}</span>` +
        btn('close', again ? 'Right' : WORDS.newcomers.nowIKnow)
    });
    P.h.actor(h.pan.querySelector('.stage'), r, P.WORDACT[k]);
    if (!again) M.save();
    return h.wait;
  };
  /* all of them, in the handbook. The ones you haven't found yet are question marks. o: how the handbook gets back to its own pages */
  P.phrases = (h, o) => {
    const g = G(),
      n = S.PHRASES.filter(k => S.knowsWord(g, k)).length;
    h.set({
      title: D.BOOK.words.n,
      icon: 'talk',
      html: `<p>${D.BOOK.words.why}</p><div class="grid4 words">${S.PHRASES.map(k => (S.knowsWord(g, k) ? btn('word', D.PHRASE[k].n, '', 'soft', `data-v="${k}"`) : btn('none', '?', '', 'soft', 'disabled'))).join('')}</div><p class="soft-t">${n === S.PHRASES.length ? WORDS.newcomers.allOfThem : WORDS.newcomers.wordsFound(n, S.PHRASES.length) + '. ' + D.BOOK.words.more[0]}</p>`,
      ...o,
      on: {
        ...o.on,
        word(k) {
          const l = g.rab.filter(r => !S.away(r) && !r.kits),
            who1 = l.find(r => r.name === g.lingo[k][1]) || l[(random() * l.length) | 0];
          P.newWord(k, who1 || { id: 'x', name: g.lingo[k][1] || 'Clover', sex: 'girl', coat: 'grey', hearts: 3 }, 1);
        }
      }
    });
  };
  /* out in the yard and the shed. The first time somebody near you does something there's a word for, everything holds still.
     About one a week, and never Ivy: she doesn't do explaining.
     With the help boxes turned off it's only a message */
  let held = 0;
  W.saw = (k, b) => {
    const g = G(),
      P1 = W.player;
    if (
      !g ||
      held ||
      UI.onTitle ||
      g.opening < 9 ||
      !b.r ||
      b.r.id === 'ivy' ||
      !S.canLearn(g, k, b.r) ||
      b.hidden ||
      b.gone
    )
      return;
    const X = b.x - W.cam.x,
      Y = b.y - W.cam.y,
      { w, h } = W.view;
    if (X < 30 || X > w - 30 || Y < 50 || Y > h - 20) return;
    if (Math.hypot(b.x - P1.x, b.y - P1.y) > 170 || M.working || P1.act || !LL.Help.clear(g)) return;
    held = 1;
    const run = M.run;
    /* far enough into it to see what it is */
    setTimeout(async () => {
      const off = () => {
        held = 0;
        W.still = null;
      };
      if (run !== M.run || M.g !== g || !LL.Help.clear(g) || M.working || !g.rab.includes(b.r)) return off();
      if (UI.set.hints === 0) {
        S.learnWord(g, k, b.r);
        LL.Help.rest();
        UI.toast(S.say(D.PHRASE[k].know, b.r) + ' ' + WORDS.newcomers.inYourPhrasebook(D.PHRASE[k].n), {
          pic: 'talk',
          cls: 'good',
          ms: 5200
        });
        return off();
      }
      const way = P1.path && { path: P1.path, then: P1.then };
      M.cut = 1;
      W.still = { b, t: 0 };
      A.play('hint');
      await UI.wait(850);
      M.cut = 0;
      if (run !== M.run) return off();
      await P.newWord(k, b.r);
      const m = W.moments.find(m => m.b === b);
      if (m) m.l = max(m.l, 4);
      off();
      LL.Help.rest();
      if (way && !P1.path && !UI.busy() && !M.cut) Object.assign(P1, way);
    }, 300);
  };
})(LL);
