/* The Lucky Lop: scenery, people, lighting and text for the concept art. Needs art.js first. */
(LL => {
  const { Px, R, rnd, rabbit, shadow, INK } = LL;
  /* ---------- a small alphabet drawn for this project: 7 high, 2 below the line ---------- */
  const G = {},
    def = s =>
      s
        .trim()
        .split(/\n/)
        .forEach(l => {
          const i = l.indexOf(' ');
          G[l.slice(0, i)] = l.slice(i + 1).split('/');
        });
  def(`A 0110/1001/1001/1111/1001/1001/1001
B 1110/1001/1001/1110/1001/1001/1110
C 0111/1000/1000/1000/1000/1000/0111
D 1110/1001/1001/1001/1001/1001/1110
E 1111/1000/1000/1110/1000/1000/1111
F 1111/1000/1000/1110/1000/1000/1000
G 0111/1000/1000/1011/1001/1001/0111
H 1001/1001/1001/1111/1001/1001/1001
I 111/010/010/010/010/010/111
J 0011/0001/0001/0001/0001/1001/0110
K 1001/1001/1010/1100/1010/1001/1001
L 1000/1000/1000/1000/1000/1000/1111
M 10001/11011/10101/10101/10001/10001/10001
N 1001/1101/1101/1011/1011/1001/1001
O 0110/1001/1001/1001/1001/1001/0110
P 1110/1001/1001/1110/1000/1000/1000
Q 0110/1001/1001/1001/1001/1011/0111
R 1110/1001/1001/1110/1010/1001/1001
S 0111/1000/1000/0110/0001/0001/1110
T 11111/00100/00100/00100/00100/00100/00100
U 1001/1001/1001/1001/1001/1001/0110
V 10001/10001/10001/01010/01010/01010/00100
W 10001/10001/10001/10101/10101/11011/10001
X 1001/1001/1001/0110/1001/1001/1001
Y 10001/10001/01010/00100/00100/00100/00100
Z 1111/0001/0010/0100/1000/1000/1111
a 0000/0000/0110/0001/0111/1001/0111
b 1000/1000/1110/1001/1001/1001/1110
c 000/000/011/100/100/100/011
d 0001/0001/0111/1001/1001/1001/0111
e 0000/0000/0110/1001/1111/1000/0111
é 0010/0100/0110/1001/1111/1000/0111
f 011/100/110/100/100/100/100
g 0000/0000/0111/1001/1001/1001/0111/0001/0110
h 1000/1000/1110/1001/1001/1001/1001
i 1/0/1/1/1/1/1
j 01/00/01/01/01/01/01/01/10
k 1000/1000/1001/1010/1100/1010/1001
l 1/1/1/1/1/1/1
m 00000/00000/11110/10101/10101/10101/10101
n 0000/0000/1110/1001/1001/1001/1001
o 0000/0000/0110/1001/1001/1001/0110
p 0000/0000/1110/1001/1001/1001/1110/1000/1000
q 0000/0000/0111/1001/1001/1001/0111/0001/0001
r 000/000/101/110/100/100/100
s 000/000/011/100/010/001/110
t 010/010/111/010/010/010/001
u 0000/0000/1001/1001/1001/1001/0111
v 000/000/101/101/101/101/010
w 00000/00000/10001/10101/10101/10101/01010
x 000/000/101/101/010/101/101
y 0000/0000/1001/1001/1001/1001/0111/0001/0110
z 0000/0000/1111/0001/0110/1000/1111
0 0110/1001/1011/1101/1001/1001/0110
1 010/110/010/010/010/010/111
2 0110/1001/0001/0010/0100/1000/1111
3 1110/0001/0001/0110/0001/0001/1110
4 0010/0110/1010/1010/1111/0010/0010
5 1111/1000/1110/0001/0001/1001/0110
6 0110/1000/1110/1001/1001/1001/0110
7 1111/0001/0010/0010/0100/0100/0100
8 0110/1001/1001/0110/1001/1001/0110
9 0110/1001/1001/0111/0001/0001/0110
. 0/0/0/0/0/0/1
, 00/00/00/00/00/00/01/01/10
! 1/1/1/1/1/0/1
? 0110/1001/0001/0010/0100/0000/0100
' 1/1/0/0/0/0/0
: 0/0/1/0/0/1/0
- 000/000/000/111/000/000/000
/ 001/001/010/010/010/100/100
% 1001/0001/0010/0010/0100/0100/1001
& 0110/1001/1010/0100/1010/1001/0111
+ 000/000/010/111/010/000/000
£ 0011/0100/0100/1110/0100/0100/1111`);
  const width = s => [...s].reduce((n, c) => n + (c === ' ' ? 3 : (G[c] || G['?'])[0].length + 1), -1);
  const text = (p, s, x, y, c, sh) => {
    if (p.text) return p.text(s, x, y, c, sh);
    for (const ch of s) {
      if (ch === ' ') {
        x += 3;
        continue;
      }
      const g = G[ch] || G['?'],
        w = Math.max(...g.map(r => r.length));
      g.forEach((r, j) =>
        [...r].forEach((b, i) => {
          if (b === '1') {
            if (sh) p.set(x + i + 1, y + j + 1, sh);
          }
        })
      );
      g.forEach((r, j) =>
        [...r].forEach((b, i) => {
          if (b === '1') p.set(x + i, y + j, c);
        })
      );
      x += g[0].length + 1;
    }
    return x;
  };

  /* ---------- ground ---------- */
  const SEASON = {
    spring: {
      g: ['#4f8a4b', '#6ba653', '#83ba5c', '#9fcd6b'],
      leaf: ['#7a3f63', '#b0587f', '#dd86a4', '#f4b3c2', '#ffdbe0'],
      fl: ['#fff6d8', '#f7c6d6', '#ffe25e'],
      hedge: 0
    },
    summer: {
      g: ['#3f7f45', '#5b9c4b', '#74b053', '#93c561'],
      leaf: ['#22503f', '#33714a', '#4b9150', '#74b155', '#a5cf68'],
      fl: ['#ffffff', '#ffd400', '#ee4630'],
      hedge: 0
    },
    autumn: {
      g: ['#6d7a3a', '#8b9145', '#a5a550', '#c2ba63'],
      leaf: ['#6b2d2a', '#9d432b', '#cf6a2e', '#e99a3f', '#f8cc63'],
      fl: ['#c9582f', '#e8a13f', '#8b4a2f'],
      hedge: 0
    },
    winter: {
      g: ['#a9bdd2', '#cbd9e6', '#e2ebf2', '#f7fafc'],
      leaf: ['#3f5269', '#6c8299', '#b9c8d6', '#e3ebf1', '#ffffff'],
      fl: ['#ffffff', '#dfe9f2', '#cfdcea'],
      hedge: 1
    }
  };
  const grass = (p, se, x0 = 0, y0 = 0, w = p.w, h = p.h) => {
    const g = SEASON[se].g;
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        const n = Math.sin(x * 0.031 + y * 0.017) + Math.sin(y * 0.053 - x * 0.023 + 2) + Math.sin((x + y) * 0.011);
        const m = n + (rnd(x >> 1, y >> 1, 31) - 0.5) * 0.5;
        p.set(x, y, m > 1.05 ? g[2] : g[1]);
        if (n < -1.25 + ((x + y) % 2) * 0.25) p.set(x, y, g[0], 0.38);
      }
    for (let i = 0; i < (w * h) / 95; i++) {
      const x = x0 + ((rnd(i, 1) * w) | 0),
        y = y0 + ((rnd(i, 2) * h) | 0),
        k = rnd(i, 3);
      if (k < 0.55) {
        p.set(x, y, g[3]);
        p.set(x + 1, y - 1, g[3]);
        p.set(x + 1, y, g[0]);
      } else if (k < 0.93) {
        p.set(x, y, g[0]);
        p.set(x - 1, y - 1, g[0]);
        p.set(x + 1, y - 1, g[3]);
      } else if (se === 'winter') {
        /* no flowers in the snow, just what's left of the grass */
        p.set(x, y, '#8d9a8c');
        p.set(x, y - 1, '#a7b3a2');
        p.set(x - 1, y - 2, '#a7b3a2');
        p.set(x + 1, y - 3, '#c2ccbd');
        p.set(x + 1, y - 1, '#8d9a8c');
        p.set(x + 1, y + 1, g[0]);
      } else {
        const c = SEASON[se].fl[(rnd(i, 4) * 3) | 0];
        p.set(x, y - 1, c);
        p.set(x - 1, y, c);
        p.set(x + 1, y, c);
        p.set(x, y + 1, c);
        p.set(x, y, '#f0b429');
        p.set(x, y + 2, g[0]);
      }
    }
  };
  const path = (p, pts, r, se) => {
    const c =
      se === 'winter' ? ['#8b8ea3', '#b3b8c8', '#cfd4de', '#e6e9ee'] : ['#9a7a58', '#bd9a6c', '#d3b384', '#e5cb9e'];
    const f = (x, y) => {
      let m = 1e9;
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = pts[i],
          [q, s] = pts[i + 1],
          L = (q - a) ** 2 + (s - b) ** 2 || 1,
          t = Math.max(0, Math.min(1, ((x - a) * (q - a) + (y - b) * (s - b)) / L));
        m = Math.min(m, Math.hypot(x - a - t * (q - a), (y - b - t * (s - b)) * 1.25));
      }
      return m + (rnd(x >> 1, y >> 1, 7) - 0.5) * 2.4;
    };
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const d = f(x, y);
        if (d < r)
          p.set(
            x,
            y,
            d > r - 1.6
              ? c[0]
              : d > r - 3
                ? c[1]
                : rnd(x >> 1, y, 5) > 0.93
                  ? c[1]
                  : rnd(x >> 1, y, 6) > 0.95
                    ? c[3]
                    : c[2]
          );
      }
    for (let i = 0; i < 400; i++) {
      const x = (rnd(i, 21) * p.w) | 0,
        y = (rnd(i, 22) * p.h) | 0;
      if (f(x, y) < r - 5) {
        p.oval(x, y, 3, 1.8, c[0]);
        p.oval(x - 0.4, y - 0.6, 2.4, 1.4, c[3]);
      }
    }
  };

  /* ---------- things (each returns a Px and knows where its feet are) ---------- */
  const thing = (w, h, fn) => {
    const p = new Px(w, h);
    fn(p);
    p.outline(INK);
    return p;
  };
  const LEAF = (p, cx, cy, r, ramp, seed, up = 0) => {
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < r * 5; i++) {
        const a = rnd(i, k, seed) * 6.283,
          d = Math.sqrt(rnd(i, k + 9, seed)) * r * (1 - k * 0.16),
          x = cx + Math.cos(a) * d - k * r * 0.14,
          y = cy + Math.sin(a) * d * 0.88 - k * r * 0.2;
        p.soft([[x, y, 3.6 - k * 0.5, 3.1 - k * 0.5]], ramp, {
          depth: 3,
          bias: -0.34 + up + k * 0.2 - ((y - cy) / r) * 0.22
        });
      }
  };
  /* the trunk runs right up inside the leaves, forks, and low clumps of leaf wrap round it, so nothing floats */
  const tree = (se, seed = 1, r = 21) =>
    thing(r * 2 + 14, r * 2 + 24, p => {
      const cx = r + 7,
        cy = r + 5,
        by = p.h - 3,
        L = SEASON[se].leaf,
        bark = ['#38241f', '#553629', '#7b4f35', '#a06f47', '#c2935f'];
      p.soft(
        [
          [cx, (by + cy) / 2, 4.6, (by - cy) / 2 + 3],
          [cx - 4, by - 1, 4.4, 2.6],
          [cx + 4, by - 1, 4.8, 2.4]
        ],
        bark,
        { fur: 1.2, depth: 4 }
      );
      LEAF(p, cx, cy, r, L, seed);
      p.soft([[cx - r * 0.3, cy + r * 0.74, 2, r * 0.3, 0.7]], bark, { depth: 3 });
      p.soft([[cx + r * 0.3, cy + r * 0.72, 2, r * 0.3, -0.7]], bark, { depth: 3 });
      p.soft([[cx, cy + r * 0.95, 3.8, r * 0.3]], bark, { depth: 4, fur: 1 });
      LEAF(p, cx - r * 0.52, cy + r * 0.5, r * 0.42, L, seed + 40);
      LEAF(p, cx + r * 0.54, cy + r * 0.48, r * 0.42, L, seed + 41);
      LEAF(p, cx + r * 0.02, cy + r * 0.42, r * 0.4, L, seed + 42);
      if (se === 'spring' || se === 'summer')
        for (let i = 0; i < 7; i++)
          p.set(
            cx + (rnd(i, seed) - 0.5) * r * 1.6,
            r + (rnd(i, seed + 1) - 0.5) * r * 1.3,
            se === 'summer' ? '#d8ec8d' : '#fffafa'
          );
    });
  const tuft = (se, seed = 1) => {
    const p = new Px(12, 12),
      g = SEASON[se].g;
    for (let i = 0; i < 7; i++) {
      const x = 6 + (rnd(i, seed) - 0.5) * 6;
      p.line(x, 11, x + (rnd(i, seed + 1) - 0.5) * 7, 3 + rnd(i, seed + 2) * 5, i % 2 ? g[0] : g[3]);
    }
    return p;
  };
  const flowers = (se, seed = 1) => {
    const p = new Px(20, 14),
      g = SEASON[se].g;
    for (let i = 0; i < 9; i++) {
      const x = (3 + rnd(i, seed, 8) * 14) | 0,
        y = (3 + rnd(i, seed, 9) * 7) | 0,
        c = SEASON[se].fl[(seed + (i % 3 === 0)) % 3];
      if (se === 'winter') {
        /* last summer's, gone to seed, with a bit of snow on */
        if (i > 3) continue;
        const X = 4 + i * 4 + (x % 2),
          c = i % 2 ? '#a08d74' : '#857158';
        p.line(X, y, X - (i % 3) + 1, 13, c);
        p.set(X - 1, y - 1, c);
        p.set(X + 1, y - 1, c);
        if (i % 3) p.set(X, y - 1, '#ffffff');
        continue;
      }
      p.line(x, y, x, y + 3, g[0]);
      p.rect(x - 1, y - 1, 3, 2, c);
      p.set(x, y - 2, c);
      p.set(x, y - 1, '#f0b429');
    }
    return p;
  };
  /* it sits down on the ground, wider at the bottom than it is at the top */
  const bush = (se, seed = 1, r = 10) =>
    thing(r * 2 + 12, r * 2 + 8, p => {
      const L = se === 'spring' ? SEASON.summer.leaf : SEASON[se].leaf,
        cx = r + 6,
        by = r * 2 + 6;
      LEAF(p, cx, r + 5, r, L, seed);
      /* it's got shoulders, and they're never quite the same */
      for (const q of [-1, 1])
        LEAF(
          p,
          cx + q * r * (0.5 + rnd(q + 2, seed, 12) * 0.12),
          r * 1.5 + 3,
          r * (0.5 + rnd(q + 5, seed, 12) * 0.12),
          L,
          seed + q + 9,
          0.1
        );
      for (let y = by; y < p.h; y++) for (let x = 0; x < p.w; x++) p.hole(x, y);
      for (let x = 0; x < p.w; x++)
        for (let y = by - 2; y < by; y++)
          if (p.on(x, y)) p.set(x, y, y === by - 1 || rnd(x >> 1, y, seed) > 0.4 ? L[0] : L[1]);
      if (se === 'summer' || se === 'spring')
        for (let i = 0; i < 6; i++) {
          const x = r + 6 + (rnd(i, seed) - 0.5) * r * 1.4,
            y = r + 3 + (rnd(i, seed + 3) - 0.5) * r;
          p.rect(x, y, 2, 2, i % 2 ? '#ff8fb0' : '#ffdbe6');
        }
    });
  /* a Peak-style dry stone wall. It's put up a length at a time, and there's no line down the side of one unless the wall stops there:
     ends is 1 for the left, 2 for the right */
  const wall = (len, se, seed = 1, ends = 0) => {
    const w = stones(len, se, seed);
    for (const [end, x] of [
      [1, 0],
      [2, len + 1]
    ])
      if (!(ends & end)) for (let y = 0; y < w.h; y++) w.d[(y * w.w + x) * 4 + 3] = 0;
    return w;
  };
  const stones = (len, se, seed) =>
    thing(len + 2, 20, p => {
      const s = ['#4d4a59', '#6e6a75', '#8f8a8c', '#afa8a0', '#cdc4b4'];
      p.rect(1, 5, len, 14, s[0]);
      for (let y = 0; y < 3; y++) {
        let x = 1 - ((rnd(y, seed) * 5) | 0),
          i = 0;
        while (x < len + 1) {
          const w = 5 + ((rnd(i++, y, seed) * 6) | 0),
            t = 1 + ((rnd(i, y, seed + 5) * 3) | 0);
          for (let b = 0; b < 4; b++)
            for (let a = 0; a < w - 1; a++) {
              const X = x + a;
              if (X < 1 || X > len) continue;
              p.set(X, 6 + y * 4.5 + b, b === 0 ? s[Math.min(4, t + 1)] : b === 3 ? s[t - 1] : s[t]);
            }
          x += w;
        }
      }
      for (let x = 1, i = 0; x < len; i++) {
        const w = 4 + ((rnd(i, 77, seed) * 3) | 0);
        for (let a = 0; a < w - 1 && x + a <= len; a++)
          for (let b = 0; b < 5; b++)
            p.set(
              x + a,
              1 + b + (a === 0 ? 1 : 0),
              se === 'winter' && b < 3 ? '#f7fafc' : b < 1 ? s[4] : b < 3 ? s[3] : s[1]
            );
        x += w;
      }
      if (se !== 'winter')
        for (let i = 0; i < len / 14; i++) {
          const x = 2 + rnd(i, 5, seed) * (len - 4);
          p.rect(x, 8 + rnd(i, 6, seed) * 8, 3, 1, '#7f9a55');
        }
    });
  const WOOD = ['#50301f', '#7a4a2c', '#a3683c', '#c78a52', '#e3b077'];
  const planks = (p, x, y, w, h, ramp = WOOD, v = 1, step = 6) => {
    if (p.planks) return p.planks(x, y, w, h, ramp, v, step);
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const q = v ? i : j,
          a = q % step,
          b = (q / step) | 0;
        p.set(
          x + i,
          y + j,
          a === step - 1
            ? ramp[0]
            : a === 0
              ? ramp[3]
              : rnd(v ? b * 9 + (j >> 3) : i >> 3, v ? a : b * 7 + a, 3) > 0.82
                ? ramp[1]
                : ramp[2]
        );
      }
  };
  /* the logo's letters: chunky red with a black edge, simplified for sign size */
  const logo = (p, cx, y, s = 1) => {
    const big = (str, yy, c, hi) => {
      const w = width(str) * 2 + 2,
        t = new Px(w + 4, 20),
        g = new Px(width(str) + 2, 9);
      text(g, str, 0, 0, c);
      for (let j = 0; j < 9; j++)
        for (let i = 0; i < g.w; i++)
          if (g.on(i, j)) {
            t.rect(i * 2 + 1, j * 2 + 1, 3, 2, c);
          }
      for (let j = 1; j < 18; j++) for (let i = 0; i < t.w; i++) if (t.on(i, j) && !t.on(i, j - 1)) t.set(i, j, hi);
      t.outline('#111111');
      p.blit(t, cx - t.w / 2 + 1, yy);
    };
    big('LUCKY', y, '#ee4630', '#ff8a6e');
    big('LOP', y + 15, '#ee4630', '#ff8a6e');
  };
  const PAINT = {
    wood: ['#6b4030', '#8b5439', '#b27247', '#cf9560', '#e8bb86'],
    sage: ['#3c5247', '#567263', '#7b9a85', '#a3bfa6', '#cfe0c8'],
    sky: ['#3f5f80', '#5b83a8', '#86aeca', '#b0d0e0', '#dceef2'],
    cream: ['#8a7a5c', '#b3a27c', '#dccca2', '#f0e4c2', '#fffaf0'],
    berry: ['#4f1f35', '#763050', '#a14b6f', '#c97595', '#ecabc0'],
    blue: ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc', '#a7d8ee'],
    red: ['#6b1d1b', '#97302a', '#c4453a', '#e0705c', '#ffa48c'],
    sun: ['#8a5a12', '#bd8420', '#ebb52f', '#ffd84f', '#fff0a0'],
    plum: ['#2f2142', '#4a3664', '#6b5190', '#9278b8', '#bfa8dc']
  };
  const ROOF = {
    slate: ['#3e4663', '#566080', '#7280a0', '#93a1ba'],
    clay: ['#6b2d2a', '#94402f', '#b9573c', '#dd8560'],
    moss: ['#2f4a38', '#456a48', '#64895a', '#93b577']
  };
  const shed = (se, o = {}) =>
    thing(118, 116, p => {
      /* the 14 x 8 foot shed */
      planks(p, 8, 44, 102, 66, PAINT[o.wall] || PAINT.wood, 1, 7);
      p.rect(8, 44, 102, 5, '#50301f', 0.45);
      p.rect(8, 106, 102, 4, '#50301f', 0.5);
      const roof = se === 'winter' ? ['#8ea3bd', '#c4d3e2', '#e8eff5', '#ffffff'] : ROOF[o.roof] || ROOF.slate;
      for (let j = 0; j < 40; j++)
        for (let i = 0; i < 112 - 0; i++) {
          const y = 6 + j,
            x = 3 + i,
            row = (j / 6) | 0,
            off = (row % 2) * 5;
          p.set(
            x,
            y,
            j > 37
              ? roof[0]
              : j % 6 === 5
                ? roof[0]
                : (i + off) % 10 === 0
                  ? roof[0]
                  : j % 6 === 0
                    ? roof[3]
                    : rnd(((i + off) / 10) | 0, row, 4) > 0.75
                      ? roof[1]
                      : roof[2]
          );
        }
      p.rect(3, 4, 112, 3, roof[3]);
      p.rect(3, 44, 112, 2, roof[0]);
      const win = (x, y) => {
        p.rect(x, y, 20, 16, '#f4ead2');
        p.rect(x + 2, y + 2, 16, 12, '#4a6b8f');
        p.rect(x + 2, y + 2, 16, 5, '#8fc4e0');
        p.line(x + 4, y + 11, x + 11, y + 3, '#d5eef7');
        p.rect(x + 9, y + 2, 2, 12, '#f4ead2');
        if (LL.glass) LL.glass(p, x + 2, y + 2, 16, 12);
        p.rect(x - 1, y + 16, 22, 5, '#8b4a2f');
        for (let i = 0; i < 7; i++) {
          p.oval(x + 1 + i * 3, y + 15 + (i % 2), 2, 2, ['#ee4630', '#ffd400', '#ff8fb0'][i % 3]);
        }
      };
      win(14, 64);
      win(84, 64);
      p.rect(45, 51, 28, 59, '#f4ead2');
      {
        const d = PAINT[o.door] || PAINT.blue;
        planks(p, 47, 53, 24, 57, d, 1, 6);
        p.rect(47, 78, 24, 2, d[0]);
      }
      p.rect(65, 82, 3, 3, o.door === 'sun' ? '#fff6df' : '#ffd400');
      p.rect(49, 101, 10, 9, '#1b1420');
      p.oval(54, 101, 5, 4.5, '#1b1420');
    });
  const sign = () =>
    thing(66, 52, p => {
      p.rect(9, 30, 4, 20, WOOD[1]);
      p.rect(53, 30, 4, 20, WOOD[1]);
      p.rect(9, 30, 1, 20, WOOD[3]);
      p.rect(53, 30, 1, 20, WOOD[3]);
      p.rect(2, 2, 62, 35, '#fff6df');
      p.rect(2, 2, 62, 2, '#ffffff');
      p.rect(2, 34, 62, 3, '#d9c39a');
      logo(p, 33, 3);
    });
  const fence = (w, h, se) => ({
    back: thing(w + 4, 16, p => rail(p, w, se)),
    front: thing(w + 4, 16, p => rail(p, w, se)),
    side: h
  });
  const rail = (p, w, se) => {
    for (let x = 1; x < w + 1; x += 12) {
      p.rect(x, 2, 4, 13, WOOD[2]);
      p.rect(x, 2, 1, 13, WOOD[4]);
      p.rect(x + 3, 3, 1, 12, WOOD[0]);
      p.rect(x, 1, 4, 1, se === 'winter' ? '#ffffff' : WOOD[4]);
    }
    for (const y of [5, 10]) {
      p.rect(1, y, w, 2, WOOD[3]);
      p.rect(1, y + 2, w, 1, WOOD[0]);
    }
  };
  const post = h =>
    thing(6, h, p => {
      p.rect(1, 1, 4, h - 2, WOOD[2]);
      p.rect(1, 1, 1, h - 2, WOOD[4]);
      p.rect(4, 1, 1, h - 2, WOOD[0]);
    });
  const hutch = se =>
    thing(58, 46, p => {
      planks(p, 4, 14, 50, 28, WOOD, 0, 5);
      p.rect(8, 40, 4, 5, WOOD[0]);
      p.rect(46, 40, 4, 5, WOOD[0]);
      for (let j = 0; j < 14; j++)
        p.rect(
          1,
          2 + j,
          56,
          1,
          se === 'winter' ? (j > 11 ? '#c4d3e2' : '#f7fafc') : j > 11 ? '#2e4a45' : j % 5 === 4 ? '#3c6158' : '#4f7c6e'
        );
      p.rect(7, 19, 25, 18, '#3a2620');
      p.rect(9, 32, 21, 5, '#e3bd62');
      for (let i = 0; i < 9; i++) p.line(9 + i * 2.4, 33, 11 + i * 2.2, 30 + (i % 3), '#f6dc8f');
      for (let x = 7; x < 32; x += 3) p.rect(x, 19, 1, 18, '#b9b3b0', 0.7);
      for (let y = 19; y < 37; y += 3) p.rect(7, y, 25, 1, '#b9b3b0', 0.7);
      p.rect(37, 20, 13, 18, WOOD[1]);
      p.oval(43.5, 31, 5, 7, '#1b1420');
    });
  const bale = () =>
    thing(26, 20, p => {
      p.rect(2, 4, 21, 14, '#d5a946');
      p.rect(2, 4, 21, 5, '#f0cf73');
      for (let i = 0; i < 60; i++)
        p.rect(2 + rnd(i, 1) * 19, 4 + rnd(i, 2) * 13, 2, 1, rnd(i, 3) > 0.5 ? '#b5842f' : '#fae39d');
      p.rect(8, 4, 1, 14, '#ee4630');
      p.rect(17, 4, 1, 14, '#ee4630');
    });
  const barrow = () =>
    thing(36, 24, p => {
      p.oval(27, 18, 4.5, 4.5, '#2b2633');
      p.oval(27, 18, 2, 2, '#a9a3a8');
      p.line(2, 8, 16, 14, WOOD[2]);
      p.line(2, 9, 16, 15, WOOD[0]);
      p.soft([[18, 11, 11, 5.5]], ['#7e221b', '#a93325', '#ee4630', '#ff7a5c', '#ffb39a'], { depth: 5 });
      p.soft([[18, 7, 9, 3.6]], ['#8a6420', '#b5842f', '#d5a946', '#f0cf73', '#fae39d'], { fur: 2.6 });
      p.rect(12, 15, 2, 7, '#3b3547');
    });
  const bowl = () =>
    thing(14, 9, p => {
      p.oval(7, 5, 6, 3, '#6e7487');
      p.oval(7, 4, 6, 2.6, '#e4e8ee');
      p.oval(7, 4, 4.6, 1.7, '#8c93a5');
      p.oval(7, 4.2, 4, 1.3, '#7b8a4c');
    });
  const box = () =>
    thing(30, 24, p => {
      p.rect(2, 6, 26, 16, '#b98a55');
      p.rect(2, 6, 26, 3, '#dcb079');
      p.rect(2, 20, 26, 2, '#8a6038');
      p.oval(15, 18, 6, 6, '#2a1c1c');
      p.rect(9, 18, 12, 4, '#2a1c1c');
    });
  const lamp = () =>
    thing(12, 54, p => {
      p.rect(5, 10, 2, 42, '#3b3547');
      p.rect(3, 50, 6, 2, '#3b3547');
      p.rect(2, 3, 8, 9, '#fff2b0');
      p.rect(2, 2, 8, 2, '#3b3547');
      p.rect(4, 1, 4, 1, '#3b3547');
      p.rect(2, 11, 8, 1, '#3b3547');
    });
  /* raised bed of herbs and greens, grown for the rabbits */
  const bed = se =>
    thing(50, 28, p => {
      p.rect(1, 6, 48, 20, WOOD[2]);
      p.rect(1, 6, 48, 1, WOOD[4]);
      p.rect(1, 21, 48, 5, WOOD[1]);
      p.rect(1, 21, 48, 1, WOOD[3]);
      p.rect(4, 8, 42, 12, se === 'winter' ? '#e2ebf2' : '#4b3029');
      if (se !== 'winter')
        for (let r = 0; r < 3; r++)
          for (let i = 0; i < 6; i++) {
            const x = 8 + i * 7,
              y = 9 + r * 4.4,
              c =
                r === 1
                  ? ['#22503f', '#2f7a4c', '#55a552', '#8ccb5d', '#c3ea88']
                  : ['#33714a', '#4b9150', '#74b155', '#a5cf68', '#d8ec8d'];
            p.soft([[x, y, 3, 2.4]], c, { depth: 3, fur: 1.6 });
            if (r === 0) p.rect(x, y - 3, 2, 2, '#ffd400');
          }
    });
  const washing = () =>
    thing(74, 40, p => {
      p.rect(2, 4, 3, 35, WOOD[2]);
      p.rect(69, 4, 3, 35, WOOD[2]);
      p.rect(2, 4, 1, 35, WOOD[4]);
      for (let x = 4; x < 70; x++) p.set(x, 6 + Math.sin(((x - 4) / 66) * 3.14) * 3, '#e9e4da');
      [
        ['#ee4630', '#a93325'],
        ['#8fd6f5', '#5fa9cf'],
        ['#fff6df', '#d9c9ac'],
        ['#ffd400', '#cf9d17']
      ].forEach(([c, d], i) => {
        const x = 9 + i * 15,
          y = 8 + Math.sin(((x + 2) / 66) * 3.14) * 2;
        p.rect(x, y, 12, 17, c);
        p.rect(x + 9, y, 3, 17, d);
        p.rect(x, y + 14, 12, 1, d);
      });
    });
  const dandelion = () => {
    const p = new Px(14, 12);
    p.line(2, 10, 9, 4, '#3a7a4b');
    p.line(3, 10, 10, 5, '#74b155');
    p.line(4, 8, 4, 5, '#4b9150');
    p.line(6, 8, 9, 9, '#4b9150');
    p.line(7, 6, 6, 3, '#74b155');
    p.oval(11, 3, 2.4, 2.4, '#ffd400');
    p.set(10, 2, '#fff2a0');
    return p.outline(INK);
  };
  /* a handful of everyday greens: spring greens and parsley, tied up */
  const greens = () => {
    const p = new Px(16, 13);
    for (const [x, y, c] of [
      [3, 3, 0],
      [12, 3, 0],
      [5, 2, 1],
      [10, 2, 1],
      [7, 1, 2],
      [8, 4, 2]
    ]) {
      p.line(8, 10, x, y + 1, '#33714a');
      p.soft(
        [[x, y + 1, 2.7, 2.2]],
        ['#22503f', '#2f7a4c', ['#4b9150', '#55a552', '#74b155'][c], '#8ccb5d', '#c3ea88'],
        { depth: 2.4, fur: 1.2 }
      );
    }
    p.rect(7, 8, 3, 1, '#ee4630');
    p.rect(7, 9, 3, 3, '#a5cf68');
    return p.outline(INK);
  };
  const butterfly = c => {
    const p = new Px(7, 6);
    p.rect(0, 0, 3, 3, c);
    p.rect(4, 0, 3, 3, c);
    p.rect(1, 3, 2, 2, c);
    p.rect(4, 3, 2, 2, c);
    p.rect(3, 1, 1, 4, INK);
    return p;
  };
  const tunnel = () =>
    thing(40, 18, p => {
      p.soft([[20, 9, 18, 7.5]], ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc', '#a7d8ee'], { depth: 6 });
      for (let x = 8; x < 34; x += 6) p.line(x, 2, x, 15, '#2f6a94', 0.6);
      p.oval(5, 10, 4, 6, '#17263a');
    });

  /* ---------- people, in the rescue's navy polo ---------- */
  const person = (o = {}) => {
    const {
      skin = ['#8f5645', '#c98766', '#efb68d', '#ffd8b4', '#ffe9d2'],
      hair = ['#2e1a1c', '#54302a', '#7d4a34', '#a86c46', '#cf9660'],
      top = ['#141a33', '#1f2a4d', '#2f3e6b', '#4a5c8d', '#6f82ad'],
      leg = ['#3c3a4a', '#55576d', '#737894', '#949ab2', '#b7bccd'],
      crouch = 0,
      long = 0,
      back = 0,
      logoOn = 1,
      s = 1
    } = o;
    const h = crouch ? 40 : 54,
      y = 0,
      m = a => a.map(e => e.map((v, i) => (i < 4 ? v * s : v))),
      b = (p, X, Y, W, H, c, k) =>
        p.rect(
          Math.round(X * s),
          Math.round(Y * s),
          Math.max(1, Math.round(W * s)),
          Math.max(1, Math.round(H * s)),
          c,
          k
        ),
      sf = (p, a, r, q = {}) => p.soft(m(a), r, { ...q, depth: (q.depth || 4) * s });
    return thing(Math.ceil(28 * s), Math.ceil(h * s), p => {
      if (!crouch) {
        sf(p, [[10.6, 40, 2.9, 7.4]], leg, { depth: 3 });
        sf(p, [[17.4, 40, 2.9, 7.4]], leg, { depth: 3 });
        for (const x of [7.6, 14.6]) {
          b(p, x, 46, 6, 6, '#3a7a4b');
          b(p, x, 46, 6, 1, '#6cb36a');
          b(p, x, 51, 6, 1, '#24503a');
        }
      } else {
        sf(
          p,
          [
            [8.4, 34, 6, 3.8],
            [19.6, 34, 6, 3.8]
          ],
          leg,
          { depth: 3 }
        );
        b(p, 3, 36, 6, 3, '#3a7a4b');
        b(p, 19, 36, 6, 3, '#3a7a4b');
      }
      if (long) sf(p, [[14, 15, 8.4, 9.5]], hair, { depth: 5 });
      p.part(t => sf(t, [[14, 27, 6.6, 7.6]], top, { depth: 4.5 }), null);
      p.part(t => sf(t, [[6.4, 27, 2.4, 6, 0.16]], top, { depth: 3 }), INK, 0.4);
      p.part(t => sf(t, [[21.6, 27, 2.4, 6, -0.16]], top, { depth: 3 }), INK, 0.4);
      p.oval(5.6 * s, 33.4 * s, 1.9 * s, 1.9 * s, skin[2]);
      p.oval(22.4 * s, 33.4 * s, 1.9 * s, 1.9 * s, skin[2]);
      if (logoOn && !back) {
        b(p, 15, 24, 3, 1, '#ee4630');
        b(p, 15, 25, 3, 1, '#ffd400');
      }
      p.part(t => sf(t, [[14, 11.5, 7, 7]], back ? hair : skin, { depth: 6 }), INK, 0.4);
      if (!back) {
        sf(
          p,
          [
            [14, 6.4, 7.6, 4.3],
            [7.6, 9.6, 2.2, 4],
            [20.4, 9.2, 2, 3.6]
          ],
          hair,
          { depth: 4, k: 2, fur: 0.6 }
        );
        for (const x of [10, 16]) {
          b(p, x, 11, 2, 3, '#2a1c28');
          b(p, x, 11, 1, 1, '#ffffff');
        }
        b(p, 9, 15, 2, 1, '#f0948a', 0.7);
        b(p, 17, 15, 2, 1, '#f0948a', 0.7);
        b(p, 13, 16, 2, 1, '#a34f4a');
      }
    });
  };

  /* ---------- light: whole-image tint, then stepped warm glows ---------- */
  const light = (p, tint, glows = [], lift = 0) => {
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const i = (y * p.w + x) * 4;
        if (!p.d[i + 3]) continue;
        let g = 0;
        for (const [gx, gy, r, k = 1] of glows) {
          const q = 1 - Math.hypot(x - gx, (y - gy) * 1.25) / r;
          if (q > 0) g += (Math.ceil(q * 5 + ((x + y) % 2 ? 0.22 : -0.22)) / 5) * k;
        }
        g = Math.min(1, Math.max(0, g));
        const w = [1.12, 0.98, 0.74];
        for (let k = 0; k < 3; k++) {
          const c = p.d[i + k],
            t = c * tint[k] + lift * [8, 10, 26][k],
            l = c * w[k] + 14 * [1.2, 0.8, 0.2][k];
          p.d[i + k] = t + (l - t) * g;
        }
      }
  };
  const deco = (p, ex, sx, base = 150) => {
    const D = base - 150;
    if (ex === 'bunting') {
      const c = ['#ee4630', '#ffd400', '#fff6df', '#8fd6f5', '#ff8fb0'];
      for (let x = sx - 50; x < sx + 52; x++)
        p.set(x, Math.round(D + 83 + Math.sin(((x - sx + 50) / 102) * 3.14) * 6), INK);
      for (let k = 0; k < 9; k++) {
        const x = sx - 45 + k * 11.3,
          Y = Math.round(D + 84 + Math.sin(((x - sx + 50) / 102) * 3.14) * 6);
        for (let j = 0; j < 7; j++) p.rect(Math.round(x - (3.5 - j / 2)), Y + j, Math.max(1, 7 - j), 1, c[k % 5]);
      }
    }
    if (ex === 'lanterns')
      for (let k = 0; k < 6; k++) {
        const x = sx - 42 + k * 17,
          Y = D + 88 + (k % 2) * 3;
        p.rect(x, D + 80, 1, Y - D - 80, INK);
        p.oval(x, Y + 4, 5, 5.4, INK);
        p.oval(x, Y + 4, 4, 4.4, ['#ff8fb0', '#ffd400', '#8fd6f5'][k % 3]);
        p.rect(x - 2, Y + 1, 2, 2, '#ffffff');
      }
  };
  const throne = () =>
    thing(62, 26, q => {
      q.oval(31, 16, 29, 8.6, '#8f2a28');
      q.oval(31, 13, 29, 8.6, '#c4453a');
      q.oval(31, 12, 24, 6, '#e0705c');
      for (const [a, b] of [
        [4, 14],
        [58, 14]
      ])
        q.oval(a, b, 2.6, 2.6, '#ffd400');
    });
  Object.assign(LL, {
    PAINT,
    ROOF,
    deco,
    throne,
    text,
    width,
    SEASON,
    grass,
    path,
    tree,
    bush,
    wall,
    shed,
    sign,
    rail,
    thing,
    post,
    hutch,
    bale,
    barrow,
    bowl,
    box,
    lamp,
    bed,
    washing,
    dandelion,
    greens,
    butterfly,
    tuft,
    flowers,
    tunnel,
    person,
    light,
    logo,
    WOOD,
    planks
  });
})(typeof LL !== 'undefined' ? LL : (globalThis.LL = require('./art.js')));
if (typeof module !== 'undefined') module.exports = globalThis.LL || LL;
