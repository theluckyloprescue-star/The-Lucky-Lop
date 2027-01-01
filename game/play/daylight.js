/* The Lucky Lop: light that moves. Mist lying about at breakfast, shadows that swing round and stretch, sunbeams between the trees, gold evenings,
   and windows that glow. world.js paints everywhere outdoors, and asks this file along the way. It's all worked out from the minute and the weather,
   so there's nothing here to save.
   The sun comes up on the right and goes down on the left, so shadows go left of a morning and right of an evening */
(LL => {
  const { Px, rnd } = LL,
    W = LL.World,
    S = globalThis.Sim,
    { min, max, floor, ceil, round, sin, hypot } = Math,
    Y = (LL.Daylight = {});
  /* 0 before a, 1 after b, and gently in between */
  const up = (a, b, v) => {
    const t = max(0, min(1, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  /* sixteen steps in a four by four square, so one shade can turn into another in dots. Minus a half to a half */
  const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
    dots = (Y.dots = (x, y) => (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16 - 0.5);

  /* ---------- where the sun is ---------- */
  const CLEAR = { sun: 1, hot: 1, frost: 0.9, cloud: 0.3 },
    /* how much mist there is of a morning, by season and by weather */
    MIST = { se: [0.8, 0.5, 1, 0.75], k: { sun: 1, frost: 0.8, cloud: 1, rain: 0.45, hot: 0.4 } };
  Y.now = m => {
    const g = W.g,
      q = W.solar(m),
      k = W.sky(),
      /* sun and rain at once. It's a low sun, or there'd be no rainbow */
      low = k === 'rain' ? W.shine : 0,
      c = CLEAR[k] || low * 0.9,
      am = q < 720,
      wet = g.day > 1 && S.weather(g, g.day - 1).k === 'rain';
    return {
      q,
      k,
      way: am ? -1 : 1,
      /* how far a shadow goes along the ground, for every dot of height */
      long: am ? 0.35 + 1.5 * (1 - up(400, 600, q)) : 0.35 + 1.95 * max(up(930, 1170, q), low * 0.5),
      dark:
        c *
        (am
          ? 0.8 * up(385, 425, q) * (1 - up(480, 610, q))
          : max(low * 0.8, up(930, 1040, q)) * (1 - up(1140, 1190, q))),
      beam:
        k === 'cloud'
          ? 0
          : c *
            (am
              ? 0.85 * up(395, 425, q) * (1 - up(470, 550, q))
              : max(low, up(1000, 1080, q)) * (1 - up(1130, 1185, q))),
      mist:
        q > 560
          ? 0
          : (1 - up(440, 550, q)) *
            (MIST.k[k] || 0) *
            min(1, MIST.se[S.season(g.day)] * (0.55 + 0.45 * S.hash(g.seed, g.day, 77)) + (wet ? 0.25 : 0))
    };
  };

  /* ---------- long shadows ---------- */
  /* any picture, all one colour */
  const SHADE = '#7a80c6',
    flats = new WeakMap(),
    flat = c => {
      let f = flats.get(c);
      if (!f) {
        f = document.createElement('canvas');
        f.width = c.width;
        f.height = c.height;
        const x = f.getContext('2d');
        x.drawImage(c, 0, 0);
        x.globalCompositeOperation = 'source-in';
        x.fillStyle = SHADE;
        x.fillRect(0, 0, f.width, f.height);
        flats.set(c, f);
      }
      return f;
    };
  /* how far down the screen a shadow goes, for every dot of height */
  const DROP = 0.32;
  /* lay one on the ground. X, base: its left edge, and where it stands. deep: how far back the thing goes.
     Anything tall is half roof, the way everything's drawn here, so it doesn't count for its whole height */
  const lay = (x, c, X, base, u, deep) => {
    const f = flat(c),
      h = c.height,
      e = h > 52 ? (52 + (h - 52) * 0.42) / h : 1,
      lean = u.long * u.way * e,
      drop = DROP * e;
    /* a post's shadow is so thin and so slanted that it comes out as a row of dashes, unless it's laid down in smaller steps */
    const step = c.width > 20 ? 1 : min(1, (2.5 * drop) / Math.abs(lean));
    for (let i = 0; i < deep; i += step) {
      x.setTransform(1, 0, -lean, -drop, X + h * lean, base + h * drop - i);
      x.drawImage(f, 0, 0);
    }
  };
  const sheet = () => {
      const c = document.createElement('canvas');
      return [c, c.getContext('2d')];
    },
    /* at least this big, and it only ever grows, so nothing's thrown away and made again every frame */
    room = (s, w, h) => {
      if (s[0].width < w || s[0].height < h) {
        s[0].width = max(s[0].width, w);
        s[0].height = max(s[0].height, h);
      } else {
        s[1].setTransform(1, 0, 0, 1, 0, 0);
        s[1].clearRect(0, 0, w, h);
      }
      s[1].imageSmoothingEnabled = false;
      return s[1];
    };
  /* everything that stays put is laid out once, for the whole place, and again every three minutes of the day.
     There can be a couple of hundred of them, so the next lot's done a few at a time on a second sheet, and changed over when it's ready */
  let shown = null,
    coming = null,
    layer = null;
  const begin = (o, sc, u, step) => {
      o = o || { s: sheet() };
      room(o.s, sc.w, sc.h);
      return Object.assign(o, { sc, u, step, i: 0, l: sc.items.filter(a => (a.sh || a.cast) && !a.flat) });
    },
    more = (o, ms) => {
      const x = o.s[1],
        t = performance.now();
      while (o.i < o.l.length && performance.now() - t < ms) {
        const a = o.l[o.i++];
        lay(x, a.c, a.x, a.y + a.c.height - 2, o.u, a.cast || max(2, min(11, round(a.sh * 0.3))));
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
      return o.i >= o.l.length;
    };
  const fixed = (sc, u) => {
    const step = floor(u.q / 3),
      late = shown ? Math.abs(shown.step - step) : 0;
    /* somewhere you've only just got to, or hours have gone by since: all of it, now */
    if (!shown || shown.sc !== sc || late > 40) {
      shown = begin(shown, sc, u, step);
      more(shown, 1e9);
    } else if (late) {
      if (!coming || coming.sc !== sc || coming.i < 0) coming = begin(coming, sc, u, step);
      /* a job's just taken an hour, and it's got some catching up to do */
      if (more(coming, late > 4 ? 5 : 0.8)) {
        [shown, coming] = [coming, shown];
        coming.i = -1;
      }
    }
    return shown.s[0];
  };
  /* on the ground, before anything's stood on it. cast: people and rabbits, [picture, left edge, where they stand] */
  Y.shadows = (x, sc, cx, cy, w, h, u, cast) => {
    if (u.dark < 0.03) return;
    if (!layer) layer = sheet();
    const c = fixed(sc, u),
      l = room(layer, w, h);
    l.drawImage(c, cx, cy, w, h, 0, 0, w, h);
    /* and nobody's who's too far off for even a long one to reach */
    for (const [c, X, base] of cast)
      if (X < cx + w + 170 && X + c.width > cx - 170 && base > cy - 60 && base < cy + h + 60)
        lay(l, c, X - cx, base - cy, u, 2);
    l.setTransform(1, 0, 0, 1, 0, 0);
    x.globalCompositeOperation = 'multiply';
    x.globalAlpha = u.dark * 0.66;
    x.drawImage(layer[0], 0, 0, w, h, 0, 0, w, h);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  };

  /* ---------- mist ---------- */
  const lumpy = (x, y, s) => {
    const X = floor(x),
      Z = floor(y),
      a = x - X,
      b = y - Z,
      u = a * a * (3 - 2 * a),
      v = b * b * (3 - 2 * b),
      t = rnd(X, Z, s) * (1 - u) + rnd(X + 1, Z, s) * u,
      l = rnd(X, Z + 1, s) * (1 - u) + rnd(X + 1, Z + 1, s) * u;
    return t * (1 - v) + l * v;
  };
  /* one bank of it, lying along the ground: flat underneath and ragged on top */
  const bank = i => {
    const w = 230 + ((i * 53) % 130),
      h = 44 + ((i * 7) % 20),
      p = new Px(w, h),
      my = h * 0.68;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const a = (x - w / 2) / (w / 2),
          b = (y - my) / (y < my ? my : h - my),
          d = 1 - a * a - b * b,
          n = lumpy(x / 34, y / 9, i + 40) * 0.62 + lumpy(x / 12, y / 5, i + 60) * 0.38,
          /* ragged, but never past its own edge, or you'd see where it's been cut off */
          s = min(4, floor((d * 1.15 + (n - 0.5) * 1.5 * min(1, d * 2.6)) * 4.4 + dots(x, y) * 0.8));
        if (s > 0 && d > 0) p.set(x, y, s > 2 && y < my ? '#fffaf2' : '#edf2fa', [0, 0.15, 0.3, 0.44, 0.56][s]);
      }
    return p;
  };
  /* where they lie: most of it along the wall, under the trees and by the hedge, and a bit in the open */
  const lie = sc => {
    const l = [],
      add = (x, y, i, z = y) => l.push({ i: i % 7, x, y, z, s: rnd(i, 2, 91), k: 1 });
    /* between the trunks, and along the foot of the wall */
    for (let x = 40, i = 0; x < sc.w; x += 150, i++) {
      add(x + rnd(i, 4, 91) * 50, 66, i, 0.9);
      add(x + 60 + rnd(i, 5, 91) * 60, 100 + rnd(i, 6, 91) * 22, i + 3);
    }
    /* everywhere else, thickest down by the hedge at the bottom */
    for (let i = 0; i < round((sc.w * sc.h) / 24000); i++)
      add(rnd(i, 1, 91) * sc.w, 140 + rnd(i, 3, 91) ** 0.7 * (sc.h - 150), i + 11);
    return l;
  };
  /* it goes in with everything else, so things stand in it. L: what's about to be drawn, back to front */
  Y.mist = (L, sc, cx, cy, w, h, u) => {
    if (u.mist < 0.03) return;
    const t = W.calm ? 0 : W.t,
      me = W.nobody ? null : W.player;
    for (const b of (sc.banks = sc.banks || lie(sc))) {
      const c = W.spr('mist' + b.i, () => bank(b.i)),
        x = round(b.x - c.width / 2 + sin(t * 0.07 + b.s * 9) * 18),
        y = round(b.y - c.height * 0.8);
      /* it thins out where you walk through it, and closes up again behind you */
      const by = me && hypot(me.x - b.x, (me.y - b.y) * 2.4) < c.width * 0.42;
      b.k += ((by ? 0.35 : 1) - b.k) * 0.02;
      if (x > cx + w || y > cy + h || x + c.width < cx || y + c.height < cy) continue;
      L.push({ c, x, y, z: b.z, al: min(1, u.mist * 1.3 * b.k * (0.8 + 0.2 * sin(t * 0.13 + b.s * 20))) });
    }
  };

  /* ---------- sunbeams ---------- */
  /* one straight up and down. It's leant over when it's drawn, by however low the sun is */
  const BEAM = 260,
    beam = (wide, tint) => {
      const p = new Px(wide, BEAM);
      for (let y = 0; y < BEAM; y++)
        for (let x = 0; x < wide; x++) {
          const a = min(1, min(x + 0.5, wide - x - 0.5) / (wide * 0.32)),
            f = min(1, y / 46) * (1 - (y / BEAM) ** 1.6),
            s = floor(a * f * 4 + dots(x, y) * 0.9 + 0.2);
          if (s > 0) p.set(x, y, tint, min(4, s) / 4);
        }
      return p;
    };
  const TINT = ['#ffb45a', '#ffe2bd'];
  Y.beams = (x, sc, cx, cy, w, h, u) => {
    if (u.beam < 0.03) return;
    const t = W.calm ? 0 : W.t,
      /* it comes down as well as along, so it's steeper than the shadows are */
      lean = (u.way * u.long) / (DROP + 1),
      tint = u.way > 0 ? 0 : 1,
      tall = (h + 40) / BEAM;
    x.save();
    x.globalCompositeOperation = 'lighter';
    /* each one's fixed to a place on the ground. This is where it is by the time it gets to the top of the screen */
    const from = floor((min(cx, cx - lean * h) - cy * lean) / 74) - 1,
      to = ceil((max(cx + w, cx + w - lean * h) - cy * lean) / 74) + 1;
    for (let i = from; i <= to; i++) {
      const r = rnd(i, 5, 92),
        wide = 22 + floor(rnd(i, 6, 92) * 4) * 15,
        k = 0.6 + 0.4 * sin(t * (0.1 + r * 0.08) + i * 2.3);
      if (r < 0.24) continue;
      x.globalAlpha = u.beam * k * 0.3;
      x.setTransform(1, 0, lean * tall, tall, round(i * 74 + r * 40 + cy * lean - cx), -20);
      x.drawImage(
        W.spr('beam' + wide + tint, () => beam(wide, TINT[tint])),
        0,
        0
      );
    }
    x.restore();
  };

  /* ---------- the sun through the office window ---------- */
  /* where the window is on the wall, and the bars across it */
  const PANE = { x: 195, y: 19, w: 110, h: 68, bar: 4 };
  let patch = null;
  /* the shape it makes on the floor: left to right across the room as the day goes on, short at dinner time and long at both ends */
  const shape = u => {
    const s = max(-1, min(1, (u.q - 750) / 330)),
      long = 34 + 46 * Math.abs(s),
      p = new Px(330, 92),
      tint = s > 0.35 ? '#ffb35c' : s < -0.35 ? '#ffe3bd' : '#fff4da',
      /* how far across each row of it is, from the desk to the rug */
      at = v => 110 + s * (22 + 62 * v);
    for (let y = 0; y < long; y++) {
      const v = y / long,
        x0 = at(v),
        w = PANE.w * (0.92 + v * 0.16),
        mid = Math.abs(v - 0.5) < 0.035;
      if (mid) continue;
      for (let i = 0; i < w; i++) {
        if (Math.abs(i - w / 2) < 2.5) continue;
        const e = min(i, w - i, y * 1.4, (long - y) * 1.4) / 7;
        if (min(1, e) * (1 - v * 0.35) + dots(x0 + i, y) * 0.5 > 0.42) p.set(x0 + i, y, tint);
        else if (e > 0.12 && (round(x0 + i) + y) % 2) p.set(x0 + i, y, tint, 0.6);
      }
    }
    return p.canvas();
  };
  /* how bright it is: nothing at all when there's no sun, and it's strongest when it's low */
  const bright = u => {
    const c = CLEAR[u.k] || 0;
    return (
      c * up(395, 440, u.q) * (1 - up(1130, 1185, u.q)) * (0.55 + 0.45 * Math.abs(max(-1, min(1, (u.q - 750) / 330))))
    );
  };
  Y.floor = (x, cx, cy, u) => {
    const k = bright(u);
    if (k < 0.04) return;
    const step = floor(u.q / 5);
    if (!patch || patch.step !== step) patch = { step, c: shape(u) };
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.24 * k;
    x.drawImage(patch.c, 140 - 55 - cx, 158 - cy);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  };
  /* dust, turning over in it. Afterwards, because it's in the air and not on the floor */
  Y.dust = (x, cx, cy, u) => {
    const k = bright(u);
    if (k < 0.04 || W.calm) return;
    const s = max(-1, min(1, (u.q - 750) / 330)),
      t = W.t;
    x.globalCompositeOperation = 'lighter';
    x.fillStyle = s > 0.35 ? '#ffc27a' : '#fff0d2';
    for (let i = 0; i < 16; i++) {
      const v = (rnd(i, 1, 95) + t * (0.008 + rnd(i, 2, 95) * 0.012)) % 1,
        X = PANE.x + rnd(i, 3, 95) * PANE.w + s * (10 + 70 * v) + sin(t * 0.5 + i * 2) * 5,
        Z = 60 + v * 160 + sin(t * 0.7 + i * 1.3) * 3;
      x.globalAlpha = k * 0.75 * (0.3 + 0.7 * sin(t * 0.9 + i * 2.6) ** 2) * min(1, v * 5, (1 - v) * 5);
      x.fillRect(round(X - cx), round(Z - cy), 1, 1);
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  };

  /* ---------- windows ---------- */
  /* whoever draws a window says where the glass is, as soon as they've drawn it. Anything painted over it afterwards stays dark at night */
  LL.glass = (p, x, y, w, h) => {
    if (p.pane) return p.pane(x, y, w, h);
    const d = [];
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const o = ((y + j) * p.w + x + i) * 4;
        d.push((p.d[o] << 16) | (p.d[o + 1] << 8) | p.d[o + 2]);
      }
    (p.glass = p.glass || []).push({ x, y, w, h, d });
  };
  const FRAME = 0xf4ead2;
  Y.lit = p => {
    const q = new Px(p.w, p.h);
    for (const { x, y, w, h, d } of p.glass)
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
          const o = ((y + j) * p.w + x + i) * 4,
            v = d[j * w + i];
          if (v === FRAME || ((p.d[o] << 16) | (p.d[o + 1] << 8) | p.d[o + 2]) !== v) continue;
          q.set(x + i, y + j, j < h * 0.3 ? '#fff0b8' : j < h * 0.7 ? '#ffdc8a' : '#ffc766');
        }
    return { c: q.canvas(), l: p.glass.map(g => [g.x + g.w / 2, g.y + g.h / 2, max(g.w, g.h)]) };
  };
  /* once it's dark, on top of everything. on: 0 to 1. ivy: she's at the window */
  Y.windows = (x, sc, cx, cy, w, h, on, glow) => {
    if (on < 0.03) return;
    for (const a of sc.items) {
      const l = a.c.lit;
      if (!l || a.x > cx + w || a.y > cy + h || a.x + a.c.width < cx || a.y + a.c.height < cy) continue;
      x.globalAlpha = on;
      x.drawImage(l.c, a.x - cx, a.y - cy);
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = on * 0.3;
      for (const [X, Z, r] of l.l) {
        const c = glow(round(r * 0.9 + 5));
        x.drawImage(c, round(a.x + X - c.width / 2 - cx), round(a.y + Z - c.height / 2 - cy));
      }
      x.globalCompositeOperation = 'source-over';
    }
    x.globalAlpha = 1;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
