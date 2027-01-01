/* The Lucky Lop: the help boxes, and the handbook they're kept in.
   Everything's explained once, the first time it's needed: a picture, why it matters, and what to press. The game waits while one's open.
   There's never one while somebody's talking, and never two in a row. One tap turns them all off.
   The words are in www/words/help.js and the pictures in www/helpart.js. This file says when each one comes up */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    G = () => M.g;
  const H = (LL.Help = { on: null });
  const GAP = 32 /* seconds between one box and the next, out in the yard */,
    PAGE = 12 /* and when you've opened a page yourself */,
    DAY = 3; /* the most in a day that come up without a page being opened */
  let since = 99 /* how long it is since the last one closed */,
    look = 0,
    want = null;

  /* ---------- when each one comes up ----------
     Three ways in. "when" is looked at in the yard and the shed, a few times a second. "page" comes up over the page with that key on its question mark. Some have both.
     know: they've clearly done this before, so there's nothing to explain. A box that's had to wait comes anyway.
     The order matters: when two are due at once, the first one's the one you get */
  const others = g => g.rab.filter(r => !r.away && !S.away(r)),
    left = g => g.pens.reduce((n, p) => n + S.jobs(g, p).length, 0),
    by = id => UI.spot && UI.spot.id.startsWith(id),
    out = () => W.scene.id === 'yard',
    seenPage = k => g => g.pages[k] && g.pages[k] < g.day,
    free = g => g.opening >= 9,
    any = o => Object.keys(o || {}).length,
    sick = g => others(g).find(r => r.ill && !r.ill.vet),
    off = g => g.apps.find(a => a.st === 'booked' && a.when === g.day && S.rabbit(g, a.r[0])),
    cool = g => g.pens.some(p => S.jobs(g, p).includes('ice'));
  /* whoever lives in the pen you're standing at */
  H.here = g => {
    const p = UI.spot && UI.spot.job && S.pen(g, UI.spot.job);
    return p ? S.inPen(g, p).filter(r => !r.away) : [];
  };
  H.LIST = {
    walk: { when: g => g.opening === 1 && M.task, know: g => g.day > 1, now: 1 },
    pen: { when: g => g.opening >= 5 && by('pen') && UI.spot.n > 1, know: g => g.day > 3, early: 1 },
    rounds: { when: g => M.lots() && by('pen') && UI.spot.n > 1 && left(g) > UI.spot.n, know: () => 0 },
    ill: { when: sick, know: g => g.tally.healed > 0, busy: 1 },
    phone: { when: g => (g.call && !S.chatty(g.call)) || (g.door && out()), know: g => g.stats.calls > 2, busy: 1 },
    bye: { when: off, know: g => g.homes > 0 },
    photo: { when: () => UI.spot && UI.spot.snap, know: g => g.photos > 0 },
    hot: { when: cool, know: g => g.day > 28 },
    rain: { when: g => g.rainAt && S.getsWet(g).length, know: () => 0 },
    order: {
      when: g => out() && Object.keys(D.SUP).some(k => S.supLow(g, k) && !S.coming(g, k)),
      page: 1,
      know: g => g.stats.orders > 1
    },
    gifts: { when: g => g.dona && out(), page: 1, know: g => g.stats.gifts > 0 },
    tools: { when: g => g.toolAt && out(), know: g => any(g.tools) > 0 },
    full: { when: g => g.rab.length > 1 && !S.freePens(g).some(p => !S.isQuar(p.id)), know: g => g.day > 20 },
    days: { when: g => S.spOn(g), know: g => g.sp && g.sp.done > 0 },
    hearts: { when: g => UI.spot && UI.spot.watch && H.here(g).some(r => r.hearts < 3), know: g => g.stats.sat > 2 },
    ivy: { when: g => (by('penivy') || by('ivy')) && !UI.spot.n && g.ivy.sat !== g.day, know: g => g.ivy.lv > 1 },
    cup: { when: g => S.how(g) < S.MUG.fine && g.min < 1140, page: 1, know: g => g.day > 12 },
    jobs: { when: g => g.day >= 2 && document.querySelectorAll('#hud .jobs button').length > 1, know: g => g.day > 5 },
    lock: { when: g => g.min >= 1080 && !left(g) && !g.q.some(e => e.k === 'ring'), know: g => g.day > 3 },
    eve: { page: 1, know: () => 0 },
    trust: { when: g => g.trust < 2, page: 1, know: g => g.day > 14 },
    money: { when: g => g.cash < 60, page: 1, know: g => g.day > 14 },
    used: { when: g => S.usedTo(g) > 0 && out(), know: () => 0 },
    jar: { when: g => S.jar(g) && out(), page: 1, know: () => 0, was: g => !!g.save },
    land: {
      when: () => by('sg'),
      page: 1,
      know: g => any(g.land) > 0 || D.SITES.some(k => g.own[k]) || S.SPEC.some(k => g.own[k])
    },

    plan: { page: 1, know: g => g.ch > 1 || g.day > 14 },
    know: { page: 1, know: g => g.stats.sat > 2 },
    joy: { page: 1, know: g => g.tally.joys > 1 },
    ready: { page: 1, when2: g => g.day > 2, know: g => g.homes > 0 },
    notes: { page: 1, know: g => g.tally.written > 3 },
    first: { page: 1, know: () => 0 },
    hands: { when: () => UI.spot && UI.spot.wash, know: () => 0 },
    check: { page: 1, know: g => g.stats.spotted > 1 },
    vet: { page: 1, know: g => g.homes > 0 || g.ch > 1 },
    warnings: { page: 1, know: () => 0 },
    ring: { page: 1, know: () => 0 },
    loan: { page: 1, know: () => 0 },
    bond: { page: 1, know: g => g.tally.bonded > 0, was: g => any(g.bonds) > 0 },
    wob: { page: 1, know: () => 0 },
    big: { page: 1, know: g => g.big && g.big.left < 7 },
    spec: { page: 1, know: g => S.SPEC.some(k => g.own[k]) },
    list: { page: 1, when2: g => g.list.length, know: g => g.ch > 2 },
    fam: { page: 1, when2: g => g.apps.some(a => a.st !== 'home'), know: g => g.homes > 0 },
    homes: { page: 1, when2: g => g.gone.length, know: g => g.homes > 3 },
    help: { page: 1, when2: g => g.help.length, know: g => g.ch > 2 },
    foster: { page: 1, know: g => g.rab.some(r => S.foster(r)) || g.foster.length > 1 },
    thanks: { page: 1, when2: g => g.owe, know: g => g.thanks > 0 },
    post: { when: g => g.mail && g.mail.st === 'here' && out(), know: () => 0 },
    map: { page: 1, know: seenPage('app_map') },
    shop: { page: 1, know: seenPage('app_pet') },
    /* your very first post has Brenda telling you what to do, so that one doesn't count */
    thump: { page: 1, know: g => g.posts > 1 },
    raise: { page: 1, when2: g => g.fundOpen, know: g => !!g.lastAppeal },
    selling: { page: 1, know: () => 0 },
    bunbay: { page: 1, know: g => g.bun.n > 2 },
    price: { page: 1, know: g => any(g.price) > 1 },
    stall: { page: 1, know: g => !!g.lastEvent },
    band: { page: 1, know: () => 0 },
    meet: { page: 1, know: () => 0 },
    gate: { page: 1, know: g => g.gs.n > 2 },
    haggle: { page: 1, know: g => g.gs.n > 2 },
    honesty: { page: 1, know: () => 0 },
    sunday: { page: 1, know: () => 0 },
    grant: { page: 1, when2: S.grantNow, know: g => g.tally.grants > 0 },
    patch: { page: 1, know: g => Object.keys(g.patch.got).length > 0 },
    next: { page: 1, know: () => 0 },
    make: { page: 1, know: g => g.stats.made > 0 },
    build: { page: 1, know: g => Object.values(g.own).reduce((a, n) => a + n, 0) > 1 },
    play: { page: 1, know: g => g.tally.plays > 0 },
    wear: { page: 1, know: seenPage('app_wear'), was: g => Object.values((g.me && g.me.own) || {}).some(o => o[1]) },
    scrap: { page: 1, know: () => 0 },
    half: { page: 1, know: () => 0 }
  };

  /* In a new rescue's first fortnight things turn up one at a time, and their pages in the handbook turn up with them */
  const LATER = {
    selling: g => S.sellOpen(g),
    bunbay: g => S.sellOpen(g),
    price: g => S.sellOpen(g),
    patch: g => S.patchOpen(g),
    make: g => S.bakeOpen(g),
    gate: g => g.beats.table,
    haggle: g => g.beats.table,
    honesty: g => g.beats.box,
    sunday: g => g.day > 7,
    paper: g => g.day > 7,
    weeks: g => g.day > 7,
    radio: g => g.radio,
    eve: g => g.day > 8,
    thump: g => S.pageOpen(g),
    fans: g => S.pageOpen(g),
    raise: g => g.fundOpen,
    stall: g => g.fundOpen,
    grant: g => g.fundOpen,
    next: g => g.beats.farmer
  };
  /* and some aren't there at all till there's a reason for them. In Gentle people never get used to you, and nothing says a word about the reunion till the story's finished */
  const ONLY = { used: g => S.usedTo(g) > 0, band: g => S.has(g, 'band') > 0, meet: g => S.meetOpen(g) };
  const here = (g, k) => (!g ? k !== 'meet' : ONLY[k] ? ONLY[k](g) : !S.newOrder(g) || !LATER[k] || !!LATER[k](g));

  /* ---------- what's been seen ---------- */
  const key = k => 'b_' + k,
    dev = () => (UI.set.seen = UI.set.seen || {}),
    waiting = (g, k) => g.met['w_' + k];
  H.seen = (g, k) => !!(g.met[key(k)] || dev()[k]);
  const mark = (g, k) => {
    g.met[key(k)] = g.met[key(k)] || g.day;
    delete g.met['w_' + k];
  };
  /* is this one still to come? */
  const due = (g, k) => {
    const b = H.LIST[k];
    if (!b || !g || UI.set.hints === 0 || H.seen(g, k)) return 0;
    if (!b.early && !b.now && !free(g)) return 0;
    if (b.know(g) && !waiting(g, k)) {
      mark(g, k);
      return 0;
    }
    return 1;
  };
  /* a rescue that was going before there were boxes, or while they were turned off: only what it's never used is left to come */
  H.old = g => {
    if (!g) return;
    for (const k in H.LIST) {
      const b = H.LIST[k];
      if (!H.seen(g, k) && (b.know(g) || (b.was && b.was(g)))) mark(g, k);
    }
  };
  /* opening a rescue */
  H.start = g => {
    since = GAP;
    look = 1.2;
    want = null;
    H.on = null;
    if (!g.met.boxes) {
      g.met.boxes = g.day;
      if (g.opening > 1 || g.day > 1) H.old(g);
    }
  };

  /* ---------- what the words need to know ---------- */
  const about = g => {
    const f = g && g.apps.find(a => a.st === 'new' && a.want),
      o = g && off(g);
    return {
      g,
      ch: g ? g.ch : 1,
      way: S.way(g || {}),
      at: LL.Close.on ? LL.Close.on.id : '',
      van: D.WEEK[S.VAN.day],
      touch: LL.Hints.finger(),
      wide: UI.wide,
      gbp: UI.gbp,
      vet: g ? S.vetNew(g) : 188,
      owe: S.way(g || {}).loan || 1.4,
      quar: g ? S.quar(g).length : 1,
      sick: g && sick(g),
      want: f && S.rabbit(g, f.want),
      off: o && S.rabbit(g, o.r[0]),
      at: o ? S.clock(S.homeAt(g, o)) : '14:00'
    };
  };
  const say = (v, x) => (typeof v === 'function' ? v(x) : v || '');
  H.words = (k, g, now) => {
    const b = D.BOOK[k],
      x = about(g),
      q = now ? { ...b, ...b.now } : b;
    return {
      n: say(q.n, x),
      why: say(q.why, x),
      tap: say(q.tap, x),
      more: (b.more || []).map(t => say(t, x)).filter(Boolean)
    };
  };
  /* the picture, with a hand on it where there's something to press */
  const picture = k => {
    const t = LL.helpTap(k);
    return `<div class="hpic" data-help="${k}">${t ? `<i class="tap" style="left:${(t[0] * 100).toFixed(1)}%;top:${(t[1] * 100).toFixed(1)}%"><u></u>${UI.pic('point')}</i>` : ''}</div>`;
  };
  /* what to press, with a little hand */
  const press = t => `<p class="press">${UI.pic('point', 0.8)}<span>${t}</span></p>`;
  const paint = pan => {
    for (const n of pan.querySelectorAll('[data-help]'))
      if (!n.querySelector('canvas.art')) {
        const c = UI.copy(LL.helpPic(n.dataset.help));
        c.className = 'art';
        n.prepend(c);
      }
  };

  /* ---------- the box ---------- */
  const show = (H.show = (k, g, page) =>
    new Promise(done => {
      const t = H.words(k, g, !page || k === 'fam'),
        ask = !UI.set.asked,
        pop = UI.spot && UI.spot.snap,
        me = W.player,
        way = !page && me.path && { path: me.path, then: me.then };
      mark(g, k);
      dev()[k] = 1;
      if (!page) g.hinted = [g.day, (g.hinted && g.hinted[0] === g.day ? g.hinted[1] : 0) + 1];
      want = null;
      H.on = k;
      const answer = v => {
        UI.set.asked = 1;
        if (!v) {
          UI.set.hints = 0;
          UI.toast(WORDS.help.turnedOff, { pic: 'lamp', ms: 4600 });
        }
        M.saveSet();
        h.close();
      };
      const h = UI.open({
        cls: 'helpbox',
        stay: 1,
        guard: 600,
        w: 41,
        title: t.n,
        icon: 'lamp',
        html: `<div class="hrow">${picture(k)}<div class="hsay"><p>${t.why}</p>${t.tap ? press(t.tap) : ''}${ask ? `<p class="hask">${WORDS.help.wouldYouLike}</p>` : ''}</div></div>`,
        foot: ask
          ? `<button data-a="no" class="soft">${WORDS.help.noThanks}</button><button data-a="yes">${WORDS.help.yesPlease}</button>`
          : `<button data-a="no" class="soft small">${WORDS.help.notThese}</button><span class="grow"></span><button data-a="close">${WORDS.help.gotIt}</button>`,
        draw: paint,
        on: { yes: () => answer(1), no: () => answer(0) },
        done() {
          H.on = null;
          since = 0;
          look = 0.6;
          /* whoever it was hasn't stopped while you were reading */
          if (k === 'photo' && pop) {
            pop.l = 5;
            if (!W.moments.includes(pop)) W.moments.push(pop);
          }
          /* and off you go again, if you were on your way somewhere */
          if (way && !me.path && !UI.busy() && !M.cut) Object.assign(me, way);
          M.saveSet();
          M.save();
          done();
        }
      });
      A.play('hint');
    }));
  /* somebody who's had a rescue on this phone before, starting another */
  const again = g => {
    g.met.boxes2 = g.day;
    H.on = 'again';
    const h = UI.open({
      cls: 'helpbox',
      stay: 1,
      guard: 600,
      w: 40,
      title: WORDS.help.explainAgain,
      icon: 'lamp',
      html: `<div class="hrow">${picture('walk')}<div class="hsay"><p>${WORDS.help.youHaveSeenThese}</p></div></div>`,
      foot: `<button data-a="all" class="soft">${WORDS.help.allOfThem}</button><button data-a="close">${WORDS.help.justNewOnes}</button>`,
      draw: paint,
      on: {
        all() {
          UI.set.seen = {};
          M.saveSet();
          h.close();
        }
      },
      done() {
        H.on = null;
        since = GAP;
        look = 2.5;
      }
    });
    A.play('hint');
  };

  /* ---------- coming up over a page ----------
     UI.open calls this each time a page is drawn, and close-ups do the same */
  H.page = h => {
    const k = h.o ? h.o.help : h.help,
      g = G();
    if (h.helped === k) return;
    h.helped = k;
    want = null;
    if (!k || !g || UI.onTitle || H.on) return;
    const b = H.LIST[k];
    if (!b || !b.page || (h.o || h).nobox || !due(g, k) || (b.when2 && !b.when2(g))) return;
    if (since < PAGE) {
      g.met['w_' + k] = g.met['w_' + k] || g.day;
      const q = h.pan && h.pan.querySelector('.q');
      if (q) q.classList.add('dot1');
    } else want = { h, k, t: 0.5 };
  };
  /* one that's had to wait puts a dot on the question mark, and comes the next time the page is opened */
  H.dot = k => {
    const g = G();
    return !!(g && UI.set.hints !== 0 && H.LIST[k] && waiting(g, k) && !H.seen(g, k));
  };

  /* in the middle of a line, unless it's a name */
  const nextName = n => (/ [A-Z]/.test(n) ? n : UI.low(n));

  H.since = () => since;
  /* the other thing that stops you to tell you something: a new word for your phrasebook. They share the gap between them */
  H.clear = g => since >= GAP && !H.on && !want && H.quiet(g);
  H.rest = () => {
    since = 0;
    look = 0.6;
  };
  /* never while somebody's talking, a page is open, somebody's come to the gate, or you're out somewhere.
     busy: a box that's about the phone, or about somebody poorly, doesn't wait for those two */
  H.quiet = (g, busy) =>
    !UI.busy() &&
    !M.cut &&
    !UI.onTitle &&
    !M.ending &&
    !M.waiting &&
    !W.scene.away &&
    (!M.frozen || g.opening < 9) &&
    !document.querySelector('#toasts > *') &&
    (busy || (!g.call && !g.door && !sick(g) && !W.npcs.some(n => n.first)));
  /* and it doesn't stop you half way through a job, or on your way somewhere. The phone and somebody poorly can't wait for that */
  const still = busy => !M.working && !W.player.act && (busy || (!W.player.path && !W.player.move));
  H.step = dt => {
    const g = G();
    if (!g || UI.onTitle || H.on) return;
    since += dt;
    if (want) {
      const h = want.h,
        live = h.o ? !h.dead && UI.top() === h : LL.Close.on === h && !UI.stack.length;
      if (!live || UI.talking) want = null;
      else if (!M.cut && (want.t -= dt) <= 0) show(want.k, g, 1);
      return;
    }
    if ((look -= dt) > 0 || UI.set.hints === 0) return;
    look = 0.4;
    const n = g.hinted && g.hinted[0] === g.day ? g.hinted[1] : 0;
    for (const k in H.LIST) {
      const b = H.LIST[k];
      if (!b.when || (since < GAP && !b.now) || (n >= DAY && !b.busy)) continue;
      if (b.now && !M.cut && !UI.busy() && b.when(g) && !g.met.boxes2 && !g.met[key(k)] && Object.keys(dev()).length)
        return again(g);
      if (!due(g, k) || !still(b.busy) || !H.quiet(g, b.busy) || !b.when(g)) continue;
      return void show(k, g);
    }
  };
  /* somebody's just told you about this. If you've had the box, or they're turned off, it's the page in the handbook */
  H.tell = k => {
    const g = G();
    return due(g, k) ? show(k, g) : P.book(k).wait;
  };
  /* the switch in Settings has gone back on */
  H.back = () => {
    UI.set.asked = 1;
    H.old(G());
  };

  /* ---------- the handbook: one page at a time, and only what you've got to ---------- */
  P.book = id => {
    const g = G(),
      has = k =>
        (D.BOOK[k].ch <= (g ? g.ch : 9) && here(g, k)) ||
        (g && g.met[key(k)]) ||
        (g && k === 'half' && g.half.join) ||
        (g && k === 'help' && g.help.length),
      l = Object.keys(D.BOOK).filter(has),
      read = g ? g.pages : {},
      fresh = k => g && !read[k] && (g.ch > 1 ? D.BOOK[k].ch === g.ch : S.newOrder(g) && LATER[k] && !g.met[key(k)]),
      h = UI.open({ title: 'Handbook', one: 'book', icon: 'note', w: 54, cls: 'book', on: {} });
    let tab = (D.BOOK[id] && D.BOOK[id].in) || 'start';
    const shelves = D.SHELVES.filter(([s]) => l.some(k => D.BOOK[k].in === s)),
      list = () =>
        h.set({
          title: 'Handbook',
          icon: 'note',
          html: `<div class="tabs">${shelves
            .map(
              ([s, n]) =>
                `<button data-a="tab" data-v="${s}" class="${s === tab ? 'on' : ''}">${n}${l.some(k => D.BOOK[k].in === s && fresh(k)) ? ' <b>!</b>' : ''}</button>`
            )
            .join('')}</div><div class="grid3">${l
            .filter(k => D.BOOK[k].in === tab)
            .map(
              k =>
                `<button data-a="go" data-v="${k}" class="soft" style="line-height:1.1">${H.words(k, g).n}${fresh(k) ? ` <b>${WORDS.help.isNew}</b>` : ''}</button>`
            )
            .join(
              ''
            )}${tab === 'rab' ? `<button data-a="care" class="green">${WORDS.help.realCareFacts}</button>` : ''}</div>${g && g.ch < 5 ? `<p class="soft-t" style="margin-top:.4em">${WORDS.help.morePagesArriveAs}</p>` : ''}`,
          on: {
            tab(v) {
              tab = v;
              list();
            },
            go: one,
            care
          }
        }),
      one = k => {
        if (!has(k)) return list();
        const t = H.words(k, g),
          pair = D.BOOK[k].real,
          real = pair
            ? `<div class="real"><p><b>${WORDS.help.inTheGame}</b>${pair[0]}</p><p><b>${WORDS.help.forReal}</b>${pair[1]}</p></div>`
            : '',
          n = l[l.indexOf(k) + 1];
        tab = D.BOOK[k].in;
        if (g) {
          read[k] = read[k] || g.day;
          if (H.LIST[k]) mark(g, k);
        }
        const foot = `<button data-a="all" class="soft">${WORDS.help.allPages}</button><span class="grow"></span>${n ? `<button data-a="go" data-v="${n}" class="soft">${WORDS.help.next(nextName(H.words(n, g).n))}</button>` : ''}<button data-a="close">${WORDS.help.gotIt}</button>`;
        if (k === 'words' && g) return P.phrases(h, { foot, on: { all: list, go: one } });
        h.set({
          title: t.n,
          icon: 'note',
          html: `<div class="hrow">${picture(k)}<div class="hsay">${t.why ? `<p>${t.why}</p>` : ''}${t.tap ? press(t.tap) + real : ''}${t.more.map(x => `<p>${x}</p>`).join('')}${t.tap ? '' : real}${D.BOOK[k].care ? `<p><button data-a="care" class="green">${WORDS.help.realCareFacts}</button></p>` : ''}</div></div>`,
          foot,
          draw: paint,
          on: { all: list, go: one, care }
        });
      },
      care = () =>
        h.set({
          title: WORDS.help.realCareFacts,
          icon: 'heart4',
          html: `<div class="grid2">${D.TIPS.map(t => `<div class="card"><p class="bad-t">${t[0]}</p><p>${t[1]}</p></div>`).join('')}</div><p class="soft-t" style="margin-top:.5em">${WORDS.help.allOfThisComes}</p>`,
          foot: `<button data-a="all" class="soft">${WORDS.help.allPages}</button>`,
          on: { all: list }
        });
    id === 'care' ? care() : D.BOOK[id] ? one(id) : list();
    return h;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
