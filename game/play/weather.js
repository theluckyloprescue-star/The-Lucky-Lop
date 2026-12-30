/* The Lucky Lop: today's weather and the time of day, for every picture with a bit of outdoors in it.
   The yard draws its own. Everything else asks here, so no window ever shows sunshine while it pours.
   "Less movement" in the settings keeps the clouds still and most of the rain away */
(LL => {
  const { Px, rnd } = LL,
    W = LL.World,
    S = globalThis.Sim,
    D = globalThis.LD,
    { round, floor, sin, min, max, abs } = Math;
  const X = (LL.Weather = {});
  const SKY = (X.SKY = {
    sun: ['#7cc6ee', '#9ad5f3', '#bce4f7'],
    hot: ['#6fbdec', '#93d0f0', '#d8ecf0'],
    cloud: ['#9fb4c4', '#b3c4d1', '#c9d6df'],
    rain: ['#8595a6', '#98a8b6', '#aebbc6'],
    frost: ['#9cc4e2', '#bcd8ec', '#e4eff7'],
    snow: ['#b4c3d1', '#c8d4df', '#dfe8ef']
  });
  const rgb = (a, k = 1) => `rgba(${a.map(v => round(max(0, min(1, v)) * 255)).join(',')},${k})`;
  /* what it is like out there at this moment. a: the colour of the light, dark: 0 in full day, about half at night */
  X.now = () => {
    const g = W.g,
      on = LL.Close && LL.Close.on;
    if (!g) return { k: 'sun', se: 'spring', a: [1, 1, 1], dark: 0 };
    /* some places away from home keep their own time */
    const a = W.ambient((W.scene && W.scene.min) || W.min);
    return {
      k: (on && on.weather) || S.weather(g).k,
      se: D.SEASONS[S.season(g.day)],
      a,
      dark: 1 - (a[0] + a[1] + a[2]) / 3
    };
  };
  X.sunny = (n = X.now()) => (n.k === 'sun' || n.k === 'hot') && n.dark < 0.12;
  const clear = k => k === 'sun' || k === 'hot' || k === 'frost';
  /* cut the glass out of a painted room, so whatever is outside shows through. Curtains and flowerpots painted afterwards stay in front */
  X.hole = (p, x, y, w, h) => {
    for (let j = max(0, y); j < min(p.h, y + h); j++)
      for (let i = max(0, x); i < min(p.w, x + w); i++) p.d[(j * p.w + i) * 4 + 3] = 0;
  };
  /* a sky for a picture that is painted once and kept: put the weather in the name it is kept under */
  X.sky = (p, w, f, k = X.now().k) => {
    const c = SKY[k] || SKY.sun,
      wet = k === 'rain',
      dull = k === 'cloud' || k === 'snow';
    p.rect(0, 0, w, f, c[2]);
    p.rect(0, 0, w, round(f * 0.7), c[1]);
    p.rect(0, 0, w, round(f * 0.38), c[0]);
    if (wet || dull)
      for (let i = 0; i < 9; i++)
        p.oval(
          rnd(i, 1, 81) * w,
          rnd(i, 2, 81) * f * 0.45,
          30 + rnd(i, 3, 81) * 34,
          7 + rnd(i, 4, 81) * 6,
          wet ? '#76869a' : '#ffffff',
          wet ? 0.35 : 0.28
        );
    if (!wet)
      for (const [a, b, q, d] of [
        [0.13, 0.28, 28, 7],
        [0.19, 0.2, 19, 9],
        [0.57, 0.34, 26, 7],
        [0.8, 0.25, 30, 8],
        [0.86, 0.18, 19, 9]
      ])
        p.oval(w * a, f * b, q, d, '#ffffff', dull ? 0.6 : 1);
  };

  /* ---------- rain and snow. Always worked out from the time, so it can be drawn anywhere, by anybody ---------- */
  X.fall = (x, X0, Y0, w, h, t, o = {}) => {
    const now = X.now(),
      k = o.k || now.k,
      L = now.a.map(v => 0.35 + v * 0.65);
    if (k !== 'rain' && k !== 'snow') return;
    const n = min(o.most || 110, (w * h) / (k === 'rain' ? 170 : 210)) * (W.calm ? 0.4 : 1);
    x.fillStyle = k === 'rain' ? rgb([0.84 * L[0], 0.91 * L[1], 0.97 * L[2]], 0.6) : rgb(L);
    for (let i = 0; i < n; i++) {
      const s = rnd(i, 7, 31),
        q = rnd(i, 6, 31);
      if (k === 'rain') {
        const u = (rnd(i, 5, 31) + (t * (240 + s * 110)) / h) % 1,
          y = Y0 + u * (h + 8) - 8,
          l = 2 + floor(s * 2.99),
          X = X0 + floor((q * w + w * 4 - u * h * 0.18) % w);
        /* on a slant, in two halves. Neither goes over the edge */
        for (const e of [0, 1]) {
          const a = max(Y0, round(y) + e * l),
            b = min(Y0 + h, round(y) + (e + 1) * l);
          if (b > a && X + 1 - e < X0 + w) x.fillRect(X + 1 - e, a, 1, b - a);
        }
      } else {
        const u = (rnd(i, 5, 31) + (t * (15 + s * 14)) / h) % 1,
          z = s > 0.7 ? 2 : 1;
        x.fillRect(X0 + floor((q * w + w + sin(t * 1.2 + i) * 4) % (w - 1)), Y0 + floor(u * (h - z)), z, z);
      }
    }
  };

  const stars = (x, X0, Y0, w, h, t) => {
    x.fillStyle = '#fff6df';
    for (let i = 0; i < min(46, 6 + w / 9); i++)
      if (W.calm || sin(t * 1.5 + i * 2.1) > -0.75)
        x.fillRect(X0 + 3 + floor(rnd(i, 3, 83) * (w - 6)), Y0 + 2 + floor(rnd(i, 4, 83) * h), 1, 1);
    x.drawImage(
      W.spr('wxmoon', () => {
        const p = new Px(13, 13);
        p.oval(6, 6, 5, 5, '#fff2c4');
        for (let j = 0; j < 13; j++)
          for (let i = 0; i < 13; i++) if ((i - 9) ** 2 + (j - 4) ** 2 < 22) p.d[(j * 13 + i) * 4 + 3] = 0;
        return p;
      }),
      X0 + w - 20,
      Y0 + 4
    );
  };
  /* frost catching the light */
  const glint = (X.glint = (x, X0, Y0, w, h, t) => {
    x.fillStyle = '#ffffff';
    for (let i = 0; i < min(60, (w * h) / 620); i++) {
      const s = sin(t * 1.4 + i * 2.7);
      if (W.calm ? i % 3 : s < 0.55) continue;
      const a = X0 + floor(rnd(i, 1, 88) * w),
        b = Y0 + floor(rnd(i, 2, 88) * h);
      x.fillRect(a, b, 1, 1);
      if (s > 0.85) {
        x.fillRect(a - 1, b, 3, 1);
        x.fillRect(a, b - 1, 1, 3);
      }
    }
  });

  /* ---------- through a window ---------- */
  /* trees and a hedge across a wide view, bushes across a small one */
  const wide = (w, h, n) => {
    const p = new Px(w, h),
      gy = h - 22;
    X.sky(p, w, h, n.k);
    for (let i = 0; i * 36 < w + 40; i++) {
      const t = LL.tree(n.se, 30 + (i % 4), 18);
      LL.light(t, [0.86, 0.9, 0.96]);
      p.blit(t, i * 36 - 20, gy + 8 - t.h + (i % 2) * 4);
    }
    LL.grass(p, n.se, 0, gy, w, h - gy);
    return p;
  };
  const garden = (w, h, n) => {
    if (w > 150) return wide(w, h, n);
    const p = new Px(w, h),
      c = SKY[n.k],
      G = LL.SEASON[n.se].g,
      L = LL.SEASON[n.se].leaf,
      gy = h - max(5, round(h * 0.13));
    p.rect(0, 0, w, h, c[2]);
    p.rect(0, 0, w, round(h * 0.66), c[1]);
    p.rect(0, 0, w, round(h * 0.33), c[0]);
    if (n.k === 'rain')
      for (let i = 0; i < 6; i++) p.oval(rnd(i, 1, 81) * w, rnd(i, 2, 81) * h * 0.2, w * 0.24, h * 0.1, '#76869a', 0.6);
    for (const [a, b] of [
      [0.12, 0.17],
      [0.36, 0.11],
      [0.64, 0.15],
      [0.9, 0.2]
    ]) {
      p.oval(w * a, gy + 3, w * b * 0.95, h * b * 1.15, L[1]);
      p.oval(w * a - 1, gy + 1, w * b * 0.8, h * b * 0.95, L[2]);
      p.oval(w * a - 3, gy - 2, w * b * 0.45, h * b * 0.5, L[3]);
    }
    p.rect(0, gy, w, h - gy, G[1]);
    p.rect(0, gy, w, 1, G[3]);
    return p;
  };
  const CLOUD = i => {
    const p = new Px(40, 14);
    for (const [a, b, q, d] of [
      [10, 10, 9, 3],
      [20, 7, 9, 6],
      [30, 9, 9, 4]
    ])
      p.oval(a, b, q - (i % 2), d, '#ffffff');
    return p;
  };
  /* open: there is no glass in it */
  X.view = (x, X0, Y0, w, h, t, open) => {
    const n = X.now();
    x.save();
    x.beginPath();
    x.rect(X0, Y0, w, h);
    x.clip();
    x.drawImage(
      W.spr(`wxview${n.k}${n.se}${w}x${h}`, () => garden(w, h, n)),
      X0,
      Y0
    );
    const many = n.k === 'rain' || w > 150 ? 0 : n.k === 'cloud' ? 5 : 2;
    x.globalAlpha = n.k === 'cloud' || n.k === 'snow' ? 0.6 : 0.95;
    for (let i = 0; i < many; i++) {
      const c = W.spr('wxcl' + (i % 2), () => CLOUD(i)),
        far = w + 44;
      x.drawImage(
        c,
        X0 + floor((rnd(i, 3, 82) * far + (W.calm ? 0 : t * (1.6 + i * 0.4))) % far) - 42,
        Y0 + floor(rnd(i, 4, 82) * h * 0.34) + 1
      );
    }
    x.globalAlpha = 1;
    X.tint(x, X0, Y0, w, h, n.a);
    if (n.dark > 0.38 && clear(n.k)) stars(x, X0, Y0, w, h * (w > 150 ? 0.4 : 0.55), t);
    X.fall(x, X0, Y0, w, h, t, { k: n.k });
    if (n.k === 'rain' && !W.calm && !open) {
      /* a few drops running down the glass */
      x.fillStyle = 'rgba(235,245,255,.75)';
      for (let i = 0; i < w / 14; i++) {
        const u = (rnd(i, 8, 84) + t * (0.05 + rnd(i, 9, 84) * 0.12)) % 1;
        x.fillRect(X0 + 1 + floor(rnd(i, 7, 84) * (w - 3)), Y0 + floor(u * h), 1, 2 + (i % 2));
      }
    }
    if ((n.k === 'frost' || n.k === 'snow') && w <= 150) {
      x.fillStyle = 'rgba(255,255,255,.7)';
      for (let i = 0; i < 9; i++) {
        x.fillRect(X0, Y0 + h - 9 + i, i, 1);
        x.fillRect(X0 + w - i, Y0 + h - 9 + i, i, 1);
      }
    }
    x.restore();
  };

  /* ---------- light ---------- */
  X.tint = (x, X0, Y0, w, h, a) => {
    if (a[0] > 0.985 && a[1] > 0.985 && a[2] > 0.985) return;
    x.globalCompositeOperation = 'multiply';
    x.fillStyle = rgb(a);
    x.fillRect(X0, Y0, w, h);
    x.globalCompositeOperation = 'source-over';
  };
  /* indoors there is always a lamp on */
  X.indoors = a => a.map((v, i) => v + (1 - v) * [0.72, 0.64, 0.5][i]);
  /* outdoors after dark you have a lantern with you: warm in the middle, night round the edges */
  X.lantern = (x, X0, Y0, w, h, cx, cy, r) => {
    const n = X.now();
    if (n.dark < 0.2) return X.tint(x, X0, Y0, w, h, n.a);
    const G = x.createRadialGradient(X0 + cx, Y0 + cy, r * 0.25, X0 + cx, Y0 + cy, r);
    G.addColorStop(0, rgb([1, 0.95, 0.84]));
    G.addColorStop(0.55, rgb(n.a.map((v, i) => v + (1 - v) * [0.62, 0.52, 0.3][i])));
    G.addColorStop(1, rgb(n.a.map(v => max(0.34, v))));
    x.globalCompositeOperation = 'multiply';
    x.fillStyle = G;
    x.fillRect(X0, Y0, w, h);
    x.globalCompositeOperation = 'source-over';
  };

  /* over a picture of somewhere outdoors. sky: how far down the sky comes. top, floor: it only falls between those, when you are under something */
  X.over = (x, w, h, t, o = {}) => {
    const n = X.now(),
      a = o.top || 0,
      b = o.floor || h,
      s = o.sky || 0;
    if (n.dark > 0.2 && s > a) {
      X.tint(x, 0, a, w, s - a, n.a);
      if (n.dark > 0.38 && clear(n.k)) stars(x, 0, a, w, (s - a) * 0.45, t);
    }
    X.fall(x, 0, a, w, b - a, t, { k: n.k, most: 130 });
    if (n.k === 'frost') glint(x, 0, s, w, b - s, t);
  };

  /* ---------- a run in the yard, from close to. In rain, snow or a heatwave you are looking out from its covered end, where the rabbits are ---------- */
  const COVER = { rain: 1, snow: 1, hot: 1 };
  const cover = (w, h, k) => {
    const p = new Px(w, h),
      Y = h - 27;
    /* dry straw underfoot */
    for (let i = 0; i < w; i++) {
      const e = round(sin(i / 9) * 1.6 + sin(i / 23 + 1) * 2.2);
      p.rect(i, Y + e, 1, h - Y - e, k === 'hot' ? '#c9a24a' : '#b98f3c');
      p.rect(i, Y + e, 1, 1, '#8a6428');
    }
    for (let i = 0; i < 230; i++)
      p.rect(
        rnd(i, 1, 85) * w,
        Y + 3 + rnd(i, 2, 85) * (h - Y - 3),
        3 + (i % 3),
        1,
        ['#e0ba5c', '#d0a447', '#f0d58a', '#a87a2e'][i % 4]
      );
    /* a roof on two posts */
    for (const q of [3, w - 8]) {
      p.rect(q, 8, 5, Y - 2, '#8b6248');
      p.rect(q, 8, 1, Y - 2, '#bd9069');
      p.rect(q + 4, 8, 1, Y - 2, '#5a3d31');
    }
    p.rect(0, 0, w, 9, '#6d7f8c');
    for (let i = 0; i < w; i += 6) {
      p.rect(i, 0, 3, 9, '#8fa3b0');
      p.rect(i, 0, 1, 9, '#b4c4ce');
    }
    p.rect(0, 9, w, 2, '#3b3246');
    p.rect(0, 11, w, 3, '#2a2136', 0.22);
    if (k !== 'hot') {
      /* and a lid on the hay rack, so it stays dry */
      for (let j = 0; j < 5; j++)
        p.rect(168 - j, 19 + j, 25 + j * 2, 1, j < 1 ? '#bd9069' : j < 4 ? '#8b6248' : '#5a3d31');
      if (k === 'snow') p.rect(167, 18, 27, 2, '#ffffff');
    }
    if (k === 'snow') {
      p.rect(0, 0, w, 4, '#ffffff');
      for (let i = 0; i < w; i += 7) p.oval(i + 3, 4, 4, 2 + (i % 3), '#ffffff');
    }
    if (k === 'hot') for (let j = 0; j < h - Y + 16; j++) p.rect(0, Y - 16 + j, w, 1, '#22304a', 0.2);
    return p;
  };
  X.covered = k => !!COVER[k];
  X.run = (x, w, h, t) => {
    const n = X.now(),
      Y = h - 27;
    if (n.k === 'rain') {
      x.drawImage(
        W.spr(`wxwet${w}x${h}`, () => {
          const p = new Px(w, h);
          p.rect(0, 14, w, Y - 14, '#2c4a5a', 0.24);
          for (const [a, b, q] of [
            [0.2, 0.62, 20],
            [0.62, 0.52, 15],
            [0.86, 0.7, 17]
          ]) {
            p.oval(w * a, h * b, q, 3, '#7f9db4', 0.75);
            p.oval(w * a - 2, h * b - 1, q * 0.6, 1.2, '#c4d8e6', 0.7);
          }
          return p;
        }),
        0,
        0
      );
      X.fall(x, 0, 10, w, Y - 8, t, { k: 'rain', most: 120 });
      x.fillStyle = 'rgba(226,240,250,.8)';
      if (!W.calm)
        for (let i = 0; i < 14; i++) {
          /* splashes on the grass, and drips off the edge of the roof */
          const q = floor(t * 3 + i * 1.7),
            u = (t * 3 + i * 1.7) % 1,
            a = floor(rnd(q, i, 86) * w),
            b = 48 + floor(rnd(q, i, 87) * (Y - 50));
          if (u < 0.5) {
            x.fillRect(a - 1, b, 1, 1);
            x.fillRect(a + 1, b, 1, 1);
          } else x.fillRect(a - 2, b, 5, 1);
        }
    }
    if (n.k === 'snow') X.fall(x, 0, 6, w, Y - 4, t, { k: 'snow', most: 70 });
    if (n.k === 'frost') {
      x.fillStyle = 'rgba(236,246,255,.2)';
      x.fillRect(0, 30, w, h - 30);
      glint(x, 0, 36, w, h - 38, t);
    }
    if (X.sunny(n)) {
      /* sunlight coming over the hutch */
      x.fillStyle = 'rgba(255,242,184,.13)';
      for (const [a, b] of [
        [0.3, 26],
        [0.52, 14],
        [0.74, 32]
      ])
        for (let j = 0; j < h - 36; j += 2) x.fillRect(round(w * a - j * 0.55), 36 + j, b, 2);
    }
    if (COVER[n.k]) {
      x.drawImage(
        W.spr(`wxcover${n.k}${w}x${h}`, () => cover(w, h, n.k)),
        0,
        0
      );
      if (n.k === 'rain') {
        x.fillStyle = '#dcebf6';
        for (let i = 0; i < 9; i++) {
          const u = (t * (W.calm ? 0.5 : 1.1) + rnd(i, 3, 89)) % 1.5;
          if (u < 1) x.fillRect(10 + round((i * (w - 20)) / 8.4), 11 + round(u * u * (Y - 14)), 1, 3);
        }
      }
    }
  };
  /* the light over all of it, rabbits too */
  X.runLight = (x, w, h) => X.lantern(x, 0, 0, w, h, w / 2, h - 34, w * 0.52);
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
