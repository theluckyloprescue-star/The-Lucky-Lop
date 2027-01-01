/* The Lucky Lop: Josie and Amir's wedding at the bandstand, and the picnic for everybody you've ever found. Doing it up, ringing them if you said no the first
   time, the day itself, and what's in the orchard until then. The grass, the crowd and the bandstand are drawn by band.js. The sums are in js/band.js,
   and the words are D.WED and D.REUNION in words/band.js */
(LL => {
  const P = LL.Panels,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    Aw = LL.Away,
    B = LL.BandArt,
    N = LL.Band,
    S = globalThis.Sim,
    D = globalThis.LD,
    { rnd, thing } = LL,
    { round, floor, sin, cos, max, min, abs, PI } = Math,
    { btn } = P.h,
    { pic } = UI,
    { CX, TOP, FEET } = N,
    G = () => M.g,
    spr = (k, f) => W.spr('wd:' + k, f),
    wait = ms => UI.wait(ms / (UI.quick || 1)),
    TINT = ['#ff6f91', '#6cc4ff', '#8be06f', '#ffd400', '#c98fff'],
    /* the same colours, for the light they throw on the grass */
    THROWN = TINT.map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))),
    CANDLE = [255, 184, 90],
    BULB = [255, 229, 138];

  /* ---------- the boxes ----------
     Three questions with three pictures each. What they'd like best is on the note, if you read it */
  /* a little bandstand, to put things round. x is the middle of it */
  const mini = (p, x, y) => {
    for (let j = 0; j < 9; j++) {
      const w = 5 + j * 3.4;
      for (let i = 0; i < 6; i++)
        p.rect(round(x - w / 2 + (w * i) / 6), y + j, Math.ceil(w / 6), 1, i % 2 ? '#fff6df' : '#2f6a94');
    }
    p.rect(x - 1, y - 2, 2, 2, '#ffd400');
    p.rect(x - 16, y + 9, 32, 2, '#ffffff');
    for (const d of [-15, -6, 5, 14]) p.rect(x + d, y + 11, 1, 11, '#ffffff');
    for (const d of [-15, 5]) p.rect(x + d, y + 17, 10, 1, '#ffffff');
    p.rect(x - 17, y + 22, 34, 3, '#c9c2b8');
    p.rect(x - 6, y + 23, 12, 3, '#ece6da');
  };
  /* somebody's chair from behind, and a bale */
  const seat = (p, x, y) => {
    p.rect(round(x) - 2, round(y) - 3, 5, 5, '#c4453a');
    p.rect(round(x) - 1, round(y) - 2, 3, 1, '#f0a08a');
    p.rect(round(x) - 2, round(y) + 2, 1, 2, '#6b3a1e');
    p.rect(round(x) + 2, round(y) + 2, 1, 2, '#6b3a1e');
  };
  const bale = (p, x, y) => {
    p.rect(x, y, 15, 8, '#f0c95a');
    p.rect(x, y + 6, 15, 2, '#c98d1e');
    for (const d of [4, 10]) p.rect(x + d, y, 1, 8, '#a14a1c');
  };
  const LOOK = {
      rows(p) {
        for (let r = 0; r < 3; r++) for (const x of [15, 23, 49, 57]) seat(p, x, 33 + r * 9);
      },
      round(p) {
        for (let i = 0; i < 13; i++) {
          const a = PI * (-0.02 + (i / 12) * 1.04);
          seat(p, 36 + cos(a) * 30, 22 + sin(a) * 29);
        }
      },
      bales(p) {
        for (const [x, y] of [
          [9, 32],
          [48, 32],
          [4, 44],
          [53, 44]
        ])
          bale(p, x, y);
      },
      /* and after dark */
      bulbs(p) {
        for (const [y, n] of [
          [2, 11],
          [12, 11],
          [40, 11]
        ])
          for (let i = 0; i < n; i++) glint(p, 5 + i * 6.2, y + 4 * sin((i / (n - 1)) * PI), '#ffe58a');
      },
      colour(p) {
        for (const [y, n] of [
          [4, 8],
          [42, 8]
        ])
          for (let i = 0; i < n; i++) glint(p, 6 + i * 8.6, y + 4 * sin((i / (n - 1)) * PI), TINT[i % 5]);
      },
      jars(p) {
        for (let i = 0; i < 5; i++) {
          const x = 8 + i * 14,
            y = 40 - abs(i - 2) * 3;
          p.oval(x, y + 3, 6.5, 6.5, '#ffb84a', 0.28);
          p.rect(x - 3, y, 6, 8, '#cfe9ff', 0.55);
          p.rect(x - 3, y - 1, 6, 1, '#8c93a5');
          p.rect(x - 1, y + 2, 2, 4, '#ffd98a');
          p.rect(x - 1, y + 2, 2, 1, '#ffffff');
        }
      }
    },
    DARK = ['bulbs', 'colour', 'jars'];
  const glint = (p, x, y, c) => {
    p.oval(x, y, 3.6, 3.6, c, 0.3);
    p.rect(round(x) - 1, round(y) - 1, 2, 2, c);
  };
  for (const k in LOOK)
    LL.P['w' + k] = () => {
      const p = new LL.Px(74, 58),
        night = DARK.includes(k);
      if (night) p.rect(0, 0, 74, 54, '#1b2348');
      mini(p, 37, night ? 16 : 4);
      if (night) p.rect(0, 0, 74, 54, '#1b2348', 0.45);
      LOOK[k](p);
      return night ? p : p.outline(LL.INK);
    };
  for (const k of ['sun', 'rose', 'hedge']) LL.P['w' + k] = () => B.bouquet(k);
  LL.P.wbox = () => B.box(0);
  LL.P.rings = () =>
    thing(22, 14, p => {
      for (const [x, c] of [
        [7, '#ffd400'],
        [14, '#f0b429']
      ])
        for (let a = 0; a < 40; a++)
          p.rect(round(x + cos((a / 20) * PI) * 4.6), round(6 + sin((a / 20) * PI) * 4.6), 2, 2, c);
      p.rect(6, 1, 2, 2, '#ffffff');
    });
  P.wedBox = () => {
    const g = G(),
      Q = D.WED.set,
      ks = Object.keys(Q),
      got = {};
    let i = 0;
    const h = UI.open({
      one: 'band',
      title: WORDS.band.theWedding,
      icon: 'rings',
      help: 'band',
      w: 46,
      html: `<div class="row"><div>${pic('wbox', 1.4)}</div><div class="paper grow"><p class="big">${D.WED.note}</p></div></div>`,
      foot: btn('open', WORDS.band.openThem),
      on: {
        open: () => ask(),
        back() {
          i--;
          ask();
        },
        async pick(v) {
          got[ks[i]] = v;
          i++;
          A.play('page');
          if (i < ks.length) return ask();
          h.close();
          S.wedSet(g, got);
          W.refresh();
          A.play('good');
          M.save();
          await UI.tell([D.WED.did[0], D.WED.did[g.bs.wed.on > g.day ? 1 : 2]]);
        }
      }
    });
    const ask = () => {
      const q = Q[ks[i]];
      h.set({
        title: q.q,
        keep: 0,
        html: `<div class="grid3 wedq">${q.l
          .map(
            x =>
              `<button class="opt soft" data-a="pick" data-v="${x.id}">${pic('w' + x.id, i ? 1 : 2.4)}<span>${x.n}</span></button>`
          )
          .join('')}</div>`,
        foot: i ? btn('back', 'Back', '', 'soft') : ''
      });
      h.best = q.l.findIndex(x => x.like);
    };
    return h;
  };
  /* they left their number on the gate, if you'd said no */
  P.wedRing = async () => {
    const g = G();
    A.play('ring');
    const n = await UI.talk(
      'josie',
      D.WED.ring.say,
      D.WED.ring.opts.map(o => [o.you]),
      { why: WORDS.band.onThePhone }
    );
    await UI.talk('josie', D.WED.ring.opts[max(0, n)].them, null, { why: WORDS.band.onThePhone });
    if (n !== 0) return;
    S.wedYes(g);
    S.tick(g, 10);
    M.save();
    LL.YOUNEWS.wedon();
  };

  /* ---------- the wedding ---------- */
  const JOSIE = { n: '', skin: 'a', hair: 'ginger', style: 'long', on: { top: 'long:cream', legs: 'skirt:cream' } },
    AMIR = {
      n: '',
      skin: 'c',
      hair: 'black',
      style: 'short',
      glasses: 1,
      on: { top: 'long:navy', legs: 'work:navy', neck: 'bowtie:yellow' }
    },
    NAN = {
      n: '',
      skin: 'c',
      hair: 'grey',
      style: 'bun',
      glasses: 1,
      on: { top: 'long:purple', legs: 'skirt:purple', neck: 'scarf:yellow' }
    },
    BOOK = {
      n: '',
      skin: 'd',
      hair: 'grey',
      style: 'crop',
      glasses: 1,
      on: { top: 'long:green', legs: 'work:navy', neck: 'scarf:cream' }
    },
    BEST = ['navy', 'red', 'green', 'teal', 'purple', 'cream', 'yellow', 'olive'],
    GUESTS = 16;
  /* everybody's in their good clothes */
  const guest = i => {
    if (!i) return NAN;
    const l = M.famLook((i * 5) % 26),
      skirt = !['bald', 'crop', 'short', 'quiff'].includes(l.style),
      c = BEST[(rnd(i, 2, 81) * 8) | 0];
    return {
      ...l,
      n: '',
      hat: undefined,
      kid: i === 5 || i === 11 ? 1 : 0,
      on: {
        top: 'long:' + c,
        legs: skirt ? 'skirt:' + (c === 'cream' ? 'navy' : c) : 'work:' + (i % 2 ? 'navy' : 'black'),
        neck: skirt ? undefined : 'bowtie:' + BEST[(rnd(i, 3, 81) * 8) | 0]
      }
    };
  };
  /* where they sit, with Nan first. The front row's been turned round for her, if it's rows */
  const SIT = {
    rows() {
      const l = [[CX - 52, 200, 'u']];
      for (const y of [172, 200, 228])
        for (const x of [-52, 52, -86, 86, -120, 120])
          if (!(y === 200 && x === -52)) l.push([CX + x, y, y === 172 ? 'd' : 'u']);
      return l;
    },
    round() {
      const l = [];
      for (let i = 0; i < GUESTS + 1; i++) {
        const a = PI * (-0.03 + (i / GUESTS) * 1.06),
          x = CX + cos(a) * 176,
          y = 138 + sin(a) * 92;
        if (i !== GUESTS / 2) l.push([x, y, N.face1(x, y)]);
      }
      /* she's got the best place, next to the path */
      return [l[7], ...l.slice(0, 7), ...l.slice(8)];
    },
    bales() {
      const l = [];
      for (const [x, y] of [
        [-70, 174],
        [70, 174],
        [-130, 168],
        [130, 168],
        [-78, 210],
        [78, 210],
        [-142, 204],
        [142, 204]
      ])
        l.push([CX + x - 9, y, 'u', x, y], [CX + x + 9, y, 'u']);
      return l;
    }
  };
  let now = null;
  const pair = [
    [CX - 10, 172, 'r', '', 0, JOSIE],
    [CX + 10, 173, 'l', '', 0, AMIR],
    [CX - 74, 182, 'r', '', 1],
    [CX - 54, 183, 'l', '', 1],
    [CX + 56, 186, 'r', '', 2],
    [CX + 76, 187, 'l', '', 2]
  ];
  Aw.wed = () =>
    Aw.make('wed', 0, N.orchard, (sc, put, se) => {
      const o = now,
        k = o.pick,
        /* once there's dancing, anything in the way's been pushed back, and they're all looking at that instead */
        push = o.night && k.chairs !== 'round' ? 46 : 0,
        l = SIT[k.chairs]()
          .slice(0, GUESTS)
          .map(([x, y, d, bx, by]) => [x, y + push, push ? 'u' : d, bx, by + push]);
      sc.sky = o.sky;
      sc.min = o.min;
      N.stage(sc, put, se, {
        swept: 1,
        glove: 1,
        garland: k.flowers,
        bunting: 1,
        bulbs: k.lights !== 'jars',
        lit: o.night,
        tint: k.lights === 'colour' ? TINT : null
      });
      l.forEach(([x, y, d, bx, by], i) => {
        if (k.chairs !== 'bales') N.chair(put, i, x, y, d);
        else if (bx !== undefined)
          for (const q of [-13, 13]) put(spr('bale', Aw.bits.bale), CX + bx + q, by + 5, by - 1, 24);
      });
      /* a jar on every step of the way, and along the front of the bandstand */
      if (k.lights === 'jars') {
        sc.jars = [];
        for (let i = 0; i < 6; i++) for (const s of [-1, 1]) sc.jars.push([CX + s * (40 + i), 156 + i * 30, i]);
        for (const x of [-92, -62, 62, 92]) sc.jars.push([CX + x, 108, 7 + x]);
        for (const j of sc.jars) {
          const it = { c: spr('jar-1', () => B.jar(-1)), x: j[0] - 6, y: j[1] - 18, z: j[1] < TOP ? 118 : j[1], sh: 0 };
          j.it = it;
          sc.items.push(it);
        }
      }
      /* people who got up to dance have left their chairs */
      sc.places = o.night
        ? [...pair, ...l.slice(0, GUESTS - 4).map(([x, y, d], i) => [x, y, d, 'sit', undefined, guest(i)])]
        : l.map(([x, y, d], i) => [x, y, d, 'sit', undefined, guest(i)]);
      if (o.night) for (const i of [2, 3, 4, 5]) sc.places[i] = [...sc.places[i], guest(GUESTS - 6 + i)];
      sc.live = (x, cx, cy, t) => {
        for (const [i, j] of (sc.jars || []).entries()) {
          const f = o.night ? floor(t * 5 + i * 1.7) % 2 : -1;
          j.it.c = spr('jar' + f, () => B.jar(f));
        }
        if (!W.lit) return;
        /* everybody's green, and then everybody's pink */
        const f = floor(t / 1.6);
        for (const [i, b] of W.lit.entries()) {
          if (k.lights === 'colour') b.tint = THROWN[(f + i) % THROWN.length];
          else b.k = b.k0 * (0.92 + 0.08 * sin(t * 7 + i * 2));
        }
      };
    });
  const lights = () => {
    if (!now.night) return (W.lit = null);
    const k = now.pick.lights;
    W.lit =
      k === 'jars'
        ? W.scene.jars.map(([x, y]) => ({ x, y: y - 10, r: 46, k: 0.62, k0: 0.62, tint: CANDLE }))
        : k === 'colour'
          ? [
              [CX - 120, 190],
              [CX, 170],
              [CX + 120, 190],
              [CX - 60, 240],
              [CX + 60, 240]
            ].map(([x, y]) => ({ x, y, r: 104, k: 0.8, k0: 0.8, tint: THROWN[0] }))
          : [
              [CX - 130, 180],
              [CX, 176],
              [CX + 130, 180]
            ].map(([x, y]) => ({ x, y, r: 130, k: 0.75, k0: 0.75, tint: BULB }));
  };
  /* a sunflower, a rose, or whatever was in the hedge, behind one ear */
  const ear = k =>
    spr('ear' + k, () =>
      thing(11, 11, p => {
        const c = { sun: ['#ffd400', '#6b3a1e'], rose: ['#e0506a', '#ffd2de'], hedge: ['#ffffff', '#ffd400'] }[k];
        p.oval(5, 5, 3.4, 3.4, c[0]);
        p.oval(5, 5, 1.3, 1.3, c[1]);
      })
    );
  const couple = (a, b) => {
    a.over = [ear(now.pick.flowers), 8, 9];
    a.held = spr('bou' + now.pick.flowers, () => B.bouquet(now.pick.flowers));
    return [a, b];
  };
  /* everybody in their places. night: the lights are on, and there's dancing */
  const setUp = night => {
    const g = G(),
      dark = 1215 - (W.solar(1000) - 1000);
    now.night = night;
    now.min = night ? max(g.min, dark) : g.min;
    N.set(now);
    N.enter('wed', { here: 1 });
    lights();
    N.cast([...N.behind, ...(night ? [] : [[BOOK, CX, 1, 'page']])]);
    for (const [k, x, y] of [
      ['keith', 452, 138],
      ['brenda', 482, 143]
    ])
      if (S.metOn(g, k)) N.add(k[0], D.PEOPLE[k], x, y, 'l').umb = now.sky === 'rain' && k === 'keith' ? 9 : 0;
    const at = i => W.npcs.find(n => n.name === 'a' + i && n.where === 'wed');
    return night
      ? couple(at(0), at(1))
      : couple(N.add('j', JOSIE, CX - 10, 368, 'u'), N.add('m', AMIR, CX + 10, 370, 'u'));
  };
  const walk = (n, l) =>
    Promise.race([
      new Promise(f => {
        n.sp = 46 * (UI.quick || 1);
        n.path = l;
        n.then = f;
      }),
      wait(9000)
    ]);
  P.wedding = async () => {
    const g = G(),
      run = M.run,
      live = () => run === M.run,
      w = g.bs.wed;
    await M.quiet();
    if (!live() || !w || !['here', 'set'].includes(w.st) || w.on > g.day) return;
    /* you didn't get round to it. Somebody did */
    const late = w.st === 'here';
    if (late) S.wedSet(g, { flowers: 'rose', chairs: 'rows', lights: 'colour' }, 'brenda');
    const by = w.by === 'brenda',
      t = k => D.WED.set[k].l.find(x => x.id === w.pick[k]).t;
    M.cut = 1;
    A.play('bell');
    await M.fade(1);
    if (!live()) return;
    UI.closeAll();
    UI.hidehud = 1;
    M.waiting = null;
    now = { k: 'wed', n: GUESTS, sky: S.weather(g).k, pick: w.pick, tent: 0, act: '' };
    now.sky = now.sky === 'hot' ? 'sun' : now.sky;
    M.mood = 'soft';
    const [j, a] = setUp(0);
    await M.fade(0);
    await wait(600);
    await UI.tell([...(by && late ? [D.WED.brenda] : []), D.WED.start, ...(now.sky === 'rain' ? [D.WED.wet] : [])]);
    if (!live()) return;
    M.mood = 'band';
    const there = Promise.all(
      [j, a].map((n, i) =>
        walk(n, [
          [CX + (i ? 10 : -10), TOP + 6],
          [CX + (i ? 17 : -17), FEET[0] + 1]
        ])
      )
    );
    await UI.tell(D.WED.band);
    await there;
    if (!live()) return;
    j.dir = 'r';
    a.dir = 'l';
    for (const n of [j, a]) n.path = null;
    M.mood = 'soft';
    await wait(700);
    await UI.tell([t('flowers'), t('chairs')]);
    if (!live()) return;
    await wait(500);
    await UI.tell([D.WED.vows, D.WED.ask]);
    if (!live()) return;
    W.confetti(CX, 60, 90);
    j.act = a.act = 'wave';
    j.dir = a.dir = 'd';
    N.cheer(1);
    M.mood = 'band';
    await wait(900);
    await UI.tell(D.WED.done);
    await wait(400);
    if (!live()) return;
    /* and then it's dark, and somebody's found the music */
    await M.fade(1);
    if (!live()) return;
    N.leave();
    N.set(now);
    setUp(1);
    M.mood = 'soft';
    await M.fade(0);
    await wait(800);
    await UI.tell([t('lights'), ...(S.metOn(g, 'keith') ? [D.WED.keith] : [])]);
    if (!live()) return;
    await UI.talk('josie', D.WED.bye);
    if (!live()) return;
    S.wedDone(g);
    M.save();
    await N.back();
  };

  /* ---------- the picnic for everybody you've found ----------
     They bring the photos, and leave the rabbits at home. It's all in the orchard, with a washing line between two of the trees */
  const LINE = [440, 616, 112];
  Aw.meet = () =>
    Aw.make('meet', 0, N.orchard, (sc, put, se) => {
      const o = now;
      sc.sky = o.sky;
      sc.min = o.min;
      N.stage(sc, put, se, { swept: 1, glove: 1, bunting: 1 });
      const y = 124;
      N.shadow(put, 112, y - 2, 158);
      put(
        spr('teas', () => B.food('picnic', 80)),
        112,
        y,
        y - 2
      );
      /* the line, and as many of the photos as there's room for */
      const [x0, x1, y0] = LINE,
        n = min(8, o.who.length);
      for (const x of [x0, x1])
        put(
          spr('post', () =>
            thing(7, 62, p => {
              p.rect(2, 2, 3, 58, '#a86a38');
              p.rect(2, 2, 1, 58, '#c98d5a');
              p.rect(1, 6, 5, 2, '#6b3a1e');
            })
          ),
          x,
          y0 + 30,
          y0 + 30
        );
      const w = x1 - x0,
        sag = x => 5 * 4 * (x / w) * (1 - x / w);
      sc.items.push({
        c: spr('line', () => {
          const p = new LL.Px(w, 12);
          for (let x = 0; x < w; x++) p.set(x, 1 + sag(x), '#f4ead2');
          return p;
        }),
        x: x0,
        y: y0 - 24,
        z: y0 + 30.1,
        sh: 0
      });
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n) * w;
        sc.items.push({
          c: spr('ph' + (i % 9), () => B.photo(i)),
          x: round(x0 + x - 9),
          y: round(y0 - 24 + sag(x)),
          z: y0 + 30.2,
          sh: 0
        });
      }
      o.full = [
        [CX - 124, 90, 248, 62],
        [20, 96, 190, 50],
        [x0 - 14, 96, w + 40, 52]
      ];
      /* rugs for some of them, and the rest are stood about with a cup of tea */
      const rug = N.seat.rug(min(18, max(6, round(o.n * 0.5))), (c, x, y, z, h) => y < 330 && put(c, x, y, z, h));
      for (const [x, y] of rug) o.full.push([x - 24, y - 16, 48, 34]);
      sc.places = [...N.seat.mill(max(4, o.n - rug.length)), ...rug];
    });
  P.reunion = async () => {
    const g = G(),
      run = M.run,
      live = () => run === M.run,
      m = g.bs.meet,
      R = D.REUNION;
    await M.quiet();
    if (!live() || !m || m.on !== g.day) return;
    const who = S.meetWho(g);
    M.cut = 1;
    A.play('bell');
    await M.fade(1);
    if (!live()) return;
    UI.closeAll();
    UI.hidehud = 1;
    M.waiting = null;
    let sky = S.weather(g).k;
    if (sky === 'hot') sky = 'sun';
    /* two from each family, more or less */
    const fams = who.flatMap(x => [x.fam]);
    now = {
      k: 'meet',
      n: min(34, max(10, who.length * 2)),
      who,
      sky,
      min: max(840, g.min),
      tent: 0,
      act: '',
      fams,
      kids: 0.3
    };
    M.mood = 'band';
    N.set(now);
    N.enter('meet', { here: 1 });
    N.cast(N.VILLAGE);
    for (const [k, x, y] of [
      ['brenda', 128, 111],
      ['maureen', 84, 111]
    ])
      if (S.metOn(g, k)) N.add(k[0], D.PEOPLE[k], x, y);
    if (S.metOn(g, 'keith')) N.add('k', D.PEOPLE.keith, 424, 142, 'r');
    W.scene.min = now.min;
    await M.fade(0);
    await wait(900);
    await UI.tell(sky === 'rain' ? [R.wet, R.start[1]] : R.start);
    if (!live()) return;
    await photos(g, who);
    if (!live()) return;
    N.cheer(0.6);
    await wait(500);
    await UI.tell(R.end);
    if (!live()) return;
    S.meetDone(g);
    M.save();
    await N.back();
  };
  /* the photos, eight at a time. Tap one, and whoever brought it tells you about it */
  const photos = (g, who) => {
    const R = D.REUNION;
    let at = 0,
      on = -1;
    const h = UI.open({
      title: WORDS.band.thePhotos,
      icon: 'photo',
      veil: 'clear low',
      w: 54,
      close: false,
      html: '',
      foot: '',
      on: {
        see(v) {
          on = +v;
          A.play('page');
          draw();
        },
        more() {
          at = at + 8 >= who.length ? 0 : at + 8;
          on = -1;
          draw();
        },
        on: () => h.close()
      }
    });
    const draw = () => {
      const l = who.slice(at, at + 8),
        x = who[on];
      h.set({
        keep: 1,
        html: `<div class="gap"><p class="meetsay">${x ? `<b>${D.FAMILIES[x.fam][0]}:</b> ${S.say(S.meetNews(g, on), x.r)}` : R.line}</p><div class="meetpics">${l
          .map(
            (q, i) =>
              `<button class="polaroid ${on === at + i ? 'on' : ''}" data-a="see" data-v="${at + i}">${UI.bunny(q.r, ['front', 'loaf', 'side'][(at + i) % 3], 0.8)}<span>${q.two ? `${q.r.name}, ${q.two.name}` : q.r.name}</span></button>`
          )
          .join('')}</div></div>`,
        foot: (who.length > 8 ? btn('more', WORDS.band.morePhotos, '', 'soft') : '') + btn('on', WORDS.band.seenThem)
      });
    };
    draw();
    return h.wait;
  };

  /* ---------- what's in the orchard until then, and what turns up in the day ---------- */
  Object.assign(LL.YOUNEWS, {
    wedon: () => {
      const w = G().bs.wed;
      UI.toast(WORDS.band.wedIsOn(S.dayName(w.on), S.dayName(w.box)), { pic: 'rings', cls: 'good', ms: 5200 });
    },
    wedbox: () => {
      W.refresh();
      UI.toast(WORDS.band.boxesHere, { pic: 'box', sound: 'knock', cls: 'good', ms: 5200 });
    },
    wedsoon: () => {
      if (G().bs.wed && G().bs.wed.on <= G().day) UI.toast(WORDS.band.wedSoon, { pic: 'rings', ms: 5200 });
    },
    wedding: () => P.wedding(),
    meet: () => P.reunion()
  });
  /* the game was shut halfway through. It starts again from the beginning */
  const settle = M.settle;
  M.settle = () => {
    settle();
    const g = G(),
      b = g.bs || {},
      again = (k, on) => on && !g.q.some(e => e.k === k) && g.q.push({ t: g.min, k });
    again('wedding', b.wed && ['here', 'set'].includes(b.wed.st) && b.wed.on <= g.day && g.min >= S.WEDAT);
    again('meet', b.meet && b.meet.on === g.day && g.min >= 840);
  };
  LL.Wed = { at: () => now, set: o => (now = o), up: setUp, photos, josie: JOSIE, amir: AMIR };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
