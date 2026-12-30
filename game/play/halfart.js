/* The Lucky Lop: pictures for the treasure map. The map itself, the hatch and what's under it, and everything that gets dug up.
   Pictures only. When you see them is in half.js and digup.js, and the words on them are in words/half.js */
(LL => {
  const { Px, INK, WOOD, rnd, thing } = LL,
    { round, floor, min, max, sin, cos, abs, hypot, PI } = Math,
    D = globalThis.LD,
    H = D.HALF,
    Q = (LL.halfArt = {});

  /* ---------- crayons ---------- */
  const WAX = (Q.WAX = {
    red: '#d9402f',
    blue: '#2f6fc4',
    green: '#3f9142',
    lime: '#8ccb5d',
    brown: '#8a5228',
    tan: '#c79a5b',
    orange: '#e8812a',
    black: '#3b3440',
    yellow: '#f0b51e',
    grey: '#8d8a96',
    pink: '#e58ab0'
  });
  let grain = 0;
  /* a line in crayon: a bit wobbly, and it misses the bumps in the paper. l: x, y, x, y and so on */
  const wax = (p, l, c, th = 2) => {
      for (let i = 2; i < l.length; i += 2) {
        const [a, b, d, e] = l.slice(i - 2, i + 2),
          n = max(1, round(hypot(d - a, e - b) * 1.6));
        for (let j = 0; j <= n; j++) {
          const u = j / n,
            q = ++grain,
            x = a + (d - a) * u + sin(q * 0.21) * 0.6,
            y = b + (e - b) * u + cos(q * 0.17) * 0.6;
          for (let k = 0; k < th * th; k++)
            if (rnd(q, k, 61) > 0.16) p.set(round(x + (k % th)), round(y + floor(k / th)), c, 0.9);
        }
      }
    },
    /* filled in, the way you do it when you're seven */
    scrub = (p, x, y, w, h, c, gap = 3) => {
      for (let i = 0; i < w + h; i += gap) {
        const a = max(0, i - h),
          b = min(w, i);
        wax(p, [x + a, y + min(h, i), x + b, y + max(0, i - w)], c, 1);
      }
    },
    ring = (p, x, y, a, b, c, th, from = 0, n = 15) => {
      const l = [];
      for (let i = 0; i < n; i++) l.push(x + cos(from + (i / 14) * PI * 2) * a, y + sin(from + (i / 14) * PI * 2) * b);
      wax(p, l, c, th);
    },
    wide = (s, f = 1) => [...s].reduce((n, c) => n + (c === ' ' ? 4 : LL.width(c) + 1) * f, 0),
    /* the words, in capitals that don't quite stay on the line. f: how big */
    says = (p, s, x, y, c, f = 1) => {
      let X = x;
      [...s].forEach((ch, i) => {
        const w = LL.width(ch);
        if (ch !== ' ') {
          const q = new Px(w + 4, 16);
          LL.text(q, ch, 1, 1, c);
          const dy = round((rnd(i, s.length, 62) - 0.5) * 2.6);
          for (let j = 0; j < q.h; j++)
            for (let k = 0; k < q.w; k++) if (q.on(k, j)) p.rect(round(X + k * f), round(y + dy + j * f), f, f, c);
        }
        X += (ch === ' ' ? 4 : w + 1) * f;
      });
      return X - x;
    };
  Q.says = says;
  Q.wide = wide;
  const paper = (Q.paper = (w, h, c = '#f3e8cc') => {
    const p = new Px(w, h);
    p.rect(0, 0, w, h, c);
    for (let i = 0; i < w * h * 0.03; i++) p.set(rnd(i, 1, 64) * w, rnd(i, 2, 64) * h, i % 2 ? '#e2d3ad' : '#fbf4e0');
    return p;
  });

  /* ---------- the map, in crayon, on the back of some old wallpaper ----------
     Your gate's at the bottom, and it's a long way up to the grumpy man. He's all on Keith's side of it */
  const MW = (Q.MW = 300),
    MH = (Q.MH = 238),
    tear = (Q.tear = y => round(MW / 2 - 6 + sin(y * 0.13) * 5 + (rnd(y, 3, 63) - 0.5) * 3 + sin(y * 0.041) * 4)),
    /* the three places to dig, left to right */
    X = (Q.X = [
      [190, 100],
      [222, 112],
      [255, 97]
    ]);
  const drawing = () => {
    const p = paper(MW, MH),
      m = H.map;
    grain = 0;
    /* there's a pattern on the other side, and it shows through a bit */
    for (let j = 0; j < 9; j++)
      for (let i = 0; i < 11; i++) {
        const x = 14 + i * 28 + (j % 2) * 14,
          y = 12 + j * 27;
        for (const [a, b] of [
          [-3, 0],
          [3, 0],
          [0, -3],
          [0, 3]
        ])
          p.oval(x + a, y + b, 1.8, 1.8, '#e6cfa6', 0.55);
      }
    /* a mug's been stood on it */
    for (let i = 0; i < 74; i++) p.set(round(62 + cos(i / 11.8) * 15), round(204 + sin(i / 11.8) * 14), '#c9a56a', 0.5);
    for (const x of [75, 226]) p.rect(x, 0, 1, MH, '#d9c89c', 0.7);
    for (const y of [79, 158]) p.rect(0, y, MW, 1, '#d9c89c', 0.7);
    says(p, m.title[0], 146 - wide(m.title[0], 2), 5, WAX.red, 2);
    says(p, m.title[1], 153, 5, WAX.red, 2);

    /* the sun's always out */
    ring(p, 22, 40, 10, 9, WAX.yellow);
    scrub(p, 15, 33, 14, 13, '#ffd95e');
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * PI * 2 + 0.2;
      wax(p, [22 + cos(a) * 14, 40 + sin(a) * 13, 22 + cos(a) * 19, 40 + sin(a) * 17], WAX.yellow, 1);
    }
    p.rect(18, 37, 2, 2, WAX.black);
    p.rect(25, 37, 2, 2, WAX.black);
    wax(p, [18, 42, 21, 45, 27, 41], WAX.black, 1);

    /* the hedge round his field */
    const hedge = l => {
      for (let i = 2; i < l.length; i += 2) {
        const [a, b, c, d] = l.slice(i - 2, i + 2),
          n = round(hypot(c - a, d - b) / 9);
        for (let k = 0; k < n; k++)
          ring(
            p,
            a + ((c - a) * (k + 0.5)) / n,
            b + ((d - b) * (k + 0.5)) / n,
            5,
            4,
            k % 3 ? WAX.green : WAX.lime,
            k % 3 ? 2 : 1,
            k,
            14
          );
      }
    };
    hedge([48, 32, 132, 30]);
    hedge([166, 30, 290, 33]);
    hedge([290, 38, 292, 122]);
    hedge([8, 62, 8, 124]);
    hedge([10, 126, 134, 129]);
    hedge([168, 129, 290, 126]);

    /* the gate at the top. There's no getting through that one */
    for (const y of [26, 31, 36]) wax(p, [137, y, 163, y + 1], WAX.brown, 1);
    wax(p, [136, 22, 136, 42], WAX.brown);
    wax(p, [163, 22, 163, 42], WAX.brown);
    wax(p, [138, 38, 162, 25], WAX.brown, 1);
    p.rect(156, 33, 6, 5, WAX.yellow);
    wax(p, [157, 32, 158, 29, 160, 29, 161, 32], WAX.grey, 1);
    says(p, m.locked, 168, 38, WAX.red);

    /* the path: straight up his field, and all over the place before that */
    const way = [
      150, 44, 150, 84, 149, 126, 134, 142, 116, 152, 122, 164, 150, 170, 174, 178, 170, 190, 152, 196, 150, 208
    ];
    for (const q of [-4, 4])
      wax(
        p,
        way.map((v, i) => (i % 2 ? v : v + q)),
        WAX.tan
      );
    for (let i = 2; i < way.length; i += 2)
      for (let k = 0; k < 5; k++) {
        const u = (k + 0.5) / 5;
        p.rect(way[i - 2] + (way[i] - way[i - 2]) * u, way[i - 1] + (way[i + 1] - way[i - 1]) * u, 2, 1, WAX.red);
      }

    /* his house, with the smoke coming out, and him */
    scrub(p, 246, 58, 34, 20, '#d98b4a');
    wax(p, [244, 57, 282, 57, 282, 79, 244, 79, 244, 57], WAX.brown);
    wax(p, [240, 57, 263, 42, 286, 57], WAX.red);
    wax(p, [252, 79, 252, 65, 260, 65, 260, 79], WAX.blue, 1);
    wax(p, [267, 62, 276, 62, 276, 70, 267, 70, 267, 62, 271, 62, 271, 70], WAX.blue, 1);
    wax(p, [274, 47, 277, 43, 273, 40, 278, 37], WAX.grey, 1);
    /* he's got a lot of eyebrow */
    ring(p, 230, 58, 5, 5, WAX.orange, 1);
    scrub(p, 226, 60, 8, 5, WAX.orange, 2);
    wax(p, [226, 54, 229, 56], WAX.black, 1);
    wax(p, [234, 54, 231, 56], WAX.black, 1);
    p.set(228, 58, WAX.black);
    p.set(232, 58, WAX.black);
    wax(p, [228, 62, 230, 61, 232, 62], WAX.black, 1);
    wax(p, [230, 64, 230, 74, 226, 82], WAX.blue);
    wax(p, [230, 74, 235, 82], WAX.blue);
    wax(p, [222, 62, 230, 68, 239, 61], WAX.red, 1);
    says(p, m.grumpy[0], 173, 50, WAX.black);
    says(p, m.grumpy[1], 173, 60, WAX.black);
    /* the tractor */
    wax(p, [182, 78, 182, 71, 189, 71, 191, 75, 201, 75, 201, 83, 180, 83], WAX.red);
    scrub(p, 183, 76, 17, 6, '#f08a7a');
    ring(p, 184, 84, 6, 6, WAX.black);
    ring(p, 199, 86, 3.6, 3.6, WAX.black);
    wax(p, [197, 74, 197, 69], WAX.grey, 1);
    says(p, m.tractor, 206, 84, WAX.red);
    /* what he grows, and where to dig */
    wax(p, [174, 94, 284, 93, 285, 124, 173, 124, 174, 94], WAX.brown);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 11; i++) {
        const x = 180 + i * 9.6,
          y = 101 + j * 9;
        if (X.some(([a, b]) => abs(a + 6 - x) < 9 && abs(b + 6 - y) < 9)) continue;
        if (j === 1) wax(p, [x, y, x + 1, y + 4], WAX.orange);
        wax(p, [x - 2, y - 3, x, y, x + 3, y - 4], WAX.green, 1);
        if (j !== 1) ring(p, x, y, 3, 2.4, WAX.green, 1);
      }
    for (const [a, b] of X) {
      wax(p, [a, b, a + 11, b + 11], WAX.red, 3);
      wax(p, [a + 11, b, a, b + 11], WAX.red, 3);
    }
    says(p, m.veg, 246, 83, WAX.green);

    /* the pond, and who's in charge of it */
    ring(p, 52, 100, 31, 14, WAX.blue);
    for (const y of [94, 100, 106]) wax(p, [32, y, 38, y - 2, 44, y, 50, y - 2, 56, y, 62, y - 2, 70, y], '#6fa8e8', 1);
    wax(p, [84, 76, 92, 71, 104, 72, 108, 66, 107, 58, 112, 56], WAX.grey);
    wax(p, [84, 76, 90, 84, 104, 83, 110, 74, 113, 63, 112, 56], WAX.grey);
    wax(p, [94, 84, 94, 91, 98, 91], WAX.orange, 1);
    wax(p, [102, 84, 102, 91, 106, 91], WAX.orange, 1);
    wax(p, [112, 57, 122, 55], WAX.orange);
    wax(p, [112, 61, 121, 64], WAX.orange);
    for (const x of [114, 117, 120]) p.rect(x, 59, 1, 2, WAX.black);
    p.rect(109, 58, 2, 2, WAX.red);
    says(p, m.goose, 100, 97, WAX.red);
    wax(p, [102, 107, 128, 107], WAX.red, 1);

    /* the trees, and they're all pleased to see you */
    const tree = (x, y, k) => {
      wax(p, [x - 2, y + 9, x - 2, y + 19], WAX.brown);
      wax(p, [x + 3, y + 9, x + 3, y + 19], WAX.brown);
      scrub(p, x - 10, y - 7, 20, 14, WAX.lime);
      ring(p, x, y, 14, 11, WAX.green, 2, k);
      p.rect(x - 5, y - 3, 2, 2, WAX.black);
      p.rect(x + 4, y - 3, 2, 2, WAX.black);
      wax(p, k % 2 ? [x - 4, y + 2, x, y + 6, x + 5, y + 2] : [x - 4, y + 3, x + 5, y + 3], WAX.black, 1);
    };
    tree(24, 150, 1);
    tree(204, 146, 1);
    tree(246, 150, 2);
    tree(280, 146, 3);
    says(p, m.path[0], 46, 141, WAX.brown);
    says(p, m.path[1], 46, 151, WAX.brown);
    /* the stream, and a bridge that's mostly there */
    wax(
      p,
      [
        6, 180, 24, 176, 44, 181, 66, 176, 88, 181, 110, 176, 134, 179, 160, 174, 186, 180, 210, 176, 236, 181, 262,
        176, 294, 181
      ],
      WAX.blue
    );
    wax(
      p,
      [
        8, 186, 30, 183, 52, 187, 78, 183, 104, 187, 130, 184, 158, 187, 190, 185, 214, 183, 240, 187, 268, 183, 292,
        187
      ],
      '#6fa8e8',
      1
    );
    for (let i = 0; i < 5; i++) wax(p, [163, 173 + i * 4, 183, 174 + i * 4], WAX.brown);

    /* Gerald, who only ever bit the coalman */
    const G = 41;
    ring(p, G + 232, 205, 11, 7, WAX.grey);
    ring(p, G + 219, 199, 5.4, 5, WAX.grey);
    wax(p, [G + 217, 195, G + 213, 185, G + 217, 185, G + 219, 194], WAX.grey, 1);
    wax(p, [G + 221, 194, G + 222, 184, G + 226, 186, G + 223, 195], WAX.grey, 1);
    p.rect(G + 217, 198, 2, 2, WAX.black);
    p.rect(G + 213, 200, 2, 1, WAX.pink);
    wax(p, [G + 215, 203, G + 220, 203], WAX.black, 1);
    p.oval(G + 244, 203, 2.6, 2.4, '#ffffff');
    ring(p, G + 244, 203, 2.6, 2.4, WAX.grey, 1);

    /* our wall, and the gate in it */
    for (let i = 0; i < 13; i++) {
      const x = 1 + i * 23;
      if (abs(x + 10 - 150) > 22) wax(p, [x, 213, x + 21, 213, x + 21, 220, x, 220, x, 213], WAX.brown, 1);
    }
    wax(p, [138, 222, 138, 208, 150, 201, 162, 208, 162, 222], WAX.blue);
    wax(p, [146, 222, 146, 204], WAX.blue, 1);
    wax(p, [154, 222, 154, 204], WAX.blue, 1);
    says(p, m.gate, 172, 199, WAX.blue);
    says(p, m.by[0], 137 - wide(m.by[0]), 226, WAX.blue);
    says(p, m.by[1], 143, 226, WAX.blue);
    says(p, m.look[0], 8, 192, WAX.black);
    says(p, m.look[1], 8, 202, WAX.black);
    return p;
  };
  Q.drawing = drawing;
  /* one side of it. The edge is white where it tore, and the other corners have gone soft */
  Q.side = r => {
    const q = drawing(),
      off = (x, y) => (q.d[(y * MW + x) * 4 + 3] = 0);
    for (let y = 0; y < MH; y++) {
      const t = tear(y);
      for (let x = 0; x < MW; x++)
        if (r ? x < t : x >= t) off(x, y);
        else if (r ? x < t + 2 : x >= t - 1 - (rnd(y, 7, 63) > 0.6)) q.set(x, y, '#fffdf4');
    }
    const X = r ? MW - 1 : 0;
    for (const Y of [0, MH - 1])
      for (let j = 0; j < 7; j++) for (let i = 0; i < 7 - j - (j ? 1 : 0); i++) off(abs(X - i), abs(Y - j));
    return q;
  };
  /* both, for the scrapbook and the handbook, with the tape on */
  Q.map = () => {
    const p = drawing();
    for (let y = 0; y < MH; y++) p.rect(tear(y) - 1, y, 2, 1, '#fffdf4');
    Q.TAPE.forEach((y, k) => {
      const t = Q.strip(k),
        X = tear(y + 5) - (t.w >> 1);
      for (let j = 0; j < t.h; j++)
        for (let i = 0; i < t.w; i++) if (t.on(i, j)) p.set(X + i, y + j, hexOf(t, i, j), 0.6);
    });
    return p;
  };
  /* the same thing drawn small, for the handbook, where there's no room for all her spelling */
  Q.little = () => {
    const p = paper(75, 60);
    grain = 0;
    p.rect(37, 0, 1, 60, '#d9c89c', 0.6);
    p.rect(0, 40, 75, 1, '#d9c89c', 0.6);
    for (let i = 0; i < 9; i++) wax(p, [16 + i * 5, 3 + (i % 2) * 4, 21 + i * 5, 7 - (i % 2) * 4], WAX.red, 1);
    ring(p, 7, 9, 4, 4, WAX.yellow, 1);
    p.oval(7.5, 9.5, 3, 3, '#ffd95e', 0.7);
    for (let i = 0; i < 9; i++) ring(p, 8 + i * 7.4, 14 + (i % 2), 3, 2, i % 3 ? WAX.green : WAX.lime, 1);
    for (let i = 0; i < 4; i++)
      for (const x of [4, 71]) ring(p, x, 20 + i * 5, 2, 2.6, i % 2 ? WAX.green : WAX.lime, 1);
    /* the pond, and the goose */
    p.oval(16, 27, 8, 4, '#a9c8ef', 0.8);
    ring(p, 16, 27, 8.6, 4.6, WAX.blue, 1);
    p.oval(26, 21.4, 3.4, 1.9, WAX.grey);
    p.oval(26, 21.2, 2.2, 1, '#f3e8cc');
    p.line(29, 20, 30, 17, WAX.grey);
    p.rect(29, 16, 2, 2, WAX.grey);
    p.rect(31, 17, 2, 1, WAX.orange);
    p.rect(25, 23, 1, 2, WAX.orange);
    p.rect(27, 23, 1, 2, WAX.orange);
    /* the path */
    const way = [37, 17, 37, 31, 31, 37, 33, 42, 42, 46, 37, 51, 37, 54];
    for (let i = 2; i < way.length; i += 2) {
      const [a, b, c, d] = way.slice(i - 2, i + 2);
      for (const q of [-1, 2]) p.line(a + q, b, c + q, d, WAX.tan);
    }
    /* his house, and what's under his vegetables */
    p.rect(55, 21, 10, 6, '#e3a36c');
    wax(p, [54, 21, 65, 21, 65, 27, 54, 27, 54, 21], WAX.brown, 1);
    wax(p, [52, 21, 59, 16, 67, 21], WAX.red, 1);
    p.rect(44, 30, 25, 9, '#cfe3a8');
    wax(p, [43, 29, 69, 29, 69, 39, 43, 39, 43, 29], WAX.brown, 1);
    for (const x of [46, 54, 62]) {
      p.line(x, 32, x + 4, 36, WAX.red);
      p.line(x + 4, 32, x, 36, WAX.red);
      p.line(x + 1, 32, x + 4, 35, WAX.red);
    }
    wax(p, [3, 46, 12, 44, 22, 47, 33, 44, 44, 47, 55, 44, 64, 47, 72, 45], WAX.blue, 1);
    for (const x of [10, 60, 69]) {
      p.oval(x + 0.5, 39.5 + (x > 9 && x < 11 ? 0 : 13), 3.4, 3, '#a9d480');
      ring(p, x, 39 + (x > 9 && x < 11 ? 0 : 13), 4, 3.4, WAX.green, 1);
    }
    wax(p, [34, 59, 34, 54, 40, 54, 40, 59], WAX.blue, 1);
    /* where it tore, and a bit of tape */
    for (let y = 0; y < 60; y++) p.set(round(36 + sin(y * 0.4) * 1.4), y, '#fffdf4');
    for (const y of [9, 47]) p.rect(31, y, 12, 4, '#f0d48c', 0.55);
    return p;
  };
  Q.TAPE = [28, 112, 196];
  /* a bit of sticky tape, bitten off at both ends. You can see through it, so it's put on at 0.6 */
  Q.strip = k => {
    const p = new Px(40, 12);
    for (let y = 0; y < 12; y++) {
      const a = [2, 1, 0, 1, 2, 1, 0, 1, 2, 1, 0, 1][(y + k * 3) % 12],
        b = [0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1][(y + k * 5) % 12];
      p.rect(
        a,
        y,
        40 - a - b,
        1,
        y === 0 ? '#fff9df' : y === 11 ? '#b8924a' : y < 3 ? '#fbe7ab' : y > 8 ? '#e3c076' : '#f0d48c'
      );
    }
    /* the shine on it, and a crease */
    for (let j = 1; j < 11; j++) {
      p.rect(9 + k * 7 - (j >> 1), j, 3, 1, '#fffdf0');
      p.set(26 - k * 6 + (j >> 2), j, '#c9a55c');
    }
    return p;
  };
  Q.tick = () => {
    const p = new Px(20, 16);
    for (let i = 0; i < 5; i++) p.rect(2 + i, 8 + i, 3, 3, '#1f7a3c');
    for (let i = 0; i < 10; i++) p.rect(6 + i, 12 - i, 3, 3, '#1f7a3c');
    return p;
  };

  /* ---------- wood, close up ----------
     Boards laid side by side, each its own bit of tree, with knots the grain goes round. rh: how deep a board is */
  const FLOOR = ['#4a3127', '#6d4a36', '#875f45', '#9c7152', '#b38765'];
  const mix = (a, b, k) =>
      '#' +
      [1, 3, 5]
        .map(i => {
          const [u, v] = [a, b].map(c => parseInt(c.substr(i, 2), 16));
          return round(u + (v - u) * k)
            .toString(16)
            .padStart(2, '0');
        })
        .join(''),
    grain1 = (p, x, y, w, h, R, n) => {
      const knots = [];
      for (let i = 0; i < w / 210; i++)
        if (rnd(i, n, 21) > 0.35)
          knots.push([x + rnd(i, n, 22) * w, y + h * (0.3 + rnd(i, n, 23) * 0.4), 3 + rnd(i, n, 24) * 2.4]);
      /* some of them have gone darker than others */
      const tone = rnd(n, 5, 25);
      if (tone > 0.66 || tone < 0.33) R = R.map(c => mix(c, tone > 0.5 ? '#d8ab7e' : '#3b2622', 0.14));
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
          const X = x + i,
            Y = y + j;
          let g = j + 1.6 * sin(X * 0.017 + n * 2.3) + 0.8 * sin(X * 0.051 + n),
            d = 9;
          for (const [a, b, r] of knots) {
            const u = (X - a) / (r * 4.6),
              v = (Y - b) / r;
            g += (v > 0 ? -1 : 1) * r * 1.5 * Math.exp(-u * u) * Math.exp(-v * v * 0.22) * min(1, abs(v) * 1.6);
            d = min(d, hypot((X - a) / 1.7, Y - b) / r);
          }
          const band = floor(g / 1.7),
            q = rnd(band, n, 26),
            f = rnd(X >> 4, band, 27 + n);
          let c = 2;
          if (q > 0.74) c += f > 0.35 ? 1 : 0;
          else if (q < 0.3) c -= f > 0.3 ? 1 : 0;
          if (rnd(X >> 1, Y, 28) > 0.965) c -= 1;
          if (d < 0.42) c = 0;
          else if (d < 0.74) c = 1;
          else if (d < 1) c = 0.4;
          p.set(X, Y, R[max(0, min(4, round(c + (rnd(X, Y, 29) - 0.5) * 0.3)))]);
        }
    };
  const nail = (p, x, y) => {
    p.oval(x + 0.5, y + 0.5, 2.4, 2.4, '#33222a');
    p.oval(x + 0.5, y + 0.5, 1.7, 1.7, '#8d8a96');
    p.set(x, y, '#d9d7de');
  };
  /* the ends where one board stops and the next one starts */
  const joint = (p, x, y, h) => {
    p.rect(x, y, 2, h - 1, '#2b1c1c');
    p.rect(x + 2, y + 1, 1, h - 3, '#c49a76', 0.5);
    for (const a of [-9, 9]) for (const b of [8, h - 11]) nail(p, x + a, y + b);
  };
  Q.RH = 36;
  /* a table top, for looking at things on */
  Q.floor = (w, h) => {
    const p = new Px(w, h),
      H1 = Q.RH;
    for (let r = 0; r * H1 < h; r++) {
      const y = r * H1;
      grain1(p, 0, y, w, H1, FLOOR, r + 3);
      p.rect(0, y, w, 1, FLOOR[4], 0.7);
      p.rect(0, y + H1 - 2, w, 1, FLOOR[0], 0.8);
      p.rect(0, y + H1 - 1, w, 1, '#251618');
      const off = [0.18, 0.74, 0.38, 0.9, 0.55, 0.08, 0.66, 0.3, 0.82, 0.46][r % 10];
      joint(p, round(w * off), y, H1);
    }
    /* scuffs */
    for (let i = 0; i < 26; i++) {
      const x = rnd(i, 1, 30) * w,
        y = rnd(i, 2, 30) * h;
      p.rect(x, y, 5 + rnd(i, 3, 30) * 12, 1, i % 2 ? '#c8a283' : '#5a3d30', 0.4);
    }
    return p;
  };
  /* ---------- the hatch in the old shed's floor, close up ----------
     It's right where the desk stands, so nobody's seen it for years. BW and BH are the size of the hole, and BUP is how tall the hatch looks when it's
     leaning back on its hinges. X and Y are always the top corner of the hole */
  const BW = (Q.BW = 214),
    BH = (Q.BH = 108),
    BUP = (Q.BUP = 72),
    SLAB = ['#57535f', '#676370', '#74717c', '#7f7c87', '#8b8892', '#9b98a1'],
    IRON = ['#1c1921', '#302d37', '#45414c', '#625e6a', '#8b8794'],
    OAK = ['#3a261f', '#513629', '#684634', '#7d5842', '#93694f'],
    /* clouds, so it isn't the same all over. s: how big, n: which lot */
    cloud = (x, y, s, n) => {
      const a = x / s,
        b = y / s,
        i = floor(a),
        j = floor(b),
        e = t => t * t * (3 - 2 * t),
        u = e(a - i),
        v = e(b - j),
        row = k => rnd(i, k, n) + (rnd(i + 1, k, n) - rnd(i, k, n)) * u;
      return row(j) + (row(j + 1) - row(j)) * v;
    },
    BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
    dots = (x, y) => (BAY[(x & 3) + (y & 3) * 4] - 7.5) / 16,
    /* a crack: it goes a bit one way and then a bit the other, and it's got a light edge where it's chipped. a: which way it's heading */
    crack = (p, x, y, a, n, seed) => {
      let b = a;
      for (let i = 0; i < n; i++) {
        if (i % 7 === 0) b = a + (rnd(i, seed, 71) - 0.5) * 1.5;
        x += cos(b);
        y += sin(b);
        const [X, Y] = [round(x), round(y)],
          /* the light edge is on the far side of it, whichever way it's going */
          [u, v] = abs(cos(b)) > abs(sin(b)) ? [0, 1] : [1, 0];
        p.set(X, Y, SLAB[0]);
        if (i < n * 0.4) p.set(X - u, Y - v, SLAB[1]);
        if (rnd(i, seed, 72) > 0.3) p.set(X + u, Y + v, SLAB[5], 0.55);
        if (i === round(n * 0.45) && n > 24)
          crack(p, x, y, a + (rnd(seed, 1, 73) > 0.5 ? 0.8 : -0.8), n >> 2, seed + 5);
      }
    },
    straw = (p, x, y, a, n) => {
      for (let j = 0; j < n; j++) {
        const u = round(x + cos(a) * j),
          v = round(y + sin(a) * j);
        p.set(u, v + 1, SLAB[0], 0.45);
        p.set(u, v, j < 2 || j > n - 3 ? '#b98a35' : '#dfb658');
      }
    },
    /* a round-headed bolt */
    stud = (p, x, y, r = 2.6) => {
      p.oval(x + 0.6, y + 1, r + 0.4, r + 0.2, IRON[0]);
      p.oval(x, y, r, r, IRON[3]);
      p.oval(x - 0.5, y - 0.6, r * 0.5, r * 0.45, IRON[4]);
    };
  /* the floor round it, and the frame the hatch sits in */
  Q.slab = (w, h, X, Y) => {
    const p = new Px(w, h),
      [l, t, r, b] = [X - 12, Y - 12, X + BW + 12, Y + BH + 12],
      /* where the desk was. It's darker, because the sun's never got at it */
      [dl, dt, dr, db] = [l - 34, t - 26, r + 30, b + 15],
      under = (x, y) => x >= dl && x < dr && y >= dt && y < db;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const v =
            0.42 * cloud(x, y * 1.5, 58, 74) +
            0.33 * cloud(x, y * 1.3, 17, 75) +
            0.25 * cloud(x, y, 5, 76) +
            /* where it was smoothed over with a trowel, a long time ago */
            0.03 * sin(hypot(x - w * 0.2, (y + h * 0.9) * 1.7) / 5),
          k = 3 + (v - 0.5) * 4.4 + dots(x, y) * 0.6 - (under(x, y) ? 1.15 : 0);
        p.set(x, y, SLAB[max(under(x, y) ? 1 : 2, min(4, round(k)))]);
      }
    /* the little stones in it */
    for (let i = 0; i < (w * h) / 420; i++) {
      const x = floor(rnd(i, 1, 77) * w),
        y = floor(rnd(i, 2, 77) * h),
        q = rnd(i, 3, 77),
        d = under(x, y) ? 1 : 0;
      p.rect(x, y, q > 0.8 ? 3 : 2, q > 0.8 ? 2 : 1, q > 0.45 ? SLAB[5 - d] : SLAB[1 - d]);
      p.set(x, y + (q > 0.8 ? 2 : 1), SLAB[q > 0.45 ? 2 - d : 0], 0.7);
    }
    crack(p, w * 0.13, h, -1.15, round(h * 0.42), 12);
    crack(p, r - 2, b - 3, 0.36, round(w * 0.2), 8);
    /* the dust that's piled up along the edges of it, where the broom couldn't reach */
    for (let i = 0; i < (dr - dl + db - dt) * 5; i++) {
      const side = i % 4,
        k = rnd(i, 1, 84),
        o = rnd(i, 2, 84) ** 2 * 6,
        x = side < 2 ? dl + k * (dr - dl) : side < 3 ? dl - o : dr + o,
        y = side < 1 ? dt - o : side < 2 ? db + o : dt + k * (db - dt);
      p.set(round(x), round(y), rnd(i, 3, 84) > 0.4 ? '#a9a29c' : '#938c88', 0.75);
    }
    /* four dents from its feet, and the scrapes where you've pushed it out of the way */
    for (const [i, x, y] of [
      [0, dl + 9, dt + 8],
      [1, dr - 18, dt + 8],
      [2, dl + 9, db - 14],
      [3, dr - 18, db - 14]
    ]) {
      if (i % 2 < 1)
        for (const o of [0, 4])
          for (let j = 0; j < w * 0.17; j++) {
            if (rnd(j >> 1, i * 9 + o, 85) < 0.16) continue;
            const u = round(x - j),
              v = round(y + 1 + o - j * 0.1 - (j / 26) ** 2);
            p.set(u, v, SLAB[5], 0.75);
            p.set(u, v + 1, SLAB[1], 0.5);
          }
      p.rect(x, y, 9, 6, SLAB[0]);
      p.rect(x + 1, y + 1, 7, 4, SLAB[1]);
      p.rect(x, y + 6, 10, 1, SLAB[4]);
      p.rect(x + 9, y, 1, 6, SLAB[4]);
    }
    /* hay gets everywhere, apart from under a desk */
    for (let i = 0; i < w / 13; i++) {
      const x = rnd(i, 1, 79) * w,
        y = rnd(i, 2, 79) * h,
        n = 7 + rnd(i, 4, 79) * 9;
      if (x > dl - n && x < dr + 2 && y > dt - 6 && y < db + 6) continue;
      straw(p, x, y, (rnd(i, 3, 79) - 0.5) * 1.5, n);
    }
    for (let i = 0; i < 7; i++) straw(p, dl + (dr - dl) * rnd(i, 6, 79), dt - 4, (rnd(i, 7, 79) - 0.5) * 0.5, 9);
    /* the frame, let into the concrete, with a mitre at each corner */
    p.rect(l - 1, t - 1, r - l + 2, b - t + 2, SLAB[0]);
    p.rect(l - 1, b, r - l + 2, 1, SLAB[5]);
    p.rect(r, t, 1, b - t, SLAB[5]);
    p.rect(l, t, r - l, b - t, '#1d1317');
    for (let j = 0; j < 10; j++) {
      const c = j < 1 ? 4 : 0;
      for (let x = l + 1 + j; x < r - 1 - j; x++) {
        const g = c || (rnd(x >> 4, j >> 1, 80) > 0.6 ? 3 : rnd(x >> 3, j, 81) > 0.8 ? 1 : 2);
        p.set(x, t + 1 + j, OAK[j > 8 ? 0 : g]);
        p.set(x, b - 2 - j, OAK[j < 1 ? 1 : j > 8 ? 4 : g]);
      }
      for (let y = t + 1 + j; y < b - 1 - j; y++) {
        const g = c || (rnd(j >> 1, y >> 4, 82) > 0.6 ? 3 : rnd(j, y >> 3, 83) > 0.8 ? 1 : 2);
        p.set(l + 1 + j, y, OAK[j > 8 ? 0 : g]);
        p.set(r - 2 - j, y, OAK[j < 1 ? 1 : j > 8 ? 4 : g]);
      }
      for (const [x, y] of [
        [l + 1 + j, t + 1 + j],
        [r - 2 - j, t + 1 + j],
        [l + 1 + j, b - 2 - j],
        [r - 2 - j, b - 2 - j]
      ])
        p.set(x, y, '#241719');
    }
    for (const x of [l + 5, r - 6]) for (const y of [t + 20, b - 22]) nail(p, x, y);
    for (const y of [t + 5, b - 7]) for (const x of [l + 74, r - 75]) nail(p, x, y);
    return p;
  };
  /* one of its two iron straps. It's held on by three bolts, and ends in a point */
  const strap = (p, X) => {
    const long = 78,
      half = y => (y < long - 20 ? 5.6 - y * 0.018 : y < long - 12 ? 4.6 + (y - long + 20) * 0.42 : (long - y) * 0.66);
    for (const [ox, oy] of [
      [2, 3],
      [0, 0]
    ])
      for (let y = 0; y < long; y++) {
        const k = half(y);
        for (let x = -7; x < 8; x++) {
          if (abs(x) > k) continue;
          if (ox) {
            p.set(X + x + ox, y + oy, '#1d1317', 0.5);
            continue;
          }
          const u = x / k,
            q = rnd(x + X, y >> 1, 86);
          let c = u < -0.72 ? 4 : u > 0.72 ? 0 : q > 0.86 ? 3 : q < 0.14 ? 1 : 2;
          if (y > long - 3) c = 1;
          p.set(X + x, y, IRON[c]);
          /* it's gone rusty where the wet's sat on it */
          if (cloud(X + x, y, 7, 87) > 0.77) p.set(X + x, y, q > 0.5 ? '#8a4f2c' : '#6a3a26', 0.75);
        }
      }
    for (const y of [13, 34, 58]) stud(p, X, y, 2.8);
  };
  /* the hatch, shut. The last few rows are how thick it is, for when it starts to come up */
  Q.hatch = () => {
    const p = new Px(BW, BH + 6),
      H1 = BH / 3;
    for (let i = 0; i < 3; i++) {
      const y = i * H1;
      grain1(p, 0, y, BW, H1, FLOOR, i + 7);
      p.rect(0, y, BW, 1, FLOOR[4], 0.75);
      p.rect(0, y + H1 - 2, BW, 1, FLOOR[0], 0.8);
      p.rect(0, y + H1 - 1, BW, 1, '#251618');
    }
    p.rect(0, 0, 1, BH, FLOOR[3], 0.7);
    p.rect(BW - 1, 0, 1, BH, FLOOR[0], 0.8);
    /* years of dust, more of it towards the back */
    for (let y = 0; y < BH; y++)
      for (let x = 0; x < BW; x++)
        if (cloud(x, y * 1.6, 26, 88) * 0.7 + rnd(x, y, 89) * 0.42 > 0.74 + (y / BH) * 0.12)
          p.set(x, y, '#b9a894', 0.24);
    for (const x of [36, BW - 37]) strap(p, x);
    /* the ring you lift it by, lying flat */
    const X = BW / 2,
      Y = H1 * 2 + 9;
    for (const [o, e] of [
      [1, 2],
      [0, 0]
    ])
      for (let y = -13; y < 14; y++)
        for (let x = -15; x < 16; x++) {
          const k = hypot(x / 13.4, y / 11.4),
            n = hypot(x / 9.4, y / 7.6);
          if (k > 1 || n < 1) continue;
          const u = (-x / 13 - y / 11) * 0.7 * (k > 0.86 ? 1 : n < 1.16 ? -1 : 0.25);
          p.set(
            X + x + o,
            Y + 11 + y + e,
            o ? '#1d1317' : IRON[u > 0.45 ? 4 : u > 0.05 ? 3 : u > -0.45 ? 2 : 1],
            o ? 0.5 : 1
          );
        }
    p.oval(X + 0.6, Y + 1.4, 13, 7, '#1d1317', 0.5);
    p.oval(X, Y, 12.4, 6.4, IRON[1]);
    p.oval(X, Y - 0.5, 11.6, 5.6, IRON[3]);
    p.oval(X + 0.4, Y + 0.3, 11, 5.2, IRON[2]);
    for (const x of [-8, 8]) stud(p, X + x, Y, 1.7);
    p.rect(X - 3, Y - 2, 7, 6, IRON[0]);
    p.rect(X - 3, Y - 3, 7, 5, IRON[3]);
    p.rect(X - 3, Y - 3, 7, 1, IRON[4]);
    p.rect(X - 2, Y - 1, 5, 2, IRON[1]);
    p.rect(0, BH, BW, 6, FLOOR[0]);
    p.rect(0, BH, BW, 1, FLOOR[3]);
    p.rect(0, BH + 5, BW, 1, '#251618');
    return p;
  };
  /* and leaning back, so it's the underneath of it you can see */
  Q.hatchup = () => {
    const p = new Px(BW, BUP),
      R = ['#2b1c19', '#432e26', '#583d31', '#6b4b3b', '#805d49'],
      T = ['#38241d', '#5a3f31', '#775340', '#8d654e', '#a77c61'],
      H1 = (BUP - 3) / 3;
    for (let i = 0; i < 3; i++) {
      const y = 3 + i * H1;
      grain1(p, 0, y, BW, H1, R, i + 17);
      p.rect(0, y, BW, 1, R[4], 0.4);
      p.rect(0, y + H1 - 1, BW, 1, '#1d1215');
    }
    /* the edge of it, on top now */
    p.rect(0, 0, BW, 3, FLOOR[3]);
    p.rect(0, 0, BW, 1, '#d0a680');
    p.rect(0, 3, BW, 1, '#1d1215', 0.7);
    p.rect(0, 0, 1, BUP, R[4]);
    p.rect(BW - 1, 0, 1, BUP, R[0]);
    /* two battens hold it together, and the bolts for the straps come through them */
    for (const X of [36, BW - 37]) {
      p.rect(X - 9, 8, 21, BUP - 15, '#1d1215', 0.55);
      for (let y = 7; y < BUP - 9; y++)
        for (let x = -10; x < 10; x++) {
          const q = rnd((x + X) >> 1, y >> 4, 90);
          p.set(X + x, y, T[x < -8 || y < 8 ? 4 : x > 7 || y > BUP - 11 ? 0 : q > 0.72 ? 3 : q < 0.22 ? 1 : 2]);
        }
      for (const y of [17, 34, 51]) {
        p.rect(X - 4, y - 2, 8, 6, IRON[0]);
        p.rect(X - 4, y - 3, 8, 6, IRON[2]);
        p.rect(X - 4, y - 3, 8, 1, IRON[4]);
        p.rect(X - 1, y - 1, 2, 2, IRON[4]);
      }
    }
    web(p, BW - 2, 5, -1, 26);
    return p;
  };
  /* somebody's been living here. s: which way it goes, n: how far */
  const web = (p, x, y, s, n) => {
    const at = [
      [1, 0.02],
      [0.86, 0.42],
      [0.48, 0.8],
      [0.04, 1]
    ].map(([a, b]) => [a * n * s, b * n]);
    for (const [a, b] of at) p.line(x, y, x + a, y + b, '#a59da3', 0.75);
    for (const k of [0.34, 0.62, 0.88])
      for (let i = 1; i < 4; i++) {
        const [a, b] = [at[i - 1], at[i]].map(([u, v]) => [x + u * k, y + v * k]),
          m = [(a[0] + b[0]) / 2 - s * 1.2, (a[1] + b[1]) / 2 - 1.2];
        p.line(...a, ...m, '#a59da3', 0.6);
        p.line(...m, ...b, '#a59da3', 0.6);
      }
  };
  /* what's under it: a hole with bricks down the back, a dirt floor and a very old penny */
  Q.hole = () => {
    const p = new Px(BW, BH),
      WALL = 50,
      B = ['#241719', '#3a2524', '#4d302b', '#603c33', '#744a3d'],
      E = ['#1d1416', '#2c1f1e', '#3b2b27', '#4a3730', '#5b463b'];
    for (let y = 0; y < BH; y++)
      for (let x = 0; x < BW; x++) {
        /* the light only gets to the middle of it */
        const far = max(0, abs(x - BW * 0.5) / (BW * 0.5) - 0.55) * 2.2;
        if (y < WALL) {
          const r = floor(y / 9),
            u = (x + (r % 2) * 11 + 200) % 22,
            q = rnd(floor((x + (r % 2) * 11 + 200) / 22), r, 91),
            k = 0.4 + (y / WALL) * 2.1 + (q - 0.5) * 1.3 + dots(x, y) * 0.7 - far;
          p.set(
            x,
            y,
            y % 9 > 7 || u > 20 ? B[k > 1.6 ? 1 : 0] : B[max(0, min(4, round(k + (y % 9 < 1 || u < 1 ? 0.8 : 0))))]
          );
        } else {
          const k =
            1.5 + (cloud(x, y * 1.6, 13, 92) - 0.5) * 2.4 + ((y - WALL) / (BH - WALL)) * 1.3 + dots(x, y) * 0.8 - far;
          p.set(x, y, E[max(0, min(4, round(k)))]);
        }
      }
    p.rect(0, WALL, BW, 2, '#150d11', 0.7);
    for (let i = 0; i < 46; i++) {
      const x = 4 + rnd(i, 1, 93) * (BW - 10),
        y = WALL + 5 + rnd(i, 2, 93) * (BH - WALL - 9);
      p.rect(x, y, 2 + (i % 3), 1 + (i % 4 > 2 ? 1 : 0), i % 2 ? '#77655a' : '#594840');
      p.rect(x, y + 1 + (i % 4 > 2 ? 1 : 0), 2 + (i % 3), 1, E[0], 0.6);
    }
    /* the lip of it's in the way of the light */
    for (let y = 0; y < 16; y++) p.rect(0, y, BW, 1, '#0c070a', 0.72 * (1 - y / 16));
    for (let x = 0; x < 7; x++) {
      p.rect(x, 0, 1, BH, '#0c070a', 0.6 * (1 - x / 7));
      p.rect(BW - 1 - x, 0, 1, BH, '#0c070a', 0.6 * (1 - x / 7));
    }
    web(p, 2, 3, 1, 34);
    p.oval(BW - 24, BH - 21, 4.6, 3, '#4b2c1c');
    p.oval(BW - 24.5, BH - 22, 4.2, 2.6, '#b9743d');
    p.oval(BW - 25, BH - 22.4, 2.6, 1.4, '#d8925a');
    p.set(BW - 26, BH - 23, '#ffd2a0');
    return p;
  };

  /* ---------- the biscuit tin ---------- */
  const TIN = ['#5f1b1c', '#8f2c24', '#c4453a', '#e2664d', '#ffa184'],
    GOLD = ['#7d5117', '#b57d25', '#dca83c', '#f5d271', '#fff2bd'],
    rusty = (p, l) => {
      for (const [x, y, a, b] of l) {
        p.oval(x, y, a, b, '#7a4526', 0.9);
        p.oval(x - 0.6, y - 0.6, a * 0.6, b * 0.5, '#b9682f');
      }
    };
  /* only its lid, from above, the way you'd see it down a hole */
  Q.lid = () =>
    thing(122, 36, p => {
      const w = globalThis.WORDS.half.biscuits;
      p.oval(61, 18, 59, 16, TIN[0]);
      p.oval(61, 16.6, 59, 15.4, TIN[2]);
      p.oval(61, 17.4, 58, 15, TIN[3]);
      p.oval(61, 18, 57, 14.4, TIN[2]);
      p.oval(61, 17, 51, 12, GOLD[1]);
      p.oval(61, 17, 50, 11.2, TIN[2]);
      for (let i = 0; i < 34; i++) {
        const t = (i / 34) * PI * 2;
        p.rect(round(60 + cos(t) * 45), round(16.6 + sin(t) * 9.4), 2, 1, GOLD[sin(t) < 0 ? 3 : 2]);
      }
      LL.text(p, w, 61 - (LL.width(w) >> 1), 12, GOLD[4]);
      for (let i = 0; i < 26; i++) p.set(18 + i, round(7.6 - i * 0.16), TIN[4]);
      rusty(p, [
        [100, 25, 6, 2.6],
        [16, 21, 4, 2],
        [84, 5, 5, 1.4]
      ]);
    });
  /* on the end of the trophy shelf */
  Q.kept = () =>
    thing(17, 15, p => {
      p.oval(8, 4, 7.4, 2.6, TIN[2]);
      p.oval(7, 3.4, 4.6, 1.2, TIN[3]);
      for (let x = 1; x < 16; x++) {
        const u = (x - 8) / 7.4,
          e = round(2.4 * Math.sqrt(max(0, 1 - u * u))),
          c = u < -0.7 ? 3 : u < 0.5 ? 2 : 1;
        for (let y = 4 + e; y < 11 + e; y++) p.set(x, y, abs(u) < 0.62 && y > 5 + e && y < 10 + e ? '#f3e4bb' : TIN[c]);
        p.set(x, 4 + e, GOLD[u < 0.2 ? 3 : 2]);
        p.set(x, 10 + e, GOLD[u < 0.2 ? 2 : 1]);
      }
      p.oval(8, 9.6, 1.6, 1.3, '#a8733a');
    });
  /* and out where you can get at it. open: the lid's off, and you can see what's in it */
  Q.tin = open =>
    thing(134, 108, p => {
      const T = 38,
        edge = x => round(12 * Math.sqrt(max(0, 1 - ((x - 67) / 64) ** 2))),
        w = globalThis.WORDS.half.biscuits;
      p.oval(67, T, 64, 13, TIN[1]);
      p.oval(67, T, 62, 11.4, open ? GOLD[1] : TIN[2]);
      if (open) {
        p.oval(67, T + 1, 60, 10.4, '#5b3a1c');
        p.oval(67, T + 3, 57, 8.4, '#3b2418');
        /* half a drawing, folded up and stood on its end */
        const q = new Px(54, 46);
        q.rect(0, 0, 54, 46, '#f3e8cc');
        q.rect(0, 0, 54, 1, '#fffaea');
        q.rect(26, 0, 1, 46, '#d4c296');
        q.rect(27, 0, 1, 46, '#fffaea');
        wax(q, [4, 13, 10, 7, 17, 12, 22, 7], WAX.green);
        wax(q, [32, 6, 42, 16], WAX.red);
        wax(q, [42, 6, 32, 16], WAX.red);
        wax(q, [3, 21, 10, 18, 16, 21, 23, 18], WAX.blue);
        wax(q, [30, 23, 49, 21], WAX.brown);
        for (let i = 0; i < 30; i++) q.set(rnd(i, 1, 35) * 54, rnd(i, 2, 35) * 46, '#e2d3ad');
        for (let x = -1; x < 55; x++)
          for (let y = -1; y < 46; y++) {
            const X = 16 + x,
              Y = 6 + y + round((x - 27) * -0.08);
            if (q.on(x, y)) p.set(X, Y, hexOf(q, x, y));
            else p.set(X, Y, INK);
          }
        twist(p, 96, 24);
      }
      /* the front */
      for (let x = 3; x < 131; x++) {
        const u = (x - 67) / 64,
          e = edge(x),
          c = u < -0.9 ? 1 : u < -0.66 ? 3 : u < -0.5 ? 4 : u < 0.74 ? 2 : u < 0.92 ? 1 : 0;
        for (let y = T + e; y < T + e + 54; y++) {
          const k = y - T - e;
          let q = TIN[c];
          if (k < 3) q = TIN[min(4, c + 1)];
          else if (k === 5 || k === 47) q = GOLD[min(4, max(0, c + 1))];
          else if (k > 50) q = TIN[max(0, c - 1)];
          /* the picture on it, gone pale where it's stood in a window */
          else if (k > 7 && k < 45 && abs(u) < 0.76)
            q = k < 9 || k > 43 || abs(u) > 0.745 ? GOLD[2] : abs(u) > 0.4 ? '#e7d3a0' : '#f3e4bb';
          p.set(x, y, q);
        }
        p.set(x, T + e - 1, GOLD[u < -0.5 ? 4 : u < 0.4 ? 3 : 1]);
      }
      const y0 = T + 12;
      for (const [x, y, r] of [
        [28, 17, 7],
        [38, 23, 6],
        [106, 17, 7],
        [96, 23, 6]
      ]) {
        p.oval(x, y0 + y, r, r, '#9a6330');
        p.oval(x - 0.5, y0 + y - 0.5, r - 1, r - 1, '#d9a055');
        p.oval(x - 1, y0 + y - 1.4, r - 2.4, r - 2.6, '#edc07c');
        for (let i = 0; i < 6; i++)
          p.set(
            round(x - 1 + cos(i * 1.05 + x) * r * 0.55),
            round(y0 + y - 1 + sin(i * 1.05 + x) * r * 0.5),
            '#8a5528'
          );
      }
      LL.text(p, w, 67 - (LL.width(w) >> 1), y0 + 12, TIN[1]);
      p.rect(50, y0 + 25, 34, 1, GOLD[1]);
      p.rect(58, y0 + 28, 18, 1, GOLD[1]);
      rusty(p, [
        [10, T + 44, 4, 5],
        [122, T + 48, 5, 4],
        [60, T + 63, 8, 2],
        [84, T + 16, 4, 1.4],
        [34, T + 60, 4, 2]
      ]);
      if (open) return;
      /* the lid's on: how deep it is all the way round the front, and then the top of it */
      for (let x = 0; x < 134; x++) {
        const u = (x - 67) / 66.5,
          e = round(13 * Math.sqrt(max(0, 1 - u * u))),
          c = u < -0.9 ? 1 : u < -0.66 ? 3 : u < -0.5 ? 4 : u < 0.74 ? 2 : u < 0.92 ? 1 : 0;
        for (let k = 0; k < 9; k++)
          p.set(x, T - 6 + e + k, k > 7 ? TIN[0] : k === 6 ? GOLD[max(0, c)] : TIN[k < 2 ? min(4, c + 1) : c]);
      }
      p.oval(67, T - 6, 66, 13.4, TIN[3]);
      p.oval(67, T - 5.4, 65, 12.6, TIN[2]);
      p.oval(67, T - 6, 56, 9.8, GOLD[1]);
      p.oval(67, T - 6, 55, 9.1, TIN[2]);
      for (let i = 0; i < 30; i++) {
        const a = (i / 30) * PI * 2;
        p.rect(round(66 + cos(a) * 60), round(T - 6 + sin(a) * 11.2), 2, 1, GOLD[sin(a) < 0 ? 3 : 2]);
      }
      LL.text(p, w, 67 - (LL.width(w) >> 1), T - 11, GOLD[4]);
      for (let i = 0; i < 24; i++) p.set(20 + i, round(T - 13 - i * 0.14), TIN[4]);
      rusty(p, [
        [106, T + 0.5, 5, 1.8],
        [24, T - 3, 4, 1.4]
      ]);
    });
  const hexOf = (q, x, y) => {
    const i = (y * q.w + x) * 4;
    return '#' + [0, 1, 2].map(k => q.d[i + k].toString(16).padStart(2, '0')).join('');
  };
  /* a twist of newspaper, the way sweets used to come. x: the middle, y: the neck of it */
  const NEWS = ['#8a8474', '#b3ac99', '#d6cfbb', '#ebe5d3', '#faf7ec'],
    twist = (p, x, y) => {
      p.part(
        q => {
          /* the frill: one bit of paper, all in folds, and torn along the top */
          for (let j = 0; j <= 13; j++) {
            const wide = 3.4 + j * 0.86 - (j > 9 ? (j - 9) * 0.5 : 0);
            for (let i = -round(wide); i <= round(wide); i++) {
              const u = ((i / wide) * 3.5 + 3.5) % 1,
                n = floor((i / wide) * 3.5 + 3.5);
              if (j > 9 + (abs(u - 0.5) < 0.25 ? 3 : abs(u - 0.5) < 0.4 ? 1 : 0) + (n % 2)) continue;
              q.set(x + i, y - j, NEWS[u < 0.2 ? 1 : u < 0.55 ? (i > wide * 0.4 ? 3 : 4) : i > wide * 0.3 ? 2 : 3]);
            }
          }
          q.soft(
            [
              [x, y + 13, 16, 12],
              [x, y + 3, 5, 5]
            ],
            NEWS,
            { depth: 9, k: 9 }
          );
          /* what's printed on it */
          for (let j = 0; j < 7; j++)
            for (let i = 0; i < 9; i++) {
              const X = round(x - 13 + i * 3 + (j % 2)),
                Y = round(y + 5 + j * 2.4);
              if (hypot((X + 1 - x) / 13, (Y - y - 13) / 9.5) < 1 && rnd(i, j, 34) > 0.22)
                q.rect(X, Y, j === 2 ? 3 : 2, j === 2 ? 2 : 1, j === 2 ? '#4a4652' : '#8f897b');
            }
          for (const k of [-0.5, 0.2, 0.7]) q.line(x + k * 4, y + 2, x + k * 13, y + 12, NEWS[1]);
          q.rect(round(x - 4), y - 1, 9, 2, '#c4453a');
          q.rect(round(x - 4), y + 1, 9, 1, '#8f2c24');
          q.line(x + 4, y, x + 9, y + 5, '#c4453a');
        },
        INK,
        0.9
      );
    };
  Q.twist = () => thing(44, 46, p => twist(p, 22, 17));
  /* the map, folded up */
  Q.scrap = () =>
    thing(60, 52, p => {
      p.rect(3, 6, 54, 42, '#f3e8cc');
      p.rect(3, 6, 54, 1, '#fffaea');
      p.rect(3, 47, 54, 1, '#d4c296');
      p.rect(29, 6, 1, 42, '#d4c296');
      p.rect(30, 6, 1, 42, '#fffaea');
      wax(p, [8, 19, 14, 13, 21, 18, 26, 13], WAX.green);
      wax(p, [35, 12, 46, 23], WAX.red, 3);
      wax(p, [46, 12, 35, 23], WAX.red, 3);
      wax(p, [7, 29, 14, 26, 20, 29, 27, 26], WAX.blue);
      wax(p, [8, 40, 18, 36, 28, 40, 40, 34, 52, 38], WAX.tan);
      wax(p, [34, 31, 52, 29], WAX.brown);
    });
  /* and opened out, with what was in it */
  Q.seeds = () =>
    thing(204, 150, p => {
      const top = x => 6 + 3 * sin(x * 0.05) + 2 * sin(x * 0.021 + 2),
        low = x => 140 + 3 * sin(x * 0.04 + 1) + (rnd(x >> 2, 1, 36) - 0.5) * 2,
        lx = y => 5 + 3 * sin(y * 0.06) + (rnd(1, y >> 1, 36) - 0.5) * 1.6,
        rx = y => 197 + 3 * sin(y * 0.05 + 2);
      /* the creases it's kept from being screwed up */
      const fold = (x, y) =>
        sin((x + y * 0.7) * 0.052) + sin((x * 0.5 - y) * 0.067 + 1) + 0.6 * sin((x + y * 2.1) * 0.03 + 4);
      for (let y = 0; y < 150; y++)
        for (let x = 0; x < 204; x++) {
          if (y < top(x) || y > low(x) || x < lx(y) || x > rx(y)) continue;
          const d = fold(x + 1, y + 1) - fold(x - 1, y - 1);
          p.set(x, y, NEWS[d > 0.17 ? 4 : d > -0.07 ? 3 : d > -0.2 ? 2 : 1]);
        }
      const ink = (x, y, w, h, c = '#77726a', a = 0.85) => {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (p.on(x + i, y + j)) p.set(x + i, y + j, c, a);
      };
      ink(16, 14, 172, 2, '#4a4652');
      /* a headline nobody can read any more, and a picture of somebody with a marrow */
      for (let i = 0, x = 18; x < 150; i++) {
        const w = 5 + floor(rnd(i, 3, 36) * 4);
        if (i % 6 !== 5) ink(x, 20, w, 9, '#4a4652', 0.8);
        x += w + 2 + (i % 6 === 5 ? 4 : 0);
      }
      ink(16, 33, 172, 1, '#4a4652');
      for (const [x, y0, n, wide] of [
        [16, 38, 25, 40],
        [62, 38, 25, 40],
        [154, 78, 15, 36]
      ])
        for (let j = 0; j < n; j++)
          if (rnd(j, x, 37) > 0.1) ink(x, y0 + j * 4, round(wide - (rnd(j, x, 38) > 0.8 ? 14 : rnd(j, x, 39) * 4)), 1);
      ink(108, 38, 82, 36, '#b3ac99', 1);
      ink(109, 39, 80, 34, '#8a8474', 0.45);
      ink(109, 62, 80, 11, '#5f5b54', 0.5);
      for (const [a, b, c, d, k] of [
        [138, 48, 6, 6, '#e6dfcb'],
        [138, 63, 10, 10, '#4a4652'],
        [160, 62, 17, 5.4, '#d6cfbb'],
        [160, 60, 14, 2, '#faf7ec']
      ])
        for (let y = floor(b - d); y <= b + d; y++)
          for (let x = floor(a - c); x <= a + c; x++)
            if (((x - a) / c) ** 2 + ((y - b) / d) ** 2 <= 1 && y < 73) ink(x, y, 1, 1, k, 0.9);
      ink(130, 41, 17, 3, '#4a4652');
      ink(133, 38, 11, 4, '#4a4652');
      /* the pencil */
      const s0 = D.HALF.seedy[0].match(/"(.+?)"/)[1];
      for (let j = 0; j < 15; j++)
        for (let i = 0; i < 78; i++)
          if (hypot((i - 39) / 39, (j - 7) / 8.6) < 1) ink(110 + i, 77 + j, 1, 1, '#ebe5d3', 0.92);
      LL.text(p, s0, 149 - (LL.width(s0) >> 1), 80, '#5a5f78');
      /* sunflower seeds: black, with white stripes, and pointed at one end */
      for (let i = 0; i < 34; i++) {
        const t = rnd(i, 1, 40) * 6.283,
          r = Math.sqrt(rnd(i, 2, 40)),
          x = 88 + cos(t) * r * 48,
          y = 104 + sin(t) * r * 24,
          a = rnd(i, 3, 40) * PI,
          c = cos(a),
          s = sin(a) * 0.8;
        for (let k = -6; k <= 6; k++) {
          const h = k < -3 ? 1 : k < 0 ? 2 : k < 4 ? 3 : k < 6 ? 2 : 1;
          for (let m = -h; m <= h; m++) {
            const X = round(x + c * k - s * m),
              Y = round(y + s * k + c * m * 0.8);
            p.set(
              X,
              Y,
              abs(m) === h
                ? '#1d1a24'
                : m === 0 && k > -5 && k < 5
                  ? '#efe9da'
                  : m === -1 && h > 1
                    ? '#5d5968'
                    : '#2f2b38'
            );
          }
        }
        for (let k = -4; k < 6; k++) p.set(round(x + c * k + 1), round(y + s * k + 4), '#8a8474', 0.6);
      }
    });

  /* ---------- what's buried in Willie's vegetables ---------- */
  const STEEL = ['#4f566a', '#7f889c', '#b2bccd', '#dbe2ec', '#ffffff'],
    GLASS = '#cfe9f0';
  /* the old flat stones, with a K on */
  Q.stone = () =>
    thing(104, 66, p => {
      const S = ['#5b5866', '#827f8c', '#a8a5b0', '#c3c0ca', '#dedce2'];
      p.soft(
        [
          [52, 34, 46, 25],
          [30, 38, 22, 18],
          [74, 37, 22, 19]
        ],
        S,
        { depth: 11, k: 8, seed: 3, fur: 0.5 }
      );
      p.soft([[50, 27, 36, 15]], [S[2], S[2], S[3], S[3], S[4]], { depth: 9, seed: 5, fur: 0.7 });
      for (let i = 0; i < 46; i++) {
        const x = round(10 + rnd(i, 1, 72) * 84),
          y = round(12 + rnd(i, 2, 72) * 40);
        if (p.on(x, y)) p.rect(x, y, 1 + (i % 2), 1, i % 3 ? '#8f8c98' : '#efedf2');
      }
      /* her K, done with a nail */
      for (const q of [
        [42, 16, 41, 41],
        [60, 16, 43, 29],
        [47, 27, 62, 41]
      ]) {
        for (const o of [2, 3]) p.line(q[0] + o, q[1] + 1, q[2] + o, q[3] + 1, '#efedf2');
        for (const o of [0, 1, 2]) p.line(q[0] + o, q[1], q[2] + o, q[3], o > 1 ? '#6b6876' : '#474453');
      }
      for (const [x, y, a, b] of [
        [12, 44, 8, 4],
        [85, 48, 10, 4],
        [91, 26, 5, 5]
      ]) {
        p.oval(x, y, a, b, '#4b7a3a');
        p.oval(x - 1, y - 1, a * 0.7, b * 0.6, '#6fa04c');
        p.set(x - 2, y - 2, '#a4cc6e');
      }
    });
  /* and small, for how many you've found. on: 0 it's still down there somewhere */
  Q.token = on => {
    const p = new Px(38, 26);
    if (on) {
      p.soft([[19, 13, 16, 9.4]], ['#5b5866', '#827f8c', '#a8a5b0', '#c3c0ca', '#dedce2'], { depth: 5, seed: 2 });
      for (const q of [
        [14, 7, 14, 18],
        [21, 7, 15, 13],
        [16, 12, 22, 18]
      ]) {
        p.line(q[0] + 1, q[1] + 1, q[2] + 1, q[3] + 1, '#efedf2');
        p.line(...q, '#474453');
      }
      p.oval(6, 17, 3, 2, '#5d8f45');
      return p.outline(INK);
    }
    p.oval(19, 13, 16, 9.4, INK, 0.2);
    for (let i = 0; i < 40; i++)
      if (i % 4 < 2) p.oval(19 + cos((i / 40) * PI * 2) * 16, 13 + sin((i / 40) * PI * 2) * 9.4, 1, 1, '#fff6df');
    return p;
  };
  const marble = (p, x, y, r, c, sw) => {
    p.oval(x, y, r, r, c[0]);
    p.oval(x - 0.4, y - 0.4, r - 0.8, r - 0.8, c[1]);
    p.oval(x - 1.2, y - 1.4, r * 0.6, r * 0.55, c[2]);
    /* the twist of colour in the middle of it */
    for (let i = -5; i <= 5; i++) p.set(round(x + i * r * 0.13), round(y + 1 + sin(i * 0.8 + x) * r * 0.42), sw);
    for (let i = -4; i <= 4; i++)
      p.set(round(x + 1 + i * r * 0.13), round(y + 2 + sin(i * 0.8 + x) * r * 0.42), sw, 0.6);
    p.rect(round(x - r * 0.5), round(y - r * 0.62), 2, 1, '#ffffff');
    p.set(round(x - r * 0.6), round(y - r * 0.62) + 1, '#ffffff');
  };
  Q.jar = () =>
    thing(84, 108, p => {
      const M = [
        [['#1d3f86', '#2f6fc4', '#8fc2ff'], '#fff6df'],
        [['#8f2c24', '#d9402f', '#ffb0a0'], '#ffe25e'],
        [['#20603a', '#3f9142', '#a4dc7e'], '#f8f5ea'],
        [['#a8740f', '#f0b51e', '#fff2b0'], '#d9402f'],
        [['#4d2f7e', '#7a4fb0', '#cdb0f0'], '#8fe6dc'],
        [['#8f96b0', '#e8e4da', '#ffffff'], '#2f6fc4'],
        [['#14605e', '#1f9a96', '#9fe6dc'], '#fff6df'],
        [['#8a3f12', '#d97a2f', '#ffd0a0'], '#5b2a10']
      ];
      /* the glass */
      for (let y = 18; y < 104; y++) {
        const w = y < 26 ? 27 + (y - 18) * 1.1 : y > 98 ? 36 - (y - 98) * 0.9 : 36;
        for (let x = round(42 - w); x < 42 + w; x++) {
          const u = (x - 42) / w;
          p.set(
            x,
            y,
            u < -0.93 ? '#8fb7c6' : u < -0.86 ? '#f6ffff' : u > 0.9 ? '#86aebd' : u > 0.76 ? '#b3d3de' : GLASS
          );
        }
      }
      let n = 0;
      for (let r = 0; r < 5; r++)
        for (let i = 0; i < (r % 2 ? 5 : 6); i++) {
          if (r === 4 && (i < 2 || i > 4)) continue;
          const [c, s] = M[(n++ * 5 + r) % 8];
          marble(p, 14.5 + i * 11 + (r % 2 ? 5.5 : 0), 96.5 - r * 9.6 - rnd(i, r, 41), 5.8, c, s);
        }
      /* shine down one side, and the back of the glass along the bottom */
      p.rect(9, 30, 2, 62, '#ffffff', 0.55);
      p.rect(13, 34, 1, 40, '#ffffff', 0.4);
      p.rect(12, 101, 60, 1, '#ffffff', 0.5);
      p.rect(72, 30, 2, 66, '#5f8b9c', 0.35);
      /* the lid */
      p.rect(12, 5, 60, 14, STEEL[1]);
      for (let x = 12; x < 72; x++) {
        const u = (x - 42) / 30;
        p.rect(x, 7, 1, 11, STEEL[(u < -0.8 ? 2 : u < -0.4 ? 3 : u < 0.3 ? 2 : 1) - (x % 3 === 0 ? 1 : 0)]);
      }
      p.rect(12, 5, 60, 2, STEEL[3]);
      p.rect(14, 4, 56, 1, STEEL[4]);
      p.rect(12, 18, 60, 1, STEEL[0]);
      p.oval(56, 9, 5, 1.6, '#b9682f', 0.8);
      /* what's in it, in her best writing */
      p.rect(17, 27, 52, 38, INK, 0.25);
      p.rect(16, 25, 52, 38, '#fffaf0');
      p.rect(16, 25, 52, 1, '#ffffff');
      p.rect(16, 62, 52, 1, '#d9cdb0');
      p.rect(18, 27, 48, 34, '#c4453a');
      p.rect(19, 28, 46, 32, '#fffaf0');
      H.jar.forEach((t, i) => says(p, t, 42.5 - wide(t) / 2, 28 + i * 10, WAX.blue));
    });
  Q.spoon = () =>
    thing(132, 100, p => {
      const C = ['#a9b6cc', '#cdd8e6', '#e8eef5', '#f7fafd', '#ffffff'],
        fold = (x, y) => sin((x + y * 0.5) * 0.09) + 0.8 * sin((x * 0.4 - y) * 0.11 + 1.4);
      /* a good hanky, with her letter on it */
      for (let y = 0; y < 100; y++)
        for (let x = 0; x < 132; x++) {
          const u = (x - 66) * 0.82 + (y - 52) * 1.0,
            v = (x - 66) * -0.82 + (y - 52) * 1.0,
            e = 45 + 2.4 * sin(u * 0.12 + 1) + 2.4 * sin(v * 0.13);
          if (abs(u) > e || abs(v) > e) continue;
          const d = fold(x + 1, y + 1) - fold(x - 1, y - 1),
            r = max(abs(u), abs(v));
          let c = C[d > 0.26 ? 4 : d > -0.02 ? 3 : d > -0.24 ? 2 : 1];
          if (r > 36 && r < 39) c = '#e08a9f';
          else if (r > 40.6 && r < 42) c = '#f0b9c6';
          else if (r > e - 1.6) c = C[1];
          p.set(x, y, c);
        }
      for (const [x, y] of [
        [66, 82],
        [70, 80],
        [62, 80],
        [66, 78]
      ])
        p.oval(x, y, 2, 2, '#e08a9f');
      p.oval(66.5, 80.5, 1.4, 1.4, '#ffe25e');
      p.line(60, 86, 72, 86, '#6fa04c');
      /* the shadow it throws, then the spoon */
      const at = (k, o) => [24 + k * 86 + o * 0.42, 62 - k * 40 + o * 0.9],
        dark = (x, y) => p.on(x, y) && p.set(x, y, '#7b8aa8', 0.42);
      for (let y = 50; y < 78; y++)
        for (let x = 14; x < 60; x++) if (hypot((x - 37) / 19, (y - 63) / 12) < 1) dark(x, y);
      for (let i = 0; i < 70; i++) for (let j = 0; j < 4; j++) dark(56 + i, round(56 - i * 0.46) + 4 + j);
      for (let i = 0; i <= 150; i++) {
        const k = 0.24 + (i / 150) * 0.76,
          w = k > 0.86 ? 4.6 - (k > 0.96 ? (k - 0.96) * 50 : 0) : k < 0.34 ? 3.6 : 2.4 + (k - 0.34) * 3;
        for (let o = -w; o <= w; o += 0.5) {
          const [x, y] = at(k, o);
          p.set(round(x), round(y), STEEL[o < -w * 0.5 ? 4 : o < 0 ? 3 : o < w * 0.6 ? 2 : 1]);
        }
      }
      /* a bit of a pattern on the end */
      for (let i = 0; i < 5; i++) {
        const [x, y] = at(0.88 + i * 0.022, 0);
        p.set(round(x), round(y), STEEL[0]);
        p.set(round(x) + 1, round(y) + (i % 2 ? 1 : -1), STEEL[1]);
      }
      p.oval(36, 58, 18, 12.6, STEEL[0]);
      p.oval(36, 57.6, 17, 11.6, STEEL[3]);
      p.oval(36.6, 58.4, 15, 9.8, STEEL[1]);
      p.oval(37.6, 59.6, 13, 7.8, STEEL[2]);
      p.oval(39, 61.4, 9, 5, STEEL[3]);
      p.oval(29, 53, 4.6, 2.2, STEEL[4]);
      p.rect(43, 63, 4, 1, STEEL[4]);
      /* you're in it, upside down */
      p.oval(38, 58, 3, 2.6, '#8a93a8');
      p.rect(36, 54, 5, 3, '#8a93a8');
    });
  Q.matchbox = () =>
    thing(112, 74, p => {
      /* the drawer, pulled out, with a bit of paper folded up in it */
      p.rect(4, 22, 40, 34, '#c9a97a');
      p.rect(4, 22, 40, 2, '#f0dbb2');
      p.rect(4, 22, 2, 34, '#e3c796');
      p.rect(8, 26, 36, 20, '#6b4a34');
      p.rect(8, 26, 36, 4, '#4a3024');
      p.rect(4, 48, 40, 14, '#b08d5c');
      p.rect(4, 48, 40, 1, '#f0dbb2');
      p.rect(12, 28, 30, 16, '#f3e8cc');
      p.rect(12, 28, 30, 1, '#ffffff');
      p.rect(26, 28, 1, 16, '#d9c89c');
      wax(p, [15, 33, 23, 33], WAX.blue, 1);
      wax(p, [15, 37, 22, 37], WAX.blue, 1);
      /* the box */
      p.rect(38, 14, 70, 38, '#f0cf7e');
      p.rect(38, 14, 70, 1, '#fff2bd');
      p.rect(38, 52, 70, 14, '#5a3826');
      for (let i = 0; i < 90; i++)
        p.set(39 + rnd(i, 1, 42) * 68, 53 + rnd(i, 2, 42) * 12, i % 3 ? '#3f2620' : '#8a5a40');
      p.rect(38, 52, 70, 1, '#7d5236');
      p.rect(52, 57, 30, 1, '#a98a78');
      p.rect(41, 17, 64, 32, '#a3261f');
      p.rect(42, 18, 62, 30, '#d9402f');
      p.rect(44, 20, 58, 26, '#f7e7b8');
      /* a boat, because there's always a boat */
      p.rect(45, 37, 56, 8, '#3f86c4');
      for (let i = 0; i < 9; i++) p.rect(46 + i * 6, 38 + (i % 2) * 3, 4, 1, '#a9d8f2');
      p.rect(60, 34, 26, 4, '#8a3f22');
      p.rect(63, 38, 20, 1, '#5f2a18');
      p.rect(72, 21, 1, 13, '#5f2a18');
      for (let i = 0; i < 11; i++) {
        p.rect(74, 22 + i, i + 1, 1, '#ffffff');
        p.rect(71 - floor(i * 0.7), 24 + i - (i > 9 ? 1 : 0), floor(i * 0.7), 1, '#f3d9c0');
      }
      p.oval(95, 25, 3.4, 3.4, '#f6a13c');
      p.rect(44, 14, 3, 1, '#ffffff');
    });
  /* the tea tin: tall and green, with its lid off beside it. k: cash or watch */
  const TEA = ['#173b33', '#235a4b', '#2f7d63', '#54a482', '#93d1ae'];
  const caddy = p => {
    const w = globalThis.WORDS.half.tea;
    p.rect(8, 30, 58, 74, TEA[2]);
    for (let y = 30; y < 104; y++)
      for (let x = 8; x < 66; x++)
        p.set(x, y, x < 11 ? TEA[1] : x < 16 ? TEA[3] : x < 19 ? TEA[4] : x > 60 ? TEA[0] : x > 52 ? TEA[1] : TEA[2]);
    p.rect(8, 24, 58, 10, TEA[1]);
    p.rect(9, 25, 56, 8, '#0f2722');
    p.rect(8, 33, 58, 1, TEA[4]);
    for (const y of [38, 99]) p.rect(8, y, 58, 2, GOLD[2]);
    p.rect(16, 44, 42, 48, GOLD[1]);
    p.rect(17, 45, 40, 46, '#f3e4bb');
    /* an elephant, carrying it all the way here */
    p.soft(
      [
        [37, 70, 13, 9],
        [25, 66, 7, 7]
      ],
      ['#5b5866', '#7f7c8a', '#a19eac', '#bebbc7', '#dcdae2'],
      { depth: 5 }
    );
    for (const x of [27, 32, 40, 45]) p.rect(x, 74, 4, 10, x % 2 ? '#6e6b79' : '#8d8a98');
    p.soft([[29, 66, 4, 5]], ['#5b5866', '#7f7c8a', '#8d8a98', '#a19eac', '#bebbc7'], { depth: 3 });
    for (let i = 0; i < 11; i++) p.rect(round(19 - sin(i * 0.3) * 1.6), 68 + i, 3, 1, '#8d8a98');
    p.rect(23, 64, 2, 2, INK);
    p.rect(32, 58, 15, 5, '#c4453a');
    p.rect(32, 58, 15, 1, '#ff8a6e');
    p.rect(35, 52, 9, 7, '#8a5a34');
    p.rect(35, 52, 9, 1, '#c78a52');
    p.rect(20, 84, 34, 1, '#a5834a');
    LL.text(p, w, 37 - (LL.width(w) >> 1), 46, TEA[1]);
    rusty(p, [
      [13, 96, 4, 3],
      [60, 48, 3, 5],
      [46, 102, 6, 1.6]
    ]);
    p.oval(24, 90, 6, 2, '#6a4429', 0.7);
  };
  Q.tea = () =>
    thing(76, 110, p => {
      caddy(p);
    });
  const lidOff = p => {
    p.part(
      q => {
        q.rect(62, 88, 46, 15, TEA[2]);
        q.rect(62, 88, 46, 2, TEA[4]);
        q.rect(62, 100, 46, 3, TEA[1]);
        q.rect(62, 88, 3, 15, TEA[3]);
        q.rect(104, 88, 4, 15, TEA[0]);
        q.rect(62, 97, 46, 1, GOLD[2]);
      },
      INK,
      1
    );
  };
  Q.cash = () =>
    thing(148, 112, p => {
      const N = ['#5b3f77', '#8462a5', '#ad8ecb', '#d6c2e8', '#f1e8f8'],
        /* twenties, in a fan. a: which way it leans */
        one = (x, y, a) =>
          p.part(
            q => {
              for (let j = 0; j < 44; j++)
                for (let k = 0; k < 22; k++) {
                  const X = round(x + (k - 11) * cos(a) + j * sin(a)),
                    Y = round(y - j * cos(a) + (k - 11) * sin(a)),
                    e = k < 1 || k > 20 || j > 42;
                  const c = e
                    ? N[4]
                    : k < 4 || k > 17 || j > 38
                      ? N[2]
                      : hypot(k - 11, j - 27) < 6
                        ? hypot(k - 11, j - 27) < 4
                          ? N[4]
                          : N[1]
                        : (k + j) % 4 === 0
                          ? N[2]
                          : N[3];
                  q.set(X, Y, c);
                  q.set(X + 1, Y, c);
                }
              for (const [k, j] of [
                [8, 34],
                [9, 34],
                [10, 35],
                [10, 33],
                [13, 34],
                [13, 35],
                [14, 33],
                [14, 35]
              ])
                q.set(round(x + (k - 11) * cos(a) + j * sin(a)), round(y - j * cos(a) + (k - 11) * sin(a)), N[0]);
            },
            N[0],
            1
          );
      [-0.62, 0.62, -0.31, 0.31, 0].forEach(a => one(51 + a * 16, 50 + abs(a) * 3, a));
      const q = new Px(148, 112);
      caddy(q);
      lidOff(q);
      p.blit(q, 14, 4);
      /* the notes come up out of it, so the back of the rim goes behind them */
      for (let y = 29; y < 37; y++) for (let x = 28; x < 74; x++) p.set(x, y, (x * 3 + y) % 7 ? N[2] : N[1]);
      p.rect(23, 36, 56, 1, '#0f2722');
      for (const [x, y] of [
        [96, 82],
        [108, 84],
        [102, 78]
      ]) {
        p.oval(x, y + 5, 7, 4.4, '#7d5117');
        p.oval(x, y + 4, 7, 4.4, GOLD[2]);
        p.oval(x, y + 3.6, 5, 2.8, GOLD[3]);
        p.rect(round(x) - 3, y + 2, 3, 1, GOLD[4]);
      }
    });
  Q.watch = () =>
    thing(138, 108, p => {
      const q = new Px(138, 108);
      caddy(q);
      p.blit(q, 0, 0);
      /* it's laid over the front of the tin, on his good red hanky */
      p.part(
        q => {
          for (let y = 60; y < 107; y++)
            for (let x = 44; x < 136; x++) {
              const u = (x - 90) / 45,
                v = (y - 86) / 20,
                f = sin(x * 0.17 + y * 0.09) + sin(x * 0.07 - y * 0.2 + 1);
              if (abs(u) ** 2.6 + abs(v) ** 2.6 > 1 + 0.05 * sin(x * 0.4)) continue;
              q.set(x, y, f > 0.9 ? '#e2664d' : f > -0.4 ? '#c4453a' : f > -1.2 ? '#a5352c' : '#8f2c24');
            }
          for (let i = 0; i < 60; i++) {
            const x = 48 + rnd(i, 1, 43) * 84,
              y = 68 + rnd(i, 2, 43) * 36;
            if (((x - 90) / 43) ** 2 + ((y - 86) / 18) ** 2 < 0.96 && i % 2) q.rect(x, y, 2, 2, '#fff6df', 0.9);
          }
        },
        INK,
        1
      );
      p.part(q => big(q, 90, 66), INK, 1);
    });
  /* the watch itself, stood up on its strap */
  const big = (p, x, y) => {
    for (const d of [-1, 1])
      for (let j = 0; j < 7; j++) {
        /* the links, getting smaller as they go round the back */
        const w = 13 - j * 0.9,
          Y = y + d * (25 + j * (6.2 - j * 0.36)) * (d < 0 ? 0.92 : 0.8);
        p.rect(round(x - w), round(Y - 3), round(w * 2), 6, GOLD[0]);
        p.rect(round(x - w) + 1, round(Y - 3), round(w * 2) - 2, 5, GOLD[1]);
        p.rect(round(x - w * 0.5), round(Y - 3), round(w), 5, GOLD[2]);
        p.rect(round(x - w) + 1, round(Y - 3), round(w * 0.5) - 1, 2, GOLD[3]);
        p.rect(round(x - w * 0.5) + 1, round(Y - 3), round(w * 0.6), 1, GOLD[4]);
      }
    p.rect(x + 25, y - 3, 6, 7, GOLD[1]);
    for (let i = 0; i < 3; i++) p.rect(x + 25, y - 3 + i * 2, 6, 1, GOLD[3]);
    p.oval(x, y, 27, 27, GOLD[0]);
    p.oval(x, y, 26, 26, GOLD[2]);
    p.oval(x - 0.6, y - 0.8, 24.6, 24.4, GOLD[3]);
    p.oval(x + 0.8, y + 1, 23.4, 23.2, GOLD[1]);
    p.oval(x, y, 22, 22, '#8a6a34');
    p.oval(x, y, 21, 21, '#fff8e2');
    p.oval(x + 1, y + 2, 19, 18, '#fdf1cf');
    for (let i = 0; i < 60; i++) {
      const t = (i / 60) * PI * 2,
        l = i % 5 ? 0 : i % 15 ? 3 : 5;
      for (let k = 0; k <= l; k += 0.5)
        p.set(round(x - 0.5 + sin(t) * (19 - k)), round(y - 0.5 - cos(t) * (19 - k)), l ? '#5f3a10' : '#b99a58');
    }
    /* ten to three, the way it's been for years */
    for (const [t, l, w] of [
      [1.48, 10, 2],
      [-1.05, 15, 2]
    ])
      for (let k = -3; k < l; k += 0.4) p.rect(round(x - 1 + sin(t) * k), round(y - 1 - cos(t) * k), w, w, '#3b2411');
    for (let k = -5; k < 17; k += 0.5) p.set(round(x - 0.5 + sin(2.7) * k), round(y - 0.5 - cos(2.7) * k), '#c4453a');
    p.oval(x, y, 2, 2, GOLD[1]);
    p.set(x - 1, y - 1, GOLD[4]);
    /* a flash across the glass */
    for (let i = 0; i < 20; i++)
      for (let k = 0; k < 4; k++)
        if (hypot(i - 14 + k, 8 - i) < 20) p.set(round(x - 14 + i + k), round(y + 5 - i), '#ffffff', 0.6);
    for (const [a, b] of [[x - 20, y - 19]]) {
      p.rect(a - 4, b, 9, 1, '#ffffff');
      p.rect(a, b - 4, 1, 9, '#ffffff');
      p.rect(a - 1, b - 1, 3, 3, '#ffffff');
    }
  };

  /* ---------- her signs, her notes, and a book ---------- */
  /* an old enamel sign, with a chip out of it */
  Q.enamel = () =>
    thing(150, 86, p => {
      const c = '#1f3f7a';
      p.rect(3, 3, 144, 80, '#16305f');
      p.rect(3, 3, 143, 79, c);
      p.rect(3, 3, 143, 1, '#5f86c9');
      p.rect(3, 3, 1, 79, '#5f86c9');
      p.rect(6, 6, 138, 74, '#f6f0dc');
      p.rect(9, 9, 132, 68, c);
      p.rect(11, 11, 128, 64, '#f6f0dc');
      p.rect(11, 70, 128, 5, '#e6dcc0');
      p.rect(134, 11, 5, 64, '#e6dcc0');
      globalThis.WORDS.half.readsBeware.forEach((t, i) => {
        const f = i === 1 ? 1 : 2,
          q = new Px(LL.width(t) + 2, 14);
        LL.text(q, t, 0, 1, c);
        const X = round(75 - (LL.width(t) * f) / 2),
          Y = [15, 36, 48][i];
        for (let y = 0; y < q.h; y++)
          for (let x = 0; x < q.w; x++) if (q.on(x, y)) p.rect(X + x * f, Y + y * f, f, f, c);
      });
      /* Gerald, on both sides, looking pleased with himself */
      for (const [x, d] of [
        [25, 1],
        [125, -1]
      ]) {
        p.oval(x, 47, 8, 6, c);
        p.oval(x + d * 7, 40, 5, 4.6, c);
        for (let j = 0; j < 11; j++) {
          p.rect(round(x + d * (6 - j * 0.24)) - 1, 37 - j, 2, 1, c);
          p.rect(round(x + d * (10 - j * 0.05)) - 1, 37 - j, 2, 1, c);
        }
        p.oval(x - d * 8, 46, 2.6, 2.6, '#8aa4d4');
        p.rect(x + d * 8, 38, 1, 2, '#f6f0dc');
        for (let j = 0; j < 3; j++) p.rect(x + d * (10 + j), 42, 1, 1, '#f6f0dc');
      }
      for (const [x, y] of [
        [16, 16],
        [134, 16],
        [16, 70],
        [134, 70]
      ]) {
        p.oval(x, y + 3, 1.6, 4, '#c98a55', 0.6);
        p.oval(x, y, 2.6, 2.6, '#8a4a26');
        p.oval(x, y, 1.4, 1.4, INK);
      }
      /* where the football got it */
      for (let j = 0; j < 26; j++)
        for (let i = 0; i < 30; i++) {
          const d = i + j * 1.2 + rnd(i, j, 69) * 5;
          if (d < 20) p.d[((82 - j) * 150 + 146 - i) * 4 + 3] = 0;
          else if (d < 29) p.set(146 - i, 82 - j, rnd(i, j, 70) > 0.5 ? '#8a4a26' : '#b9682f');
          else if (d < 31) p.set(146 - i, 82 - j, '#3b3440');
        }
      for (let i = 0; i < 16; i++) p.oval(8 + rnd(i, 4, 69) * 134, 8 + rnd(i, 5, 69) * 70, 1.6, 1, '#b9682f', 0.6);
      /* it's still got a shine on it */
      for (let j = 0; j < 58; j++)
        for (const [k, w] of [
          [0, 7],
          [11, 2]
        ])
          p.rect(58 - j * 0.5 + k, 12 + j, w, 1, '#ffffff', 0.5);
    });
  /* and small, for the shed wall */
  Q.small = () =>
    thing(34, 20, p => {
      p.rect(1, 1, 32, 18, '#1f3f7a');
      p.rect(2, 2, 30, 16, '#f6f0dc');
      const c = '#1f3f7a';
      /* too small to read, but it's the right shape */
      for (const [x, y, w] of [
        [5, 5, 24],
        [12, 9, 10],
        [5, 12, 23]
      ])
        for (let i = 0; i < w; i++) if ((i + y) % 5 !== 4) p.rect(x + i, y, 1, y === 9 ? 1 : 3, c);
      p.rect(30, 17, 3, 2, '#8a4a26');
      p.rect(31, 15, 2, 2, '#b9682f');
    });
  /* smaller still, to go on the gate */
  Q.tiny = () =>
    thing(27, 15, p => {
      p.rect(1, 1, 25, 13, '#1f3f7a');
      p.rect(2, 2, 23, 11, '#f6f0dc');
      for (const [x, y, w, h] of [
        [4, 3, 19, 3],
        [10, 7, 7, 1],
        [4, 9, 18, 3]
      ])
        for (let i = 0; i < w; i++) if ((i + y) % 4 !== 3) p.rect(x + i, y, 1, h, '#1f3f7a');
      p.rect(23, 12, 3, 2, '#8a4a26');
    });
  /* a note, in crayon, that's been folded into four */
  Q.note = (s, W = 146) => {
    const rows = [];
    let row = '';
    for (const w of s.split(' ')) {
      if (row && wide(row + ' ' + w) > W - 22) {
        rows.push(row);
        row = w;
      } else row = row ? row + ' ' + w : w;
    }
    rows.push(row);
    const h = rows.length * 13 + 18,
      p = paper(W, h);
    p.rect((W >> 1) - 1, 0, 1, h, '#fffaea');
    p.rect(W >> 1, 0, 1, h, '#d9c89c');
    p.rect(0, (h >> 1) - 1, W, 1, '#fffaea');
    p.rect(0, h >> 1, W, 1, '#d9c89c');
    p.rect(W >> 1, 0, W >> 1, h, '#c9b277', 0.1);
    p.rect(0, h >> 1, W, h, '#c9b277', 0.1);
    grain = 0;
    rows.forEach((r, i) => says(p, r, 11, 9 + i * 13, WAX.blue));
    /* one corner's curled over, and there's a thumb of jam */
    for (let j = 0; j < 10; j++) for (let i = 0; i < 10 - j; i++) p.d[((h - 1 - j) * W + W - 1 - i) * 4 + 3] = 0;
    for (let j = 0; j < 9; j++) p.rect(W - 10, h - 10 + j, 9 - j, 1, j ? '#e2d3ad' : '#fffaea');
    p.oval(9, h - 9, 4, 3, '#d9402f', 0.35);
    return p.outline(INK);
  };
  /* what he was really reading. A cat with a suitcase, waving, and two friends who aren't going anywhere */
  Q.book = () =>
    thing(74, 98, o => {
      const p = new Px(74, 98);
      const L = globalThis.WORDS.half.book;
      p.rect(3, 3, 68, 86, '#a83a6b');
      p.rect(3, 3, 65, 84, '#f291b5');
      p.rect(3, 3, 5, 84, '#d9648f');
      p.rect(8, 3, 1, 84, '#fbc4d8');
      p.rect(68, 4, 2, 84, '#fffaf0');
      p.rect(5, 87, 65, 2, '#fffaf0');
      for (let i = 0; i < 26; i++) {
        const x = 11 + rnd(i, 1, 44) * 54,
          y = 6 + rnd(i, 2, 44) * 76;
        p.rect(x, y, 2, 2, '#fbc4d8');
      }
      /* a round window, and a road going off over the hills */
      const RX = 27,
        RY = 24,
        CY = 57;
      p.oval(38.5, CY + 1, RX + 1.6, RY + 1.6, '#c9507f');
      p.oval(38.5, CY, RX + 1.6, RY + 1.6, '#fff6df');
      for (let y = 30; y < 84; y++)
        for (let x = 9; x < 68; x++) {
          if (hypot((x + 0.5 - 38.5) / RX, (y + 0.5 - CY) / RY) >= 1) continue;
          const far = 58 + sin(x * 0.12 + 1) * 3,
            near = 66 + sin(x * 0.09 + 3.6) * 3,
            way = abs(x - (57 - (y - 58) * 0.2 - sin((y - 58) * 0.35) * 2.4)) < 0.8 + (y - 58) * 0.13;
          p.set(
            x,
            y,
            y < far
              ? y < 44
                ? '#8fd0ea'
                : y < 52
                  ? '#a9dcef'
                  : '#d2eef6'
              : way && y > far
                ? '#f0d9a2'
                : y < near
                  ? y < far + 1
                    ? '#c3ea88'
                    : '#8ccb5d'
                  : y < near + 1
                    ? '#a5d684'
                    : '#62a94f'
          );
        }
      p.oval(20, 45, 4, 4, '#ffe25e');
      p.oval(19.4, 44.4, 2.6, 2.6, '#fff2a8');
      for (const [x, y, r] of [
        [61, 55, 2.2],
        [58.4, 55.6, 1.7]
      ])
        p.oval(x, y, r * 1.4, r * 0.8, '#ffffff');
      /* a mouse and a duck, who aren't going anywhere. They're the friends */
      const M = ['#6d6a86', '#9794ae', '#c4c2d6', '#e4e3ee', '#ffffff'],
        Y = ['#a86a14', '#d99a24', '#f8c93c', '#ffe27a', '#fff6c8'];
      p.part(
        q => {
          q.oval(16.4, 60, 2.6, 2.6, M[1]);
          q.oval(21.6, 59.6, 2.6, 2.6, M[1]);
          q.oval(16.4, 60.2, 1.4, 1.4, '#f7b0c4');
          q.oval(21.6, 59.8, 1.4, 1.4, '#f7b0c4');
          q.soft([[19, 70, 3.6, 5]], M, { depth: 3 });
          q.soft([[19, 64, 4.2, 3.6]], M, { depth: 3 });
          q.rect(17, 63, 1, 2, INK);
          q.rect(20, 63, 1, 2, INK);
          q.rect(18, 65, 2, 1, '#e8638f');
        },
        INK,
        0.8
      );
      /* Kitty, with a scarf on, a case, and a hanky to wave */
      const T = ['#8a4a1e', '#c47a2f', '#ee9f45', '#f9c274', '#fde3b0'],
        W = ['#c9a27a', '#ead2ac', '#fff3da', '#ffffff', '#ffffff'];
      p.part(
        q => {
          const at = [];
          for (let u = 0; u <= 1; u += 0.05) {
            const X = 44 + sin(u * 2.5) * 8.4,
              Y1 = 76 - u * 13 + sin(u * PI) * 1.6;
            at.push([X, Y1, 1.5]);
          }
          q.soft(
            at.map(([X, Y1, r]) => [X, Y1, r, r]),
            T,
            { depth: 1.6 }
          );
          for (const u of [0.5, 0.72, 0.94]) {
            const [X, Y1] = at[round(u * 20)];
            q.rect(round(X) - 1, round(Y1), 3, 1, T[1]);
          }
        },
        INK,
        0.8
      );
      p.part(
        q => {
          q.soft([[61.6, 72, 4.6, 4]], Y, { depth: 3 });
          q.soft([[65.2, 69.6, 1.6, 1.8, 0.6]], Y, { depth: 1.6 });
          q.soft([[60.2, 66, 3.6, 3.5]], Y, { depth: 3 });
          q.rect(55, 66, 2, 2, '#e8742c');
          q.rect(55, 66, 2, 1, '#ff9a4a');
          q.rect(58, 64, 1, 2, INK);
          q.set(58, 64, '#ffffff');
          q.rect(60, 71, 4, 1, Y[1]);
          q.rect(61, 73, 3, 1, Y[1]);
        },
        INK,
        0.8
      );
      p.part(
        q =>
          q.soft(
            [
              [33.4, 77, 3.8, 2.2],
              [43, 77, 3.8, 2.2]
            ],
            T,
            { depth: 2, bias: 0.1 }
          ),
        INK,
        0.8
      );
      p.part(q => q.soft([[38.3, 69.4, 7.4, 7.4]], T, { depth: 5 }), INK, 0.8);
      p.soft([[38, 71, 4.2, 5]], W, { depth: 3 });
      p.part(q => q.soft([[29.6, 68, 2.1, 4.4, 0.5]], T, { depth: 2 }), INK, 0.8);
      p.part(q => q.soft([[48.6, 59.4, 2.1, 5.2, 0.62]], T, { depth: 2, bias: 0.08 }), INK, 0.8);
      p.part(
        q => {
          for (const d of [-1, 1])
            for (let j = 0; j < 9; j++) {
              const X = 38 + d * (11 - j * 0.3),
                w = 1 + j * 0.8;
              for (let i = -w; i <= w * 0.6; i++) q.set(round(X - d * i * 0.8), 38 + j, T[d < 0 ? 3 : 2]);
              if (j > 2) for (let i = -w * 0.4; i <= w * 0.2; i++) q.set(round(X - d * i * 0.8), 38 + j, '#f2a0a8');
            }
          q.soft([[38.4, 51, 13, 9.4]], T, { depth: 6 });
        },
        INK,
        0.9
      );
      /* her stripes, and a white face */
      for (const [x, y, h] of [
        [38, 42, 5],
        [34, 43, 4],
        [42, 43, 4]
      ])
        p.rect(x, y, 2, h, T[1]);
      for (const [x, d] of [
        [26, 1],
        [50, -1]
      ])
        for (const y of [49, 52]) p.rect(d > 0 ? x : x - 1, y, 3, 1, T[1]);
      p.soft(
        [
          [36, 55, 3.8, 2.8],
          [41, 55, 3.8, 2.8]
        ],
        W,
        { depth: 2.4 }
      );
      for (const x of [31, 44]) {
        p.rect(x, 48, 3, 5, INK);
        p.rect(x, 48, 2, 2, '#ffffff');
        p.set(x + 2, 52, '#6a5a9a');
      }
      p.rect(37, 53, 3, 1, '#e8638f');
      p.set(38, 54, '#c4305f');
      p.set(38, 55, INK);
      p.rect(36, 56, 2, 1, INK);
      p.rect(39, 56, 2, 1, INK);
      p.rect(28, 54, 3, 2, '#f79a86');
      p.rect(47, 54, 3, 2, '#f79a86');
      /* one tear. It's a very sad colouring book */
      p.rect(45, 54, 1, 3, '#5fb4e6');
      p.set(45, 53, '#d5eef7');
      p.part(
        q => {
          q.rect(32, 60, 13, 3, '#d9402e');
          q.rect(32, 60, 13, 1, '#f47a5a');
          q.rect(33, 63, 3, 6, '#d9402e');
          q.rect(33, 63, 1, 6, '#f47a5a');
          q.rect(33, 67, 3, 1, '#ffe25e');
        },
        INK,
        0.8
      );
      p.part(q => q.soft([[52, 53.6, 2.6, 2.6]], T, { depth: 2, bias: 0.15 }), INK, 0.8);
      p.part(
        q => {
          for (let j = 0; j < 8; j++)
            q.rect(
              52 + round(sin(j * 0.9) * 0.8),
              43 + j,
              9 - (j > 5 ? (j - 5) * 2 : 0),
              1,
              j < 1 ? '#ffffff' : '#f4f8fc'
            );
          q.rect(55, 45, 4, 1, '#c9dcec');
          q.rect(54, 47, 5, 1, '#c9dcec');
        },
        INK,
        0.9
      );
      p.part(
        q => {
          q.rect(20, 73, 13, 9, '#8a5a34');
          q.rect(20, 73, 13, 1, '#c78a52');
          q.rect(20, 81, 13, 1, '#5f3a20');
          q.rect(22, 73, 1, 9, '#c78a52');
          q.rect(30, 73, 1, 9, '#5f3a20');
          q.rect(24, 71, 5, 1, '#5f3a20');
          q.rect(24, 72, 1, 1, '#5f3a20');
          q.rect(28, 72, 1, 1, '#5f3a20');
          q.rect(25, 76, 3, 3, '#ffe25e');
          q.set(26, 77, '#d9402e');
        },
        INK,
        0.9
      );
      p.rect(9, 5, 57, 29, '#fffaf0');
      p.rect(9, 5, 57, 1, '#ffffff');
      p.rect(9, 34, 57, 1, '#a83a6b', 0.5);
      L.forEach((t, i) => LL.text(p, t, 37 - (LL.width(t) >> 1), 6 + i * 9, i === 2 ? '#7a4fb0' : '#c4305f'));
      /* his bookmark, sticking out of the top. It's the other half of a map */
      o.rect(50, 1, 11, 10, '#f3e8cc');
      o.rect(50, 1, 11, 1, '#fffaea');
      wax(o, [52, 4, 57, 7], WAX.red, 1);
      wax(o, [57, 4, 52, 7], WAX.red, 1);
      o.outline(INK);
      for (let y = 0; y < 92; y++) for (let x = 0; x < 74; x++) if (p.on(x, y)) o.set(x, y + 6, hexOf(p, x, y));
    });
  if (LL.P) LL.P.kitty = Q.book;

  /* ---------- by the muck heap ---------- */
  const SOIL = ['#4a2c20', '#6a4429', '#8a5a34', '#a5743f', '#c08f58'];
  Q.dirt = w => {
    const p = new Px(w, 18);
    p.oval(w / 2, 9.4, w / 2 - 1, 7.6, SOIL[0]);
    p.oval(w / 2, 8.6, w / 2 - 1.6, 7, SOIL[1]);
    p.oval(w / 2, 7.8, w / 2 - 3, 5.6, SOIL[2]);
    for (let i = 0; i < w * 1.1; i++) {
      const t = rnd(i, 1, 75) * 6.283,
        r = Math.sqrt(rnd(i, 2, 75));
      p.rect(
        round(w / 2 + cos(t) * r * (w / 2 - 5)),
        round(7.8 + sin(t) * r * 5),
        1 + (i % 2),
        1,
        SOIL[[1, 3, 1, 4, 3][i % 5]]
      );
    }
    return p;
  };
  /* seven of them: across, how far forward, and how tall. st is how far they've got: see S.halfFlowers */
  const ROW = [
      [11, 0, 0.84, 0],
      [27, 0, 0.95, 1],
      [42, 1, 1.24, 0],
      [59, 0, 0.9, 1],
      [19, 6, 0.74, 1],
      [35, 7, 0.66, 0],
      [52, 6, 0.78, 0]
    ],
    LEAF = ['#1f4a30', '#2f6b34', '#43854a', '#6bb05a', '#a4d67a'],
    DRY = ['#4f3a22', '#6f5630', '#93774a', '#b39763', '#d2ba86'];
  Q.flowers = (st, snowy) => {
    const p = new Px(74, 88);
    p.blit(Q.dirt(66), 4, 69);
    if (snowy) {
      p.oval(37, 77, 29, 5, '#d3e0ec');
      p.oval(37, 76, 28, 4.2, '#ffffff');
    }
    /* stones all the way round it, and not one of them the same size */
    const round1 = front => {
      for (let i = 0; i < 26; i++) {
        const t = (i / 26) * PI * 2 + 0.1,
          fr = sin(t) > -0.12;
        if (+fr !== front) continue;
        const r = 2.5 + rnd(i, 1, 77) * 0.9,
          x = 37 + cos(t) * 32.4,
          y = 77.4 + sin(t) * 7.4;
        p.part(
          q => {
            q.soft(
              [[x, y, r, r * 0.78]],
              i % 3
                ? ['#5b5866', '#85828f', '#aaa7b1', '#cac8cf', '#efedf0']
                : ['#665b54', '#8d8074', '#b3a694', '#d2c7b4', '#f2ebdc'],
              { depth: 2, seed: i }
            );
            if (snowy) q.rect(round(x - 1.5), round(y - r * 0.78), 3, 1, '#ffffff');
          },
          INK,
          0.8
        );
      }
    };
    round1(0);
    const head = (q, x, y, r, i) => {
      for (let k = 0; k < 14; k++) {
        const t = (k / 14) * PI * 2 + i;
        q.oval(x + cos(t) * r, y + sin(t) * r * 0.94, 2.3, 2.3, k % 2 ? '#e79a16' : '#c9780d');
      }
      for (let k = 0; k < 14; k++) {
        const t = (k / 14) * PI * 2 + i + 0.22;
        q.oval(
          x + cos(t) * (r - 0.8),
          y - 0.4 + sin(t) * (r - 0.8) * 0.94,
          1.8,
          1.8,
          sin(t) < 0.2 ? '#ffe04a' : '#fbc52b'
        );
      }
      q.oval(x, y, r * 0.66, r * 0.64, '#3d2013');
      q.oval(x - 0.4, y - 0.5, r * 0.5, r * 0.48, '#6b3a1e');
      q.oval(x - 0.8, y - 1, r * 0.24, r * 0.22, '#9a5c2c');
    };
    const list = [...ROW.entries()].sort((a, b) => a[1][1] - b[1][1]);
    for (const [i, [x, d, k, side]] of list) {
      const y = 74 + d;
      if (!st) {
        /* a little heap over each of them */
        p.soft([[x + 1, y + 0.6, 3.6, 2.1]], SOIL, { depth: 2, seed: i });
        p.rect(x - 2, y + 3, 6, 1, SOIL[0]);
        continue;
      }
      p.part(
        q => {
          if (st === 1) {
            q.rect(x, y - 4, 1, 5, LEAF[2]);
            q.oval(x - 1.6, y - 4, 2.4, 1.4, LEAF[3]);
            q.oval(x + 2.6, y - 4.6, 2.4, 1.4, LEAF[4]);
            return;
          }
          const H0 = round((st === 2 ? 20 : st === 6 ? 13 + (i % 3) * 5 : 48) * k),
            C = st > 4 ? DRY : LEAF,
            X = j => x + round(sin((j / H0) * 2.2 + i) * 1.2);
          for (let j = 0; j < H0; j++) {
            q.set(X(j), y - j, C[3]);
            q.set(X(j) + 1, y - j, C[1]);
          }
          if (st === 6) return q.rect(X(H0 - 1), y - H0, 2, 1, DRY[4]);
          /* big floppy leaves, one side and then the other */
          const n = st === 2 ? 3 : 4;
          for (let j = 0; j < n; j++) {
            const Y = y - 6 - j * ((H0 - 11) / n),
              s = (j + side) % 2 ? 1 : -1,
              big = (st === 2 ? 3.4 : 5 - j * 0.6) * (st === 5 ? 0.8 : 1);
            q.soft(
              [[X(y - Y) + 0.5 + s * big, Y + (st === 5 ? 2 : 0), big, big * 0.56, s * (st === 5 ? 0.9 : -0.35)]],
              C,
              { depth: 2, seed: j + i }
            );
          }
          const Y = y - H0,
            hx = X(H0 - 1) + 0.5;
          if (st === 2) q.soft([[hx, Y, 2.6, 2.4]], LEAF, { depth: 2 });
          if (st === 3) {
            q.soft([[hx, Y, 4.6, 4.2]], LEAF, { depth: 3 });
            for (const a of [-3, 0, 3]) q.line(hx, Y - 1, hx + a, Y - 5, LEAF[4]);
            q.rect(round(hx) - 1, Y - 4, 3, 2, '#ffe04a');
          }
          if (st === 4) head(q, hx, Y, i === 2 ? 7 : 6 - (i % 2) * 0.5, i);
          if (st === 5) {
            q.oval(hx + 4, Y + 4, 5.4, 4, DRY[1]);
            q.oval(hx + 4, Y + 2.4, 5.2, 2.6, DRY[3]);
            q.oval(hx + 4.4, Y + 5.6, 3.8, 2.4, '#33211a');
            for (let a = -2; a < 4; a++) q.set(round(hx + 3 + a), round(Y + 6), '#6b4a34');
          }
        },
        INK,
        0.75
      );
    }
    round1(1);
    if (st < 2) {
      /* so nobody forgets what's in there */
      p.rect(61, 62, 2, 15, '#d9ab74');
      p.rect(63, 62, 1, 15, '#8f5f38');
      p.rect(55, 51, 15, 13, '#e2d2b2');
      p.rect(55, 51, 14, 12, '#fffaf0');
      for (let k = 0; k < 8; k++)
        p.oval(62 + cos(k * 0.785) * 3.2, 57 + sin(k * 0.785) * 3.2, 1.5, 1.5, k % 2 ? '#f2a51c' : '#ffd21f');
      p.oval(62, 57, 2, 2, '#6b3a1e');
    }
    return p.outline(INK);
  };

  /* your spade: a T on the top, a good ash handle, and an edge that's seen some work */
  Q.spade = () => {
    const p = new Px(30, 104),
      w = LL.WOOD;
    p.rect(5, 2, 20, 5, w[2]);
    p.rect(5, 2, 20, 1, w[4]);
    p.rect(5, 6, 20, 1, w[0]);
    for (const x of [5, 23]) p.rect(x, 2, 2, 5, w[1]);
    for (let y = 7; y < 62; y++) {
      p.rect(12, y, 6, 1, w[2]);
      p.set(12, y, w[4]);
      p.set(13, y, w[3]);
      p.set(17, y, w[0]);
      if (rnd(1, y, 45) > 0.7) p.set(14 + (y % 3), y, w[1]);
    }
    /* the socket, and two rivets */
    p.rect(11, 46, 8, 18, STEEL[1]);
    p.rect(11, 46, 2, 18, STEEL[3]);
    p.rect(17, 46, 2, 18, STEEL[0]);
    p.rect(14, 49, 2, 2, STEEL[4]);
    p.rect(14, 57, 2, 2, STEEL[4]);
    /* the blade */
    for (let y = 62; y < 102; y++) {
      const e = y > 92 ? (y - 92) * 1.1 : 0,
        a = round(4 + e),
        b = round(26 - e);
      for (let x = a; x < b; x++) {
        const u = (x - 4) / 22;
        let c = u < 0.1 ? 3 : u < 0.3 ? 4 : u < 0.42 ? 2 : u < 0.58 ? 1 : u < 0.84 ? 2 : 1;
        if (y > 88 && c > 1) c = min(4, c + 1);
        p.set(x, y, STEEL[c]);
      }
    }
    p.rect(3, 61, 24, 3, STEEL[2]);
    p.rect(3, 61, 24, 1, STEEL[4]);
    p.rect(3, 63, 24, 1, STEEL[0]);
    for (const [x, y, a, b] of [
      [9, 95, 4, 3],
      [19, 98, 4, 2],
      [22, 90, 2, 4]
    ])
      p.oval(x, y, a, b, '#6a4429', 0.75);
    return p.outline(INK);
  };
  /* and Keith's good one, for carrying about */
  Q.spades = () =>
    thing(12, 28, p => {
      const w = LL.WOOD;
      p.rect(3, 1, 6, 2, w[3]);
      p.rect(5, 2, 2, 15, w[2]);
      p.rect(5, 2, 1, 15, w[4]);
      p.rect(3, 16, 6, 9, STEEL[2]);
      p.rect(3, 16, 2, 9, STEEL[4]);
      p.rect(8, 16, 1, 9, STEEL[0]);
      p.rect(4, 25, 4, 1, STEEL[3]);
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
