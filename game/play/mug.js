/* The Lucky Lop: the mug, and what it's telling you. It's one of those that changes colour, and it's got a face, because one look has to be enough.
   There's a small one for the corner and a big one for its own page. Each is a strip of pictures side by side, and ui.css moves the strip along.
   What makes you calm or frazzled is in js/mug.js. The words are in words/screens/mug.js */
(LL => {
  const { Px, INK, UI } = LL,
    M = LL.Main,
    W = LL.World,
    A = LL.Audio,
    P = (LL.Panels = LL.Panels || {}),
    S = globalThis.Sim,
    D = globalThis.LD,
    PIC = LL.P,
    { sin, cos, PI, max, min, round, floor } = Math,
    G = () => W.g;

  /* dark, middle, light, the rim, and the pink of its cheeks */
  const COL = {
      calm: ['#2f6d94', '#4a90bd', '#82c0e0', '#d6eef8', '#f0a5a0'],
      fine: ['#3b7d50', '#5aa96a', '#8fd19a', '#e0f5dc', '#f0b49a'],
      frayed: ['#b3701a', '#e9a02c', '#ffcf66', '#fff2cc', '#f08a5a'],
      frazzled: ['#96261c', '#d8432e', '#ff8a6e', '#ffdccf', '#b3281e']
    },
    TEA = ['#6b3a1c', '#8f5228', '#b9763d'],
    FOAM = ['#c99a62', '#ecd0a2', '#fff1d6'],
    STEAM = '#93a9b6',
    WET = '#6db6de';
  LL.MUGS = Object.keys(COL);

  /* ---------- the small one: 20 across and 19 down, four pictures to a strip ---------- */
  const SW = 20,
    SH = 19;
  const small = (k, f) => {
    const p = new Px(SW, SH),
      [d, m, l, rim, blush] = COL[k],
      wild = k === 'frazzled',
      /* it leans one way and then the other, and at the end it's rattling */
      lean = k === 'frayed' ? [0, 1, 0, -1][f] : 0,
      j = wild ? [0, 1, 0, -1][f] : 0,
      hop = wild && f % 2 ? 1 : 0;
    for (let y = 7; y < 18; y++) {
      const o = j + round((lean * (17 - y)) / 9);
      p.rect(3 + o, y - hop, 11, 1, m);
      p.rect(3 + o, y - hop, 1, 1, l);
      p.rect(4 + o, y - hop, 1, 1, y < 16 ? l : m);
      p.rect(12 + o, y - hop, 2, 1, d);
    }
    p.rect(4 + j, 17 - hop, 9, 1, d);
    /* the handle */
    for (const [x, y] of [
      [14, 9],
      [15, 9],
      [16, 10],
      [16, 11],
      [16, 12],
      [15, 13],
      [14, 14]
    ])
      p.rect(x + j + (lean > 0 && y < 12 ? 1 : 0), y - hop, 1, 1, m);
    const top = j + lean;
    p.rect(3 + top, 6 - hop, 11, 1, rim);
    p.outline(INK);
    /* you can see through the handle */
    for (let y = 10; y < 13; y++) p.d[((y - hop) * SW + 15 + j + (lean > 0 && y < 12 ? 1 : 0)) * 4 + 3] = 0;
    /* what's in it */
    p.rect(4 + top, 6 - hop, 9, 1, TEA[1]);
    if (k === 'calm' || k === 'fine') p.rect(5 + top + (k === 'fine' ? f * 2 : 2), 6, 2, 1, TEA[2]);
    /* its face */
    const X = 4 + j + (lean ? round(lean * 0.5) : 0),
      Y = 10 - hop,
      dot = (x, y, c = INK) => p.set(X + x, Y + y, c);
    if (k === 'calm') {
      for (const x of [0, 5]) (dot(x, 0), dot(x + 1, 1), dot(x + 2, 0));
      for (const [x, y] of [
        [2, 3],
        [3, 4],
        [4, 4],
        [5, 3]
      ])
        dot(x, y);
      dot(0, 3, blush);
      dot(7, 3, blush);
    } else if (k === 'fine') {
      const shut = f === 3;
      for (const x of [1, 6]) (shut || dot(x, 0), dot(x, 1));
      for (const x of [3, 4]) dot(x, 4);
      dot(2, 3);
      dot(5, 3);
    } else if (k === 'frayed') {
      /* brows up in the middle, and a wobbly mouth */
      (dot(0, -1), dot(1, -1), dot(2, -2), dot(5, -2), dot(6, -1), dot(7, -1));
      for (const x of [1, 6]) (dot(x, 0, '#ffffff'), dot(x, 1));
      for (let i = 0; i < 6; i++) dot(1 + i, 4 + ((i + f) % 2));
    } else {
      for (const x of [0, 5]) {
        for (let i = 0; i < 3; i++) for (let n = 0; n < 3; n++) dot(x + i, n - 1, '#ffffff');
        dot(x + 1, 0);
      }
      for (let i = 1; i < 7; i++) (dot(i, 3), dot(i, 5), dot(i, 4, i % 2 ? '#ffffff' : INK));
    }
    /* steam, and what's coming over the side */
    if (k === 'calm')
      [
        [8, 4],
        [9, 3],
        [9, 2],
        [8, 1],
        [7, 0]
      ].forEach(
        ([x, y], i) => (f === 3 && i > 2) || (f === 0 && i > 3) || p.set(x + (f === 2 ? (i % 2 ? 0 : 1) : 0), y, STEAM)
      );
    else if (k === 'fine')
      for (const [x, o] of [
        [6, 0],
        [10, 2]
      ])
        for (let i = 0; i < 3; i++) p.set(x + ((i + f + o) % 4 > 1 ? 1 : 0), 4 - i, STEAM);
    else if (k === 'frayed') {
      const left = f > 1;
      /* it slops out on the side it's leaning to */
      if (lean) {
        const x = left ? 2 : 14;
        (p.rect(x + (left ? -1 : 0), 5, 2, 1, TEA[2]), p.rect(x + (left ? 0 : 1), 6, 1, 4, TEA[1]));
        p.set(x + (left ? 0 : 1), 12, TEA[1]);
      }
      for (let i = 0; i < 3; i++) (p.set(5 + ((i + f) % 2) * 2, 4 - i, STEAM), p.set(10 + ((i + f) % 2), 4 - i, STEAM));
      p.set(1, 7 + f, WET);
      p.set(1, 8 + f, WET);
    } else {
      const b = [
        [4, 4, 2.4],
        [8, 3.4, 2.8],
        [12, 4.2, 2.3]
      ];
      b.forEach(([x, y, r], i) => {
        const u = (i + f) % 2;
        p.oval(x + j + 0.5, y + u - hop + 0.5, r, r - 0.4, FOAM[0]);
        p.oval(x + j + 0.2, y + u - hop + 0.1, r - 0.6, r - 0.9, FOAM[1]);
        p.set(x + j - 1, y + u - hop - 1, FOAM[2]);
      });
      p.set([3, 13, 6, 10][f], [1, 0, 0, 1][f], FOAM[1]);
      /* down the outside */
      p.rect(2 + j, 6 - hop, 1, 4 + (f % 3), FOAM[0]);
      p.rect(14 + j, 6 - hop, 1, 2 + ((f + 1) % 3), FOAM[0]);
      p.set(18, [15, 16, 17, 14][f], TEA[2]);
    }
    return p;
  };

  /* ---------- the big one: 72 across and 70 down, eight pictures to a strip ---------- */
  const BW = 72,
    BH = 70;
  const curl = (p, x, y, h, f, amp, c = STEAM, w = 2) => {
    /* steam goes up, thins out, and wanders about on the way */
    for (let i = 0; i < h; i++) {
      const u = i / h,
        a = 0.95 - u * 0.8;
      p.rect(round(x + sin(u * 5.2 - (f / 8) * PI * 2) * amp * (0.35 + u)), y - i, u > 0.7 ? 1 : w, 1, c, a);
    }
  };
  const big = (k, f) => {
    const p = new Px(BW, BH),
      [d, m, l, rim, blush] = COL[k],
      a = (f / 8) * PI * 2,
      wild = k === 'frazzled',
      lean = k === 'frayed' ? sin(a) * 4.4 : 0,
      jx = wild ? [0, 1, -1, 1, 0, -1, 1, -1][f] : 0,
      jy = wild ? [0, -1, 0, -2, 0, -1, 0, -1][f] : 0,
      X0 = 12,
      X1 = 47,
      T = 25,
      B = 63,
      at = y => round((lean * (B - y)) / (B - T)) + jx;
    /* what it's standing on */
    p.oval(31 + jx * 0.4, 64.5, 22, 3.2, '#d9bd93');
    /* the handle, behind the rest of it */
    const q = new Px(BW, BH);
    q.oval(52 + at(43), 43 + jy, 10.5, 11.5, m);
    q.oval(51 + at(43), 42 + jy, 9, 9.6, l);
    q.oval(51.6 + at(43), 43 + jy, 7.6, 8.8, m);
    for (let y = 0; y < BH; y++)
      for (let x = 0; x < BW; x++)
        if (((x + 0.5 - 51 - at(43)) / 5.6) ** 2 + ((y + 0.5 - 43 - jy) / 6.4) ** 2 <= 1) q.d[(y * BW + x) * 4 + 3] = 0;
    q.outline(INK);
    p.blit(q, 0, 0);
    /* the body, darker down the right, with a shine down the left */
    const b = new Px(BW, BH);
    for (let y = T; y <= B; y++) {
      const o = at(y),
        n = y > B - 5 ? [0, 1, 2, 3, 5][y - B + 4] : 0;
      for (let x = X0 + n; x <= X1 - n; x++) {
        const u = (x - X0) / (X1 - X0);
        b.set(x + o, y + jy, u > 0.86 || y > B - 3 ? d : u > 0.8 && (x + y) % 2 ? d : u < 0.12 ? l : m);
      }
      if (y > T + 6 && y < B - 9) b.rect(X0 + 6 + o, y + jy, 2, 1, l);
    }
    b.rect(X0 + 6 + at(B - 7), B - 7 + jy, 2, 2, l);
    b.outline(INK);
    p.blit(b, 0, 0);
    /* the rim, and what's in it */
    const cx = (X0 + X1 + 1) / 2 + at(T),
      cy = T + jy;
    p.oval(cx, cy, 19.2, 5.6, INK);
    p.oval(cx, cy, 18.2, 4.7, rim);
    p.oval(cx, cy + 0.4, 15.6, 3.5, TEA[0]);
    p.oval(cx, cy + 0.9 + (k === 'frayed' ? sin(a) * 0.7 : 0), 15, 2.9, TEA[1]);
    if (k === 'calm') p.rect(cx - 9, cy, 6, 1, TEA[2]);
    if (k === 'fine') {
      const r = 3 + (f % 4) * 3;
      for (let i = 0; i < 40; i++)
        p.set(cx + cos((i / 40) * PI * 2) * r, cy + 0.9 + sin((i / 40) * PI * 2) * r * 0.18, TEA[2]);
    }
    /* the face */
    const ex = 29 + jx + round(lean * 0.42),
      ey = 41 + jy,
      arc = (x, y, r, from, to, c = INK, w = 2, sq = 1) => {
        for (let i = 0; i <= 26; i++) {
          const z = from + ((to - from) * i) / 26;
          p.rect(round(x + cos(z) * r), round(y + sin(z) * r * sq), w, w, c);
        }
      };
    if (k === 'calm') {
      arc(ex - 9, ey - 1, 4, 0.15 * PI, 0.85 * PI);
      arc(ex + 9, ey - 1, 4, 0.15 * PI, 0.85 * PI);
      arc(ex, ey + 5, 5, 0.15 * PI, 0.85 * PI);
      p.oval(ex - 13, ey + 7, 3, 2, blush, 0.8);
      p.oval(ex + 15, ey + 7, 3, 2, blush, 0.8);
      curl(p, cx - 2, cy - 5, 20, f, 4);
      curl(p, cx + 6, cy - 6, 12, f + 3, 2.4, STEAM, 1);
    } else if (k === 'fine') {
      const shut = f === 6;
      for (const s of [-9, 9]) {
        if (shut) p.rect(ex + s - 2, ey + 1, 5, 2, INK);
        else {
          p.oval(ex + s + 0.5, ey + 0.5, 2.9, 3.9, INK);
          p.rect(ex + s - 1, ey - 2, 2, 2, '#ffffff');
        }
      }
      arc(ex, ey + 5, 4, 0.2 * PI, 0.8 * PI);
      p.oval(ex - 14, ey + 7, 2.6, 1.7, blush, 0.6);
      p.oval(ex + 16, ey + 7, 2.6, 1.7, blush, 0.6);
      curl(p, cx - 7, cy - 5, 13, f, 2.6);
      curl(p, cx + 5, cy - 6, 14, f + 4, 2.6);
    } else if (k === 'frayed') {
      for (const s of [-9, 9]) {
        p.oval(ex + s + 0.5, ey + 1.5, 3.9, 4.6, '#ffffff');
        p.oval(ex + s + 0.5 + round(sin(a) * 1.2), ey + 2.5, 2.2, 2.8, INK);
        p.rect(ex + s + round(sin(a) * 1.2), ey + 1, 1, 1, '#ffffff');
        /* worried eyebrows go up in the middle */
        for (let i = 0; i < 8; i++) p.rect(ex + s - 3 + i, ey - 5 - round((s < 0 ? i : 7 - i) * 0.45), 1, 2, INK);
      }
      for (let i = 0; i < 14; i++) p.rect(ex - 6 + i, ey + 11 + round(sin(i * 0.95 + a) * 1.3), 1, 2, INK);
      curl(p, cx - 8, cy - 5, 15, f * 2, 3);
      curl(p, cx + 2, cy - 6, 18, f * 2 + 3, 3.4);
      curl(p, cx + 9, cy - 5, 12, f * 2 + 5, 2.6);
      /* it's slopping over, on whichever side is lowest */
      const side = lean > 1 ? 1 : lean < -1 ? -1 : 0;
      if (side) {
        const sx = round(cx + side * 17);
        p.oval(sx, cy, 3.6, 2.6, TEA[1]);
        p.rect(sx + side * 2 - 1, cy, 3, 9 + (f % 4) * 3, TEA[1]);
        p.rect(sx + side * 2 - 1, cy + 1, 1, 6 + (f % 4) * 3, TEA[2]);
        p.oval(sx + side * 3, cy + 18 + (f % 4) * 5, 1.6, 2, TEA[1]);
      }
      /* and it's sweating a bit */
      for (const [x, o] of [
        [6, 0],
        [55, 4]
      ]) {
        const y = 22 + ((f + o) % 8) * 3;
        p.oval(x + 0.5, y + 2, 1.7, 2.1, WET);
        p.rect(x, y - 1, 1, 2, WET);
      }
    } else {
      for (const s of [-9, 9]) {
        p.oval(ex + s + 0.5, ey + 0.5, 6, 6.4, INK);
        p.oval(ex + s + 0.5, ey + 0.5, 5, 5.4, '#ffffff');
        p.oval(ex + s + 0.5 + (f % 2 ? 1 : 0), ey + 0.5 + (f % 3 ? 0 : 1), 1.4, 1.5, INK);
      }
      /* teeth */
      p.rect(ex - 8, ey + 9, 18, 7, INK);
      p.rect(ex - 7, ey + 10, 16, 5, '#ffffff');
      p.rect(ex - 7, ey + 12, 16, 1, INK);
      for (let i = 0; i < 3; i++) p.rect(ex - 4 + i * 4, ey + 10, 1, 5, INK);
      /* down the outside */
      for (const [x, n, o] of [
        [X0 - 1, 20, 0],
        [X0 + 8, 9, 3],
        [X1 - 9, 7, 5],
        [X1 - 1, 24, 2]
      ]) {
        const h = n + ((f + o) % 4) * 2;
        p.rect(x + jx, cy, 4, h, FOAM[0]);
        p.oval(x + jx + 2, cy + h, 2.4, 2.4, FOAM[0]);
        p.rect(x + jx + 1, cy, 2, h - 2, FOAM[1]);
      }
      /* and it's all coming up at once */
      const froth = [
        [-15, 0, 5],
        [-8, -4, 6.5],
        [0, -6, 7.5],
        [9, -4, 6.5],
        [16, 0, 5]
      ];
      for (const c of [0, 1, 2])
        froth.forEach(([x, y, r], i) => {
          const u = sin(a * 2 + i * 1.7) * 1.4;
          p.oval(cx + x - c * 0.8, cy + y + u - c * 1.1, r - c * 1.7, r * 0.86 - c * 1.6, [INK, FOAM[1], FOAM[2]][c]);
          if (!c) p.oval(cx + x, cy + y + u, r - 1, r * 0.86 - 1, FOAM[0]);
        });
      for (let i = 0; i < 4; i++) {
        const u = ((f + i * 2) % 8) / 8,
          x = cx + [-12, -3, 7, 14][i];
        p.oval(x + sin(u * 6 + i) * 2, cy - 10 - u * 12, 2.2 - u, 2.2 - u, FOAM[1]);
      }
      /* steam out of both sides, like a kettle that's had enough */
      for (const s of [-1, 1])
        for (let i = 0; i < 3; i++) {
          const u = ((f + i * 3) % 8) / 8;
          p.oval(cx + s * (21 + u * 9), cy - 3 - u * 7, 1.6 + u * 2.6, 1.4 + u * 2.2, STEAM, 0.85 - u * 0.6);
        }
    }
    return p;
  };
  const strip = (f, w, h, n) => k => {
    const p = new Px(w * n, h);
    for (let i = 0; i < n; i++) p.blit(f(k, i), i * w, 0);
    return p;
  };
  for (const k of LL.MUGS) {
    PIC['mug_' + k] = () => strip(small, SW, SH, 4)(k);
    PIC['mugbig_' + k] = () => strip(big, BW, BH, 8)(k);
  }
  /* one of them, as a piece of a page */
  UI.mug = (k, large) =>
    `<span class="mugp ${large ? 'large ' : ''}s-${k}">${UI.pic((large ? 'mugbig_' : 'mug_') + k, large && !UI.short ? 1.5 : 1)}</span>`;

  /* ---------- the small pictures of why: 14 by 14, one for each thing in S.worries ---------- */
  const PAPER = '#fffaf0',
    RED = '#d8432e',
    PINK = '#ff8a6e',
    DEEP = '#8f2418',
    GREY = '#9fb0bb',
    WHY = {
      /* a letter with one of those little pound signs on it */
      bank(p) {
        p.rect(2, 1, 10, 12, PAPER);
        p.rect(2, 1, 10, 2, '#4a90bd');
        for (const [x, y, w] of [
          [6, 4, 3],
          [5, 5, 1],
          [9, 5, 1],
          [5, 6, 1],
          [4, 7, 4],
          [5, 8, 1],
          [5, 9, 1],
          [4, 10, 6]
        ])
          p.rect(x, y, w, 1, RED);
      },
      last(p) {
        for (let y = 0; y < 11; y++) p.rect(7 - (y + 1) / 2, 1 + y, y + 1, 1, y < 9 ? '#ffcf3a' : '#e9a02c');
        p.rect(1, 12, 12, 1, '#c98d1e');
        p.rect(6, 5, 2, 4, INK);
        p.rect(6, 10, 2, 1, INK);
      },
      /* her clipboard */
      county(p) {
        p.rect(2, 2, 10, 11, '#9a6234');
        p.rect(3, 4, 8, 8, PAPER);
        p.rect(5, 1, 4, 3, GREY);
        p.rect(5, 1, 4, 1, '#d5dfe5');
        for (const y of [5, 7, 9]) (p.rect(4, y, 1, 1, y === 7 ? RED : '#5aa96a'), p.rect(6, y, 4, 1, '#a9b4bb'));
      },
      ill(p) {
        for (const x of [3, 7]) (p.rect(x, 1, 2, 6, '#cfc4b8'), p.rect(x + (x > 5 ? 0 : 1), 2, 1, 4, '#e6a9a9'));
        p.oval(6, 9, 4.8, 4, '#ddd3c6');
        p.rect(3, 8, 2, 1, INK);
        p.rect(7, 8, 2, 1, INK);
        p.rect(2, 10, 2, 1, '#a9c97f');
        /* a thermometer */
        p.rect(7, 11, 5, 1, '#ffffff');
        p.rect(6, 11, 3, 1, RED);
        p.rect(12, 10, 1, 1, '#ffffff');
      },
      /* a purse with nothing in it but a moth */
      broke(p) {
        p.oval(6.5, 9, 5.5, 4, '#7a4a8c');
        p.oval(6.5, 8.4, 5, 3.2, '#9a68ac');
        p.rect(2, 5, 9, 2, '#e9c04a');
        p.rect(3, 6, 7, 1, INK);
        p.rect(6, 4, 1, 1, '#ffe27a');
        p.rect(10, 1, 1, 2, '#d5dfe5');
        p.rect(12, 1, 1, 2, '#d5dfe5');
        p.rect(11, 2, 1, 2, GREY);
      },
      red(p) {
        p.rect(1, 3, 12, 9, RED);
        for (let i = 0; i < 5; i++) (p.rect(1 + i, 3 + i, 1, 1, DEEP), p.rect(12 - i, 3 + i, 1, 1, DEEP));
        p.rect(6, 7, 2, 1, DEEP);
        p.rect(1, 11, 12, 1, DEEP);
        p.rect(3, 3, 8, 1, PINK);
      },
      /* Borrowed Time */
      loan(p) {
        p.rect(2, 1, 10, 2, '#9a6234');
        p.rect(2, 11, 10, 2, '#9a6234');
        for (let y = 3; y < 11; y++) {
          const w = [8, 8, 6, 2, 2, 6, 8, 8][y - 3];
          p.rect(7 - w / 2, y, w, 1, '#d6eef8');
        }
        p.rect(4, 4, 6, 1, '#ffcf3a');
        p.rect(5, 5, 4, 1, '#ffcf3a');
        p.rect(6, 6, 2, 3, '#e9a02c');
        p.rect(4, 9, 6, 2, '#ffcf3a');
      },
      /* two of them, not getting on */
      pair(p) {
        const h = [
          [1, 3, 4],
          [1, 4, 5],
          [1, 5, 4],
          [2, 6, 4],
          [3, 7, 3],
          [4, 8, 3],
          [5, 9, 1]
        ];
        for (const [x, y, w] of h) p.rect(x, y, w, 1, RED);
        for (const [x, y, w] of h) p.rect(14 - x - w + (y % 2 ? 0 : 0), y + 1, w, 1, RED);
        p.rect(2, 4, 1, 2, PINK);
        p.rect(9, 5, 2, 1, PINK);
        for (const [x, y] of [
          [6, 3],
          [7, 4],
          [6, 5],
          [7, 6],
          [6, 7],
          [7, 8],
          [6, 9]
        ])
          p.d[(y * 14 + x) * 4 + 3] = 0;
      },
      /* everything you haven't ticked */
      jobs(p) {
        p.rect(2, 1, 10, 12, PAPER);
        p.rect(2, 12, 10, 1, '#e0d3b8');
        for (const y of [2, 5, 8]) {
          p.rect(3, y, 3, 3, INK);
          p.rect(4, y + 1, 1, 1, PAPER);
          p.rect(7, y + 1, 4, 1, '#a9b4bb');
        }
      },
      /* an empty bowl */
      food(p) {
        p.oval(7, 6, 6, 3, '#2f6d94');
        p.oval(7, 6, 5, 2.1, '#1d4460');
        p.rect(1, 6, 12, 2, '#4a90bd');
        p.rect(2, 8, 10, 2, '#4a90bd');
        p.rect(3, 10, 8, 1, '#2f6d94');
        p.oval(7, 5.6, 4.6, 1.7, '#1d4460');
        p.rect(2, 8, 2, 1, '#82c0e0');
        p.rect(6, 6, 1, 1, '#b5842f');
        p.rect(8, 5, 1, 1, '#d5a946');
      },
      /* the phone, ringing and ringing */
      missed(p) {
        p.rect(2, 3, 10, 2, RED);
        p.rect(1, 4, 3, 3, RED);
        p.rect(10, 4, 3, 3, RED);
        p.rect(3, 3, 8, 1, PINK);
        p.rect(4, 7, 6, 1, '#a9342a');
        p.rect(3, 8, 8, 5, RED);
        p.rect(3, 12, 8, 1, DEEP);
        p.oval(7, 10, 2, 2, PAPER);
        p.rect(6, 9, 2, 2, INK);
      },
      /* a carrier, coming back through the gate */
      back(p) {
        p.rect(5, 1, 4, 1, '#5a6b76');
        p.rect(4, 2, 1, 2, '#5a6b76');
        p.rect(9, 2, 1, 2, '#5a6b76');
        p.rect(1, 4, 12, 9, '#4a90bd');
        p.rect(1, 4, 12, 1, '#82c0e0');
        p.rect(1, 12, 12, 1, '#2f6d94');
        p.rect(3, 6, 8, 5, '#1d3345');
        for (const x of [4, 6, 8, 10]) p.rect(x, 6, 1, 5, '#d5dfe5');
      },
      /* a box with its lid off */
      took(p) {
        p.rect(2, 6, 10, 7, RED);
        p.rect(2, 12, 10, 1, DEEP);
        p.rect(3, 6, 8, 2, '#3a1712');
        p.rect(4, 9, 6, 2, PAPER);
        for (let i = 0; i < 4; i++) p.rect(1 + i * 3, 4 - i, 3, 2, i % 2 ? '#a9342a' : RED);
      },
      left(p) {
        for (let i = 0; i < 6; i++) p.rect(11 - i, 1 + i, 2, 1, '#c08a4e');
        p.rect(4, 6, 3, 2, DEEP);
        for (let i = 0; i < 5; i++)
          p.rect(1 + (i > 3 ? 1 : 0), 8 + i, 6 - (i > 3 ? 1 : 0), 1, i % 2 ? '#d5a946' : '#f0cf73');
        for (const x of [2, 4, 6]) p.rect(x, 9, 1, 4, '#b5842f');
      }
    },
    Z = (p, x, y, n, c) => {
      p.rect(x, y, n, 1, c);
      for (let i = 1; i < n - 1; i++) p.rect(x + n - 1 - i, y + i, 1, 1, c);
      p.rect(x, y + n - 1, n, 1, c);
    };
  WHY.ills = p => {
    WHY.ill(p);
    p.rect(10, 1, 3, 3, RED);
    p.rect(11, 0, 1, 5, RED);
    p.rect(9, 2, 5, 1, RED);
  };
  /* a pillow, and how much you'd like it */
  for (const n of [1, 2, 3])
    WHY['tired' + n] = p => {
      p.rect(1, 8, 11, 5, '#d6eef8');
      p.rect(2, 7, 9, 1, '#ffffff');
      p.rect(2, 8, 9, 2, '#ffffff');
      p.rect(1, 12, 11, 1, '#a9cfe2');
      p.oval(6, 9, 2.6, 1.2, '#c3e0ee');
      if (n > 1) p.rect(3, 6, 1, 1, '#ffffff');
      Z(p, 8, 1, n > 1 ? 5 : 4, '#5b5bb0');
      if (n > 1) Z(p, 3, 3, 3, '#7d7dcb');
      if (n > 2) p.rect(1, 1, 2, 1, '#7d7dcb');
    };
  for (const k in WHY)
    PIC['why_' + k] = () => {
      const p = new Px(14, 14);
      WHY[k](p);
      return p.outline(INK);
    };
  /* how much something's weighing on you: one to three drops of tea, over the side */
  const drop = on => () => {
    const p = new Px(8, 10),
      [a, b, c] = on ? TEA : ['#e6d6b8', '#eee0c6', '#f7ecd6'];
    /* thin at the top and fat at the bottom, or it looks like an acorn */
    p.rect(4, 1, 1, 2, b);
    p.rect(3, 3, 2, 1, b);
    p.rect(2, 4, 4, 1, b);
    p.rect(1, 5, 6, 3, b);
    p.rect(2, 8, 4, 1, a);
    p.rect(5, 5, 2, 3, a);
    p.rect(2, 5, 1, 2, c);
    return p.outline(on ? INK : '#c9b48c');
  };
  PIC.drop1 = drop(1);
  PIC.drop0 = drop(0);

  /* ---------- in the corner: how you are, and up to three pictures of why ---------- */
  /* nearly out of something has the same picture as having none */
  const pics = k => (k === 'foodlow' ? 'food' : k);
  LL.whys = g => {
    const n = S.worn(g),
      l = S.worries(g);
    /* being tired is as good a reason as any */
    if (n) l.push({ k: 'tired' + n, w: [0, 4, 9, 15][n], go: '' });
    return l.sort((a, b) => b.w - a.w);
  };
  UI.how = g => {
    const k = S.mugOf(g);
    return `<span class="howy" role="img" aria-label="${WORDS.mug.howYouAre}: ${WORDS.mug.is[k]}">${UI.mug(k)}${LL.whys(
      g
    )
      .slice(0, 3)
      .map(w => UI.pic('why_' + pics(w.k)))
      .join('')}</span>`;
  };

  /* ---------- the page you get when you tap it ---------- */
  const NAME = { loan: n => UI.gbp(n) };
  const line = w => {
    const t = WORDS.mug.why[w.k];
    return typeof t === 'function' ? t(NAME[w.k] ? NAME[w.k](w.n) : w.n) : t;
  };
  P.you = () => {
    const g = G(),
      k = S.mugOf(g),
      l = LL.whys(g),
      near = !!W.scene && ['yard', 'office'].includes(W.scene.id) && !M.task,
      /* there's no walking to a job that isn't there */
      can = w => near && w.go && (w.go !== 'pen' || S.left(g) > 0),
      good = [
        !g.tea && ['kettle', WORDS.mug.tea, 'sell_teapot'],
        g.rested !== g.day && ['bench', WORDS.mug.sit, 'mug'],
        g.ivy.sat !== g.day && !W.ivyAway && ['her', WORDS.main.sitWithIvy, 'paw']
      ].filter(Boolean),
      eased = g.nights.ease === g.day && l.some(w => !w.k.startsWith('tired')),
      soup = g.nights.log.some(x => x[0] === g.day - 1 && x[1] === 'soup');
    LL.Hints.did('sip');
    UI.open({
      title: WORDS.mug.howYouAre,
      help: 'cup',
      icon: 'mug',
      w: 46,
      cls: 'how',
      html: `<div class="cols"><div class="fix me s-${k}">${UI.mug(k, 1)}<h3>${WORDS.mug.is[k]}</h3><p>${
        k === 'calm' && g.wise.on === g.day ? WORDS.mug.calmUsed : WORDS.mug.like[k]
      }</p></div><div class="gap"><h3>${WORDS.mug.onYourMind}</h3>${
        l.length
          ? l
              .map((w, i) => {
                const n = S.drops(w);
                return `<div class="line2 whyrow">${UI.pic('why_' + pics(w.k), UI.short ? 1 : 1.5)}<span class="grow">${line(w)}</span><span class="drops" role="img" aria-label="${n} / 3">${[1, 2, 3].map(q => UI.pic('drop' + (q <= n ? 1 : 0))).join('')}</span>${can(w) ? P.h.btn('go', WORDS.mug.takeMe, '', 'soft', `data-v="${i}"`) : ''}</div>`;
              })
              .join('') +
            (eased ? `<p class="good-t">${soup ? WORDS.mug.halfAsBadSoup : WORDS.mug.halfAsBad}</p>` : '') +
            (l.some(can) ? `<p class="soft-t">${WORDS.mug.helps}</p>` : '')
          : `<p>${WORDS.mug.nothing}</p>`
      }<hr><h3>${WORDS.mug.doYouGood}</h3>${
        good.length && near
          ? `<div class="row wrap">${good.map(([w, t, i]) => P.h.btn('to', `${UI.pic(i, UI.fit1(i, 14))}<span>${t}</span>`, '', '', `data-v="${w}"`)).join('')}</div>`
          : `<p>${good.length ? WORDS.mug.whenBack : WORDS.mug.haveHad}</p>`
      }${g.known ? `<hr><p class="soft-t">${WORDS.talk.people(D.KNOWN[g.known].n)}</p>` : ''}</div></div>`,
      on: {
        go: (v, b, h) => {
          UI.closeAll();
          M.goTo({ w: l[+v].go });
        },
        to: v => {
          UI.closeAll();
          M.goTo({ w: v });
        }
      }
    });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
