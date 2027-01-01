/* The Lucky Lop: the things you do together, drawn. A heap of skittles, a box of soil, a ball with a bit out of it, and your own hand.
   What each rabbit likes, and when, is in js/joys.js. The words are in words/joys.js, and newcomers.js puts it all in the pen */
(LL => {
  const { Px, INK, WOOD, rnd } = LL,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    { min, max, round, floor, sin, cos, PI } = Math,
    CARD = ['#8e5a30', '#b57a45', '#c98f52', '#d9a463', '#e8bd80'],
    SOIL = ['#3a2418', '#5b3a22', '#7a4f2e', '#96683f', '#b08457'],
    BROWN = ['#94652f', '#b98247', '#cf9c5f', '#e2b67c', '#f0cf9e'],
    WILLOW = ['#5e3a22', '#8a5a34', '#b07c48', '#cfa066', '#e6c28e'],
    HAY = ['#b5842f', '#d5a946', '#f0cf73'];

  /* ---------- what's in the pen with you ----------
     The same sort of thing as in props.js: measured from the middle of the rabbit's feet, with a half behind them and a half in front */
  const up1 = (q, x, y) =>
      q
        .r(x - 6, y - 27, 12, 27, CARD[2])
        .r(x - 6, y - 27, 3, 27, CARD[4])
        .r(x + 3, y - 27, 3, 27, CARD[1])
        .o(x, y, 6, 2, CARD[1])
        .o(x, y - 27, 6, 2.4, CARD[4])
        .o(x, y - 27, 3.8, 1.4, '#4a2e16'),
    down1 = (q, x, y) =>
      q
        .r(x - 14, y - 11, 27, 11, CARD[2])
        .r(x - 14, y - 11, 27, 3, CARD[4])
        .r(x - 14, y - 3, 27, 3, CARD[1])
        .o(x + 13, y - 5.5, 2.6, 5.5, CARD[4])
        .o(x + 13, y - 5.5, 1.5, 3.6, '#4a2e16'),
    heap = (q, a, b, y) =>
      q
        .o(0, y - b * 0.42, a, b, HAY[0])
        .o(0, y - b * 0.52, a * 0.92, b * 0.86, HAY[1])
        .o(-a * 0.12, y - b * 0.62, a * 0.7, b * 0.66, HAY[2])
        .hay(0, y - b * 0.42, a * 0.95, b * 0.9, 80, a | 0),
    /* torn bits of brown paper */
    bits = (q, n, s, y, b) => {
      for (let i = 0; i < n; i++) {
        const t = rnd(i, s, 81) * 6.28,
          d = Math.sqrt(rnd(i, s, 82)),
          x = cos(t) * 62 * d,
          v = y + sin(t) * b * d,
          a = 5 + rnd(i, s, 83) * 9,
          e = (rnd(i, s, 84) - 0.5) * 6;
        q.quad(
          [x - a, v - 2 + e],
          [x + a, v - 3 - e],
          [x + a - 2, v + 1 - e],
          [x - a + 1, v + 2 + e],
          BROWN[1 + (i % 4)]
        );
      }
    };
  Object.assign(LL.PROPS, {
    /* a wooden box of earth, with somebody in it */
    earth: {
      up: 5,
      back: q => {
        q.r(-60, -24, 120, 22, SOIL[1]).r(-62, -27, 124, 7, WOOD[2]).r(-62, -27, 124, 2, WOOD[4]);
        q.soft(
          [
            [0, -9, 54, 10],
            [-34, -14, 18, 8],
            [36, -13, 17, 8]
          ],
          SOIL,
          { fur: 1.6, seed: 5 }
        );
      },
      front: q => {
        q.soft(
          [
            [-36, -7, 20, 6],
            [34, -7, 22, 7]
          ],
          SOIL,
          { fur: 1.6, seed: 8 }
        );
        q.r(-64, -5, 128, 13, WOOD[3]).r(-64, -5, 128, 2, WOOD[4]).r(-64, 5, 128, 3, WOOD[1]).r(-1, -5, 1, 13, WOOD[1]);
        q.r(-64, -27, 5, 35, WOOD[3]).r(-64, -27, 2, 35, WOOD[4]).r(59, -27, 5, 35, WOOD[2]);
      }
    },
    /* six cardboard tubes, and what's left of six cardboard tubes */
    tubes: {
      back: q => [-34, 34].forEach(x => up1(q, x, -9)),
      front: q => [-66, -46, 46, 66].forEach((x, i) => up1(q, x, i % 2 ? 3 : 7))
    },
    tubes2: {
      back: q => (down1(q, -42, -10), down1(q, 40, -9)),
      front: q => (down1(q, -62, 0), down1(q, -34, 9), down1(q, 34, 8), down1(q, 66, 3))
    },
    /* five pellets, hidden in some hay. Then a face, with hay on it */
    heap1: { front: q => heap(q, 44, 10, 8) },
    heap2: { pose: 'front', up: -6, front: q => heap(q, 52, 15, 8).hay(0, -34, 13, 3, 16, 12) },
    /* the one about the lighthouse. Somebody's been at the corner */
    tale: {
      x: -10,
      front: q => {
        q.quad([18, -12], [42, -8], [42, 7], [15, 3], '#fffaf0').quad([42, -8], [68, -12], [71, 3], [42, 7], '#efe6d2');
        q.quad([20, -9], [38, -6], [38, 3], [18, 0], '#8fd0ea').quad([19, -2], [38, 1], [38, 3], [18, 0], '#4a90bd');
        q.quad([28, -8], [32, -8], [33, 1], [27, 1], '#fffaf0')
          .r(28, -5, 5, 2, '#ee4630')
          .r(27, -1, 6, 2, '#ee4630')
          .r(28, -10, 4, 2, '#ffd400');
        for (let i = 0; i < 4; i++) q.l(47, -6 + i * 3, 63 - (i === 3 ? 7 : 0), -8 + i * 3, '#b8a684');
        q.l(42, -8, 42, 7, '#cbb88f').cut(70, 3, 5, 3);
      }
    },
    /* one long piece of brown paper, with somebody on the end of it */
    tug: {
      front: q => {
        q.quad([-78, 0], [-6, -15], [-4, -8], [-72, 11], BROWN[2])
          .quad([-78, 0], [-6, -15], [-6, -13], [-77, 3], BROWN[4])
          .quad([-73, 8], [-4, -10], [-4, -8], [-72, 11], BROWN[1]);
        q.l(-56, -3, -50, 5, BROWN[1]).l(-38, -7, -33, 0, BROWN[1]).l(-21, -10, -18, -5, BROWN[1]);
      }
    },
    torn: { back: q => bits(q, 26, 3, -7, 9), front: q => bits(q, 14, 6, 6, 4) }
  });

  /* ---------- how each one goes ----------
     look: what a sign of it looks like. go: [what they do while you're getting ready, and what they do after that]. there: what's in the pen for each.
     ball, song, hand: the things that move. left: they face the other way, towards you */
  LL.Joys = {
    rub: { look: 'nudge', go: ['pleased', 'rubbed'], hand: 1 },
    coat: { look: 'loaf', go: ['pleased', 'nap'], there: ['coat', 'coat'] },
    read: { look: 'look', go: ['look', 'loaf'], there: ['tale', 'tale'] },
    ball: { look: 'nudge', go: ['look', 'shove'], ball: 1, left: 1 },
    hunt: { look: 'eat', go: ['look', 'rummage'], there: ['heap1', 'heap2'] },
    skit: { look: 'look', go: ['look', 'binky'], there: ['tubes', 'tubes2'] },
    paper: { look: 'pleased', go: ['look', 'rip'], there: ['tug', 'torn'] },
    sing: { look: 'stand', go: ['look', 'sway'], song: 1 },
    race: { look: 'zoom', go: ['look', 'zoom'] },
    peep: { look: 'hide', go: ['hide', 'nudge'] },
    dig: { look: 'dig', go: ['look', 'delve'], there: ['earth', 'earth'] },
    flat: { look: 'flop', go: ['loaf', 'calm'] }
  };

  const pic = (k, f) => W.spr('joy:' + k, f),
    ball = k =>
      pic('ball' + k, () => {
        const w = round(21 * k),
          p = new Px(w + 2, w + 2),
          c = w / 2 + 1;
        p.oval(c, c, w / 2, w / 2, WILLOW[1]);
        p.oval(c - k, c - k * 1.4, w / 2.5, w / 2.5, WILLOW[2]);
        /* woven, with gaps in it */
        for (let i = -3; i < 4; i++)
          for (let y = 0; y < w; y++) {
            const a = c + i * 3.4 * k + sin((y / w) * PI) * 2.4 * k * (i < 0 ? -1 : 1),
              b = c + i * 3.4 * k + cos((y / w) * PI) * 2.4 * k;
            if ((a - c) ** 2 + (y + 1 - c) ** 2 < (w / 2 - 1) ** 2) p.set(round(a), y + 1, WILLOW[i % 2 ? 4 : 0]);
            if ((b - c) ** 2 + (y + 1 - c) ** 2 < (w / 2 - 1) ** 2) p.set(y + 1, round(b), WILLOW[i % 2 ? 3 : 0]);
          }
        return p.outline(INK);
      }),
    note = (k, two) =>
      pic('note' + k + two, () => {
        const p = new Px(round(14 * k) + 2, round(15 * k) + 2),
          r = (x, y, w, h) => p.rect(1 + x * k, 1 + y * k, max(1, w * k), max(1, h * k), '#fff2b0');
        if (two) {
          r(3, 1, 9, 2.4);
          r(3, 1, 1.6, 10);
          r(10.4, 1, 1.6, 9);
          p.oval(1 + 2.6 * k, 1 + 11.6 * k, 2.6 * k, 2 * k, '#fff2b0');
          p.oval(1 + 10 * k, 1 + 10.6 * k, 2.6 * k, 2 * k, '#fff2b0');
        } else {
          r(6, 1, 1.6, 11);
          r(6, 1, 5, 1.6);
          r(9.6, 2, 1.6, 3);
          p.oval(1 + 5 * k, 1 + 12 * k, 2.8 * k, 2.1 * k, '#fff2b0');
        }
        return p.outline(INK);
      });

  /* one half of whatever's in there. o: { k: which, go, s: how big the rabbit is, X, Y: where they sit } */
  const half = (x, o, h) => {
    const J = LL.Joys[o.k],
      n = J.there && J.there[o.go],
      t = n && LL.PROPS[n];
    if (!t || !t[h]) return;
    const k = round((o.s / 1.65) * 20) / 20,
      im = pic(n + h + k, () => LL.propPic(n, h, k));
    x.drawImage(im, round(o.X - im.width / 2), round(o.Y - im.height + 1 + LL.propFoot(k)));
  };
  /* how they sit in it */
  LL.joySeat = (k, go) => {
    const J = LL.Joys[k],
      t = (J.there && LL.PROPS[J.there[go]]) || {};
    return { up: (t.up || 0) / 1.65, x: (t.x || 0) / 1.65, pose: t.pose || '' };
  };
  LL.joyBack = (x, o) => half(x, o, 'back');
  /* t: how long it's been going. w, h: the size of the picture */
  LL.joyFront = (x, o) => {
    half(x, o, 'front');
    const J = LL.Joys[o.k],
      { s, X, Y, t } = o,
      calm = UI.set.calm;
    if (J.ball) {
      /* you roll it, they stop it, and it comes back */
      const T = 2.6,
        n = calm || !o.go ? 0 : t % T,
        u = n < 0.9 ? n / 0.9 : n < 1.3 ? 1 : n < 2.2 ? 1 - (n - 1.3) / 0.9 : 0,
        im = ball(round(s * 4) / 10),
        x0 = X - 34 * s,
        y0 = Y + 7 * s,
        x1 = X - 13 * s,
        y1 = Y + 1 * s,
        bx = x0 + (x1 - x0) * u,
        by = y0 + (y1 - y0) * u;
      x.fillStyle = 'rgba(18,13,24,.34)';
      x.beginPath();
      x.ellipse(round(bx), round(by), im.width * 0.5, im.width * 0.16, 0, 0, 7);
      x.fill();
      x.save();
      x.translate(round(bx), round(by - im.height / 2));
      /* in quarter turns, so that it stays crisp */
      x.rotate((floor(u * 6) * PI) / 2);
      x.drawImage(im, round(-im.width / 2), round(-im.height / 2));
      x.restore();
    }
    if (J.song) {
      const k = round(s * 4) / 10;
      for (let i = 0; i < (o.go ? 4 : 2); i++) {
        const n = calm ? 0.45 : (t * 0.34 + i * 0.27) % 1,
          im = note(k, i % 2);
        x.globalAlpha = min(1, (1 - n) * 3, n * 6);
        x.drawImage(
          im,
          round(X - 30 * s + i * 7 * s + sin(n * 6 + i) * 3 * s),
          round(Y - 6 * s - n * 34 * s - (calm ? i * 5 * s : 0))
        );
        x.globalAlpha = 1;
      }
    }
    if (J.hand) {
      /* your own hand, up their cheek and down again */
      const look = M.look,
        skin = LL.me(look).skin,
        k = round(s * 2.6) / 10,
        { hand, HAND } = LL.Close.art,
        im = pic('hand' + k + skin.join() + look.on.top, () => hand(skin, LL.cut(look.on.top), k)),
        d = calm ? 0 : o.go ? sin(t * 4.2) : 0,
        a = calm ? 1 : min(1, t / 0.5);
      x.drawImage(
        im,
        round(X + 7 * s + d * 1.5 * s - HAND.TIPS[0] * k + (1 - a) * 34 * s),
        round(Y - 15 * s + d * 2.6 * s - HAND.TIPS[1] * k + (1 - a) * 26 * s)
      );
    }
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
