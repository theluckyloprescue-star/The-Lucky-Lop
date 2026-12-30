/* The Lucky Lop: somebody's poorly, and what you see. The warnings, ringing Rebecca, the payday loan, Ms Hallam's visit, and the page if the rescue closes.
   The rules are in js/poorly.js, and the words are in words/poorly.js and words/screens/poorly.js */
(LL => {
  const P = LL.Panels,
    UI = LL.UI,
    W = LL.World,
    A = LL.Audio,
    M = LL.Main,
    D = globalThis.LD,
    S = globalThis.Sim,
    { pic, bunny, gbp, low } = UI,
    { btn, stage, kindOf } = P.h,
    { min, max } = Math,
    G = () => M.g,
    MO = P.more,
    both = r => [r, S.partner(G(), r)].filter(Boolean),
    who = l => M.who(l),
    wait = ms => new Promise(r => setTimeout(r, ms)),
    next = (k, l) => l[S.k.deal(G(), k, l.length)],
    /* a line with a name in it, and anything else it needs */
    fill = (t, r, o = {}) =>
      S.say(
        t.replace(/\{(m|it|cost|times|long|day)\}/g, (_, k) => o[k] ?? ''),
        r
      ),
    lines = (l, r, o) => l.map(t => (Array.isArray(t) ? [t[0], fill(t[1], r, o)] : fill(t, r, o))),
    long = n => (n < 2 ? WORDS.poorly.sinceYesterday : WORDS.poorly.forDays(low(D.NUM[n] || String(n)))),
    things = (g, t) => S.own(S.rabbit(g, t.id).name) + ' ' + D.POORLY[t.k].it;

  /* ---------- the warnings ----------
     q: { id, k, w, bed }. Comes back with 1 if somebody rang */
  P.warn = async q => {
    const g = G(),
      run = M.run,
      r = S.rabbit(g, q.id),
      x = r && S.ail(r);
    if (!x) return 0;
    const w = q.w,
      list = q.bed ? 'bed' : ['', 'first', 'second', 'third', 'last'][w],
      now = w > 2 || q.bed || S.cantWait(x),
      told = S.cantWait(x) ? 2 : 3,
      t = fill(next('warn_' + list, D.WARN[list]), r, { times: WORDS.poorly.times[told], long: long(g.day - x.o.on) }),
      see = S.say(D.POORLY[x.k].see[q.bed ? 1 : min(2, w - 1)], r);
    A.play(now ? 'sad' : 'no');
    const h = UI.open({
      title: r.name,
      icon: 'eye',
      w: 46,
      cls: now ? 'rush warn' : 'warn',
      veil: w > 3 ? 'dark' : '',
      close: false,
      stay: 1,
      quiet: now ? 1 : 0,
      help: 'warnings',
      head: `<span class="plaque ${w > 2 ? 'bad' : ''}">${q.bed ? WORDS.poorly.bedtime : WORDS.poorly.which[w]}</span>`,
      html: `<div class="cols"><div class="stage tight"></div><div class="gap"><p class="big">${t}</p><p>${see}</p></div></div>`,
      foot:
        btn('no', w > 3 ? WORDS.poorly.notNow : now ? WORDS.poorly.notYet : WORDS.poorly.later, '', 'soft') +
        '<span class="grow"></span>' +
        btn('ring', w > 3 ? WORDS.poorly.ringRebeccaNow : WORDS.poorly.ringRebecca, '', now ? 'red' : ''),
      on: { no: () => h.close(0), ring: () => h.close(1) }
    });
    stage(h.pan.querySelector('.stage'), both(r), kindOf(r)).all('half');
    const v = await h.wait;
    if (!v || run !== M.run) return 0;
    return P.ring(q.id, { quiet: q.bed });
  };
  /* everything there is to be told first thing, worst first. Each one goes off the list as it's shown, so closing the game doesn't lose any */
  P.warnings = async () => {
    const g = G(),
      run = M.run;
    if (S.letterDue(g)) await P.letterFrom();
    while (run === M.run && g.warns && g.warns.length) {
      const q = g.warns[0];
      await P.warn(q);
      if (run !== M.run) return;
      g.warns = g.warns.filter(x => x !== q);
      M.save();
    }
  };
  /* the last thing before the lights go out. Comes back with 1 if somebody's gone out to the vet's */
  P.bedtime = async () => {
    const g = G(),
      run = M.run;
    let out = 0;
    for (const r of S.bedtime(g)) {
      if (!S.ail(r)) continue;
      out = (await P.warn({ id: r.id, k: S.ail(r).k, w: 3, bed: 1 })) || out;
      if (run !== M.run) return out;
    }
    g.warns = [];
    return out;
  };

  /* ---------- ringing Rebecca ----------
     She tells you what it costs before anybody goes anywhere. You only get a choice when there's more than one thing to see to.
     quiet: it's bedtime. Comes back with 1 if it got done */
  P.ring = async (id, o = {}) => {
    const g = G(),
      run = M.run,
      r = S.rabbit(g, id);
    if (!r) return 0;
    if (r.q && r.q.now) return P.rushGo(id, o);
    for (;;) {
      const T = S.things(g, r);
      if (!T.length) return 0;
      const v = await price(g, r, T);
      if (run !== M.run || !v) return 0;
      if (v === 'loan') await P.borrow();
      else return go(g, r, v === 'one' ? T.slice(0, 1) : T, o);
      if (run !== M.run) return 0;
    }
  };
  const price = (g, r, T) => {
    const l = both(r),
      all = T.reduce((n, t) => n + t.c, 0),
      z = S.rabbit(g, T[0].id),
      groom = T.every(S.groomer),
      two = T.length > 1,
      enough = g.cash >= all,
      some = g.cash >= T[0].c,
      R = D.REBECCA,
      nights = max(...T.map(t => t.nights)),
      off = groom ? 0 : S.knocked(g, all),
      /* what she says when you tell her what you can see */
      says = groom
        ? S.say(WORDS.poorly.theyCanFitIn, z)
        : !some
          ? fill(next('r_short', R.short), z, { cost: gbp(T[0].c) })
          : two
            ? fill(next('r_two', R.two), z, { it: things(g, T[0]) })
            : T[0].now && D.RUSH[T[0].k] && T[0].late < 2
              ? S.say(D.RUSH[T[0].k].ring, z)
              : fill(next('r_phone', R.phone), z, { cost: gbp(all) });
    if (!groom) A.play('ring');
    const h = UI.open({
      title: groom ? WORDS.poorly.atTheGroomers : WORDS.poorly.onThePhone,
      icon: groom ? 'brush' : 'phone',
      w: 48,
      stay: 1,
      close: false,
      help: 'ring',
      html: `<div class="cols"><div class="gap">${
        groom
          ? `<div class="row">${bunny(z, 'loaf', 1.5)}<p class="big grow">${says}</p></div>`
          : `<div class="row" style="align-items:flex-start">${P.h.frame(UI.face('vet', 0.8))}<p class="big grow">"${says}"</p></div>`
      }${nights ? `<p>${WORDS.poorly.nightsAway(nights > 1 ? WORDS.poorly.nights(D.NUM[nights]) : WORDS.poorly.aNight, S.dayName(g.day + nights))}</p>` : ''}</div><div class="gap">${T.map(
        (t, i) =>
          `<div class="line2 bill"><span class="grow">${l.length > 1 ? S.rabbit(g, t.id).name + ': ' + low(D.POORLY[t.k].n) : D.POORLY[t.k].n}${two && !i ? ` <span class="chip do1">${WORDS.poorly.urgent}</span>` : ''}</span><span>${gbp(t.c)}</span></div>`
      ).join(
        ''
      )}${two ? `<hr><div class="line2"><b class="grow">${WORDS.poorly.altogether}</b><b>${gbp(all)}</b></div>` : ''}${off > 4 ? `<p class="good-t">${WORDS.poorly.knockedOff(gbp(off))}</p>` : ''}${(enough && P.h.leaves(all, 'p', 1)) || `<p class="${some ? 'soft-t' : 'bad-t'}">${some ? '' : WORDS.poorly.comeBack + ' '}${WORDS.poorly.youHave(gbp(Math.round(g.cash)))}</p>`}</div></div>`,
      foot:
        btn('no', WORDS.poorly.notNow, '', 'soft') +
        '<span class="grow"></span>' +
        (enough || S.loanNo(g) ? '' : btn('loan', WORDS.poorly.borrow, '', 'soft')) +
        (two
          ? btn('one', WORDS.poorly.only(things(g, T[0])), gbp(T[0].c), enough ? 'soft' : '', some ? '' : 'disabled')
          : '') +
        btn('all', two ? WORDS.poorly.allOfIt : WORDS.poorly.goNow, gbp(all), '', enough ? '' : 'disabled'),
      on: { no: () => h.close(0), loan: () => h.close('loan'), one: () => h.close('one'), all: () => h.close('all') }
    });
    return h.wait;
  };
  /* what she says once she's had a look. T: only the ones she's doing today */
  const verdict = (g, r, T) => {
    const t = T[0],
      z = S.rabbit(g, t.id),
      m = S.partner(g, z),
      R = D.REBECCA,
      k = { foot: 'hocks', mat: 'coat' }[t.k] || t.k,
      late = max(...T.map(x => x.late)),
      w = max(...T.map(x => x.w)),
      nights = max(...T.map(x => x.nights)),
      o = { m: m ? m.name : '', day: nights ? S.dayName(g.day + nights) : '' },
      out = [],
      /* the first time she sees something, she tells you what it is */
      new1 = D.VETSAYS[k] && !g.beats['ill_' + k];
    if (w < 4 && late > 1) out.push(next('r_worse', R.worse));
    else if (w < 4 && late) out.push(next('r_late', R.late));
    if (new1) {
      out.push(...D.VETSAYS[k]);
      g.beats['ill_' + k] = g.day;
    }
    if (w > 3) out.push(...next('r_last', R.last));
    else if (!out.length && (t.now || g.day % 3 === 0)) out.push(next('r_soon', R.soon));
    if (t.k === 'tilt' && m) out.push(D.TILTFRIEND);
    if (nights) out.push(next(m ? 'r_stay2' : 'r_stay', m ? R.stay2 : R.stay));
    return lines(out, z, o);
  };
  const go = async (g, r, T, o) => {
    const run = M.run,
      l = both(r),
      groom = T.every(S.groomer),
      dr = S.on(g, 'drive') && !o.quiet,
      hear = groom ? [] : verdict(g, r, T);
    let q,
      alone = 0;
    const stays = [...new Set(T.filter(t => t.nights).map(t => t.id))],
      left = l.find(x => !T.some(t => t.id === x.id));
    if (stays.length && left)
      alone = await P.stayBoth(S.rabbit(g, stays[0]), left, g.day + max(...T.map(t => t.nights)));
    if (run !== M.run) return 0;
    const act = () =>
      (q = S.tend(g, r.id, { one: T.length < S.things(g, r).length ? 1 : 0, quiet: o.quiet ? 1 : 0, alone }));
    if (groom || dr) {
      M.cut = 1;
      await M.fade(1);
      A.play('door');
      act();
      W.min = g.min;
      W.refresh();
      await wait(250);
      await M.fade(0);
      M.cut = 0;
      if (run === M.run && hear.length) await UI.talk('vet', hear, null, { why: WORDS.poorly.onThePhone });
    } else
      await LL.Away.trip(S.has(g, 'van'), act, {
        stop: hear.length
          ? () => LL.Away.vetRoom(l, () => UI.talk('vet', hear, null, { why: WORDS.care.atTheVets }))
          : LL.Away.vetStop(r, l)
      });
    if (run !== M.run || !q) return 0;
    g.beats.vethi = g.beats.vethi || g.day;
    A.play('spend');
    for (const x of l) W.clearRabbit(x.id);
    W.refresh();
    M.save();
    await done(g, r, q, groom);
    return 1;
  };
  /* what's been done, what it came to, and what's still to do. If it was only something small, it's only a message */
  const done = async (g, r, q, groom) => {
    const l = both(r),
      two = l.length > 1,
      ill = l.some(x => x.ill && x.ill.vet),
      name = t => (two ? S.rabbit(g, t.id).name + ': ' + low(D.POORLY[t.k].n) : D.POORLY[t.k].n);
    if (q.did.length < 2 && !q.nights && !q.left.length && !ill && !l.some(x => x.rest))
      return UI.toast(WORDS.poorly.seenTo(who(l)), { pic: 'tick', cls: 'good', ms: 3600 });
    A.play('page');
    const h = UI.open({
      title: groom ? WORDS.poorly.whatTheyDid : WORDS.poorly.whatSheDid,
      icon: 'heart4',
      w: 48,
      close: false,
      help: 'ring',
      html: `<div class="cols"><div class="gap"><div class="stage tight"></div><p class="big mid">${who(l)}</p></div><div class="gap">${q.did
        .map(
          t =>
            `<div class="line2 bill"><span class="grow">${name(t)}<span class="soft-t">, ${D.POORLY[t.k].did[t.late > 1 ? 1 : 0]}</span></span><span>${gbp(t.c)}</span></div>`
        )
        .join('')}<hr><div class="line2"><b class="grow">${WORDS.poorly.altogether}</b><b>${gbp(q.c)}</b></div>${
        q.nights ? `<p>${WORDS.poorly.homeOn(who(l), S.dayName(q.till), two)}</p>` : ''
      }${ill && !q.nights ? `<p>${WORDS.poorly.jobADay}</p>` : ''}${
        q.did.some(t => t.k === 'tilt') && !q.nights
          ? `<p>${S.say(WORDS.poorly.cleanPen, S.rabbit(g, q.did.find(t => t.k === 'tilt').id))}</p>`
          : ''
      }${l.some(x => x.rest) && !q.nights ? `<p>${WORDS.poorly.lookAtStitches}</p>` : ''}${
        q.left.length
          ? `<p class="bad-t">${WORDS.poorly.stillToDo}: ${low(UI.list(q.left.map(t => name(t))))}, ${gbp(q.left.reduce((n, t) => n + t.c, 0))}</p>`
          : ''
      }</div></div>`,
      foot: btn('ok', WORDS.poorly.allDone),
      on: { ok: () => h.close() }
    });
    stage(h.pan.querySelector('.stage'), l, q.nights ? 'vet' : kindOf(r)).all('half');
    await h.wait;
  };

  /* ---------- the payday loan ----------
     Their page on the computer, and the same page by itself when you've come from the phone */
  MO.loan = (h, page, again) => {
    const g = G(),
      L = g.loan;
    page(
      WORDS.poorly.borrowedTime,
      'coin',
      `<div class="lend"><div class="lend1">${pic('appLoan', 0.75)}<b>${WORDS.poorly.loanMotto}</b></div><div class="cols"><div class="gap">${
        L
          ? `<div class="card bad gap"><p class="big">${WORDS.poorly.youOwe} ${gbp(L.owe)}</p><p>${L.due > g.day ? WORDS.poorly.byDay(S.dayName(L.due), L.due - g.day) : WORDS.poorly.byToday}</p>${btn('back', WORDS.poorly.payItBack, gbp(L.owe), 'stack', g.cash >= L.owe ? '' : 'disabled')}</div>`
          : ''
      }<div class="card"><b>${WORDS.poorly.smallPrint}</b><p class="soft-t">${WORDS.poorly.smallPrintSays}</p></div></div><div class="gap">${S.LEND.map(
        n => {
          const no = S.loanNo(g, n);
          return btn(
            'lend',
            WORDS.poorly.borrowN(gbp(n)),
            no ? low(no) : WORDS.poorly.payBackN(gbp(S.loanBack(g, n))),
            'soft stack',
            no ? 'disabled' : `data-v="${n}"`
          );
        }
      ).join('')}${L ? `<p class="soft-t">${WORDS.poorly.addsUp}</p>` : ''}</div></div></div>`,
      {
        back() {
          if (!S.loanPay(g)) return;
          A.play('spend');
          UI.toast(WORDS.poorly.squared, { pic: 'tick', cls: 'good', now: 1 });
          M.save();
          again();
        },
        async lend(v) {
          const n = +v,
            run = M.run,
            owe = (L ? L.owe : 0) + S.loanBack(g, n),
            a = await UI.ask(
              WORDS.poorly.sureTitle(gbp(n)),
              WORDS.poorly.sure(gbp(n), gbp(owe)),
              [[WORDS.poorly.yesBorrow, gbp(n)], [WORDS.poorly.noBorrow]],
              { icon: 'coin' }
            );
          if (a !== 0 || run !== M.run || !S.loanTake(g, n)) return;
          A.play('page');
          UI.toast(WORDS.poorly.itsIn(gbp(n)), { pic: 'coin', now: 1 });
          W.min = g.min;
          M.save();
          again(1);
        }
      },
      '',
      0,
      'loan'
    );
  };
  P.borrow = () => {
    const h = UI.open({ title: WORDS.poorly.borrowedTime, stay: 1, w: 50, on: {} }),
      shut = () => h.close(),
      page = (title, icon, html, on, foot, keep, help) =>
        h.set({
          title,
          icon,
          html,
          help,
          foot: btn('desk', 'Back', '', 'soft'),
          on: { desk: shut, close: shut, ...on }
        }),
      /* once it's in the bank, it's straight back to the phone */
      again = lent => (lent ? shut() : MO.loan(h, page, again));
    MO.loan(h, page, again);
    return h.wait;
  };

  /* ---------- Ms Hallam ---------- */
  P.letterFrom = async () => {
    const g = G(),
      I = g.insp,
      r = S.rabbit(g, I.id) || { name: I.n, sex: 'girl' },
      L = D.HALLAM.letter;
    I.read = 1;
    A.play('page');
    await UI.open({
      title: WORDS.poorly.aLetter,
      icon: 'post',
      w: 40,
      close: false,
      stay: 1,
      quiet: 1,
      help: 'warnings',
      html: `<div class="paper gap"><p class="big">${L[0]}</p><p class="big">${fill(L[1], r, { day: S.dayName(I.day) })}</p><p>${WORDS.poorly.from}</p></div><p class="soft-t" style="margin-top:.5em">${S.ails(r).length ? S.say(WORDS.poorly.ringBefore, r) : ''}</p>`,
      foot: btn('close', WORDS.poorly.putItDown)
    }).wait;
    M.save();
  };
  /* what she's got in her arms: her own coat, with two ears and a nose sticking out of it */
  const bundle = r => {
    const p = new LL.Px(30, 34),
      b = LL.rabbit(r.coat, 'front', 0.62, { eyes: 'half' });
    p.blit(b, 15 - (b.w >> 1), 0);
    p.soft(
      [
        [15, 25, 10.5, 7.5, 0],
        [9, 22, 6, 5, 0.4],
        [21, 22, 6, 5, -0.4]
      ],
      ['#141c33', '#1f2b4d', '#2d3d69', '#40548a', '#5a70a6'],
      { k: 3, depth: 5 }
    );
    p.line(10, 19, 15, 24, '#141c33');
    p.line(20, 19, 15, 24, '#141c33');
    return p.outline('#17131d').canvas();
  };
  /* she looks in every pen, and leaves the one she's come about until last */
  P.hallam = async () => {
    const g = G(),
      run = M.run,
      live = () => run === M.run;
    await M.quiet();
    if (!live() || !S.hallamDue(g)) return;
    const need = g.insp.second ? 3 : 4,
      bad = S.unwell(g)
        .filter(r => S.ail(r).o.w >= need)
        .sort((a, b) => S.ail(b).o.w - S.ail(a).o.w)[0],
      H = D.HALLAM,
      me = W.player,
      go = (n, x, y) =>
        Promise.race([new Promise(f => W.walk(n, x, y, f)), wait(1500 + Math.hypot(n.x - x, n.y - y) * 22)]),
      say = (l, r, o) => UI.talk('hallam', lines(l, r, o), null, { why: WORDS.poorly.scheme });
    UI.toast(WORDS.poorly.sheIsHere, { pic: 'talk', now: 1 });
    A.play('bell');
    M.cut = 1;
    await M.fade(1);
    if (!live()) return;
    M.waiting = null;
    W.go('yard', 480, 250);
    me.dir = 'l';
    me.act = '';
    const n = W.person('hallam', D.PEOPLE.hallam, 40, 234);
    n.sp = 78;
    n.dir = 'r';
    W.focus = n;
    W.snap();
    const hud = UI.hidehud;
    UI.hidehud = 1;
    await M.fade(0);
    /* the pens outside with somebody in them. If the one she wants is indoors, she finishes at the shed */
    const pens = g.pens.filter(
        p => !['ivy', 'Q'].includes(p.id) && S.inPen(g, p).length && (p.id !== 'N' || (bad && bad.pen === 'N'))
      ),
      last = bad && pens.find(p => p.id === bad.pen),
      near = pens.filter(p => p !== last).sort((a, b) => W.penAt(a.id).at[0] - W.penAt(b.id).at[0]),
      round = [...near.slice(0, 3), ...(last ? [last] : [])],
      stops = [...round.map(p => W.penAt(p.id).at), ...(bad && !last ? [[W.PLACE.door[0], W.PLACE.door[1] + 16]] : [])];
    for (const [i, [x, y]] of stops.entries()) {
      await go(n, x, y);
      if (!live()) return;
      n.dir = 'u';
      n.path = null;
      if (i === stops.length - 1 && bad) break;
      n.act = 'tend';
      await wait(650);
      n.act = '';
      A.play('page');
      await wait(350);
      if (!live()) return;
    }
    /* you've come over */
    me.x = n.x + 34;
    me.y = n.y + 4;
    me.dir = 'l';
    n.dir = 'r';
    const mate = bad && S.partner(g, bad),
      o = S.hallam(g),
      end = async () => {
        await go(n, 60, 234);
        if (!live()) return;
        await M.fade(1);
        W.gone('hallam');
        W.focus = null;
        UI.hidehud = hud;
      };
    if (o.k === 'ok' || o.k === 'fine') {
      await say(o.k === 'ok' ? H.ok : H.fine, null, { day: S.dayName(o.day || g.day) });
      if (!live()) return;
      await end();
      if (!live()) return;
      W.snap();
      await M.fade(0);
      M.cut = 0;
      return M.save();
    }
    /* somebody's still poorly */
    const L = o.k === 'shut' ? H.shut : H.takes,
      up = L.findIndex(t => Array.isArray(t) && /picks/.test(t[1])),
      open = o.second ? H.again : H.looks;
    await say([...open, ...L.slice(0, up)], bad, {});
    if (!live()) return;
    if (mate && o.k === 'takes') await say([H.takes2], bad, { m: mate.name });
    if (!live()) return;
    n.dir = 'u';
    n.act = 'tend';
    await wait(900);
    n.act = '';
    n.dir = 'l';
    n.carry = bundle(bad);
    W.refresh();
    if (o.k === 'shut') {
      const b = W.buns[bad.id];
      if (b) b.hidden = 1;
    }
    await say([L[up]], bad, {});
    if (!live()) return;
    await end();
    if (!live()) return;
    if (o.k === 'shut') {
      await say(L.slice(up + 1), bad, {});
      if (!live()) return;
      M.cut = 0;
      LL.Away.shut();
      LL.Away.sleep(1);
      M.fade(0);
      return P.over('ill');
    }
    W.snap();
    await M.fade(0);
    M.cut = 0;
    M.save();
    await P.taken(o);
  };

  /* ---------- the end of it ----------
     No jokes, no advert and no music */
  const fact = i =>
      `<div class="card gap"><p class="soft-t">${WORDS.poorly.itsTrue}</p><p class="big">${D.TRUE[i % D.TRUE.length]}</p></div>`,
    was = o => WORDS.poorly.wasIll(o.n, long(o.days), WORDS.poorly.times[o.told], o.sex === 'boy' ? 'he' : 'she');
  P.taken = o =>
    UI.open({
      title: WORDS.poorly.hasGone(who(o.gone.map(x => ({ name: x.n })))),
      icon: 'house',
      quiet: 1,
      w: 46,
      close: false,
      stay: 1,
      html: `<div class="gap"><p class="big">${was(o)}</p>${fact(o.true)}<p>${WORDS.poorly.othersNeedYou}</p></div>`,
      foot:
        btn('look', WORDS.poorly.whatToLookFor, '', 'soft') +
        '<span class="grow"></span>' +
        btn('close', WORDS.poorly.carryOn),
      on: { look: () => P.book('lookfor') }
    }).wait;
  P.closed = o => {
    const g = G(),
      r = { name: o.n, sex: o.sex },
      wk = M.sundays()
        .filter(w => w.g.day < o.on)
        .sort((a, b) => b.g.day - a.g.day)[0],
      h = UI.open({
        title: WORDS.poorly.hasClosed,
        icon: 'house',
        quiet: 1,
        w: 48,
        veil: 'clear',
        close: false,
        stay: 1,
        html: `<div class="cols"><div class="gap"><div class="stage tight"></div><p class="soft-t">${WORDS.poorly.allHomes}</p></div><div class="gap"><p class="big">${was(o)}</p>${fact(o.true)}${wk ? `<p class="soft-t">${S.say(WORDS.poorly.beforeAny, r)}</p>` : ''}</div></div>`,
        foot:
          btn('title', WORDS.poorly.titleScreen, '', 'soft') +
          btn('look', WORDS.poorly.whatToLookFor, '', 'soft') +
          btn('again', WORDS.poorly.aNewRescue, '', wk ? 'soft' : '') +
          (wk ? btn('week', WORDS.poorly.goBackTo, P.h.day(wk.g.day)) : ''),
        on: {
          look: () => P.book('lookfor'),
          week() {
            h.close();
            M.begin(M.slot, wk);
          },
          again() {
            const s = M.slot;
            h.close();
            M.newGame(s, S.meAgain(g.me), g.mode);
          },
          title() {
            M.drop(M.slot);
            h.close();
            M.g = null;
            M.title();
          }
        }
      });
    /* an empty run */
    stage(h.pan.querySelector('.stage'), [], 'run');
  };
})(LL);
