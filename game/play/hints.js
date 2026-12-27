/* The Lucky Lop: gentle hints. One short line at a time, the first time something matters, and never again.
   The clock waits while one is showing, but you can keep moving. Any tap sends it away, and so does doing the thing */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    S = globalThis.Sim,
    P = W.player,
    { min, max, round, hypot } = Math;
  const H = (LL.Hints = { on: null }),
    G = () => M.g;
  let rest = 0,
    el = null,
    start = null,
    shown = 0,
    finger = matchMedia('(pointer: coarse)').matches;
  addEventListener(
    'pointerdown',
    e => {
      finger = e.pointerType !== 'mouse';
      if (H.on && shown > 0.5) H.hide();
    },
    true
  );
  addEventListener(
    'keydown',
    e => {
      if (e.key && e.key.startsWith('Arrow')) finger = false;
    },
    true
  );

  const jobs = g => g.pens.reduce((n, p) => n + S.jobs(g, p).length, 0),
    others = g => g.rab.filter(r => !r.away && !S.away(r)),
    spot = id => UI.spot && UI.spot.id.startsWith(id);
  /* at: what the bubble points to. A button, or a place in the yard. know: they have clearly worked it out already */
  H.LIST = [
    {
      k: 'walk',
      t: () => (finger ? WORDS.hints.tapWhereYouWant : WORDS.hints.clickWhereYouWant),
      when: g => g.opening === 1 && M.task && !M.cut,
      done: () => hypot(P.x - start.x, P.y - start.y) > 26,
      at: () => [P.x, P.y - 44],
      know: g => g.day > 1
    },
    {
      k: 'hold',
      t: () => WORDS.hints.pressTheButtonFor,
      when: g => g.opening >= 5 && spot('pen') && UI.spot.n > 1,
      done: g => jobs(g) < start.jobs,
      at: () => '.act button:last-child',
      know: g => g.day > 3
    },
    {
      k: 'hearts',
      t: () => WORDS.hints.heartsAreTrustSit,
      when: g => g.opening >= 9 && others(g).some(r => r.hearts < 3) && spot('pen') && !UI.spot.n && !spot('penivy'),
      done: () => 0,
      at: () => '.act button:last-child',
      know: g => g.stats.sat > 2 && g.rab.some(r => r.sat)
    },
    {
      k: 'cup',
      t: () => WORDS.hints.theMugIsYour,
      when: g => g.opening >= 9 && g.you < 42 && g.min < 1140,
      done: () => P.act === 'sit',
      at: () => '.you',
      know: g => g.day > 12
    },
    {
      k: 'jobs',
      t: () => WORDS.hints.thisIsYourList,
      when: g => g.opening >= 9 && g.day >= 2 && document.querySelectorAll('#hud .jobs button').length > 1,
      done: () => 0,
      at: () => '.jobs button',
      know: g => g.day > 4
    },
    {
      k: 'lock',
      t: () => WORDS.hints.lockUpWhenYou,
      when: g => g.opening >= 9 && g.min >= 1080 && !jobs(g) && !g.q.some(e => e.k === 'ring'),
      done: () => 0,
      at: () => '.when',
      know: g => g.day > 3
    }
  ];
  H.add = l => H.LIST.push(...l);

  /* never while somebody is talking, a page is open, the phone is ringing or somebody is poorly */
  const quiet = g =>
    !UI.busy() &&
    !M.cut &&
    !UI.onTitle &&
    !document.querySelector('#toasts > *') &&
    !g.call &&
    !g.rab.some(r => r.ill && !r.ill.vet) &&
    !W.npcs.some(n => n.first);
  H.show = h => {
    const g = G();
    g.met['h_' + h.k] = g.day;
    g.hinted = [g.day, (g.hinted && g.hinted[0] === g.day ? g.hinted[1] : 0) + 1];
    start = { x: P.x, y: P.y, jobs: jobs(g) };
    shown = 0;
    H.on = h;
    el = document.getElementById('hint');
    el.innerHTML = `<p>${h.t()}</p><i></i>`;
    el.className = 'on';
    place();
    LL.Audio.play('hint');
  };
  H.hide = () => {
    if (!H.on) return;
    H.on = null;
    rest = 9;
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
    if (!g) return H.hide();
    if (H.on) {
      shown += dt;
      if (UI.busy() || M.cut || shown > 11 || (shown > 0.8 && H.on.done(g))) return H.hide();
      return place();
    }
    if ((rest -= dt) > 0 || UI.set.hints === 0) return;
    rest = 0.4;
    if ((g.hinted && g.hinted[0] === g.day && g.hinted[1] >= 3) || !quiet(g)) return;
    for (const h of H.LIST) {
      if (g.met['h_' + h.k]) continue;
      if (h.know(g)) {
        g.met['h_' + h.k] = g.day;
        continue;
      }
      if (h.when(g)) return H.show(h);
    }
  };
  /* the same thing, as one line at the top of a page */
  H.line = (k, t) => {
    const g = G();
    if (!g || UI.set.hints === 0 || (g.met['h_' + k] && g.met['h_' + k] !== g.day)) return '';
    g.met['h_' + k] = g.day;
    return `<p class="tip">${UI.pic('star', 0.8)}<span>${t}</span></p>`;
  };
  H.reset = () => {
    H.on = null;
    rest = 1.2;
    const e = document.getElementById('hint');
    if (e) e.className = '';
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
