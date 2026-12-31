/* The Lucky Lop: the end of the day. The page you lock up on, with five things you could do on it, the evening itself, what somebody brings you
   once you've got a favourite, and Brenda telling you where you'd got to.
   The rules are in js/evening.js, the pictures are in eveart.js, evehome.js and evefriends.js, and the words are in words/evening.js and words/screens/evening.js */
(LL => {
  const { Px, INK, UI } = LL,
    M = LL.Main,
    W = LL.World,
    A = LL.Audio,
    P = LL.Panels,
    E = LL.Eve,
    S = globalThis.Sim,
    D = globalThis.LD,
    PIC = LL.P,
    { floor } = Math,
    { btn } = P.h,
    G = () => M.g;

  /* ---------- the page you lock up on ----------
     what: anything you ought to know first, already put into words. Gives back the card you picked, or nothing if you're staying */
  const SAME = {
      film: [WORDS.evening.film, WORDS.evening.filmD],
      bake: [WORDS.evening.bake, WORDS.evening.bakeD],
      early: [WORDS.evening.early, WORDS.evening.earlyD],
      /* only while you don't know anybody. After that it's got a name in it */
      friend: [WORDS.evening.nobodys, '']
    },
    cards = g =>
      S.EVENINGS.map(k => {
        const no = S.eveningNo(g, k),
          [n, d] = SAME[k] || ['', ''],
          o = { k, no, n, d, e: { k } };
        if (k === 'film') o.e.i = S.filmTonight(g);
        if (k === 'bake') o.e.cake = (!no && S.bakeTonight(g)) || 'cup';
        if (k === 'catch') {
          const left = S.eveLeft(g);
          o.n = left ? WORDS.evening.catchUp : WORDS.evening.ahead;
          o.d = left ? WORDS.evening.catchUpD : WORDS.evening.aheadD;
          o.e.left = left;
        }
        if (k === 'friend' && !no) {
          const pal = S.bookNight(g),
            who = pal || S.friendTonight(g),
            i = g.nights.pals[who] || 0;
          o.pal = pal;
          o.n = pal ? WORDS.evening.book(S.nm(pal)) : WORDS.evening.friend(S.nm(who));
          o.d = pal ? WORDS.evening.bookD : i < D.EVE[who].l.length ? WORDS.evening.friendD : WORDS.evening.friendOld;
          o.e = { k, who, i, m: 0, book: pal ? 1 : 0 };
        }
        return o;
      });
  P.lockUp = what => {
    const g = G(),
      l = cards(g),
      mine = g.nights.thing;
    return UI.open({
      title: WORDS.evening.whatTonight,
      icon: 'key',
      help: 'eve',
      w: 62,
      cls: 'lockup',
      /* it's the end of the day, and there's no taking it back, so a tap that was meant for the yard doesn't count */
      guard: 700,
      html: `<p class="line2 tight">${UI.pic(what ? 'moon' : 'tick')}<span class="grow">${what || WORDS.evening.allDone}</span></p><div class="eves">${l
        .map(
          (c, i) =>
            `<button data-a="go" data-v="${i}" class="eve e-${c.k}${c.k === mine ? ' mine' : ''}" ${c.no ? 'disabled' : ''}><span class="evpic" data-n="${i}"></span><b>${c.n}</b><small>${c.no || (c.k === mine ? WORDS.evening.yours : c.d)}</small></button>`
        )
        .join('')}</div>`,
      foot: btn('close', WORDS.evening.stayABit, '', 'soft') + (S.soupStep(g) ? btn('soup', D.SOUP.yes) : ''),
      draw(pan) {
        /* one at a time, or an older phone has to think about it before the page comes up */
        const todo = [...pan.querySelectorAll('.evpic')],
          next = () => {
            const n = todo.shift();
            if (!n || !n.isConnected) return;
            const w = floor(n.clientWidth / UI.p),
              h = floor(n.clientHeight / UI.p),
              c = E.peek(l[+n.dataset.n].e, w, h);
            c.style.width = w * UI.p + 'px';
            c.style.height = h * UI.p + 'px';
            n.append(c);
            requestAnimationFrame(next);
          };
        requestAnimationFrame(next);
      },
      on: {
        go(v, b, h) {
          h.close(l[+v]);
        },
        soup(v, b, h) {
          h.close({ k: 'soup' });
        }
      }
    }).wait;
  };
  /* what you're doing tonight, { k, pal }, or nothing if you're staying a bit longer.
     Two bad days running, and Brenda's at the gate with a pan before you've got the key out. You can still say no */
  P.tonight = async what => {
    const g = G(),
      run = M.run;
    if (S.soupDue(g)) {
      const l = D.SOUP.ask,
        v = await UI.talk('brenda', l[g.day % l.length], [D.SOUP.yes, D.SOUP.no], { why: WORDS.run.atTheGate });
      if (run !== M.run) return null;
      if (v === 0) return { k: 'soup' };
      S.soup(g, 0);
      await UI.talk('brenda', D.SOUP.told, null, { why: WORDS.run.atTheGate });
      if (run !== M.run) return null;
    }
    const c = await P.lockUp(what);
    if (c && c.pal && run === M.run) await P.bookEvening(c.pal);
    return run === M.run ? c : null;
  };

  /* ---------- the evening itself ----------
     It starts in the dark and it ends in the dark. Each line's one tap, and that's as long as any of them is */
  P.evening = async e => {
    const run = M.run,
      hud = UI.hidehud;
    if (!e || !e.t.length) return;
    W.nobody = 1;
    UI.hidehud = 1;
    UI.hud(1);
    E.show(e);
    await M.fade(0);
    await UI.wait(W.calm ? 200 : 700);
    if (run === M.run)
      await UI.talk(e.who || 0, e.t, null, {
        on(i, who) {
          E.line = i;
          E.say = who || '';
        }
      });
    E.say = '';
    if (run === M.run) {
      await UI.wait(200);
      await M.fade(1);
    }
    W.nobody = 0;
    UI.hidehud = hud;
  };
  /* the scrapbook, with somebody who's stayed on. It's the same book, so it opens the same way */
  P.bookEvening = async who => {
    const run = M.run;
    if (W.scene.id !== 'office') {
      M.cut = 1;
      await M.fade(1);
      if (run !== M.run) return;
      W.go('office', 120, 196);
      await M.fade(0);
      M.cut = 0;
    }
    const h = P.scrap('with', who);
    await h.wait;
    await h.said;
  };
  /* what the page at the end of the day says you did */
  P.didTonight = e => {
    const w = e && WORDS.evening.did[e.book ? 'book' : e.k];
    return !w ? '' : typeof w === 'function' ? w(e.k === 'film' ? e.n : S.nm(e.who)) : w;
  };

  /* ---------- somebody's noticed what you like ---------- */
  P.yourThing = async () => {
    const g = G(),
      run = M.run,
      x = S.thingDue(g);
    if (!x) return;
    await UI.talk(x.who, x.t);
    if (run !== M.run) return;
    S.thingTake(g);
    M.save();
    A.play('good');
    return UI.open({
      title: WORDS.evening.somethingForYou,
      icon: 'star',
      w: 36,
      html: `<div class="row present"><div>${UI.pic('pres_' + x.k + x.i, UI.short ? 2 : 3)}</div><div class="grow gap"><p class="big">${WORDS.evening.itsYours(x.n)}</p><p>${x.first ? D.THING[x.k].say + ' ' : ''}${WORDS.evening.there[x.k]}</p></div></div>`,
      foot: btn('close', WORDS.evening.thankYou)
    }).wait;
  };

  /* ---------- where were we? ---------- */
  P.whereWereWe = () => {
    const g = G(),
      her = g.beats.brenda,
      l = WORDS.evening.whereLines;
    return UI.talk(her ? 'brenda' : 0, [her ? l[g.day % l.length] : WORDS.evening.nobodyLine, ...S.soFar(g)], null, {
      why: WORDS.evening.whereWereWe
    });
  };

  /* ---------- the presents, drawn: three for each sort of evening, in the same order as D.THING ---------- */
  const RED = ['#8f2a28', '#c4453a', '#ea7462'],
    WOOD = ['#6b4128', '#a87245', '#d9a56a', '#f0c98a'],
    PAPER = ['#d9c49a', '#fff6df', '#ffffff'],
    STEEL = ['#5a6477', '#8c93a5', '#cbd2de', '#f4f7fb'],
    PURPLE = ['#4a2a5c', '#7a4a8c', '#a878ba'];
  const GIFT = {
    /* a blanket, folded over, with an arm hanging down each side */
    film0(p) {
      const check = (x, y) => (((x >> 2) + (y >> 2)) % 2 ? RED[1] : (x >> 2) % 2 ? '#e9dfc4' : RED[0]);
      for (let y = 6; y < 29; y++) for (let x = 9; x < 35; x++) p.set(x, y, check(x, y));
      for (const [X, d] of [
        [3, 1],
        [34, -1]
      ])
        for (let y = 9; y < 32; y++)
          for (let x = 0; x < 7; x++) p.set(X + x + ((y - 9) >> 3) * -d, y, check(x + 40, y));
      p.rect(1, 29, 7, 3, '#e9dfc4');
      p.rect(36, 29, 7, 3, '#e9dfc4');
      for (const y of [13, 21]) p.rect(9, y, 26, 1, '#5e1b1a', 0.75);
      p.rect(9, 6, 26, 1, '#ff9d8a');
      p.rect(9, 27, 26, 2, '#e9dfc4');
    },
    /* a box from the car boot, with the films stood up in it */
    film1(p) {
      const c = ['#c4453a', '#33506e', '#e9dfc4', '#4b9150', '#7a4a8c', '#e2a24a', '#2a2432'];
      for (let i = 0; i < 9; i++) {
        const h = 13 + ((i * 5) % 4),
          x = 6 + i * 3.6;
        p.rect(x, 20 - h, 3, h, c[i % 7]);
        p.rect(x, 20 - h, 1, h, '#ffffff', 0.35);
        p.rect(x, 24 - h, 3, 3, i % 2 ? '#fff6df' : '#ffe58a');
      }
      p.rect(3, 16, 38, 17, WOOD[1]);
      p.rect(3, 16, 38, 2, WOOD[3]);
      p.rect(3, 31, 38, 2, WOOD[0]);
      p.rect(38, 18, 3, 13, WOOD[0], 0.5);
      p.rect(16, 21, 12, 4, WOOD[0]);
      p.rect(17, 22, 10, 2, '#3a2219');
      LL.text(p, '40', 5, 24, WOOD[0]);
    },
    /* wide enough for two lots of feet */
    film2(p) {
      for (const x of [7, 34]) {
        p.rect(x, 22, 4, 11, WOOD[1]);
        p.rect(x, 22, 1, 11, WOOD[2]);
        p.rect(x + 3, 22, 1, 11, WOOD[0]);
      }
      p.rect(4, 19, 37, 5, WOOD[2]);
      p.rect(4, 19, 37, 1, WOOD[3]);
      p.rect(4, 23, 37, 1, WOOD[0]);
      p.rect(5, 11, 35, 8, '#4f7f9c');
      p.rect(7, 9, 31, 2, '#6fa3bf');
      p.rect(7, 9, 31, 1, '#a9d0e2');
      p.rect(5, 17, 35, 2, '#33586f');
      for (const x of [14, 22, 30]) (p.rect(x, 13, 2, 2, '#33586f'), p.rect(x, 12, 1, 1, '#a9d0e2'));
      /* where Barry's been */
      p.oval(28, 10, 6, 1.4, '#33586f', 0.5);
    },
    /* 'some' means more than that */
    bake0(p) {
      p.rect(9, 3, 27, 30, PURPLE[1]);
      p.rect(9, 3, 4, 30, PURPLE[0]);
      p.rect(9, 3, 27, 1, PURPLE[2]);
      p.rect(36, 5, 2, 27, PAPER[0]);
      p.rect(36, 5, 1, 27, PAPER[1]);
      p.rect(16, 8, 17, 12, PAPER[1]);
      for (const [x, y, w] of [
        [18, 10, 12],
        [18, 13, 9],
        [18, 16, 11]
      ])
        p.rect(x, y, w, 1, PURPLE[1]);
      /* a cake on the front of it */
      p.rect(19, 25, 11, 5, '#c98a4a');
      p.rect(19, 24, 11, 2, '#fff6df');
      p.rect(24, 22, 1, 2, RED[1]);
      p.rect(28, 1, 3, 9, RED[1]);
      p.rect(28, 9, 1, 2, RED[1]);
      p.rect(30, 9, 1, 2, RED[1]);
    },
    bake1(p) {
      p.oval(22, 12, 18, 6, STEEL[1]);
      for (let y = 12; y < 25; y++) p.rect(4 + (y - 12) * 0.25, y, 36 - (y - 12) * 0.5, 1, STEEL[1]);
      p.oval(22, 24.5, 15, 5, STEEL[1]);
      for (let y = 13; y < 27; y++)
        (p.rect(7 + (y - 13) * 0.25, y, 4, 1, STEEL[2]), p.rect(33 - (y - 13) * 0.2, y, 3, 1, STEEL[0]));
      p.rect(9, 15, 2, 10, STEEL[3]);
      p.oval(22, 12, 17, 5.2, STEEL[2]);
      p.oval(22, 12.6, 14.5, 4, STEEL[0]);
      p.oval(22, 13.6, 13, 3, STEEL[1]);
      p.rect(12, 9, 8, 1, STEEL[3]);
      /* and the paper that goes in the bottom of it */
      p.oval(22, 14, 9, 1.9, PAPER[1]);
    },
    /* it says 'Spoon' on it */
    bake2(p) {
      for (let i = 0; i < 25; i++) {
        p.rect(9 + i, 28 - i * 0.72, 3, 3, WOOD[2]);
        p.rect(9 + i, 28 - i * 0.72, 3, 1, WOOD[3]);
        p.rect(9 + i, 30 - i * 0.72, 3, 1, WOOD[0]);
      }
      p.oval(35, 9, 6, 5, WOOD[2]);
      p.oval(34.4, 8.4, 4.4, 3.4, WOOD[1]);
      p.oval(34, 8, 2.6, 1.8, WOOD[2]);
      p.rect(30, 5, 4, 1, WOOD[3]);
      p.line(21, 21, 17, 29, '#c4b08a');
      p.rect(13, 24, 32, 11, PAPER[1]);
      p.rect(13, 34, 32, 1, PAPER[0]);
      p.rect(13, 24, 32, 1, PAPER[2]);
      p.rect(15, 28, 2, 2, INK);
      LL.text(p, 'SPOON', 18, 26, '#2a3350');
    },
    /* she's started you off */
    friend0(p) {
      p.rect(5, 14, 34, 18, '#2f6d94');
      p.oval(22, 14, 17, 5, '#2f6d94');
      p.oval(22, 13, 17, 5, '#4a90bd');
      p.oval(22, 13, 14.5, 3.8, '#1d4460');
      for (const [x, y, c] of [
        [14, 12, '#c98a4a'],
        [21, 10, '#e3b077'],
        [28, 12, '#c98a4a'],
        [18, 14, '#e3b077'],
        [25, 14, '#a9672f']
      ])
        (p.oval(x, y, 4.4, 2.7, c), p.rect(x - 1, y - 1, 1, 1, '#5a3018'), p.rect(x + 1, y, 1, 1, '#5a3018'));
      p.rect(5, 17, 34, 1, '#82c0e0');
      p.rect(5, 29, 34, 3, '#1d4460');
      /* flowers, all the way round */
      for (let i = 0; i < 4; i++) {
        const x = 9 + i * 8;
        for (const [a, b] of [
          [0, -2],
          [2, 0],
          [0, 2],
          [-2, 0]
        ])
          p.rect(x + a, 23 + b, 2, 2, '#fff6df');
        p.rect(x, 23, 2, 2, '#ffcf3a');
      }
    },
    friend1(p) {
      p.rect(3, 15, 22, 9, '#33506e');
      p.rect(3, 15, 22, 2, '#5f86a8');
      p.rect(3, 22, 22, 2, '#1d3345');
      for (let x = 6; x < 20; x += 3) p.rect(x, 17, 1, 5, '#1d3345');
      p.rect(12, 13, 5, 3, RED[1]);
      p.rect(12, 13, 5, 1, RED[2]);
      for (let i = 0; i < 6; i++) p.rect(25 + i, 14 - i * 0.7, 1, 11 + i * 1.4, STEEL[i < 2 ? 1 : 2]);
      p.rect(31, 10, 2, 19, STEEL[3]);
      p.rect(33, 11, 1, 17, '#fff2c4');
      for (let i = 0; i < 8; i++) p.rect(34 + i, 10 - i * 0.6, 1, 19 + i * 1.2, '#ffe9a0', 0.62 - i * 0.07);
    },
    /* there's a bit of purple wool on it */
    friend2(p) {
      p.oval(13, 11, 8, 8, '#e9a02c');
      p.oval(12.4, 10.4, 6.6, 6.6, '#ffcf3a');
      p.oval(13, 11, 3.6, 3.6, '#a3681c');
      for (let y = 7; y < 16; y++)
        for (let x = 9; x < 18; x++) if ((x - 13) ** 2 + (y - 11) ** 2 < 8) p.d[(y * p.w + x) * 4 + 3] = 0;
      for (let i = 0; i < 18; i++) {
        p.rect(18 + i, 15 + i * 0.72, 3, 4, '#ffcf3a');
        p.rect(18 + i, 15 + i * 0.72, 3, 1, '#ffe99a');
        p.rect(18 + i, 18 + i * 0.72, 3, 1, '#c98d1e');
      }
      p.rect(29, 27, 3, 4, '#e9a02c');
      p.rect(33, 30, 3, 4, '#e9a02c');
      /* the wool goes through it, and hangs down */
      for (const [x, y] of [
        [13, 10],
        [11, 12],
        [9, 15],
        [8, 18],
        [9, 21],
        [8, 24],
        [6, 27],
        [15, 12],
        [15, 16],
        [14, 20],
        [15, 24],
        [14, 28]
      ])
        p.rect(x, y, 2, 4, PURPLE[y % 3 ? 1 : 2]);
    },
    /* meant for drains */
    catch0(p) {
      for (let a = 0; a < 40; a++) {
        const y = 15 + Math.sin((a / 39) * 3.1416) * 9;
        p.rect(2 + a, y, 1, 5, a % 5 < 3 ? RED[1] : '#fff6df');
        p.rect(2 + a, y + 4, 1, 1, RED[0]);
      }
      for (let a = 0; a < 36; a++) p.rect(4 + a, 14 - Math.sin((a / 35) * 3.1416) * 8, 1, 3, '#7a2a28');
      p.rect(14, 14, 16, 14, '#2a3350');
      p.rect(14, 14, 16, 2, '#5f6f9c');
      p.oval(22, 21, 6, 6, STEEL[2]);
      p.oval(22, 21, 4.6, 4.6, '#fff2c4');
      p.oval(20.6, 19.6, 1.8, 1.8, '#ffffff');
      for (const [x, y] of [
        [22, 32],
        [13, 31],
        [31, 31]
      ])
        p.rect(x, y, 1, 2, '#ffe58a');
    },
    /* it's got a pen on a string */
    catch1(p) {
      p.rect(8, 4, 24, 30, WOOD[1]);
      p.rect(8, 4, 24, 1, WOOD[3]);
      p.rect(8, 33, 24, 1, WOOD[0]);
      p.rect(10, 8, 20, 24, PAPER[2]);
      p.rect(10, 31, 20, 1, PAPER[0]);
      p.rect(14, 3, 12, 5, STEEL[1]);
      p.rect(14, 3, 12, 1, STEEL[3]);
      p.rect(18, 1, 4, 3, STEEL[0]);
      for (let i = 0; i < 5; i++) {
        p.rect(12, 12 + i * 4, 3, 3, '#5a6477');
        p.rect(13, 13 + i * 4, 1, 1, PAPER[2]);
        p.rect(17, 13 + i * 4, [10, 7, 9, 6, 8][i], 1, '#a9b4c4');
      }
      for (let i = 0; i < 3; i++)
        (p.rect(12, 13 + i * 4, 1, 1, '#2f8a4f'),
          p.rect(13, 14 + i * 4, 1, 1, '#2f8a4f'),
          p.rect(14, 12 + i * 4, 1, 2, '#2f8a4f'));
      for (const [x, y] of [
        [31, 5],
        [33, 7],
        [35, 10],
        [36, 13],
        [36, 16]
      ])
        p.rect(x, y, 2, 3, '#e9dfc4');
      p.rect(35, 18, 3, 11, '#2a5fb0');
      p.rect(35, 18, 1, 11, '#6f9fe0');
      p.rect(36, 29, 1, 3, INK);
    },
    /* there's a bite in the lid. That's only Gravy */
    catch2(p) {
      p.rect(13, 11, 18, 23, '#2f6b43');
      p.rect(13, 11, 4, 23, '#4f9a5f');
      p.rect(14, 12, 1, 21, '#8fd19a');
      p.rect(28, 11, 3, 23, '#1f4a30');
      for (const y of [18, 26]) p.rect(13, y, 18, 1, '#e9dfc4');
      p.rect(15, 8, 14, 3, STEEL[1]);
      p.rect(15, 8, 14, 1, STEEL[3]);
      p.rect(12, 1, 20, 8, STEEL[2]);
      p.rect(12, 1, 20, 1, STEEL[3]);
      p.rect(29, 1, 3, 8, STEEL[1]);
      for (let y = 0; y < 7; y++)
        for (let x = 24; x < 34; x++) if ((x - 31) ** 2 + (y - 1) ** 2 < 17) p.d[(y * p.w + x) * 4 + 3] = 0;
      for (let y = 14; y < 29; y++) p.rect(y < 16 || y > 26 ? 31 : 34, y, y < 16 || y > 26 ? 5 : 2, 1, '#1f4a30');
    },
    /* it looked cold */
    early0(p) {
      p.rect(18, 1, 8, 6, RED[0]);
      p.rect(18, 1, 8, 1, RED[2]);
      p.rect(16, 5, 12, 3, RED[1]);
      for (let y = 8; y < 34; y++) {
        const w = y < 12 ? 16 + (y - 8) * 2 : y > 30 ? 24 - (y - 30) * 2 : 24;
        for (let x = 0; x < w; x++) {
          const X = 22 - w / 2 + x,
            band = ((y - 8) >> 2) % 3;
          p.set(
            X,
            y,
            (x + (y % 2)) % 2 ? ['#e9dfc4', '#4f9a5f', '#e9dfc4'][band] : ['#d9c49a', '#3b7d50', '#d9c49a'][band]
          );
        }
      }
      p.rect(14, 7, 16, 3, '#3b7d50');
      for (let x = 14; x < 30; x += 2) p.rect(x, 7, 1, 3, '#8fd19a');
      /* and it's got sleeves, for some reason */
      for (const X of [4, 34]) {
        p.rect(X, 14, 6, 11, '#e9dfc4');
        p.rect(X, 23, 6, 3, '#3b7d50');
        for (let y = 14; y < 23; y += 2) p.rect(X + (y % 4 ? 1 : 3), y, 1, 1, '#d9c49a');
      }
      p.oval(22, 21, 3, 2.6, RED[1]);
      p.rect(20, 22, 5, 1, RED[1]);
      p.rect(21, 23, 3, 1, RED[1]);
      p.rect(22, 24, 1, 1, RED[1]);
    },
    /* he'll still shout */
    early1(p) {
      p.line(12, 11, 23, 2, '#c4b08a');
      p.line(34, 11, 23, 2, '#c4b08a');
      p.rect(22, 1, 3, 3, STEEL[1]);
      p.rect(1, 10, 44, 23, WOOD[1]);
      p.rect(1, 10, 44, 1, WOOD[3]);
      p.rect(1, 32, 44, 1, WOOD[0]);
      p.rect(3, 12, 40, 19, PAPER[1]);
      const mid = (t, y, c) => LL.text(p, t, 23 - (LL.width(t) >> 1), y, c);
      mid('NOT TILL', 14, '#2a3350');
      mid('SEVEN', 22, RED[1]);
    },
    /* so the rabbits don't get a shock */
    early2(p) {
      for (const [x, d] of [
        [12, -1],
        [29, 1]
      ]) {
        for (let y = 1; y < 17; y++) p.rect(x - (y < 4 ? 0 : 1), y, y < 4 ? 4 : 6, 1, '#b9b0a9');
        for (let y = 4; y < 16; y++) p.rect(x + 1, y, 2, 1, '#f0b8b8');
        p.rect(x + (d < 0 ? -1 : 4), 5, 1, 11, '#8a817c');
      }
      p.rect(1, 20, 6, 3, '#4a2a5c');
      p.rect(37, 20, 6, 3, '#4a2a5c');
      p.oval(13.5, 22, 9, 7, '#c6bbb2');
      p.oval(30.5, 22, 9, 7, '#c6bbb2');
      p.rect(10, 16, 24, 9, '#c6bbb2');
      p.rect(10, 16, 24, 1, '#eee7dc');
      p.oval(13.5, 25, 7, 3, '#a59b96', 0.7);
      p.oval(30.5, 25, 7, 3, '#a59b96', 0.7);
      /* two shut eyes */
      for (const x of [9, 26])
        for (const [a, b] of [
          [0, 21],
          [1, 22],
          [2, 23],
          [3, 23],
          [4, 23],
          [5, 23],
          [6, 22],
          [7, 21]
        ])
          p.rect(x + a, b, 1, 1, INK);
      for (const x of [9, 13, 16, 26, 30, 33]) p.rect(x, 24, 1, 2, INK);
      p.rect(21, 25, 3, 2, '#e58a8a');
    }
  };
  for (const k in GIFT)
    PIC['pres_' + k] = () => {
      const p = new Px(46, 36);
      GIFT[k](p);
      return p.outline(INK);
    };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
