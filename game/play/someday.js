/* The Lucky Lop: how it could look one day. A look round a finished rescue before the story starts, with everything built.
   Three things in it glow, and each one you tap says a line about how you get there. It's the real yard with every upgrade in it, so it always matches the game.
   The words are D.SOMEDAY in words/callers.js. Ivy isn't in it, because nobody has met her yet */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    D = globalThis.LD,
    S = globalThis.Sim;
  const P = W.player;

  /* everything there is to buy, all of the land, and somebody in every run */
  const finished = () => {
    const d = S.newGame({ seed: 11 });
    /* past the point where the runs go up, and before the point where Ivy looks out of the window */
    d.opening = 4;
    d.ch = 5;
    d.won = 1;
    d.land = { meadow: 1, field: 1, orchard: 1 };
    for (const k in D.SHOP) d.own[k] = D.SHOP[k].max || 1;
    d.beats.gopen = d.beats.bunting = d.beats.keith = 1;
    d.fundOpen = 1;
    S.check(d);
    d.grow.look = S.LOOKS;
    d.rab = [];
    d.q = [];
    for (const id of ['Q', 'B', 'C', 'D', 'E'])
      if (!S.pen(d, id)) d.pens.push({ id, kind: id === 'Q' ? 'quiet' : 'run', j: {}, muck: 0 });
    const live = ['nutmeg', 'bramble', 'clover', 'biscuit', 'wilf'].map(k => S.star(d, k));
    live.forEach((r, i) => {
      r.pen = 'ABCDE'[i];
      r.well = 95;
      r.hearts = 4;
      r.ill = r.sign = null;
      d.rab.push(r);
    });
    /* a dry, bright day in the first summer after the story */
    d.day = 130;
    while (S.weather(d).k !== 'sun') d.day++;
    d.min = 780;
    for (const p of d.pens) p.j = { water: 780, hay: 780, hay2: 780, tidy: 780, greens: 500 };
    return d;
  };

  M.someday = async () => {
    const g = M.g,
      run = M.run,
      live = () => M.run === run && !M.skipped;
    M.cut = 1;
    W.g = finished();
    W.min = 780;
    W.buns = {};
    W.npcs = [];
    W.extra = [];
    W.ivyAway = 1;
    W.go('yard', 452, 240);
    W.ivyOut = 0;
    P.act = '';
    P.dir = 'd';
    for (const [k, x, y, dir] of D.SOMEDAY.who) {
      const n = W.person('s' + k, D.PEOPLE[k], x, y);
      n.dir = dir;
    }
    const T = D.SOMEDAY,
      home = [420, 200];
    let to = home;
    W.focus = { x: home[0], y: home[1] };
    W.snap();
    M.mood = 'title';
    /* the three things: which it is, where its arrow goes, how close a tap has to be, and what it does about it */
    const bun = Object.values(W.buns).find(b => b.r.pen === 'A'),
      brenda = W.npc('sbrenda'),
      shed = W.scene.items.reduce((a, b) => (Math.hypot(b.x + b.c.width / 2 - 480, b.y - 36) < Math.hypot(a.x + a.c.width / 2 - 480, a.y - 36) ? b : a)),
      A = {
        rabbit: {
          el: bun,
          top: () => [bun.x, bun.y - 24],
          box: () => [bun.x - 34, bun.y - 40, 68, 56],
          do() {
            bun.binky();
            W.hearts(bun.x, bun.y - 16, 4);
          }
        },
        shed: {
          el: shed,
          top: () => [480, 88],
          box: () => [shed.x, shed.y, shed.c.width, shed.c.height],
          do() {
            W.sparks(446, 104, 8);
            W.sparks(514, 104, 8);
            W.sparks(480, 60, 10);
          }
        },
        brenda: {
          el: brenda,
          top: () => [brenda.x, brenda.y - 50],
          box: () => [brenda.x - 20, brenda.y - 50, 40, 60],
          do() {
            brenda.dir = 'd';
            brenda.act = 'wave';
          }
        }
      },
      left = T.look.map(o => ({ ...o, ...A[o.k] })).filter(o => o.el);
    /* out in the open, where you can see her */
    bun.into();
    bun.hops = [];
    bun.x = 288;
    bun.y = 154;
    bun.pose = 'front';
    let last = performance.now(),
      going = 1;
    /* the view drifts over to whatever's being talked about, and back a bit quicker */
    const drift = t => {
      if (!going || !live() || !W.focus) return;
      const dt = Math.min(0.05, (t - last) / 1000),
        f = W.focus,
        [x, y] = to,
        far = Math.hypot(x - f.x, y - f.y),
        go = Math.min(far, dt * Math.min(170, 14 + far * 1.4) * (to === home ? 2.2 : 1));
      last = t;
      if (far > 0.5) {
        f.x += ((x - f.x) / far) * go;
        f.y += ((y - f.y) / far) * go;
      }
      for (const o of left) o.el.lit = M.touch ? 0.62 + 0.38 * Math.sin(t / 260) : 0;
      /* and she stays put until she's been tapped */
      if (left.some(o => o.k === 'rabbit')) bun.t = 1;
      requestAnimationFrame(drift);
    };
    requestAnimationFrame(drift);
    const done = () => {
      M.touch = null;
      for (const o of left) o.el.lit = 0;
    };
    /* wait for one of them to be tapped. The button and the keys do whichever's next */
    const tapped = () =>
      new Promise(r => {
        const got = o => {
            M.touch = null;
            r(o);
          },
          off = ([x, y, w, h], X, Y) => Math.hypot(Math.max(x - X, 0, X - x - w), Math.max(y - Y, 0, Y - y - h));
        M.touch = {
          marks: () => left.map((o, i) => ({ x: o.top()[0], y: o.top()[1], o: i })),
          tap(X, Y) {
            const [d, o] = left.map(o => [off(o.box(), X, Y), o]).sort((a, b) => a[0] - b[0])[0];
            if (d < 26) got(o);
            else W.sparks(X, Y, 3, ['#fff6df']);
          },
          next: () => got(left[0])
        };
        /* skipped, or gone back to the title */
        const gone = setInterval(() => {
          if (live() && M.touch) return;
          clearInterval(gone);
          if (!live()) {
            done();
            r(null);
          }
        }, 200);
      });
    await M.fade(0);
    await UI.wait(700);
    if (!live()) return;
    await UI.tell(T.first);
    if (!live()) return;
    UI.toast(T.tap, { pic: 'hand', ms: 5200 });
    while (left.length) {
      const o = await tapped();
      if (!o || !live()) return;
      left.splice(left.indexOf(o), 1);
      o.el.lit = 0;
      LL.Audio.play('good');
      LL.Count.mark('tap1');
      o.do();
      to = o.at;
      await UI.wait(420);
      if (!live()) return;
      await UI.tell(o.t);
      if (!live()) return;
      to = home;
    }
    await UI.wait(300);
    if (!live()) return;
    await UI.tell(T.last);
    if (!live()) return;
    going = 0;
    await M.fade(1);
    if (!live()) return;
    W.g = g;
    W.buns = {};
    W.npcs = [];
    W.focus = null;
    g.someday = 1;
    M.save();
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
