/* The Lucky Lop: keeping friends friends, and Lorna. How a pair are getting on and what you can do about it, the warnings, and her phone call, her visits and the photo she sends every evening.
   The rules are in js/ties.js. What everybody says is in words/ties.js, and the buttons are in words/screens/ties.js */
(LL => {
  const { Px, INK, rnd } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    { round, max, min, floor, hypot } = Math,
    G = () => M.g,
    { btn, row, stage } = P.h,
    { gbp, pic } = UI,
    art = C.art,
    who = l => M.who(l),
    wait = ms => new Promise(r => setTimeout(r, ms)),
    two = t => [S.rabbit(G(), t.a), S.rabbit(G(), t.b)],
    next = (k, l) => l[S.k.deal(G(), 'ti_' + k, l.length)],
    /* {a} and {b}, and whose ears they are. Whoever started it comes first */
    says = (t, a, b) => {
      const o = { a: a.name, b: b.name };
      for (const [k, r] of [
        ['a', a],
        ['b', b]
      ]) {
        o['p' + k] = r.sex === 'boy' ? 'his' : 'her';
        o['h' + k] = r.sex === 'boy' ? 'him' : 'her';
      }
      return t.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? _);
    },
    /* whoever started it, and the other one */
    order = t => {
      const [x, y] = two(t);
      return t.wob && t.wob.by === y.id ? [y, x] : [x, y];
    },
    say = (t, l) => says(t, ...l),
    /* how they'd be sitting: friends, or 1 to 4 */
    sit = (st, n) => {
      st.gap = st.want = [-14, 6, 26, 40, 46][n];
      if (n < 1) st.all('flop');
      else if (n === 1) st.pose = ['side', 'loaf'];
      else if (n === 2) st.pose = ['munch', 'half'];
      else if (n === 3) st.pose = ['side', 'back'];
      else st.all('back');
      if (n > 2) st.flip = [1, 0];
    };

  /* ---------- how they're getting on ---------- */
  P.tieSay = r => {
    const w = S.wobOf(G(), r);
    return w ? WORDS.ties.which[w.w] : WORDS.ties.bestFriends;
  };
  LL.P.bowl2 = () => LL.T.water(1);
  LL.P.tunnel = () => LL.T.tunnel();
  LL.P.meetrug = () =>
    LL.thing(26, 16, p => {
      p.oval(13, 8, 12, 7, '#8f3f47');
      p.oval(13, 8, 10, 5.6, '#e9cf9c');
      p.oval(13, 8, 9, 4.8, '#c46a5c');
      for (const [x, c, d] of [
        [8.5, '#f4ead2', 1],
        [17.5, '#8a6a4c', -1]
      ]) {
        p.oval(x, 9.5, 3.4, 2.6, c);
        p.oval(x + d * 2, 7.4, 1.9, 1.8, c);
        p.rect(x + d * 1.2 - 0.5, 3, 1, 4, c);
        p.rect(x + d * 2.8 - 0.5, 3, 1, 4, c);
      }
    });
  LL.P.blanket = () =>
    LL.thing(22, 16, p => {
      p.rect(2, 4, 18, 11, '#c65b4a');
      for (let i = 0; i < 4; i++) p.rect(2, 5 + i * 3, 18, 1, ['#e9b44c', '#8f3a35', '#f4ead2', '#8f3a35'][i]);
      for (const x of [6, 12]) p.rect(x, 4, 1, 11, '#8f3a35', 0.6);
      p.rect(2, 2, 18, 3, '#dd7a63');
      p.rect(2, 2, 18, 1, '#f0a287');
      for (let i = 0; i < 9; i++) p.rect(2 + i * 2, 14, 1, 2, '#f4ead2');
    });
  P.tieLine = r => {
    const t = S.tie(G(), r);
    return say(D.WOB[t.wob.w][t.wob.i || 0], order(t));
  };
  /* tab: 'now' for how they are and what they need, or 'all' for everything you could try. was: what came of the last thing you did */
  P.tie = (id, h, back, was = '', tab = 'now') => {
    const g = G(),
      r = S.rabbit(g, id),
      t = r && S.tie(g, r);
    if (!t) return back();
    const l = order(t),
      w = t.wob,
      ail = l.find(r => S.ails(r).length),
      one = !['A', 'B', 'C', 'D', 'E'].includes(l[0].pen),
      /* what came of whatever you just did */
      did = z => {
        if (!z) return P.tie(id, h, back);
        A.play(z.ok ? 'good' : 'page');
        W.min = max(W.min, g.min);
        M.save();
        W.refresh();
        P.tie(id, h, back, cameOf(t, l, z));
      },
      ROW = {
        vet: c =>
          row(
            'vet',
            '',
            WORDS.ties.vet,
            ail ? WORDS.poorly.ringRebecca : gbp(S.lookCost(g)),
            ail ? '' : S.lookNo(g, t),
            { pic: 'phone', c }
          ),
        pen: c => (one ? row('move', '', WORDS.ties.move, WORDS.ties.moveNote, '', { pic: 'house', c }) : ''),
        bowl: c => row('bowl', '', WORDS.ties.bowl, gbp(S.EXTRA.bowl), S.extraNo(g, t, 'bowl'), { pic: 'bowl2', c }),
        hide: c =>
          row('hide', '', WORDS.ties.hide, gbp(S.EXTRA.hide), S.extraNo(g, t, 'hide'), { pic: 'tunnel', s: 0.8, c }),
        calm: c => row('calm', '', WORDS.ties.calm, WORDS.ties.calmNote, S.calmNo(g, t), { pic: 'blanket', c }),
        sit: c => row('sit', '', WORDS.ties.sit, WORDS.ties.sitNote, S.nearNo(g, t), { pic: 'heart2', c }),
        meet: c =>
          row('meet', '', WORDS.ties.meet, WORDS.ties.meetNote(w.met, 2), S.tieMeetNo(g, t), { pic: 'meetrug', c })
      },
      /* once you've found out what it is, whatever's left to do is a button, and what's done is a tick */
      need = () =>
        S.wobNeeds(g, t)
          .map(x =>
            x.ok
              ? `<div class="line2 tight">${pic('tick')}<span class="grow good-t">${x.k === 'meet' ? WORDS.ties.needs.meet(x.n, x.of) : WORDS.ties.needs[x.k]}</span></div>`
              : x.cause && !w.know
                ? row('watch', '', WORDS.ties.watch, WORDS.ties.watchNote, '', { pic: 'eye', c: '' })
                : ROW[x.k]('')
          )
          .join(''),
      all = w
        ? ['calm', 'sit', 'bowl', 'hide', 'vet', 'meet', 'pen'].map(k => ROW[k]('soft')).join('') +
          (w.w > 1 && S.lornaKnown(g)
            ? row(
                'lorna',
                '',
                WORDS.ties.lorna,
                WORDS.ties.lornaNote + '. ' + gbp(S.LORNA.mend),
                S.lornaNo(g, ...l, 'mend'),
                { img: UI.face('lorna', 0.5) }
              )
            : '')
        : ROW.bowl('soft') + ROW.hide('soft') + ROW.sit('soft') + ROW.pen('soft'),
      say1 =
        was ||
        (w
          ? `<p class="big">${say(D.WOB[w.w][w.i || 0], l)}</p><p>${say(w.know ? D.WHYWOB[w.part] : D.CLUE[w.part][w.clue] || D.CLUE[w.part][0], l)}</p>`
          : `<p class="big">${say((L => L[(g.day + l[0].name.length) % L.length])(D.PALS.filter(x => t.bowl || !/bowl/.test(x))), l)}</p>`),
      tabs = w
        ? `<div class="tabs">${[
            ['now', WORDS.ties.tabNow],
            ['all', WORDS.ties.tabAll]
          ]
            .map(([k, n]) => `<button data-a="tab" data-v="${k}" class="grow ${tab === k ? 'on' : ''}">${n}</button>`)
            .join('')}</div>`
        : '';
    h.set({
      title: who(l),
      icon: w ? 'heart0' : 'heart4',
      help: w ? 'wob' : 'keep',
      head: w ? `<span class="plaque ${w.w > 2 ? 'bad' : ''}">${WORDS.ties.which[w.w]}</span>` : '',
      html:
        w && tab === 'all'
          ? tabs + `<div class="grid2">${all}</div>`
          : tabs +
            `<div class="gap"><div class="cols"><div><div class="stage tight"></div></div><div class="gap">${say1}${w ? need() : ''}</div></div>${w ? '' : `<div class="grid2">${all}</div>`}</div>`,
      foot: btn('back', 'Back', '', 'soft'),
      on: {
        back: () => back(),
        tab: v => P.tie(id, h, back, '', v),
        watch() {
          S.wobWatch(g, t);
          A.play('page');
          W.min = max(W.min, g.min);
          M.save();
          P.tie(id, h, back);
        },
        calm: () => did(S.calm(g, t)),
        bowl: () => did(S.extraBuy(g, t, 'bowl')),
        hide: () => did(S.extraBuy(g, t, 'hide')),
        sit: () => did(S.sitNear(g, t)),
        async vet() {
          h.close();
          if (ail) return P.ring(ail.id);
          const run = M.run,
            z = await look(g, t, l);
          if (run === M.run && z) open(id, cameOf(t, l, z));
        },
        meet() {
          h.close();
          P.meet(S.tieMeet(g, t));
        },
        move: () => P.move(l[0], h, () => P.tie(id, h, back)),
        lorna() {
          h.close();
          P.lorna(l, 'mend');
        }
      }
    });
    if (tab === 'all') return;
    const st = stage(h.pan.querySelector('.stage'), l, P.h.kindOf(l[0]));
    sit(st, w ? w.w : 0);
    if (!w) st.love(3);
  };
  /* what you did, and whether it was the thing */
  const cameOf = (t, l, z) => {
    const a = !z.ok
      ? WORDS.ties.notThat
      : !t.wob
        ? ''
        : z.done
          ? WORDS.ties.thatWasIt
          : z.ok === 1
            ? WORDS.ties.thatsIt
            : WORDS.ties.thatHelps;
    return `<p class="big">${say(next((z.ok ? 'f_' : 'n_') + z.k, (z.ok ? D.FIXED : D.NOTIT)[z.k]), l)}</p>${a ? `<p class="${z.ok ? 'good-t' : 'soft-t'}">${a}</p>` : ''}`;
  };
  P.tieSit = sit;
  const open = (id, was) => {
    const h = UI.open({ title: '', icon: 'heart2', w: 52, help: 'keep', html: '', on: {} });
    LL.Side.put(h, (S.rabbit(G(), id) || {}).pen);
    P.tie(id, h, () => h.close(), was);
    return h.wait;
  };
  P.tieOpen = open;
  /* off to Rebecca's, the two of them, to be on the safe side */
  const look = async (g, t, l) => {
    const act = () => S.bothLooked(g, t),
      see = () => LL.Away.vetRoom(l, () => wait(1400 / (UI.quick || 1)));
    let z;
    if (S.on(g, 'drive')) {
      M.cut = 1;
      await M.fade(1);
      z = act();
      W.min = g.min;
      W.refresh();
      await wait(250);
      await M.fade(0);
      M.cut = 0;
    } else z = await LL.Away.trip(S.has(g, 'van'), act, { stop: see });
    M.save();
    return z;
  };
  /* after a meeting to put things right */
  P.mendDone = async (l, z) => {
    const g = G(),
      t = S.tie(g, l[0]);
    if (!t || !t.wob) return;
    const L = order(t);
    A.play(z.good ? 'good' : 'yes');
    await open(
      l[0].id,
      `<p class="big">${z.good ? (z.ok ? (z.n < z.of ? WORDS.ties.meetAgain(z.of - z.n) : WORDS.bond.wentWell + '.') : say(D.NOTIT.meet[0], L)) : WORDS.ties.meetBad}</p>${
        z.good && z.done
          ? `<p class="good-t">${WORDS.ties.thatWasIt}</p>`
          : z.good && z.ok && z.n >= z.of
            ? `<p class="good-t">${WORDS.ties.thatHelps}</p>`
            : ''
      }`
    );
  };

  /* ---------- the warnings ----------
     The first two are a word in passing, and a line on the list. The rest stay up until you close them */
  P.wobWarn = async q => {
    const g = G(),
      run = M.run,
      l0 = [q.a, q.b].map(id => S.rabbit(g, id));
    if (l0.some(r => !r)) return;
    if (q.w > 4) return broke(g, q, l0);
    const t = S.tie(g, l0[0]),
      w = t && t.wob;
    if (!w) return;
    const l = order(t),
      line = say(D.WOB[w.w][w.i || 0], l);
    if (w.w < 3) return UI.toast(line, { pic: 'heart0', cls: 'bad', sound: 'no', ms: 4600 });
    A.play(w.w > 3 ? 'sad' : 'no');
    const h = UI.open({
      title: who(l),
      icon: 'heart0',
      w: 46,
      cls: w.w > 3 ? 'rush warn' : 'warn',
      close: false,
      stay: 1,
      quiet: w.w > 3 ? 1 : 0,
      help: 'wob',
      head: `<span class="plaque bad">${WORDS.ties.which[w.w]}</span>`,
      html: `<div class="cols"><div class="stage tight"></div><div class="gap"><p class="big">${line}</p><p>${say(w.know ? D.WHYWOB[w.part] : D.CLUE[w.part][w.clue] || D.CLUE[w.part][0], l)}</p></div></div>`,
      foot:
        btn('no', WORDS.ties.notNow, '', 'soft') +
        '<span class="grow"></span>' +
        btn('see', WORDS.ties.seeToThem, '', w.w > 3 ? 'red' : ''),
      on: { no: () => h.close(0), see: () => h.close(1) }
    });
    sit(stage(h.pan.querySelector('.stage'), l, P.h.kindOf(l[0])), w.w);
    const v = await h.wait;
    if (v && run === M.run) await open(l[0].id);
  };
  /* one pen each. If it came to a fight, that comes straight after, and there's nothing funny in it */
  const broke = async (g, q, l) => {
    A.play('sad');
    const h = UI.open({
      title: who(l),
      icon: 'heart0',
      w: 48,
      cls: 'warn',
      close: false,
      stay: 1,
      quiet: 1,
      help: 'wob',
      head: `<span class="plaque bad">${WORDS.ties.which[5]}</span>`,
      html: `<div class="gap"><div class="grid2 even">${l.map(r => `<div class="stage tight" data-r="${r.id}"></div>`).join('')}</div><p class="big">${say(D.WOB[5][q.i || 0], l)}</p><p>${l.map(r => WORDS.ties.livesIn(r.name, P.penName(r.pen))).join(' ')}</p>${q.z ? '' : `<p>${WORDS.ties.whatNow}</p>`}</div>`,
      foot: btn('ok', WORDS.ties.right),
      on: { ok: () => h.close() }
    });
    for (const r of l) stage(h.pan.querySelector(`.stage[data-r="${r.id}"]`), [r], P.h.kindOf(r)).all('back');
    const run = M.run;
    await h.wait;
    if (run === M.run && q.z) await P.h.bondFight(q.z);
  };
  const warnings = P.warnings;
  P.warnings = async () => {
    const g = G(),
      run = M.run;
    await warnings();
    while (run === M.run && g.wobs && g.wobs.length) {
      const q = g.wobs[0];
      await P.wobWarn(q);
      if (run !== M.run) return;
      g.wobs = g.wobs.filter(x => x !== q);
      M.save();
    }
  };
  /* one of them has to stay at the surgery. Does the other one stop there as well? Comes back with 1 if it's only the one */
  P.stayBoth = async (r, m, till) => {
    const v = await UI.ask(
      WORDS.ties.bothStay(r.name, m.name),
      WORDS.ties.bothStaySay(S.dayName(till)),
      [[WORDS.ties.bothOfThem], [WORDS.ties.justOne(r.name), '', 'soft']],
      { pic: `<p class="mid">${UI.bunny(r, 'loaf', 1.3)} ${UI.bunny(m, 'side', 1.3)}</p>` }
    );
    return v === 1 ? 1 : 0;
  };

  /* ---------- Lorna ---------- */
  P.lorna = async (l, k) => {
    const g = G(),
      run = M.run,
      L = D.LORNA,
      c = S.LORNA[k],
      first = !g.beats.lorna;
    A.play('ring');
    const v = await UI.talk(
      'lorna',
      [...(first ? L.first : [next('again', L.again)]), say(k === 'mend' ? L.mend : L.new, l)],
      [
        [WORDS.ties.sendThem, gbp(c)],
        [WORDS.ties.notNow, '', 'soft']
      ],
      { why: WORDS.ties.onThePhone }
    );
    if (run !== M.run) return;
    g.beats.lorna = g.beats.lorna || g.day;
    if (v !== 0) return M.save();
    const z = S.lornaGo(g, l[0], l[1], k);
    if (!z) return M.save();
    A.play('spend');
    M.save();
    await visit(lines => lines(next('go', L.go).map(t => say(t, l))), 1);
    if (run !== M.run) return;
    UI.toast(WORDS.ties.goneTo(l[0].name, l[1].name, S.dayName(z.back)), { pic: 'carrier', ms: 4600 });
  };
  /* she comes in at the gate with a carrier, or goes out of it with one. leaves: she's taking somebody */
  const visit = async (talk, leaves) => {
    const g = G(),
      run = M.run,
      live = () => run === M.run,
      me = W.player,
      go = (n, x, y) =>
        Promise.race([
          new Promise(f => W.walk(n, x, y, f)),
          wait((900 + hypot(n.x - x, n.y - y) * 20) / (UI.quick || 1))
        ]);
    M.cut = 1;
    await M.fade(1);
    if (!live()) return;
    W.go('yard', 168, 240);
    me.dir = 'l';
    me.act = '';
    W.gone('lorna');
    /* anybody else at the gate waits their turn, out of the way */
    const rest = W.npcs;
    W.npcs = [];
    const n = W.person('lorna', D.PEOPLE.lorna, leaves ? 128 : 40, leaves ? 240 : 234),
      box = W.spr('hascarrier', () => LL.T.carrier(0));
    n.sp = 66;
    n.dir = 'r';
    if (!leaves) n.carry = box;
    W.focus = n;
    W.refresh();
    W.snap();
    const hud = UI.hidehud;
    UI.hidehud = 1;
    await M.fade(0);
    if (!leaves) await go(n, 128, 240);
    if (!live()) return;
    n.path = null;
    n.dir = 'r';
    await talk(l => UI.talk('lorna', l, null, { why: WORDS.ties.atTheGate }));
    if (!live()) return;
    n.carry = leaves ? box : null;
    n.dir = 'l';
    await go(n, 40, 234);
    if (!live()) return;
    await M.fade(1);
    W.npcs = [...rest, ...W.npcs.filter(x => x !== n && !rest.includes(x))];
    W.focus = null;
    UI.hidehud = hud;
    W.min = max(W.min, g.min);
    W.refresh();
    W.snap();
    await M.fade(0);
    M.cut = 0;
    M.save();
  };
  /* half past nine, and she's brought them home */
  P.lornaHome = async () => {
    const g = G(),
      run = M.run,
      L = D.LORNA.home;
    await M.quiet();
    if (run !== M.run || !S.lornaDue(g)) return;
    UI.toast(WORDS.ties.sheIsHere, { pic: 'talk', now: 1 });
    A.play('bell');
    let z, l;
    await visit(async lines => {
      z = S.lornaHome(g);
      l = z.ids.map(id => S.rabbit(g, id));
      M.save();
      if (l.length < 2) return;
      await lines([
        ...next('h_' + z.k, L[z.k]).map(t => say(t, l)),
        ...(z.k === 'ok' ? [] : ['share', 'mix', 'calm'].includes(z.why) ? [] : [L.why + D.MATCH[z.why]])
      ]);
    });
    if (run !== M.run || !l || l.length < 2) return;
    if (z.k === 'ok') await P.h.bondFriends(l, {});
    else if (z.back) UI.toast(WORDS.ties.gotBack(z.back), { pic: 'coin', ms: 4200 });
    if (z.stuck) await UI.tell(WORDS.ties.nowhereToPart(l.map(r => r.name).join(' and ')));
  };

  /* ---------- her front room, on a photo ----------
     k makes it all bigger for a bigger picture. It's always evening in there */
  const front = (w, h) =>
    W.spr(`close:lornas${w}x${h}`, () => {
      const p = new Px(w, h),
        k = h / 150,
        fy = round(h * 0.47),
        r = (x, y, a, b, c, o) => p.rect(round(x * k), round(y * k), max(1, round(a * k)), max(1, round(b * k)), c, o),
        ov = (x, y, a, b, c, o) => p.oval(x * k, y * k, a * k, b * k, c, o),
        Wd = w / k;
      /* wallpaper with sprigs on it, and a picture rail */
      p.rect(0, 0, w, fy, '#c98a76');
      for (let x = 0; x < Wd; x += 12) r(x, 0, 6, fy / k, '#d39a83', 0.7);
      for (let y = 0; y < 6; y++)
        for (let x = 0; x < Wd / 18; x++) {
          const X = x * 18 + (y % 2) * 9 + 5,
            Y = 12 + y * 11;
          r(X, Y, 1, 4, '#7f8a55');
          r(X - 1, Y - 2, 3, 2, '#f3d9c0');
          r(X, Y - 3, 1, 1, '#f3d9c0');
        }
      r(0, 7, Wd, 2, '#8a5a3c');
      r(0, 9, Wd, 1, '#6d4329');
      /* everybody she's ever put together, in frames */
      const frame = (x, y, a, b, c1, c2) => {
        r(x - 2, y - 2, a + 4, b + 4, INK);
        r(x - 1, y - 1, a + 2, b + 2, '#e0b45c');
        r(x, y, a, b, '#cfe3d6');
        r(x, y + b - 4, a, 4, '#7fae6a');
        for (const [X, c] of [
          [x + a * 0.33, c1],
          [x + a * 0.66, c2]
        ]) {
          ov(X, y + b - 5, 3.4, 3.4, c);
          r(X - 2, y + b - 13, 1.6, 6, c);
          r(X + 1, y + b - 13, 1.6, 6, c);
        }
      };
      frame(20, 17, 24, 20, '#8a6a4c', '#f4ead2');
      frame(52, 22, 18, 16, '#4b4457', '#c98f52');
      frame(Wd - 112, 16, 22, 19, '#f4ead2', '#6d6a78');
      frame(Wd - 82, 21, 18, 16, '#b57a45', '#2f2a38');
      /* skirting, and a carpet that's seen some things */
      p.rect(0, fy - round(7 * k), w, round(8 * k), '#f1e2c8');
      p.rect(0, fy + round(1 * k), w, 1, '#a08a6c');
      p.rect(0, fy + round(1 * k) + 1, w, h, '#6f7f5e');
      for (let i = 0; i < 700; i++)
        p.rect(
          round(rnd(i, 1, 77) * w),
          round(fy + 3 + rnd(i, 2, 77) * (h - fy)),
          2,
          1,
          i % 2 ? '#7f906c' : '#5e6d4f',
          0.8
        );
      /* the sofa, with a blanket over the end nobody's allowed to chew */
      const sx = Wd * 0.5 - 62,
        sy = fy / k - 30;
      ov(sx + 62, sy + 45, 70, 5, '#2b2230', 0.35);
      r(sx + 6, sy, 112, 28, INK);
      r(sx + 7, sy + 1, 110, 26, '#3f6d79');
      r(sx + 7, sy + 1, 110, 4, '#5b8d98');
      for (const x of [43, 80]) r(sx + x, sy + 4, 1, 22, '#2f5562');
      r(sx + 6, sy + 22, 112, 18, INK);
      r(sx + 7, sy + 23, 110, 11, '#4b7d89');
      r(sx + 7, sy + 23, 110, 3, '#6b9da6');
      for (const x of [43, 80]) r(sx + x, sy + 23, 1, 11, '#2f5562');
      r(sx + 7, sy + 34, 110, 5, '#2f5562');
      for (const x of [0, 108]) {
        r(sx + x, sy + 11, 16, 30, INK);
        r(sx + x + 1, sy + 12, 14, 28, '#46757f');
        r(sx + x + 1, sy + 12, 14, 4, '#6b9da6');
      }
      for (const x of [6, 112]) r(sx + x, sy + 40, 5, 5, '#5a3a26');
      r(sx + 84, sy - 2, 30, 24, INK);
      for (let j = 0; j < 7; j++) r(sx + 85, sy - 1 + j * 3.2, 28, 3.2, ['#e9b44c', '#d1573f', '#f4ead2'][j % 3]);
      for (let j = 0; j < 9; j++) r(sx + 86 + j * 3, sy + 21, 1, 3, '#f4ead2');
      r(sx + 22, sy + 9, 18, 15, INK);
      r(sx + 23, sy + 10, 16, 13, '#d8a0a8');
      ov(sx + 31, sy + 16, 3, 3, '#f6dfe0');
      /* a lamp, and the light from it */
      const lx = Wd * 0.5 + 78;
      r(lx, sy - 16, 2, 58, '#5a3a26');
      ov(lx + 1, sy + 43, 9, 2.4, INK);
      ov(lx + 1, sy + 42, 8, 2, '#8a5a3c');
      for (let j = 0; j < 14; j++) r(lx - 6 - j * 0.5, sy - 30 + j, 14 + j, 1.2, j % 4 === 3 ? '#e8c06a' : '#ffe0a0');
      r(lx - 13, sy - 16, 28, 1.4, '#a87a3c');
      for (const [a, o] of [
        [60, 0.06],
        [42, 0.07],
        [26, 0.09]
      ])
        ov(lx + 1, sy - 16, a, a * 0.8, '#ffe9a0', o);
      /* a run folded flat against the wall, and a gate across the kitchen door */
      const gx = Wd * 0.5 - 118;
      r(gx, 20, 38, fy / k - 20, INK);
      r(gx + 2, 22, 34, fy / k - 22, '#3a3046');
      r(gx + 6, 34, 26, fy / k - 34, '#f0c674', 0.25);
      for (let j = 0; j < 7; j++) r(gx + 3 + j * 5, fy / k - 27, 2, 27, '#f4ead2');
      r(gx + 2, fy / k - 28, 34, 2.5, '#fffaf0');
      r(gx + 2, fy / k - 5, 34, 2, '#d9c9aa');
      /* the good rug */
      const cx = w * 0.445,
        cy = h * 0.8;
      for (const [a, b, c] of [
        [0.43, 0.165, '#5d2b35'],
        [0.415, 0.156, '#8f3f47'],
        [0.36, 0.132, '#e9cf9c'],
        [0.345, 0.125, '#a94f50'],
        [0.21, 0.07, '#e9cf9c'],
        [0.196, 0.064, '#c46a5c']
      ])
        p.oval(cx, cy, w * a, h * b, c);
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2;
        p.oval(
          cx + Math.cos(a) * w * 0.28,
          cy + Math.sin(a) * h * 0.097,
          2.4 * k,
          1.6 * k,
          i % 2 ? '#f4ead2' : '#e9b44c'
        );
      }
      return p;
    });
  /* what they're doing in each photo, and how many hops apart */
  const SHOW = {
    ok: [
      [
        ['wall', 4],
        ['look', 3],
        ['eat', 1],
        ['heap', 0.4]
      ],
      [
        ['wall', 4.2],
        ['near', 2],
        ['wash', 0.8],
        ['heap', 0.4]
      ],
      [
        ['wall', 3.6],
        ['wall', 3],
        ['eat', 1],
        ['heap', 0.4]
      ]
    ],
    no: [
      [
        ['wall', 4],
        ['look', 3],
        ['wall', 3.6],
        ['wall', 4]
      ],
      [
        ['wall', 4.2],
        ['near', 2],
        ['flat', 3],
        ['wall', 4.2]
      ],
      [
        ['wall', 3.6],
        ['wall', 3],
        ['look', 3.4],
        ['wall', 4]
      ]
    ]
  };
  P.lornaPic = (s, w = 340, h = 170, l = [s.a, s.b].map(id => S.rabbit(G(), id))) => {
    const [k, gap] = SHOW[s.end][s.s][min(3, s.i)],
      sc = P.h.bondScene(l),
      c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    sc.room = front;
    sc.gap(gap);
    sc.boardTo = k === 'flat' ? 1 : 0;
    const lamp = C.lamp;
    sc.draw(x, w, h, 0, 0.02);
    sc.do(k, l[0].id, 0);
    /* long enough for them to have settled */
    for (let i = 1; i < 90; i++) sc.draw(x, w, h, i * 0.04, 0.04);
    C.lamp = lamp;
    /* it's only a phone */
    const v = x.createRadialGradient(w / 2, h / 2, h * 0.5, w / 2, h / 2, w * 0.62);
    v.addColorStop(0, 'rgba(40,16,10,0)');
    v.addColorStop(1, 'rgba(40,16,10,.42)');
    x.fillStyle = v;
    x.fillRect(0, 0, w, h);
    return c;
  };
  P.lornaPhoto = async s => {
    const g = G(),
      l = [s.a, s.b].map(id => S.rabbit(g, id));
    if (l.some(r => !r)) return;
    const T = D.LORNA.photos[s.s],
      line = [...T.start, ...T[s.end]][min(3, s.i)];
    A.play('page');
    const h = UI.open({
      title: WORDS.ties.aPhoto,
      icon: 'talk',
      help: 'lorna',
      w: 52,
      head: `<span class="plaque">${WORDS.ties.evening(s.i + 1)}</span>`,
      html: `<div class="cols"><div><div class="stage"></div></div><p class="big">"${say(line, l)}"</p></div>`,
      foot: btn('ok', WORDS.ties.right),
      on: { ok: () => h.close() }
    });
    h.pan.querySelector('.stage').append(P.lornaPic(s, 270, 165));
    return h.wait;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
