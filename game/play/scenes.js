/* The Lucky Lop: the opening's own pictures. Reading the paper, Ivy on the vet's table, the first order, and the van it comes in.
   The other close-ups in the opening (the advert, all five, the waiting room, the sign) are in close.js, and opening.js puts them in order */
(LL => {
  const { Px, rnd, INK, WOOD, thing, T } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    D = globalThis.LD,
    S = globalThis.Sim,
    { art, btn } = C,
    { min, max, round, floor, sin, ceil } = Math,
    pic = (k, f) => W.spr('scene:' + k, f),
    calm = () => UI.set.calm;

  /* ---------- 1. an evening in, with the paper ----------
     This one is painted at half size and shown twice as big, so that it matches your face, which is the one from the photo booth */
  const TEAL = ['#17343a', '#24525a', '#35757a', '#549a98', '#86c1b6'];
  /* where things go: the middle of the chair, the bottom of the picture, and the left edge of the desk */
  const spot = (w, h) => {
    const aw = ceil(w / 2),
      ah = ceil(h / 2),
      cx = round(aw * 0.42);
    return { aw, ah, cx, by: ah, dx: min(aw - 66, cx + 74) };
  };
  art.evening = (w, h) => {
    const { aw, ah, cx, by, dx } = spot(w, h),
      p = new Px(aw, ah);
    p.rect(0, 0, aw, ah, '#44304e');
    for (let x = 0; x < aw; x += 12) p.rect(x, 0, 6, ah, '#4d3858');
    /* the lamp lights the wall behind you */
    for (let i = 10; i > 0; i--) p.oval(cx - 70, by - 70, 13 * i, 10.5 * i, '#ffc56e', 0.035);
    p.rect(0, by - 15, aw, 1, '#2a1d33');
    p.rect(0, by - 14, aw, 14, '#5a3d31');
    p.rect(0, by - 14, aw, 1, '#8f6a4c');
    /* a clock, and a picture of a carrot. Somebody was proud of that carrot */
    p.oval(cx - 47, by - 96, 8, 8, INK);
    p.oval(cx - 47, by - 96, 7, 7, '#fffaf0');
    p.line(cx - 47, by - 97, cx - 50, by - 99, INK);
    p.line(cx - 47, by - 97, cx - 47, by - 92, '#a93325');
    p.rect(dx + 9, by - 100, 34, 24, INK);
    p.rect(dx + 10, by - 99, 32, 22, WOOD[3]);
    p.rect(dx + 13, by - 96, 26, 16, '#cfe3d8');
    for (let i = 0; i < 12; i++)
      p.rect(dx + 19 + i, by - 90 + (i >> 2), 1, 6 - (i >> 1), i % 4 ? '#e98a3a' : '#c96a24');
    p.line(dx + 18, by - 88, dx + 15, by - 92, '#5f9a4a');
    p.line(dx + 18, by - 87, dx + 14, by - 88, '#8ccb5d');
    p.line(dx + 18, by - 87, dx + 15, by - 84, '#5f9a4a');
    /* only a taller screen has room for a shelf */
    if (ah > 135) {
      const y = by - 118,
        l = ['#c4453a', '#4a90bd', '#ebb52f', '#6cb36a', '#80609a', '#f4ead2', '#2f9698', '#d9934a'];
      for (let i = 0, x = cx - 24; i < 15; i++) {
        const b = 3 + floor(rnd(i, 1, 71) * 3),
          t = 11 + floor(rnd(i, 2, 71) * 6);
        p.rect(x, y - t, b, t, l[floor(rnd(i, 3, 71) * 8)]);
        p.rect(x, y - t + 2, b, 1, '#fff6df', 0.5);
        p.rect(x + b, y - t, 1, t, '#2a1d33');
        x += b + 1;
      }
      p.rect(cx - 30, y, 88, 1, INK);
      p.rect(cx - 30, y + 1, 88, 3, WOOD[3]);
      p.rect(cx - 30, y + 1, 88, 1, WOOD[4]);
      p.rect(cx - 30, y + 4, 88, 1, INK);
    }
    /* the lamp */
    p.rect(cx - 71, by - 72, 3, 72, INK);
    p.rect(cx - 70, by - 72, 1, 72, '#8c93a5');
    for (let j = 0; j < 17; j++) p.rect(cx - 77 - j * 0.42, by - 88 + j, 15 + j * 0.84, 1, INK);
    for (let j = 1; j < 16; j++)
      p.rect(cx - 76 - j * 0.42, by - 88 + j, 13 + j * 0.84, 1, j < 3 ? '#fff2c4' : '#ffd98a');
    p.rect(cx - 72, by - 86, 5, 13, '#fff6df', 0.6);
    /* the desk, with a mug that needs washing up */
    p.rect(dx - 5, by - 29, aw - dx + 6, 1, INK);
    p.rect(dx - 5, by - 28, aw - dx + 6, 4, '#a3683c');
    p.rect(dx - 5, by - 28, aw - dx + 6, 1, '#d9a463');
    p.rect(dx - 5, by - 24, aw - dx + 6, 1, INK);
    p.rect(dx - 3, by - 23, 5, 23, '#6b4a32');
    p.rect(dx + 2, by - 23, 1, 23, INK);
    p.rect(dx - 4, by - 23, 1, 23, INK);
    p.rect(dx + 3, by - 23, aw - dx, 23, '#2a1d33', 0.45);
    p.rect(dx + 20, by - 33, 12, 4, INK);
    p.rect(dx + 2, by - 68, 48, 36, INK);
    p.rect(dx + 3, by - 67, 46, 34, '#4a4658');
    p.rect(dx + 3, by - 67, 46, 1, '#6d6880');
    p.rect(dx + 5, by - 65, 42, 29, '#1a1726');
    p.line(dx + 8, by - 50, dx + 20, by - 63, '#3a3550');
    p.line(dx + 9, by - 48, dx + 24, by - 63, '#3a3550');
    p.rect(dx + 53, by - 38, 9, 9, INK);
    p.rect(dx + 54, by - 37, 7, 8, '#ee4630');
    p.rect(dx + 54, by - 37, 2, 8, '#ff8a6e');
    /* the chair you always sit in */
    p.part(t => {
      t.soft(
        [
          [cx, by - 40, 41, 44],
          [cx - 27, by - 62, 17, 19],
          [cx + 27, by - 62, 17, 19]
        ],
        TEAL,
        { depth: 12, k: 8, bias: -0.06 }
      );
      t.outline(INK);
    }, null);
    for (const [x, y] of [
      [-30, -60],
      [30, -60],
      [-33, -38],
      [33, -38]
    ]) {
      p.oval(cx + x, by + y, 1.6, 1.6, TEAL[0]);
      p.set(cx + x - 1, by + y - 1, TEAL[4]);
    }
    return p;
  };
  /* its arms, in front of you */
  art.arms = () => {
    const p = new Px(134, 44);
    p.part(t => {
      t.soft(
        [
          [14, 13, 12, 11],
          [14, 34, 11, 22]
        ],
        TEAL,
        { depth: 7, k: 5 }
      );
      t.soft(
        [
          [120, 13, 12, 11],
          [120, 34, 11, 22]
        ],
        TEAL,
        { depth: 7, k: 5, bias: -0.08 }
      );
      t.outline(INK);
    }, null);
    return p;
  };
  /* the outside of the paper: the back page is on the left, the front page is on the right, and your fingers hold the edges */
  art.paper = () => {
    const w = 136,
      h = 74,
      f = new Px(w, h),
      grey = (x, y, n, len, s) => {
        for (let i = 0; i < n; i++) f.rect(x, y + i * 3, len - floor(rnd(i, s, 73) * 6), 1, '#b3a78f');
      },
      line = (s, x, y) => LL.text(f, s, x, y, '#2f2838');
    f.rect(0, 0, w, h, '#efe7d3');
    for (let i = 0; i < 260; i++) f.set(rnd(i, 1, 74) * w, rnd(i, 2, 74) * h, '#e2d8c0');
    /* the fold */
    for (let i = 0; i < 7; i++) {
      f.rect(68 - i, 0, 1, h, '#8d8068', 0.34 - i * 0.045);
      f.rect(68 + i, 0, 1, h, '#ffffff', 0.4 - i * 0.05);
    }
    /* the back page */
    WORDS.opening.hat.forEach((t, i) => line(t, 4, 3 + i * 9));
    f.rect(4, 23, 27, 20, '#5c5a66');
    f.rect(5, 24, 25, 12, '#b9c3cc');
    f.rect(5, 36, 25, 6, '#8f9a80');
    for (const y of [30, 34, 38]) f.rect(9, y, 17, 1, '#4a4650');
    for (const x of [8, 26]) f.rect(x, 28, 2, 13, '#4a4650');
    grey(34, 24, 7, 27, 1);
    grey(4, 47, 9, 58, 2);
    /* the front page */
    f.rect(73, 2, 60, 1, '#2f2838');
    line(WORDS.opening.thePaper, 103 - (LL.width(WORDS.opening.thePaper) >> 1), 4);
    f.rect(73, 13, 60, 1, '#2f2838');
    WORDS.opening.marrow.forEach((t, i) => line(t, 74, 15 + i * 9));
    /* the marrow. It's been measured twice */
    f.rect(74, 35, 32, 20, '#5c5a66');
    f.rect(75, 36, 30, 18, '#c9cfc4');
    f.oval(90, 46, 12, 5, '#4a4650');
    f.oval(90, 45, 11, 4, '#7d8a6c');
    for (let i = 0; i < 4; i++) f.rect(82 + i * 5, 43, 2, 5, '#a5b08e');
    f.rect(75, 51, 30, 3, '#8a7b63');
    grey(109, 36, 6, 24, 3);
    line(WORDS.opening.binsInside, 74, 58);
    grey(74, 69, 2, 58, 4);
    /* held open: the outside edges are nearer to you */
    const p = new Px(w + 10, h + 8);
    for (let x = 0; x < w; x++) {
      const up = round((Math.abs(x - 68) / 68) * 4);
      for (let y = 0; y < h; y++) {
        const i = (y * w + x) * 4;
        p.set(x + 5, y + 5 - up, '#' + [0, 1, 2].map(k => f.d[i + k].toString(16).padStart(2, '0')).join(''));
      }
    }
    return p.outline(INK);
  };
  art.fingers = (skin, q) => {
    const p = new Px(12, 24);
    for (let i = 0; i < 4; i++) {
      p.rect(q < 0 ? 1 : 2, 2 + i * 5, 9, 4, skin[2]);
      p.rect(q < 0 ? 1 : 2, 2 + i * 5, 9, 1, skin[3]);
      p.rect(q < 0 ? 9 : 2, 3 + i * 5, 1, 2, skin[4]);
    }
    return p.outline(INK);
  };
  /* what's on the screen, once there's something on it */
  art.letter1 = () => {
    const p = new Px(42, 29);
    p.rect(0, 0, 42, 29, '#8fc4e8');
    p.rect(0, 0, 42, 4, '#4a90bd');
    p.rect(11, 9, 20, 14, INK);
    p.rect(12, 10, 18, 12, '#fffaf0');
    for (let i = 0; i < 9; i++) {
      p.set(12 + i, 10 + i * 0.7, '#a99c84');
      p.set(29 - i, 10 + i * 0.7, '#a99c84');
    }
    p.oval(31, 9, 4, 4, INK);
    p.oval(31, 9, 3, 3, '#ee4630');
    p.rect(30, 7, 1, 4, '#ffffff');
    return p;
  };
  C.paper = done => {
    /* 0: reading. 1: putting it down. 2: a moment's peace. 3: there's a message */
    let step = 0,
      since = 0,
      gone = 0;
    const to = n => {
        step = n;
        since = 0;
        C.ui(o.ui());
      },
      shown = () => step === 3 || (step === 0 && C.t > 1.5);
    const o = {
      id: 'paper',
      inside: 1,
      weather: 'cloud',
      ui: () =>
        (shown()
          ? `<div class="c-br">${btn('go', step ? WORDS.opening.readTheMessage : WORDS.opening.putItDown)}</div>`
          : '') + C.skip(),
      draw(x, w, h, t, dt) {
        const { cx, by, dx } = spot(w, h),
          put = (c, X, Y, fw = c.width, fh = c.height) => x.drawImage(c, 0, 0, fw, fh, X * 2, Y * 2, fw * 2, fh * 2);
        since += dt;
        if (step === 0 && !o.told && shown()) {
          o.told = 1;
          C.ui(o.ui());
        }
        if (step === 1 && since > 0.75) to(2);
        if (step === 2 && since > 1.15) {
          A.play('ping');
          to(3);
        }
        put(
          pic(`evening${w}x${h}`, () => art.evening(w, h)),
          0,
          0
        );
        const lit = step === 3;
        if (lit) {
          put(pic('letter1', art.letter1), dx + 5, by - 65);
          x.fillStyle = '#a8d8f5';
          for (let i = 1; i < 6; i++) {
            x.globalAlpha = 0.06;
            x.fillRect((dx + 5 - i * 3) * 2, (by - 65 - i * 3) * 2, (42 + i * 6) * 2, (29 + i * 6) * 2);
          }
          x.globalAlpha = 1;
        }
        /* your eyes go along a line, and back to the start of the next one */
        const b = t % 4.3 < 0.13 ? 1 : 0,
          line = (t * 0.62) % 1,
          gaze = step === 0 ? (line < 0.3 ? -1 : line < 0.62 ? 0 : line < 0.94 ? 1 : 0) : lit && since > 0.25 ? 1 : 0,
          mood = '',
          look = LL.Main.look;
        put(
          pic('sat' + LL.meKey(look) + b + gaze + mood, () => {
            const p = new Px(62, 82);
            p.blit(LL.face({ ...LL.me(look), tall: 1, gaze }, 0, b, mood), 1, 1);
            return p.outline(INK);
          }),
          cx - 31,
          by - 80
        );
        put(pic('arms', art.arms), cx - 67, by - 34);
        /* the paper, and the hands that are holding it. It goes down onto your knees */
        const u = step === 0 ? 0 : step === 1 ? min(1, since / 0.7) : 1,
          low = calm() ? (step ? 1 : 0) : u * u * (3 - 2 * u),
          Y = by - 43 + round(low * 36) + (step === 0 && floor(t * 0.8) % 2 ? 1 : 0);
        put(pic('paper', art.paper), cx - 73, Y);
        const skin = LL.me(look).skin,
          key = JSON.stringify(skin);
        put(
          pic('fl' + key, () => art.fingers(skin, -1)),
          cx - 76,
          Y + 12
        );
        put(
          pic('fr' + key, () => art.fingers(skin, 1)),
          cx + 64,
          Y + 12
        );
      },
      act() {
        if (step === 0 && C.t > 0.8) {
          A.play('page');
          to(1);
        } else if (step === 3 && !gone && since > 0.3) {
          gone = 1;
          done();
        }
      },
      up(x, y, tap) {
        if (tap) o.act();
      },
      on: { go: () => o.act(), skip: () => LL.Main.skip() }
    };
    return o;
  };

  /* ---------- 2. Rebecca's room, in the middle of the night. No words, and nobody else in it ---------- */
  const STEEL = ['#3f4656', '#6b7488', '#98a2b4', '#c2cbd8', '#eef3f8'];
  art.examined = (w, h) => {
    const p = new Px(w, h),
      k = h / 216,
      f = round(h * 0.66),
      cx = round(w / 2),
      wall = f - round(26 * k);
    /* a wall that wipes clean, with a green line along it */
    p.rect(0, 0, w, h, '#56707a');
    p.rect(0, wall - round(64 * k), w, round(64 * k), '#7d929b');
    for (let y = wall - round(64 * k), j = 0; y < wall; y += 13, j++) {
      p.rect(0, y, w, 1, '#6b8089');
      for (let x = j % 2 ? 0 : 14; x < w; x += 28) p.rect(x, y, 1, 13, '#6b8089');
    }
    p.rect(0, wall - round(64 * k) - 4, w, 4, '#3f7568');
    p.rect(0, wall - round(64 * k) - 4, w, 1, '#5f9a8a');
    p.rect(0, wall, w, h - wall, '#3c4a5c');
    for (let y = wall, j = 0; y < h; y += 12, j++)
      for (let x = j % 2 ? 0 : 30; x < w; x += 60) p.rect(x, y, 30, 12, '#42526a');
    p.rect(0, wall, w, 2, '#2a3444');
    /* a window, with the rain on it, and a cupboard that's shut */
    const wx = round(cx - 206 * k),
      wy = round(20 * k),
      ww = round(74 * k),
      wh = round(50 * k);
    p.rect(wx - 4, wy - 4, ww + 8, wh + 8, '#b9c6cc');
    p.rect(wx, wy, ww, wh, '#141b3d');
    p.rect(wx - 7, wy + wh + 4, ww + 14, 4, '#d3dee2');
    const bx = round(cx + 128 * k),
      by = round(26 * k);
    p.rect(bx - 1, by - 1, round(76 * k) + 2, round(48 * k) + 2, INK);
    p.rect(bx, by, round(76 * k), round(48 * k), '#9fb0b6');
    p.rect(bx, by, round(76 * k), 2, '#c2d0d4');
    p.rect(bx + round(37 * k), by, 2, round(48 * k), '#6b8089');
    p.rect(bx + round(31 * k), by + round(24 * k), 3, 6, INK);
    p.rect(bx + round(42 * k), by + round(24 * k), 3, 6, INK);
    /* it's late, and there's only one light on */
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const d = Math.hypot((x - cx) / (w * 0.5), (y - f) / (h * 0.8));
        p.set(x, y, '#0c1028', min(0.84, 0.3 + d * 0.62));
      }
    return p;
  };
  /* the table, much too big for one rabbit */
  art.steel = (w, h) => {
    const k = h / 216,
      W1 = round(min(w - 90, 330 * k)),
      p = new Px(W1 + 4, round(92 * k)),
      top = round(30 * k),
      m = (W1 + 4) / 2;
    for (let j = 0; j < top; j++) {
      const q = (1 - j / top) * 16 * k;
      p.rect(2 + q, 2 + j, W1 - q * 2, 1, j < 2 ? STEEL[4] : j < top * 0.55 ? STEEL[3] : STEEL[2]);
    }
    /* clean paper, off the roll */
    for (let j = 1; j < top; j++) {
      const q = (1 - j / top) * 6 * k,
        a = round(74 * k);
      p.rect(m - a + q, 2 + j, a * 2 - q * 2, 1, j < 3 ? '#ffffff' : '#d5e8ef');
    }
    for (let i = -3; i < 4; i++) p.line(m + i * 21 * k, 5, m + i * 22.6 * k, top - 1, '#bcd6e0');
    p.rect(2, 2 + top, W1, round(7 * k), STEEL[1]);
    p.rect(2, 2 + top, W1, 1, STEEL[4]);
    p.rect(2, 2 + top + round(7 * k) - 1, W1, 1, STEEL[0]);
    p.rect(m - 17 * k, 2 + top + round(7 * k), 34 * k, 60 * k, STEEL[1]);
    p.rect(m - 17 * k, 2 + top + round(7 * k), 5 * k, 60 * k, STEEL[2]);
    p.rect(m + 11 * k, 2 + top + round(7 * k), 6 * k, 60 * k, STEEL[0]);
    return p.outline(INK);
  };
  art.lamp1 = (w, h) => {
    const k = h / 216,
      p = new Px(round(96 * k), round(40 * k)),
      m = p.w / 2;
    p.rect(m - 2, 0, 4, 12 * k, STEEL[1]);
    p.rect(m - 2, 0, 1, 12 * k, STEEL[3]);
    for (let j = 0; j < 15 * k; j++)
      p.rect(m - 14 * k - j * 1.5, 11 * k + j, 28 * k + j * 3, 1, j < 3 ? STEEL[3] : STEEL[2]);
    p.oval(m, 27 * k, 36 * k, 5 * k, '#fff6d8');
    p.oval(m, 27 * k, 28 * k, 3.4 * k, '#ffffff');
    return p.outline(INK);
  };
  C.table = done => {
    let gone = 0,
      sec = 0;
    const LONG = 6.4,
      go = () => {
        if (gone) return;
        gone = 1;
        done();
      };
    const o = {
      id: 'table',
      inside: 1,
      weather: 'rain',
      quiet: 1,
      ui: C.skip,
      draw(x, w, h, t) {
        const k = h / 216,
          f = round(h * 0.66),
          cx = round(w / 2);
        x.drawImage(
          pic(`examined${w}x${h}`, () => art.examined(w, h)),
          0,
          0
        );
        art.rain(x, round(cx - 206 * k), round(20 * k), round(74 * k), round(50 * k), t);
        x.fillStyle = '#5d6d80';
        x.fillRect(round(cx - 170 * k), round(20 * k), 2, round(50 * k));
        const tb = pic(`steel${w}x${h}`, () => art.steel(w, h));
        x.drawImage(tb, cx - (tb.width >> 1), f - round(16 * k));
        /* the light only reaches the table */
        const y0 = round(27 * k),
          y1 = f + round(12 * k);
        x.fillStyle = '#ffeec2';
        for (let y = y0; y < y1; y++) {
          const a = (y - y0) / (y1 - y0),
            r = (30 + a * 74) * k;
          x.globalAlpha = 0.17 - a * 0.09;
          x.fillRect(round(cx - r), y, round(r * 2), 1);
        }
        x.globalAlpha = 1;
        const lm = pic(`lamp1${w}x${h}`, () => art.lamp1(w, h));
        x.drawImage(lm, cx - (lm.width >> 1), 0);
        /* she looks up once, at the door, and then she doesn't */
        const up = t > 2.5 && t < 4,
          s = round(14 * k) / 10,
          e = { eyes: up ? 'open' : t % 3.7 < 0.2 ? 'shut' : 'half', ...(floor(t * 0.8) % 2 ? { breath: 1.2 } : {}) };
        C.sit(x, C.big(['ivy', up ? 'front' : 'eat', 0, up ? e : { ...e, dip: -1 }], s), cx, f + round(5 * k), s);
        if (floor(t) !== sec) {
          sec = floor(t);
          A.play('tick1');
        }
        if (t > LONG) go();
      },
      act: () => C.t > 2.5 && go(),
      up(x, y, tap) {
        if (tap && C.t > 2.5) go();
      },
      on: { skip: () => LL.Main.skip() }
    };
    return o;
  };

  /* ---------- 3. the first order, on the computer in the shed ---------- */
  /* the shop needs more room than an advert does, in a small window */
  const page = (w, h) => [
    min(w - 130, max(440, round((UI.f * 30) / UI.view.s))),
    min(h - 58, max(236, round((UI.f * 14.5) / UI.view.s)))
  ];
  art.shedDesk = (w, h) => {
    const [SW, SH] = page(w, h),
      p = new Px(w, h),
      x = round((w - SW) / 2),
      y = round((h - SH) / 2) - 8,
      d = y + SH + 14;
    LL.planks(p, 0, 0, w, d, ['#6b4630', '#8f6242', '#ad7c55', '#c4946a', '#dcb389'], 0, 21);
    /* the morning comes in from the left */
    for (let j = 0; j < d; j++) for (let i = 0; i < 3; i++) p.rect(20 + i * 62 - j * 0.42, j, 40, 1, '#ffe9b0', 0.13);
    p.rect(0, d, w, h - d, '#9a6a45');
    for (let i = 0; i * 74 < w; i++) p.rect(i * 74, d, 1, h - d, '#6b4630');
    p.rect(0, d, w, 2, '#dcb389');
    p.rect(x - 10, y - 10, SW + 20, SH + 20, '#17131d');
    p.rect(x - 7, y - 7, SW + 14, SH + 14, '#5d586e');
    p.rect(x - 5, y - 5, SW + 10, 3, '#8a859c');
    p.rect(w / 2 - 18, d - 6, 36, 9, '#33303c');
    p.rect(w / 2 - 54, d + 1, 108, 4, '#17131d');
    const m = x + SW + 24,
      my = d - 18;
    p.rect(m, my, 20, 22, INK);
    p.rect(m + 1, my + 1, 18, 20, '#ee4630');
    p.rect(m + 1, my + 1, 4, 20, '#ff8a6e');
    p.rect(m + 20, my + 5, 6, 2, INK);
    p.rect(m + 24, my + 6, 2, 9, INK);
    p.rect(m + 20, my + 14, 6, 2, INK);
    p.rect(m + 2, my + 1, 16, 2, '#6b3f28');
    return p;
  };
  C.order = done => {
    const F = S.FIRST,
      GOODS = [
        ['run', WORDS.opening.aPenAndAHutch, S.shopPrice(LL.Main.g, 'run')],
        ['hay', WORDS.opening.threeBalesOfHay],
        ['pellets', WORDS.opening.aBagOfPellets],
        ['greens', WORDS.opening.aBoxOfGreens],
        ['litter', WORDS.opening.aSackOfLitter]
      ].map(([k, n, c]) => [k, n, c || S.orderCost(LL.Main.g, { [k]: F[k] })]),
      got = new Set();
    let sent = 0;
    const g = () => LL.Main.g,
      all = () => got.size === GOODS.length,
      sum = () => GOODS.reduce((n, [k, , c]) => n + (got.has(k) ? c : 0), 0),
      ui = () => {
        const { w, h } = W.view,
          [SW, SH] = page(w, h),
          /* the pictures give way to the words when there isn't much room */
          one = UI.view.s,
          tall = SH * one - UI.f * 9.8,
          wide = (SW * one - UI.f * 5) / 5,
          big = [1.25, 1, 0.8, 0.5].find(q => 58 * q * UI.p <= tall && 64 * q * UI.p <= wide) || 0.4;
        return `<div class="ad goods" style="left:calc(${round((w - SW) / 2)}*var(--s));top:calc(${round((h - SH) / 2) - 8}*var(--s));width:calc(${SW}*var(--s));height:calc(${SH}*var(--s))">
      <div class="bar1">${WORDS.opening.hayAndEverythingElse}</div><div class="tiles">${GOODS.map(
        ([k, n, c]) =>
          `<button class="tile ${got.has(k) ? 'on' : ''}" data-c="add" data-v="${k}" ${got.has(k) ? 'disabled' : ''}>${UI.pic(k === 'run' ? 'run' : D.SUP[k].pic, k === 'run' ? big : big * 2)}<span>${n}</span><b>${got.has(k) ? UI.pic('tick') : UI.gbp(c)}</b></button>`
      ).join('')}</div>
      <div class="row2"><p>${all() ? WORDS.opening.thatsEverything : WORDS.opening.inTheBasket + ': ' + UI.gbp(sum())}<br><span class="soft-t">${WORDS.opening.youHave(UI.gbp(g().cash))}</span></p>${btn('send', `${WORDS.opening.orderIt(UI.gbp(sum()))}<small>${WORDS.opening.comesAtNine}</small>`, all() ? '' : 'off')}</div></div>${C.skip()}`;
      };
    const o = {
      id: 'order',
      inside: 1,
      ui,
      draw(x, w, h) {
        x.drawImage(
          pic(`shedDesk${w}x${h}x${page(w, h)}`, () => art.shedDesk(w, h)),
          0,
          0
        );
      },
      act() {
        const q = GOODS.find(([k]) => !got.has(k));
        if (q) o.on.add(q[0]);
        else o.on.send();
      },
      on: {
        add(k) {
          if (got.has(k)) return;
          got.add(k);
          A.play(k === 'hay' ? 'hay' : k === 'greens' ? 'greens' : 'drop');
          C.ui(ui());
        },
        send() {
          if (sent || !all()) return;
          sent = 1;
          S.firstOrder(g());
          A.play('spend');
          done();
        },
        skip: () => LL.Main.skip()
      }
    };
    return o;
  };

  /* ---------- 4. what comes to the gate at nine ---------- */
  /* the van. It comes in backwards, so the doors are on the right */
  T.wagon = () =>
    thing(106, 62, p => {
      const c = ['#1c5a52', '#2c7a6c', '#43978a', '#6cb8a8'];
      p.rect(32, 3, 70, 44, '#f4ead2');
      p.rect(32, 3, 70, 2, '#fffaf0');
      p.rect(32, 42, 70, 5, '#d0c1a0');
      p.rect(99, 5, 1, 40, '#b9a583');
      p.rect(96, 22, 2, 6, INK);
      /* a bale, painted on the side by somebody who likes bales */
      p.rect(48, 13, 36, 22, '#c98d1e');
      p.rect(49, 14, 34, 20, '#ebb52f');
      p.rect(49, 14, 34, 3, '#ffd84f');
      for (let i = 0; i < 30; i++)
        p.rect(50 + rnd(i, 1, 81) * 30, 17 + rnd(i, 2, 81) * 15, 3, 1, i % 2 ? '#c98d1e' : '#fff0a0');
      for (const x of [57, 73]) p.rect(x, 13, 2, 22, '#a93325');
      /* the cab */
      p.rect(12, 14, 20, 33, c[2]);
      p.rect(12, 14, 20, 2, c[3]);
      p.rect(4, 28, 10, 19, c[2]);
      p.rect(4, 28, 10, 2, c[3]);
      for (let j = 0; j < 13; j++) p.rect(13 - j * 0.62, 16 + j, 12 + j * 0.62, 1, '#7fc3e2');
      for (let j = 0; j < 11; j++) p.set(15 - j * 0.4 + 3, 17 + j, '#d3f0fb');
      p.rect(24, 17, 6, 11, '#7fc3e2');
      p.rect(23, 16, 1, 30, c[0]);
      p.rect(26, 33, 4, 1, c[0]);
      p.rect(4, 40, 28, 7, c[1]);
      p.rect(2, 43, 4, 4, '#47506a');
      p.rect(3, 33, 3, 4, '#ffe58a');
      p.rect(101, 36, 2, 5, '#ee4630');
      p.rect(100, 44, 4, 3, '#47506a');
      for (const x of [20, 84]) {
        p.oval(x, 50, 9, 9, INK);
        p.oval(x, 50, 7.4, 7.4, '#33303c');
        p.oval(x, 50, 3.6, 3.6, '#b9bdc6');
        p.oval(x, 50, 1.5, 1.5, '#66718a');
      }
    });
  /* the first pen, in bits */
  T.panels = () =>
    thing(48, 32, p => {
      for (let i = 2; i >= 0; i--) {
        const x = 2 + i * 4,
          y = 2 + (2 - i) * 1 + i;
        p.rect(x, y, 36, 24, '#3a2f3a', 0.9);
        for (let a = 0; a < 36; a += 4) p.rect(x + a, y, 1, 24, '#b9bdc6');
        for (let b = 0; b < 24; b += 4) p.rect(x, y + b, 36, 1, '#b9bdc6');
        p.rect(x, y, 36, 3, WOOD[3]);
        p.rect(x, y, 36, 1, WOOD[4]);
        p.rect(x, y + 21, 36, 3, WOOD[2]);
        p.rect(x, y, 3, 24, WOOD[3]);
        p.rect(x + 33, y, 3, 24, WOOD[2]);
        p.rect(x + 17, y, 3, 24, WOOD[3]);
      }
    });
  /* something that slides along the ground: a van, without anybody walking. Comes back when it has got there */
  C.slide = (e, to, ms) =>
    new Promise(r => {
      const from = e.x,
        run = LL.Main.run,
        t0 = performance.now(),
        go = now => {
          const k = max(0, min(1, (now - t0) / ms));
          e.x = from + (to - from) * k * k * (3 - 2 * k);
          e.up = k < 1 && floor(now / 90) % 2 ? 1 : 0;
          if (k < 1 && run === LL.Main.run) requestAnimationFrame(go);
          else r();
        };
      requestAnimationFrame(go);
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
