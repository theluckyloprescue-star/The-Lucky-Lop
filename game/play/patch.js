/* The Lucky Lop: the vegetable patch, in the yard and close up. You dig it over, choose a packet, sow it and water it, and three nights later you pick it.
   Nothing here can go wrong, and tapping does as well as dragging. What it all does is in js/patch.js, the pictures are in patchart.js, and the words
   are in words/patch.js and words/screens/patch.js */
(LL => {
  const { Px, INK, rnd } = LL,
    M = LL.Main,
    W = LL.World,
    C = LL.Close,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    T = LL.patchArt,
    F = LL.FieldArt,
    { round, floor, ceil, min, max, sin, cos, abs, hypot, PI, random } = Math,
    S = globalThis.Sim,
    D = globalThis.LD,
    WORDS = globalThis.WORDS,
    G = () => M.g,
    SE = () => D.SEASONS[S.season(G().day)],
    gbp = v => LL.money(v);

  /* ---------- in the yard ----------
     AT: its top left corner. It's just along from the raised beds, and there's never anything else there */
  const AT = [746, 357],
    PW = 86,
    PH = 39,
    MID = AT[0] + PW / 2,
    LOW = AT[1] + PH;
  /* four sticks, some string, and a tin */
  const pegs = () =>
    W.spr('ptpegs', () => {
      const p = new Px(PW + 12, PH + 22),
        s = T.px.stick(0.8),
        x = 5,
        y = 13;
      T.string(p, x, y - 4, x + PW, y - 4, 1.6);
      p.blit(s, x - 2, y - s.h + 4);
      p.blit(s, x + PW - 2, y - s.h + 4);
      T.string(p, x, y - 4, x, y + PH - 4, 0);
      T.string(p, x + PW, y - 4, x + PW, y + PH - 4, 0);
      T.string(p, x, y + PH - 4, x + PW, y + PH - 4, 2.2);
      p.blit(s, x - 2, y + PH - s.h + 4);
      p.blit(s, x + PW - 2, y + PH - s.h + 4);
      return p;
    });
  const ground = (wet, se) =>
    W.spr(['ptground', wet, se].join(), () => {
      const r = T.px.rim(PW, PH, 0.62, se);
      return r.blit(T.px.earth(PW, PH, { rows: 3, wet, se }), (r.w - PW) >> 1, (r.h - PH) >> 1);
    });
  /* everything that's growing, three rows of six, with the packet on a stick at the end */
  const growing = (k, n, wet, se) =>
    W.spr(['ptrows', k, n, wet, se].join(), () => {
      const p = new Px(PW + 20, PH + 18);
      for (let r = 0; r < 3; r++)
        for (let i = 0; i < 6; i++) {
          const c = T.px.plant(k, n, 0.62, i + r * 2, r, se, wet);
          p.blit(c, round(10 + 7 + i * 14.4 - c.w / 2 + (rnd(i, r, 99) - 0.5) * 2), 18 + r * 13 + 12 - c.h + 3);
        }
      const m = T.px.marker(k, 0.9);
      p.blit(m, 1, p.h - m.h - 1);
      return p;
    });
  LL.myPatch = (g, put, spr, sc) => {
    const G1 = g.patch;
    if (!G1 || !(G1.tin || G1.l.length)) return;
    const se = D.SEASONS[S.season(g.day)],
      p = G1.l[0],
      wet = p && S.patchWet(g, p) ? 1 : 0;
    if (p) {
      const c = ground(wet, se);
      put(c, MID, LOW + ((c.height - PH) >> 1) - 2, 1.4);
      if (p.k) put(growing(p.k, min(3, p.n), wet, se), MID, LOW - 2, LOW - 1);
    } else put(pegs(), MID, LOW + 3, LOW - 1);
    if (G1.tin) put(T.tin(0.6), AT[0] + PW + 13, AT[1] + 10, AT[1] + 10, 8, 14);
    sc.solids.push([AT[0] - 2, AT[1] + 2, PW + 4, PH - 1]);
  };

  /* the bubble over it, when there's something you'd want to know about */
  const Patch = (LL.Patch = {});
  Patch.mark = g => {
    const j = S.patchJob(g);
    return j === 'pick'
      ? ['greens', MID, AT[1] - 8]
      : j === 'dig' && !Object.keys(g.patch.got).length
        ? ['spade', MID, AT[1] + 12]
        : null;
  };

  /* one press does the lot */
  const water = () => {
    const g = G(),
      p = g.patch.l[0];
    if (!S.patchWater(g)) return;
    M.prop('can', 0.9);
    W.player.act = 'tend';
    W.player.actT = 0.9;
    A.play('pour');
    for (let i = 0; i < 5; i++)
      setTimeout(
        () =>
          M.g === g &&
          W.scene.id === 'yard' &&
          W.sparks(AT[0] + 10 + i * 17, AT[1] + 18, 5, ['#8fd6f5', '#d5eef7', '#ffffff']),
        i * 130
      );
    W.say(MID, AT[1] - 10, WORDS.patch.nights[S.PATCH.nights - p.n], '#d5eef7');
    W.refresh();
    M.save();
  };
  const little = P.littleSpots;
  P.littleSpots = (g, add) => {
    little(g, add);
    if (!S.patchOpen(g)) return;
    const j = S.patchJob(g),
      p = g.patch.l[0],
      me = W.player;
    add({
      id: 'patch',
      /* whichever side of it's nearest, so you aren't standing in front of what you've grown */
      at: [max(AT[0] - 13, min(AT[0] + PW + 13, me.x)), max(AT[1] - 7, min(LOW + 9, me.y))],
      r: 22,
      soft: j ? 0 : 1,
      label:
        j === 'pick'
          ? WORDS.patch.pickThe(D.CROPS[p.k].the)
          : j
            ? WORDS.patch.todo[j]
            : WORDS.patch.nights[S.PATCH.nights - p.n],
      icon: j === 'pick' ? ICON[p.k] : { dig: 'spade', sow: 'ptseeds', water: 'tl_can' }[j] || 'eye',
      do: () => (j === 'water' ? water() : Patch.open(j || 'look'))
    });
  };
  const ICON = { carrot: 'ptcarrot', green: 'ptgreens', herb: 'ptherbs' };
  LL.P.ptseeds = () => T.px.marker('carrot', 1.7, 1);

  /* ---------- close up ----------
     Everything's drawn at twice the size on a phone, because there's less of it to look at */
  const COLS = 5,
    ROWS = 3,
    ALL = COLS * ROWS,
    /* how many goes along a row with a packet, or the can */
    GOES = 10,
    CLODS = 6;
  const lay = (w, h) => {
    const z = h > 320 ? 2 : 1,
      a = w / z,
      b = h / z,
      small = b < 200 ? 1 : 0,
      t = small ? 33 : 42,
      r = small ? 28 : 37,
      pw = t * COLS,
      ph = r * ROWS,
      X = round(a - pw - (small ? 26 : 36)),
      Y = round(b - ph - (small ? 27 : 42));
    return {
      z,
      w: ceil(a),
      h: ceil(b),
      small,
      t,
      r,
      s: small ? 1.36 : 1.8,
      pw,
      ph,
      X,
      Y,
      at: i => [X + (i % COLS) * t + t / 2, Y + floor(i / COLS) * r + r * 0.74],
      /* the middle of each bit you dig, and how big it is */
      clod: i => [X + ((i % 3) + 0.5) * (pw / 3), Y + (floor(i / 3) + 0.5) * (ph / 2)],
      /* where the basket goes, and the tin */
      trug: [X - (small ? 46 : 60), round(b) - (small ? 6 : 14)],
      tin: [X - (small ? 32 : 44), Y + round(ph * 0.42)],
      can: [X - (small ? 34 : 46), Y + round(ph * 0.94)]
    };
  };
  const HEDGE = {
    spring: ['#22503f', '#33714a', '#4b9150', '#74b155', '#a5cf68'],
    summer: ['#1f4a3c', '#2f6a47', '#46894d', '#6da853', '#9cc865'],
    autumn: LL.SEASON.autumn.leaf,
    winter: LL.SEASON.winter.leaf
  };
  /* the yard round it: a hedge along the back, a bit of path, and whatever's come up in the grass */
  const behind = (L, se) =>
    W.spr(['ptback', L.w, L.h, se].join(), () => {
      const p = new Px(L.w, L.h),
        H = max(16, L.Y - (L.small ? 34 : 50));
      LL.grass(p, se, 0, 0, L.w, L.h);
      F.paths(
        p,
        [
          [
            [
              [-20, round(L.h * 0.5)],
              [round(L.X * 0.5), round(L.h * 0.68)],
              [L.X - 16, L.h - 5],
              [L.w * 0.72, L.h + 14]
            ],
            L.small ? 10 : 14
          ]
        ],
        se
      );
      /* the hedge, a clump at a time */
      p.rect(0, H - 2, L.w, 5, '#1b1d2b', 0.2);
      for (let r = 0; r < 3; r++)
        for (let i = -1; i < L.w / 13 + 1; i++) {
          const X = i * 13 + (r % 2) * 7 + (rnd(i, r, 21) - 0.5) * 6,
            Y = H - 7 - (2 - r) * 9 + (rnd(i, r, 22) - 0.5) * 5,
            q = new Px(34, 30);
          q.soft(
            [
              [17, 15, 9 + rnd(i, r, 23) * 3, 8],
              [11, 19, 6, 5],
              [23, 18, 6, 5.4]
            ],
            HEDGE[se],
            { depth: 6, fur: 2.6, seed: i * 3 + r, bias: r * 0.05 - 0.06 }
          );
          p.blit(q.outline(HEDGE[se][0]), round(X - 17), round(Y - 15));
          if ((se === 'spring' || se === 'summer') && rnd(i, r, 24) > 0.45) {
            const a = round(X + (rnd(i, r, 25) - 0.5) * 14),
              b = round(Y + (rnd(i, r, 26) - 0.5) * 8),
              c = se === 'spring' ? ['#ff8fb0', '#ffdbe0'] : ['#ffffff', '#ffe25e'];
            p.rect(a - 1, b, 3, 1, c[0]);
            p.rect(a, b - 1, 1, 3, c[0]);
            p.set(a, b, c[1]);
          }
        }
      for (let i = 0; i < L.w / 11; i++) {
        const x = rnd(i, 1, 27) * L.w,
          y = H + 4 + rnd(i, 2, 27) * (L.h - H - 10);
        if (x > L.X - 24 && x < L.X + L.pw + 12 && y > L.Y - 20 && y < L.Y + L.ph + 8) continue;
        p.blit(i % 3 ? LL.tuft(se, i % 7) : LL.flowers(se, i % 5), round(x), round(y - 8));
      }
      return p;
    });

  Patch.open = async first => {
    const g = G(),
      run = M.run,
      se = SE(),
      seed = S.hash(g.seed, g.day, 77),
      grid = () => Array.from({ length: ROWS }, () => Array(GOES).fill(0)),
      st = {
        k: first,
        t: 0,
        /* digging: which bits are done, the one the spade's in, and what's waiting */
        dug: g.patch.l.length ? Array(CLODS).fill(9) : Array(CLODS).fill(0),
        it: null,
        next: [],
        rake: g.patch.l.length ? 2 : 0,
        worm: 0,
        wormAt: floor(seed * CLODS),
        /* sowing and watering: every go along every row, and where your hand is */
        crop: '',
        sown: grid(),
        wet: grid(),
        auto: null,
        hand: null,
        last: null,
        end: 0,
        /* picking */
        left: Array(ALL).fill(1),
        fly: [],
        n: 0,
        got: null,
        bits: [],
        birdT: -1
      };
    let me, L;
    const patch = () => g.patch.l[0],
      redraw = () => C.on === me && C.ui(me.ui()),
      go = k => {
        st.k = k;
        st.t = 0;
        st.end = 0;
        st.auto = st.hand = st.last = null;
        redraw();
      },
      shut = () => C.close(() => W.refresh()),
      earth = (x, y, n, up = 1) => {
        for (let i = 0; i < n; i++)
          st.bits.push({
            x: x + (random() - 0.5) * L.t * 0.9,
            y: y + (random() - 0.5) * 8,
            a: (random() - 0.5) * 90,
            b: -(40 + random() * 70) * up,
            l: 0.45 + random() * 0.3,
            s: 1 + floor(random() * 2.4),
            c: T.DRY[1 + floor(random() * 4)]
          });
      },
      drops = (x, y, n) => {
        for (let i = 0; i < n; i++)
          st.bits.push({
            x: x + (random() - 0.5) * 8,
            y: y + random() * 4,
            a: -12 + random() * 10,
            b: 30 + random() * 40,
            l: 0.24 + random() * 0.14,
            s: 1,
            tall: 2,
            c: i % 3 ? '#8fd6f5' : '#e4f7ff'
          });
      },
      tw = (x, y, n = 6) => {
        for (let i = 0; i < n; i++)
          st.bits.push({
            x: x + (random() - 0.5) * 22,
            y: y + (random() - 0.5) * 16,
            a: 0,
            b: -14,
            l: 0.5 + random() * 0.4,
            s: 1,
            star: 1,
            c: i % 2 ? '#fff2a0' : '#ffffff'
          });
      };

    /* ---------- digging ---------- */
    const dig = i => {
        if (st.k !== 'dig' || st.rake || st.dug[i] || (st.it && st.it.i === i) || st.next.includes(i)) return;
        if (st.it) st.next.push(i);
        else {
          st.it = { i, t: 0 };
          /* once you've started, there's nothing to put off */
          if (!st.dug.some(Boolean)) redraw();
        }
      },
      turned = i => {
        const [x, y] = L.clod(i),
          n = st.dug.filter(Boolean).length + 1;
        st.dug[i] = 0.01;
        A.play('drop', 0.7);
        earth(x, y, 14, 1.15);
        if (i === st.wormAt) {
          st.worm = 0.01;
          redraw();
        } else if (n === 3 || st.worm > 2) redraw();
        if (n === 2) st.birdT = 0;
      },
      raked = () => {
        st.rake = 2;
        S.patchDig(g);
        M.save();
        A.play('good');
        for (let i = 0; i < 5; i++) tw(L.X + ((i + 0.5) * L.pw) / 5, L.Y + L.ph / 2);
        redraw();
        st.end = 0.01;
      };

    /* ---------- along the rows ---------- */
    const on = () => (st.k === 'sow' ? st.sown : st.wet),
      full = r => on()[r].every(Boolean),
      /* everything between where your hand was and where it's got to */
      along = (x, y) => {
        const r = floor((y - L.Y) / L.r),
          c = floor(((x - L.X) / L.pw) * GOES),
          q = st.last;
        st.hand = { x, y, r };
        if (r < 0 || r >= ROWS || c < -1 || c > GOES) return (st.last = null);
        const from = q && q.r === r ? q.c : c;
        for (let i = min(from, c); i <= max(from, c); i++) put(r, i);
        st.last = { r, c };
      },
      put = (r, c) => {
        if (c < 0 || c >= GOES || on()[r][c] || st.end) return;
        on()[r][c] = 1;
        const x = L.X + ((c + 0.5) * L.pw) / GOES,
          y = L.Y + r * L.r + L.r * 0.62;
        if (st.k === 'sow') {
          A.play('seed');
          st.bits.push(
            { x, y: y - 16, a: 0, b: 60, l: 0.24, s: 1, c: '#f3e2b4' },
            { x: x + 3, y: y - 20, a: 0, b: 70, l: 0.26, s: 1, c: '#d8b878' }
          );
        } else {
          if (c % 3 === 0) A.play('pour', 0.7);
          drops(x, y - 14, 5);
        }
        if (full(r)) done(r);
      },
      done = r => {
        A.play('pop', 1, r * 2);
        if (on().every(l => l.every(Boolean))) {
          st.end = 0.01;
          st.hand = st.auto = null;
        }
      },
      /* a tap does the whole row, and so does letting go when it's nearly finished */
      row = r => {
        if (!(r >= 0 && r < ROWS) || full(r) || st.end) return;
        st.auto = { r, c: 0 };
      };

    /* ---------- picking ---------- */
    const pull = i => {
        if (st.k !== 'pick' || !st.left[i]) return;
        st.left[i] = 0;
        const [x, y] = L.at(i);
        A.play('pop', 1, st.n);
        UI.buzz && UI.buzz();
        earth(x, y, 6, 0.8);
        st.fly.push({ i, t: 0, x, y });
        st.n++;
      },
      home = () => {
        st.got = S.patchPick(g);
        M.save();
        go('got');
        A.play(st.got.first ? 'trophy' : 'good');
      };

    /* ---------- what's said, and the buttons ---------- */
    const say = (t, more = '') => `<div class="c-tl"><p class="say1">${t}</p>${more}</div>`,
      bl = l => `<div class="c-bl ptbtn">${l.filter(Boolean).join('')}</div>`;
    const packs = () => {
      const k = st.crop,
        X = D.CROPS[k],
        c = S.seedCost(g, k),
        no = S.sowNo(g, k);
      return (
        `<div class="c-tl ptpack"><div class="ptrow"><p class="say1">${WORDS.patch.whatsGoingIn}</p><p class="say1 soft-t">${c ? WORDS.patch.aPacket(gbp(c)) : WORDS.patch.inTheTin}</p></div><div class="ptrow">${S.CROPS.map(q => `<button class="sw ptk ${q === k ? 'on' : ''}" data-c="pack" data-v="${q}" aria-label="${D.CROPS[q].n}"></button>`).join('')}</div>` +
        `<div class="say1 ptinfo"><p class="ptpen">${X.back}</p><p${no ? ' class="bad-t"' : ''}>${no || `${WORDS.patch.youllGet}: ${X.gets.map(t => t[0].toLowerCase() + t.slice(1)).join(', ')}.`}</p></div></div>` +
        bl([
          C.btn('out', WORDS.patch.notNow, 'soft'),
          `<button class="main" data-c="sow"${no ? ' disabled' : ''}>${WORDS.patch.sowThem}</button>`
        ])
      );
    };
    const gotIt = () => {
      const o = st.got,
        X = D.CROPS[o.k],
        r = o.loves[0],
        li = (pic, t) => `<div class="line2 tight">${UI.pic(pic, 0.8)}<span class="grow">${t}</span></div>`,
        say2 = D.CROPLOVE[g.day % D.CROPLOVE.length];
      return (
        `<div class="c-tl ptgot"><div class="say1"><h3>${WORDS.patch.areIn(X.the)}</h3><p>${X.pick[(g.patch.got[o.k] - 1) % X.pick.length]}</p>` +
        li('basket', WORDS.patch.inTheShed(o.greens)) +
        (o.k === 'carrot' ? li('ptcarrot', o.cakes ? WORDS.patch.cakes(o.cakes) : WORDS.patch.noMoreCakes) : '') +
        (o.made
          ? o.made === 'bag'
            ? li('ptgreens', WORDS.patch.bags(o.n))
            : li('ptherbs', WORDS.patch.pots(o.n))
          : '') +
        (o.full
          ? `<p class="soft-t">${WORDS.patch.boxIsFull}</p>`
          : o.over
            ? `<p class="soft-t">${WORDS.patch.shedIsFull}</p>`
            : '') +
        (r
          ? `<div class="line2 tight">${UI.bunny(r, 'front', 1, 0.8)}<span class="grow good-t">${say2
              .replace(/\{n\}/g, UI.esc(r.name))
              .replace(/\{s\}/g, r.sex === 'girl' ? 'she' : 'he')
              .replace(/\{p\}/g, r.sex === 'girl' ? 'her' : 'his')}</span></div>`
          : '') +
        /* what it says about rabbits, unless there's something else you need to know */
        (o.full || o.over || (r && UI.short) ? '' : `<p class="soft-t pteat">${X.eat}</p>`) +
        '</div></div>' +
        bl([C.btn('out', WORDS.patch.thatllDo, 'soft'), C.btn('more', WORDS.patch.sowMore, 'main')])
      );
    };
    const look = () => {
      const p = patch(),
        X = D.CROPS[p.k],
        dry = S.patchDry(g, p),
        n = S.PATCH.nights - p.n;
      return (
        say(
          p.n ? X.up[p.n - 1] : WORDS.patch.nothingYet,
          `<p class="say1 soft-t">${dry ? WORDS.patch.aDrink : S.weather(g).k === 'frost' ? WORDS.patch.frosty : WORDS.patch.nights[n] + '.'}</p>`
        ) +
        bl([
          C.btn('out', WORDS.patch.thatllDo, dry ? 'soft' : 'main'),
          dry ? C.btn('water', WORDS.patch.waterThem, 'main') : ''
        ])
      );
    };
    const UIS = {
      dig: () => {
        const n = st.dug.filter(Boolean).length;
        return (
          say(
            st.rake > 1
              ? WORDS.patch.threeRows
              : st.worm && st.worm < 2
                ? WORDS.patch.aWorm
                : n > 2
                  ? n < CLODS
                    ? WORDS.patch.halfway
                    : WORDS.patch.theRake
                  : WORDS.patch.markedOut
          ) + (n || st.it ? '' : bl([C.btn('out', WORDS.patch.notNow, 'soft')]))
        );
      },
      sow: () => say(WORDS.patch.alongTheRow),
      water: () => say(WORDS.patch.nowADrink),
      done: () =>
        say(WORDS.patch.theyreIn, st.rain ? `<p class="say1 soft-t">${WORDS.patch.itsRaining}</p>` : '') +
        bl([C.btn('out', WORDS.patch.thatllDo, 'main')]),
      look,
      pack: packs,
      pick: () => say(WORDS.patch.theyreReady) + (st.n < ALL ? bl([C.btn('lot', WORDS.patch.pickTheLot, 'main')]) : ''),
      got: gotIt
    };

    /* ---------- drawing it ---------- */
    const plants = (x, t, r) => {
      const p = patch(),
        k = st.k;
      if (!p || !p.k || k === 'got' || k === 'pack') return;
      const n = min(3, p.n),
        wet = S.patchWet(g, p) || k === 'done' ? 1 : 0;
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        if (!st.left[i]) continue;
        const [X, Y] = L.at(i),
          im = T.plant(p.k, n, L.s, i, r, se, wet),
          /* they come up one after another, as you look */
          u = k === 'look' || k === 'pick' ? min(1, max(0, (st.t - 0.1 - i * 0.03) / 0.2)) : 1,
          q = u < 1 ? 0.5 + u * 0.62 - max(0, u - 0.7) * 0.4 : 1,
          sway = n > 1 && !W.calm ? round(sin(t * 1.7 + i * 1.3) * 0.7) : 0,
          w = im.width * q,
          h = im.height * q;
        if (u > 0) x.drawImage(im, round(X - w / 2 + sway * 0.6), round(Y + 5 - h), round(w), round(h));
      }
    };
    /* somebody's always interested when there's digging going on */
    const bird = (x, t, dt) => {
      if (st.birdT < 0) return;
      st.birdT += dt;
      const u = min(1, st.birdT / 0.8),
        [bx, by] = [L.X + L.pw + 2, L.Y - (L.small ? 24 : 30)],
        im = LL.stallArt.robin(u < 1 || t % 3.1 < 0.24 ? 1 : 0),
        X = bx + (1 - u) * 60,
        Y = by - sin((1 - u) * 1.5) * 50 - (u < 1 ? abs(sin(t * 24)) * 4 : 0);
      x.save();
      x.translate(round(X), round(Y));
      x.scale(-1, 1);
      x.drawImage(im, -13, -12);
      x.restore();
    };
    const drawEarth = (x, dt) => {
      const { X, Y, pw, ph } = L,
        rim = T.rim(pw, ph, L.small ? 0.8 : 1, se),
        raw = T.earth(pw, ph, { se }),
        rows = T.earth(pw, ph, { rows: ROWS, se }),
        m = (rim.width - pw) / 2;
      if (st.rake > 1) {
        x.drawImage(rim, round(X - m), round(Y - m));
        x.drawImage(rows, X, Y);
        return;
      }
      st.dug.forEach((d, i) => {
        if (!d) return;
        st.dug[i] = d + dt;
        const a = floor((i % 3) * (pw / 3)),
          b = floor(floor(i / 3) * (ph / 2)),
          c = ceil(pw / 3),
          e = ceil(ph / 2),
          r2 = T.rim(c, e, L.small ? 0.8 : 1, se),
          m2 = (r2.width - c) / 2;
        x.drawImage(r2, round(X + a - m2), round(Y + b - m2));
      });
      st.dug.forEach((d, i) => {
        if (!d) return;
        const a = floor((i % 3) * (pw / 3)),
          b = floor(floor(i / 3) * (ph / 2)),
          c = min(ceil(pw / 3), pw - a),
          e = min(ceil(ph / 2), ph - b);
        x.drawImage(raw, a, b, c, e, X + a, Y + b, c, e);
      });
      if (st.rake > 0) {
        /* in one long pull */
        st.rake = min(1, st.rake + dt * 0.95);
        const q = round(pw * st.rake),
          rk = T.rake(ph);
        x.drawImage(rows, 0, 0, max(1, q), ph, X, Y, max(1, q), ph);
        x.drawImage(rk, round(X + q - 6), Y - 2);
        if (floor(st.rake * 9) !== st.tick) {
          st.tick = floor(st.rake * 9);
          st.tick % 2 || A.play('brush1');
          for (let r = 0; r < ROWS; r++) earth(X + q, Y + r * L.r + L.r / 2, 2, 0.5);
        }
        if (st.rake >= 1) raked();
      }
    };
    /* the seeds, lying in the row, and the soil once it's had a drink */
    const drawRows = x => {
      const { X, Y, pw, ph, r: R } = L,
        g1 = pw / GOES;
      if (st.k === 'sow')
        for (let r = 0; r < ROWS; r++) {
          const y = Y + r * R + round(R * 0.62);
          if (!full(r)) {
            x.fillStyle = T.DRY[0];
            x.fillRect(X + 4, y, pw - 8, 2);
            x.fillStyle = 'rgba(255,240,205,.24)';
            x.fillRect(X + 4, y + 2, pw - 8, 1);
          }
          for (let c = 0; c < GOES; c++)
            if (st.sown[r][c] && !full(r)) {
              x.fillStyle = '#f3e2b4';
              x.fillRect(round(X + (c + 0.35) * g1), y - 1, 2, 1);
              x.fillStyle = '#d8b878';
              x.fillRect(round(X + (c + 0.72) * g1), y, 2, 1);
            }
          if (full(r))
            for (let c = 0; c < COLS; c++) {
              const [a, b] = L.at(r * COLS + c),
                im = T.plant(st.crop, 0, L.s, c, r, se);
              x.drawImage(im, round(a - im.width / 2), round(b + 5 - im.height));
            }
        }
      const p = patch(),
        all = p && p.k && (S.patchWet(g, p) || st.k === 'done') && st.k !== 'pack' && st.k !== 'got' && st.k !== 'sow';
      if (all || st.wet.some(l => l.some(Boolean))) {
        const wet = T.earth(pw, ph, { rows: ROWS, wet: 1, se });
        if (all) x.drawImage(wet, X, Y);
        else {
          x.save();
          x.beginPath();
          st.wet.forEach((l, r) =>
            l.forEach((v, c) => {
              if (!v) return;
              const a = X + (c + 0.5) * g1,
                b = Y + (r + 0.5) * R;
              x.moveTo(a + g1, b);
              x.ellipse(a, b, g1 * (0.9 + rnd(r, c, 31) * 0.25), R * (0.5 + rnd(r, c, 32) * 0.1), 0, 0, PI * 2);
            })
          );
          x.clip();
          x.drawImage(wet, X, Y);
          x.restore();
        }
      }
    };
    /* what's in your hand, over the row you're on */
    const drawHand = (x, t) => {
      const h = st.hand;
      if (!h || h.r < 0 || h.r >= ROWS || (st.k !== 'sow' && st.k !== 'water')) return;
      const y = L.Y + h.r * L.r + L.r * 0.62,
        hx = max(L.X, min(L.X + L.pw, h.x));
      x.save();
      if (st.k === 'sow') {
        x.translate(round(hx), round(y - 24));
        x.rotate(2.2 + sin(t * 30) * (W.calm ? 0 : 0.06));
        x.drawImage(T.packet(st.crop, 34, 42), -17, -42);
      } else {
        const c = T.can(1);
        x.translate(round(hx), round(y - 26));
        x.rotate(-0.36 + sin(t * 9) * (W.calm ? 0 : 0.03));
        x.drawImage(c, -4, -10);
      }
      x.restore();
    };

    me = {
      id: 'patch',
      cls: 'mk pt',
      help: 'patch',
      ui: () => UIS[st.k](),
      pics() {
        for (const b of document.querySelectorAll('#close .ptk'))
          b.append(UI.copy(UI.short ? T.packet(b.dataset.v, 43, 54) : T.packet(b.dataset.v), UI.short ? 1 : 1.5));
      },
      draw(v, w, h, t, dt) {
        L = lay(w, h);
        st.t += dt;
        const x = v;
        x.save();
        x.scale(L.z, L.z);
        x.drawImage(behind(L, se), 0, 0);
        const { X, Y, pw, ph } = L,
          stick = T.stick(L.small ? 1.5 : 1.9),
          peg = (a, b) => x.drawImage(stick, round(a - 3), round(b - stick.height + 5)),
          strung = st.rake < 2;
        if (st.worm && st.worm < 9) st.worm += dt;
        drawEarth(x, dt);
        drawRows(x);
        /* the string's still up till it's all dug */
        if (strung) {
          const d = L.small ? 1.5 : 1.9,
            hi = round(stick.height - 5 - 5 * d),
            line = (x0, y0, x1, y1, dip) => {
              const n = max(abs(x1 - x0), abs(y1 - y0));
              for (let i = 0; i <= n; i++) {
                const u = i / n;
                x.fillStyle = floor(i / 5) % 2 ? '#fff6df' : '#dccba4';
                x.fillRect(
                  round(x0 + (x1 - x0) * u),
                  round(y0 + (y1 - y0) * u + sin(u * PI) * dip),
                  x1 === x0 ? 2 : 1,
                  x1 === x0 ? 1 : 2
                );
              }
            };
          line(X - 2, Y - hi, X + pw + 2, Y - hi, 4);
          line(X - 2, Y - hi, X - 2, Y + ph - hi, 0);
          line(X + pw + 2, Y - hi, X + pw + 2, Y + ph - hi, 0);
          st.front = () => line(X - 2, Y + ph - hi, X + pw + 2, Y + ph - hi, 5);
        }
        peg(X - 2, Y);
        peg(X + pw + 2, Y);
        bird(x, t, dt);
        /* what's lying about */
        const sh = (a, b, c) => {
            x.fillStyle = 'rgba(27,29,43,.24)';
            x.beginPath();
            x.ellipse(round(a), round(b), c, c * 0.2, 0, 0, 7);
            x.fill();
          },
          tin = T.tin(L.small ? 1.4 : 1.8, st.k === 'sow'),
          picking = st.k === 'pick' || st.k === 'got';
        if (!picking && st.k !== 'pack') {
          sh(L.tin[0], L.tin[1] - 1, tin.width * 0.55);
          x.drawImage(tin, round(L.tin[0] - tin.width / 2), round(L.tin[1] - tin.height + 2));
        }
        if ((st.k === 'water' && !st.hand) || st.k === 'done') {
          const c = T.can(L.small ? 0.8 : 1);
          sh(L.can[0] + 6, L.can[1] - 2, c.width * 0.4);
          x.drawImage(c, round(L.can[0] - c.width / 2), round(L.can[1] - c.height + 6));
        }
        /* a worm, for as long as it takes to be surprised by one */
        if (st.worm && st.worm < 2.2 && st.rake < 1) {
          const [a, b] = L.clod(st.wormAt),
            im = T.worm(floor(st.worm * 5) % 3, L.small ? 1 : 1.3),
            u = st.worm > 1.7 ? max(0, 1 - (st.worm - 1.7) * 2.2) : min(1, st.worm * 5);
          x.drawImage(
            im,
            0,
            0,
            im.width,
            max(1, im.height * u),
            round(a - im.width / 2),
            round(b - im.height * u),
            im.width,
            max(1, im.height * u)
          );
        }
        for (let r = 0; r < ROWS; r++) plants(x, t, r);
        peg(X - 2, Y + ph);
        peg(X + pw + 2, Y + ph);
        if (strung && st.front) st.front();
        /* the next row to do */
        if ((st.k === 'sow' || st.k === 'water') && !st.end && !st.hand && !st.auto) {
          const r = [0, 1, 2].find(r => !full(r));
          if (r !== undefined) {
            const y = Y + r * L.r + L.r * 0.34,
              u = (t * 0.7) % 1.3;
            x.globalAlpha = 0.85 * min(1, 4 - u * 3.2);
            x.fillStyle = '#fff6df';
            for (let i = 0; i < 9; i++) {
              const q = i / 9;
              if (q < u) x.fillRect(round(X + 8 + q * (pw - 16)), round(y + L.r * 0.28), 6, 2);
            }
            x.globalAlpha = 1;
          }
        }
        /* and the spade */
        if (st.k === 'dig' && !st.rake) {
          const it = st.it,
            sp = W.spr('ptspade', LL.halfArt.spade),
            q = L.small ? 0.72 : 1;
          if (it) {
            it.t += dt * (W.calm ? 2 : 1.55);
            const [a, b] = L.clod(it.i),
              u = it.t,
              dy = u < 0.3 ? -46 * (1 - (u / 0.3) ** 2) : u < 0.62 ? (u - 0.3) * 20 : 6 - (u - 0.62) * 150,
              sink = u >= 0.3 && u < 0.62 ? 16 : 0;
            if (u >= 0.3 && !it.hit) {
              it.hit = 1;
              A.play('dig');
              UI.buzz && UI.buzz();
              earth(a, b, 7);
            }
            x.globalAlpha = u > 0.74 ? max(0, 1 - (u - 0.74) * 5) : 1;
            x.drawImage(
              sp,
              0,
              0,
              sp.width,
              sp.height - sink,
              round(a - (sp.width * q) / 2),
              round(b - sp.height * q + 10 + dy * q),
              round(sp.width * q),
              round((sp.height - sink) * q)
            );
            x.globalAlpha = 1;
            if (u >= 0.62 && !it.out) {
              it.out = 1;
              turned(it.i);
            }
            if (u > 0.94) {
              st.it = null;
              if (st.next.length) dig(st.next.shift());
              else if (st.dug.every(Boolean)) {
                st.rake = 0.01;
                A.play('brush1');
              }
            }
          } else if (!st.dug.some(Boolean)) {
            /* where to start */
            const [a, b] = L.clod(0),
              u = abs(sin(t * 2.4));
            x.globalAlpha = 0.25 + u * 0.3;
            x.fillStyle = '#fff2a0';
            x.fillRect(X + 2, Y + 2, round(pw / 3) - 4, round(ph / 2) - 4);
            x.globalAlpha = 1;
            x.drawImage(
              sp,
              0,
              0,
              sp.width,
              sp.height,
              round(a - (sp.width * q) / 2),
              round(b - sp.height * q - u * 5),
              round(sp.width * q),
              round(sp.height * q)
            );
          }
        }
        /* the packet or the can, going along by itself */
        if (st.auto) {
          const q = st.auto;
          q.c += dt * (st.k === 'sow' ? 15 : 13);
          st.hand = { x: X + (min(GOES, q.c) / GOES) * pw, r: q.r };
          for (let i = 0; i < min(GOES, q.c); i++) put(q.r, i);
          if (q.c >= GOES + 1) st.auto = st.hand = null;
        } else if (st.k === 'water' && st.hand && !st.end && random() < dt * 14)
          drops(st.hand.x, Y + st.hand.r * L.r + L.r * 0.4, 1);
        drawHand(x, t);
        /* on its way to the basket */
        if (picking) {
          const big = st.k === 'got' ? (L.small ? 1.35 : 1.8) : L.small ? 0.8 : 1,
            b = T.basket(patch().k || st.got.k, st.n - st.fly.length, big),
            [bx, by] = st.k === 'got' ? [X + pw / 2, Y + ph + (L.small ? 6 : 8)] : L.trug,
            u = st.k === 'got' && st.t < 0.24 ? 0.7 + sin((st.t / 0.24) * PI * 0.62) * 0.32 : 1;
          sh(bx, by - 4, b.width * 0.42);
          x.drawImage(
            b,
            round(bx - (b.width * u) / 2),
            round(by - b.height * u),
            round(b.width * u),
            round(b.height * u)
          );
          for (const q of st.fly) {
            q.t += dt * 1.9;
            const e = min(1, q.t),
              c = T.pulled(patch().k, L.s * 0.92, q.i, floor(q.i / COLS)),
              a = q.x + (bx - q.x) * e,
              d = q.y - 10 + (by - 26 - (q.y - 10)) * e - sin(e * PI) * 46;
            x.drawImage(c, round(a - c.width / 2), round(d - c.height * 0.6));
          }
          const n = st.fly.length;
          st.fly = st.fly.filter(q => q.t < 1);
          if (st.fly.length < n) A.play('thump', 0.16);
          if (st.k === 'pick' && st.n === ALL && !st.fly.length) home();
          if (st.k === 'got' && random() < dt * 5)
            tw(bx + (random() - 0.5) * b.width * 0.8, by - b.height * (0.3 + random() * 0.6), 1);
        }
        /* they're ready, and they know it */
        if (st.k === 'pick' && random() < dt * 3) {
          const i = floor(random() * ALL);
          if (st.left[i]) tw(L.at(i)[0], L.at(i)[1] - L.r * 0.5, 1);
        }
        for (const b of st.bits) {
          b.l -= dt;
          if (!b.star && !b.tall) b.b += 240 * dt;
          b.x += b.a * dt;
          b.y += b.b * dt;
          x.fillStyle = b.c;
          if (b.star) {
            x.fillRect(round(b.x) - 1, round(b.y), 3, 1);
            x.fillRect(round(b.x), round(b.y) - 1, 1, 3);
          } else x.fillRect(round(b.x), round(b.y), b.s, b.s + (b.tall || 0));
        }
        st.bits = st.bits.filter(b => b.l > 0);
        x.restore();
        C.outdoors(v, w, h, t, { sky: 0 });
        /* and on to the next bit */
        if (st.end && (st.end += dt) > (st.k === 'dig' ? 1.5 : 0.7)) {
          st.end = 0;
          if (st.k === 'dig') me.pack();
          else if (st.k === 'sow') {
            S.patchSow(g, st.crop);
            M.save();
            st.rain = S.isWet(g);
            go(st.rain ? 'done' : 'water');
          } else if (st.k === 'water') {
            S.patchWater(g);
            M.save();
            go('done');
          }
        }
        if (st.k === 'dig' && st.worm > 2.2 && st.worm < 3) {
          st.worm = 9;
          redraw();
        }
      },
      pack() {
        st.crop = st.crop || S.CROPS.find(k => !S.seedCost(g, k)) || S.CROPS.find(k => !S.sowNo(g, k)) || S.CROPS[0];
        st.sown = grid();
        st.wet = grid();
        go('pack');
      },
      /* a finger, or a thumb */
      down(X, Y) {
        me.move(X, Y, 0, 0, 0, 1);
      },
      move(X, Y, dx, dy, dt, down) {
        if (!L) return;
        const x = X / L.z,
          y = Y / L.z;
        if (st.k === 'dig') {
          const c = floor((x - L.X) / (L.pw / 3)),
            r = floor((y - L.Y) / (L.ph / 2));
          if (c >= 0 && c < 3 && r >= 0 && r < 2) dig(r * 3 + c);
        } else if (st.k === 'sow' || st.k === 'water') {
          if (st.end || st.auto) return;
          /* the first touch only gets it ready, so a tap can do the row */
          if (down) st.last = { r: floor((y - L.Y) / L.r), c: floor(((x - L.X) / L.pw) * GOES) };
          else along(x, y);
        } else if (st.k === 'pick') {
          const c = floor((x - L.X) / L.t),
            r = floor((y - L.Y + L.r * 0.1) / L.r);
          if (c >= 0 && c < COLS && r >= 0 && r < ROWS) pull(r * COLS + c);
        }
      },
      up(X, Y, tap) {
        if ((st.k !== 'sow' && st.k !== 'water') || st.auto || st.end || !L) return;
        const r = tap ? floor((Y / L.z - L.Y) / L.r) : st.hand ? st.hand.r : -1;
        st.hand = st.last = null;
        /* letting go nearly at the end is as good as getting there */
        if (r >= 0 && r < ROWS && (tap || on()[r].filter(Boolean).length > GOES * 0.6)) row(r);
      },
      act() {
        if (st.k === 'dig')
          return st.dug.some((d, i) => !d && !st.next.includes(i) && !(st.it && st.it.i === i) && (dig(i), 1));
        if (st.k === 'sow' || st.k === 'water') return st.auto || row([0, 1, 2].find(r => !full(r)));
        if (st.k === 'pick') return pull(st.left.findIndex(Boolean));
        if (st.k === 'pack') return S.sowNo(g, st.crop) || me.on.sow();
        if (st.k === 'got') return me.on.more();
        if (st.k === 'look' && S.patchDry(g, patch())) return me.on.water();
        me.on.out();
      },
      back() {
        /* whatever you've started, you finish. It's only ever a tap or two */
        if (st.k === 'dig' ? !st.dug.some(Boolean) && !st.it : ['pack', 'done', 'look', 'got'].includes(st.k))
          return shut();
        if (st.k === 'sow' && !st.sown.some(l => l.some(Boolean))) return me.pack();
        if (st.k === 'pick') st.n ? me.on.lot() : shut();
      },
      on: {
        out: () => shut(),
        pack(k) {
          st.crop = k;
          A.play('page');
          redraw();
        },
        sow() {
          if (st.k !== 'pack' || S.sowNo(g, st.crop)) return;
          go('sow');
        },
        water() {
          st.wet = grid();
          go('water');
        },
        more: () => me.pack(),
        lot() {
          const l = st.left.map((v, i) => (v ? i : -1)).filter(i => i >= 0);
          l.forEach((i, n) => setTimeout(() => C.on === me && pull(i), n * 70));
        }
      }
    };
    if (first === 'sow') me.pack();
    if (run === M.run) await C.open(me);
  };
  for (const k in ICON)
    LL.P[ICON[k]] = () => (k === 'carrot' ? T.px.pulled(k, 0.62, 0) : T.px.plant(k, 3, 0.92, 0, k === 'herb' ? 2 : 0));
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
