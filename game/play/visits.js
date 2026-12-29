/* The Lucky Lop: Ivy turns up. When you have just finished something she hops over and sits down next to you, with whatever she
   has got hold of. A line says what she is up to, and that is all: no page opens, and nothing stops. Press on her to see it properly,
   or walk away. How often she comes, and which one it is, is worked out in js/visits.js */
(LL => {
  const W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    { hypot, max } = Math,
    G = () => M.g,
    /* how big a thing is next to her in the yard */
    K = 0.5,
    /* how long she waits for you, in real seconds, and how far off is walking away */
    WAITS = 26,
    FAR = 120;
  let due = null,
    on = null;

  /* you have just finished something. Gives back 1 if she is on her way because of it */
  P.pop = (at, ctx = {}) => {
    const g = G();
    if (!g || on || due || UI.onTitle || M.ending || !S.popNow(g, at)) return 0;
    due = { at, ctx, day: g.day, until: g.min + 45, run: M.run, from: [W.player.x, W.player.y] };
    return 1;
  };
  P.popOn = () => on && on.st !== 'over';
  /* or on her way */
  P.popDue = () => !!(due || on);
  /* can she come? Not if the phone is ringing, somebody is waiting, it is late, or she is in the other place */
  const free = g => {
    const b = W.ivy,
      o = W.scene && W.scene.id;
    return (
      b &&
      (o === 'office' ? !W.ivyOut : o === 'yard' && W.ivyOut) &&
      !W.ivyBusy &&
      !W.ivyRide &&
      !W.ivyAway &&
      !M.task &&
      !M.working &&
      !M.round &&
      !M.shut() &&
      !g.call &&
      !g.wait &&
      !g.door &&
      g.min < S.END - 30 &&
      !W.npcs.some(n => n.where === o && n.talk)
    );
  };
  /* a clear bit of ground next to you, on her side if there is one */
  const beside = (b, wide) => {
    const p = W.player,
      s = b.x < p.x ? -1 : 1,
      n = wide ? 58 : 44;
    for (const [x, y] of [
      [s * n, 6],
      [-s * n, 6],
      [s * n, -10],
      [-s * n, -10],
      [s * n, 22],
      [-s * n, 22],
      [0, 34]
    ])
      if (!W.hit(p.x + x, p.y + y) && !W.hit(p.x + x * 1.3, p.y + y)) return [p.x + x, p.y + y];
    return null;
  };
  const say = (t, secs) => P.caption(UI.bunny({ id: 'ivy' }, 'front', 0.5), t, secs, W.ivy);
  const fill = t => t.replace(/\{n\}/g, on.ctx.n || '');
  const drop = () => {
    W.things = W.things.filter(e => e !== on.thing);
    const b = W.ivy;
    if (b) {
      b.into();
      b.t = 3;
    }
    W.ivyBusy = 0;
    on = null;
  };
  const come = () => {
    const b = W.ivy,
      to = on.x.door ? [W.OPLACE.door[0], W.OPLACE.door[1] - 8] : beside(b, on.wide),
      me = on;
    if (!to || on.tries++ > 3) return drop();
    const q = W.route(W.scene, b.x, b.y, ...to) || [];
    if (!q.length) return drop();
    const quick = hypot(b.x - to[0], b.y - to[1]) > 200,
      step = i => () => {
        if (on !== me) return;
        if (i >= q.length) return here(me);
        b.go(q[i][0], q[i][1], 0, step(i + 1));
        if (quick) {
          b.hd = 0.24;
          b.rest = 0.01;
        }
      };
    step(0)();
  };
  const here = me => {
    const b = W.ivy,
      p = W.player,
      x = on.x;
    /* you had moved on by the time she got there, so she comes after you */
    if (!x.door && hypot(p.x - b.x, p.y - b.y) > 86) return come();
    b.flip = b.x > p.x ? 1 : 0;
    b.pose = x.p === 'nap' ? 'shut' : x.p;
    b.t = 999;
    if (x.o) {
      b.into(x.o, K);
      on.thing = { n: x.o, scene: W.scene.id, k: K, x: b.x, y: b.y, flip: b.flip };
      W.things.push(on.thing);
    }
    me.st = 'here';
    me.t = 0;
    me.seen = 1;
    S.popSeen(G(), x);
    A.play('step');
    say(fill(x.d), 8);
  };
  /* you went away, or never looked: that is carrying on, and she has a view on that too */
  const leave = quiet => {
    const o = S.popDo(G(), on.x, 'c');
    on.st = 'over';
    on.t = 0;
    if (!quiet) say(fill(o.t), 6);
  };
  P.popTick = dt => {
    const g = G(),
      b = W.ivy;
    if (on) {
      if (on.run !== M.run || on.map !== W.mapNo || !b || !W.scene || W.scene.away || W.ivyAway) {
        if (on.run === M.run && on.st === 'here') S.popDo(g, on.x, 'c');
        return drop();
      }
      on.t += dt;
      if (on.st === 'here') {
        const d = hypot(W.player.x - b.x, W.player.y - b.y);
        if (d > FAR && !on.x.door) leave();
        else if (on.t > WAITS || g.min >= S.END - 10) leave(1);
      } else if (on.st === 'over' && on.t > 5) drop();
      else if (on.st === 'come' && on.t > 14) drop();
      return;
    }
    if (!due) return;
    if (due.run !== M.run || due.day !== g.day || g.min > due.until) return (due = null);
    if (!free(g) || (W.player.move && !M.waiting)) return;
    const x = S.popPick(g, due.at, W.scene.id, due.ctx);
    if (x) {
      const t = LL.PROPS[x.o];
      on = {
        x,
        ctx: due.ctx,
        from: due.from,
        run: M.run,
        map: W.mapNo,
        st: 'come',
        t: 0,
        tries: 0,
        wide: t && t.front && !t.back && !t.up
      };
      W.ivyBusy = 1;
      come();
    }
    due = null;
  };
  /* what the button does while she is there. She only gets the big one if you have stayed where you were: if you have set off to do
     something else, that keeps the big button, and hers is the small one, so nothing changes under your thumb */
  P.popSpot = () => {
    if (!on || on.st !== 'here') return null;
    const b = W.ivy,
      p = W.player,
      still = hypot(p.x - on.from[0], p.y - on.from[1]) < 16;
    return {
      id: 'pop',
      at: [b.x, b.y + 4],
      r: 78,
      first: still ? 1 : 0,
      soft: still ? 0 : 1,
      label: WORDS.visits.whatIsIvyDoing,
      icon: 'paw',
      do: P.popLook
    };
  };
  P.popLook = async () => {
    const g = G(),
      me = on,
      b = W.ivy;
    if (!me || me.st !== 'here') return;
    const no = S.popLeaf(g) < 1,
      leaf = D.TREATS[S.treats(g)[0]].n;
    P.capOff();
    me.st = 'ask';
    const v = await UI.tell(fill(me.x.d), [
      [WORDS.visits.sitWithHer, WORDS.visits.tenMinutes],
      [WORDS.visits.giveHerALeaf, no ? WORDS.visits.sheHasHadTwo : leaf, '', no],
      [WORDS.visits.carryOn, WORDS.visits.youJustDid]
    ]);
    if (on !== me || me.run !== M.run) return;
    const k = v === 0 ? 's' : v === 1 ? 'l' : 'c';
    me.st = 'here';
    if (k === 'c') return leave();
    const o = S.popDo(g, me.x, k);
    if (k === 's') {
      W.player.dir = b.x > W.player.x ? 'r' : 'l';
      if (!M.waiting) {
        W.player.act = 'sit';
        W.player.actT = 0;
      }
      A.play('purr');
      W.hearts(b.x, b.y - 24, 3);
    } else {
      A.play('greens');
      W.hearts(b.x, b.y - 24, 1);
      W.toss(
        W.spr('popleaf', () => LL.greens()),
        W.player.x,
        W.player.y - 28,
        b.x,
        b.y - 10
      );
    }
    W.min = max(W.min, g.min - 20);
    await UI.tell(fill(o.t));
    if (on !== me || me.run !== M.run) return;
    if (k === 's' && !M.waiting && W.player.act === 'sit') W.player.act = '';
    me.st = 'over';
    me.t = 0;
    UI.hud(1);
    M.save();
  };
  void D;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
