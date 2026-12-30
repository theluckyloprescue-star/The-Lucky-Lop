/* The Lucky Lop: the last look out of the window, before every morning. The lamp goes off, the yard comes clear, and there's one thing to see.
   js/window.js says which thing it is, and it's always true. windowart.js paints the room, and windowyard.js paints your own yard as it really is from in here.
   There are no words in it and nothing to do. It ends by itself after a few seconds, or as soon as you touch anything */
(LL => {
  const { Px, rnd } = LL,
    W = LL.World,
    M = LL.Main,
    UI = LL.UI,
    P = LL.Panels,
    Snd = LL.Audio,
    T = LL.paneArt,
    S = globalThis.Sim,
    D = globalThis.LD,
    { round, floor, sin, min, max, abs } = Math;

  /* when things happen, in seconds. off: the lamp. open: the window. end: that's it for today */
  const AT = { off: 1.3, open: 2.1, wide: 1.1, end: 8.2, calm: 5.5, up: 4.5, fell: 20 },
    ease = v => 1 - (1 - min(1, max(0, v))) ** 3,
    slow = v => ((v = min(1, max(0, v))), v * v * (3 - 2 * v)),
    lerp = (a, b, v) => a + (b - a) * v,
    wet = w => w === 'rain' || w === 'snow',
    /* what the night does to the colour of a thing indoors */
    NIGHT = [0.4, 0.46, 0.76];

  const spr = (k, f) => W.spr('pane:' + k, f),
    /* light, laid on top. Warm unless it says so */
    pool = (r, tint = [255, 200, 120]) =>
      spr('pool' + r + tint, () => {
        const p = new Px(r * 2, r * 2),
          c = '#' + tint.map(v => v.toString(16).padStart(2, '0')).join('');
        for (let y = 0; y < r * 2; y++)
          for (let x = 0; x < r * 2; x++) {
            const v = T.step(1 - Math.hypot(x - r + 0.5, y - r + 0.5) / r, x, y, 7);
            if (v > 0) p.set(x, y, c, v);
          }
        return p;
      }),
    shine = (x, c, X, Y, a) => {
      if (a <= 0) return;
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = min(1, a);
      x.drawImage(c, round(X - c.width / 2), round(Y - c.height / 2));
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
    },
    /* the same thing, by moonlight. It gets its own copy, so the daytime one's left alone */
    night = (k, f, tint = NIGHT, up = 0.24) =>
      spr('n:' + k + tint, () => {
        let p = f();
        if (!p.d) {
          const q = new Px(p.width, p.height);
          q.d.set(p.getContext('2d').getImageData(0, 0, p.width, p.height).data);
          p = q;
        }
        return T.bake(p, 0, 0, () => tint, up);
      });

  /* ---------- where you're looking ----------
     The window's in the front of the shed, on the right of the door from in here, and it looks straight down the yard. You can only see what's really in front of it.
     turn: how far round to the right you're looking, in degrees. hz: how far down the window the horizon is. up: how far you look up, once you've seen what there is on the grass */
  const look = (q, o) => {
    const at = v => round(q.oh * v),
      /* the first run's along the front to the right, and the second one's to the left */
      side = { A: 1, B: -1, C: 1, D: -1 }[o.pen] || 0;
    if (o.falls > 1) return { turn: [-16, 54, -58].at(side), hz: at(0.8), up: at(0.48) };
    if (o.k === 'field') return { turn: S.landSign(W.g) === 'meadow' ? -64 : -6, hz: at(0.47) };
    if (side && o.k !== 'stars')
      return { turn: o.k === 'sign' ? 50 : { A: 54, B: -58, C: 60, D: -66 }[o.pen], hz: at(0.42) };
    return { turn: o.who === 'owl' ? 5 : -18, hz: at(o.k === 'stars' || o.k === 'moon' ? 0.6 : 0.47) };
  };
  /* who's where in a run, in the bit of it you can see from here: across, and how far down the yard. curl: by the way in to the hide, or the tunnel if you've got them */
  const IN = {
      A: {
        curl: [
          [291, 185],
          [311, 185]
        ],
        flat: [350, 181],
        back: [
          [318, 190],
          [322, 177]
        ]
      },
      B: {
        curl: [
          [596, 187],
          [596, 187]
        ],
        flat: [592, 183],
        back: [
          [596, 185],
          [594, 171]
        ]
      }
    },
    /* two eyes, in the dark */
    PEEP = {
      A: [
        [279, 183, 5],
        [306, 181, 8]
      ],
      B: [
        [609, 183, 5],
        [602, 181, 8]
      ]
    },
    /* somebody poorly, and the light that's left on for them */
    ILL = { A: [352, 184], B: [594, 189], C: [214, 184], D: [740, 186] },
    LIGHT = { A: [348, 194], B: [592, 195], C: [218, 193], D: [735, 194] },
    /* how big a lantern is out there */
    LAMP = 0.62,
    /* the hills come up this far over the horizon */
    SKY = 18,
    /* the night everybody leaves one: down both sides of the path to Ivy's cushion, and then along the grass by the other one */
    LANTERNS = [
      [461, 250],
      [495, 250],
      [459, 274],
      [492, 274],
      [457, 298],
      [489, 298],
      [454, 322],
      [486, 322],
      [524, 246],
      [576, 246],
      [604, 246],
      [430, 246],
      [632, 246],
      [660, 246],
      [688, 246]
    ];

  /* ---------- the scene ---------- */
  const scene = (o, quick) => {
    /* what there is to hear out there, once each */
    const ears = [],
      heard = new Set(),
      hear = (k, v, n) => {
        if (heard.has(k + n)) return;
        heard.add(k + n);
        ears.push([k, v, n]);
      };
    const g = W.g,
      se = D.SEASONS[S.season(g.day)],
      dull = T.dull(o.w),
      /* you'd only open it if it was fit to */
      shut = wet(o.w) || o.w === 'frost' || se === 'winter',
      kept = new Map();
    let q = null,
      v = null,
      size = '',
      /* the yard, and whether it's all been painted yet */
      V = null,
      ready = 0,
      t0 = null;
    const keep = (k, f) => {
        if (!kept.has(k)) kept.set(k, f());
        return kept.get(k);
      },
      /* a thing indoors, painted by the lamp and by the moon. X, Y: its bottom middle */
      both = (k, f, X, Y) =>
        keep('b:' + k, () => {
          const p = f(),
            x = round(X - p.w / 2),
            y = round(Y - p.h + 1);
          return {
            x,
            y,
            w: p.w,
            h: p.h,
            m: T.bake(p, x, y, T.moonlight(q, dull), 0.3).canvas(),
            l: T.bake(p, x, y, T.lamplight(q, lampAt()), 0.12).canvas()
          };
        }),
      /* which end of the sill the lamp's on: the other one from what you're looking at */
      lampSide = o.k === 'phone' || o.k === 'sign' || (o.pen === 'A' && o.k !== 'stars') ? 0 : 1,
      lampAt = () => [lampSide ? q.ox + q.ow - 22 : q.ox + 22, q.sill - 24];

    /* anything out there that isn't the yard's own, at the size it'd be from here and in whatever light there is on it.
       f gets how many times its own size it is. X, Z: where its feet are. up: how far off the ground. moon: how much more of the moon there is on it, 0 to 1 */
    const out = (k, f, X, Z, big = 1, up = 0, moon = 0) => {
      const [a, b, far] = V.at(X, Z, up),
        s = V.f / far,
        c = keep('o:' + k, () => {
          const p = f(s * big);
          return T.bake(
            { w: p.W || p.w, h: p.H || p.h, d: p.d },
            0,
            0,
            () => V.tint(X, Z, up + 5).map((v, i) => lerp(v, max(v, [0.74, 0.8, 1.06][i]), dull ? moon * 0.5 : moon)),
            dull ? 0.08 : 0.16
          ).canvas();
        });
      return { c, x: round(a - c.width / 2), y: round(b - c.height + s * big), s, far, a, b };
    };
    const drawn = f => s => LL.paneYard.sized(f, s),
      /* somebody asleep, going up and down a bit. The wood and the wire that's nearer than they are goes back on top */
      bun = (x, r, pose, [X, Z], t, flip, more) => {
        const k = r.id + pose,
          i = W.calm ? 0 : floor(t / 1.5 + (flip ? 0.5 : 0)) % 2,
          at = j =>
            out(
              k + j,
              s => {
                const p = LL.rabbit(r.coat, pose, 0.64 * s, more);
                if (flip) {
                  const m = new Px(p.w, p.h);
                  m.blit(p, 0, 0, 1);
                  return j ? T.breathe(m) : m;
                }
                return j ? T.breathe(p) : p;
              },
              X,
              Z,
              1,
              0,
              0.7
            ),
          u = at(i);
        shine(x, pool(round(17 * u.s), [84, 108, 176]), u.a, u.b - 5 * u.s, dull ? 0.16 : 0.42);
        x.drawImage(u.c, u.x, u.y);
        return u.far;
      },
      /* a run's got a tunnel in it, once you've bought them. Before that it's a hide */
      tunnel = () => (g.own.comfort ? 1 : 0);

    /* what's outside, in the window's own dots */
    const outside = (x, t) => {
      const { ow, oh } = q,
        k = { se, w: o.w };
      x.drawImage(
        keep('sky', () => T.sky(ow, v.hz + 4, k).canvas()),
        0,
        0
      );
      skyLive(x, ow, v.hz - SKY, t);
      if (!ready) return;
      x.drawImage(V.back, 0, 0);
      /* the village, going to bed. The last one stays up. But if there's something to see, they all get up again to look */
      x.fillStyle = '#ffd98a';
      V.village.forEach(([a, b], i) => {
        const at = ((i * 3) % 7) * 0.8;
        if (i % 7 !== 3 && (v.up ? t < AT.up + 1 + at : t > 2.4 + at)) return;
        x.fillRect(a, b, 1, 2);
      });
      if (LOOK[o.k]) LOOK[o.k](x, t);
      /* the lamps don't go off till you're asleep */
      for (const [a, b, s, far] of V.heads) {
        const f = W.calm ? 1 : 1 + sin(t * 2.1 + a) * 0.03;
        if (V.far[max(0, min(ow - 1, round(a))) + ow * max(0, min(V.h - 1, round(b)))] < far - 9) continue;
        shine(x, pool(max(5, round(13 * s))), a, b, 0.42 * f);
        shine(x, pool(max(9, round(30 * s))), a, b, 0.16 * f);
      }
      if (wet(o.w)) falling(x, ow, oh, t);
    };
    /* stars, the moon, and whatever's blowing over */
    const skyLive = (x, w, h, t) => {
      const many = dull ? (o.k === 'clouds' ? max(0, 26 - t * 5) : 7) : v.up ? 170 : o.k === 'stars' ? 90 : 46;
      if (v.up)
        x.drawImage(
          keep('way', () => T.way(w, h).canvas()),
          0,
          0
        );
      for (let i = 0; i < many; i++) {
        const b = (sin(t * (0.6 + rnd(i, 3, 90)) + i * 2) + 1) / 2;
        if (b < 0.2 && !W.calm) continue;
        const X = round(rnd(i, 1, 90) * w),
          Y = round(rnd(i, 2, 90) * h * 0.8);
        x.globalAlpha = 0.35 + b * 0.65;
        x.fillStyle = i % 6 ? '#dbe4ff' : '#fff6df';
        x.fillRect(X, Y, 1, 1);
        if (i % 13 === 0 && b > 0.7) {
          x.globalAlpha = 0.4;
          x.fillRect(X - 1, Y, 3, 1);
          x.fillRect(X, Y - 1, 1, 3);
        }
      }
      x.globalAlpha = 1;
      if (v.up) return falls(x, w, h, t);
      if (o.w !== 'rain' || o.k === 'clouds') {
        const d = g.day % 28,
          own = o.k === 'moon',
          /* it isn't in the same place two nights running */
          mx = round(w * (own ? 0.42 : o.k === 'stars' ? 0.15 : 0.16 + ((d * 5) % 23) / 33)),
          my = round(h * (own ? 0.38 : 0.22 + ((d * 3) % 5) * 0.03));
        if (d > 1 && d < 27) {
          const c = spr('moon' + d + own, () => T.moon(d, own ? 17 : 9));
          x.drawImage(c, mx - (c.width >> 1), my - (c.height >> 1));
        }
      }
      if (dull) {
        const bank = o.k === 'clouds',
          n = bank ? 15 : 6,
          sp = W.calm ? 0 : 3,
          /* how far across it's come. The front of it's already here when you look */
          front = W.calm ? 0.9 : 0.3 + ease((t - 1.2) / 8) * 0.95;
        for (let i = 0; i < n; i++) {
          const c = T.CLOUD(i % 4, bank || o.w !== 'cloud'),
            far = w + c.width * 2,
            /* the small ones come first, and the big dark ones after */
            X = bank
              ? round(w * (front - 0.1 - i * 0.082) + rnd(i, 1, 88) * 14 - c.width * 0.5)
              : round(((rnd(i, 1, 87) * far + t * (sp + i * 0.4)) % far) - c.width),
            Y = round((bank ? -0.12 + ((i * 0.37) % 0.46) : rnd(i, 2, 87) * 0.42 - 0.12) * h);
          x.drawImage(c, X, Y);
        }
      }
    };
    /* a sky full of them. They go behind the hills and the trees, and so does the end of the big one */
    const falls = (x, w, h, t) => {
      const l = keep('shower', () => T.shower(w, h, v.up));
      l.forEach((m, i) => {
        /* less movement: it's a photograph */
        if (W.calm) return (i % 3 === 2 || m.big) && T.streak(x, m, 0, 1);
        const s = t - m.at;
        if (s < 0 || s > m.for + 2.7) return;
        hear('fall', m.big ? 1 : 0.32 + m.len / 260, m.big ? 9 : (i * 5) % 8);
        T.streak(x, m, s);
      });
      x.globalAlpha = 1;
    };
    /* the big one lights everything up a bit, on its way over */
    const glow = t => {
      const m = v.up && !W.calm && keep('shower', () => T.shower(q.ow, v.hz - SKY, v.up)).at(-1),
        s = m ? t - m.at : -1;
      return s < 0 ? 0 : slow(s / 0.9) * (1 - slow((s - m.for * 0.7) / 1.3));
    };
    const falling = (x, w, h, t) => {
      /* it isn't here yet. It starts while you're watching */
      const a = W.calm ? 0.5 : ease((t - (o.k === 'clouds' || o.k === 'snow' ? 4.4 : 3.2)) / 3);
      if (a > 0.02) LL.Weather.fall(x, 0, 0, w, h, t, { k: o.w, most: round((o.w === 'rain' ? 120 : 70) * a) });
    };
    const eyes = (x, X, Y, t, from, n = 1) => {
      if (t < from) return;
      const s = t - from;
      for (let i = 0; i < n; i++) {
        if ((s + i * 1.3) % 3.1 > 2.94 || (s < 0.16 && !W.calm)) continue;
        const a = round(X + i * 11),
          b = round(Y + i * 2);
        shine(x, pool(6, [150, 190, 255]), a + 2, b + 1, 0.4);
        x.fillStyle = '#eaf6ff';
        x.fillRect(a, b, 1, 2);
        x.fillRect(a + 4, b, 1, 2);
      }
    };

    /* ---------- what there is to see, out there ---------- */
    /* how far along something's got, if it stops for a bit on the way */
    const walk = (s, long, from, till) => {
      const u = W.calm ? from + 0.01 : min(1, s / long);
      return { u: (u < from ? u : u < till ? from : u - till + from) / (1 - till + from), stop: u >= from && u < till };
    };
    const LOOK = {
      /* your sign, with the moon on it, and somebody who's moved in */
      sign(x, t) {
        const [a, b, far] = V.at(W.signAt(g), 268, 22);
        shine(x, pool(round((30 * V.f) / far), [96, 122, 190]), a, b, 0.5);
        if (o.id && (S.rabbit(g, o.id) || {}).pen === 'A') LOOK.eyes(x, t);
      },
      eyes(x, t) {
        if (!PEEP[o.pen]) return;
        const [a, b, far] = V.at(...PEEP[o.pen][tunnel()]);
        eyes(x, a, b, t, 3.2, o.n);
        x.drawImage(V.front(far - 6), 0, 0);
      },
      asleep(x, t) {
        const r = S.rabbit(g, o.id),
          to = IN[o.pen];
        if (!r || !to) return;
        const pal = r.pair && S.rabbit(g, r.pair),
          [X, Z] = o.how < 2 ? to.curl[tunnel()] : to.flat;
        /* the other one's behind, in a heap */
        if (pal) bun(x, pal, 'loaf', o.pen === 'A' ? [X - 9, Z - 12] : [X + 20, Z - 1], t, 1, { eyes: 'shut' });
        const far = bun(x, r, o.how < 2 ? 'loaf' : 'flop', [X, Z], t, 0, { eyes: 'shut' });
        x.drawImage(V.front(far - 2), 0, 0);
      },
      /* somebody's left a light on for them */
      poorly(x, t) {
        const r = S.rabbit(g, o.id);
        if (!r || !ILL[o.pen]) return;
        const far = bun(x, r, 'loaf', ILL[o.pen], t, 0, { eyes: 'shut' }),
          l = out(
            'lamp',
            drawn(() => LL.lampArt.lantern('me')),
            ...LIGHT[o.pen],
            LAMP
          ),
          f = W.calm ? 1 : 1 + sin(t * 7) * 0.05 + sin(t * 11) * 0.04;
        x.drawImage(l.c, l.x, l.y);
        shine(x, pool(round(7 * l.s)), l.a, l.b - 6 * l.s, 0.7 * f);
        shine(x, pool(round(30 * l.s)), l.a, l.b - 4 * l.s, 0.26 * f);
        x.drawImage(V.front(min(far, l.far) - 2), 0, 0);
      },
      /* nobody in it, and the gate's open */
      gone(x) {
        if (!IN[o.pen]) return;
        const [a, b, far] = V.at(W.PENS[o.pen][0] + (o.pen === 'A' ? 84 : 40), W.PENS[o.pen][1] + 76);
        shine(x, pool(round((34 * V.f) / far), [84, 108, 176]), a, b, 0.42);
      },
      /* everybody's gone home, and they've each left their lantern by the path */
      lamps(x, t) {
        const who = S.lampWho(g);
        LANTERNS.slice(0, who.length)
          .map(([X, Z], i) => [X, Z, i])
          .sort((a, b) => b[1] - a[1])
          .forEach(([X, Z, i]) => {
            const k = who[i],
              l = out(
                'lt' + k,
                drawn(() => LL.lampArt.lantern(k)),
                X,
                Z,
                LAMP
              ),
              f = W.calm ? 1 : 1 + sin(t * (5 + (i % 4)) + i * 2) * 0.09,
              c = LL.lampArt.TINT[k] || [255, 200, 120];
            x.drawImage(l.c, l.x, l.y);
            shine(x, pool(round(7 * l.s), c), l.a, l.b - 6 * l.s, 0.62 * f);
            shine(x, pool(round(20 * l.s), c), l.a, l.b - 5 * l.s, 0.2 * f);
          });
      },
      moon(x) {
        shine(x, pool(90, [84, 108, 176]), q.ow * 0.5, v.hz + 60, 0.3);
      },
      /* the land next door, and three sheep called Janet lying in it */
      field(x) {
        /* the first bit's over the hedge on the left, and the next one's straight in front */
        const [a, b, c] = S.landSign(g) === 'meadow' ? [0.205, 0.265, 0.147] : [0.305, 0.368, 0.242];
        [
          [a, 0, 0],
          [b, 3, 1],
          [c, 2, 2]
        ].forEach(([u, d, i]) => {
          const w = keep('janet' + i, () => {
              const p = LL.paneYard.sized(() => T.lamb(i), 0.84);
              return T.bake({ w: p.W, h: p.H, d: p.d }, 0, 0, () => [0.46, 0.53, 0.84], 0.2).canvas();
            }),
            X = round(q.ow * u),
            Y = v.hz + 4 + d;
          shine(x, pool(15, [84, 108, 176]), X, Y - 4, 0.3);
          x.drawImage(w, X - (w.width >> 1), Y - w.height + 1);
        });
        /* the hedge is in front of them */
        x.drawImage(V.front(900), 0, 0);
      },
      stars(x, t) {
        const h = v.hz - SKY;
        if (v.up) {
          /* whoever's out on the grass has got their back to you. They're looking up as well */
          const to = IN[o.pen];
          let far = 900;
          if (to)
            (o.l || []).slice(0, 2).forEach((id, i) => {
              const r = S.rabbit(g, id);
              if (r) far = min(far, bun(x, r, 'back', to.back[i], 0, i));
            });
          if (far < 900) x.drawImage(V.front(far - 2), 0, 0);
          const a = glow(t);
          if (a <= 0) return;
          x.globalCompositeOperation = 'lighter';
          x.fillStyle = `rgba(110,130,190,${a * 0.2})`;
          x.fillRect(0, 0, q.ow, V.h);
          x.globalCompositeOperation = 'source-over';
          return;
        }
        /* once in a while, if you're doing well, there's one that doesn't stay put */
        if (!o.falls || W.calm) return;
        const u = (t - 4.6) / 0.8;
        if (u < 0 || u > 1.4) return;
        const head = q.ow * (0.26 + min(1, u) * 0.4),
          n = 34 * min(1, u * 3);
        for (let i = 0; i < n; i++) {
          const X = round(head - i);
          if (X < q.ow * 0.26) break;
          x.globalAlpha = (1 - i / n) ** 1.4 * (u > 1 ? max(0, 1 - (u - 1) * 2.5) : 1);
          x.fillStyle = i < 5 ? '#ffffff' : '#bcd4ff';
          x.fillRect(X, round(h * 0.07 + (X - q.ow * 0.26) * 0.2), 1, i < 2 ? 2 : 1);
        }
        x.globalAlpha = 1;
      },
      passing(x, t) {
        const CAT = 0.74,
          OWL = 0.64,
          s = max(0, t - 2.4),
          /* across the grass, at the same distance all the way. So how far over it is says where it is in the yard */
          across = (k, f, u, far, big) => {
            const X = lerp(-24, q.ow + 24, u),
              [a, b] = V.where(X, v.hz, far),
              c = out(
                k + f + round(X / 18),
                drawn(() => T[k](f)),
                a,
                b,
                big
              );
            shine(x, pool(round(14 * c.s), [84, 108, 176]), c.a, c.b - 4 * c.s, dull ? 0.1 : 0.26);
            x.drawImage(c.c, c.x, c.y);
            return c;
          };
        if (o.who === 'hedgehog') {
          /* it stops halfway to have a sniff */
          const w = walk(s, 6.6, 0.44, 0.58);
          across('hedgehog', w.stop ? 2 : floor(t * 7) % 2, w.u, 116, 0.48);
          x.drawImage(V.front(114), 0, 0);
        } else if (o.who === 'cat') {
          const w = walk(s, 6.2, 0.4, 0.62),
            c = across('cat', w.stop ? 2 : floor(t * 5) % 2, w.u, 142, CAT);
          /* he's seen you */
          if (w.stop && (t * 0.8) % 1 < 0.9) {
            const k = c.s * CAT,
              n = max(1, round(k));
            x.fillStyle = '#d8ff9a';
            for (const e of [9, 13]) x.fillRect(c.x + round(e * k), c.y + round(7 * k), n, n * 2);
          }
          x.drawImage(V.front(140), 0, 0);
        } else {
          /* on top of the lamp, with one thing to say */
          if (s > 0.5) hear('owl', 0.6, 0);
          const f = s < 0.4 ? 0 : floor((s - 0.4) / 1.7) % 3,
            u = out(
              'owl' + f,
              drawn(() => T.owl(f)),
              S.stallUp(g) ? 430 : 410,
              251,
              OWL,
              52
            ),
            k = u.s * OWL,
            n = max(1, round(k * 2)),
            e = [5, 7, 3][f];
          x.drawImage(u.c, u.x, u.y);
          if ((t * 0.7) % 1 > 0.93) return;
          for (const i of [0, 5]) {
            const X = u.x + round((e + i) * k),
              Y = u.y + round(6 * k);
            x.fillStyle = '#ffe27a';
            x.fillRect(X, Y, n, n);
            x.fillStyle = '#17131d';
            x.fillRect(X + (i ? 0 : n >> 1), Y, max(1, n >> 1), n);
          }
        }
      }
    };

    /* the two halves of the window. f: how far open, 0 to 5. lit: the lamp's still on */
    const leaf = (s, f, lit) =>
        keep('leaf' + s + f + lit, () =>
          T.bake(
            T.leaf(q, s, f / 5),
            0,
            0,
            () => (lit ? [0.92, 0.74, 0.6] : dull ? [0.27, 0.3, 0.46] : [0.36, 0.41, 0.66]),
            0.2
          ).canvas()
        ),
      frost = n => keep('frost' + n, () => T.frost(q, n).canvas()),
      drift = n => keep('drift' + n, () => T.drift(q, n / 4).canvas());
    /* on the glass: drops running down it, or frost growing in from the corners */
    const glass = (x, t) => {
      if (o.w === 'rain') {
        const a = W.calm ? 1 : ease((t - 4.6) / 3);
        if (a <= 0) return;
        T.panes(q).forEach(([X, Y, w, h], k) => {
          for (let i = 0; i < round((w * h) / 120) * a; i++) {
            const bx = X + floor(rnd(i, k, 41) * (w - 2)),
              by = Y + floor(rnd(i, k, 42) * (h - 2));
            x.fillStyle = 'rgba(214,230,255,0.62)';
            x.fillRect(bx, by, 1, 1);
            x.fillStyle = 'rgba(150,176,226,0.4)';
            x.fillRect(bx, by + 1, i % 3 ? 1 : 2, 1);
          }
          /* some of them get too big, and go. They stop for a think on the way */
          for (let i = 0; i < 5 && !W.calm; i++) {
            const u = (t * (0.16 + rnd(i, k, 43) * 0.12) + rnd(i, k, 44)) % 1,
              y = floor(((floor(u * 7) + min(1, ((u * 7) % 1) * 2.4)) / 7) * h),
              bx = X + 3 + floor(rnd(i, k + floor(t * 0.16 + rnd(i, k, 44)) * 7, 45) * (w - 6));
            x.fillStyle = `rgba(176,200,244,${0.2 * a})`;
            x.fillRect(bx, Y + max(0, y - 22), 1, min(22, y));
            x.fillStyle = `rgba(226,238,255,${0.85 * a})`;
            x.fillRect(bx, Y + min(h - 3, y), 1, 3);
          }
        });
      } else if (o.w === 'frost' || se === 'winter') {
        /* there's only a bit of it in the corners when there's something up there to see */
        const most = v.up ? 2 : 5,
          n = W.calm ? most : max(1, min(most, floor((t - 1) / 1.1)));
        x.drawImage(frost(n), 0, 0);
        if (o.w === 'frost' && t > AT.off)
          for (const [X, Y, w, h] of T.panes(q)) LL.Weather.glint(x, X + 1, Y + 1, w - 2, h - 2, t);
      }
      if (o.w === 'snow') {
        const n = W.calm ? 3 : max(1, min(4, floor((t - 2.4) / 1.4)));
        x.drawImage(drift(n), 0, 0);
      }
    };

    /* ---------- and in here with you ---------- */
    const things = () => {
      const { ox, ow, sill, floor: fy } = q,
        l = [],
        mid = ox + ow / 2,
        /* the wall on the right, between the window and the edge */
        rx = ox + ow + 11 + q.side / 2,
        add = (k, f, X, Y, live) => l.push({ ...both(k, f, X, Y), k, live });
      /* how many weeks are on it. It isn't there until there's been one */
      const n = g.book.up,
        front = n && S.bookFronts(g);
      if (n)
        add(
          'cal' + [g.seed, n, front[n].id],
          () => T.calendar(n, se, (p, x, y, w, h, k) => LL.weekArt.mini(p, x, y, w, h, g, front[k])),
          min(rx, ox + ow + 58),
          q.oy + 66,
          (x, a, t) => {
            if (o.k !== 'week') return;
            /* this one's only just gone on */
            const [i, j, c, d] = T.today(n);
            shine(x, pool(40, [150, 170, 230]), a.x + 28, a.y + 34, 0.34);
            if (t > 3) {
              x.strokeStyle = '#ee4630';
              x.lineWidth = 1;
              x.strokeRect(a.x + i - 0.5, a.y + j - 0.5, c + 1, d + 1);
            }
          }
        );
      add(
        'hooks' + (o.k === 'mugs' || (g.help || []).some(h => h.k === 'brenda') ? 1 : 0),
        () => T.hooks(o.k === 'mugs' || (g.help || []).some(h => h.k === 'brenda')),
        min(rx, ox + ow + 58),
        q.oy + 122,
        (x, a, t) => {
          if (o.k !== 'mugs') return;
          shine(x, pool(80, [120, 140, 200]), a.x + 40, a.y + 24, 0.2);
          /* hers is new. It catches the light */
          const u = (t - 3) % 3.4;
          if (t < 3 || u > 0.7 || W.calm) return;
          const X = a.x + 51 + round(u * 20),
            n = u < 0.12 || u > 0.58 ? 0 : 1;
          x.fillStyle = '#ffffff';
          x.fillRect(X - n, a.y + 18, 1 + n * 2, 1);
          x.fillRect(X, a.y + 18 - n, 1, 1 + n * 2);
        }
      );
      if (o.k === 'eyes' && o.pen === 'Q')
        add('penQ', T.pen, mid + 34, fy + 8, (x, a, t) => {
          for (let i = 0; i < o.n; i++) {
            const [X, Y] = T.PENEYES[i];
            eyes(x, a.x + X, a.y + Y, t - i * 0.7, 3.2);
          }
        });
      else if (o.k === 'table') add('table', T.table, mid + 40, fy + 6);
      if (o.k === 'table') add('jar', () => T.jar(o.n || 1), mid - 34, sill + 5);
      if (o.k === 'cakes')
        add(
          'cakes' + o.l,
          () => T.cakes(o.l),
          mid - 10,
          sill + 6,
          (x, a, t) => {
            for (let i = 0; i < 4 && !W.calm; i++) {
              const u = (t * 0.24 + i / 4) % 1;
              x.globalAlpha = 0.3 * (1 - u);
              x.fillStyle = '#dbe4ff';
              const X = round(a.x + a.w * (0.24 + i * 0.17) + sin(u * 6 + i * 2) * 3),
                Y = round(a.y + 14 - u * 26);
              x.fillRect(X, Y, 1 + floor(u * 2.4), 2);
              x.fillRect(X + (i % 2 ? 1 : -1), Y + 3, 1, 2);
            }
            x.globalAlpha = 1;
          }
        );
      if (o.k === 'phone') {
        const X = mid + 26,
          a = both('ph0', () => T.phone(0), X, sill + 7),
          on = both('ph1', () => T.phone(1), X, sill + 7);
        l.push({
          ...a,
          k: 'phone',
          live(x, a, t) {
            const u = t - 2.9,
              i = floor(u / 1.25),
              s = u - i * 1.25;
            if (u < 0 || i >= o.n) return;
            const b = s < 0.1 ? s * 10 : s < 0.85 ? 1 : max(0, 1 - (s - 0.85) * 5);
            x.globalAlpha = b;
            x.drawImage(
              spr('phLit', () => T.phone(1)),
              on.x,
              on.y
            );
            hear('pip', 0.6, i);
            x.globalAlpha = 1;
            shine(x, pool(62, [120, 170, 235]), a.x + 24, a.y + 4, b * 0.62);
            /* they come up off it, one at a time */
            const c = LL.P.chat ? spr('chat', () => LL.P.chat()) : null;
            if (c && !W.calm) {
              x.globalAlpha = b * (1 - s * 0.7);
              x.drawImage(c, a.x + 14 + (i % 3) * 5, round(a.y - 8 - s * 12));
              x.globalAlpha = 1;
            }
          }
        });
      }
      if (o.k === 'parcel' && q.door) {
        const { r } = q.door;
        o.l.slice(0, 3).forEach((p, i) => {
          const s = [
            [44, 30],
            [34, 24],
            [28, 20]
          ][i];
          add(
            'pc' + i + p,
            () => LL.bunArt.parcel(p[0], p[1], ...s),
            r + 14 - [0, 6, 2][i],
            fy + 9 - [0, 29, 52][i],
            (x, a) => {
              if (!i) shine(x, pool(46, [130, 152, 220]), a.x + 22, a.y + 10, 0.5);
            }
          );
        });
      }
      /* Ivy's in bed. She's always in bed by the time you are */
      const ix = o.k === 'eyes' && o.pen === 'Q' ? ox - 2 : o.k === 'table' ? ox + 24 : ox + round(ow * 0.24);
      add('bed', T.bed, ix, fy + 10);
      const iv = [0, 1].map(i =>
        both(
          'ivy' + i,
          () => {
            const c = LL.rabbit('ivy', 'loaf', 1.12, { eyes: 'shut' });
            return i ? T.breathe(c) : c;
          },
          ix - 1,
          fy + 3
        )
      );
      l.push({
        k: 'ivy',
        x: iv[0].x,
        y: iv[0].y,
        get m() {
          return iv[W.calm ? 0 : floor(W.t / 1.5) % 2].m;
        },
        get l() {
          return iv[W.calm ? 0 : floor(W.t / 1.5) % 2].l;
        }
      });
      l.push({ k: 'front', ...both('front', T.bedFront, ix, fy + 10) });
      return l;
    };

    /* the moon comes in with its hands full: on the floor, with the bars of the window in it */
    const beams = (x, a) => {
      if (dull || a <= 0) return;
      const c = keep('beam', () => {
        const p = new Px(q.w, q.h),
          y0 = q.sill + 13,
          lean = 0.5;
        for (let y = y0; y < q.h; y++)
          for (let X = q.ox - 6; X < q.ox + q.ow + 60; X++) {
            const u = (X - (y - y0) * lean - q.ox) / q.ow;
            if (u < 0.05 || u > 0.97) continue;
            const bar = abs(u - 0.5) < 0.012;
            if (bar) continue;
            const on = y >= q.floor - 1;
            p.set(
              X,
              y,
              on ? '#5f78b8' : '#3a4c86',
              on ? 0.62 : ((X + y) & 1 ? 0.13 : 0.08) + 0.1 * (1 - (y - y0) / (q.floor - y0))
            );
          }
        return p.canvas();
      });
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = a;
      x.drawImage(c, 0, 0);
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
    };

    return {
      id: 'pane',
      ears,
      away: 1,
      inside: 1,
      min: 1300,
      w: 900,
      h: 400,
      se,
      o,
      screen(x, w, h, T1) {
        if (size !== w + 'x' + h) {
          size = w + 'x' + h;
          kept.clear();
          q = T.plan(w, h);
          v = look(q, o);
          const many = o.k === 'lamps' ? S.lampWho(g).length : 0;
          V = LL.paneYard.plan(q.ow, q.oh + (v.up || 0), {
            turn: v.turn,
            hz: v.hz,
            dull,
            open: o.k === 'gone' ? o.pen : '',
            lights:
              o.k === 'poorly' && LIGHT[o.pen]
                ? [[...LIGHT[o.pen], 8, 66, 1]]
                : LANTERNS.slice(0, many).map(a => [...a, 10, 46, 0.8])
          });
          ready = 0;
          /* all of it's painted now, while it's dark, so nothing catches when the window opens */
          for (const s of [0, 1]) {
            leaf(s, 0, 1);
            for (let f = shut ? 5 : 0; f < 6; f++) leaf(s, shut ? 0 : f, 0);
          }
          if (shut && o.w !== 'rain') for (let n = 1; n < 6; n++) frost(n);
          if (o.w === 'snow') for (let n = 1; n < 5; n++) drift(n);
        }
        if (t0 === null) t0 = T1;
        /* the yard gets painted a bit at a time while the lamp's still on, so nothing ever catches. On a slow phone it stays on a moment longer */
        if (!ready && V.work(W.calm ? 1e9 : 13)) ready = 1;
        if (!ready) t0 = max(t0, T1 - (AT.off - 0.1) / (quick || 1));
        const t = (T1 - t0) * (quick || 1) + (W.calm ? AT.open + AT.wide : 0),
          L = W.calm ? 0 : 1 - min(1, max(0, t - AT.off) * 5),
          /* your eyes get used to it */
          see = W.calm ? 1 : ease((t - AT.off) / 1.6),
          open = shut ? 0 : W.calm ? 1 : ease((t - AT.open) / AT.wide),
          { ox, oy, ow, oh } = q;
        this.t = t;
        this.open = open;
        /* out there gets louder once there's no glass in the way */
        this.inside = open < 0.4 ? 1 : 0;
        const room = keep('room', () => T.room(q, g)),
          rm = keep('rm', () => T.bake(room, 0, 0, T.moonlight(q, dull)).canvas()),
          rl = keep('rl', () => T.bake(room, 0, 0, T.lamplight(q, lampAt())).canvas()),
          l = keep('things', things);
        x.save();
        x.beginPath();
        x.rect(ox, oy, ow, oh);
        x.clip();
        x.translate(ox, oy);
        /* you see the grass first, and then you look up */
        const up = v.up && !W.calm ? round(v.up * (1 - slow((t - AT.up) / 3.2))) : 0;
        x.translate(0, -up);
        outside(x, t);
        x.translate(0, up);
        const dark = L * 0.46 + (1 - see) * 0.34;
        if (dark > 0.01) {
          x.fillStyle = `rgba(14,10,26,${dark})`;
          x.fillRect(0, 0, ow, oh);
        }
        const f = open <= 0 ? 0 : open >= 1 ? 5 : 1 + floor(open * 4);
        for (const s of [0, 1]) x.drawImage(leaf(s, f, L > 0.5 ? 1 : 0), 0, 0);
        if (shut) glass(x, t);
        /* the lamp, looking back at itself */
        if (L > 0) {
          const [a, b] = lampAt();
          shine(x, pool(34), ow - (a - ox), b - oy - 6, L * 0.34);
          x.globalAlpha = L * 0.3;
          x.drawImage(
            spr('lampOn', () => T.lamp(1)),
            ow - (a - ox) - 17,
            b - oy - 34
          );
          x.globalAlpha = 1;
        }
        x.restore();
        x.drawImage(rm, 0, 0);
        if (L > 0) {
          x.globalAlpha = L;
          x.drawImage(rl, 0, 0);
          x.globalAlpha = 1;
        }
        beams(x, (1 - L) * see * (v.up ? 0.6 + glow(t) * 0.4 : 1));
        for (const a of l) {
          x.drawImage(a.m, a.x, a.y);
          if (L > 0) {
            x.globalAlpha = L;
            x.drawImage(a.l, a.x, a.y);
            x.globalAlpha = 1;
          }
        }
        if (L <= 0) for (const a of l) a.live && a.live(x, a, t);
        const [a, b] = lampAt(),
          y = q.sill + 6 - 52;
        if (L > 0) {
          x.drawImage(
            spr('lampOn', () => T.lamp(1)),
            a - 17,
            y
          );
          shine(x, pool(70), a, b, L * 0.42);
        } else {
          const c = both('lampOff', () => T.lamp(0), a, q.sill + 6);
          x.drawImage(c.m, a - 17, y);
        }
      }
    };
  };
  /* ---------- the last thing every night ---------- */
  P.lastLook = async () => {
    const g = W.g,
      run = M.run,
      o = S.lastLook(g),
      q = UI.quick || 1;
    S.looked(g, o);
    M.cut = 1;
    await M.fade(1);
    if (run !== M.run) return;
    UI.closeAll();
    UI.hush();
    const was = UI.hidehud;
    UI.hidehud = 1;
    UI.hud(1);
    const s = (W.scene = scene(o, q));
    let tap = 0;
    const stop = () => (tap = 1);
    await M.fade(0);
    addEventListener('pointerdown', stop);
    addEventListener('keydown', stop);
    UI.past = stop;
    let said = 0;
    const end = W.calm ? AT.calm + AT.open + AT.wide : o.falls > 1 ? AT.fell : AT.end;
    while (!tap && run === M.run && (s.t || 0) < end) {
      if (!said && s.t > AT.off && !W.calm) {
        said = 1;
        Snd.play('lamp');
      }
      if (said === 1 && s.open > 0) {
        said = 2;
        Snd.play('hinge');
      }
      while (s.ears.length) Snd.play(...s.ears.shift());
      await new Promise(r => requestAnimationFrame(r));
    }
    removeEventListener('pointerdown', stop);
    removeEventListener('keydown', stop);
    if (UI.past === stop) UI.past = null;
    if (run !== M.run) return;
    await M.fade(1);
    W.buns = {};
    UI.hidehud = was;
    M.cut = 0;
  };
  LL.paneScene = scene;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
