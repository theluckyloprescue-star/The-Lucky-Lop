/* The Lucky Lop: rare good sights in the yard. They come to a rescue that's doing well, about one a fortnight, and nobody says a word beforehand:
     the sun comes out while it's still raining. Everybody stops and looks up, and so can you
     one hot afternoon every rabbit in the yard lies down, one after another, and there's not a sound
   All you get is the sight of it. Nothing's counted, there's no picture for the scrapbook, and nobody mentions it again.
   When they come is in js/rare.js. What's up there is painted in rareart.js. The night of the shooting stars is in window.js */
(LL => {
  const M = LL.Main,
    W = LL.World,
    A = LL.Audio,
    UI = LL.UI,
    L = LL.Lens,
    P = LL.Panels,
    RA = LL.rareArt,
    S = globalThis.Sim,
    { max, min, floor, hypot, random } = Math,
    R = (LL.Rare = {});
  /* the times of day they could be */
  const BOW = [920, 1045],
    LIE = [780, 980];
  let st = {},
    tick = 0;
  const ease = t => t * t * (3 - 2 * t),
    outside = () => W.scene && W.scene.id === 'yard',
    /* nothing open, nobody talking, and nothing else going on */
    free = () => outside() && !UI.busy() && !M.cut && !M.waiting && !W.focus && !W.over,
    /* somebody standing about, who could stop for a second. Not anybody on their way somewhere */
    folk = () => W.npcs.filter(n => n.where === 'yard' && n.k && !n.leaving && !n.say && (n.brain || !n.path));

  /* a few words, up over their head, for long enough to read */
  const says = (n, t) => {
    W.say(n.x, n.y - 56, t, '#fff2b0');
    const f = W.fx[W.fx.length - 1];
    f.l = f.m = 2.8;
    f.vy = -5;
  };
  /* everybody stops what they're doing. One of them says something, and if there's plenty of them, so does another */
  const stop = (words, up) => {
    const l = folk().sort(
      (a, b) => hypot(a.x - W.player.x, a.y - W.player.y) - hypot(b.x - W.player.x, b.y - W.player.y)
    );
    l.forEach((n, i) => {
      const was = n.dir;
      setTimeout(
        () => {
          if (n.leaving || !W.npcs.includes(n)) return;
          if (n.brain) {
            n.path = null;
            n.then = null;
            n.act = '';
            n.wait = 5 + random() * 2;
          }
          if (up) n.dir = 'u';
          if (i < 2 && words[n.k] && outside() && !W.over) says(n, words[n.k]);
          if (!n.brain) setTimeout(() => !n.path && n.dir === 'u' && (n.dir = was), 6000);
        },
        300 + i * 900
      );
    });
  };

  /* ---------- sun and rain at once ---------- */
  /* the picture takes a bit of painting, so it's done while the sun's still on its way out, and pressing the button's instant */
  const paint = all => {
    const { w, h } = W.view,
      se = W.scene.se || st.se;
    if (!st.it || st.w !== w || st.h !== h) Object.assign(st, { it: RA.make(w, h, se), w, h, se, pic: null });
    while (!st.pic) {
      const r = st.it.next();
      if (r.done) st.pic = r.value;
      if (!all) break;
    }
  };
  const bow = (g, dt) => {
    if (!st.bow) {
      if (st.no || g.min < BOW[0] || !free()) return;
      if (g.min > BOW[1] || !S.rareOn(g, 'bow')) return;
      Object.assign(st, { bow: 1, v: 0 });
    }
    /* out in about seven seconds. Once you've had your look it's back in within a few minutes, and it won't last till tea time either way */
    const out = g.min < (st.seen ? st.seen + 15 : BOW[1] + 20);
    st.v = max(0, min(1, st.v + (out ? dt / 7 : -dt / 14)));
    W.shine = ease(st.v);
    if (out && outside() && !st.pic) paint();
    if (!st.said && W.shine > 0.6 && free()) {
      st.said = 1;
      stop(WORDS.rare.bow, 1);
    }
    if (!out && !st.v) Object.assign(st, { bow: 0, no: 1, it: null, pic: null });
  };
  /* up past the tops of the trees, a colour at a time, and back down again. A tap goes past it */
  R.lookUp = async () => {
    const g = M.g,
      run = M.run,
      yard = W.scene,
      top = -(yard.head || 0),
      cam = { x: floor(W.cam.x), y: floor(W.cam.y) },
      /* how much of the yard there is above us before we get to the trees */
      rest = max(0, cam.y - top);
    if (!st.pic || st.w !== W.view.w || st.h !== W.view.h) paint(1);
    const o = st.pic,
      { w, h } = o.q,
      all = rest + RA.far(h),
      s = { t: 0, one: 0, two: 0, up: 0, calm: W.calm },
      held = LL.Held.start(1);
    let gone = 0,
      go = null,
      was = performance.now(),
      sheet = null;
    /* the yard, as it was when we last saw it, going off the bottom */
    const below = () => {
      if (sheet) return sheet;
      sheet = document.createElement('canvas');
      sheet.width = w;
      sheet.height = h;
      W.paint(sheet.getContext('2d'), yard, cam.x, top, w, h, { window: 0 });
      return sheet;
    };
    W.over = (x, vw, vh) => {
      const now = performance.now(),
        dt = min(0.1, (now - was) / 1000) * (UI.quick || 1);
      was = now;
      s.t += dt;
      if (go) {
        go.t += dt * 1000;
        const p = min(1, go.t / go.ms);
        go.f(p);
        if (p >= 1) {
          const f = go.then;
          go = null;
          f();
        }
      }
      if (gone <= rest) {
        W.paint(x, yard, cam.x, cam.y - floor(gone), vw, vh);
        x.drawImage(o.trees, 0, o.treesY - RA.far(h) - rest + floor(gone));
        return;
      }
      s.up = (gone - rest) / (all - rest);
      s.yard = below();
      RA.show(x, o, s);
    };
    const move = (ms, f) =>
        new Promise(then => {
          if (go) go.then();
          go = { t: 0, ms: held.past ? min(ms, 350) : ms, f, then };
        }),
      to = (a, b, ms) => move(ms, p => (gone = a + (b - a) * (p < 0.5 ? 4 * p * p * p : 1 - (2 - 2 * p) ** 3 / 2)));
    S.rareSeen(g, 'bow');
    st.seen = g.min;
    if (W.calm) {
      await M.fade(1);
      Object.assign(s, { one: 7, two: 7 });
      gone = all;
      await M.fade(0);
      A.play('bow', 1, 0);
      await held.wait(7500);
      await M.fade(1);
      W.over = null;
      await M.fade(0);
    } else {
      await to(0, all, 2700);
      await held.wait(300);
      /* red first. Then the outside one, and that comes in from its outside edge */
      for (const [k, n0, v, ms] of [
        ['one', 0, 1, 290],
        ['two', 7, 0.6, 270]
      ]) {
        for (let i = 0; i < 7 && !held.past; i++) {
          A.play('bow', v, n0 + i);
          await move(ms, p => (s[k] = i + p));
        }
        await held.wait(k === 'one' ? 650 : 5200);
      }
      await to(gone, 0, 1900);
      W.over = null;
    }
    await held.end();
    if (run === M.run) M.save();
  };

  /* ---------- everybody, all at once ---------- */
  /* whoever's in the runs. Nothing if there's one of them who couldn't join in: hiding, being seen to, or in the middle of their greens */
  const herd = g => {
    const l = [];
    for (const k in W.buns) {
      const b = W.buns[k];
      if (!'ABCDEX'.includes(b.pen)) continue;
      const j = (S.pen(g, b.pen) || {}).j || {},
        at = max(j.greens || 0, j.greens2 || 0);
      if (b.hidden || b.gone || !b.brain || (at && g.min - at < 45)) return null;
      l.push(b);
    }
    return l.length > 2 ? l : null;
  };
  const ivy = () => W.ivyOut && !W.ivyBusy && !W.ivyRide && !W.ivyAway && W.ivy.brain && W.ivy;
  /* over they go: a bit of a lean, and then flat out, with a bump. n: how many are down already, because each one's a bit quieter */
  const down = (b, n) => {
    b.hops = [];
    b.then = null;
    b.into();
    b.z = b.rot = b.bk = 0;
    b.lies = 1;
    b.pose = 'flop';
    b.t = 2;
    W.puff(b.x, b.y, 3);
    const d = hypot(b.x - W.player.x, b.y - W.player.y);
    if (d < 520) A.play('flump', max(0.25, 0.9 - n * 0.09) * (1 - d / 900));
  };
  const up = b => {
    b.lies = 0;
    b.t = 0.2;
  };
  /* a nice clear bit of grass, not behind the tunnel or across the post. Two who live together lie down together */
  const patch = b => {
    const q = b.box,
      wide = q.x1 - q.x0;
    if (wide < 70) return [q.x0 + 27, q.y0 + 12];
    const m = b.r.pair && W.buns[b.r.pair],
      side = m && m.bed ? m.bed.side : b.x < q.x0 + wide * 0.5 ? 0 : 1,
      two = m && m.bed ? 1 : 0;
    b.bed = { side };
    return side ? [q.x0 + 62 + two * 9, q.y0 + 15 + two * 12] : [q.x0 + 12 + two * 12, q.y0 + 8 + two * 10];
  };
  /* one at a time, in no hurry. again: it didn't come to anything, so they might have another go later on */
  const rise = again => {
    st.lie = 3;
    st.wait = 0.3;
    if (again) st.again = M.g.min + 40;
    if (st.hush) M.mood = st.mood;
    st.hush = 0;
  };
  const allUp = () => {
    for (const b of st.l || []) up(b);
    st.l = null;
  };
  const hush = () => {
    if (st.hush) return;
    st.hush = 1;
    st.mood = M.mood;
    M.mood = 'still';
  };
  const lie = (g, dt) => {
    if (!st.lie) {
      if (g.min < LIE[0] || g.min > LIE[1] || g.min < (st.again || 0) || !free() || !S.rareOn(g, 'lie')) return;
      const l = herd(g);
      if (!l) return;
      const p = W.player,
        far = b => hypot(b.x - p.x, b.y - p.y);
      /* it starts at the far end of the yard and works its way over to you */
      l.sort((a, b) => far(b) - far(a));
      for (const b of l) b.bed = null;
      Object.assign(st, { lie: 1, l, all: l.length, wait: 1.2, n: 0, her: 0, again: 0 });
      return;
    }
    if (st.lie > 3) return;
    const l = st.l;
    /* you've gone in, so nobody's any the wiser */
    if (!outside()) {
      allUp();
      if (st.hush) M.mood = st.mood;
      Object.assign(st, { hush: 0, lie: st.lie > 1 && !st.again ? 4 : 0, again: g.min + 40 });
      return;
    }
    /* somebody's come to feed one of them, or moved them */
    if (st.lie < 3 && (!herd(g) || l.some(b => b !== W.ivy && W.buns[b.r.id] !== b))) return rise(st.lie === 1);
    if (st.lie === 1) {
      if ((st.wait -= dt) > 0) return;
      if (st.n < st.all) {
        const b = l[st.n],
          [x, y] = patch(b),
          n = st.n++;
        /* the next one waits for this one, and then thinks about it for a second */
        st.wait = 6;
        const flop = () => {
          if (st.l !== l) return;
          down(b, n);
          st.wait = n + 1 < st.all ? 0.7 + random() * 0.6 : 1.6;
        };
        b.you = null;
        b.into();
        if (hypot(b.x - x, b.y - y) < 7) flop();
        else b.go(x, y, 0, flop);
        return;
      }
      /* she's never one to be left out */
      const b = ivy();
      if (b && !st.her) {
        st.her = 1;
        st.wait = 9;
        const flop = () => {
          if (st.l !== l || st.lie !== 1) return;
          st.wait = 1.4;
          l.push(b);
          down(b, st.n);
        };
        if (hypot(b.x - 470, b.y - 344) > 150) return flop();
        return b.go(470, 344, 0, flop);
      }
      /* and that's all of them */
      st.lie = 2;
      st.wait = 26;
      hush();
      S.rareSeen(g, 'lie');
      stop(WORDS.rare.lie);
      return;
    }
    /* they stay down for as long as anybody wants to look */
    if (M.cut || (st.wait -= dt) > 0) return;
    if (st.lie === 2) return rise();
    const b = l.splice(floor(random() * l.length), 1)[0];
    if (b) up(b);
    st.wait = 1 + random() * 2.5;
    if (!l.length) st.lie = st.again ? 0 : 4;
  };
  /* back, until you can see all of them */
  R.lookOut = async () => {
    const l = st.l || [],
      h = LL.Held.start(),
      { w, h: vh } = W.view,
      xs = l.map(b => b.x),
      ys = l.map(b => b.y),
      a = [min(...xs), max(...xs), min(...ys), max(...ys)],
      z = min(1, max(L.wide(), min(w / (a[1] - a[0] + 130), vh / (a[3] - a[2] + 120)))),
      to = { x: (a[0] + a[1]) / 2, y: (a[2] + a[3]) / 2 - 14, z, dim: 0.15 };
    st.wait = 9;
    st.out = 1;
    M.mood = 'still';
    if (W.calm) await M.fade(1);
    if (!h.past) await L.to(to, 3200);
    if (W.calm) await M.fade(0);
    await h.wait(5200);
    if (W.calm) await M.fade(1);
    await h.end(2200);
    if (W.calm) await M.fade(0);
    if (st.hush) M.mood = 'still';
  };

  /* ---------- every frame ---------- */
  const update = W.update;
  W.update = (dt, x, y) => {
    update(dt, x, y);
    const g = M.g;
    if (!g || UI.onTitle || W.g !== g || W.still) {
      if (W.shine && (!g || UI.onTitle)) W.shine = 0;
      return;
    }
    /* another day, or another rescue altogether */
    if (st.g !== g || st.on !== g.day) {
      if (st.l) allUp();
      if (st.hush) M.mood = st.mood;
      st = { g, on: g.day };
      W.shine = 0;
    }
    /* nobody needs asking sixty times a second whether it's today */
    tick += dt;
    if (!st.bow && !st.lie) {
      if (tick < 0.4) return;
      dt = tick;
    }
    tick = 0;
    bow(g, dt);
    lie(g, dt);
  };
  /* it's where you're standing, but anything else you could be doing there comes first */
  const more = P.moreSights;
  P.moreSights = (g, add) => {
    more(g, add);
    const at = [W.player.x, W.player.y];
    if (st.bow && !st.seen && W.shine > 0.6)
      add({ id: 'lookup', at, r: 20, soft: 1, label: WORDS.rare.lookUp, icon: 'eye', do: R.lookUp });
    if (st.lie === 2 && !st.out)
      add({ id: 'lookout', at, r: 20, soft: 1, label: WORDS.rare.look, icon: 'eye', do: R.lookOut });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
