/* The Lucky Lop: half a map, in a biscuit tin under the old shed floor, and what it leads to in Willie's vegetables. The words are in www/words/half.js.
   Nobody has to find it, nothing's lost by leaving it, and it waits as long as you like.
   g.half:
     v      which story it is. 2 is the one with Willie in it, since 0.20.2
     tin    the day you opened the tin. how: who you asked (0 Thump, 1 the gate, 2 Keith himself, if you knew him)
     join   the day Keith brought the other half, and got the old gate open
     been   the first day you went through it
     book   what he told you about his book: 0 you never asked, 1 you went along with it, 2 he owned up
     dug    the squares of Willie's patch you've dug up. n: how many of the three stones that's turned up. day: when you last dug
     end    what you said to Willie: half (you shared) or all (you didn't). x: the day the last stone came up
     fin    the day Keith came to hear about it. hang: where the sign went, shed or gate
     sow    the day the seeds went in. out: the first day they were in flower
     Keith's visits. on: the day he's coming, at and off: from when till when. his: the last day he came. told: the day you were told he's here
     wk, wd what he's waiting to come about, and since when
     owes   Willie's got something to write under the first picture you post, because you haven't got a page yet
     wall   the day he wrote it on your page instead, because you'd got one with no pictures on it
     marg   1 when Kay's written */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { you, trust, has } = S.k,
    { min, max, abs, floor } = Math;
  const fresh = () => ({
    v: 2,
    tin: 0,
    how: 0,
    join: 0,
    been: 0,
    book: 0,
    dug: [],
    n: 0,
    day: 0,
    end: '',
    x: 0,
    fin: 0,
    hang: '',
    sow: 0,
    out: 0,
    on: 0,
    at: 0,
    off: 0,
    his: 0,
    told: 0,
    wk: '',
    wd: 0,
    owes: 0,
    wall: 0,
    marg: 0
  });
  S.half = g => g.half || (g.half = fresh());
  const check = S.check;
  S.check = g => {
    g = check(g);
    const m = g.half || {};
    /* 0.20.1 had a different story, with the stones in your own yard. You keep the tin, and any sunflowers, and Keith comes again with his half */
    g.half =
      m.tin && !m.v
        ? { ...fresh(), tin: m.tin, how: m.how || 0, sow: m.sow || 0, out: m.out || 0, wd: g.day }
        : { ...fresh(), ...m, v: 2 };
    /* before 0.33.0 you were told he'd written something when there was nowhere to read it */
    if (g.half.owes) crop(g, g.half);
    return g;
  };

  /* the sunflowers go by the muck heap, in a corner that nothing's ever built on */
  D.HALFBED = [862, 486];
  const on = g => g.opening >= 9 && g.day > 1,
    met = g => !!g.beats.keith,
    /* the shed's been fitted out, so there's a new floor over the old one */
    laid = g => has(g, 'fitout') > 0;
  /* there's a hatch in the old floor, under the desk. A new floor can't go down till that's been moved, so building it finds the tin first */
  S.halfFirst = (g, k) => k === 'fitout' && g.opening >= 9 && !laid(g) && !S.half(g).tin;
  /* a shed that had its new floor before that was the rule. The builders found the tin, and it's been on the shelf with its lid on ever since */
  S.halfFound = g => on(g) && laid(g) && !S.half(g).tin;
  /* once anybody's found it, it's on the end of the trophy shelf */
  S.halfShelf = g => g.opening >= 9 && (S.half(g).tin > 0 || laid(g));
  S.halfTin = (g, how) => {
    const m = S.half(g);
    m.tin = g.day;
    m.how = met(g) ? 2 : how ? 1 : 0;
    you(g, 4);
    S.tick(g, 10);
  };

  /* ---------- Keith ---------- */
  /* what he'd come for next: half (he's got the other half), tell (what did you find?), or sow (the seeds, once it's warm enough) */
  const warm = g => S.season(g.day) === 0 || (S.season(g.day) === 1 && S.sd(g.day) < 4),
    /* everybody's got a day of their own in the first fortnight (fortnight.js), and he's one of them. The second Sunday's the first with nobody down for it */
    SUNDAY = 8;
  S.halfWarm = warm;
  S.halfWants = g => {
    const m = S.half(g);
    if (!on(g) || !m.tin) return '';
    if (!m.join) return g.day > m.tin && (g.day >= SUNDAY || !S.newOrder(g)) ? 'half' : '';
    if (!m.x) return '';
    if (!m.fin) return g.day > m.x + 1 ? 'tell' : '';
    return !m.sow && m.fin < g.day && warm(g) ? 'sow' : '';
  };
  const wet = g => ['rain', 'snow'].includes(S.weather(g).k),
    theirs = (g, id) => (S.beatOf(id) || {}).who === 'keith',
    /* what brings somebody to your gate at a time that's been settled. [before, after] is how long he leaves either side of them, in minutes */
    CALLERS = ['bring', 'goodbye', 'return', 'beat', 'visit', 'sale', 'postie', 'nurse'],
    EITHER = [45, 75],
    /* and what can just as well happen a bit later on */
    LATER = ['ring', 'knock'],
    of = (g, l) => (g.q || []).filter(e => e.t >= g.min - 5 && l.includes(e.k)),
    /* somebody wants you this very minute */
    now = g => !!S.atGate(g) || (!!g.call && !S.chatty(g.call)) || ((g.lastAt || 0) > g.min - 30 && g.lastAt <= g.min);
  /* which day he comes, and when. It's never in the rain, or on the day of an event, the vet or something else of his own. It's not on a day with a family
     coming, a sale, Denise's van or a lot of people either, unless he's been waiting a while. Then he takes the longest quiet stretch there is,
     and whoever would have rung up or wandered past in the middle of it leaves it till he's gone. After a fortnight any dry day will do,
     so he always gets here in the end */
  const FROM = 570,
    TILL = 1070,
    LONG = 150,
    STAYS = 240;
  const makeRoom = (g, from, till) => {
    let t = till + 20;
    for (const e of of(g, LATER).sort((a, b) => a.t - b.t)) {
      if (e.t < from - EITHER[0] || e.t > t) continue;
      if (t > TILL) return;
      e.t = t;
      t += 35;
    }
    const a = S.about(g);
    if (!a.who.length || a.till <= from || a.at >= till) return;
    const long = a.till - a.at;
    if (till + 15 + long <= TILL + 60) {
      a.at = till + 15;
      a.till = a.at + long;
    } else a.who = [];
  };
  const choose = (g, m) => {
    const w = g.day - m.wd,
      sp = (g.sp && g.sp.now && g.sp.now.k) || '',
      there = of(g, CALLERS);
    if (
      wet(g) ||
      (g.plan && g.plan.day === g.day) ||
      S.bigDay(g) ||
      ['walk', 'photo'].includes(sp) ||
      g.visit === g.day ||
      (g.wait && theirs(g, g.wait)) ||
      there.some(e => e.k === 'beat' && theirs(g, e.id)) ||
      (g.sale && (S.thing(g) || {}).who === 'keith')
    )
      return;
    const full =
      g.apps.some(x => x.st === 'booked' && x.when <= g.day) ||
      there.some(e => e.k === 'sale') ||
      S.vanDay(g) ||
      there.length + of(g, LATER).length > 3;
    if (full && w < 5) return;
    const l = there.map(e => [e.t - EITHER[0], e.t + EITHER[1]]);
    if (g.mail && g.mail.st === 'here') l.push([g.min, g.mail.off + 30]);
    let best = null;
    for (let t = max(FROM, g.min); t <= TILL - LONG; t += 5) {
      if (l.some(([a, b]) => t > a && t < b)) continue;
      const next = min(TILL, ...l.filter(([a]) => a >= t).map(([a]) => a));
      if (next - t >= LONG && (!best || next - t > best[1] - best[0])) best = [t, next];
    }
    if (!best && w > 13) best = [max(FROM, g.min), TILL];
    if (!best) return;
    m.on = g.day;
    m.at = best[0];
    m.off = min(best[1], best[0] + STAYS);
    makeRoom(g, m.at, m.off);
  };
  /* and whether he's here for it now. If you miss him, he comes again on another day */
  /* he's here to work, or passing by, or about the map, so he can't be sitting in the yard as well */
  S.keithBusy = g => {
    const h = S.helper(g, 'keith');
    return !!((h && h.duty !== 'off' && h.home !== g.day) || S.about(g).who.includes('keith') || S.halfKeith(g));
  };
  S.halfKeith = g => {
    const k = S.halfWants(g),
      m = S.half(g);
    if (!k) return '';
    if (m.wk !== k) {
      m.wk = k;
      m.wd = g.day;
    }
    if (g.min < 555) return '';
    if (m.looked !== g.day) {
      m.looked = g.day;
      choose(g, m);
    }
    if (m.on !== g.day || g.min < m.at || g.min >= m.off) return '';
    /* somebody's turned up since. He hangs back till they've gone */
    if (m.his !== g.day && now(g)) {
      m.at = g.min + 30;
      return '';
    }
    return k;
  };
  /* he's done his bit for the day, so he isn't on his way past as well, or working in the garden */
  S.halfBusy = (g, k) => k === 'keith' && !!g.half && (g.half.his === g.day || !!S.halfKeith(g));
  const passing = S.passing;
  S.passing = g => passing(g).filter(k => !S.halfBusy(g, k));
  /* the first time you meet him's usually about the muck heap. If it wasn't, he doesn't need to say who he is */
  const openers = S.openers;
  S.openers = (g, b, r) => {
    const l = openers(g, b, r);
    return b.id === 'keith' && g.half && g.half.join
      ? l.map(x =>
          typeof x === 'string' ? x.replace("Don't mind me. I'm Keith.", "Don't mind me, it's only Keith.") : x
        )
      : l;
  };
  /* once he's off, nobody else turns up for a few minutes */
  const done = g => {
    const m = S.half(g);
    m.his = g.day;
    g.lastAt = g.min;
    return m;
  };
  S.halfJoin = g => {
    done(g).join = g.day;
    you(g, 6);
    S.tick(g, 15);
  };
  /* what he said about his book. If he's owned up, he'll want to know it's gone no further: that's the next thing he says to you, whenever that is */
  S.halfBook = (g, v) => {
    S.half(g).book = v;
    if (v === 2) S.mind(g, 'keith', ['book', 1]);
  };
  S.halfSecret = g => {
    const l = (g.mind.keith || []).find(x => x.k === 'book');
    if (!l || l.used) return 0;
    l.used = g.day;
    return 1;
  };
  S.halfHang = (g, at) => {
    const m = done(g);
    m.hang = at === 'gate' ? 'gate' : 'shed';
    m.fin = g.day;
    /* a sign like that gets talked about */
    g.S += 2;
    trust(g, 0.05);
    S.mind(g, 'keith', ['sign', 6]);
  };
  S.halfSow = g => {
    done(g).sow = g.day;
    you(g, 4);
    S.tick(g, 15);
  };

  /* ---------- Willie's patch ----------
     Seven squares across and four down. There's a stone in each third of it, so the map's a help, and two of the other squares are jokes */
  const COLS = (S.PATCHW = 7),
    ROWS = (S.PATCHH = 4),
    at = i => [i % COLS, floor(i / COLS)];
  S.halfPlan = g => {
    const h = n => S.hash(g.seed, n, 8800),
      cols = [floor(h(1) * 2), 3, 5 + floor(h(2) * 2)],
      stones = cols.map((c, i) => floor(h(3 + i) * ROWS) * COLS + c),
      rest = Array.from({ length: COLS * ROWS }, (_, i) => i).filter(i => !stones.includes(i)),
      a = rest.splice(floor(h(7) * rest.length), 1)[0];
    return { stones, jokes: [a, rest[floor(h(8) * rest.length)]] };
  };
  /* what's in a square, and how close it is to a stone you haven't found: 3 is right next to one, 2 and 1 are further off, 0 is nowhere near */
  S.halfSquare = (g, i) => {
    const m = S.half(g),
      p = S.halfPlan(g),
      [x, y] = at(i),
      left = p.stones.filter(q => q !== i && !m.dug.includes(q)),
      d = min(9, ...left.map(q => max(abs(at(q)[0] - x), abs(at(q)[1] - y))));
    return {
      k: p.stones.includes(i) ? 'stone' : p.jokes.indexOf(i) === 0 ? 'a' : p.jokes.indexOf(i) === 1 ? 'b' : '',
      near: max(0, 4 - d)
    };
  };
  S.halfOpen = g => on(g) && !!S.half(g).join;
  /* why you can't dig now, or nothing if you can */
  S.halfWhy = g => (!S.halfOpen(g) ? 'shut' : S.half(g).x ? 'done' : g.min >= 1140 ? 'late' : wet(g) ? 'wet' : '');
  /* digging up a square: what it was, and how near it is to another. 'willie' if this is the last one, and he hasn't had his say */
  S.halfDig = (g, i) => {
    const m = S.half(g);
    if (S.halfWhy(g) || m.dug.includes(i) || i < 0 || i >= COLS * ROWS) return null;
    const q = S.halfSquare(g, i);
    if (q.k === 'stone' && m.n === 2) {
      if (!m.end) return { k: 'willie', near: 0 };
      q.k = m.end === 'half' ? 'cash' : 'watch';
    }
    m.dug.push(i);
    m.day = g.day;
    if (q.k === 'stone') q.k = String(m.n + 1);
    if (/^(1|2|cash|watch)$/.test(q.k)) {
      m.n++;
      you(g, 5);
    }
    if (m.n === 3) finish(g, m);
    S.tick(g, 3);
    return q;
  };
  /* what you said to Willie */
  S.halfSay = (g, share) => {
    const m = S.half(g);
    m.end = share ? 'half' : 'all';
    if (!share) crop(g, m);
  };
  /* he puts it under the newest picture you've posted. If you haven't posted one, he writes it on your page. If you haven't got a page, he waits until you do.
     S.halfWrote says which: 'under', 'page', or nothing if there's nothing to go and read yet */
  const crop = (g, m) => {
    const f = (g.feed || [])[0];
    m.owes = 0;
    if (f) f.w = g.day;
    else if (S.pageOpen(g)) m.wall = g.day;
    else m.owes = 1;
  };
  S.halfWrote = g => ((g.feed || []).some(f => f.w) ? 'under' : S.halfWall(g) ? 'page' : '');
  /* it's still up on your page until there's enough on there to push it off the bottom */
  S.halfWall = g => ((g.feed || []).length < 6 && S.half(g).wall) || 0;
  const post = S.post;
  S.post = (g, ...a) => {
    const o = post(g, ...a),
      m = S.half(g);
    if (m.owes) crop(g, m);
    return o;
  };
  const under = S.under;
  S.under = (g, f) => {
    const u = under(g, f);
    if (f.w) u.l.unshift(['willie', D.HALF.thump]);
    return u;
  };
  S.TREASURE = 100;
  const finish = (g, m) => {
    m.x = g.day;
    if (m.end === 'half') return S.pay(g, root.WORDS.half.ledger, S.TREASURE / 2);
    S.give(g, 'watch:gold', 'dug');
    S.trophy(g, 'rude');
  };
  /* how each square looks: 2 full grown, 1 coming up again, 0 a hole. He starts putting it right the day after next */
  S.halfCrop = (g, i) => {
    const m = S.half(g),
      n = m.x ? g.day - m.x : 0;
    return !m.dug.includes(i) || n > 9 ? 2 : n > 2 ? 1 : 0;
  };
  /* he thinks it's moles, until he sees you */
  S.halfMoles = g => {
    const m = S.half(g);
    return m.dug.length > 0 && !m.end && m.day < g.day;
  };
  /* he's out there most dry days, once he's got somebody to keep an eye on */
  S.halfWillie = g => {
    const m = S.half(g);
    return !!m.x && g.day > m.x && !wet(g) && g.min < 1110;
  };

  /* ---------- the sunflowers ----------
     0 nothing to see, 1 just up, 2 knee high, 3 taller than you, 4 in flower, 5 heads down, 6 stalks. They seed themselves, so they're back every year */
  const upTo = (n, l) => l.filter(x => n >= x).length;
  S.halfFlowers = (g, d = g.day) => {
    const m = S.half(g);
    if (!m.sow) return -1;
    const se = S.season(d),
      n = S.sd(d),
      age = d - m.sow;
    if (se > 1) return se === 2 ? 5 : 6;
    /* the first year it goes by when they were put in, and after that by the time of year. They wait for summer to open */
    return min(se ? 4 : 3, age < 28 ? upTo(age, [2, 4, 7, 9]) : se ? upTo(n, [0, 0, 0, 3]) : upTo(n, [3, 7, 12]));
  };
  const start = S.startDay;
  S.startDay = g => {
    const o = start(g),
      m = g.half;
    if (m && m.sow && !m.out && S.halfFlowers(g) === 4) {
      m.out = g.day;
      g.out.push({ k: 'sunout' });
    }
    return o;
  };

  /* ---------- on the list in the corner ---------- */
  const todo = S.todo;
  S.todo = g => {
    const l = todo(g),
      k = S.halfKeith(g),
      WORDS = root.WORDS,
      /* Keith goes above anything that can wait as long as he can, and the treasure goes below it */
      add = (t, u, low) => {
        const i = l.findIndex(x => (low ? x.u < u : x.u <= u));
        l.splice(i < 0 ? l.length : i, 0, { t, w: 'half', u });
      };
    if (k) add(k === 'half' && !met(g) ? WORDS.half.talkToTheMan : WORDS.half.talkToKeith, 1);
    else if (!S.halfWhy(g)) add(WORDS.half.followTheMap, 1, 1);
    return l;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
