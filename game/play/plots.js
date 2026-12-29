/* The Lucky Lop: the rabbits' own stories, as you see them, and the habits that show what each of them is like.
   A story bit is only ever something to look at: a small bubble over the run once the jobs there are done. If you walk past, it waits */
(LL => {
  const W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    { max, min, hypot, random } = Math,
    G = () => M.g,
    /* how big a thing is in a run, next to a rabbit in a run */
    K = 0.4;

  /* ---------- habits ----------
     Watch a run for a minute and you can tell who lives there: the digger digs, and the shy one looks at you from behind the hay.
     Each gives back a list of [what to do, how likely] for a rabbit who is deciding what to do next */
  const pick = l => l[(random() * l.length) | 0],
    say = (b, t) => W.say(b.x, b.y - 24, t, '#fff2b0'),
    straw = () =>
      W.spr('strawbit', () => LL.thing(7, 4, p => p.line(1, 2, 5, 1, '#f0cf73').line(1, 1, 4, 2, '#d5a946')));
  const HABIT = {
    digger: (b, q) => () => {
      const x = b.x > (q.x0 + q.x1) / 2 ? q.x1 - 8 : q.x0 + 8;
      b.go(x, q.y1 - 3, 0, () => {
        b.flip = x > (q.x0 + q.x1) / 2 ? 0 : 1;
        b.pose = 'eat';
        b.dig = 1;
        b.t = 4 + random() * 4;
        W.puff(b.x + (b.flip ? -9 : 9), b.y, 3);
      });
    },
    shy: (b, q) => () =>
      b.go(q.hay[0] - 5, q.hay[1] - 1, 0, () => {
        b.flip = 0;
        b.pose = 'front';
        b.t = 5 + random() * 3;
      }),
    greedy: (b, q, p) => () => {
      const x = max(q.x0, min(q.x1, p.x));
      b.go(x, q.y1, hypot(b.x - x, 0) > 34, () => {
        b.pose = pick(['stand', 'front']);
        b.t = 1.6 + random();
      });
    },
    bossy: (b, q) => () =>
      b.go((q.x0 + q.x1) / 2, q.y1 - 2, 0, () => {
        b.pose = 'stand';
        b.t = 3.4;
        if (random() < 0.5) {
          say(b, 'thump');
          W.puff(b.x, b.y, 3);
        }
      }),
    cuddly: (b, q, p) => () => {
      const m = b.r.pair && W.buns[b.r.pair],
        near = hypot(p.x - b.x, p.y - b.y) < 130,
        [x, y] = m && !near ? [m.x + (b.x < m.x ? -10 : 10), m.y + 0.5] : [max(q.x0, min(q.x1, p.x)), q.y1];
      b.go(x, y, 0, () => {
        b.flip = (m && !near ? m.x : p.x) < b.x ? 1 : 0;
        b.pose = pick(['half', 'happy', 'loaf']);
        b.t = 6;
        if (b.r.hearts > 1.5 && random() < 0.5) W.hearts(b.x, b.y - 16, 1);
      });
    },
    zoomy: (b, q) => () => {
      const l = [
          [q.x0, q.y0],
          [q.x1, q.y0],
          [q.x1, q.y1],
          [q.x0, q.y1]
        ],
        n = 5 + ((random() * 5) | 0),
        lap = i => () => (i >= n ? b.binky() : b.go(...l[i % 4], 1, lap(i + 1)));
      lap(0)();
    },
    thinker: (b, q) => () =>
      b.go(q.x1, q.y1, 0, () => {
        b.flip = 0;
        b.pose = 'stand';
        b.t = 4 + random() * 3;
        if (random() < 0.4) say(b, 'hm');
      }),
    clumsy: (b, q) => () =>
      b.go(q.x0 + random() * (q.x1 - q.x0), q.y0 + random() * (q.y1 - q.y0), 1, () => {
        b.pose = 'flop';
        b.t = 2.6;
        W.puff(b.x, b.y, 6);
        say(b, 'oof');
      }),
    messy: (b, q) => () =>
      b.go(q.hay[0] - 15, q.hay[1] + 7, 0, () => {
        b.flip = 0;
        b.pose = 'munch';
        b.t = 4;
        const mp = W.mapNo;
        for (let i = 0; i < 4; i++)
          setTimeout(
            () => {
              if (W.mapNo === mp && b.pose === 'munch')
                W.toss(
                  straw(),
                  q.hay[0],
                  q.hay[1] - 8,
                  q.x0 + random() * (q.x1 - q.x0),
                  q.y0 + random() * (q.y1 - q.y0)
                );
            },
            500 + i * 620
          );
      }),
    chatty: b => () => {
      b.pose = 'front';
      b.t = 3;
      say(b, pick(['honk', 'honk honk', 'oink']));
    }
  };
  W.own = (b, q, id) => {
    const r = b.r,
      p = W.player,
      t = things[id],
      l = [],
      h = HABIT[r.trait],
      d = hypot(p.x - b.x, p.y - b.y);
    if (h && !q.inside && (r.hearts > 0.4 || r.trait === 'shy')) {
      const near = d < 150;
      l.push([
        h(b, q, p),
        { greedy: near ? 7 : 0.4, shy: near ? 6 : 1, cuddly: near ? 4 : 1.4, bossy: near ? 3 : 1.6 }[r.trait] || 2
      ]);
    }
    /* whatever their story has left in the run */
    if (t && t.id === r.id && !t.own)
      l.push([
        () =>
          b.go(t.x, t.y, 0, () => {
            b.flip = 0;
            b.pose = t.pose;
            b.t = 9;
            b.into(t.n, K);
          }),
        5
      ]);
    return l;
  };

  /* ---------- what is in the runs ---------- */
  const things = {},
    /* where in the run it goes, as a share of the way across and down. Some have a place of their own */
    AT = {
      hay1: [0.42, 0.1],
      hay2: [0.45, 0.5],
      hay3: [0.45, 0.85],
      chair: [0.5, 1.75],

      mess: [0.42, 0.5]
    },
    /* things to look at, and not to get into */
    LOOK = ['chair', 'can2', 'hole1', 'post2'],
    /* only for the close-up: the run has a door of its own */
    CLOSE = ['latch'],
    POSE = {
      box0: 'half',
      box1: 'loaf',
      blanket: 'loaf',
      barrow: 'shut',
      nest: 'loaf',
      can: 'shut',
      post: 'loaf',
      mess: 'side'
    };
  let list = [],
    clock = 9,
    run = -1;
  const look = g => {
    list = g.opening >= 9 && !UI.onTitle ? S.plotToday(g) : [];
    const on = {};
    if (W.scene && W.scene.id === 'yard' && g.opening >= 9)
      for (const r of g.rab) {
        if (!r.pen || S.isQuar(r.pen) || r.q || S.away(r) || on[r.pen]) continue;
        const n = S.isOut(g, r) ? '' : S.plotThing(g, r);
        if (!n || !LL.PROPS[n] || CLOSE.includes(n)) continue;
        const q = W.boxOf(r.pen),
          [u, v] = AT[n] || [0.79, 0.5];
        on[r.pen] = {
          key: r.id + n,
          id: r.id,
          n,
          scene: 'yard',
          k: K,
          coat: n === 'bucket2' ? r.coat : null,
          pose: POSE[n] || 'loaf',
          own: LOOK.includes(n),
          x: q.x0 + (q.x1 - q.x0) * u,
          y: q.y0 + (q.y1 - q.y0) * v
        };
      }
    for (const id in things)
      if (!on[id] || on[id].key !== things[id].key) {
        W.things = W.things.filter(e => e !== things[id]);
        const b = W.buns[things[id].id];
        if (b) b.into();
        delete things[id];
      }
    for (const id in on)
      if (!things[id]) {
        things[id] = on[id];
        /* when you walk in, they are already in it */
        const b = W.buns[on[id].id];
        if (b && !on[id].own && !b.hidden && !b.hops.length) {
          b.x = on[id].x;
          b.y = on[id].y;
          b.flip = 0;
          b.pose = on[id].pose;
          b.t = 6;
          b.into(on[id].n, K);
        }
      }
    for (const id in things) if (!W.things.includes(things[id])) W.things.push(things[id]);
  };
  P.plotTick = dt => {
    const g = G();
    if (!g || !W.scene || W.scene.away) return;
    if (run !== M.run) {
      run = M.run;
      for (const k in things) delete things[k];
      W.things = [];
      clock = 9;
    }
    if ((clock += dt) < 0.5) return;
    clock = 0;
    look(g);
  };
  P.plotSoon = () => (clock = 9);
  /* is there a bit of a story to see in this run? */
  P.plotIn = p => {
    const x = S.isQuar(p.id) || p.id === 'ivy' ? null : list.find(x => x.r.pen === p.id);
    return x && G().rab.includes(x.r) && !S.jobs(G(), p).length ? x : null;
  };

  /* ---------- the page ---------- */
  P.plot = id => {
    const g = G(),
      r = S.rabbit(g, id),
      i = r ? S.plotPart(g, r) : -1;
    if (i < 0) return P.pen(r ? r.pen : 'A');
    const o = S.plotTell(g, r, i),
      { btn, stage } = P.h;
    let st;
    const page = (html, answers = '') =>
        `<div class="cols plot"><div><div class="stage"></div></div><div class="gap">${html}</div></div>${answers ? `<div class="plot-a">${answers}</div>` : ''}`,
      draw = pan => {
        st = stage(pan.querySelector('.stage'), [r], 'run');
        st.prop = o.prop;
        st.all(o.pose);
        if (o.pose === 'hop1') st.jump = 1;
      };
    /* what you see and what you can do about it, and then, on the same page, what comes of it */
    const h = UI.open({
      title: o.n,
      icon: 'paw',
      w: 50,
      draw,
      html: page(
        o.t.map(t => `<p>${t}</p>`).join(''),
        o.a
          .map((a, k) => btn('tale', a[0], a[1], 'soft', `data-v="${k}" data-q="none" ${a[2] ? 'disabled' : ''}`))
          .join('')
      ),
      on: {
        tale(v) {
          if (h.did) return;
          h.did = 1;
          const e = S.plotDo(g, r, i, +v);
          h.set({
            html: page(`<p class="soft-t">${o.a[v][0]}</p><p class="big">${e.t}</p>`),
            foot: btn('close', WORDS.plots.getOn),
            on: {}
          });
          A.play(e.end ? 'good' : 'heart');
          st.love(e.end ? 6 : 3);
          h.pan.querySelector('footer button').focus({ preventScroll: true });
          W.min = max(W.min, g.min - 30);
          P.plotSoon();
          UI.hud(1);
          M.save();
        }
      }
    });
    return h;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
