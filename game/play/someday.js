/* The Lucky Lop: how it could look one day. A slow look round a finished rescue before the story starts, with everything
   built, and a few lines on how you get there. It's the real yard with every upgrade in it, so it always matches the game.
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
    const at = D.SOMEDAY.say.map(s => s.at);
    W.focus = { x: at[0][0], y: at[0][1] };
    W.snap();
    M.mood = 'title';
    let on = 0,
      last = performance.now(),
      going = 1;
    /* the view drifts over to whatever's being talked about */
    const drift = t => {
      if (!going || !live() || !W.focus) return;
      const dt = Math.min(0.05, (t - last) / 1000),
        f = W.focus,
        [x, y] = at[on],
        far = Math.hypot(x - f.x, y - f.y),
        go = Math.min(far, dt * Math.min(170, 14 + far * 1.4));
      last = t;
      if (far > 0.5) {
        f.x += ((x - f.x) / far) * go;
        f.y += ((y - f.y) / far) * go;
      }
      requestAnimationFrame(drift);
    };
    requestAnimationFrame(drift);
    await M.fade(0);
    for (const s of D.SOMEDAY.say) {
      if (!live()) return;
      on = D.SOMEDAY.say.indexOf(s);
      await UI.wait(on ? 250 : 900);
      if (!live()) return;
      await UI.tell(s.t);
    }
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
