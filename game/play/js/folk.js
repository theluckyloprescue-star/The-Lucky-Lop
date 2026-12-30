/* The Lucky Lop: the people you get to know. Who drops by on their way past, the small stories they tell a bit at a time,
   and what they say to each other. The words are in www/words/people/ and www/words/together.js */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { hash } = S,
    { min, max, floor } = Math,
    dice = (g, n) => hash(g.seed, g.day, 900 + n),
    wet = g => ['rain', 'snow'].includes(S.weather(g).k);

  S.FOLK = ['brenda', 'keith', 'maureen', 'pemberton', 'dave', 'sam', 'farmer', 'vet', 'femi', 'tess', 'ash'];
  /* the day you met somebody, or 0. Most people's first scene is called after them */
  const FIRST = { vet: 'vet1', pemberton: 'pem1', dave: 'dave2', sam: 'sam2' };
  S.metOn = (g, k) => (k === 'vet' && g.beats.vethi) || g.beats[FIRST[k] || k] || 0;
  /* does Rebecca want a word this time? The first time you meet her, and the first time she sees each kind of illness */
  S.vetTalk = (g, r) => {
    const J = S.vetJob(g, r),
      x = J.ill && J.ill[0],
      k = x && D.VETSAYS[x.ill.k] && !g.beats['ill_' + x.ill.k] ? x.ill.k : '';
    return !g.beats.vethi || k ? { hi: !g.beats.vethi, k, x: x || r } : null;
  };
  S.vetMet = (g, t, o) => {
    g.beats.vethi = g.beats.vethi || g.day;
    if (t.k) g.beats['ill_' + t.k] = g.day;
    if (o) S.fx(g, o[2], null, D.VETHI);
  };
  /* on the day the vet comes to look round, she's not dropping by as well */
  const known = (g, k) => S.metOn(g, k) > 0 && g.day - S.metOn(g, k) > 1 && !(k === 'vet' && g.visit === g.day);

  /* when each job gets done, in minutes of the day. The phone is answered in the office, so nobody meets them in the yard */
  S.HOURS = {
    am: [560, 800],
    eyes: [530, 760],
    sit: [700, 960],
    garden: [730, 990],
    desk: [780, 1050],
    pm: [1030, 1215],
    drive: [510, 1010],
    stall: [560, 970]
  };
  const job = (g, k) => {
    const h = S.helper(g, k);
    return h && h.duty !== 'off' && h.home !== g.day ? h.duty : '';
  };

  /* ---------- who is about today ----------
     Decided once a day and kept: { day, who, chat, at, till }. who: nobody, one person on their way past, or whoever has
     to come by for a chat. chat: what two people will stop and talk about. Nobody passes in the rain, or on the day of an event.
     It is all optional: nothing marks it, nothing counts it, and nothing happens if you miss it */
  /* Brenda's dandelion walk has the yard to itself */
  const walk = g => (S.spOn(g) || {}).k === 'walk',
    quiet = g => g.opening < 9 || walk(g) || (!!g.plan && g.plan.day === g.day && g.plan.k !== 'night');
  const when = (g, p) => {
    let from = 660,
      till = 1080,
      work = 0;
    for (const k of p.who) {
      const d = job(g, k);
      if (d === 'desk' || d === 'stall') return 0;
      if (d) {
        work++;
        from = max(from, S.HOURS[d][0] + 20);
        till = min(till, S.HOURS[d][1] - 70);
      } else if (wet(g)) return 0;
    }
    if (!work) [from, till] = [800, 960];
    return till >= from ? floor(from + dice(g, 3) * (till - from)) : 0;
  };
  S.chatsFor = g =>
    D.PAIRS.filter(
      p =>
        !(g.listened || {})[p.id] &&
        p.who.every(k => known(g, k)) &&
        (!p.if || S.NOW[p.if](g)) &&
        (!p.after || (g.listened || {})[p.after])
    );
  S.about = g => {
    if (g.about && g.about.day === g.day) return g.about;
    const a = (g.about = { day: g.day, who: [], chat: '', at: 0, till: 0 });
    if (quiet(g)) return a;
    if (dice(g, 1) < 0.46) {
      const l = S.chatsFor(g).filter(p => when(g, p)),
        /* one that suits today comes before one that suits any day */
        now = l.filter(p => p.if),
        from = now.length ? now : l,
        p = from[floor(dice(g, 2) * from.length)];
      if (p) {
        a.chat = p.id;
        a.at = when(g, p);
        a.till = a.at + 120;
        a.who = p.who.filter(k => !job(g, k));
        return a;
      }
    }
    if (wet(g) || dice(g, 4) >= 0.7) return a;
    /* somebody you haven't heard from for a while */
    const last = k => (g.heard[k] || {}).day || 0,
      luck = k => dice(g, 20 + S.FOLK.indexOf(k)),
      l = S.FOLK.filter(k => D.PASS[k] && known(g, k) && !job(g, k)).sort(
        (x, y) => last(x) - last(y) || luck(x) - luck(y)
      ),
      k = l[floor(dice(g, 5) * min(3, l.length))];
    if (k) {
      a.who = [k];
      [a.at, a.till] = D.PASS[k].at;
    }
    return a;
  };
  /* the people who should be in the yard now, on their way past */
  S.passing = g => {
    const a = S.about(g);
    return !quiet(g) && !wet(g) && g.min >= a.at - (a.chat ? 25 : 0) && g.min < a.till
      ? a.who.filter(k => !(a.off || []).includes(k))
      : [];
  };
  /* you've had your chat, so they say goodbye and go */
  S.goesOn = (g, k) => {
    const a = S.about(g);
    a.off = [...new Set([...(a.off || []), k])];
  };
  S.bye = (g, k) => D.BYE[k][floor(dice(g, 30 + S.FOLK.indexOf(k)) * D.BYE[k].length)];
  /* two people who are talking now, and have not been listened to yet */
  S.chatNow = g => {
    const a = S.about(g);
    if (!a.chat || g.min < a.at || g.min >= a.till || (g.listened || {})[a.chat]) return null;
    return D.PAIRS.find(p => p.id === a.chat) || null;
  };
  /* which of the two somebody is: 0 stands on the left */
  S.pairAt = (g, k) => {
    const p = D.PAIRS.find(p => p.id === S.about(g).chat);
    return p ? p.who.indexOf(k) : 0;
  };
  /* you have listened. v: which answer you gave, if they asked you something */
  S.listen = (g, p, v = -1) => {
    (g.listened = g.listened || {})[p.id] = g.day;
    for (const k of p.who) (g.heard[k] = g.heard[k] || {}).day = g.day;
    S.k.you(g, 3);
    const o = p.a && p.a[v];
    if (!o) return null;
    S.tone(
      g,
      o[0],
      p.a.map(x => x[0])
    );
    p.who.forEach((k, i) => {
      const h = S.helper(g, k);
      if (h && o[3]) h.mood = max(5, min(100, h.mood + S.calmer(g, o[3][i] || 0)));
    });
    for (const k in o[4] || {}) S.mind(g, k, o[4][k]);
    return o[2];
  };

  /* one thing from Rebecca on the vet's page. The same one all day, and it doesn't use up her turn to drop by */
  S.vetSays = g => {
    if (!known(g, 'vet')) return '';
    if (!g.vetSay || g.vetSay.day !== g.day) {
      const day = (g.heard.vet || {}).day;
      g.vetSay = { day: g.day, t: S.word(g, 'vet', 0, 1).t.join(' ') };
      g.heard.vet.day = day;
    }
    return g.vetSay.t;
  };

  /* ---------- a small story of their own ----------
     Everybody has something going on at home, and they tell you the next bit a few days after the last. When a bit ends
     in a question, a later bit can depend on what you said: ask names the question, by is the one it depends on */
  S.tale = (g, who) => {
    const l = D.TALE[who],
      s = (g.tale = g.tale || {})[who] || { i: 0, day: S.metOn(g, who), said: {} },
      x = l && l[s.i];
    if (!x || g.day < s.day + (x.wait || 2) || (x.if && !S.NOW[x.if](g))) return null;
    g.tale[who] = s;
    s.i++;
    s.day = g.day;
    if (x.fx) S.fx(g, x.fx, null, { title: '', who, opts: [] });
    return { t: [].concat(x.by ? x.t[s.said[x.by] || 0] : x.t), a: x.a, ask: x.ask };
  };
  /* what you say back to somebody, and what comes of it. w: what S.word gave you. v: the answer you picked */
  S.answer = (g, who, w, v) => {
    const a = w.a[v],
      h = S.helper(g, who);
    S.tone(
      g,
      a[0],
      w.a.map(x => x[0])
    );
    if (h) h.mood = max(5, min(100, h.mood + S.calmer(g, a[3] || 0)));
    if (w.ask) g.tale[who].said[w.ask] = v;
    if (a[4]) S.mind(g, who, a[4]);
    return a[2];
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
