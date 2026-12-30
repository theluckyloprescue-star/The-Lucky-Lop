/* The Lucky Lop: making a thank-you card. You choose the front, decorate it, read what's gone inside, stick a stamp on and post it.
   Nothing here can go wrong. The rules are in www/js/post.js, and the words in www/words/screens/cards.js */
(LL => {
  const { Px, INK, rnd } = LL,
    S = Sim,
    D = LD,
    UI = LL.UI,
    W = LL.World,
    P = LL.Panels,
    A = LL.Audio,
    M = LL.Main,
    C = LL.Close,
    G = () => M.g;
  const { min, max, round, floor, sin, cos, hypot, abs, PI } = Math;
  const pic = (k, f) => W.spr('card:' + k, f);

  /* ---------- colours ---------- */
  const PAPER = ['#a7d8ee', '#fff2a0', '#b9e0a5', '#ffc9d6', '#d9c7ea', '#fffaf0'],
    RED = ['#7e221b', '#a93325', '#d9402f', '#f27463', '#ffb3a4'],
    GOLD = ['#a86c12', '#d99a1c', '#ffc928', '#ffe272', '#fff6c4'],
    GREEN = ['#24503a', '#357346', '#5aa552', '#8ccb5d', '#c3ea88'],
    ORANGE = ['#8f3f12', '#c9601d', '#f08a3a', '#ffb066', '#ffd9a8'],
    PINK = ['#9c3f63', '#cf6088', '#f58bab', '#ffb3c8', '#ffdbe6'],
    BLUE = ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc', '#b9e2f4'],
    PLUM = ['#4b3466', '#6a4c8a', '#8f6fb0', '#b89ad2', '#dccaea'],
    WOOD = ['#6e4629', '#87582f', '#a06f3d', '#b98650', '#d0a068'],
    WHITE = { ear: 'up', body: 'white', head: 'white', ears: 'white', chest: 'white', feet: 'white', fur: 1 };
  const CW = 124,
    CH = 156;
  const big = (p, s, x, y, c, f = 2) => {
    const t = new Px(LL.width(s) + 4, 14);
    LL.text(t, s, 1, 1, c);
    for (let j = 0; j < t.h; j++)
      for (let i = 0; i < t.w; i++) if (t.d[(j * t.w + i) * 4 + 3]) p.rect(x + i * f, y + j * f, f, f, c);
  };

  /* a dark edge, for a picture that fills its sheet */
  const rim = p => {
    p.rect(0, 0, p.w, 1, INK);
    p.rect(0, p.h - 1, p.w, 1, INK);
    p.rect(0, 0, 1, p.h, INK);
    p.rect(p.w - 1, 0, 1, p.h, INK);
    return p;
  };

  /* ---------- shapes the fronts and the stickers share. x, y: the middle. s: how big ---------- */
  const heart = (p, x, y, s, r = RED) => {
      p.soft(
        [
          [x - 4.2 * s, y - 2.6 * s, 4.9 * s, 4.7 * s],
          [x + 4.2 * s, y - 2.6 * s, 4.9 * s, 4.7 * s],
          [x, y + 0.8 * s, 6.4 * s, 4.6 * s],
          [x, y + 3.6 * s, 3.9 * s, 4.2 * s],
          [x, y + 6 * s, 1.7 * s, 2.8 * s]
        ],
        r,
        { depth: 3 + s }
      );
    },
    flower = (p, x, y, s, r = PINK, mid = GOLD) => {
      for (let i = 0; i < 6; i++)
        p.soft([[x + cos(i * 1.047 + 0.5) * 4.6 * s, y + sin(i * 1.047 + 0.5) * 4.6 * s, 3.1 * s, 3.1 * s]], r, {
          depth: 3
        });
      p.soft([[x, y, 2.9 * s, 2.8 * s]], mid, { depth: 3 });
    },
    leaf = (p, x, y, s, a = 0.6) => {
      p.soft([[x, y, 6.4 * s, 3.2 * s, a]], GREEN, { depth: 3 });
      p.line(x - cos(a) * 5 * s, y - sin(a) * 5 * s, x + cos(a) * 5 * s, y + sin(a) * 5 * s, GREEN[1]);
    },
    carrot = (p, x, y, s, lean = 0) => {
      for (const i of [-1, 0, 1])
        p.soft([[x + i * 2.4 * s - lean * 4 * s, y - 8.4 * s + abs(i) * s, 1.7 * s, 4 * s, i * 0.4]], GREEN, {
          depth: 3
        });
      const l = [];
      for (let i = 0; i < 6; i++)
        l.push([x + lean * i * 1.1 * s, y - 3.4 * s + i * 2.4 * s, (4.3 - i * 0.62) * s, 2.6 * s]);
      p.soft(l, ORANGE, { depth: 4 });
      for (const i of [0, 2, 4])
        p.rect(x - 2 * s + lean * i * s, y - 2 * s + i * 2.2 * s, 2.4 * s, max(1, s * 0.6), ORANGE[1]);
    },
    star = (p, x, y, s, r = GOLD) => {
      const R = [];
      for (let i = 0; i < 10; i++) {
        const a = -PI / 2 + (i * PI) / 5,
          q = (i % 2 ? 3.6 : 8.2) * s;
        R.push([x + cos(a) * q, y + sin(a) * q]);
      }
      const inn = (X, Y) => {
        let z = 0;
        for (let i = 0, j = 9; i < 10; j = i++) {
          const [a, b] = R[i],
            [c, d] = R[j];
          if (b > Y !== d > Y && X < ((c - a) * (Y - b)) / (d - b) + a) z = !z;
        }
        return z;
      };
      for (let j = floor(y - 9 * s); j < y + 9 * s; j++)
        for (let i = floor(x - 9 * s); i < x + 9 * s; i++)
          if (inn(i + 0.5, j + 0.5)) p.set(i, j, r[max(1, min(4, round(2.4 + (x - i + (y - j)) / (6 * s))))]);
    },
    paw = (p, x, y, s, r = PLUM) => {
      p.soft([[x, y + 3 * s, 5 * s, 4 * s]], r, { depth: 3 });
      for (const [a, b] of [
        [-5.4, -1.6],
        [-2, -5],
        [2.4, -5],
        [5.8, -1.4]
      ])
        p.soft([[x + a * s, y + b * s, 1.9 * s, 2.5 * s]], r, { depth: 2 });
    },
    bow = (p, x, y, s, r = BLUE) => {
      p.soft([[x - 2.6 * s, y + 5 * s, 1.7 * s, 4.4 * s, 0.4]], r, { depth: 3 });
      p.soft([[x + 2.6 * s, y + 5 * s, 1.7 * s, 4.4 * s, -0.4]], r, { depth: 3 });
      p.soft([[x - 5 * s, y - 0.6 * s, 4.6 * s, 3.8 * s, 0.35]], r, { depth: 3 });
      p.soft([[x + 5 * s, y - 0.6 * s, 4.6 * s, 3.8 * s, -0.35]], r, { depth: 3 });
      p.soft([[x, y, 2.1 * s, 2.4 * s]], r, { depth: 2 });
    },
    sun = (p, x, y, s) => {
      for (let i = 0; i < 8; i++)
        p.soft([[x + cos(i * 0.785) * 6.6 * s, y + sin(i * 0.785) * 6.6 * s, 1.8 * s, 1.5 * s, i * 0.785]], ORANGE, {
          depth: 2
        });
      p.soft([[x, y, 5 * s, 5 * s]], GOLD, { depth: 4 });
    };

  /* ---------- stickers ---------- */
  const STICK = {
      heart: p => heart(p, 12, 12, 1),
      star: p => star(p, 12, 12.4, 1.1),
      flower: p => flower(p, 12, 12, 1.05),
      leaf: p => {
        leaf(p, 10, 14, 1, -0.7);
        leaf(p, 15, 11, 0.8, -1.3);
      },
      carrot: p => carrot(p, 11, 11.6, 0.95, 0.4),
      paw: p => paw(p, 12, 12, 1),
      bow: p => bow(p, 12, 10, 1),
      sun: p => sun(p, 12, 12, 1)
    },
    MOST = 16;
  /* cut out with a white edge, the way stickers are */
  const sticker = k => {
    const q = new Px(24, 24);
    STICK[k](q);
    q.outline('#fffdf6');
    const p = new Px(26, 26);
    for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) if (q.on(i, j)) p.set(i + 2, j + 2, '#2b1c22', 0.32);
    return p.blit(q, 0, 0);
  };
  for (const k in STICK) LL.P['stk_' + k] = () => sticker(k);

  /* ---------- the front ---------- */
  const FRONT = ['rab', 'heart', 'flower', 'carrot', 'words'];
  const art = {
    rab(p, l) {
      p.soft([[62, 118, 46, 9]], GREEN, { depth: 4 });
      const r = LL.rabbit(l.coat || WHITE, 'front', 3, {});
      p.blit(r, round(62 - r.w / 2), round(125 - r.h));
      for (const [x, y, s] of [
        [26, 30, 0.7],
        [98, 34, 0.7],
        [62, 20, 0.5]
      ])
        heart(p, x, y, s);
    },
    heart(p) {
      heart(p, 62, 68, 3.7);
      for (const [x, y, s] of [
        [24, 28, 0.8],
        [101, 32, 0.6],
        [26, 116, 0.6],
        [100, 114, 0.8]
      ])
        heart(p, x, y, s, PINK);
    },
    flower(p) {
      for (const [x, y, b, r, m] of [
        [34, 52, 134, PLUM, GOLD],
        [90, 58, 134, PINK, GOLD],
        [62, 38, 134, GOLD, ORANGE]
      ]) {
        for (let j = y; j < b; j++) p.rect(round(x + sin((j - y) * 0.05) * 3), j, 3, 1, j % 5 ? GREEN[2] : GREEN[1]);
        leaf(p, x + 10, y + 46, 1.2, -0.6);
        leaf(p, x - 6, y + 58, 1.1, 0.7);
        flower(p, x, y, 2.3, r, m);
      }
    },
    carrot(p) {
      carrot(p, 40, 74, 2.3, -0.12);
      carrot(p, 84, 74, 2.3, 0.12);
      carrot(p, 62, 80, 2.7);
      bow(p, 62, 66, 1.9, RED);
    },
    words(p) {
      const a = WORDS.cards.thank,
        b = WORDS.cards.you;
      star(p, 62, 28, 1.3);
      big(p, a, round(62 - LL.width(a) * 1.5), 46, '#a93325', 3);
      big(p, b, round(62 - LL.width(b) * 1.5), 82, '#a93325', 3);
      for (let i = 0; i < 9; i++) p.oval(26 + i * 9, 122, 2, 2, [RED[2], GOLD[2], BLUE[2]][i % 3]);
    }
  };
  /* one you made for the stall: the stamp you pressed down, and what you wrote on it */
  const BUN = ['#4a2c18', '#5f3a20', '#7a4a26', '#8f5a32', '#a87044'];
  const own = (p, m = { k: 0, m: 0 }) => {
    if (m.k) [0, heart, flower, carrot][m.k](p, 62, 62, 2.8);
    else {
      p.soft(
        [
          [50, 42, 6, 20],
          [74, 42, 6, 20],
          [62, 74, 26, 22]
        ],
        BUN,
        { depth: 5 }
      );
      p.oval(52, 70, 3, 4, '#fffaf0');
      p.oval(72, 70, 3, 4, '#fffaf0');
      p.oval(62, 80, 4, 3, '#ff8fb0');
    }
    const s = D.CARDSAY[m.m] || D.CARDSAY[0];
    LL.text(p, s, round(62 - LL.width(s) / 2), 116, '#7a2422');
  };
  const front = l => {
    const p = new Px(CW, CH);
    p.rect(0, 0, CW, CH, '#fffdf6');
    p.rect(0, 0, 5, CH, '#e8dcc2');
    p.rect(5, 0, 1, CH, '#d3c4a4');
    p.rect(9, 8, CW - 17, CH - 16, PAPER[l.k === 'own' && l.own ? l.own.c : l.c]);
    for (let j = 0; j < 15; j++)
      for (let i = 0; i < 12; i++) if ((i + j) % 2) p.rect(13 + i * 9, 12 + j * 9, 2, 2, '#ffffff', 0.4);
    const q = new Px(CW, CH);
    l.k === 'own' ? own(q, l.own) : art[l.k](q, l);
    p.blit(q, 2, 0);
    return rim(p);
  };
  const key = l =>
    l.k + l.c + (l.k === 'rab' ? JSON.stringify(l.coat || WHITE) : l.k === 'own' ? JSON.stringify(l.own || 0) : '');
  const frontPic = l => pic('f' + key(l), () => front(l));
  /* a card that's come in the post is one of the same ones. www/post.js shows it */
  LL.card = frontPic;

  /* ---------- the table, seen from above ---------- */
  const table = (w, h) => {
    const p = new Px(w, h);
    for (let y = 0; y < h; y++) {
      const b = floor(y / 46);
      for (let x = 0; x < w; x++) {
        const n = rnd(floor(x / 23) + b * 7, y, 5);
        p.set(x, y, y % 46 === 0 ? WOOD[0] : n > 0.86 ? WOOD[1] : n < 0.1 ? WOOD[3] : WOOD[2]);
      }
      if (y % 46 === 0) for (let i = 0; i < 4; i++) p.rect(floor(rnd(i, b, 9) * w), y, 2, 46, WOOD[1]);
    }
    const cx = round(w / 2),
      mw = min(210, w - 150),
      my = 18;
    /* a green cutting mat */
    p.rect(cx - mw / 2 + 3, my + 3, mw, h, '#2b1c22', 0.28);
    p.rect(cx - mw / 2, my, mw, h, '#2f6b58');
    p.rect(cx - mw / 2 + 4, my + 4, mw - 8, h, '#3a7d67');
    for (let x = 0; x < mw - 12; x += 14) p.rect(cx - mw / 2 + 8 + x, my + 4, 1, h, '#5a9c84', 0.55);
    for (let y = my + 10; y < h; y += 14) p.rect(cx - mw / 2 + 4, y, mw - 8, 1, '#5a9c84', 0.55);
    /* things lying about. Each is drawn on its own first, for a clean edge and a shadow */
    const lay = (x, y, W0, H0, f) => {
      const q = new Px(W0, H0);
      f(q);
      q.outline(INK);
      for (let j = 0; j < H0; j++)
        for (let i = 0; i < W0; i++) if (q.on(i, j)) p.set(x + i + 3, y + j + 4, '#2b1c22', 0.3);
      p.blit(q, x, y);
    };
    const L = cx - mw / 2,
      R = cx + mw / 2;
    /* a mug, from above */
    lay(round(L - 74), 58, 54, 46, q => {
      q.soft([[44, 23, 8, 7]], BLUE, { depth: 3 });
      q.oval(43, 23, 3.4, 3, WOOD[2]);
      q.soft([[22, 23, 20, 20]], BLUE, { depth: 6 });
      q.oval(22, 23, 15.5, 15.5, '#8a4f22');
      q.oval(20, 21, 11, 11, '#a5652f');
      q.oval(16, 17, 3.4, 2.4, '#cf9660');
    });
    /* scissors */
    lay(round(L - 82), 128, 66, 52, q => {
      for (let i = 0; i < 3; i++) {
        q.line(26, 28 + i, 60, 10 + i, i ? '#b7bfcc' : '#e4e9f0');
        q.line(26, 20 + i, 60, 34 + i, i ? '#9aa3b3' : '#d3dbe6');
      }
      for (const [x, y] of [
        [14, 34],
        [14, 14]
      ]) {
        q.soft([[x, y, 10, 8]], RED, { depth: 4 });
        for (let j = -5; j < 6; j++)
          for (let i = -6; i < 7; i++) if (hypot(i / 6, j / 4.6) < 1) q.d[((y + j) * q.w + x + i) * 4 + 3] = 0;
      }
      q.oval(30, 24, 2, 2, '#5c5a66');
    });
    /* a tin of pencils, and a reel of ribbon */
    lay(round(R + 16), 50, 62, 58, q => {
      q.soft([[30, 34, 21, 20]], GOLD, { depth: 6 });
      q.oval(30, 33, 16, 15, '#4a3226');
      for (const [x, y, a, b, c] of [
        [24, 34, 8, 6, RED],
        [33, 36, 50, 8, BLUE],
        [28, 28, 30, 2, GREEN],
        [36, 30, 60, 26, PLUM],
        [22, 40, 2, 28, ORANGE]
      ])
        for (let i = -1; i < 3; i++) q.line(x + i, y, a + i, b, c[2 + (i === 0) - (i === 2)]);
    });
    lay(round(R + 26), 128, 52, 52, q => {
      q.soft([[24, 25, 20, 20]], PINK, { depth: 6 });
      for (let a = 0; a < 6.3; a += 0.05) q.set(24 + cos(a) * 14, 25 + sin(a) * 14, PINK[1]);
      q.oval(24, 25, 8, 8, '#fff6df');
      q.oval(24, 25, 4, 4, WOOD[1]);
      for (let i = 0; i < 9; i++) q.rect(38 + i, 36 + round(sin(i * 0.8) * 2) + i, 4, 3, PINK[2 + (i % 2)]);
    });
    return p;
  };

  /* the same table's used for wrapping parcels: www/bunbay.js */
  LL.cardTable = table;

  /* ---------- inside, the envelope and the stamps ---------- */
  const IW = 152,
    IH = 176;
  const insides = () => {
    const p = new Px(IW * 2, IH);
    p.rect(0, 0, IW * 2, IH, '#fffdf6');
    p.rect(IW - 6, 0, 6, IH, '#efe5cf');
    p.rect(IW, 0, 4, IH, '#f6eedd');
    p.rect(IW - 1, 0, 1, IH, '#d3c4a4');
    /* the left side: a doodle where the back of the front shows */
    for (let i = 0; i < 5; i++)
      paw(p, 40 + i * 17 + (i % 2) * 6, 144 - i * 26, 0.9, ['#e6dcc6', '#e6dcc6', '#e6dcc6', '#ece4d2', '#ece4d2']);
    return rim(p);
  };
  const EW = 206,
    EH = 126;
  const envelope = who => {
    const p = new Px(EW, EH);
    p.rect(0, 0, EW, EH, '#fdf3da');
    p.rect(0, 0, EW, 3, '#fffaf0');
    p.rect(0, EH - 4, EW, 4, '#e3d3ae');
    for (let i = 0; i < 26; i++) {
      p.rect(i * 2, EH - 4 - i, 2, 1, '#ecdfc0');
      p.rect(EW - 2 - i * 2, EH - 4 - i, 2, 1, '#ecdfc0');
    }
    const f = LL.width(who) * 2 < EW - 36 ? 2 : 1;
    big(p, who, 18, 54, '#2f3f74', f);
    [92, 74, 50].forEach((n, i) => {
      for (let x = 0; x < n; x++)
        p.rect(19 + x, 84 + i * 11 + round(sin(x * 0.9 + i * 2) * 1.6 + sin(x * 0.37) * 1.2), 1, 2, '#6a78ab');
    });
    return rim(p);
  };
  const STAMP = ['rabbit', 'carrot', 'flower', 'heart'];
  const stamp = k => {
    const p = new Px(34, 40);
    p.rect(2, 2, 30, 36, '#fffdf6');
    for (let i = 0; i < 8; i++) for (const y of [1, 37]) p.rect(2 + i * 4, y, 2, 2, '#fffdf6');
    for (let i = 0; i < 9; i++) for (const x of [1, 31]) p.rect(x, 2 + i * 4, 2, 2, '#fffdf6');
    p.rect(5, 5, 24, 30, [BLUE[3], GREEN[4], GOLD[3], PINK[4]][k]);
    if (k === 0) {
      const r = LL.rabbit(WHITE, 'loaf', 0.8, {});
      p.oval(17, 31, 11, 4, GREEN[2]);
      p.blit(r, round(17 - r.w / 2), 33 - r.h);
    } else [0, carrot, flower, heart][k](p, 17, 19, 1.25);
    p.outline('#b9a880');
    return p;
  };
  STAMP.forEach((_, i) => (LL.P['stamp' + i] = () => stamp(i)));

  /* ---------- the post box, close to ---------- */
  const PB = { w: 126, slot: [63, 74] };
  const box = h => {
    const p = new Px(PB.w, h),
      cyl = (x, y, w, H, c = RED) => {
        for (let i = 0; i < w; i++) {
          const u = i / w;
          p.rect(
            x + i,
            y,
            1,
            H,
            c[u < 0.07 ? 1 : u < 0.2 ? 3 : u < 0.3 ? 4 : u < 0.42 ? 3 : u < 0.74 ? 2 : u < 0.92 ? 1 : 0]
          );
        }
      };
    p.soft([[63, 22, 52, 17]], RED, { depth: 8 });
    cyl(8, 26, 110, 13);
    p.rect(8, 38, 110, 2, RED[0]);
    cyl(15, 40, 96, h - 40);
    /* the slot, with the dark behind it */
    p.rect(24, 62, 78, 24, RED[1]);
    p.rect(24, 62, 78, 2, RED[4]);
    p.rect(28, 68, 70, 11, '#17131d');
    p.rect(28, 79, 70, 2, RED[3]);
    /* the white card that never says anything helpful */
    p.rect(36, 100, 54, 42, '#2a2430');
    p.rect(38, 102, 50, 38, '#fffdf6');
    LL.text(p, WORDS.cards.nextPost, round(63 - LL.width(WORDS.cards.nextPost) / 2), 105, '#a93325');
    LL.text(p, WORDS.cards.nowAndThen1, round(63 - LL.width(WORDS.cards.nowAndThen1) / 2), 117, '#2a2430');
    LL.text(p, WORDS.cards.nowAndThen2, round(63 - LL.width(WORDS.cards.nowAndThen2) / 2), 127, '#2a2430');
    p.rect(15, h - 30, 96, 2, RED[0], 0.6);
    return p;
  };
  /* ---------- making one ---------- */
  const TOP = 14;
  const make = async again => {
    const g = G(),
      run = M.run,
      n = S.cardFor(g);
    if (!n) return;
    const rabs = [...g.rab.filter(r => r.met !== 0 && !S.away(r)), g.ivy],
      box0 = (g.made || []).find(m => m.k === 'card');
    /* somebody different on the front each time, to begin with */
    let ri = (g.thanks || 0) % rabs.length;
    const look = {
        /* a clean card every time */
        k: 'rab',
        c: 0,
        s: [],
        z: 0,
        coat: rabs[ri].coat,
        own: box0 && box0.o
      },
      st = { i: 0, t: 0, pick: 'heart', hold: -1, pop: -1, popT: 0, say: '', at: null, drop: 0, gone: 0, nudge: 0 };
    /* Ivy comes in and sits on whatever you're trying to write on */
    st.nudge = !again && g.own.fitout && Math.random() < 0.3 ? 2 : 0;
    const sat = !!st.nudge;
    let me;
    const redraw = () => {
        if (C.on === me) C.ui(me.ui());
      },
      say = s => {
        st.say = s;
        redraw();
      };
    const cardAt = (w, h) => [round(w / 2 - CW / 2), TOP + max(0, round((h - 58 - CH) / 2 - TOP / 2))];
    const sw = (k, v, on, inner, name) =>
        `<button class="sw ${on ? 'on' : ''}" data-c="${k}" data-v="${v}" aria-label="${name}">${inner}</button>`,
      bar = (l, end, off) =>
        `<div class="c-bm">${l}<button class="main" data-c="next" ${off ? 'disabled' : ''}>${end}</button></div>`,
      off = () => A.play('drop');
    /* the card with what's stuck on it */
    const drawCard = (x, X, Y, t) => {
      x.fillStyle = 'rgba(30,18,24,.3)';
      x.fillRect(X + 4, Y + 5, CW + 2, CH + 2);
      x.drawImage(frontPic(look), X, Y);
      look.s.forEach(([k, a, b], i) => {
        const c = pic('s' + k, () => sticker(k)),
          up = st.hold === i ? 3 : 0,
          z = st.pop === i && st.popT < 0.16 ? 1.5 - (st.popT / 0.16) * 0.5 : up ? 1.12 : 1,
          s = round(26 * z);
        x.drawImage(c, round(X + a - s / 2), round(Y + b - s / 2 - up), s, s);
      });
    };
    const shut = () =>
      C.close(() => {
        LL.Bench.clear();
        W.refresh();
      });
    const near = (x, y) => {
      const [X, Y] = cardAt(W.view.w, W.view.h);
      return [x - X, y - Y];
    };
    const flap = pic('flap', () => {
      const p = new Px(EW, 60);
      for (let j = 0; j < 58; j++)
        p.rect(round(j * 1.72) + 1, 58 - j, max(2, EW - 2 - round(j * 3.44)), 1, j % 9 === 8 ? '#ecdfc0' : '#f7ead0');
      return p.outline(INK);
    });

    const STEPS = [
      {
        /* the front */
        say: () => WORDS.cards.chooseAFront,
        ui: () =>
          bar(
            PAPER.map((c, i) =>
              sw(
                'pap',
                i,
                look.c === i,
                `<i class="sq" style="background:${c}"></i>`,
                WORDS.cards.paper + ' ' + (i + 1)
              )
            ).join('') +
              '<s></s>' +
              FRONT.map(k => sw('front', k, look.k === k, UI.pic('cf_' + k, 1), WORDS.cards.fronts[k])).join('') +
              (box0 ? sw('front', 'own', look.k === 'own', UI.pic('good_card', 0.6), WORDS.cards.theOneYouMade) : ''),
            WORDS.cards.next
          ),
        on: {
          pap(v) {
            look.c = +v;
            A.play('page');
            redraw();
          },
          front(v) {
            /* tap your rabbits again, and it's the next one */
            if (v === 'rab') {
              if (look.k === 'rab') ri = (ri + 1) % rabs.length;
              look.coat = rabs[ri].coat;
              st.say = WORDS.cards.thats(rabs[ri].name);
            } else st.say = v === 'own' ? WORDS.cards.itThanksThemTwice : '';
            look.k = v;
            A.play('page');
            redraw();
          }
        },
        draw(x, w, h) {
          const [X, Y] = cardAt(w, h);
          drawCard(x, X, Y);
          if (st.nudge) {
            const c = C.big(['ivy', 'loaf', 0, {}], 4);
            C.sit(x, c, w / 2 + (st.nudge === 2 ? 0 : 74), Y + (st.nudge === 2 ? 118 : 96), 4);
          }
        },
        tap(x, y) {
          if (!st.nudge) return;
          st.nudge--;
          A.play(st.nudge ? 'step' : 'hop');
          say(st.nudge ? WORDS.cards.ivyHasMovedTo : WORDS.cards.ivyHasGoneShe);
        },
        go() {
          if (st.nudge) this.tap(0, 0);
          else next();
        }
      },
      {
        /* stickers */
        say: () =>
          look.s.length >= MOST
            ? WORDS.cards.thatsEveryOne
            : look.s.length
              ? WORDS.cards.dragThem
              : WORDS.cards.tapToStick,
        ui: () =>
          bar(
            Object.keys(STICK)
              .map(k => sw('pick', k, st.pick === k, UI.pic('stk_' + k, 0.9), WORDS.cards.stickers[k]))
              .join('') +
              `<s></s><button class="soft" data-c="peel" ${look.s.length ? '' : 'disabled'}>${WORDS.cards.peelOneOff}</button>`,
            WORDS.cards.next
          ),
        on: {
          pick(v) {
            st.pick = v;
            redraw();
          },
          peel() {
            look.s.pop();
            st.pop = st.hold = -1;
            A.play('page');
            redraw();
          }
        },
        draw(x, w, h) {
          drawCard(x, ...cardAt(w, h));
        },
        down(x, y) {
          const [a, b] = near(x, y);
          let i = -1;
          look.s.forEach((q, j) => {
            if (hypot(q[1] - a, q[2] - b) < 13) i = j;
          });
          if (i >= 0) {
            /* pick it up, and it goes on top */
            look.s.push(look.s.splice(i, 1)[0]);
          } else {
            if (a < -6 || b < -6 || a > CW + 6 || b > CH + 6 || look.s.length >= MOST) return;
            look.s.push([st.pick, round(a), round(b)]);
            st.pop = look.s.length - 1;
            st.popT = 0;
          }
          st.hold = look.s.length - 1;
          A.play('page');
        },
        move(x, y) {
          if (st.hold < 0) return;
          const [a, b] = near(x, y),
            q = look.s[st.hold];
          q[1] = round(max(6, min(CW - 5, a)));
          q[2] = round(max(6, min(CH - 5, b)));
        },
        up() {
          if (st.hold < 0) return;
          st.hold = -1;
          A.play('stamp');
          redraw();
        },
        go: () => next()
      },
      {
        /* what it says inside. It writes itself, in the same letters as everything else, so it's as big as you've asked for */
        say: () => WORDS.cards.toWho(n.who.replace(/^The /, 'the ')),
        at: (w, h) => [round(w / 2 - IW / 2), max(6, round((h - 52 - IH) / 2))],
        ui() {
          const { w, h } = W.view,
            [X, Y] = this.at(w, h),
            name = g.me && g.me.name;
          return (
            `<div class="inn" style="left:calc(${X + IW / 2 + 10} * var(--s));top:calc(${Y + 8} * var(--s));width:calc(${IW - 18} * var(--s));height:calc(${IH - 18} * var(--s))"><p><span class="ink"></span><span class="wet">${UI.esc(n.ty)}</span></p><p class="love">${UI.esc(name ? WORDS.cards.loveFromYou(name) : WORDS.cards.loveFrom)}</p></div>` +
            bar('', WORDS.cards.intoTheEnvelope)
          );
        },
        start: () => A.play('page'),
        draw(x, w, h) {
          const u = min(1, st.t / 0.35),
            Y = this.at(w, h)[1],
            q = round(IW * u),
            X = round(w / 2 - IW / 2 + (IW / 2) * u),
            c = pic('in', insides),
            k = floor(min(n.ty.length, max(0, st.t - 0.4) * 60)),
            el = document.querySelector('#close .inn');
          x.fillStyle = 'rgba(30,18,24,.3)';
          x.fillRect(X - q + 4, Y + 5, IW + q + 2, IH + 2);
          x.drawImage(c, IW, 0, IW, IH, X, Y, IW, IH);
          if (q) x.drawImage(c, 0, 0, IW, IH, X - q, Y, q, IH);
          if (!el) return;
          el.classList.toggle('on', u === 1);
          const [a, b] = el.querySelectorAll('span');
          if (a.textContent.length === k) return;
          if (k < n.ty.length && k % 3 === 0) A.play('type');
          a.textContent = n.ty.slice(0, k);
          b.textContent = n.ty.slice(k);
        },
        tap() {
          st.t = max(st.t, 5);
        },
        go: () => next()
      },
      {
        /* the envelope and its stamp */
        say: () =>
          st.at
            ? st.at[0] > EW - 62 && st.at[1] < 50
              ? WORDS.cards.perfect
              : WORDS.cards.stillCounts
            : WORDS.cards.stickAStamp,
        ui: () =>
          bar(
            STAMP.map((s, i) => sw('stp', i, look.z === i, UI.pic('stamp' + i, 0.6), WORDS.cards.stamps[i])).join(''),
            WORDS.cards.postIt,
            !st.at || st.t < 0.7
          ),
        on: {
          stp(v) {
            look.z = +v;
            A.play('page');
            redraw();
          }
        },
        start: () => {
          setTimeout(() => step() === STEPS[3] && redraw(), 760);
        },
        at: (w, h) => [round(w / 2 - EW / 2), round((h - 52) / 2 - EH / 2) + 10],
        draw(x, w, h, dt) {
          const [X, Y] = this.at(w, h),
            u = min(1, st.t / 0.6);
          if (u < 1) {
            /* in it goes */
            x.drawImage(flap, X, Y - 56);
            const cy = Y - 60 + u * 64;
            x.save();
            x.beginPath();
            x.rect(0, 0, w, Y + 2);
            x.clip();
            x.drawImage(frontPic(look), round(w / 2 - CW / 2), round(cy));
            x.restore();
          }
          x.fillStyle = 'rgba(30,18,24,.3)';
          x.fillRect(X + 4, Y + 5, EW + 2, EH + 2);
          x.drawImage(
            pic('env' + n.who, () => envelope(n.who)),
            X,
            Y
          );
          const c = pic('stamp' + look.z, () => stamp(look.z));
          if (st.at) {
            const z = st.popT < 0.16 ? 1.5 - (st.popT / 0.16) * 0.5 : st.hold === 9 ? 1.1 : 1;
            x.drawImage(c, round(X + st.at[0] - 18 * z), round(Y + st.at[1] - 21 * z), round(36 * z), round(42 * z));
          } else if (u === 1) {
            /* a dotted outline, where they usually go */
            x.fillStyle = '#b9a880';
            for (let i = 0; i < 34; i += 4) for (const y of [8, 48]) x.fillRect(X + EW - 44 + i, Y + y, 2, 1);
            for (let i = 0; i < 40; i += 4) for (const q of [0, 34]) x.fillRect(X + EW - 44 + q, Y + 8 + i, 1, 2);
          }
        },
        put(x, y) {
          const [X, Y] = this.at(W.view.w, W.view.h);
          st.at = [round(max(20, min(EW - 18, x - X))), round(max(22, min(EH - 20, y - Y)))];
        },
        down(x, y) {
          if (st.t < 0.6) return;
          const [X, Y] = this.at(W.view.w, W.view.h);
          if (x < X - 10 || y < Y - 10 || x > X + EW + 10 || y > Y + EH + 10) return;
          this.put(x, y);
          st.hold = 9;
          st.popT = 0;
        },
        move(x, y) {
          if (st.hold === 9) this.put(x, y);
        },
        up() {
          if (st.hold !== 9) return;
          st.hold = -1;
          A.play('stamp');
          redraw();
        },
        go() {
          if (st.at) return next();
          st.t = max(st.t, 0.7);
          st.at = [EW - 26, 28];
          st.popT = 0;
          A.play('stamp');
          redraw();
        }
      },
      {
        /* the post box */
        say: () =>
          st.gone
            ? look.k === 'own'
              ? WORDS.cards.keepThatOne
              : WORDS.cards.posted[(g.thanks || 0) % WORDS.cards.posted.length]
            : WORDS.cards.popItIn,
        ui: () =>
          st.gone
            ? `<div class="c-bm">${g.owe ? C.btn('more', WORDS.cards.nextCard(g.owe), 'main') : ''}${C.btn('done', g.owe ? WORDS.cards.enoughForNow : WORDS.cards.thatsEverybody, g.owe ? 'soft' : 'main')}</div>`
            : '',
        outside: 1,
        start() {
          st.e = null;
          st.drop = 0;
        },
        pb: (w, h) => [round(w / 2 - PB.w / 2), max(8, h - 262)],
        draw(lit, w, h, dt) {
          const [X, Y] = this.pb(w, h),
            sx = X + PB.slot[0],
            sy = Y + PB.slot[1];
          lit('box', [X - 24, 0, PB.w + 48, h], v => {
            v.fillStyle = 'rgba(30,18,24,.28)';
            v.beginPath();
            v.ellipse(sx + 10, h - 4, 74, 15, 0, 0, 7);
            v.fill();
            v.drawImage(
              pic('pb' + h, () => box(h)),
              X,
              Y
            );
          });
          if (st.gone) return;
          const e = pic('sm' + n.who + look.z + st.at.join(), () => {
            const a = envelope(n.who),
              b = stamp(look.z),
              q = new Px(EW, EH);
            q.blit(a, 0, 0);
            q.blit(b, st.at[0] - 17, st.at[1] - 20);
            const o = new Px(EW >> 1, EH >> 1);
            for (let j = 0; j < o.h; j++)
              for (let i = 0; i < o.w; i++)
                for (let k = 0; k < 4; k++) o.d[(j * o.w + i) * 4 + k] = q.d[(j * 2 * EW + i * 2) * 4 + k];
            return rim(o);
          });
          if (!st.e) st.e = [w * 0.5 - 150, h * 0.6];
          if (!st.drop)
            return lit('card', [0, 0, w, h], v =>
              v.drawImage(
                e,
                round(st.e[0] - e.width / 2),
                round(st.e[1] - e.height / 2 + (st.hold === 8 ? -3 : sin(C.t * 3) * 1.6))
              )
            );
          /* over to the slot, and through */
          st.drop += dt;
          const u = min(1, st.drop / 0.5),
            near1 = min(1, u * 2),
            in1 = max(0, u - 0.5) * 2,
            k = 1 - 0.36 * near1,
            ew = round(e.width * k),
            eh = round(e.height * k),
            X1 = round(st.e[0] + (sx - st.e[0]) * near1),
            Y1 = round(st.e[1] + (sy - 28 - st.e[1]) * near1);
          lit('card', [0, 0, w, sy + 1], v =>
            v.drawImage(e, round(X1 - ew / 2), round(Y1 - eh / 2 + in1 * (eh + 18)), ew, eh)
          );
          if (u >= 1) posted();
        },
        down(x, y) {
          if (st.gone || st.drop) return;
          if (abs(x - st.e[0]) < 64 && abs(y - st.e[1]) < 44) st.hold = 8;
          st.got = [x - st.e[0], y - st.e[1]];
        },
        move(x, y) {
          if (st.hold !== 8) return;
          st.e = [x - st.got[0], y - st.got[1]];
        },
        up() {
          /* wherever you let go, or if you only tap: in it goes */
          if (st.gone || st.drop) return;
          st.hold = -1;
          this.go();
        },
        on: {
          more: () => {
            shut().then(ok => ok && run === M.run && make(1));
          },
          done: shut
        },
        go() {
          if (st.gone) return this.on[G().owe ? 'more' : 'done']();
          if (st.drop) return;
          st.drop = 0.01;
          A.play('page');
        }
      }
    ];
    const step = () => STEPS[st.i];
    const next = () => {
      if (st.i >= STEPS.length - 1) return;
      st.i++;
      st.t = 0;
      st.say = '';
      st.hold = -1;
      const s = step();
      s.start && s.start();
      redraw();
    };
    const posted = () => {
      if (st.gone) return;
      st.gone = 1;
      if (sat) S.trophy(g, 'paper');
      S.sendCard(g, { k: look.k, c: look.c, s: look.s, z: look.z, r: rabs[ri].id });
      A.play('drop');
      M.save();
      redraw();
    };
    me = {
      id: 'card',
      cls: 'mk cards',
      help: 'thanks',
      inside: 1,
      ui: () => {
        const s = step();
        return `<div class="c-tl"><p class="say1">${st.say || s.say()}</p></div>${s.ui()}${st.i < 4 ? `<div class="${UI.short ? 'c-tr' : 'c-bl'}">${st.i ? C.btn('prev', WORDS.cards.back, 'soft') : C.btn('out', WORDS.cards.notNow, 'soft')}</div>` : ''}`;
      },
      draw(x, w, h, t, dt) {
        st.t += dt;
        st.popT += dt;
        if (step().outside) return LL.Bench.lane(x, w, h, t, dt, lit => step().draw(lit, w, h, dt));
        x.drawImage(
          pic('table' + w + 'x' + h, () => table(w, h)),
          0,
          0
        );
        C.lamp = 1;
        step().draw(x, w, h, dt);
      },
      down(x, y) {
        const s = step();
        s.down && s.down(x, y);
      },
      move(x, y) {
        const s = step();
        s.move && s.move(x, y);
      },
      up(x, y, tap) {
        const s = step();
        if (s.up) s.up(x, y);
        else if (tap && s.tap) s.tap(x, y);
      },
      act: () => step().go(),
      back() {
        if (st.i === 4) st.gone && me.on.done();
        else if (st.i) me.on.prev();
        else me.on.out();
      },
      on: new Proxy(
        {},
        {
          get: (o, k) =>
            k === 'out'
              ? shut
              : k === 'next'
                ? () => step().go()
                : k === 'prev'
                  ? () => {
                      st.i--;
                      st.t = 9;
                      st.say = '';
                      st.hold = -1;
                      A.play('page');
                      redraw();
                    }
                  : (step().on || {})[k]
        }
      )
    };
    /* for the robot that plays the game */
    M.cardStep = () => ({ i: st.i, gone: st.gone, stamped: !!st.at, look, C: C.on === me });
    await C.open(me);
  };
  /* small pictures of the fronts, for the buttons */
  for (const k of FRONT)
    LL.P['cf_' + k] = () => {
      const p = new Px(20, 24);
      if (k === 'rab') {
        const r = LL.rabbit(WHITE, 'front', 0.8, {});
        p.blit(r, round(10 - r.w / 2), 22 - r.h);
      } else if (k === 'heart') heart(p, 10, 11, 1);
      else if (k === 'flower') flower(p, 10, 12, 1.1);
      else if (k === 'carrot') carrot(p, 10, 12, 1);
      else {
        p.rect(1, 7, 18, 2, RED[2]);
        p.rect(3, 12, 14, 2, RED[2]);
        p.rect(6, 17, 8, 2, RED[2]);
      }
      return p.outline(INK);
    };

  P.makeCard = make;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
