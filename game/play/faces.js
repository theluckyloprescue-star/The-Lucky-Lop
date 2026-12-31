/* The Lucky Lop: talking portraits, 60 x 60. They match the people you meet in the yard. */
(LL => {
  const { Px, INK, rnd } = LL;
  /* a recorded message: an answering machine. The tape goes round while it talks */
  const machine = (talk, blink) => {
    const p = new Px(60, 60);
    p.rect(6, 17, 48, 34, '#4a4f66');
    p.rect(6, 17, 48, 4, '#6b718c');
    p.rect(6, 47, 48, 4, '#343850');
    p.rect(10, 23, 40, 16, '#e9e2cf');
    p.rect(10, 37, 40, 2, '#c9bfa5');
    for (const x of [20, 40]) {
      p.oval(x, 31, 6, 6, '#343850');
      p.oval(x, 31, 3, 3, '#e9e2cf');
      if (talk === 1) p.rect(x - 1, 26, 2, 10, '#e9e2cf');
      else if (talk === 2) p.rect(x - 5, 30, 10, 2, '#e9e2cf');
      p.rect(x - 1, 30, 2, 2, '#343850');
    }
    for (let i = 0; i < 6; i++) p.rect(21 + i * 3, 42, 1, talk ? 4 : 2, '#1f2233');
    p.rect(45, 42, 4, 3, blink ? '#8c2f2a' : '#ee4630');
    p.rect(10, 51, 6, 3, '#343850');
    p.rect(44, 51, 6, 3, '#343850');
    return p.outline('#111');
  };
  /* fill a shape with straight sides. Only inside what is there already, when on is given */
  const poly = (p, pts, c, on) => {
    const xs = pts.map(q => q[0]),
      ys = pts.map(q => q[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++)
      for (let x = Math.floor(Math.min(...xs)); x <= Math.max(...xs); x++) {
        let hit = 0;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const [xi, yi] = pts[i],
            [xj, yj] = pts[j];
          if (yi > y + 0.5 !== yj > y + 0.5 && x + 0.5 < ((xj - xi) * (y + 0.5 - yi)) / (yj - yi) + xi) hit ^= 1;
        }
        if (hit && (!on || on.on(x, y))) p.set(x, y, typeof c === 'function' ? c(x, y) : c);
      }
  };
  /* both sides at once: x is measured from the middle of the face */
  const twice = (p, pts, c, on) => {
    poly(p, pts.map(([x, y]) => [30 - x, y]), c, on);
    poly(p, pts.map(([x, y]) => [30.5 + x, y]), c, on);
  };
  const UNDER = { quiff: 'short', bun: 'lowbun', afro: 'afrohat' };
  /* mood: '', happy or worry for everybody. The photo booth has more: grin, wink, tongue, gasp, cross, puff and flat. fury's for one person, once (closed.js) */
  LL.MOODS = ['', 'grin', 'wink', 'tongue', 'gasp', 'cross', 'puff', 'flat'];
  LL.face = (o, talk = 0, blink = 0, mood = '') => {
    if (o.tape) return machine(talk, blink);
    /* tall: down to the elbows, for the photo booth. Everybody else stops at the shoulders */
    const HT = o.tall ? 80 : 60,
      low = o.tall ? 6 : 0,
      p = new Px(60, HT),
      { skin: S, hair: H, top: T, hat, sex, wear } = o,
      on = wear || {},
      G = on.top,
      N = on.neck,
      C = on.head,
      lid = C ? C.kind : hat,
      style = (wear && lid && lid !== 'scarf' && UNDER[o.style]) || o.style || 'short',
      long = style === 'long',
      girl = sex === 'f',
      man = sex === 'm',
      /* a child: everything on the face sits a little lower, on narrower shoulders */
      e = o.kid ? 2 : 0,
      part = (l, r, q, a = 0.7) => p.part(t => t.soft(l, r, q || {}), INK, a),
      cloth = (t, c, f2) => LL.weave(t, c.a, f2 || c.f, 30, 56, 3);
    /* ---------- hair that hangs behind ---------- */
    if (long)
      part(
        [
          [17, 34, 7, 17],
          [43, 34, 7, 17],
          [30, 22, 16, 14]
        ],
        H,
        { depth: 6, k: 4 },
        0
      );
    if (style === 'bob')
      part(
        [
          [17, 31, 7.6, 13],
          [43, 31, 7.6, 13],
          [30, 20, 16, 13]
        ],
        H,
        { depth: 6, k: 4 },
        0
      );
    if (style === 'afro')
      part(
        [
          [30, 19.5, 25, 18.5],
          [30, 29, 24, 14]
        ],
        H,
        { depth: 10, k: 6, fur: 2.2 },
        0
      );
    if (style === 'afrohat') part([[30, 28, 24, 13]], H, { depth: 8, k: 6, fur: 2.2 }, 0);
    if (style === 'pony') part([[47, 40, 5.4, 15, -0.14]], H, { depth: 5, k: 3, fur: 0.8 }, 0);
    if (style === 'lowbun') part([[45, 40, 6, 5.4]], H, { depth: 4, fur: 0.6 }, 0);
    if (G && G.neck === 'hood') part([[30, 50, 18, 8.6]], G.a, { depth: 6, bias: -0.15 }, 0.5);

    /* ---------- shoulders, and what is on them ---------- */
    const wide = man ? 1.4 : girl ? -1.8 : 0,
      trunk = [
        [30, 63 + e, 25 - e * 3 + wide, 14],
        [30, 56 + e, 15 - e + wide * 0.7, 8],
        ...(o.tall ? [[30, 82, 24.5 + wide, 24]] : [])
      ];
    if (!G) part(trunk, T, { depth: 8, k: 6 }, 0);
    else {
      const a = G.a,
        edge = G.trim || a;
      p.part(
        t => {
          t.soft(trunk, a, { depth: 8, k: 6 });
          const R1 = (x, y, w, h, c) => {
              for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (t.on(x + i, y + j)) t.set(x + i, y + j, c);
            },
            sleeve = u => Math.abs(u) > 15;
          if (G.arms) cloth(t, G, (s, u, v, i) => (sleeve(u) ? G.arms[i] : Math.abs(u) === 15 ? a[0] : a[i]));
          else if (G.f) cloth(t, G);
          /* where the arms start */
          if (!G.arms)
            for (let y = 56; y < HT; y++)
              for (const x of [14, 46]) if (t.on(x, y)) t.set(y < 58 && x > 30 ? x : x + (x > 30 ? 1 : 0), y, a[0], 0.6);
          /* short sleeves, once there is room to see them */
          if (G.short && o.tall)
            LL.weave(t, a, (s, u, v, i) => (Math.abs(u) > 15 && v > 13 ? S[v > 14 ? i : 0] : null), 30, 56, 1);
          if (G.on === 'bands') {
            R1(18, 40, 4, 40, '#c3ccd8');
            R1(19, 40, 1, 40, '#eef3f8');
            R1(39, 40, 4, 40, '#c3ccd8');
            R1(40, 40, 1, 40, '#eef3f8');
            R1(16, 70, 29, 4, '#c3ccd8');
            R1(16, 70, 29, 1, '#eef3f8');
            R1(30, 58, 1, 22, a[1]);
          }
          if (G.on === 'buttons') for (let y = 54; y < HT; y += low ? 6 : 4) R1(29, y, 2, 2, '#fffaf0');
          if (G.on === 'poppers') {
            if (low) R1(31, 54, 1, 26, a[1]);
            for (let y = 56; y < HT; y += 7) R1(27, y, 2, 2, a[4]);
          }
          if (G.gloss) {
            R1(13, 54, 2, 6 + low * 2, a[4]);
            R1(16, 52, 1, 5, a[4]);
          }
          if (G.on === 'double')
            for (let y = 56 + low; y < HT; y += 8) {
              R1(20, y, 2, 2, '#ffd400');
              R1(39, y, 2, 2, '#ffd400');
            }
          if (G.on === 'fourth') {
            const y = 53 + low;
            R1(26, y, 2, 7, '#fff6df');
            R1(26, y + 6, 9, 2, '#fff6df');
            R1(32, y, 2, 12, '#fff6df');
          }
          if (G.on === 'bunny') {
            const c = '#fff6df';
            R1(26, 53, 2, 8, c);
            R1(32, 55, 2, 6, c);
            R1(24, 60, 12, 7, c);
            R1(25, 59, 10, 9, c);
            R1(27, 62, 1, 2, INK);
            R1(32, 62, 1, 2, INK);
            R1(29, 65, 2, 1, '#e2a09f');
          }
          if (G.on === 'pencil' || G.on === 'pen') {
            const c = G.on === 'pencil' ? '#ffd400' : '#4a90bd';
            R1(40, 51 + low, 2, 6, c);
            R1(40, 50 + low, 2, 1, G.on === 'pencil' ? '#efb68d' : INK);
            if (G.on === 'pen') R1(43, 52 + low, 1, 5, '#ee4630');
            R1(38, 56 + low, 8, 6, a[3]);
            R1(38, 56 + low, 8, 1, a[1]);
          }
          if (G.on === 'paw') {
            R1(41, 55 + low, 4, 3, '#fff6df');
            for (const x of [40, 42, 44]) R1(x, 52 + low, 1, 2, '#fff6df');
          }
          if (G.on === 'pouch') {
            R1(21, 70, 19, 1, a[1]);
            R1(20, 71, 1, 9, a[1]);
            R1(40, 71, 1, 9, a[1]);
          }
          if (G.on === 'pockets')
            for (const x of [17, 35]) {
              R1(x, 70, 9, 3, a[3]);
              R1(x, 73, 9, 1, a[0]);
            }
        },
        INK,
        0
      );
      if (G.on === 'logo') {
        p.rect(38 + (low ? -1 : 3), 53 + low, 8, 5, '#ffd400');
        p.rect(38 + (low ? -1 : 3), 53 + low, 8, 1, '#fff2a0');
        p.rect(40 + (low ? -1 : 3), 55 + low, 4, 2, '#ee4630');
      }
      if (on.legs && on.legs.kind === 'dungs') {
        const c = on.legs.a,
          torso = new Px(60, HT).soft(trunk, a, { k: 6 });
        for (const x of [18, 38]) {
          for (let y = 44; y < 60; y++)
            for (let i = 0; i < 5; i++) if (torso.on(x + i, y)) p.set(x + i, y, i ? (i > 3 ? c[1] : c[2]) : c[3]);
          p.rect(x, 54, 5, 3, '#ffd400');
          p.rect(x + 1, 55, 3, 1, '#b8860b');
        }
        p.rect(18, 58, 25, HT - 58, c[2]);
        p.rect(18, 58, 25, 1, c[3]);
        if (low) {
          p.rect(18, 59, 1, 21, c[3]);
          p.rect(42, 59, 1, 21, c[1]);
          p.rect(24, 64, 13, 10, c[1]);
          p.rect(25, 65, 11, 8, c[2]);
          p.rect(24, 64, 13, 1, c[3]);
        }
      }
      /* collars that go under the chin */
      if (G.neck === 'vee' || G.neck === 'lapel' || G.neck === 'cardi') {
        poly(p, [[23, 47], [37.5, 47], [30.2, 59.5]], G.neck === 'vee' ? S[2] : '#fff6df');
        if (G.neck !== 'lapel')
          for (let i = 0; i < 12; i++) {
            p.set(23 + i * 0.6, 48 + i, a[0]);
            p.set(37 - i * 0.6, 48 + i, a[0]);
          }
        if (G.neck === 'cardi') {
          if (low) p.rect(30, 60, 1, 20, a[0]);
          for (let y = 58 + low; y < HT; y += 6) p.rect(low ? 27 : 29, y, 2, 2, '#fff6df');
        }
      }
      if (G.neck === 'lapel')
        for (const q of [-1, 1]) {
          const X = x => 30.2 + q * x;
          poly(p, [[X(7), 45], [X(12), 49], [X(8), 60], [X(1), 60]], (x, y) => edge[(x + y) % 7 ? 2 : 1]);
          for (let i = 0; i < 13; i++) p.set(X(7) - q * i * 0.48, 46 + i, edge[0]);
          poly(p, [[X(12), 49], [X(14), 53], [X(9), 55]], edge[3]);
          if (low) p.rect(30, 60, 1, 20, a[0]);
        }
    }
    if (o.logo) {
      p.rect(41, 53, 8, 5, '#ffd400');
      p.rect(41, 53, 8, 1, '#fff2a0');
      p.rect(43, 55, 4, 2, '#ee4630');
    }
    if (o.apron) {
      p.rect(20, 52, 20, 8, '#fff6df');
      p.rect(20, 52, 20, 1, '#ffffff');
      p.rect(20, 46, 2, 7, '#e7d9b8');
      p.rect(38, 46, 2, 7, '#e7d9b8');
    }
    part([[30, 45, 5.6 - e * 0.6 + (man ? 0.8 : girl ? -0.5 : 0), 7]], S, { depth: 5, bias: -0.2 });
    for (let i = 0; i < 14; i++) p.set(23 + i, 45 + (i > 3 && i < 10 ? 1 : 0), S[1], 0.5);
    /* collars that stand up, or lie over the top */
    if (G) {
      const a = G.a;
      if (G.neck === 'shirt') twice(p, [[1, 52], [8, 45], [12, 49], [6, 57]], (x, y) => a[y < 48 ? 4 : 3]);
      if (G.neck === 'shirt') for (let i = 0; i < 6; i++) for (const q of [-1, 1]) p.set(30 + q * (2 + i), 53 + i * 0.7, a[1]);
      if (G.neck === 'zip') {
        part([[22.6, 48.6, 3.4, 5.6, 0.5]], a, { depth: 3 }, 0.7);
        part([[37.6, 48.6, 3.4, 5.6, -0.5]], a, { depth: 3, bias: -0.1 }, 0.7);
        p.rect(30, 53, 1, HT - 53, a[0]);
        p.rect(30, 54, 1, 3, '#d3dbe6');
      }
      if (G.neck === 'hood') {
        part([[21, 50, 4, 6.6, 0.7]], a, { depth: 3 }, 0.7);
        part([[39, 50, 4, 6.6, -0.7]], a, { depth: 3, bias: -0.1 }, 0.7);
        if (G.back === 'ears')
          for (const x of [26, 34]) {
            p.rect(x, 53, 1, 6, '#fff6df');
            p.rect(x, 58, 1, 2, '#d3dbe6');
          }
        else p.rect(30, 54, 1, HT - 54, a[1]);
      }
      if (G.neck === 'roll') {
        part([[30, 50, 8, 4.4]], a, { depth: 4, k: 2, bias: 0.1 }, 0.8);
        for (let x = 24; x < 38; x += 3) p.rect(x, 48, 1, 5, a[1], 0.7);
      }
    }
    for (const q of [-1, 1]) part([[30 + q * 13.6, 29.5, 3.2, 4.2]], S, { depth: 3, bias: -0.1 });
    part(
      man
        ? [
            [30, 25, 13.4, 13],
            [30, 33, 12.6, 10.4]
          ]
        : girl
          ? [
              [30, 25, 13.2, 13],
              [30, 32, 10.8, 10.2]
            ]
          : [
              [30, 25, 13.4, 13],
              [30, 32, 11.6, 10.4]
            ],
      S,
      { depth: 9, k: 6 }
    );
    if (mood === 'puff')
      for (const q of [-1, 1]) part([[30 + q * 9.6, 36.4, 5.6, 5]], S, { depth: 4, bias: 0.08 }, 0.22);
    if (o.beard) {
      part(
        [
          [30, 39, 10.6, 6.4],
          [21, 34, 3.4, 6],
          [39, 34, 3.4, 6]
        ],
        H,
        { depth: 5, k: 3, fur: 1.6 },
        0.4
      );
      p.oval(30, 37, 4.4, 2.4, S[2]);
    }
    if (o.freckles)
      for (const [x, y] of [[21, 32], [23, 34], [19, 35], [25, 32], [36, 32], [38, 34], [40, 32], [41, 35], [29, 33], [32, 33]])
        p.set(x, y, S[1], 0.85);
    for (const q of [-1, 1]) {
      const x = q < 0 ? 22 : 34,
        shut = blink || mood === 'happy' || mood === 'grin' || (mood === 'wink' && q > 0) || (mood === 'tongue' && q < 0);
      p.set(x - 1 + (q > 0 ? 5 : 0), 27 + e, S[1], 0.6);
      if (shut) {
        p.rect(x, 28 + e, 4, 1, INK);
        if (!blink || mood === 'happy') {
          p.set(x, 29 + e, INK);
          p.set(x + 3, 29 + e, INK);
        }
      } else if (mood === 'gasp') {
        p.rect(x - 1, 24, 6, 6, '#ffffff');
        p.rect(x, 23, 4, 8, '#ffffff');
        p.rect(x, 22, 4, 1, INK);
        p.rect(x + 1, 25, 2, 3, INK);
      } else {
        p.rect(x, 25 + e, 4, 5, '#ffffff');
        p.rect(x, 25 + e, 4, 1, INK);
        /* gaze: -1 to look left, 1 to look right */
        const look = mood === 'cross' || mood === 'fury' ? (q < 0 ? 2 : 0) : 1 + (o.gaze || 0);
        p.rect(x + look, 26 + e, 2, 4, INK);
        p.set(x + look, 26 + e, '#ffffff');
        p.rect(x, 30 + e, 4, 1, S[1], 0.6);
        if (mood === 'flat') {
          p.rect(x, 25, 4, 2, S[1]);
          p.rect(x, 27, 4, 1, INK);
        }
      }
      /* lashes */
      if (girl && mood !== 'gasp') p.rect(q < 0 ? x - 1 : x + 4, shut ? 27 : 24 + e, 1, 2, INK);
      const by = mood === 'worry' ? 1 : 0,
        bh = mood === 'gasp' ? -3 : mood === 'flat' || mood === 'cross' ? 2 : 0;
      if (mood !== 'fury') p.rect(x - (q < 0 ? 1 : 0), 21 + bh + e / 2 + (q < 0 ? by : 0), 5, e || girl ? 1 : 2, H[1]);
      if (by) p.rect(q < 0 ? 24 : 34, 20, 2, 1, H[1]);
      p.oval(q < 0 ? 20.4 : 39.6, 33.4 + e / 2, 2.8, 1.8, '#f0808a', e ? 0.5 : mood === 'puff' ? 0.5 : 0.32);
    }
    p.rect(29, 31 + e, e ? 2 : 3, 2 - e / 2, S[1], 0.55);
    p.set(29, 30 + e, S[4], 0.8);
    if (mood === 'grin') {
      p.rect(24, 35, 13, 1, S[0]);
      p.rect(24, 36, 13, 3, '#ffffff');
      p.rect(25, 39, 11, 1, '#ffffff');
      p.rect(26, 40, 9, 1, S[0]);
      p.set(23, 35, S[0]);
      p.set(37, 35, S[0]);
      for (const x of [27, 30, 33]) p.rect(x, 36, 1, 4, '#cfd6e2');
    } else if (mood === 'tongue') {
      p.oval(30.5, 37.4, 4.4, 2.2, '#5a1c22');
      p.rect(28, 38, 5, 5, '#e8727c');
      p.rect(28, 38, 1, 5, '#f3a0a6');
      p.rect(30, 38, 1, 4, '#b94b57');
      p.rect(29, 43, 3, 1, '#c95561');
    } else if (mood === 'gasp') {
      p.oval(30.5, 38, 3.2, 4, '#5a1c22');
      p.oval(30.5, 40, 2, 1.6, '#d9606a');
    } else if (mood === 'puff') {
      p.rect(28, 37, 5, 2, '#b85f63');
      p.rect(28, 37, 5, 1, '#8f3f47');
    } else if (mood === 'fury') {
      if (talk) {
        /* shouting */
        const w = talk === 1 ? 6 : 5,
          h = talk === 1 ? 4 : 2.6;
        p.oval(30.5, 39, w, h, S[0]);
        p.oval(30.5, 39, w - 1, h - 1, '#5a1c22');
        p.rect(27, talk === 1 ? 36 : 37, 8, talk === 1 ? 2 : 1, '#ffffff');
        if (talk === 1) p.rect(28, 41, 5, 1, '#d9606a');
      } else {
        /* and in between */
        p.rect(27, 38, 8, 1, '#5a1c22');
        p.rect(25, 39, 2, 1, '#5a1c22');
        p.rect(35, 39, 2, 1, '#5a1c22');
        p.rect(28, 40, 6, 1, S[1]);
      }
    } else if (mood === 'cross') {
      for (let i = 0; i < 9; i++) p.set(26 + i, 38 + (i % 4 < 2 ? 0 : 1), S[0]);
    } else if (talk === 1) {
      p.oval(30, 38, 3.2, 2.2, '#5a1c22');
      p.rect(28, 36, 5, 1, '#ffffff');
      p.rect(29, 39, 3, 1, '#d9606a');
    } else if (talk === 2) {
      p.oval(30, 38, 2, 1.6, '#5a1c22');
    } else {
      p.rect(27, 38, 7, 1, S[0]);
      if (mood === 'flat') {
        /* not amused */
      } else if (mood !== 'worry') {
        p.set(26, 37, S[0]);
        p.set(34, 37, S[0]);
      } else {
        p.set(26, 39, S[0]);
        p.set(34, 39, S[0]);
      }
      if (girl) p.rect(28, 39, 5, 1, '#d0606c', 0.55);
    }
    /* a bit of hay between the teeth, with the seeds still on the end */
    if (o.hay) {
      p.rect(31, 37, 3, 2, '#fffaf0');
      for (let i = 0; i < 17; i++) {
        const x = 32 + i,
          y = Math.round(38 - i * 0.36 - (i > 9 ? (i - 9) * 0.12 : 0));
        p.set(x, y + 1, INK, 0.45);
        p.set(x, y, i % 5 === 4 ? '#c98f3a' : '#f3d983');
        if (i > 10) {
          p.set(x, y - 1, i % 2 ? '#f8e6a4' : '#d9a94e');
          p.set(x, y + 1, i % 2 ? '#c98f3a' : '#a8742c');
          if (i % 2) p.set(x + 1, y - 2, '#f3d983');
        }
      }
    }
    /* ---------- hair on top ---------- */
    const hr = { depth: 5.5, k: 3.4, fur: 1.1 },
      sides = (l, x, y, rx, ry, q = {}) => part([[30 - x, y, rx, ry], [30 + x, y, rx, ry], ...l], H, { ...hr, ...q }, 0.55);
    if (style === 'bald') {
      part([[16.6, 26, 3.2, 6]], H, hr, 0.5);
      part([[43.4, 26, 3.2, 6]], H, hr, 0.5);
    } else if (style === 'curly') {
      for (const [x, y, r] of [
        [17, 25, 4.4],
        [16, 18, 5],
        [21, 12, 5.4],
        [30, 9, 6],
        [39, 12, 5.4],
        [44, 18, 5],
        [43, 25, 4.4],
        [25, 14, 4.4],
        [34, 14, 4.4],
        [30, 14, 4]
      ])
        part([[x, y, r, r]], H, { depth: 4, fur: 1.2 }, 0.35);
    } else if (style === 'crop') {
      sides([[30, 13, 13.6, 5.2]], 13.6, 20, 2.2, 6, { fur: 0.5, depth: 4 });
    } else if (style === 'afro' || style === 'afrohat') {
      sides([[30, 10.5, 15, 5.4]], 15, 21, 3.6, 10, { fur: 2 });
    } else if (style === 'bob') {
      sides([[30, 12.6, 14.6, 8]], 14.4, 30, 3.8, 12.4, { fur: 0.6 });
    } else if (style === 'pony' || style === 'plaits') {
      part(
        [
          [22.6, 12.4, 9.6, 5.8, -0.42],
          [37.4, 12.4, 9.6, 5.8, 0.42],
          [16.8, 21, 2.8, 7.4],
          [43.2, 21, 2.8, 7.4]
        ],
        H,
        { ...hr, fur: 0.6 },
        0.55
      );
      for (let y = 6; y < 13; y++) p.set(30, y, H[1]);
      if (style === 'pony') {
        p.rect(42, 27, 4, 4, '#ee4630');
        p.rect(42, 27, 4, 1, '#ff8a72');
      } else
        for (const q of [-1, 1]) {
          for (let i = 0; i < 6; i++)
            part([[30 + q * (15 + (i % 2 ? 0.6 : -0.6)), 33 + i * 4.4, 4.2, 3.2, q * 0.25]], H, { depth: 3, fur: 0.5 }, 0.6);
          p.rect(30 + (q < 0 ? -18 : 13), 56, 6, 2, '#ee4630');
        }
    } else {
      part(
        [
          [30, 12, 14, 7.4],
          [18, 18, 4.6, 8],
          [42, 18, 4.6, 8],
          [24, 15, 8, 5, -0.25],
          [37, 14, 7, 4.4, 0.25]
        ],
        H,
        hr,
        0.55
      );
      if (style === 'quiff')
        part(
          [
            [35, 6.6, 11, 5.4, -0.28],
            [23, 9, 8, 4.4, -0.1]
          ],
          H,
          hr,
          0.4
        );
      if (style === 'bun') part([[30, low ? 6.2 : 3.6, 6.4, 5]], H, { depth: 4 }, 0.6);
      if (long) {
        part([[16, 33, 4, 15]], H, hr, 0.5);
        part([[44, 33, 4, 15]], H, hr, 0.5);
      }
    }
    /* ---------- hats ---------- */
    /* a camera flash, strapped on. It goes off now and then while they're talking */
    if (o.flash) {
      for (let x = 15; x < 46; x++) p.rect(x, 14 + Math.round(Math.abs(x - 30.5) * 0.12), 1, 3, x % 6 < 1 ? '#23202e' : '#3d394c');
      p.oval(38, 11, 9, 9, INK);
      p.oval(38, 11, 8, 8, '#8f96ab');
      p.oval(38, 11, 7, 7, '#c3c8d6');
      p.oval(37.4, 10.4, 5.4, 5.4, '#e6e9f0');
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + 0.3;
        p.line(38 + Math.cos(a) * 3.4, 11 + Math.sin(a) * 3.4, 38 + Math.cos(a) * 6.4, 11 + Math.sin(a) * 6.4, '#a4abc0');
      }
      p.oval(38, 11, 3.2, 3.6, talk === 1 ? '#ffffff' : '#ffe9a0');
      p.oval(37.2, 10, 1.4, 1.6, '#ffffff');
      if (talk === 1) p.oval(38, 11, 6, 6, '#fffbe0', 0.55);
      p.rect(37, 18, 3, 3, INK);
    }
    if (lid === 'flat') {
      const c = C ? C.a : ['#3a3226', '#5c5140', '#7f7159', '#a39474', '#c6b896'];
      part(
        [
          [30, 11, 17, 6.6],
          [22, 9, 9, 6]
        ],
        c,
        { depth: 6, k: 5 },
        0.6
      );
      p.rect(15, 16, 31, 3, c[1]);
      p.rect(15, 16, 31, 1, c[3]);
    }
    if (lid === 'woolly') {
      const R = C ? C.a : LD.TOP.red;
      part([[30, 11, 15, 10]], R, { depth: 6 }, 0.6);
      p.rect(15, 15, 31, 6, R[3]);
      for (let x = 15; x < 46; x += 3) p.rect(x, 15, 1, 6, R[2]);
      part([[30, 3, 4.4, 4]], ['#c9c2b4', '#e0dacb', '#f4f0e4', '#ffffff', '#ffffff'], { depth: 3, fur: 2 }, 0.5);
    }
    if (lid === 'post') {
      const R = LD.TOP.red;
      part([[30, 11, 15.4, 8]], R, { depth: 6 }, 0.6);
      p.rect(14, 16, 33, 3, R[1]);
      p.rect(16, 19, 29, 2, INK);
      p.rect(27, 10, 7, 4, '#ffd400');
    }
    if (lid === 'sun') {
      const c = C ? C.a : ['#a88d5a', '#c9ad74', '#e6cd93', '#f6e3b0', '#fff4d0'];
      part([[30, 10, 13, 8]], c, { depth: 6 }, 0.6);
      part([[30, 16, 25, 4]], c, { depth: 4 }, 0.6);
      p.rect(17, 13, 27, 2, '#ee4630');
    }
    if (lid === 'scarf') {
      const c = C.a,
        band = (l, a) => p.part(t => cloth(t.soft(l, c, { depth: 4 }), C), INK, a);
      band([[30, 12.4, 16.4, 5.6]], 0.7);
      band([[24.4, 4.6, 2.8, 5.4, -0.6]], 0.7);
      band([[35.6, 4.6, 2.8, 5.4, 0.6]], 0.7);
      part([[30, 7, 3.4, 2.8]], c, { depth: 3 }, 0.7);
    }
    if (lid === 'bucket') {
      const c = C.a;
      part([[30, 9.6, 13.4, 8.4]], c, { depth: 6 }, 0.6);
      part([[30, 17, 20.5, 4.6]], c, { depth: 4 }, 0.7);
      for (let x = 13; x < 48; x += 3) p.rect(x, 18, 2, 1, c[4], 0.8);
    }
    /* ---------- round the neck ---------- */
    if (N) {
      const a = N.a;
      if (N.kind === 'scarf') {
        p.part(t => {
          t.rect(35, 50, 8, 10 + low * 2, a[2]);
          t.rect(35, 50, 2, 10 + low * 2, a[3]);
          cloth(t, N);
        }, INK, 0.7);
        p.part(t => cloth(t.soft([[30, 49, 13.4, 5]], a, { depth: 4, bias: 0.05 }), N), INK, 0.8);
      } else if (N.kind === 'bow') {
        p.part(t => {
          twice(t, [[0, 51], [9, 46], [9, 56]], (x, y) => a[y < 49 ? 3 : 2]);
          t.rect(28, 49, 5, 5, a[3]);
          t.rect(28, 53, 5, 1, a[1]);
          for (const [x, y] of [[23, 50], [25, 52], [35, 50], [37, 52]]) t.set(x, y, a[4]);
        }, INK, 0.9);
      } else if (N.kind === 'tie') {
        p.part(t => {
          poly(t, [[26, 47], [35, 47], [33, 52], [28, 52]], a[3]);
          if (low) poly(t, [[28.6, 52], [32.4, 52], [35.6, 72], [30.5, 77], [25.4, 72]], (x, y) => a[(x + y) % 6 < 2 ? 4 : 2]);
          else poly(t, [[28.6, 52], [32.4, 52], [35, 61], [26, 61]], (x, y) => a[(x + y) % 6 < 2 ? 4 : 2]);
        }, INK, 0.9);
      } else if (N.kind === 'hankie')
        p.part(t => {
          poly(t, [[18, 46], [43, 46], [30.5, 60]], (x, y) => a[y < 49 ? 3 : 2]);
          cloth(t, N);
        }, INK, 0.8);
    }
    if (o.glasses)
      for (const x of [20, 32]) {
        p.rect(x, 24, 8, 1, INK);
        p.rect(x, 31, 8, 1, INK);
        p.rect(x - 1, 25, 1, 6, INK);
        p.rect(x + 8, 25, 1, 6, INK);
        /* the glass shines on the skin and in the corner. Over the eye, it turned the white of it into a letter T */
        p.rect(x, 25, 2, 6, '#dff3ff', 0.22);
        p.rect(x + 6, 25, 2, 6, '#dff3ff', 0.22);
        p.rect(x + 2, 30, 4, 1, '#dff3ff', 0.22);
        p.set(x + 7, 25, '#ffffff', 0.9);
        p.set(x + 7, 26, '#ffffff', 0.55);
        if (x === 20) p.rect(28, 26, 4, 1, INK);
      }
    /* eyebrows right down in the middle, over the top of any glasses, and she's gone red */
    if (mood === 'fury') {
      for (const q of [-1, 1]) {
        p.oval(30 + q * 8.4, 34.4, 3, 2.2, '#d8443c', 0.5);
        for (let i = 0; i < 9; i++) {
          const x = q < 0 ? 19 + i : 41 - i,
            y = 20 + (i >> 1);
          p.rect(x, y, 1, 3, '#3d3a47');
          if (i < 7) p.set(x, y, '#6d6a78');
        }
      }
      p.rect(29, 21, 1, 3, S[1]);
      p.rect(31, 21, 1, 3, S[1]);
    }
    return p.outline(INK);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
