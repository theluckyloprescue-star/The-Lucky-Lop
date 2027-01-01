/* The Lucky Lop: how people talk. Which line somebody says next, what they remember about you, the tone you answer in,
   and what you end up known for. The words themselves are in www/words/. */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { note } = S.k,
    { hash, rnd } = S;

  /* ---------- answers ----------
     An answer is either a short list, [what you say, small print, what it does, how it ends], or it has names:
       you    what you say
       tone   kind, funny, blunt, nosy or no. It is shown under the answer unless there is small print
       small  small print, when something needs saying first, such as how long it takes. It can be a function as well
       them   what they say back. [0, '...'] is the storyteller. It can be a function, when it depends on something
       fx     what it does
       ask    1 for a question. They answer it, and you still have to choose
       when   a test: the answer is only there when it is true
     Both end up as the same list, so everything else only has to know about one.
     What an answer does is a list of effects, S.fx in life.js, or the name of something bigger, S.beatDone in sim.js */
  const does = f => (typeof f === 'string' ? { does: f } : f);
  const plain = o =>
    Array.isArray(o)
      ? [o[0], o[1], does(o[2]), o[3]]
      : Object.assign([o.you, o.small || D.TONE[o.tone], { ...does(o.fx), tone: o.tone }, ''], {
          them: o.them,
          ask: o.ask,
          when: o.when
        });
  for (const b of [...D.BEATS, ...D.TWISTS, ...D.RINGS, D.VETHI]) b.opts = b.opts.map(plain);
  /* what they say, and what they say back, can depend on the day or on the rabbit it is about */
  const some = (l, g, r) => (typeof l === 'function' ? l(g, S, r) : l) || null;
  S.them = (g, o, r) => some(o.them, g, r);
  S.opens = (g, b, r) => some(b.say, g, r) || [];
  /* what they go on to say, whatever you said, and then one last line from the storyteller */
  S.lastWords = (g, b, r) => some(b.last, g, r) || [];
  S.ending = (g, b, i) => (Array.isArray(b.end) ? b.end[i] : typeof b.end === 'function' ? b.end(g, S) : b.end) || '';
  S.whom = g => (g.twr ? S.anybody(g, g.twr) : null);
  const optNo = S.optNo;
  S.optNo = (g, b, i, deep) => {
    const o = b.opts[i];
    if (o.when && !o.when(g, S, S.whom(g))) return WORDS.talk.notNow;
    if (o[2] && o[2].guest && S.newNo(g)) return S.newNo(g);
    if (o[2] && o[2].board && !S.freePens(g).length) return WORDS.life.thereIsNowhereTo;
    return optNo(g, b, i, deep);
  };

  /* ---------- your tone, and what you get known for ----------
     The last two dozen answers are kept, with the tones you could have taken: [the one you took, all of them].
     What counts is how often you say a thing when you have the choice, so a joker is a joker even if jokes are rare.
     Questions do not count: everybody asks questions */
  const NAMES = { kind: 'soft', blunt: 'straight', funny: 'funny', no: 'strict' };
  S.tone = (g, t, could = [t]) => {
    const l = could.filter(k => NAMES[k]);
    if (!l.length) return;
    g.tones.push([NAMES[t] ? t : '', l]);
    if (g.tones.length > 24) g.tones.shift();
  };
  S.manner = g => {
    const [a, b] = Object.keys(NAMES)
      .map(k => {
        const could = g.tones.filter(x => x[1].includes(k)),
          did = could.filter(x => x[0] === k).length;
        /* one lucky answer is not a habit */
        return { k, did, often: did / (could.length + 1) };
      })
      .sort((a, b) => b.often - a.often);
    return a.did >= 3 && a.often - b.often > 0.12 ? NAMES[a.k] : '';
  };
  /* people make their minds up on a Sunday, once they have known you for a fortnight */
  S.nameDay = g => {
    if (g.day < 15 || S.wd(g.day) !== 0 || !g.beats.brenda) return;
    const k = S.manner(g);
    if (!k || k === g.known) return;
    g.known = k;
    if (!g.tw['named_' + k]) g.force.push({ id: 'named_' + k, day: g.day, r: null });
  };

  /* ---------- memories ----------
     Each person holds on to a handful of things you have said or done, and brings each of them up once.
     from: the first day they might. used: the day they did */
  const MOST = 6,
    WAIT = 2,
    REST = 3;
  S.mind = (g, who, what) => {
    const [k, wait] = [].concat(what, WAIT),
      l = (g.mind[who] = (g.mind[who] || []).filter(m => m.k !== k));
    l.push({ k, from: g.day + wait });
    if (l.length > MOST)
      l.splice(
        Math.max(
          0,
          l.findIndex(m => m.used)
        ),
        1
      );
  };
  S.recall = (g, who) => {
    const l = g.mind[who] || [],
      w = D.MIND[who] || {};
    if (l.some(m => m.used && g.day - m.used < REST)) return '';
    const m = l.find(m => !m.used && w[m.k] && g.day >= m.from);
    if (!m) return '';
    m.used = g.day;
    return w[m.k];
  };
  /* what somebody says before they get to the point. Somebody you know brings up a thing they remember. A stranger says
     what they have heard about you, in the scenes marked meet: 1 */
  S.hello = (g, b) => {
    if (b.hush) return '';
    if (D.MIND[b.who]) return S.recall(g, b.who);
    if (!b.meet || !g.known) return '';
    const l = D.KNOWN[g.known].hello,
      h = (g.heard.hello = g.heard.hello || {}),
      i = l.findIndex(t => !h[S.mark(t)]);
    if (i < 0 || g.day - (h.day || 0) < 6) return '';
    h[S.mark(l[i])] = 1;
    h.day = g.day;
    return l[i];
  };

  /* ---------- everyday lines ----------
     No line comes round again until you have heard the rest. A line about today is used before a general one.
     Each line is known by its own words, so a line that has been rewritten counts as new.
     D.CHAT is what they say when they are here to work. D.PASSING is for any time, or only on their way past when it has past: 1 */
  S.mark = t => {
    let h = 5381;
    for (let i = 0; i < t.length; i++) h = (Math.imul(h, 33) ^ t.charCodeAt(i)) >>> 0;
    return (h % 1679616).toString(36);
  };
  /* what now: and if: mean, in the lists of lines */
  const is = k => g => S.weather(g).k === k;
  S.NOW = {
    rain: is('rain'),
    snow: is('snow'),
    hot: is('hot'),
    frost: is('frost'),
    dry: g => ['sun', 'cloud'].includes(S.weather(g).k),
    spring: g => S.season(g.day) === 0,
    summer: g => S.season(g.day) === 1,
    autumn: g => S.season(g.day) === 2,
    winter: g => S.season(g.day) === 3,
    growing: g => S.season(g.day) < 2,
    morning: g => g.min < 720,
    dusk: g => g.min >= 1080,
    sunday: g => S.wd(g.day) === 0,
    /* the other two, calm and frazzled, are in mug.js */
    tired: g => S.how(g) < S.MUG.fine,
    /* somebody new in the last two days, somebody poorly, somebody who has just gone home */
    fresh: g => g.rab.some(r => !S.away(r) && !r.star && g.day - r.in < 3),
    ill: g => g.rab.some(r => !S.away(r) && r.ill && r.ill.vet),
    gone: g => !!S.goneLately(g),
    full: g => !S.freePens(g).length,
    hay: g => S.daysLeft(g, 'hay') < 3 && !S.coming(g, 'hay'),
    stall: g => !!g.plan && g.plan.day === g.day + 1 && g.plan.k !== 'night',
    noshade: g => S.season(g.day) === 1 && g.pens.some(p => p.id.length === 1 && !S.isQuar(p.id) && !S.cooled(g, p)),
    pair: g => g.rab.some(r => r.pair && !S.away(r)),
    rota: g => !!g.beats.rota,
    jar: g => !!g.save,
    prices: g => g.day > 6,
    grown: g => g.ch > 2,
    marrows: g => !!g.beats.keith && S.season(g.day) > 0,
    show: g => [1, 2].includes(S.season(g.day)),
    sister: g => !!g.beats.maureen,
    cat: g => !!g.beats.pem2,
    quiz: g => ((g.tale || {}).sam || {}).i > 3,
    soft: g => g.known === 'soft',
    straight: g => g.known === 'straight',
    funny: g => g.known === 'funny',
    strict: g => g.known === 'strict'
  };
  /* some of them are about one rabbit in particular */
  S.ABOUT = {};
  const line = (g, x) => {
    const o = typeof x === 'string' ? { t: x } : x,
      t = [].concat(o.t),
      w = o.now || o.if;
    return { id: S.mark(t.join()), t, a: o.a, now: !!o.now, ok: !w || S.NOW[w](g), r: S.ABOUT[w] && S.ABOUT[w](g) };
  };
  /* past = 1 when they are only on their way past, and not here to work. bare = 1 for one line to put on a page, with
     nothing to answer and nothing that is only true in the yard */
  S.word = (g, who, past, bare) => {
    const back = S.recall(g, who);
    if (back) {
      (g.heard[who] = g.heard[who] || {}).day = g.day;
      return { t: [back] };
    }
    const here = g.rab.filter(r => !S.away(r) && !r.kits),
      h = (g.heard[who] = g.heard[who] || {}),
      n = (g.heard.n = (g.heard.n || 0) + 1),
      r = here.length ? here[(hash(g.seed, g.day, n) * here.length) | 0] : null,
      all = [...(past ? [] : D.CHAT[who] || []), ...(D.PASSING[who] || []).filter(x => past || !x.past)]
        .map(x => line(g, x))
        .filter(x => x.ok && !(bare && x.a) && (r || !x.t.some(t => /\{[nsShpP]\}/.test(t)))),
      times = x => h[x.id] || 0,
      gen = all.filter(x => !x.now),
      low = Math.min(...gen.map(times)),
      now = all.filter(x => x.now && times(x) <= low);
    h.day = g.day;
    /* something about today comes first, then the next bit of their story, then anything else */
    const tale = !now.length && !bare && S.tale(g, who);
    if (tale) return tale;
    const dealt = x => hash(g.seed, n, parseInt(x.id, 36)),
      x = (now.length ? now : gen.filter(x => times(x) === low)).sort(
        (a, b) => times(a) - times(b) || (a.id === h.last) - (b.id === h.last) || dealt(a) - dealt(b)
      )[0],
      gone = S.goneLately(g),
      ill = here.find(r => r.ill && r.ill.vet),
      names = t =>
        S.say(
          t.replace('{gone}', gone ? gone.name : '').replace('{ill}', ill ? ill.name : ''),
          x.r || r || { name: '' }
        );
    h[x.id] = low + 1;
    h.last = x.id;
    return { t: x.t.map(names), a: x.a };
  };

  /* ---------- things that come of what you did ----------
     when: a number of days, or the name of a weekday, which means the next one that is at least two days off */
  S.dueOn = (g, when) => {
    if (typeof when === 'number') return g.day + when;
    let d = g.day + 2;
    while (D.WEEK[S.wd(d)] !== when) d++;
    return d;
  };

  /* ---------- a rabbit somebody has brought with them. It is the same rabbit every time you see them ---------- */
  S.guest = (g, k) => (k ? g.guests[k] || (g.guests[k] = S.make(g, { ...D.GUESTS[k], ill: null })) : null);
  S.guestIn = (g, k, how) => {
    const r = S.guest(g, k);
    delete g.guests[k];
    Object.assign(r, { day: g.day, in: g.day, from: how.from, hearts: how.hearts, well: how.well, handed: 1 });
    if (g.ch > 1) S.sicken(g, r, 'fear');
    return S.newcomer(g, [r]);
  };

  /* what an answer does, on top of the money, the time and the rest of it in life.js */
  const fx = S.fx;
  S.fx = (g, f, r, b) => {
    const could = b
      ? b.opts.filter((o, i) => !o.ask && o[2] && o[2].tone && !S.optNo(g, b, i)).map(o => o[2].tone)
      : [];
    fx(g, f, r, b);
    S.tone(g, f.tone, could);
    for (const who in f.mind || {}) S.mind(g, who, f.mind[who]);
    if (f.guest) S.guestIn(g, b.guest, f.guest);
    if (f.gone) delete g.guests[b.guest];
    if (f.fans) g.fans = g.day;
    if (f.board) S.board(g, b.guest, f.board);
    if (f.late && g.tw.holiday_late) S.pay(g, WORDS.life.oneOffGifts, f.late);
    if (f.adopts && r) S.takes(g, r, f.adopts);
    if (f.goes && r) S.leaves(g, r);
  };
  /* ---------- a rabbit who is only staying. He has a family already, so nobody else can have him ---------- */
  S.board = (g, k, days) => {
    const r = S.guest(g, k);
    delete g.guests[k];
    Object.assign(r, { day: g.day, in: g.day, hearts: 2.4, well: 84, jabs: 1, neut: 1, handed: 1 });
    S.arrive(g, [r]);
    r.away = 'stay';
    r.back = g.day + days;
    g.force.push({ id: rnd(g) < 0.4 ? 'holiday_late' : 'holiday_back', day: r.back, r: r.id });
  };
  /* somebody's own rabbit goes back to them. It is not an adoption, so it does not count as one */
  S.leaves = (g, r) => {
    const p = S.pen(g, r.pen);
    if (p) p.j = {};
    g.rab = g.rab.filter(x => x !== r);
    if (g.play) for (const s of ['L', 'R']) g.play[s] = (g.play[s] || []).filter(id => S.rabbit(g, id));
  };
  /* somebody you have met takes one home. The rest happens the usual way, at the gate, in two days */
  S.takes = (g, r, who) => {
    /* somebody else has been promised them already */
    if (r.away) return;
    const fam = D.FAMILIES.findIndex(f => f[5] === who),
      home = D.HOMES.findIndex(h => h[1].includes(D.TRAITS[r.trait].fit)),
      a = {
        id: 'a' + g.uid++,
        fam,
        f: D.FAMILIES[fam][6],
        pair: 0,
        rows: {},
        home: Math.max(0, home),
        st: 'new',
        day: g.day,
        until: g.day + 5,
        tries: 0,
        care: r.ever || r.old ? 1 : 0,
        want: r.id
      };
    g.apps.push(a);
    S.appYes(g, a, r.id);
    a.when = Math.max(g.day + 2, g.pause || 0);
  };

  /* the two people who heard about the card tricks. They come to whatever you are doing on Saturday, or to the gate */
  S.fansDay = g => {
    if (!g.fans || S.wd(g.day) !== 6 || g.day - g.fans < 2) return;
    if ((g.plan && g.plan.day === g.day) || S.bigDay(g)) return;
    g.fans = 0;
    g.force.push({ id: 'carrier_fans', day: g.day, r: null });
  };
  S.FANS = 8;
  const done = S.eventDone;
  S.eventDone = (g, q, by) => {
    const o = done(g, q, by);
    if (!g.fans || g.day - g.fans < 1) return o;
    g.fans = 0;
    S.pay(g, D.EVENTS[g.lastEvent.k].n, S.FANS);
    g.raised += S.FANS;
    g.S += 2;
    if (by) note(g, WORDS.talk.fansCame(S.nm(by), S.FANS));
    return { ...o, fans: S.FANS };
  };

  /* how you are with Hutch Dave, online */
  const dave = S.daveSay;
  S.daveSay = (g, v) => {
    const i = g.daveQ,
      n = dave(g, v);
    S.tone(g, v === 2 ? 'kind' : v === 1 ? 'blunt' : '', ['kind', 'blunt']);
    if (v === 1 && i === 2) S.mind(g, 'dave', 'book');
    if (n === 3) S.mind(g, 'dave', 'online');
    return n;
  };
  /* a kind word on the phone */
  S.kindCall = (g, c) => {
    g.good = Math.min(6, g.good + 0.3);
    S.tone(g, 'kind');
    if (c.star === 'sam') S.mind(g, 'sam', 'ring');
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
