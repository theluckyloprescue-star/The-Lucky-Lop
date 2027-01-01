/* The Lucky Lop: the last day of the story, once you've sat down in the yard. The gate goes, and everybody comes in with something to sit on. Who comes and what
   they say is worked out in js/lastday.js, and the words are in words/lastday.js. P.finale in run.js plays it, just before the hill with everybody's names on */
(LL => {
  const M = LL.Main,
    W = LL.World,
    A = LL.Audio,
    P = LL.Panels,
    UI = LL.UI,
    B = LL.BandArt,
    T = LL.lampArt,
    S = globalThis.Sim,
    D = globalThis.LD,
    { Px, thing, WOOD, INK } = LL,
    { round, max, min } = Math,
    G = () => M.g,
    spr = (k, f) => W.spr('ld:' + k, f),
    wait = ms => UI.wait(ms / (UI.quick || 1));

  /* ---------- what there is to sit on ----------
     The chairs are the village's, from bandart.js. These are the ones that aren't chairs */
  const flip = p => new Px(p.w, p.h).blit(p, 0, 0, 1);
  /* one of the small ones he used to sell, with its door on the wrong way */
  const hutch = () =>
    thing(38, 25, p => {
      p.rect(2, 2, 34, 4, '#4b9150');
      p.rect(2, 2, 34, 1, '#6db06a');
      p.rect(2, 5, 34, 1, '#2f5f3c');
      p.rect(3, 6, 32, 15, WOOD[3]);
      p.rect(3, 6, 32, 1, WOOD[2]);
      p.rect(6, 9, 17, 10, '#2c1d16');
      for (let x = 6; x < 23; x += 3) p.rect(x, 9, 1, 10, '#8c93a5');
      for (let y = 9; y < 19; y += 3) p.rect(6, y, 17, 1, '#8c93a5');
      p.rect(25, 9, 8, 10, WOOD[2]);
      p.rect(27, 13, 2, 3, '#ffd98a');
      p.rect(5, 21, 3, 3, WOOD[1]);
      p.rect(30, 21, 3, 3, WOOD[1]);
    });
  const pail = () =>
    thing(22, 17, p => {
      for (let y = 0; y < 13; y++) p.rect(4 - round(y * 0.16), 2 + y, 14 + round(y * 0.32), 1, '#8f9fae');
      p.rect(4, 2, 4, 12, '#b9c7d2');
      p.rect(15, 3, 3, 12, '#6b7c8c');
      p.rect(4, 2, 14, 2, '#c9d4dd');
      p.rect(2, 13, 18, 2, '#6b7c8c');
    });
  /* for milking, or for sitting on with nothing to milk */
  const stool = c => () =>
    thing(24, 17, p => {
      p.rect(3, 2, 18, 3, c[1]);
      p.rect(3, 2, 18, 1, c[2]);
      p.rect(3, 5, 18, 1, c[0]);
      for (const [x, d] of [
        [6, -1],
        [17, 1]
      ])
        p.line(x, 6, x + d * 2, 15, c[0], 1);
      p.rect(11, 6, 2, 9, c[0]);
    });
  const OAK = [WOOD[1], WOOD[3], WOOD[4]],
    SHOP = ['#a93325', '#d6574a', '#ff9d86'];
  const pad = () =>
    thing(28, 11, p => {
      p.oval(14, 5.5, 12, 4, '#6a4d86');
      p.oval(14, 4.6, 10, 2.8, '#9574b4');
      p.rect(13, 4, 2, 1, '#d9c6ea');
    });
  /* a rug, rolled up */
  const roll = () =>
    thing(34, 13, p => {
      for (let x = 2; x < 31; x++) p.rect(x, 2, 1, 9, x % 8 < 4 ? '#43855a' : '#fff6df');
      p.rect(2, 2, 29, 2, '#8ccb5d', 0.5);
      p.rect(2, 9, 29, 2, '#2c5a3c', 0.4);
      p.oval(29.5, 6.5, 2.5, 4.5, '#8ccb5d');
      p.oval(29.5, 6.5, 1, 2, '#43855a');
    });
  /* somebody's asleep */
  const zed = () => {
    const p = new Px(16, 16);
    LL.text(p, 'z', 1, 7, '#fff6df');
    LL.text(p, 'z', 8, 0, '#fff6df');
    return p.outline(INK);
  };
  /* a bale on its end, which is how you see one when it's being carried up a path */
  const onEnd = () =>
    thing(30, 44, p => {
      p.rect(2, 2, 26, 40, '#d5a946');
      p.rect(2, 2, 7, 40, '#f0cf73');
      for (let i = 0; i < 60; i++)
        p.rect(3 + LL.rnd(i, 1, 9) * 22, 3 + LL.rnd(i, 2, 9) * 37, 1, 3, i % 3 ? '#b9862e' : '#ffe9a0');
      for (const y of [13, 30]) p.rect(2, y, 26, 1, '#8a5a30');
    });

  /* ---------- where everybody ends up ----------
     [x, y, which way they face, what they've got, which side of the yard they come round]. You and the cushion are in the middle of the front, and they're all
     sat round you */
  const AT = {
      keith: [350, 350, 'r', 'pail', 'l'],
      brenda: [378, 328, 'r', 'plum', 'l'],
      pemberton: [370, 298, 'r', 'fold0', 'l'],
      maureen: [424, 294, 'd', 'red', 'c'],
      farmer: [456, 286, 'd', 'stool', 'c'],
      vet: [488, 288, 'd', 'blue', 'c'],
      sam: [520, 306, 'l', 'pad', 'c'],
      ash: [548, 282, 'l', 'navy', 'c'],
      tess: [586, 290, 'l', 'crate', 'c'],
      femi: [640, 268, 'l', 'rug', 'c'],
      dave: [618, 356, 'l', 'hutch', 'r']
    },
    GUEST = {
      paul: [
        [548, 338, 'd', '', 'r'],
        [572, 338, 'd', '', 'r']
      ],
      manager: [[440, 252, 'd', 'shop', 'c']],
      pair: [
        [474, 252, 'd', 'cream', 'c'],
        [502, 254, 'd', 'green', 'c']
      ],
      hallam: [[530, 250, 'd', '', 'c']]
    },
    WILLIE = [398, 366, 'r'],
    /* c: what it looks like. x, y: where it goes, from whoever's on it. up: how far off the ground they are, sat on the top of it. flat: it's on the grass.
       held: what it looks like in somebody's arms, if that's not the same */
    SEAT = {
      pail: { c: pail, x: -4, y: 3, up: 8 },
      fold0: { c: () => T.chair(0) },
      plum: { c: () => B.chair(6, 'r'), y: 6 },
      navy: { c: () => flip(B.chair(1, 'r')), y: 6 },
      red: { c: () => B.chair(3, 'u') },
      blue: { c: () => B.chair(1, 'u') },
      cream: { c: () => B.chair(4, 'u') },
      green: { c: () => B.chair(2, 'u') },
      stool: { c: stool(OAK), y: 3, up: 5 },
      shop: { c: stool(SHOP), y: 3, up: 5 },
      pad: { c: pad, y: 3 },
      crate: { c: () => LL.T.crate(), x: 2, y: 3, up: 11 },
      rug: { c: () => B.rug(2), x: 6, y: 9, flat: 1, held: roll },
      hutch: { c: hutch, y: 2, up: 14 },
      bale: { c: () => LL.Away.bits.bale(), y: 2, up: 14 }
    },
    YOU = [449, 349],
    /* she's moved over */
    IVY = [482, 342];

  P.lastDay = async () => {
    const g = G(),
      run = M.run,
      L = D.LASTDAY,
      all = S.lastDay(g),
      hud = UI.hidehud,
      me = {},
      sc = W.scene,
      pl = W.player,
      ivy = W.ivy;
    /* everything it borrows, and how it's put back */
    let away = null;
    const tidy = () => {
      me.stop = 1;
      if (away) away();
      delete sc.sky;
      W.focus = null;
      W.ivyBusy = 0;
      UI.hidehud = hud;
      pl.act = '';
    };
    W.npcs = [];
    W.extra = W.extra.filter(e => e.scene !== 'yard');
    UI.hidehud = 1;
    UI.hud(1);
    /* it can rain some other day */
    if (['rain', 'snow'].includes(S.weather(g).k)) sc.sky = 'cloud';
    W.ivyOut = W.ivyBusy = 1;
    [ivy.x, ivy.y] = IVY;
    ivy.pose = 'loaf';
    ivy.hops = [];

    const put = (k, c, x, y, z, up = 0) => W.extra.push({ k: 'ld' + k, scene: 'yard', c, x, y, z, up });
    /* somebody puts down what they've brought, and sits on it */
    const sit = (n, id, k) => {
      const q = SEAT[k],
        { x, y } = n;
      put(id, spr(k, q.c), x + (q.x || 0), y + (q.y || 0), q.flat ? 6 : y - (q.up || 0) - 0.3);
      n.y -= (q.up || 0) - (n.dir === 'd' && !q.up ? 1 : 0);
      n.act = 'sit';
      A.play('drop', 0.35);
    };
    let n0 = 0;
    /* somebody comes in, with whatever they're going to sit on in their arms */
    const come = (id, look, [x, y, dir, seat, by], then) => {
      const i = n0++,
        n = W.person('ld_' + id, look, max(-8, W.cam.x - 26) - (i % 9) * 26, 228 + (i % 4) * 4);
      n.ghost = 1;
      n.dir = 'r';
      n.sp = seat ? 196 : 122;
      if (seat) n.carry = SEAT[seat].held ? spr(seat + 'held', SEAT[seat].held) : spr(seat, SEAT[seat].c);
      n.path = [
        ...{
          l: [
            [424, 233],
            [424, y - 6]
          ],
          c: [[x, 233]],
          r: [
            [516, 233],
            [516, y + 8],
            [x, y + 8]
          ]
        }[by],
        [x, y]
      ];
      n.then = () => {
        n.dir = dir;
        n.carry = null;
        if (seat) sit(n, id, seat);
        else if (id.startsWith('paul')) n.act = 'sit';
        if (then) then(n);
      };
      return n;
    };
    const special = {
      /* the chair's for whoever looks after the cat, and that's the cat */
      pemberton(n) {
        n.act = '';
        n.x -= 24;
        put(
          'cat',
          spr('cat', () => ({ canvas: () => LL.Eve.kit.cat(0) })),
          AT.pemberton[0],
          AT.pemberton[1] - 13,
          AT.pemberton[1] + 0.2
        );
      },
      femi(n) {
        for (const [i, [d, dx, dy]] of [
          ['gravy', -30, 8],
          ['susan', 30, -6],
          ['duke', 36, 9],
          ['duke', 62, 0]
        ].entries())
          put(
            'dog' + i,
            spr('dog' + d, () => ({ canvas: () => LL.Eve.kit.dog(d, 0) })),
            n.x + dx,
            n.y + dy,
            n.y + dy
          );
      }
    };

    /* ---------- what happens, a line at a time ---------- */
    const steps = [],
      say = (t, go) => steps.push({ t, go }),
      them = (l, go) => l.forEach((t, i) => say(t, i ? 0 : go));
    say(L.gate, () => A.play('latch', 0.7));
    say(['brenda', L.first], () => come('brenda', D.PEOPLE.brenda, AT.brenda));
    say(L.all, () => {
      A.play('latch', 0.5);
      all.folk
        .filter(k => k !== 'brenda')
        .forEach(k => {
          come(k, D.PEOPLE[k], AT[k], n => {
            if (special[k]) special[k](n);
            if (k !== all.asleep) return;
            n.nap = 1;
            put('zed', spr('zed', zed), n.x + (n.dir === 'l' ? -12 : 14), n.y - 34, n.y + 1);
          });
        });
    });
    const seats = Object.keys(L.seats).filter(k => all.folk.includes(k));
    if (seats.length) say(seats.map(k => L.seats[k]).join(' '));
    for (const k of all.guests)
      them(L.guests[k], () => {
        A.play('latch', 0.5);
        const l = {
          paul: [D.PEOPLE.paul, { n: '', skin: 'b', hair: 'brown', top: 'yellow', style: 'pony', kid: 1 }],
          manager: [D.PEOPLE.manager],
          pair: [D.PEOPLE.josie, D.PEOPLE.josie && D.PEOPLE.josie.with],
          hallam: [D.PEOPLE.hallam]
        }[k];
        l.forEach((who, i) =>
          come(k + i, who, GUEST[k][i], n => {
            if (k === 'paul' && !i) {
              n.carry = null;
              put(
                'carrier',
                spr('carrier', () => LL.T.carrier()),
                n.x - 22,
                n.y + 8,
                n.y + 6
              );
            }
          })
        );
        if (k === 'paul') W.npc('ld_paul0').carry = spr('carrier', () => LL.T.carrier());
      });
    if (all.asleep) say(L.asleep.replace('{n}', S.nm(all.asleep)));
    for (const [k, l] of all.say) them(l.map(t => (Array.isArray(t) ? t : [k, t])));
    if (all.willie === 'bale')
      them(L.willie.bale, () => {
        A.play('latch', 0.7);
        /* he's behind the sign to start with */
        const n = W.person('ld_willie', D.PEOPLE.willie, 372, 233);
        n.ghost = 1;
        n.sp = 104;
        n.dir = 'r';
        n.carry = spr('end', onEnd);
        n.path = [
          [424, 236],
          [404, 280],
          [402, 344],
          [WILLIE[0], WILLIE[1]]
        ];
        n.then = () => {
          n.dir = 'r';
          n.carry = null;
          sit(n, 'willie', 'bale');
          A.play('hay', 0.7);
          W.puff(WILLIE[0], WILLIE[1], 5);
        };
      });
    else if (all.willie) them(L.willie.chair);
    say(L.quiet);
    them(all.last.map(t => (Array.isArray(t) ? t : ['brenda', t])));

    /* ---------- the camera ----------
       The bottom of the screen's behind the words, and it's a lot more of a phone than of a tablet. When somebody's on their way in it looks up the yard a bit */
    const { h } = W.view,
      low = 374 - h * (UI.short ? 0.655 : 0.81) + 24 + h / 2,
      high = min(low, 154 + 24 + h / 2);
    let to = low,
      before = performance.now();
    W.focus = { x: 480, y: low };
    const tick = now => {
      if (me.stop || run !== M.run || !W.focus) return;
      const dt = min(0.05, (now - before) / 1000),
        far = to - W.focus.y;
      before = now;
      W.focus.y = W.calm
        ? low
        : W.focus.y + Math.sign(far) * min(Math.abs(far), dt * min(90, 12 + Math.abs(far) * 2.4));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    away = UI.skip(() => {
      me.skip = 1;
      if (UI.talking) UI.talking.end(-1);
    });
    const live = () => run === M.run && !me.skip;
    /* there's room for two */
    [pl.x, pl.y] = YOU;
    pl.act = 'sit';
    pl.dir = 'd';
    if (all.willie === 'chair') put('empty', spr('red', SEAT.red.c), WILLIE[0], WILLIE[1], WILLIE[1]);
    await wait(700);
    if (live())
      await UI.talk(
        0,
        steps.map(s => s.t),
        null,
        {
          on(i) {
            to = steps[i].go ? high : low;
            if (steps[i].go) steps[i].go();
          }
        }
      );
    if (live()) await wait(1400);
    if (run !== M.run) return tidy();
    away();
    await M.fade(1);
    tidy();
    if (run !== M.run) return;
    W.npcs = [];
    W.extra = [];
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
