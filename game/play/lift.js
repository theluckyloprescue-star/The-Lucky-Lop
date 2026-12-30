/* The Lucky Lop: somebody odd, who turns up at the gate about once in every fifty rescues that close. What you see of it.
   It's the photo booth your game starts in, and it's far too big inside: a round room with a glowing column up the middle of it. The person, the clothes, the machine and every line are ours, and nobody's ever given a name.
   When it comes, and which morning it goes back to, is in js/lift.js. What they say is in words/lift.js */
(LL => {
  const { Px, rnd, INK } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    S = globalThis.Sim,
    D = globalThis.LD,
    L = (LL.Lift = {}),
    { min, max, round, floor, sin, cos, abs, asin, PI } = Math,
    wait = ms => UI.wait(ms),
    pic = (k, f) => LL.Booth.keep('lift' + k, f);
  const RED = ['#5e1a16', '#8c281d', '#a93325', '#c2452f', '#ee4630', '#ff8a6e'],
    BLUE = ['#214a70', '#2b5a86', '#36719f', '#4a90bd', '#5fa6cf'],
    GOLD = ['#7a5620', '#b98a34', '#e6bd55', '#f8e08a'];
  /* a curtain, hanging in folds */
  const folds = (p, x, y, w, h) => {
    for (let i = 0; i < w; i++) {
      const c = BLUE[[1, 2, 3, 4, 3, 2, 1, 0][i % 8]];
      p.rect(x + i, y, 1, h - (i % 8 < 2 || i % 8 > 6 ? 1 : 0), c);
    }
  };

  /* ---------- the booth, out in the yard. 74 x 104, and its feet are at the bottom ---------- */
  const [BW, BH] = [74, 104];
  L.booth = (bulb = 0, open = 0) =>
    pic(`b${bulb}${open}`, () => {
      const p = new Px(BW, BH),
        T = 24;
      /* what it stands on */
      p.rect(4, BH - 5, 66, 5, INK);
      p.rect(5, BH - 4, 64, 2, '#4a4f66');
      /* the box */
      p.rect(4, T, 66, BH - T - 4, INK);
      p.rect(6, T + 2, 62, BH - T - 8, RED[2]);
      p.rect(6, T + 2, 2, BH - T - 8, RED[4]);
      p.rect(66, T + 2, 2, BH - T - 8, RED[1]);
      /* the way in: light inside, and most of a curtain */
      p.rect(9, T + 17, 30, 60, INK);
      p.rect(10, T + 18, 28, 58, '#fff0b8');
      p.rect(10, T + 60, 28, 16, '#ffe08a');
      p.rect(10, T + 72, 28, 4, '#d9a94e');
      /* the stool, down below */
      p.rect(22, T + 58, 3, 15, '#7d8398');
      p.rect(23, T + 58, 1, 15, '#c3c8d6');
      p.oval(23.5, T + 73.5, 6, 1.6, '#4a4f66');
      const cw = open ? 9 : 28;
      folds(p, 10, T + 18, cw, 42);
      p.rect(10, T + 18, 28, 1, GOLD[1]);
      for (let i = 0; i < cw; i += 4) p.set(11 + i, T + 18, GOLD[3]);
      p.rect(10, T + 19, cw, 2, '#17324f', 0.45);
      /* the metal side, with a mirror, four people who had theirs taken, and the slot */
      p.rect(42, T + 17, 25, 60, INK);
      p.rect(43, T + 18, 23, 58, '#c3c8d6');
      p.rect(43, T + 18, 23, 1, '#e6e9f0');
      p.rect(43, T + 74, 23, 2, '#8f96ab');
      p.rect(45, T + 21, 9, 26, INK);
      p.rect(46, T + 22, 7, 24, '#fffef8');
      const heads = [
        ['#4a90bd', '#7d4a34', '#f0c6a0'],
        ['#cfe3d8', '#e99a3f', '#d9a07a'],
        ['#4a90bd', '#2a2430', '#8a5a3c'],
        ['#e8b7c4', '#dcdfe8', '#f0c6a0']
      ];
      heads.forEach(([a, h1, s], i) => {
        p.rect(47, T + 23 + i * 6, 5, 5, a);
        p.rect(48, T + 24 + i * 6, 3, 2, h1);
        p.rect(48, T + 25 + i * 6, 3, 2, s);
      });
      p.rect(56, T + 21, 8, 15, INK);
      p.rect(57, T + 22, 6, 13, '#8fc4dc');
      p.line(58, T + 32, 62, T + 24, '#d8f0f8');
      p.line(58, T + 29, 60, T + 25, '#d8f0f8');
      p.rect(56, T + 39, 8, 8, '#8f96ab');
      p.rect(59, T + 41, 2, 4, INK);
      p.rect(50, T + 52, 9, 18, INK);
      p.rect(51, T + 53, 7, 16, '#363b50');
      p.rect(51, T + 53, 7, 2, '#1c2030');
      p.rect(50, T + 70, 9, 2, '#e6e9f0');
      /* the sign, with bulbs that take turns */
      p.rect(2, T - 2, 70, 17, INK);
      p.rect(4, T, 66, 13, '#fff6df');
      p.rect(4, T + 11, 66, 2, '#e2cf9f');
      const t = WORDS.you.photos;
      LL.text(p, t, 37 - round(LL.width(t) / 2), T + 2, RED[2]);
      for (let i = 0; i < 12; i++) {
        const on = (i + bulb) % 3 === 0;
        p.rect(4 + i * 6, T - 4, 3, 3, INK);
        p.rect(4 + i * 6, T - 5, 3, 3, on ? '#fffbe0' : GOLD[1]);
        if (on) p.rect(3 + i * 6, T - 6, 5, 5, '#ffe08a', 0.35);
      }
      /* a suitcase on the roof with a strap round it, and an umbrella, just in case */
      p.rect(12, 6, 30, 14, INK);
      p.rect(13, 7, 28, 12, '#9a6a3c');
      p.rect(13, 7, 28, 2, '#c08a52');
      p.rect(13, 17, 28, 2, '#6f4726');
      p.rect(24, 3, 7, 4, INK);
      p.rect(25, 4, 5, 3, '#6f4726');
      for (const x of [18, 34]) {
        p.rect(x, 6, 3, 14, '#4a2f1e');
        p.rect(x, 11, 3, 3, GOLD[2]);
      }
      p.rect(27, 10, 5, 5, '#3f8f8a');
      p.rect(28, 11, 3, 3, '#e6bd55');
      p.line(45, 18, 66, 12, INK);
      p.line(45, 17, 66, 11, '#2f7a5a');
      p.line(45, 16, 66, 10, '#46a37a');
      p.line(45, 15, 64, 10, '#2f7a5a');
      p.line(66, 11, 69, 10, GOLD[2]);
      p.set(70, 11, GOLD[2]);
      p.set(70, 12, GOLD[2]);
      return p;
    });
  /* where it lands, and where everybody stands */
  const AT = [156, 262],
    YOU = [226, 268],
    OUT = [143, 272];

  /* ---------- the inside ----------
     One tall round room with a glowing column up the middle, all the way out of sight. There's a round desk at the bottom of it,
     and big sandy arches that look as if they grew there. The lamps in the wall are photos of everybody who's ever sat on that stool, with a light behind them */
  const SAND = ['#3b2415', '#6b4526', '#9c6c3a', '#c99a59', '#ecc98a', '#fff0c8'],
    GLOW = ['#0d3533', '#17635a', '#2f9f88', '#6fdcb8', '#c8ffe6', '#f6fffb'],
    COL = ['#ee4630', '#ffd400', '#46a37a', '#4a90bd', '#fff6df', '#d96a98', '#e98a3a'];
  const lay = (w, h) => {
    const k = h / 270,
      fl = round(h * 0.54),
      cx = round(w * 0.6),
      base = round(fl + h * 0.115),
      rx = round(min(w * 0.15, 86 * k)),
      ry = round(21 * k);
    return { k, fl, cx, base, rx, ry, top: base - round(33 * k), tube: round(14 * k), roof: round(h * 0.055), stool: [round(w * 0.33), round(fl + h * 0.135)], them: [cx + round(rx * 0.8), base + round(15 * k)], ex: round(w * 0.428) };
  };
  /* a tiny photo of somebody. A few of them are rabbits */
  const tiny = (p, x, y, n) => {
    const r = i => rnd(n, i, 53);
    if (r(3) < 0.3) {
      const c = ['#f4ead2', '#8a7f78', '#c98f5a', '#453c49'][floor(r(4) * 4)];
      p.rect(x - 3, y - 6, 2, 6, c);
      p.rect(x + 1, y - (r(5) < 0.5 ? 6 : 4), 2, 6, c);
      p.oval(x, y + 2.4, 4, 3.6, c);
      p.set(x - 2, y + 2, INK);
      p.set(x + 1, y + 2, INK);
    } else {
      const hair = D.HAIR[Object.keys(D.HAIR)[floor(r(6) * 12)]] || D.HAIR.brown,
        skin = Object.values(D.SKIN)[floor(r(7) * Object.keys(D.SKIN).length)];
      p.rect(x - 4, y + 4, 8, 3, ['#36719f', '#a93325', '#46996c', '#e6bd55', '#5a3b85'][floor(r(8) * 5)]);
      p.oval(x, y - 0.5, 3.6, 4, hair[2]);
      p.rect(x - 2, y - 1, 4, 5, skin[3]);
      p.set(x - 2, y, INK);
      p.set(x + 1, y, INK);
    }
  };
  /* one arm of an arch. l: [x, y, how thick] at each end and in the middle. It's lumpy, the way something that's grown is */
  const arm = (p, l, n, dim = 0) => {
    const [[x0, y0, r0], [x1, y1, r1], [x2, y2, r2]] = l,
      len = round(abs(x2 - x0) + abs(y2 - y0)),
      at = i => {
        const u = i / len,
          v = 1 - u;
        return [v * v * x0 + 2 * v * u * x1 + u * u * x2, v * v * y0 + 2 * v * u * y1 + u * u * y2, (v * v * r0 + 2 * v * u * r1 + u * u * r2) * (1 + 0.16 * sin(i * 0.17 + n) + 0.08 * sin(i * 0.41 + n * 3))];
      };
    for (const [f, o, c] of [
      [1, 1.4, INK],
      [1, 0, SAND[1]],
      [0.84, 0, SAND[2]],
      [0.55, 0, SAND[3]],
      [0.24, 0, SAND[4]]
    ])
      for (let i = 0; i <= len; i++) {
        const [x, y, r] = at(i),
          s = f < 1 ? (x > p.lit ? -1 : 1) * r * (1 - f) * 0.62 : 0;
        p.oval(x + s, y, max(0.6, r * f + o), max(0.6, r * f + o), c);
      }
    /* little holes in it, and the dark further up */
    for (let i = 3; i < len; i += 4) {
      const [x, y, r] = at(i),
        q = (rnd(i, n, 91) - 0.5) * r * 1.7,
        o = (rnd(i, n, 93) - 0.5) * r;
      if (r < 3) continue;
      p.oval(round(x + q), round(y + o), r > 7 ? 1.6 : 1, r > 7 ? 1.4 : 1, SAND[0], 0.7);
      p.set(round(x + q), round(y + o) + (r > 7 ? 2 : 1), SAND[4], 0.6);
    }
    if (dim)
      for (let i = 0; i <= len; i++) {
        const [x, y, r] = at(i);
        if (i % 2) p.oval(x, y, r + 1, 1, '#1a0f14', dim);
      }
  };
  const lights = [];
  const hall = (w, h) =>
    pic(`hall${w}x${h}`, () => {
      const p = new Px(w, h),
        { k, fl, cx, base, rx, ry, top, tube, roof, stool, ex } = lay(w, h),
        R = w * 0.74,
        U = x => max(-0.985, min(0.985, (x - cx) / R)),
        mix = (a, b, u) => a + (b - a) * u;
      lights.length = 0;
      p.lit = cx;
      /* the wall goes right round and up out of sight. It's gold, and green nearer the column */
      for (let x = 0; x < w; x++) {
        const a = asin(U(x)),
          e = floor(asin(U(x - 1)) * 11 + 60) !== floor(a * 11 + 60);
        p.rect(x, 0, 1, fl, e ? '#4a2c17' : '#7a5026');
        if (floor(a * 22 + 120) % 2) p.rect(x, 0, 1, fl, '#5f3c1e', 0.5);
      }
      /* the lamps, in rows that miss each other */
      const gap = 29 * k,
        rr = 10.5 * k;
      for (let j = 0, y = fl - 19 * k; y > -rr; j++, y -= gap * 0.88)
        for (let i = -15; i <= 15; i++) {
          const a = ((i + (j % 2) / 2) * gap) / R;
          if (abs(a) > 1.3) continue;
          const x = round(cx + sin(a) * R),
            s = cos(a),
            Y = round(y - (1 - s) * (j - 1) * -5 * k),
            n = j * 41 + i + 20;
          if (x < -rr || x > w + rr) continue;
          p.oval(x, Y, rr * s + 1.5, rr + 1.5, INK);
          p.oval(x, Y, rr * s + 0.5, rr + 0.5, GOLD[1]);
          p.oval(x, Y + 0.5, max(1, (rr - 1.4) * s), rr - 1.4, '#b8741f');
          p.oval(x, Y + 0.5, max(1, (rr - 2.4) * s), rr - 2.4, '#f0b64c');
          p.oval(x, Y, max(1, (rr - 4) * s), rr - 4, '#ffe09a');
          if (s > 0.8 && k > 0.75 && rnd(n, 2, 57) < 0.62) tiny(p, x, Y, n);
          else p.oval(x, Y - 1, max(1, (rr - 6.5) * s), rr - 6.5, '#fff6d8');
        }
      /* the light from the column, and the dark everywhere else */
      for (let q = 6; q > 0; q--) p.oval(cx, fl * 0.62, tube * (1.2 + q * 1.15), fl * (0.62 + q * 0.09), GLOW[2], 0.075);
      for (let y = 0; y < fl; y++)
        for (let x = 0; x < w; x++) {
          const u = abs(x - cx) / w,
            a = min(0.8, max(0, u * 0.95 - 0.12) + max(0, 0.62 - (y / fl) * 1.15));
          p.set(x, y, '#1a0f14', a);
        }
      p.rect(0, fl - 4, w, 4, SAND[1]);
      p.rect(0, fl - 4, w, 1, SAND[3]);
      /* the floor round the edge, a long way down */
      for (let y = fl; y < h; y++) {
        const u = (y - fl) / (h - fl);
        p.rect(0, y, w, 1, y % 3 ? '#33221a' : '#2a1b16');
        p.rect(0, y, w, 1, '#120b10', 0.45 - u * 0.3);
      }
      /* the way you came in looks very small from here */
      const dx = round(w * 0.035),
        dy = fl - 44;
      p.rect(dx - 4, dy - 16, 36, 66, INK);
      p.rect(dx - 2, dy - 14, 32, 62, RED[3]);
      p.rect(dx - 2, dy - 14, 32, 12, '#fff6df');
      LL.text(p, WORDS.lift.out, dx + 14 - round(LL.width(WORDS.lift.out) / 2), dy - 13, RED[2]);
      p.rect(dx, dy, 28, 49, '#0f1a30');
      p.set(dx + 24, dy + 6, '#ffffff');
      p.set(dx + 22, dy + 12, '#cfe0f4');
      folds(p, dx, dy, 21, 47);
      p.rect(dx, dy, 28, 1, GOLD[2]);

      /* a round floor of metal mesh, up a step, with the light coming through it from underneath */
      const fy = base + round(8 * k),
        FX = round(w * 0.47),
        FY = round(h * 0.2),
        fcx = round(w * 0.56);
      p.oval(fcx, fy + 13 * k, FX + 3, FY + 2, INK);
      p.oval(fcx, fy + 11 * k, FX + 1, FY, SAND[0]);
      p.oval(fcx, fy + 6 * k, FX + 1, FY, SAND[1]);
      for (let i = 0; i < 44; i++) {
        const a = (i / 44) * PI,
          X = fcx + cos(a) * FX,
          Y = fy + sin(a) * FY + 5 * k;
        p.oval(X, Y, 2.2, 1.7, INK);
        p.oval(X, Y - 0.4, 1.4, 1, i % 2 ? '#ffe09a' : GLOW[4]);
      }
      p.oval(fcx, fy + 1.5, FX + 1, FY, SAND[3]);
      p.oval(fcx, fy, FX, FY, INK);
      for (let y = fy - FY; y <= fy + FY; y++) {
        const half = Math.sqrt(max(0, 1 - ((y - fy) / FY) ** 2)) * (FX - 3),
          d = 30 / (y - fl + 26 * k),
          z = d * 24;
        for (let x = round(fcx - half); x < fcx + half; x++) {
          if (x < 0 || x >= w || y >= h) continue;
          const g = (((x - cx) * d) / 4.2 + 400) % 1,
            f = z % 1,
            big = floor(((x - cx) * d) / 42 + 90) !== floor(((x - 1 - cx) * d) / 42 + 90) || floor(z / 6) !== floor((30 / (y + 1 - fl + 26 * k)) * 4),
            near = min(1, Math.hypot((x - cx) / (w * 0.3), (y - base) / (h * 0.2)));
          if (big) p.set(x, y, '#a08a63');
          else if (g < 0.3 || f < 0.24) {
            p.set(x, y, f < 0.24 ? '#7d7062' : '#695d52');
            p.set(x, y, GLOW[3], 0.25 * (1 - near));
          } else {
            p.set(x, y, '#3a2416');
            p.set(x, y, '#e09a3c', 0.3 + 0.2 * rnd(floor(((x - cx) * d) / 42 + 90), floor(z / 6), 37));
            p.set(x, y, GLOW[3], 0.8 * (1 - near));
          }
        }
      }
      for (let y = fy - FY; y <= min(h - 1, fy + FY); y++) {
        const half = Math.sqrt(max(0, 1 - ((y - fy) / FY) ** 2)) * FX;
        for (let x = max(0, round(fcx - half)); x < min(w, fcx + half); x++) p.set(x, y, '#1a0f14', min(0.5, max(0, abs(x - cx) / w - 0.16)));
      }
      /* the arches: the ones at the back, and then the two nearest */
      const ring = [cx, roof];
      for (const [f, r, n, dim] of [
        [-0.232, 5, 1, 0.3],
        [0.215, 5, 2, 0.3],
        [-0.41, 8, 3, 0.12],
        [0.375, 8, 4, 0.12]
      ]) {
        const X = cx + f * w,
          Y = r > 6 ? fl + 17 * k : fl + 4 * k,
          s = f < 0 ? -1 : 1,
          q = r * k,
          H = Y - roof;
        /* the twig that goes out to the wall, a little one in the crook of it, and then the big one over the top */
        arm(p, [[X + s * q * 0.2, Y - H * 0.34, q * 0.8], [X + s * 14 * k, Y - H * 0.6, q * 0.55], [X + s * (r > 6 ? 40 : 26) * k, Y - H * 1.08, q * 0.4]], n + 7, dim);
        arm(p, [[X, Y - H * 0.42, q * 0.6], [X + s * 3 * k, Y - H * 0.62, q * 0.36], [X - s * w * 0.012, Y - H * 0.86, q * 0.26]], n + 3, dim);
        arm(p, [[X, Y - q * 1.5, q * 1.6], [X + s * 9 * k, Y - H * 0.84, q * 0.72], [ring[0] + s * tube * 1.7, roof + 3 * k, q * 0.62]], n, dim);
        /* its foot, spread out over the mesh like roots */
        for (const [o, a, c] of [
          [1.6, 1.5, INK],
          [0, 0, SAND[1]],
          [-1.4, -2, SAND[2]]
        ])
          for (let i = -3; i < 4; i++) p.oval(X + i * q * 0.62, Y + o * 0.6 - abs(i) * 0.4 * k + (i % 2 ? 1.6 * k : 0), q * 0.62 + a, 3 * k + a * 0.6, c);
        for (let i = 0; i < 4; i++) p.oval(X - s * (q * 0.5 - i * 1.2), Y - (3 + i * 3) * k, q * (1.2 - i * 0.14), 3 * k, SAND[2]);
      }
      /* wires, looped about by somebody who meant to come back and tidy up */
      const wire = (x0, y0, x1, y1, sag, c) => {
        for (let i = 0; i <= 90; i++) {
          const u = i / 90,
            x = mix(x0, x1, u),
            y = mix(y0, y1, u) + sin(u * PI) * sag;
          p.rect(round(x), round(y), 2, 2, INK);
          p.set(round(x), round(y), c);
        }
      };
      wire(cx - tube * 2, roof, cx - w * 0.262, fl * 0.46, 26 * k, '#a93325');
      wire(cx - tube * 1.6, roof, cx - w * 0.41, fl * 0.34, 44 * k, '#7d8398');
      wire(cx + tube * 1.6, roof, cx + w * 0.22, fl * 0.4, 30 * k, '#4a90bd');
      wire(cx + tube * 2, roof, cx + w * 0.38, fl * 0.36, 40 * k, '#e6bd55');
      /* photos hung up to dry, from one arch to the next */
      const [x0, x1] = [round(cx - w * 0.4), round(cx - w * 0.245)],
        hang = x => fl - round(h * 0.225) + round(sin(((x - x0) / (x1 - x0)) * PI) * 9 * k);
      for (let x = x0; x < x1; x++) p.set(x, hang(x), '#f4ead2');
      for (let x = x0 + round(16 * k), i = 0; x < x1 - 8; x += round(20 * k), i++) {
        const y = hang(x);
        p.rect(x - 1, y - 2, 2, 5, GOLD[2]);
        p.rect(x - 4, y + 2, 8, 23, INK);
        p.rect(x - 3, y + 3, 6, 21, '#fffef8');
        for (let j = 0; j < 4; j++) {
          p.rect(x - 2, y + 4 + j * 5, 4, 4, ['#4a90bd', '#cfe3d8', '#e8b7c4', '#ecd69a'][(i + j) % 4]);
          p.rect(x - 1, y + 5 + j * 5, 2, 3, ['#f0c6a0', '#8a5a3c', '#d9a07a'][(i * 2 + j) % 3]);
        }
      }
      /* the ring it all hangs from */
      for (const [a, y, c] of [
        [3.1, 5, INK],
        [3, 4, GOLD[0]],
        [2.9, 2, GOLD[2]],
        [2.5, 1, SAND[1]],
        [1.7, 1, INK]
      ])
        p.oval(cx, roof + y * k - 3 * k, tube * a, 6.5 * k, c);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * PI * 2;
        p.oval(cx + cos(a) * tube * 2.7, roof - k + sin(a) * 5 * k, 1.8, 1.8, i % 2 ? '#fffbe0' : '#ffd070');
      }

      /* the desk goes right round the column, in six slices, with a great many buttons on it. Three of them matter */
      p.oval(cx, base + 5 * k, rx * 0.8, ry * 0.7, '#120b10', 0.55);
      for (let y = top; y < base + 2 * k; y++) {
        const u = (y - top) / (base - top),
          a = rx * (0.27 + 0.42 * (1 - u) ** 2 + 0.17 * u ** 4);
        p.rect(round(cx - a - 1), y, round(a * 2 + 2), 1, INK);
        for (let x = round(cx - a); x < cx + a; x++) {
          const v = (x - cx) / a;
          p.set(x, y, floor(asin(max(-1, min(1, v))) * 5 + 50) % 2 ? RED[1] : RED[2]);
          p.set(x, y, '#120b10', min(0.7, abs(v) * 0.5 + (1 - u) * 0.35));
        }
      }
      for (const [o, c] of [
        [2.6, INK],
        [1.4, GOLD[0]],
        [0, GOLD[2]]
      ])
        for (let x = round(cx - rx * 0.46); x <= cx + rx * 0.46; x++) {
          const v = (x - cx) / (rx * 0.47);
          p.rect(x, round(base - k + Math.sqrt(1 - v * v) * 5 * k + o), 1, 2, c);
        }
      p.oval(cx, top + 5 * k, rx + 2, ry + 1, INK);
      p.oval(cx, top + 3.4 * k, rx + 1, ry, SAND[1]);
      p.oval(cx, top + 1.6 * k, rx + 1, ry, SAND[3]);
      p.oval(cx, top, rx, ry, INK);
      p.oval(cx, top, rx - 1.5, ry - 1, '#4a4f66');
      p.oval(cx, top - 0.8, rx - 3, ry - 2, '#5d637c');
      /* six slices, turn and turn about, with a brass strip between them */
      for (let y = round(top - ry); y <= top + ry; y++)
        for (let x = round(cx - rx); x <= cx + rx; x++) {
          const X = (x + 0.5 - cx) / (rx - 3),
            Y = (y + 0.5 - top + 0.8) / (ry - 2),
            r = Math.hypot(X, Y);
          if (r > 1) continue;
          const s = ((Math.atan2(Y, X) - 0.52 + PI * 4) / (PI / 3)) % 6,
            e = min(s % 1, 1 - (s % 1)) * r * rx;
          p.set(x, y, e < 1.5 ? GOLD[2] : e < 2.8 ? GOLD[0] : r > 0.95 ? '#8f96ab' : floor(s) % 2 ? '#59607a' : '#474d66');
        }
      /* buttons, dials and levers, in rings */
      let n = 0;
      for (const [f, m] of [
        [0.83, 36],
        [0.6, 24]
      ])
        for (let i = 0; i < m; i++, n++) {
          const s6 = ((i % (m / 6)) + 0.5) / (m / 6),
            a = 0.52 + (floor(i / (m / 6)) + 0.12 + s6 * 0.76) * (PI / 3),
            x = round(cx + cos(a) * rx * f),
            y = round(top - 1 + sin(a) * (ry - 1) * f),
            q = rnd(n, 1, 77),
            c = COL[floor(rnd(n, 2, 77) * COL.length)];
          /* leave a gap for the big red one */
          if (f < 0.7 && abs(x - cx) < 15 * k && y > top) continue;
          if (q < 0.15) {
            /* a lever */
            p.rect(x - 1, y - 7, 3, 9, INK);
            p.rect(x, y - 6, 1, 7, '#e6e9f0');
            p.rect(x - 2, y - 9, 5, 4, INK);
            p.rect(x - 1, y - 8, 3, 2, c);
          } else if (q < 0.3) {
            p.oval(x, y, 4, 3.2, INK);
            p.oval(x, y - 0.4, 3, 2.2, '#fff6df');
            p.line(x, y, x + 1, y - 2, RED[4]);
          } else {
            p.rect(x - 2, y - 2, 5, 5, INK);
            p.rect(x - 1, y - 1, 3, 3, c);
            p.rect(x - 1, y - 1, 3, 1, '#ffffff', 0.6);
            if (rnd(n, 3, 77) < 0.6) lights.push([x - 1, y - 1, c, rnd(n, 4, 77) * 9]);
          }
        }
      /* the one nobody presses */
      const bx = cx,
        by = top + round(ry * 0.6);
      p.oval(bx, by + 1, 8, 4.4, INK);
      p.oval(bx, by, 7, 3.6, '#ffd400');
      for (let i = -6; i < 7; i += 4) p.rect(bx + i, by - 2, 2, 5, INK, 0.85);
      p.oval(bx, by - 1, 4.4, 2.6, INK);
      p.oval(bx, by - 2, 3.6, 2.4, '#ee4630');
      p.oval(bx - 1, by - 3, 1.4, 0.8, '#ffb3a0');
      /* the collar the column stands in */
      p.oval(cx, top - 2 * k, tube * 1.55, 6 * k, INK);
      p.oval(cx, top - 3 * k, tube * 1.45, 5.2 * k, GOLD[0]);
      p.oval(cx, top - 4.5 * k, tube * 1.4, 5 * k, GOLD[2]);
      p.oval(cx, top - 5 * k, tube * 1.2, 4 * k, INK);
      /* what day it is, on a screen that swings out */
      const bw = round(46 * k),
        bh = round(23 * k),
        BX = cx + round(rx * 0.52),
        BY = top - round(45 * k);
      p.line(cx + tube + 1, BY + bh * 0.4, BX, BY + bh * 0.5, INK);
      p.rect(cx + tube, BY + round(bh * 0.4), BX - cx - tube + 2, 3, INK);
      p.rect(cx + tube, BY + round(bh * 0.4) + 1, BX - cx - tube + 2, 1, '#c3c8d6');
      p.rect(BX - 3, BY - 3, bw + 6, bh + 6, INK);
      p.rect(BX - 2, BY - 2, bw + 4, bh + 4, GOLD[1]);
      p.rect(BX - 2, BY - 2, bw + 4, 1, GOLD[3]);
      for (const [x, y] of [[-2, -2], [bw, -2], [-2, bh], [bw, bh]]) p.rect(BX + x, BY + y, 2, 2, GOLD[0]);
      p.rect(BX + round(bw * 0.3), BY + bh + 3, 2, top - BY - bh - 3, INK);
      L.board = [BX, BY, bw, bh];
      /* the camera, on a long bendy arm */
      const [sx, sy] = stool,
        ey = fl - round(h * 0.045),
        ax = cx - round(rx * 0.7);
      for (let i = 0; i <= 50; i++) {
        const u = i / 50,
          x = mix(ax, ex + 8, u),
          y = mix(top - 1, ey - 4, u) - sin(u * PI) * 24 * k;
        p.oval(x, y, 1.9, 1.9, INK);
        if (i % 2) p.oval(x, y, 1, 1, '#c3c8d6');
      }
      p.rect(ex - 5, ey - 8, 17, 15, INK);
      p.rect(ex - 4, ey - 7, 15, 13, '#4a4f66');
      p.rect(ex - 4, ey - 7, 15, 2, '#7d8398');
      p.oval(ex - 6, ey, 5, 6, INK);
      p.oval(ex - 6, ey, 4, 5, '#8f96ab');
      p.oval(ex - 7, ey, 2.6, 3.6, '#17324f');
      p.set(ex - 8, ey - 2, '#ffffff');
      L.lamp = [ex + 3, ey - 11];
      /* the stool, on a great big screw */
      p.oval(sx, sy + 1, 13, 3, '#120b10', 0.55);
      p.oval(sx, sy, 9, 2.4, INK);
      p.oval(sx, sy - 0.6, 8, 1.8, '#7d8398');
      p.rect(sx - 2, sy - 15, 4, 15, INK);
      for (let y = 0; y < 14; y += 2) p.rect(sx - 1, sy - 15 + y, 2, 1, '#c3c8d6');
      p.oval(sx, sy - 16, 8.4, 3, INK);
      p.oval(sx, sy - 17, 7.4, 2.4, RED[4]);
      p.oval(sx - 2, sy - 17.6, 3, 0.8, RED[5]);
      return p;
    });
  /* the column's glass, front and back, and what goes up and down inside it: strips of photos, still wet */
  const glass = (r, H, front) =>
    pic(`glass${r}x${H}${front}`, () => {
      const p = new Px(r * 2 + 4, H);
      for (let x = 0; x < r * 2 + 4; x++) {
        const u = (x + 0.5 - r - 2) / (r + 1.5),
          e = abs(u);
        if (!front) p.rect(x, 0, 1, H, GLOW[e > 0.86 ? 0 : e > 0.66 ? 1 : e > 0.38 ? 2 : 3]);
        else if (x < 1 || x > r * 2 + 2) p.rect(x, 0, 1, H, INK);
        else if (u > -0.72 && u < -0.5) p.rect(x, 0, 1, H, '#ffffff', 0.62);
        else if (u > 0.6 && u < 0.7) p.rect(x, 0, 1, H, '#ffffff', 0.3);
        else if (e > 0.8) p.rect(x, 0, 1, H, GLOW[1], 0.55);
      }
      if (front)
        for (let y = round(H * 0.3); y < H; y += round(H * 0.34)) {
          p.rect(0, y, r * 2 + 4, 4, INK);
          p.rect(1, y + 1, r * 2 + 2, 2, GOLD[2]);
          p.rect(1, y + 1, r + 1, 1, GOLD[3]);
        }
      return p;
    });
  const wet = (n, H) =>
    pic(`wet${n}x${H}`, () => {
      const p = new Px(7, H);
      p.rect(0, 0, 7, H, GLOW[5]);
      p.rect(6, 0, 1, H, GLOW[3]);
      for (let y = 2, i = 0; y < H - 4; y += 8, i++) {
        p.rect(1, y, 5, 6, ['#4a90bd', '#e98a3a', '#d96a98', '#46a37a', '#8f6fc0'][(i + n) % 5]);
        p.rect(2, y + 1, 3, 2, ['#7d4a34', '#2a2430', '#e6bd55', '#dcdfe8'][(i * 3 + n) % 4]);
        p.rect(2, y + 3, 3, 2, ['#f0c6a0', '#8a5a3c', '#d9a07a'][(i + n * 2) % 3]);
      }
      return p;
    });
  /* four photos of the days you've just been handed. Nobody's taken them yet */
  L.strip = (day, look) =>
    pic('s' + day + LL.meKey(look), () => {
      const p = new Px(56, 217);
      p.rect(0, 0, 56, 217, '#fffef8');
      ['gasp', 'flat', 'grin', 'tongue'].forEach((mood, i) => {
        const q = new Px(48, 50);
        q.blit(LL.Booth.photo({ look, mood }), 0, 0);
        /* somebody's got into the last one */
        if (i === 3) q.blit(LL.face(LL.who(D.PEOPLE.odd), 0, 0, 'wink'), 20, 6);
        const t = S.dayName(day + i).slice(0, 3),
          n = LL.width(t);
        q.rect(0, 40, n + 5, 10, '#fffef8');
        LL.text(q, t, 2, 41, '#8c281d');
        p.blit(q, 4, 4 + i * 53);
      });
      return p;
    });

  const inside = (L.inside = (o = {}) => ({
    id: 'lift',
    cls: 'inlift',
    n: 0,
    flash: 0,
    bulbs: 0,
    seat: 0,
    drop: -1,
    face: 'r',
    ...o,
    draw(x, w, h, t, dt) {
      const calm = UI.set.calm,
        q = lay(w, h);
      x.drawImage(hall(w, h).canvas(), 0, 0);
      /* the column. It breathes when it's parked, and it really goes when it's going */
      const { cx, top, tube, roof, k } = q,
        cy = roof + round(2 * k),
        ch = top - round(6 * k) - cy,
        cl = cx - tube - 2,
        len = round(ch * 0.52);
      this.beat = (this.beat || 0) + dt * (this.going ? 5.2 : 1.3);
      this.amp = (this.amp || 0) + ((this.going ? 1 : 0.22) - (this.amp || 0)) * min(1, dt * 2.5);
      const up = calm ? 0 : sin(this.beat) * this.amp;
      x.drawImage(glass(tube, ch, 0).canvas(), cl, cy);
      x.save();
      x.beginPath();
      x.rect(cl, cy, tube * 2 + 4, ch);
      x.clip();
      for (const [i, f] of [
        [0, -0.62],
        [1, 0],
        [2, 0.62]
      ]) {
        const X = round(cx + f * tube - 3),
          s = wet(i, len).canvas();
        x.drawImage(s, X, round(cy - len * 0.34 + up * len * 0.3));
        x.drawImage(s, X, round(cy + ch - len * 0.66 - up * len * 0.3));
      }
      x.restore();
      x.drawImage(glass(tube, ch, 1).canvas(), cl, cy);
      /* and it lights everything near it */
      x.fillStyle = GLOW[3];
      for (let i = 1; i < 5; i++) {
        x.globalAlpha = 0.05 + (calm ? 0.01 : 0.022 * (1 + up));
        x.beginPath();
        x.ellipse(cx, cy + ch * 0.55, tube * (1 + i * 0.9), ch * (0.5 + i * 0.08), 0, 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
      /* the buttons, minding their own business */
      for (const [X, Y, c, k] of lights) {
        if (calm ? k < 4.5 : floor(t * (this.going ? 5 : 1.1) + k) % 3) continue;
        x.fillStyle = '#ffffff';
        x.fillRect(X, Y, 3, 2);
        x.fillStyle = c;
        x.globalAlpha = 0.5;
        x.fillRect(X - 1, Y - 1, 5, 4);
        x.globalAlpha = 1;
      }
      /* what day it says */
      const [bx, by, bw, bh] = L.board,
        name = S.dayName(this.day).slice(0, 3),
        tx = bx + round((bw - LL.width(name)) / 2);
      x.fillStyle = INK;
      x.fillRect(bx, by, bw, bh);
      x.fillStyle = '#12413c';
      x.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
      x.drawImage(
        pic('d' + name, () => {
          const p = new Px(LL.width(name) + 2, 12);
          LL.text(p, name, 0, 1, '#c8ffe6');
          return p;
        }).canvas(),
        tx,
        by + round((bh - 11) / 2)
      );
      x.fillStyle = 'rgba(0,0,0,.4)';
      x.fillRect(bx + 2, by + (bh >> 1), bw - 4, 1);
      /* the light on the camera */
      if (this.going && floor(t * 6) % 2) {
        x.fillStyle = '#ee4630';
        x.fillRect(L.lamp[0], L.lamp[1], 3, 3);
      }
      /* you, and them */
      const me = LL.me(M.look),
        blink = floor(t * 9) % 41 < 2 ? 1 : 0,
        you = this.seat ? LL.walker(me, 'd', 0, 'sit', 0, blink) : LL.walker(me, 'r', 0, '', 0, blink),
        yc = LL.Booth.keep('ly' + LL.meKey(M.look) + this.seat + blink, () => you).canvas(),
        [sx, sy] = q.stool;
      if (this.seat) x.drawImage(yc, sx - (yc.width >> 1), sy - 12 - yc.height + 10);
      else x.drawImage(yc, round(w * 0.255) - (yc.width >> 1), sy - yc.height);
      const [ox, oy] = q.them,
        busy = this.face === 'u',
        step = this.going && !calm ? floor(t * 5) % 2 : 0,
        say = UI.talking && this.face !== 'u' ? floor(t * 7) % 2 : 0,
        dir = this.face === 'l' ? 'r' : this.face,
        oc = LL.Booth.keep('lo' + dir + step + say, () => LL.walker(LL.who(D.PEOPLE.odd), dir, step, busy ? 'tend' : '', say, 0)).canvas();
      x.save();
      if (this.face === 'l') {
        x.translate(ox * 2 + 1, 0);
        x.scale(-1, 1);
      }
      x.drawImage(oc, ox - (oc.width >> 1), oy - oc.height);
      x.restore();
      /* the strip, coming down out of the ceiling as if that was normal */
      if (this.drop >= 0) {
        this.drop = min(1, this.drop + dt * (calm ? 6 : 1.5));
        const e = 1 - (1 - this.drop) ** 3,
          s = L.strip(this.to, M.look).canvas(),
          k = h > 330 ? 1.4 : 1,
          H = round(217 * k),
          X = round(w * 0.5 - 28 * k),
          Y = round(-H + (H + max(4, (h - H) * 0.24)) * e);
        x.fillStyle = 'rgba(20,8,12,.55)';
        x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(20,8,12,.5)';
        x.fillRect(X + 4, Y + 5, round(56 * k), H);
        x.drawImage(s, X, Y, round(56 * k), H);
      }
      this.flash = max(0, this.flash - dt * 2);
      if (this.flash > 0 && !calm) {
        x.fillStyle = `rgba(255,255,255,${min(1, this.flash * 1.2)})`;
        x.fillRect(0, 0, w, h);
      }
    }
  }));

  /* ---------- the film ---------- */
  const say = (l, o) => UI.talk('odd', l, null, o),
    fill = (l, day) => l.map(t => (typeof t === 'string' ? t.replace(/\{day\}/g, S.dayName(day)) : t));
  /* the booth in the yard: it's lit up, so it lights the grass as well */
  const land = () => {
    const e = { k: 'lift', scene: 'yard', c: L.booth(0).canvas(), x: AT[0], y: AT[1] },
      lamp = [AT[0] - 14, AT[1] - 40],
      sc = W.scene;
    let open = 0,
      on = 1,
      n = 0;
    W.extra.push(e);
    sc.lamps = [...sc.lamps, lamp];
    const beat = setInterval(() => {
      n++;
      e.c = L.booth(UI.set.calm ? 0 : n % 3, open).canvas();
      if (on && n % 9 === 1) A.play('hum', 0.6);
    }, 330);
    return {
      e,
      open: v => (open = v),
      gone() {
        on = 0;
        clearInterval(beat);
        W.extra = W.extra.filter(q => q !== e);
        sc.lamps = sc.lamps.filter(q => q !== lamp);
      }
    };
  };
  /* four flashes, and it's not there any more */
  const off = async (B, live) => {
    B.open(0);
    A.play('whirr');
    for (let i = 0; i < 4 && live(); i++) {
      A.play('photo');
      if (!UI.set.calm) L.white(i === 3 ? 1 : 0.55);
      B.e.up = UI.set.calm ? 0 : (i + 1) * 3;
      await wait(UI.set.calm ? 300 : 330);
    }
    B.gone();
  };
  /* the whole screen goes white and comes back */
  L.white = (k = 1) => {
    const d = document.createElement('div');
    d.className = 'liftwhite';
    d.style.opacity = k;
    document.body.appendChild(d);
    requestAnimationFrame(() => requestAnimationFrame(() => (d.style.opacity = 0)));
    setTimeout(() => d.remove(), 900);
  };

  /* 1 if they came and you went with them. The usual page never comes up */
  L.comes = async () => {
    const g = M.g,
      run = M.run,
      live = () => run === M.run,
      T = D.LIFT;
    if (!S.liftDue(g)) return 0;
    const w = M.fineDay();
    if (!w) return 0;
    const first = S.liftFirst(g),
      min0 = g.min,
      hud = UI.hidehud,
      end = () => {
        UI.hidehud = hud;
        g.min = W.min = min0;
        W.focus = null;
        W.gone('odd');
      };
    UI.closeAll();
    M.cut = 1;
    await M.fade(1);
    if (!live()) return 1;
    M.waiting = null;
    UI.hidehud = 1;
    W.go('yard', ...YOU);
    /* it's late. Nothing's saved once a rescue's closed, so its clock can be moved */
    g.min = W.min = 1275;
    W.player.dir = 'l';
    W.player.act = '';
    W.npcs = [];
    const B = land();
    W.focus = { x: AT[0] + 40, y: AT[1] - 30 };
    W.snap();
    await M.fade(0);
    await wait(1100);
    if (!live()) return B.gone(), 1;
    await UI.talk('', T.here, null);
    if (!live()) return B.gone(), 1;
    B.open(1);
    A.play('hang');
    await wait(500);
    const n = W.person('odd', D.PEOPLE.odd, ...OUT);
    n.dir = 'r';
    W.refresh();
    await wait(700);
    if (!live()) return B.gone(), 1;
    let l = T.hello,
      v = -1;
    const left = [0, 1, 2, 3];
    for (;;) {
      const i = await UI.talk('odd', l, left.map(k => T.ask[k]));
      if (!live()) return B.gone(), 1;
      v = left[i];
      if (v > 1) break;
      left.splice(i, 1);
      l = v ? T.booth : T.who;
    }
    await say(v === 3 ? T.yes : T.no);
    if (!live()) return B.gone(), 1;
    W.gone('odd');
    A.play('hang');
    if (v === 2) {
      await wait(500);
      await off(B, live);
      if (!live()) return 1;
      await wait(900);
      await M.fade(1);
      if (!live()) return 1;
      end();
      LL.Away.sleep();
      await M.fade(0);
      M.cut = 0;
      return live() ? 0 : 1;
    }
    /* in you get */
    const R = inside({ day: g.day, to: w.g.day });
    await M.fade(1);
    B.gone();
    if (!live()) return 1;
    end();
    C.put(R);
    A.play('hum');
    await M.fade(0);
    await wait(700);
    if (!live()) return 1;
    R.face = 'l';
    const a = await UI.talk('odd', T.inside, T.ask2);
    if (!live()) return 1;
    await say(a ? T.buttons : T.big);
    if (!live()) return 1;
    await say(T.sit);
    if (!live()) return 1;
    R.seat = 1;
    A.play('tap');
    await wait(500);
    R.face = 'u';
    R.going = 1;
    A.play('whirr');
    /* four photos, and the days go backwards */
    const back = g.day - w.g.day;
    for (let i = 1; i <= 4; i++) {
      for (let k = 0; k < 3; k++) {
        await wait(230);
        if (!live()) return 1;
        R.day = max(w.g.day, g.day - round((back * ((i - 1) * 3 + k + 1)) / 12));
        A.play('tick1');
      }
      R.flash = 1;
      A.play('photo');
    }
    R.day = w.g.day;
    R.going = 0;
    await wait(900);
    if (!live()) return 1;
    R.face = 'l';
    await say(fill([...T.there, T.first[first]], w.g.day));
    if (!live()) return 1;
    R.drop = 0;
    A.play('page');
    await wait(1100);
    await say(T.bye);
    if (!live()) return 1;
    R.drop = -1;
    await say(T.out);
    if (!live()) return 1;
    await M.fade(1);
    if (!live()) return 1;
    /* it's that morning, and nobody knows but you */
    S.liftBack(w.g);
    w.place = ['yard', ...YOU];
    M.begin(M.slot, w);
    return 1;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
