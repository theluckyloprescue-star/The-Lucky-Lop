/* The Lucky Lop: the rescue closes, and you're there for it. Ms Hallam comes with a van. She tells you what she thinks of you, and then everybody's carried out,
   one pen at a time, and Ivy last. Then they've gone, and you're on your own in the yard for a while before the page that says so.
   Every way a rescue can close comes through here: somebody ill and no vet (either while you're up, or after you've gone to bed), too much owed, nobody trusting
   you, and rabbits who weren't looked after. In Gentle she's every bit as cross, and she only takes whoever's ill.
     LL.Closed.play(o)    all of it, in the early morning. o is g.over, or what S.hallam gave back in Gentle. It's dark when it finishes. Comes back with 0 if
                          you've gone off to another rescue in the middle of it
     LL.Closed.visit()    all of it, starting at eleven o'clock when she's in the yard already, and the page afterwards
   While it's going on M.only is set, and main.js asks that what you can do, instead of the yard. What she says is in words/closed.js.
   Nothing's saved while a rescue's closing, so putting the game down in the middle takes you back to the last time it was */
(LL => {
  const { Px, thing, INK } = LL,
    W = LL.World,
    M = LL.Main,
    UI = LL.UI,
    A = LL.Audio,
    L = LL.Lens,
    D = globalThis.LD,
    S = globalThis.Sim,
    C = (LL.Closed = {}),
    { min, max, round, floor, hypot, abs, ceil } = Math;

  /* ---------- the van. It's backed in, so it can drive straight out. load: who's on the shelves, each with what they're doing with their face. shut: 0 to 1 ---------- */
  const [VW, VH] = [172, 90],
    AT = [92, 262],
    /* where they bring them to, and where she gets in and out */
    LOAD = [118, 274],
    CAB = [16, 270],
    WHITE = ['#8f96a8', '#b9bfcc', '#dcdfe6', '#f1f2f4', '#ffffff'],
    BLUE = ['#1f2b4d', '#2d3d69', '#40548a'],
    /* the way in: five along, two high */
    [IX, IY, IW, IH] = [48, 18, 116, 46],
    /* which shelf's next. The one in the middle at the bottom is kept until last */
    SHELF = [0, 4, 1, 3, 2, 5, 9, 6, 8, 7],
    spot = i => [IX + 1 + (i % 5) * 23, IY + 2 + floor(i / 5) * 23];
  const crate = (p, x, y, l, e) => {
    p.rect(x, y + 3, 22, 17, INK);
    p.rect(x + 1, y + 4, 20, 15, '#4a90bd');
    p.rect(x + 1, y + 4, 20, 2, '#79b9dc');
    p.rect(x + 1, y + 17, 20, 2, '#2f6a94');
    p.rect(x + 8, y + 1, 6, 2, '#2f6a94');
    p.rect(x + 2, y + 6, 18, 11, '#1b1420');
    const q = new Px(18, 11),
      two = l.length > 1;
    l.forEach((r, i) => {
      const b = LL.rabbit(r.coat, 'front', two ? 0.44 : 0.56, e[i] || {}),
        /* far enough up to see a face, whatever the ears are doing */
        up = r.coat === 'ivy' ? 12 : r.coat.ear === 'lop' ? 8 : 6;
      q.blit(b, round(9 - b.w / 2 + (two ? (i ? 4 : -4) : 0)), two ? 2 - up : -up);
    });
    p.blit(q, x + 2, y + 6);
    p.rect(x + 2, y + 16, 18, 1, '#d5a946');
  };
  const van = (load, shut) =>
    thing(VW, VH, p => {
      /* the box */
      p.rect(44, 6, 124, 68, WHITE[3]);
      p.rect(45, 4, 122, 3, WHITE[4]);
      p.rect(44, 66, 124, 8, WHITE[1]);
      p.rect(166, 8, 2, 64, WHITE[1]);
      p.rect(44, 7, 1, 66, WHITE[2]);
      /* the cab */
      for (let j = 0; j < 30; j++) p.rect(round(24 - j * 0.42), 14 + j, 21 + round(j * 0.42), 1, WHITE[3]);
      p.rect(24, 13, 20, 2, WHITE[4]);
      p.rect(4, 44, 40, 30, WHITE[3]);
      p.rect(4, 44, 9, 2, WHITE[4]);
      p.rect(4, 66, 40, 8, WHITE[1]);
      for (let j = 0; j < 22; j++)
        p.rect(round(26 - j * 0.42), 18 + j, 13 + round(j * 0.42), 1, j < 3 ? '#9cc3dc' : '#33506e');
      for (let j = 0; j < 14; j++) p.rect(round(33 - j * 0.42), 22 + j, 3, 1, '#4d7090');
      p.rect(41, 16, 1, 56, WHITE[1]);
      p.rect(34, 48, 5, 2, '#66718a');
      p.rect(3, 50, 3, 6, '#ffe58a');
      p.rect(2, 68, 12, 5, '#47506a');
      /* a stripe, and who it belongs to */
      p.rect(4, 58, 40, 4, BLUE[1]);
      p.rect(44, 67, 124, 3, BLUE[1]);
      const t = WORDS.closed.county + ' ' + WORDS.closed.rescueScheme;
      LL.text(p, t, 106 - round(LL.width(t) / 2), 9, BLUE[0]);
      p.rect(166, 50, 2, 8, '#c4453a');
      p.rect(160, 72, 9, 3, '#47506a');
      /* inside */
      p.rect(IX - 1, IY - 1, IW + 2, IH + 2, WHITE[0]);
      p.rect(IX, IY, IW, IH, '#2a2733');
      p.rect(IX, IY, IW, 4, '#1b1420');
      for (const y of [IY + 22, IY + 45]) p.rect(IX, y, IW, 1, '#8b90a0');
      for (let i = 1; i < 5; i++) p.rect(IX + i * 23, IY, 1, IH, '#3a3646');
      for (const { l, e, at } of load) crate(p, ...spot(at), l, e || []);
      /* the shutter, coming down over them */
      const h = round(IH * shut);
      if (h) {
        for (let j = 0; j < h; j++) {
          const k = (h - 1 - j) % 6;
          p.rect(IX, IY + j, IW, 1, k === 0 ? WHITE[0] : k === 5 ? WHITE[4] : WHITE[2]);
        }
        p.rect(IX, IY + h - 2, IW, 2, '#66718a');
        p.rect(IX + 52, IY + h - 5, 12, 2, '#47506a');
      }
      for (const x of [27, 138]) {
        p.oval(x, 77, 10.5, 10.5, INK);
        p.oval(x, 77, 8.6, 8.6, '#33303c');
        p.oval(x, 77, 4.4, 4.4, '#b9bdc6');
        p.oval(x, 77, 1.6, 1.6, '#66718a');
      }
    });
  const vanPic = (C.pic = (load, shut) =>
    W.spr('cvan' + shut.toFixed(2) + JSON.stringify(load.map(q => [q.at, q.l.map(r => r.coat), q.e])), () =>
      van(load, shut)
    ));
  const shade = () =>
    W.spr('cvanshade', () => {
      const p = new Px(VW + 8, 16);
      p.oval(VW / 2 + 4, 8, VW / 2 + 2, 7, '#17131d', 0.34);
      return p;
    });
  /* what she's got in her arms: her own coat, with two ears and a nose sticking out of it */
  const bundle = r =>
    W.spr('cbundle' + JSON.stringify(r.coat), () => {
      const p = new Px(30, 34),
        b = LL.rabbit(r.coat, 'front', 0.62, { eyes: 'half' });
      p.blit(b, 15 - (b.w >> 1), 0);
      p.soft(
        [
          [15, 25, 10.5, 7.5, 0],
          [9, 22, 6, 5, 0.4],
          [21, 22, 6, 5, -0.4]
        ],
        ['#141c33', '#1f2b4d', '#2d3d69', '#40548a', '#5a70a6'],
        { k: 3, depth: 5 }
      );
      p.line(10, 19, 15, 24, '#141c33');
      p.line(20, 19, 15, 24, '#141c33');
      return p.outline('#17131d');
    });
  const folder = () =>
    W.spr('cfolder', () =>
      thing(17, 13, p => {
        p.rect(1, 2, 15, 10, '#8c281d');
        p.rect(1, 2, 15, 1, '#c2452f');
        p.rect(3, 1, 11, 2, '#fff6df');
        p.rect(4, 6, 9, 3, '#fff6df');
      })
    );
  /* the people who've come with her. They don't say anything, and they've got no names */
  const look = (sex, skin, hair, style, legs) => ({
    n: '',
    me: { sex, skin, hair, style, glasses: 0, on: { top: 'wax:navy', legs, feet: 'boots:black', head: '', neck: '' } }
  });
  const TEAM = [
    look('m', 'c', 'black', 'short', 'cords:brown'),
    look('f', 'a', 'brown', 'bun', 'jeans:navy'),
    look('m', 'e', 'black', 'short', 'jeans:navy'),
    look('f', 'b', 'grey', 'short', 'cords:brown')
  ];

  /* ---------- the words, made true ---------- */
  const say1 = (l, f) =>
      l
        .map(t => (typeof t === 'string' ? t : (Object.entries(t).find(([k]) => f.is[k]) || [])[1]))
        .filter(Boolean)
        .map(t =>
          S.say(
            t.replace(/\{(long|Long|times|owe|cash)\}/g, (_, k) => f[k]),
            f.r
          )
        ),
    span = n => (n === 1 ? 'a day' : n < 10 ? UI.low(D.NUM[n]) + ' days' : n + ' days');
  const facts = (g, o) => {
    const k = o.n ? 'ill' : o.k,
      n = max(1, k === 'ill' ? o.days : g.debt || 1),
      long = span(n);
    return {
      k,
      r: o.n ? { name: o.n, sex: o.sex } : null,
      long,
      Long: long[0].toUpperCase() + long.slice(1),
      times: WORDS.poorly.times[o.told] || '',
      owe: UI.gbp(abs(round(g.cash))),
      cash: UI.gbp(max(0, round(g.cash))),
      is: {
        ill: k === 'ill',
        told: k !== 'ill',
        again: !!o.second,
        letter: k === 'ill' && !o.second,
        rich: g.cash >= 60,
        poor: g.cash < 60,
        missed: g.stats.missed > 0
      }
    };
  };

  /* ---------- keeping time ----------
     Everything here waits by the game's own clock, so it all stops while the menu's open or the phone's in somebody's pocket. When it's over, whatever's
     still waiting is let go by throwing STOP */
  const STOP = { stop: 1 };
  const scene = () => {
    const run = M.run,
      was = { hud: UI.hidehud, mood: M.mood, cut: M.cut, ending: M.ending },
      s = { load: [], shut: 1, grey: 0, spots: () => [], over: 0 },
      next = [],
      waits = [],
      jobs = [];
    let cap = null,
      off = null,
      capT = 0,
      capOn = 0,
      vanWas = '';
    const cam = { x: 0, y: 0 };
    s.ok = () => {
      if (s.over) throw STOP;
    };
    s.until = (f, ms) =>
      s.over
        ? Promise.reject(STOP)
        : new Promise((yes, no) => {
            waits.push({ t: ms / 1000, f, yes, no });
          });
    s.wait = ms => s.until(null, ms);
    /* from one number to another. how: 1 to slow down at the end, 2 to start slowly */
    s.slide = (a, b, ms, put, how) => {
      let t = 0;
      const f = dt => {
        t = min(1, t + (dt * 1000) / ms);
        const p = how === 1 ? 1 - (1 - t) ** 2.4 : how === 2 ? t ** 2.2 : t * t * (3 - 2 * t);
        put(a + (b - a) * p);
        if (t >= 1) jobs.splice(jobs.indexOf(f), 1);
      };
      jobs.push(f);
      return s.wait(ms + 20);
    };
    s.each = f => jobs.push(f);
    s.look = (x, y, ms = 900) => {
      const [a, b] = [W.focus ? W.focus.x : W.player.x, W.focus ? W.focus.y : W.player.y];
      cam.x = a;
      cam.y = b;
      W.focus = cam;
      return s.slide(0, 1, W.calm ? 1 : ms, p => {
        cam.x = a + (x - a) * p;
        cam.y = b + (y - b) * p;
      });
    };
    s.walk = async (n, x, y) => {
      s.ok();
      let there = 0;
      const far = hypot(n.x - x, n.y - y);
      W.walk(n, x, y, () => {
        there = 1;
      });
      await s.until(() => there, 2500 + (far / (n.sp * (n.carry ? 0.62 : 1))) * 1900);
      if (!there) {
        n.path = null;
        n.then = null;
        n.x = x;
        n.y = y;
      }
      n.move = 0;
    };
    s.person = (id, look, x, y, sp) => {
      const n = W.person(id, look, x, y);
      n.ghost = 1;
      n.sp = sp;
      return n;
    };
    /* who, and how long they'd been here. It goes by itself. Two at once wait for each other: everybody gets their name said */
    s.caption = (t, ms = 3400) => {
      if (capT > 0 && capOn < 1.7) return next.push([t, ms]);
      if (!cap) {
        cap = document.createElement('div');
        cap.id = 'named';
        cap.setAttribute('aria-live', 'polite');
        document.getElementById('game').append(cap);
      }
      cap.textContent = t;
      cap.classList.add('on');
      capT = ms / 1000;
      capOn = 0;
    };
    s.talk = async (lines, opts) => {
      s.ok();
      const el = document.getElementById('talk');
      const v = await UI.talk('hallam', lines, opts, {
        why: WORDS.poorly.scheme,
        mood: s.calm ? 'flat' : 'fury',
        on: i => {
          const loud = /!$/.test(lines[i]);
          el.classList.toggle('loud', loud);
          if (loud) W.quake = W.calm ? 0 : 1.6;
        }
      });
      el.classList.remove('loud');
      s.ok();
      return v;
    };
    s.redraw = () => {
      const k = JSON.stringify([s.load.map(q => [q.at, q.e]), s.shut.toFixed(2)]);
      if (k === vanWas || !s.van) return;
      vanWas = k;
      s.van.c = vanPic(s.load, s.shut);
    };
    const stop = why => {
      if (s.over) return;
      s.over = why;
      for (const w of waits.splice(0)) w.no(STOP);
      jobs.length = 0;
      if (UI.talking) UI.talking.end(-1);
      document.getElementById('talk').classList.remove('loud');
    };
    /* put everything back. It does no harm to ask twice */
    s.close = () => {
      stop('done');
      if (M.only !== s) return;
      M.only = null;
      if (cap) cap.remove();
      if (off) off();
      W.grey = W.black = 0;
      A.scene.lone = 0;
      if (run !== M.run) return;
      W.focus = null;
      L.close();
      UI.hidehud = was.hud;
      M.mood = was.mood;
      M.ending = was.ending;
      W.player.act = '';
    };
    s.skippable = () => {
      off = UI.skip(() => stop('skip'));
    };
    s.gone = () => run !== M.run;
    s.step = dt => {
      if (run !== M.run) return s.close();
      if (cap) cap.hidden = !!UI.stack.length;
      if (UI.stack.length || s.over) return;
      dt *= UI.quick || 1;
      W.grey = (W.grey || 0) + max(-dt * 0.5, min(dt * 0.12, s.grey - (W.grey || 0)));
      if (cap) {
        capOn += dt;
        if ((capT -= dt) < 0) cap.classList.remove('on');
        if (next.length && (capT <= 0 || capOn >= 1.7)) s.caption(...next.shift());
      }
      for (const f of [...jobs]) f(dt);
      for (const w of [...waits])
        if ((w.t -= dt) <= 0 || (w.f && w.f())) {
          waits.splice(waits.indexOf(w), 1);
          w.yes();
        }
      s.redraw();
    };
    M.only = s;
    M.ending = 1;
    M.cut = 1;
    M.mood = 'none';
    UI.hush();
    UI.hidehud = 1;
    UI.hud(1);
    W.grey = W.black = 0;
    return s;
  };

  /* ---------- who's in the yard ---------- */
  /* they come over if you're near, the way they always do, and the rest of the time they watch. Nobody's playing, and nobody's gone in out of the rain */
  const watching = b => {
    const q = W.boxOf(b.pen),
      p = W.player,
      at = x => max(q.x0, min(q.x1, x));
    b.hidden = 0;
    b.into();
    const near = hypot(p.x - (q.x0 + q.x1) / 2, p.y - q.y1) < 96;
    if (near && abs(b.y - q.y1) > 6) return b.go(at(p.x + (b.r.pair && b.r.id > b.r.pair ? 12 : -6)), q.y1, 0);
    const n = Math.random();
    b.pose = near ? (n < 0.75 ? 'front' : 'stand') : n < 0.45 ? 'loaf' : n < 0.8 ? 'front' : 'side';
    b.t = 2.5 + Math.random() * 3;
  };
  const settle = b => {
    b.brain = watching;
    b.box = b.you = null;
    b.hidden = b.gone = 0;
    b.hops = [];
    b.then = null;
    b.z = b.bk = b.rot = 0;
    b.into();
    b.pose = 'front';
    b.t = 1 + Math.random() * 2;
  };
  /* everybody who has to go, a carrier at a time: two friends go together */
  const crates = (g, list) => {
    const o = [];
    for (const p of g.pens) {
      if (p.id === 'ivy') continue;
      const l = list.filter(r => r.pen === p.id);
      for (let i = 0; i < l.length; i += 2) o.push({ pen: p.id, l: l.slice(i, i + 2) });
    }
    return o;
  };
  const stand = pen => (pen === 'Q' ? [W.PLACE.door[0], W.PLACE.door[1] + 8] : W.penAt(pen).at),
    named = (g, l) =>
      l
        .map(r => {
          const n = max(1, r.here ?? g.day - (r.in || r.day || g.day));
          return WORDS.closed.whoAndHowLong(r.name, n === 1 ? WORDS.closed.one : WORDS.closed.days(n));
        })
        .join('. ') + '.';

  /* how far the colour's gone by the time she's finished shouting */
  const DULL = 0.34;
  /* ---------- the parts of it ---------- */
  /* a white van backs in at the gate, and stops where you'd have to go round it. here: it's come already */
  const arrive = async (s, here) => {
    s.van = { k: 'cvan', scene: 'yard', c: vanPic([], 1), x: here ? AT[0] : -VW / 2 - 4, y: AT[1] };
    const dark = { k: 'cvan', scene: 'yard', c: shade(), x: s.van.x, y: AT[1] + 5, z: AT[1] - 1 };
    W.extra.push(dark, s.van);
    s.each(() => {
      dark.x = s.van.x;
    });
    s.grey = 0.14;
    if (here) return;
    A.play('van');
    await s.wait(700);
    const slow = s.slide(
      s.van.x,
      AT[0],
      2700,
      x => {
        s.van.x = round(x);
        s.van.up = W.calm ? 0 : floor(x / 9) % 2;
      },
      1
    );
    await slow;
    s.van.up = 0;
    /* you can't walk through it either */
    await s.wait(700);
  };
  const solid = () => W.scene.solids && W.scene.solids.push([AT[0] - VW / 2 + 2, AT[1] - 22, VW - 4, 22]);
  const shutter = (s, to, ms) => {
    A.play('shutter');
    return s.slide(
      s.shut,
      to,
      ms,
      v => {
        s.shut = v;
      },
      to ? 2 : 0
    );
  };
  /* she looks in at some of the pens on the way. Nobody says anything */
  const lookIn = async (s, n, pens) => {
    for (const p of pens) {
      await s.walk(n, ...stand(p));
      n.dir = 'u';
      await s.wait(500);
      n.carry = null;
      n.act = 'tend';
      await s.wait(1100);
      n.act = '';
      n.carry = folder();
      A.play('page');
      await s.wait(450);
    }
  };
  /* close enough to shout at */
  const facing = async (s, n) => {
    const p = W.player,
      l = n.x <= p.x;
    p.path = null;
    p.act = '';
    p.dir = l ? 'l' : 'r';
    n.dir = l ? 'r' : 'l';
    if (UI.stack.length) await s.wait(1);
    const h = W.view.h,
      z = W.calm ? 1 : L.crisp(1.6);
    L.open();
    /* the two of them up at the top, over what's being said */
    L.to({ x: (n.x + p.x) / 2, y: p.y - 30 + (0.17 * h) / z, z, dim: 0.55 }, 1000);
    await s.wait(1000);
  };
  const back = async s => {
    const v = W.view,
      p = W.player;
    L.to({ x: p.x, y: max(v.h / 2 - (W.scene.head || 0), p.y - 24), z: 1, dim: 0 }, 900);
    await s.wait(920);
    s.ok();
    W.focus = null;
    L.close();
  };
  const ask = async (s, q, f) => {
    const lines = say1(q.say, f);
    if (!q.ask) return s.talk(lines);
    const v = await s.talk(
      lines,
      q.ask.map(a => [say1([a.you], f)[0]])
    );
    await s.wait(300);
    await s.talk(say1((q.ask[v] || q.ask[0]).them, f));
  };
  /* she can't stand still */
  const pace = async (s, n) => {
    const x = n.x,
      to = x + (n.dir === 'r' ? -26 : 26);
    await s.wait(250);
    await s.walk(n, to, n.y);
    n.dir = 'u';
    await s.wait(900);
    await s.walk(n, x, n.y);
    n.dir = W.player.x > n.x ? 'r' : 'l';
    await s.wait(150);
  };
  const row = async (s, n, f) => {
    await facing(s, n);
    n.carry = null;
    A.play('slam');
    W.quake = W.calm ? 0 : 4;
    await s.wait(900);
    const [one, two] = D.CLOSED[f.k];
    s.grey = 0.22;
    await ask(s, one, f);
    await pace(s, n);
    s.grey = DULL;
    await ask(s, two, f);
    await pace(s, n);
  };
  /* take the friends in one carrier out to the van. n: who's carrying them */
  const fetch = async (s, g, n, q, how = {}) => {
    const [x, y] = stand(q.pen);
    await s.walk(n, x + (how.dx || 0), y);
    /* nobody's taken away in the middle of a goodbye */
    await s.until(() => s.hold !== q.pen, 7000);
    q.going = 1;
    n.dir = 'u';
    if (q.pen === 'Q') {
      A.play('door');
      n.where = 'office';
      await s.wait(2400);
      A.play('door');
      n.where = 'yard';
      n.dir = 'd';
    } else {
      A.play('latch');
      n.act = 'tend';
      for (const r of q.l) {
        const b = W.buns[r.id];
        if (b && !b.hops.length) {
          b.pose = 'front';
          b.t = 3;
        }
      }
      await s.wait(1500);
      n.act = '';
    }
    for (const r of q.l) if (W.buns[r.id]) W.buns[r.id].gone = 1;
    n.carry = how.coat ? bundle(q.l[0]) : LL.Held.peep(q.l, [{}, {}]);
    A.play('care');
    s.caption(named(g, q.l));
    /* nobody left to say anything to, so you watch */
    if (s.pens.every(z => z.going) && !s.last) {
      s.last = 1;
      M.cut = 1;
      UI.hidehud = 1;
      W.player.path = null;
      W.focus = n;
    }
    await s.wait(600);
    await s.walk(n, LOAD[0] + (how.at || 0), LOAD[1]);
    n.dir = 'u';
    await s.wait(300);
    s.put(q.l);
    n.carry = null;
    A.play('drop');
    await s.wait(400);
  };
  /* everybody, a few at once, with you free to go where you like. first: she carries this one herself */
  const taking = async (s, g, n, list, first) => {
    const all = crates(g, list),
      team = s.team,
      total = max(1, all.length);
    let done = 0;
    s.put = l => {
      s.load.push({ l: l.map(r => ({ coat: r.coat })), at: SHELF[min(s.load.length, 8)], e: [] });
      done++;
      s.grey = max(s.grey, DULL + (0.72 - DULL) * min(1, done / total));
    };
    const queue = all.filter(q => !first || !q.l.includes(first));
    if (first) {
      const q = all.find(q => q.l.includes(first)),
        mate = q.l.filter(r => r !== first);
      if (mate.length) queue.unshift({ pen: q.pen, l: mate });
      queue.unshift((s.first = { pen: q.pen, l: [first] }));
    }
    s.pens = queue.slice();
    /* the one thing you can do */
    s.spots = () =>
      s.pens
        .filter((q, i) => !q.going && !q.bye && s.pens.findIndex(z => z.pen === q.pen && !z.going) === i)
        .map(q => ({
          id: 'bye' + q.pen,
          at: stand(q.pen),
          box: q.pen === 'Q' ? [454, 98, 52, 60] : W.penAt(q.pen).box,
          top: q.pen === 'Q' ? [480, 92] : W.penAt(q.pen).top,
          r: 26,
          far: 20,
          label: WORDS.closed.sayGoodbye,
          icon: 'heart0',
          do: () => goodbye(s, q.pen)
        }));
    M.cut = 0;
    UI.hidehud = 0;
    M.mood = 'last';
    const hers = async () => {
      if (first) {
        /* she's standing right there, but she does wait */
        await s.until(() => s.first.bye, 6500);
        n.sp = 104;
        await fetch(s, g, n, s.first, { coat: 1, dx: -10, at: -30 });
      }
      n.sp = 92;
      await s.walk(n, LOAD[0] + 58, LOAD[1] - 8);
      n.dir = 'r';
      n.carry = folder();
    };
    const left = queue.filter(q => q !== s.first),
      theirs = async (h, i) => {
        await s.wait(500 + i * 1500);
        let q;
        while ((q = left.shift())) {
          h.sp = q.pen === 'N' ? 170 : 112;
          await fetch(s, g, h, q, { at: i * 20 - 14, dx: i % 2 ? 8 : -6 });
        }
        /* that's them done. There's another car out on the road */
        off(h).catch(() => {});
      },
      off = async h => {
        await s.wait(900);
        await s.walk(h, 40, 276);
        h.path = [[-16, 276]];
        await s.wait(1600);
        W.gone(h.name);
      };
    await Promise.all([hers(), ...team.map(theirs)]);
  };
  const goodbye = async (s, pen) => {
    const p = W.player,
      l = s.pens.filter(q => q.pen === pen && !q.going),
      buns = l.flatMap(q => q.l.map(r => W.buns[r.id])).filter(Boolean);
    for (const q of l) q.bye = 1;
    s.hold = pen;
    M.cut = 1;
    p.path = null;
    p.dir = 'u';
    p.act = 'tend';
    p.actT = 99;
    buns.forEach((b, i) => {
      const q = W.boxOf(pen);
      b.go(max(q.x0, min(q.x1, p.x + (i ? 11 : -5))), q.y1, 0, () => {
        b.pose = 'front';
        b.t = 4;
      });
    });
    try {
      await s.wait(1500);
      if (buns[0]) {
        W.hearts(p.x, p.y - 44, 1);
        A.play('purr');
      }
      await s.wait(1700);
    } catch (e) {
      /* it's over */
    }
    s.hold = null;
    p.act = '';
    p.actT = 0;
    if (!s.over && !s.last) M.cut = 0;
  };

  /* ---------- and Ivy ----------
     The words "say goodbye" are the only ones there are */
  const ivys = async (s, n) => {
    const v = W.ivy,
      p = W.player,
      /* close enough to see her face */
      near = () => {
        if (L.on) return;
        L.open();
        L.to(
          { x: abs(v.x - p.x) < 80 ? (v.x + p.x) / 2 : v.x, y: v.y - 12, z: W.calm ? 1 : L.crisp(2), dim: 0.6 },
          1400
        );
      };
    /* she's come to find you. She does when it's quiet */
    s.spots = () =>
      s.kissed
        ? []
        : [
            {
              id: 'bye0',
              at: [v.x, v.y + 6],
              top: [v.x, v.y - 34],
              r: 40,
              label: WORDS.closed.sayGoodbye,
              icon: 'heart0',
              do: () => bye()
            }
          ];
    const bye = async () => {
      s.kissed = 1;
      M.cut = 1;
      p.path = null;
      p.dir = v.x < p.x ? 'l' : 'r';
      p.act = 'tend';
      p.actT = 99;
      v.hops = [];
      v.then = null;
      v.z = 0;
      v.flip = v.x < p.x ? 0 : 1;
      v.pose = 'front';
      v.t = 99;
      try {
        near();
        await s.wait(1500);
        v.pose = 'happy';
        A.play('purr');
        W.hearts(v.x, v.y - 26, 1);
        await s.wait(2600);
      } catch (e) {
        /* it's over */
      }
      s.done = 1;
    };
    M.cut = 0;
    UI.hidehud = 0;
    await s.until(() => s.done, 26000);
    /* if you couldn't, she waits a bit longer than she said she would, and then she does it anyway */
    if (s.kissed) await s.until(() => s.done, 6000);
    M.cut = 1;
    UI.hidehud = 1;
    p.path = null;
    v.hops = [];
    v.then = null;
    v.z = 0;
    v.t = 99;
    v.pose = 'front';
    near();
    await s.wait(700);
    /* round the back of her, and not in front of you */
    const side = v.x < 34 ? 1 : v.x < p.x ? -1 : 1;
    n.sp = 60;
    await s.walk(n, v.x + side * 6, v.y + 17);
    await s.walk(n, v.x + side * 20, v.y + 2);
    n.dir = side < 0 ? 'r' : 'l';
    n.carry = null;
    n.act = 'tend';
    await s.wait(1700);
    n.act = '';
    W.ivyRide = 1;
    n.carry = LL.Held.peep([{ coat: 'ivy' }], [{}]);
    A.play('care');
    p.act = '';
    p.actT = 0;
    s.grey = 0.86;
    await s.wait(1900);
    await back(s);
    /* all the way back to the van, with everybody watching her go, which is you */
    n.sp = max(66, min(150, hypot(n.x - LOAD[0], n.y - LOAD[1]) / 7.5 / 0.62));
    W.focus = n;
    const face = () => {
      if (abs(n.x - p.x) > 12) p.dir = n.x < p.x ? 'l' : 'r';
    };
    s.each(face);
    let t = 0;
    s.each(dt => {
      t += dt;
      const f = floor(t * 8) % 29;
      if (n.carry)
        n.carry = LL.Held.peep(
          [{ coat: 'ivy' }],
          [f === 11 || f === 12 ? { eyes: 'shut' } : f === 21 || f === 23 ? { twitch: 1 } : {}]
        );
    });
    await s.walk(n, LOAD[0] - 6, LOAD[1]);
    n.dir = 'u';
    await s.wait(500);
    const q = { l: [{ coat: 'ivy' }], at: SHELF[9], e: [] };
    s.load.push(q);
    n.carry = null;
    A.play('drop');
    await s.wait(500);
    n.sp = 80;
    const [x, y] = spot(SHELF[9]),
      X = AT[0] - VW / 2 + x + 11,
      Y = AT[1] - VH + 2 + y + 11,
      away = s.walk(n, LOAD[0] + 66, LOAD[1] - 6);
    L.open();
    L.to({ x: X, y: Y, z: W.calm ? 1 : L.crisp(2.4), dim: 0.8 }, 1500);
    await away;
    n.dir = 'l';
    await s.wait(1200);
    q.e = [{ eyes: 'shut' }];
    await s.wait(160);
    q.e = [];
    await s.wait(700);
    q.e = [{ twitch: 1 }];
    await s.wait(140);
    q.e = [];
    await s.wait(1100);
    await shutter(s, 1, 1500);
    A.play('slam');
    W.quake = W.calm ? 0 : 5;
    await s.wait(1300);
  };
  /* she gets in, and it goes */
  const leave = async (s, n) => {
    if (L.on) {
      L.to({ x: 120, y: 224, z: 1, dim: 0 }, 1100);
      await s.wait(1100);
      W.focus = { x: 120, y: 248 };
      W.snap();
      L.close();
    } else await s.look(120, 248, 700);
    n.sp = 92;
    await s.walk(n, ...CAB);
    W.gone('hallam');
    A.play('slam', 0.5);
    await s.wait(900);
    A.play('vanoff');
    await s.wait(500);
    W.scene.solids = W.scene.solids && W.scene.solids.filter(q => q[0] !== AT[0] - VW / 2 + 2);
    await s.slide(
      s.van.x,
      -VW,
      2900,
      x => {
        s.van.x = round(x);
        s.van.up = W.calm ? 0 : floor(-x / 9) & 1;
      },
      2
    );
    W.extra = W.extra.filter(e => e.k !== 'cvan');
  };

  /* ---------- all of it ---------- */
  const begin = async (s, g, here) => {
    const P = W.player;
    if (here) {
      UI.toast(WORDS.poorly.sheIsHere, { pic: 'talk', now: 1 });
      A.play('bell');
    }
    await M.fade(1);
    s.ok();
    M.waiting = null;
    if (LL.Bench.on) await LL.Bench.shut();
    s.ok();
    M.barrowReset();
    Object.assign(P, { act: '', keep: '', actT: 0, done: null, carry: null, prop: null });
    M.working = 0;
    W.npcs = [];
    W.extra = [];
    W.things = [];
    W.ivyAway = W.ivyRide = W.ivyBusy = W.ivyIn = 0;
    if (!here) {
      /* it's hardly light */
      W.min = 426;
      await s.wait(500);
      s.caption(WORDS.closed.early(S.dayName(g.day)), 2500);
      await s.wait(3300);
    }
    W.go('yard', 480, here ? 250 : 188);
    /* she's on her cushion, whatever the weather's doing */
    W.ivyOut = 1;
    P.dir = 'd';
  };
  const act = async (s, o, how) => {
    const g = M.g,
      P = W.player,
      f = facts(g, o),
      gentle = !g.over;
    if (!gentle) {
      /* everybody who's out is in, and anybody still at the gate's in their pen */
      g.play = null;
      g.held = null;
    }
    await begin(s, g, how.here);
    /* who's going. In Gentle that's only whoever she came about, and if it's the morning after, they've left the rescue's books already */
    const list = gentle
      ? o.gone.map(q => S.rabbit(g, q.id) || { ...q, name: q.n, pen: q.pen || 'A', hearts: 1 })
      : g.rab.filter(r => r.pen && !S.away(r));
    for (const r of list)
      if (!W.buns[r.id] && r.pen !== 'N') {
        const b = (W.buns[r.id] = new W.Bun(r, 0.64)),
          q = W.boxOf(r.pen);
        b.pen = r.pen;
        b.x = (q.x0 + q.x1) / 2;
        b.y = (q.y0 + q.y1) / 2;
      }
    for (const k in W.buns) settle(W.buns[k]);
    const first = f.k === 'ill' ? list.find(r => r.id === o.id) : null;
    const v = W.ivy;
    v.brain = b => {
      b.pose = Math.random() < 0.6 ? 'loaf' : 'front';
      b.t = 3 + Math.random() * 3;
    };
    W.focus = how.here ? { x: 120, y: 250 } : { x: 480, y: 262 };
    W.snap();
    if (how.here) await arrive(s, 1);
    solid();
    M.fade(0);
    if (!how.here) {
      /* it's a nice morning, for about as long as it takes to notice */
      await s.wait(2800);
      A.play('van');
      await s.look(110, 250, 1500);
      await arrive(s);
    } else await s.wait(1200);
    const n = s.person('hallam', D.PEOPLE.hallam, ...CAB, 170);
    A.play('slam', 0.6);
    n.dir = 'r';
    n.carry = folder();
    await s.wait(600);
    /* there's one of them for every three pens or so */
    const lots = crates(g, list).length;
    s.team = [];
    const team = async () => {
      if (gentle) return shutter(s, 0, 900);
      await shutter(s, 0, 900);
      for (let i = 0; i < min(4, max(lots ? 1 : 0, ceil(lots / 2.5))); i++) {
        const h = s.person('team' + i, TEAM[i], LOAD[0] - 60, LOAD[1] + 2, 112);
        s.team.push(h);
        await s.walk(h, LOAD[0] - 20 + i * 26, LOAD[1] + (i % 2 ? 4 : 0));
        h.dir = 'r';
      }
    };
    /* she looks in at the pens first, if that's what she's come about, and she leaves whoever's ill until last */
    const pens = g.pens
        .map(p => p.id)
        .filter(id => !['ivy', 'Q', 'N'].includes(id) && list.concat(g.rab).some(r => r.pen === id)),
      others = pens.filter(id => !first || id !== first.pen).sort((a, b) => stand(a)[0] - stand(b)[0]);
    const ready = team();
    ready.catch(() => {});
    s.each(() => {
      if (s.follow) W.focus = s.follow;
    });
    s.follow = n;
    if (how.here || f.k === 'rabbits') await lookIn(s, n, others.slice(0, how.here ? 3 : 2));
    if (first) {
      await lookIn(s, n, [first.pen]);
      await s.wait(500);
      /* you've come over */
      const [x, y] = stand(first.pen);
      P.sp = 96;
      await s.walk(P, x + 34, y + 3);
    } else await s.walk(n, P.x - 36, P.y + 2);
    await ready;
    s.follow = null;
    W.focus = null;
    await row(s, n, f);
    if (gentle) return spared(s, g, n, f, list, first, how);
    await ask(s, D.CLOSED.shut, f);
    await s.wait(900);
    s.calm = 1;
    await s.talk(say1(D.CLOSED.bye, f));
    await back(s);
    await taking(s, g, n, list, first);
    /* there's nobody left in any of them */
    M.mood = 'none';
    s.spots = () => [];
    await s.wait(1600);
    M.cut = 1;
    UI.hidehud = 1;
    P.path = null;
    A.scene.lone = 1;
    n.carry = null;
    n.sp = 128;
    /* it's a long walk over to you */
    W.focus = n;
    const side = P.x < 200 ? 1 : -1;
    come(s, v, P.x - side * 28, P.y + 5);
    await s.walk(n, P.x + side * 36, P.y + 2);
    await facing(s, n);
    await s.wait(700);
    await s.talk(D.CLOSED.keys.slice(0, 1));
    A.play('latch');
    P.act = 'tend';
    await s.wait(900);
    P.act = '';
    await s.wait(700);
    await s.talk(D.CLOSED.keys.slice(1));
    await s.until(() => !s.coming, 9000);
    /* and she looks past you */
    P.dir = side > 0 ? 'l' : 'r';
    await s.wait(1700);
    await back(s);
    await ivys(s, n);
    await leave(s, n);
    await alone(s);
  };
  /* Ivy, on her way over to you. She goes round things */
  const come = (s, v, x, y) => {
    const q = W.route(W.scene, v.x, v.y, x, y) || [];
    if (!q.length || hypot(v.x - x, v.y - y) > 520) return;
    s.coming = 1;
    const next = i => () => {
      if (s.over) return;
      if (i >= q.length) {
        s.coming = 0;
        v.pose = 'front';
        v.flip = v.x < W.player.x ? 0 : 1;
        v.t = 99;
        return;
      }
      v.go(q[i][0], q[i][1], 0, next(i + 1));
      v.hd = 0.21;
      v.rest = 0.02;
    };
    v.brain = b => {
      b.pose = 'front';
      b.t = 5;
    };
    next(0)();
  };
  /* nobody comes, and there's nothing to press. The gate's open, and there's nowhere you'd want to go */
  const alone = async s => {
    s.grey = 0.95;
    await s.wait(1500);
    await s.look(W.player.x, W.player.y, 2400);
    W.focus = null;
    M.cut = 0;
    await s.wait(13500);
    M.cut = 1;
    W.player.path = null;
    await s.slide(0, 1, 4200, v => {
      W.black = v;
    });
    await s.wait(1500);
  };
  /* in Gentle she only takes whoever she came for */
  const spared = async (s, g, n, f, list, first, how) => {
    s.calm = 0;
    await s.talk(say1(D.CLOSED.spared, f));
    const more = list.filter(r => r !== first),
      mate = more.find(r => r.pen === first.pen || r.id === first.pair);
    if (more.length) {
      const who = UI.list(more.map(r => r.name));
      await s.talk([more.length === 1 && mate ? WORDS.closed.comingToo(who) : WORDS.closed.theseToo(who)]);
    }
    s.calm = 1;
    await s.talk(say1(D.CLOSED.byes, f));
    await back(s);
    s.team = more.length ? [s.person('team0', TEAM[0], LOAD[0] - 20, LOAD[1], 112)] : [];
    await taking(s, g, n, list, first);
    s.grey = 0.3;
    M.mood = 'none';
    s.spots = () => [];
    M.cut = 1;
    UI.hidehud = 1;
    W.player.path = null;
    n.carry = null;
    n.sp = 128;
    await s.walk(n, W.player.x + (W.player.x < 200 ? 36 : -36), W.player.y + 2);
    await facing(s, n);
    await s.talk(say1(D.CLOSED.after, f));
    await back(s);
    W.focus = { x: W.player.x, y: W.player.y };
    const go = s.look(120, 250, 1600);
    await s.walk(n, LOAD[0] + 66, LOAD[1] - 6);
    await go;
    await shutter(s, 1, 1300);
    A.play('slam');
    W.quake = W.calm ? 0 : 4;
    await s.wait(700);
    await leave(s, n);
    await s.wait(900);
    await s.look(W.player.x, W.player.y, 1600);
    await s.wait(how.here ? 900 : 2200);
  };

  /* Comes back with 1 when it's dark and there's the page to put up, or 0 if there's nobody here to see it any more */
  C.play = async (o, how = {}) => {
    const s = scene(),
      gentle = !M.g.over,
      SEEN = 'll.seen.' + (gentle ? 'taken' : 'closed');
    /* once you've sat through it, you needn't again */
    if (M.store.get(SEEN)) s.skippable();
    try {
      await act(s, o, how);
    } catch (e) {
      if (e !== STOP) console.error(e);
    }
    if (s.gone()) {
      s.close();
      return 0;
    }
    M.store.set(SEEN, '1');
    M.cut = 1;
    await M.fade(1);
    const gone = s.gone();
    s.close();
    if (gone) return 0;
    W.npcs = [];
    W.extra = [];
    W.ivyRide = W.ivyOut = 0;
    W.ivy = null;
    W.buns = {};
    return 1;
  };
  /* she's come at eleven, as she said she would, and somebody's still poorly */
  C.visit = async () => {
    const g = M.g,
      gentle = !!S.way(g).safe,
      /* in Gentle they don't leave the rescue till she's driven off with them. If the game's shut before that, she'll be back tonight */
      o = S.hallam(gentle ? JSON.parse(JSON.stringify(g)) : g);
    if (!(await C.play(o, { here: 1 }))) return;
    if (!gentle) {
      LL.Away.shut();
      LL.Away.sleep(1);
      M.fade(0);
      return LL.Panels.over('ill');
    }
    const took = S.hallam(g);
    W.go('yard', W.player.x, W.player.y);
    M.settle();
    M.cut = 1;
    await M.fade(0);
    M.cut = 0;
    M.save();
    await LL.Panels.taken(took);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
