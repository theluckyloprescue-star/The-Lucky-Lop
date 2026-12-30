/* The Lucky Lop: the title screen, and the first time anybody sees the name.
   Somebody who's never played doesn't get a title at all. They get the shed at dusk, the same picture the game was loading behind, and a way in.
   The name turns up for the first time on the second morning, when the sign you painted goes up and the camera pulls back over the yard: N.show().
   After that it's a proper title, with your own yard behind it, at the time of day you left it. If you stopped for the night, everybody's asleep */
(LL => {
  const { Px } = LL,
    W = LL.World,
    M = LL.Main,
    UI = LL.UI,
    A = LL.Audio,
    S = globalThis.Sim,
    P = W.player,
    N = (LL.Name = {}),
    { round, floor, ceil, sin, min, max } = Math;

  const newest = () =>
      M.slots()
        .filter(Boolean)
        .sort((a, b) => b.at - a.at)[0],
    up = g => g.opening >= 6 || g.day > 2;
  /* has the name been seen on this phone? The sign's up in one of the rescues, or it was once */
  N.known = () => !!UI.set.named || M.slots().some(s => s && up(s.g));
  const seen = () => {
    if (UI.set.named) return;
    UI.set.named = 1;
    M.saveSet();
  };

  /* ---------- before there's a name: the shed at dusk ---------- */
  const dusk = new Image();
  dusk.src = 'dusk.png';
  /* a few of the stars, where they are in the picture, and where the light and her eyes are */
  const STARS = [
      [146, 26],
      [398, 5],
      [288, 21],
      [117, 77],
      [217, 60],
      [469, 37],
      [548, 72],
      [604, 33],
      [563, 15],
      [40, 60]
    ],
    LIGHT = [374, 172],
    EYES = [
      [359, 189],
      [370, 189]
    ];
  N.shed = () => ({
    id: 'before',
    away: 1,
    inside: 0,
    min: 1230,
    w: 660,
    h: 350,
    screen(x, w, h, t) {
      const f = max(1, ceil(w / 660), ceil(h / 350)),
        X = round((w - 660 * f) / 2),
        Y = h - 350 * f;
      x.fillStyle = '#2a2136';
      x.fillRect(0, 0, w, h);
      if (!dusk.complete || !dusk.naturalWidth) return;
      x.drawImage(dusk, X, Y, 660 * f, 350 * f);
      const at = (a, b, ww, hh, c, k = 1) => {
        x.globalAlpha = k;
        x.fillStyle = c;
        x.fillRect(X + a * f, Y + b * f, ww * f, hh * f);
        x.globalAlpha = 1;
      };
      /* she blinks, in her own time */
      const b = t % 5.3;
      if (b < 0.13 || (b > 0.32 && b < 0.43 && floor(t / 5.3) % 3 === 1))
        for (const [a, e] of EYES) {
          at(a, e, 4, 3, '#b98f6f');
          at(a, e + 2, 4, 1, '#3a2830');
        }
      if (W.calm) return;
      STARS.forEach(([a, e], i) => {
        const k = sin(t * (0.7 + (i % 3) * 0.23) + i * 2.1);
        if (k > 0.55) {
          at(a, e, 1, 1, '#ffffff', (k - 0.55) * 2);
          if (k > 0.8) {
            at(a - 1, e, 3, 1, '#fff6df', (k - 0.8) * 2.4);
            at(a, e - 1, 1, 3, '#fff6df', (k - 0.8) * 2.4);
          }
        }
      });
      /* a moth that's found the window */
      const m = t * 1.7,
        mx = LIGHT[0] + sin(m) * 19 + sin(m * 2.7) * 7,
        my = LIGHT[1] - 22 + sin(m * 1.6) * 8;
      at(round(mx), round(my), floor(t * 14) % 2 ? 2 : 1, 1, '#fff1cf', 0.85);
      /* and three fireflies in the field */
      for (let i = 0; i < 3; i++) {
        const k = sin(t * 0.9 + i * 2.2);
        if (k > 0.1)
          at(
            round([236, 288, 566][i] + sin(t * 0.31 + i) * 13),
            round([212, 226, 218][i] + sin(t * 0.47 + i * 3) * 5),
            1,
            1,
            '#ffe9a0',
            k
          );
      }
    }
  });

  N.start = () => {
    W.g = S.newGame({ seed: 11 });
    W.min = 1230;
    W.npcs = [];
    W.extra = [];
    W.buns = {};
    W.focus = null;
    LL.Lens.close();
    W.scene = N.shed();
  };

  /* ---------- your own yard, as you left it ---------- */
  N.mine = () => {
    try {
      const s = newest();
      if (!s || !up(s.g)) return null;
      const d = JSON.parse(JSON.stringify(s.g));
      S.check(d);
      /* put away for the night, or shut on the page at the end of the day */
      if (d.ended || d.min <= S.OPEN + 1) d.min = 1350;
      d.opening = 9;
      d.q = [];
      d.out = [];
      d.call = d.mom = d.held = d.play = null;
      for (const r of d.rab) r.sign = null;
      const j = min(1000, d.min);
      for (const p of d.pens) p.j = { water: j, hay: j, hay2: j, tidy: j, greens: min(500, j) };
      return d;
    } catch (e) {
      return null;
    }
  };
  /* and one that isn't anybody's, for a phone where the only rescue's been deleted */
  const made = () => {
    const d = S.newGame({ seed: 11 });
    d.day = 4;
    d.min = 1085;
    d.opening = 9;
    d.own = { greensbed: 1, fitout: 1, run: 1 };
    d.pens.push({ id: 'B', kind: 'run', j: {}, muck: 0 });
    const n = S.star(d, 'nutmeg'),
      b = S.star(d, 'bramble'),
      w = S.star(d, 'wilf');
    n.pen = 'A';
    b.pen = w.pen = 'B';
    b.pair = w.id;
    w.pair = b.id;
    for (const r of [n, b, w]) {
      r.well = 95;
      r.hearts = 4;
      d.rab.push(r);
    }
    for (const p of d.pens) p.j = { water: 1000, hay: 1000, hay2: 1000, tidy: 1000, greens: 500 };
    d.ivy.lv = 4;
    return d;
  };
  /* everybody in the runs, asleep where they dropped. On a wet or a freezing night they're in with the hay */
  const LIE = [
    [86, 58, 'flop', 0],
    [50, 38, 'shut', 0],
    [84, 60, 'shut', 1],
    [90, 55, 'flop', 1]
  ];
  N.slumber = g => {
    const k = S.weather(g).k,
      cold = k === 'rain' || k === 'snow' || k === 'frost',
      n = {};
    for (const id in W.buns) {
      const b = W.buns[id],
        a = W.PENS[b.pen];
      b.hops = [];
      b.brain = null;
      b.t = 1e9;
      b.lift = b.z = 0;
      b.hidden = cold ? 1 : 0;
      if (!a) continue;
      /* two who live together are always touching */
      const i = n[b.pen] || 0,
        [x, y, pose, flip] = LIE[floor(S.hash(g.seed, g.day, b.pen.charCodeAt(0)) * LIE.length)];
      n[b.pen] = i + 1;
      Object.assign(
        b,
        i ? { x: a[0] + x - 15, y: a[1] + y - 6, pose: 'shut', flip: 1 } : { x: a[0] + x, y: a[1] + y, pose, flip }
      );
    }
  };
  const night = m => m > 1200 || m < 400;
  /* where the camera sits. On the left is all buttons, so the shed goes to the right of them */
  const AT = [404, 262];
  N.behind = () => {
    const d = N.mine() || made(),
      wet = S.weather(d).k === 'rain',
      bed = night(d.min) || wet;
    W.g = d;
    W.min = d.min;
    W.npcs = [];
    W.extra = [];
    W.buns = {};
    W.ivy = null;
    W.ivyAway = 0;
    W.ivyBusy = 0;
    W.nobody = bed ? 1 : 0;
    W.me(M.look || S.LOOK);
    W.go('yard', 428, 350);
    P.act = 'sit';
    P.dir = 'r';
    W.ivyOut = bed ? 0 : 1;
    if (night(d.min)) N.slumber(d);
    /* a bit further back than usual, so there's more of it to see. A phone's not very tall, so it looks up a bit, or you'd lose the shed roof */
    const z = LL.Lens.crisp(0.66);
    AT[1] = min(262, 46 + W.view.h / z / 2);
    W.focus = { x: AT[0], y: AT[1] };
    W.snap();
    if (z < 1) LL.Lens.open({ x: AT[0] + 46, y: AT[1], z, dim: 0 });
  };
  /* it's never quite still. The camera drifts, about as fast as a cloud does */
  N.drift = t => {
    if (!W.focus || W.scene.screen || W.calm) return;
    const L = LL.Lens;
    if (L.on) {
      L.x = AT[0] + 46 + sin(t / 14000) * 60;
      L.y = AT[1] + sin(t / 19000) * (AT[1] < 262 ? 9 : 22);
    } else {
      W.focus.x = AT[0] + sin(t / 9000) * 10;
      W.focus.y = AT[1] + sin(t / 13000) * 8;
    }
  };

  /* ---------- the name, for the first time ---------- */
  /* one word at a time: where each one is in the logo. Each one lands on a note, and it's tune.js that says when */
  const LAND = 0.34,
    HIT = LAND * 0.62,
    WORD = [
      [0, 32],
      [32, 77],
      [77, 120],
      [120, 157]
    ].map((w, i) => [...w, A.NAMED[i] + 0.05 - HIT]),
    SHINE = WORD[3][2] + 0.9,
    /* it stays for the first line of the tune */
    GO = WORD[3][2] + 4.7,
    ROOM = 12;
  let art = null;
  /* the logo, t seconds in. It's all in its own dots, so nothing's ever half way between two */
  const logo = (c, t, out) => {
    const x = c.getContext('2d');
    if (!art) {
      const p = new Px(LL.LOGO[0].length, LL.LOGO.length);
      LL.drawLogo(p, p.w / 2, 0);
      art = p.canvas();
    }
    x.globalCompositeOperation = 'source-over';
    x.globalAlpha = 1;
    x.clearRect(0, 0, c.width, c.height);
    for (const [a, b, at] of WORD) {
      const q = W.calm ? min(1, max(0, t / 0.8)) : min(1, max(0, (t - at) / LAND));
      if (q <= 0) continue;
      /* it drops in, goes a dot too far, and settles */
      const y = W.calm ? 0 : q < 0.62 ? round(-9 * (1 - q / 0.62) ** 2) : q < 0.86 ? 1 : 0;
      x.globalAlpha = min(1, q * 1.8) * out;
      x.drawImage(art, 0, a, art.width, b - a, 1, ROOM + a + y, art.width, b - a);
    }
    x.globalAlpha = 1;
    /* and the sun goes over it, once */
    const s = (t - SHINE) / 0.9;
    if (!W.calm && s > 0 && s < 1) {
      x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < art.height; i++) {
        const X = round(s * (art.width + 90)) - 45 - floor(i / 2);
        x.fillStyle = 'rgba(255,255,255,.34)';
        x.fillRect(X, ROOM + i, 15, 1);
        x.fillRect(X + 19, ROOM + i, 4, 1);
      }
      x.globalCompositeOperation = 'source-over';
    }
  };
  /* The sign's just gone up. Everything goes quiet, the camera pulls back over the yard, and there it is.
     A tap goes straight to the end of it, and so does the phone's Back button */
  N.show = async () => {
    const run = M.run,
      L = LL.Lens,
      hud = UI.hidehud,
      sc = W.scene;
    M.cut = 1;
    UI.hush();
    UI.hidehud = 1;
    UI.hud(1);
    const c = document.createElement('canvas'),
      box = document.getElementById('game'),
      k =
        max(
          1,
          floor(
            min((UI.view.w * 0.62) / LL.LOGO[0].length, (UI.view.h * (UI.short ? 0.72 : 0.62)) / LL.LOGO.length) *
              UI.view.dpr
          )
        ) / UI.view.dpr;
    c.id = 'name';
    c.width = LL.LOGO[0].length + 2;
    c.height = LL.LOGO.length + ROOM + 3;
    c.style.width = c.width * k + 'px';
    c.style.height = c.height * k + 'px';
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', 'The Lucky Lop: Rabbit Rescue');
    box.append(c);
    let past = 0;
    const skip = () => (past = 1),
      tap = () => UI.past && UI.past();
    UI.past = skip;
    addEventListener('pointerdown', tap, true);
    L.open();
    /* a breath, with nothing in it at all, and then the tune */
    M.mood = 'none';
    await UI.wait(W.calm ? 200 : 500);
    if (run === M.run && !past) {
      A.from();
      M.mood = 'name';
      L.to({ x: sc.w / 2, y: 262, z: L.wide() }, 3400);
    }
    const t0 = performance.now();
    await new Promise(done => {
      let last = t0,
        t = 0,
        out = 1;
      const f = now => {
        const dt = min(0.05, (now - last) / 1000) * (UI.quick || 1);
        last = now;
        t += dt;
        if (past || t > GO) out -= dt * (past ? 5 : 2.2);
        if (out <= 0 || run !== M.run) return done();
        logo(c, t, max(0, out));
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
    c.remove();
    removeEventListener('pointerdown', tap, true);
    if (UI.past === skip) UI.past = null;
    seen();
    if (run !== M.run) {
      UI.hidehud = hud;
      return;
    }
    /* and back down to where you're standing */
    await L.to({ x: P.x, y: P.y - 24, z: 1 }, past ? 500 : 1300);
    L.close();
    M.mood = null;
    UI.hidehud = hud;
    M.cut = 0;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
