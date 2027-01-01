/* The Lucky Lop: what the scrapbook remembers. Nobody has to do anything. It has a look round at the end of each day and writes down what's new.
   Most things keep their own day already (who you met, a rosette, a goodbye), so they're read from there. What's in g.book is the rest:
     from: the day it started keeping things. In a rescue from an older version that isn't day 1
     r:    a few facts about each rabbit, for the page they each get
     l:    things that happened, each written [day, kind, ...]
     w:    one for each week: the picture you chose for the front (c), the words you wrote (t), and what had changed in the yard (y)
     up:   the last week whose picture's on the calendar in the office
   It changes nothing else in the game, and it never rolls any dice. The words are in words/scrapbook.js, and scrap.js draws the book */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { hash } = S,
    { ceil, floor, max, min, round } = Math;

  /* a week goes from Sunday to Saturday, and day 1 was a Sunday. There are eight in a year */
  S.weekOf = d => ceil(d / 7);
  S.WEEKS = 8;
  S.yearOf = n => ceil(n / S.WEEKS);

  const book = (S.book = g => (g.book = g.book || { from: g.day, r: {}, l: [], w: {}, up: 0 })),
    note = (g, k, ...a) => book(g).l.push([g.day, k, ...a]),
    had = (g, k, x) => book(g).l.some(e => e[1] === k && e[2] === x),
    once = (g, k, x, ...a) => had(g, k, x) || note(g, k, x, ...a),
    page = (g, id) => (book(g).r[id] = book(g).r[id] || { d: g.day });

  /* ---------- each rabbit ---------- */
  /* what you'd found out by the time they left: which of the three things, how much of their story, and where that story's kept.
     j: what they liked doing with you best. v: you'd seen the last thing there was to find out, at five hearts */
  const FACT = ['love', 'fear', 'mate'],
    set = x => x !== undefined && x !== null,
    /* the same order as S.lines, which looks the story up */
    told = r =>
      r.star
        ? { star: r.star }
        : r.big
          ? { big: r.big }
          : set(r.gen)
            ? { gen: r.gen }
            : set(r.call) && D.REHOME[r.call] && D.REHOME[r.call].bun
              ? { call: r.call }
              : set(r.past)
                ? { past: r.past }
                : { love: r.love },
    found = r => ({
      k: FACT.map(k => (r.know && r.know[k] ? r[k] : '')),
      n: r.tale || 0,
      o: told(r),
      ...(r.know && r.know.joy ? { j: S.joy(r) } : {}),
      ...(r.know && r.know.five ? { v: 1 } : {})
    }),
    label = r => ({ name: r.name, sex: r.sex, trait: r.trait, coat: r.coat, from: r.from });
  /* who's here, who's new, and who isn't here any more. A goodbye at the gate is kept in g.gone. Anybody who went another way is kept here */
  S.bookLook = g => {
    const b = book(g),
      here = new Set(g.rab.map(r => r.id)),
      gone = new Set(g.gone.map(r => r.id));
    for (const r of g.rab) {
      const q = (b.r[r.id] = b.r[r.id] || { d: r.day });
      q.w = label(r);
      delete q.x;
      if (r.away === 'stay') q.s = 1;
      if (r.away === 'own') q.o = 1;
      if (r.kits) q.b = 1;
      if (r.hearts >= 3 && b.from < 8) once(g, 'first', 'three', r.id);
    }
    for (const id in b.r) {
      const q = b.r[id];
      if (here.has(id) || !q.w) continue;
      if (gone.has(id)) delete q.w;
      else q.x = q.x || g.day;
    }
    if (b.from < 43 && S.weather(g).k === 'snow') once(g, 'first', 'snow');
    if (b.from < 8 && (g.made || []).length) once(g, 'first', 'made');
  };

  /* ---------- the yard, once a week ---------- */
  /* everything that changes how it looks from above, as one flat list, so that only what's different has to be kept */
  const PARTS = [
      ['own', 'o'],
      ['land', 'l'],
      ['style', 's'],
      ['looks', 'c'],
      ['proj', 'p'],
      ['pens', 'r']
    ],
    OUT = ['A', 'B', 'C', 'D', 'E'];
  S.yardNow = g => ({
    day: g.day,
    own: { ...g.own },
    land: Object.fromEntries(Object.keys(D.LAND).map(k => [k, S.hasLand(g, k) ? 1 : 0])),
    style: { ...g.style },
    looks: { ...(g.looks || {}) },
    proj: { ...((g.proj && g.proj.done) || {}) },
    specs: [...(g.specs || [])],
    pens: Object.fromEntries(
      OUT.map(p => [
        p,
        g.rab
          .filter(r => r.pen === p)
          .map(r => r.id)
          .join()
      ])
    ),
    homes: g.homes,
    ch: g.ch
  });
  const flat = v => {
      const o = { h: v.homes, n: v.ch };
      for (const [k, p] of PARTS) for (const i in v[k] || {}) if (v[k][i]) o[p + '.' + i] = v[k][i];
      for (const i of v.specs || []) o['f.' + i] = 1;
      return o;
    },
    built = (o, day) => {
      const v = {
        day,
        own: {},
        land: {},
        style: {},
        looks: {},
        proj: {},
        pens: {},
        specs: [],
        homes: o.h || 0,
        ch: o.n || 1
      };
      for (const i in o) {
        const [p, ...r] = i.split('.'),
          k = r.join('.'),
          part = PARTS.find(x => x[1] === p);
        if (!k) continue;
        if (part) v[part[0]][k] = o[i];
        else if (p === 'f') v.specs.push(k);
      }
      return v;
    },
    sum = (b, n) => {
      const o = {};
      for (let i = 0; i <= n; i++) {
        const y = b.w[i] && b.w[i].y;
        if (y)
          for (const k in y)
            if (y[k] === 0) delete o[k];
            else o[k] = y[k];
      }
      return o;
    },
    week = (g, n) => (book(g).w[n] = book(g).w[n] || {}),
    keepYard = (g, n, v) => {
      const was = sum(book(g), n - 1),
        now = flat(v),
        y = {};
      for (const k in now) if (now[k] !== was[k]) y[k] = now[k];
      for (const k in was) if (now[k] === undefined) y[k] = 0;
      week(g, n).y = y;
    };
  /* the yard as it was at the end of that week. '' if nothing was kept for it */
  S.yardWeek = (g, n) => {
    if (n >= S.weekOf(g.day)) return S.yardNow(g);
    const w = book(g).w[n];
    return w && w.y ? built(sum(book(g), n), n * 7 || 1) : null;
  };
  /* the weeks there's a picture of */
  S.yardWeeks = g => {
    const now = S.weekOf(g.day),
      l = [];
    for (let n = 0; n < now; n++) if (book(g).w[n] && book(g).w[n].y) l.push(n);
    return [...l, now];
  };

  /* ---------- writing it down as it happens ---------- */
  const after = (k, f) => {
    const was = S[k];
    S[k] = (g, ...a) => {
      const o = was(g, ...a);
      f(g, o, ...a);
      return o;
    };
  };
  const bye = S.goodbye;
  S.goodbye = (g, a) => {
    const l = (a.r || []).map(id => S.rabbit(g, id)).filter(Boolean),
      k = l.map(found),
      o = bye(g, a);
    if (o)
      l.forEach((r, i) => {
        const q = page(g, r.id);
        q.d = r.day;
        q.k = k[i];
        delete q.w;
      });
    return o;
  };
  /* the goodbye stays in the book, even though they're back */
  const back = S.comeBack;
  S.comeBack = (g, id) => {
    const n = g.rab.length,
      was = g.gone.find(r => r.id === id);
    back(g, id);
    const l = g.rab.slice(n).map(r => r.id);
    if (!l.length) return;
    if (was) book(g).l.push([was.day, 'home', l.join(), was.fam, was.days]);
    note(g, 'back', l.join());
  };
  /* another rescue had room */
  const pass = S.transfer;
  S.transfer = (g, r) => {
    const l = pass(g, r);
    for (const x of l) Object.assign(page(g, x.id), { d: x.day, w: label(x), m: 1, x: g.day });
    return l;
  };
  const heal = S.heal;
  S.heal = (g, r, n) => {
    const k = r.ill && r.ill.k;
    heal(g, r, n);
    if (k && !r.ill) note(g, 'ok', r.id, k);
  };
  const done = S.eventDone;
  S.eventDone = (g, q, by) => {
    const k = g.plan && g.plan.k,
      o = done(g, q, by);
    if (k && g.lastEvent) note(g, 'sat', k, round(g.lastEvent.money), by || '');
    return o;
  };
  const gifts = S.herDay;
  S.herDay = g => {
    const n = S.hers(g).own.length;
    gifts(g);
    for (const x of S.hers(g).own.slice(n)) note(g, 'hers', x);
  };
  /* if Lorna did it, it's her last photo that goes in */
  after('pairUp', (g, o, x, y, by) => note(g, 'pair', x.id + ',' + y.id, ...(by === 'lorna' ? [g.lornaS || 0] : [])));
  after('install', (g, o, k) => note(g, 'built', k, +g.own[k] || 1));
  after('next', g => note(g, 'ch', g.ch));
  after('snap', (g, o, k, r) => note(g, 'shot', k, r.id || 'ivy'));
  after('readCard', (g, o) => o && note(g, 'card', o.r.id));
  after('leftTake', (g, o) => o && note(g, 'gift', o.x.t, o.who));
  after('walkDone', g => note(g, 'sp', 'walk'));
  after('count', (g, o, k) => k === 'mornings' && note(g, 'sp', 'morn'));
  after('momSeen', (g, first, e) => {
    if (e.gid) note(g, 'news', e.gid);
    else if (first) note(g, 'mom', e.k);
  });
  /* everybody in one photo. Who, how they were sitting, whether they blinked, and whether it was mostly nose. The newest one also hangs on the wall */
  const pack = (g, l) =>
      l.map(e => {
        const r = e.coat === 'ivy' ? { id: 'ivy' } : [...g.rab, ...g.gone].find(x => x.name === e.n);
        return [r ? r.id : { n: e.n, c: e.coat }, e.p, e.look ? 1 : 0, e.o && e.o.eyes ? 1 : 0, e.near ? 1 : 0];
      }),
    photo = S.photoDone;
  S.photoDone = (g, l) => {
    const o = photo(g, l);
    note(g, 'all', pack(g, l));
    g.group = g.group.slice(-1);
    return o;
  };
  S.bookGroup = (g, l) =>
    l
      .map(([id, p, look, shut, near]) => {
        const r = typeof id === 'string' ? S.bookWho(g, id) : { name: id.n, coat: id.c };
        return {
          n: r ? r.name : '',
          coat: id === 'ivy' ? 'ivy' : r && r.coat,
          p,
          look,
          ...(shut ? { o: { eyes: 'shut' } } : {}),
          ...(near ? { near: 1 } : {})
        };
      })
      .filter(e => e.coat);

  const end = S.endDay;
  S.endDay = g => {
    const d = g.day;
    S.bookLook(g);
    /* the very first day, to look back at from a long way off. It's kept as week 0 */
    if (d === 1) keepYard(g, 0, S.yardNow(g));
    const o = end(g);
    /* Saturday night. That's another week in the book */
    if (S.wd(d) === 6) keepYard(g, S.weekOf(d), { ...S.yardNow(g), day: d });
    return o;
  };

  /* ---------- a rescue from before there was a book like this ---------- */
  /* everything that was kept with its day goes in. What the old one threw away can't come back */
  const fill = g => {
    const b = book(g),
      who = n => [...g.rab, ...g.gone].find(r => r.name === n),
      add = (d, k, ...a) => d > 0 && b.l.push([d, k, ...a]);
    for (const q of g.shots || []) {
      const r = q.n === 'Ivy' ? { id: 'ivy' } : who(q.n);
      add(q.day, 'shot', q.k, r ? r.id : { n: q.n, c: q.coat });
    }
    for (const q of g.group || []) add(q.day, 'all', pack(g, q.l));
    for (const k in (g.mom && g.mom.seen) || {}) add(g.mom.seen[k].d, 'mom', k);
    if (g.ch > 1 && g.chDay) add(g.chDay, 'ch', g.ch);
    if (g.lastEvent) add(g.lastEvent.day, 'sat', g.lastEvent.k, round(g.lastEvent.money), '');
    for (const r of g.gone) b.r[r.id] = { d: r.day - r.days };
    for (const c of g.cards || []) if (c.seen) add(c.day, 'card', c.id);
    /* one yard a season was kept, from the first day of it, so that's how the week before had left it */
    for (const v of [...(g.views || [])].sort((x, y) => x.day - y.day)) keepYard(g, S.weekOf(v.day - 1), v);
    b.l.sort((x, y) => x[0] - y[0]);
    delete g.shots;
    delete g.views;
    if (g.group) g.group = g.group.slice(-1);
  };
  const check = S.check;
  S.check = g => {
    const old = !g.book;
    g = check(g);
    if (old && g.day > 1) {
      fill(g);
      S.bookLook(g);
      delete g.book.up;
    }
    /* from before there was a calendar on the wall. Everything it's had so far is up already */
    if (g.book && g.book.up === undefined) S.calPut(g);
    return g;
  };

  /* ---------- reading it back ---------- */
  /* anybody who has ever been here */
  S.bookWho = (g, id) => {
    if (typeof id !== 'string') return id ? { name: id.n, coat: id.c, sex: 'girl' } : null;
    if (id === 'ivy') return { ...g.ivy, id: 'ivy', name: 'Ivy', coat: 'ivy', sex: 'girl' };
    const r = S.anybody(g, id);
    if (r) return r;
    const q = book(g).r[id];
    return q && q.w ? { id, ...q.w } : null;
  };
  /* which list each one's words come from */
  const linesFor = e => {
      const C = D.SCRAP,
        two = e.r && e.r.length > 1 ? 2 : '';
      return e.k === 'shot'
        ? e.y !== 'ivy' && C.shot[e.x]
        : e.k === 'all'
          ? C.all[e.x.every(q => q[2]) ? 'yes' : 'no']
          : e.k === 'sat'
            ? e.z
              ? C.sat.by
              : C.sat[e.x]
            : e.k === 'show'
              ? C.show[e.y < 0 ? 'lost' : e.x]
              : e.k === 'sp' || e.k === 'first'
                ? C[e.k][e.x]
                : ['met', 'beat', 'half', 'tro', 'built', 'gift', 'pair'].includes(e.k)
                  ? e.k === 'pair' && C.pair
                  : C[e.k + two] || C[e.k];
    },
    /* and which of them it gets. It's the same one every time you look, and never one that the last few had */
    deal = (g, l) => {
      const used = new Map();
      for (const e of l) {
        const c = linesFor(e);
        if (!c) continue;
        const was = used.get(c) || [],
          not = c.length > 1 ? was.slice(-ceil((c.length - 1) * 0.6)) : [];
        let i = floor(
          hash(
            g.seed,
            e.d,
            [...e.id].reduce((n, q) => (n * 31 + q.charCodeAt(0)) % 9973, 7)
          ) * c.length
        );
        while (not.includes(i)) i = (i + 1) % c.length;
        used.set(c, [...was, i]);
        e.t = c[i];
      }
      return l;
    };
  /* everything that happened, newest last: { k: what, d: the day, id: a name for it that never changes, r: who, x: anything else, w: how much it matters } */
  const HOW = D.SCRAP.weight;
  S.bookAll = g => {
    const b = book(g),
      l = [],
      add = (k, d, id, o = {}) => d > 0 && d <= g.day && l.push({ k, d, id: k + ':' + id, w: HOW[k] || 20, ...o }),
      list = Object.entries;
    /* who came. Two who came together, from the same place, are one picture */
    const came = {};
    for (const [id, q] of list(b.r)) {
      const r = S.bookWho(g, id);
      if (!r) continue;
      const k = q.s ? 'stay' : 'in',
        key = [q.d, k, r.from].join();
      (came[key] = came[key] || { k, d: q.d, r: [] }).r.push(id);
    }
    for (const q of Object.values(came))
      for (let i = 0; i < q.r.length; i += 2) add(q.k, q.d, q.r[i], { r: q.r.slice(i, i + 2) });
    /* who went home. Two who went together are one picture as well */
    const went = {};
    for (const r of g.gone) (went[r.app || r.id] = went[r.app || r.id] || { d: r.day, r: [] }).r.push(r.id);
    for (const q of Object.values(went)) add('home', q.d, q.r[0] + '.' + q.d, { r: q.r });
    /* and who left another way */
    const left = {};
    for (const [id, q] of list(b.r)) {
      if (!q.x || !S.bookWho(g, id)) continue;
      const k = q.s ? 'bye' : q.o ? 'own' : q.m ? 'moved' : q.b ? 'kits' : 'off',
        key = k === 'moved' ? k + q.x + (q.w && q.w.from) : id;
      (left[key] = left[key] || { k, d: q.x, r: [] }).r.push(id);
    }
    for (const q of Object.values(left))
      for (let i = 0; i < q.r.length; i += 2) add(q.k, q.d, q.r[i], { r: q.r.slice(i, i + 2) });
    /* and the list */
    const once1 = new Set();
    for (const [d, k, x, y, z] of b.l) {
      const o = { x, y, z },
        id = (k === 'home' ? [x.split(',')[0]] : [x, y])
          .map(q => (Array.isArray(q) ? '' : q && q.n ? q.n : q))
          .filter(set)
          .concat(d)
          .join('.');
      if (k === 'pair' || k === 'back' || k === 'home') o.r = x.split(',');
      else if (k === 'ok' || k === 'card' || k === 'news') o.r = [x];
      else if (k === 'shot') o.r = [y];
      else if (k === 'first' && y) o.r = [y];
      if ((o.r && o.r.some(q => !S.bookWho(g, q))) || once1.has(k + id)) continue;
      once1.add(k + id);
      add(k, d, id, o);
    }
    for (const [k, d] of list(g.tro))
      add('tro', d, k, {
        x: k,
        w: HOW.tro + 4 * ((D.TROPHIES.find(t => t[0] === k) || [])[4] || (k === 'lingo' ? 5 : 1))
      });
    for (const k in D.SCRAP.met) add('met', S.metOn(g, k) || g.beats[k] || 0, k, { x: k });
    for (const k in D.SCRAP.beat) add('beat', g.beats[k] || g.tw[k] || 0, k, { x: k });
    const M = g.half || {};
    for (const [k, d] of [
      ['map', M.join],
      [M.end === 'all' ? 'watch' : 'cash', M.x],
      ['sign', M.fin],
      ['sun', M.out]
    ])
      add('half', d || 0, k, { x: k });
    for (const [k, d] of list(g.land || {})) if (d > 1) add('land', d, k, { x: k });
    for (const [k, d] of list((g.proj && g.proj.done) || {})) add('proj', d, k, { x: k });
    for (const f of g.foster) add('foster', f.day, f.id, { x: f.n });
    for (const [k, [d, who]] of list((g.me && g.me.own) || {})) if (D.PEOPLE[who]) add('wear', d, k, { x: k, y: who });
    (g.stash || []).forEach((d, i) => add('stash', d, i, { x: i }));
    if (g.won) add('won', g.won, 'won');
    return deal(
      g,
      l.sort((a, c) => a.d - c.d || c.w - a.w || (a.id < c.id ? -1 : 1))
    );
  };
  /* one week of it. The things that matter least drop out first if it was a very full one */
  S.MOST = 18;
  S.bookWeek = (g, n, all = S.bookAll(g)) => {
    const l = all.filter(x => S.weekOf(x.d) === n);
    /* plenty of photos of the same rabbit in one week is one photo of them, and it's the best one */
    const seen = {},
      kept = l.filter(x => {
        if (x.k !== 'shot') return true;
        const who = typeof x.y === 'string' ? x.y : x.y.n;
        return (seen[who] = (seen[who] || 0) + 1) < 3;
      });
    if (kept.length <= S.MOST) return kept;
    const cut = [...kept].sort((a, b) => b.w - a.w).slice(0, S.MOST);
    return kept.filter(x => cut.includes(x));
  };
  /* the picture on the front of each week. The one you chose, or else the one that mattered most, but not the same sort of picture every time */
  S.bookFronts = (g, all = S.bookAll(g)) => {
    const now = S.weekOf(g.day),
      out = [null];
    for (let n = 1; n <= now; n++) {
      const l = S.bookWeek(g, n, all),
        c = (book(g).w[n] || {}).c,
        /* any picture from that week, not only the ones there's room for on the page */
        mine = c && all.find(x => x.id === c && S.weekOf(x.d) === n),
        /* the same rabbit doing the same thing, not long ago */
        again = x =>
          [1, 2, 3, 4].some(j => out[n - j] && x.r && out[n - j].k === x.k && (out[n - j].r || [])[0] === x.r[0]),
        worth = x =>
          x.w -
          (out[n - 1] && out[n - 1].k === x.k ? 24 : 0) -
          (out[n - 2] && out[n - 2].k === x.k ? 9 : 0) -
          (again(x) ? 20 : 0) +
          hash(g.seed, n, x.d) * 3;
      out.push(
        c === 'yard'
          ? { k: 'yard', id: 'yard', d: min(n * 7, g.day) }
          : mine || [...l].sort((a, b) => worth(b) - worth(a))[0] || { k: 'yard', id: 'yard', d: min(n * 7, g.day) }
      );
    }
    return out;
  };
  /* what you chose, and what you wrote */
  S.bookPick = (g, n, id) => (week(g, n).c = id);
  S.WRITE = 90;
  S.tidyWords = t =>
    [
      ...String(t || '')
        .replace(/[\p{C}<>]/gu, ' ')
        .replace(/\s+/g, ' ')
        .trimStart()
    ]
      .slice(0, S.WRITE)
      .join('');
  S.bookWrite = (g, n, t) => {
    t = S.tidyWords(t).trim();
    if (t) week(g, n).t = t;
    else if (book(g).w[n]) delete book(g).w[n].t;
  };
  S.bookWords = (g, n) => (book(g).w[n] || {}).t || '';

  /* ---------- the calendar on the office wall ---------- */
  /* last week, if its picture hasn't gone up yet. Any before that went up by themselves */
  S.calDue = g => {
    const n = S.weekOf(g.day) - 1;
    return n > (book(g).up || 0) ? n : 0;
  };
  S.calPut = g => (book(g).up = max(0, S.weekOf(g.day) - 1));
  /* what there is to choose from: the one that's on the front, the best of the others, and then the yard. Never more than six */
  S.calPicks = (g, n, all = S.bookAll(g)) => {
    const f = S.bookFronts(g, all)[n],
      yard = f.k === 'yard' ? [] : [{ k: 'yard', id: 'yard', d: n * 7 }],
      l = S.bookWeek(g, n, all)
        .filter(x => x.id !== f.id)
        .sort((a, b) => b.w - a.w)
        .slice(0, 5 - yard.length);
    return [f, ...l, ...yard];
  };

  /* ---------- the words to go under each picture: [a heading, a line] ---------- */
  const famOf = (r, fam = r.fam) =>
    D.FAMILIES[fam] ? D.FAMILIES[fam][0].replace(/^The /, 'the ') : WORDS.scrap.aGoodFamily;
  S.bookFam = famOf;
  S.bookSay = (g, e) => {
    const C = D.SCRAP,
      r = (e.r || []).map(id => S.bookWho(g, id)).filter(Boolean),
      a = r[0],
      two = r.length > 1,
      from = (a && two && C.two[a.from]) || (a && a.from) || WORDS.scrap.somewhereThatCouldNot,
      fam = a && famOf(a, e.k === 'home' && set(e.y) ? e.y : a.fam),
      days = a && (e.k === 'home' && set(e.z) ? e.z : a.days),
      put = (t, o = {}) => {
        const w = {
          a: a && a.name,
          b: two ? r[1].name : '',
          from: S.cap(from),
          fam,
          Fam: fam && S.cap(fam),
          d: set(days) ? S.days(max(1, days)) : '',
          ...o
        };
        return S.say(
          t.replace(/\{(\w+)\}/g, (x, k) => (w[k] === undefined || w[k] === '' ? x : w[k])),
          a || { name: '', sex: 'girl' }
        );
      },
      say = o => {
        const x = e.t || linesFor(e)[0];
        return Array.isArray(x) ? x.map(t => put(t, o)) : [put(x, o), ''];
      };
    switch (e.k) {
      case 'yard': {
        const n = S.weekOf(e.d),
          l = n < S.weekOf(g.day) ? C.yard : C.yardNow;
        return l[n % l.length];
      }
      case 'ok':
        return [say()[0], S.say(D.ILL[e.y].ok, a)];
      case 'shot':
        return a.id === 'ivy' || !e.t ? [a.name, ''] : ['', say()[0]];
      case 'all': {
        const x = e.x.filter(q => q[2]).length,
          y = e.x.length;
        return say({ x: D.NUM[x] || x, y: (D.NUM[y] || '' + y).toLowerCase() });
      }
      case 'sat':
        return [D.EVENTS[e.x].n, say({ m: '£' + e.y, who: e.z ? S.nm(e.z) : '' })[0]];
      case 'show':
        return [D.SHOWS[e.x].n, say({ m: '£' + Math.abs(e.y), x: e.z })[0]];
      case 'meet':
        return say({ x: e.x });
      case 'foster':
        return say({ who: e.x });
      case 'gift':
        return C.gift.map(t => put(t, { who: e.y, x: e.x }));
      case 'card':
        return [say()[0], a.name + ' ' + S.plotLetter(a)];
      case 'news':
        return [say()[0], a.nw || ''];
      case 'met':
        return C.met[e.x];
      case 'beat':
        return C.beat[e.x];
      case 'half':
        return C.half[e.x];
      case 'land':
        return [D.LAND[e.x].n, D.LANDSAY[e.x].join(' ')];
      case 'proj':
        return [D.PROJECTS.find(x => x.k === e.x).n, D.PROJDONE[e.x][0]];
      case 'built':
        return [D.SHOP[e.x].n, [].concat(C.built[e.x] || D.SHOP[e.x].d)[min(4, e.y || 1) - 1] || D.SHOP[e.x].d];
      case 'ch':
        return [D.CHAPTERS[e.x].n, (D.CHAPTERS[e.x].say || [''])[0]];
      case 'tro': {
        const [k, n, d] = D.TROPHIES.find(x => x[0] === e.x);
        return [n, C.tro[k] || d];
      }
      case 'wear':
        return [S.wearName(e.x), S.wearSay(e.x)];
      case 'hers': {
        const [p, k] = e.x.split(':'),
          u = S.herItem(p, k);
        return [u.n, u.tell || u.say];
      }
      case 'stash':
        return D.STASH[e.x];
      case 'mom':
        return ['', ((g.mom.seen || {})[e.x] || {}).t || ''];
    }
    return say();
  };

  /* one rabbit's page */
  S.bookRabbit = (g, id, all = S.bookAll(g)) => {
    const r = S.bookWho(g, id);
    if (!r) return null;
    const b = book(g),
      q = b.r[id] || { d: r.day },
      here = g.rab.some(x => x.id === id) || id === 'ivy',
      home = g.gone.some(x => x.id === id),
      k = here ? found(r) : q.k || { k: [], n: 0 },
      mine = all.filter(x => x.r && x.r.includes(id)),
      /* who they're with now, or who they left with */
      pal = here ? S.partner(g, r) : r.pr && g.gone.find(x => x.app === r.app && x.id !== id),
      tale = [];
    if (k.o || here)
      for (let i = 0; i < k.n; i++) {
        const t = (S.lines(here ? r : { love: 0, ...k.o }) || [])[i];
        if (t) tale.push(S.say(t, r, pal ? pal.name : WORDS.life.theOthers));
      }
    if (k.v) tale.push(S.fiveIs(r));
    return {
      r,
      id,
      d: q.d,
      here,
      how: home ? 'home' : here ? '' : q.s ? 'bye' : q.o ? 'own' : q.m ? 'moved' : q.b ? 'kits' : 'off',
      out: home ? r.day : q.x || 0,
      know: FACT.map((f, i) => (k.k[i] !== '' && k.k[i] !== undefined ? S.say(S.fact({ [f]: k.k[i] }, f), r) : ''))
        .concat(k.j && D.JOYS[k.j] ? 'Loves ' + S.say(D.JOYS[k.j].is, r) : '')
        .filter(Boolean),
      tale,
      pal: pal
        ? { id: pal.id, name: pal.name, d: (mine.find(x => x.k === 'pair' && x.r.includes(pal.id)) || {}).d || 0 }
        : null,
      shots: mine.filter(x => x.k === 'shot'),
      ok: mine.filter(x => x.k === 'ok'),
      back: mine.filter(x => x.k === 'back'),
      story: home ? S.plotKept(r) : null,
      bye: home ? r.name + ' ' + S.say(D.TRAITS[r.trait].bye, r) : '',
      card: home && mine.some(x => x.k === 'card') ? r.name + ' ' + S.plotLetter(r) : '',
      news: home && r.nw ? r.nw : ''
    };
  };
  /* everybody's page, in the order they came */
  S.bookRabbits = g =>
    Object.keys(book(g).r)
      .filter(id => S.bookWho(g, id))
      .sort((a, b) => book(g).r[a].d - book(g).r[b].d || a.slice(1) - b.slice(1));
  /* ---------- somebody to look at it with, of an evening ---------- */
  /* whoever's doing the evening round, or somebody who was in this afternoon and has stayed on. '' if there's nobody, or you've already had the book out together today */
  S.bookWith = g => {
    if (g.min < 1020 || g.min >= S.HOURS.pm[1] || book(g).eve === g.day) return '';
    const l = g.help.filter(
        h =>
          D.LOOKING[h.k] &&
          h.duty !== 'off' &&
          h.home !== g.day &&
          S.HOURS[h.duty][1] >= 960 &&
          (h.duty !== 'stall' || g.own.shop)
      ),
      h = l.find(x => x.duty === 'pm') || l[g.day % max(1, l.length)];
    return h ? h.k : '';
  };
  /* the biggest thing in the yard now that wasn't there that week, by name */
  S.yardSince = (g, n) => {
    const v = S.yardWeek(g, n);
    if (!v) return '';
    const was = flat(v),
      is = flat(S.yardNow(g)),
      k = Object.keys(D.SCRAP.since).find(k => is[k] && !was[k]);
    return k ? D.SCRAP.since[k] : '';
  };
  /* what somebody's said about each sort of page: how many times, and when last. They work through their own list,
     and nothing comes round again for a week or more, so with fewer to choose from it's left alone for longer */
  const spoke = (g, k) => {
      const b = book(g);
      b.said = b.said || {};
      return (b.said[k] = b.said[k] || {});
    },
    rested = (g, k, t) => {
      const s = spoke(g, k)[t];
      return !s || s[1] === g.day || g.day - s[1] >= 21 / D.LOOKING[k][t].length;
    };
  S.bookLine = (g, k, t, r, x = '') => {
    const l = D.LOOKING[k][t],
      s = spoke(g, k),
      n = s[t] ? s[t][0] : 0;
    s[t] = [n + 1, g.day];
    return S.say(l[n % l.length].replace('{x}', x), r);
  };
  /* what they say about the page you've turned to, or ''. Six things in an evening at most, and never two pages running unless it's something they couldn't not say.
     eve is tonight: { k: who, n: how often each sort, all: how many, gap: pages since the last one, seen: pages they've had their say on } */
  S.bookTalk = (g, eve, at, all = S.bookAll(g)) => {
    const k = eve.k,
      L = D.LOOKING[k],
      key = at.k + (at.n || ''),
      met = S.metOn(g, k) || 1,
      /* Femi had been walking past for weeks, and found the first one */
      from = k === 'femi' ? 1 : met,
      l = [],
      add = (t, r, { now, most = 1, x } = {}) =>
        L[t] && (eve.n[t] || 0) < most && (now || eve.gap > 0) && rested(g, k, t) && l.push([t, r, x]),
      /* a rabbit who means more to them than most */
      dear = r =>
        k === 'sam' && /\bSam\b/.test(r.from || '')
          ? 'theirs'
          : k === 'femi' && r.name === 'Nutmeg' && /car park/.test(r.from || '')
            ? 'found'
            : '';
    if (eve.all >= 6 || eve.seen[key]) return '';
    if (at.k === 'week') {
      const w = all.filter(x => S.weekOf(x.d) === at.n && x.r).map(x => [x, S.bookWho(g, x.r[0])]),
        b = w.find(([x, r]) => r && x.k === 'back' && x.d >= from),
        homes = w.filter(([x, r]) => r && x.k === 'home' && !eve.seen['of' + r.id]),
        d = homes.find(([, r]) => dear(r)),
        h = homes.find(([x]) => x.d >= from);
      if (S.weekOf(met) === at.n) add('mine', null, { now: 1 });
      if (d) add(dear(d[1]), d[1], { now: 1 });
      if (S.bookWords(g, at.n)) add('own', null, { now: 1 });
      if (b) add('back', b[1], { now: 1 });
      if (h) add('home', h[1], { most: 2 });
      if (at.n < S.weekOf(from)) add('before');
      else add('week', null, { most: 2 });
    } else if (at.k === 'rab' && at.n !== 'ivy') {
      const q = S.bookRabbit(g, at.n, all);
      if (q && !eve.seen['of' + at.n]) {
        if (dear(q.r)) add(dear(q.r), q.r, { now: 1 });
        else if (!q.here) add(q.out >= from ? 'rab' : 'never', q.r, { most: q.out >= from ? 2 : 1 });
        else if (g.day - q.d >= 6) add('here', q.r);
      }
    } else if (at.k === 'gifts')
      add(all.some(x => (x.k === 'gift' || x.k === 'wear') && x.y === k) ? 'gift' : 'gifts', null, { now: 1 });
    else if (at.k === 'seen') add('seen');
    else if (at.k === 'first' && g.me && g.me.first) add('first', null, { now: 1 });
    else if (at.k === 'yard') {
      const x = S.yardSince(g, at.n);
      if (x) add('yard', null, { now: 1, x });
    }
    if (!l.length) {
      eve.gap++;
      return '';
    }
    const [t, r, x] = l[0];
    eve.n[t] = (eve.n[t] || 0) + 1;
    eve.all++;
    eve.gap = 0;
    eve.seen[key] = 1;
    if (r) eve.seen['of' + r.id] = 1;
    return S.bookLine(g, k, t, r, x);
  };
  /* you shut the book. It did you both good, and this is what they say on their way out */
  S.bookLooked = (g, eve) => {
    const h = S.helper(g, eve.k);
    book(g).eve = g.day;
    if (h) h.mood = min(100, h.mood + 4);
    S.k.you(g, 4);
    return S.bookLine(g, eve.k, 'bye');
  };
  /* every present, newest first */
  S.bookGifts = (g, all = S.bookAll(g)) =>
    all.filter(x => x.k === 'wear' || x.k === 'hers' || x.k === 'gift').reverse();
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
