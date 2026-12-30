/* The Lucky Lop: the night everybody comes round. The first Saturday from day 14, when you go to lock up, everybody you've met comes through the gate
   with a lantern and something to eat. It's your own yard, with your own rabbits in it. The rules are in js/fortnight.js, the words are D.LANTERN
   in words/fortnight.js, and the pictures are in lanternart.js. It takes the place of that night's evening */
(LL => {
  const M = LL.Main,
    W = LL.World,
    A = LL.Audio,
    P = LL.Panels,
    UI = LL.UI,
    S = globalThis.Sim,
    D = globalThis.LD,
    T = LL.lampArt,
    G = () => M.g,
    { round, floor, min, max, sin, hypot, abs } = Math;
  const spr = (k, f) => W.spr('lt_' + k, f),
    food = k => spr('f' + k, () => T.food(k)),
    lamp = k => spr('l' + k, () => T.lantern(k));

  /* ---------- where everybody ends up ----------
     x, y, and which way they're facing. The table's between the shed and Ivy's rug, and they all stand round it */
  const TABLE = [542, 286],
    AT = {
      brenda: [512, 252, 'd'],
      maureen: [566, 250, 'd'],
      keith: [424, 288, 'r'],
      pemberton: [506, 316, 'd'],
      dave: [608, 250, 'l'],
      sam: [612, 212, 'u'],
      farmer: [436, 327, 'r'],
      vet: [548, 340, 'd'],
      femi: [694, 282, 'l'],
      tess: [618, 292, 'l'],
      ash: [452, 254, 'r']
    },
    QUEUE = [
      [636, 246, 'l'],
      [660, 256, 'l'],
      [682, 242, 'l'],
      [652, 278, 'l']
    ],
    /* what they've got in their hands, and where it goes on the table: across from the middle, and which row. 0 is the front */
    BRINGS = {
      brenda: [
        ['pot1', -44, 1],
        ['pot2', -20, 1]
      ],
      maureen: [['cakes', -40, 0]],
      dave: [['pie', 4, 1]],
      farmer: [['dish', 28, 1]],
      femi: [['tub', 48, 1]],
      tess: [['rolls', -6, 0]],
      ash: [['rows', 28, 0]]
    },
    CRISPS = [-30, -8, 14, 36];
  /* the people from the stall, if they've ever been to it. Whoever the card's from is at home with their rabbit */
  const crowd = (g, home) =>
    S.regs(g).filter(k => !S.FOLK.includes(k) && S.reg(g, k).last && !(home && home.includes(D.REGS[k].n)));

  /* ---------- the lights across the yard ----------
     Strings from one lamp to the next, along the front of the shed, and along the front of every run that hasn't got one going past it.
     The last lamp's string carries on to the run after it, so they join up right the way across */
  const strings = (g, sc) => {
    const l = [],
      posts = sc.lamps.filter(([, y]) => y > 190 && y < 220).sort((a, b) => a[0] - b[0]);
    let from = [16, 186];
    for (const [x, y] of posts) {
      l.push(T.string(from[0], from[1], x, y + 1, min(20, (x - from[0]) * 0.09)));
      from = [x, y + 1];
    }
    const runs = [];
    for (const p of g.pens) {
      if (['ivy', 'Q', 'N'].includes(p.id)) continue;
      const [x, y, w, h] = W.penAt(p.id).box,
        base = y + h - 25;
      if (y > 230 || x > from[0] - 40) l.push({ ...T.string(x + 5, base, x + w - 5, base, 5, 13), z: base + 32 });
      if (y < 230 && x - from[0] > 60 && x - from[0] < 240) runs.push([x + 5, base]);
    }
    const [next] = runs.sort((a, b) => a[0] - b[0]);
    if (next) l.push(T.string(from[0], from[1], next[0], next[1], 6));
    l.push({ ...T.string(433, 90, 535, 90, 5, 12), z: 151 });
    /* everybody round the table's in front of it */
    for (const s of l) s.z = s.z || 236;
    return l;
  };

  /* ---------- the camera ----------
     look: what should be in the middle of the bit you can see. The bottom of the screen's behind the words, so it's a bit less than the whole of it */
  let to = null;
  const look = (x, bottom, below = 1) => {
    const { h } = W.view,
      box = document.getElementById('talk'),
      seen = below ? 1 - max(0.17, UI.short ? 0.4 : box.offsetHeight / innerHeight + 0.02) : 1;
    to = { x, y: bottom - h * seen + 24 + h / 2 };
    if (W.calm || !W.focus) {
      W.focus = { ...to };
      W.snap();
    }
  };

  /* a bit of a flicker, and no two of them at the same time */
  W.flick = n => (W.calm ? 1 : 0.95 + sin(W.t * 7 + n * 2.1) * 0.03 + sin(W.t * 17 + n) * 0.02);
  /* it doesn't rain on it. If it's been raining all day, it's just stopped */
  const weather = S.weather;
  let dry = 0;
  S.weather = (g, d) => {
    const w = weather(g, d);
    return dry && w.k === 'rain' ? { ...w, k: 'cloud' } : w;
  };

  P.lanterns = async () => {
    const g = G(),
      run = M.run,
      hud = UI.hidehud,
      mood = M.mood;
    await M.fade(1);
    if (run !== M.run) return;
    UI.closeAll();
    UI.hush();
    P.capOff();
    /* everything it borrows, and how it's put back. It has to go back however this ends */
    const me = {};
    let sc = null,
      was = null,
      away = null,
      shown = null;
    const tidy = () => {
      me.stop = 1;
      if (away) away();
      if (shown) shown.remove();
      if (sc) {
        sc.live = was;
        delete sc.min;
      }
      to = W.lit = W.focus = null;
      dry = W.ivyBusy = 0;
      M.mood = mood;
      UI.hidehud = hud;
    };
    W.npcs = [];
    W.extra = [];
    UI.hidehud = 1;
    UI.hud(1);
    M.mood = 'title';
    const pl = W.player;
    pl.act = pl.keep = '';
    pl.carry = null;
    pl.path = null;
    const wet = weather(g).k === 'rain';
    dry = 1;
    W.go('yard', 480, 180);
    pl.dir = 'd';
    sc = W.scene;
    was = sc.live;
    const ivy = W.ivy,
      home = !W.ivyAway && g.opening >= 9;
    /* however light it was when you went to lock up, it's properly dark by the time they get here */
    sc.min = 1262;
    W.ivyOut = home ? 1 : 0;
    W.ivyBusy = 1;
    if (home) {
      ivy.x = 470;
      ivy.y = 343;
      ivy.pose = 'loaf';
      ivy.flip = 0;
      ivy.hops = [];
    }
    const lit = (W.lit = []),
      wires = strings(g, sc),
      /* the ones behind the sign, or the stall, or anything else in front of the wire, can't be seen: only what they light up can */
      bulbs = wires
        .flatMap(s => s.bulbs.map(([x, y]) => [x, y, sc.items.some(it => it.z > s.z && solid(it, x, y))]))
        .sort((a, b) => a[0] - b[0]);
    wires.forEach((s, i) => {
      const c = spr(['wire', s.x, s.y, s.w, s.h].join(), () => s.p);
      W.extra.push({ k: 'wire' + i, scene: 'yard', c, x: s.x + s.w / 2, y: s.y + s.h - 2, z: s.z });
    });
    /* ---- the bulbs, on top of the dark ---- */
    let began = 0,
      heard = -1;
    const last = bulbs[bulbs.length - 1][0],
      /* how long till they've got as far as x. It's the same speed however wide the yard is */
      when = x => x * 4.2,
      bright = i => {
        if (!began) return 0;
        const q = (performance.now() - began - (W.calm ? 0 : when(bulbs[i][0]))) / (W.calm ? 700 : 170);
        return q <= 0 ? 0 : min(1, q) * (1 + max(0, 0.5 - q * 0.12));
      },
      halo = spr('halo', () => {
        const p = new LL.Px(19, 19);
        for (let y = 0; y < 19; y++)
          for (let x = 0; x < 19; x++) {
            const q = 1 - hypot(x - 9, y - 9) / 9.5;
            if (q > 0) p.set(x, y, '#ffcf82', round(q * q * 5) / 7);
          }
        return p;
      });
    sc.live = (x, cx, cy, t) => {
      if (was) was(x, cx, cy, t);
      if (!began) return;
      const near = W.npcs.filter(n => n.y > 236);
      bulbs.forEach(([X, Y, hid], i) => {
        const b = bright(i);
        if (!b || hid || near.some(n => abs(n.x - X) < 11 && Y > n.y - 44 && Y < n.y)) return;
        const c = spr('bulb' + (i % 3), () => T.bulb(T.BULBS[i % 3]));
        x.globalAlpha = min(1, b * 0.55);
        x.drawImage(halo, round(X - 9 - cx), round(Y - 8 - cy));
        x.globalAlpha = min(1, b);
        x.drawImage(c, round(X - 3 - cx), round(Y - 3 - cy));
        x.globalAlpha = 1;
      });
    };
    const glows = bulbs.map(([x, y]) => ({ x, y: y + 8, r: 34, k: 0 }));

    /* ---- somebody comes in ---- */
    const carts = [];
    const put = (k, x, y, z, c, snd) => {
      W.extra.push({ k, scene: 'yard', c, x, y, z });
      if (snd) A.play(snd, 0.6);
    };
    let table = 0;
    const lay = () => {
      if (table) return;
      table = 1;
      put(
        'ltable',
        TABLE[0],
        TABLE[1],
        TABLE[1],
        spr('table', () => T.table(120)),
        'hang'
      );
      W.puff(TABLE[0] - 40, TABLE[1], 4);
      W.puff(TABLE[0] + 40, TABLE[1], 4);
    };
    const down = (k, dx, row) => {
      lay();
      put('d' + k, TABLE[0] + dx, TABLE[1] - 21 - row * 6, TABLE[1] + 0.3 - row * 0.1, food(k), 'drop');
    };
    const walk = (id, who, k, [x, y, dir], then) => {
      const from = max(-8, floor(W.cam.x) - 26),
        n = W.person('lt_' + id, who, from, 229 + (W.npcs.length % 3) * 4);
      n.ghost = 1;
      n.sp = 112;
      n.dir = 'r';
      n.lamp = { c: lamp(k), tint: T.TINT[k], n: W.npcs.length };
      /* round the end of the table, not through it */
      const low = y > TABLE[1] && x > 470 && x < 612;
      n.path = [[low ? 474 : x, 233], ...(low ? [[474, y]] : []), [x, y]];
      n.then = () => {
        n.dir = dir;
        if (then) then(n);
      };
      A.play('latch', 0.5);
      return n;
    };
    const come = {
      farmer(n) {
        /* he puts it down where it'll do some good */
        n.lamp = null;
        put('oddl', 455, 331, 331, lamp('farmer'), 'drop');
        lit.push({ x: 455, y: 324, r: 70, k: 0.7 });
      },
      vet(n) {
        n.act = 'sit';
        n.carry = null;
        put('flask', 568, 326, 341, food('flask'));
      },
      pemberton(n) {
        n.carry = null;
        W.extra = W.extra.filter(e => e.k !== 'shut');
        put(
          'chair',
          n.x,
          n.y,
          n.y - 0.3,
          spr('chair', () => T.chair(0)),
          'drop'
        );
        put('notcat', n.x + 24, n.y + 2, n.y + 2, LL.Eve.kit.cat(0));
        n.y += 1;
        n.act = 'sit';
      },
      sam(n) {
        n.carry = food('herbs');
      }
    };
    const arrive = k => {
      const has = BRINGS[k],
        n = walk(k, D.PEOPLE[k], k, AT[k], n => {
          if (has) {
            n.carry = null;
            has.forEach(b => down(...b));
          }
          if (come[k]) come[k](n);
        });
      if (has) n.carry = food(has[0][0]);
      if (k === 'vet') n.carry = food('flask');
      if (k === 'sam') n.carry = food('herbs');
      if (k === 'pemberton') {
        /* the chair's under one arm, and the cat's got the other */
        n.carry = LL.Eve.kit.cat(0);
        const e = { k: 'shut', scene: 'yard', c: spr('shut', () => T.chair(1)), x: n.x, y: n.y, z: 0 };
        W.extra.push(e);
        carts.push(() => {
          e.x = n.x - 9;
          e.y = n.y - 5;
          e.z = n.y - 0.2;
        });
      }
      if (k === 'keith') {
        /* his arms are out in front of him, and what's in them is the barrow */
        n.carry = spr('nothing', () => new LL.Px(1, 1));
        const c = spr('barrow', () => T.barrow()),
          e = { k: 'kbar', scene: 'yard', c, x: n.x + 26, y: n.y + 1, z: n.y + 0.3 },
          b = { x: 0, y: 0, r: 60, k: 0.62 };
        n.lamp = null;
        W.extra.push(e);
        lit.push(b);
        carts.push(() => {
          e.x = n.x + 26;
          e.y = n.y + 1;
          e.z = n.y + 0.3;
          b.x = e.x;
          b.y = e.y - 24;
        });
      }
      if (k === 'femi')
        [
          ['gravy', -34, 6],
          ['susan', -62, -3],
          ['duke', -92, 5],
          ['duke', -122, -2]
        ].forEach(([d, dx, dy], i) => {
          /* where each of them stops, and they all stop */
          const end = [
              [656, 291],
              [668, 310],
              [720, 309],
              [746, 291]
            ][i],
            e = { k: 'dog' + i, scene: 'yard', c: LL.Eve.kit.dog(d, 0), x: n.x + dx, y: n.y + dy, z: 0 };
          W.extra.push(e);
          let last = 0;
          carts.push((dt, t) => {
            /* at Femi's heels till they're there, and then each to their own spot */
            const [X, Y] = n.path ? [min(n.x + dx, end[0]), n.y + dy] : end,
              far = hypot(X - e.x, Y - e.y),
              go = min(far, dt * 170);
            if (far > 0.5) {
              e.x += ((X - e.x) / far) * go;
              e.y += ((Y - e.y) / far) * go;
              last = floor(t * 8 + i) % 2;
            } else last = 0;
            e.c =
              i > 1 && far <= 0.5
                ? spr('dogl' + d, () => ({ canvas: () => flip(LL.Eve.kit.dog(d, 0)) }))
                : LL.Eve.kit.dog(d, last);
            e.z = e.y;
          });
        });
      return n;
    };

    /* ---- the card, on top of everything ---- */
    const card = r => {
      const c = UI.copy(T.card(r.coat, r.id || 0).canvas(), UI.short ? 1 : 2),
        q = document.createElement('div');
      q.id = 'lcard';
      q.append(c);
      document.getElementById('game').append(q);
      A.play('photo');
      return q;
    };

    /* ---- what's said ---- */
    const L = D.LANTERN,
      who = S.lampWho(g),
      first = g.gone.find(r => r.coat && D.FAMILIES[r.fam]),
      some = crowd(g, first && D.FAMILIES[first.fam][0]).slice(0, 4),
      steps = [{ t: wet ? L.wet : L.first, go: () => {} }];
    let latest = null;
    for (const k of who) steps.push({ t: L.come[k], go: () => (latest = arrive(k)) });
    if (some.length)
      steps.push({
        t: L.queue,
        go() {
          some.forEach((k, i) => {
            const n = walk('q' + i, D.PEOPLE[k], 'j' + i, QUEUE[i], n => {
              n.carry = null;
              down('c' + i, CRISPS[i], 2);
            });
            n.x -= i * 26;
            n.carry = food('c' + i);
          });
          latest = null;
        }
      });
    if (first)
      steps.push({
        t: L.photo.replace('{fam}', UI.low(D.FAMILIES[first.fam][0])).replace('{n}', first.name),
        go: () => (shown = card(first))
      });
    steps.push({
      t: who.includes('keith') ? L.speech : L.quiet,
      go() {
        const n = W.npc('lt_keith');
        if (!n) return;
        n.act = 'wave';
        setTimeout(() => {
          n.act = '';
          n.carry = food('plate');
        }, 1500);
      }
    });

    /* ---- the camera, and everything that moves with somebody ---- */
    let before = performance.now(),
      follow = null;
    const tick = now => {
      if (me.stop || run !== M.run) return;
      const dt = min(0.05, (now - before) / 1000),
        t = now / 1000;
      before = now;
      for (const f of carts) f(dt, t);
      /* once they're in the middle of it all, it's everybody you're looking at */
      if (follow && to) to.x = max(W.view.w / 2, min(540, follow.x + 40));
      if (to && W.focus && !W.calm) {
        const f = W.focus,
          far = hypot(to.x - f.x, to.y - f.y),
          go = min(far, dt * min(330, 20 + far * 2.2));
        if (far > 0.5) {
          f.x += ((to.x - f.x) / far) * go;
          f.y += ((to.y - f.y) / far) * go;
        }
      }
      if (began) {
        let top = -1;
        glows.forEach((b, i) => {
          const q = bright(i);
          b.k = q * 0.36;
          if (q) top = i;
        });
        if (top >= 0) {
          const x = bulbs[top][0],
            /* one note for every few of them, going up */
            n = floor(x / 72);
          if (n > heard && n < 13 && !W.calm) A.play('lit', 1, (heard = n));
          /* the camera goes with them, as far as the last of your friends */
          if (!W.calm && to && x < 800) to.x = max(W.view.w / 2, min(640, x));
          /* you watch it go by */
          pl.dir = x < 440 ? 'l' : x > 520 ? 'r' : 'd';
        }
      }
      requestAnimationFrame(tick);
    };

    let skip = null;
    const over = new Promise(done => (skip = done));
    away = UI.skip(() => {
      me.skip = 1;
      if (UI.talking) UI.talking.end(-1);
      skip();
    });
    const wait = ms => Promise.race([UI.wait(ms), over]),
      live = () => run === M.run && !me.skip;

    look(480, 290);
    requestAnimationFrame(tick);
    await M.fade(0);
    if (live()) await wait(500);
    if (live())
      await UI.talk(
        0,
        steps.map(s => s.t),
        null,
        {
          on(i) {
            if (shown) shown = void shown.remove();
            steps[i].go();
            if (i === 0) {
              /* you hear it before you see anybody */
              A.play('creak', 0.7);
              look(W.view.w / 2, 320);
            } else {
              follow = i === 1 ? latest : null;
              look(i === 1 ? W.view.w / 2 : 540, 338);
            }
          }
        }
      );
    follow = null;
    if (shown) shown = void shown.remove();
    /* let whoever's still coming get here */
    for (let i = 0; i < 40 && live() && W.npcs.some(n => n.path); i++) await wait(100);
    if (live()) {
      /* a breath, and then all of it. Any little messages can wait till the morning */
      UI.hush();
      look(W.view.w / 2, 350, 0);
      /* and nothing playing, so all you can hear is the lights */
      M.mood = 'none';
      await wait(W.calm ? 200 : 1100);
    }
    if (live()) {
      lit.push(...glows);
      began = performance.now();
      await wait(W.calm ? 900 : when(min(last, 800)) + 900);
    }
    if (live()) {
      A.play('alight');
      M.mood = 'title';
      pl.dir = 'd';
      look(530, 338);
      await wait(W.calm ? 200 : 900);
    }
    if (live()) await UI.tell(L.last);
    if (live()) await wait(700);
    /* they've gone off and opened a different rescue */
    if (run !== M.run) return tidy();
    away();
    await M.fade(1);
    tidy();
    if (run !== M.run) return;
    W.npcs = [];
    W.extra = [];
    S.lampDone(g);
  };
  /* is there anything of this picture at that spot in the yard */
  const solid = (it, x, y) => {
    const X = round(x - it.x),
      Y = round(y - it.y);
    if (X < 0 || Y < 0 || X >= it.c.width || Y >= it.c.height) return false;
    const c = document.createElement('canvas'),
      q = c.getContext('2d');
    c.width = c.height = 1;
    q.drawImage(it.c, -X, -Y);
    return q.getImageData(0, 0, 1, 1).data[3] > 100;
  };
  const flip = c => {
    const q = document.createElement('canvas'),
      x = q.getContext('2d');
    q.width = c.width;
    q.height = c.height;
    x.translate(c.width, 0);
    x.scale(-1, 1);
    x.drawImage(c, 0, 0);
    return q;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
