/* The Lucky Lop: messages on your phone when you haven't played for a while. Only in the Android app, and only for somebody who's said yes.
   The game asks once, after a few days, and there's a switch in Settings.
   They're all set up in advance, on the phone itself: nothing's sent from anywhere, and nobody's told. Four of them, further and further apart, and then no more.
   Every time the game's opened or put away they're all moved on, so somebody who plays never gets one.
   The words are in words/remind.js */
(LL => {
  const M = LL.Main,
    UI = LL.UI,
    D = globalThis.LD,
    S = globalThis.Sim,
    R = (LL.Remind = {}),
    KEY = 'll.remind',
    /* how many days after the last time you played */
    DAYS = [2, 5, 12, 26],
    /* never early in the morning or late at night. The phone may be up to an hour or so late with them */
    EARLY = 10,
    LATE = 19,
    /* the first day the game asks */
    ASK = 4;
  const plug = () => {
      const c = window.Capacitor;
      return (c && c.isNativePlatform && c.isNativePlatform() && c.Plugins && c.Plugins.LocalNotifications) || null;
    },
    pick = l => l[(Math.random() * l.length) | 0];
  let st = { plan: [], used: [] },
    allowed = 0,
    named = 0;
  try {
    st = { ...st, ...JSON.parse(M.store.get(KEY) || '{}') };
  } catch (e) {
    /* a new start */
  }
  const keep = () => M.store.set(KEY, JSON.stringify(st));
  R.can = () => !!plug();
  /* they said yes, but the phone won't have it */
  R.blocked = () => !!UI.set.remind && !allowed;
  R.state = () => st;

  /* the little lop that sits beside each one. Phones only want its shape, in white. tools/make_icons.js makes the app's from this one */
  R.DOTS = `
......................
......................
......................
......................
............######....
...........########...
..........##########..
..........##########..
.......###.####.#.###.
....######.####.#####.
...#######.####.#####.
..########.####.#####.
.#########.####.####..
.#########..##..##....
###########....##.....
#################.....
################......
..#############.......
...################...
....###############...
......................
......................`
    .trim()
    .split('\n');
  LL.P.lopmark = () => {
    const p = new LL.Px(22, 22);
    R.DOTS.forEach((l, y) => [...l].forEach((c, x) => c === '#' && p.set(x, y, '#ffffff')));
    return p;
  };

  /* ---------- what they say ---------- */
  /* the rescue that was played last */
  const last = () => {
    if (M.g) return M.g;
    const p = M.slots()
      .filter(Boolean)
      .sort((a, b) => b.at - a.at)[0];
    return p && p.g;
  };
  /* one line for each message. Nobody who's poorly, or who's gone to stay somewhere, and nothing you've had lately */
  const write = g => {
    const home = (g.rab || []).filter(r => !r.away && !S.away(r) && !r.ill),
      had = new Set(st.used),
      names = new Set(),
      line = (k, [t, b], n = '', m = '') => ({
        k,
        t: t.replace('{n}', n).replace('{m}', m),
        b: b.replace('{n}', n).replace('{m}', m)
      });
    const one = () => {
      const l = [];
      for (const r of home) {
        const p = S.partner(g, r),
          o = names.has(r.name) ? 0 : 1;
        D.REMIND.any.forEach((x, i) => l.push([o, line('any' + i, x, r.name)]));
        if (D.REMIND.habit[r.trait]) l.push([o + 0.5, line(r.trait, D.REMIND.habit[r.trait], r.name)]);
        if (p && home.includes(p))
          D.REMIND.two.forEach((x, i) => l.push([o + 0.5, line('two' + i, x, r.name, p.name)]));
      }
      if (!l.length) D.REMIND.none.forEach((x, i) => l.push([0, line('none' + i, x)]));
      const fresh = l.filter(x => !had.has(x[1].k)),
        from = fresh.length ? fresh : l,
        best = Math.max(...from.map(x => x[0] | 0)),
        x = pick(from.filter(x => (x[0] | 0) === best))[1];
      had.add(x.k);
      for (const r of home) if (x.t.includes(r.name) || x.b.includes(r.name)) names.add(r.name);
      return x;
    };
    /* the first one's always the rabbits. Ivy only ever has one */
    return DAYS.map((_, i) => (i === 1 ? line('ivy', D.REMIND.ivy) : one()));
  };
  /* about the time of day you play, so long as it's a sensible one */
  const when = (days, now = new Date()) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    if (d.getHours() < EARLY) d.setHours(EARLY, 0, 0, 0);
    if (d.getHours() >= LATE) d.setHours(LATE, 0, 0, 0);
    return d;
  };

  /* ---------- setting them up ---------- */
  const IDS = DAYS.map((_, i) => i + 1),
    stop = () => {
      const N = plug();
      if (N) N.cancel({ notifications: IDS.map(id => ({ id })) }).catch(() => {});
    };
  /* has the phone said yes? This only looks: it never makes the phone ask */
  const look = async () => {
    const N = plug();
    if (!N) return 0;
    try {
      allowed = (await N.checkPermissions()).display === 'granted' ? 1 : 0;
      if (allowed && !named) {
        named = 1;
        await N.createChannel({
          id: 'default',
          name: WORDS.remind.channel,
          description: WORDS.remind.whenYouHavent,
          importance: 3
        });
      }
    } catch (e) {
      /* it'll do another time */
    }
    return allowed;
  };
  /* everything's moved on from now. The same numbers every time, so new ones take the place of the old ones, and any that are still showing go */
  const set = () => {
    const N = plug(),
      g = last();
    if (!N || !UI.set.remind || !allowed) return;
    const now = Date.now();
    /* the ones that have been and gone */
    for (const x of st.plan) if (x.at < now) st.used.push(x.k);
    st.used = st.used.slice(-10);
    if (!g || g.over || g.opening < 9) {
      st.plan = [];
      keep();
      return stop();
    }
    st.plan = write(g).map((x, i) => ({ ...x, id: IDS[i], at: +when(DAYS[i]) }));
    keep();
    return N.schedule({
      notifications: st.plan.map(x => ({
        id: x.id,
        title: x.t,
        body: x.b,
        /* without isExactNotification: false, the phone would open its own settings and ask to be let use exact alarms */
        isExactNotification: false,
        schedule: { at: new Date(x.at), allowWhileIdle: true }
      }))
    }).catch(() => {});
  };
  R.plan = async () => {
    if (!plug() || !UI.set.remind) return;
    await look();
    return set();
  };
  /* the switch. Turning it on is what makes the phone ask */
  R.set = async v => {
    const N = plug();
    UI.set.askedRemind = 1;
    UI.set.remind = v ? 1 : 0;
    M.saveSet();
    if (!N) return 0;
    if (!v) {
      st.plan = [];
      keep();
      stop();
      return 0;
    }
    try {
      await N.requestPermissions();
    } catch (e) {
      /* then it's a no */
    }
    await look();
    set();
    return allowed;
  };

  /* ---------- asking, once ---------- */
  R.ask = async () => {
    const g = M.g,
      r = pick((g.rab || []).filter(r => !r.away && !S.away(r) && !r.ill)),
      [t, b] = r ? D.REMIND.any[0].map(x => x.replace('{n}', UI.esc(r.name))) : D.REMIND.none[0];
    UI.set.askedRemind = 1;
    M.saveSet();
    const yes = await UI.open({
      title: WORDS.remind.title,
      icon: 'phone',
      w: 36,
      html: `<p>${WORDS.remind.ask}</p><div class="msg1"><i>${UI.pic('lopmark')}</i><div><small>${WORDS.remind.game}</small><b>${t}</b><span>${b}</span></div></div><p>${WORDS.remind.rules}</p>`,
      foot: `${LL.Panels.h.btn('no', WORDS.remind.no, '', 'soft')}${LL.Panels.h.btn('yes', WORDS.remind.yes)}`,
      on: { no: (v, b, h) => h.close(0), yes: (v, b, h) => h.close(1) }
    }).wait;
    const ok = yes && (await R.set(1));
    if (!yes) R.set(0);
    UI.toast(ok ? WORDS.remind.done : WORDS.remind.fine, { pic: 'note' });
    LL.Help.rest();
  };
  let t = 0,
    asking = 0;
  R.step = dt => {
    const g = M.g;
    if (!g || UI.onTitle || (t += dt) < 1) return;
    t = 0;
    if (
      asking ||
      UI.set.askedRemind ||
      g.day < ASK ||
      !plug() ||
      !LL.Help.clear(g) ||
      M.working ||
      LL.World.player.path
    )
      return;
    asking = 1;
    R.ask().finally(() => (asking = 0));
  };
  /* put away, or another game opened: move them on. Asking the phone first would take too long on the way out */
  document.addEventListener('visibilitychange', () => (document.hidden ? set() : R.plan()));
  R.boot = () => R.plan();
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
