/* The Lucky Lop: a yard that grows, as you see it. The scruffy yard you start with, the proper gate and fence, the paths you wear in the grass, whoever
   stops at the gate for a look, and the morning it all moves on a stage.
   The sums are in js/pieces.js, and what's said is in words/pieces.js.
   Nothing here ever moves anything you've put somewhere yourself */
(LL => {
  const { Px, thing, INK, rnd } = LL,
    W = LL.World,
    M = LL.Main,
    P = LL.Panels,
    UI = LL.UI,
    A = LL.Audio,
    S = globalThis.Sim,
    D = globalThis.LD,
    Ld = LL.Land,
    Gr = LL.Grow,
    { min, max, round, floor, hypot, abs, sin, cos, random } = Math,
    G = () => M.g,
    { btn } = P.h,
    { gbp } = UI;

  /* ---------- what's lying about ---------- */
  const RUST = ['#5a2f2a', '#8f4a3a', '#b8653f', '#d98a55'],
    TIN = ['#5d6577', '#7f8a9c', '#a3aebd', '#c6ced8'],
    OLD = ['#4d4640', '#6f665c', '#91867a', '#b3a898'],
    /* grass that's growing up something. In the winter it's stiff and grey, not white */
    blades = se => (se === 'winter' ? ['#4f6a62', '#6f8a7e', '#8fa89c', '#c9d9dd'] : LL.SEASON[se].g);
  /* there was a bath in it when you got here. Something's living in the plughole end, and it's a dandelion */
  const bath = se =>
    thing(58, 40, p => {
      for (const x of [11, 43]) {
        p.rect(x, 32, 4, 4, TIN[1]);
        p.rect(x - 1, 35, 6, 2, TIN[0]);
      }
      p.soft(
        [
          [28, 23, 23, 11],
          [18, 20, 13, 10],
          [40, 20, 13, 10]
        ],
        ['#8c93a8', '#b9bfcd', '#dfe2ea', '#f4f5f7', '#ffffff'],
        { depth: 7 }
      );
      /* the rim, and what's inside it */
      p.oval(28.5, 13.5, 25, 5.4, '#f4f5f7');
      p.oval(28.5, 13, 25, 4.8, '#ffffff');
      p.oval(28.5, 14, 22, 3.6, '#5a4634');
      p.oval(28.5, 14.8, 20, 2.6, '#3f2f2a');
      p.rect(5, 9, 2, 3, TIN[1]);
      p.rect(4, 7, 5, 2, TIN[2]);
      p.set(4, 7, '#ffffff');
      /* years of rain */
      for (const [x, h] of [
        [14, 9],
        [15, 6],
        [36, 11],
        [37, 7],
        [44, 5]
      ])
        for (let j = 0; j < h; j++) p.set(x, 18 + j, RUST[2], 0.55 - j * 0.03);
      p.line(20, 26, 25, 29, '#8c93a8');
      p.line(25, 29, 24, 32, '#8c93a8');
      const g = blades(se);
      for (let i = 0; i < 13; i++) {
        const x = 11 + i * 2.8,
          h = 4 + rnd(i, 4, 61) * 6,
          l = (rnd(i, 5, 61) - 0.5) * 4;
        for (let j = 0; j < h; j++) p.set(round(x + (l * j) / h), 14 - j, g[j > h - 3 ? 3 : i % 3 ? 1 : 2]);
      }
      if (se !== 'winter')
        for (const [x, y] of [
          [21, 3],
          [33, 5]
        ]) {
          p.line(x, y + 9, x, y + 1, g[2]);
          p.oval(x + 0.5, y + 0.5, 2.6, 2.2, '#f0b429');
          p.oval(x, y, 1.4, 1.2, '#ffe58a');
        }
    });
  /* two tyres, one on the other, and a bit of grass that got there first */
  const tyres = se =>
    thing(40, 34, p => {
      const tyre = (cx, cy) => {
        p.oval(cx, cy + 5, 16, 7, '#1c1f2e');
        p.rect(cx - 16, cy, 32, 5, '#262a3b');
        for (let i = 0; i < 9; i++) p.rect(cx - 15 + i * 3.7, cy + 2 + abs(4 - i) * -0.3 + 3, 1, 4, '#141623');
        p.oval(cx, cy, 16, 7, '#3b4157');
        p.oval(cx - 0.5, cy - 0.6, 14.6, 6, '#4b526b');
        p.oval(cx, cy, 9, 3.7, '#141623');
        p.line(cx - 12, cy - 3, cx - 6, cy - 5, '#727b98');
      };
      tyre(20, 22);
      tyre(18, 13);
      const g = blades(se);
      for (let i = 0; i < 9; i++) {
        const x = 12 + i * 1.6,
          h = 6 + rnd(i, 6, 62) * 6;
        for (let j = 0; j < h; j++) p.set(round(x + ((rnd(i, 7, 62) - 0.5) * 5 * j) / h), 14 - j, g[j > h - 3 ? 3 : 1]);
      }
    });
  /* somebody was going to use these */
  const pallets = se =>
    thing(58, 36, p => {
      const flat = (x, y, w) => {
        for (const a of [0, 0.5, 1]) p.rect(round(x + a * (w - 5)), y + 4, 5, 4, OLD[0]);
        p.rect(x, y, w, 4, OLD[2]);
        p.rect(x, y, w, 1, OLD[3]);
        for (let i = 1; i < 6; i++) p.rect(round(x + (i * w) / 6), y, 1, 4, OLD[0]);
        p.rect(x, y + 8, w, 2, OLD[1]);
      };
      flat(5, 24, 46);
      flat(3, 14, 46);
      flat(9, 4, 44);
      p.rect(50, 5, 2, 1, RUST[2]);
      p.rect(22, 15, 2, 1, RUST[2]);
      /* moss, or snow if there's any about */
      const m = se === 'winter' ? '#f2f5fa' : '#6b8f4a';
      for (let i = 0; i < 16; i++) p.rect(10 + rnd(i, 1, 63) * 38, 4 + (i % 2), 3, 1, m, 0.9);
    });
  /* a wheelbarrow that's done its last trip. The wheel went first */
  const barrow = se =>
    thing(50, 32, p => {
      p.line(4, 8, 20, 17, OLD[1]);
      p.line(4, 9, 20, 18, OLD[2]);
      p.line(5, 13, 20, 22, OLD[0]);
      for (let j = 0; j < 12; j++)
        p.rect(14 + j * 0.9, 9 + j, 30 - j * 1.5, 1, RUST[j < 1 ? 3 : j < 5 ? 2 : j < 9 ? 1 : 0]);
      p.oval(29, 9, 15, 2.6, RUST[0]);
      p.rect(20, 14, 5, 3, '#2f3a5c', 0.7);
      p.rect(33, 12, 3, 5, '#2f3a5c', 0.6);
      p.rect(20, 21, 3, 7, OLD[1]);
      p.oval(41, 26, 5, 3.6, '#262a3b');
      p.oval(41, 25.5, 3, 2, '#7f8a9c');
      const g = blades(se);
      for (let i = 0; i < 8; i++) {
        const h = 4 + rnd(i, 1, 64) * 6;
        for (let j = 0; j < h; j++)
          p.set(round(20 + i * 2.6 + (rnd(i, 2, 64) - 0.5) * j * 0.6), 9 - j, g[j > h - 3 ? 3 : 1]);
      }
    });

  /* what comes up when nobody's looking. n: long grass, grass that's gone to seed, nettles, or docks */
  const weed = (se, n) =>
    thing(40, 34, p => {
      const g = blades(se),
        cold = se === 'winter',
        G = 31,
        stalk = (x, h, l, c, tip) => {
          for (let j = 0; j < h; j++) {
            const t = j / h,
              X = round(x + l * t * t);
            p.set(X, G - j, c);
            if (t < 0.45) p.set(X + 1, G - j, c);
          }
          tip && tip(round(x + l), G - h);
        };
      if (n < 2) {
        for (let i = 0; i < 24; i++) {
          const q = rnd(i, n, 71),
            x = 7 + (i * 26) / 23 + (rnd(i, n, 72) - 0.5) * 3,
            mid = 1 - abs(x - 20) / 18,
            h = 7 + mid * 11 + q * 6;
          stalk(x, h, (x - 20) * 0.5 + (rnd(i, n, 73) - 0.5) * 7, g[i % 5 === 0 ? 3 : i % 3 ? 1 : 2]);
        }
        for (let i = 0; i < (n ? 6 : 2); i++) {
          const x = 12 + i * (n ? 3.2 : 9);
          stalk(x, 20 + rnd(i, n, 74) * 8, (x - 20) * 0.7, g[2], (X, Y) => {
            for (let j = 0; j < 5; j++)
              p.rect(X - (j % 2), Y + j, 2, 1, cold ? '#e4e9ec' : j % 2 ? '#c9a55c' : '#e6cb86');
          });
        }
      } else if (n < 3) {
        const L = cold
          ? ['#41574f', '#5a756a', '#7c978a', '#c9d9dd']
          : se === 'autumn'
            ? ['#4a4a26', '#6d7a3a', '#8b9145', '#b3ae58']
            : ['#1c4634', '#2a6540', '#438548', '#7cb85a'];
        for (const [x, h, l] of [
          [8, 17, -2],
          [32, 19, 3],
          [20, 27, 1]
        ]) {
          stalk(x, h, l, L[1]);
          /* two leaves at a time, with teeth, and hanging down a bit */
          for (let j = 3; j < h + 1; j += 6) {
            const t = j / h,
              X = round(x + l * t * t),
              r = round(6 - t * 2.6);
            for (const q of [-1, 1])
              for (let e = 1; e <= r; e++) {
                const y = G - j - 2 + round((e * e) / 8),
                  w = e < 2 || e === r ? 1 : 3;
                for (let i = 0; i < w; i++) p.set(X + q * e, y + i, L[i === 0 ? 3 : i === 1 ? 2 : 1]);
                if (w > 1 && e % 2) p.set(X + q * e, y + 3, L[0]);
              }
          }
          p.rect(round(x + l) - 1, G - h - 1, 3, 2, L[3]);
          p.set(round(x + l), G - h - 2, L[3]);
        }
      } else {
        const L = cold ? ['#5b6a64', '#7e9187', '#a5b7ad'] : ['#2a6540', '#3f8a4a', '#78b55a'];
        for (const [a, r] of [
          [-1.25, 13],
          [1.25, 13],
          [-0.7, 15],
          [0.75, 14],
          [0.05, 13]
        ])
          p.part(
            t =>
              t.soft(
                [[20 + Math.sin(a) * r * 0.62, G - 2 - Math.cos(a) * r * 0.66, 3.1, r * 0.56, a]],
                [L[0], L[1], L[1], L[2], L[2]],
                { depth: 2.6 }
              ),
            '#1c4634',
            0.8
          );
        for (const [x, h, l] of [
          [18, 26, -4],
          [23, 23, 5]
        ])
          stalk(x, h, l, '#8a4a34', (X, Y) => {
            for (let j = 0; j < 11; j++)
              p.rect(X - 1 + (j % 2) - round((l * j) / 40), Y + j, 3, 1, j % 3 ? '#a4553a' : '#cf8255');
          });
      }
    });

  /* ---------- the hedge, where it gives up ---------- */
  /* it's gone bare here: old twigs, a few leaves still trying, and you can see the field through it. i: which one, so no two are the same */
  const bare = (i, se) =>
    thing(60, 36, p => {
      const W1 = se === 'winter',
        BARK = ['#4a3428', '#6b4d38', '#8a684b', '#a88663'],
        leaf = LL.SEASON[se === 'spring' ? 'summer' : se].leaf,
        tips = [];
      /* one stem, and whatever comes off it */
      const grow = (x, y, a, n, w, k) => {
        for (let j = 0; j < n; j++) {
          x += sin(a);
          y -= cos(a);
          a += (rnd(k + j, i, 71) - 0.5) * 0.34;
          if (y < 9 || x < 4 || x > 55) break;
          p.rect(round(x), round(y), w, 1, BARK[w > 1 ? 1 : 2]);
          if (w > 1) p.set(round(x), round(y), BARK[2 + (j % 5 === 0 ? 1 : 0)]);
          if (w > 0 && j > 3 && rnd(k + j, i, 72) < 0.24)
            grow(
              x,
              y,
              a + (rnd(k + j, i, 73) < 0.5 ? -0.8 : 0.8),
              n * (0.35 + rnd(k + j, i, 74) * 0.25),
              1,
              k + j * 7 + 31
            );
        }
        tips.push([round(x), round(y), k]);
      };
      for (let n = 0; n < 8; n++)
        grow(
          5 + n * 7 + (rnd(n, i, 75) - 0.5) * 4,
          34,
          (rnd(n, i, 76) - 0.5) * 0.7,
          15 + rnd(n, i, 77) * 11,
          n % 3 ? 1 : 2,
          n * 97
        );
      tips.forEach(([x, y, k], n) => {
        if (rnd(k, i, 78) > 0.26 || y > 28) return;
        const c = W1 ? ['#8fa0b8', '#c3d0de', '#f2f7fb'] : [leaf[1], leaf[2], leaf[3]];
        p.oval(x, y, 2.6 + (n % 3) * 0.7, 2.1, c[0]);
        p.oval(x - 0.5, y - 0.7, 1.7, 1.3, c[1]);
        p.set(x - 1, y - 2, c[2]);
      });
      /* a few bits of grass at the bottom of it */
      const g = LL.SEASON[se].g;
      for (let k = 0; k < 9; k++) {
        const x = 5 + k * 6 + rnd(k, i, 64) * 4,
          h = 3 + rnd(k, i, 65) * 4;
        for (let j = 0; j < h; j++) p.set(round(x + ((rnd(k, i, 66) - 0.5) * 4 * j) / h), 34 - j, g[j > h - 3 ? 3 : 2]);
      }
    });
  /* the gate that was here. It's off its top hinge, and Brenda's string is doing the rest */
  const tired = () =>
    thing(46, 34, p => {
      const lean = x => round((x - 4) * 0.26);
      for (const y of [4, 9, 14, 19])
        for (let x = 4; x < 38; x++) {
          p.set(x, y + lean(x), OLD[3]);
          p.set(x, y + 1 + lean(x), OLD[2]);
          p.set(x, y + 2 + lean(x), OLD[1]);
        }
      for (const x of [4, 35]) {
        p.rect(x, 2 + lean(x), 3, 21, OLD[1]);
        p.rect(x, 2 + lean(x), 1, 21, OLD[3]);
      }
      /* one bar's gone, and one's been swapped for a broom handle */
      for (let x = 17; x < 26; x++) for (let j = 0; j < 3; j++) p.hole(x, 14 + j + lean(x));
      p.line(6, 21, 36, 16, '#c4453a');
      p.line(6, 22, 36, 17, '#8f2f2a');
      p.line(1, 6, 7, 5, '#e0c07a');
      p.line(1, 7, 7, 8, '#ffe9a8');
      p.line(1, 9, 7, 7, '#e0c07a');
      p.rect(3, 5, 2, 5, '#ffe9a8');
      p.line(4, 10, 3, 15, '#e0c07a');
    });

  /* ---------- the proper gate and fence ---------- */
  const POST = ['#6b4a3a', '#a87a58', '#d2a878', '#f0d3a4'];
  const post = () =>
    thing(12, 40, p => {
      p.rect(2, 7, 8, 31, POST[1]);
      p.rect(2, 7, 2, 31, POST[2]);
      p.rect(8, 7, 2, 31, POST[0]);
      p.rect(1, 5, 10, 3, POST[2]);
      p.rect(1, 5, 10, 1, POST[3]);
      p.rect(3, 2, 6, 3, POST[2]);
      p.rect(3, 2, 6, 1, POST[3]);
      p.rect(3, 15, 6, 1, POST[0], 0.6);
    });
  /* w long, seen from the front: pickets, two rails, and a rabbit cut out of the middle of every third one */
  const fence = w =>
    thing(w, 30, p => {
      for (const y of [11, 22]) {
        p.rect(0, y, w, 3, '#cdb48c');
        p.rect(0, y, w, 1, '#efdcb4');
      }
      for (let x = 2; x < w - 4; x += 8) {
        p.rect(x, 5, 5, 23, '#efe1c4');
        p.rect(x, 5, 1, 23, '#fffaf0');
        p.rect(x + 4, 5, 1, 23, '#c3a97f');
        p.rect(x + 1, 3, 3, 2, '#efe1c4');
        p.set(x + 2, 2, '#fffaf0');
        p.set(x + 2, 13, '#8a6438');
        p.set(x + 2, 24, '#8a6438');
      }
    });
  /* one picket, with a bit of shadow round it so you can tell it from the next one along */
  const picket = (p, x, y) => {
    p.rect(x - 1, y, 6, 24, '#9a7a58');
    p.rect(x, y + 1, 4, 23, '#efe1c4');
    p.rect(x, y + 1, 1, 23, '#fffaf0');
    p.rect(x + 3, y + 1, 1, 23, '#cdb48c');
    p.rect(x + 1, y, 2, 1, '#fffaf0');
  };
  /* and seen from the end, going away from you */
  const side = h =>
    thing(10, h + 28, p => {
      for (let y = 0; y <= h; y += 9) picket(p, 3, y + 2);
    });
  /* open: 0 shut, 1 on its way, 2 folded right back. The posts aren't quite one behind the other, so you can see its face when it's shut */
  const proper = open =>
    thing(48, 84, p => {
      const n = [20, 29, 29][open],
        down = [48, 27, 0][open],
        slats = open ? 6 : 5,
        at = t => [round(4 + t * n), round(3 + t * down)];
      const rail = k => {
        for (let i = 0; i <= 90; i++) {
          const [x, y] = at(i / 90);
          p.rect(x, y + k, 2, 3, open ? '#b5966a' : '#8a6438');
          if (open) p.rect(x, y + k, 2, 1, '#efdcb4');
        }
      };
      if (open !== 1) [7, 17].forEach(rail);
      for (let i = 0; i < slats; i++) picket(p, ...at(i / (slats - 1)));
      if (open === 1) [6, 16].forEach(rail);
      /* the latch, on the end that opens */
      const [x, y] = at(1);
      p.rect(x + 1, y + 10, 5, 3, INK);
      p.rect(x + 2, y + 10, 2, 1, '#ffd400');
    });
  Gr.gate = se => {
    const p = new Px(150, 74);
    p.blit(fence(46), 0, 30);
    p.blit(fence(46), 104, 30);
    p.blit(post(), 42, 22);
    p.blit(post(), 96, 22);
    const q = proper(2);
    p.blit(q, 53, 31);
    const b = LL.bush(se, 3, 9);
    p.blit(b, 4, 50);
    p.blit(b, 118, 51, 1);
    return p;
  };

  /* ---------- the yard, by how far it's got ---------- */
  const Y = (LL.Yard = { art: { weed, bath, tyres, pallets, barrow, bare, tired, post, fence, side, proper } }),
    is = (Y.is = g => S.yardLook(g)),
    /* where the hedge has given up, along the bottom: [across, which one] */
    GAPS = [
      [214, 0],
      [392, 3],
      [640, 1],
      [858, 2]
    ],
    /* corners nobody's got to yet: [x, y, w, h] */
    ROUGH = [
      [16, 262, 84, 270],
      [100, 420, 210, 112],
      [600, 400, 330, 130],
      [850, 100, 96, 100],
      [16, 100, 92, 96],
      [900, 250, 46, 280],
      [310, 440, 280, 92]
    ];
  Y.lamps = g => (is(g) < 2 ? 2 : 5);
  Y.tufts = g => (is(g) < 2 ? 130 : 66);
  /* paths nobody's widened */
  Y.narrow = (g, l) => (is(g) < 2 ? l.map(([pts, r]) => [pts, max(5, round(r * 0.62))]) : l);
  Y.ground = (p, se, g) => {
    if (is(g) > 1) return;
    const c = LL.SEASON[se].g;
    for (const [x, y, w, h] of ROUGH) {
      const cx = x + w / 2,
        cy = y + h / 2;
      for (let j = y - 10; j < y + h + 10; j++)
        for (let i = x - 10; i < x + w + 10; i++) {
          const d = max(abs(i - cx) / (w / 2 + 6), abs(j - cy) / (h / 2 + 6)),
            q = rnd(i >> 2, j >> 2, 31);
          if (d > 1 || q < 0.3 + max(0, d - 0.7) * 2.2) continue;
          p.set(i, j, c[rnd(i, j >> 1, 32) > 0.5 ? 0 : 1], 0.85);
        }
    }
  };
  /* a bush in the hedge that isn't there any more */
  Y.gap = (g, x, z) => is(g) < 2 && z === 556 && GAPS.some(q => abs(q[0] - x) < 25);

  /* the way in. The old gate leans, and the new one shuts behind you */
  const GX = 16,
    GX2 = 38;
  Y.gate = (sc, put, se, g, spr) => {
    if (!g.own.gate) {
      for (const y of [208, 256])
        put(
          spr('post', () => LL.post(30)),
          14,
          y,
          y,
          4
        );
      if (is(g) < 2)
        put(
          spr('gtired', () => tired()),
          34,
          212,
          207,
          0
        );
      else
        put(
          spr('gate', () => LL.T.gate()),
          32,
          207,
          207,
          0
        );
      return;
    }
    for (const [x, y] of [
      [GX, 206],
      [GX2, 260]
    ])
      put(
        spr('gpost', () => post()),
        x,
        y,
        y,
        5
      );
    for (const [x, y, h] of [
      [GX, 150, 27],
      [GX, 200, 36],
      [GX2, 310, 36]
    ])
      put(
        spr('gside' + h, () => side(h)),
        x,
        y,
        y,
        0
      );
    /* the three ways it can be, each at its own depth: shut, it's across the path, and open, it's out of the way behind you */
    const none = spr('gnone', () => new Px(1, 1)),
      l = [246, 222, 207].map((z, i) => {
        const q = { c: none, on: spr('gprop' + i, () => proper(i)), x: GX - 1, y: 179, z, sh: 0, cx: GX, cy: 207 };
        sc.items.push(q);
        return q;
      });
    sc.gate = { x: GX, l, none, at: 0, on: 0 };
    l[0].c = l[0].on;
    /* and all the way along the bottom. When the long field's yours, it leaves room for that gate */
    const open = Ld.near(g, 'field');
    for (const [a, b] of open
      ? [
          [28, 444],
          [516, 940]
        ]
      : [[28, 940]])
      for (let x = a; x < b; x += 64) {
        const w = min(64, b - x) & ~7;
        if (w > 7)
          put(
            spr('gfence' + w, () => fence(w)),
            x + w / 2,
            551,
            551,
            0
          );
      }
  };

  /* what you'd rather nobody saw. None of it goes near anything you've built or put down */
  const JUNK = [
      ['bath', 760, 452, 46],
      ['tyres', 898, 312, 26],
      ['pallets', 640, 470, 46],
      ['barrow', 196, 452, 30]
    ],
    WEEDS = [
      [30, 284],
      [52, 376],
      [40, 462],
      [84, 524],
      [128, 506],
      [176, 524],
      [262, 520],
      [330, 500],
      [448, 526],
      [520, 512],
      [592, 520],
      [612, 448],
      [676, 508],
      [716, 478],
      [806, 466],
      [742, 526],
      [838, 528],
      [886, 486],
      [926, 446],
      [930, 350],
      [908, 268],
      [872, 190],
      [908, 150],
      [866, 124],
      [36, 178],
      [74, 150],
      [90, 196],
      [40, 126],
      [130, 440],
      [230, 440]
    ];
  Y.put = (sc, put, se, g, spr) => {
    if (is(g) > 1) return;
    const own = g.own,
      busy = (x, y, w, h) =>
        Gr.off(own, x, y) ||
        sc.solids.some(
          s => x + w / 2 > s[0] - 4 && x - w / 2 < s[0] + s[2] + 4 && y > s[1] - 4 && y - h < s[1] + s[3] + 4
        );
    for (const [k, x, y, w] of JUNK) {
      if (busy(x, y, w, 16)) continue;
      put(
        spr('jk' + k + se, () => Y.art[k](se)),
        x,
        y,
        y,
        w >> 1,
        w - 8
      );
    }
    WEEDS.forEach(([x, y], i) => {
      if (busy(x, y, 24, 8)) return;
      const n = i % 4;
      put(
        i % 5 === 4 ? spr('jbr' + n + se, () => Ld.bramble(n, se)) : spr('jwd' + n + se, () => weed(se, n)),
        x,
        y,
        y,
        10
      );
    });
    for (const [x, i] of GAPS)
      put(
        spr('jpt' + i + se, () => bare(i, se)),
        x,
        558,
        555,
        0
      );
  };

  /* ---------- worn into the grass ---------- */
  Y.worn = g => (g.grow && g.grow.trod ? '~' + g.grow.trod : '');
  const DIRT = {
    spring: ['#7fa65a', '#a9a066', '#c0a271', '#d0b182'],
    summer: ['#86a454', '#aca061', '#c2a470', '#d3b482'],
    autumn: ['#a08a4c', '#ab905a', '#b99a6a', '#c9ab7c'],
    winter: ['#b9c1cb', '#aeb0ba', '#a29da3', '#a8987f']
  };
  Y.trod = (x, g, se) => {
    if (!g.grow || !g.grow.trod) return;
    const o = S.trodden(g),
      c = DIRT[se],
      at = (i, j) => (i < 0 || j < 0 ? 0 : o[j * 120 + i] || 0),
      todo = {};
    for (const k in o)
      if (o[k] > 5) {
        const i = k % 120,
          j = floor(k / 120);
        for (const [a, b] of [
          [0, 0],
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1]
        ])
          todo[(j + b) * 120 + i + a] = 1;
      }
    for (const k in todo) {
      const i = k % 120,
        j = floor(k / 120);
      for (let b = 0; b < 8; b++)
        for (let a = 0; a < 8; a++) {
          /* somewhere between the four nearest squares, so it hasn't got corners */
          const u = (a - 3.5) / 8,
            v = (b - 3.5) / 8,
            I = u < 0 ? i - 1 : i,
            J = v < 0 ? j - 1 : j,
            U = u < 0 ? u + 1 : u,
            V = v < 0 ? v + 1 : v,
            w = (at(I, J) * (1 - U) + at(I + 1, J) * U) * (1 - V) + (at(I, J + 1) * (1 - U) + at(I + 1, J + 1) * U) * V,
            X = i * 8 + a,
            Q = j * 8 + b,
            n = rnd(X >> 1, Q >> 1, 7) * 0.6 + rnd(X, Q, 9) * 0.4,
            t = w / 60 - 0.04;
          if (t < n * 0.62) continue;
          const e = t - n * 0.62;
          x.fillStyle = c[e < 0.12 ? 0 : e < 0.3 ? 1 : rnd(X >> 1, Q, 6) > 0.9 ? 3 : 2];
          x.fillRect(X, Q, 1, 1);
        }
    }
  };
  /* how far a spot is from the paths that are there already */
  const onPath = (x, y) => {
    for (const [pts, r] of [...(W.paths || []), ...Ld.ways(G())])
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = pts[i],
          [q, s] = pts[i + 1],
          L = (q - a) ** 2 + (s - b) ** 2 || 1,
          t = max(0, min(1, ((x - a) * (q - a) + (y - b) * (s - b)) / L));
        if (hypot(x - a - t * (q - a), (y - b - t * (s - b)) * 1.25) < r + 1) return 1;
      }
    return 0;
  };

  /* ---------- as you go about ---------- */
  let stepK = -1,
    gazeAt = 0,
    gazed = 0;
  const steps = () => {
    const p = W.player,
      k = S.trodAt(p.x, p.y);
    if (k === stepK) return;
    stepK = k;
    if (!onPath(p.x, p.y)) S.steps[k] = (S.steps[k] || 0) + 1;
  };
  const gate = (sc, dt) => {
    const q = sc.gate;
    if (!q) return;
    const near = n => abs(n.x - q.x) < 56 && n.y > 196 && n.y < 272,
      want = near(W.player) || W.npcs.some(n => (n.where || 'yard') === 'yard' && !n.gaze && near(n)) ? 1 : 0,
      was = q.on;
    q.at = max(0, min(1, q.at + (want ? dt : -dt) * 3.4));
    const on = q.at < 0.2 ? 0 : q.at < 0.8 ? 1 : 2;
    if (on === was) return;
    q.on = on;
    q.l.forEach((p, i) => (p.c = i === on ? p.on : q.none));
    if (!on && hypot(W.player.x - q.x, W.player.y - 230) < 240) A.play('latch');
  };

  /* somebody going past stops for a look. Never when there's anybody real on the way */
  const pick = o => {
      const l = Array.isArray(o) ? o : Object.keys(o);
      return l[(random() * l.length) | 0];
    },
    crowd = () => W.npcs.some(n => (n.where || 'yard') === 'yard' && !n.gaze && n.x < 150);
  /* near enough to hear, and nothing important's in the way of what they say */
  const clear = n => {
    const p = W.player,
      list = document.querySelector('#hud .jobs'),
      r = list && list.getBoundingClientRect(),
      s = UI.view.s,
      y = (n.y - W.cam.y) * s;
    if (UI.busy() || hypot(p.x - n.x, p.y - n.y) > 330 || y < 60) return 0;
    return !r || !r.height || y - 110 * s > UI.at(r.x, r.bottom)[1];
  };
  const gazer = dt => {
    const g = G(),
      n = W.npcs.find(n => n.gaze);
    if (n) {
      if (n.leaving) return;
      n.stay = (n.stay || 0) - (n.there ? dt : 0);
      if (n.there && !n.said && n.stay < 9 && n.stay > 3 && clear(n)) {
        n.said = 1;
        const l = D.ATGATE[is(g)],
          t = l[(g.grow.said = ((g.grow.said || 0) + 1) % l.length)];
        if (
          LL.Hints.say(
            t,
            () => [n.x + 4, n.y - 46],
            () => n.leaving
          )
        )
          n.say = 1;
      }
      if (n.stay < 2) n.say = 0;
      if (n.stay < 0 || crowd() || S.atGate(g)) {
        n.leaving = 1;
        n.say = 0;
        n.path = [[-16, 232]];
        n.then = () => W.gone(n.name);
      }
      return;
    }
    if ((gazeAt -= dt) > 0) return;
    gazeAt = 6;
    const w = S.weather(g).k;
    if (
      gazed === g.day ||
      g.opening < 9 ||
      g.day < 3 ||
      g.min < 570 ||
      g.min > 1020 ||
      w === 'rain' ||
      S.atGate(g) ||
      crowd() ||
      g.out.length ||
      random() > (is(g) < 2 ? 0.05 : 0.09)
    )
      return;
    Y.gaze();
  };
  Y.gaze = () => {
    const g = G();
    gazed = g.day;
    const long = random() < 0.5,
      q = W.person(
        'gaze',
        {
          n: '',
          skin: pick(D.SKIN),
          hair: pick(D.HAIR),
          top: pick(D.TOP),
          style: pick(long ? ['long', 'bun', 'bob', 'pony'] : ['short', 'curly', 'afro'])
        },
        -16,
        232
      );
    q.gaze = 1;
    q.ghost = 1;
    q.sp = 34;
    q.stay = 11;
    q.path = [[g.own.gate ? 9 : 13, 232]];
    q.then = () => {
      q.there = 1;
      q.dir = 'r';
    };
  };
  /* whoever had a clock on the shed hears where it's gone, the first quiet moment there is */
  const back = async g => {
    const [k, n] = g.grow.back,
      run = M.run;
    delete g.grow.back;
    await UI.talk(g.beats.keith ? 'keith' : 'brenda', D.CLOCKBACK[k](gbp(n)));
    if (run === M.run) M.save();
  };
  const st = M.staffTick;
  M.staffTick = dt => {
    st(dt);
    const sc = W.scene;
    if (!G() || !sc || sc.id !== 'yard') return;
    if (!M.cut) steps();
    if (G().grow.back && !M.cut && !UI.busy() && !G().out.length && G().opening >= 9) return back(G());
    gazer(dt);
  };
  const up = W.update;
  W.update = (dt, ...a) => {
    up(dt, ...a);
    if (!W.still && W.scene && W.scene.id === 'yard') gate(W.scene, dt);
  };

  /* ---------- the morning it all moves on ---------- */
  /* the yard as it'd be with that look, w by h, from (x, y) */
  Y.shot = (look, x, y, w, h) => {
    const g = G(),
      was = g.grow.look,
      c = document.createElement('canvas'),
      k = c.getContext('2d');
    c.width = w;
    c.height = h;
    g.grow.look = look;
    const sc = W.yardScene();
    k.drawImage(sc.ground, -x, -y);
    for (const i of sc.items.filter(i => i.c))
      k.drawImage(i.c.canvas ? i.c.canvas() : i.c, round(i.x - x), round(i.y - y));
    g.grow.look = was;
    return c;
  };
  /* ---------- on the big plan: what's still to build, what it costs, and the one after ---------- */
  const name = k => (k === 'spec' ? WORDS.pieces.special : D.SHOP[k].n),
    going = (g, k) => g.build.find(b => b.k === k || (k === 'spec' && S.SPEC.includes(b.k))),
    price = (g, k) =>
      going(g, k) || (k !== 'spec' && S.canBuy(g, k) === WORDS.sim.beingBuilt)
        ? WORDS.pieces.soon
        : k === 'spec'
          ? WORDS.pieces.pickOne(gbp(S.pieceCost(g, k)))
          : gbp(S.pieceCost(g, k));
  P.pieces = g =>
    g.opening < 9
      ? ''
      : S.pieces(g)
          .map(
            k =>
              `<button class="soft piece" data-a="piece" data-v="${k}">${P.siteArt(k === 'spec' ? 'care' : k, 96, 72, 0.6)}<span class="grow">${name(k)}<small>${price(g, k)}</small></span></button>`
          )
          .join('');
  P.pieceNext = g => {
    const n = g.opening < 9 ? null : S.piecesNext(g);
    return n ? `<p class="soft-t">${WORDS.pieces.comesNext(name(n.k), price(g, n.k))}</p>` : '';
  };
  /* tapped. If it's going up you see how it's getting on, and if it isn't you see what it'd be */
  P.piece = k => {
    const b = going(G(), k);
    return b ? P.going(b.k) : P.site(k);
  };
  P.newLook = async () => {
    const g = G(),
      n = g.grow.new,
      q = D.LOOK[n],
      run = M.run;
    g.grow.new = 0;
    if (!q || !q.see) return;
    const at = [0, 106, 960, 456],
      a = Y.shot(n - 1, ...at),
      b = Y.shot(n, ...at);
    W.refresh();
    const h = UI.open({
      title: q.n,
      help: 'grow',
      icon: 'house',
      w: 56,
      close: false,
      html: `<div class="cols then"><div class="shot"></div><div class="gap"><p class="big">${q.see[0]}</p><p>${q.see[1]}</p></div></div>`,
      foot: '<span class="grow"></span>' + btn('close', WORDS.pieces.goOn)
    });
    const box = h.pan.querySelector('.shot'),
      c = document.createElement('canvas'),
      k = c.getContext('2d');
    c.width = at[2];
    c.height = at[3];
    box.append(c);
    k.drawImage(a, 0, 0);
    A.play('morning');
    /* the new one comes in from the gate, the way everybody came this morning */
    const t0 = performance.now(),
      calm = W.calm;
    const step = () => {
      if (!c.isConnected) return;
      const t = calm ? 1 : max(0, min(1, (performance.now() - t0 - 1100) / 2400)),
        x = round(t * at[2]);
      k.drawImage(a, 0, 0);
      if (x) {
        k.drawImage(b, 0, 0, x, at[3], 0, 0, x, at[3]);
        if (t < 1) {
          k.fillStyle = '#fff6df';
          k.fillRect(x, 0, 4, at[3]);
        }
      }
      if (t < 1) requestAnimationFrame(step);
      else A.play('trophy');
    };
    step();
    await h.wait;
    for (const [who, t] of q.then) {
      if (run !== M.run) return;
      await UI.talk(who, [t]);
    }
    M.save();
  };
  const morning = P.morning;
  P.morning = async () => {
    const run = M.run;
    if (G().grow.new) await P.newLook();
    if (run === M.run) return morning();
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
