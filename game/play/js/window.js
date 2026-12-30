/* The Lucky Lop: the last look out of the window, every night before bed. This picks which one it is.
   Nobody says anything about it, so it has to be true: something from the day you've had, or something that's on its way.
   The first fourteen nights have a picture each. They're in the plan, in "The first fortnight, day by day". If tonight's isn't true, it's the next thing that is.
   ../window.js draws them. rare.js says when it's a night for shooting stars
   g.pane: the last few, newest last: [which, the day, who it was of] */
(root => {
  const S = root.Sim || require('./sim.js'),
    { hash } = S,
    { floor } = Math;

  const fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), pane: [] });
  S.check = g => {
    const o = check(g);
    g.pane = g.pane || [];
    return o;
  };

  /* the window's in the front of the shed. These are the two runs you can see into from it, one on each side. The rest are too far off, or behind them */
  const RUNS = ['A', 'B'],
    /* a light shows from the next one along as well */
    LIGHTS = ['A', 'B', 'C', 'D'],
    CAKES = ['cup', 'slice', 'whole'],
    KEEP = 12;
  const home = g => g.rab.filter(r => r.pen && !S.away(r)),
    out = g => home(g).filter(r => RUNS.includes(r.pen)),
    /* not long claws, or a knot */
    poorly = r => !!r.ill || S.ails(r).some(S.cantWait),
    empty = g => RUNS.map(id => S.pen(g, id)).find(p => p && !S.inPen(g, p).length),
    fine = w => w === 'sun' || w === 'hot' || w === 'frost',
    full = g => {
      const n = g.day % 28;
      return n > 11 && n < 17;
    };

  /* Every one: is it true? It says what there is to draw, or nothing at all.
     g.day has moved on by now, so d is the day you've just had and the weather is tomorrow's.
     gap: how many nights before it can come round again */
  const L = {
    /* everybody came, and they've left their lanterns */
    lamps: { if: (g, d) => g.fort.lamp === d && {} },
    /* somebody went home today, and there's a pen with nobody in it */
    gone: {
      gap: 2,
      if: (g, d) => {
        const p = g.gone.some(x => x.day === d) && empty(g);
        return p && { pen: p.id };
      }
    },
    /* somebody's not well, so there's a light left on */
    poorly: {
      gap: 3,
      if: g => {
        const r = home(g).find(r => LIGHTS.includes(r.pen) && poorly(r));
        return r && { id: r.id, pen: r.pen };
      }
    },
    /* Brenda's got a mug here now */
    mugs: { gap: 99, if: (g, d) => (g.help || []).some(h => h.k === 'brenda' && h.day === d) && {} },
    /* the land next door. The first time's the day his sign goes up */
    field: { gap: 13, if: g => !!S.landSign(g) && {} },
    /* Sunday: the week you've just had is on the calendar */
    week: { if: (g, d) => S.wd(d) === 0 && d > 7 && !S.calDue(g) && { n: floor(d / 7) } },
    /* your own sign, up for its first night, and somebody else having hers */
    sign: { gap: 99, if: (g, d) => d < 4 && { id: (out(g).find(r => r.pen === 'A') || {}).id, pen: 'A' } },
    /* two eyes. In the new arrivals' pen, that's indoors with you */
    eyes: {
      gap: 3,
      if: (g, d) => {
        const r = home(g).find(r => r.day === d && (r.pen === 'Q' || RUNS.includes(r.pen)));
        return r && { id: r.id, pen: r.pen, n: r.pair ? 2 : 1 };
      }
    },
    /* somebody's bought something, and it's by the door for the morning */
    parcel: {
      gap: 4,
      if: g => {
        const l = g.bun.l.filter(x => x.door && x.wrap);
        return l.length && { l: l.map(x => x.wrap) };
      }
    },
    /* a table, folded up, and what it made */
    table: { gap: 6, if: (g, d) => (g.gs.last === d || g.today.sale) && { n: 1 + (g.homes > 3) + (g.S > 60) } },
    /* you've put something up on your page, and they're all still up */
    phone: {
      gap: 5,
      if: (g, d) => {
        const f = (g.feed || [])[0];
        return f && f.day === d && { n: S.under(g, f).l.length };
      }
    },
    cakes: {
      gap: 5,
      if: (g, d) => {
        const l = g.made.filter(m => m.day === d && CAKES.includes(m.k)).map(m => m.k);
        return (l.length || g.beats.bakes === d) && { l: l.length ? [...new Set(l)] : ['cup'] };
      }
    },
    /* what's coming in the morning. You can see it in the sky whichever picture it is. These are only about that */
    clouds: { gap: 2, if: (g, d, w) => w === 'rain' && {} },
    snow: { gap: 2, if: (g, d, w) => w === 'snow' && {} },
    frost: { gap: 3, if: (g, d, w) => w === 'frost' && {} },
    moon: { gap: 6, if: (g, d, w) => fine(w) && full(g) && {} },
    /* falls: once in a while, when you're doing well, one of them does */
    stars: {
      gap: 3,
      if: (g, d, w) => fine(w) && !full(g) && { falls: g.trust >= 3.5 && d > 14 && hash(g.seed, d, 47) < 0.3 ? 1 : 0 }
    },
    /* somebody who's made themselves at home: flat out on their side, or two of them in a heap */
    asleep: {
      gap: 1,
      if: (g, d) => {
        const l = out(g).filter(r => !poorly(r) && !r.edge && r.day < d && (r.hearts >= 1 || r.day < d - 2)),
          seen = g.pane.filter(x => x[0] === 'asleep').map(x => x[2]),
          r = l
            .map(r => [seen.lastIndexOf(r.id), hash(g.seed, d, r.day + r.name.length), r])
            .sort((a, b) => a[0] - b[0] || a[1] - b[1])[0];
        /* how: 1 curled up in the doorway, the first few nights. 2 flat out in the open, once it's home */
        return r && { id: r[2].id, pen: r[2].pen, n: r[2].pair ? 2 : 1, how: d - r[2].day > 2 ? 2 : 1 };
      }
    },
    /* somebody who lives round here, going past. It's who the night camera sees */
    passing: {
      gap: 4,
      if: (g, d, w) => {
        const l = ['hedgehog', 'owl', S.metOn(g, 'pemberton') && 'cat'].filter(Boolean),
          was = g.pane.filter(x => x[0] === 'passing').map(x => x[2]);
        return d > 14 && w !== 'rain' && { who: l.sort((a, b) => was.lastIndexOf(a) - was.lastIndexOf(b))[0] };
      }
    }
  };
  /* what's happened comes before what hasn't, in this order */
  const TODAY = ['lamps', 'gone', 'poorly', 'mugs', 'week', 'eyes', 'parcel', 'table', 'phone', 'cakes'],
    /* and these are for a night when nothing has. Whichever it was longest ago */
    ANY = ['clouds', 'snow', 'frost', 'moon', 'stars', 'asleep', 'passing', 'field'],
    FIRST = {
      2: 'sign',
      3: 'parcel',
      4: 'clouds',
      5: 'asleep',
      6: 'cakes',
      7: 'table',
      8: 'week',
      9: 'stars',
      10: 'gone',
      11: 'phone',
      12: 'field',
      13: 'mugs',
      14: 'lamps'
    };
  S.PANES = Object.keys(L);
  /* who's out on the grass watching it too: whoever's most at home, and whoever they live with */
  S.starry = g => {
    const l = out(g).filter(r => !r.edge),
      [top] = [...l].sort((a, b) => b.hearts - a.hearts);
    return top
      ? { pen: top.pen, l: [top, ...l.filter(r => r.pen === top.pen && r !== top)].map(r => r.id) }
      : { pen: 'A', l: [] };
  };

  /* tonight's: { k: which, w: tomorrow's weather, d: the day you've just had, and whatever there is to draw }. The day's already moved on */
  S.lastLook = g => {
    const d = g.day - 1,
      w = S.weather(g).k,
      last = k => g.pane.reduce((n, x) => (x[0] === k ? x[1] : n), -99),
      is = k => L[k].if(g, d, w),
      done = (k, o) => ({ k, w, d, ...o }),
      f = S.newOrder(g) && FIRST[d],
      o = f && is(f);
    if (o) return done(f, o);
    /* once in a very long while, a sky full of them (rare.js). Not on a night when somebody's ill, or everybody's left their lanterns */
    if (S.rareOn(g, 'fall') && !is('lamps') && !g.rab.some(poorly)) return done('stars', { falls: 24, ...S.starry(g) });
    for (const k of TODAY) {
      const o = d - last(k) > (L[k].gap || 0) && is(k);
      if (o) return done(k, o);
    }
    /* and not the one that's down for tomorrow */
    const l = ANY.filter(k => d - last(k) > L[k].gap && !(S.newOrder(g) && k === FIRST[d + 1]))
      .map(k => [k, is(k)])
      .filter(x => x[1])
      .sort(
        (a, b) => last(a[0]) - last(b[0]) || hash(g.seed, d, ANY.indexOf(a[0])) - hash(g.seed, d, ANY.indexOf(b[0]))
      );
    return l.length ? done(...l[0]) : done('sky', {});
  };
  S.looked = (g, o) => {
    if (o.falls > 1) S.rareSeen(g, 'fall');
    g.pane = [...g.pane, [o.k, o.d, o.id || o.who || 0]].slice(-KEEP);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
