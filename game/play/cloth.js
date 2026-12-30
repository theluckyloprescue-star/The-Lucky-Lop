/* The Lucky Lop: cloth. The colours clothes come in, the patterns, and how each thing in the wardrobe is cut.
   people.js puts them on somebody walking about, and faces.js puts them on somebody close up. The list of clothes is in words/wardrobe.js */
(LL => {
  const { Px, INK, rnd } = LL,
    D = globalThis.LD;

  /* ---------- the dyes. Five tones each, dark to light ---------- */
  const T = D.TOP;
  const DYE = (LL.DYE = {
    navy: T.navy,
    green: T.green,
    purple: T.purple,
    red: T.red,
    yellow: T.yellow,
    cream: T.cream,
    blue: T.blue,
    pink: ['#7a2f52', '#ab4c78', '#d977a2', '#f3a6c4', '#ffd3e3'],
    orange: ['#7c3514', '#b1521f', '#df7a30', '#f6a354', '#ffd096'],
    teal: ['#0f3f46', '#1a5f66', '#2c868a', '#54b0ae', '#93d8d0'],
    grey: ['#3c3a4a', '#55576d', '#737894', '#949ab2', '#b7bccd'],
    white: ['#8f96b0', '#b8bfd2', '#dde1ea', '#f2f3f5', '#ffffff'],
    black: ['#15131c', '#24212d', '#373342', '#4f4a5b', '#6d6779'],
    brown: ['#33211f', '#50342b', '#714c3a', '#94684c', '#b58a66'],
    tan: ['#6a4424', '#94683a', '#bd8f58', '#dbb580', '#f1d6ab'],
    denim: ['#1f3050', '#304a75', '#47699b', '#6c90bf', '#9dbadc'],
    mustard: ['#6e4a10', '#9b6d1a', '#c9942c', '#e6b954', '#f8dc92'],
    rust: ['#5a2414', '#873a1f', '#b4552f', '#d57d50', '#efab82'],
    olive: ['#2b2f1e', '#434a2d', '#616a40', '#838d5b', '#abb482'],
    straw: ['#b98f4a', '#d9b26a', '#f0d08c', '#fae6b4', '#fff6dc'],
    hivis: ['#8d9410', '#bcc81a', '#e4ef38', '#f4fb7c', '#fdffc4'],
    gold: ['#8a5208', '#c4831a', '#f2b52c', '#ffdc5e', '#fff6c0'],
    scrub: ['#125047', '#1d7466', '#2f9a86', '#5cc0aa', '#9fe3d0']
  });
  /* a colour the dye list doesn't have still gets drawn */
  const dye = c => DYE[c] || DYE.navy;

  /* ---------- patterns ----------
     f(u, v, i) gives the colour of one pixel. u and v are how far it is from the middle of the body, and i is how light it is, 0 to 4.
     s is how big the pattern is: 1 in the yard, 2 or 3 close up */
  const PATCH = ['red', 'mustard', 'teal', 'purple', 'cream', 'green', 'rust', 'blue'];
  const m = (a, n) => ((a % n) + n) % n,
    fl = Math.floor;
  const PAT = (LL.PAT = {
    stripe: (a, b) => (s, u, v, i) => (m(fl(v / s), 4) < 2 ? b[i] : a[i]),
    check: (a, b) => (s, u, v, i) => {
      const x = m(fl(u / s), 5) < 2,
        y = m(fl(v / s), 5) < 2;
      return x && y ? a[Math.max(0, i - 2)] : x || y ? a[Math.max(0, i - 1)] : m(fl(u / s), 5) === 3 && s > 1 ? b[i] : a[i];
    },
    loud: (a, b) => (s, u, v, i) => {
      const X = fl(u / s),
        Y = fl(v / s),
        q = [m(X, 5) - 2, m(Y, 5) - 2],
        cell = rnd(fl(X / 5), fl(Y / 5), 3);
      if (cell < 0.75 && Math.abs(q[0]) + Math.abs(q[1]) < 2)
        return !q[0] && !q[1] ? '#ffd400' : cell < 0.4 ? '#fff6df' : b[Math.min(4, i + 1)];
      return rnd(X, Y, 5) > 0.88 ? b[i] : a[i];
    },
    /* squares of everything. The stitches only show close up */
    patch: () => (s, u, v, i) => {
      const w = 4 * s,
        X = fl((u + 2 * s) / w),
        Y = fl(v / w),
        c = dye(PATCH[fl(rnd(X, Y, 12) * PATCH.length)]);
      if (s > 1) {
        const ex = m(fl(u + 2 * s), w),
          ey = m(fl(v), w);
        if (!ex || !ey) return m(ex + ey, 3) === 1 ? '#fff6df' : c[Math.max(0, i - 2)];
      }
      return c[i];
    },
    knit: a => (s, u, v, i) => (m(fl(u / s) + (m(fl(v / s), 2) ? 0 : 1), 2) && m(fl(v / s), 2) ? a[Math.max(0, i - 1)] : a[i]),
    /* white dots, a zigzag and a row of little trees */
    xmas: a => (s, u, v, i) => {
      const X = m(fl(u / s), 4),
        Y = m(fl(v / s) + 1, 9);
      if (Y === 0) return X % 2 ? '#fffaf0' : a[i];
      if (Y === 3 || Y === 4) return (Y === 3) === (X % 4 < 2) ? '#fffaf0' : a[i];
      if (Y === 7) return X === 1 ? '#fffaf0' : a[i];
      return a[i];
    },
    dots: a => (s, u, v, i) => (m(fl(u / s) + (m(fl(v / s), 6) < 3 ? 0 : 2), 4) === 0 && m(fl(v / s), 3) === 0 ? '#fffaf0' : a[i]),
    band: (a, b) => (s, u, v, i) => (m(fl(u / s) + fl(v / s), 6) < 3 ? b[i] : a[i])
  });
  /* recolour what has just been painted. base: the five tones it was painted in */
  LL.weave = (t, base, f, ox, oy, s = 1) => {
    if (!f) return t;
    const at = new Map();
    base.forEach((c, i) => at.set(parseInt(c.slice(1), 16), i));
    for (let y = 0; y < t.h; y++)
      for (let x = 0; x < t.w; x++) {
        const k = (y * t.w + x) * 4;
        if (!t.d[k + 3]) continue;
        const i = at.get((t.d[k] << 16) | (t.d[k + 1] << 8) | t.d[k + 2]);
        /* no colour back means leave it as it is */
        const c = i === undefined ? null : f(s, x - ox, y - oy, i);
        if (c) t.set(x, y, c);
      }
    return t;
  };

  /* ---------- how each thing is cut ----------
     tops     pat: pattern. b: a second colour. short: short sleeves. arms: sleeves in another colour. len: how far it hangs below the waist.
              neck: shirt, vee, zip, lapel, hood, cardi, roll or round. on: what is on the front. back: what is on the back
     legs     kind: long, shorts, skirt or dungs
     feet     kind: wellies, trainers, boots or slips
     head     kind: flat, woolly, sun, scarf or bucket
     neck     kind: scarf, bow, tie or hankie
     wrist    kind: watch */
  const CUT = (LL.CUT = {
    jumper: { neck: 'round' },
    rescue: { neck: 'round', on: 'logo' },
    stripe: { pat: 'stripe', b: 'cream', neck: 'round' },
    check: { pat: 'check', b: 'cream', neck: 'shirt', on: 'buttons' },
    tee: { short: 1, neck: 'round', on: 'fourth' },
    cardigan: { pat: 'knit', neck: 'cardi', on: 'pencil' },
    maureen: { pat: 'knit', neck: 'roll', on: 'bunny' },
    hivis: { arms: 'navy', neck: 'vee', on: 'bands', back: 'bands' },
    fleece: { neck: 'zip', on: 'paw' },
    loud: { pat: 'loud', b: 'teal', short: 1, neck: 'shirt', on: 'buttons' },
    hoodie: { neck: 'hood', on: 'pouch', back: 'ears' },
    xmas: { pat: 'xmas', neck: 'roll' },
    wax: { len: 4, neck: 'lapel', trim: 'brown', on: 'pockets' },
    mac: { len: 6, neck: 'hood', on: 'poppers', gloss: 1 },
    scrubs: { short: 1, neck: 'vee', on: 'pen' },
    patch: { pat: 'patch', len: 10, neck: 'lapel', trim: 'purple', on: 'buttons' },
    long: { len: 12, neck: 'lapel', on: 'double', back: 'belt' },
    sanct: { arms: 'cream', neck: 'zip', on: 'logo', back: 'name' },
    work: { kind: 'long' },
    jeans: { kind: 'long' },
    cords: { kind: 'long', pat: 'knit' },
    shorts: { kind: 'shorts' },
    skirt: { kind: 'skirt' },
    dungs: { kind: 'dungs' },
    wellies: { kind: 'wellies' },
    trainers: { kind: 'trainers' },
    boots: { kind: 'boots' },
    slippers: { kind: 'slips' },
    gold: { kind: 'wellies', shine: 1 },
    flat: { kind: 'flat' },
    woolly: { kind: 'woolly' },
    straw: { kind: 'sun' },
    headscarf: { kind: 'scarf', pat: 'dots' },
    bucket: { kind: 'bucket' },
    scarf: { kind: 'scarf', pat: 'band', b: 'cream' },
    bowtie: { kind: 'bow' },
    tie: { kind: 'tie' },
    hankie: { kind: 'hankie', pat: 'dots' },
    watch: { kind: 'watch' }
  });
  /* two colours that would clash with themselves */
  const OTHER = { stripe: { cream: 'navy', white: 'navy' }, loud: { blue: 'orange', teal: 'pink' }, scarf: { cream: 'red', white: 'red' } };
  /* 'wellies:red' becomes everything the brushes need */
  LL.cut = k => {
    if (!k) return null;
    const [id, c] = k.split(':'),
      q = CUT[id];
    if (!q) return null;
    const a = dye(c),
      b = dye((OTHER[id] && OTHER[id][c]) || q.b);
    return { ...q, id, c, a, b, f: q.pat ? PAT[q.pat](a, b) : null, arms: q.arms ? dye(q.arms) : null, trim: q.trim ? dye(q.trim) : null };
  };
  /* what everybody starts in, and what anybody from an older version was already wearing */
  LL.USUAL = globalThis.Sim.USUAL;
  /* you, ready to draw. look is what the photo booth and the wardrobe keep: skin, hair, style, sex, glasses, beard, and on: the clothes */
  LL.me = look => {
    const l = look || {},
      on = { ...LL.USUAL, ...(l.on || {}) },
      wear = {};
    for (const k in on) wear[k] = LL.cut(on[k]);
    if (!wear.top) wear.top = LL.cut('rescue:navy');
    return {
      skin: D.SKIN[l.skin] || D.SKIN.d,
      hair: D.HAIR[l.hair] || D.HAIR.brown,
      style: l.style || 'short',
      sex: l.sex,
      glasses: l.glasses,
      beard: l.beard,
      hay: l.hay,
      freckles: l.freckles,
      top: wear.top.a,
      leg: wear.legs ? wear.legs.a : undefined,
      wear
    };
  };
  /* ---------- one thing by itself ----------
     Dungarees look right taken straight off somebody. The rest are drawn again here, because a pair of trousers with nobody
     in them only looks like a small pair of shorts, and a jumper looks like a ball. a: the five tones */
  const CREAM = '#fff6df',
    /* a row of cloth, light on the left and dark on the right */
    row = (p, a, y, x0, x1, up = 0) => {
      for (let x = x0; x <= x1; x++) p.set(x, y, a[Math.max(0, Math.min(4, (x - x0 < 2 ? 3 : x1 - x < 2 ? 1 : 2) + up))]);
    },
    piece = (w, h, f) => {
      const p = new Px(w, h);
      f(p);
      return p.outline(INK);
    },
    /* two of the same: one behind, and one in front of it */
    pair = (one, dx, dy) => {
      const p = new Px(one.w + dx, one.h + dy);
      p.blit(one, dx, 0);
      p.blit(one, 0, dy);
      return p;
    },
    waist = (p, a) => {
      row(p, a, 1, 3, 14, 1);
      row(p, a, 2, 3, 14, 1);
      row(p, a, 3, 3, 14, -1);
      for (let y = 4; y < 10; y++) row(p, a, y, 2, 15);
      p.rect(8, 4, 1, 5, a[1]);
      for (const [x, y] of [[3, 5], [4, 6], [4, 7], [14, 5], [13, 6], [13, 7]]) p.set(x, y, a[0]);
      p.rect(8, 2, 2, 1, '#e6b954');
    };
  /* a top on a hanger: the cloth first, then the pattern, then the neck, and then whatever's on the front */
  const FRONT = {
      logo: (p, a, y) => {
        p.rect(15, y + 6, 3, 1, '#ee4630');
        p.rect(15, y + 7, 3, 1, '#ffd400');
      },
      buttons: (p, a, y, end) => {
        for (let i = y + 5; i < end - 1; i += 3) p.set(13, i, CREAM);
      },
      /* they came fourth */
      fourth: (p, a, y) => {
        for (const [x, n, w, h] of [[10, 5, 2, 5], [10, 9, 6, 2], [14, 7, 2, 6]]) p.rect(x, y + n, w, h, CREAM);
      },
      pencil: (p, a, y) => {
        p.rect(8, y + 9, 4, 4, a[1]);
        p.rect(8, y + 9, 4, 1, a[3]);
        p.rect(9, y + 6, 1, 3, '#ffd400');
        p.set(9, y + 5, '#2a1c28');
      },
      bunny: (p, a, y) => {
        p.rect(10, y + 6, 1, 4, CREAM);
        p.rect(14, y + 7, 1, 3, CREAM);
        p.rect(9, y + 10, 7, 4, CREAM);
        p.rect(10, y + 14, 5, 1, CREAM);
        p.set(10, y + 11, '#2a1c28');
        p.set(14, y + 11, '#2a1c28');
        p.set(12, y + 12, '#ee7f9e');
      },
      bands: (p, a, y, end) => {
        for (const x of [9, 15]) p.rect(x, y + 1, 2, end - y - 5, '#dfe3ee');
        p.rect(7, end - 6, 12, 2, '#dfe3ee');
        p.rect(7, end - 5, 12, 1, '#b7bccd');
        p.rect(13, y + 3, 1, end - y - 4, a[1]);
      },
      paw: (p, a, y) => {
        p.rect(15, y + 8, 3, 2, CREAM);
        for (const [x, n] of [[14, 7], [16, 6], [18, 7]]) p.set(x, y + n, CREAM);
      },
      pouch: (p, a, y, end) => {
        for (let i = 0; i < 5; i++) p.rect(10 - (i >> 1), end - 7 + i, 6 + (i >> 1) * 2, 1, i ? a[1] : a[3]);
        p.rect(11, y + 3, 1, 4, CREAM);
        p.rect(14, y + 3, 1, 5, CREAM);
      },
      pockets: (p, a, y) => {
        for (const x of [8, 14]) {
          p.rect(x, y + 11, 4, 1, a[3]);
          p.rect(x, y + 12, 4, 1, a[0]);
        }
      },
      poppers: (p, a, y, end) => {
        for (let i = y + 5; i < end - 1; i += 3) p.set(13, i, '#ffffff');
        FRONT.pockets(p, a, y + 1);
      },
      pen: (p, a, y) => {
        p.rect(14, y + 7, 4, 4, a[1]);
        p.rect(14, y + 7, 4, 1, a[3]);
        p.rect(15, y + 5, 1, 3, '#33506e');
        p.set(17, y + 6, '#ee4630');
      },
      double: (p, a, y, end) => {
        for (let i = y + 8; i < end - 5; i += 4) for (const x of [10, 15]) p.set(x, i, '#ffdc5e');
        p.rect(8, y + 13, 10, 1, a[0]);
      }
    },
    NECK = {
      round: (p, a, y) => {
        p.rect(9, y, 8, 2, a[3]);
        p.rect(10, y + 2, 6, 1, a[3]);
        p.rect(10, y, 6, 1, a[0]);
        p.rect(11, y + 1, 4, 1, a[0]);
      },
      roll: (p, a, y) => {
        p.rect(9, y - 1, 8, 4, a[3]);
        p.rect(9, y - 1, 8, 1, a[4]);
        p.rect(9, y + 3, 8, 1, a[1]);
        for (let x = 10; x < 17; x += 2) p.rect(x, y, 1, 3, a[2]);
      },
      shirt: (p, a, y, end) => {
        p.rect(10, y, 6, 1, a[0]);
        p.rect(11, y + 1, 4, 1, a[0]);
        for (const [x, w] of [[8, 1], [14, -1]]) {
          p.rect(w > 0 ? x : x, y, 4, 2, a[4]);
          p.rect(w > 0 ? x + 1 : x, y + 2, 3, 1, a[4]);
        }
        p.rect(12, y + 2, 1, end - y - 2, a[1]);
      },
      vee: (p, a, y) => {
        for (let i = 0; i < 5; i++) {
          p.rect(9 + i, y + i, 8 - i * 2, 1, a[3]);
          if (i < 4) p.rect(10 + i, y + i, 6 - i * 2, 1, a[0]);
        }
      },
      cardi: (p, a, y, end) => {
        for (let i = 0; i < 7; i++) {
          const o = Math.max(0, 3 - (i >> 1));
          p.rect(12 - o, y + i, 2 + o * 2, 1, a[0]);
          p.rect(11 - o, y + i, 1, 1, a[3]);
          p.rect(14 + o, y + i, 1, 1, a[3]);
        }
        p.rect(12, y + 7, 2, end - y - 7, a[1]);
        for (let i = y + 8; i < end - 1; i += 3) p.set(13, i, CREAM);
      },
      zip: (p, a, y, end) => {
        p.rect(9, y - 1, 8, 3, a[3]);
        p.rect(10, y - 1, 6, 1, a[0]);
        p.rect(13, y, 1, end - y - 1, '#dfe3ee');
        p.set(12, y + 5, '#dfe3ee');
      },
      lapel: (p, a, y, end, c) => {
        const t = c.trim || a;
        for (let i = 0; i < 7; i++) {
          const o = Math.max(0, 3 - (i >> 1));
          p.rect(12 - o, y + i, 2 + o * 2, 1, i < 5 ? CREAM : a[1]);
          p.rect(9 - (i < 3 ? 1 : 0) + (i >> 1), y + i, 2, 1, t[3]);
          p.rect(15 + (i < 3 ? 1 : 0) - (i >> 1), y + i, 2, 1, t[2]);
        }
        p.rect(13, y + 7, 1, end - y - 7, a[0]);
      },
      hood: (p, a, y, end, c) => {
        p.oval(12.5, y + 1, 6.4, 3.6, a[2]);
        p.oval(12.5, y + 0.6, 5, 2.4, a[0]);
        p.rect(7, y + 3, 5, 1, a[3]);
        p.rect(14, y + 3, 5, 1, a[3]);
        if (c.on === 'poppers') p.rect(12, y + 4, 1, end - y - 4, a[1]);
        /* it's got ears */
        if (c.back === 'ears')
          for (const x of [7, 16]) {
            p.rect(x, y - 7, 3, 6, a[3]);
            p.rect(x + 1, y - 6, 1, 5, c.c === 'pink' ? CREAM : '#f3a6c4');
          }
      }
    },
    RIBS = { jumper: 1, rescue: 1, maureen: 1, xmas: 1, cardigan: 1, hoodie: 1, sanct: 1 };
  const coat = c => {
    const a = c.a,
      s = c.arms || a,
      Y = c.back === 'ears' ? 8 : 3,
      long = Math.round((c.len || 0) * 0.7),
      end = Y + 17 + long,
      cuff = c.short ? Y + 7 : Y + 15,
      p = new Px(27, end + 2);
    for (let y = Y; y < end; y++) {
      const o = y < Y + 2 ? 2 - (y - Y) : -Math.round(Math.max(0, y - Y - 12) * 0.14);
      row(p, a, y, 7 + o, 18 - o);
    }
    for (let y = Y + 1; y < cuff; y++) {
      const x = c.short ? 6 - ((y - Y) >> 1) : Math.round(6 - (y - Y) * 0.34),
        w = c.short ? 4 : 3;
      row(p, s, y, x, x + w);
      row(p, s, y, 25 - x - w, 25 - x, -1);
    }
    /* where the arms end and the rest of it starts */
    for (let y = Y + 5; y < Math.min(cuff, end - 1); y++) {
      p.set(7, y, a[0]);
      p.set(18, y, a[0]);
    }
    LL.weave(p, a, c.f, 13, Y + 3);
    if (RIBS[c.id]) {
      for (let x = 6; x < 20; x++) if (p.on(x, end - 1)) p.rect(x, end - 2, 1, 2, a[x % 2 ? 1 : 3]);
      for (let x = 0; x < 26; x++) if (p.on(x, cuff - 1) && (x < 7 || x > 18)) p.rect(x, cuff - 2, 1, 2, s[x % 2 ? 1 : 3]);
    }
    if (c.gloss) {
      p.rect(9, Y + 5, 1, end - Y - 8, a[4]);
      p.rect(4, Y + 6, 1, 5, a[4]);
    }
    (NECK[c.neck] || NECK.round)(p, a, Y, end, c);
    if (FRONT[c.on]) FRONT[c.on](p, a, Y, end);
    return p.outline(INK);
  };
  const HANG = {
    top: coat,
    long: c =>
      piece(18, 27, p => {
        const a = c.a;
        waist(p, a);
        for (let y = 10; y < 26; y++) {
          const o = y > 17 ? 1 : 0,
            i = y > 14 ? 1 : 0;
          row(p, a, y, 2 - o, 7 - i);
          row(p, a, y, 10 + i, 15 + o);
        }
        if (c.id === 'jeans') {
          for (const x of [1, 11]) {
            p.rect(x, 23, 6, 3, a[4]);
            p.rect(x, 23, 6, 1, a[1]);
          }
          for (const [x, y] of [[4, 5], [5, 6], [5, 7], [13, 5], [12, 6], [12, 7]]) p.set(x, y, '#e6b954');
        } else if (c.id === 'work') {
          for (const x of [2, 11]) {
            p.rect(x, 14, 4, 5, a[1]);
            p.rect(x, 15, 4, 4, a[3]);
            p.rect(x, 15, 4, 1, a[4]);
          }
        } else
          for (let y = 4; y < 26; y++)
            for (let x = 1; x < 17; x++) if (x % 2 && p.on(x, y)) p.rect(x, y, 1, 1, a[0], 0.35);
      }),
    shorts: c =>
      piece(19, 18, p => {
        waist(p, c.a);
        for (let y = 10; y < 17; y++) {
          const o = y > 12 ? 1 : 0;
          row(p, c.a, y, 2 - o, 8);
          row(p, c.a, y, 10, 16 + o);
        }
        p.rect(1, 16, 8, 1, c.a[1]);
        p.rect(10, 16, 8, 1, c.a[1]);
        p.rect(7, 3, 1, 4, CREAM);
        p.rect(10, 3, 1, 3, CREAM);
      }),
    skirt: c =>
      piece(26, 21, p => {
        const a = c.a;
        for (let y = 1; y < 20; y++) {
          const o = y < 4 ? 0 : Math.round((y - 3) * 0.44);
          row(p, a, y, 8 - o, 17 + o, y < 4 ? 1 : 0);
          if (y > 6)
            for (let n = -2; n < 3; n++) {
              const x = Math.round(12.5 + n * (2.2 + (y - 3) * 0.2));
              p.set(x, y, a[1]);
              p.set(x - 1, y, a[3]);
            }
        }
        p.rect(8, 3, 10, 1, a[1]);
        p.rect(7, 6, 1, 4, a[0]);
        p.rect(18, 6, 1, 4, a[0]);
        for (let x = 1; x < 25; x++) if (p.on(x, 18)) p.set(x, 18, a[x % 2 ? 1 : 2]);
      }),
    wellies: c =>
      pair(
        piece(16, 18, p => {
          const a = c.a;
          for (let y = 1; y < 12; y++) row(p, a, y, 2, 8);
          for (let y = 12; y < 16; y++) row(p, a, y, 2, y < 13 ? 11 : 13);
          p.rect(2, 1, 7, 2, a[4]);
          p.rect(2, 4, 7, 1, a[1]);
          p.rect(9, 13, 3, 1, a[4]);
          p.rect(2, 15, 12, 1, a[0]);
          p.rect(1, 16, 13, 1, a[0]);
          p.rect(7, 3, 2, 3, '#dfe3ee');
          if (c.shine) {
            p.rect(4, 6, 1, 5, '#ffffff');
            p.set(5, 5, '#ffffff');
            p.rect(11, 14, 2, 1, '#ffffff');
          }
        }),
        9,
        2
      ),
    trainers: c =>
      pair(
        piece(17, 12, p => {
          const a = c.a,
            sole = c.c === 'white' ? '#b8bfd2' : '#ffffff';
          row(p, a, 1, 2, 5, 1);
          row(p, a, 2, 2, 6);
          row(p, a, 3, 2, 8);
          row(p, a, 4, 1, 10);
          row(p, a, 5, 1, 13);
          row(p, a, 6, 1, 14);
          row(p, a, 7, 1, 15);
          for (const [x, y] of [[7, 3], [8, 4], [10, 5], [8, 2]]) p.set(x, y, sole);
          for (const x of [4, 7]) {
            p.rect(x, 6, 2, 1, sole);
            p.rect(x - 1, 7, 2, 1, sole);
          }
          p.rect(1, 8, 15, 2, sole);
          p.rect(1, 10, 14, 1, c.c === 'white' ? '#8f96b0' : '#b8bfd2');
        }),
        8,
        3
      ),
    boots: c =>
      pair(
        piece(17, 17, p => {
          const a = c.a;
          for (let y = 1; y < 9; y++) row(p, a, y, 2, 8);
          row(p, a, 9, 2, 10);
          row(p, a, 10, 2, 12);
          row(p, a, 11, 2, 14);
          row(p, a, 12, 2, 14);
          p.rect(2, 1, 7, 2, a[0]);
          p.rect(3, 1, 3, 1, a[4]);
          for (const [x, y] of [[8, 3], [8, 5], [8, 7], [10, 9]]) p.rect(x - 1, y, 2, 1, '#ee4630');
          p.rect(12, 11, 3, 2, a[1]);
          p.rect(1, 13, 14, 2, '#373342');
          for (let x = 1; x < 15; x += 3) p.rect(x, 15, 2, 1, '#373342');
          p.rect(2, 13, 11, 1, '#55576d');
        }),
        9,
        2
      ),
    /* a rabbit on each foot */
    slips: c =>
      pair(
        piece(14, 15, p => {
          const a = c.a;
          for (const [x, i] of [[3, 3], [8, 2]]) {
            p.rect(x, 1, 3, 6, a[i]);
            p.rect(x + 1, 2, 1, 4, '#f3a6c4');
          }
          for (let y = 6; y < 14; y++) {
            const o = [1, 0, 0, 0, 0, 0, 0, 1][y - 6];
            row(p, a, y, 1 + o, 12 - o);
          }
          p.rect(3, 8, 2, 2, '#23202b');
          p.rect(9, 8, 2, 2, '#23202b');
          p.set(3, 8, '#ffffff');
          p.set(9, 8, '#ffffff');
          p.rect(6, 10, 2, 1, '#ee7f9e');
          p.rect(2, 11, 2, 1, '#f3a6c4');
          p.rect(10, 11, 2, 1, '#f3a6c4');
          p.rect(5, 12, 4, 1, a[4]);
        }),
        13,
        1
      ),
    flat: c =>
      piece(25, 14, p => {
        const a = c.a;
        [[9, 16], [6, 19], [4, 21], [3, 22], [3, 23], [3, 23], [4, 23], [5, 23], [8, 22]].forEach(([x0, x1], i) => row(p, a, i + 1, x0, x1));
        /* the peak */
        row(p, a, 8, 1, 13, 1);
        row(p, a, 9, 1, 14, 0);
        row(p, a, 10, 2, 13, -1);
        row(p, a, 11, 4, 11, -1);
        for (let y = 2; y < 11; y++) for (let x = 2; x < 24; x++) if (p.on(x, y) && (x + (y % 4 < 2 ? y : -y) + 40) % 4 === 0) p.rect(x, y, 1, 1, a[0], 0.3);
        p.rect(11, 1, 3, 1, a[4]);
        for (const [x, y] of [[9, 3], [7, 4], [6, 5], [16, 3], [18, 4], [19, 5]]) p.set(x, y, a[1]);
      }),
    woolly: c =>
      piece(22, 21, p => {
        const a = c.a;
        for (let y = 6; y < 15; y++) {
          const o = Math.round(8.6 * Math.sqrt(Math.max(0, 1 - ((15 - y) / 9.6) ** 2)));
          row(p, a, y, 11 - o, 10 + o);
          for (let n = -2; n < 3; n++) p.set(Math.round(10.5 + (n * o) / 2.6), y, a[1]);
        }
        for (let x = 1; x < 21; x++) p.rect(x, 14, 1, 5, a[x % 3 === 0 ? 1 : x < 6 ? 4 : 3]);
        p.rect(1, 14, 20, 1, a[1]);
        p.oval(10.5, 4, 3.7, 3.2, '#d9c9a4');
        p.oval(10, 3.5, 3, 2.5, CREAM);
        for (const [x, y] of [[8, 5], [12, 3], [10, 6], [13, 5]]) p.set(x, y, '#c8b48a');
      }),
    sun: c =>
      piece(28, 15, p => {
        const a = c.a;
        p.oval(13.5, 10, 12.6, 3.3, a[1]);
        p.oval(13.5, 9.4, 12.6, 3.2, a[2]);
        p.oval(12, 9, 9, 2, a[3]);
        for (let y = 1; y < 10; y++) row(p, a, y, y < 2 ? 9 : y < 3 ? 8 : 7, y < 2 ? 18 : y < 3 ? 19 : 20, 0);
        for (let y = 1; y < 14; y++) for (let x = 1; x < 27; x++) if (p.on(x, y) && (x + y * 2) % 4 === 0) p.rect(x, y, 1, 1, a[0], 0.35);
        p.rect(7, 7, 14, 3, '#ee4630');
        p.rect(7, 7, 14, 1, '#ff8a70');
        p.rect(7, 9, 14, 1, '#b3271c');
      }),
    'head:scarf': c =>
      piece(24, 18, p => {
        const a = c.a;
        /* the ends stick up like ears. Nobody planned that */
        p.oval(8, 5, 2.4, 4.4, a[3]);
        p.oval(8.6, 6, 1.2, 3, a[1]);
        p.oval(15, 5, 2.4, 4.4, a[2]);
        p.oval(14.6, 6, 1.2, 3, a[1]);
        for (let y = 9; y < 16; y++) {
          const o = [0, 2, 1, 1, 0, 1, 2][y - 9];
          row(p, a, y, 1 + (o > 1 ? 1 : 0) + (y === 9 ? 3 : 0), 22 - (o > 1 ? 1 : 0) - (y === 9 ? 3 : 0));
        }
        for (const [x, y] of [[4, 11], [8, 14], [16, 14], [19, 11], [21, 13], [2, 13], [6, 13], [17, 12]]) p.rect(x, y, 1, 1, CREAM);
        p.rect(9, 8, 6, 5, a[1]);
        p.rect(10, 8, 4, 4, a[3]);
        p.rect(10, 8, 4, 1, a[4]);
      }),
    bucket: c =>
      piece(24, 16, p => {
        const a = c.a;
        for (let y = 1; y < 8; y++) row(p, a, y, y < 2 ? 8 : 7, y < 2 ? 15 : 16);
        for (let y = 8; y < 14; y++) row(p, a, y, 13 - y, 10 + y, 1);
        p.rect(7, 7, 10, 1, a[0]);
        for (const y of [9, 11]) for (let x = 14 - y; x < 10 + y; x += 2) p.set(x, y, a[1]);
        p.rect(3, 13, 1, 1, a[2]);
        p.rect(9, 1, 5, 1, a[4]);
      }),
    'neck:scarf': c =>
      piece(16, 28, p => {
        const at = (y, x0, x1) => row(p, (y >> 2) % 2 ? c.b : c.a, y, x0, x1);
        for (let y = 1; y < 4; y++) at(y, 6 - y, 9 + y);
        for (let y = 4; y < 24; y++) at(y, 2, 7);
        for (let y = 4; y < 19; y++) at(y, 9, 14);
        for (let x = 2; x < 8; x += 2) p.rect(x, 24, 1, 3, c.a[3]);
        for (let x = 9; x < 15; x += 2) p.rect(x, 19, 1, 3, c.a[3]);
      }),
    bow: c =>
      piece(23, 14, p => {
        const a = c.a;
        for (let i = 0; i < 9; i++) {
          const n = Math.round(5.4 - i * 0.42);
          for (const x of [1 + i, 21 - i]) {
            p.rect(x, 6 - n + 1, 1, n * 2, a[2]);
            p.set(x, 7 - n, a[4]);
            p.set(x, 6 + n, a[1]);
          }
        }
        p.rect(5, 6, 5, 1, a[1]);
        p.rect(13, 6, 5, 1, a[1]);
        p.rect(7, 8, 3, 1, a[1]);
        p.rect(13, 8, 3, 1, a[1]);
        p.rect(9, 4, 5, 6, a[1]);
        p.rect(10, 4, 3, 5, a[3]);
        p.rect(10, 4, 3, 1, a[4]);
      }),
    tie: c =>
      piece(12, 28, p => {
        const a = c.a;
        row(p, a, 1, 2, 9, 1);
        row(p, a, 2, 2, 9);
        row(p, a, 3, 3, 8);
        row(p, a, 4, 4, 7, -1);
        for (let y = 5; y < 23; y++) {
          const o = Math.min(3, ((y - 4) / 5) | 0);
          row(p, a, y, 4 - o, 7 + o);
        }
        for (let y = 23; y < 27; y++) row(p, a, y, y - 21, 32 - y);
        for (let y = 6; y < 27; y++) for (let x = 1; x < 11; x++) if (p.on(x, y) && (x + y) % 7 < 2) p.set(x, y, a[4]);
      }),
    /* laid out flat: the strap, the case, and hands that stopped a long time ago */
    watch: c =>
      piece(19, 36, p => {
        const a = c.a;
        /* links, and the middle ones are a step out from the rest */
        for (let y = 1; y < 35; y++) {
          if (y > 10 && y < 25) continue;
          const o = y < 4 || y > 31 ? 1 : 0;
          for (let x = 5 + o; x < 14 - o; x++) {
            const mid = x > 6 && x < 12;
            p.set(x, y, a[(y + (mid ? 2 : 0)) % 4 === 0 ? (mid ? 1 : 0) : mid ? (x === 7 ? 4 : x < 10 ? 3 : 2) : x < 7 ? 3 : 1]);
          }
        }
        p.rect(16, 16, 2, 4, a[3]);
        p.rect(16, 19, 2, 1, a[1]);
        p.oval(9.5, 18, 8, 8.4, a[1]);
        p.oval(9.2, 17.6, 7.5, 7.9, a[2]);
        p.oval(8.8, 17.1, 6.8, 7.2, a[3]);
        p.oval(9.5, 18, 6.1, 6.5, a[1]);
        p.oval(9.5, 18, 5.4, 5.8, '#ecdcb8');
        p.oval(9.2, 17.6, 4.9, 5.3, '#fffaf0');
        for (const [x, y] of [[9, 13], [13, 18], [9, 22], [5, 18]]) p.set(x, y, a[1]);
        /* ten to three */
        for (const [x, y] of [[9, 18], [10, 18], [11, 18], [12, 17], [8, 17], [7, 17], [6, 16], [5, 15]]) p.set(x, y, INK);
        for (const [x, y] of [[9, 19], [9, 20]]) p.set(x, y, '#d9402e');
        for (const [x, y] of [[3, 14], [4, 13], [5, 12], [3, 15]]) p.set(x, y, a[4]);
        p.set(4, 14, '#ffffff');
      }),
    /* hung up by the middle, the way you'd leave one on a hook */
    hankie: c =>
      piece(18, 18, p => {
        const a = c.a;
        for (let y = 1; y < 16; y++) {
          const o = Math.min(7, 1 + Math.round(y * 0.55));
          for (let x = 8 - o; x <= 9 + o; x++) {
            const hem = 15 - Math.abs(((x + 2) % 8) - 4);
            if (y <= hem) p.set(x, y, a[(x + 2) % 8 === 0 ? 1 : (x + 2) % 8 < 3 ? 3 : (x + 2) % 8 > 6 ? 1 : 2]);
            if (y === hem) p.set(x, y, CREAM);
          }
        }
        for (const [x, y] of [[8, 4], [6, 7], [11, 7], [4, 10], [9, 10], [13, 10], [7, 12], [2, 13]]) if (p.on(x, y)) p.set(x, y, CREAM);
      })
  };
  /* back: seen from behind. shape: only the shape of it, for something you haven't got yet */
  const BARE = ['#010101', '#010102', '#010103', '#010104', '#010105'];
  LL.wearPic = (k, back, shape) => {
    const c = LL.cut(k),
      at = D.WEAR && D.WEAR[c.id] ? D.WEAR[c.id].at : 'top',
      by = !back && (at === 'top' ? HANG.top : HANG[at + ':' + c.kind] || HANG[c.kind]),
      q = by ? by(c) : LL.walker({ ...LL.me({ on: { [at]: k } }), skin: BARE, only: at }, back ? 'u' : 'd', 0);
    let x0 = q.w,
      y0 = q.h,
      x1 = 0,
      y1 = 0;
    for (let y = 0; y < q.h; y++)
      for (let x = 0; x < q.w; x++)
        if (q.on(x, y)) {
          x0 = Math.min(x0, x);
          x1 = Math.max(x1, x);
          y0 = Math.min(y0, y);
          y1 = Math.max(y1, y);
        }
    const p = new Px(Math.max(1, x1 - x0 + 1), Math.max(1, y1 - y0 + 1));
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) {
        const i = ((y + y0) * q.w + x + x0) * 4,
          j = (y * p.w + x) * 4;
        for (let n = 0; n < 4; n++) p.d[j + n] = q.d[i + n];
        if (shape && p.d[j + 3]) {
          [p.d[j], p.d[j + 1], p.d[j + 2]] = [90, 74, 88];
          p.d[j + 3] = 255;
        }
      }
    return p;
  };
  LL.meKey = look => JSON.stringify(look || 0);

  /* ---------- small things drawn on a front or a back. x, y is the middle of the chest. s: 1 in the yard, 3 close up ---------- */
  const BIT = (LL.BIT = {
    logo: (p, x, y, s) => {
      if (s > 1) return;
      p.rect(x + 1, y - 3, 3, 1, '#ee4630');
      p.rect(x + 1, y - 2, 3, 1, '#ffd400');
    },
    bunny: (p, x, y, s) => {
      const c = '#fff6df',
        q = (a, b, w, h, k = c) => p.rect(Math.round(x + a * s), Math.round(y + b * s), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)), k);
      q(-2, -5, 1, 4);
      q(1, -4, 1, 3);
      q(-3, -1, 6, 3);
      q(-2, 2, 4, 1);
      q(-2, 0, 1, 1, '#2a1c28');
      q(1, 0, 1, 1, '#2a1c28');
    }
  });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
if (typeof module !== 'undefined') module.exports = globalThis.LL;
