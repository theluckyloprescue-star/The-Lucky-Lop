/* The Lucky Lop: two rabbits making friends. Choosing them, getting them ready, and the meeting, close up from the side.
   There's no meter. The gap between them is how it's going.
   The rules are in js/bond.js. What they do and what it means is in words/bond.js, and the buttons are in words/screens/bond.js */
(LL => {
  const { Px, INK, rnd, COATS } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD;
  const { min, max, round, floor, sin, cos, PI, abs, random, hypot } = Math,
    G = () => M.g,
    { btn, row, stage, cap, low } = P.h,
    { bunny, gbp, pic: icon } = UI,
    art = C.art,
    pic = (k, f) => W.spr('close:' + k, f),
    who = l => M.who(l),
    two = b => [b.a, b.b].map(i => S.rabbit(G(), i)),
    /* the next line from a pile, so none comes round again before the others have had a turn */
    next = (k, l) => S.k.deal(G(), 'bd_' + k, l.length),
    /* {a} and {b}, and whose nose it is */
    says = (t, a, b) =>
      t
        .replace(/\{pa\}/g, a.sex === 'boy' ? 'his' : 'her')
        .replace(/\{pA\}/g, a.sex === 'boy' ? 'His' : 'Her')
        .replace(/\{pb\}/g, b.sex === 'boy' ? 'his' : 'her')
        .replace(/\{a\}/g, a.name)
        .replace(/\{b\}/g, b.name),
    hops = n => (n < 0.75 ? WORDS.bond.halfAHop : n < 1.5 ? WORDS.bond.oneHop : WORDS.bond.hops(round(n)));

  const MATCHED = { good: WORDS.bond.good, maybe: WORDS.bond.maybe, hard: WORDS.bond.hard },
    DONE = { ate: WORDS.bond.ate, wash: WORDS.bond.wash, heap: WORDS.bond.heap },
    /* what they've done together so far, with ticks */
    done3 = b =>
      `<div>${['ate', 'wash', 'heap'].map(k => `<div class="line2 tight">${icon(b.did[k] ? 'tick' : 'heart0')}<span class="grow ${b.did[k] ? 'good-t' : 'soft-t'}">${DONE[k]}</span></div>`).join('')}</div>`;

  /* ---------- what they're like, for a card ---------- */
  const LIKES = (P.h.likes = r => {
    const o = S.like(r);
    return S.LIKE.filter(k => r.know[k]).map(k => D.LIKE[k][o[k]][0]);
  });
  const likes = r => {
    const l = LIKES(r);
    return l.length ? l.map((t, i) => (i ? low(t) : t)).join(', ') : WORDS.bond.sitWithBoth;
  };
  const COL = { good: 'good-t', maybe: '', hard: 'bad-t' };
  const verdict = (a, b) => {
    const [m, y] = S.matchWhy(G(), a, b);
    return S.fellOut(a, b)
      ? `<span class="bad-t">${WORDS.bond.fellOutBefore}</span>`
      : S.matchKnown(a, b)
        ? `<span class="${COL[m]}">${MATCHED[m]}</span>. ${D.MATCH[y]}`
        : S.skill(G(), 'match')
          ? `<span class="${COL[m]}">${{ good: WORDS.level.goodFeeling, maybe: WORDS.level.notSure, hard: WORDS.level.badFeeling }[m]}</span>`
          : '';
  };

  /* ---------- choosing somebody ---------- */
  P.mates = (r, h, back) => {
    const g = G(),
      l = S.mates(g, r),
      full = g.bonds.length >= S.bondMax(g);
    h.set({
      title: WORDS.bond.aFriendFor(r.name),
      icon: 'heart2',
      help: 'bond',
      html: `<p>${r.name}: ${LIKES(r).length ? low(likes(r)) + '.' : WORDS.bond.dontKnow + '. ' + WORDS.bond.sitWithBoth + '.'}</p>${full ? `<p class="bad-t">${S.bondMax(g) > 1 ? WORDS.bond.twoAtATime : WORDS.bond.oneAtATime}</p>` : ''}<div class="list" style="margin-top:.4em">${
        l
          .map(x =>
            row(
              'go',
              x.id,
              `${x.name}: ${low(LIKES(x).length ? likes(x) : WORDS.bond.dontKnow)}`,
              verdict(r, x) || WORDS.bond.sitWithBoth,
              full ? ' ' : '',
              { end: bunny(x, 'side', 0.8) }
            )
          )
          .join('') || `<p>${WORDS.bond.nobodyReady}</p>`
      }</div>`,
      foot: btn('back', 'Back', '', 'soft'),
      on: {
        back: () => back(),
        go(v) {
          P.bond(S.bondStart(g, r, S.rabbit(g, v)), h, back);
          M.save();
        }
      }
    });
  };

  /* ---------- their page: getting them ready, and how far they've got ---------- */
  const pips = (n, x) =>
    `<span style="white-space:nowrap">${[...Array(x)].map((_, i) => icon(i < n ? 'heart4' : 'heart0', 0.8)).join(' ')}</span>`;
  P.bond = (b, h, back) => {
    const g = G(),
      l = two(b),
      no = S.bondCan(g, b),
      ready = S.bondReady(b),
      /* why they can't share a pen yet, even though they're ready */
      moveNo = b.met ? S.moveNoIn(g, b) : '',
      side = S.beside(g, ...l),
      way = side ? null : S.sideWay(g, b),
      swap = S.swapNo(g, b),
      again = () => {
        M.save();
        P.bond(b, h, back);
      },
      say = ready
        ? WORDS.bond.readyToMove
        : b.rest > g.day
          ? WORDS.bond.dayOff(S.dayName(b.rest))
          : b.smell < S.SMELL && !b.met
            ? WORDS.bond.notReadyYet
            : b.met
              ? WORDS.bond.hopsApart(hops(b.gap))
              : WORDS.bond.readyToMeet;
    h.set({
      title: who(l),
      icon: 'heart2',
      help: 'bond',
      html: `<div class="cols"><div class="gap"><div class="stage tight"></div><p>${verdict(...l) || WORDS.bond.sitWithBoth + '.'}</p>${l.map(r => `<p>${r.name}: <span class="soft-t">${LIKES(r).length ? low(likes(r)) : low(WORDS.bond.dontKnow)}</span></p>`).join('')}</div><div class="gap">${
        b.met || ready ? `<p class="soft-t">${WORDS.bond.soFar}</p>${done3(b)}` : ''
      }${b.smell < S.SMELL || !b.met ? `<div class="line2"><span class="grow">${WORDS.bond.sameSmell}</span>${pips(b.smell, S.SMELL)}</div>` : ''}${
        b.smell < S.SMELL
          ? (side
              ? `<div class="line2 tight">${icon('tick')}<span class="grow good-t">${WORDS.bond.theyAreSideBySide}</span></div>`
              : row('side', '', WORDS.bond.sideBySide, WORDS.bond.sideNote, way ? '' : WORDS.bond.noSideBySide, {
                  pic: 'house'
                })) + row('swap', '', WORDS.bond.swapBeds, WORDS.bond.swapNote, swap, { pic: 'blanket' })
          : ''
      }<p class="${b.rest > g.day ? 'bad-t' : ''}">${say}</p>${(ready ? moveNo : no) ? `<p class="bad-t">${ready ? moveNo : no}.</p>` : ''}${
        S.lornaKnown(g) && !ready
          ? row('lorna', '', WORDS.ties.lornaNew, gbp(S.LORNA.new), S.lornaNo(g, ...l, 'new'), { pic: 'phone' })
          : ''
      }</div></div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        '<span class="grow"></span>' +
        btn('stop', WORDS.bond.leaveIt, '', 'soft') +
        (b.met ? btn('in', WORDS.bond.moveThemIn, '', ready ? '' : 'soft', moveNo ? 'disabled' : '') : '') +
        (ready
          ? ''
          : btn('go', WORDS.bond.letThemMeet, no ? '' : WORDS.bond.meetFor(b.met ? 30 : 20), '', no ? 'disabled' : '')),
      on: {
        back: () => back(),
        lorna() {
          h.close();
          P.lorna(l, 'new');
        },
        side() {
          if (S.sidePut(g, b)) A.play('door');
          W.refresh();
          again();
        },
        swap() {
          if (S.swapBeds(g, b)) A.play('page');
          again();
        },
        async stop() {
          if (
            b.met &&
            (await UI.ask(WORDS.bond.callOff, WORDS.bond.callOffSay, [
              [WORDS.bond.callOffYes, '', 'red'],
              [WORDS.bond.keepGoing]
            ])) !== 0
          )
            return;
          S.bondStop(g, b);
          M.save();
          back();
        },
        async in() {
          if (!ready) {
            const l = ['ate', 'wash', 'heap'].filter(k => !b.did[k]).map(k => WORDS.bond.theyHavent[k]),
              t = l.length > 1 ? l.slice(0, -1).join(', ') + WORDS.bond.or + l[l.length - 1] : l[0];
            if (
              (await UI.ask(WORDS.bond.tooSoon, WORDS.bond.tooSoonSay(t), [
                [WORDS.bond.tooSoonNo],
                [WORDS.bond.tooSoonYes, '', 'red']
              ])) !== 1
            )
              return;
          }
          h.close();
          moveIn(b);
        },
        go() {
          h.close();
          P.meet(b);
        }
      }
    });
    const st = stage(h.pan.querySelector('.stage'), l, 'run');
    st.gap = st.want = min(56, b.gap * 12) - 8;
    if (ready) st.all('flop');
  };
  const moveIn = b => {
    const g = G(),
      l = two(b),
      z = S.moveIn(g, b);
    M.save();
    W.refresh();
    return z.k === 'in' ? friends(l, z) : fight(z);
  };
  const friends = (P.h.bondFriends = (l, z) => {
    const h = UI.open({
      title: WORDS.bond.friends,
      icon: 'heart4',
      w: 46,
      help: 'bond',
      html: `<div class="cols"><div><div class="stage"></div></div><div class="gap"><p class="big">${D.BONDSAY.done}</p><p>${WORDS.bond.oneBed}</p>${z.early ? `<p class="soft-t">${WORDS.bond.bitSoon}</p>` : ''}${G().tally.pairs === 1 && z.k === 'in' ? `<p class="soft-t">${D.LORNA.card}</p>` : ''}</div></div>`,
      foot: btn('ok', WORDS.bond.lookAtThem),
      on: { ok: () => h.close(1) }
    });
    A.play('trophy');
    const st = stage(h.pan.querySelector('.stage'), l, 'run');
    st.all('flop');
    st.gap = st.want = -14;
    st.love(9);
    return h.wait;
  });

  /* ---------- a fight. It's serious, so nothing in here's funny ---------- */
  const fight = (P.h.bondFight = async z => {
    const g = G(),
      l = z.ids.map(i => S.rabbit(g, i)),
      hurt = z.hurt && S.rabbit(g, z.hurt),
      other = hurt && l.find(r => r !== hurt),
      c = S.fightBill(g),
      day = S.dayName(g.day + S.EDGE),
      fam = z.lost !== null && z.lost !== undefined ? D.FAMILIES[z.lost][0] : '';
    A.play('sad');
    const h = UI.open({
      title: WORDS.bond.aFight,
      icon: 'cross',
      w: 48,
      close: false,
      help: 'bond',
      html: `<div class="cols"><div class="gap"><div class="stage"></div><p>${z.stuck ? WORDS.bond.nowhereToPart : z.first === 'early' ? WORDS.bond.movedTooSoon : WORDS.bond.youPartedThem}</p></div><div class="gap"><p class="big">${hurt ? WORDS.bond.isHurt(hurt.name) : WORDS.bond.nobodyHurt}</p>${hurt ? '' : `<p>${WORDS.bond.bothOnEdge(day)}</p>`}${hurt ? (g.cash < c ? `<p class="bad-t">${WORDS.bond.cantPay(c)}</p>` : P.h.leaves(c)) : ''}</div></div>`,
      foot: hurt
        ? btn('no', WORDS.bond.notNow, '', 'soft') +
          btn('ring', WORDS.bond.ringRebecca, WORDS.bond.ringCost(c), '', g.cash < c ? 'disabled' : '')
        : btn('ok', WORDS.bond.right),
      on: { ok: () => h.close(0), no: () => h.close(0), ring: () => h.close(1) }
    });
    const st = stage(h.pan.querySelector('.stage'), l, 'run');
    st.all('back');
    st.gap = st.want = 44;
    st.board = 1;
    const v = await h.wait,
      paid = v === 1 && S.fightVet(g, z);
    M.save();
    W.refresh();
    const why = `<p>"${D.FIRSTSIGN[z.first] || D.FIRSTSIGN.flat}"</p>`,
      know = `<p class="soft-t">${WORDS.bond.nowYouKnow} ${l.map(r => `${r.name}: ${low(likes(r))}.`).join(' ')}</p>`;
    const k = UI.open({
      title: who(l),
      icon: 'cross',
      w: 46,
      help: 'bond',
      html: `<div class="gap">${hurt ? (paid ? `<p>${WORDS.bond.rebeccaDid(hurt.name)} ${WORDS.bond.otherFine(other.name)}</p>${why}` : `<p class="bad-t">${WORDS.bond.biteWaits(hurt.name)}</p>`) + `<p>${WORDS.bond.bothOnEdge(day)}</p>` : why.replace(/"/g, '')}${know}${fam ? `<p>${WORDS.bond.gaveUp(fam)}</p>` : ''}</div>`,
      foot: btn('ok', WORDS.bond.right),
      on: { ok: () => k.close() }
    });
    return k.wait;
  });

  /* ---------- how a meeting's drawn ----------
     k makes it all bigger for a tablet */
  const soft = (name, w, h, f, line = INK) => pic('bd' + name, () => art.soft(w, h, f, line));
  const hall = (w, h, barn) =>
    pic(`bond${w}x${h}${barn ? 'b' : ''}`, () => {
      const k = h / 216,
        fy = round(h * 0.47),
        p = barn ? P.h.barnIn(w, h) : art.room(w, h, { fy, wx: round(w * 0.68) }),
        r = (x, y, a, b, c, o) => p.rect(round(x), round(y), max(1, round(a)), max(1, round(b)), c, o);
      /* a run made of panels, all the way across, that isn't home to either of them */
      const top = fy + 2 * k,
        bot = fy + 40 * k;
      r(0, bot - 1, w, 3 * k, '#1d1423', 0.3);
      for (let i = 0; i * 64 * k < w; i++) {
        const x = i * 64 * k;
        r(x, top, 64 * k, 2 * k, '#c3c8d6');
        r(x, bot - 2 * k, 64 * k, 2 * k, '#8f96ab');
        for (let j = 1; j < 8; j++) r(x + j * 8 * k, top + 2 * k, 1, bot - top - 4 * k, '#aeb5c8', 0.85);
        r(x, (top + bot) / 2, 64 * k, 1, '#aeb5c8', 0.85);
        r(x - 1, top - 2 * k, 3 * k, bot - top + 4 * k, '#e6e9f0');
        r(x + 1 * k, top - 2 * k, 1, bot - top + 4 * k, '#7d8398');
      }
      /* a big rug, so nobody slips */
      const cx = round(w * 0.445),
        cy = h * 0.8;
      for (const [a, b, c] of [
        [0.44, 0.17, '#2f5f73'],
        [0.425, 0.16, '#3f7f92'],
        [0.37, 0.137, '#e9dcc0'],
        [0.355, 0.13, '#4a90a4'],
        [0.2, 0.066, '#e9dcc0'],
        [0.186, 0.06, '#5aa0b2']
      ])
        p.oval(cx, cy, w * a, h * b, c);
      for (let i = 0; i < 900; i++) {
        const a = rnd(i, 1, 61) * PI * 2,
          q = Math.sqrt(rnd(i, 2, 61));
        p.rect(
          round(cx + cos(a) * q * w * 0.42),
          round(cy + sin(a) * q * h * 0.155),
          2,
          1,
          i % 2 ? '#ffffff' : '#1d3a4a',
          0.12
        );
      }
      return p;
    });
  /* a cardboard tunnel, open at both ends */
  const tunnel = k =>
    soft('tunnel' + k, round(92 * k), round(46 * k), p => {
      const r = (x, y, a, b, c, o) => p.rect(round(x * k), round(y * k), round(a * k), round(b * k), c, o);
      r(6, 6, 80, 38, '#b57a45');
      r(6, 6, 80, 5, '#d9a463');
      r(4, 4, 84, 5, '#e0ad6c');
      r(6, 24, 80, 1, '#8e5a30');
      r(6, 39, 80, 5, '#9a6638');
      for (const x of [2, 78]) {
        p.oval(round((x + 6) * k), round(28 * k), round(7 * k), round(16 * k), '#8e5a30');
        p.oval(round((x + 6) * k), round(28 * k), round(5 * k), round(14 * k), '#1d1423');
      }
      r(34, 15, 24, 2, '#8e5a30');
      r(34, 29, 14, 2, '#8e5a30');
    });
  const board = k =>
    soft('board' + k, round(16 * k), round(86 * k), p => {
      const r = (x, y, a, b, c) => p.rect(round(x * k), round(y * k), max(1, round(a * k)), max(1, round(b * k)), c);
      r(1, 1, 14, 84, '#c98f52');
      r(1, 1, 4, 84, '#e0ad6c');
      r(11, 1, 4, 84, '#9a6638');
      for (const y of [22, 44, 66]) r(1, y, 14, 1, '#7c4f2a');
      r(5, 6, 5, 9, '#1d1423');
    });
  const hay = k =>
    soft('hay' + k, round(58 * k), round(24 * k), p => {
      for (let i = 0; i < 210; i++) {
        const x = 3 + rnd(i, 1, 83) * 50,
          u = 1 - abs(x - 28) / 28,
          y = 22 - rnd(i, 2, 83) * u * 19;
        p.line(
          round(x * k),
          round(y * k),
          round((x + 6 * (rnd(i, 3, 83) - 0.3)) * k),
          round((y - 3 + rnd(i, 4, 83) * 4) * k),
          ['#e8c267', '#d5a946', '#fae39d', '#b5842f'][i % 4]
        );
      }
    });
  const leaf = (k, i) =>
    soft('leaf' + k + i, round(16 * k), round(10 * k), p => {
      const c = [
        ['#2f7a3a', '#4fa552', '#8fd07a'],
        ['#3a7a2f', '#6cb33f', '#b5e07a'],
        ['#2f6a3f', '#46996c', '#7fd0a0']
      ][i % 3];
      p.oval(round(6 * k), round(6 * k), 5 * k, 3 * k, c[0]);
      p.oval(round(9 * k), round(5 * k), 4.6 * k, 3 * k, c[1]);
      p.oval(round(9 * k), round(4.4 * k), 3 * k, 1.4 * k, c[2]);
      p.line(round(2 * k), round(8 * k), round(12 * k), round(4 * k), '#e6f5c8');
    });
  const tuft = (k, c) =>
    soft('tuft' + k + c, round(10 * k), round(8 * k), p => {
      p.oval(5 * k, 4 * k, 3.6 * k, 2.4 * k, c);
      p.oval(3.4 * k, 3 * k, 2 * k, 1.6 * k, '#ffffff', 0.5);
      p.line(round(1 * k), round(6 * k), round(4 * k), round(4 * k), c);
      p.line(round(9 * k), round(2 * k), round(6 * k), round(4 * k), c);
    });

  /* ---------- the two of them ----------
     Each one goes where it's told in hops, and does what it's told once it gets there. z is how far back: -1 by the panels, 1 nearest you */
  const scene = (P.h.bondScene = l => {
    const v = { t: 0, seq: [], fx: [], board: 0, boardTo: 0, leaves: 0, cloud: 0, spin: 0, w: 480, h: 216 },
      q = l.map((r, i) => ({
        r,
        i,
        s: i ? 1 : -1,
        x: 0,
        z: 0,
        y: 0,
        dir: i ? -1 : 1,
        pose: 'side',
        path: [],
        hop: 0,
        up: 0,
        hide: 0,
        flat: 0,
        eyes: '',
        nod: 0,
        jit: 0
      }));
    let gap = 4,
      set = 0;
    const K = () => v.h / 216,
      sc = () => round(K() * 2.05 * 10) / 10,
      /* a bit to the left, so the buttons don't cover anybody */
      cx = () => round(v.w * 0.445),
      /* how far apart, nose to nose, for so many hops */
      far = n => sc() * 30 + n * min(v.w * 0.07, 40 * K()),
      home = a => cx() + (a.s * far(gap)) / 2,
      go = (a, x, z = 0, o = {}) => {
        a.path = o.then ? [...a.path, [x, z, o]] : [[x, z, o]];
      },
      be = (a, pose, o = {}) => Object.assign(a, { pose, eyes: '', nod: 0, jit: 0, flat: 0, up: 0, ...o }),
      rest = (a, pose = 'side', face = -a.s) => {
        be(a, pose);
        go(a, home(a), 0, { face });
      },
      at = (t, f) => v.seq.push([v.t + (UI.set.calm ? t * 0.6 : t), f]),
      word = (a, t) => v.fx.push({ k: 'word', t, x: a.x, y: -15 * sc(), l: 1.6 }),
      love = (n = 4) => {
        for (let i = 0; i < n; i++)
          v.fx.push({
            k: 'heart',
            x: cx() + (random() - 0.5) * 60 * K(),
            y: -40 * K() - random() * 20 * K(),
            l: 1.2 + random() * 0.6
          });
      },
      fluff = (n, a) => {
        for (let i = 0; i < n; i++) {
          const c = typeof a.r.coat === 'string' ? COATS[a.r.coat] : a.r.coat;
          v.fx.push({
            k: 'tuft',
            x: (n > 1 ? cx() : a.x) + (random() - 0.5) * 40 * K(),
            y: -30 * K() - random() * 20 * K(),
            l: 2.6 + random(),
            vx: (random() - 0.5) * 30 * K(),
            c: LL.R[c.body] ? LL.R[c.body][3] : '#d8cdb8'
          });
        }
      };
    /* what each thing looks like. a: whoever's doing it, b: the other one */
    const DO = {
      wall(a, b, n) {
        for (const x of [a, b]) rest(x, 'side', x.s);
        at(0.9, () => be(n ? b : a, 'back'));
      },
      look(a, b, n) {
        rest(a);
        rest(b, 'loaf', b.s);
        at(0.8, () => be(a, n === 1 ? 'stand' : 'side'));
        at(2, () => (b.dir = -b.s));
      },
      tunnel(a, b) {
        rest(b);
        const X = 40 * K(),
          e = a.s;
        be(a, 'side');
        go(a, cx() + e * X, -0.95, { run: 1 });
        go(a, cx() - e * X, -0.95, { then: 1, hide: 1 });
        go(a, cx() - e * (X + 26 * K()), -0.6, { then: 1 });
        go(a, home(a), 0.3, { then: 1, face: -a.s });
      },
      chase(a, b) {
        const X = v.w * 0.31;
        for (const x of [a, b]) be(x, 'side');
        const way = [
          [cx() + b.s * X, 0.2],
          [cx() + b.s * X * 0.7, -0.75],
          [cx() - b.s * X * 0.6, -0.75],
          [cx() - b.s * X, 0.1],
          [cx(), 0.8]
        ];
        way.forEach(([x, z], i) => go(b, x, z, { run: 1, then: i }));
        go(b, home(b), 0, { then: 1, run: 1, face: b.s });
        at(0.35, () => {
          way.slice(0, 4).forEach(([x, z], i) => go(a, x, z, { run: 1, then: i }));
          go(a, home(a), 0, { then: 1, face: -a.s });
        });
      },
      nose(a, b) {
        rest(b);
        be(a, 'side');
        go(a, home(b) + a.s * far(0) * 0.98, 0, { face: -a.s });
        at(2.4, () => rest(a));
      },
      mount(a, b) {
        be(b, 'loaf');
        go(b, cx(), 0, { face: b.s });
        be(a, 'side');
        go(a, cx() + a.s * 15 * sc(), 0.05, { face: -a.s });
        at(1.5, () => {
          be(a, 'side', { up: 9 * sc(), eyes: 'half' });
          a.path = [];
          a.x = cx() + a.s * 7 * sc();
        });
        at(3.6, () => {
          rest(a);
          rest(b);
        });
      },
      near(a, b, n) {
        const f = n === 1 ? 0 : a.s;
        rest(a, 'loaf', f || -a.s);
        rest(b, 'loaf', f || -b.s);
        at(1.4, () => (a.eyes = 'half'));
      },
      tuft(a, b) {
        for (const x of [a, b]) rest(x);
        at(0.3, () => fluff(1, a));
      },
      eat(a, b) {
        for (const x of [a, b]) {
          be(x, 'side', { nod: 1 });
          go(x, cx() + x.s * 21 * sc(), 0.15, { face: -x.s });
        }
        at(1.8, () => love(3));
      },
      wash(a, b) {
        be(b, 'loaf', { eyes: 'half' });
        go(b, cx() + b.s * 8 * sc(), 0, { face: -b.s });
        be(a, 'side', { nod: 2 });
        go(a, cx() + a.s * 23 * sc(), 0.1, { face: -a.s });
        at(1.6, () => love(4));
      },
      heap(a, b) {
        be(b, 'loaf', { eyes: 'shut' });
        go(b, cx() + b.s * 10 * sc(), -0.05, { face: -b.s });
        be(a, 'side');
        go(a, cx() + a.s * 13 * sc(), 0.15, { face: b.s });
        at(1.5, () => be(a, 'flop'));
        at(2, () => love(6));
        for (const t of [2.4, 3.6, 4.8]) at(t, () => word(b, 'z'));
      },
      flat(a, b) {
        for (const x of [a, b]) {
          be(x, 'side', { flat: 1, jit: 1 });
          go(x, cx() + (x.s * min(far(gap), far(1.8))) / 2, 0, { face: -x.s, run: 1 });
        }
        at(0.5, () => A.play('no', 0.4));
        at(0.6, () => word(a, WORDS.bond.grr));
        at(1.2, () => go(a, cx() + a.s * 19 * sc(), 0, { run: 1, face: -a.s }));
        at(1.9, () => go(a, cx() + (a.s * far(1.6)) / 2, 0, { run: 1, face: -a.s, keep: 1 }));
      },
      circle(a, b) {
        for (const x of [a, b]) be(x, 'side', { flat: 1 });
        v.spin = 1;
        A.play('no', 0.4);
      },
      guard(a, b) {
        be(a, 'side', { flat: 1, jit: 1 });
        go(a, cx() + a.s * 6 * sc(), 0.2, { face: -a.s });
        be(b, 'side');
        go(b, cx() + b.s * far(2.4) * 0.7, 0, { face: -b.s });
        at(0.8, () => word(a, WORDS.bond.grr));
      },
      settle(a, b) {
        for (const x of [a, b]) rest(x, x === a ? 'wash' : 'loaf', -x.s);
        at(3, () => (be(a, 'loaf'), be(b, 'wash')));
      },
      enough(a, b) {
        rest(a, 'side', a.s);
        go(a, cx() + a.s * v.w * 0.29, -0.2, { face: a.s });
        rest(b, 'loaf', -b.s);
        at(1, () => (b.eyes = 'shut'));
      },
      fight(a, b) {
        for (const x of [a, b]) {
          be(x, 'side', { flat: 1 });
          go(x, cx() + x.s * 8 * sc(), 0, { run: 1 });
        }
        at(0.3, () => {
          v.cloud = 1;
          A.play('no');
          W.quake = 2;
          fluff(5, a);
          fluff(4, b);
        });
        at(1.3, () => {
          v.cloud = 0;
          v.boardTo = 1;
          for (const x of [a, b]) {
            be(x, 'side', { flat: 1 });
            go(x, cx() + x.s * v.w * 0.28, 0, { run: 1, face: x.s });
          }
        });
        at(2.3, () => [a, b].forEach(x => be(x, 'back')));
      }
    };
    v.do = (k, id, n = 0) => {
      const a = q.find(x => x.r.id === id) || q[0],
        b = q.find(x => x !== a);
      v.seq = [];
      v.spin = 0;
      for (const x of q) x.hide = 0;
      v.now = k;
      v.from = v.t;
      (DO[k] || DO.near)(a, b, n);
    };
    v.gap = n => (gap = n);
    v.all = o => q.forEach(x => Object.assign(x, o));
    /* what the camera leans in on, once they've stopped still. And the other one going over as well */
    v.spot = () => [q.reduce((n, x) => n + x.x, 0) / q.length, v.h * 0.8 - 14 * sc()];
    v.still = () => v.t - v.from > 1.7 && q.every(x => !x.path.length && x.hop <= 0);
    v.over = () => {
      const b = q.find(x => x.pose !== 'flop');
      if (b) be(b, 'flop');
      love(5);
    };
    const step = (a, dt) => {
      if (v.spin) return;
      const k = K();
      if (a.hop <= 0 && a.path.length) {
        const [x, z, o] = a.path[0],
          dx = x - a.x,
          dz = z - a.z,
          d = hypot(dx, dz * 46 * k);
        if (d < 2.5) {
          a.path.shift();
          a.hide = 0;
          if (!a.path.length && o.face) a.dir = o.face;
          return;
        }
        const n = (o.run ? 52 : 27) * k,
          f = min(1, n / d);
        a.hide = o.hide || 0;
        Object.assign(a, { hop: 1, x0: a.x, z0: a.z, x1: a.x + dx * f, z1: a.z + dz * f, run: o.run });
        if (abs(dx) > 5 * k && !o.keep) a.dir = dx > 0 ? 1 : -1;
      }
      if (a.hop > 0) {
        a.hop = max(0, a.hop - dt / (a.run ? 0.19 : 0.33));
        const u = 1 - a.hop;
        a.x = a.x0 + (a.x1 - a.x0) * u;
        a.z = a.z0 + (a.z1 - a.z0) * u;
        a.y = sin(PI * u) * (a.run ? 8 : 11) * k;
        if (!a.hop) a.y = 0;
      }
    };
    v.draw = (x, w, h, t, dt) => {
      Object.assign(v, { w, h });
      const k = K(),
        s = sc(),
        barn = S.k.has(G(), 'barn'),
        fy = h * 0.8;
      if (!set) {
        set = 1;
        for (const a of q) a.x = home(a);
      }
      v.t += dt;
      const due = v.seq.filter(z => z[0] <= v.t);
      v.seq = v.seq.filter(z => z[0] > v.t);
      for (const z of due) z[1]();
      if (v.room) {
        /* somebody else's front room */
        x.drawImage(v.room(w, h), 0, 0);
        C.lamp = 1;
      } else if (barn) {
        x.drawImage(hall(w, h, 1), 0, 0);
        C.lamp = 1;
      } else C.room(x, hall(w, h, 0), w, { fy: round(h * 0.47), wx: round(w * 0.68) }, t);
      const Y = z => fy + z * h * 0.13,
        put = (im, X, y) => x.drawImage(im, round(X - im.width / 2), round(y - im.height)),
        k1 = round(k * 10) / 10,
        tun = tunnel(k1);
      const things = [
        { z: -0.92, f: () => v.room || put(tun, cx(), Y(-0.95) + 5 * k) },
        { z: -0.12, f: () => v.now === 'heap' || v.now === 'mount' || v.now === 'wash' || put(hay(k1), cx(), Y(-0.1)) }
      ];
      if (v.leaves)
        for (let i = 0; i < 9; i++)
          things.push({
            z: -0.4 + rnd(i, 1, 85) * 1.2,
            f: () => put(leaf(k1, i), cx() + (rnd(i, 2, 85) - 0.5) * w * 0.44, Y(-0.4 + rnd(i, 1, 85) * 1.2) + 3 * k)
          });
      v.board += (v.boardTo - v.board) * min(1, dt * 9);
      if (v.board > 0.02)
        things.push({
          z: 0.3,
          f: () => {
            const im = board(k1);
            x.fillStyle = 'rgba(18,13,24,.25)';
            x.fillRect(round(cx() - 12 * k), round(Y(0.3) - 3 * k), round(24 * k), round(5 * k));
            x.drawImage(im, round(cx() - im.width / 2), round(Y(0.3) - im.height - (1 - v.board) * h));
          }
        });
      if (v.spin) {
        v.spin += dt;
        q.forEach((a, i) => {
          const an = v.spin * (UI.set.calm ? 3.4 : 6.6) + i * PI;
          a.x = cx() + cos(an) * 30 * s;
          a.z = sin(an) * 0.42;
          a.dir = sin(an) > 0 ? -1 : 1;
          a.y = abs(sin(an * 2.4)) * 5 * k;
        });
      }
      for (const a of q) {
        step(a, dt);
        if (a.hide) continue;
        things.push({
          z: a.z + (a.up ? 0.02 : 0),
          f: () => {
            const u = 1 - a.hop,
              move = a.hop > 0 || v.spin,
              pose = move ? (v.spin ? (floor(t * 9 + a.i) % 2 ? 'hop1' : 'hop2') : u < 0.62 ? 'hop1' : 'hop2') : a.pose,
              fine = floor(t * 1.15 + a.i * 0.5) % 2,
              lean = !move && ['side', 'loaf'].includes(a.pose) && !a.flat && !a.nod ? LL.tilt(a.r) : 0,
              e = {};
            if (a.eyes && !move) e.eyes = a.eyes;
            if (!move && a.nod) e.nod = floor(t * (a.nod > 1 ? 5 : 7) + a.i) % 2 ? 6 : a.nod > 1 ? 3 : 4;
            else if (!move && pose === 'wash') e.nod = [0, 2, 0, -2][floor(t * 6) % 4];
            else if (!move && pose !== 'back' && fine) e.breath = pose === 'flop' ? 2 : 1.6;
            if (a.flat && pose !== 'hop1') e.flat = 1;
            if (lean) Object.assign(e, { tilt: lean });
            if (!e.eyes && !move && !a.flat && pose !== 'back' && floor(t * 7 + a.i * 19) % 37 === 0) e.eyes = 'half';
            const im =
                C.big([a.r.coat, lean ? 'front' : pose], s, 0, 0) && C.big([a.r.coat, lean ? 'front' : pose, 0, e], s),
              jx = a.jit && floor(t * 16) % 3 === 0 ? 1 : 0;
            if (a.y || a.up) im.lift = 0;
            C.sit(
              x,
              im,
              a.x + jx,
              Y(a.z),
              s,
              a.dir < 0 && !['front', 'back', 'stand', 'wash'].includes(pose),
              a.y + a.up
            );
          }
        });
      }
      things.sort((a, b) => a.z - b.z).forEach(z => z.f());
      if (v.cloud) {
        for (let i = 0; i < 9; i++) {
          const an = t * 5 + (i * PI * 2) / 9,
            r1 = (16 + 6 * sin(t * 12 + i)) * k;
          x.fillStyle = i % 2 ? '#e9e0d0' : '#cfc4b4';
          x.beginPath();
          x.arc(round(cx() + cos(an) * 26 * k), round(Y(0) - 26 * k + sin(an) * 14 * k), r1, 0, 7);
          x.fill();
        }
      }
      v.fx = v.fx.filter(f => (f.l -= dt) > 0);
      for (const f of v.fx) {
        if (f.k === 'heart') {
          f.y -= 20 * k * dt;
          put(
            pic('bdh', () => LL.heart()),
            f.x + sin(f.y / 7) * 3,
            Y(0) + f.y
          );
        } else if (f.k === 'tuft') {
          f.y = min(0, f.y + 11 * k * dt);
          f.x += (f.vx || 0) * dt + sin(t * 2.5) * 0.4;
          x.globalAlpha = min(1, f.l);
          put(tuft(k1, f.c), f.x, Y(0.5) + f.y);
          x.globalAlpha = 1;
        } else {
          f.y -= 12 * k * dt;
          put(
            soft('w' + f.t, LL.width(f.t) + 4, 13, p => LL.text(p, f.t, 2, 2, '#fff2b0')),
            f.x,
            Y(0) + f.y
          );
        }
      }
    };
    return v;
  });

  /* ---------- the meeting ---------- */
  P.meet = b => {
    const g = G(),
      l = two(b),
      m = S.meetStart(g, b),
      run = M.run,
      sc = scene(l),
      word = [];
    let q,
      text = '',
      was = '',
      busy = 0,
      done;
    const over = new Promise(r => (done = r)),
      R = id => S.rabbit(g, id),
      line = q => {
        const L = D.MEETS[q.k].see,
          i = next(q.k, L);
        q.v = i;
        return says(L[i], R(q.a), R(q.b));
      },
      on = () => run === M.run && C.on === me,
      show = () => on() && C.ui(ui());
    const ui = () => {
      const b1 = (k, t, c = '') => `<button class="${c}" data-c="${k}">${t}</button>`,
        end = q && q.k === 'enough';
      return `<div class="c-tl"><div class="nm"><b>${WORDS.bond.meets(l[0].name, l[1].name)}</b></div>${was ? `<p class="say1 soft-t">${was}</p>` : ''}<p class="say1">${text}</p></div><div class="c-br">${
        end
          ? b1('home', WORDS.bond.takeHome)
          : q && q.k === 'settle'
            ? b1('out', WORDS.bond.boardOut)
            : b1('leave', WORDS.bond.leaveBe) + b1('greens', WORDS.bond.greens) + b1('board', WORDS.bond.board)
      }</div>${end ? '' : `<div class="c-bl">${b1('stop', WORDS.bond.thatllDo, 'soft')}</div>`}`;
    };
    const beat = () => {
      q = S.meetNext(g, b, m);
      text = line(q);
      sc.gap(m.gap);
      sc.boardTo = m.board ? 1 : 0;
      sc.do(q.k, q.a, q.v);
      show();
    };
    const act = async k => {
      if (busy || !on()) return;
      const z = S.meetDo(g, b, m, k),
        a = R(q.a),
        o = R(q.b),
        ph = D.MEETS[q.k].ph;
      if (z.did && ph && S.learnWord(g, ph, a)) word.push(D.PHRASE[ph].n);
      if (k === 'greens') {
        sc.leaves = 1;
        A.play('hay');
      } else if (k === 'board' || k === 'out') A.play('door');
      if (z.k === 'fight') {
        busy = 1;
        was = '';
        text = D.MEETDO.fight[0];
        sc.do('fight', q.a);
        show();
        document.querySelectorAll('#close button').forEach(x => (x.disabled = true));
        await UI.wait(3000);
        return end(z.first);
      }
      if (z.k === 'stop') return end();
      const T1 = D.MEETDO[z.k] || (D.MEETS[z.k] || {}).means || [];
      was = T1.length ? says(T1[next('m' + z.k, T1)], a, o) : '';
      if (z.did) A.play('heart');
      /* the first ear anybody washes, and the first time two of them go over together. Everything stops for it */
      if ((z.did === 'wash' || z.did === 'heap') && LL.Held.due(z.did)) {
        busy = 1;
        await hold(z.did);
        if (!on()) return done();
        busy = 0;
      }
      if (z.same) {
        text = line(q);
        return show();
      }
      if (q.k === 'guard' && z.k !== 'passed') was += ' ' + says(D.MEETDO.guards[0], a, o);
      beat();
    };
    const hold = async k => {
      const h = LL.Held.start();
      C.ui('');
      /* they might still be on their way over */
      for (let i = 0; i < 25 && !h.past && !sc.still(); i++) await h.wait(100);
      h.to(...sc.spot(), 1.7, 1500);
      await h.wait(1400);
      if (k === 'heap') {
        if (!h.past) A.play('thump', 0.45);
        sc.over();
        await h.wait(2600);
      } else
        for (let i = 0; i < 3 && !h.past; i++) {
          A.play('brush1', 0.3);
          await h.wait(900);
        }
      await h.end();
    };
    const end = async fought => {
      busy = 1;
      if (!on()) return done();
      W.min = max(W.min, g.min);
      const z = S.meetEnd(g, b, m, fought);
      M.save();
      if (!(await C.close(() => W.refresh()))) return done();
      if (z.k === 'fight') await fight(z);
      else if (z.k === 'mend') await P.mendDone(l, z);
      else await result(b, l, z, m, word);
      done();
    };
    const me = {
      id: 'meet',
      cls: 'meetup',
      inside: 1,
      help: 'bond',
      weather: S.weather(g).k,
      ui,
      draw: (x, w, h, t, dt) => sc.draw(x, w, h, t, min(dt, 0.05)),
      act: () => q && act(q.k === 'enough' ? 'stop' : q.k === 'settle' ? 'out' : 'leave'),
      back: () => q && act('stop'),
      on: {
        leave: () => act('leave'),
        greens: () => act('greens'),
        board: () => act('board'),
        out: () => act('out'),
        stop: () => act('stop'),
        home: () => act('stop')
      },
      /* for the tests and the pretend players */
      scene: sc,
      get now() {
        return { q, m, busy };
      }
    };
    sc.gap(m.gap);
    q = S.meetNext(g, b, m);
    text = line(q);
    C.open(me).then(ok => (ok && on() ? sc.do(q.k, q.a, q.v) : done()));
    return over;
  };
  const result = async (b, l, z, m, word) => {
    const g = G(),
      know = m.new.map(([id, k]) => {
        const r = S.rabbit(g, id);
        return S.say(D.LIKE[k][S.like(r)[k]][1], r);
      });
    A.play(z.k === 'ready' ? 'trophy' : z.k === 'no' ? 'sad' : z.k === 'rest' ? 'yes' : 'good');
    const h = UI.open({
      title: {
        ready: WORDS.bond.wentReady,
        no: WORDS.bond.wentNo,
        rest: WORDS.bond.wentRest,
        fine: WORDS.bond.wentWell
      }[z.k],
      icon: z.k === 'no' ? 'heart0' : 'heart4',
      w: 48,
      help: 'bond',
      html: `<div class="cols"><div class="gap"><div class="stage"></div>${know.length ? `<p class="soft-t">${WORDS.bond.nowYouKnow} ${know.join(' ')}</p>` : ''}${word.map(n => `<p class="know1">${icon('talk', 0.8)} ${WORDS.newcomers.inYourPhrasebook(n)}</p>`).join('')}</div><div class="gap"><p>${WORDS.bond.fromTo(hops(z.from), hops(z.gap))}</p>${
        z.k === 'no'
          ? `<p>${WORDS.bond.notToBe}</p>${['share', 'mix', 'calm'].includes(z.why) ? '' : `<p>${D.MATCH[z.why]}</p>`}<p class="soft-t">${WORDS.bond.nowYouKnow} ${l.map(r => `${r.name}: ${low(D.MATE[r.mate])}.`).join(' ')}</p>`
          : `${done3(b)}<p>${z.k === 'ready' ? WORDS.bond.readySay : z.k === 'rest' ? WORDS.bond.restUntil(S.dayName(b.rest)) : WORDS.bond.sameAgain}</p>`
      }</div></div>`,
      foot:
        z.k === 'ready'
          ? btn('ok', WORDS.bond.later, '', 'soft') +
            btn('in', WORDS.bond.moveThemIn, S.moveNoIn(g, b), '', S.moveNoIn(g, b) ? 'disabled' : '')
          : btn('ok', WORDS.bond.right),
      on: { ok: () => h.close(0), in: () => h.close(1) }
    });
    const st = stage(h.pan.querySelector('.stage'), l, 'run');
    st.gap = st.want = z.k === 'no' ? 40 : min(56, z.gap * 14) - 12;
    st.all(z.k === 'ready' ? 'flop' : z.k === 'no' ? 'back' : z.gap < 2.5 ? 'loaf' : 'side');
    if (z.k === 'ready') st.love(6);
    if ((await h.wait) === 1) await moveIn(b);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
