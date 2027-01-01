/* The Lucky Lop: the calendar on the office wall. A page for every year, a square for every week, and a picture in each one you've had.
   On a Sunday, once the post's done, last week's picture is in your hand. You choose it, and you stick it on. Tap any week and the scrapbook opens there.
   js/book.js says what there is to put on it, snaps.js draws the photos, and the words are in words/screens/weeks.js */
(LL => {
  const { Px, INK, WOOD, thing, rnd } = LL,
    W = LL.World,
    M = LL.Main,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    C = LL.Close,
    S = globalThis.Sim,
    D = globalThis.LD,
    { min, max, round, floor, sin, abs, PI } = Math,
    G = () => M.g;

  /* a season's colours: the strip along the top of it, the light on that, and the paper underneath */
  const SE = {
      spring: ['#c25878', '#f0a4ba', '#fdeef2'],
      summer: ['#3f8a4a', '#93cc72', '#f1f9e0'],
      autumn: ['#c0662a', '#eda660', '#fcefd8'],
      winter: ['#44739f', '#92c0de', '#eaf4fb']
    },
    RED = ['#8e2f27', '#c4453a', '#e0705c'],
    CREAM = '#fffaf0',
    YEAR = S.WEEKS;
  const big = (p, s, x, y, c, f = 2) => {
      const q = new Px(LL.width(s) + 2, 12);
      LL.text(q, s, 0, 0, c);
      for (let j = 0; j < 12; j++)
        for (let i = 0; i < q.w; i++) if (q.d[(j * q.w + i) * 4 + 3]) p.rect(x + i * f, y + j * f, f, f, c);
    },
    seasonOf = i => D.SEASONS[i >> 1];

  /* ---------- from across the room ----------
     What sort of week it was, in a few dots: the hedge, the grass, and whoever's in the picture */
  const HEDGE = { spring: '#5fa04e', summer: '#3f8a45', autumn: '#d98a34', winter: '#dce8f2' },
    GRASS = { spring: '#8cc466', summer: '#74b053', autumn: '#a8a04e', winter: '#ffffff' },
    PEOPLE = ['home', 'moved', 'bye', 'met', 'beat', 'foster', 'all', 'wear'],
    INDOORS = ['in', 'stay', 'ok', 'kits', 'made', 'card', 'news', 'stash', 'tro'];
  const mini = (p, x, y, w, h, g, e) => {
    const se = D.SEASONS[S.season(e.d)],
      r = (e.r || []).map(id => S.bookWho(g, id)).filter(Boolean),
      top = max(1, round(h * 0.4)),
      fur = q => (q.coat === 'ivy' ? '#8f8a9c' : (LL.R[q.coat.body] || [])[2] || '#8b5439'),
      blob = (a, b, s, c) => p.rect(x + round(a * (w - s)), y + h - s - b, s, s, c),
      s = max(2, round(h * 0.42));
    if (INDOORS.includes(e.k)) {
      p.rect(x, y, w, h, '#8fb39a');
      p.rect(x, y + h - max(1, round(h * 0.25)), w, max(1, round(h * 0.25)), '#a87a58');
      if (e.k === 'in' || e.k === 'stay') p.rect(x + 1, y + h - s - 1, w - 2, s, '#4a90bd');
    } else {
      p.rect(x, y, w, h, GRASS[se]);
      p.rect(x, y, w, top, HEDGE[se]);
    }
    if (e.k === 'sat') {
      for (let i = 0; i < w - 1; i++) p.rect(x + i, y + top - 1, 1, 2, i % 2 ? '#fff6df' : '#ee4630');
      return;
    }
    /* a blue roof, and a white floor under it */
    if (['show', 'wed', 'meet'].includes(e.k)) {
      p.rect(x + 1, y + top - 2, w - 2, 2, '#2f6a94');
      p.rect(x + 1, y + h - 2, w - 2, 1, '#fff6df');
      return;
    }
    if (e.k === 'ch' || e.k === 'built' || e.k === 'land' || e.k === 'won') {
      p.rect(x + 1, y + top, w - 2, max(2, h - top - 2), e.k === 'land' ? '#a87a58' : '#fff6df');
      return;
    }
    if (PEOPLE.includes(e.k)) blob(0.15, 0, s, ['#f2c9a0', '#c98f63', '#8b5a3c'][floor(rnd(e.d, e.id.length, 5) * 3)]);
    if (r[0]) blob(PEOPLE.includes(e.k) ? 0.95 : r[1] ? 0.2 : 0.5, 0, max(1, s - 1), fur(r[0]));
    if (r[1]) blob(0.9, 0, max(1, s - 1), fur(r[1]));
  };
  /* the pictures that are on it, for whichever year that is */
  const up = g => {
      const f = S.bookFronts(g),
        n = max(1, S.weekOf(g.day) - 1),
        y = S.yearOf(n),
        due = S.calDue(g);
      return Array.from({ length: YEAR }, (_, i) => {
        const w = (y - 1) * YEAR + i + 1;
        return w <= n && w !== due ? f[w] : null;
      });
    },
    there = g => S.weekOf(g.day) > 1;
  /* on the office wall, over the hooks */
  const small = (g, l) =>
    thing(28, 27, p => {
      p.rect(2, 4, 24, 21, '#d8ccae');
      p.rect(2, 4, 24, 20, CREAM);
      p.rect(2, 4, 24, 5, RED[1]);
      p.rect(2, 4, 24, 1, RED[2]);
      for (let x = 4; x < 25; x += 4) p.rect(x, 2, 1, 4, '#c6cedb');
      l.forEach((e, i) => {
        const x = 3 + (i % 4) * 6 - (i % 4 > 1 ? 1 : 0),
          y = 10 + (i >> 2) * 7;
        p.rect(x, y, 5, 6, SE[seasonOf(i)][1]);
        p.rect(x, y + 1, 5, 5, SE[seasonOf(i)][2]);
        if (e) mini(p, x, y, 5, 6, g, e);
      });
    });
  LL.weeksOffice = (g, put, spr) => {
    if (!there(g)) return 0;
    const l = up(g);
    put(
      spr('weeks' + [g.seed, ...l.map(e => (e ? e.id + e.d : 0))], () => small(g, l)),
      171,
      36,
      31,
      0
    );
    return 1;
  };

  /* ---------- close up ----------
     Everything's worked out from how much room there is. foot: how much of the bottom the buttons take */
  const lay = (w, h, foot) => {
      const HEAD = 24,
        BAND = 11,
        PAD = 7,
        GAP = 4,
        room = h - foot - 11,
        th0 = floor((room - 6 - HEAD - PAD - BAND * 2 - GAP) / 2) - 10,
        tw0 = floor((w * 0.93 - PAD * 2 - GAP) / 4) - 10,
        tw = max(36, min(126, tw0, round(th0 * 1.42))),
        th = round(tw / 1.42),
        cw = tw + 10,
        ch = th + 10,
        PW = cw * 4 + PAD * 2 + GAP,
        PH = HEAD + PAD + (BAND + ch) * 2 + GAP;
      return {
        w,
        h,
        tw,
        th,
        cw,
        ch,
        PW,
        PH,
        HEAD,
        BAND,
        PAD,
        GAP,
        x: round((w - PW) / 2),
        y: max(12, round((room - PH) / 2) + 9)
      };
    },
    /* the top left corner of a square, from the corner of the page */
    at = (L, i) => [
      L.PAD + (i % 4) * L.cw + (i % 4 > 1 ? L.GAP : 0),
      L.HEAD + L.BAND + (i >> 2) * (L.BAND + L.ch + L.GAP)
    ];
  /* a little picture for each season */
  const SIGN = [
    p => {
      for (let i = 0; i < 5; i++) p.oval(4 + sin(i * 1.257) * 2.6, 4 - Math.cos(i * 1.257) * 2.6, 1.7, 1.7, '#ffffff');
      p.rect(3, 3, 2, 2, '#ffd400');
    },
    p => {
      p.oval(4, 4, 2.6, 2.6, '#ffe25e');
      for (const [x, y] of [
        [4, 0],
        [4, 8],
        [0, 4],
        [8, 4],
        [1, 1],
        [7, 1],
        [1, 7],
        [7, 7]
      ])
        p.set(x, y, '#ffe25e');
    },
    p => {
      p.oval(4, 3.6, 3, 3.4, '#ffd9a0');
      p.line(4, 2, 4, 8, '#8a4a1c');
      p.set(2, 3, '#8a4a1c');
      p.set(6, 4, '#8a4a1c');
    },
    p => {
      p.rect(4, 0, 1, 9, '#ffffff');
      p.rect(0, 4, 9, 1, '#ffffff');
      for (const i of [1, 2, 6, 7]) {
        p.set(i, i, '#ffffff');
        p.set(8 - i, i, '#ffffff');
      }
    }
  ];
  /* the page itself, with nothing stuck on it. now: this week */
  const sheet = (L, y, now) => {
    const p = new Px(L.PW + 14, L.PH + 24),
      X = 5,
      Y = 13;
    /* what it throws on the wall behind it */
    p.rect(X + 5, Y + 6, L.PW + 1, L.PH + 2, '#1c1020', 0.26);
    p.rect(X - 1, Y - 1, L.PW + 2, L.PH + 5, INK);
    /* the years still to come, underneath */
    for (let i = 0; i < 4; i++) p.rect(X, Y + L.PH - 1 + i, L.PW, 1, i % 2 ? '#c9b78e' : '#f4ead2');
    p.rect(X, Y, L.PW, L.PH, CREAM);
    for (let i = 0; i < (L.PW * L.PH) / 260; i++)
      p.rect(X + rnd(i, 1, 61) * (L.PW - 3), Y + rnd(i, 2, 61) * (L.PH - 1), 2, 1, '#f3e8cf', 0.7);
    p.rect(X, Y, L.PW, L.HEAD - 4, RED[1]);
    p.rect(X, Y, L.PW, 1, RED[2]);
    p.rect(X, Y + L.HEAD - 6, L.PW, 2, RED[0]);
    /* feet, all the way along it */
    for (let i = 0; i * 17 < L.PW - 10; i++) {
      const x = X + 8 + i * 17,
        q = Y + 7 + (i % 2) * 4;
      if (abs(x - X - L.PW / 2) < 46) continue;
      p.oval(x, q + 2, 1.9, 1.6, '#d2594c');
      p.set(x - 2, q, '#d2594c');
      p.set(x, q - 1, '#d2594c');
      p.set(x + 2, q, '#d2594c');
    }
    const t = LL.yearIs(y),
      tw = LL.width(t) * 2;
    big(p, t, round(X + L.PW / 2 - tw / 2) + 1, Y + 3, RED[0]);
    big(p, t, round(X + L.PW / 2 - tw / 2), Y + 2, '#ffffff');
    /* what holds it together, and the nail it's on */
    for (let x = X + 7; x < X + L.PW - 5; x += 13) {
      p.rect(x - 1, Y + 2, 3, 2, RED[0]);
      p.rect(x, Y - 6, 2, 10, '#5c6675');
      p.rect(x, Y - 6, 1, 10, '#dfe4ea');
    }
    const mid = round(X + L.PW / 2);
    p.line(mid - 13, Y - 4, mid, Y - 11, '#8c97aa');
    p.line(mid + 13, Y - 4, mid, Y - 11, '#8c97aa');
    p.oval(mid, Y - 11, 1.8, 1.8, INK);
    p.set(mid - 1, Y - 12, '#dfe4ea');
    for (let s = 0; s < 4; s++) {
      const C = SE[D.SEASONS[s]],
        [ax, ay] = at(L, (s & 1) * 2 + (s >> 1) * 4),
        x = X + ax,
        y1 = Y + ay - L.BAND;
      p.rect(x, y1, L.cw * 2, L.BAND + L.ch, C[2]);
      p.rect(x, y1, L.cw * 2, L.BAND - 1, C[0]);
      p.rect(x, y1, L.cw * 2, 1, C[1]);
      const q = new Px(9, 9);
      SIGN[s](q);
      p.blit(q, x + 4, y1 + 1);
      LL.text(p, S.cap(D.SEASONS[s]), x + 17, y1 + 1, '#ffffff');
      for (let k = 0; k < 2; k++) {
        const i = (s & 1) * 2 + (s >> 1) * 4 + k,
          n = (y - 1) * YEAR + i + 1,
          a = X + at(L, i)[0] + 2,
          b = Y + at(L, i)[1] + 2,
          w = L.cw - 4,
          h = L.ch - 4,
          here = n === now,
          num = String(n),
          f = L.th > 50 ? 3 : 2;
        p.rect(a, b, w, h, here ? '#ffffff' : C[2]);
        for (const [x0, y0, w0, h0] of [
          [a, b, w, 1],
          [a, b + h - 1, w, 1],
          [a, b, 1, h],
          [a + w - 1, b, 1, h]
        ])
          p.rect(x0, y0, w0, h0, C[1], here ? 1 : 0.6);
        const nx = round(a + w / 2 - (LL.width(num) * f) / 2),
          ny = round(b + h / 2 - 3.5 * f);
        big(p, num, nx, ny, here ? C[0] : C[1], f);
        /* somebody's put a ring round this one, in pencil */
        if (here)
          for (let k = 0; k < 150; k++) {
            const u = (k / 150) * PI * 2.25 - 0.8,
              R = 1 + sin(u * 2 + 1) * 0.05 + k / 1500,
              rx = (LL.width(num) * f) / 2 + 9,
              ry = 3.5 * f + 6;
            p.set(round(a + w / 2 + Math.cos(u) * rx * R), round(b + h / 2 + sin(u) * ry * R), '#d9402e', 0.9);
          }
      }
    }
    return p;
  };
  /* the number that's stamped on the corner once a week's up */
  const badge = (n, i) => {
    const s = String(n),
      w = LL.width(s) * 2 + 9,
      p = new Px(w + 2, 20),
      C = SE[seasonOf(i)];
    p.rect(2, 1, w - 2, 18, INK);
    p.rect(1, 2, w, 16, INK);
    p.rect(3, 2, w - 4, 16, C[0]);
    p.rect(2, 3, w - 2, 14, C[0]);
    p.rect(3, 2, w - 4, 1, C[1]);
    big(p, s, 5, 3, '#ffffff');
    return p;
  };
  const tape = i => {
    const p = new Px(24, 8);
    for (let y = 0; y < 7; y++) p.rect(1 + ((y + i) % 2), y, 21, 1, y ? '#efdc9f' : '#fff6cf', 0.86);
    return p;
  };
  LL.weekArt = { mini, up, there, badge, tape };
  /* the wall it's on: the edge of the big plan on one side, and the window on the other, if there's room */
  const wall = (L, g) => {
    const { w, h } = L,
      p = new Px(w, h),
      C = LL.PAINT[(g.style || {}).room || 'sage'];
    if (g.own.fitout) {
      p.rect(0, 0, w, h, C[2]);
      for (let x = (round(w / 2) % 32) - 40; x < w; x += 32) p.rect(x, 0, 16, h, C[3], 0.4);
      for (let i = 0; i < (w * h) / 130; i++)
        p.rect(rnd(i, 1, 203) * w, rnd(i, 2, 203) * h, 2, 1, rnd(i, 3, 203) > 0.5 ? C[3] : C[1], 0.18);
    } else LL.planks(p, 0, 0, w, h, WOOD, 1, 15);
    const b = L.x - 26;
    if (b > 12) {
      p.rect(0, 0, b + 3, h, '#1c1020', 0.22);
      p.rect(0, 0, b, h, INK);
      p.rect(0, 0, b - 1, h, WOOD[3]);
      p.rect(b - 2, 0, 1, h, WOOD[4]);
      if (b > 18) {
        p.rect(0, 0, b - 9, h, WOOD[1]);
        p.rect(0, 0, b - 10, h, '#d2a46c');
        for (let i = 0; i < (b * h) / 60; i++)
          p.set(rnd(i, 1, 62) * (b - 11), rnd(i, 2, 62) * h, i % 2 ? '#b98a55' : '#e3bd88');
      }
      if (b > 40) {
        /* a card off the big plan, with its string */
        p.line(0, 40, b - 26, 74, '#c4453a');
        p.rect(b - 49, 77, 34, 42, '#1c1020', 0.25);
        p.rect(b - 51, 74, 34, 42, '#fffaf0');
        for (let k = 0; k < 4; k++) p.rect(b - 46, 96 + k * 4, 24 - (k % 3) * 5, 1, '#b9a583');
        p.oval(b - 34, 85, 4, 4, '#6cb36a');
        p.oval(b - 34, 75, 2.4, 2.4, '#ee4630');
      }
    }
    const a = winAt(L);
    if (a) {
      p.rect(a - 10, 0, w - a + 10, h, INK);
      p.rect(a - 9, 0, w - a + 9, h, '#f4ead2');
      p.rect(a - 9, 0, 1, h, CREAM);
      p.rect(a - 2, 0, 1, h, '#c9b78e');
      p.rect(a - 1, 0, 1, h, INK);
      for (let y = 0; y < h; y++) p.rect(a - 14, y, 4, 1, '#1c1020', 0.16);
      LL.Weather.hole(p, a, 0, w - a, h);
    }
    /* the light's best in the middle */
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const d = Math.hypot((x - w / 2) / (w * 0.66), (y - h * 0.42) / (h * 0.86));
        if (d > 0.62) p.on(x, y) && p.set(x, y, '#1c1020', min(0.3, (d - 0.62) * 0.55));
      }
    return p;
  };
  const winAt = L => {
    const a = L.x + L.PW + 34;
    return L.w - a > 10 ? a : 0;
  };

  /* one that's up: the shadow, the white edge, the photo and the tape. lift: how far off the page it is, 0 to 1 */
  const print = (x, L, pic, X, Y, n, lift = 0, al = 1) => {
    const j = round((rnd(n, 3, 9) - 0.5) * 2),
      a = X + 2 + j + round(4 * lift),
      b = Y + 2 - round(9 * lift),
      w = L.cw - 4,
      h = L.ch - 4;
    x.save();
    x.globalAlpha = al * (lift ? 0.3 : 0.24);
    x.fillStyle = '#1c1020';
    x.fillRect(a + 1 + round(3 * lift), b + 2 + round(13 * lift), w, h);
    x.globalAlpha = al;
    x.fillStyle = '#c9b78e';
    x.fillRect(a, b, w, h);
    x.fillStyle = '#ffffff';
    x.fillRect(a, b, w - 1, h - 1);
    if (pic) {
      x.imageSmoothingEnabled = pic.className === 'fine';
      x.drawImage(pic, a + 3, b + 3, L.tw, L.th);
      x.imageSmoothingEnabled = false;
    } else {
      x.fillStyle = '#e9dfc8';
      x.fillRect(a + 3, b + 3, L.tw, L.th);
    }
    x.drawImage(
      W.spr('wktape' + (n % 2), () => tape(n % 2)),
      a + round(w / 2 - 12 + (rnd(n, 4, 9) - 0.5) * 14),
      b - 4
    );
    x.restore();
  };
  const stampAt = (x, L, n, i, X, Y, z = 1, al = 1) => {
    const c = W.spr('wkno' + [n, i], () => badge(n, i));
    x.save();
    x.globalAlpha = al;
    const w = round(c.width * z),
      h = round(c.height * z);
    x.drawImage(c, round(X - 1 + c.width / 2 - w / 2), round(Y - 1 + c.height / 2 - h / 2), w, h);
    x.restore();
  };

  /* ---------- sending one to somebody ---------- */
  const card = draw => {
      const c = document.createElement('canvas'),
        x = c.getContext('2d');
      c.width = 1200;
      c.height = 675;
      x.scale(3, 3);
      x.imageSmoothingEnabled = false;
      draw(x);
      return c;
    },
    /* the game's own letters. size: 1 is the ordinary ones. Gives back how far down it got */
    write = (x, s, X, Y, size, c, wide = 400, most = 9) => {
      x.font = `${10 * size}px "Lucky Lop Pixel", "Trebuchet MS", sans-serif`;
      x.textBaseline = 'top';
      x.fillStyle = c;
      let line = '',
        n = 0;
      const put = t => {
        x.fillText(t, X, Y + n * 11 * size);
        n++;
      };
      for (const w of String(s).split(' ')) {
        if (line && x.measureText(line + ' ' + w).width > wide) {
          if (n === most - 1) {
            put(line + '…');
            return Y + n * 11 * size;
          }
          put(line);
          line = w;
        } else line = line ? line + ' ' + w : w;
      }
      if (line) put(line);
      return Y + n * 11 * size;
    },
    foot = (x, X, Y) => {
      x.font = '10px "Lucky Lop Pixel", "Trebuchet MS", sans-serif';
      x.textBaseline = 'top';
      x.fillStyle = '#5b3a2a';
      x.fillText(WORDS.weeks.aGameForAReal, X, Y);
      x.fillStyle = '#a93325';
      x.fillText(WORDS.weeks.website, X, Y + 11);
    };
  /* a week: a page of the scrapbook, on the desk */
  const weekCard = (g, n) => {
    const all = S.bookAll(g),
      e = S.bookFronts(g, all)[n],
      [t, l] = S.bookSay(g, e),
      mine = S.bookWords(g, n),
      more = S.bookWeek(g, n, all)
        .filter(q => q.id !== e.id)
        .sort((a, b) => b.w - a.w)
        .slice(0, 3),
      i = (n - 1) % YEAR;
    return card(x => {
      const p = new Px(400, 225);
      LL.planks(p, 0, 0, 400, 225, ['#5a3a2a', '#83553c', '#9c6a4a', '#b3805a'], 0, 27);
      p.rect(15, 14, 376, 204, '#1c1020', 0.35);
      p.rect(10, 9, 380, 206, INK);
      p.rect(11, 10, 378, 204, '#fbf2dc');
      for (let k = 0; k < 700; k++)
        p.rect(11 + rnd(k, 1, 63) * 374, 10 + rnd(k, 2, 63) * 203, 1 + (k % 3), 1, k % 4 ? '#f5e8c9' : '#fffaec');
      for (let k = 0; k < 6; k++) p.rect(11 + k, 10, 1, 204, '#5a3a1c', [0.3, 0.2, 0.14, 0.1, 0.06, 0.03][k]);
      p.rect(28, 24, 200, 142, '#1c1020', 0.25);
      p.rect(25, 20, 200, 142, '#c9b78e');
      p.rect(25, 20, 199, 141, '#ffffff');
      x.drawImage(p.canvas(), 0, 0);
      const s = LL.snapOf(e, 190, 132);
      x.imageSmoothingEnabled = s.className === 'fine';
      x.drawImage(s, 30, 25, 190, 132);
      x.imageSmoothingEnabled = false;
      x.drawImage(tape(0).canvas(), 0, 0, 24, 8, 100, 14, 48, 14);
      x.drawImage(badge(n, i).canvas(), 20, 15);
      let y = write(x, WORDS.weeks.weekGone(n), 240, 20, 2, INK, 148, 1);
      y = write(x, LL.weekIs(n), 240, y + 1, 1, '#8a6b3f', 148, 2);
      if (t) y = write(x, t, 240, y + 8, 1, '#a93325', 144, 2);
      if (mine || l) y = write(x, mine || l, 240, y + (t ? 2 : 8), 1, '#24458c', 144, 7);
      more.forEach((q, k) => {
        const X = 240 + k * 49,
          Y = 126;
        if (y > Y - 6) return;
        x.fillStyle = '#c9b78e';
        x.fillRect(X, Y, 45, 34);
        x.fillStyle = '#ffffff';
        x.fillRect(X, Y, 44, 33);
        /* half as big again, and then two thirds the size, so there's something to see in it */
        const c = LL.snapOf(q, 60, 43);
        x.imageSmoothingEnabled = c.className === 'fine';
        x.drawImage(c, X + 2, Y + 2, 40, 43 / 1.5);
        x.imageSmoothingEnabled = false;
      });
      foot(x, 28, 184);
    });
  };
  /* and a year: the page off the wall, with everything that's on it */
  const yearCard = (g, y) => {
    const fronts = S.bookFronts(g),
      now = S.weekOf(g.day),
      due = S.calDue(g),
      L = lay(400, 225, 22);
    return card(x => {
      x.drawImage(wall({ ...L, x: 0, PW: 400 }, g).canvas(), 0, 0);
      x.drawImage(sheet(L, y, now).canvas(), L.x - 5, L.y - 13);
      for (let i = 0; i < YEAR; i++) {
        const n = (y - 1) * YEAR + i + 1,
          [a, b] = at(L, i);
        if (n >= now || n === due) continue;
        print(x, L, LL.snapOf(fronts[n], L.tw, L.th), L.x + a, L.y + b, n);
        stampAt(x, L, n, i, L.x + a, L.y + b);
      }
      x.fillStyle = INK;
      x.fillRect(0, 209, 400, 16);
      x.font = '10px "Lucky Lop Pixel", "Trebuchet MS", sans-serif';
      x.textBaseline = 'top';
      x.fillStyle = '#fff6df';
      x.fillText(WORDS.weeks.aGameForAReal, 10, 212);
      x.fillStyle = '#ffd400';
      x.fillText(WORDS.weeks.website, 390 - x.measureText(WORDS.weeks.website).width, 212);
    });
  };
  P.shareWeek = n => {
    const g = G(),
      [t, l] = S.bookSay(g, S.bookFronts(g)[n]),
      s = t || l;
    return P.shareIt(weekCard(g, n), WORDS.weeks.weekWords(n, /[.!?]$/.test(s) ? s : s + '.'), {
      title: WORDS.weeks.shareAPage,
      alt: WORDS.weeks.weekGone(n)
    });
  };
  P.shareYear = y => {
    const g = G();
    return P.shareIt(yearCard(g, y), WORDS.weeks.yearWords(LL.yearIs(y), WORDS.weeks.homes(g.homes)), {
      title: WORDS.weeks.shareAPage,
      alt: LL.yearIs(y)
    });
  };

  /* ---------- the page you open ---------- */
  P.weeks = () =>
    new Promise(done => {
      const g = G(),
        run = M.run,
        o = { id: 'weeks', cls: 'weeks', help: 'weeks' },
        now = S.weekOf(g.day),
        due = S.calDue(g);
      /* whatever's happened today goes in before you look */
      S.bookLook(g);
      let all = S.bookAll(g),
        fronts = S.bookFronts(g, all),
        /* hand: last week's is in your hand. down: it's going on. look: having a look */
        st = due ? 'hand' : 'look',
        year = S.yearOf(due || max(1, now - 1)),
        pick = 0,
        L = null,
        feet = 0,
        stuck = 0,
        swap = -9,
        wave = -9,
        rung = 0,
        press = null,
        ended = 0,
        from = 0;
      const picks = due ? S.calPicks(g, due, all) : [],
        years = S.yearOf(max(1, now - 1)),
        pics = new Map(),
        key = e => [e.id, e.d, L.tw].join(),
        photo = e => {
          const k = key(e);
          if (!pics.has(k)) pics.set(k, LL.snapOf(e, L.tw, L.th));
          return pics.get(k);
        },
        isUp = n => n < now && !(n === due && st === 'hand'),
        weekAt = i => (year - 1) * YEAR + i + 1;
      o.ui = () => {
        if (st === 'down') return '';
        if (st === 'hand') {
          const [t, l] = S.bookSay(g, picks[pick]);
          return `<div class="c-tl">${C.btn('done', WORDS.sunday.notNow, 'soft')}</div><div class="c-bm"><p class="say1"><b>${WORDS.weeks.weekGone(due)}.</b> ${t || l}</p>${picks.length > 1 ? C.btn('other', WORDS.weeks.anotherPicture, 'soft') : ''}${C.btn('stick', WORDS.weeks.stickItOn, 'main')}</div>`;
        }
        const full = due && year * YEAR === due;
        return `<div class="c-bm">${year > 1 ? C.btn('year', LL.yearIs(year - 1), 'soft', year - 1) : ''}<p class="say1">${full ? WORDS.weeks.allOfAYear(LL.yearIs(year).toLowerCase()) : WORDS.weeks.tapAWeek}</p>${year < years ? C.btn('year', LL.yearIs(year + 1), 'soft', year + 1) : ''}${C.btn('share', WORDS.weeks.shortShare, 'soft')}${C.btn('done', due && g.aimOpts ? WORDS.sunday.nowTheWeek : 'Done', 'main')}</div>`;
      };
      const show = () => {
        C.ui(o.ui());
        /* how much of the bottom the buttons take. Only the first time, so the calendar never moves once it's there: a long line goes up over its edge */
        const b = document.querySelector('#close .c-bm .main');
        if (b && !feet) feet = (UI.view.vh - (b.parentNode.offsetTop + b.offsetTop)) / UI.view.s;
      };
      const stick = () => {
        if (st !== 'hand') return;
        st = 'down';
        stuck = C.t;
        rung = 0;
        /* what you stuck up stays up, even if it was the one it offered you */
        if (picks[pick]) S.bookPick(g, due, picks[pick].id);
        fronts[due] = picks[pick];
        S.calPut(g);
        M.save();
        show();
      };
      const end = async () => {
        if (ended) return;
        ended = 1;
        M.save();
        await C.close(() => W.refresh());
        LL.snapsAway();
        done();
      };
      const open = async n => {
        press = { n, t: C.t };
        await P.scrap('week', n).wait;
        if (run !== M.run) return;
        /* you might have changed the picture while you were in there */
        all = S.bookAll(g);
        fronts = S.bookFronts(g, all);
        pics.clear();
        press = null;
      };
      o.on = {
        other() {
          pick = (pick + 1) % picks.length;
          swap = C.t;
          A.play('photo');
          show();
        },
        stick,
        year(v) {
          year = +v;
          A.play('page');
          swap = C.t;
          show();
        },
        share: () => P.shareYear(year),
        done: end
      };
      o.act = () => (st === 'hand' ? stick() : st === 'look' && end());
      o.back = () => st !== 'down' && end();
      o.key = k => {
        const d = /Left/.test(k) ? -1 : /Right/.test(k) ? 1 : 0;
        if (!d || st === 'down') return;
        if (st === 'hand') return picks.length > 1 && o.on.other();
        if (year + d > 0 && year + d <= years) o.on.year(year + d);
      };
      /* where a week is on the screen, for the tests */
      o.where = n => {
        const [a, b] = at(L, (n - 1) % YEAR),
          V = UI.view;
        return [L.x + a + L.cw / 2, L.y + b + L.ch / 2].map(v => v * V.s);
      };
      o.down = x => (from = x);
      o.up = (x, y, tap) => {
        if (st === 'down' || !L) return;
        if (!tap) {
          const d = abs(x - from) > 40 ? (x < from ? 1 : -1) : 0;
          if (d && st === 'look' && year + d > 0 && year + d <= years) o.on.year(year + d);
          return;
        }
        for (let i = 0; i < YEAR; i++) {
          const [a, b] = at(L, i),
            n = weekAt(i);
          if (x < L.x + a || x > L.x + a + L.cw || y < L.y + b - 8 || y > L.y + b + L.ch) continue;
          if (st === 'hand' && n === due) return stick();
          if (st === 'look' && isUp(n)) {
            A.play('tap');
            open(n);
          }
          return;
        }
      };
      o.draw = (x, w, h, t) => {
        L = lay(w, h, feet || 30);
        const a = winAt(L);
        if (a) LL.Weather.view(x, a, 0, w - a, h, t);
        x.drawImage(
          W.spr('wkwall' + [w, h, L.x, !!g.own.fitout, (g.style || {}).room], () => wall(L, g)),
          0,
          0
        );
        x.drawImage(
          W.spr('wksheet' + [w, h, L.tw, year, now], () => sheet(L, year, now)),
          L.x - 5,
          L.y - 13
        );
        /* one gets drawn at a time, so it never has to stop and think */
        let drew = 0;
        const get = e => {
          if (!pics.has(key(e))) {
            if (drew) return null;
            drew = 1;
          }
          return photo(e);
        };
        const u = st === 'down' ? t - stuck : st === 'hand' ? 0 : 9,
          hand = st === 'hand' ? picks[pick] : null,
          held = hand && get(hand);
        for (let i = 0; i < YEAR; i++) {
          const n = weekAt(i),
            [p, q] = at(L, i),
            X = L.x + p,
            Y = L.y + q;
          if (!isUp(n) || (n === due && u < 1.2)) continue;
          /* a whole year: up they go, one after another */
          const v = (t - wave - i * 0.13) / 0.34,
            hop = v > 0 && v < 1 && !UI.set.calm ? sin(v * PI) * 0.7 : 0;
          print(x, L, get(fronts[n]), X, Y, n, press && press.n === n ? 0.35 : hop);
          if (!hop) stampAt(x, L, n, i, X, Y);
        }
        if (due && S.yearOf(due) === year && u < 1.2) {
          const i = (due - 1) % YEAR,
            [p, q] = at(L, i),
            X = L.x + p,
            Y = L.y + q,
            calm = UI.set.calm,
            s = min(1, (t - swap) / 0.16);
          if (hand) {
            const f = 1 + (calm ? 0 : sin(t * 2.2) * 0.13);
            print(x, L, held, X + (calm ? 0 : round((1 - s) * 22)), Y, due, f, s);
          } else {
            const f = calm ? 0 : max(0, 1 - u / 0.14);
            print(x, L, photo(fronts[due]), X, Y, due, f);
            if (rung < 1 && !f) {
              rung = 1;
              A.play('stick');
            }
            if (u > 0.5)
              stampAt(x, L, due, i, X, Y, calm ? 1 : 1 + max(0, 1 - (u - 0.5) / 0.11) * 1.4, min(1, (u - 0.5) / 0.08));
            if (rung < 2 && u > 0.6) {
              rung = 2;
              A.play('stamp');
              if (!calm) puff = t;
            }
            dust(x, t, X + 10, Y + 9);
          }
        }
        if (st === 'down' && u >= 1.2) {
          st = 'look';
          if (due === year * YEAR) {
            wave = t;
            rung = 3;
          }
          show();
        }
        /* and a note for each of them */
        if (rung >= 3 && rung < 3 + YEAR && t > wave + (rung - 3) * 0.13) A.play('pip', 0.6, rung++ - 3);
        C.lamp = 1;
      };
      let puff = -9;
      const dust = (x, t, X, Y) => {
        const u = (t - puff) / 0.4;
        if (u < 0 || u > 1) return;
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * PI * 2,
            r = 9 + u * 13;
          x.fillStyle = `rgba(255,250,235,${(1 - u) * 0.9})`;
          x.fillRect(round(X + Math.cos(a) * r * 1.2), round(Y + sin(a) * r), i % 2 ? 2 : 1, i % 2 ? 2 : 1);
        }
      };
      A.play('page');
      C.open(o).then(ok => ok && show());
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
