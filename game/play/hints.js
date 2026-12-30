/* The Lucky Lop: reminders. A few words in a bubble, for something you've been shown but haven't done for a week.
   They never stop the game, and there's one a day at most. The boxes that explain things the first time are in www/help.js.
   Tapping it sends it away, and so does doing the thing. Otherwise it stays long enough to read */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    S = globalThis.Sim,
    P = W.player,
    { min, max, round } = Math;
  const H = (LL.Hints = { on: null }),
    G = () => M.g,
    WEEK = 7;
  let rest = 0,
    el = null,
    shown = 0,
    touch = matchMedia('(pointer: coarse)').matches;
  addEventListener(
    'pointerdown',
    e => {
      touch = e.pointerType !== 'mouse';
      /* a tap to walk somewhere doesn't take it away before you've had time to read it */
      if (H.on && (shown > 6 || (shown > 0.5 && el && el.contains(e.target)))) H.hide();
    },
    true
  );
  addEventListener(
    'keydown',
    e => {
      if (e.key && e.key.startsWith('Arrow')) touch = false;
    },
    true
  );
  /* fingers or a mouse, whichever was used last */
  H.finger = () => touch;

  const jobs = g => g.pens.reduce((n, p) => n + S.jobs(g, p).length, 0),
    spot = id => UI.spot && UI.spot.id.startsWith(id);
  /* box: the help box that explained it. No reminder comes before that. at: what the bubble points to, a button or a place in the yard.
     once: said one time only, to somebody who's never found it */
  H.LIST = [
    {
      k: 'quiet',
      box: 'jobs',
      once: 1,
      t: () => WORDS.hints.sitOnTheBench,
      /* nothing on the list that matters, and time to spare */
      when: g =>
        W.scene.id === 'yard' && !jobs(g) && g.min < S.DUSK - 30 && !S.todo(g).some(t => t.u) && !g.met.r_quiet,
      done: () => P.act === 'sit',
      at: () => [560, 312]
    },
    {
      k: 'sat',
      box: 'hearts',
      t: () => WORDS.hints.sitWithSomebody,
      when: g => spot('pen') && UI.spot.watch && LL.Help.here(g).some(r => r.hearts < 3),
      at: () => '.act'
    },
    {
      k: 'sip',
      box: 'cup',
      t: () => WORDS.hints.theMugIsLow,
      when: g => S.how(g) < S.MUG.fine && g.min < 1140,
      at: () => '.you'
    },
    {
      k: 'home',
      box: 'lock',
      t: () => WORDS.hints.lockUpWhenYou,
      when: g => g.min >= 1080 && g.min < 1230 && !jobs(g) && !g.q.some(e => e.k === 'ring'),
      /* over the shed door, or over the key if you're inside */
      at: () => (W.scene.id === 'yard' ? [480, 88] : [172, 58])
    },
    {
      k: 'gifts',
      box: 'gifts',
      t: () => WORDS.hints.theFlagIsUp,
      when: g => g.dona && W.scene.id === 'yard',
      done: g => !g.dona,
      at: () => [LL.Land.BOX[0], LL.Land.BOX[1] - 34]
    },
    {
      k: 'orders',
      box: 'order',
      t: () => WORDS.hints.theShelvesAreLow,
      when: g => W.scene.id === 'yard' && Object.keys(globalThis.LD.SUP).some(k => S.supLow(g, k) && !S.coming(g, k)),
      at: () => [LL.Land.STORE[0], LL.Land.STORE[1] - 54]
    },
    {
      k: 'hold',
      box: 'pen',
      once: 1,
      t: () => WORDS.hints.holdTheButton,
      when: g => g.day > 4 && spot('pen') && UI.spot.n > 1 && !UI.spot.snap,
      done: () => M.held,
      at: () => '.act button:last-child'
    },
    {
      k: 'line',
      box: 'jobs',
      once: 1,
      t: () => WORDS.hints.tapALine,
      when: g => g.day > 5 && document.querySelectorAll('#hud .jobs button').length > 1,
      at: () => '.jobs'
    }
  ];

  /* the last day each thing was done. A rescue from before this counts from the day it's opened */
  H.did = k => {
    const g = G();
    if (g && g.did) g.did[k] = g.day;
  };
  const watch = g => {
    const d = (g.did = g.did || { from: g.day, n: {} }),
      now = { sat: g.stats.sat, orders: g.stats.orders || 0, gifts: g.stats.gifts || 0 };
    for (const k in now) {
      if (d.n[k] !== undefined && d.n[k] !== now[k]) d[k] = g.day;
      d.n[k] = now[k];
    }
    if (g.tea || g.rested === g.day) d.sip = g.day;
    if (g.rested === g.day) d.quiet = g.day;
    return d;
  };
  const due = (g, d, h) =>
    LL.Help.seen(g, h.box) &&
    (h.once
      ? !d[h.k] && !g.met['r_' + h.k]
      : g.day - (d[h.k] || d.from) >= WEEK &&
        g.day - (g.met['r_' + h.k] || -WEEK) >= WEEK &&
        g.day - (g.met['b_' + h.box] || 0) >= WEEK);

  H.show = h => {
    const g = G();
    g.met['r_' + h.k] = g.day;
    g.nudged = g.day;
    shown = 0;
    H.on = h;
    el = document.getElementById('hint');
    el.innerHTML = `<p>${h.t()}</p><i></i>`;
    el.className = 'on';
    place();
    LL.Audio.play('hint');
    if (UI.heard) UI.heard('', h.t());
  };
  /* somebody in the yard says something you can overhear. It's the same bubble, and it isn't a reminder, so it doesn't use the day's one up */
  H.say = (t, at, done) => {
    if (H.on) return 0;
    shown = 4;
    H.on = { at, done };
    el = document.getElementById('hint');
    el.innerHTML = `<p>${t}</p><i></i>`;
    el.className = 'on';
    place();
    return 1;
  };
  H.hide = () => {
    if (!H.on) return;
    H.on = null;
    if (el) el.className = '';
  };
  const place = () => {
    const a = H.on.at(),
      w = el.offsetWidth,
      h = el.offsetHeight;
    let x, y, top;
    if (typeof a === 'string') {
      const t = document.querySelector('#hud ' + a);
      if (!t) return H.hide();
      const [x0, y0] = UI.at(...mid(t)),
        hh = t.offsetHeight;
      x = x0;
      top = y0 < UI.view.h / 2;
      y = top ? y0 + hh / 2 + 6 : y0 - hh / 2 - 6;
    } else {
      const s = UI.view.s;
      x = (a[0] - W.cam.x) * s;
      y = (a[1] - W.cam.y) * s;
      top = y < h + 70;
      if (top) y += 60 * s;
    }
    const L = min(UI.view.w - w - 6, max(6, x - w / 2)),
      T = top ? y : y - h;
    el.style.left = round(L) + 'px';
    el.style.top = round(max(4, T)) + 'px';
    el.classList.toggle('up', !!top);
    el.lastChild.style.left = round(min(w - 22, max(12, x - L - 6))) + 'px';
  };
  const mid = t => {
    const r = t.getBoundingClientRect();
    return [r.x + r.width / 2, r.y + r.height / 2];
  };
  H.step = dt => {
    const g = G();
    if (!g || UI.onTitle) return H.hide();
    if (H.on) {
      shown += dt;
      if (UI.busy() || M.cut || shown > 14 || (shown > 2.5 && H.on.done && H.on.done(g))) return H.hide();
      return place();
    }
    if ((rest -= dt) > 0) return;
    rest = 0.5;
    if (g.opening < 9) return;
    const d = watch(g);
    if (UI.set.hints === 0 || g.nudged === g.day || !LL.Help.quiet(g) || LL.Help.since() < 30) return;
    const h = H.LIST.find(h => due(g, d, h) && h.when(g));
    if (h) H.show(h);
  };
  H.reset = () => {
    H.on = null;
    rest = 1.2;
    const e = document.getElementById('hint');
    if (e) e.className = '';
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
