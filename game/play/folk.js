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
    if (n.leaving) return;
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
      v = await UI.talk(k, w.t, w.a ? w.a.map(a => [a[1], D.TONE[a[0]]]) : null, { why });
    if (w.a && v >= 0) await UI.talk(k, S.answer(g, k, w, v), null, { why });
    n.say = 0;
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
    M.save();
  };
  let mouth = 0;
  const together = (g, dt) => {
    const p = S.chatNow(g),
      on = W.npcs.some(n => n.meet);
    if (!p) return on && part();
    const l = p.who.map(find);
    if (l.some(n => !n || n.leaving || n.where !== 'yard')) return on && part();
    const [x, y] = MEET[g.day % 3];
    l.forEach((n, i) => {
      if (n.meet) return;
      n.meet = 1;
      n.act = '';
      n.there = 0;
      W.walk(n, x + (i ? 15 : -15), y, () => {
        n.dir = i ? 'l' : 'r';
        n.there = 1;
      });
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
      walk = s && s.k === 'walk',
      want = walk ? ['brenda'] : S.passing(g);
    for (const n of [...W.npcs]) if (n.name.startsWith('by_') && !want.includes(n.k) && !n.say) goOut(n);
    if (!UI.busy())
      want.forEach((k, i) => {
        if (find(k)) return;
        const [x, y, d] = walk ? [104, 238, 'r'] : STOP[(g.day * 7 + 1 + i) % 4],
          n = comeIn(k, x, y, d);
        if (!walk) return (n.chat = () => pass(n));
        n.carry = W.spr('dbask', basket);
        n.label = WORDS.days.talkToBrenda;
        n.talk = () => P.invite('walk');
      });
    together(g, past);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
