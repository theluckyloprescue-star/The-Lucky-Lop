/* The Lucky Lop: the game itself. Runs the clock, reads the controls, decides what the big button does, and plays the opening */
(LL => {
  const M = (LL.Main = {}),
    UI = LL.UI,
    W = LL.World,
    A = LL.Audio,
    T = LL.T,
    D = globalThis.LD,
    S = globalThis.Sim,
    $ = id => document.getElementById(id),
    { hypot, abs, min, max } = Math;
  let g = null,
    ctx,
    last = 0,
    clock = 0,
    ringT = 0,
    hudT = 0,
    sndT = 0;
  const P = W.player;
  M.run = 0;

  /* ---------- saving: three rescues, saved by itself ---------- */
  const mem = {},
    only = {};
  /* only: the phone refused the newest copy, so the one in memory is the right one */ const store = (M.store = {
    get(k) {
      if (only[k]) return mem[k] ?? null;
      try {
        return localStorage.getItem(k) ?? mem[k] ?? null;
      } catch (e) {
        return mem[k] ?? null;
      }
    },
    set(k, v) {
      mem[k] = v;
      try {
        localStorage.setItem(k, v);
        delete only[k];
        return 1;
      } catch (e) {
        only[k] = 1;
        return 0;
      }
    },
    del(k) {
      delete mem[k];
      delete only[k];
      try {
        localStorage.removeItem(k);
      } catch (e) {
        /* private mode */
      }
    }
  });
  const parse = s => {
    try {
      return s ? JSON.parse(s) : null;
    } catch (e) {
      return null;
    }
  };
  const good = s => (s && s.g && s.g.ivy && Array.isArray(s.g.pens) && Array.isArray(s.g.rab) ? s : null);
  /* a damaged save falls back to Sunday's copy */ M.slots = () =>
    [0, 1, 2].map(
      i =>
        good(parse(store.get('ll.save.' + i))) ||
        (store.get('ll.save.' + i) && M.sundays(i)[0]) ||
        (store.get('ll.save.' + i) && good(parse(store.get('ll.old.' + i)))) ||
        null
    );
  /* the first time each new version opens, it keeps a copy of every rescue exactly as it was before it. If an update ever went wrong, the next one could put it back */
  M.keepOld = () => {
    if (store.get('ll.old') === D.VERSION) return;
    for (const i of [0, 1, 2]) {
      const s = store.get('ll.save.' + i);
      if (s && good(parse(s)) && !store.set('ll.old.' + i, s)) store.del('ll.old.' + i);
    }
    store.set('ll.old', D.VERSION);
  };
  /* somebody you're in the middle of talking to, on the phone or at the gate, goes back where they were */
  const line = () => {
    const c = M.online;
    if (!c) return null;
    if (c.gate && !c.note && !g.door) return { door: c };
    return g.call ? { voice: [...g.voice, c] } : { call: c };
  };
  /* v is what shape it's in, and ver is which version of the game saved it */
  M.pack = () => ({
    v: 1,
    ver: D.VERSION,
    g: { ...g, out: g.out.filter(e => e.k !== 'morning'), ...line() },
    look: M.look,
    at: Date.now(),
    place: W.scene.away ? W.scene.back || ['office', 250, 228] : [W.scene.id, Math.round(P.x), Math.round(P.y)]
  });
  /* a rescue that's closed is only saved by the last page (shut), so opening it again shows you that page */
  M.save = shut => {
    if (!g || (g.over && !shut) || M.slot === undefined) return;
    const s = JSON.stringify(M.pack());
    let ok = store.set('ll.save.' + M.slot, s);
    /* no room left on the phone? Today matters more than a kept morning, a copy from before the last update, or a Sunday from a month ago */
    for (const k of ['ll.fine.', 'll.old.', ...OLDER.slice().reverse()])
      for (const i of [0, 1, 2]) {
        const c = k.startsWith('ll.') ? k + i : 'll.week.' + i + k;
        if (!ok && store.get(c)) {
          store.del(c);
          ok = store.set('ll.save.' + M.slot, s);
        }
      }
    if (!ok && !M.warned && !document.hidden) {
      M.warned = 1;
      UI.toast(WORDS.main.yourGameCannotBe, { pic: 'cross', cls: 'bad', ms: 7000 });
    }
    return ok;
  };
  /* what's been said lately, so it can be read again. The newest last: [day, minute, who, what]. who is '' for the game and 0 for you */
  const SAID = 70;
  UI.heard = (who, t) => {
    if (!g || g.over || UI.onTitle || !t) return;
    const l = (g.said = g.said || []),
      z = l[l.length - 1];
    if (z && z[3] === t && z[2] === who) return;
    l.push([g.day, Math.round(g.min), who, t.slice(0, 240)]);
    if (l.length > SAID) l.splice(0, l.length - SAID);
  };
  /* the last four Sundays, newest first: ll.week.0, then ll.week.0.1 and so on. Going back to one forgets any that came after it */
  const OLDER = ['', '.1', '.2', '.3'];
  M.sundays = (i = M.slot) => OLDER.map(k => good(parse(store.get('ll.week.' + i + k)))).filter(Boolean);
  M.keepWeek = () => {
    const l = M.sundays().filter(w => w.g.day < g.day);
    [M.pack(), ...l].slice(0, OLDER.length).forEach((w, n) => {
      const k = 'll.week.' + M.slot + OLDER[n];
      if (!store.set(k, JSON.stringify(w)) && n) store.del(k);
    });
    for (const k of OLDER.slice(l.length + 1)) store.del('ll.week.' + M.slot + k);
  };
  /* the last morning when everything was all right, for lift.js. Nothing in the game mentions it */
  /* the copies kept every morning, whichever way the day began */
  M.keep = () => {
    if (S.wd(g.day) === 0) M.keepWeek();
    M.keepFine();
  };
  M.keepFine = () => S.wasFine(M.g) && !S.way(M.g).safe && store.set('ll.fine.' + M.slot, JSON.stringify(M.pack()));
  M.fineDay = () =>
    [good(parse(store.get('ll.fine.' + M.slot))), ...M.sundays().filter(w => S.wasFine(w.g))]
      .filter(w => w && w.g.seed === g.seed && w.g.day < g.day)
      .sort((a, b) => b.g.day - a.g.day)[0];
  M.saveSet = () => {
    store.set('ll.set', JSON.stringify(UI.set));
    A.sfx = UI.set.sfx;
    A.music = UI.set.music;
    A.levels();
    W.calm = UI.set.calm ? 1 : 0;
    UI.fit();
  };
  M.drop = i => {
    store.del('ll.save.' + i);
    for (const k of OLDER) store.del('ll.week.' + i + k);
    store.del('ll.old.' + i);
    store.del('ll.fine.' + i);
  };

  /* ---------- getting around ---------- */
  let iris = 1,
    irisTo = 1,
    irisDone = null;
  M.fade = out =>
    new Promise(r => {
      const was = irisDone;
      irisDone = null;
      irisTo = out ? 0 : 1;
      if (was) was();
      if (UI.set.calm) {
        iris = irisTo;
        return setTimeout(r, 60);
      }
      if (iris === irisTo) return r();
      irisDone = r;
    });
  M.move = async (id, x, y, snd) => {
    M.cut = 1;
    await M.fade(1);
    if (snd) A.play(snd);
    W.go(id, x, y);
    await M.fade(0);
    M.cut = 0;
  };
  M.enter = () =>
    M.move('office', 250, 234, 'door').then(() => {
      P.dir = 'u';
      M.save();
    });
  M.leave = () =>
    M.move('yard', 480, 168, 'door').then(() => {
      P.dir = 'd';
      M.save();
    });

  /* ---------- jobs: one press each, or hold the button to keep going ---------- */
  const SND = {
      water: 'water',
      hay: 'hay',
      hay2: 'hay',
      greens: 'greens',
      greens2: 'greens',
      tidy: 'tidy',
      wound: 'care',
      wound2: 'care',
      care: 'care',
      care2: 'care',
      nest: 'care',
      ice: 'ice',
      dry: 'tidy'
    },
    WHERE = {
      water: 'water',
      hay: 'hay',
      hay2: 'hay',
      greens: 'pile',
      greens2: 'pile',
      tidy: 'tray',
      wound: 'far',
      wound2: 'far',
      care: 'far',
      care2: 'far',
      nest: 'far',
      ice: 'pile',
      dry: 'far'
    };
  M.SND = SND;
  /* everybody's done, morning or evening */
  M.roundDone = () => {
    if (S.left(g) || M.frozen) return;
    UI.toast(g.min >= S.DUSK ? WORDS.main.eveningRoundDoneLock : WORDS.main.morningRoundDone, {
      cls: 'good',
      pic: 'tick',
      sound: 'good'
    });
    LL.Panels.pop('round');
  };
  /* with this many pens lived in, every job's quicker, and holding the button takes you on to the next pen */
  const LOTS = 6,
    trek = ([x, y]) => {
      let [a, b, d] = [P.x, P.y, 0];
      for (const [c, e] of W.route(W.scene, a, b, x, y + 4) || []) {
        d += hypot(c - a, e - b);
        [a, b] = [c, e];
      }
      return d;
    };
  M.lots = () => g.pens.filter(p => S.inPen(g, p).length).length >= LOTS;
  const pace = s => (M.lots() ? s * 0.6 : s);
  /* the pen you're on your way to, with the button still down */
  M.going = null;
  /* on to the nearest one that wants something, in the yard or in the shed, wherever you are. Quarantine's left till last, so there's only one lot of
     washing your hands. It never rings anybody or opens a page: if that's what a pen needs, it's for you to stop and look */
  M.onward = () => {
    if (!M.held || M.going || !M.lots() || UI.busy() || M.cut || M.only || M.task || M.frozen) return;
    const l = M.spots()
      .filter(s => s.care)
      .map(s => [s, (S.isQuar(s.job) ? 1e5 : 0) + trek(s.at)])
      .sort((a, b) => a[1] - b[1]);
    if (!l.length) return;
    const { id, at } = l[0][0];
    M.going = M.want = id;
    LL.Hints.did('hold');
    W.walk(P, at[0], at[1] + 4, () => {
      M.going = null;
      find();
      if (M.held && UI.spot && UI.spot.id === id && UI.spot.care) M.act();
    });
  };
  /* let go, and you stop where you are */
  const halt = () => {
    if (!M.going || (M.held && P.path)) return;
    M.going = null;
    P.path = P.then = null;
    P.move = 0;
  };
  /* after anybody in quarantine, before you touch anybody else */
  M.wash = p => {
    if (M.working) return;
    M.working = 1;
    S.wash(g);
    P.act = 'tend';
    P.actT = pace(0.9);
    P.done = () => {
      M.working = 0;
      if (M.held && UI.spot && UI.spot.job === p.id && UI.spot.care) M.act();
    };
    A.play('water');
    W.say(P.x, P.y - 46, WORDS.newcomers.scrubScrub, '#cfe9ff');
    W.puff(P.x, P.y - 14, 6);
    LL.Hints.did('wash');
    UI.hud();
  };
  M.job = p => {
    if (M.working) return;
    const j = S.jobs(g, p)[0];
    if (!j) return;
    const r = S.doJob(g, p, j);
    if (!r.ok) {
      if (r.need) M.short(r);
      return;
    }
    M.working = 1;
    const b = W.boxOf(p.id),
      [x, y] = b[WHERE[j]];
    P.act = 'tend';
    P.actT = pace(0.42);
    P.dir = p.id === 'ivy' || p.id === 'Q' ? (x > P.x ? 'r' : 'l') : 'u';
    P.done = () => {
      M.working = 0;
      if (!S.jobs(g, p).length) M.onward();
      else if (M.held && UI.spot && UI.spot.job === p.id) {
        LL.Hints.did('hold');
        M.act();
      }
    };
    const pic = {
      water: () => LL.P.rain,
      hay: () => LL.P.bale,
      hay2: () => LL.P.bale,
      greens: () => LL.greens,
      greens2: () => LL.greens,
      tidy: () => LL.P.litter,
      ice: () => LL.P.frost,
      dry: () => LL.P.towel
    }[j];
    const c = W.spr('toss' + j, () => (pic ? pic()() : LL.heart()));
    W.toss(c, P.x, P.y - 30, x, y - 6, () => {
      W.puff(x, y - 2, 3);
    });
    A.play(SND[j]);
    UI.buzz && UI.buzz();
    M.toolJob(j, x, y);
    if (!r.left && g.min < S.DUSK) LL.Panels.notice(p);
    if (!r.left) {
      for (const n of S.inPen(g, p)) {
        const q = n.id === 'ivy' ? W.ivy : W.buns[n.id];
        if (q && !q.hidden) W.hearts(q.x, q.y - 18, 2);
      }
      M.roundDone();
    }
    UI.hud();
  };
  M.short = async r => {
    const k = r.need,
      one = D.SUP[k],
      c = S.orderCost(g, { [k]: 1 }, 1);
    A.play('no');
    const poor = g.cash < c,
      nm = { greens: 'greens', litter: 'litter' }[k] || one.n.toLowerCase(),
      half = k === 'litter' && g.sup.litter > 0.4 && g.thin !== g.day,
      v = await UI.ask(
        WORDS.main.outOf + nm,
        poor
          ? WORDS.main.noLeftAndNo(nm, g.fav >= 1 ? WORDS.main.anotherRescueWillLend : WORDS.main.aNeighbourWillLend)
          : r.say,
        [
          poor
            ? [WORDS.main.borrowSome, g.fav >= 1 ? WORDS.main.oneFavourTakesAn : WORDS.main.costsTrustTakesAn]
            : [WORDS.main.fetchOneNow, UI.gbp(c) + WORDS.main.takesAnHour],
          ...(half ? [[WORDS.main.halfTraysToday, WORDS.main.theyGetDirtySooner, 'soft']] : []),
          [WORDS.main.notNow]
        ],
        { w: 30, pic: `<p class="mid">${UI.pic(one.pic, 2)}</p>` }
      );
    if (half && v === 1) {
      S.setThin(g, 1);
      A.play('tap');
      UI.toast(WORDS.main.halfTraysTodayOrder, { pic: one.pic });
      return;
    }
    if (v === 0) {
      if (poor) {
        const f = S.borrow(g, k);
        A.play('good');
        UI.toast(f ? WORDS.main.borrowedFromAnotherRescue : WORDS.main.borrowedFromNextDoor, {
          pic: one.pic,
          cls: f ? 'good' : ''
        });
      } else {
        S.order(g, { [k]: 1 }, 1);
        A.play('spend');
        UI.toast(WORDS.main.oneFetchedNOne(one.n, one.one), { pic: one.pic });
      }
    }
  };

  /* ---------- what is near enough to use ---------- */
  M.REACH = 56; /* how near an arrow counts as there */
  const near = (x, y, r = 34) => {
      const d = hypot(P.x - x, (P.y - y) * 1.15);
      return d < r ? d : 0;
    },
    by = b => {
      const dx = max(b[0] - P.x, 0, P.x - b[0] - b[2]),
        dy = max(b[1] - P.y, 0, P.y - b[1] - b[3]);
      return hypot(dx, dy);
    };
  const who = l => UI.list(l.map(r => r.name)),
    low = UI.low;
  M.who = who;
  const penSpot = p => {
    const l = S.inPen(g, p),
      jobs = S.jobs(g, p),
      ivy = p.id === 'ivy',
      { at, box } = W.penAt(p.id);
    if (!l.length)
      return {
        id: 'pen' + p.id,
        at,
        box,
        r: 24,
        label: g.booked.some(b => b.pen === p.id)
          ? WORDS.main.readyAndWaiting
          : p.spare
            ? WORDS.main.theSpareCrate
            : WORDS.main.anEmptyPen,
        icon: 'house',
        do: () => LL.Panels.pen(p.id)
      };
    const look = {
        label: ivy ? WORDS.main.sitWithIvy : WORDS.main.theirNotes,
        icon: ivy ? 'paw' : 'note',
        do: () => (ivy ? LL.Panels.ivy() : LL.Panels.pen(p.id))
      },
      /* somebody in here is in the middle of something */
      tale = !jobs.length && LL.Panels.plotIn(p),
      bad = l.find(r => r.q && r.q.now),
      /* somebody you've already been told about */
      needs = !ivy && !bad && l.find(r => S.ails(r).some(x => x.o.w > 0)),
      ring = needs && {
        label: S.say(WORDS.poorly.needsRebecca, needs),
        icon: 'phone',
        cls: 'red',
        do: () => LL.Panels.ring(needs.id)
      },
      /* she's paid on the day, so if there isn't enough yet the big button's for looking after them, and ringing her's the small one */
      short = needs && g.cash < (S.things(g, needs)[0] || { c: 0 }).c,
      /* something to see to, and the notes are where you do it */
      ail =
        !ivy &&
        l.some(
          r =>
            (r.ill && !r.ill.vet) || (r.sign && (r.sign.seen || (r.looked !== g.day && (r.sign.tip || g.ivy.lv >= 2))))
        ),
      watch = {
        label: S.say(l.length > 1 ? WORDS.newcomers.watchThem : WORDS.newcomers.watchName, l[0]),
        icon: 'eye',
        watch: 1,
        do: () => LL.Panels.kneel(p.id)
      };
    return {
      id: 'pen' + p.id,
      at,
      box,
      r: 24,
      far: jobs.length ? M.far(jobs[0]) : 20,
      job: p.id,
      ...(S.mustWash(g, p.id)
        ? {
            label: WORDS.newcomers.washYourHands,
            wash: 1,
            care: jobs.length,
            icon: 'soap',
            do: () => M.wash(p),
            alt: look
          }
        : bad
          ? {
              label: S.say(WORDS.newcomers.somethingsWrongWith, bad),
              icon: 'eye',
              cls: 'red',
              do: () => LL.Panels.rush(bad.id)
            }
          : needs && !(jobs.length && short)
            ? {
                ...ring,
                alt: jobs.length ? { label: S.JOB[jobs[0]].n, n: jobs.length, icon: 'hand', do: () => M.job(p) } : look
              }
            : jobs.length
              ? {
                  label: jobs[0] === 'tidy' && S.tool(g, 'broom') ? WORDS.main.sweepItOut : S.JOB[jobs[0]].n,
                  n: jobs.length,
                  care: 1,
                  icon: jobs[0] === 'tidy' && S.tool(g, 'broom') ? 'broom' : 'hand',
                  do: () => M.job(p),
                  alt: ring || look
                }
              : tale
                ? {
                    label: WORDS.plots.whatIsNDoing(tale.r.name),
                    icon: 'eye',
                    do: () => LL.Panels.plot(tale.r.id),
                    alt: look
                  }
                : ivy
                  ? look
                  : ail
                    ? { ...look, alt: watch }
                    : { ...watch, alt: look })
    };
  };
  /* while a rescue's closing there's only what closed.js says there is */
  M.only = null;
  M.spots = () => {
    if (M.only) return M.only.spots();
    const L = [],
      o = W.scene.id;
    if (W.scene.away) return W.scene.spots ? W.scene.spots() : L;
    const add = s => {
        if (s.label) L.push({ r: 34, icon: 'hand', ...s });
      },
      pl = W.PLACE,
      op = W.OPLACE;
    if (M.task) {
      const t = M.task;
      if (t.scene === o)
        add({
          id: 'task',
          at: [t.x, t.y],
          arrow: [t.mx, t.my],
          r: M.REACH,
          label: t.label,
          icon: t.icon,
          do: t.go,
          cls: t.cls
        });
      if (t.scene !== o)
        o === 'yard'
          ? add({ id: 'door', at: pl.door, r: M.REACH, label: WORDS.main.goInside, icon: 'door', do: M.enter })
          : add({ id: 'door', at: op.door, r: M.REACH, label: WORDS.main.goOutside, icon: 'door', do: M.leave });
      if (!t.also) return L;
    }
    for (const n of W.npcs)
      if (n.where === o && n.talk)
        add({
          id: 'n' + n.name,
          at: [n.x + 27, n.y - 3],
          r: 52,
          first: 1,
          label: n.label || 'Talk',
          icon: 'talk',
          do: () => {
            /* they've just set off */
            if (!n.talk) return;
            P.dir = P.x >= n.x ? 'l' : 'r';
            n.dir = P.x >= n.x ? 'r' : 'l';
            n.say = 1;
            n.talk(n);
          }
        });
    for (const n of W.npcs)
      if (n.where === o && n.chat && !n.leaving)
        add({
          id: 'h' + n.name,
          at: [n.x, n.y + 5],
          r: 34,
          soft: 1,
          box: n.box,
          label: n.label || WORDS.main.talkTo + S.nm(n.k),
          icon: 'talk',
          do: n.chat
        });
    if (M.shut()) {
      if (o === 'yard')
        add({ id: 'door', at: pl.door, r: M.REACH, label: WORDS.main.goInside, icon: 'door', do: M.enter });
      else {
        add({ id: 'door', at: op.door, r: 24, soft: 1, label: WORDS.main.goOutside, icon: 'door', do: M.leave });
        add({ id: 'keys', at: [172, 158], r: 400, label: WORDS.main.lockUpForThe, icon: 'key', do: () => M.lockUp() });
      }
      return L;
    }
    /* the first morning: until Ivy's had her breakfast there's only her, and the door. The computer and the key can wait */
    if (M.frozen && !M.task && o === 'office') {
      if (!W.ivyAway) add(penSpot(S.pen(g, 'ivy')));
      add({ id: 'door', at: op.door, r: 24, label: WORDS.main.goOutside, icon: 'door', do: M.leave });
      return L;
    }
    const pop = LL.Panels.popSpot();
    if (pop) add(pop);
    if (o === 'yard') {
      for (const p of g.pens)
        if (p.id !== 'ivy' && p.id !== 'Q' && p.id !== M.due && (p.id !== 'N' || S.inPen(g, p).length)) add(penSpot(p));
      add({ id: 'door', at: pl.door, r: 30, label: WORDS.main.goInside, icon: 'door', do: M.enter });
      if (S.canGo(g))
        add({
          id: 'gate',
          at: pl.gate,
          r: 44,
          first: 1,
          label: WORDS.main.setOff,
          icon: 'coin',
          cls: 'red',
          do: () => LL.Panels.event()
        });
      else if (S.canMorn(g))
        add({
          id: 'gate',
          at: pl.gate,
          r: 44,
          first: 1,
          label: WORDS.main.startTheMorning,
          icon: 'carrier',
          cls: 'red',
          do: () => LL.Panels.mornEvent()
        });
      const c = S.cardDue(g),
        let1 = M.letter();
      if (c || let1 || S.postIn(g))
        add({
          id: 'post',
          at: [66, 218],
          r: 34,
          first: 1,
          label: WORDS.main.openThePost,
          icon: 'post',
          do: () => LL.Panels.inTheBox()
        });
      if (S.canPick(g))
        add({
          id: 'bed',
          at: pl.bed,
          r: 32,
          label: WORDS.main.pickGreens,
          icon: 'basket',
          do: () => {
            const n = S.pickBed(g);
            A.play('greens');
            P.act = 'tend';
            P.actT = 0.5;
            W.sparks(664, 326, 10, ['#8ccb5d', '#c3ea88', '#ffd400']);
            UI.toast(WORDS.main.greensFor + n + WORDS.main.moreRabbitDinners, { pic: 'basket', cls: 'good' });
            LL.Panels.pop('beds');
          }
        });
      if (g.opening >= 9 || g.day > 2) {
        if (g.beats.flowers)
          add({
            id: 'flowers',
            at: g.beats.gopen ? [800, 516] : [392, 350],
            r: 22,
            label: 'Look',
            icon: 'eye',
            do: M.flowers
          });
        else M.flowerSpot(add);
        LL.Panels.sights(g, add);
        LL.Panels.yardSpots(g, add);
        LL.Panels.littleSpots(g, add);
        LL.Panels.storeSpots(g, add);
        LL.Panels.makeSpot(g, add);
        LL.Panels.momSpots(g, add);
        LL.Panels.daySpots(g, add);
        LL.Panels.toolSpots(g, add);
        LL.Panels.moreSights(g, add);
        add({
          id: 'sign',
          at: [W.signAt(g), 284],
          r: 22,
          label: WORDS.main.readTheSign,
          icon: 'eye',
          do: () => UI.tell(WORDS.main.theLuckyLopThere)
        });
        S.sacks(g)
          ? add({ id: 'heap', at: [882, 434], r: 28, label: WORDS.main.bagUpTheMuck, icon: 'hand', do: M.bag })
          : add({
              id: 'heap',
              at: [882, 434],
              r: 26,
              label: 'Look',
              icon: 'eye',
              do: () => UI.tell(g.muckpile > 6 ? WORDS.main.thatIsALot : WORDS.main.theCompostHeapIt)
            });
        add({
          id: 'bench',
          at: [560, 350],
          r: 24,
          label: WORDS.main.sitOnTheBench,
          icon: 'mug',
          do: () => M.rest('bench')
        });
      }
      for (const s of LL.gateSpots(g)) add(s);
      if (W.ivyOut && !W.ivyRide && !pop) {
        const b = W.ivy;
        add({
          id: 'ivy',
          at: [b.x, b.y + 4],
          r: 30,
          label: S.mustWash(g, 'ivy')
            ? WORDS.newcomers.washYourHands
            : g.ivy.sat === g.day
              ? WORDS.main.sayHelloToIvy
              : WORDS.main.sitWithIvy,
          icon: 'paw',
          idle: g.ivy.sat === g.day && !S.mustWash(g, 'ivy'),
          do: () => {
            /* she can smell somebody new on you */
            if (S.mustWash(g, 'ivy')) M.wash(S.pen(g, 'ivy'));
            else if (g.ivy.sat === g.day) M.hello();
            else LL.Panels.ivy();
          }
        });
      }
    } else {
      const iv = S.pen(g, 'ivy');
      if (!W.ivyAway && !pop) add(penSpot(iv));
      const q = S.pen(g, 'Q');
      if (q) add(penSpot(q));
      const out = W.npcs.some(n => n.talk && n.where === 'yard' && !n.leaving);
      add({
        id: 'door',
        at: op.door,
        r: out ? 34 : 24,
        label: out ? WORDS.main.somebodysOutside : WORDS.main.goOutside,
        icon: 'door',
        cls: out ? 'red' : '',
        do: M.leave
      });
      if (g.call)
        add({
          id: 'phone',
          at: op.phone,
          r: 40,
          box: [180, 108, 30, 4],
          first: 1,
          label: WORDS.main.answerThePhone,
          icon: 'phone',
          cls: 'red',
          do: () => LL.Panels.phone(g.call)
        });
      else if (g.voice.length)
        add({
          id: 'phone',
          at: op.phone,
          r: 24,
          box: [180, 108, 30, 4],
          label: WORDS.main.ringBack,
          icon: 'phone',
          n: g.voice.length,
          do: () => LL.Panels.phone(g.voice[0])
        });
      if (S.paperHere(g))
        add({
          id: 'paper',
          at: [LL.MAT[0] - 8, LL.MAT[1] - 17],
          r: 26,
          box: [LL.MAT[0] - 18, LL.MAT[1] - 16, 36, 18],
          first: 1,
          label: WORDS.sunday.pickUpThePaper,
          icon: 'post',
          do: () => LL.Panels.paper()
        });
      if (S.onDesk(g))
        add({
          id: 'bills',
          at: [LL.POST[0] + 14, 172],
          r: 20,
          box: [LL.POST[0] - 14, LL.POST[1] - 20, 28, 22],
          first: 1,
          label: WORDS.sunday.openTheEnvelopes,
          icon: 'post',
          n: S.onDesk(g),
          do: () => LL.Close.bills()
        });
      if (S.tinsHere(g))
        add({
          id: 'tins',
          at: [LL.TINS[0], LL.TINS[1] + 8],
          r: 28,
          first: 1,
          label: WORDS.stock.countTheTins,
          icon: 'tin',
          do: () => LL.Panels.tins()
        });
      if (g.stashDue)
        add({
          id: 'stash',
          at: [448, 218],
          r: 30,
          first: 1,
          label: WORDS.main.lookUnderTheCushion,
          icon: 'eye',
          do: M.stash
        });
      add({
        id: 'pc',
        at: op.computer,
        r: 26,
        box: [225, 90, 46, 20],
        label: WORDS.main.useTheComputer,
        icon: 'hand',
        n: LL.Panels.unseen(g),
        dot: 1,
        do: () => LL.Panels.computer()
      });
      add({
        id: 'book',
        at: op.book,
        r: 26,
        box: [287, 114, 34, 0],
        label: WORDS.main.moneyBook,
        icon: 'coin',
        do: () => LL.Panels.money()
      });
      LL.Panels.youSpots(g, add);
      add({
        id: 'board',
        at: [112, 152],
        arrow: [34, 152],
        r: 34,
        box: [18, 30, 136, 60],
        label: WORDS.main.theBigPlan,
        icon: 'house',
        do: () => LL.Panels.board()
      });
      add({
        id: 'tro',
        at: op.trophies,
        r: 34,
        box: [344, 30, 146, 70],
        label: 'Trophies',
        icon: 'star',
        do: () => LL.Panels.trophies()
      });
      add({
        id: 'kettle',
        at: op.kettle,
        r: 26,
        tiny: 1,
        box: [128, 70, 24, 22],
        label: g.tea ? WORDS.main.theKettleIsEmpty : WORDS.main.makeTea,
        icon: 'mug',
        do: M.tea
      });
      LL.Panels.momSpots(g, add);
      const pal = S.bookWith(g);
      add({
        id: 'scrap',
        at: [76, 158],
        r: 16,
        tiny: 1,
        box: [54, 122, 44, 28],
        label: pal ? WORDS.scrap.withSomebody(S.nm(pal)) : WORDS.main.theScrapbook,
        icon: 'photo',
        do: () => LL.Panels.scrap(pal && 'with', pal)
      });
      add({ id: 'keys', at: [172, 163], r: 14, label: WORDS.main.lockUpForThe, icon: 'key', do: () => M.lockUp() });
      if (LL.weekArt.there(g))
        add({
          id: 'weeks',
          at: [163, 160],
          r: 14,
          tiny: 1,
          box: [157, 10, 28, 26],
          label: S.calDue(g) ? WORDS.weeks.putLastWeekUp : WORDS.weeks.theCalendar,
          icon: 'photo',
          n: S.calDue(g) ? 1 : 0,
          dot: 1,
          do: () => LL.Panels.weeks()
        });
      if (LL.herPoster(g) && !W.ivyAway && !W.ivyBusy && g.min >= 1080 && g.tucked !== g.day)
        add({ id: 'tuck', at: [424, 240], r: 34, first: 1, label: WORDS.main.tuckHerIn, icon: 'moon', do: M.tuck });
      if (S.has(g, 'fitout'))
        add({ id: 'rug', at: [292, 242], r: 13, label: M.sitLabel(), icon: 'mug', do: () => M.rest() });
    }
    return L;
  };
  /* what the button does: the nearest thing. But if you tapped something, it's that, until you walk off */
  M.want = null;
  /* the nearest thing to a place, out of everything you could do from there */
  M.nearest = (x, y) => {
    let b = null,
      bd = 1e9;
    for (const s of M.spots()) {
      let d = hypot(x - s.at[0], y - s.at[1]);
      if (s.arrow) d = min(d, hypot(x - s.arrow[0], y - s.arrow[1]));
      if (d >= s.r) {
        const q = s.box ? by(s.box) : 99;
        if (q >= (s.far || 20)) continue;
        d = 14 + q;
      }
      d -= s.first ? 24 : 0;
      if (s.id === M.want) d -= 60;
      if (UI.spot && s.id === UI.spot.id) d -= 5;
      /* a soft one gives way to anything else you're near. With a number of its own, it only comes up once you've tapped it */
      if (s.soft) d += s.soft < 2 ? 18 : s.id === M.want ? 0 : s.soft;
      /* and something that's only there to be looked at gives way to a job. You can still tap it */
      else if (!s.first && !/^pen/.test(s.id) && (s.idle || s.icon === 'eye')) d += 12;
      if (d < bd) {
        bd = d;
        b = s;
      }
    }
    return b;
  };
  const find = () => {
    if (M.waiting) {
      const up = { label: WORDS.main.getUp, icon: 'hand', do: () => M.getUp() },
        pop = LL.Panels.popSpot();
      UI.spot = pop ? { ...pop, alt: up } : { id: 'up', at: [P.x, P.y], ...up };
      return;
    }
    /* walking on to the next pen: the button says so all the way there, whatever you go past */
    if (M.going) {
      UI.spot = { id: 'going', at: [P.x, P.y], label: WORDS.main.onToTheNextPen, icon: 'hand', do: () => {} };
      return;
    }
    let b = M.nearest(P.x, P.y);
    /* the scrapbook's on the table under the big plan, and the calendar's over the key. Whichever's nearer gets the big button, and the other one gets the small one */
    const twin = b && { scrap: 'board', board: 'scrap', keys: 'weeks', weeks: 'keys' }[b.id];
    if (twin && !b.alt && P.y < 190 && (twin === 'keys' || twin === 'weeks' || P.x < 140)) {
      const o = M.spots().find(s => s.id === twin);
      if (o) b = { ...b, alt: o };
    }
    /* Ivy has come to see you: she gets the big button if you have not gone anywhere, and whatever you are standing at gets the small one */
    const pop = M.only ? null : LL.Panels.popSpot();
    if (pop && b && b.id !== 'pop')
      b = pop.first ? { ...pop, alt: b } : hypot(P.x - pop.at[0], P.y - pop.at[1]) < pop.r ? { ...b, alt: pop } : b;
    const m = M.only ? null : M.shot();
    if (b || m) {
      b = b || { id: 'none', none: 1 };
      b.snap = m;
    }
    UI.spot = b;
  };
  M.act = alt => {
    if (M.touch && !UI.busy()) return M.touch.next();
    const s = UI.spot;
    if (!s || UI.busy() || M.cut || s.none) return;
    if (alt) {
      if (s.alt) {
        A.play('tap');
        s.alt.do();
      }
      return;
    }
    if (!s.job || !S.jobs(g, S.pen(g, s.job)).length) A.play('tap');
    s.do();
  };

  /* ---------- small things to do ---------- */
  M.tea = () => {
    if (g.tea) return UI.tell(WORDS.main.oneIsEnoughYou);
    P.act = 'tend';
    P.actT = 0.6;
    A.play('tea');
    S.tea(g);
    UI.toast(WORDS.main.aProperCupOf, { pic: 'mug', cls: 'good' });
    LL.Panels.pop('tea');
  };
  /* sit down until something happens. Time runs on, and stops for anything that needs you */
  M.sitLabel = () =>
    g.min < S.DUSK ? WORDS.main.sitUntil1600 : g.min < S.END - 60 ? WORDS.main.sitUntil2000 : WORDS.main.sitForAWhile;
  /* seat: which bench. You see the view from it, in bench.js. There's no view from the rug, so there you just sit */
  M.rest = async seat => {
    const n = S.left(g);
    if (n || (g.call && !S.chatty(g.call)) || (g.wait && (S.beatOf(g.wait) || {}).who !== 'letter') || g.door) {
      const v = await UI.ask(
        WORDS.main.sitDownNow,
        n
          ? WORDS.main.notDoneYetAnd(n, n > 1 ? WORDS.main.jobsAre : WORDS.main.jobIs)
          : WORDS.main.somebodyIsWaitingFor,
        [[WORDS.main.notYet], [WORDS.main.sitDownAnyway, '', 'soft']],
        { icon: 'mug' }
      );
      if (v !== 1) return;
    }
    P.act = 'sit';
    P.keep = '';
    P.actT = 0;
    P.dir = 'd';
    A.play('care');
    const comes = W.scene.id === 'yard' && LL.Panels.pop('bench');
    let said = '';
    if (g.rested !== g.day) {
      g.rested = g.day;
      g.you = min(100, g.you + 8);
      if (seat) said = D.IDLE[g.day % D.IDLE.length];
      else UI.toast(D.IDLE[g.day % D.IDLE.length], { pic: 'paw' });
    }
    M.waiting = {
      to: g.min < S.DUSK ? S.DUSK : S.END - 60,
      call: g.call,
      n: W.npcs.filter(n => n.talk).length,
      seat,
      said: W.ivyOut && !comes ? said : ''
    };
    const b = W.ivy;
    if (b && !comes && !W.ivyBusy && (W.scene.inside ? !W.ivyOut : W.ivyOut))
      b.go(P.x + 36, P.y + 3, 0, () => {
        b.flip = 1;
        b.pose = 'loaf';
        b.t = 20;
      });
  };
  M.getUp = async why => {
    M.waiting = null;
    if (LL.Bench.on) await LL.Bench.shut();
    if (P.act === 'sit') P.act = '';
    P.keep = '';
    if (why) UI.toast(why, { pic: 'sun' });
  };
  /* you're looking at the view, and nothing's on top of it */
  const view = () => LL.Bench.on && M.waiting && !UI.stack.length && !UI.talking && !UI.hold;
  /* the allotment buys what the rabbits leave behind */
  M.bag = () => {
    if (M.working) return;
    M.working = 1;
    P.act = 'tend';
    P.actT = 0.9;
    A.play('dig');
    P.done = () => {
      M.working = 0;
      const n = S.bag(g);
      if (n) {
        A.play('coin');
        UI.toast(WORDS.main.theAllotmentBoughtOf(n, n > 1 ? 'sacks' : 'sack', UI.gbp(n * 2, 1)), {
          pic: 'coin',
          cls: 'good'
        });
      }
    };
  };
  M.hello = () => {
    const b = W.ivy,
      lv = g.ivy.lv;
    b.hops = [];
    b.pose = lv >= 3 ? 'happy' : 'back';
    b.t = 2.4;
    if (lv >= 3) W.hearts(b.x, b.y - 26, 2);
    A.play(lv >= 3 ? 'purr' : 'step');
    W.say(b.x, b.y - 38, lv >= 3 ? 'purr' : '...', '#fff2b0');
  };
  M.stash = () => {
    g.stashDue = 0;
    const s = S.takeStash(g);
    if (!s) return;
    A.play('trophy');
    W.extra = W.extra.filter(e => e.k !== 'stash');
    UI.open({
      title: WORDS.main.ivysStash,
      icon: 'star',
      w: 24,
      html: `<div class="row"><div>${UI.bunny({ id: 'ivy' }, 'back', 1.4)}</div><div class="grow"><p class="big">${s[0]}</p><p>${s[1]}</p><p class="soft-t">${WORDS.main.foundOfLengthLength2(g.stash.length, D.STASH.length)}</p></div></div>`,
      foot: `<button data-a="close">${WORDS.main.putItBack}</button>`
    });
  };
  M.shot = () => {
    if (!S.canSnap(g) || g.day < 3) return null;
    for (const m of W.moments) if (m.l > 0 && hypot(m.b.x - P.x, m.b.y - P.y) < 120) return m;
    return null;
  };
  M.snap = () => {
    const m = UI.spot && UI.spot.snap;
    if (!m) return;
    const r = m.b.r;
    m.l = 0;
    S.snap(g, r.id === 'ivy' ? 'ivy' : m.k, r);
    A.play('photo');
    M.flash = 1;
    UI.toast(
      WORDS.main.aPhotoOfName(
        r.name,
        !S.pageOpen(g) ? WORDS.fortnight.onYourPhone : g.posts ? WORDS.main.postItOnThump : WORDS.main.postItFromThe
      ),
      { pic: 'photo', cls: 'good' }
    );
  };

  /* ---------- things that happen ---------- */
  const walkIn = (id, look, o = {}) => {
    let n = W.npc(id);
    if (n && !n.leaving) return n;
    /* the last one's still on the way out. They carry on, and this one's somebody else */
    if (n) n.name = id + '~';
    n = W.person(id, look, -8, 230 + (o.dy || 0));
    n.ghost = 1;
    n.path = [[o.x || 430, 230 + (o.dy || 0)]];
    n.talk = null;
    n.then = () => {
      n.dir = o.dir || 'd';
      n.talk = o.talk;
      n.label = o.label;
      o.then && o.then(n);
    };
    /* you can't see them walk up from in here, so by the time you've heard they're there */
    if (o.now || W.scene.inside) {
      n.path = null;
      n.x = o.x || 430;
      n.then();
      n.then = null;
    }
    return n;
  };
  M.walkIn = walkIn;
  M.off = (id, then) => {
    const n = W.npc(id);
    if (!n) return then && then();
    n.talk = null;
    n.leaving = 1;
    n.path = [[-14, 230]];
    n.then = () => {
      W.npcs = W.npcs.filter(q => q !== n);
      then && then();
    };
  };
  /* what a family looks like is dealt fresh for every new game, so a name never says anything about a face.
     Grey hair stays with the few who say they are retired, or eighty-one */
  const deal = (seed, n) => {
    let r = (seed ^ 0x2f6e2b1) >>> 0;
    const a = [...Array(n).keys()],
      next = () => (r = (Math.imul(r ^ (r >>> 15), 0x2c1b3c6d) + 0x9e3779b9) >>> 0) / 4294967296;
    for (let i = n - 1; i > 0; i--) {
      const j = (next() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const HAIRS = [
      'black',
      'brown',
      'blonde',
      'ginger',
      'black',
      'brown',
      'pink',
      'black',
      'brown',
      'blonde',
      'blue',
      'grey',
      'black'
    ],
    OLD = [WORDS.main.mrsChen, WORDS.main.adaAndWin, WORDS.main.mrAbara];
  const looks = {};
  const famLook = i => {
    /* somebody you met in a scene looks the way they did then */
    if (D.FAMILIES[i] && D.FAMILIES[i][5]) return { ...D.PEOPLE[D.FAMILIES[i][5]], n: D.FAMILIES[i][0] };
    const N = D.FAMS;
    i = (((Math.floor(i) || 0) % N) + N) % N;
    const seed = g ? g.seed : 1,
      L = looks.seed === seed ? looks : Object.assign(looks, { seed, a: deal(seed, 104), l: [] });
    if (L.l[i]) return { ...L.l[i] };
    const f = D.FAMILIES[i],
      q = L.a[i],
      z = L.a[i + 26],
      mr = /^(Mr|Yusuf)/.test(f[0]),
      miss = /^(Mrs|Miss|Fern|Beth)/.test(f[0]);
    const styles = mr
      ? ['short', 'curly', 'short', 'bald']
      : miss
        ? ['long', 'bun', 'curly', 'short']
        : ['short', 'curly', 'long', 'bun'];
    L.l[i] = {
      n: f[0],
      skin: 'abcd'[q % 4],
      hair: OLD.includes(f[0]) ? 'grey' : HAIRS[z % HAIRS.length],
      top: f[3],
      style: styles[L.a[i + 52] % 4],
      glasses: L.a[i + 78] % 4 === 0 ? 1 : 0,
      v: (mr ? 0.72 : miss ? 1.05 : 0.85) + (z % 7) * 0.035
    };
    return { ...L.l[i] };
  };
  M.famLook = famLook;
  /* somebody who has rung up, or come to the gate */
  M.callLook = c => {
    const d = S.callOf(c),
      L = d.who && D.PEOPLE[d.who] ? { ...D.PEOPLE[d.who] } : famLook((c.gen ? c.gen.v : c.i * 3) + g.seed);
    L.n = c.gate && !c.note ? WORDS.run.atTheGate : WORDS.run.onThePhone;
    return L;
  };
  M.asker = now => {
    const c = g.door;
    if (!c) return;
    if (!now) {
      A.play('bell');
      UI.toast(WORDS.main.somebodyIsAtThe, { pic: 'people', if: () => g && g.door === c });
    }
    walkIn('asker', M.callLook(c), {
      now,
      x: 266,
      dy: 3,
      label: WORDS.main.seeWhatTheyNeed,
      talk: () => LL.Panels.phone(g.door)
    });
  };
  /* is there a letter in the box? */
  M.letter = () => !!g.wait && (S.beatOf(g.wait) || {}).who === 'letter';
  /* what somebody has brought with them */
  const holds = b => {
    if (b.carry !== 'coat') return W.spr('has' + b.carry, () => (T[b.carry] || T.carrier)(0));
    const r = S.guest(g, b.guest);
    return W.spr('coat' + JSON.stringify(r.coat), () => T.coat(r.coat));
  };
  M.visitor = now => {
    const b = g.wait && S.beatOf(g.wait);
    if (!b) {
      g.wait = null;
      return;
    }
    if (b.who === 'letter') {
      UI.toast(WORDS.main.thereIsALetter, { pic: 'post', sound: 'knock' });
      return;
    }
    const as = S.asMet(g, b).who,
      who = D.PEOPLE[as],
      /* they came together */
      two = who.with;
    if (!now) {
      A.play('bell');
      UI.toast(who.n.replace(',', '') + (two ? WORDS.talk.areAtTheGate : WORDS.main.isAtTheGate), { pic: 'talk' });
    }
    if (two) walkIn('visitor2', two, { now, x: 402, dy: 5 });
    const n = walkIn('visitor', who, {
      now,
      label: WORDS.main.talkTo + who.n.replace(/^(The|A|Somebody|Two) /, (_, a) => low(a) + ' ').replace(/,.*/, ''),
      talk: () => LL.Panels.beat(b)
    });
    if (b.carry) n.carry = holds(b);
  };
  /* whoever is at the gate puts the carrier down. It stays there until you have met whoever is in it */
  M.putDown = () => {
    const n = W.npc('visitor');
    if (!n || !n.carry) return;
    W.extra.push({ k: 'carrier', scene: 'yard', c: n.carry, x: n.x + 24, y: n.y + 3 });
    n.carry = null;
    A.play('drop');
    W.refresh();
  };
  M.family = (a, now) => {
    const f = D.FAMILIES[a.fam][0];
    if (!now) {
      A.play('bell');
      UI.toast(f + (/ and |^The /.test(f) ? WORDS.main.areHere : WORDS.main.isHere), { pic: 'house', cls: 'good' });
    }
    walkIn('fam' + a.id, famLook(a.fam), {
      now,
      dy: 6,
      x: 404 - 46 * W.npcs.filter(n => n.name.startsWith('fam') && !n.leaving).length,
      label: WORDS.main.sayGoodbye,
      talk: () => LL.Panels.goodbye(a)
    });
  };
  M.happen = e => {
    const k = e.k;
    if (k === 'note') UI.toast(e.t, { cls: e.bad ? 'bad' : '', sound: e.bad ? 'sad' : 'page' });
    else if (k === 'trophy') {
      const t = D.TROPHIES.find(x => x[0] === e.id);
      UI.toast('Trophy: ' + e.n, { cls: 'trophy', html: UI.cup(t, 1), sound: 'trophy', ms: 3600 });
      if (W.scene.inside) W.refresh();
    } else if (k === 'arrive') {
      if (S.rabbit(g, e.ids[0]) && S.rabbit(g, e.ids[0]).handed) return M.handed(e);
      g.held = { ids: e.ids, pen: e.pen };
      M.bring();
    } else if (k === 'voice') UI.toast(WORDS.main.missedCallRingBack, { pic: 'phone', cls: 'bad', sound: 'no' });
    else if (k === 'app') {
      /* if they're already at the gate, for somebody who isn't going with them after all, they go home and wait to hear */
      if (e.back) M.off('fam' + e.id);
      UI.toast(e.back ? WORDS.main.aFamilyHasWritten : WORDS.main.aFamilyWouldLike, { pic: 'people', sound: 'yes' });
    } else if (k === 'booked') {
      const a = g.apps.find(x => x.id === e.id);
      if (a)
        UI.toast(WORDS.main.comingFor(D.FAMILIES[a.fam][0], LL.Panels.h.when(a.when), S.clock(S.homeAt(g, a))), {
          pic: 'house',
          cls: 'good'
        });
    } else if (k === 'back') {
      g.held = { ids: e.ids, pen: (S.rabbit(g, e.ids[0]) || {}).pen, back: e };
      M.bring();
    } else if (k === 'promise') UI.toast(WORDS.main.promiseKeptShowPeople, { pic: 'tick', cls: 'good', sound: 'good' });
    else if (k === 'built') LL.Panels.siteNews(e);
    else if (k === 'ivy') LL.Panels.ivyUp(e.lv);
    else if (k === 'ring') {
      ringT = 0;
      const c = g.call;
      UI.toast(S.chatty(c) ? WORDS.main.nameIsRinging(S.ringName(c)) : WORDS.main.thePhoneIsRinging, {
        pic: 'phone',
        if: () => g && g.call === c
      });
    } else if (k === 'knock') M.asker();
    else if (k === 'gatenote') {
      M.off('asker');
      UI.toast(WORDS.main.theyLeftANote, { pic: 'post', cls: 'bad', sound: 'no' });
    } else if (k === 'deliver') M.delivery(e);
    else if (k === 'goodbye') {
      const a = g.apps.find(x => x.id === e.id);
      if (a) M.family(a);
    } else if (k === 'beat') M.visitor();
    else if (k === 'sale') M.giver();
    else if (k === 'saleoff') M.giverGone(e.i);
    else if (k === 'visit') {
      A.play('bell');
      UI.toast(WORDS.main.theVetIsHere, { pic: 'talk' });
      walkIn('vet', D.PEOPLE.vet, { x: 446, label: WORDS.main.showTheVetRound, talk: () => LL.Panels.visit() });
    } else if (k === 'money') {
      UI.toast(`${e.n}: ${UI.gbp(e.a, 1)}`, { pic: 'coin', sound: 'coin' });
    } else if (k === 'stash') {
      g.stashDue = 1;
      UI.toast(WORDS.main.somethingIsMissingIvy, { pic: 'paw' });
    } else if (NEWS[k]) NEWS[k](e);
    else if (LL.YOUNEWS[k]) LL.YOUNEWS[k](e);
  };
  const nameOf = id => {
      const r = S.rabbit(g, id);
      return r ? who([r, S.partner(g, r)].filter(Boolean)) : '';
    },
    heartsAt = id => {
      const b = W.buns[id];
      if (b && (b.pen === 'Q') === !!W.scene.inside && !b.hidden) W.hearts(b.x, b.y - 18, 3);
    };
  const NEWS = {
    hers: e => LL.Panels.herNews(e),
    spday: e => {
      W.refresh();
      UI.toast(D.DAYS[e.d].news, { pic: D.DAYS[e.d].pic, ms: 5200 });
    },
    aim: () => LL.Panels.gift(),
    land: e => LL.Panels.landNews(e),
    ivyvet: async () => {
      const run = M.run;
      await M.quiet();
      if (run === M.run) await UI.talk('vet', D.IVYVET, null, { why: WORDS.main.aboutIvy });
    },
    healed: e => {
      W.clearRabbit(e.id);
      heartsAt(e.id);
      UI.toast(e.t, { pic: 'heart4', cls: 'good', sound: 'good', ms: 3600 });
    },
    vetlv: e =>
      UI.toast(WORDS.main.theVetTrustsYou + D.VETLV[e.lv], { pic: 'carrier', cls: 'good', sound: 'yes', ms: 3800 }),
    moved: e => {
      W.refresh();
      A.play('hop');
      heartsAt(e.id);
      UI.toast(WORDS.main.nowInIdPen(nameOf(e.id), low(LL.Panels.penName(e.pen))), { pic: 'house', cls: 'good' });
    },
    foster: e => {
      const f = S.fosterOf(g, e.id);
      if (f)
        UI.toast(WORDS.main.aNewFosterHome(f.n, D.LIMITS[f.lim][0]), {
          pic: 'people',
          cls: 'good',
          sound: 'yes',
          ms: 3800
        });
    },
    fostered: e => {
      W.refresh();
      const f = S.fosterOf(g, e.f),
        n = nameOf(e.id);
      if (f && n) UI.toast(WORDS.main.safeAtTheFoster(n, f.n), { pic: 'people', cls: 'good', sound: 'good', ms: 3400 });
    },
    bigend: async e => {
      await M.quiet();
      if (e.left) return UI.tell([WORDS.main.theHouseIsSold(e.left * 2), WORDS.main.theyAreAllSafe]);
      A.play('trophy');
      W.confetti(P.x, P.y - 40, 80);
      await UI.tell([WORDS.main.fourteenRabbitsOneOld, WORDS.main.theManHasSent]);
    },
    join: e => {
      const h = S.helper(g, e.h);
      UI.toast(
        WORDS.main.isHelpingNowNm(
          S.nm(e.h),
          h && h.duty !== 'off' ? ': ' + low(D.DUTY[h.duty].n) : WORDS.main.giveThemAJob
        ),
        { pic: 'people', cls: 'good', sound: 'good', ms: 3600 }
      );
      M.staff();
    },
    did: e => {
      UI.toast(e.t, { pic: D.DUTY[e.d].pic, cls: e.d === 'eyes' ? 'bad' : '', sound: e.d === 'eyes' ? 'no' : '' });
      if (e.d === 'sit' && e.id) heartsAt(e.id);
    },
    pendone: e => M.didPen(e.h, e.pen),
    tired: e => UI.toast(WORDS.main.isGettingTiredA(S.nm(e.h)), { pic: 'mug', cls: 'bad' }),
    rested: e => UI.toast(WORDS.main.isBackAndFeels(S.nm(e.h)), { pic: 'mug', cls: 'good' }),
    spon: e => {
      const r = e.id && S.rabbit(g, e.id);
      UI.toast(
        `${e.n} ${e.first ? '' : 'more '}monthly ${e.n > 1 ? 'sponsors' : 'sponsor'}${r ? ' for ' + r.name : ''}. ${e.first ? WORDS.main.theyPayEverySunday : ''}`.trim(),
        { pic: 'heart4', cls: 'good', sound: 'coin' }
      );
    },
    hallam: () => LL.Panels.hallam(),
    lorna: () => LL.Panels.lornaHome(),
    mended: e => {
      const l = [e.a, e.b].map(id => S.rabbit(g, id));
      if (l.every(Boolean))
        UI.toast(LD.MENDED[e.i].replace(/\{a\}/g, l[0].name).replace(/\{b\}/g, l[1].name), {
          pic: 'heart4',
          cls: 'good',
          sound: 'heart',
          ms: 4200
        });
    },
    vethome: e => {
      W.refresh();
      const n = nameOf(e.id);
      if (n)
        UI.toast(WORDS.poorly.theyAreHome(n, n.includes(' and ')), {
          pic: 'carrier',
          cls: 'good',
          sound: 'good',
          ms: 3600
        });
    },
    spread: e => UI.toast(WORDS.main.hasCaughtSomethingFrom(e.b, e.a), { pic: 'eye', cls: 'bad', sound: 'no' }),
    pair: e => {
      W.refresh();
      const [x, y] = W.penAt(e.pen).top;
      if ((e.pen === 'Q') === !!W.scene.inside) W.confetti(x, y + 30, 34);
    },
    lost: () => W.refresh(),
    chapter: e => LL.Panels.open(e.ch),
    win: () => LL.Panels.finale(),
    lap: e => UI.toast(WORDS.main.theNextAreaIs(e.n), { pic: 'house', sound: 'trophy', ms: 3600 }),
    lapwin: e => LL.Panels.lapWin(e)
  };
  M.delivery = e => {
    const l = Object.keys(e.l).map(
      k =>
        e.l[k] +
        ' ' +
        (D.SUP[k].one + (e.l[k] > 1 ? (/x$/.test(D.SUP[k].one) ? 'es' : 's') : '')) +
        ' of ' +
        D.SUP[k].n.toLowerCase().replace(' box', '')
    );
    UI.toast(
      (e.free ? e.free + ' left ' : e.why === 'appeal' ? WORDS.main.fromTheAppeal : 'Delivered: ') +
        UI.list(l).replace(/of paper litter/, WORDS.main.ofLitter) +
        '.',
      { pic: D.SUP[Object.keys(e.l)[0]].pic, sound: 'knock', cls: 'good' }
    );
    if (W.scene.inside || W.npc('driver')) return;
    const n = W.person('driver', e.free ? D.PEOPLE.maureen : D.PEOPLE.driver, -8, 240);
    n.ghost = 1;
    n.sp = 74;
    n.carry = W.spr('crate', () => T.cardbox());
    n.path = [
      [440, 236],
      [540, 234],
      [556, 190]
    ];
    n.then = () => {
      const x = { k: 'crate', scene: 'yard', c: W.spr('crate', () => T.cardbox()), x: 562, y: 172 };
      W.extra.push(x);
      n.carry = null;
      A.play('drop');
      W.puff(562, 172, 5);
      W.refresh();
      n.path = [
        [540, 234],
        [-14, 240]
      ];
      n.then = () => W.gone('driver');
      setTimeout(() => {
        W.extra = W.extra.filter(q => q !== x);
      }, 9000);
    };
  };
  /* wait until nothing is open */
  M.quiet = () =>
    new Promise(r => {
      const run = M.run,
        t = setInterval(() => {
          if (run !== M.run) return clearInterval(t);
          if (!UI.busy() && !M.cut && !M.ending) {
            clearInterval(t);
            r();
          }
        }, 60);
    });
  /* somebody walks in with a carrier, puts it down by the right pen, and waits there until you've come over. now: they're already there.
     g.held is who's in it. It's the same for a family who've brought somebody back */
  M.bring = now => {
    const h = g.held,
      l = h ? h.ids.map(id => S.rabbit(g, id)).filter(Boolean) : [];
    if (!l.length) {
      g.held = null;
      return;
    }
    if (W.npc('bring') && !W.npc('bring').leaving) return;
    W.sync();
    const s = l[0].star,
      back = h.back,
      look = back
        ? famLook(back.fam)
        : s === 'nutmeg'
          ? D.PEOPLE.walker
          : s === 'bramble'
            ? D.PEOPLE.sam
            : famLook(l[0].name.length * 3 + g.day),
      q = S.isQuar(h.pen),
      X = h.pen === 'X',
      cot = h.pen === 'N',
      [x, y] = q ? [420, 70] : W.penXY(h.pen),
      lo = y > 230,
      at = cot ? [812, 724] : X ? [x - 14, 312] : lo ? [x - 12, 300] : [x + 60, q ? 166 : y + 108],
      /* the cottage is past the hedge, and there's only one way through that */
      way = cot
        ? [
            [480, 230],
            [480, 724]
          ]
        : [[at[0], 230]],
      n = W.person('bring', look, -8, 230);
    n.ghost = 1;
    /* nobody's in that pen till the carrier's open, whatever the list says */
    M.due = h.pen;
    n.sp = cot ? 130 : 96;
    n.carry = W.spr('carr0', () => T.carrier(0));
    if (!now) {
      A.play(W.scene.inside ? 'knock' : 'bell');
      UI.toast(
        W.scene.inside
          ? back
            ? WORDS.main.aKnockSomebodysBack
            : WORDS.main.aKnockWithACarrier
          : back
            ? WORDS.main.hereComesSomebodyBack
            : WORDS.main.hereComesSomebodyWith,
        { pic: 'carrier', ms: 4200, if: () => g && g.held === h }
      );
    }
    if (X || cot) W.refresh();
    const there = () => {
      n.dir = lo ? 'r' : 'u';
      const c = { k: 'carrier', scene: 'yard', c: n.carry, x: n.x + (lo ? 26 : -26), y: n.y + 2 };
      n.carry = null;
      /* they put it down, and you kneel and open it */
      W.extra.push(c);
      A.play('drop');
      W.puff(c.x, c.y, 4);
      n.label = back ? WORDS.main.seeWhatHappened : WORDS.main.openTheCarrier;
      n.talk = async () => {
        const run = M.run;
        n.talk = null;
        M.due = 0;
        if (g.held === h) g.held = null;
        W.sync();
        for (const r of l) if (W.buns[r.id] && !r.q) W.puff(W.buns[r.id].x, W.buns[r.id].y - 4, 4);
        await (back ? LL.Panels.back(back) : LL.Panels.arrive(h));
        if (run !== M.run) return;
        if (cot || back) W.refresh();
        W.extra = W.extra.filter(x => x !== c);
        n.leaving = 1;
        n.path = [...way.slice().reverse(), [-14, 230]];
        n.then = () => (W.npcs = W.npcs.filter(x => x !== n));
      };
    };
    if (now || W.scene.inside) {
      [n.x, n.y] = at;
      return there();
    }
    n.path = [...way, at];
    n.then = there;
  };
  /* somebody at the gate has just given you a rabbit. Nobody else needs to walk in with one */
  M.handed = async e => {
    const l = e.ids.map(id => S.rabbit(g, id)).filter(Boolean);
    if (!l.length) return;
    W.sync();
    const hide = n => {
      for (const r of l) if (W.buns[r.id]) W.buns[r.id].gone = n;
    };
    hide(1);
    await M.quiet();
    const c = W.extra.find(x => x.k === 'carrier');
    if (c) W.puff(c.x, c.y - 6, 5);
    W.extra = W.extra.filter(x => x !== c);
    if (!l[0].q) {
      hide(0);
      A.play('hop');
    }
    return LL.Panels.arrive(e);
  };
  /* put people back where they were after loading */
  M.settle = () => {
    W.npcs = [];
    W.extra = [];
    M.staff(1);
    if (g.wait) M.visitor(1);
    if (g.door) M.asker(1);
    M.giver(1);
    M.postie(1);
    for (const a of S.famHere(g)) M.family(a, 1);
    if (g.held) M.bring(1);
    /* Ms Hallam, if the game was shut while she was going round. She hasn't said anything yet */
    if (S.hallamDue(g) && g.min >= 660 && !g.q.some(e => e.k === 'hallam')) g.q.push({ t: g.min, k: 'hallam' });
    if (g.visit === g.day && g.min >= S.VISIT && !g.q.some(e => e.k === 'visit'))
      walkIn('vet', D.PEOPLE.vet, { now: 1, x: 446, label: WORDS.main.showTheVetRound, talk: () => LL.Panels.visit() });
  };

  /* ---------- days ---------- */
  /* the last hour: a word at eight, at half past and at nine. The clock stops at nine, and only the player ends the day */
  M.shut = () => !!g && !M.frozen && g.min >= S.END;
  M.hours = () => {
    if (g.min < S.END - 60) return;
    const k = g.min >= S.END ? 3 : g.min >= S.END - 30 ? 2 : 1,
      n = g.pens.filter(p => S.jobs(g, p).length).length;
    if (M.toldAt && M.toldAt[0] === g.day && M.toldAt[1] >= k) return;
    M.toldAt = [g.day, k];
    if (k === 3) {
      if (M.waiting) M.getUp();
      A.play('night');
      return UI.toast(WORDS.main.nineOclockLockUp, { pic: 'moon', ms: 5200 });
    }
    if (n)
      UI.toast(
        WORDS.main.toDoAB(
          k === 1 ? WORDS.main.anHourLeft : WORDS.main.halfAnHourLeft,
          D.NUM[n] || n,
          n > 1 ? 'pens' : 'pen'
        ),
        { pic: 'moon', cls: k === 2 ? 'bad' : '' }
      );
  };
  /* late: 'out' if you've only just come home from a music night, so there's no evening left to do anything with */
  M.lockUp = async late => {
    if (M.cut || M.ending || M.bedtime || M.frozen) return;
    const run = M.run;
    let eve = null;
    /* nobody goes to bed with a rabbit in a carrier outside, or a family still waiting to take somebody home */
    const no = !late && S.cantLeave(g);
    if (no) {
      const a = S.famHere(g)[0];
      return UI.tell(
        no === 'held'
          ? WORDS.main.somebodysStillOutside
          : WORDS.main.isStillWaiting(D.FAMILIES[a.fam][0], (S.rabbit(g, a.r[0]) || {}).name)
      );
    }
    if (!late) {
      const u = [],
        n = S.left(g),
        bad = S.rushIn(g);
      if (bad) u.push(low(S.say(WORDS.newcomers.somethingsWrongWith, bad)));
      if (n) u.push(n + (n > 1 ? WORDS.main.jobsAre2 : WORDS.main.jobIs2) + WORDS.main.notDone);
      if (g.plan && g.plan.day === g.day && g.min <= S.goAt(g.plan.k)[1])
        u.push('the ' + low(D.EVENTS[g.plan.k].n) + WORDS.main.isStillToCome);
      if (S.canMorn(g)) u.push(WORDS.main.neuteringMorning + WORDS.main.isStillToCome);
      const big = S.stillOn(g);
      if (big) u.push(WORDS.band.itIsStillToCome(big));
      if (g.bs && g.bs.wed && g.bs.wed.st === 'here') u.push(WORDS.band.theBoxesAreHere);
      if (g.min < S.DUSK) u.push(WORDS.main.eveningHayAndGreens);
      if (g.call && !S.chatty(g.call)) u.push(WORDS.main.thePhoneIsRinging2);
      if (g.voice.length) u.push(WORDS.main.somebodyIsWaitingForA);
      if (W.npcs.some(x => x.talk)) u.push(WORDS.main.somebodyIsWaitingOutside);
      const q = g.q.some(e => (e.k === 'ring' || e.k === 'knock') && !S.chatty(e.c));
      if (q && g.min < 1000) u.push(WORDS.main.thePhoneMayStill);
      const what = u.length ? WORDS.main.beforeYouGo + UI.list(u) + '.' : '';
      /* the first Saturday from day 14, everybody's coming round, and that's your evening (lantern.js) */
      const lamps = S.lampDue(g);
      eve =
        S.eveningOn(g) && !lamps
          ? await LL.Panels.tonight(what)
          : (await UI.ask(
              WORDS.main.lockUp,
              what || WORDS.main.everythingIsDoneSleep,
              [[WORDS.main.lockUp2, '', what ? 'red' : 'green'], [WORDS.main.stayABitLonger]],
              { icon: 'key' }
            )) === 0;
      if (!eve || run !== M.run) return;
      if (lamps) eve = { k: 'lamps' };
    }
    /* somebody can't be left till the morning. If you do go out to Rebecca's, you still go to bed after */
    if (g.rab.some(r => !S.away(r) && S.ails(r).some(S.cantWait))) {
      M.bedtime = 1;
      await LL.Panels.bedtime();
      M.bedtime = 0;
      if (run !== M.run) return;
    }
    M.ending = 1;
    M.cut = 1;
    if (!late) LL.Hints.did('home');
    if (eve && eve.k === 'lamps') {
      await LL.Panels.lanterns();
      if (run !== M.run) return;
    }
    A.play('night');
    await M.fade(1);
    UI.closeAll();
    const at = g.min,
      /* before the day's added up, so anything you finish by torchlight counts as finished */
      e =
        !eve || !eve.k
          ? null
          : eve.k === 'lamps'
            ? { k: 'lamps', t: [] }
            : eve.k === 'soup'
              ? S.soup(g, 1)
              : S.evening(g, eve.k, eve.pal),
      sum = S.endDay(g);
    sum.at = at;
    sum.how = late || 0;
    sum.did = LL.Panels.didTonight(e);
    /* kept till you've seen it */
    if (e && e.t.length) sum.eve = e;
    g.eve = sum;
    W.npcs = [];
    W.extra = [];
    W.focus = null;
    P.act = '';
    P.keep = '';
    P.carry = null;
    P.umb = 0;
    /* a job cut short by the end of the day is over */ M.working = 0;
    P.done = null;
    P.actT = 0;
    M.save();
    /* it's all been written down by now, so if the game gets shut in the middle of this there's nothing lost */
    await LL.Panels.evening(e);
    if (run !== M.run) return;
    if (sum.eve) {
      delete sum.eve;
      M.save();
    }
    LL.Away.shut();
    LL.Away.sleep();
    M.fade(0);
    await LL.Panels.night(sum);
    M.ending = 0;
  };
  M.morning = async () => {
    const run = M.run;
    if (W.scene && W.scene.away) {
      M.cut = 1;
      await M.fade(1);
      if (run !== M.run) return;
    }
    M.waiting = null;
    UI.hush();
    W.buns = {};
    W.tidy();
    UI.spot = null;
    S.startDay(g);
    g.out = g.out.filter(e => e.k !== 'morning');
    M.barrowReset();
    LL.Panels.noticeOff();
    W.min = g.min;
    clock = 0;
    P.act = '';
    P.keep = '';
    P.carry = null;
    W.ivyIn = 0;
    LL.Panels.vanTick(1);
    W.go('office', 250, 228);
    P.dir = 'u';
    M.settle();
    M.keep();
    M.save();
    if (LL.Demo.over(g)) return LL.Demo.done();
    A.play('morning');
    M.cut = 1;
    await M.fade(0);
    M.cut = 0;
    if (run !== M.run) return;
    if (M.back) {
      M.back = 0;
      await LL.Panels.whereWereWe();
      if (run !== M.run) return;
    }
    LL.Panels.morning();
  };

  /* ---------- one thing to do: an arrow, and a button when you get there. The opening is in opening.js ---------- */
  M.doTask = (text, scene, x, y, label, o = {}) =>
    new Promise(r => {
      const me = (M.task = {
        text,
        scene,
        x,
        y,
        mx: x,
        my: y,
        label,
        ...o,
        go: () => {
          /* pressed twice before the screen's caught up? It's done already, and what's there now is the next thing */
          if (M.task !== me) return;
          M.task = null;
          W.marks = [];
          if (o.face) P.dir = o.face;
          A.play(o.snd || 'tap');
          r();
        }
      });
    });

  /* ---------- starting, loading, stopping ---------- */
  /* somebody's tapped a rescue, and it opens. If it can't (an update with something wrong in it, say), nothing's saved over it, and you're told.
     You'd be left in the dark otherwise, every time you tapped it */
  M.begin = async (slot, st) => {
    const going = open(slot, st),
      run = M.run;
    try {
      return await going;
    } catch (e) {
      /* it had opened, so it's something else that's gone wrong, and that's listed the same as any other */
      if (irisTo || run !== M.run) throw e;
      LL.Out.fault(e);
      M.g = g = W.g = null;
      M.title();
      LL.Panels.wontOpen(slot);
    }
  };
  const open = async (slot, st) => {
    /* the first days are free, and then it's one payment for the rest: demo.js */
    if (LL.Demo.over(st.g)) return LL.Demo.end(st, slot);
    /* a rescue brought in from somewhere else can bring its kept morning with it */
    if (st.fine) {
      store.set('ll.fine.' + slot, JSON.stringify(st.fine));
      delete st.fine;
    }
    /* tapped twice? Only the last one carries on */
    const run = ++M.run;
    M.waiting = null;
    M.working = 0;
    M.online = null;
    M.slot = slot;
    /* a few days since you were last here, and somebody tells you where you'd got to */
    M.due = 0;
    M.bedtime = 0;
    M.back = st.at && Date.now() - st.at > S.EVE.away * 864e5 ? 1 : 0;
    UI.closeAll();
    await M.fade(1);
    if (run !== M.run) return;
    UI.hidehud = 0;
    LL.Close.clear();
    LL.Hints.reset();
    M.mood = null;
    $('title').classList.remove('on');
    UI.onTitle = 0;
    LL.Lens.close();
    LL.Count.told();
    W.nobody = 0;
    W.focus = null;
    W.lack = null;
    /* a rescue from before the photo booth kept how you look next to it, not in it */
    const was = !st.g.me;
    M.g = g = W.g = S.check(st.g);
    if (was) S.lookIn(g, st.look);
    M.look = g.me.look;
    LL.Help.start(g);
    W.me(M.look);
    W.buns = {};
    W.tidy(1);
    W.ivy = null;
    W.ivyAway = 0;
    W.ivyBusy = 0;
    W.ivyIn = 0;
    M.task = null;
    M.round = null;
    M.cut = 0;
    M.frozen = 0;
    M.ending = 0;
    P.act = '';
    P.keep = '';
    P.carry = null;
    W.min = g.min;
    clock = 0;
    UI.quiet();
    UI.reset();
    W.npcs = [];
    W.extra = [];
    LL.Panels.vanTick(1);
    /* it's closed, and you've been here for all of that. This is the last page again */
    if (g.over && !(g.ended && g.eve && !g.over.seen)) {
      M.mood = null;
      LL.Away.shut();
      LL.Away.sleep(1);
      await M.fade(0);
      return run === M.run && LL.Panels.over(g.over.k);
    }
    if (g.ended && g.eve) {
      W.min = g.eve.at || 1200;
      /* the evening you'd picked, if the game was shut before you'd seen it */
      if (g.eve.eve) {
        W.go('office', 250, 228);
        await LL.Panels.evening(g.eve.eve);
        if (run !== M.run) return;
        delete g.eve.eve;
        M.save();
        LL.Away.shut();
      }
      LL.Away.sleep();
      await M.fade(0);
      if (run !== M.run) return;
      return LL.Panels.night(g.eve);
    }
    if (g.opening < 9) {
      M.back = 0;
      const pl = st.place || ['office', 250, 228];
      W.go(...pl);
      M.save();
      if (g.opening >= 5) M.fade(0);
      return M.opening();
    }
    const pl = st.place || ['office', 250, 228];
    W.go(...pl);
    M.settle();
    M.save();
    await M.fade(0);
    if (run !== M.run) return;
    if (M.back) {
      M.back = 0;
      await LL.Panels.whereWereWe();
      if (run !== M.run) return;
    }
    const lost = M.lost;
    M.lost = 0;
    if (lost) UI.toast(WORDS.main.backToTheLastSave, { pic: 'post', ms: 5200 });
    if (g.min <= S.OPEN + 1) LL.Panels.morning();
    else {
      if (!lost) UI.toast(WORDS.main.welcomeBackDayMin(S.dayName(g.day), S.clock(g.min)), { pic: 'paw' });
      /* anything you closed the game on before you'd been told */
      if ((g.warns && g.warns.length) || (g.wobs && g.wobs.length) || S.letterDue(g)) LL.Panels.warnings();
    }
  };
  /* me: your name, your look and your photos, from the booth */
  M.newGame = (slot, me, mode) => {
    M.drop(slot);
    const s = S.newGame({ mode });
    Object.assign(s.me, me);
    M.begin(slot, { g: s });
  };
  M.title = async () => {
    const run = ++M.run;
    if (g && !UI.onTitle) {
      M.save();
      /* nothing in the yard moves while it goes dark */
      M.cut = 1;
      await M.fade(1);
      if (run !== M.run) return;
    }
    M.online = null;
    UI.hidehud = 0;
    UI.quiet();
    UI.closeAll();
    LL.Close.clear();
    LL.Hints.reset();
    M.mood = null;
    M.g = g = null;
    M.task = null;
    M.round = null;
    W.marks = [];
    M.cut = 0;
    M.frozen = 0;
    UI.onTitle = 1;
    LL.Name.known() ? LL.Name.behind() : LL.Name.start();
    LL.Panels.title();
    M.fade(0);
  };
  M.quit = () => M.title();

  /* ---------- controls ---------- */
  const keys = {},
    stick = { on: 0, x: 0, y: 0 };
  let pt = null;
  M.held = 0;
  /* walk over to something and use it. Ivy and people don't always stand still, so follow them a little way */
  const reach = (id, goes) => {
    const s = M.spots().find(s => s.id === id);
    if (!s) return;
    W.walk(P, s.at[0], s.at[1] + 4, () => {
      find();
      if (UI.spot && UI.spot.id === id) M.act();
      else if (goes > 1 && M.want === id) reach(id, goes - 1);
    });
  };
  /* a picture that's got a few things in it to tap, and nothing else going on: someday.js. { marks, tap, next } */
  M.touch = null;
  const tapAt = (x, y) => {
    if (!g || UI.busy()) return;
    if (M.touch) return M.touch.tap(...W.toWorld(x / UI.view.s, y / UI.view.s));
    if (M.cut) return;
    if (P.act === 'sit') M.getUp();
    const vx = x / UI.view.s,
      vy = y / UI.view.s,
      [wx, wy] = W.toWorld(vx, vy),
      sp = M.spots();
    let hit = null,
      bd = 34;
    for (const k of W.marks)
      if (k.id && k.sx !== undefined && hypot(k.sx - vx, k.sy - vy) < 18) {
        hit = sp.find(s => s.id === k.id) || null;
        if (hit) break;
      }
    if (!hit)
      for (const s of sp) {
        let d = hypot(s.at[0] - wx, s.at[1] - 8 - wy);
        if (
          s.box &&
          wx > s.box[0] - (s.tiny ? 6 : 4) &&
          wx < s.box[0] + s.box[2] + (s.tiny ? 6 : 4) &&
          wy > s.box[1] - (s.tiny ? 2 : 24) &&
          wy < s.box[1] + s.box[3] + (s.tiny ? 2 : 6)
        )
          d = s.tiny ? 4 : 6;
        if (s.arrow) d = min(d, hypot(s.arrow[0] - wx, s.arrow[1] - 18 - wy));
        if (s.first) d -= 10;
        if (d < bd) {
          bd = d;
          hit = s;
        }
      }
    /* the gate itself. On a stall day it's how you set off. Any other day there's nowhere to go yet */
    const gate = !M.only && W.scene.id === 'yard' && wx > 10 && wx < 56 && wy > 178 && wy < 212;
    if (gate && (!hit || bd > 18 || hit.id === 'seegate')) {
      hit = sp.find(s => s.id === 'gate') || null;
      if (!hit) UI.toast(WORDS.main.villageComingSoon, { pic: 'gate', ms: 3200 });
    }
    P.stuck = 0;
    M.want = hit ? hit.id : null;
    if (hit) {
      reach(hit.id, 4);
    } else {
      W.walk(P, wx, wy);
      W.sparks(wx, wy, 3, ['#fff6df']);
    }
  };
  /* on: it's the second half of the same walk, after the shed door */
  M.goTo = (t, on) => {
    if (!g || UI.busy() || M.cut || M.only) return;
    on || A.play('tap');
    const sp = M.spots(),
      o = W.scene.id,
      w = t.w;
    if (M.task || w === 'round') {
      const s = sp.find(s => s.id === 'task') || sp.find(s => s.id === 'door');
      if (s) W.walk(P, s.at[0], s.at[1] + 4, s.id === 'door' ? () => s.do() : null);
      return;
    }
    const inside =
      ['computer', 'phone', 'board', 'ivy', 'Q', 'tins', 'paper', 'bills', 'kettle'].includes(w) ||
      (w === 'door' && !W.scene.inside) ||
      /* wherever Ivy is, to sit with her */
      (w === 'her' && !W.ivyOut)
        ? 1
        : [
              'visitor',
              'post',
              'gate',
              'bench',
              'heap',
              'make',
              'special',
              'tool',
              'patch',
              'band',
              'her',
              'A',
              'B',
              'C',
              'D',
              'E',
              'X',
              'N'
            ].includes(w)
          ? 0
          : -1;
    let want = w;
    if (w === 'pen') {
      const l = g.pens.filter(p => S.jobs(g, p).length),
        here = l.find(p => (p.id === 'ivy' || p.id === 'Q') === !!W.scene.inside) || l[0];
      if (!here) return;
      want = here.id;
    }
    const indoors = inside >= 0 ? inside : want === 'ivy' || want === 'Q' ? 1 : w === 'door' ? 1 : 0;
    if (!!W.scene.inside !== !!indoors) {
      const d = sp.find(s => s.id === 'door');
      if (d)
        W.walk(P, d.at[0], d.at[1] + (o === 'yard' ? 2 : 0), async () => {
          await d.do();
          /* through the door and on to whatever it was, unless you've gone your own way */
          if (W.scene.id !== o && !P.path && !stick.on && !Object.values(keys).some(Boolean)) M.goTo(t, 1);
        });
      return;
    }
    const id =
        {
          bench: 'bench',
          kettle: 'kettle',
          her: o === 'yard' ? 'ivy' : 'penivy',
          heap: 'heap',
          patch: 'patch',
          band: 'goband',
          computer: 'pc',
          phone: 'phone',
          board: 'board',
          tins: 'tins',
          paper: 'paper',
          bills: 'bills',
          make: 'make',
          post: 'post',
          visitor: null,
          gate: 'gate',
          door: 'keys'
        }[w] || (w === 'visitor' ? null : 'pen' + want),
      s =
        w === 'visitor'
          ? /* only whoever's really waiting for you, not somebody who's passing by */
            sp.find(s => /^n(visitor2?|asker|bring|giver|postie|vet|fam.*)$/.test(s.id))
          : w === 'special'
            ? sp
                .filter(s => s.id.startsWith('special') || s.id === 'nby_brenda')
                .sort((a, b) => hypot(a.at[0] - P.x, a.at[1] - P.y) - hypot(b.at[0] - P.x, b.at[1] - P.y))[0]
            : w === 'tool'
              ? sp.find(s => s.id === 'tool')
              : sp.find(s => s.id === id);
    if (s) M.want = s.id;
    if (s) W.walk(P, s.at[0], s.at[1] + 4);
    /* it's not time to go yet. You wander over to the gate, and it says when it will be */
    else if (w === 'gate' && W.scene.id === 'yard') {
      W.walk(P, W.PLACE.gate[0], W.PLACE.gate[1] + 4);
      if (g.plan && g.plan.day === g.day && g.min < S.goAt(g.plan.k)[0])
        UI.toast(WORDS.main.youCanGoFrom(S.goAt(g.plan.k)[3]), { pic: 'gate', now: 1 });
    } else if (w === 'band' && W.scene.id === 'yard') {
      /* it's too far off to have a spot yet, so you set off for it, and it's the thing you'll want when you get there */
      const [x, y] = LL.Land.at(g, 'band'),
        p = S.showOn(g);
      M.want = 'goband';
      W.walk(P, x, y + 16);
      if (p && g.min < S.showAt(p.k)[0]) UI.toast(WORDS.band.notYet(S.showAt(p.k)[3]), { pic: 'tune', now: 1 });
    }
  };
  M.input = () => {
    UI.swipes();
    LL.Close.input();
    const cv = $('c'),
      st = $('stick'),
      hud = $('hud');
    cv.addEventListener('pointerdown', e => {
      A.start();
      if (pt || !g || UI.busy()) return;
      const [x, y] = UI.at(e.clientX, e.clientY);
      pt = {
        id: e.pointerId,
        x,
        y,
        t: performance.now(),
        mouse: e.pointerType === 'mouse',
        side: UI.set.left ? x > UI.view.w * 0.45 : x < UI.view.w * 0.55
      };
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (er) {
        /* fine */
      }
    });
    cv.addEventListener('pointermove', e => {
      if (!pt || e.pointerId !== pt.id) return;
      const [x, y] = UI.at(e.clientX, e.clientY),
        dx = x - pt.x,
        dy = y - pt.y,
        d = hypot(dx, dy),
        R = UI.p * 26;
      if (!stick.on && d > 9 && !M.touch) {
        stick.on = 1;
        st.style.left = pt.x + 'px';
        st.style.top = pt.y + 'px';
        st.classList.add('on');
      }
      if (stick.on) {
        const k = min(1, d / R);
        stick.x = (dx / (d || 1)) * k;
        stick.y = (dy / (d || 1)) * k;
        st.firstElementChild.style.transform = `translate(${stick.x * R}px,${stick.y * R}px)`;
        if (d > R * 1.6) {
          pt.x += dx * (1 - (R * 1.6) / d);
          pt.y += dy * (1 - (R * 1.6) / d);
          st.style.left = pt.x + 'px';
          st.style.top = pt.y + 'px';
        }
      }
    });
    const up = e => {
      if (!pt || e.pointerId !== pt.id) return;
      const was = pt;
      pt = null;
      if (stick.on) {
        stick.on = stick.x = stick.y = 0;
        st.classList.remove('on');
        st.firstElementChild.style.transform = '';
        return;
      }
      if (e.type === 'pointerup' && (M.touch || performance.now() - was.t < 600)) tapAt(was.x, was.y);
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    hud.addEventListener('pointerdown', e => {
      A.start();
      const b = e.target.closest('[data-h="act"]');
      if (b) {
        e.preventDefault();
        M.held = 1;
        b.classList.add('down');
        M.act();
      }
    });
    addEventListener('pointerup', () => {
      M.held = 0;
      const b = hud.querySelector('.down');
      b && b.classList.remove('down');
    });
    addEventListener('pointercancel', () => {
      M.held = 0;
    });
    hud.addEventListener('click', e => {
      const b = e.target.closest('[data-h]');
      if (!b) return;
      const k = b.dataset.h;
      if (k === 'act') {
        if (e.detail === 0) M.act();
        return;
      }
      if (k === 'alt') M.act(1);
      else if (k === 'snap') M.snap();
      else if (k === 'job') {
        const t = UI.shown[+b.dataset.v];
        LL.Hints.did('line');
        if (t) M.goTo(t);
      } else if (!UI.busy()) {
        A.play('tap');
        if (k === 'menu') LL.Panels.menu();
        else if (k === 'when') M.frozen || M.task ? LL.Panels.menu() : LL.Panels.today();
        else if (k === 'money') LL.Panels.money();
        else if (k === 'trust') LL.Panels.trust();
        else if (k === 'you') LL.Panels.you();
      }
    });
    addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input,textarea')) return;
      /* some phones' keyboards send one with nothing in it */
      if (!e.key) return;
      const k = e.key.toLowerCase();
      A.start();
      if (k.startsWith('arrow') || k === ' ') e.preventDefault();
      if (e.repeat && k !== 'e' && k !== ' ') return;
      keys[k] = 1;
      const go = k === 'e' || k === ' ' || k === 'enter';
      if (UI.talking) {
        if (/^[1-4]$/.test(k)) UI.talking.pick(+k - 1);
        else if (go && !(e.target.closest && e.target.closest('button')) && !e.repeat) {
          e.preventDefault();
          UI.talking.next();
        }
        return;
      }
      const t = UI.top();
      if (t) {
        if (k === 'escape') UI.back();
        return;
      }
      if (!g && !LL.Close.on) return;
      if (LL.Close.on) {
        /* some of them have something to move about */
        if (LL.Close.on.key && !M.cut && LL.Close.on.key(k)) return;
        if (k === 'escape') LL.Close.back();
        else if (go && !(document.activeElement && document.activeElement.closest('#close button')) && !e.repeat) {
          e.preventDefault();
          LL.Close.act();
        }
        return;
      }
      if (
        go &&
        !(
          k === 'enter' &&
          document.activeElement &&
          document.activeElement.closest &&
          document.activeElement.closest('#hud button')
        )
      ) {
        if (k !== 'enter') e.preventDefault();
        M.held = 1;
        if (!e.repeat) M.act();
      } else if (k === 'q') M.act(1);
      else if (k === 'f') M.snap();
      else if (k === 'escape' || k === 'p') LL.Panels.menu();
    });
    addEventListener('keyup', e => {
      const k = (e.key || '').toLowerCase();
      delete keys[k];
      if (k === 'e' || k === ' ' || k === 'enter') M.held = 0;
    });
    addEventListener('blur', () => {
      for (const k in keys) delete keys[k];
      M.held = 0;
    });
    addEventListener('contextmenu', e => {
      if (!e.target.closest('input,textarea')) e.preventDefault();
    });
    document.addEventListener('visibilitychange', () => {
      M.away = document.hidden;
      A.pause(document.hidden);
      if (document.hidden) M.save();
      else last = 0;
    });
    addEventListener('pagehide', () => M.save());
    addEventListener('resize', UI.fit);
    addEventListener('orientationchange', () => setTimeout(UI.fit, 120));
  };
  let padWas = {};
  const pad = () => {
    const p = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean);
    if (!p) return [0, 0];
    const b = i => p.buttons[i] && p.buttons[i].pressed,
      hit = (i, f) => {
        if (b(i) && !padWas[i]) f();
        padWas[i] = b(i);
      };
    const free = () => !UI.busy() && !M.cut && !!g && !UI.onTitle;
    hit(0, () => {
      if (UI.talking) UI.talking.next();
      else if (!UI.top() && UI.past) UI.past();
      else if (LL.Close.on && !UI.top()) LL.Close.act();
      else if (free()) {
        M.held = 1;
        M.act();
      } else if (M.touch && !UI.busy()) M.touch.next();
    });
    if (!b(0) && padWas.a) M.held = 0;
    padWas.a = b(0);
    hit(2, () => free() && M.act(1));
    hit(3, () => free() && M.snap());
    /* the same as the phone's own Back button */
    hit(1, () => {
      if (!UI.back()) LL.Close.back();
    });
    hit(9, () => free() && LL.Panels.menu());
    const d = v => (abs(v) > 0.24 ? v : 0);
    return [
      d(p.axes[0] || 0) + (b(15) ? 1 : 0) - (b(14) ? 1 : 0),
      d(p.axes[1] || 0) + (b(13) ? 1 : 0) - (b(12) ? 1 : 0)
    ];
  };
  const wish = p => {
    let x = stick.x + p[0],
      y = stick.y + p[1];
    if (keys.a || keys.arrowleft) x--;
    if (keys.d || keys.arrowright) x++;
    if (keys.w || keys.arrowup) y--;
    if (keys.s || keys.arrowdown) y++;
    const m = hypot(x, y);
    return m > 1 ? [x / m, y / m] : [x, y];
  };

  /* ---------- what to do next, for the corner of the screen ---------- */
  UI.jobs = () =>
    M.only
      ? []
      : M.shut() && !M.task
        ? [{ t: WORDS.main.lockUpForThe, w: 'door', u: 2 }]
        : M.task
          ? [{ t: M.task.text, w: 'round', u: 1 }]
          : M.round
            ? [{ t: M.round, w: 'ivy', u: 1 }]
            : M.frozen
              ? []
              : S.todo(g);
  const redDot = () => {
    const p = new LL.Px(11, 11);
    p.oval(5, 5, 5, 5, '#fff8e4');
    p.oval(5, 5, 4, 4, '#ee4630');
    p.rect(3, 3, 2, 2, '#ff9a86');
    return p;
  };
  const marks = () => {
    W.marks = [];
    if (g && W.scene.marks) W.scene.marks();
    if (!g || W.scene.away) return;
    if (M.only) {
      for (const s of M.only.spots())
        W.marks.push({
          x: s.top[0],
          y: s.top[1],
          o: s.top[0] * 0.01,
          id: s.id,
          c: W.spr('ic' + s.icon, () => LL.P[s.icon]())
        });
      return;
    }
    const o = W.scene.id;
    if (M.task) {
      const t = M.task;
      if (t.scene === o) W.marks.push({ x: t.mx, y: t.my - 34, id: 'task' });
      else W.marks.push(o === 'yard' ? { x: 480, y: 92, id: 'door' } : { x: 250, y: 234, id: 'door' });
      return;
    }
    if (M.shut()) {
      W.marks.push(o === 'yard' ? { x: 480, y: 92, id: 'door' } : { x: 172, y: 62, id: 'keys' });
      return;
    }
    if (M.round) {
      if (W.scene.inside) W.marks.push({ x: 420, y: 176 });
      return;
    }
    const ic = (n, x, y, off, id) => W.marks.push({ x, y, o: off, id, c: W.spr('ic' + n, () => LL.I[n]()) });
    for (const n of W.npcs)
      if (n.where === o) {
        if (n.talk) ic('talk', n.x, n.y - 52, 1, 'n' + n.name);
        else if (n.meet) n.meet === 2 && n.say && ic('talk', n.x, n.y - 52, 1, 'h' + n.name);
        else if (n.chat && n.k && S.canTell(g, n.k)) ic('what', n.x, n.y - 52, 1, 'h' + n.name);
      }
    const late = (g.min > 640 && g.min < S.DUSK) || g.min > 1090;
    W.damp = S.getsWet(g).map(p => p.id);
    for (const p of g.pens) {
      const inn = p.id === 'ivy' || p.id === 'Q';
      if (inn !== !!W.scene.inside || !S.inPen(g, p).length) continue;
      const j = S.jobs(g, p)[0],
        [x, y] = W.penAt(p.id).top,
        bad = S.inPen(g, p).find(
          r => (r.sign && (r.sign.seen || r.sign.tip)) || (r.ill && !r.ill.vet) || (r.q && (r.q.now || g.day > r.q.by))
        );
      if (bad && (!j || (W.t | 0) % 3 === 0)) ic('bang', x, y, 0, 'pen' + p.id);
      else if (j) ic(j, x, y, x * 0.01, 'pen' + p.id);
      else if (LL.Panels.plotIn(p)) ic('what', x, y, x * 0.01, 'pen' + p.id);
      else if (S.wobOf(g, S.inPen(g, p)[0])) ic('heart0', x, y, x * 0.01, 'pen' + p.id);
      if (j && late) W.marks[W.marks.length - 1].hot = 1;
    }
    if (o === 'yard') {
      if (g.call) ic('ring', 480, 36, 0, 'door');
      if (S.canGo(g) || S.canMorn(g)) W.marks.push({ x: 44, y: 196, id: 'gate' });
      if (S.cardDue(g) || M.letter() || S.postIn(g)) ic('bang', 66, 172, 0, 'post');
      /* the old gate in the back wall, till you've been through it once */
      if (S.halfOpen(g) && !S.half(g).been) ic('what', LL.Field.GATE[0], LL.Field.GATE[1] - 20, 0, 'backgate');
      /* the vegetables are ready, or there's a patch to dig */
      const vg = LL.Patch.mark(g);
      if (vg) ic(vg[0], vg[1], vg[2], 0, 'patch');
      /* the bandstand, when there's something to open or something to do */
      const bd = S.bandWants(g);
      if (bd) {
        const [x, y] = LL.Land.at(g, 'band');
        ic(bd > 1 ? 'bang' : 'what', x, y - 92, 0, 'goband');
      }
    } else {
      if (g.call) ic('ring', 196, W.scene.phoneAt[1] - 22, 0, 'phone');
      if (W.npcs.some(n => n.talk && n.where === 'yard' && !n.leaving)) ic('talk', 250, 214, 1, 'door');
      /* something new on the computer */
      if (LL.Panels.unseen(g)) W.marks.push({ x: 272, y: 84, id: 'pc', still: 1, c: W.spr('pcdot', redDot) });
      if (g.stashDue) ic('what', 446, 196, 0, 'stash');
      /* the biscuit tin, if nobody's had the lid off it */
      if (S.halfFound(g)) ic('what', LL.Half.shelf[0], LL.Half.shelf[1] - 15, 0, 'halfb');
      if (S.tinsHere(g)) ic('what', LL.TINS[0], LL.TINS[1] - 34, 0, 'tins');
      if (S.paperHere(g)) ic('what', LL.MAT[0], LL.MAT[1] - 18, 0, 'paper');
      else if (S.onDesk(g)) ic('what', LL.POST[0], LL.POST[1] - 22, 0, 'bills');
      if (S.parcels(g).length) ic('what', 290, 220, 0, 'parcel');
    }
  };

  /* ---------- the gate: whoever's done here goes home, whatever happened, and whoever should be here is ---------- */
  const COMING = ['arrive', 'back', 'knock', 'goodbye', 'beat', 'sale', 'postie', 'visit'];
  let gateT = 0;
  const gateTick = dt => {
    if ((gateT += dt) < 1.5) return;
    gateT = 0;
    if (g.out.length || UI.busy()) return;
    if (S.rainFirst(g) && W.scene.id === 'yard' && !S.atGate(g) && !M.cut && !M.frozen) return void LL.Panels.rain();
    const fam = S.famHere(g),
      on = {
        asker: !!g.door,
        visitor: !!g.wait && !M.letter(),
        visitor2: !!g.wait && !M.letter(),
        vet: g.visit === g.day,
        bring: !!g.held,
        giver: !!g.sale && g.sale.st === 'here',
        postie: !!g.mail && g.mail.st === 'here'
      };
    for (const n of [...W.npcs]) {
      if (n.leaving || !n.talk) continue;
      if (n.name in on ? !on[n.name] : /^fam/.test(n.name) && !fam.some(a => 'fam' + a.id === n.name)) M.off(n.name);
    }
    if (on.asker && !W.npc('asker')) M.asker(1);
    else if (on.visitor && !W.npc('visitor')) M.visitor(1);
    else if (on.bring && !W.npc('bring')) M.bring(1);
    else if (fam.length && !W.npcs.some(n => /^fam/.test(n.name))) M.family(fam[0], 1);
  };

  /* ---------- the loop ---------- */
  const frame = t => {
    requestAnimationFrame(frame);
    if (M.away || LL.Update.on) {
      last = 0;
      return;
    }
    if (!last) last = t;
    const dt = min(0.05, (t - last) / 1000);
    if (dt <= 0) return;
    last = t;
    /* a slip in one small part mustn't stop the whole picture, so it's said once and everything else carries on */
    try {
      for (let i = M.fast || 1; i > 0; i--) turn(dt, t);
    } catch (e) {
      slip(e);
    }
    show(dt);
  };
  const slips = new Set(),
    slip = e => {
      if (slips.has(e.message)) return;
      slips.add(e.message);
      setTimeout(() => {
        throw e;
      });
    };
  /* something that mustn't stop what comes after it. If it breaks, it's still counted */
  M.safe = async f => {
    try {
      return await f();
    } catch (e) {
      slip(e);
    }
  };
  /* back to a Sunday that was kept, to have another go at it */
  M.toSunday = st => M.begin(M.slot, { ...st, g: S.goBack(JSON.parse(JSON.stringify(st.g))) });
  /* back to the last save, for when something's broken and there's no way out of where you are */
  M.goBack = () => {
    const s = M.slots()[M.slot];
    if (!s || s.g.over) return;
    M.lost = 1;
    M.begin(M.slot, s);
  };
  /* if something breaks while nothing can be pressed, nobody's left standing there for good: it goes back to the last save */
  addEventListener('unhandledrejection', e => {
    const x = e.reason,
      run = M.run;
    if (!(x instanceof TypeError || x instanceof ReferenceError || x instanceof RangeError)) return;
    /* no internet isn't something breaking */
    if (/fetch|network|load/i.test(x.message)) return;
    let n = 0;
    const look = () => {
      if (run !== M.run || !g || !M.cut || M.ending || UI.busy()) return;
      if (n++ < 8) return setTimeout(look, 500);
      M.goBack();
    };
    look();
  });
  const turn = (dt, t) => {
    const busy = UI.busy(),
      play = g && !UI.onTitle;
    W.talk = UI.talking
      ? document.querySelector('#talk .opts button')
        ? 0.5
        : 0.6
      : UI.top() && / low/.test(UI.top().o.veil || '')
        ? 0.4
        : 0;
    if (!UI.talking) for (const n of W.npcs) n.say = 0;
    if (M.only) M.only.step(dt);
    if (play) {
      /* somewhere you can walk about that isn't home: the clock waits for you, and so does everybody else */
      if (W.scene.walk) {
        if (!busy && !M.cut) {
          W.scene.tick(dt);
          /* all but what you've just won: that can't wait till you're home */
          const i = g.out.findIndex(e => e.k === 'wear' || e.k === 'trophy');
          if (i >= 0) M.happen(g.out.splice(i, 1)[0]);
        }
      } else if ((!busy || view()) && !M.cut && !M.frozen && !M.ending) {
        if (g.min < S.END) {
          /* sitting on the bench makes the day go by, but not while Ivy is there */
          clock += dt * (view() ? 12 : M.waiting && !LL.Panels.popOn() ? 40 : 2.4);
          if (clock >= 1) {
            const n = clock | 0;
            clock -= n;
            S.tick(g, n);
          }
          M.staffTick(dt);
          if (!view()) {
            LL.Panels.momTick(dt);
            LL.Panels.folkTick(dt);
            LL.Panels.popTick(dt);
          }
          LL.Panels.vanTick();
        }
        if (
          g.out.length &&
          !(COMING.includes(g.out[0].k) && W.npcs.some(n => n.leaving && !/^(by|half|h)_/.test(n.name)))
        )
          M.happen(g.out.shift());
        gateTick(dt);
        M.hours();
      }
      const now = W.g.min,
        gap = now - W.min;
      /* closed.js has a time of its own */
      if (!M.only) W.min = gap < 0 || gap > 900 ? now : W.min + min(gap, max(dt * 3.2, gap * dt * 3));
      P.slow = (g.you < 20 ? 0.72 : 1) * (M.going ? 1.35 : 1);
    }
    M.toolTick(dt);
    LL.Panels.noticeTick(dt);
    if (play && !M.only) LL.Panels.plotTick(dt);
    /* the controller's buttons work on pages and pictures too, not only when you're walking about */
    const pd = pad(),
      [x, y] = busy || M.cut || !play ? [0, 0] : wish(pd);
    if (P.act === 'sit' && !P.actT && (x || y) && !M.cut && play) M.getUp();
    if (M.waiting) {
      const q = M.waiting;
      if (
        (busy && !LL.Panels.popOn() && !view()) ||
        (M.cut && !LL.Bench.on) ||
        !play ||
        P.path ||
        P.act !== 'sit' ||
        (g.call && g.call !== q.call && !S.chatty(g.call)) ||
        W.npcs.filter(n => n.talk).length > q.n
      )
        M.getUp();
      else if (q.seat && !LL.Bench.on && !busy && !M.cut && !LL.Panels.popDue()) LL.Bench.open(q.seat, q.said);
      else if (g.min >= q.to) M.getUp(q.to === S.DUSK ? WORDS.main.fourOclockTimeFor : WORDS.main.itIsGettingLate);
    }
    if (busy && P.path && !M.cut && !LL.Side.on) {
      P.path = null;
      P.then = null;
      P.move = 0;
    }
    if (hypot(x, y) > 0.2) M.want = null;
    W.update(dt, x, y);
    halt();
    if (UI.onTitle) LL.Name.drift(t);
    if (!M.only) {
      LL.Help.step(dt);
      LL.Hints.step(dt);
      LL.Remind.step(dt);
    }
    if (play && !busy && !M.cut) {
      find();
      marks();
    } else if (busy || M.cut) {
      UI.spot = M.cut ? null : UI.spot;
      W.marks = M.touch && !busy ? M.touch.marks() : [];
    }
    if (iris !== irisTo) {
      iris += Math.sign(irisTo - iris) * dt * 3.4;
      if (abs(iris - irisTo) < 0.06) {
        iris = irisTo;
        const f = irisDone;
        irisDone = null;
        f && f();
      }
    }
    if (play && g.call && !busy && (ringT -= dt) < 0) {
      ringT = S.chatty(g.call) ? 6 : 2.4;
      A.play('ring');
    }
  };
  const show = dt => {
    const cl = LL.Close.on;
    /* where anything that goes over the whole picture is drawn: on the camera's own canvas, if it's leaning in or pulling back */
    let x = ctx;
    /* it was looking at a close-up that's gone, or one's come up in front of it */
    if (LL.Lens.on && LL.Lens.flat !== (cl ? 1 : 0)) LL.Lens.close();
    if (LL.Lens.on) x = LL.Lens.paint(dt);
    else {
      if (cl) LL.Close.paint(ctx, dt);
      else W.draw(ctx);
      LL.Lens.hide();
    }
    const { w, h } = W.view;
    if (M.flash > 0) {
      x.globalAlpha = M.flash;
      x.fillStyle = '#fff';
      x.fillRect(0, 0, w, h);
      x.globalAlpha = 1;
      M.flash -= dt * 4;
    }
    if (iris < 1) {
      const r = Math.round(hypot(w, h) * 0.62 * iris),
        mid = UI.onTitle || W.scene.screen || W.over || cl || x !== ctx,
        px = mid ? w / 2 : P.x - W.cam.x,
        py = mid ? h / 2 : P.y - 22 - W.cam.y;
      x.fillStyle = '#17131d';
      x.beginPath();
      x.rect(0, 0, w, h);
      if (r > 0) {
        x.moveTo(px + r, py);
        x.arc(px, py, r, 0, 6.2832);
      }
      x.fill('evenodd');
    }
    const s = UI.view.s,
      q = v => Math.round((v - Math.floor(v)) * s * UI.view.dpr) / UI.view.dpr;
    ctx.canvas.style.transform = cl ? '' : `translate(${-q(W.cam.x)}px,${-q(W.cam.y)}px)`;
    if ((hudT += dt) > 0.1) {
      hudT = 0;
      UI.hud();
      UI.pump();
    }
    if ((sndT += dt) > 0.12) {
      sndT = 0;
      const v = W.g;
      if (v)
        Object.assign(A.scene, {
          inside: cl || W.scene.inside ? 1 : 0,
          weather: (cl && cl.weather) || W.sky(),
          season: S.season(v.day),
          min: W.scene.min || W.min,
          homes: v.homes,
          shine: W.shine,
          mood: M.mood || A.mood(v),
          hear: (!cl && W.scene.hear) || ''
        });
      A.tick();
    }
  };
  W.sound = (k, b) => {
    if (b && W.scene) {
      const d = hypot(b.x - P.x, b.y - P.y);
      if (d > 260) return;
    }
    A.play(k);
  };

  M.boot = async () => {
    const bar = $('load').querySelector('i');
    Object.assign(UI.set, parse(store.get('ll.set')) || {});
    if (matchMedia('(prefers-reduced-motion: reduce)').matches && !store.get('ll.set')) UI.set.calm = 1;
    LL.Count.start();
    UI.fit();
    ctx = $('c').getContext('2d');
    M.input();
    M.saveSet();
    M.keepOld();
    M.look = (
      M.slots()
        .filter(Boolean)
        .sort((a, b) => b.at - a.at)[0] || {}
    ).look;
    W.me(M.look || S.LOOK);
    /* the pictures that take longest, drawn now so nothing sticks later */
    for (const x of W.prewarm()) void x;
    bar.style.width = '92%';
    await UI.wait(20);
    await M.title();
    bar.style.width = '96%';
    await UI.wait(20);
    W.draw(ctx);
    bar.style.width = '100%';
    iris = 0;
    requestAnimationFrame(frame);
    await UI.wait(250);
    $('load').style.opacity = 0;
    irisTo = 1;
    setTimeout(() => $('load').remove(), 450);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
