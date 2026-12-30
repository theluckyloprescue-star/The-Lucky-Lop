/* The Lucky Lop: Sundays, as you see them. The paper on the mat and its pages, the envelopes on the desk, and the line under every price.
   The rules are in js/sunday.js, the words are in words/sunday.js, and the front-page pictures are in paperart.js */
(LL => {
  const { Px, rnd, INK } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    M = LL.Main,
    C = LL.Close,
    S = globalThis.Sim,
    D = globalThis.LD,
    { max, min, round, floor, sin, cos, PI } = Math,
    { pic, esc } = UI,
    { btn } = P.h,
    G = () => M.g,
    gbp = v => UI.gbp(v);

  /* ---------- the line under a price ---------- */
  P.h.leaves = (cost, tag = 'p', at) => {
    const g = G();
    if (!g || g.opening < 9 || !(cost > 0) || g.cash < cost) return '';
    const l = S.afterPaying(g, cost, at),
      a = gbp(floor(l.left)),
      b = gbp(l.due);
    return `<${tag} class="leaves ${l.short ? 'bad-t' : 'soft-t'}">${l.today ? WORDS.sunday.leavesToday(a, b) : WORDS.sunday.leaves(a, b)}${l.vet > 0 ? WORDS.sunday.andTheVet(gbp(l.vet)) : ''}</${tag}>`;
  };
  /* what it'll add to a week's bills, or take off them */
  P.h.adds = k => {
    const x = S.adds(G(), k);
    return !x.a
      ? ''
      : `<p class="soft-t">${x.a < 0 ? WORDS.sunday.saves(gbp(-x.a), x.back) : x.pen ? WORDS.sunday.addsPen(gbp(x.a)) : WORDS.sunday.adds(gbp(x.a))}</p>`;
  };

  /* ---------- in the office: the paper on the mat, and the post on the desk ---------- */
  LL.MAT = [262, 251];
  LL.POST = [215, 111];
  const folded = () => {
    const p = new Px(34, 16);
    p.rect(1, 3, 31, 11, '#efe7d3');
    p.rect(1, 3, 31, 1, '#fffdf4');
    p.rect(1, 12, 31, 2, '#cfc4a8');
    p.rect(30, 4, 2, 9, '#d8cdb2');
    p.rect(3, 5, 14, 2, '#3b3440');
    p.rect(3, 8, 12, 4, '#8d868b');
    p.rect(5, 9, 6, 2, '#625b66');
    for (let i = 0; i < 4; i++) p.rect(18, 5 + i * 2, 10 - (i % 2) * 2, 1, '#a9a08f');
    return p.outline(INK);
  };
  const pile = (n, red, nice) => {
    const p = new Px(28, 22);
    for (let i = 0; i < min(4, n); i++) {
      const x = 2 + (i % 2) * 2,
        y = 13 - i * 3,
        c = i === 0 && nice ? '#ffe3ee' : i === n - 1 && red ? '#f4b4a4' : i % 2 ? '#e8d6ae' : '#fffaf0';
      p.rect(x, y, 21, 7, INK);
      p.rect(x + 1, y + 1, 19, 5, c);
      p.rect(x + 1, y + 1, 19, 1, '#ffffff');
      p.rect(x + 3, y + 3, 7, 2, i % 2 ? '#c9b48a' : '#b9d3e6');
      p.rect(x + 16, y + 2, 3, 2, i === n - 1 && red ? '#c4453a' : '#4a90bd');
    }
    return p;
  };
  LL.mySunday = (g, put, spr) => {
    if (!g.sun) return;
    if (S.paperHere(g)) put(spr('mpaper', folded), LL.MAT[0], LL.MAT[1], 120.5);
    const n = S.onDesk(g);
    if (n) {
      const red = g.sun.on.some(e => e.late),
        nice = !!g.sun.card;
      put(
        spr('mpost' + [n, red, nice], () => pile(n, red, nice)),
        LL.POST[0],
        LL.POST[1],
        156.2
      );
    }
  };

  /* ---------- the paper ---------- */
  const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  P.paper = () =>
    new Promise(done => {
      const g = G(),
        q = S.paperSays(g);
      if (!q) return done();
      let side = 0;
      const first = S.readPaper(g),
        head = `<div class="gz-top"><span>${WORDS.sunday.week(q.n, SEASONS[S.season(g.sun.p.d)])}</span><b>${WORDS.sunday.thePaper}</b><span>${WORDS.sunday.noPrice}</span></div><p class="gz-strap">${WORDS.sunday.strap}</p>`,
        bit = (title, h, t, cls = '') =>
          `<section class="${cls}"><h4>${title}</h4>${h ? `<h5>${esc(h)}</h5>` : ''}<p>${esc(t)}</p></section>`;
      const front = () =>
          `${head}<div class="gz-front"><div class="gz-pic"></div><div class="gz-lead"><h3>${esc(q.h)}</h3>${q.t.map(t => `<p>${esc(t)}</p>`).join('')}</div></div><div class="gz-means"><section><h4>${WORDS.sunday.whatItMeans}</h4><p>${esc(q.does)}</p></section>${q.round ? `<section><h4>${WORDS.sunday.whatYouCanDo}</h4><p>${esc(q.round)}</p></section>` : ''}</div>`,
        inner = () =>
          `<div class="gz-in"><div>${`<section><h4>${WORDS.sunday.theWeek}</h4><div class="gz-w">${q.w
            .map((k, i) => `<span>${DAYS[i]}${pic(k)}</span>`)
            .join('')}</div></section>`}${q.after ? bit(WORDS.sunday.sinceLastWeek, ...q.after) : ''}${
            q.hint ? bit(WORDS.sunday.heard, ...q.hint) : ''
          }${!q.after || !q.hint ? bit(WORDS.sunday.small, '', q.small[0]) : ''}</div><div>${bit(WORDS.sunday.yourVillage, ...q.v, 'gz-v')}</div><div><section><h4>${WORDS.sunday.letters}</h4><p>${esc(q.l[0])}</p><p class="gz-by">${esc(q.l[1])}</p></section>${bit(WORDS.sunday.small, '', q.small[1])}</div></div>`;
      const foot = () =>
        side
          ? btn('turn', WORDS.sunday.backToTheFront, '', 'soft') + btn('close', WORDS.sunday.fold)
          : btn('close', WORDS.sunday.fold, '', 'soft') + btn('turn', WORDS.sunday.turnOver);
      const show = h => {
        const s = h.pan.querySelector('.gz-pic');
        if (s) s.append(UI.copy(LL.paperArt.pic(q.id), 1));
      };
      A.play('page');
      const h = UI.open({
        cls: 'gazette',
        title: null,
        help: 'paper',
        nobox: !first,
        w: 48,
        html: front(),
        foot: foot(),
        draw: (pan, me) => show(me || { pan }),
        on: {
          turn() {
            side = 1 - side;
            A.play('page');
            h.set({ html: side ? inner() : front(), foot: foot() });
          }
        },
        done() {
          W.refresh();
          UI.hud(1);
          M.save();
          done();
        }
      });
    });
  const SEASONS = ['spring', 'summer', 'autumn', 'winter'];

  /* ---------- the envelopes on the desk ---------- */
  const EW = 66,
    EH = 42;
  const small = (p, s, x, y, c, mid) => LL.text(p, s, mid ? x - (LL.width(s) >> 1) : x, y, c);
  /* the little sign on each one, so you know whose it is before you open it */
  const SIGN = {
    power(p, x, y) {
      p.oval(x, y, 7, 7, '#ffd400');
      for (const [a, b, w] of [
        [0, -5, 3],
        [-1, -4, 3],
        [-2, -3, 3],
        [-3, -1, 6],
        [-1, 0, 3],
        [-2, 1, 3],
        [-3, 3, 2]
      ])
        p.rect(x + a, y + b, w, 2, INK);
    },
    water(p, x, y) {
      p.oval(x, y + 2, 5, 5, '#4a90bd');
      for (let j = 0; j < 6; j++) p.rect(x - j * 0.6, y - 6 + j, 1 + j * 1.2, 1, '#4a90bd');
      p.oval(x - 2, y + 2, 1.4, 2, '#cfe8f7');
    },
    phone(p, x, y) {
      p.oval(x, y, 7, 7, '#ee4630');
      p.rect(x - 5, y - 3, 11, 3, '#fffaf0');
      p.rect(x - 5, y - 1, 3, 3, '#fffaf0');
      p.rect(x + 3, y - 1, 3, 3, '#fffaf0');
      p.rect(x - 2, y + 1, 5, 3, '#fffaf0');
    },
    rent(p, x, y) {
      /* he hasn't got a sign, so he's drawn a tractor */
      p.rect(x - 1, y - 6, 6, 1, '#4a5a7a');
      p.rect(x - 1, y - 6, 1, 6, '#4a5a7a');
      p.rect(x + 4, y - 6, 1, 6, '#4a5a7a');
      p.rect(x - 7, y - 1, 13, 1, '#4a5a7a');
      p.rect(x - 7, y - 1, 1, 4, '#4a5a7a');
      for (const [a, b, r] of [
        [3, 3, 4],
        [-6, 4, 2.6]
      ])
        for (let i = 0; i < 16; i++) p.set(x + a + cos((i / 8) * PI) * r, y + b + sin((i / 8) * PI) * r, '#4a5a7a');
    },
    van(p, x, y) {
      p.rect(x - 8, y - 4, 11, 8, '#2f7a4c');
      p.rect(x + 3, y - 1, 5, 5, '#2f7a4c');
      p.rect(x + 3, y - 1, 3, 2, '#cfe8f7');
      p.oval(x - 4, y + 4, 2, 2, INK);
      p.oval(x + 4, y + 4, 2, 2, INK);
    },
    places(p, x, y) {
      for (let j = 0; j < 5; j++) p.rect(x - 1 - j * 1.5, y - 6 + j, 3 + j * 3, 1, '#a93325');
      p.rect(x - 6, y - 1, 13, 7, '#c98d5a');
      p.rect(x - 1, y + 1, 3, 5, '#5a3d31');
    },
    wages(p, x, y) {
      p.oval(x, y, 6.4, 6.4, '#cf9d17');
      p.oval(x - 0.4, y - 0.4, 5, 5, '#ffd400');
      small(p, '£', x, y - 5, '#8a5a12', 1);
    },
    home(p, x, y) {
      for (const q of [-3, 3]) p.oval(x + q, y - 2, 3.6, 3.4, '#ee4630');
      for (let j = 0; j < 7; j++) p.rect(x - 6 + j, y - 1 + j, 13 - j * 2, 1, '#ee4630');
      p.oval(x - 4, y - 3, 1.2, 1, '#ffffff');
    }
  };
  const PAPERS = {
    power: ['#fffaf0', '#e2d9c4'],
    water: ['#eaf4fa', '#c9dbe6'],
    phone: ['#fffaf0', '#e2d9c4'],
    rent: ['#d8b98a', '#b9986a'],
    van: ['#eef4ea', '#cfdcc8'],
    places: ['#fffaf0', '#e2d9c4'],
    wages: ['#d9b27a', '#b98f56'],
    home: ['#ffe9f0', '#f0c4d2']
  };
  /* one envelope. how: 0 shut, 1 with its flap up */
  const envelope = (e, how) => {
    const [a, b] = PAPERS[e.k],
      p = new Px(EW + 4, EH + 22),
      y = 18;
    if (how) {
      /* the flap, open */
      for (let j = 0; j < 16; j++) p.rect(2 + j * 2, y - 1 - j, EW - j * 4, 1, j % 3 ? b : a);
      p.rect(3, y, EW - 2, 6, '#6b5a4a');
    }
    p.rect(2, y, EW, EH, a);
    if (how) p.rect(2, y, EW, 4, '#7d6a56');
    p.rect(2, y + EH - 2, EW, 2, b);
    p.rect(EW, y, 2, EH, b);
    if (!how) {
      p.rect(2, y, EW, 1, '#ffffff');
      for (let j = 0; j < 14; j++) {
        p.rect(3 + j * 2.2, y + 1 + j, 2, 1, b);
        p.rect(EW - j * 2.2, y + 1 + j, 2, 1, b);
      }
    }
    if (e.k === 'home') {
      /* somebody's written it by hand, and there's a stamp */
      for (const [x, j, w] of [
        [10, 20, 26],
        [12, 26, 20],
        [10, 32, 23]
      ])
        for (let i = 0; i < w; i++) if ((i * 7) % 9 > 1) p.set(x + i, y + j + sin(i * 0.9) * 0.9, '#7a4a8a');
      p.rect(EW - 18, y + 16, 14, 17, '#ffffff');
      p.rect(EW - 17, y + 17, 12, 15, '#ffb3c8');
      SIGN.home(p, EW - 11, y + 24);
    } else {
      if (e.k !== 'rent') {
        p.rect(8, y + 22, 29, 13, b);
        p.rect(9, y + 23, 27, 11, '#d5e3ec');
        for (const j of [25, 28, 31]) p.rect(12, y + j, 18 - (j % 3) * 3, 1, '#7f8ba0');
      } else small(p, 'You', 12, y + 22, '#4a5a7a');
      SIGN[e.k](p, EW - 13, y + 26);
    }
    if (e.late) {
      p.rect(2, y, EW, 3, '#d9402e');
      p.rect(2, y + EH - 3, EW, 3, '#d9402e');
      p.line(10, y + 39, 34, y + 36, '#d9402e');
      p.line(10, y + 38, 34, y + 35, '#d9402e');
    }
    return p.outline(INK);
  };
  const stamp = (t, c) => {
    const w = LL.width(t) + 8,
      p = new Px(w, 15);
    p.rect(0, 0, w, 15, c);
    p.rect(2, 2, w - 4, 11, '#fff6e6');
    small(p, t, 4, 2, c);
    /* it never prints quite evenly, but only the edge suffers */
    for (let i = 0; i < 9; i++) {
      const x = floor(rnd(i, 1, 6) * w),
        y = i % 2 ? 0 : 14;
      p.d[(y * w + x) * 4 + 3] = 0;
    }
    return p;
  };
  /* the top of the desk, with the lamp on */
  const deskTop = (w, h) => {
    const p = new Px(w, h);
    LL.planks(p, 0, 0, w, h, ['#5a3a2a', '#83553c', '#9c6a4a', '#b3805a'], 0, 27);
    for (let i = 9; i > 0; i--) p.oval(w * 0.34, h * 0.5, w * 0.07 * i, h * 0.11 * i, '#ffd98a', 0.035);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const d = Math.hypot((x - w * 0.4) / (w * 0.72), (y - h * 0.5) / (h * 0.86));
        if (d > 0.55) p.set(x, y, '#1c1020', min(0.5, (d - 0.55) * 0.9));
      }
    /* a mug, from above, and the ring it left last week */
    const X = round(w * 0.5),
      Y = 26;
    for (let i = 0; i < 60; i++) p.set(X - 40 + cos(i / 9.5) * 11, Y + 6 + sin(i / 9.5) * 10, '#5a3a2a', 0.5);
    p.oval(X + 3, Y + 4, 16, 15, '#1c1020', 0.35);
    p.rect(X + 11, Y - 3, 10, 7, INK);
    p.rect(X + 11, Y - 2, 8, 5, '#4a90bd');
    p.oval(X, Y, 14, 13, INK);
    p.oval(X, Y, 13, 12, '#4a90bd');
    p.oval(X - 1, Y - 1, 12, 11, '#8fd6f5');
    p.oval(X, Y, 10, 9, '#5a3426');
    p.oval(X - 3, Y - 3, 4, 2.4, '#9a6644');
    return p;
  };
  /* a tear-off calendar: the number of the week, and a picture for the time of year */
  const calendar = (n, se) => {
    const p = new Px(52, 56);
    p.rect(3, 6, 48, 50, '#1c1020', 0.35);
    p.rect(1, 3, 48, 50, INK);
    for (let i = 0; i < 3; i++) p.rect(2, 50 - i, 46, 1, i % 2 ? '#d8ccae' : '#fffaf0');
    p.rect(2, 4, 46, 46, '#fffaf0');
    p.rect(2, 4, 46, 11, '#c4453a');
    p.rect(2, 4, 46, 1, '#e0705c');
    small(p, 'WEEK', 25, 5, '#ffffff', 1);
    const t = '' + n,
      q = new Px(LL.width(t) + 2, 12);
    LL.text(q, t, 0, 0, INK);
    for (let y = 0; y < 12; y++)
      for (let x = 0; x < q.w; x++) if (q.d[(y * q.w + x) * 4 + 3]) p.rect(17 - q.w + x * 2, 17 + y * 2, 2, 2, INK);
    const X = 36,
      Y = 28;
    if (se === 0) {
      for (let i = 0; i < 6; i++) p.oval(X + cos((i * PI) / 3) * 4, Y + sin((i * PI) / 3) * 4, 2.6, 2.6, '#f3a6c4');
      p.oval(X, Y, 2.4, 2.4, '#ffd400');
      p.rect(X, Y + 6, 1, 8, '#2f7a4c');
      p.oval(X + 3, Y + 11, 2.6, 1.4, '#6cb36a');
    } else if (se === 1) {
      p.oval(X, Y + 2, 5, 5, '#ffd400');
      for (let i = 0; i < 8; i++) p.rect(X + cos((i * PI) / 4) * 8, Y + 2 + sin((i * PI) / 4) * 8, 2, 2, '#f0a020');
    } else if (se === 2) {
      p.oval(X, Y + 1, 5, 6, '#e08a2c');
      p.line(X - 4, Y + 10, X + 3, Y - 4, '#8a4a1c');
      p.oval(X + 5, Y + 9, 3, 2.4, '#c4453a');
    } else {
      for (let i = 0; i < 3; i++)
        p.line(
          X - cos((i * PI) / 3) * 7,
          Y + 3 - sin((i * PI) / 3) * 7,
          X + cos((i * PI) / 3) * 7,
          Y + 3 + sin((i * PI) / 3) * 7,
          '#4a90bd'
        );
      p.oval(X, Y + 3, 2, 2, '#8fd6f5');
    }
    for (const x of [13, 37]) {
      p.rect(x, 0, 3, 8, INK);
      p.rect(x + 1, 1, 1, 6, '#c6cedb');
    }
    return p;
  };

  LL.sundayArt = { envelope, calendar };

  C.bills = () =>
    new Promise(done => {
      const g = G(),
        run = M.run,
        s = g.sun,
        n0 = S.weekOf(g.day);
      /* everything that was there when you sat down keeps its own place */
      const l = [...s.on.map(e => ({ e })), ...(s.card ? [{ e: { k: 'home', a: s.card.a, card: s.card } }] : [])];
      let cur = l[0],
        since = 0,
        ended = 0,
        turned = 0;
      const o = { id: 'bills', cls: 'bills', help: 'sunday' };
      const left = () => l.filter(x => !x.st),
        bills = () => left().filter(x => x.e.k !== 'home'),
        sum = () => bills().reduce((n, x) => n + x.e.a, 0);
      const card = () => {
        if (!cur)
          return `<div class="b-card"><h3>${WORDS.sunday.allOpened}</h3><p class="big">${WORDS.sunday.newWeek(n0)}</p><p class="soft-t">${WORDS.sunday.startsNow}</p><div class="b-foot">${C.btn('go', S.calDue(g) ? WORDS.weeks.putLastWeekUp : g.aimOpts ? WORDS.sunday.nowTheWeek : 'Done')}</div></div>`;
        const e = cur.e;
        if (e.k === 'home')
          return `<div class="b-card nice"><div class="b-head"><h3>${WORDS.sunday.newFamilies}</h3><b class="good-t">${gbp(e.a)}</b></div><p>${esc(S.cardSays(g, e.card))}</p><div class="b-foot">${C.btn('take', WORDS.sunday.putIt(gbp(e.a)))}</div></div>`;
        const no = S.waitNo(g, e),
          after = g.cash - e.a;
        return `<div class="b-card ${e.late ? 'red' : ''}"><div class="b-head"><h3>${D.BILLS[e.k].n}</h3><b>${gbp(e.a)}</b></div><p>${esc(S.billSays(g, e))}</p>${e.late ? `<p class="bad-t">${WORDS.sunday.red}</p>` : ''}<p class="${after < 0 ? 'bad-t' : 'soft-t'}">${after < 0 ? WORDS.sunday.owes(gbp(round(-after))) : WORDS.sunday.after(gbp(floor(after)))}</p><div class="b-foot">${C.btn('pay', WORDS.sunday.payIt(gbp(e.a)))}${`<button class="soft" data-c="wait" ${no ? 'disabled' : ''}>${no || WORDS.sunday.leaveIt}</button>`}</div></div>`;
      };
      o.ui = () =>
        `<div class="c-tl">${cur ? `<button class="soft" data-c="later">${WORDS.sunday.notNow}</button>` : ''}<p class="plaque">${gbp(round(g.cash))}</p></div>${
          bills().length > 1
            ? `<div class="b-all"><button class="soft" data-c="all">${WORDS.sunday.payAll(gbp(sum()))}</button></div>`
            : ''
        }${card()}`;
      const show = () => {
        since = 0;
        C.ui(o.ui());
      };
      const next = () => {
        cur = left()[0] || null;
        if (!cur && !turned) {
          turned = 0.001;
          A.play('page');
        }
        show();
      };
      const settle = (x, st) => {
        x.st = st;
        x.t = 0;
      };
      /* where each one lies */
      const at = (i, w, h) => {
        const wide = min(w * 0.56, 300),
          cols = l.length > 4 ? 3 : 2,
          rows = Math.ceil(l.length / cols),
          gx = min(EW + 14, (wide - 10) / cols),
          gy = min(EH + 12, (h - 78) / rows),
          c = i % cols,
          r = floor(i / cols);
        return [
          round(w * 0.045 + 62 + c * gx + EW / 2 + (r % 2) * 5 - (l.length > 4 ? 26 : 0) + (rnd(i, 3) - 0.5) * 6),
          round(h - max(24, (h - 78 - rows * gy) * 0.4) - (rows - 1 - r) * gy + (rnd(i, 4) - 0.5) * 4),
          (rnd(i, 5) - 0.5) * 0.09
        ];
      };
      o.draw = (x, w, h, t, dt) => {
        since += dt;
        x.drawImage(
          W.spr('desk' + w + 'x' + h, () => deskTop(w, h)),
          0,
          0
        );
        /* the calendar. The page comes off once everything's been seen to */
        const cx = round(w * 0.045) + 70,
          cy = 14,
          cal = k => W.spr('cal' + [k, S.season(k * 7 - 6)], () => calendar(k, S.season(k * 7 - 6)));
        x.drawImage(cal(n0), cx, cy);
        if (turned < 1) {
          if (turned) turned = UI.set.calm ? 1 : min(1, turned + dt * 1.5);
          x.save();
          x.globalAlpha = 1 - turned * turned;
          x.translate(cx + turned * 34, cy - turned * 6 + turned * turned * 70);
          x.rotate(turned * 0.7);
          x.drawImage(cal(max(1, n0 - 1)), 0, 0);
          x.restore();
        }
        l.forEach((q, i) => {
          if (q === cur) return;
          one(x, q, i, w, h, dt);
        });
        if (cur) one(x, cur, l.indexOf(cur), w, h, dt);
      };
      const one = (x, q, i, w, h, dt) => {
        const [X, Y, a] = at(i, w, h),
          on = q === cur,
          u = on ? min(1, since * 6) : 0,
          open = on || q.seen;
        if (on) q.seen = 1;
        const c = W.spr('env' + [q.e.k, !!q.e.late, !!(open && !q.st)], () => envelope(q.e, open && !q.st));
        x.save();
        x.translate(X, Y - u * 7);
        x.rotate(on ? a * (1 - u) : a);
        x.fillStyle = 'rgba(20,10,22,.32)';
        x.fillRect(round(-EW / 2 + 3), round(-EH + 5 + u * 4), EW, EH);
        /* the letter, coming out of the top */
        if (open && !q.st) {
          const k = on ? round(min(1, since * 4) * 16) : 10;
          x.fillStyle = INK;
          x.fillRect(-EW / 2 + 6, -EH - k - 1, EW - 12, k + 8);
          x.fillStyle = '#fffdf6';
          x.fillRect(-EW / 2 + 7, -EH - k, EW - 14, k + 8);
          x.fillStyle = q.e.late ? '#d9402e' : '#a9b3c6';
          for (let j = 0; j < 3; j++) if (k > 4 + j * 4) x.fillRect(-EW / 2 + 11, -EH - k + 3 + j * 4, 30 - j * 7, 1);
        }
        x.drawImage(c, round(-c.width / 2), round(-c.height + 2));
        if (q.st) {
          q.t = min(1, q.t + dt * 5);
          const st = W.spr('stamp' + q.st, () =>
              q.st === 'paid'
                ? stamp(WORDS.sunday.paid, '#c4453a')
                : q.st === 'took'
                  ? stamp(WORDS.sunday.thanks, '#2f7a4c')
                  : stamp(WORDS.sunday.waiting, '#3a5a8a')
            ),
            z = 1 + (1 - q.t) * 1.2;
          x.globalAlpha = q.t;
          x.rotate(-a);
          x.drawImage(
            st,
            round((-st.width * z) / 2),
            round(-EH / 2 - 5 - (st.height * (z - 1)) / 2),
            st.width * z,
            st.height * z
          );
        }
        x.restore();
      };
      const pay = x => {
        S.payBill(g, x.e);
        settle(x, 'paid');
      };
      const end = async () => {
        if (ended) return;
        ended = 1;
        M.save();
        /* last week's picture goes up on the calendar. It's on the wall right next to you, so it's straight from one to the other */
        if (!S.onDesk(g) && S.calDue(g)) await P.weeks();
        else await C.close(() => W.refresh());
        if (run === M.run && !S.onDesk(g) && g.aimOpts) {
          await P.aims();
          if (run === M.run && g.aim)
            UI.toast(WORDS.sunday.newWeek(n0) + ': ' + S.aimText(g.aim) + '.', { pic: 'star' });
        }
        done();
      };
      o.on = {
        pay() {
          if (!cur) return;
          pay(cur);
          A.play('stamp');
          M.save();
          next();
        },
        wait() {
          if (!cur || !S.waitBill(g, cur.e)) return;
          settle(cur, 'wait');
          A.play('page');
          UI.toast(WORDS.sunday.leftIt(D.BILLS[cur.e.k].n), { pic: 'post' });
          M.save();
          next();
        },
        all() {
          for (const x of bills()) pay(x);
          A.play('stamp');
          M.save();
          next();
        },
        take() {
          if (!cur) return;
          S.takeCard(g);
          settle(cur, 'took');
          A.play('coin');
          M.save();
          next();
        },
        later: end,
        go: end
      };
      o.act = () => (!cur ? end() : cur.e.k === 'home' ? o.on.take() : o.on.pay());
      o.back = end;
      o.up = (x, y, tap) => {
        if (!tap) return;
        const { w, h } = W.view;
        l.forEach((q, i) => {
          const [X, Y] = at(i, w, h);
          if (q.st || Math.abs(x - X) > EW / 2 + 4 || y < Y - EH - 8 || y > Y + 6 || q === cur) return;
          cur = q;
          A.play('page');
          show();
        });
      };
      A.play('page');
      C.open(o);
    });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
