/* The Lucky Lop: little moments, as you see them. Each is a small thing in the yard with something to say if you walk up to it.
   No message says so. If you never look, nothing is lost */
(LL => {
  const { Px, thing, INK, WOOD, rnd } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    T = LL.T,
    spr = W.spr,
    { min, max, round, floor, sin, cos, PI, hypot, abs, random } = Math,
    G = () => M.g,
    pic = UI.pic;
  /* fur, feathers, wool and snow, each from dark to light */
  const GINGER = ['#7a3d14', '#a8581a', '#d9822b', '#efa24a', '#ffcb85'],
    CREAM = ['#b9a184', '#dcc6a4', '#f3e3c6', '#fdf4e0', '#ffffff'],
    RUST = ['#6b3418', '#98501f', '#c4742f', '#e09a4c', '#f6c684'],
    WOOL = ['#a89e98', '#cfc5b8', '#ece3d2', '#fbf5e6', '#ffffff'],
    FACE = ['#17141f', '#282334', '#3b3547', '#554d60', '#736a7c'],
    DUCK = ['#a99f8e', '#d3c7ae', '#efe5ce', '#fff8e8', '#ffffff'],
    SNOW = ['#9db0c8', '#c3d0e0', '#dfe8f2', '#f3f7fb', '#ffffff'],
    SLUG = ['#5f5a48', '#857e66', '#b0a88c', '#d8d0b0', '#f2ecd4'],
    LAB = ['#241b1a', '#3b2d29', '#574540', '#77625a', '#9a857b'],
    MUG = ['#2f6a94', '#3f86b8', '#5aa5d3', '#8fcbe9'],
    GREEN = ['#1f4a30', '#2f6b34', '#43854a', '#6bb05a', '#a4d67a'],
    /* light, middle and dark, for one leaf at a time */
    LEAFS = [
      ['#ffd45e', '#e9a92f', '#b9761d'],
      ['#f29a4a', '#d4722a', '#96461c'],
      ['#e8705a', '#c4453a', '#8a2a26'],
      ['#c98a4a', '#9a5c2c', '#63361b'],
      ['#ffbe55', '#dd8f36', '#a55a24']
    ];
  /* the garden's birds, a dot at a time */
  const DOT = {
      n: '#96643c',
      d: '#5c3a22',
      h: '#c08a58',
      g: '#8f8b90',
      G: '#b3afb4',
      k: '#241d2b',
      w: '#fbf3e2',
      b: '#dcc7a4',
      o: '#5a4a40',
      f: '#8a5a4a',
      r: '#e25a28',
      R: '#ff8a4c',
      a: '#a9b4bf',
      s: '#1d1925',
      m: '#3b3345',
      l: '#5e556c',
      y: '#ffb52c',
      Y: '#d9851c',
      e: '#ffe27a',
      u: '#25346b',
      U: '#4a61ad',
      t: '#b0402c',
      q: '#6d5b4c',
      Q: '#96806c',
      p: '#a8917a',
      P: '#cdb89f',
      v: '#33283f',
      V: '#5a4b70'
    },
    dots = l => {
      const p = new Px(l[0].length, l.length);
      l.forEach((s, y) => [...s].forEach((c, x) => c !== '.' && p.set(x, y, DOT[c])));
      return p;
    },
    rows = l =>
      thing(l[0].length + 2, l.length + 2, p =>
        l.forEach((s, y) => [...s].forEach((c, x) => c !== '.' && p.set(x + 1, y + 1, DOT[c])))
      ),
    SMALL = {
      spar: [
        '......gGg..',
        '.....ngGgg.',
        '.....nwkkoo',
        '...hnnwkk..',
        '..hdnnwwk..',
        '.ndhdnbww..',
        'dd.ndhbbw..',
        'd...bbbb...',
        '.....f.f...'
      ],
      spar1: ['..hn.......', '..ndn......', '...ndn.gGg.', '.d.hndngwkg', 'dddnhnnwkoo', '...bbbbwk..', '....bbb....'],
      rob: [
        '......nnn..',
        '.....nhnrR.',
        '.....nkrroo',
        '...nharrR..',
        '..nhnarrR..',
        '.dnnnarrr..',
        'dd.nnwwrw..',
        'd...wwww...',
        '.....f.f...'
      ],
      /* a quick flick of the tail */
      rob1: [
        '......nnn..',
        'd....nhnrR.',
        'dd...nkrroo',
        '.dnnharrR..',
        '..nhnarrR..',
        '..nnnarrr..',
        '...nnwwrw..',
        '....wwww...',
        '.....f.f...'
      ],
      black: [
        '.......sss..',
        '......smmks.',
        '......smeksy',
        '......smmsyY',
        '....ssmmss..',
        '..sslmmsss..',
        '.ssmllmsss..',
        'sssmmmsss...',
        'ss..ssss....',
        '.....Y.Y....'
      ],
      black1: [
        '.......sss.y',
        '......smmsyy',
        '......smesY.',
        '......smmsyy',
        '....ssmmss..',
        '..sslmmsss..',
        '.ssmllmsss..',
        'sssmmmsss...',
        'ss..ssss....',
        '.....Y.Y....'
      ],
      /* wings down, and then up */
      bat: [
        '......v...v......',
        '......vvvvv......',
        '....VVvevevVV....',
        '..VVVVvvvvvVVVV..',
        '.vVVVvvvvvvvVVVv.',
        'vVVv...vvv...vVVv',
        'vVv.....v.....vVv',
        'vv.............vv'
      ],
      bat1: [
        'vv.............vv',
        'vVv...v...v...vVv',
        'vVVv..vvvvv..vVVv',
        '.vVVVvvevevvVVVv.',
        '..VVVVvvvvvVVVV..',
        '..v.vVvvvvvVv.v..',
        '.......vvv.......',
        '........v........'
      ],
      swal: [
        'uu.........uuu...',
        '..uuuuuuuuuuukuo.',
        '...uuUUuuuwwwtt..',
        'uuu.UUuuwwwww....',
        '...UUuu..........',
        '..UUu............',
        '..uu.............'
      ],
      swal1: [
        '...uu............',
        '...UUu...........',
        '....UUuu.........',
        'uu...UUuuu.uuu...',
        '..uuuuUUuuuuukuo.',
        '...uuuuuwwwwwtt..',
        'uuu...wwwwww.....'
      ],
      goose: [
        '...............ss.',
        'sw.pppppppppp.sswo',
        '.swpPPqQQqPPPsss..',
        '...ppqQQqPPpps....',
        '.....qQqq.........',
        '....qqq...........',
        '...qq.............'
      ],
      goose1: [
        '....qq............',
        '.....qqq..........',
        '......qQqq........',
        '.......qQQqq...ss.',
        'sw.pppppqQQpp.sswo',
        '.swpPPPPPPPPPsss..',
        '...ppPPPPPPpps....'
      ]
    };
  const catSit = f =>
      thing(29, 30, p => {
        p.soft(
          f
            ? [
                [21, 24, 4, 1.8, -0.5],
                [24.6, 19, 1.8, 4.4, 0.2]
              ]
            : [
                [21, 25, 4.4, 1.8, 0.1],
                [25, 22.4, 1.8, 3.2, -0.2]
              ],
          GINGER,
          { depth: 3, k: 2.4 }
        );
        p.part(
          t =>
            t.soft(
              [
                [12, 18.6, 5.8, 6.6],
                [12, 24, 7.6, 4.2]
              ],
              GINGER,
              { depth: 5, k: 3, fur: 0.3 }
            ),
          INK,
          0.8
        );
        for (const [x, y, w] of [
          [5, 21, 3],
          [5, 24, 3],
          [16, 21, 3],
          [16, 24, 3]
        ])
          p.rect(x, y, w, 1, GINGER[0]);
        p.part(t => t.soft([[12, 20, 2.8, 4.8]], CREAM, { depth: 3, fur: 0.4 }), GINGER[1], 0.7);
        for (const x of [9, 15]) p.part(t => t.soft([[x, 27, 2.4, 1.4]], CREAM, { depth: 2 }), INK, 0.6);
        /* ears, then the rest of the head over the bottom of them */
        for (const s of [-1, 1])
          for (let j = 0; j < 6; j++) {
            const w = 1 + j;
            p.rect(round(12 + s * 4.6 - w / 2), 1 + j, w, 1, GINGER[s < 0 ? 3 : 2]);
            if (j > 1 && j < 5) p.rect(round(12 + s * 4.6 - (w - 2) / 2), 2 + j, max(1, w - 2), 1, '#e59a92');
          }
        p.part(t => t.soft([[12, 9.4, 6.6, 5.2]], GINGER, { depth: 5, fur: 0.3 }), INK, 0.7);
        for (const x of [10, 12, 14]) p.rect(x - (x === 12 ? 0 : 0), 4, 1, x === 12 ? 3 : 2, GINGER[0]);
        p.soft([[12, 12, 3.2, 2.1]], CREAM, { depth: 2 });
        for (const x of [7, 14]) {
          p.rect(x, 8, 3, 2, '#b7d64a');
          p.rect(x, 7, 3, 1, INK);
          p.rect(x + 1, 8, 1, 2, INK);
        }
        p.rect(11, 11, 2, 1, '#e08a8f');
        p.rect(11, 13, 2, 1, '#9a6a4a');
        for (const s of [-1, 1]) p.line(12 + s * 5, 12, 12 + s * 8, 11, '#fff2dc');
      }),
    /* the same cat from the side */
    catWalk = f =>
      thing(41, 30, p => {
        const far = GINGER.map((c, i) => GINGER[max(0, i - 1)]);
        /* the far legs, then the tail, then the rest */
        const leg = (x, d, c) => {
          p.part(
            t =>
              t.soft(
                [
                  [x, 20.4, 2, 3.4],
                  [x + d, 24.4, 1.4, 3.2, d * -0.12]
                ],
                c,
                { depth: 2.4, k: 1.6 }
              ),
            INK,
            0.55
          );
          p.rect(round(x + d - 1), 27, 4, 1, '#fdf4e0');
        };
        leg(12, f ? 2.4 : -1.6, far);
        leg(26, f ? -2 : 2.2, far);
        p.soft(
          [
            [6.4, 13.4, 1.7, 4, -0.5],
            [4.2, 7.4, 1.6, 4.4, 0.1],
            [5.4, 3.4, 1.5, 1.8, 0.7]
          ],
          GINGER,
          { depth: 2.4, k: 2 }
        );
        for (const y of [6, 9]) p.rect(3, y, 3, 1, GINGER[0]);
        p.soft(
          [
            [16.4, 16, 9.6, 4.4],
            [25, 15.4, 4.6, 4.6]
          ],
          GINGER,
          { depth: 5, k: 3, fur: 0.3 }
        );
        for (const [x, h] of [
          [11, 5],
          [15, 5],
          [19, 5],
          [23, 4]
        ]) {
          p.rect(x, 12, 1, h, GINGER[0]);
          p.set(x + 1, 12 + h, GINGER[0]);
        }
        leg(10, f ? -1.8 : 2.2, GINGER);
        leg(24, f ? 2.2 : -1.8, GINGER);
        /* ears, and then her head */
        for (const s of [-1, 1])
          for (let j = 0; j < 5; j++) {
            const w = 1 + j;
            p.rect(round(31.4 + s * 3.4 - w / 2), 3 + j, w, 1, GINGER[s < 0 ? 2 : 3]);
            if (j > 1) p.rect(round(31.4 + s * 3.4 - (w - 2) / 2), 4 + j, max(1, w - 2), 1, '#e59a92');
          }
        p.part(t => t.soft([[31.4, 10.6, 5.4, 4.6]], GINGER, { depth: 5, fur: 0.3 }), INK, 0.7);
        for (const x of [29, 31, 33]) p.rect(x, 6, 1, 2, GINGER[0]);
        p.soft([[34.2, 12.6, 2.2, 1.8]], CREAM, { depth: 2 });
        p.rect(32, 9, 3, 2, '#b7d64a');
        p.rect(32, 8, 3, 1, INK);
        p.rect(33, 9, 1, 2, INK);
        p.rect(35, 11, 2, 1, '#e08a8f');
        p.rect(34, 13, 2, 1, '#9a6a4a');
        p.line(30, 12, 27, 12, '#fff2dc');
      });
  const K = {
    // small pictures, also used in the scrapbook
    hole: () =>
      thing(26, 13, p => {
        p.oval(13, 7, 12, 5.4, '#8a5a34');
        p.oval(13, 7.4, 9, 3.8, '#33211a');
        p.oval(13, 8.4, 6.4, 2, '#17131d');
        p.oval(4, 9, 3.4, 2, '#a9713c');
        p.oval(22, 9.6, 3, 1.8, '#a9713c');
      }),
    spoon: () =>
      thing(16, 7, p => {
        p.oval(4, 3.4, 3.4, 2.4, '#d8dde6');
        p.oval(4, 3, 2, 1.2, '#f7f9fc');
        p.rect(7, 3, 8, 1, '#b9c2cf');
      }),
    glove: () =>
      thing(11, 14, p => {
        p.rect(2, 9, 6, 4, '#a93325');
        p.rect(2, 3, 6, 7, '#ee4630');
        for (let i = 0; i < 3; i++) p.rect(2 + i * 2, 1, 1, 4, '#ff8a6e');
        p.rect(8, 5, 2, 4, '#ee4630');
        p.rect(2, 10, 6, 1, '#ffd400');
      }),
    sparrow: f => rows(f ? SMALL.spar1 : SMALL.spar),
    /* it's caught on the top of a lamp, so it hangs in folds */
    towel: () =>
      thing(26, 24, p => {
        for (let x = 2; x < 24; x++) {
          const u = (x - 13) / 11,
            top = 2 + round(u * u * 3.4),
            end = 19 + round(sin(x * 0.9) * 1.1 - u * 1.6),
            f = sin(x * 0.95 + 0.6);
          for (let y = top; y < end; y++) {
            const s = y - top,
              c = (s > 3 && s < 6) || (s > 10 && s < 13) ? 1 : 0,
              t = f > 0.45 ? 0 : f < -0.5 ? 2 : 1;
            p.set(
              x,
              y,
              [
                ['#ffe45c', '#ffd01f', '#dba21a'],
                ['#ffffff', '#fbf1da', '#d9c9aa']
              ][c][t]
            );
          }
          p.set(x, end, x % 2 ? '#fbf1da' : '#d9c9aa');
        }
      }),
    puddle: () => {
      const p = new Px(56, 18);
      p.oval(28, 9, 26, 7.4, '#4f86a8', 0.75);
      p.oval(26, 8, 21, 5, '#8fc3dc', 0.8);
      p.oval(18, 6.4, 8, 1.4, '#d8eef7', 0.9);
      return p;
    },
    duck: f =>
      thing(27, 20, p => {
        p.soft(
          [
            [11, 13.4, 8.4, 4.6, -0.06],
            [4, 10.4, 3, 2, 0.7]
          ],
          DUCK,
          { depth: 5, k: 3 }
        );
        p.part(t => t.soft([[9.6, 12.4, 5.6, 3, -0.08]], DUCK, { depth: 3, bias: 0.06 }), INK, 0.32);
        for (const [x, y] of [
          [5, 13],
          [7, 14],
          [10, 14]
        ])
          p.rect(x, y, 2, 1, DUCK[1]);
        p.soft(
          [
            [17.6, 9.6, 2.7, 4.6, 0.12],
            [18.8, 5.4, 3.5, 3.1]
          ],
          DUCK,
          { depth: 3, k: 3 }
        );
        p.rect(21, f ? 4 : 5, 4, 1, '#ffb04a');
        if (f) p.rect(21, 5, 3, 1, '#8a2f22');
        p.rect(21, 6, f ? 3 : 4, 1, '#d9771f');
        p.rect(19, 4, 1, 2, INK);
      }),
    mound: () =>
      thing(28, 14, p => {
        p.soft(
          [
            [13, 9, 11, 4],
            [10, 6.6, 6, 3.6],
            [20, 9, 5, 3]
          ],
          SNOW,
          { depth: 4, k: 3 }
        );
        for (const [x, y] of [
          [8, 5],
          [14, 6],
          [19, 8]
        ])
          p.set(x, y, '#ffffff');
      }),
    /* day by day it shrinks a little, and by the end of the week one ear is on the ground */
    snowr: (n = 0) =>
      thing(36, 38, p => {
        const y = n,
          fat = n * 0.7,
          HY = 14.4 + y;
        p.soft(
          [
            [17, 27 + y / 2, 12 + (n > 1 ? 1 : 0), 8.6 - fat],
            [17, 32, 13, 3.4]
          ],
          SNOW,
          { depth: 7, k: 3, fur: 0.4 }
        );
        for (const x of [10.6, 23.4])
          p.part(t => t.soft([[x, 33.4, 3.8, 2.1]], SNOW, { depth: 2, bias: 0.08 }), '#8fa3bd', 0.7);
        p.part(t => t.soft([[17, HY, 8.6 - fat, 7.8 - fat]], SNOW, { depth: 6, fur: 0.4 }), '#8fa3bd', 0.75);
        for (const s of n > 1 ? [-1] : [-1, 1])
          p.part(
            t => t.soft([[17 + s * (9 - fat), HY + 3.2, 3, 8 - fat, s * -0.12]], SNOW, { depth: 3, seed: 3 }),
            '#8fa3bd',
            0.8
          );
        if (n > 1) p.soft([[30, 34.4, 4.4, 1.8]], SNOW, { depth: 2 });
        /* bits of coal, a carrot end, and some twigs */
        for (const x of [13, 20]) {
          p.rect(x, HY - 2, 2, 3, '#2a2136');
          p.set(x, HY - 2, '#7a7f96');
        }
        p.rect(16, HY + 1, 3, 2, '#e8762b');
        p.rect(16, HY + 1, 2, 1, '#ffa552');
        for (const s of [-1, 1]) {
          const X = s < 0 ? 12 : 21,
            Y = round(HY) + (n > 1 && s > 0 ? 1 : 0);
          p.rect(X - (s < 0 ? 2 : 0), Y + 1, 3, 1, '#7a4a2a').rect(X - (s < 0 ? 2 : 0), Y + 4, 3, 1, '#7a4a2a');
          p.set(X + s * 3 + (s < 0 ? 0 : 0), Y, '#7a4a2a');
        }
      }),
    prints: () => {
      const p = new Px(360, 130);
      for (let i = 0; i < 46; i++) {
        const a = -PI / 2 + (i / 46) * PI * 2,
          x = 180 + cos(a) * 166,
          y = 66 + sin(a) * 54,
          c = '#7d97b8';
        p.oval(x, y, 2.6, 1.3, c, 0.55);
        p.oval(x + 5, y + 2.4, 2.6, 1.3, c, 0.55);
        p.oval(x + 8, y - 1, 1.4, 0.9, c, 0.5);
      }
      return p;
    },
    robin: f => rows(f ? SMALL.rob1 : SMALL.rob),
    balloon: () =>
      thing(17, 36, p => {
        p.oval(8, 8, 7, 7.6, '#c4332a');
        p.oval(7.4, 7.4, 6, 6.4, '#ee4630');
        p.oval(5, 4.6, 1.8, 2, '#ffb3a4');
        p.rect(7, 15, 3, 2, '#c4332a');
        for (let i = 0; i < 17; i++) p.set(8 + round(sin(i / 3) * 1.4), 18 + i, '#5b4a5e');
      }),
    note: () =>
      thing(8, 10, p => {
        p.oval(2, 7, 1.8, 1.4, '#ffd400');
        p.rect(3, 1, 1, 6, '#ffd400');
        p.rect(4, 1, 3, 1, '#ffd400');
        p.rect(6, 2, 1, 2, '#ffd400');
      }),
    lolly: () =>
      thing(11, 19, p => {
        p.oval(5, 5, 3.6, 4, '#fff6df');
        p.oval(4.4, 4, 2.2, 2.2, '#ffffff');
        for (let j = 0; j < 8; j++) p.rect(2 + j * 0.45, 8 + j, 7 - j * 0.9, 1, j % 2 ? '#d9a463' : '#c0833f');
        p.rect(7, 0, 2, 6, '#7a4326');
      }),
    apple: () =>
      thing(12, 13, p => {
        p.oval(5.5, 7, 4.6, 4.2, '#c4332a');
        p.oval(4.6, 6, 3, 2.6, '#ee4630');
        p.rect(3, 5, 1, 1, '#ffb3a4');
        p.oval(9.6, 6.6, 1.8, 2, '#fff2c8');
        p.rect(5, 1, 1, 3, '#6b3a1e');
        p.oval(7.6, 2.2, 1.8, 1, '#5fa75a');
      }),
    /* f: 1 is a pair of ears and not much else, 2 is her looking at you */
    leaves: f =>
      thing(64, 40, p => {
        const at = (x, y, i) => {
          const [a, b, c] = LEAFS[i % LEAFS.length],
            s = rnd(i, 7, 91) < 0.5;
          p.rect(x, y, 4, 2, b);
          p.rect(x + (s ? 0 : 1), y, 3, 1, a);
          p.set(x + (s ? 4 : -1), y + (s ? 1 : 0), b);
          p.rect(x + 1, y + 2, 2, 1, c);
        };
        p.soft(
          [
            [32, 31, 27, 7.4],
            [32, 24, 18, 9],
            [30, 18, 9, 6]
          ],
          ['#5a2814', '#7f3d1c', '#a55a24', '#c97a2e', '#e09a40'],
          { depth: 8, k: 6, fur: 0.8 }
        );
        for (let i = 0; i < 135; i++) {
          const a = rnd(i, 1, 91) * PI,
            d = Math.sqrt(rnd(i, 2, 91));
          at(round(30 + cos(a) * 25 * d), round(35 - sin(a) * 21 * d), i);
        }
        if (f) {
          /* her head and no more of her, with the leaves up to her chin */
          const v = LL.rabbit('ivy', 'front', 0.8, { eyes: f > 1 ? 'open' : 'half' }),
            y = f > 1 ? 3 : 9;
          let top = 0;
          while (top < v.h && ![...Array(v.w).keys()].some(x => v.on(x, top))) top++;
          for (let j = 0; j < 25; j++)
            for (let x = 0; x < v.w; x++) {
              const i = ((j + top) * v.w + x) * 4,
                X = x + 32 - (v.w >> 1);
              if (v.d[i + 3]) for (let k = 0; k < 4; k++) p.d[((j + y) * p.w + X) * 4 + k] = v.d[i + k];
            }
          for (let i = 0; i < 64; i++) {
            const x = round(12 + rnd(i, 3, 91) * 37);
            at(x, min(36, round(y + 21 + abs(x - 30) * 0.12 + rnd(i, 4, 91) * 7)), i + 3);
          }
          at(34, y, 1);
        }
      }),
    hat: () =>
      thing(20, 12, p => {
        p.oval(10, 8, 9, 3, '#5c3f7d');
        p.oval(10, 6, 5.8, 4.6, '#7a559f');
        p.oval(8.6, 4, 3, 1.8, '#a385c4');
        p.rect(4, 7, 12, 1.6, '#ffd400');
      }),
    /* they've got to show up on a path that's nearly the same colour */
    snail: () => {
      const p = thing(20, 16, p => {
        p.soft(
          [
            [8, 12.6, 6.6, 1.6],
            [14, 11.4, 2.6, 2.2, -0.5],
            [16, 9.2, 2.1, 2.5]
          ],
          SLUG,
          { depth: 2, k: 2 }
        );
        p.rect(1, 13, 2, 1, SLUG[2]);
        p.part(
          t => {
            t.soft([[7.8, 7.4, 5.4, 5.2]], ['#5c3118', '#8a4f22', '#bd7a3e', '#e0a868', '#f8d8a4'], { depth: 4 });
            for (let i = 0; i < 34; i++) {
              const a = i * 0.36,
                r = 0.4 + i * 0.115;
              t.set(round(7.8 + cos(a) * r - 0.5), round(7.4 + sin(a) * r * 0.96 - 0.5), '#8a4f22');
            }
            t.rect(5, 3, 2, 1, '#fff0cf');
          },
          INK,
          0.9
        );
        p.set(17, 9, INK);
      });
      for (const [x, d] of [
        [15, -1],
        [17, 1]
      ]) {
        p.line(x, 6, x + d, 3, '#5f5a48');
        p.set(x + d, 2, INK);
      }
      return p;
    },
    web: () => {
      const p = new Px(34, 26),
        c = '#f4fbff';
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * PI * 2;
        p.line(17, 13, 17 + cos(a) * 15, 13 + sin(a) * 11.6, c);
      }
      for (let r = 1; r < 5; r++)
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * PI * 2,
            b = ((i + 1) / 9) * PI * 2;
          p.line(17 + cos(a) * 3.4 * r, 13 + sin(a) * 2.7 * r, 17 + cos(b) * 3.4 * r, 13 + sin(b) * 2.7 * r, c);
          if ((i + r) % 3 === 0) p.oval(17 + cos(a) * 3.4 * r, 13 + sin(a) * 2.7 * r, 1.1, 1.1, '#bfe6f7');
        }
      return p;
    },
    drawing: () =>
      thing(24, 19, p => {
        p.rect(1, 1, 22, 17, '#fffaf0');
        p.rect(3, 9, 5, 5, '#a9682f');
        p.rect(2, 8, 7, 1, '#4a5c74');
        p.oval(15, 10, 5, 5.4, '#9a949b');
        p.oval(11, 8, 1.6, 3.8, '#77717a');
        p.oval(19, 8, 1.6, 3.8, '#77717a');
        p.rect(13, 8, 1, 1, INK);
        p.rect(17, 8, 1, 1, INK);
        p.rect(2, 15, 20, 1, '#6cb36a');
        p.oval(4, 4, 1.8, 1.8, '#ffd400');
        p.rect(11, 0, 2, 2, '#ee4630');
      }),
    lamb: f =>
      thing(32, 30, p => {
        p.soft(
          [
            [16, 23, 12, 7],
            [7, 18, 4.4, 4.4],
            [25, 18, 4.4, 4.4],
            [11, 14, 4.4, 4],
            [21, 14, 4.4, 4]
          ],
          WOOL,
          { depth: 5, k: 2, fur: 0.9 }
        );
        for (const s of [-1, 1]) {
          p.part(
            t => t.soft([[16 + s * 8.6, 10 + (f ? 2 : 0), 4.4, 2, s * (f ? 0.6 : 0.25)]], FACE, { depth: 2 }),
            INK,
            0.8
          );
          p.line(16 + s * 7, 10 + (f ? 1 : 0), 16 + s * 10, 10.6 + (f ? 3 : 0), '#a8747c');
        }
        p.part(
          t =>
            t.soft(
              [
                [16, 11, 5, 5.4],
                [16, 15.6, 3.6, 3.6]
              ],
              FACE,
              { depth: 5 }
            ),
          INK,
          0.8
        );
        p.part(
          t =>
            t.soft(
              [
                [16, 4.6, 4.6, 2.8],
                [12.4, 6, 2.4, 2.1],
                [19.6, 6, 2.4, 2.1]
              ],
              WOOL,
              { depth: 3, k: 1.6, fur: 0.6 }
            ),
          INK,
          0.45
        );
        for (const x of [12, 18]) {
          p.rect(x, 9, 3, 3, '#f6ecd4');
          p.rect(x + (x < 16 ? 1 : 0), 10, 2, 2, INK);
          p.set(x + (x < 16 ? 1 : 0), 10, '#ffffff');
        }
        p.set(14, 16, INK);
        p.set(17, 16, INK);
        p.rect(15, 18, 2, 1, INK);
      }),
    mug: () =>
      thing(17, 15, p => {
        /* a cupful of tea, going cold */
        for (let x = 0; x < 10; x++)
          p.rect(2 + x, 4, 1, 9 - (x < 1 || x > 8 ? 1 : 0), MUG[[2, 3, 3, 2, 2, 2, 1, 1, 1, 0][x]]);
        p.rect(12, 5, 2, 1, MUG[2]);
        p.rect(14, 6, 1, 4, MUG[1]);
        p.rect(12, 10, 2, 1, MUG[0]);
        p.oval(7, 4, 5, 1.8, '#fff6df');
        p.oval(7, 4.2, 3.9, 1.1, '#8a4f22');
        p.rect(5, 4, 3, 1, '#c98a4a');
        p.rect(5, 8, 2, 1, '#fff6df');
        p.rect(8, 8, 2, 1, '#fff6df');
        p.rect(5, 9, 5, 1, '#fff6df');
        p.rect(6, 10, 3, 1, '#fff6df');
        p.set(7, 11, '#fff6df');
      }),
    sunfl: () =>
      thing(34, 64, p => {
        const X = j => 16 + round(sin(j / 15) * 1.6),
          x0 = X(47),
          y0 = 13;
        for (let j = 0; j < 48; j++) p.rect(X(j), 62 - j, 1, 1, GREEN[3]).rect(X(j) + 1, 62 - j, 2, 1, GREEN[1]);
        for (const [y, s, b] of [
          [54, 1, 5.4],
          [47, -1, 6.2],
          [40, 1, 5.6],
          [33, -1, 4.8],
          [28, 1, 3.8]
        ])
          p.part(
            t => {
              const x = X(62 - y) + 1.5 + s * b;
              t.soft([[x, y, b, b * 0.52, s * 0.32]], GREEN, { depth: 2.4, seed: y });
              t.line(x - s * b * 0.7, y - 1, x + s * b * 0.6, y + 1, GREEN[1]);
            },
            INK,
            0.6
          );
        /* two rounds of petals, the back ones showing between the front ones */
        const petal = (a, r0, r1, w, c) => {
          for (let r = r0; r < r1; r += 0.5) {
            const b = w * sin(PI * min(1, 0.25 + ((r - r0) / (r1 - r0)) * 0.8));
            for (let q = -b; q <= b; q += 0.5)
              p.set(
                round(x0 + 0.5 + cos(a) * r - sin(a) * q),
                round(y0 - 0.5 + sin(a) * r + cos(a) * q),
                abs(q) > b - 0.6 ? c[1] : c[0]
              );
          }
        };
        for (let i = 0; i < 12; i++) petal((i / 12) * PI * 2, 4, 11.4, 2.3, ['#d98a12', '#b5690b']);
        for (let i = 0; i < 12; i++) {
          const a = ((i + 0.5) / 12) * PI * 2;
          petal(a, 4, 11, 1.9, sin(a) < 0.3 ? ['#ffe04a', '#f0a81e'] : ['#fbc52b', '#d98a12']);
        }
        p.oval(x0 + 1, y0, 5.6, 5.4, '#3d2013');
        p.oval(x0 + 0.6, y0 - 0.5, 4.4, 4.2, '#6b3a1e');
        for (let i = 0; i < 26; i++) {
          const a = i * 2.4,
            r = 0.8 * Math.sqrt(i);
          p.set(round(x0 + 0.4 + cos(a) * r), round(y0 - 0.6 + sin(a) * r), i % 3 ? '#9a5c2c' : '#c98a4a');
        }
      }),
    bee: () =>
      thing(7, 7, p => {
        p.oval(3, 4, 2.4, 1.6, '#ffd400');
        p.rect(2, 3, 1, 3, INK);
        p.rect(4, 3, 1, 3, INK);
        p.rect(2, 1, 3, 2, '#e9f6fc');
      }),
    bbird: f => rows(f ? SMALL.black1 : SMALL.black),
    /* f: 0 and 1 are sitting, with the end of the tail going. 2 and 3 are walking off, tail up */
    cat: f => (f > 1 ? catWalk(f - 2) : catSit(f)),
    hog: () => {
      const p = new Px(120, 60);
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * PI * 3.4,
          r = 1 - i / 60;
        p.oval(60 + cos(a) * 46 * r, 30 + sin(a) * 20 * r, 1.5, 1, '#3a2a22', 0.55);
        p.oval(60 + cos(a) * 46 * r + 3, 30 + sin(a) * 20 * r + 2, 1.5, 1, '#3a2a22', 0.55);
      }
      return p;
    },
    hoglet: () =>
      thing(25, 17, p => {
        p.soft([[14, 9, 9.4, 6.6]], ['#3a2418', '#553725', '#775036', '#9c7049', '#c29a6c'], { depth: 6, fur: 1.2 });
        /* prickles, all lying back */
        for (let i = 0; i < 40; i++) {
          const x = round(7 + rnd(i, 1, 92) * 14),
            y = round(3 + rnd(i, 2, 92) * 9);
          if (!p.on(x + 2, y + 1) || !p.on(x, y)) continue;
          p.line(x, y, x + 2, y - 1, i % 2 ? '#e0c190' : '#2f1c12');
        }
        p.part(
          t =>
            t.soft(
              [
                [6, 11.4, 4.6, 3.2, 0.1],
                [2.8, 12.4, 1.8, 1.5]
              ],
              ['#8d6a4a', '#b38f69', '#d6b78d', '#ecd6b2', '#fbeed4'],
              { depth: 3 }
            ),
          INK,
          0.5
        );
        p.rect(1, 11, 2, 2, INK);
        p.rect(6, 10, 2, 2, INK);
        p.set(6, 10, '#ffffff');
        for (const x of [8, 12, 17]) p.rect(x, 15, 3, 1, '#b38f69');
      }),
    kite: () =>
      thing(26, 42, p => {
        for (let j = 0; j < 22; j++) {
          const w = j < 9 ? j * 1.1 : (22 - j) * 0.78;
          p.rect(round(13 - w), j + 1, max(1, round(w)), 1, j < 9 ? '#ee4630' : '#4a90bd');
          p.rect(13, j + 1, max(1, round(w)), 1, j < 9 ? '#ffd400' : '#6cb36a');
        }
        for (let i = 0; i < 18; i++) p.set(13 + round(sin(i / 2.6) * 4), 23 + i, '#fff6df');
        for (const i of [4, 10, 16]) p.rect(11 + round(sin(i / 2.6) * 4), 23 + i, 4, 2, '#ff8fb0');
      }),
    bat: f => dots(f ? SMALL.bat1 : SMALL.bat),
    /* he's old, and he's gone grey round the mouth. f: which feet are down */
    dog: f =>
      thing(41, 29, p => {
        const leg = (x, up, c) => {
          p.part(
            t =>
              t.soft(
                [
                  [x, 20, 2.2, 3.6],
                  [x + (up ? 1 : 0), 24, 1.7, 3]
                ],
                c,
                { depth: 2.4, k: 2 }
              ),
            INK,
            0.6
          );
          p.rect(round(x - 1 + (up ? 1 : 0)), 26 - (up ? 1 : 0), 4, 1, c[1]);
        };
        const far = LAB.map((c, i) => LAB[max(0, i - 1)]);
        leg(13, f, far);
        leg(28, !f, far);
        /* a slow tail */
        p.soft([[5.4, f ? 11.4 : 12.6, 4.4, 1.6, f ? 0.5 : 0.15]], LAB, { depth: 2 });
        p.soft(
          [
            [17, 14, 11, 5.4, 0.02],
            [27, 13.4, 5.4, 5.8, -0.2]
          ],
          LAB,
          { depth: 6, k: 4, fur: 0.3 }
        );
        leg(9.6, !f, LAB);
        leg(24.6, f, LAB);
        p.soft([[29.4, 10, 3.6, 4.6, 0.5]], LAB, { depth: 4, k: 3 });
        p.part(t => t.soft([[31.6, 7.6, 4.9, 4.4]], LAB, { depth: 5, fur: 0.3 }), LAB[0], 0.5);
        p.soft(
          [
            [35.6, 9.8, 3.2, 2.5],
            [33.6, 11, 2.2, 1.7]
          ],
          ['#7b7377', '#a19a9b', '#c6bfbf', '#e3dedc', '#f7f4f1'],
          { depth: 3 }
        );
        p.rect(37, 7, 3, 2, INK);
        p.set(37, 7, '#6b6678');
        p.rect(34, 12, 4, 1, '#5a4a4c');
        p.rect(33, 6, 2, 2, INK);
        p.set(33, 6, '#ffffff');
        p.rect(33, 4, 2, 1, '#c6bfbf');
        p.part(t => t.soft([[28.8, 9, 2.2, 4.6, 0.12]], far, { depth: 2.6 }), INK, 0.8);
        /* his collar, and the tag on it */
        for (let j = 0; j < 7; j++) p.rect(27 + (j >> 1), 11 + j - (j >> 2), 2, 1, j < 2 ? '#ee6a50' : '#c4332a');
        p.rect(31, 17, 2, 2, '#ffd400');
      }),
    hen: f =>
      thing(29, 28, p => {
        const y = f ? 1 : 0;
        /* tail feathers, one behind another */
        for (const [x, r, c] of [
          [3.6, -0.75, 0],
          [6, -0.45, 1],
          [8.6, -0.2, 0]
        ])
          p.part(
            t =>
              t.soft(
                [[x, 8.6, 2.1, 5.4, r]],
                c
                  ? ['#4a2412', '#6f3719', '#96501f', '#b96c2c', '#d99048']
                  : ['#231a26', '#352a38', '#4d3f50', '#6b5b6c', '#8d7c8c'],
                { depth: 2.4 }
              ),
            INK,
            0.7
          );
        for (const x of [12, 16]) {
          p.rect(x, 21, 1, 4, '#e8912c');
          p.rect(x - 1, 25, 4, 1, '#e8912c');
        }
        p.soft(
          [
            [12.4, 15.4, 8, 6],
            [18, 13.6 + y, 4.6, 4.8]
          ],
          RUST,
          { depth: 6, k: 4, fur: 0.3 }
        );
        p.part(t => t.soft([[10.8, 15, 5.2, 3.4, 0.12]], RUST, { depth: 3, bias: -0.12 }), INK, 0.45);
        for (const [a, b] of [
          [7, 16],
          [9, 17],
          [12, 17],
          [10, 15]
        ])
          p.rect(a, b, 2, 1, RUST[1]);
        for (const [a, b] of [
          [17, 17],
          [19, 15],
          [15, 19]
        ])
          p.set(a, b + y, RUST[4]);
        const [hx, hy] = f ? [23, 19] : [20.6, 6];
        p.soft(
          f
            ? [
                [20.4, 15.4, 3, 4, -0.9],
                [hx, hy, 2.9, 2.7]
              ]
            : [
                [19.6, 10, 3, 5, 0.12],
                [hx, hy, 3, 2.8]
              ],
          RUST,
          { depth: 3, k: 3 }
        );
        for (const [a, b] of f
          ? [
              [-3, -4],
              [-1, -5],
              [1, -4]
            ]
          : [
              [-3, -4],
              [-1, -5],
              [1, -4]
            ])
          p.rect(round(hx + a), round(hy + b), 2, 3, b < -4 ? '#ff6a52' : '#e23b2c');
        p.rect(round(hx + 2.4), round(hy), 3, 1, '#ffb84a');
        p.rect(round(hx + 2.4), round(hy) + 1, 2, 1, '#c9771d');
        p.rect(round(hx + 0.6), round(hy) + 2, 2, 3 - (f ? 1 : 0), '#d9332a');
        p.rect(round(hx), round(hy) - 1, 2, 2, INK);
        p.set(round(hx), round(hy) - 1, '#ffffff');
      }),
    swift: f => rows(f ? SMALL.swal1 : SMALL.swal),
    goose: f => rows(f ? SMALL.goose1 : SMALL.goose),
    sun: () => {
      const p = new Px(104, 46);
      for (let y = 0; y < 46; y++)
        for (let k = 0; k < 2; k++)
          p.rect(round(24 - y * 0.5 + k * 40), y, 36, y > 21 && y < 25 ? 0 : 1, '#ffe9a0', 0.3);
      return p;
    },
    zed: () => {
      const p = new Px(8, 8);
      LL.text(p, 'z', 1, 0, '#fff6df');
      return p;
    }
  };
  LL.K = K;
  /* the top of somebody's head, seen over a wall */
  const peep = (look, up) => {
    const q = LL.walker(LL.who(look), 'd', 0, up ? 'wave' : '', 0, 0),
      o = new Px(q.w, 17 + (up ? 0 : 0));
    for (let y = 0; y < o.h; y++)
      for (let x = 0; x < q.w; x++) {
        const i = (y * q.w + x) * 4;
        if (q.d[i + 3] > 80) o.set(x, y, '#' + [0, 1, 2].map(n => q.d[i + n].toString(16).padStart(2, '0')).join(''));
      }
    return o;
  };
  const wide = () => W.scene && W.scene.w > 1100,
    hutOf = r => W.boxOf(W.where(r)).hut,
    bun = r => r && W.buns[r.id],
    hold = (b, pose, x, y, flip) => {
      if (!b) return;
      b.hops = [];
      b.hidden = 0;
      b.x = x;
      b.y = y;
      b.pose = pose;
      b.t = 2;
      if (flip !== undefined) b.flip = flip;
    },
    drop = b => {
      if (b) {
        b.t = 0;
        b.z = 0;
      }
    };
  const ivyTo = (x, y, pose, t = 30) => {
      const b = W.ivy;
      W.ivyBusy = 1;
      b.hops = [];
      b.x = x;
      b.y = y;
      b.pose = pose;
      b.t = t;
      b.flip = 0;
    },
    folk = (e, look, x, y, o = {}) => {
      const id = 'm_' + e.k;
      if (W.npc(id)) return W.npc(id);
      const n = W.person(id, look, o.still ? x : -8, o.still ? y : 234);
      n.face0 = look;
      n.sp = 60;
      Object.assign(n, o.is || {});
      if (!o.still) {
        n.ghost = 1;
        n.path = [[64, 233]];
        n.then = () => {
          n.ghost = 0;
          W.walk(n, x, y, () => {
            n.dir = o.dir || 'd';
          });
        };
      } else n.dir = o.dir || 'd';
      return n;
    };
  const bye = e => {
    const n = W.npc('m_' + e.k);
    if (!n || n.leaving) return;
    n.leaving = 1;
    n.act = '';
    if (!W.scene || W.scene.id !== 'yard') {
      W.gone(n.name);
      return;
    }
    W.walk(n, 60, 234, () => {
      n.ghost = 1;
      n.path = [[-14, 232]];
      n.then = () => W.gone(n.name);
    });
  };

  /* at: where to stand. put: what is there. step: what it does. off: tidy up. All positions are in the yard unless the moment is indoors */
  const flap = (n, t, s = 6) => floor(t * s + n) % 2,
    X = {
      deliv: {
        at: () => [566, 178],
        put: () => [
          [spr('bale', () => LL.bale()), 552, 168, 170, 0],
          [spr('bale', () => LL.bale()), 578, 170, 172, 0],
          [spr('bale', () => LL.bale()), 565, 159, 173, 0]
        ],
        step: () => {
          ivyTo(565, 174, 'loaf');
          W.ivy.z = 17;
          W.ivy.pose = floor(W.t / 3) % 3 ? 'loaf' : 'stand';
        },
        off: () => {
          W.ivy.z = 0;
          W.ivyBusy = 0;
          W.ivy.t = 0;
        },
        clear: () => W.ivyOut
      },
      dig: {
        at: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [q.x0 + 50, q.y1 + 30];
        },
        put: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [[spr('mhole', K.hole), q.x0 + 30, q.y1 + 2, q.y1 - 8]];
        },
        step: (g, e, r) => {
          const b = bun(r),
            q = W.boxOf(r.pen);
          if (!b) return;
          if (floor(W.t / 7) % 2) {
            if (hypot(b.x - q.x0 - 21, b.y - q.y1 + 1) > 6 && !b.hops.length) b.go(q.x0 + 20, q.y1, 0);
            else if (!b.hops.length) {
              b.pose = 'eat';
              b.t = 1;
              b.flip = 0;
              b.dig = 1;
            }
          }
        }
      },
      spoon: {
        at: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [q.x0 + 50, q.y1 + 30];
        },
        put: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [
            [spr('mhole', K.hole), q.x0 + 30, q.y1 + 2, q.y1 - 8],
            [spr('mspoon', K.spoon), q.x0 + 46, q.y1 - 1, q.y1 - 1]
          ];
        }
      },
      glove: { at: () => [30, 226], put: () => [[spr('mglove', K.glove), 14, 183, 258]] },
      wave: {
        at: () => [650, 128],
        put: () =>
          ['femi', 'ash', 'rep', 'callum', 'robin', 'nora'].map((k, i) => [
            spr('mkid' + k, () => peep(k)),
            596 + i * 20 + (i % 2) * 3,
            66,
            60,
            0,
            k
          ]),
        step: (g, e, r, t, L) => {
          L.forEach((q, i) => {
            const up = floor(t * 2.6 + i * 1.7) % 3 === 0;
            q.up = up ? 2 : 0;
            if (i % 2) q.c = spr('mkid' + q.k2 + up, () => peep(q.k2, up));
          });
        }
      },
      tea: {
        at: () => [548, 366],
        step: (g, e, r, t) => {
          const a = W.npc('h_' + e.a),
            b = W.npc('h_' + e.b);
          if (!a || !b) return;
          for (const [n, x, d] of [
            [a, 530, 'r'],
            [b, 566, 'l']
          ]) {
            if (n.tea) {
              if (!n.path) {
                n.dir = d;
                n.act = '';
                n.say = floor(t / 2) % 2 === (d === 'r' ? 0 : 1) ? 1 : 0;
                n.wait = 9;
              }
              continue;
            }
            n.tea = 1;
            n.act = '';
            n.wait = 99;
            n.path = null;
            W.walk(n, x, 356, () => {
              n.dir = d;
            });
          }
        },
        off: (g, e) => {
          for (const k of [e.a, e.b]) {
            const n = W.npc('h_' + k);
            if (n) {
              n.tea = 0;
              n.say = 0;
              n.wait = 0;
            }
          }
        },
        here: (g, e) => W.npc('h_' + e.a) && W.npc('h_' + e.b)
      },
      rhub: {
        who: 'keith',
        at: () => [70, 238],
        step: (g, e) => folk(e, 'keith', 44, 236, { dir: 'r' }),
        off: (g, e) => bye(e)
      },
      spar: {
        at: () => [480, 252],
        put: () =>
          [...Array(7)].map((_, i) => [
            spr('mspar0', K.sparrow),
            452 + rnd(i, 1, 93) * 62,
            232 + rnd(i, 2, 93) * 18,
            0,
            0
          ]),
        step: (g, e, r, t, L, near) => {
          if (near < 46 && !e.fly) {
            e.fly = t;
            A.play('step');
          }
          L.forEach((q, i) => {
            if (e.fly) {
              const u = t - e.fly - i * 0.06;
              if (u < 0) return;
              q.x += (i % 2 ? 1 : -1) * 1.6;
              q.up = u * 90;
              q.z = 900;
              q.c = spr('mspar1', () => K.sparrow(1));
              if (u > 2.6) {
                q.c = spr('nil', () => new Px(1, 1));
                if (u > 12) e.over = 1;
              }
            } else {
              const h = (t * 1.7 + i * 2.3) % 4;
              q.up = h < 0.3 ? sin((h / 0.3) * PI) * 5 : 0;
              if (h < 0.3) q.x += (i % 2 ? 0.5 : -0.5) * sin(t + i);
            }
          });
        },
        tell: 1
      },
      kseat: {
        at: () => [560, 356],
        step: (g, e, r, t) => {
          const n = folk(e, 'keith', 560, 338, { still: 1, dir: 'd', is: { act: 'sit' } });
          n.act = 'sit';
          if (floor(t / 1.7) !== e.zz) {
            e.zz = floor(t / 1.7);
            W.say(572, 300, 'Z', '#fff6df');
          }
        },
        off: (g, e) => bye(e),
        clear: () => !W.npcs.some(n => hypot(n.x - 560, n.y - 340) < 22 && n.name !== 'm_kseat')
      },
      roof: {
        at: (g, e, r) => {
          const [x, y] = hutOf(r);
          return [x, y + 70];
        },
        step: (g, e, r) => {
          const b = bun(r);
          if (!b) return;
          const [x, y] = hutOf(r);
          hold(b, floor(W.t / 4) % 3 === 2 ? 'loaf' : 'stand', x - 4, y + 3, floor(W.t / 5) % 2);
          b.z = 37;
        },
        off: (g, e, r) => {
          const b = bun(r);
          if (b) {
            b.z = 0;
            b.go(b.x + 16, b.y + 14, 0);
          }
        }
      },
      towel: {
        at: () => [410, 262],
        put: () => [[spr('mtowel', K.towel), 411, 214, 252]],
        step: (g, e, r, t, L) => {
          L[0].x = 411 + round(sin(t * 2.2) * 1.2);
        }
      },
      duck: {
        at: () => [748, 286],
        put: g => [
          [spr('mpud', K.puddle), 748, 262, 1.2],
          [spr('mduck0', K.duck), 748, 262, 262],
          ...(g.mom.seen.duck ? [[spr('mduck0', K.duck), 790, 268, 268]] : [])
        ],
        step: (g, e, r, t, L) => {
          const x = 748 + sin(t * 0.5) * 9,
            l = cos(t * 0.5) < 0;
          L[1].x = round(x);
          L[1].c = spr('mduck' + (l ? 'l' : 'r') + (t % 5 < 0.3 ? 1 : 0), () => {
            const q = K.duck(t % 5 < 0.3 ? 1 : 0);
            return l ? flip(q) : q;
          });
          if (t % 5 < 0.02) W.say(x, 244, 'quack', '#fff2b0');
        }
      },
      snow: { at: () => [640, 296], put: () => [[spr('mmound', K.mound), 640, 278, 278]] },
      prints: { at: () => [470, 392], put: () => [[spr('mprints', K.prints), 470, 396, 1.3]] },
      nose: {
        at: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [q.x0 + 30, q.y1 + 30];
        },
        put: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [[spr('mbf0', () => LL.butterfly('#ffffff')), q.x0 + 30, q.y1 - 25, q.y1 + 2]];
        },
        step: (g, e, r, t, L) => {
          const q = W.boxOf(r.pen),
            b = bun(r);
          hold(b, 'front', q.x0 + 30, q.y1 - 8, 0);
          if (b) b.pose = 'front';
          const w = floor(t * 1.4) % 4 === 0;
          L[0].c = w
            ? spr('mbf1', () =>
                new Px(3, 6).rect(0, 0, 1, 5, '#ffffff').rect(1, 1, 1, 4, INK).rect(2, 0, 1, 5, '#e6eef5')
              )
            : spr('mbf0', () => LL.butterfly('#ffffff'));
        },
        off: (g, e, r) => drop(bun(r))
      },
      robin: {
        at: () => [836, 432],
        put: () => [[spr('mrob0', K.robin), 846, 394, 420]],
        step: (g, e, r, t, L) => {
          L[0].c = spr('mrob' + (t % 3 < 0.4 ? 1 : 0), () => K.robin(t % 3 < 0.4 ? 1 : 0));
          L[0].up = t % 4 < 0.25 ? 3 : 0;
        }
      },
      balloon: {
        at: (g, e, r, L) => (L && L[0] ? [L[0].x, L[0].y - 6] : [-99, 0]),
        r: 60,
        put: () => [[spr('mball', K.balloon), 60, 330, 950, 90]],
        step: (g, e, r, t, L) => {
          const q = L[0];
          q.x += 9 * W.dt;
          q.up = 90 + sin(t * 0.8) * 6;
          for (const k in W.buns) {
            const b = W.buns[k];
            if (!b.hidden && !b.hops.length && abs(b.x - q.x) < 160 && !S.isQuar(b.pen)) {
              b.pose = 'stand';
              b.t = 1;
              b.flip = q.x < b.x ? 1 : 0;
            }
          }
          if (q.x > W.scene.w + 30) e.over = 1;
        }
      },
      icevan: {
        at: () => [44, 240],
        put: () => [0, 1, 2].map(i => [spr('mnote', K.note), 6 + i * 9, 214, 900, 0]),
        step: (g, e, r, t, L) => {
          L.forEach((q, i) => {
            const u = (t * 0.5 + i / 3) % 1;
            q.up = u * 34;
            q.x = 8 + i * 8 + round(sin(t * 3 + i * 2) * 4);
          });
          const b = floor(t / 6.5);
          if (b !== e.beat) {
            e.beat = b;
            A.play('icevan');
          }
        }
      },
      apple: { at: () => [566, 520], put: () => [[spr('mapple', K.apple), 578, 512, 540]] },
      leaves: {
        at: () => [350, 520],
        put: () => [[spr('mleaf1', () => K.leaves(1)), 352, 514, 514]],
        step: (g, e, r, t, L, near) => {
          W.ivyBusy = 1;
          W.ivy.hops = [];
          W.ivy.x = -200;
          W.ivy.y = 480;
          const f = near < 60 || t % 6 < 1.4 ? 2 : 1;
          L[0].c = spr('mleaf' + f, () => K.leaves(f));
        },
        off: () => {
          const b = W.ivy;
          b.x = 352;
          b.y = 514;
          W.ivyBusy = 0;
          W.puff && W.sparks(352, 498, 22, ['#d9822b', '#f0b429', '#c4453a']);
          b.go(420, 420, 1);
        },
        clear: () => W.ivyOut
      },
      noses: {
        at: (g, e, r) => {
          const o = S.rabbit(g, e.id2),
            a = W.boxOf(r.pen),
            b = o ? W.boxOf(o.pen) : a;
          return [(max(a.x0, b.x0) + min(a.x1, b.x1)) / 2, max(a.y1, b.y1) + 26];
        },
        step: (g, e, r) => {
          const o = S.rabbit(g, e.id2);
          if (!o) return;
          const a = W.boxOf(r.pen),
            b = W.boxOf(o.pen),
            l = a.x0 < b.x0;
          hold(bun(r), 'side', l ? a.x1 + 4 : a.x0 - 6, a.y1 - 8, l ? 0 : 1);
          hold(bun(o), 'side', l ? b.x0 - 6 : b.x1 + 4, b.y1 - 8, l ? 1 : 0);
        },
        off: (g, e, r) => {
          drop(bun(r));
          drop(W.buns[e.id2]);
        }
      },
      snap: {
        who: 'any',
        at: () => [366, 306],
        step: (g, e) => {
          const n = folk(e, M.famLook((g.day * 7) % 26), 334, 304, { dir: 'u' });
          if (!n.path && !n.leaving && floor(W.t / 3) !== e.fl) {
            e.fl = floor(W.t / 3);
            W.sparks(334, 278, 3, ['#ffffff']);
            A.play('photo');
          }
        },
        off: (g, e) => bye(e)
      },
      news: {
        who: 'fam',
        at: () => [78, 240],
        step: (g, e) => {
          const r = g.gone.find(x => x.id === e.gid);
          if (r) folk(e, M.famLook(r.fam), 50, 236, { dir: 'r' });
        },
        off: (g, e) => bye(e)
      },
      hat: { at: () => [66, 222], put: () => [[spr('mhat', K.hat), 66, 177, 207]] },
      snails: {
        at: () => [650, 242],
        put: () => [
          [spr('msnail', K.snail), 636, 224, 224],
          [spr('msnail', K.snail), 650, 236, 236]
        ],
        step: (g, e, r, t, L) => {
          L[0].x = round(636 + t * 0.32);
          L[1].x = round(650 + t * 0.28 + sin(t * 0.1) * 2);
        }
      },
      web: { at: () => [34, 234], put: () => [[spr('mweb', K.web), 32, 206, 208]] },
      drawing: { at: () => [66, 222], put: () => [[spr('mdraw', K.drawing), 60, 190, 207.5]] },
      lamb: {
        at: () => [838, 116],
        put: () => [[spr('mlamb0', K.lamb), 838, 72, 60]],
        step: (g, e, r, t, L) => {
          L[0].c = spr('mlamb' + (t % 4 < 0.3 ? 1 : 0), () => K.lamb(t % 4 < 0.3 ? 1 : 0));
          if (floor(t / 9) !== e.b) {
            e.b = floor(t / 9);
            if (e.b) W.say(838, 44, 'maa', '#fff6df');
          }
        }
      },
      mug: {
        at: () => [544, 356],
        put: () => [
          [spr('mmug', K.mug), 543, 330, 339],
          [spr('nil', () => new Px(1, 1)), 542, 318, 339.1]
        ],
        step: (g, e, r, t, L) => {
          const f = floor(t * 2.4) % 3;
          L[1].c = spr('msteam' + f, () => {
            const p = new Px(9, 13);
            for (let i = 0; i < 12; i++)
              p.rect(4 + round(sin(i / 2.2 + f * 2.1) * 1.8), i, 1, 1, '#ffffff', 0.25 + i / 24);
            return p;
          });
        }
      },
      bees: {
        at: g => (g.beats.gopen ? [800, 520] : [392, 352]),
        put: g => [0, 1, 2, 3].map(() => [spr('mbee', K.bee), 0, 0, 900]),
        step: (g, e, r, t, L) => {
          const [x, y] = g.beats.gopen ? [800, 502] : [392, 334];
          L.forEach((q, i) => {
            const s = (t * 0.4 + i * 0.7) % 4;
            /* one flower each */
            q.x = round(x + [-16, -5, 5, 16][i] + sin(t * 2.2 + i * 2) * (s < 2 ? 5 : 0.6));
            q.y = round(y - [17, 20, 18, 20][i] + cos(t * 2.8 + i) * (s < 2 ? 5 : 0.8));
          });
        }
      },
      ringer: {
        at: () => [450, 166],
        put: () => [[spr('mbb0', K.bbird), 452, 44, 160]],
        step: (g, e, r, t, L) => {
          const u = t % 7;
          L[0].c = spr('mbb' + (u < 1.1 ? 1 : 0), () => K.bbird(u < 1.1 ? 1 : 0));
          if (floor(t / 7) !== e.b) {
            e.b = floor(t / 7);
            A.play('ring', 0.35);
            W.say(452, 26, 'ring ring', '#fff2b0');
          }
        }
      },
      cat: {
        at: () => [700, 112],
        put: () => [[spr('mcat0', K.cat), 700, 66, 61]],
        step: (g, e, r, t, L, near) => {
          const q = L[0];
          if (near < 44 && !e.off1) e.off1 = t;
          if (e.off1) {
            q.x += 46 * W.dt;
            q.c = spr('mcat' + (2 + flap(0, t, 5)), () => K.cat(2 + flap(0, t, 5)));
            if (t - e.off1 > 3) {
              q.c = spr('nil', () => new Px(1, 1));
              if (t - e.off1 > 12) e.over = 1;
            }
          } else q.c = spr('mcat' + (floor(t * 1.2) % 3 ? 0 : 1), () => K.cat(floor(t * 1.2) % 3 ? 0 : 1));
        },
        tell: 1
      },
      brave: {
        at: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [q.x0 + 30, q.y1 + 30];
        },
        step: (g, e, r, t, L, near) => {
          const q = W.boxOf(r.pen),
            b = bun(r);
          if (!b) return;
          if (near < 120 && !e.come) {
            e.come = 1;
            b.hidden = 0;
            b.go(q.x0 + 30, q.y1 - 6, 0, () => {
              b.pose = 'front';
              b.t = 3;
            });
          } else if (e.come && !b.hops.length) {
            hold(b, 'front', q.x0 + 30, q.y1 - 6, 0);
          }
        },
        off: (g, e, r) => drop(bun(r))
      },
      pillow: {
        at: (g, e, r) => {
          const q = W.boxOf(r.pen);
          return [q.x0 + 50, q.y1 + 30];
        },
        step: (g, e, r) => {
          const o = S.partner(g, r),
            q = W.boxOf(r.pen);
          if (!o) return;
          hold(bun(o), 'loaf', q.x0 + 46, q.y1 - 7, 1);
          hold(bun(r), 'flop', q.x0 + 57, q.y1 - 3, 0);
        },
        off: (g, e, r) => {
          drop(bun(r));
          drop(bun(S.partner(g, r)));
        }
      },
      hedg: { at: () => [864, 446], put: () => [[spr('mhog', K.hog), 868, 462, 1.3]] },
      kite: {
        at: () => [318, 512],
        put: () => [[spr('mkite', K.kite), 312, 486, 501]],
        step: (g, e, r, t, L) => {
          L[0].x = 312 + round(sin(t * 1.6) * 1.4);
        }
      },
      bats: {
        at: () => [552, 268],
        r: 60,
        put: () => [0, 1, 2].map(() => [spr('mbat0', K.bat), 552, 200, 950]),
        step: (g, e, r, t, L) =>
          L.forEach((q, i) => {
            q.x = round(552 + sin(t * (1.3 + i * 0.3) + i * 2) * (60 + i * 14));
            q.y = round(196 + sin(t * (2.1 + i * 0.4) + i) * 26);
            q.c = spr('mbat' + flap(i, t, 9), () => K.bat(flap(i, t, 9)));
          })
      },
      dog: {
        who: 'any',
        at: () => [70, 240],
        step: (g, e, r, t, L) => {
          const n = folk(e, 'walker', 40, 236, { dir: 'r' });
          if (L[0]) {
            L[0].x = round(n.x + (n.move ? (n.dir === 'l' ? -28 : 28) : 29));
            L[0].y = round(n.y + 6);
            L[0].z = n.y + 6;
            const f = n.move ? flap(0, t, 5) : 0,
              l = n.move && n.dir === 'l';
            L[0].c = spr('mdog' + f + (l ? 'l' : ''), () => {
              const q = K.dog(f);
              return l ? flip(q) : q;
            });
          }
        },
        put: () => [[spr('mdog0', K.dog), 18, 240, 240]],
        off: (g, e) => bye(e),
        eye: 1
      },
      hen: {
        at: (g, e, r, L) => (L && L[0] ? [L[0].x, L[0].y + 14] : [600, 276]),
        put: () => [[spr('mhen0', K.hen), 640, 262, 262]],
        step: (g, e, r, t, L) => {
          const u = t % 9,
            q = L[0];
          if (u > 3 && u < 6) {
            const d = floor(t / 9) % 2 ? -1 : 1;
            q.x = min(690, max(596, q.x + d * 14 * W.dt));
            q.c = spr('mhen0' + d, () => (d < 0 ? flip(K.hen()) : K.hen()));
            q.up = flap(0, t, 6);
          } else {
            q.up = 0;
            q.c = spr('mhen' + (flap(0, t, 2.6) ? 1 : 0), () => K.hen(flap(0, t, 2.6) ? 1 : 0));
          }
          if (floor(t / 9) !== e.b) {
            e.b = floor(t / 9);
            W.say(q.x, 236, 'bok', '#fff6df');
          }
        }
      },
      swallow: {
        at: () => [480, 262],
        r: 90,
        put: () => [[spr('mswf0', K.swift), 480, 180, 960]],
        step: (g, e, r, t, L) => {
          const a = t * 0.7,
            x = 480 + cos(a) * 300,
            y = 190 + sin(a) * 110,
            l = -sin(a) < 0,
            q = L[0],
            f = flap(0, t, t % 3 < 1.4 ? 9 : 1);
          q.x = round(x);
          q.y = round(y);
          q.up = 40;
          q.c = spr('mswf' + f + (l ? 'l' : ''), () => (l ? flip(K.swift(f)) : K.swift(f)));
        }
      },
      smell: {
        who: 'any',
        at: () => [78, 240],
        step: (g, e) => folk(e, M.famLook((g.day * 5 + 3) % 26), 50, 236, { dir: 'r' }),
        off: (g, e) => bye(e)
      },
      proud: {
        who: 'any',
        at: () => [118, 250],
        step: (g, e) => {
          folk(e, M.famLook((g.day * 3 + 1) % 26), 92, 246, { dir: 'r' });
        },
        off: (g, e) => bye(e)
      },
      sunp: {
        in: 'office',
        at: () => [340, 226],
        put: () => [[spr('msun', K.sun), 316, 236, 1.6]],
        step: (g, e, r, t, L) => {
          const x = 372 - ((g.min - 560) / 400) * 130;
          L[0].x = round(x);
          if (W.ivyBusy && !e.mine) return;
          e.mine = 1;
          W.ivyBusy = 1;
          const b = W.ivy;
          if (hypot(b.x - x, b.y - 222) > 22 && !b.hops.length)
            b.go(x, 222, 0, () => {
              b.pose = 'flop';
              b.t = 9;
            });
          else if (!b.hops.length) {
            b.pose = 'flop';
            b.t = 9;
          }
        },
        off: (g, e) => {
          if (e.mine) {
            W.ivyBusy = 0;
            e.mine = 0;
            W.ivy.t = 0;
          }
        }
      },
      geese: {
        at: () => [480, 262],
        r: 140,
        put: () =>
          [0, 1, 2, 3, 4, 5, 6].map(i => [spr('mgo0', K.goose), 1100 + abs(i - 3) * 20, 120 + (i - 3) * 13, 960, 60]),
        step: (g, e, r, t, L) => {
          L.forEach((q, i) => {
            q.x -= 26 * W.dt;
            const f = flap(i, t, 4);
            q.c = spr('mgoL' + f, () => flip(K.goose(f)));
          });
          if (L[3].x < -60) {
            L.forEach((q, i) => {
              q.x = W.scene.w + 40 + abs(i - 3) * 20;
            });
            e.rounds = (e.rounds || 0) + 1;
            if (e.rounds > 2) e.over = 1;
          }
          if (floor(t / 4) !== e.b) {
            e.b = floor(t / 4);
            if (L[3].x > 0 && L[3].x < W.scene.w) W.say(L[3].x, L[3].y - 76, 'honk', '#fff6df');
          }
        }
      }
    };
  const flip = p => {
    const o = new Px(p.w, p.h);
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const i = (y * p.w + x) * 4;
        if (p.d[i + 3])
          o.set(p.w - 1 - x, y, '#' + [0, 1, 2].map(n => p.d[i + n].toString(16).padStart(2, '0')).join(''));
      }
    return o;
  };
  /* the ones that stay for a while: always drawn, always something to say */
  const melt = g => min(2, floor(S.momStay(g, 'snowr') / 2.4));
  const STAY = {
    sunfl: { at: [914, 438], put: () => [spr('msunfl', K.sunfl), 914, 424, 424] },
    /* the birds themselves are in wild.js: they come and go */
    nest: { at: [330, 284] },
    snowr: {
      at: [640, 300],
      put: () => {
        const n = melt(M.g);
        return [spr('msnowr' + n, () => K.snowr(n)), 640, 282, 282];
      }
    }
  };

  /* ---------- the watch: what is there now, and what has gone ---------- */
  const live = {};
  let clock = 0,
    run = -1,
    map = -1,
    since = 0;
  const off = k => {
    const q = live[k];
    if (!q) return;
    delete live[k];
    W.extra = W.extra.filter(x => !q.L.includes(x));
    try {
      if (X[k] && X[k].off) X[k].off(G(), q.e, q.e.id ? S.rabbit(G(), q.e.id) : null);
    } catch (e) {
      /* they had already gone */
    }
  };
  P.momOff = () => {
    for (const k in live) off(k);
  };
  const COMES = [
      'rhub',
      'snap',
      'news',
      'dog',
      'smell',
      'proud',
      'balloon',
      'geese',
      'swallow',
      'bats',
      'icevan',
      'tea',
      'brave',
      'sunp',
      'dig'
    ],
    seen1 = (e, r, L) => {
      const a = X[e.k].at(G(), e, r, L),
        p = W.player;
      return abs(a[0] - p.x) < W.view.w * 0.62 && abs(a[1] - p.y) < W.view.h * 0.72;
    };
  const open = e => {
    const g = G(),
      x = X[e.k],
      r = e.id ? S.rabbit(g, e.id) : null;
    if (!x || (e.id && (!r || !bun(r))) || (x.clear && !x.clear(g, e)) || (x.here && !x.here(g, e))) return;
    if (!COMES.includes(e.k) && since > 1 && seen1(e, r)) return;
    const L = (x.put ? x.put(g, e, r) : []).map(([c, X1, Y, z, up, k2]) => ({
      k: 'mo_' + e.k,
      k2,
      scene: x.in || 'yard',
      c,
      x: X1,
      y: Y,
      z: z || Y,
      up: up || 0
    }));
    W.extra.push(...L);
    live[e.k] = { e, L, t: 0 };
  };
  P.momTick = dt => {
    const g = G();
    if (!g || !W.scene) return;
    W.dt = dt;
    if (run !== M.run) {
      run = M.run;
      for (const k in live) delete live[k];
    }
    const calm = !UI.onTitle && g.opening >= 9 && !M.ending && !M.task && !W.scene.away,
      here = k => X[k] && (X[k].in || 'yard') === W.scene.id;
    if (map !== W.mapNo) {
      map = W.mapNo;
      since = 0;
      clock = 1;
    }
    since += dt;
    if ((clock += dt) > 0.3) {
      clock = 0;
      const now = calm ? S.momNow(g) : [];
      for (const k in live) {
        const q = live[k];
        if (now.includes(q.e) && here(k)) continue;
        /* its time is up, but you are standing there: let it be for a moment */ if (
          calm &&
          here(k) &&
          !q.e.over &&
          !X[k].who &&
          (q.late = (q.late || 0) + 0.3) < 40 &&
          !COMES.includes(k) &&
          (!q.e.id || S.rabbit(g, q.e.id)) &&
          seen1(q.e, q.e.id ? S.rabbit(g, q.e.id) : null, q.L)
        )
          continue;
        off(k);
      }
      for (const e of now)
        if (!live[e.k] && here(e.k)) {
          try {
            open(e);
          } catch (x) {
            e.over = 1;
            window.console.warn('moment', e.k, x);
          }
        }
      for (const k in live)
        if (live[k].L.length && !live[k].L.some(q => W.extra.includes(q))) W.extra.push(...live[k].L);
      for (const k in STAY) {
        if (!STAY[k].put) continue;
        const on = calm && W.scene.id === 'yard' && S.momStay(g, k),
          o = W.extra.find(q => q.k === 'st_' + k);
        if (!on) {
          if (o) W.extra = W.extra.filter(q => q !== o);
        } else if (!o) {
          const [c, x, y, z] = STAY[k].put(g, 0);
          W.extra.push({ k: 'st_' + k, scene: 'yard', c, x, y, z, up: 0 });
        }
      }
    }
    const p = W.player;
    for (const k in live) {
      const q = live[k],
        x = X[k];
      q.t += dt;
      if (!x.step || !here(k)) continue;
      const r = q.e.id ? S.rabbit(g, q.e.id) : null;
      if (q.e.id && (!r || !bun(r))) {
        off(k);
        continue;
      }
      try {
        const at = x.at(g, q.e, r, q.L);
        x.step(g, q.e, r, q.t, q.L, hypot(p.x - at[0], p.y - at[1]));
      } catch (err) {
        q.e.over = 1;
        window.console.warn('moment', k, err);
      }
    }
    LL.Wild.tick(dt, calm);
  };
  P.momLive = () => live;

  /* ---------- walking up to one ---------- */
  const first = g => {
    if (!g.met.scrap) {
      g.met.scrap = 1;
      UI.toast(WORDS.moments.youNoticedThatThings, { pic: 'photo', cls: 'good' });
    }
  };
  P.momLook = async k => {
    const g = G(),
      q = live[k];
    if (!q) return;
    const e = q.e,
      u = D.MOM[k],
      run1 = M.run,
      lines = S.momSay(g, e),
      who = X[k].who && !X[k].eye ? W.npc('m_' + k) : null,
      opts = u.opts && !e.over ? u.opts.map(o => [S.momFill(g, e, o[0]), o[1] || '', o[2] || '']) : null;
    const text = lines.join(' ');
    if (who) {
      who.dir = W.player.x >= who.x ? 'r' : 'l';
      who.say = 1;
    }
    const v = who ? await UI.talk(who.face0, lines, opts) : await UI.tell(lines, opts);
    if (run1 !== M.run) return;
    if (who) who.say = 0;
    const f = S.momSeen(g, e, text);
    if (f) A.play('page');
    if (opts) {
      const t = S.momDo(g, e, v | 0);
      if (t) {
        if (e.k === 'snow' && !(v | 0)) A.play('good');
        await UI.tell(t);
        if (run1 !== M.run) return;
      }
      if (e.over) off(k);
      W.min = max(W.min, g.min - 20);
    }
    first(g);
    UI.hud(1);
    M.save();
  };
  P.momStay = async k => {
    const g = G(),
      n = (g['s' + k] = (g['s' + k] || 0) + 1),
      T = {
        snowr: [WORDS.moments.theSnowRabbitIs, WORDS.moments.itHasLostA, WORDS.moments.oneEarHasGone],
        sunfl: D.MOM.sunfl.say
      }[k];
    if (k === 'nest') await P.nestLook();
    else UI.tell(T[k === 'snowr' ? melt(g) : (n - 1) % T.length]);
    const e = g.mom.now.find(x => x.k === k);
    if (e && S.momSeen(g, e, S.momSay(g, e)[0])) A.play('page');
    if (e) first(g);
  };
  P.momSpots = (g, add) => {
    for (const k in live) {
      const q = live[k],
        x = X[k],
        u = D.MOM[k];
      if ((x.in || 'yard') !== W.scene.id || q.e.over) continue;
      const r = q.e.id ? S.rabbit(g, q.e.id) : null;
      /* they went home, or to a foster home, while it was on */ if (q.e.id && (!r || !bun(r) || !S.pen(g, r.pen)))
        continue;
      const at = x.at(g, q.e, r, q.L);
      if ((x.tell && (q.e.fly || q.e.off1) && q.e.did2) || (q.e.did2 && !u.opts && r)) continue;
      const busy = r && S.jobs(g, S.pen(g, r.pen)).length;
      add({
        id: 'mo' + k,
        at,
        r: x.r || 34,
        soft: busy || (q.e.did2 && !u.opts) ? 1 : 0,
        first: (x.who && !x.eye) || (r && !busy) ? 1 : 0,
        label: u.see || 'Look',
        icon: x.who && !x.eye ? 'talk' : 'eye',
        idle: 1,
        do: () => P.momLook(k)
      });
    }
    if (W.scene.id === 'yard')
      for (const k in STAY)
        if (S.momStay(g, k))
          add({
            id: 'st' + k,
            at: STAY[k].at,
            r: 22,
            soft: 1,
            label: k === 'nest' ? WORDS.moments.lookAtTheSign : 'Look',
            icon: 'eye',
            do: () => P.momStay(k)
          });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
