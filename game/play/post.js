/* The Lucky Lop: the postman at the gate, and opening what he's brought.
   When he comes and what's in his bag is worked out in js/post.js, and the words are in words/post.js */
(LL => {
  const { Px, INK } = LL,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    { pic } = UI,
    { btn } = P.h,
    { round, floor } = Math,
    S = globalThis.Sim,
    D = globalThis.LD,
    WORDS = globalThis.WORDS,
    G = () => M.g;

  /* ---------- parcels ---------- */
  const PAPER = ['#8a6038', '#a87a49', '#bf9160', '#d3aa78', '#e6c698'],
    STRING = ['#8d7a5c', '#f4e6c4'];
  /* brown paper, string, and a stamp that's gone on a bit wonky */
  LL.P.par_shut = () => {
    const p = new Px(80, 62);
    p.rect(3, 12, 74, 46, PAPER[2]);
    p.rect(3, 12, 74, 9, PAPER[3]);
    p.rect(3, 12, 74, 1, PAPER[4]);
    p.rect(3, 53, 74, 5, PAPER[1]);
    /* where the paper's folded over at the ends */
    for (let i = 0; i < 9; i++) {
      p.set(3 + i, 21 + i, PAPER[1]);
      p.set(76 - i, 21 + i, PAPER[1]);
      p.set(3 + i, 52 - i, PAPER[1]);
      p.set(76 - i, 52 - i, PAPER[1]);
    }
    for (const [x, y, w, h] of [
      [3, 34, 74, 1],
      [34, 12, 1, 46]
    ]) {
      p.rect(x, y, w, h, STRING[1]);
      p.rect(x + (w === 1 ? 1 : 0), y + (h === 1 ? 1 : 0), w, h, STRING[0]);
    }
    /* the bow */
    for (const s of [-1, 1]) {
      p.oval(35 + s * 6, 30, 5, 3.4, STRING[0]);
      p.oval(35 + s * 6, 30, 3.4, 1.9, PAPER[2]);
      p.line(35, 35, 35 + s * 8, 42, STRING[1]);
    }
    p.rect(33, 32, 5, 5, STRING[1]);
    p.rect(33, 36, 5, 1, STRING[0]);
    /* the label */
    p.rect(42, 40, 31, 13, '#fffaf0');
    for (const [y, w] of [
      [43, 24],
      [46, 18],
      [49, 21]
    ])
      p.rect(45, y, w, 1, '#6a78ab');
    /* the stamps */
    p.rect(60, 15, 13, 15, '#fffaf0');
    p.rect(62, 17, 9, 11, '#7fb7d8');
    p.rect(62, 25, 9, 3, '#6fae55');
    p.oval(66, 23, 3, 2.4, '#fffaf0');
    p.rect(67, 18, 1, 4, '#fffaf0');
    return p.outline(INK);
  };
  /* the box when it's open, with the thing itself standing in it */
  const { rnd } = LL;
  const inside = {
    /* hay, poking out every way it can */
    hay(p, x, y) {
      const c = ['#9a7a2e', '#bd9a3e', '#d9ba58', '#efd783'];
      p.oval(x, y - 7, 25, 12, c[1]);
      p.oval(x - 3, y - 10, 21, 9, c[2]);
      for (let i = 0; i < 74; i++) {
        const a = -Math.PI * (0.06 + rnd(i, 1, 7) * 0.88),
          r = 9 + rnd(i, 2, 7) * 13,
          X = x + (rnd(i, 3, 7) - 0.5) * 34,
          Y = y - 7 - rnd(i, 4, 7) * 5;
        p.line(round(X), round(Y), round(X + Math.cos(a) * r * 0.8), round(Y + Math.sin(a) * r * 0.62), c[i % 4]);
      }
    },
    /* a paper sack with its top folded over, and a rabbit on the front */
    sack(p, x, y, c) {
      p.rect(x - 16, y - 34, 32, 34, c[1]);
      p.rect(x - 16, y - 34, 4, 34, c[2]);
      p.rect(x + 12, y - 34, 4, 34, c[0]);
      p.rect(x - 17, y - 36, 34, 6, c[2]);
      p.rect(x - 17, y - 31, 34, 1, c[0]);
      for (let i = 0; i < 8; i++) p.rect(x - 14 + i * 4, y - 35, 1, 3, c[1]);
      p.oval(x, y - 17, 9, 8, '#fffaf0');
      p.oval(x, y - 14, 4.4, 3.4, c[3]);
      p.rect(x - 3, y - 22, 2, 7, c[3]);
      p.rect(x + 1, y - 22, 2, 7, c[3]);
    },
    litter: (p, x, y) => inside.sack(p, x, y, ['#a89470', '#cdb88e', '#e4d4ae', '#8f7a56']),
    pellets: (p, x, y) => inside.sack(p, x, y, ['#3f7a4a', '#5a9f62', '#86c487', '#356640']),
    greens(p, x, y) {
      const g = ['#2f6b34', '#4a8f43', '#6fb85a', '#a4dc7e'];
      for (let i = -3; i < 4; i++) p.line(x + i, y, x + i * 3, y - 18, g[1 + (i & 1)]);
      for (let i = 0; i < 26; i++) {
        const X = round(x + (rnd(i, 1, 8) - 0.5) * 34),
          Y = round(y - 16 - rnd(i, 2, 8) * 16 + Math.abs(X - x) * 0.3);
        for (const [a, b] of [
          [-3, 1],
          [3, 1],
          [0, -2]
        ])
          p.oval(X + a, Y + b, 2.6, 2.1, g[(i % 3) + (b < 0 ? 1 : 0)]);
        p.set(X, Y - 3, g[3]);
      }
      p.rect(x - 6, y - 8, 13, 3, '#ee4630');
      p.rect(x - 6, y - 8, 13, 1, '#ff8a6e');
    },
    /* a jar with a slot cut in the lid */
    cash(p, x, y) {
      p.rect(x - 11, y - 36, 22, 6, '#c4453a');
      p.rect(x - 11, y - 36, 22, 2, '#ff8a6e');
      p.rect(x - 4, y - 36, 8, 1, INK);
      p.rect(x - 13, y - 30, 26, 30, '#d7ecf2');
      p.rect(x - 13, y - 20, 26, 20, '#f0b429');
      for (let i = 0; i < 26; i++) {
        const X = round(x - 11 + rnd(i, 1, 9) * 21),
          Y = round(y - 19 + rnd(i, 2, 9) * 15);
        p.oval(X, Y, 2.6, 1.8, i % 3 ? '#ffd400' : '#e9ecf2');
        p.set(X - 1, Y - 1, '#fff6c8');
        p.set(X + 1, Y + 1, '#c98a1f');
      }
      p.rect(x - 11, y - 29, 2, 24, '#ffffff');
    },
    /* a tin of flapjacks */
    you(p, x, y) {
      for (const [a, b] of [
        [-18, -23],
        [-5, -25],
        [8, -23]
      ]) {
        p.rect(x + a, y + b, 11, 12, '#b9762f');
        p.rect(x + a, y + b, 11, 3, '#e0a653');
        for (let i = 0; i < 9; i++)
          p.set(
            x + a + 1 + floor(rnd(i, a + 30, 4) * 9),
            y + b + floor(rnd(i, a + 31, 4) * 10),
            i % 2 ? '#f0c987' : '#8a5320'
          );
      }
      p.rect(x - 22, y - 15, 44, 15, '#4a90bd');
      p.rect(x - 22, y - 15, 44, 2, '#c5e6f7');
      p.rect(x - 22, y - 13, 44, 1, '#2f6a94');
      p.rect(x + 18, y - 12, 4, 12, '#2f6a94');
    }
  };
  const open = x => {
    const k = x.cash ? 'cash' : x.you ? 'you' : x.s[0],
      n = 'par_' + k;
    LL.P[n] =
      LL.P[n] ||
      (() => {
        const p = new Px(92, 82),
          o = new Px(92, 82),
          C = PAPER;
        /* the back of the box, and what's in it */
        p.rect(14, 44, 64, 10, C[0]);
        inside[k](o, 46, 58);
        p.blit(o, 0, 0);
        /* scrunched-up paper round the edges */
        for (let i = 0; i < 14; i++) {
          p.oval(17 + i * 4.5, 52 - (i % 3), 3.6, 3, i % 2 ? '#fffaf0' : '#e9dabb');
          p.set(round(16 + i * 4.5), 50 - (i % 3), '#ffffff');
        }
        p.rect(14, 53, 64, 25, C[2]);
        p.rect(14, 53, 64, 2, C[4]);
        p.rect(14, 73, 64, 5, C[1]);
        p.rect(43, 55, 6, 23, C[3]);
        /* the flaps */
        for (const s of [-1, 1])
          for (let i = 0; i < 12; i++) {
            const X = 46 + s * (32 + i);
            p.rect(s < 0 ? X : X - 1, 46 + round(i * 0.7), 1, 7, i < 2 ? C[1] : C[3]);
          }
        return p.outline(INK);
      });
    return n;
  };

  /* ---------- what's in the post. more: there's something else after it ---------- */
  const inIt = (g, x) =>
    x.cash || x.s || x.you
      ? `<div class="card line2">${pic(x.cash ? 'coin' : x.you ? 'mug' : D.SUP[x.s[0]].pic, x.cash ? 1 : 0.6)}<span class="grow">${x.n[0].toUpperCase() + x.n.slice(1)}${x.over ? `<br><span class="soft-t">${WORDS.post.itsFull}</span>` : ''}</span></div>`
      : '';
  const show = async (x, more) => {
    const g = G(),
      from = UI.esc(x.from),
      foot = btn(
        'close',
        more
          ? WORDS.post.next
          : x.k === 'letter'
            ? WORDS.post.putItAway
            : x.k === 'card'
              ? WORDS.post.pinItUp
              : WORDS.post.putItAway
      );
    A.play('page');
    if (x.k === 'parcel') {
      /* it's more fun if you open it yourself */
      const h = UI.open({
        title: WORDS.post.aParcel,
        icon: 'parcel',
        w: 40,
        html: `<div class="mid parbox" data-a="open">${pic('par_shut', 1.7)}</div><p class="mid big">${WORDS.post.fromWho(from.replace(/^The /, 'the '))}</p>`,
        foot: '<span class="grow"></span>' + btn('open', WORDS.post.openIt, '', 'green'),
        on: {
          open() {
            if (h.did) return;
            h.did = 1;
            A.play('page');
            A.play('good');
            h.set({
              html: `<div class="row" style="align-items:flex-start"><div class="parbox">${pic(open(x), 1.4)}</div><div class="grow gap"><div class="paper gap"><p class="big">${x.t}</p><p class="soft-t">${from}</p></div>${inIt(g, x)}</div></div>`,
              foot: '<span class="grow"></span>' + foot,
              on: {}
            });
          }
        }
      });
      return h.wait;
    }
    const h = UI.open({
      title: x.k === 'card' ? WORDS.post.aCard : WORDS.post.aLetter,
      icon: 'post',
      w: x.k === 'card' ? 44 : 38,
      html:
        x.k === 'card'
          ? `<div class="row" style="align-items:flex-start"><div class="front"></div><div class="paper grow gap"><p class="big">${x.t}</p><p class="soft-t">${from}</p></div></div>`
          : `<div class="gap"><div class="paper gap"><p>${WORDS.post.dear}</p><p class="big">${x.t}</p><p class="soft-t">${from}</p></div>${inIt(g, x)}</div>`,
      foot: '<span class="grow"></span>' + foot
    });
    const at = h.pan.querySelector('.front');
    if (at) {
      const r = g.rab.find(q => q.met !== 0) || g.ivy;
      at.append(UI.copy(LL.card({ k: x.f, c: x.c, coat: r.coat }), UI.short ? 0.75 : 0.9));
    }
    return h.wait;
  };
  /* one after another, until the bag's empty. If you stop half way, the rest's still in the box */
  P.mail = async () => {
    const g = G();
    let x;
    while (M.g === g && S.postIn(g) && (x = S.openPost(g))) {
      W.refresh();
      const more = S.postIn(g);
      if (x.k === 'home') await P.postcard();
      else if (x.k === 'wear') await P.parcel();
      else await show(x, more);
      if (M.g === g) M.save();
    }
    if (M.g === g) W.refresh();
  };
  /* everything that's in the box by the gate */
  P.inTheBox = async () => {
    const g = G();
    if (S.postIn(g)) await P.mail();
    if (M.g === g && (S.cardDue(g) || M.letter())) P.post();
  };

  /* ---------- the man himself ---------- */
  /* he's got a parcel under his arm if there's one for you, and a handful of letters if there isn't */
  const letters = () => {
    const p = new Px(15, 13);
    p.rect(3, 1, 11, 7, '#e9dcc0');
    p.rect(1, 4, 11, 8, '#fffaf0');
    p.line(1, 4, 6, 8, '#cbb48c');
    p.line(11, 4, 7, 8, '#cbb48c');
    p.rect(9, 5, 2, 2, '#ee4630');
    return p.outline(INK);
  };
  const talk = async () => {
    const g = G(),
      n = W.npc('postie');
    if (UI.busy() || !n || S.mail(g).st !== 'here') return;
    const x = S.postTalk(g),
      s = S.postSays(g);
    n.talk = null;
    n.say = 1;
    n.dir = W.player.x > n.x ? 'r' : 'l';
    const v = await UI.talk(
      'postie',
      x.t,
      x.a.map(a => [a[0]])
    );
    if (M.g !== g) return;
    S.postMet(g, x);
    await UI.talk('postie', [(x.a[v] || x.a[0])[1], s.take, s.here].filter(Boolean));
    if (M.g !== g) return;
    if (S.postIn(g)) {
      n.carry = null;
      A.play('page');
    }
    await UI.talk('postie', s.bye);
    if (M.g !== g) return;
    n.say = 0;
    M.off('postie');
    M.save();
    P.mail();
  };
  M.postie = now => {
    const g = G();
    if (S.mail(g).st !== 'here') return;
    if (!now) {
      A.play('bell');
      UI.toast(WORDS.post.isHere, { pic: 'post', if: () => G() === g && S.mail(g).st === 'here' });
    }
    const n = M.walkIn('postie', D.PEOPLE.postie, { now, x: 104, dy: 8, label: WORDS.post.talkTo, talk }),
      box = S.mail(g).bag.some(q => q === 'wear' || (D.POST[q] || {}).k === 'parcel');
    n.carry = box ? W.spr('postbox1', () => LL.T.cardbox()) : W.spr('postlet', letters);
  };
  /* ---------- what's happened ---------- */
  LL.YOUNEWS.postie = () => M.postie();
  LL.YOUNEWS.postoff = () => {
    const g = G();
    M.off('postie');
    W.refresh();
    if (S.postIn(g)) UI.toast(WORDS.post.hasBeen, { pic: 'post', if: () => G() === g && S.postIn(g) });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
