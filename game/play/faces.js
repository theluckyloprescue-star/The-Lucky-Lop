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
  LL.face = (o, talk = 0, blink = 0, mood = '') => {
    if (o.tape) return machine(talk, blink);
    const p = new Px(60, 60),
      { skin: S, hair: H, top: T, style = 'short', hat } = o,
      long = style === 'long',
      /* a child: everything on the face sits a little lower, on narrower shoulders */
      e = o.kid ? 2 : 0,
      part = (l, r, q, a = 0.7) => p.part(t => t.soft(l, r, q || {}), INK, a);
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
    part(
      [
        [30, 63 + e, 25 - e * 3, 14],
        [30, 56 + e, 15 - e, 8]
      ],
      T,
      { depth: 8, k: 6 },
      0
    );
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
    part([[30, 45, 5.6 - e * 0.6, 7]], S, { depth: 5, bias: -0.2 });
    for (let i = 0; i < 14; i++) p.set(23 + i, 45 + (i > 3 && i < 10 ? 1 : 0), S[1], 0.5);
    for (const q of [-1, 1]) part([[30 + q * 13.6, 29.5, 3.2, 4.2]], S, { depth: 3, bias: -0.1 });
    part(
      [
        [30, 25, 13.4, 13],
        [30, 32, 11.6, 10.4]
      ],
      S,
      { depth: 9, k: 6 }
    );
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
    for (const q of [-1, 1]) {
      const x = q < 0 ? 22 : 34;
      p.set(x - 1 + (q > 0 ? 5 : 0), 27 + e, S[1], 0.6);
      if (blink || mood === 'happy') {
        p.rect(x, 28 + e, 4, 1, INK);
        if (mood === 'happy') {
          p.set(x, 29 + e, INK);
          p.set(x + 3, 29 + e, INK);
        }
      } else {
        p.rect(x, 25 + e, 4, 5, '#ffffff');
        p.rect(x, 25 + e, 4, 1, INK);
        p.rect(x + 1, 26 + e, 2, 4, INK);
        p.set(x + 1, 26 + e, '#ffffff');
        p.rect(x, 30 + e, 4, 1, S[1], 0.6);
      }
      const by = mood === 'worry' ? 1 : 0;
      p.rect(x - (q < 0 ? 1 : 0), 21 + e / 2 + (q < 0 ? by : 0), 5, e ? 1 : 2, H[1]);
      if (by) p.rect(q < 0 ? 24 : 34, 20, 2, 1, H[1]);
      p.oval(q < 0 ? 20.4 : 39.6, 33.4 + e / 2, 2.8, 1.8, '#f0808a', e ? 0.5 : 0.32);
    }
    p.rect(29, 31 + e, e ? 2 : 3, 2 - e / 2, S[1], 0.55);
    p.set(29, 30 + e, S[4], 0.8);
    if (talk === 1) {
      p.oval(30, 38, 3.2, 2.2, '#5a1c22');
      p.rect(28, 36, 5, 1, '#ffffff');
      p.rect(29, 39, 3, 1, '#d9606a');
    } else if (talk === 2) {
      p.oval(30, 38, 2, 1.6, '#5a1c22');
    } else {
      p.rect(27, 38, 7, 1, S[0]);
      if (mood !== 'worry') {
        p.set(26, 37, S[0]);
        p.set(34, 37, S[0]);
      } else {
        p.set(26, 39, S[0]);
        p.set(34, 39, S[0]);
      }
    }
    /* hair on top */ const hr = { depth: 5.5, k: 3.4, fur: 1.1 };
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
      if (style === 'bun') part([[30, 3.6, 6.4, 5]], H, { depth: 4 }, 0.6);
      if (long) {
        part([[16, 33, 4, 15]], H, hr, 0.5);
        part([[44, 33, 4, 15]], H, hr, 0.5);
      }
    }
    if (hat === 'flat') {
      part(
        [
          [30, 11, 17, 6.6],
          [22, 9, 9, 6]
        ],
        ['#3a3226', '#5c5140', '#7f7159', '#a39474', '#c6b896'],
        { depth: 6, k: 5 },
        0.6
      );
      p.rect(15, 16, 31, 3, '#5c5140');
      p.rect(15, 16, 31, 1, '#a39474');
    }
    if (hat === 'woolly') {
      const R = LD.TOP.red;
      part([[30, 11, 15, 10]], R, { depth: 6 }, 0.6);
      p.rect(15, 15, 31, 6, R[3]);
      for (let x = 15; x < 46; x += 3) p.rect(x, 15, 1, 6, R[2]);
      part([[30, 3, 4.4, 4]], ['#c9c2b4', '#e0dacb', '#f4f0e4', '#ffffff', '#ffffff'], { depth: 3, fur: 2 }, 0.5);
    }
    if (hat === 'post') {
      const R = LD.TOP.red;
      part([[30, 11, 15.4, 8]], R, { depth: 6 }, 0.6);
      p.rect(14, 16, 33, 3, R[1]);
      p.rect(16, 19, 29, 2, INK);
      p.rect(27, 10, 7, 4, '#ffd400');
    }
    if (hat === 'sun') {
      part([[30, 10, 13, 8]], ['#a88d5a', '#c9ad74', '#e6cd93', '#f6e3b0', '#fff4d0'], { depth: 6 }, 0.6);
      part([[30, 16, 25, 4]], ['#a88d5a', '#c9ad74', '#e6cd93', '#f6e3b0', '#fff4d0'], { depth: 4 }, 0.6);
      p.rect(17, 13, 27, 2, '#ee4630');
    }
    if (o.glasses)
      for (const x of [20, 32]) {
        p.rect(x, 24, 8, 1, INK);
        p.rect(x, 31, 8, 1, INK);
        p.rect(x - 1, 25, 1, 6, INK);
        p.rect(x + 8, 25, 1, 6, INK);
        p.rect(x, 25, 8, 6, '#dff3ff', 0.22);
        p.set(x + 1, 26, '#ffffff', 0.9);
        if (x === 20) p.rect(28, 26, 4, 1, INK);
      }
    return p.outline(INK);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
