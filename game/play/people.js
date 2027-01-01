/* The Lucky Lop: people who can walk. Front, back and side views, a four-step walk, sitting, carrying, waving, and what they have got on.
   Everybody shares this drawing. You are the one with a wardrobe: o.wear, made by LL.me in cloth.js. Needs scene.js and cloth.js */
(LL => {
  const { Px, INK, thing } = LL,
    { round, max, sign, abs } = Math;
  const SILVER = '#d3dbe6',
    LACE = '#f0e4c2',
    EYE = '#2a1c28';

  /* ---------- hats: the colours the rest of the village wear theirs in ---------- */
  const FELT = {
    flat: ['#4a4038', '#6b5d4c', '#8c7a62', '#a99679', '#c4b395'],
    woolly: ['#7e221b', '#a93325', '#ee4630', '#ff7a5c', '#ffb39a'],
    sun: ['#b98f4a', '#d9b26a', '#f0d08c', '#fae6b4', '#fff6dc'],
    post: ['#6b1d1b', '#97302a', '#c4453a', '#e0705c', '#ffa48c']
  };
  const m4 = n => (((n | 0) % 4) + 4) % 4 === 0;
  /* an umbrella. UMB: where the hand is on the pole, across from the middle of them and down from their chest. POLE: how much it leans back over them */
  const UMB = { d: [10, -4], r: [11, -2] },
    POLE = { d: 0.2, r: 0.12 };
  /* what a hat does to the hair under it */
  const UNDER = { quiff: 'short', bun: 'lowbun', afro: 'afrohat' };

  /* o: skin, hair, top, leg (five tones each), style, hat, glasses, beard, hay, apron, logo, sex, wear. dir: 'd'|'u'|'r'. f: 0-3.
     act: ''|'sit'|'hold'|'carry'|'tend'|'wave'. hold is sat down with both hands round something. say: mouth open
     Put 'umb' on the front of one of them ('umb', 'umbsit', 'umbwave') and they've got an umbrella up. The top of it is LL.umbrella
     style: short, crop, quiff, curly, afro, bob, long, pony, bun, plaits or bald */
  LL.walker = (o, dir = 'd', f = 0, act = '', say = 0, blink = 0) => {
    const gamp = act.startsWith('umb');
    if (gamp) act = act.slice(3);
    const {
      skin,
      hair,
      top,
      leg = ['#3c3a4a', '#55576d', '#737894', '#949ab2', '#b7bccd'],
      hat,
      glasses,
      beard,
      hay,
      apron,
      logo = 0,
      boots = ['#24503a', '#3a7a4b', '#6cb36a'],
      sex,
      wear,
      only
    } = o;
    /* only: just that one thing, with nobody in it, for a hanger or a parcel */
    const on = wear || {},
      show = k => !only || only === k,
      T = on.top,
      L = on.legs,
      F = on.feet,
      H = on.head,
      N = on.neck,
      wrist = on.wrist,
      lid = H ? H.kind : hat,
      style = (wear && lid && lid !== 'scarf' && UNDER[o.style]) || o.style || 'short';
    const sit = act === 'sit' || act === 'hold',
      w = 34,
      h = sit ? 42 : 56,
      cx = 17,
      /* waving's all in the arm. The feet stay where they are */
      still = act === 'wave',
      st = still ? 0 : [0, 1, 0, -1][f],
      up = sit ? 0 : f % 2 && !still ? 0 : 1,
      back = dir === 'u',
      side = dir === 'r',
      /* a man's shoulders are a little wider, and a woman's a little narrower */
      wide = sex === 'f' ? 6.2 : sex === 'm' ? 7 : 6.7,
      out = sex === 'f' ? 7.2 : sex === 'm' ? 8 : 7.7;
    return thing(w, h, q0 => {
      let p = q0;
      const S = (l, r, q = {}) => p.soft(l, r, { depth: 4, ...q }),
        part = (fn, a = 0.4) => p.part(fn, INK, a),
        Y = y => y - (sit ? 0 : up) + 1,
        ty = Y(27),
        hy = Y(11.5);
      /* cloth with a pattern on it. c: the thing being worn */
      const cloth = (t, c, f2) => (c && (f2 || c.f) ? LL.weave(t, c.a, f2 || c.f, cx, ty) : t),
        C = (l, r, c, q = {}, a = 0, f2) =>
          c && (f2 || c.f) ? part(t => cloth(t.soft(l, r, { depth: 4, ...q }), c, f2), a) : S(l, r, q);
      /* paint that stays inside what is already there */
      const dab = (t, x, y, w1, h1, c, a) => {
        for (let j = 0; j < h1; j++)
          for (let i = 0; i < w1; i++) if (t.on(round(x) + i, round(y) + j)) t.set(round(x) + i, round(y) + j, c, a);
      };

      /* cut a hem straight, with a darker edge along it */
      const level = (t, y, r) => {
        const Y1 = round(y);
        for (let j = Y1; j < t.h; j++) for (let x = 0; x < t.w; x++) t.d[(j * t.w + x) * 4 + 3] = 0;
        for (let x = 0; x < t.w; x++) if (t.on(x, Y1 - 1)) t.set(x, Y1 - 1, r[1]);
      };

      /* ---------- feet ---------- */
      const boot = (x, y, prof) => {
        if (!show('feet')) return;
        const p = q0,
          w1 = prof ? 8 : 6,
          w2 = prof ? 5 : 6;
        if (!F) {
          p.rect(x, y, w1, 5, boots[1]);
          p.rect(x, y, w2, 1, boots[2]);
          p.rect(x, y + 4, w1, 1, boots[0]);
          return;
        }
        const b = F.a;
        if (F.kind === 'wellies') {
          if (!sit) {
            p.rect(x, y - 4, w2, 4, b[2]);
            p.rect(x, y - 4, w2, 1, b[4]);
            p.rect(x + w2 - 1, y - 3, 1, 3, b[1]);
          }
          p.rect(x, y, w1, 5, b[2]);
          p.rect(x, y, w2 - 1, 1, b[3]);
          if (prof) p.rect(x + 5, y + 1, 2, 1, b[3]);
          p.rect(x, y + 4, w1, 1, b[0]);
          if (F.shine) {
            p.rect(x + 1, y - (sit ? -1 : 2), 1, 2, '#ffffff');
            p.set(x + w1 - 2, y + 2, '#ffffff');
          }
        } else if (F.kind === 'trainers') {
          p.rect(x + 1, y - 1, w2 - 2, 2, '#f2f3f5');
          p.rect(x, y + 1, w1, 3, b[2]);
          p.rect(x, y + 1, w2, 1, b[3]);
          p.rect(x + 2, y + 2, 1, 2, '#fffaf0');
          if (prof) p.rect(x + 4, y + 2, 1, 2, '#fffaf0');
          p.rect(x, y + 4, w1, 1, '#f4f0e4');
        } else if (F.kind === 'boots') {
          if (!sit) {
            p.rect(x, y - 3, w2, 3, b[2]);
            p.rect(x, y - 3, w2, 1, b[4]);
          }
          p.rect(x, y, w1, 4, b[2]);
          p.rect(x, y, w2 - 1, 1, b[3]);
          p.rect(x, y + 4, w1, 1, '#241a1c');
          if (!back) for (const j of sit ? [1] : [-2, 0, 2]) p.rect(x + (prof ? 4 : 2), y + j, 2, 1, LACE);
        } else {
          p.rect(x, y + 1, w1, 4, b[2]);
          p.rect(x, y + 1, w1, 1, b[3]);
          p.rect(x, y + 4, w1, 1, b[1]);
          if (prof) {
            p.rect(x + 3, y - 2, 1, 3, b[2]);
            p.rect(x + 5, y - 2, 1, 3, b[3]);
            p.set(x + 6, y + 2, EYE);
            p.set(x + 7, y + 3, '#e2a09f');
          } else {
            p.rect(x + 1, y - 2, 1, 3, b[3]);
            p.rect(x + 4, y - 2, 1, 3, b[3]);
            if (!back) {
              p.set(x + 1, y + 2, EYE);
              p.set(x + 4, y + 2, EYE);
              p.rect(x + 2, y + 3, 2, 1, '#e2a09f');
            }
          }
        }
      };

      /* ---------- legs ---------- */
      const bin = new Px(w, h),
        only1 = k => {
          p = show(k) ? q0 : bin;
        };
      const kind = L ? L.kind : '',
        skirt = kind === 'skirt',
        trouser = skirt && !sit ? LL.DYE.black : leg,
        /* where shorts stop */
        knee =
          kind === 'shorts'
            ? (s, u, v, i) =>
                (sit ? (side ? u > 4 : abs(u) > 7.5) : v + ty > (only ? 43 : 39))
                  ? skin[i]
                  : L.f
                    ? L.f(s, u, v, i)
                    : leg[i]
            : null;
      only1(skirt ? 'you' : 'legs');
      if (sit) {
        if (side) {
          C(
            [
              [cx + 1, 35, 7, 3.6],
              [cx + 6, 36, 4, 3]
            ],
            trouser,
            L,
            { depth: 3 },
            0,
            knee
          );
          boot(cx + 7, 36, 1);
        } else {
          C(
            [
              [cx - 5.6, 35, 6, 3.8],
              [cx + 5.6, 35, 6, 3.8]
            ],
            trouser,
            L,
            { depth: 3 },
            0,
            knee
          );
          boot(cx - 11, 37);
          boot(cx + 5, 37);
        }
      } else if (side) {
        const a = st * 4.6,
          leg1 = (x, rr, far) => {
            const c = far ? trouser.map((_, i) => trouser[max(0, i - 1)]) : trouser;
            if (L && (L.f || knee) && !skirt)
              part(
                t =>
                  LL.weave(
                    t.soft([[cx + x * 0.55, 40, 2.9, 7.6, rr]], leg, { depth: 3 }),
                    leg,
                    (s, u, v, i) => (knee || L.f)(s, u, v, far ? max(0, i - 1) : i),
                    cx,
                    ty
                  ),
                0
              );
            else S([[cx + x * 0.55, 40, 2.9, 7.6, rr]], c, { depth: 3 });
            boot(round(cx - 3 + x), 47 - (st && sign(x) < 0 ? 2 : 0), 1);
          };
        leg1(-a, a * 0.075, 1);
        leg1(a, -a * 0.075, 0);
      } else
        for (const q of [-1, 1]) {
          const k = st * q,
            lift = k < 0 ? 3 : 0;
          C([[cx + q * 3.5, 40 - lift * 0.5, 2.9, 7.4 - lift * 0.4]], trouser, skirt ? null : L, { depth: 3 }, 0, knee);
          boot((cx + q * 3.5 - 3) | 0, 47 - lift + (k > 0 ? 1 : 0));
        }
      only1('legs');
      if (only === 'legs' && !skirt && kind !== 'dungs')
        part(t => {
          t.soft([[cx, 36, 7, 4]], leg, { depth: 3, k: 5 });
          for (let y = 0; y < 34; y++) for (let x = 0; x < t.w; x++) t.d[(y * t.w + x) * 4 + 3] = 0;
          for (let x = 0; x < t.w; x++) if (t.on(x, 34)) t.set(x, 34, leg[1]);
          cloth(t, L);
        }, 0);
      if (skirt && !sit)
        part(t => {
          t.soft(
            side
              ? [
                  [cx, 35, 5, 4.4],
                  [cx - st * 0.6, 42, 6.6, 6]
                ]
              : [
                  [cx, 35, 6.2, 4.4],
                  [cx + st * 0.7, 42, 8, 6]
                ],
            leg,
            { k: 6, depth: 4 }
          );
          level(t, 44, leg);
          LL.weave(t, leg, (s, u, v, i) => (m4(u - st) && v > 8 ? leg[max(0, i - 1)] : leg[i]), cx, ty);
        }, 0.3);
      /* the part of a coat that hangs below the waist, and swings a little. It is all one shape with the body */
      const tail =
          T && T.len
            ? sit
              ? [side ? cx - 1 : cx, 34.5, side ? 6.6 : 9.6, 3.6]
              : [cx + (side ? -st * 0.9 : st * 0.6), 32 + T.len / 2, side ? 5.5 : wide + 0.7, T.len / 2 + 4]
            : null,
        hem = tail ? tail[1] + tail[3] : 0;

      /* ---------- hair that hangs behind ---------- */
      only1('you');
      if (style === 'long' && !back)
        S(side ? [[cx - 3.4, hy + 4.5, 5, 9]] : [[cx, hy + 3.6, 8.6, 9.6]], hair, { depth: 5 });
      if (style === 'bob' && !back)
        S(side ? [[cx - 2.8, hy + 1.6, 6, 7]] : [[cx, hy + 1.8, 8.7, 7.4]], hair, { depth: 5 });
      if (style === 'pony' && !back) {
        if (side) part(t => t.soft([[cx - 8.2, hy + 2.5, 2.8, 7, 0.22]], hair, { depth: 3 }), 0.3);
        else part(t => t.soft([[cx + 7.4, hy + 4, 2.6, 7, -0.24]], hair, { depth: 3 }), 0.3);
      }
      if ((style === 'afro' || style === 'afrohat') && !back)
        S(
          style === 'afrohat'
            ? [[side ? cx - 1.4 : cx, hy + 0.6, 9.8, 7]]
            : [[side ? cx - 1.4 : cx, hy - 1.6, side ? 10 : 10.8, 9.4]],
          hair,
          { fur: 1.5, depth: 6 }
        );

      only1('top');
      /* ---------- arms. bare says which end is the hand, for short sleeves ---------- */
      const cuff = T && T.arms ? T.arms : top,
        sleeve = (list, far, bare, a) => {
          const r = far ? cuff.map((_, i) => cuff[max(0, i - 1)]) : cuff,
            f1 = T && !T.arms ? T.f : null,
            short = T && T.short;
          const paint = t => {
            t.soft(list, f1 || short ? cuff : r, { depth: 3 });
            if (f1 || short)
              LL.weave(
                t,
                cuff,
                (s, u, v, i) => {
                  const j = far ? max(0, i - 1) : i;
                  return short && bare(u + cx, v + ty) ? skin[j] : f1 ? f1(s, u, v, j) : cuff[j];
                },
                cx,
                ty
              );
          };
          if (far && !f1 && !short) S(list, r, { depth: 3 });
          else part(paint, far ? 0 : a);
        },
        low = y => (_, v) => v > y,
        high = y => (_, v) => v < y;
      if (side && act !== 'carry') sleeve([[cx + 1 - st * 3.4, ty + 0.5, 2.2, 5.8, st * 0.5]], 1, low(ty));

      /* ---------- the body, and what is on it ---------- */
      const body = t => {
        const trunk = side ? [cx, ty, 5.4, 7.7] : [cx, ty, wide, 7.7];
        if (tail) {
          t.soft([trunk, tail], top, { depth: 4.5, k: 5 });
          if (!sit) level(t, hem - 2, top);
          cloth(t, T);
        } else {
          t.soft([trunk], top, { depth: 4.5 });
          if (only) level(t, ty + 7, top);
          cloth(t, T);
        }
        if (!T) return;
        const a = T.a,
          D1 = (x, y, w1, h1, c, k) => dab(t, cx + x, ty + y, w1, h1, c, k),
          edge = T.trim || a;
        if (side) {
          if (T.on === 'bands') D1(-6, 2, 12, 2, SILVER);
          if (T.neck === 'zip' || T.neck === 'lapel' || T.neck === 'cardi')
            D1(4, -6, 1, tail ? hem - ty + 6 : 14, a[0]);
          if (T.neck === 'lapel') D1(1, -7, 3, 3, edge[2]);
          if (T.neck === 'shirt') D1(1, -7, 3, 2, a[4]);
          if (T.on === 'pockets') D1(-2, 4, 4, 1, a[0]);
          if (T.gloss) D1(-3, -5, 1, 8, a[4]);
          if (T.back === 'belt') D1(-6, 4, 6, 2, a[1]);
          return;
        }
        if (back) {
          if (T.back === 'bands') {
            D1(-7, 2, 14, 2, SILVER);
            D1(-5, -8, 2, 10, SILVER);
            D1(3, -8, 2, 10, SILVER);
          }
          if (tail) D1(st < 0 ? -1 : 0, 9, 1, 14, a[0]);
          if (T.back === 'belt') {
            D1(-5, 4, 10, 2, a[1]);
            D1(-4, 4, 1, 2, '#ffd400');
            D1(3, 4, 1, 2, '#ffd400');
          }
          if (T.back === 'name') {
            /* a pair of ears, a face, and the name under it */
            D1(-2, -5, 1, 4, '#ffd400');
            D1(1, -5, 1, 4, '#ffd400');
            D1(-3, -1, 6, 3, '#ffd400');
            D1(-4, 3, 8, 1, '#fff6df');
            D1(-3, 5, 6, 1, '#fff6df');
          }
          if (T.neck === 'shirt') D1(-3, -7, 6, 1, a[4]);
          if (T.neck === 'lapel') D1(-4, -8, 8, 2, edge[2]);
          return;
        }
        if (T.neck === 'vee') {
          D1(-2, -8, 4, 2, skin[2]);
          D1(-1, -6, 2, 1, skin[2]);
        }
        if (T.neck === 'shirt') {
          D1(-1, -7, 2, 2, skin[2]);
          D1(-4, -7, 3, 1, a[4]);
          D1(1, -7, 3, 1, a[4]);
          D1(-3, -6, 2, 1, a[4]);
          D1(1, -6, 2, 1, a[4]);
        }
        if (T.neck === 'zip') D1(0, -7, 1, 15, a[0]);
        if (T.neck === 'cardi') {
          D1(-2, -8, 4, 2, '#fff6df');
          D1(-1, -6, 2, 3, '#fff6df');
          D1(0, -3, 1, 11, a[0]);
          for (const j of [-1, 2, 5]) D1(-1, j, 1, 1, '#fff6df');
        }
        if (T.neck === 'lapel') {
          D1(-1, -8, 2, 4, '#fff6df');
          for (let j = 0; j < 5; j++) {
            D1(-4 + (j >> 1), -8 + j, 2, 1, edge[j ? 2 : 3]);
            D1(2 - (j >> 1), -8 + j, 2, 1, edge[j ? 2 : 3]);
          }
          D1(0, -3, 1, tail ? hem - ty + 3 : 12, a[0]);
          if (T.len > 8 && !sit) D1(st < 0 ? -1 : 0, hem - ty - 5, 2, 6, a[0]);
        }
        if (T.gloss) {
          D1(-4, -5, 1, 9, a[4]);
          D1(0, -6, 1, 20, a[1]);
        }
        if (T.on === 'logo') LL.BIT.logo(t, cx, ty, 1);
        if (T.on === 'bunny') LL.BIT.bunny(t, cx, ty, 1);
        if (T.on === 'buttons') for (const j of [-3, 0, 3]) D1(0, j, 1, 1, '#fffaf0');
        if (T.on === 'poppers') for (const j of [-3, 1, 5]) D1(-1, j, 1, 1, a[4]);
        if (T.on === 'double')
          for (const j of [-1, 3]) {
            D1(-2, j, 1, 1, '#ffd400');
            D1(2, j, 1, 1, '#ffd400');
          }
        if (T.on === 'fourth')
          for (const [x, y] of [
            [-2, -3],
            [-2, -2],
            [-2, -1],
            [-1, -1],
            [0, -3],
            [0, -2],
            [0, -1],
            [0, 0],
            [0, 1]
          ])
            D1(x + 1, y, 1, 1, '#fff6df');
        if (T.on === 'pencil') {
          D1(2, 0, 3, 3, a[1]);
          D1(3, -3, 1, 3, '#ffd400');
        }
        if (T.on === 'pen') {
          D1(2, -3, 3, 1, a[1]);
          D1(3, -5, 1, 2, '#4a90bd');
        }
        if (T.on === 'paw') {
          D1(2, -3, 2, 2, '#fff6df');
          D1(1, -5, 1, 1, '#fff6df');
          D1(3, -5, 1, 1, '#fff6df');
        }
        if (T.on === 'pouch') {
          D1(-3, 2, 6, 1, a[1]);
          D1(-4, 3, 1, 3, a[1]);
          D1(3, 3, 1, 3, a[1]);
        }
        if (T.on === 'pockets') {
          D1(-5, 3, 3, 1, a[0]);
          D1(2, 3, 3, 1, a[0]);
        }
        if (T.on === 'bands') {
          D1(-7, 2, 14, 2, SILVER);
          D1(-5, -8, 2, 10, SILVER);
          D1(3, -8, 2, 10, SILVER);
          D1(0, -5, 1, 13, a[1]);
        }
      };
      part(body, tail ? 0.35 : 0);
      only1('legs');
      if (kind === 'dungs') {
        const a = L.a,
          D1 = (x, y, w1, h1, c) => p.rect(cx + x, round(ty + y), w1, h1, c);
        if (side) {
          D1(0, -2, 5, 9, a[2]);
          D1(0, -2, 5, 1, a[3]);
          D1(-1, -7, 2, 5, a[2]);
          D1(-5, 5, 10, 3, a[2]);
        } else if (back) {
          D1(-6, 4, 12, 4, a[2]);
          for (let j = 0; j < 10; j++) {
            D1(-5 + round(j * 0.55), -6 + j, 2, 1, a[2]);
            D1(3 - round(j * 0.55), -6 + j, 2, 1, a[2]);
          }
        } else {
          D1(-6, 4, 12, 4, a[2]);
          D1(-4, -3, 8, 8, a[2]);
          D1(-4, -3, 8, 1, a[3]);
          D1(-4, -2, 1, 7, a[3]);
          D1(-2, 0, 4, 3, a[1]);
          D1(-4, -7, 2, 4, a[2]);
          D1(2, -7, 2, 4, a[2]);
          D1(-4, -3, 2, 1, '#ffd400');
          D1(2, -3, 2, 1, '#ffd400');
        }
      }
      only1('top');
      if (apron && !back) {
        p.rect(cx - (side ? 0 : 4), ty - 2, side ? 5 : 8, 9, '#fff6df');
        p.rect(cx - (side ? 0 : 4), ty - 2, side ? 5 : 8, 1, '#ffffff');
        p.rect(cx - (side ? 0 : 1), ty + 2, 2, 2, '#ee4630');
      }
      if (logo && !back && !side) {
        p.rect(cx + 1, ty - 3, 3, 1, '#ee4630');
        p.rect(cx + 1, ty - 2, 3, 1, '#ffd400');
      }

      /* ---------- collars, and hoods that are down ---------- */
      if (T && (T.neck === 'roll' || T.neck === 'zip') && !back)
        part(t => t.soft([[cx + (side ? 1 : 0), ty - 7, side ? 4 : 4.6, 1.9]], T.a, { depth: 2, bias: 0.15 }), 0.4);
      if (T && T.neck === 'hood') {
        const ear = (x, r) =>
          part(t => {
            t.soft([[x, ty + 0.4, 1.9, 5, r]], T.a, { depth: 2 });
            t.soft([[x, ty + 0.8, 0.7, 3, r]], ['#c87c84', '#e2a09f', '#e2a09f', '#f0bfb8', '#f0bfb8'], {
              depth: 2,
              k: 1
            });
          }, 0.5);
        if (side) {
          part(t => t.soft([[cx - 4.6, ty - 5.6, 3.4, 3]], T.a, { depth: 3 }), 0.4);
          if (T.back === 'ears') ear(cx - 6.4, 0.16);
        } else if (back) {
          part(t => t.soft([[cx, ty - 5, 6, 3.8]], T.a, { depth: 3 }), 0.45);
          if (T.back === 'ears') {
            ear(cx - 2.8, 0.1);
            ear(cx + 2.8, -0.1);
          }
        } else {
          part(t => t.soft([[cx, ty - 6.4, 6.6, 2.3]], T.a, { depth: 2, bias: -0.1 }), 0.4);
          if (T.back === 'ears') {
            p.rect(cx - 2, ty - 5, 1, 4, '#fff6df');
            p.rect(cx + 1, ty - 5, 1, 4, '#fff6df');
          }
        }
      }

      const hand = (x, y) => only || p.oval(x, y, 1.9, 1.9, skin[2]);
      /* a watch, over the cuff, just above the hand. x, y is the hand, and up is 1 if the arm's in the air */
      const watch = (x, y, up = 0) => {
        if (!wrist || only) return;
        const a = wrist.a,
          X = round(x) - 2,
          Y1 = round(y) + (up ? 2 : -4);
        p.rect(X, Y1 + 1, 5, 2, INK, 0.4);
        p.rect(X, Y1, 5, 2, a[2]);
        p.rect(X, Y1, 1, 2, a[1]);
        p.rect(X + 4, Y1, 1, 2, a[1]);
        p.rect(X + 1, Y1, 2, 1, a[4]);
        if (back) return;
        /* the face of it */
        p.rect(X + 1, Y1 - 1, 3, 1, a[3]);
        p.rect(X + 1, Y1, 3, 2, '#fffaf0');
        p.set(X + 2, Y1 + 1, '#d8c08a');
        p.set(X + 3, Y1, '#d8c08a');
        p.rect(X + 1, Y1 + 2, 3, 1, a[2]);
      };
      /* the pole of an umbrella, from the hook at the bottom to the top of the picture. It goes behind their head, and it leans the way the top does */
      const pole = (x, y) =>
        part(t => {
          const lean = side ? POLE.r : POLE.d,
            X = round(x),
            Y1 = round(y);
          for (let j = Y1; j >= 0; j--) t.set(round(x - (y - j) * lean), j, j % 7 ? '#c3c8d6' : '#eef1f6');
          t.rect(X, Y1, 1, 5, '#b07a44');
          t.set(X + 1, Y1 + 5, '#8a5a30');
          t.set(X + 2, Y1 + 4, '#b07a44');
        }, 0.75);
      if (side) {
        if (gamp) {
          pole(cx + UMB.r[0], ty + UMB.r[1]);
          sleeve([[cx + 5, ty - 0.2, 5.4, 2.3, -0.24]], 0, x => x > cx + 5);
          hand(cx + UMB.r[0] + 0.2, ty + UMB.r[1] + 0.2);
          watch(cx + UMB.r[0] - 2, ty + UMB.r[1] + 3);
        } else if (act === 'carry' || act === 'tend') {
          sleeve([[cx + 5, ty, 5, 2.3]], 0, x => x > cx + 4.5);
          hand(cx + 10.4, ty + 0.4);
          if (wrist) {
            const y = round(ty - 2);
            p.rect(cx + 7, y, 2, 5, wrist.a[2]);
            p.rect(cx + 7, y, 2, 1, wrist.a[3]);
            p.rect(cx + 7, y + 4, 2, 1, wrist.a[1]);
            p.rect(cx + 6, y + 1, 4, 3, wrist.a[2]);
            p.rect(cx + 6, y + 1, 1, 3, wrist.a[3]);
            p.rect(cx + 7, y + 1, 2, 3, '#fffaf0');
            p.set(cx + 7, y + 2, '#d8c08a');
            p.set(cx + 8, y + 1, '#d8c08a');
          }
        } else if (act === 'wave') {
          /* out in front and up, well clear of their face */
          const sw = f % 2 ? 1.5 : 0;
          sleeve([[cx + 5.8 + sw * 0.4, ty - 4.6, 2.3, 6, 0.86 - sw * 0.08]], 0, high(ty - 7));
          hand(cx + 10.6 + sw * 0.6, ty - 9.8 + sw * 0.6);
          watch(cx + 10 + sw * 0.6, ty - 9.8 + sw * 0.6, 1);
        } else {
          const s = sit ? 0.6 : st * 0.5;
          sleeve([[cx + (sit ? 3 : st * 2.8), ty + 0.4, 2.4, 6, -s]], 0, low(ty));
          hand(cx + (sit ? 7 : st * 6), ty + 6.4 - abs(st) * 1.2);
          watch(cx + (sit ? 6 : st * 5), ty + 6.4 - abs(st) * 1.2);
        }
      } else
        for (const q of [-1, 1]) {
          if (gamp && q > 0) {
            /* one arm bent up, with the umbrella in it */
            pole(cx + UMB.d[0], ty + UMB.d[1]);
            sleeve([[cx + out + 0.2, ty - 0.8, 2.5, 4.4, -0.2]], 0, low(ty + 1));
            sleeve([[cx + out + 1.6, ty - 0.6, 2.1, 3.6, 0.3]], 0, high(ty - 2));
            hand(cx + UMB.d[0] + 0.5, ty + UMB.d[1] + 0.5);
          } else if ((act === 'carry' || act === 'hold') && !back) {
            sleeve([[cx + q * 6, ty + 1, 2.4, 4.6, q * 0.7]], 0, low(ty + 1));
            hand(cx + q * 3.4, ty + 4.6);
            if (q > 0) watch(cx + 5, ty + 5.4);
          } else if (act === 'wave' && q > 0 !== gamp) {
            /* it's the other arm if there's an umbrella in this one */
            const sw = f % 2 ? 1.6 : 0;
            sleeve([[cx + q * (out + 0.7), ty - 7, 2.3, 5.6, q * 0.35]], 0, high(ty - 8));
            hand(cx + q * (out + 2.3 + sw), ty - 13.4);
            if (!back && q > 0) watch(cx + out + 2 + sw, ty - 13.4, 1);
          } else {
            const k = st * q;
            sleeve([[cx + q * out, ty - k * 0.8, 2.4, 6 - abs(k) * 0.5, -q * 0.16]], 0, low(ty));
            hand(cx + q * (out + 0.8), ty + 6.6 - k * 1.2);
            /* it's on their left arm, so it swaps sides when they turn round */
            if (q === (back ? -1 : 1)) watch(cx + q * (out + 0.6), ty + 6.6 - k * 1.2);
          }
        }

      /* a bit of hay, stuck in the corner of a mouth, with the seeds still on the end */
      const stalk = (x, y, n) => {
        for (let i = 0; i < n; i++) {
          const X = round(x + i),
            Y1 = round(y - i * 0.34);
          if (i < n - 1) p.set(X, Y1 + 1, INK, 0.5);
          p.set(X, Y1, i > n - 4 ? '#c98f3a' : '#f3d983');
          if (i > n - 4) p.set(X, Y1 - 1, '#f8e6a4');
        }
      };
      /* ---------- the head ---------- */
      only1('you');
      const HD = side ? [[cx + 0.8, hy, 6.8, 7]] : [[cx, hy, 7.1, 7.1]];
      part(t => t.soft(HD, back && style !== 'bald' ? hair : skin, { depth: 6 }), 0.4);
      const tie = N || (H && H.kind === 'scarf') ? '#fff6df' : '#ee4630',
        /* a plait, a knot at a time */
        plait = x => {
          for (let i = 0; i < 4; i++)
            part(t => t.soft([[x + (i % 2 ? 0.4 : -0.4), hy + 6.4 + i * 3, 2.2, 2]], hair, { depth: 2 }), 0.5);
          p.rect(round(x - 1), round(hy + 17), 2, 1, tie);
          p.rect(round(x - 1), round(hy + 18), 2, 1, hair[1]);
        };
      if (back) {
        if (style === 'long') part(t => t.soft([[cx, hy + 4, 7.8, 9]], hair, { depth: 5 }), 0.3);
        if (style === 'bob') part(t => t.soft([[cx, hy + 1.4, 8.4, 7.6]], hair, { depth: 5 }), 0.3);
        if (style === 'crop') S([[cx, hy + 5.4, 4.6, 1.8]], skin, { depth: 2 });
        if (style === 'quiff') part(t => t.soft([[cx + 0.6, hy - 6.6, 6, 3.4]], hair, { depth: 4, fur: 0.8 }), 0.25);
        if (style === 'afro' || style === 'afrohat')
          S([[cx, hy + (style === 'afro' ? -1.4 : 0.6), 10.8, style === 'afro' ? 9.6 : 7.4]], hair, {
            fur: 1.5,
            depth: 6
          });
        if (style === 'curly')
          S(
            [
              [cx - 4, hy - 4, 4.6, 4.4],
              [cx + 4, hy - 4, 4.6, 4.4],
              [cx, hy, 7.8, 6]
            ],
            hair,
            { fur: 1.6 }
          );
        if (style === 'pony') {
          part(t => t.soft([[cx, hy + 7, 3, 7.4]], hair, { depth: 3 }), 0.45);
          p.rect(cx - 2, hy, 4, 2, tie);
        }
        if (style === 'plaits') {
          p.rect(cx, hy - 6, 1, 11, hair[1]);
          plait(cx - 5.6);
          plait(cx + 5.6);
        }
        if (style === 'bun') part(t => t.soft([[cx, hy - 8, 3.6, 3.2]], hair, { depth: 3 }), 0.4);
        if (style === 'lowbun') part(t => t.soft([[cx, hy + 4.6, 3.6, 3.2]], hair, { depth: 3 }), 0.4);
        if (style === 'bald') S([[cx, hy + 3, 7, 3]], hair, { depth: 3 });
      } else if (side) {
        if (style === 'crop')
          S(
            [
              [cx - 0.6, hy - 5, 6.8, 2.9],
              [cx - 4.4, hy - 1, 2.6, 4.2]
            ],
            hair,
            { k: 2 }
          );
        else if (style === 'pony' || style === 'plaits' || style === 'afro' || style === 'afrohat')
          S(
            [
              [cx - 0.8, hy - 4.9, 7, 3.7],
              [cx - 4.4, hy - 1, 3, 4.6]
            ],
            hair,
            { k: 2, fur: style === 'afro' ? 1.4 : 0.2 }
          );
        else if (style === 'bob')
          S(
            [
              [cx - 0.6, hy - 4.6, 7.4, 4.2],
              [cx - 3.6, hy + 1.6, 4.4, 6.6]
            ],
            hair,
            { k: 2, fur: 0.2 }
          );
        else if (style !== 'bald')
          S(
            [
              [cx - 1, hy - 4.6, 7, 4.2],
              [cx - 4, hy - 0.6, 3.2, 5]
            ],
            hair,
            { k: 2, fur: 0.6 }
          );
        else S([[cx - 4.6, hy + 1.4, 2.4, 3.4]], hair, { depth: 3 });
        if (style === 'quiff')
          part(
            t =>
              t.soft(
                [
                  [cx + 3.4, hy - 7.6, 4.6, 3.6],
                  [cx - 2, hy - 6.4, 5, 3]
                ],
                hair,
                { fur: 0.8, depth: 4 }
              ),
            0.25
          );
        if (style === 'curly')
          S(
            [
              [cx - 3, hy - 4, 5.4, 4.8],
              [cx + 3, hy - 5, 4, 3.2]
            ],
            hair,
            { fur: 1.6 }
          );
        if (style === 'pony') p.rect(cx - 8, hy - 3, 2, 2, tie);
        if (style === 'plaits') plait(cx - 4.4);
        if (style === 'bun') part(t => t.soft([[cx - 6.4, hy - 5, 3.2, 3.2]], hair, { depth: 3 }), 0.4);
        if (style === 'lowbun') part(t => t.soft([[cx - 7, hy + 3, 3.2, 3.2]], hair, { depth: 3 }), 0.4);
        if (blink) p.rect(cx + 4, hy + 1, 2, 1, EYE);
        else {
          p.rect(cx + 4, hy - 0.5, 2, 3, EYE);
          p.rect(cx + 5, hy - 0.5, 1, 1, '#ffffff');
        }
        if (sex === 'f') p.set(cx + 3, hy - 0.5, EYE);
        p.rect(cx + 7, hy + 1.6, 1, 2, skin[1]);
        p.rect(cx + 2, hy + 3.4, 2, 1, '#f0948a', 0.7);
        p.rect(cx + 5, hy + 4.6, say ? 2 : 2, say ? 2 : 1, sex === 'f' ? '#c4505a' : '#a34f4a');
        if (beard) S([[cx + 2.4, hy + 5, 4.4, 2.8]], hair, { fur: 1 });
        if (hay) stalk(cx + 6, hy + 4.6, 6);
        if (glasses) {
          p.rect(cx + 3, hy - 1, 4, 1, INK);
          p.rect(cx + 3, hy + 3, 4, 1, INK);
          p.rect(cx + 3, hy - 1, 1, 5, INK);
          p.rect(cx + 6, hy - 1, 1, 5, INK);
          p.rect(cx - 2, hy, 5, 1, INK);
        }
      } else {
        if (style === 'crop')
          S(
            [
              [cx, hy - 5.8, 7.2, 2.8],
              [cx - 6.6, hy - 2, 1.5, 3],
              [cx + 6.6, hy - 2, 1.5, 3]
            ],
            hair,
            { k: 2 }
          );
        else if (style === 'bob')
          S(
            [
              [cx, hy - 4.6, 8, 4.3],
              [cx - 7.2, hy + 1.4, 2.3, 6],
              [cx + 7.2, hy + 1.4, 2.3, 6]
            ],
            hair,
            { k: 1.6, fur: 0.2 }
          );
        else if (style === 'pony' || style === 'plaits') {
          S(
            [
              [cx - 3.6, hy - 5.2, 5, 3.4, -0.3],
              [cx + 3.6, hy - 5.2, 5, 3.4, 0.3],
              [cx - 6.7, hy - 1.6, 1.7, 3.6],
              [cx + 6.7, hy - 1.6, 1.7, 3.6]
            ],
            hair,
            { k: 2 }
          );
          if (style === 'plaits') p.rect(cx, hy - 8, 1, 4, hair[1]);
        } else if (style === 'afro' || style === 'afrohat')
          S(
            [
              [cx, hy - 6, 8, 3.4],
              [cx - 7.4, hy - 2, 2.2, 5],
              [cx + 7.4, hy - 2, 2.2, 5]
            ],
            hair,
            { k: 2, fur: 1.4 }
          );
        else if (style !== 'bald')
          S(
            [
              [cx, hy - 5.1, 7.7, 4.3],
              [cx - 6.4, hy - 1.8, 2.2, 4],
              [cx + 6.4, hy - 2.2, 2, 3.6]
            ],
            hair,
            { k: 2, fur: 0.6 }
          );
        else
          S(
            [
              [cx - 6.4, hy + 0.6, 1.8, 3],
              [cx + 6.4, hy + 0.6, 1.8, 3]
            ],
            hair,
            { depth: 3 }
          );
        if (style === 'quiff')
          part(
            t =>
              t.soft(
                [
                  [cx + 2, hy - 8, 5.6, 3.2, -0.2],
                  [cx - 3, hy - 6.8, 4, 2.8]
                ],
                hair,
                { fur: 0.8, depth: 4 }
              ),
            0.25
          );
        if (style === 'curly')
          S(
            [
              [cx - 5, hy - 5, 4.4, 4.2],
              [cx + 5, hy - 5, 4.4, 4.2],
              [cx, hy - 7, 5, 3.6]
            ],
            hair,
            { fur: 1.6 }
          );
        if (style === 'bun') part(t => t.soft([[cx, hy - 9.4, 3.4, 3]], hair, { depth: 3 }), 0.4);
        for (const x of [cx - 4, cx + 2]) {
          if (blink) p.rect(x, hy + 1, 2, 1, EYE);
          else {
            p.rect(x, hy - 0.5, 2, 3, EYE);
            p.rect(x, hy - 0.5, 1, 1, '#ffffff');
          }
        }
        if (sex === 'f') {
          p.set(cx - 5, hy - 0.5, EYE);
          p.set(cx + 4, hy - 0.5, EYE);
        }
        p.rect(cx - 5, hy + 3.4, 2, 1, '#f0948a', 0.7);
        p.rect(cx + 3, hy + 3.4, 2, 1, '#f0948a', 0.7);
        p.rect(cx - 1, hy + 4.6, 2, say ? 2 : 1, sex === 'f' ? '#c4505a' : '#a34f4a');
        if (beard) {
          S([[cx, hy + 6, 5.4, 2.8]], hair, { fur: 1 });
          p.rect(cx - 1, hy + 4.6, 2, 1, '#a34f4a');
        }
        if (hay) stalk(cx, hy + 4.6, 9);
        if (glasses)
          for (const x of [cx - 5, cx + 1]) {
            p.rect(x, hy - 1, 4, 1, INK);
            p.rect(x, hy + 3, 4, 1, INK);
            p.rect(x, hy - 1, 1, 5, INK);
            p.rect(x + 3, hy - 1, 1, 5, INK);
          }
        if (glasses) p.rect(cx - 1, hy, 2, 1, INK);
        if (style === 'plaits') {
          plait(cx - 7);
          plait(cx + 7);
        }
      }

      /* ---------- round your neck ---------- */
      only1('neck');
      if (N) {
        const a = N.a,
          R1 = (x, y, w1, h1) =>
            part(t => {
              t.rect(cx + x, round(ty + y), w1, h1, a[2]);
              t.rect(cx + x, round(ty + y), 1, h1, a[3]);
              cloth(t, N);
            }, 0.5);
        if (N.kind === 'scarf') {
          if (back) R1(-4, -5, 3, 8);
          else if (side) R1(-6, -5, 3, 8);
          part(
            t =>
              cloth(t.soft([[cx + (side ? 0.4 : 0), ty - 6.4, side ? 5.8 : 6.6, 2.4]], a, { depth: 2, bias: 0.1 }), N),
            0.5
          );
          if (!back && !side) R1(2, -5, 3, 8);
        } else if (N.kind === 'bow' && !back) {
          if (side) part(t => t.rect(cx + 3, round(ty - 7), 3, 3, a[2]), 0.6);
          else {
            part(t => {
              for (const q of [-1, 1]) {
                t.rect(cx + (q < 0 ? -5 : 4), round(ty - 7), 2, 4, a[2]);
                t.rect(cx + (q < 0 ? -3 : 2), round(ty - 6), 2, 2, a[2]);
              }
              t.rect(cx - 5, round(ty - 7), 1, 3, a[3]);
              t.rect(cx - 1, round(ty - 6), 3, 2, a[3]);
            }, 0.6);
          }
        } else if (N.kind === 'tie' && !back) {
          if (side) part(t => t.rect(cx + 4, round(ty - 6), 2, 9, a[2]), 0.5);
          else
            part(t => {
              t.rect(cx - 1, round(ty - 7), 3, 2, a[3]);
              t.rect(cx, round(ty - 5), 1, 1, a[2]);
              t.rect(cx - 1, round(ty - 4), 3, 7, a[2]);
              t.rect(cx, round(ty + 3), 1, 1, a[2]);
              for (const j of [-3, 0]) t.rect(cx - 1, round(ty + j), 3, 1, a[4]);
            }, 0.6);
        } else if (N.kind === 'hankie') {
          part(t => {
            if (side) {
              t.rect(cx - 3, round(ty - 7), 8, 2, a[2]);
              t.rect(cx + 2, round(ty - 5), 3, 2, a[2]);
            } else if (back) {
              t.rect(cx - 4, round(ty - 7), 8, 2, a[2]);
              t.rect(cx - 2, round(ty - 5), 1, 3, a[3]);
              t.rect(cx + 1, round(ty - 5), 1, 3, a[2]);
            } else for (let j = 0; j < 5; j++) t.rect(cx - 5 + j, round(ty - 7 + j), 10 - j * 2, 1, j ? a[2] : a[3]);
            cloth(t, N);
          }, 0.5);
        }
      }

      /* ---------- on your head ---------- */
      only1('head');
      /* a camera flash on a strap */
      if (o.flash) {
        p.rect(cx - 7, hy - 5, 14, 2, '#23202e');
        if (!back) {
          const x = side ? cx + 5 : cx + 3.4;
          p.oval(x, hy - 6, 4.4, 4.4, INK);
          p.oval(x, hy - 6, 3.6, 3.6, '#c3c8d6');
          p.oval(x - 0.4, hy - 6.4, 2.4, 2.4, '#e6e9f0');
          p.oval(x, hy - 6, 1.5, 1.6, '#ffe9a0');
          p.set(round(x - 1), round(hy - 7), '#ffffff');
        }
      }
      if (lid) {
        const c = H ? H.a : FELT[hat];
        if (lid === 'scarf') {
          part(t => cloth(t.soft([[cx + (side ? -0.4 : 0), hy - 5, side ? 7.4 : 7.9, 2.7]], c, { depth: 3 }), H), 0.55);
          if (!back) {
            const x = side ? cx + 2 : cx - 1;
            part(t => t.soft([[x - 2, hy - 9.4, 1.6, 2.9, -0.35]], c, { depth: 2 }), 0.5);
            part(t => t.soft([[x + 3, hy - 9.4, 1.6, 2.9, 0.35]], c, { depth: 2 }), 0.5);
          }
        } else if (lid === 'bucket') {
          part(t => t.soft([[cx, hy - 6.6, 6.8, 3.8]], c, { depth: 4 }), 0.5);
          part(t => t.soft([[cx + (side ? 0.6 : 0), hy - 3.4, 9.6, 2.3]], c, { depth: 2, bias: 0.05 }), 0.6);
          p.rect(cx - 5, hy - 5, 10, 1, c[1]);
        } else {
          part(
            t =>
              t.soft(
                lid === 'sun'
                  ? [
                      [cx, hy - 4.4, 11, 2.4],
                      [cx, hy - 7, 6.6, 3.6]
                    ]
                  : lid === 'woolly'
                    ? [[cx, hy - 5.4, 7.8, 4.6]]
                    : [[cx + (side ? 2 : 0), hy - 5.6, side ? 8.4 : 8, 3.2]],
                c,
                { depth: 4 }
              ),
            0.6
          );
          if (lid === 'woolly') {
            S([[cx, hy - 10, 2.4, 2.4]], ['#c9ac7f', '#dcc9a3', '#fff6df', '#ffffff', '#ffffff'], { fur: 1, depth: 2 });
            p.rect(cx - 7, hy - 3, 14, 2, c[3]);
          }
          if (lid === 'sun') p.rect(cx - 6, hy - 6, 12, 1, '#ee4630');
        }
      }
      /* nobody is in it, so there is nothing where the skin was */
      if (only) {
        const bare = new Set(skin.map(c => parseInt(c.slice(1), 16)));
        for (let i = 0; i < w * h * 4; i += 4)
          if (bare.has((q0.d[i] << 16) | (q0.d[i + 1] << 8) | q0.d[i + 2])) q0.d[i + 3] = 0;
      }
    });
  };
  /* a child is the same drawing with a third of the rows below the chin left out */
  const grown = LL.walker;
  LL.walker = (o, ...how) => {
    const c = grown(o, ...how);
    if (!o.kid) return c;
    const keep = [],
      n = new Px(c.w, c.h),
      row = c.w * 4;
    for (let y = 0; y < c.h; y++) if (y < 24 || y % 3) keep.push(y);
    keep.forEach((y, i) => n.d.set(c.d.subarray(y * row, (y + 1) * row), (c.h - keep.length + i) * row));
    return n;
  };
  /* ---------- umbrellas ----------
     The pole and the hand are in the drawing of whoever's got hold of it. This is the top: a dome in five panels, with a point on every rib and a
     dark inside you can see under the edge. dir: 'd' (the same from behind) or 'r'. i: which of them. Gives back the top, for in front of them,
     and the inside, for behind them, with where the middle of the picture goes: across from the middle of them, and down from the top of theirs */
  const GAMPS = [
    ['red'],
    ['navy'],
    ['yellow'],
    ['red', 'white'],
    ['teal'],
    ['purple'],
    ['blue', 'white'],
    ['green'],
    ['black'],
    ['pink', 'white', 'dots'],
    ['yellow', 'navy'],
    ['white', 'red', 'dots']
  ];
  LL.GAMPS = GAMPS.length;
  LL.umbrella = (i, dir = 'd') => {
    const W1 = 52,
      H1 = 36,
      R = 21,
      UP = 15,
      cx = 26,
      rim = 25,
      t = -Math.atan(dir === 'r' ? POLE.r : POLE.d),
      c = Math.cos(t),
      s = Math.sin(t),
      [a, b, dots] = GAMPS[i % GAMPS.length].map(k => LL.DYE[k] || k),
      dark =
        '#' +
        [1, 3, 5]
          .map(j =>
            round(parseInt(a[0].slice(j, j + 2), 16) * 0.66)
              .toString(16)
              .padStart(2, '0')
          )
          .join(''),
      N = 5,
      /* the ribs, from one side to the other */
      ang = u => (Math.asin(Math.max(-1, Math.min(1, u))) / Math.PI + 0.5) * N;
    const each = (p, f) => {
      for (let y = 0; y < H1; y++)
        for (let x = 0; x < W1; x++) {
          const X = x + 0.5 - cx,
            Y = y + 0.5 - rim,
            u = X * c + Y * s,
            v = -X * s + Y * c,
            k = f(u, v);
          if (k) p.set(x, y, k);
        }
      return p;
    };
    const over = each(new Px(W1, H1), (u, v) => {
      if (abs(u) < 0.55 && v < -UP + 1 && v > -UP - 3) return v < -UP - 2 ? '#eef1f6' : '#8a93a8';
      if (abs(u) >= R || v < -UP) return 0;
      /* how far down the dome this is, and how wide the dome is there */
      const w = R * Math.sqrt(1 - Math.min(1, max(0, -v / UP)) ** 1.9),
        q = ang(u / max(1, w)),
        n = Math.min(N - 1, q | 0),
        z = q - n;
      if (abs(u) > w) return 0;
      /* the edge goes up between the ribs */
      const e = ang(u / R),
        lift = Math.sin((e - (e | 0)) * Math.PI) * 3;
      if (v > 1 - lift) return 0;
      const r = b && !dots && n % 2 ? b : a,
        light = [3, 3, 2, 2, 1][n] + (z < 0.2 ? 1 : z > 0.86 ? -1 : 0) + (v < -UP * 0.72 && n < 3 ? 1 : 0);
      if (dots && ((u + 60 + ((v / 5) | 0) * 4) | 0) % 8 < 2 && ((v + 60) | 0) % 5 < 2) return b[3];
      if (v > -lift) return r[max(0, Math.min(4, light - 1))];
      return r[max(0, Math.min(4, light))];
    });
    const under = each(new Px(W1, H1), (u, v) => {
      if ((u / (R - 1.5)) ** 2 + ((v + 0.6) / 4.2) ** 2 > 1 || v < -3) return 0;
      return ang(u / (R - 1.5)) % 1 < 0.1 ? a[1] : v < 1.4 ? dark : a[0];
    });
    over.outline(INK);
    under.outline(INK);
    return { over, under };
  };
  /* where it goes: [across from the middle of them, down from the top of their picture to the edge of it] */
  LL.umbrellaAt = (dir, sit, kid) => {
    const r = dir === 'r' || dir === 'l',
      [x, y] = r ? UMB.r : UMB.d,
      /* the edge is just above their eyes */
      top = 7.5,
      hand = 28 + (sit ? 0 : -1) + y;
    return [(x - (hand - top) * (r ? POLE.r : POLE.d)) * (dir === 'l' ? -1 : 1), top + (kid ? (sit ? 6 : 11) : 0)];
  };
  /* everyday things for anybody who only calls in. Worked out from what they look like, so they always turn up in the same ones */
  const LEGS = ['jeans:denim', 'cords:brown', 'work:grey', 'jeans:black', 'cords:olive', 'work:navy', 'jeans:grey'],
    FEET = [
      'boots:brown',
      'trainers:white',
      'wellies:navy',
      'boots:black',
      'trainers:red',
      'wellies:green',
      'trainers:blue',
      'boots:tan'
    ],
    dressed = x => {
      const wear = {};
      let n = 7;
      for (const c of [x.n, x.skin, x.hair, x.top, x.style].join()) n = (n * 31 + c.charCodeAt(0)) % 9973;
      const on = {
        legs: x.top === 'suit' ? 'work:black' : LEGS[n % LEGS.length],
        feet: x.top === 'suit' ? 'boots:black' : FEET[(n >> 3) % FEET.length],
        ...x.on
      };
      for (const k in on) wear[k] = LL.cut(on[k]);
      return wear;
    };
  /* a person made from the lists in data.js. Somebody with clothes of their own is already made */
  LL.who = (k, look) => {
    const D = globalThis.LD,
      x = typeof k === 'string' ? D.PEOPLE[k] : k;
    if (x.wear) return x;
    if (x.me) return { ...x, ...LL.me(x.me) };
    const wear = x.leg ? null : dressed(x);
    return {
      ...x,
      ...(wear && { wear, leg: wear.legs.a }),
      skin: D.SKIN[x.skin || 'a'],
      hair: D.HAIR[x.hair || 'brown'],
      top: wear && wear.top ? wear.top.a : D.TOP[x.top || 'navy'],
      style: x.style || (x.long ? 'long' : 'short')
    };
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
if (typeof module !== 'undefined') module.exports = globalThis.LL;
