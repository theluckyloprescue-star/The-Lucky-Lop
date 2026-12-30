/* The Lucky Lop: the pictures for BunBay. The sign at the top of the page, the three ways to take a photo of something, a parcel in
   each kind of paper, and the van it goes off in. bunbay.js puts them on the page */
(LL => {
  const { Px, INK, WOOD, rnd } = LL,
    W = LL.World,
    D = globalThis.LD,
    P = LL.P,
    { max, min, round, floor, sin, cos, hypot, abs } = Math,
    pic = (k, f) => W.spr('bun:' + k, f);
  const B = (LL.bunArt = {});

  /* ---------- twice the size, with the corners smoothed off ----------
     So a small picture can sit in a bigger one without looking like it's been blown up */
  const same = (a, b, d) => d[a] === d[b] && d[a + 1] === d[b + 1] && d[a + 2] === d[b + 2] && d[a + 3] === d[b + 3];
  const twice = (B.twice = s => {
    const { w, h, d } = s,
      p = new Px(w * 2, h * 2),
      /* one clear dot, for over the edge */
      e = new Uint8ClampedArray(d.length + 4);
    e.set(d);
    const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? d.length : (y * w + x) * 4),
      put = (x, y, i) => {
        for (let k = 0, o = (y * p.w + x) * 4; k < 4; k++) p.d[o + k] = e[i + k];
      };
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const o = at(x, y),
          a = at(x, y - 1),
          b = at(x + 1, y),
          c = at(x - 1, y),
          q = at(x, y + 1),
          is = (m, n) => same(m, n, e);
        put(x * 2, y * 2, is(c, a) && !is(c, q) && !is(a, b) ? a : o);
        put(x * 2 + 1, y * 2, is(a, b) && !is(a, c) && !is(b, q) ? b : o);
        put(x * 2, y * 2 + 1, is(q, c) && !is(q, b) && !is(c, a) ? c : o);
        put(x * 2 + 1, y * 2 + 1, is(b, q) && !is(b, a) && !is(q, c) ? q : o);
      }
    return p;
  });
  /* a canvas, back into something that can be drawn on */
  const back = c => {
    const p = new Px(c.width, c.height);
    p.d.set(c.getContext('2d').getImageData(0, 0, c.width, c.height).data);
    return p;
  };
  /* the thing itself, 1, 2 or 3 times the size, with nothing empty round the edges. x: something on BunBay, { i } or { m } */
  const cut = p => {
    let a = p.w,
      b = p.h,
      c = 0,
      d = 0;
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++)
        if (p.on(x, y)) {
          a = min(a, x);
          b = min(b, y);
          c = max(c, x + 1);
          d = max(d, y + 1);
        }
    const q = new Px(max(1, c - a), max(1, d - b));
    return q.blit(p, -a, -b);
  };
  const thing = (B.thing = (x, s = 1) =>
    pic('t' + s + (x.m ? JSON.stringify([x.m.k, x.m.o || 0, x.m.n]) : x.i), () => {
      /* what you've made is drawn bigger to start with */
      const p = cut(back(x.m ? LL.madePic(x.m) : W.spr('sell:' + D.SELL[x.i].k, P['sell_' + D.SELL[x.i].k])));
      return s > 2 && p.w < 44 ? twice(twice(p)) : s > 1 && p.w < 44 ? twice(p) : p;
    }));

  /* ---------- the sign: a rabbit in a shopping basket ---------- */
  const basket = (p, X, Y) => {
    const FUR = ['#8f867c', '#b9b0a6', '#ddd6cc', '#f5f1ea'];
    /* ears */
    for (const [x, l] of [
      [X + 7, 0],
      [X + 12, 1]
    ]) {
      p.oval(x, Y + 4 - l, 2.6, 5, INK);
      p.oval(x, Y + 4 - l, 1.6, 4, FUR[2]);
      p.oval(x + 0.2, Y + 4.4 - l, 0.8, 2.8, '#f3a6b5');
    }
    p.oval(X + 9.5, Y + 11, 6, 5, INK);
    p.oval(X + 9.5, Y + 11, 5, 4, FUR[3]);
    p.oval(X + 11, Y + 12, 3.4, 2.6, FUR[2], 0.4);
    p.rect(X + 7, Y + 10, 1, 2, INK);
    p.rect(X + 11, Y + 10, 1, 2, INK);
    p.rect(X + 9, Y + 12, 1, 1, '#e8798f');
    /* the basket */
    for (let j = 0; j < 8; j++) {
      const i = floor(j / 3);
      p.rect(X + 1 + i, Y + 14 + j, 17 - i * 2, 1, INK);
      if (j && j < 7)
        for (let x = 0; x < 15 - i * 2; x++)
          p.rect(X + 2 + i + x, Y + 14 + j, 1, 1, (x + (j >> 1)) % 3 === 0 ? '#8a5228' : j % 2 ? '#c98a4a' : '#e3ad6a');
    }
    p.rect(X, Y + 13, 19, 3, INK);
    p.rect(X + 1, Y + 14, 17, 1, '#f0c587');
  };
  P.bunbay = () => {
    const p = new Px(20, 23);
    basket(p, 0, 1);
    return p;
  };
  P.appBun = () => {
    const p = new Px(30, 30);
    p.rect(2, 1, 26, 28, '#ee8a35');
    p.rect(1, 2, 28, 26, '#ee8a35');
    p.rect(2, 2, 26, 2, '#ffffff', 0.4);
    p.rect(2, 25, 26, 3, '#c9661d', 0.6);
    basket(p, 6, 4);
    return p.outline(INK);
  };

  /* ---------- three ways to take the photo ----------
     Each one's a background to fit the space, and something that goes in front */
  const BRICK = ['#7d3f31', '#a55643', '#b9654e', '#c9775c'],
    STONE = ['#8f8a84', '#b8b2a8', '#d6d0c4', '#ece7da'];
  const mix = (a, b, t) =>
    '#' +
    [1, 3, 5]
      .map(i =>
        round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t)
          .toString(16)
          .padStart(2, '0')
      )
      .join('');
  /* on the doorstep, with the sun on it */
  const step = (p, w, h, s) => {
    const fl = round(h * 0.62),
      dw = round(min(w * 0.62, 34 * s)),
      dx = round(w / 2 - dw / 2);
    /* bricks */
    const bh = 3 * s,
      bw = 9 * s;
    p.rect(0, 0, w, fl, BRICK[0]);
    for (let j = 0; j * bh < fl; j++)
      for (let i = -1; i * bw < w + bw; i++) {
        const n = rnd(i, j, 7),
          x = i * bw + (j % 2 ? bw / 2 : 0);
        p.rect(round(x) + 1, j * bh + 1, bw - 1, bh - 1, BRICK[n > 0.7 ? 3 : n < 0.2 ? 1 : 2]);
        if (s > 1) p.rect(round(x) + 1, j * bh + 1, bw - 1, 1, mix(BRICK[n > 0.7 ? 3 : 2], '#ffe9c4', 0.25));
      }
    /* the door, green like the shed's */
    p.rect(dx - 2 * s, 0, dw + 4 * s, fl, '#f4ead2');
    p.rect(dx - 2 * s, 0, s, fl, '#cbbd9f');
    p.rect(dx, 0, dw, fl, '#2f6b58');
    for (let i = 0; i < 4; i++) {
      const x = dx + round((i * dw) / 4);
      p.rect(x, 0, 1, fl, '#1f4c3f');
      p.rect(x + 1, 0, 1, fl, '#4b8d76');
    }
    p.rect(dx, fl - 5 * s, dw, 3 * s, '#c9a24a');
    p.rect(dx, fl - 5 * s, dw, 1, '#f3dc94');
    p.rect(dx, fl - 1, dw, 1, '#17332b');
    /* the step */
    p.rect(0, fl, w, h - fl, STONE[2]);
    p.rect(0, fl, w, max(1, s), STONE[3]);
    p.rect(0, h - 3 * s, w, 3 * s, STONE[1]);
    p.rect(0, h - 3 * s, w, 1, STONE[0]);
    for (let i = 0; i < w / 5; i++)
      p.set(floor(rnd(i, 1, 3) * w), fl + 2 + floor(rnd(i, 2, 3) * (h - fl - 5)), STONE[i % 3 ? 1 : 3]);
    /* a pot of something by the door */
    const px = w - 11 * s,
      py = fl + 3 * s;
    if (w > 46 * s) {
      p.soft([[px + 4 * s, py - 9 * s, 5 * s, 5 * s]], ['#2f5d34', '#43854a', '#5fa75a', '#86c86e', '#b5e389'], {
        depth: 4
      });
      for (const [a, b] of [
        [1, -11],
        [6, -12],
        [4, -7]
      ])
        p.rect(px + a * s, py + b * s, s, s, '#ff8fb0');
      p.rect(px, py - 5 * s, 9 * s, 6 * s, INK);
      p.rect(px + 1, py - 5 * s + 1, 9 * s - 2, 6 * s - 2, '#c9764a');
      p.rect(px + 1, py - 5 * s + 1, 9 * s - 2, s, '#e39a6c');
    }
    /* and the sun coming in from one side */
    for (let y = 0; y < h; y++) {
      const a = w * 0.16 + (h - y) * 0.5,
        b = a + w * 0.44;
      for (let x = floor(a); x < b; x++) p.set(x, y, '#fff3c0', 0.26);
    }
  };
  /* on the desk, next to a mug, so you can see how big it is */
  const mug = s => {
    const p = new Px(13, 12);
    p.rect(9, 3, 4, 6, INK);
    p.rect(9, 4, 3, 4, '#fff6df');
    p.rect(9, 5, 2, 2, INK);
    p.rect(1, 1, 9, 11, INK);
    p.rect(2, 2, 7, 9, '#fff6df');
    p.rect(2, 2, 7, 1, '#7a4a2a');
    p.rect(2, 3, 1, 8, '#ffffff');
    p.rect(8, 3, 1, 8, '#dccfae');
    p.rect(2, 10, 7, 1, '#dccfae');
    /* a small carrot on it */
    p.rect(4, 5, 3, 1, '#4b9150');
    p.rect(4, 6, 3, 2, '#f08a3a');
    p.rect(5, 8, 1, 1, '#f08a3a');
    return s > 1 ? (s > 2 ? twice(twice(p)) : twice(p)) : p;
  };
  const desk = (p, w, h, s) => {
    const fl = round(h * 0.55);
    p.rect(0, 0, w, fl, '#7b9a85');
    for (let i = 0; i < w; i += 12 * s) p.rect(i, 0, 6 * s, fl, '#a3bfa6', 0.32);
    /* a bit of the noticeboard */
    p.rect(3 * s, 0, 17 * s, round(fl * 0.55), WOOD[1]);
    p.rect(3 * s, 0, 17 * s - s, round(fl * 0.55) - s, '#d9a86a');
    p.rect(6 * s, 0, 6 * s, round(fl * 0.3), '#fffaf0');
    p.rect(14 * s, 0, 4 * s, round(fl * 0.36), '#ffd98a');
    /* the desk top */
    p.rect(0, fl, w, h - fl, '#a87a4e');
    p.rect(0, fl, w, max(1, s - 1), '#d0a068');
    for (let j = 0; j < 4; j++) {
      const y = fl + round(((h - fl) * (j + 0.6)) / 4);
      for (let x = 0; x < w; x++)
        if (rnd(floor(x / (7 * s)), j, 5) > 0.35) p.set(x, y + round(sin(x / (11 * s) + j) * 0.6), '#8f6440');
    }
    p.rect(0, h - s, w, s, '#8a5c38');
    /* a pencil */
    if (w > 40 * s) {
      const x = 4 * s,
        y = h - 6 * s;
      p.rect(x, y, 11 * s, 2 * s, INK);
      p.rect(x + 1, y + 1, 8 * s, 2 * s - 2 || 1, '#ffd400');
      p.rect(x + 8 * s, y + 1, 2 * s, 2 * s - 2 || 1, '#f3d9b0');
    }
  };
  /* on the grass, not very straight, and with your thumb in it */
  const lawn = (p, w, h, s) => {
    const G4 = ['#3f7a3a', '#56994a', '#6fb45c', '#8ccb6d'];
    for (let x = 0; x < w; x++) {
      /* the whole picture's on a slope */
      const e = h * 0.3 + (x - w / 2) * 0.13;
      p.rect(x, 0, 1, max(0, floor(e)), '#9fd6ee');
      const f = floor(e - 7 * s - sin(x / (4 * s)) * s);
      p.rect(x, max(0, f), 1, max(0, floor(e) - max(0, f)), x % (9 * s) < 2 * s ? WOOD[1] : '#b98a5a');
      p.rect(x, max(0, floor(e)), 1, h, G4[1]);
    }
    for (let i = 0; i < (w * h) / 26; i++) {
      const x = floor(rnd(i, 3, 9) * w),
        e = h * 0.3 + (x - w / 2) * 0.13,
        y = floor(e + rnd(i, 4, 9) * (h - e));
      p.rect(x, y, 1, s + 1, G4[floor(rnd(i, 5, 9) * 4)]);
    }
    for (let i = 0; i < 5; i++) {
      const x = floor(rnd(i, 7, 9) * w),
        y = floor(h * (0.5 + rnd(i, 8, 9) * 0.45));
      p.rect(x, y, s, s, i % 2 ? '#ffffff' : '#ffd400');
    }
  };
  const thumb = (p, w, h, s) => {
    const g = LL.Main.g,
      k = D.SKIN[(g && g.me && g.me.skin) || 'd'] || D.SKIN.d,
      cx = w * 0.1,
      cy = h * 1.02,
      rx = min(w * 0.34, h * 0.62),
      ry = h * 0.56;
    /* too close for the camera, so it's soft round the edge */
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w * 0.6; x++) {
        const u = hypot((x - cx - (h - y) * 0.16) / rx, (y - cy) / ry);
        if (u > 1.16) continue;
        if (u > 1) {
          p.set(x, y, k[1], u > 1.08 ? 0.28 : 0.6);
          continue;
        }
        p.set(x, y, u > 0.9 ? k[1] : u > 0.6 ? k[2] : k[3]);
        /* the nail */
        const n = hypot((x - cx - (h - y) * 0.16 - rx * 0.12) / (rx * 0.44), (y - cy + ry * 0.62) / (ry * 0.28));
        if (n < 1) p.set(x, y, n > 0.86 ? k[2] : mix(k[4] || k[3], '#ffe3df', 0.5));
        if (n < 0.5 && (x + y) % 2 === 0) p.set(x, y, '#ffffff', 0.35);
      }
  };
  const shade = (p, x, y, a, b, k = 0.3) => p.oval(x, y, a, b, '#1d1420', k);
  /* the photo. x: the thing. ph: 0 on the step, 1 with a mug, 2 with your thumb in it */
  B.photo = (x, ph, w, h) =>
    pic(['ph', x.m ? JSON.stringify([x.m.k, x.m.o || 0, x.m.n]) : x.i, ph, w, h].join(), () => {
      const p = new Px(w, h),
        g = back(thing(x, h >= 104 ? 3 : h >= 52 ? 2 : 1)),
        s = h >= 104 ? 3 : h >= 52 ? 2 : 1,
        /* whatever it is has to fit */
        q = g.w > w * 0.8 ? back(thing(x, max(1, s - 1))) : g,
        y = h - 3 * s;
      if (ph === 1) {
        desk(p, w, h, s);
        const m = mug(s),
          l = round(w / 2 - (q.w + m.w + 4 * s) / 2);
        shade(p, l + q.w / 2, y - s, q.w * 0.54, 3 * s);
        p.blit(q, l, y - q.h);
        const mx = l + q.w + 4 * s,
          my = y - m.h + s;
        shade(p, mx + m.w * 0.42, my + m.h - s, m.w * 0.5, 2 * s);
        p.blit(m, mx, my);
        /* it's still hot */
        for (let i = 0; i < 7; i++)
          p.rect(mx + 4 * s + round(sin(i * 0.9) * 1.4 * s), my - 2 * s - i * s, s, s, '#ffffff', 0.42 - i * 0.05);
      } else if (ph === 2) {
        lawn(p, w, h, s);
        /* it's nearly all in */
        const l = round(w * 0.98 - q.w * 0.86),
          b = h - 5 * s;
        shade(p, l + q.w / 2, b, q.w * 0.54, 3 * s);
        p.blit(q, l, b - q.h);
        thumb(p, w, h, s);
      } else {
        step(p, w, h, s);
        const l = round(w / 2 - q.w / 2);
        /* the sun's on the left, so the shadow goes the other way */
        for (let i = 0; i < 4; i++) shade(p, l + q.w * (0.56 + i * 0.08), y - s, q.w * 0.5, 2.6 * s, 0.13);
        p.blit(q, l, y - q.h);
      }
      return p;
    });

  /* ---------- a parcel ----------
     paper: brown, newspaper, dotty. top: string, a sticker, a stamp. Drawn from the side, for by the door and on the page */
  const PAPER = (B.PAPER = [
    ['#8a5f38', '#b98650', '#cf9d64', '#e0b680'],
    ['#8f8b86', '#cfcabd', '#e6e2d6', '#f5f2e9'],
    ['#8f3f5f', '#d0668c', '#ef8fb0', '#ffc1d3']
  ]);
  B.parcel = (paper, top, w = 26, h = 18) => {
    const c = PAPER[paper],
      p = new Px(w + 2, h + 6),
      Y = 5,
      lid = round(h * 0.36);
    p.rect(1, Y, w, h, c[1]);
    p.rect(1, Y, w, lid, c[2]);
    p.rect(1, Y, w, 1, c[3]);
    p.rect(1, Y + lid, w, 1, c[0]);
    p.rect(w - 1, Y + lid, 2, h - lid, c[0], 0.5);
    if (paper === 1)
      for (let j = 0; j < h - 2; j += 2)
        for (let x = 2; x < w - 1; x++)
          if ((x + j * 3) % 9 > 1 && rnd(x >> 2, j, 4) > 0.24) p.set(x + 1, Y + 1 + j, '#8d8a86', 0.75);
    if (paper === 2)
      for (let j = 0; j < h - 2; j += 4)
        for (let x = 2 + ((j / 4) % 2) * 3; x < w - 1; x += 6) p.rect(x + 1, Y + 2 + j, 2, 2, '#fff6df');
    /* the folded ends */
    p.line(1, Y + lid, 5, Y + lid + 4, c[0]);
    p.line(w, Y + lid, w - 4, Y + lid + 4, c[0]);
    /* a label */
    if (top !== 2 || w > 30) {
      p.rect(round(w * 0.56), Y + lid + 3, round(w * 0.3), max(4, round(h * 0.28)), '#fffdf6');
      p.rect(round(w * 0.56) + 1, Y + lid + 5, round(w * 0.3) - 3, 1, '#6a78ab');
    }
    if (top === 0) {
      const X = round(w * 0.36),
        k = '#fff6df',
        d = '#c9a878';
      p.rect(X, Y, 2, h, k);
      p.rect(X + 1, Y, 1, h, d);
      p.rect(1, Y + round(lid * 0.5), w, 1, k);
      for (const f of [-1, 1]) {
        p.oval(X + 1 + f * 3, Y - 1.4, 2.8, 2, k);
        p.oval(X + 1 + f * 3, Y - 1.4, 1.3, 0.8, c[2]);
        p.line(X + 1, Y, X + 1 + f * 4, Y + 3, d);
      }
      p.rect(X, Y - 2, 2, 2, d);
    } else if (top === 1) {
      const X = round(w * 0.36),
        y = Y + round(lid * 0.6);
      p.oval(X, y + 1, 4.6, 3.4, '#ee4630');
      p.oval(X, y + 1, 3.6, 2.5, '#fff6df');
      p.rect(X - 2, y - 1, 1, 2, '#8a5a3a');
      p.rect(X + 1, y - 1, 1, 2, '#8a5a3a');
      p.rect(X - 2, y + 1, 4, 2, '#8a5a3a');
    } else {
      const X = round(w * 0.12);
      p.rect(X, Y + lid + 3, round(w * 0.42), 6, '#a93325', 0.9);
      p.rect(X + 1, Y + lid + 4, round(w * 0.42) - 2, 4, c[1]);
      p.rect(X + 2, Y + lid + 5, round(w * 0.42) - 4, 2, '#a93325', 0.8);
    }
    return p.outline(INK);
  };
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) P['parcel' + a + b] = () => B.parcel(a, b);
  for (let a = 0; a < 3; a++)
    P['paper' + a] = () => {
      const p = new Px(20, 20),
        c = PAPER[a];
      p.rect(1, 1, 18, 18, c[2]);
      p.rect(1, 1, 18, 1, c[3]);
      if (a === 1)
        for (let j = 0; j < 7; j++)
          p.rect(3, 3 + j * 2, j === 0 ? 14 : 12 - ((j * 5) % 4), 1, j ? '#9b978f' : '#4a4744');
      if (a === 2)
        for (let j = 0; j < 4; j++)
          for (let i = 0; i < 4; i++) p.rect(3 + i * 4 + (j % 2) * 2, 3 + j * 4, 2, 2, '#fff6df');
      /* one corner turned over */
      for (let j = 0; j < 6; j++) p.rect(19 - j, 13 + j, j + 1, 1, j ? c[1] : c[0]);
      p.line(13, 18, 18, 13, c[0]);
      return p.outline(INK);
    };
  /* the courier's card, and their van */
  P.lobbit = () => {
    const p = new Px(26, 18);
    p.rect(1, 1, 24, 16, '#fffdf6');
    p.rect(1, 1, 24, 5, '#3f8f8a');
    p.rect(1, 1, 24, 1, '#7cc4bd');
    p.rect(4, 3, 9, 1, '#fffdf6');
    /* a parcel with ears */
    p.rect(17, 9, 6, 6, '#8a5228');
    p.rect(18, 10, 4, 4, '#d9a566');
    p.rect(18, 6, 1, 4, '#8a5228');
    p.rect(21, 6, 1, 4, '#8a5228');
    p.rect(18, 11, 1, 1, INK);
    p.rect(21, 11, 1, 1, INK);
    for (let i = 0; i < 3; i++) p.rect(4, 9 + i * 2, 10 - i * 3, 1, '#b9a583');
    return p.outline(INK);
  };
  /* sold: across the photo, on a slope, like it's been stamped */
  B.stamp = t =>
    pic('sold' + t, () => {
      const tw = LL.width(t),
        a = new Px(tw + 8, 15);
      a.rect(0, 0, a.w, 15, '#d63a2a');
      a.rect(2, 2, a.w - 4, 11, '#fffaf0');
      LL.text(a, t, 4, 2, '#d63a2a');
      const b = twice(a),
        p = new Px(b.w, b.h + round(b.w * 0.18));
      for (let x = 0; x < b.w; x++)
        for (let y = 0; y < b.h; y++) {
          const i = (y * b.w + x) * 4;
          if (!b.d[i + 3]) continue;
          const o = ((y + round((b.w - x) * 0.18)) * p.w + x) * 4;
          for (let k = 0; k < 4; k++) p.d[o + k] = b.d[i + k];
        }
      return p;
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
