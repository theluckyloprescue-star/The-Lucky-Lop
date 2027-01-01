/* The Lucky Lop: the pictures in the help boxes and the handbook. One for every page in D.BOOK, all the same size, drawn when they're first wanted.
   ART[key] = [what's behind it, how to draw the rest, where the hand taps]. Sizes are in the game's own pixels */
(LL => {
  const { Px, rnd } = LL,
    { scenery, keep, put, carrier, heart, icon, person, rab, COAT } = LL.snapKit,
    M = LL.Main,
    D = globalThis.LD,
    T = LL.T,
    Ld = LL.Land,
    Gr = LL.Grow,
    { round, min } = Math,
    G = () => M.g;
  const W = 132,
    H = 100,
    INK = '#17131d',
    CREAM = '#fff6df',
    WHITE = '#fffdf6',
    YEL = '#ffd400',
    RED = '#ee4630',
    SKY = '#5cb2dd',
    GREEN = '#6fb85a',
    TAN = '#d9c398';

  /* ---------- small things to draw with ---------- */
  const r = (c, x, y, w, h, q) => ((c.fillStyle = q), c.fillRect(round(x), round(y), round(w), round(h))),
    /* anything that looks like it could be pressed: its corners nipped off, light along the top and dark along the bottom */
    plate = (c, x, y, w, h, bg = CREAM, lo = TAN) => {
      r(c, x + 1, y, w - 2, h, INK);
      r(c, x, y + 1, w, h - 2, INK);
      r(c, x + 1, y + 1, w - 2, h - 2, bg);
      r(c, x + 1, y + 1, w - 2, 1, '#ffffff');
      r(c, x + 1, y + h - 3, w - 2, 2, lo);
    },
    /* writing, too small to read */
    lines = (c, x, y, w, n, q = '#b39f78', gap = 5) => {
      for (let i = 0; i < n; i++)
        r(c, x, y + i * gap, w * (i === n - 1 && n > 1 ? 0.55 : 0.86 + rnd(i, n, 4) * 0.14), 2, q);
    },
    paper = (c, x, y, w, h, bg = WHITE) => {
      c.globalAlpha = 0.25;
      r(c, x + 2, y + 3, w, h, INK);
      c.globalAlpha = 1;
      r(c, x, y, w, h, INK);
      r(c, x + 1, y + 1, w - 2, h - 2, bg);
    },
    pic = (c, n, x, y, s = 1, o) => put(c, typeof n === 'string' ? icon(n) : n, x, y, { s, ...o }),
    /* a picture with nothing under it, from its top left corner */
    at = (c, n, x, y, s = 1) => {
      const p = typeof n === 'string' ? icon(n) : n;
      c.drawImage(p, round(x), round(y), p.width * s, p.height * s);
    },
    made = (k, f) => keep('ha' + k, f),
    who = (c, k, x, y, dir = 'd', act = '', s = 1) =>
      put(
        c,
        made(['w', JSON.stringify(k), dir, act].join(), () => LL.walker(LL.who(k), dir, 0, act)),
        x,
        y,
        { s }
      ),
    /* you, dressed as you are */
    me = (c, x, y, dir = 'd', act = '', s = 1) =>
      who(c, G() && G().me ? { me: G().me.look } : 'walker', x, y, dir, act, s),
    BUN = { a: 'brown', b: 'black', c: 'fawn', d: 'ivy', e: 'grey' },
    COATS = {
      black: {
        ear: 'lop',
        body: 'black',
        head: 'black',
        ears: 'black',
        chest: 'charcoal',
        feet: 'white',
        blaze: 0.8,
        fur: 1
      },
      fawn: {
        ear: 'lop',
        body: 'white',
        head: 'fawn',
        ears: 'brown',
        chest: 'white',
        feet: 'white',
        blaze: 1.3,
        fur: 1.2,
        patch: 'fawn'
      },
      grey: { ear: 'up', body: 'silver', head: 'silver', ears: 'charcoal', chest: 'white', feet: 'white', fur: 1 }
    },
    bun = (c, k, pose, x, y, o = {}) => {
      const q = BUN[k];
      put(c, rab(q === 'ivy' ? { id: 'ivy' } : { coat: COATS[q] || COAT(q) }, pose, o.k || 1, o.how), x, y, o);
    },
    /* a row of hearts, n of them full */
    hearts = (c, x, y, n, s = 1) => {
      for (let i = 0; i < 5; i++) at(c, 'heart' + (i < n ? 4 : 0), x + i * 13 * s, y, s);
    },
    /* the big yellow button, bottom right */
    big = (c, ic, x = 78, y = 74, n = 0, bg = YEL, lo = '#d9a400') => {
      plate(c, x, y, 50, 20, bg, lo);
      const p = icon(ic),
        s = min(1, 14 / p.height);
      c.drawImage(p, round(x + 12 - (p.width * s) / 2), round(y + 9 - (p.height * s) / 2), p.width * s, p.height * s);
      r(c, x + 23, y + 8, n ? 12 : 20, 3, bg === YEL ? INK : '#fff');
      if (n) {
        r(c, x + 38, y + 4, 9, 11, INK);
        for (let i = 0; i < n; i++) r(c, x + 40, y + 6 + i * 3, 5, 1, YEL);
      }
    },
    bubble = (c, x, y, w, h, side = 0) => {
      plate(c, x, y, w, h, WHITE, '#e6dcc4');
      for (let j = 0; j < 5; j++) {
        r(c, side ? x + w - 12 - j : x + 7, y + h - 1 + j, 6 - j, 1, INK);
        if (j < 4) r(c, side ? x + w - 11 - j : x + 8, y + h - 1 + j, 4 - j, 1, WHITE);
      }
    },
    /* a pen in the yard with somebody in it */
    pen = (c, l, x, y, w = 100, h = 60, se = 'summer') => {
      const p = made(['pen', w, h, l.map(q => q.join()).join('/')].join(), () => {
        const q = new Px(w + 8, h + 32);
        LL.runParts.runBack(q, 4, 27, w, h, se);
        LL.runParts.runFront(q, 4, 27, w, h);
        /* in front of the wire, so you can see who's in */
        for (const [k, pose, X, z = 0.8] of l) {
          const b = LL.rabbit(COATS[BUN[k]] || COAT(BUN[k]), pose, z);
          q.blit(b, round(X * w - b.w / 2 + 4), h + 25 - b.h);
        }
        return q;
      });
      c.drawImage(p, x, y);
    },
    arrow = (c, x, y) =>
      at(
        c,
        made('arrow', () => LL.arrow()),
        x - 7,
        y - 18
      ),
    tick = (c, x, y, on = 1) => {
      r(c, x, y, 9, 9, INK);
      r(c, x + 1, y + 1, 7, 7, on ? GREEN : WHITE);
      if (on)
        for (const [a, b] of [
          [2, 4],
          [3, 5],
          [4, 4],
          [5, 3],
          [6, 2]
        ])
          r(c, x + a, y + b, 1, 2, '#fff');
    },
    photo = (c, x, y, k, pose, turn = 0, bg = '#8ec66b') => {
      c.save();
      c.translate(x, y);
      c.rotate(turn);
      paper(c, -17, -20, 34, 40);
      r(c, -14, -17, 28, 26, bg);
      const p = rab(k === 'd' ? { id: 'ivy' } : { coat: COATS[BUN[k]] || COAT(BUN[k]) }, pose, 0.72);
      c.drawImage(p, round(-p.width / 2), round(9 - p.height));
      r(c, -9, 13, 18, 2, '#b39f78');
      c.restore();
    },
    coins = (c, x, y, n) => {
      for (let i = 0; i < n; i++) {
        r(c, x, y - i * 4, 18, 5, INK);
        r(c, x + 1, y + 1 - i * 4, 16, 3, YEL);
        r(c, x + 1, y + 1 - i * 4, 16, 1, '#fff2a0');
        r(c, x + 5, y + 2 - i * 4, 8, 1, '#d9a400');
      }
    };

  /* ---------- the hand that shows you what to press ---------- */
  const HAND = [
    '.....XX.........',
    '....XWWX........',
    '....XWWX........',
    '....XWWX........',
    '....XWWXXX......',
    '....XWWXWWXXX...',
    '....XWWXWWXWWXX.',
    '.XX.XWWXWWXWWXWX',
    'XWWXXWWWWWWWWXWX',
    'XWWWXWWWWWWWWWWX',
    '.XWWXWWWWWWWWWWX',
    '..XWWWWWWWWWWWWX',
    '..XWWWWWWWWWWWX.',
    '...XWWWWWWWWWWX.',
    '...XWWWWWWWWWX..',
    '....XSSSSSSSSX..',
    '....XBBBBBBBBX..',
    '....XBBBBBBBBX..',
    '....XXXXXXXXXX..'
  ];
  LL.P.point = () => {
    const p = new Px(16, 19);
    HAND.forEach((l, y) =>
      [...l].forEach((q, x) => {
        if (q !== '.') p.set(x, y, { X: INK, W: '#ffffff', S: '#d5dbe6', B: '#4a90bd' }[q]);
      })
    );
    return p;
  };
  /* the lamp in the corner of every box */
  LL.P.lamp = () => {
    const p = new Px(13, 17);
    p.oval(6.5, 6.5, 5.6, 5.6, YEL);
    p.oval(5, 5, 2, 2, '#fffbe0');
    p.rect(4, 11, 5, 2, YEL);
    p.rect(4, 13, 5, 1, '#8c97aa');
    p.rect(4, 14, 5, 1, '#c6ccd9');
    p.rect(5, 15, 3, 1, '#8c97aa');
    return p.outline(INK);
  };

  /* ---------- the pictures ---------- */
  const ART = {
    walk: [
      'gate',
      c => {
        for (let i = 0; i < 6; i++) {
          r(c, 45 + i * 8, 84 - i * 3.4, 4, 3, INK);
          r(c, 46 + i * 8, 84 - i * 3.4, 2, 2, YEL);
        }
        arrow(c, 66, 34);
        me(c, 32, 92, 'r');
      },
      [98, 66]
    ],
    pen: [
      'out',
      c => {
        pen(
          c,
          [
            ['a', 'eat', 0.3],
            ['c', 'front', 0.66]
          ],
          6,
          0,
          100,
          58
        );
        big(c, 'bale', 76, 60, 3);
      },
      [98, 72]
    ],
    rounds: [
      'out',
      c => {
        pen(c, [['a', 'loaf', 0.5, 0.9]], -6, -14, 52, 40);
        pen(c, [['b', 'loaf', 0.5, 0.9]], 78, -14, 52, 40);
        tick(c, 4, 45);
        for (let i = 0; i < 4; i++) {
          r(c, 70 + i * 7, 66, 4, 3, INK);
          r(c, 71 + i * 7, 66, 2, 2, YEL);
        }
        arrow(c, 106, 36);
        me(c, 56, 84, 'r');
        big(c, 'hand', 76, 76, 3);
      },
      [98, 88]
    ],
    jobs: [
      'out',
      c => {
        [
          [RED, '#fff', 62],
          [CREAM, YEL, 50],
          [CREAM, SKY, 56]
        ].forEach(([bg, dot, w], i) => {
          const y = 12 + i * 25;
          plate(c, 10, y, 92, 20, bg, i ? TAN : '#97302a');
          r(c, 17, y + 5, 9, 9, INK);
          r(c, 18, y + 6, 7, 7, dot);
          r(c, 33, y + 8, w, 3, i ? '#6b5d48' : '#fff');
        });
      },
      [84, 24]
    ],
    cup: [
      'out',
      c => {
        put(
          c,
          made('bench', () => T.bench()),
          40,
          94,
          { s: 1.3 }
        );
        me(c, 40, 91, 'd', 'sit');
        /* the corner of the screen, a good bit bigger than it is */
        plate(c, 14, 8, 110, 42);
        c.drawImage(icon('mug_frayed'), 20, 0, 20, 19, 18, 9, 40, 38);
        at(c, 'why_ill', 60, 13, 2);
        at(c, 'why_red', 91, 13, 2);
      },
      [84, 46]
    ],
    lock: [
      'shed',
      c => {
        c.globalAlpha = 0.42;
        r(c, 0, 0, W, H, '#24305f');
        c.globalAlpha = 1;
        r(c, 12, 8, 50, 42, INK);
        r(c, 14, 10, 46, 38, '#24305f');
        for (let i = 0; i < 9; i++) r(c, 16 + rnd(i, 3) * 42, 12 + rnd(i, 7) * 32, 1, 1, CREAM);
        at(c, 'moon', 24, 14, 1.5);
        r(c, 36, 10, 2, 38, WHITE);
        r(c, 14, 28, 46, 2, WHITE);
        pic(c, 'key', 95, 74, 3, { sh: 0 });
      },
      [97, 58]
    ],
    eve: [
      'shed',
      c => {
        c.globalAlpha = 0.5;
        r(c, 0, 0, W, H, '#1c1f45');
        c.globalAlpha = 1;
        for (const [e, x, y] of [
          [{ k: 'bake', cake: 'cup' }, 4, 16],
          [{ k: 'early' }, 90, 16],
          [{ k: 'friend', who: 'brenda', i: 0 }, 41, 8]
        ]) {
          const w = x === 41 ? 50 : 38,
            h = x === 41 ? 52 : 42;
          plate(c, x, y, w, h + 16, WHITE);
          c.drawImage(
            made(['eve', e.k, w].join(), () => LL.Eve.peek(e, w - 4, h - 2)),
            x + 2,
            y + 2
          );
          r(c, x + 8, y + h + 4, w - 16, 3, x === 41 ? '#a93325' : '#8a7a63');
        }
      },
      [70, 66]
    ],
    radio: [
      0,
      c => {
        r(c, 0, 0, W, H, '#7c9f8a');
        for (let x = 0; x < W; x += 22) r(c, x, 0, 11, H, '#8bad97');
        /* the desk, and the line of text he's got to himself */
        r(c, 0, 62, W, 20, '#8a5230');
        r(c, 0, 62, W, 2, '#c98d57');
        r(c, 0, 69, W, 1, '#6d3f26');
        r(c, 0, 75, W, 7, '#5f3520');
        r(c, 0, 82, W, 18, '#221822');
        at(c, 'radio', 5, 84);
        lines(c, 29, 88, 88, 2, '#ffeccb', 5);
        c.globalAlpha = 0.25;
        r(c, 30, 66, 68, 3, INK);
        c.globalAlpha = 1;
        at(
          c,
          made('radioBig', () => T.radio(1)),
          28,
          4,
          2
        );
        /* it's on */
        for (const f of [-1, 1])
          for (const i of [0, 1]) {
            r(c, 91 + f * (7 + i * 5), 5 - i * 2, 2, 6 + i * 4, '#fffdf6');
          }
      }
    ],
    pane: [
      0,
      c => {
        r(c, 0, 0, W, H, '#25364a');
        for (let x = 0; x < W; x += 16) r(c, x, 0, 8, H, '#2c4055');
        r(c, 0, 88, W, 12, '#2b2230');
        r(c, 0, 84, W, 4, '#4d5680');
        /* what's outside: your own yard, a lamp still on, and the moon over the hills */
        const A = LL.paneArt;
        r(c, 21, 5, 90, 62, INK);
        r(c, 22, 6, 88, 60, '#8a92c6');
        r(c, 25, 9, 82, 54, INK);
        c.drawImage(
          made('paneOut', () => {
            const p = new Px(80, 52),
              o = { se: 'summer', w: 'sun' };
            p.blit(A.sky(80, 34, o), 0, 0);
            for (let i = 0; i < 22; i++) p.set(rnd(i, 1, 61) * 80, rnd(i, 2, 61) * 20, i % 3 ? '#9fb0e0' : '#ffffff');
            const { sin, hypot } = Math,
              LX = 64;
            for (let x = 0; x < 80; x++) {
              /* two lots of hills, and the hedge along the bottom of the yard */
              const a = round(23 - sin(x / 13 + 1) * 2.4 - sin(x / 5) * 0.6),
                b = round(27 - sin(x / 17 + 4) * 1.6),
                h = round(30 - (sin(x * 1.3) + sin(x * 0.7)) * 0.7);
              p.rect(x, a, 1, 32 - a, '#2b3c74');
              p.set(x, a, '#3d5290');
              p.rect(x, b, 1, 34 - b, '#25455f');
              p.rect(x, h, 1, 36 - h, '#17342f');
              p.set(x, h, x % 3 ? '#2f5f4c' : '#3f7a58');
              for (let y = 35; y < 52; y++) {
                /* the grass, and the warm patch round the lamp. Then the path to the door */
                const v = A.step(1 - hypot((x - LX) / 30, (y - 45) / 12), x, y, 5),
                  u = (y - 35) / 17,
                  way = Math.abs(x - 40 + u * 16) < 1.4 + u * 6;
                p.set(x, y, way ? '#54503f' : '#1f4a3a');
                p.set(x, y, way ? '#a08a58' : '#6f8f36', v);
              }
            }
            for (const [x, y] of [
              [12, 27],
              [15, 28],
              [19, 27]
            ])
              p.set(x, y, '#ffd98a');
            /* the bench */
            for (const [y, c] of [
              [33, '#7a5236'],
              [35, '#8f623e'],
              [38, '#a37248']
            ])
              p.rect(9, y, 17, y === 38 ? 2 : 1, c);
            for (const x of [10, 24]) p.rect(x, 33, 1, 9, '#4a3226');
            /* the lamp */
            for (let y = 4; y < 34; y++)
              for (let x = LX - 14; x < 80; x++) {
                const v = A.step((1 - hypot(x - LX, y - 18) / 14) * 0.6, x, y, 6);
                if (v > 0) p.set(x, y, '#ffd08a', v);
              }
            p.rect(LX - 1, 21, 2, 25, '#1b1726');
            p.rect(LX - 3, 45, 6, 2, '#1b1726');
            p.rect(LX - 4, 14, 8, 8, INK);
            p.rect(LX - 3, 15, 6, 6, '#fff0b8');
            p.rect(LX - 3, 12, 6, 2, INK);
            return p;
          }),
          26,
          10
        );
        c.drawImage(
          made('paneMoon', () => A.moon(14, 7)),
          46,
          6
        );
        r(c, 14, 67, 104, 1, INK);
        r(c, 14, 68, 104, 5, '#9aa2d6');
        r(c, 14, 73, 104, 2, '#6d75a8');
        r(c, 14, 75, 104, 1, INK);
        /* and somebody's parcel, all ready */
        c.drawImage(
          made('paneParcel', () => A.bake(LL.bunArt.parcel(2, 0, 28, 18), 0, 0, () => [0.62, 0.66, 0.95])),
          20,
          76
        );
      }
    ],
    plan: [
      'shed',
      c => {
        pic(c, 'board', 44, 88, 1.5);
        tick(c, 62, 34);
        tick(c, 62, 46);
        tick(c, 62, 58, 0);
        who(c, 'vet', 106, 92, 'l');
      }
    ],
    wrong: [
      'table',
      c => {
        paper(c, 18, 10, 56, 72, '#f4f0e4');
        r(c, 24, 16, 20, 5, '#4a5a7a');
        lines(c, 24, 28, 42, 8, '#8d8a84');
        pic(c, 'heart1', 100, 56, 3, { sh: 0 });
      }
    ],

    hearts: [
      'rug',
      c => {
        me(c, 38, 90, 'r', 'sit');
        bun(c, 'a', 'front', 86, 92, { k: 1.15 });
        plate(c, 48, 8, 78, 20);
        hearts(c, 54, 12, 3);
      }
    ],
    know: [
      'rug',
      c => {
        bun(c, 'c', 'loaf', 40, 92, { k: 1.35 });
        bubble(c, 22, 8, 34, 26);
        at(c, 'eye', 30, 14, 1);
        for (let i = 0; i < 3; i++) {
          plate(c, 78, 18 + i * 23, 46, 18, i === 1 ? YEL : CREAM, i === 1 ? '#d9a400' : TAN);
          r(c, 84, 25 + i * 23, 32 - i * 5, 3, INK);
        }
      },
      [104, 52]
    ],
    joy: [
      'rug',
      c => {
        me(c, 34, 90, 'r', 'sit');
        bun(c, 'c', 'loaf', 84, 92, { k: 1.25 });
        pic(c, 'heart4', 84, 40, 1.4, { sh: 0 });
        plate(c, 8, 10, 60, 20, YEL, '#d9a400');
        at(c, 'hand', 13, 11, 1);
        r(c, 33, 18, 28, 3, INK);
      },
      [38, 20]
    ],
    ready: [
      'table',
      c => {
        paper(c, 12, 8, 74, 84);
        [40, 48, 36].forEach((w, i) => {
          tick(c, 19, 17 + i * 16);
          r(c, 34, 20 + i * 16, w, 3, '#8d7a58');
        });
        tick(c, 19, 71, 0);
        for (let i = 0; i < 3; i++) at(c, i < 2 ? 'heart4' : 'heart0', 34 + i * 14, 69);
        pic(c, 'house', 108, 64, 2, { sh: 0 });
      }
    ],
    notes: [
      'shed',
      c => {
        bun(c, 'a', 'side', 40, 86, { k: 1.4 });
        bubble(c, 12, 10, 40, 22);
        for (let i = 0; i < 3; i++) r(c, 21 + i * 9, 20, 4, 4, INK);
        paper(c, 72, 8, 52, 58);
        r(c, 76, 9, 1, 56, '#e79b93');
        for (let i = 0; i < 5; i++) r(c, 73, 20 + i * 10, 50, 1, '#c9dbe6');
        lines(c, 80, 15, 38, 2, '#6b5b46', 10);
        plate(c, 70, 72, 56, 20, '#fff2b0', '#d9c98a');
        r(c, 77, 80, 40, 3, INK);
      },
      [98, 82]
    ],
    first: [
      'vet',
      c => {
        person(c, 'vet', 38, 78);
        r(c, 0, 70, W, 3, '#dfe8ef');
        r(c, 0, 73, W, 27, '#8fa3b5');
        bun(c, 'a', 'front', 66, 84, { k: 0.95 });
        paper(c, 84, 14, 40, 46);
        r(c, 87, 15, 1, 44, '#e79b93');
        for (let i = 0; i < 4; i++) r(c, 85, 25 + i * 9, 38, 1, '#c9dbe6');
        lines(c, 91, 20, 28, 3, '#6b5b46', 9);
        at(c, 'eye', 96, 48, 0.8);
      }
    ],
    hands: [
      'out',
      c => {
        pen(c, [['c', 'front', 0.6, 0.75]], 58, -4, 66, 48);
        me(c, 36, 90, 'r', 'tend', 1.15);
        for (const [x, y, s] of [
          [50, 60, 7],
          [60, 52, 5],
          [57, 68, 4],
          [66, 62, 6],
          [48, 48, 4]
        ]) {
          c.beginPath();
          c.arc(x, y, s, 0, 7);
          c.fillStyle = '#bfe6f7';
          c.fill();
          c.strokeStyle = '#4a90bd';
          c.stroke();
          r(c, x - s / 2, y - s / 2, 2, 2, '#fff');
        }
        big(c, 'soap', 76, 72);
      },
      [98, 84]
    ],
    rush: [
      'shed',
      c => {
        bun(c, 'a', 'loaf', 36, 90, { k: 1.3, how: { eyes: 'half' } });
        put(
          c,
          made('phone', () => T.phone(0)),
          96,
          56,
          { s: 1.6, sh: 0 }
        );
        for (const [x, y] of [
          [66, 34],
          [71, 25],
          [124, 34],
          [119, 25]
        ])
          r(c, x, y, 3, 7, YEL);
        plate(c, 70, 66, 56, 22, RED, '#97302a');
        r(c, 78, 75, 40, 3, '#fff');
      }
    ],
    words: [
      'out',
      c => {
        c.save();
        c.translate(38, 58);
        c.rotate(-0.35);
        bun(c, 'c', 'hop1', 0, 0, { k: 1.25, sh: 0 });
        c.restore();
        for (const [x, y] of [
          [18, 74],
          [30, 80],
          [46, 78]
        ])
          r(c, x, y, 5, 2, CREAM);
        for (let i = 0; i < 6; i++) {
          const x = 72 + (i % 2) * 27,
            y = 10 + ((i / 2) | 0) * 28,
            on = i < 2;
          plate(c, x, y, 24, 24, on ? YEL : CREAM, on ? '#d9a400' : TAN);
          if (on) {
            r(c, x + 5, y + 8, 14, 3, INK);
            r(c, x + 5, y + 14, 9, 2, INK);
          } else {
            r(c, x + 9, y + 5, 6, 3, INK);
            r(c, x + 13, y + 7, 3, 5, INK);
            r(c, x + 11, y + 11, 3, 3, INK);
            r(c, x + 11, y + 16, 3, 3, INK);
          }
        }
      }
    ],
    check: [
      'table',
      c => {
        bun(c, 'a', 'loaf', 32, 84, { k: 1.1 });
        at(c, 'eye', 22, 14, 1.5);
        for (let i = 0; i < 9; i++) {
          const x = 60 + (i % 3) * 23,
            y = 12 + ((i / 3) | 0) * 26,
            on = i === 4;
          plate(c, x, y, 21, 23, on ? '#ffb3a4' : CREAM, on ? RED : TAN);
          r(c, x + 4, y + 6, 12, 3, INK);
          r(c, x + 4, y + 12, 9 + (i % 3) * 2, 2, '#b39f78');
        }
      },
      [93, 52]
    ],
    ill: [
      'shed',
      c => {
        bun(c, 'a', 'loaf', 42, 88, { k: 1.4, how: { eyes: 'half' } });
        plate(c, 22, 12, 30, 28, '#ffffff', '#d5dbe6');
        r(c, 34, 17, 6, 17, RED);
        r(c, 28.5, 22.5, 17, 6, RED);
        big(c, 'heart4', 76, 58, 0, RED, '#97302a');
      },
      [102, 70]
    ],
    vet: [
      'vet',
      c => {
        person(c, 'vet', 40, 78);
        r(c, 0, 70, W, 3, '#dfe8ef');
        r(c, 0, 73, W, 27, '#8fa3b5');
        bun(c, 'c', 'loaf', 92, 86, { k: 1.25 });
        plate(c, 82, 12, 42, 20);
        at(c, 'coin', 87, 15, 1);
        r(c, 103, 20, 14, 3, INK);
      }
    ],
    ring: [
      'vet',
      c => {
        person(c, 'vet', 34, 80);
        r(c, 0, 72, W, 28, '#8fa3b5');
        r(c, 0, 70, W, 3, '#dfe8ef');
        put(
          c,
          made('phone', () => T.phone(0)),
          34,
          92,
          { s: 1.3, sh: 0 }
        );
        /* what it comes to */
        paper(c, 66, 10, 58, 46);
        for (const [y, w] of [
          [17, 26],
          [26, 20]
        ]) {
          r(c, 71, y, w, 3, '#8d8a84');
          r(c, 108, y, 11, 3, INK);
        }
        r(c, 71, 36, 48, 1, TAN);
        r(c, 71, 42, 22, 4, RED);
        r(c, 105, 42, 14, 4, INK);
        big(c, 'coin', 74, 68);
      },
      [100, 80]
    ],
    warnings: [
      'shed',
      c => {
        bun(c, 'e', 'loaf', 36, 90, { k: 1.35, how: { eyes: 'half' } });
        /* four of them, each redder than the last */
        ['#fff2a0', '#ffd0a0', '#ff9a80', RED].forEach((q, i) => {
          plate(c, 10 + i * 29, 10, 25, 24, q, i > 2 ? '#a93325' : TAN);
          r(c, 21 + i * 29, 15, 3, 9, i > 2 ? '#fff' : INK);
          r(c, 21 + i * 29, 26, 3, 3, i > 2 ? '#fff' : INK);
        });
        big(c, 'phone', 76, 62, 0, RED, '#97302a');
      },
      [102, 74]
    ],
    lookfor: [
      'rug',
      c => {
        bun(c, 'c', 'front', 42, 96, { k: 2 });
        /* ears, eyes, chin, feet */
        for (const [x, y] of [
          [22, 58],
          [50, 56],
          [42, 69],
          [47, 90]
        ]) {
          r(c, x - 2, y - 2, 6, 6, INK);
          r(c, x - 1, y - 1, 4, 4, YEL);
        }
        paper(c, 88, 12, 36, 78);
        for (let i = 0; i < 4; i++) {
          tick(c, 92, 19 + i * 18, i < 3);
          r(c, 105, 22 + i * 18, 14, 3, '#8d8a84');
        }
      }
    ],
    tilt: [
      'shed',
      c => {
        bun(c, 'b', 'front', 44, 92, { k: 1.4, how: { tilt: 0.62, eyes: 'half' } });
        /* medicine, and a clean floor */
        plate(c, 90, 24, 24, 34, '#8fd6f5', '#4a90bd');
        r(c, 95, 17, 14, 7, INK);
        r(c, 96, 18, 12, 5, WHITE);
        r(c, 94, 34, 16, 14, WHITE);
        r(c, 100.5, 36, 3, 10, RED);
        r(c, 97, 39.5, 10, 3, RED);
        bun(c, 'a', 'loaf', 100, 92, { k: 0.95 });
      }
    ],
    room: [
      'shed',
      c => {
        pic(c, 'quiet', 36, 58, 1.4, { sh: 0 });
        pen(c, [['c', 'side', 0.5, 0.7]], 62, 6, 60, 48);
        bun(c, 'b', 'front', 62, 97, { k: 0.95 });
      }
    ],
    full: [
      'out',
      c => {
        pen(c, [['a', 'front', 0.5, 0.75]], 2, 0, 56, 44);
        pen(c, [['c', 'loaf', 0.5, 0.75]], 64, 0, 56, 44);
        for (let i = 0; i < 12; i++) {
          r(c, 40 + i * 5, 66, 3, 2, CREAM);
          r(c, 40 + i * 5, 94, 3, 2, CREAM);
        }
        for (let i = 0; i < 6; i++) {
          r(c, 38, 67 + i * 5, 2, 3, CREAM);
          r(c, 99, 67 + i * 5, 2, 3, CREAM);
        }
        r(c, 66, 74, 6, 14, YEL);
        r(c, 62, 78, 14, 6, YEL);
      }
    ],
    bond: [
      'out',
      c => {
        /* two of them, not looking at each other, with the board ready in between */
        r(c, 63, 34, 7, 58, '#2a2430');
        r(c, 64, 35, 5, 56, '#c98f52');
        r(c, 64, 35, 2, 56, '#e0ad6c');
        r(c, 65, 41, 3, 6, '#2a2430');
        bun(c, 'a', 'side', 32, 90, { k: 1.25, flip: 1 });
        bun(c, 'b', 'loaf', 101, 90, { k: 1.25 });
        heart(c, 66, 14, 2);
      }
    ],
    pals: [
      'out',
      c => {
        bun(c, 'a', 'side', 36, 90, { k: 1.25, how: { flat: 1 } });
        bun(c, 'b', 'side', 98, 90, { k: 1.25, flip: 1, how: { flat: 1 } });
        r(c, 63, 20, 7, 26, RED);
        r(c, 63, 51, 7, 7, RED);
      }
    ],
    palsreal: [
      'out',
      c => {
        bun(c, 'a', 'loaf', 54, 92, { k: 1.3 });
        bun(c, 'b', 'flop', 82, 95, { k: 1.3, flip: 1 });
        heart(c, 54, 30, 2);
        heart(c, 78, 22, 2);
      }
    ],
    keep: [
      'out',
      c => {
        put(
          c,
          made('waysout', () => LL.T.tunnel()),
          68,
          60,
          { s: 2 }
        );
        bun(c, 'a', 'loaf', 38, 90, { k: 1.15 });
        bun(c, 'b', 'side', 96, 90, { k: 1.15, flip: 1 });
        for (const x of [18, 118])
          put(
            c,
            made('bowl2', () => LL.T.water(1)),
            x,
            98,
            { s: 1.4 }
          );
      }
    ],
    wob: [
      'out',
      c => {
        bun(c, 'a', 'back', 30, 90, { k: 1.2 });
        bun(c, 'b', 'back', 106, 90, { k: 1.2 });
        put(
          c,
          made('eye', () => LL.P.eye()),
          68,
          40,
          { s: 2 }
        );
      }
    ],
    lorna: [
      'rug',
      c => {
        bun(c, 'a', 'loaf', 88, 92, { k: 1.15, flip: 1 });
        bun(c, 'b', 'flop', 112, 95, { k: 1.15, flip: 1 });
        who(c, globalThis.LD.PEOPLE.lorna, 34, 96, 'r', '', 1.6);
        heart(c, 100, 26, 2);
      }
    ],
    level: [
      'rug',
      c => {
        [3, 5, 9].forEach((n, i) =>
          put(
            c,
            made('ros' + n, () => LL.rosette(n, 3)),
            26 + i * 42,
            84 - (i === 1 ? 8 : 0),
            { s: 1 }
          )
        );
      }
    ],
    grow: [
      'out',
      c => {
        put(
          c,
          made('hut', () => Gr.hut('summer')),
          80,
          76,
          { s: 1 }
        );
        put(
          c,
          made('gt', () => Gr.gate('summer')),
          66,
          97,
          { s: 1 }
        );
      }
    ],
    ivy: [
      'rug',
      c => {
        bun(c, 'd', 'front', 62, 94, { k: 1.5 });
        put(
          c,
          made('leaf', () => LL.greens()),
          108,
          90,
          { s: 1 }
        );
      }
    ],
    big: [
      'out',
      c => {
        pic(c, 'appBig', 98, 50, 1, { sh: 0 });
        carrier(c, 40, 62, 48, 36, [{ coat: COATS.black }, { coat: COATS.fawn }]);
        ['a', 'c', 'b', 'e', 'a', 'c'].forEach((k, i) =>
          bun(c, k, i % 2 ? 'loaf' : 'front', 15 + i * 21, 94, { k: 0.72 })
        );
      }
    ],
    spec: [
      'out',
      c => {
        at(c, 'care', 5, 38, 0.72);
        at(c, 'barn', 47, 38, 0.72);
        at(c, 'class', 89, 38, 0.72);
        at(c, 'star', 60, 14, 1);
      },
      [68, 68]
    ],

    phone: [
      'shed',
      c => {
        put(
          c,
          made('desk', () => T.desk()),
          60,
          128,
          { s: 1.4, sh: 0 }
        );
        put(
          c,
          made('phone', () => T.phone(0)),
          38,
          72,
          { s: 1.6, sh: 0 }
        );
        for (const [x, y] of [
          [8, 50],
          [13, 41],
          [66, 50],
          [61, 41]
        ])
          r(c, x, y, 3, 7, YEL);
        bubble(c, 70, 8, 52, 40);
        const p = rab({ coat: COATS.fawn }, 'front', 0.8);
        c.drawImage(p, 78, 44 - p.height);
        r(c, 108, 16, 6, 3, INK);
        r(c, 112, 19, 3, 5, INK);
        r(c, 109, 24, 3, 5, INK);
        r(c, 109, 32, 3, 3, INK);
      },
      [40, 62]
    ],
    list: [
      'table',
      c => {
        paper(c, 14, 14, 58, 76);
        r(c, 32, 9, 22, 9, INK);
        r(c, 33, 10, 20, 7, '#8c97aa');
        for (let i = 0; i < 4; i++) {
          at(c, 'paw', 20, 24 + i * 16, 1);
          r(c, 38, 29 + i * 16, 26 - (i % 2) * 7, 3, '#8d7a58');
        }
        paper(c, 84, 24, 36, 38);
        r(c, 85, 25, 34, 9, RED);
        for (let i = 0; i < 12; i++) r(c, 88 + (i % 4) * 8, 38 + ((i / 4) | 0) * 7, 5, 4, i === 6 ? YEL : '#e6dcc4');
      }
    ],
    fam: [
      'room',
      c => {
        paper(c, 58, 10, 62, 80);
        at(c, 'house', 80, 14, 1.2);
        for (let i = 0; i < 4; i++) {
          r(c, 65, 40 + i * 12, 20, 3, '#8d7a58');
          r(c, 89, 40 + i * 12, 22 - (i % 2) * 6, 3, i === 2 ? RED : '#4a6b8f');
        }
        bun(c, 'a', 'front', 30, 92, { k: 1.25 });
      },
      [96, 68]
    ],
    bye: [
      'gate',
      c => {
        who(c, 'mum', 28, 88, 'r');
        who(c, 'lad', 52, 90, 'r');
        carrier(c, 96, 94, 52, 42, [{ coat: COAT('brown') }]);
        heart(c, 72, 24, 1.4);
      }
    ],
    homes: [
      'table',
      c => {
        photo(c, 28, 38, 'a', 'front', -0.12);
        photo(c, 68, 58, 'c', 'loaf', 0.06, '#f3cdb8');
        photo(c, 106, 36, 'b', 'front', 0.13, '#a9d6ee');
        heart(c, 104, 74, 1.4);
      }
    ],
    trust: [
      'out',
      c => {
        plate(c, 24, 8, 84, 22);
        hearts(c, 33, 13, 4);
        ['mum', 'teacher', 'lad', 'maureen'].forEach((k, i) => who(c, k, 20 + i * 30, 92 - (i % 2) * 4));
      },
      [66, 24]
    ],
    fans: [
      'out',
      c => {
        ['nora', 'fans', 'mum', 'teacher', 'lad'].forEach((k, i) => who(c, k, 15 + i * 25, 93 - (i % 2) * 6));
        for (const [x, y] of [
          [28, 20],
          [64, 10],
          [100, 20]
        ])
          at(c, 'heart4', x, y, 1);
      }
    ],
    help: [
      'out',
      c => {
        who(c, 'sam', 40, 92, 'r');
        put(
          c,
          made('broom', () => LL.P.tl_broom()),
          60,
          92
        );
        who(c, 'femi', 96, 92, 'l');
        at(c, 'star', 34, 26, 1);
        plate(c, 76, 12, 44, 20);
        at(c, 'hand', 80, 13, 1);
        r(c, 98, 20, 16, 3, INK);
      },
      [100, 24]
    ],
    foster: [
      'room',
      c => {
        bun(c, 'c', 'flop', 66, 62, { k: 1.1, sh: 0 });
        who(c, 'robin', 24, 94, 'r');
        pic(c, 'carrier', 106, 94, 1);
      }
    ],
    thanks: [
      'table',
      c => {
        const n = LL.card({ k: 'heart', c: 1 });
        c.save();
        c.translate(40, 46);
        c.rotate(-0.09);
        c.globalAlpha = 0.25;
        r(c, -23, -29, 50, 63, INK);
        c.globalAlpha = 1;
        c.drawImage(n, -25, -32, 50, 63);
        c.restore();
        for (const [k, x, y] of [
          ['stk_star', 86, 32],
          ['stk_carrot', 108, 26],
          ['stk_paw', 100, 48]
        ])
          pic(c, k, x, y, 1, { sh: 0 });
        pic(c, 'stamp0', 112, 90, 1);
        pic(c, 'post', 84, 90, 1.6, { sh: 0 });
      }
    ],
    post: [
      'out',
      c => {
        at(
          c,
          made('pbox', () => T.postbox()),
          14,
          34,
          1.5
        );
        who(c, 'postie', 72, 92, 'd', 'carry', 1.4);
        pic(c, 'parcel', 72, 78, 1, { sh: 0 });
        me(c, 112, 92, 'l', '', 1.4);
      },
      [72, 60]
    ],
    map: [
      0,
      c => {
        const p = keep('hamap', () => {
          const g = G();
          return LL.mapPic(
            g && g.map ? g : { day: g ? g.day : 1, map: { v: Object.fromEntries(D.PLACES.map(p => [p.id, [0, 0]])) } }
          );
        });
        c.drawImage(p, 54, 18, W, H, 0, 0, W, H);
        for (const [x, y, q] of [
          [28, 40, GREEN],
          [72, 66, RED],
          [104, 34, YEL]
        ]) {
          r(c, x - 6, y - 15, 13, 11, INK);
          r(c, x - 5, y - 14, 11, 9, q);
          r(c, x - 1, y - 5, 3, 6, INK);
          r(c, x - 2, y - 11, 5, 3, '#fff');
        }
      },
      [73, 62]
    ],
    shop: [
      'out',
      c => {
        r(c, 0, 78, W, 22, '#b9b2a6');
        for (let x = 0; x < W; x += 22) r(c, x, 78, 1, 22, '#948c80');
        r(c, 0, 78, W, 1, '#d8d2c6');
        pic(c, 'shop', 64, 86, 1.9);
        bun(c, 'e', 'front', 114, 94, { k: 0.8 });
      }
    ],
    thump: [
      'table',
      c => {
        paper(c, 30, 6, 72, 88);
        r(c, 31, 7, 70, 14, '#6b4a8b');
        at(c, 'thump', 35, 8, 0.9);
        r(c, 54, 13, 30, 3, '#fff');
        r(c, 36, 25, 60, 42, '#8ec66b');
        const p = rab({ coat: COATS.fawn }, 'flop', 1.05);
        c.drawImage(p, round(66 - p.width / 2), 65 - p.height);
        at(c, 'heart4', 38, 72);
        r(c, 55, 76, 12, 3, '#8d7a58');
        plate(c, 72, 71, 24, 16, YEL, '#d9a400');
        r(c, 78, 77, 12, 3, INK);
      },
      [86, 80]
    ],
    spon: [
      'table',
      c => {
        photo(c, 44, 48, 'a', 'front', -0.07);
        coins(c, 80, 82, 7);
        coins(c, 102, 82, 4);
        heart(c, 92, 22, 1.4);
      }
    ],
    quiet: [
      'shed',
      c => {
        put(
          c,
          made('desk', () => T.desk()),
          66,
          128,
          { s: 1.4, sh: 0 }
        );
        put(
          c,
          made('phone', () => T.phone(0)),
          40,
          72,
          { s: 1.6, sh: 0 }
        );
        put(
          c,
          made('plant', () => T.plant()),
          100,
          70,
          { sh: 0 }
        );
      }
    ],

    order: [
      'out',
      c => {
        const p = made('store', () =>
          Ld.store({ hay: 1, straw: 0, pellets: 1, litter: 0, greens: 1, rick: -1 }, 'summer')
        );
        put(c, p, 58, 94, { s: 1.5 });
        pic(c, 'bale', 112, 94, 1);
      },
      [62, 62]
    ],
    money: [
      'table',
      c => {
        plate(c, 34, 8, 64, 22);
        at(c, 'coin', 41, 12, 1);
        r(c, 60, 17, 28, 4, INK);
        coins(c, 14, 84, 8);
        coins(c, 36, 84, 5);
        paper(c, 74, 42, 42, 48, '#f4f0e4');
        lines(c, 80, 50, 30, 6, '#8d8a84', 6);
      },
      [80, 22]
    ],
    used: [
      'table',
      c => {
        /* what comes in, week by week, and what puts it back */
        [9, 7, 5, 4].forEach((n, i) => coins(c, 8 + i * 22, 88, n));
        photo(c, 104, 30, 'a', 'front', 0.1);
        heart(c, 108, 74, 1.4);
      }
    ],
    loan: [
      'table',
      c => {
        plate(c, 8, 8, 60, 54, '#6a4a8c', '#4a3266');
        at(c, 'appLoan', 21, 17, 1.1);
        coins(c, 26, 88, 4);
        r(c, 46, 74, 12, 3, INK);
        for (let i = 0; i < 4; i++) r(c, 58 + i, 71 + i, 1, 9 - i * 2, INK);
        coins(c, 80, 88, 7);
        coins(c, 102, 88, 6);
        paper(c, 76, 10, 48, 34, '#f4f0e4');
        r(c, 81, 16, 24, 4, RED);
        lines(c, 81, 25, 36, 3, '#8d8a84', 5);
      }
    ],
    jar: [
      'shed',
      c => {
        pic(c, 'jar', 40, 92, 3.2);
        coins(c, 78, 88, 3);
        paper(c, 74, 12, 50, 50);
        at(c, 'run', 81, 19, 0.6);
      }
    ],
    raise: [
      'table',
      c => {
        paper(c, 14, 8, 62, 82);
        r(c, 20, 14, 50, 40, '#8ec66b');
        const p = rab({ coat: COAT('brown') }, 'front', 1.05);
        c.drawImage(p, round(45 - p.width / 2), 54 - p.height);
        lines(c, 21, 60, 48, 4, '#8d7a58', 6);
        pic(c, 'tin', 104, 90, 1.7);
        heart(c, 104, 20, 1.3);
      }
    ],
    selling: [
      'table',
      c => {
        plate(c, 10, 12, 74, 30);
        lines(c, 17, 20, 58, 3, '#8d7a58', 6);
        plate(c, 28, 48, 74, 30);
        lines(c, 35, 56, 58, 3, '#8d7a58', 6);
        pic(c, 'sell_teapot', 112, 34, 1.7);
        pic(c, 'sell_gnome', 116, 74, 1.5);
      }
    ],
    bunbay: [
      'table',
      c => {
        plate(c, 6, 6, 72, 64);
        c.drawImage(
          made('bunhelp', () => LL.bunArt.photo({ i: 0 }, 0, 68, 44)),
          8,
          8
        );
        lines(c, 13, 57, 34, 2, '#8d7a58', 5);
        plate(c, 50, 54, 24, 12, YEL, '#d9a400');
        pic(c, 'parcel00', 104, 62, 1.3);
        pic(c, 'coin', 104, 88, 1.2);
      }
    ],
    price: [
      'table',
      c => {
        pic(c, 'good_cup', 66, 46, 1.5);
        plate(c, 12, 56, 108, 34);
        r(c, 34, 70, 64, 8, INK);
        r(c, 35, 71, 62, 6, '#e6dcc4');
        r(c, 35, 71, 14, 6, '#d8432f');
        r(c, 49, 71, 12, 6, '#f2a03c');
        r(c, 61, 71, 11, 6, GREEN);
        r(c, 72, 71, 10, 6, '#f2a03c');
        r(c, 82, 71, 15, 6, '#d8432f');
        r(c, 62, 66, 8, 16, INK);
        r(c, 63, 67, 6, 14, YEL);
        plate(c, 17, 65, 14, 16, YEL, '#d9a400');
        r(c, 21, 72, 6, 2, INK);
        plate(c, 101, 65, 14, 16, YEL, '#d9a400');
        r(c, 105, 72, 6, 2, INK);
        r(c, 107, 70, 2, 6, INK);
      },
      [108, 76]
    ],
    stall: [
      'gate',
      c => {
        put(
          c,
          made('stall', () => T.stallTable()),
          50,
          94,
          { s: 1.25 }
        );
        who(c, 'mum', 98, 90, 'l');
        who(c, 'lad', 118, 94, 'l');
      }
    ],
    /* somebody with a tuba, and the backs of the people who've come to hear it */
    band: [
      'out',
      c => {
        put(
          c,
          made('bst', () => Ld.band('summer')),
          66,
          86
        );
        who(c, { skin: 'b', hair: 'grey', top: 'red', style: 'short', hat: 'flat' }, 66, 74, 'd', 'play', 0.9);
        put(
          c,
          made('tuba', () => T.tuba(0)),
          66,
          70,
          { s: 0.9, sh: 0 }
        );
        for (const [k, x] of [
          ['mum', 20],
          ['lad', 44],
          ['ode', 88],
          ['brenda', 112]
        ])
          who(c, k, x, 122, 'u');
      }
    ],
    /* photos, on Brenda's washing line */
    meet: [
      'out',
      c => {
        const y = x => 22 + 10 * 4 * (x / W) * (1 - x / W);
        for (let x = 0; x < W; x++) r(c, x, y(x), 1, 1, CREAM);
        for (let i = 0; i < 4; i++) {
          const x = 18 + i * 25;
          at(
            c,
            made('bph' + i, () => LL.BandArt.photo(i)),
            x - 9,
            y(x) - 2,
            1
          );
        }
        who(c, 'brenda', 112, 94, 'l');
        who(c, 'mum', 26, 96, 'r');
        who(c, 'lad', 48, 98, 'r');
      },
      [43, 42]
    ],
    gate: [
      'gate',
      c => {
        const l = [{ k: 'cup', n: 6, q: 2 }, { o: 0 }, { k: 'pot', n: 2, q: 2 }, { o: 7 }, { k: 'whole', n: 1, q: 2 }];
        me(c, 52, 78);
        c.drawImage(
          made('gst', () => LL.stallArt.inYard(1, l, 0, 0)),
          4,
          50
        );
        who(c, 'ode', 112, 96, 'l');
      },
      [52, 60]
    ],
    haggle: [
      'gate',
      c => {
        const a = LL.stallArt,
          f = made('hagf', () => LL.face({ ...LL.who(D.PEOPLE.fern), tall: 1 }, 0, 0, 'happy'));
        c.drawImage(f, 6, 16);
        c.drawImage(a.odd('teapot'), 6, 52);
        r(c, 0, 92, W, 8, '#a3c9e2');
        r(c, 0, 92, W, 1, INK);
        plate(c, 74, 20, 50, 18, YEL, '#d9a400');
        plate(c, 74, 42, 50, 18, YEL, '#d9a400');
        plate(c, 74, 64, 50, 18, WHITE, '#e6dcc4');
        for (let i = 0; i < 3; i++) r(c, 82, 28 + i * 22, 34 - i * 6, 3, INK);
      },
      [100, 30]
    ],
    honesty: [
      'gate',
      c => {
        r(c, 8, 80, 116, 6, '#cf9555');
        r(c, 8, 80, 116, 1, '#ecc07e');
        r(c, 8, 86, 116, 14, '#7a4a2a');
        r(c, 7, 79, 118, 1, INK);
        c.drawImage(LL.stallArt.box(), 12, 27);
        c.drawImage(LL.stallArt.odd('gnome'), 62, 40);
        paper(c, 74, 10, 44, 24);
        lines(c, 79, 16, 34, 3);
      },
      [40, 36]
    ],
    sunday: [
      'table',
      c => {
        const e = (k, x, y, late) =>
          c.drawImage(
            made('env' + k, () => LL.sundayArt.envelope({ k, late }, 0)),
            x,
            y
          );
        c.drawImage(
          made('calh', () => LL.sundayArt.calendar(2, 0)),
          72,
          6
        );
        e('water', 58, 40);
        e('power', 6, 4);
        e('rent', 10, 36);
      },
      [40, 34]
    ],
    paper: [
      'table',
      c => {
        r(c, 11, 7, 106, 90, INK);
        r(c, 12, 8, 104, 88, '#ece4d0');
        r(c, 12, 8, 104, 1, '#ffffff');
        r(c, 18, 14, 40, 5, '#3b3440');
        r(c, 18, 22, 92, 2, '#3b3440');
        c.drawImage(LL.paperArt.pic('duck'), 60, 28, 78, 66, 18, 27, 78, 66);
        for (let i = 0; i < 9; i++) r(c, 100, 28 + i * 7, i % 4 === 3 ? 6 : 11, 2, '#a9a08f');
      }
    ],
    grant: [
      'table',
      c => {
        paper(c, 16, 8, 62, 84);
        r(c, 22, 14, 34, 5, '#3f7d4a');
        for (let i = 0; i < 3; i++) {
          tick(c, 22, 30 + i * 18);
          lines(c, 37, 31 + i * 18, 34, 2, '#8d7a58');
        }
        coins(c, 90, 86, 9);
        coins(c, 110, 86, 6);
      },
      [28, 54]
    ],
    gifts: [
      'out',
      c => {
        put(
          c,
          made('box1', () => Ld.leftBox(1)),
          56,
          94,
          { s: 2 }
        );
        pic(c, 'bag', 108, 94, 1.4);
      },
      [58, 62]
    ],
    make: [
      'shed',
      c => {
        put(
          c,
          made('mktable', () => LL.workTable(1)),
          62,
          94,
          { s: 2 }
        );
        pic(c, 'good_toy', 108, 95, 0.9);
      },
      [62, 58]
    ],

    build: [
      0,
      c => {
        r(c, 0, 0, W, H, '#4a6b8f');
        for (let i = 0; i < W; i += 11) r(c, i, 0, 1, H, '#5d80a6');
        for (let i = 0; i < H; i += 11) r(c, 0, i, W, 1, '#5d80a6');
        [
          ['run', 0.62],
          ['fan', 1],
          ['bed', 0.92],
          ['tin', 1.05]
        ].forEach(([k, s], i) => {
          const x = 8 + (i % 2) * 60,
            y = 6 + ((i / 2) | 0) * 46,
            p = icon(k);
          plate(c, x, y, 56, 42);
          c.drawImage(
            p,
            round(x + 28 - (p.width * s) / 2),
            round(y + 20 - (p.height * s) / 2),
            p.width * s,
            p.height * s
          );
        });
      },
      [40, 30]
    ],
    land: [
      'out',
      c => {
        for (const x of [14, 116]) {
          r(c, x, 62, 3, 14, '#6b4630');
          r(c, x, 62, 1, 14, '#c98a55');
        }
        for (let i = 0; i < 25; i++) r(c, 17 + i * 4, 65 + ((i % 25) / 24) * 0, 2, 1, WHITE);
        pic(c, 'stake', 66, 94, 1.9);
      },
      [68, 54]
    ],
    next: [
      'out',
      c => {
        const F = LL.fortArt;
        /* Mr Oddy's three, wondering if you've got anything, and the hedge they're looking over */
        for (const [x, y, i] of [
          [76, 48, 0],
          [104, 44, 1],
          [91, 53, 2]
        ])
          at(
            c,
            made('janet' + i, () => F.sheep(i)),
            x,
            y
          );
        r(c, 0, 62, W, 16, INK);
        r(c, 0, 63, W, 14, '#2f6540');
        for (let i = 0; i < 150; i++) {
          const x = rnd(i, 3, 7) * W,
            y = 61 + rnd(i, 9, 2) * 14;
          r(c, x, y, 3, 2, ['#3a7a4a', '#4f9a54', '#6fb85a'][i % 3]);
        }
        pic(
          c,
          made('oddysign', () => F.sign('')),
          40,
          95,
          1
        );
      },
      [56, 72]
    ],
    patch: [
      'out',
      c => {
        const V = LL.patchArt,
          e = V.earth(96, 48, { rows: 3, wet: 1 });
        c.drawImage(V.rim(96, 48, 0.8), 17, 35);
        c.drawImage(e, 22, 40);
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < 5; i++) {
            const q = V.plant(['herb', 'green', 'carrot'][j], 3, 0.92, i, j, '', 1);
            c.drawImage(q, round(32 + i * 19 - q.width / 2), round(56 + j * 16 - q.height + 4));
          }
        pic(c, V.marker('carrot', 1.7), 18, 92);
        pic(c, V.can(1), 104, 44, 0.8);
        /* the last of the watering */
        for (let i = 0; i < 7; i++) r(c, 70 + (i % 4) * 4, 24 + i * 3, 1, 3, i % 2 ? '#d5eef7' : '#8fd6f5');
      },
      [64, 74]
    ],
    tools: [
      'out',
      c => {
        pic(c, 'tl_barrow', 58, 92, 2);
        put(
          c,
          made('broom', () => LL.P.tl_broom()),
          112,
          92,
          { s: 1.4 }
        );
        /* a label on a bit of string */
        r(c, 37, 60, 1, 7, INK);
        paper(c, 27, 67, 20, 13);
        heart(c, 37, 69, 0.6);
      },
      [60, 70]
    ],
    hot: [
      'out',
      c => {
        pic(c, 'hot', 112, 34, 2, { sh: 0 });
        pic(c, 'shade', 44, 72, 1.6, { sh: 0 });
        bun(c, 'c', 'flop', 46, 88, { k: 1.05 });
        pic(c, 'fan', 106, 94, 1.3);
      }
    ],
    half: [
      'out',
      c => {
        const a = LL.halfArt;
        paper(c, 8, 5, 77, 62, '#f3e8cc');
        c.drawImage(made('hmap', a.little), 9, 6);
        c.drawImage(
          made('hhole', () => LL.FieldArt.hole(1, 1)),
          72,
          66
        );
        c.drawImage(
          made('htok', () => a.token(1)),
          77,
          67
        );
        c.drawImage(
          made('hveg', () => LL.FieldArt.pulled('carrot', 'summer', 1)),
          14,
          20
        );
        c.drawImage(made('hspade', a.spade), 104, -6);
      },
      [74, 82]
    ],
    rain: [
      'out',
      c => {
        pic(c, 'cover', 40, 66, 1.7, { sh: 0 });
        bun(c, 'c', 'loaf', 40, 88, { k: 1.05 });
        pic(c, 'towel', 108, 90, 1.6);
        for (let i = 0; i < 16; i++) r(c, 6 + ((i * 47) % 124), 16 + ((i * 23) % 22), 1, 5, '#8fd6f5');
      }
    ],
    days: [
      'out',
      c => {
        c.drawImage(
          made('bunt', () => Gr.bunting(150)),
          -8,
          4
        );
        who(c, 'brenda', 30, 92, 'r');
        pic(c, 'basket', 56, 93, 1);
        bun(c, 'a', 'eat', 98, 93, { k: 1.05 });
        for (const [x, y] of [
          [74, 82],
          [82, 92],
          [118, 80],
          [66, 70]
        ]) {
          r(c, x, y, 5, 4, INK);
          r(c, x + 1, y, 3, 3, YEL);
          r(c, x + 2, y + 4, 1, 4, '#3f7d4a');
        }
      }
    ],
    play: [
      'out',
      c => {
        put(
          c,
          made('digbox', () => Ld.digbox()),
          26,
          90,
          { sh: 0 }
        );
        put(
          c,
          made('tunnel', () => LL.tunnel()),
          74,
          92
        );
        put(
          c,
          made('ramp', () => Ld.ramp()),
          110,
          74,
          { sh: 0 }
        );
        bun(c, 'c', 'hop1', 60, 58, { k: 0.95, up: 6 });
        bun(c, 'a', 'front', 26, 84, { k: 0.75, sh: 0 });
      }
    ],

    photo: [
      'out',
      c => {
        bun(c, 'a', 'flop', 50, 74, { k: 1.35 });
        for (const [x, y, a, b] of [
          [14, 24, 1, 1],
          [98, 24, -1, 1],
          [14, 82, 1, -1],
          [98, 82, -1, -1]
        ]) {
          r(c, a > 0 ? x : x - 11, b > 0 ? y : y - 1, 12, 2, WHITE);
          r(c, a > 0 ? x : x - 1, b > 0 ? y : y - 11, 2, 12, WHITE);
        }
        big(c, 'camera', 78, 62);
      },
      [104, 73]
    ],
    wear: [
      'out',
      c => {
        put(
          c,
          made('van', () => T.van()),
          44,
          92,
          { s: 1 }
        );
        me(c, 100, 92, 'd');
        pic(c, 'parcel', 119, 94, 0.7);
      }
    ],
    scrap: [
      'table',
      c => {
        paper(c, 8, 10, 58, 78, '#f6e7c4');
        paper(c, 66, 10, 58, 78, '#f6e7c4');
        r(c, 64, 10, 4, 78, '#97302a');
        photo(c, 36, 36, 'c', 'front', -0.06);
        lines(c, 16, 64, 42, 3, '#b39f78', 7);
        photo(c, 95, 34, 'b', 'loaf', 0.08, '#a9d6ee');
        lines(c, 74, 62, 34, 2, '#b39f78', 7);
        at(c, 'curl', 109, 72, 0.8);
      },
      [116, 80]
    ],
    /* the calendar, with the third week about to go on */
    weeks: [
      0,
      c => {
        r(c, 0, 0, W, H, '#8fb39a');
        for (let x = 4; x < W; x += 24) r(c, x, 0, 12, H, '#84aa90');
        paper(c, 13, 9, 106, 88, '#fffaf0');
        r(c, 14, 10, 104, 11, '#c4453a');
        r(c, 14, 10, 104, 1, '#e0705c');
        r(c, 14, 20, 104, 1, '#8e2f27');
        for (let x = 20; x < 116; x += 8) {
          r(c, x, 5, 2, 8, '#5c6675');
          r(c, x, 5, 1, 8, '#dfe4ea');
        }
        const Q = [
            [17, 24, '#c25878', '#fdeef2'],
            [67, 24, '#c25878', '#fdeef2'],
            [17, 60, '#3f8a4a', '#f1f9e0'],
            [67, 60, '#3f8a4a', '#f1f9e0']
          ],
          snap = (x, y, k, pose, bg, tilt = 0) => {
            c.save();
            c.translate(x + 23, y + 16);
            c.rotate(tilt);
            c.globalAlpha = 0.25;
            r(c, -20 + (tilt ? 4 : 1), -13 + (tilt ? 7 : 2), 41, 28, INK);
            c.globalAlpha = 1;
            r(c, -21, -14, 41, 28, '#c9b78e');
            r(c, -21, -14, 40, 27, '#ffffff');
            r(c, -19, -12, 36, 23, bg);
            r(c, -19, -12, 36, 8, '#5fa04e');
            const p = rab(k === 'd' ? { id: 'ivy' } : { coat: COATS[BUN[k]] || COAT(BUN[k]) }, pose, 0.72);
            c.drawImage(p, round(-1 - p.width / 2), round(11 - p.height));
            c.restore();
          };
        Q.forEach(([x, y, q, bg], i) => {
          r(c, x, y, 48, 34, bg);
          r(c, x, y, 48, 3, q);
          if (i > 1) return;
          snap(x, y + 2, 'bc'[i], ['loaf', 'front'][i], '#8ec66b');
          const b = new Px(10, 13);
          b.rect(0, 0, 10, 13, INK);
          b.rect(1, 1, 8, 11, q);
          LL.text(b, String(i + 1), 3, 2, '#ffffff');
          c.drawImage(b.canvas(), x - 2, y + 1);
        });
        const n = new Px(20, 18);
        for (let i = 0; i < 70; i++)
          n.set(10 + Math.cos(i / 9.8) * (8 + i / 60), 9 + Math.sin(i / 9.8) * (7 + i / 60), '#d9402e');
        LL.text(n, '4', 8, 5, '#3f8a4a');
        c.drawImage(n.canvas(), 81, 69);
        snap(20, 57, 'a', 'front', '#a5d07c', -0.07);
      },
      0
    ]
  };

  /* one picture, ready to put on a page. It's kept until the scrapbook or the handbook's put away */
  LL.helpPic = k =>
    keep('help' + k + (G() && G().me ? JSON.stringify(G().me.look) : ''), () => {
      const [bg, draw] = ART[k],
        n = document.createElement('canvas'),
        c = n.getContext('2d');
      n.width = W;
      n.height = H;
      c.imageSmoothingEnabled = false;
      if (bg) c.drawImage(scenery(bg, W, H), 0, 0);
      draw(c);
      return n;
    });
  LL.helpTap = k => ART[k] && ART[k][2] && [ART[k][2][0] / W, ART[k][2][1] / H];
  LL.helpHas = k => !!ART[k];
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
