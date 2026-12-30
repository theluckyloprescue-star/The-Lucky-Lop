/* The Lucky Lop: people in the yard who aren't here to work. Somebody on their way past, and two people who have stopped to talk.
   Who comes and what they say is decided in js/folk.js. This walks them in, shows it, and walks them out again */
(LL => {
  const { thing, WOOD } = LL,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    P = LL.Panels,
    D = globalThis.LD,
    S = globalThis.Sim,
    { max } = Math,
    G = () => M.g;
  /* where somebody stops, and which way they look. Two people talking stay away from the gate, where visitors wait */
  const STOP = [
      [96, 238, 'r'],
      [600, 344, 'l'],
      [426, 346, 'l'],
      [268, 300, 'r']
    ],
    MEET = [
      [524, 292],
      [640, 318],
      [268, 304]
    ];
  /* nobody comes through the gate on somebody else's heels, or goes out side by side */
  let lastIn = -1e9,
    lastOut = -1e9;
  const APART = 6000;
  const name = k => 'by_' + k,
    find = k => W.npc(name(k)) || W.npc('h_' + k),
    face = n => {
      const you = W.player;
      n.path = null;
      n.then = null;
      n.dir = you.x > n.x ? 'r' : 'l';
      you.dir = you.x > n.x ? 'l' : 'r';
    };
  const comeIn = (k, x, y, d) => {
    const n = W.person(name(k), D.PEOPLE[k], -8, 234);
    lastIn = performance.now();
    n.k = k;
    n.sp = 48;
    n.ghost = 1;
    n.path = [[64, 234]];
    n.then = () => {
      n.ghost = 0;
      W.walk(n, x, y, () => {
        n.dir = d;
        n.there = 1;
      });
    };
    return n;
  };
  const goOut = n => {
    if (n.leaving || performance.now() - lastOut < 3000) return;
    lastOut = performance.now();
    n.leaving = 1;
    n.talk = n.chat = null;
    n.say = 0;
    W.walk(n, 60, 234, () => {
      n.ghost = 1;
      n.path = [[-14, 232]];
      n.then = () => W.gone(n.name);
    });
  };

  /* ---------- a word with somebody on their way past ---------- */
  const pass = async n => {
    const g = G(),
      k = n.k;
    if (UI.busy()) return;
    face(n);
    n.say = 1;
    const w = S.word(g, k, 1),
      why = D.PASS[k].why,
      bye = S.bye(g, k),
      v = await LL.Panels.company(k, w.a ? w.t : [...w.t, bye], w.a ? w.a.map(a => [a[1], D.TONE[a[0]]]) : null, { why });
    if (w.a) await UI.talk(k, v >= 0 ? [].concat(S.answer(g, k, w, v), bye) : bye, null, { why });
    n.say = 0;
    /* that's the chat they came for */
    n.chat = null;
    S.goesOn(g, k);
    if (g.bday !== g.day) {
      g.bday = g.day;
      S.k.you(g, 4);
    }
    M.save();
  };

  /* ---------- two people talking. You can stand and listen, and sometimes they ask you ---------- */
  const part = () => {
    for (const n of W.npcs)
      if (n.meet) {
        n.meet = n.say = 0;
        n.wait = 1;
        delete n.label;
        n.chat = n.name.startsWith('h_') ? () => M.chat(n.k) : () => pass(n);
      }
  };
  const listen = async p => {
    const g = G();
    if (UI.busy()) return;
    const gone = S.goneLately(g),
      say = l => l.map(([i, t]) => [i === '' ? null : p.who[i], t.replace('{gone}', gone ? gone.name : '')]),
      why = w => (w ? WORDS.folk.to + S.nm(p.who[w === p.who[0] ? 1 : 0]) : '');
    const v = await UI.talk(p.who[0], say(p.t), p.a ? p.a.map(a => [a[1], D.TONE[a[0]]]) : null, { why }),
      back = S.listen(g, p, p.a ? v : -1);
    if (back) await UI.talk(p.who[0], say(back));
    part();
    /* they've said what they came to say, so they don't hang about */
    g.about.till = Math.min(g.about.till, g.min + 25);
    M.save();
  };
  let mouth = 0;
  const together = (g, dt) => {
    const p = S.chatNow(g),
      on = W.npcs.some(n => n.meet);
    if (!p) return on && part();
    const l = p.who.map(find);
    if (l.some(n => !n || n.leaving || n.where !== 'yard')) return on && part();
    /* one of them's still on the way in */
    if (l.some(n => n.name.startsWith('by_') && !n.meet && !n.there)) return;
    const [x, y] = MEET[g.day % 3];
    l.forEach((n, i) => {
      if (n.meet) return;
      n.meet = 1;
      n.act = '';
      if (Math.hypot(n.x - x - (i ? 15 : -15), n.y - y) > 4) {
        n.there = 0;
        W.walk(n, x + (i ? 15 : -15), y, () => {
          n.dir = i ? 'l' : 'r';
          n.there = 1;
        });
      } else {
        n.dir = i ? 'l' : 'r';
        n.there = 1;
      }
      n.label = WORDS.folk.listenIn;
      n.chat = () => listen(p);
    });
    if (UI.busy() || l.some(n => !n.there)) return;
    mouth += dt;
    l.forEach((n, i) => {
      n.meet = 2;
      n.say = ((mouth / 1.8) | 0) % 2 === i ? 1 : 0;
    });
  };

  /* ---------- once a second or so: who should be here, and who should have gone ---------- */
  const basket = () =>
    thing(20, 16, p => {
      p.line(3, 8, 7, 2, WOOD[3]);
      p.line(7, 2, 13, 2, WOOD[3]);
      p.line(13, 2, 17, 8, WOOD[3]);
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 4; i++) p.rect(2 + i * 4 + j, 8 + j * 3, 3, 2, (i + j) % 2 ? WOOD[3] : WOOD[4]);
    });
  let t = 0;
  P.folkTick = dt => {
    if ((t += dt) < 0.6) return;
    const past = t;
    t = 0;
    const g = G();
    if (!g || UI.onTitle || W.scene.id !== 'yard' || M.ending) return;
    const s = S.spOn(g),
      a = S.about(g),
      walk = s && s.k === 'walk',
      /* nobody's in two places at once */
      want = walk ? ['brenda'] : S.passing(g).filter(k => !W.npc('giver') || !g.sale || S.thing(g).who !== k);
    /* and whoever's nearest the gate goes first */
    for (const n of [...W.npcs].sort((p, q) => p.x - q.x))
      if (n.name.startsWith('by_') && !want.includes(n.k) && !n.say) goOut(n);
    if (!UI.busy())
      /* whoever stands further from the gate comes first, so nobody has to squeeze past */
      (a.chat ? [...want].sort((p, q) => S.pairAt(g, q) - S.pairAt(g, p)) : want).forEach((k, i) => {
        if (find(k) || performance.now() - lastIn < APART) return;
        /* one at a time. Two people who've come to talk to each other only count once */
        if (!i && S.atGate(g)) return;
        S.cameBy(g);
        /* two people who've come to talk to each other go straight to where they'll stand */
        const [mx, my] = MEET[g.day % 3],
          j = a.who.indexOf(k),
          [x, y, d] = walk
            ? [104, 238, 'r']
            : a.chat && g.min < a.till && !(g.listened || {})[a.chat]
              ? [mx + (S.pairAt(g, k) ? 15 : -15), my, S.pairAt(g, k) ? 'l' : 'r']
              : STOP[(g.day * 7 + 1 + max(i, j)) % 4],
          n = comeIn(k, x, y, d);
        if (!walk) return (n.chat = () => pass(n));
        n.carry = W.spr('dbask', basket);
        n.label = WORDS.days.talkToBrenda;
        n.talk = () => P.invite('walk');
      });
    together(g, past);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
