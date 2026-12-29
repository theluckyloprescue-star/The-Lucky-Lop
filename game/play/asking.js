/* The Lucky Lop: asking on Thump for things to sell. The page itself, the person who brings it to the gate, and a picture of everything
   they might bring. Who answers and when they come is worked out in js/asking.js, and the words are in words/asking.js */
(LL => {
  const { Px, WOOD, INK } = LL,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    { pic, face } = UI,
    { btn } = P.h,
    S = globalThis.Sim,
    D = globalThis.LD,
    G = () => M.g;

  /* ---------- everything they might bring, 26 across and 24 down, standing on the bottom edge ---------- */
  const fat = (p, x0, y0, x1, y1, c, w = 2) => {
      const flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
      for (let i = 0; i < w; i++)
        p.line(x0 + (flat ? 0 : i), y0 + (flat ? i : 0), x1 + (flat ? 0 : i), y1 + (flat ? i : 0), c);
    },
    box = (p, x, y, w, h, c, l, d) => {
      p.rect(x, y, w, h, INK);
      p.rect(x + 1, y + 1, w - 2, h - 2, c);
      if (l) p.rect(x + 1, y + 1, w - 2, 1, l);
      if (d) p.rect(x + 1, y + h - 2, w - 2, 1, d);
    },
    ball = (p, x, y, a, b, c, l) => {
      p.oval(x, y, a + 1, b + 1, INK);
      p.oval(x, y, a, b, c);
      if (l) p.oval(x - a * 0.35, y - b * 0.4, a * 0.35, b * 0.25, l);
    };
  const ART = {
    teapot(p) {
      fat(p, 1, 9, 6, 15, INK, 4);
      fat(p, 2, 10, 6, 15, '#8fc7e8', 2);
      p.rect(20, 10, 5, 1, INK).rect(20, 18, 4, 1, INK).rect(24, 11, 1, 7, INK);
      p.rect(20, 11, 4, 1, '#6fb0da')
        .rect(20, 17, 3, 1, '#6fb0da')
        .rect(23, 12, 1, 5, '#6fb0da')
        .rect(22, 12, 1, 5, INK);
      ball(p, 13, 15, 8, 7, '#6fb0da', '#c5e6f7');
      p.rect(9, 7, 8, 2, INK);
      p.rect(10, 7, 6, 1, '#2f4f70');
      for (const x of [8, 13, 18]) p.rect(x - 1, 16, 2, 2, '#fffaf0');
    },
    jigsaw(p) {
      box(p, 1, 8, 24, 16, '#4a90bd', '#8fc7e8');
      p.rect(3, 11, 20, 6, '#c5e6f7');
      p.rect(3, 17, 20, 4, '#5a8f4a');
      p.rect(3, 18, 20, 1, '#3f7a9a');
      p.rect(17, 5, 6, 6, INK);
      p.rect(18, 6, 4, 4, '#ffd400');
      p.rect(21, 7, 3, 2, '#ffd400');
    },
    gnome(p) {
      for (let i = 0; i < 9; i++) p.rect(12 - (i >> 1), 1 + i, 2 + (i >> 1) * 2, 1, i ? '#ee4630' : INK);
      ball(p, 13, 12, 5, 3, '#e8dcc8');
      p.rect(8, 9, 11, 1, '#a93325');
      box(p, 7, 14, 12, 8, '#3f7fb0', '#6fb0da');
      p.rect(8, 18, 10, 1, INK);
      box(p, 7, 21, 5, 3, '#5a4030');
      box(p, 14, 21, 5, 3, '#5a4030');
    },
    bread(p) {
      box(p, 2, 4, 22, 20, '#e3d3b0', '#fffaf0', '#c9b48a');
      p.rect(3, 9, 20, 2, '#c9b48a');
      box(p, 7, 12, 12, 9, '#f6f2ea', '#ffffff');
      p.rect(9, 14, 5, 3, '#2f3a50');
      p.rect(15, 14, 2, 2, '#ee4630');
      p.rect(9, 5, 8, 2, '#ee4630');
    },
    lamp(p) {
      fat(p, 13, 20, 8, 12, INK, 2);
      fat(p, 8, 12, 15, 6, INK, 2);
      for (let i = 0; i < 6; i++) p.rect(13 + (i >> 1), 3 + i, 5 + i, 1, i === 0 ? INK : '#4b9150');
      p.rect(15, 9, 11, 1, INK);
      p.rect(17, 10, 7, 2, '#fff2a0');
      box(p, 6, 20, 14, 4, '#4b9150', '#8ec66b');
    },
    books(p) {
      box(p, 1, 10, 24, 14, '#c98d5a', '#e0b080', '#a0683c');
      [
        ['#ee4630', 4, 5],
        ['#4a90bd', 8, 3],
        ['#ffd400', 12, 6],
        ['#6cb36a', 16, 4],
        ['#80609a', 20, 5]
      ].forEach(([c, x, y]) => {
        p.rect(x - 1, y, 5, 10, INK);
        p.rect(x, y + 1, 3, 9, c);
        p.rect(x, y + 3, 3, 1, '#fffaf0');
      });
      p.rect(2, 11, 22, 12, '#c98d5a');
      p.rect(2, 11, 22, 1, '#e0b080');
      p.rect(10, 15, 6, 2, '#a0683c');
    },
    blanket(p) {
      box(p, 2, 9, 22, 15, '#c4453a', '#ff8a6e');
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 5; i++) p.rect(4 + i * 4, 11 + j * 4, 2, 2, (i + j) % 2 ? '#ffd400' : '#fffaf0');
      p.rect(3, 14, 20, 1, '#8f2a28');
      p.rect(3, 18, 20, 1, '#8f2a28');
      for (let i = 0; i < 6; i++) p.rect(3 + i * 4, 23, 2, 1, '#fffaf0');
    },
    cuckoo(p) {
      for (let i = 0; i < 6; i++) p.rect(12 - i * 2, 1 + i, 2 + i * 4, 1, i === 0 || i === 5 ? INK : WOOD[3]);
      box(p, 4, 6, 18, 13, WOOD[2], WOOD[4]);
      p.oval(13, 13, 4.6, 4.6, INK);
      p.oval(13, 13, 3.6, 3.6, '#fffaf0');
      p.rect(13, 10, 1, 4, INK);
      p.rect(13, 13, 3, 1, INK);
      p.rect(8, 19, 1, 4, INK);
      p.rect(17, 19, 1, 3, INK);
      p.rect(7, 22, 3, 2, '#7a5a2a');
      p.rect(16, 21, 3, 2, '#7a5a2a');
    },
    mugs(p) {
      for (const [x, y] of [
        [1, 4],
        [13, 4],
        [1, 14],
        [13, 14]
      ]) {
        p.rect(x + 8, y + 2, 4, 5, INK);
        p.rect(x + 9, y + 3, 2, 3, '#e6dcc4');
        box(p, x, y, 9, 10, '#fffaf0', '#ffffff', '#d9cba8');
        p.rect(x + 1, y + 4, 7, 2, '#ee4630');
      }
    },
    radio(p) {
      p.line(19, 7, 24, 1, INK);
      box(p, 1, 7, 24, 17, '#d98a3a', '#f2b46a', '#a8601c');
      p.oval(8, 16, 5, 5, INK);
      p.oval(8, 16, 4, 4, '#7a5a4a');
      for (let i = 0; i < 3; i++) p.rect(5, 14 + i * 2, 7, 1, '#4a3530');
      p.rect(15, 11, 8, 4, '#fff2a0');
      p.rect(18, 11, 1, 4, '#ee4630');
      ball(p, 17, 19, 1.5, 1.5, '#fffaf0');
      ball(p, 22, 19, 1.2, 1.2, '#fffaf0');
    },
    picnic(p) {
      p.line(5, 9, 8, 2, INK);
      p.line(8, 2, 18, 2, INK);
      p.line(18, 2, 21, 9, INK);
      box(p, 1, 9, 24, 15, WOOD[3], WOOD[4]);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 6; i++) p.rect(2 + i * 4 + (j % 2) * 2, 13 + j * 3, 2, 1, WOOD[1]);
      for (let i = 0; i < 6; i++) p.rect(2 + i * 4, 10, 2, 3, i % 2 ? '#fffaf0' : '#ee4630');
    },
    birds(p) {
      for (let i = 0; i < 5; i++) p.rect(12 - i * 2, 1 + i, 2 + i * 4, 1, i === 0 ? INK : WOOD[2]);
      p.rect(3, 6, 20, 1, INK);
      p.rect(6, 7, 2, 5, WOOD[1]);
      p.rect(18, 7, 2, 5, WOOD[1]);
      box(p, 2, 11, 22, 4, WOOD[3], WOOD[4]);
      p.rect(12, 15, 3, 9, WOOD[1]);
      box(p, 7, 22, 13, 2, WOOD[1]);
      p.rect(5, 12, 2, 2, '#ffffff');
      p.rect(16, 12, 3, 2, '#ffffff');
      p.rect(9, 2, 2, 2, '#ffffff');
      p.oval(12, 9, 2, 1.6, '#4a90bd');
      p.rect(14, 8, 1, 1, '#ffd400');
    },
    wellies(p) {
      for (const x of [1, 13]) {
        box(p, x + 3, 3, 8, 17, '#4b9150', '#8ec66b');
        p.rect(x, 16, 11, 8, INK);
        p.oval(x + 4, 20, 3.4, 3, '#4b9150');
        p.rect(x + 4, 16, 6, 6, '#4b9150');
        p.rect(x + 1, 22, 9, 1, '#2f5f38');
        p.rect(x + 4, 6, 6, 1, '#2f5f38');
        p.rect(x + 6, 9, 1, 6, '#8ec66b');
      }
    },
    horse(p) {
      box(p, 0, 3, 26, 21, '#c98d1e', '#ffd400', '#8a5a14');
      p.rect(3, 6, 20, 15, INK);
      p.rect(4, 7, 18, 8, '#c5e6f7');
      p.rect(4, 15, 18, 5, '#8ec66b');
      p.rect(8, 11, 9, 4, '#8a5a3a');
      p.rect(16, 8, 4, 4, '#8a5a3a');
      p.rect(19, 10, 2, 2, '#8a5a3a');
      p.rect(16, 7, 1, 2, '#8a5a3a');
      for (const x of [8, 10, 14, 16]) p.rect(x, 15, 1, 3, '#6a4228');
      p.rect(7, 10, 1, 3, '#6a4228');
      p.rect(18, 9, 1, 1, INK);
    },
    typewriter(p) {
      p.rect(6, 1, 14, 8, INK);
      p.rect(7, 2, 12, 7, '#fffaf0');
      p.rect(9, 4, 7, 1, '#b9a583');
      box(p, 2, 8, 22, 5, '#47506a', '#7a86a8');
      box(p, 1, 12, 24, 12, '#2f3a50', '#5a6788');
      for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) p.rect(4 + i * 3 - (j % 2), 15 + j * 3, 2, 2, '#fffaf0');
    },
    toaster(p) {
      p.rect(6, 4, 14, 7, INK);
      p.rect(7, 5, 5, 6, '#e0b080');
      p.rect(14, 5, 5, 6, '#e0b080');
      p.rect(7, 5, 5, 1, '#a0683c');
      p.rect(14, 5, 5, 1, '#a0683c');
      box(p, 2, 10, 22, 13, '#c9d2dc', '#ffffff', '#8d97a6');
      p.rect(4, 13, 1, 7, '#ffffff');
      p.rect(20, 13, 2, 5, INK);
      p.rect(20, 14, 2, 1, '#ee4630');
      p.rect(4, 23, 3, 1, INK);
      p.rect(19, 23, 3, 1, INK);
    },
    guitar(p) {
      p.rect(11, 0, 4, 4, INK);
      p.rect(12, 1, 2, 2, WOOD[3]);
      p.rect(12, 3, 3, 9, INK);
      p.rect(13, 3, 1, 9, WOOD[2]);
      ball(p, 13, 13, 4.4, 3.6, '#e0903a');
      ball(p, 13, 19, 6.4, 4, '#e0903a', '#f7c480');
      p.oval(13, 13, 3.4, 3.2, '#e0903a');
      p.oval(13, 16, 2.2, 2.2, '#4a2f20');
      p.rect(10, 20, 7, 1, '#4a2f20');
      for (const x of [12, 14]) p.rect(x, 4, 1, 16, '#fff6df', 0.7);
    },
    chairs(p) {
      for (const x of [0, 9]) {
        fat(p, x + 3, 23, x + 13, 3, INK, 2);
        fat(p, x + 13, 23, x + 5, 11, INK, 2);
        for (let i = 0; i < 9; i++)
          p.rect(x + 5 + i * 0.9, 17 - i * 1.6, 5, 2, i % 2 ? '#fffaf0' : x ? '#4a90bd' : '#ee4630');
      }
    },
    tins(p) {
      for (const [x, y, w, c] of [
        [1, 14, 24, '#a9b4c2'],
        [4, 9, 18, '#c9d2dc'],
        [7, 4, 12, '#e6ecf2']
      ]) {
        box(p, x, y, w, 10, c, '#ffffff', '#8d97a6');
        p.rect(x - 1 + (x === 1), y, w + (x === 1 ? 0 : 2), 2, INK);
        p.rect(x, y, w, 1, '#ffffff');
      }
    },
    records(p) {
      box(p, 0, 12, 26, 12, WOOD[2], WOOD[4], WOOD[1]);
      p.oval(11, 12, 9.5, 5, INK);
      p.oval(11, 12, 8.4, 4, '#2f2a38');
      p.oval(11, 12, 5.6, 2.6, '#4a4358');
      p.oval(11, 12, 2.6, 1.4, '#ee4630');
      p.line(23, 6, 23, 11, INK);
      p.line(23, 6, 15, 11, '#c9d2dc');
      ball(p, 22, 19, 1.4, 1.4, '#ffd400');
    },
    sledge(p) {
      fat(p, 1, 22, 22, 22, INK, 2);
      fat(p, 22, 22, 25, 17, INK, 2);
      fat(p, 3, 18, 19, 18, INK, 2);
      for (const x of [5, 12, 18]) p.rect(x, 15, 2, 7, WOOD[1]);
      for (let i = 0; i < 3; i++) box(p, 1 + i * 2, 8 + i * 3, 22, 4, WOOD[3], WOOD[4]);
      p.line(23, 14, 25, 6, '#ee4630');
      p.line(25, 6, 19, 3, '#ee4630');
    },
    mirror(p) {
      p.oval(13, 12, 11, 12, INK);
      p.oval(13, 12, 10, 11, '#ffd400');
      p.oval(13, 12, 8, 9, INK);
      p.oval(13, 12, 7, 8, '#c5e6f7');
      fat(p, 8, 14, 13, 7, '#ffffff', 2);
      p.line(17, 15, 20, 12, INK);
      p.line(17, 15, 18, 19, INK);
      p.line(17, 15, 14, 17, INK);
    },
    chess(p) {
      box(p, 0, 15, 26, 9, WOOD[1]);
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 8; i++) p.rect(1 + i * 3, 16 + j * 3, 3, 3, (i + j) % 2 ? '#f2dcb0' : '#7a4a2a');
      box(p, 2, 6, 6, 11, '#fffaf0', '#ffffff');
      p.rect(3, 3, 4, 4, INK);
      p.rect(4, 4, 2, 3, '#fffaf0');
      box(p, 10, 8, 6, 9, '#3a3346', '#6a6080');
      p.rect(9, 5, 6, 4, INK);
      p.rect(10, 6, 3, 2, '#3a3346');
      box(p, 18, 5, 6, 12, '#c9d2dc', '#ffffff');
      p.rect(19, 3, 4, 3, INK);
      p.rect(20, 4, 1, 1, '#ffffff');
      p.rect(22, 4, 1, 1, '#ffffff');
      p.rect(20, 10, 2, 2, '#4a90bd');
    },
    sewing(p) {
      box(p, 0, 19, 26, 5, WOOD[2], WOOD[4]);
      box(p, 16, 5, 7, 15, '#2f3a50', '#5a6788');
      box(p, 2, 5, 20, 6, '#2f3a50', '#5a6788');
      box(p, 2, 5, 6, 10, '#2f3a50', '#5a6788');
      p.rect(4, 15, 1, 4, '#c9d2dc');
      p.oval(24, 11, 1.8, 4, INK);
      p.oval(24, 11, 0.9, 3, '#c9d2dc');
      p.rect(10, 1, 4, 5, INK);
      p.rect(11, 2, 2, 3, '#ee4630');
      p.rect(10, 7, 5, 2, '#ffd400');
      p.rect(3, 17, 9, 2, '#8fc7e8');
    }
  };
  const art = k => () => {
    const p = new Px(26, 24);
    ART[k](p);
    return p;
  };
  for (const k in ART) LL.P['sell_' + k] = art(k);

  /* ---------- on Thump ---------- */
  const post = (who, t, end = '', cls = '') =>
    `<div class="card line2 ${cls}">${who}<span class="grow">${t}</span>${end}</div>`;
  let fresh = 0;
  /* the page: [what's on it, what the buttons do]. again: show it once more */
  P.askPage = again => {
    const now = fresh;
    fresh = 0;
    const g = G(),
      s = g.sale,
      x = S.thing(g),
      no = S.canAskFor(g),
      T = P.tp,
      /* your post, with whoever's answered underneath */
      mine = (l, end = '') =>
        T.post({
          who: 'page',
          when: WORDS.thump.today,
          t: WORDS.asking.hasAnybodyGot,
          l,
          end,
          cls: now ? 'fresh' : ''
        });
    const on = {
      askfor() {
        if (!S.askFor(g)) return;
        fresh = 1;
        A.play('yes');
        M.save();
        again();
      },
      pick1(v) {
        S.pickThing(g, +v);
        fresh = 1;
        A.play('good');
        M.save();
        again();
      },
      sellit() {
        P.sellAt(again);
      }
    };
    if (!s)
      return [
        `<div class="card tp"><div class="hd">${T.av('page')}<div class="grow"><b>${WORDS.thump.theLuckyLop}</b><small>${WORDS.thump.newPost}</small></div></div><p class="tx">${WORDS.asking.hasAnybodyGot}</p><div class="row end">${no ? `<span class="soft-t">${no}.</span>` : btn('askfor', WORDS.asking.putItUp)}</div></div><p class="soft-t">${WORDS.asking.peopleHaveSheds}</p>`,
        on
      ];
    if (s.st === 'asked')
      return [
        mine(
          s.l.map(i =>
            T.say(
              D.SELL[i].who,
              D.SELL[i].say,
              btn('pick1', WORDS.asking.yesPlease, '', '', `data-v="${i}" data-q="none"`),
              'pick'
            )
          )
        ) + (UI.short ? '' : `<p class="soft-t">${WORDS.asking.pickOne}</p>`),
        on
      ];
    const day = s.day === g.day ? WORDS.asking.thisAfternoon : WORDS.asking.tomorrow,
      who = S.giver(g);
    return [
      s.st === 'got'
        ? post(
            pic('sell_' + x.k, 1.4),
            WORDS.asking.youHave(x.n, who),
            btn('sellit', WORDS.asking.choosePrice, '20 min', S.canSell(g) ? 'soft' : '')
          )
        : mine(
            [
              T.say(x.who, x.say),
              T.say('page', WORDS.asking.yesPlease),
              T.say(x.who, D.GIVERS[x.who][s.day > g.day ? 'tomorrow' : 'today'])
            ],
            `<p class="end">${pic('gate')} ${s.st === 'here' ? WORDS.asking.isAtTheGateWith(who, x.n) + '.' : WORDS.asking.isBringing(who, x.n, s.day === g.day && s.at < 720 ? WORDS.asking.today : day)}</p>`
          ),
      on
    ];
  };
  /* one line about it, for the Fundraising page */
  P.askLine = () => {
    const g = G(),
      s = g.sale,
      x = S.thing(g),
      no = S.canAskFor(g);
    if (!x)
      return post(
        pic('appThump', 0.8),
        `<b>${WORDS.asking.thingsToSell}</b>${no && !s ? ` <span class="soft-t">${no}.</span>` : ''}`,
        no && !s ? '' : btn('askthump', s ? WORDS.asking.pickOne.split(',')[0] : WORDS.asking.askOnThump)
      );
    if (s.st === 'got')
      return post(
        pic('sell_' + x.k),
        WORDS.asking.youHave(x.n, S.giver(g)) + (S.canSell(g) ? ` <span class="soft-t">${S.canSell(g)}.</span>` : ''),
        S.canSell(g) ? '' : btn('sell', WORDS.asking.sellIt, '20 min')
      );
    return post(
      pic('sell_' + x.k),
      s.st === 'here'
        ? WORDS.asking.isAtTheGateWith(S.giver(g), x.n) + '.'
        : WORDS.asking.isBringing(
            S.giver(g),
            x.n,
            s.day > g.day ? WORDS.asking.tomorrow : s.at < 720 ? WORDS.asking.today : WORDS.asking.thisAfternoon
          )
    );
  };

  /* ---------- at the gate ---------- */
  const talk = async () => {
    const g = G(),
      x = S.thing(g),
      n = W.npc('giver');
    if (UI.busy() || !x || g.sale.st !== 'here') return;
    n.talk = null;
    n.say = 1;
    await UI.talk(x.who, x.gate, [[WORDS.asking.thankYou]]);
    if (M.g !== g) return;
    S.saleMet(g);
    A.play('good');
    n.carry = null;
    n.say = 0;
    W.sparks(n.x, n.y - 30, 6, ['#ee4630', '#ffd400', '#ff8a6e']);
    await UI.talk(x.who, D.GIVERS[x.who].bye);
    if (M.g !== g) return;
    M.off('giver');
    M.save();
    P.sellAt();
  };
  M.giver = now => {
    const g = G(),
      x = S.thing(g);
    if (!x || g.sale.st !== 'here') return;
    if (!now) {
      A.play('bell');
      UI.toast(WORDS.asking.isAtTheGateWith(S.giver(g), x.n) + '.', {
        pic: 'sell_' + x.k,
        if: () => G() === g && g.sale && g.sale.st === 'here'
      });
    }
    const n = M.walkIn('giver', D.PEOPLE[x.who], {
      now,
      x: 222,
      dy: 8,
      label: WORDS.asking.talkTo(S.giver(g).replace(/^The /, 'the ')),
      talk
    });
    n.carry = W.spr('sell:' + x.k, art(x.k));
  };
  /* they couldn't wait, so it's by the gate, and somebody's brought it in */
  M.giverGone = () => {
    const g = G(),
      x = S.thing(g);
    M.off('giver');
    if (x) UI.toast(WORDS.asking.leftByTheGate(S.giver(g), x.n) + '.', { pic: 'sell_' + x.k });
  };

  /* ---------- choosing a price for it ---------- */
  P.sellAt = back => {
    const g = G(),
      no = S.canSell(g);
    if (no) {
      if (g.sale && g.sale.st === 'got') UI.toast(no + '.', { now: 1 });
      return;
    }
    const h = UI.open({ title: WORDS.asking.thingsToSell, help: 'selling', icon: 'coin', w: 42, on: {} });
    P.sell(h, () => {
      h.close();
      back && back();
    });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
