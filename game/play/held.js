/* The Lucky Lop: a moment held. A few times in a whole rescue, for something that only happens once, everything else goes quiet and the camera leans in.
   There's nothing to read and nothing to press. It's a few seconds, and a tap goes past it.
   These are all of them, and there shouldn't be many more. If everything's held, nothing is:
     door   the first carrier you ever open, and one with somebody in it who's got a story of their own (newcomers.js)
     wash   the first time one rabbit washes another's ear (bond.js)
     heap   the first time two of them flop down together (bond.js)
     bye    the first one to go home, and anybody whose story got to its end: down here
   The game's name turning up on the second morning (title.js) and the lights coming on at the lantern evening (lantern.js) are the other two */
(LL => {
  const { Px, thing } = LL,
    M = LL.Main,
    W = LL.World,
    A = LL.Audio,
    UI = LL.UI,
    L = LL.Lens,
    H = (LL.Held = {}),
    { round, floor } = Math;

  /* is this one worth it? The first of its kind in this rescue, or somebody with a story. It counts as seen from here on */
  H.due = (k, story) => {
    const m = M.g.met,
      first = !m['h_' + k];
    m['h_' + k] = m['h_' + k] || M.g.day;
    return first || !!story;
  };
  /* everything goes: the music, the corners of the screen, any little messages. Comes back with
       to(x, y, z, ms, dim)   lean in on something. With less movement, only the edges go dark
       wait(ms)               which stops waiting if you've tapped
       past                   if you have
       end(ms)                the camera goes back, and everything's put back how it was
     flat: there's no camera to move, because it's a picture of something else (rare.js) */
  H.start = flat => {
    const run = M.run,
      was = { cut: M.cut, hud: UI.hidehud, mood: M.mood },
      wake = [];
    let past = 0;
    const skip = () => {
        past = 1;
        for (const f of wake.splice(0)) f();
      },
      tap = e => {
        e.stopPropagation();
        skip();
      },
      kinds = ['pointerdown', 'keydown'];
    M.cut = 1;
    M.mood = 'none';
    UI.hush();
    UI.hidehud = 1;
    UI.hud(1);
    UI.past = skip;
    for (const k of kinds) addEventListener(k, tap, true);
    if (!flat) L.open();
    const h = {
      get past() {
        return past || run !== M.run ? 1 : 0;
      },
      to: (x, y, z, ms = 1400, dim = 0.85) =>
        h.past ? 0 : L.to(W.calm ? { dim } : { x, y, z: L.crisp(z), dim }, W.calm ? 1 : ms),
      wait: ms => (h.past ? 0 : Promise.race([UI.wait(ms / (UI.quick || 1)), new Promise(r => wake.push(r))])),
      async end(ms = 1000) {
        const v = W.view,
          p = W.player;
        if (run === M.run && !flat)
          await L.to(
            { ...(L.flat ? { x: v.w / 2, y: v.h / 2 } : { x: p.x, y: p.y - 24 }), z: 1, dim: 0 },
            h.past ? 300 : ms
          );
        for (const k of kinds) removeEventListener(k, tap, true);
        if (UI.past === skip) UI.past = null;
        UI.hidehud = was.hud;
        /* somebody's opened another rescue in the middle of it, and that one's in charge now */
        if (run !== M.run) return;
        if (!flat) L.close();
        M.mood = was.mood;
        M.cut = was.cut;
        UI.hud(1);
      }
    };
    return h;
  };

  /* ---------- a goodbye at the gate ----------
     The carrier, with somebody looking out of it. e: what each of them's doing with their face */
  const peep = (l, e) => {
    const two = l.length > 1;
    return thing(38, 32, p => {
      p.rect(3, 8, 32, 22, '#4a90bd');
      p.rect(3, 8, 32, 3, '#79b9dc');
      p.rect(3, 27, 32, 3, '#2f6a94');
      p.rect(14, 2, 10, 3, '#2f6a94');
      p.rect(14, 2, 2, 7, '#2f6a94');
      p.rect(22, 2, 2, 7, '#2f6a94');
      p.rect(5, 11, 28, 16, '#1b1420');
      /* they've got straw, and they've come to the front to see what's going on */
      const q = new Px(28, 16);
      l.forEach((r, i) => {
        const b = LL.rabbit(r.coat, 'front', two ? 0.7 : 0.8, e[i] || {});
        /* Ivy's a bigger rabbit, and it was only the top of her head you could see */
        q.blit(b, round(14 - b.w / 2 + (two ? (i ? 6 : -6) : 0)), r.coat === 'ivy' ? -18 : two ? -8 : -10);
      });
      p.blit(q, 5, 11);
      p.rect(5, 25, 28, 2, '#d5a946');
      p.rect(5, 25, 28, 1, '#f0cf6a');
    });
  };
  const faces = (H.peep = (l, k) => W.spr('peep' + JSON.stringify([l.map(r => r.coat), k]), () => peep(l, k)));

  /* you walk them to the gate. They turn round, whoever's in the carrier has a last look at you, and then they go. Once the gate's shut behind them,
     there's a new painted pebble by the path.
     id: which family. l: who's going home with them. They've already left, as far as the rescue's concerned */
  H.bye = async (id, l) => {
    const run = M.run,
      p = W.player,
      /* theirs are the last ones along the path */
      n0 = M.g.gone.length,
      pebbles = l.map((r, i) => n0 - l.length + i).filter(i => i >= 0 && i < 99),
      [px] = LL.Land.pebbleAt(pebbles[0] || 0),
      h = H.start();
    await M.fade(1);
    if (run !== M.run) return h.end();
    const n = W.npc(id);
    if (n) {
      Object.assign(n, { x: 74, y: 236, dir: 'r', path: null, then: null, talk: null, leaving: 1, ghost: 1, move: 0 });
      n.carry = faces(l, [{}, {}]);
    }
    /* not in front of where the pebble's going */
    Object.assign(p, { x: px > 102 && px < 142 ? px + 22 : 122, y: 242, dir: 'l', path: null, act: '' });
    W.snap();
    L.open({ x: 100, y: 214, z: L.crisp(W.calm ? 1 : 1.5), dim: W.calm ? 0.8 : 0.4 });
    let on = 1,
      t = 0,
      last = performance.now();
    /* a blink, an ear going, and now and then one of each */
    const look = now => {
      if (!on || run !== M.run) return;
      t += (now - last) / 1000;
      last = now;
      if (n)
        n.carry = faces(
          l,
          l.map((r, i) => {
            const f = floor(t * 8 + i * 5) % 23;
            return f === 9 || f === 10 ? { eyes: 'shut' } : f === 15 || f === 17 ? { twitch: 1 } : {};
          })
        );
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
    await M.fade(0);
    h.to(86, 210, 2.2, 1700, 0.85);
    await h.wait(1600);
    if (!h.past) W.hearts(83, 200, 1);
    await h.wait(1000);
    /* and off they go. You wave till they're out of sight */
    if (n && !h.past) {
      n.sp = 56;
      n.path = [[-20, 233]];
      n.then = () => W.gone(id);
      p.act = 'wave';
      h.to(84, 212, 1.8, 2200, 0.7);
      for (let i = 0; i < 40 && W.npc(id) && !h.past; i++) await h.wait(100);
      /* the gate shuts by itself, if it's one that does */
      await h.wait(700);
      p.act = '';
      if (!h.past && pebbles.length) {
        W.refresh();
        pebbles.forEach((i, j) => {
          const [x, y] = LL.Land.pebbleAt(i);
          W.puff(x, y, 3);
          if (x < 330) A.play('pip', 0.5, j * 2);
        });
        await h.wait(1100);
      }
    }
    on = 0;
    W.gone(id);
    if (run === M.run) p.act = '';
    await h.end();
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
