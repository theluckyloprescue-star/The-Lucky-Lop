/* The Lucky Lop: rabbits who know you. Walk past a run, and whoever trusts you comes to the wire, stands up to have a look at you, and goes along it with you.
   Whoever doesn't yet watches you over the top of the hay. In between, they stop what they're doing and look round.
   It's all down to their hearts: there's nothing to learn, nothing to tap, and nobody says anything about it.
   world.js asks this file first, before a rabbit thinks about anything else it might like to do */
(LL => {
  const W = LL.World,
    S = globalThis.Sim,
    { abs, hypot, max, min, random } = Math,
    T = (LL.Trust = {});
  /* how many hearts before they'd come over. Some need more talking round than others, and some would do it for a biscuit */
  const COMES = { shy: 3.2, greedy: 1.9, cuddly: 2.1 },
    comes = r => COMES[r.trait] || 2.5,
    HIDES = 1.2,
    /* how near you've got to be, and how far off before it counts as going away */
    NEAR = 66,
    GONE = 104;
  /* from you to the nearest bit of their wire */
  const off = q =>
    hypot(
      max(q.x0 - 14 - W.player.x, 0, W.player.x - q.x1 - 16),
      max(q.y0 - 38 - W.player.y, 0, W.player.y - q.y1 - 12)
    );
  /* they like you, but it's greens */
  const eating = (g, r) => {
    const j = (S.pen(g, r.pen) || {}).j || {},
      m = max(j.greens || 0, j.greens2 || 0);
    return m && g.min - m < 40;
  };
  /* every time the picture moves on, for everybody in it. b.you is what this one makes of you being there */
  T.notice = b => {
    const q = b.box,
      r = b.r;
    if (!q || q.play || !b.brain || !W.player) return;
    const d = off(q);
    if (d > GONE || W.nobody) {
      b.you = null;
      return;
    }
    if (b.you || d > NEAR || b.hidden) return;
    const g = W.g,
      first = b.saw !== g.day;
    b.saw = g.day;
    /* 1: coming over. -1: behind the hay. 2: only looking. 0: not just now, thank you */
    b.you = {
      k:
        r.hearts >= comes(r)
          ? random() < (first ? 0.96 : 0.55) + (r.hearts - 3) * 0.12 && !eating(g, r)
            ? 1
            : 2
          : r.hearts < HIDES
            ? -1
            : 2,
      t: 0
    };
    /* nobody gets up from a proper flop for you, and somebody asleep's left asleep. A cardboard box is as good as the hay for watching you from,
       and you'd have to like somebody to get out of one. Everybody else looks up, though not all at once */
    if (b.pose === 'flop' || b.pose === 'shut' || b.bk > 0 || (b.up && b.you.k !== 1)) return;
    b.t = min(b.t, (r.trait === 'thinker' ? 0.7 : 0.08) + random() * 0.45);
    /* already off somewhere, but only for the walk */
    if (b.idle && b.hops.length) {
      b.hops.length = 1;
      b.then = () => (b.t = 0.15);
    }
  };
  /* where along the wire: next to you, never behind your head. Whoever's in with them takes the other side */
  const along = (b, q) => {
    const P = W.player,
      m = b.r.pair && W.buns[b.r.pair],
      side =
        m && m.you && m.you.k === 1 && m.you.x
          ? m.you.x < P.x
            ? 1
            : -1
          : abs(b.x - P.x) < 6
            ? b.flip
              ? 1
              : -1
            : b.x < P.x
              ? -1
              : 1,
      /* the runs outside have a post up the middle, and it'd be right across their face */
      mid = (q.x0 + q.x1) / 2,
      at = s => {
        const x = max(q.x0, min(q.x1, P.x + s * 19));
        return !q.inside && abs(x - mid) < 11 ? mid + (x < mid ? -11 : 11) : x;
      };
    return abs(at(side) - P.x) < 12 ? at(-side) : at(side);
  };
  /* what they do about it. 1 if that's settled what this rabbit's up to */
  T.brain = (b, q) => {
    const y = b.you,
      r = b.r,
      P = W.player;
    if (!y || !y.k) return 0;
    if (y.k === 2) {
      y.k = 0;
      b.flip = P.x < b.x ? 1 : 0;
      b.pose = 'front';
      b.t = 2 + random() * 2;
      return 1;
    }
    /* been here long enough. They won't be back till you've been away and come past again. But if you're somebody they'd trust with anything,
       and life's good, they might just lie down where they are */
    if (y.t > y.long) {
      const c = y.k > 0 && r.hearts > 3.4 && r.well > 60 ? random() : 1;
      y.k = 0;
      if (c > 0.5) return 0;
      if (c < 0.2) b.binky();
      else {
        b.pose = 'flop';
        b.t = 7;
        W.moment(b, 'flop');
      }
      return 1;
    }
    y.long = y.long || 8 + random() * 5;
    if (y.k < 0) {
      const m = r.pair && W.buns[r.pair],
        X = q.hay[0] + (m && m.you && m.you.k < 0 ? (r.id < m.r.id ? -7 : 9) : 1),
        Y = q.hay[1] - 10;
      if (hypot(b.x - X, b.y - Y) > 4) {
        b.go(X, Y, 1, () => {
          b.flip = P.x < b.x ? 1 : 0;
          b.pose = 'front';
          b.t = 0.6;
        });
        return 1;
      }
      b.pose = 'front';
      b.t = 0.6;
      y.t += 0.4;
      return 1;
    }
    const X = along(b, q),
      /* in the office there's a clipboard hung on the front, so they stop a bit short of it */
      Y = q.inside ? q.y1 - 13 : q.y1;
    y.x = X;
    if (abs(b.x - X) > 11 || abs(b.y - Y) > 4) {
      b.go(X, Y, r.trait === 'zoomy' || r.trait === 'greedy' || P.move || abs(b.x - X) > 45, () => {
        b.t = 0;
        /* the very first time, ever */
        if (!r.came) {
          r.came = W.g.day;
          W.hearts(b.x, b.y - 30, 1);
          if (W.sound) W.sound('purr', b);
        }
      });
      return 1;
    }
    b.flip = P.x < b.x ? 1 : 0;
    b.pose = 'stand';
    b.t = 0.3;
    y.t += 0.3;
    return 1;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
