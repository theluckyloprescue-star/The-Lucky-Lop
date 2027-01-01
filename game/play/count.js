/* The Lucky Lop: how people play.
   While somebody's playing, this tells the owner's own numbers page (the numbers folder) what's going on: how long they've been playing, what day they're
   on, which room or page they're in, and what they've just done.
   It never sends a name, theirs or a rabbit's, or a code for a person, a device or a rescue. Each visit gets a made-up word that's forgotten when it ends,
   so nothing joins one visit to the next. This device remembers what it's already told, so nobody's counted twice.
   The title screen says so before anything's sent, and Settings has a switch. It only happens on the rescue's website and in the app, never on a test computer.
   If what's sent changes, the game's privacy page (tools/web_pages.py) and the answers on Google's form have to change too */
(LL => {
  const C = (LL.Count = {}),
    M = LL.Main,
    UI = LL.UI,
    S = globalThis.Sim,
    D = globalThis.LD,
    KEY = 'll.count',
    /* what this device remembers.
       told: the note's been answered. first: the first day it played. old: that was before all this. got: what it's already told. wait: what it still has to tell
       day, week, month: when it was last counted. secs: how long it's played for altogether. seen: which rescues it knows, by the number they were dealt from
       today: how much of the game's day has been played, { k: the rescue, d: the day, s: seconds, w: 1 if it was there from the morning } */
    BLANK = {
      v: 2,
      told: 0,
      first: '',
      old: 0,
      got: {},
      wait: [],
      line: [],
      day: '',
      week: '',
      month: '',
      secs: 0,
      seen: {},
      today: {}
    },
    AWAY = 120,
    GONE = 600,
    MINS = [1, 2, 5, 10, 20, 30, 60, 120, 180, 300, 600, 1200, 1800, 3000],
    STAYS = [1, 2, 3, 5, 7, 14, 21, 30, 60, 90, 180];
  let st = { ...BLANK },
    sit = null,
    box = null,
    out = null,
    busy = 0,
    every = 10,
    next = 0,
    touched = Date.now(),
    was = null,
    page = '',
    pageWas = '',
    shut = 0,
    who = '',
    at = '',
    frames = 0,
    lastAt = 0,
    errs = 0;
  try {
    const x = JSON.parse(M.store.get(KEY) || '{}');
    if (x.v === 2) st = { ...st, ...x };
    /* somebody who was counted the old way. What's counted has changed, so they're asked again */ else if (x.first)
      st = { ...st, first: x.first, old: 1 };
  } catch (e) {
    /* a new start */
  }
  const keep = () => M.store.set(KEY, JSON.stringify(st));

  /* where this copy is being played. Nothing, if it isn't one of ours, or it's the one for the owner to try */
  C.place = () => {
    if (LL.Out.app()) return !LL.IDS.play ? 'app' : LL.IDS.must ? 'play' : '';
    return /^(www\.)?theluckylop\.co\.uk$/.test(location.hostname) ? 'web' : '';
  };
  /* there has to be somewhere to send it, too. tools/numbers.js puts the address in ids.js */
  C.can = () => !!(LL.IDS.numbers && C.place());
  C.on = () => !!(C.can() && UI.set.count);
  /* somebody whose browser says "don't track me" has already answered */
  C.start = () => {
    if (UI.set.count === undefined) UI.set.count = navigator.globalPrivacyControl ? 0 : 1;
  };

  /* the note on the title screen: there until it's been answered, or a rescue's been started with it showing */
  C.note = () => C.on() && !st.told;
  C.told = () => {
    if (st.told || !C.on()) return;
    st.told = 1;
    keep();
  };
  /* the switch in Settings, and the button on the note */
  C.set = v => {
    UI.set.count = v ? 1 : 0;
    st.told = 1;
    if (!v) {
      sit = box = out = null;
      st.line = [];
      st.wait = [];
    }
    keep();
    M.saveSet();
  };

  /* ---------- what's on the screen ---------- */
  /* pages go by the name of whatever opened them, and nothing that's written on them */
  const plain = n => (/^[a-zA-Z0-9_]{1,16}$/.test(n) ? n : 'other');
  for (const k of Object.keys(LL.Panels)) {
    const f = LL.Panels[k];
    if (typeof f !== 'function' || k === 'h') continue;
    LL.Panels[k] = (...a) => {
      const before = page;
      page = k;
      const r = f(...a);
      /* it didn't open anything, and it isn't about to */
      if (page === k && !(r && r.then)) page = before;
      return r;
    };
  }
  const open = UI.open,
    talk = UI.talk;
  UI.open = o => {
    const h = open(o);
    if (h) {
      /* one that comes straight after another is part of the same thing: what they said when you rang, say */
      h.at = plain(page || (Date.now() - shut < 3000 && pageWas) || o.help || 'other');
      pageWas = h.at;
      shut = Date.now();
    }
    page = '';
    return h;
  };
  UI.talk = (w, ...a) => {
    who = typeof w === 'string' && D.PEOPLE[w] ? w : w === 'ivy' ? 'ivy' : 'somebody';
    return talk(w, ...a);
  };
  const where = () => {
    const h = UI.top(),
      c = LL.Close.on;
    if (h || (UI.talking && Date.now() - shut < 3000)) shut = Date.now();
    return h
      ? 'page:' + (h.app ? 'pc_' + plain(h.app) : h.at || 'other')
      : c
        ? 'do:' + plain(c.id || 'other')
        : UI.talking
          ? 'talk:' + who
          : 'in:' + plain((LL.World.scene || {}).id || 'other');
  };

  /* ---------- writing it down ---------- */
  const empty = () => ({ t: {}, do: {}, ev: [], f: [], nt: [] }),
    word = () => {
      const a = crypto.getRandomValues(new Uint32Array(2));
      return a[0].toString(36) + a[1].toString(36);
    },
    ev = k => {
      if (box.ev.length < 60) box.ev.push([Math.round(sit.s), k]);
    },
    did = (k, n = 1) => {
      box.do[k] = (box.do[k] || 0) + n;
    },
    /* the first time ever, on this device */
    first = k => {
      if (st.got[k]) return;
      st.got[k] = 1;
      st.wait.push(k);
      box.f.push(k);
    };
  const two = n => String(n).padStart(2, '0'),
    date = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`,
    monday = d => date(new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)));

  /* the rescue as it stands. Numbers only */
  const now = g => ({
      m: g.mode || 'real',
      d: g.day,
      t: Math.round(g.min),
      ch: g.ch,
      lv: (g.lv || {}).n || 1,
      c: Math.round(g.cash),
      tr: Math.round(g.trust * 10) / 10,
      r: g.rab.filter(r => r.id !== 'ivy').length,
      h: g.help.length,
      hm: g.homes || 0
    }),
    /* everything that only ever happens once. What's new in here since last time is news */
    once = g => {
      const l = [];
      for (const k in g.beats) l.push('beat:' + k);
      for (const k in g.own) if (g.own[k]) l.push('own:' + k);
      for (const k in g.tro) l.push('tro:' + k);
      for (const k in (g.lv || {}).sk || {}) l.push('sk:' + g.lv.sk[k]);
      for (const h of g.help) l.push('help:' + h.k);
      if (g.loan) l.push('loan');
      const H = g.half || {};
      if (H.tin) l.push('map:found');
      if (H.been) l.push('map:field');
      if (H.end) l.push('map:' + H.end);
      return l;
    };
  /* what they've done, as the game counts it for your level */
  const sums = g => {
    const o = S.counted(g);
    delete o.money;
    o.orders = g.stats.orders || 0;
    return o;
  };

  const begin = g => {
    const d = new Date(),
      day = date(d),
      week = monday(d),
      month = day.slice(0, 7),
      small = Math.min(screen.width, screen.height),
      fresh = !st.first;
    if (fresh) st.first = day;
    box = empty();
    const going = new Set(st.line.flatMap(b => b.f));
    box.f = st.wait.filter(k => !going.has(k));
    sit = {
      i: word(),
      at: Date.now(),
      s: 0,
      q: 0,
      a: {
        v: D.VERSION,
        pl: C.place(),
        dev: navigator.maxTouchPoints ? (small < 600 ? 'phone' : 'tablet') : 'computer',
        w: st.old ? 'old' : monday(new Date(st.first + 'T00:00:00')),
        n: fresh ? 1 : st.got.here ? 0 : 2,
        fd: st.day !== day ? 1 : 0,
        fw: st.week !== week ? 1 : 0,
        fm: st.month !== month ? 1 : 0,
        d0: g.day,
        m0: g.mode || 'real'
      }
    };
    st.got.here = 1;
    st.day = day;
    st.week = week;
    st.month = month;
    errs = 0;
    was = null;
    at = '';
    next = 0;
    const gap = Math.round((new Date(day) - new Date(st.first)) / 864e5);
    if (!st.old) for (const n of STAYS) if (gap >= n) first('stay' + n);
    keep();
  };
  const line = () => {
    box.q = ++sit.q;
    const b = {
      p: 2,
      i: sit.i,
      at: sit.at,
      s: Math.round(sit.s),
      a: sit.a,
      n: { ...(was ? was.now : {}), at },
      ...box
    };
    box = empty();
    return b;
  };
  /* the visit's over: they've put it down, gone back to the title, or closed it */
  const end = () => {
    if (!sit) return;
    const b = line();
    b.e = 1;
    if (out) st.line.push(out);
    st.line.push(b);
    st.line = st.line.slice(-20);
    out = null;
    sit = box = null;
    keep();
    C.send(1);
  };

  /* the day's done with: how it went, and how long it took */
  const night = (n, x) => {
    const y = st.today;
    box.nt.push({
      m: n.m,
      d: n.d,
      ch: n.ch,
      lv: n.lv,
      c: n.c,
      tr: n.tr,
      r: n.r,
      h: n.h,
      s: y.w && y.d === n.d ? Math.round(y.s) : 0,
      x: x || ''
    });
  };

  /* ---------- once a second ---------- */
  const look = dt => {
    const g = M.g;
    if (!sit) begin(g);
    const n = now(g),
      k = g.seed,
      same = was && was.k === k;
    /* a rescue that's been brought in from somewhere else hasn't been played here. It's told apart, so it doesn't look like somebody very quick */
    if (!st.seen[k]) {
      st.seen[k] = g.day > 1 ? 'b' : 1;
      if (g.day > 1 && !st.old) first('brought');
    }
    const mine = st.seen[k] === 1,
      far = f => {
        if (!mine) return;
        first(f);
        first(n.m + '.' + f);
      };
    if (!same) {
      /* it's just been opened. Whatever's there already isn't news */
      was = { k, now: n, once: new Set(once(g)), sums: sums(g), over: g.over ? 1 : 0, won: g.won };
      if (st.today.k !== k || st.today.d !== g.day)
        st.today = { k, d: g.day, s: 0, w: g.min < 480 || g.opening < 9 ? 1 : 0 };
      if (mine) {
        far('start');
        first('mode:' + n.m);
      }
    }
    const l = where();
    box.t[l] = (box.t[l] || 0) + dt;
    if (l !== at) {
      at = l;
      ev(l);
      if (l.startsWith('page:') || l.startsWith('do:')) first(l);
      else if (l.startsWith('in:')) first(l);
    }
    st.today.s += dt;
    st.secs += dt;
    if (!st.old) for (const m of MINS) if (st.secs >= m * 60) first('min' + m);

    let news = 0;
    if (n.d !== was.now.d) {
      if (n.d > was.now.d) {
        if (!was.over) night(was.now);
        ev('bed:' + was.now.d);
        news = 1;
      } else ev('back:' + n.d);
      st.today = { k, d: n.d, s: 0, w: n.d > was.now.d ? 1 : 0 };
    }
    if (g.over && !was.over) {
      night(n, String(g.over.k));
      ev('over:' + g.over.k);
      far('over');
      far('over.' + g.over.k);
      news = 1;
    }
    if (g.won && !was.won) {
      ev('won');
      far('won');
      news = 1;
    }
    was.over = g.over ? 1 : 0;
    was.won = g.won;
    if (mine) {
      if (g.opening) for (let i = 1; i <= g.opening; i++) first('open' + i);
      for (let i = 1; i < n.d; i++) first('day' + i);
      for (let i = 1; i < n.d; i++) first(`${n.m}.day${i}`);
      for (let i = 2; i <= n.ch; i++) far('ch' + i);
      for (let i = 2; i <= n.lv; i++) first('lv' + i);
    }
    if (n.lv > was.now.lv) ev('level:' + n.lv);
    if (n.ch > was.now.ch) ev('chapter:' + n.ch);
    for (const x of once(g))
      if (!was.once.has(x)) {
        was.once.add(x);
        ev(x);
        if (mine) first(x);
        news = 1;
      }
    const q = sums(g);
    for (const x in q) {
      const up = Math.floor(q[x]) - Math.floor(was.sums[x] || 0);
      if (up > 0) {
        did(x, up);
        if (/^(homes|healed|bonded|ownPairs|mended|spotted)$/.test(x)) {
          ev(x);
          if (mine) first('did:' + x);
          news = 1;
        }
      }
    }
    was.sums = q;
    was.now = n;
    if (news) next = Math.min(next, Date.now() + 2000);
  };
  const tick = () => {
    const t = Date.now(),
      dt = Math.min(2, (t - (lastAt || t)) / 1000),
      quiet = (t - touched) / 1000;
    lastAt = t;
    if (document.hidden) return;
    const on = M.g && !UI.onTitle && C.on() && st.told;
    if (!on) return void (sit && end());
    if (quiet > GONE) return void (sit && end());
    if (sit) {
      sit.f = (sit.f || 0) + frames;
      sit.ft = (sit.ft || 0) + dt;
    }
    frames = 0;
    /* they've put it down for a minute. It's still open, and it doesn't count */
    if (quiet < AWAY) {
      sit && (sit.s += dt);
      look(dt);
    }
    if (sit && t >= next) {
      box.z = quiet >= AWAY ? 1 : 0;
      box.fps = sit.ft > 5 ? Math.round(sit.f / sit.ft) : 0;
      C.send();
    }
  };

  /* ---------- sending it ---------- */
  const post = (b, last) =>
    fetch(LL.IDS.numbers + '/c', {
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      /* how long ago it began, and how long ago this was written, so nobody's clock matters */
      body: JSON.stringify({
        ...b,
        at: undefined,
        by: undefined,
        g: Math.round((Date.now() - b.at) / 1000),
        l: Math.round((Date.now() - b.by) / 1000)
      }),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      keepalive: !!last
    }).then(r => {
      if (!r.ok) throw 0;
      return r.json();
    });
  /* one at a time, and never in the game's way. What doesn't get there goes again, the same as it was, so it's only ever counted once.
     No internet: it waits until there is some */
  C.send = async last => {
    if (busy || !C.on()) return;
    busy = 1;
    next = Date.now() + every * 1000;
    try {
      while (st.line.length) {
        const b = st.line[0],
          r = await post(b, last);
        sent(b, r);
        st.line = st.line.filter(x => x !== b);
        keep();
      }
      if (sit) {
        if (!out) out = line();
        const b = out;
        sent(b, await post(b));
        if (out === b) out = null;
        keep();
      }
      next = Math.min(next, Date.now() + every * 1000);
    } catch (e) {
      next = Date.now() + 45e3;
    }
    busy = 0;
  };
  const sent = (b, r) => {
    if (b.f.length) st.wait = st.wait.filter(k => !b.f.includes(k));
    if (r && r.n >= 5 && r.n <= 600) every = r.n;
  };

  for (const k of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'])
    addEventListener(k, () => (touched = Date.now()), { passive: true, capture: true });
  /* closed, or on to something else. If they're straight back it's the same visit, because the page is told apart by its gap */
  let hid = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hid = Date.now();
      if (!sit) return;
      box.z = 1;
      const b = line();
      if (out) st.line.push(out);
      out = null;
      st.line.push(b);
      st.line = st.line.slice(-20);
      keep();
      busy = 0;
      C.send(1);
    } else {
      touched = lastAt = Date.now();
      frames = 0;
      if (sit && Date.now() - hid > GONE * 1000) end();
      next = 0;
    }
  });
  /* something went wrong in the game: which file and line, and nothing else */
  addEventListener('error', e => {
    if (!sit || errs++ > 4 || !e.lineno) return;
    ev(`err:${plain(String(e.filename).split('/').pop().split('?')[0].replace('.js', ''))}:${e.lineno}`);
    next = 0;
  });
  const frame = () => {
    frames++;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  setInterval(tick, 1000);
  /* somewhere in the game that wants to say how far they've got, where there's no page or day to tell it by */
  C.mark = k => {
    if (!sit || !box) return;
    if (!st.got[k]) ev(k);
    first(k);
  };
  /* for the tests */
  C.peek = () => ({ st, sit, box });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
