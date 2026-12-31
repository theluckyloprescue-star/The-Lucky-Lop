/* The Lucky Lop: the food store beside the shed, with the real stock on its shelves, and the box at the gate where people leave things */
(LL => {
  const { Px, thing, WOOD, INK, planks, rnd } = LL,
    P = LL.Panels,
    UI = LL.UI,
    W = LL.World,
    A = LL.Audio,
    M = LL.Main,
    D = globalThis.LD,
    S = globalThis.Sim,
    L = LL.Land,
    G = () => M.g,
    { round, max, min, floor, ceil } = Math,
    { pic, gbp } = UI,
    { btn, cap, low, when, day, once } = P.h;

  /* ---------- how it looks. Every bale, bag, sack and box you can see is one you really have ---------- */
  const HAY = ['#b5842f', '#d5a946', '#f0cf73', '#fae39d'],
    bale = (p, x, y, i = 0) => {
      p.rect(x, y, 20, 8, INK);
      p.rect(x + 1, y + 1, 18, 6, HAY[1]);
      p.rect(x + 1, y + 1, 18, 1, HAY[3]);
      for (let k = 0; k < 14; k++)
        p.rect(x + 1 + rnd(k, i, 3) * 15, y + 2 + rnd(k, i, 4) * 5, 3, 1, k % 3 ? HAY[2] : HAY[0]);
      p.rect(x + 5, y + 1, 1, 6, '#ee4630');
      p.rect(x + 14, y + 1, 1, 6, '#ee4630');
    };
  const roof = (p, w, se) => {
    for (let x = 0; x < w; x++) {
      const y = 2 + round((x * 6) / w);
      p.rect(x, y, 1, 7, x % 6 === 5 ? '#4b4a58' : '#6a6878');
      p.rect(x, y, 1, 1, se === 'winter' ? '#ffffff' : '#a6a3b2');
      if (se === 'winter') p.rect(x, y - 1, 1, 2, '#eef4f8');
    }
  };
  L.shelf = g => {
    const c = (k, m) => min(m, g.sup[k] < 0.5 ? 0 : max(1, round(g.sup[k] / D.SUP[k].lasts + 0.2)));
    return {
      hay: c('hay', 5),
      rick: S.has(g, 'haystore') ? max(0, min(8, round(g.sup.hay / 14) - 5)) : -1,
      pellets: c('pellets', 3),
      litter: c('litter', 4),
      greens: g.sup.greens < 1 ? 0 : g.sup.greens < 12 ? 1 : g.sup.greens < 34 ? 2 : 3
    };
  };
  L.store = (c, se) =>
    thing(50, 62, p => {
      planks(p, 4, 12, 42, 46, ['#3a241a', '#4a3024', '#5a3a2a', '#5a3a2a', '#6b4a3a'], 1, 7);
      p.rect(4, 12, 42, 9, '#1b1420', 0.45);
      p.rect(27, 26, 18, 2, WOOD[3]);
      p.rect(27, 28, 18, 1, WOOD[1]);
      p.rect(27, 41, 18, 2, WOOD[3]);
      p.rect(27, 43, 18, 1, WOOD[1]);
      p.rect(4, 56, 42, 3, WOOD[2]);
      p.rect(4, 56, 42, 1, WOOD[4]);
      for (let i = 0; i < c.hay; i++) bale(p, 6 + (i % 2), 48 - i * 7, i);
      for (let i = 0; i < c.pellets; i++) {
        const x = 28 + i * 6;
        p.rect(x, 17, 6, 9, INK);
        p.rect(x + 1, 18, 4, 8, '#8a6038');
        p.rect(x + 1, 20, 4, 3, '#6cb36a');
        p.rect(x + 1, 18, 4, 1, '#dcb079');
      }
      for (let i = 0; i < c.litter; i++) {
        const x = 28 + (i % 2) * 8,
          y = i < 2 ? 36 : 31;
        p.rect(x, y, 8, 6, INK);
        p.rect(x + 1, y + 1, 6, 4, '#e6e0d2');
        p.rect(x + 1, y + 1, 6, 1, '#ffffff');
        p.rect(x + 3, y + 2, 2, 2, '#4a90bd');
      }
      p.rect(28, 50, 16, 7, INK);
      p.rect(29, 51, 14, 5, WOOD[3]);
      p.rect(29, 53, 14, 1, WOOD[1]);
      if (c.greens)
        for (let i = 0; i < c.greens * 6; i++)
          p.oval(
            31 + rnd(i, 7, 1) * 10,
            49 - rnd(i, 7, 2) * c.greens * 1.7,
            2,
            1.7,
            ['#4b9150', '#74b155', '#a5cf68'][i % 3]
          );
      roof(p, 50, se);
      for (const x of [2, 45]) {
        p.rect(x, x < 9 ? 9 : 13, 3, x < 9 ? 50 : 46, WOOD[2]);
        p.rect(x, x < 9 ? 9 : 13, 1, x < 9 ? 50 : 46, WOOD[4]);
      }
    });
  /* the dry hay store, on the other side of the shed */
  L.rick = (n, se) =>
    thing(48, 50, p => {
      planks(p, 3, 12, 42, 34, ['#3a241a', '#4a3024', '#5a3a2a', '#5a3a2a', '#6b4a3a'], 1, 7);
      p.rect(3, 12, 42, 8, '#1b1420', 0.45);
      p.rect(3, 44, 42, 3, WOOD[2]);
      p.rect(3, 44, 42, 1, WOOD[4]);
      for (let i = 0; i < n; i++) bale(p, 5 + (i % 2) * 19, 36 - (i >> 1) * 7, i + 9);
      roof(p, 48, se);
      for (const x of [1, 43]) {
        p.rect(x, 10, 3, 37, WOOD[2]);
        p.rect(x, 10, 1, 37, WOOD[4]);
      }
    });
  /* the box at the gate. The flag goes up when somebody has left something */
  L.leftBox = up =>
    thing(34, 40, p => {
      for (const x of [7, 23]) {
        p.rect(x, 22, 3, 16, WOOD[1]);
        p.rect(x, 22, 1, 16, WOOD[3]);
      }
      planks(p, 4, 12, 24, 15, WOOD, 0, 5);
      p.rect(3, 9, 26, 4, WOOD[4]);
      p.rect(3, 12, 26, 1, WOOD[1]);
      p.rect(9, 15, 14, 2, '#1b1420');
      for (const x of [13.4, 18.4]) p.oval(x, 20.4, 2.4, 2.2, '#ee4630');
      for (let j = 0; j < 5; j++) p.rect(11 + j, 21 + j, 10 - j * 2, 1, '#ee4630');
      p.rect(29, up ? 1 : 10, 2, up ? 16 : 7, '#8c97aa');
      if (up) {
        p.rect(24, 1, 6, 5, '#ee4630');
        p.rect(24, 1, 6, 1, '#ff8a6e');
      } else p.rect(29, 14, 4, 4, '#97302a');
    });
  const things = {
    hay: () => LL.bale(),
    litter: () => LL.T.cardbox(),
    pellets: () => LL.T.cardbox(),
    greens: () => LL.T.pile(),
    soft: () => LL.T.cardbox(),
    sale: () => LL.T.cardbox()
  };
  L.STORE = [559, 150];
  L.BOX = [58, 264];
  L.stores = (sc, put, se, g, spr) => {
    const c = L.shelf(g),
      [x, y] = L.STORE;
    put(
      spr('store' + se + Object.values(c).join(), () => L.store(c, se)),
      x,
      y,
      y,
      22
    );
    sc.solids.push([x - 24, y - 22, 48, 22]);
    if (c.rick >= 0) {
      put(
        spr('rick' + se + c.rick, () => L.rick(c.rick, se)),
        401,
        y,
        y,
        22
      );
      sc.solids.push([379, y - 20, 46, 20]);
    }
    if (g.fundOpen) {
      const [a, b] = L.BOX;
      put(
        spr('lbox' + !!g.dona, () => L.leftBox(g.dona)),
        a,
        b,
        b,
        10,
        18
      );
      if (g.dona) {
        const k = D.LEFT[g.dona.i].k;
        if (things[k]) put(spr('left' + k, things[k]), a + 26, b + 1, b + 1, 8);
      }
    }
  };

  /* ---------- the food shop, on the computer: what there is, how long it lasts, and more of it ---------- */
  const FACT = {
    hay: [WORDS.stock.rabbitsNeedHayAll, WORDS.stock.ifThereIsNone],
    greens: [WORDS.stock.freshGreensEveryDay, WORDS.stock.withoutThemEverybodyIs],
    litter: [WORDS.stock.aDryCleanTray, WORDS.stock.threeDirtyDaysIn],
    pellets: [WORDS.stock.onlyASmallPart, WORDS.stock.withoutAnyThinAnd]
  };
  const comes = (g, k) => {
    const o = g.orders.filter(o => o.l[k]).sort((a, b) => a.day - b.day)[0];
    return o
      ? `${cap(o.l[k] + ' more ' + S.many(D.SUP[k].one, o.l[k]))} ${o.l[k] > 1 ? 'come' : 'comes'} ${when(o.day)}${o.why === 'appeal' ? WORDS.stock.fromTheAppeal : ''}.`
      : '';
  };
  P.supplies = (h, set) => {
    const g = G(),
      l = {},
      /* is there room on the shelf for n of them, with what's there and what's on its way? */
      fits = (k, n) => g.sup[k] + S.coming(g, k) + n * D.SUP[k].lasts <= S.room(g, k) * 1.15;
    const leave = t => {
      h.close();
      W.refresh();
      UI.toast(t, { pic: 'bale', cls: 'good' });
      M.save();
    };
    const list = keep => {
      const c = S.orderCost(g, l),
        n = Object.values(l).reduce((a, b) => a + b, 0),
        f = S.orderCost(g, l, 1);
      set(
        WORDS.panels.foodStore + (n ? P.h.leaves(c, 'span') : ''),
        'bale',
        `<div class="list">${Object.keys(D.SUP)
          .map(k => {
            const u = D.SUP[k],
              d = S.daysLeft(g, k),
              cm = S.coming(g, k),
              lo = S.supLow(g, k),
              full = !fits(k, (l[k] || 0) + 1);
            return `<div class="card line2 sup">${`<button class="see" data-a="see" data-v="${k}" aria-label="More about ${u.n.toLowerCase()}">${pic(u.pic, 1)}<span class="grow"><b>${u.n}</b> <span class="soft-t">${gbp(S.supPrice(g, k))} a ${u.one}</span>${(S.deal(g) || {}).k === k ? ` <span class="deal1">${WORDS.level.bargainHalf}</span>` : ''}<br>${S.amount(g, k)}. <span class="${lo && !cm ? 'bad-t' : 'soft-t'}">${d < 1 ? WORDS.stock.lessThanADay : cap(S.days(min(99, floor(d)))) + ' left'}${cm ? WORDS.stock.moreComing : ''}</span></span></button>`}<span class="step">${btn('less', '-', '', 'soft', `data-v="${k}" ${l[k] ? '' : 'disabled'} aria-label="Fewer"`)}<span>${l[k] || 0}</span>${btn('more', '+', '', 'soft', `data-v="${k}" ${full ? 'disabled' : ''} aria-label="More"`)}</span></div>`;
          })
          .join('')}</div>`,
        {
          more(v) {
            l[v] = (l[v] || 0) + 1;
            list(1);
          },
          less(v) {
            l[v] = max(0, (l[v] || 0) - 1);
            if (!l[v]) delete l[v];
            list(1);
          },
          last() {
            for (const k in l) delete l[k];
            /* as much of it as there's room for now */
            for (const k in g.last) for (let i = 1; i <= g.last[k] && fits(k, i); i++) l[k] = i;
            list(1);
            if (!Object.keys(l).length) UI.toast(WORDS.stock.noRoomForIt, { pic: 'bale', now: 1 });
          },
          see: one,
          order() {
            S.order(g, l);
            A.play('spend');
            leave(WORDS.stock.orderedItComes + when(g.day + S.orderDays(g)) + ', at 9:00.');
          },
          fast() {
            S.order(g, l, 1);
            A.play('spend');
            leave(WORDS.stock.fetchedYourBackWill);
          }
        },
        (g.last ? btn('last', WORDS.stock.sameAsLastTime, '', 'soft') : '') +
          btn(
            'fast',
            WORDS.stock.fetchItNow,
            n ? gbp(f) + WORDS.stock.anHour : '20% more',
            'soft',
            n && f <= g.cash ? '' : 'disabled'
          ) +
          btn(
            'order',
            'Order',
            n ? gbp(c) + ', ' + when(g.day + S.orderDays(g)) : 'nothing yet',
            '',
            n && c <= g.cash ? '' : 'disabled'
          ),
        keep
      );
    };
    const one = k => {
      const u = D.SUP[k],
        on = (g.wish || []).includes(k),
        thin = k === 'litter' && !S.thinNo(g),
        half = g.thin === g.day,
        lo = S.supLow(g, k),
        bits = [S.oneLasts(g, k), S.eater(g, k), comes(g, k), S.lastInSay(g, k)].filter(Boolean);
      set(
        u.n,
        u.pic,
        `<div class="row" style="align-items:flex-start"><div class="mid" style="width:6em;flex:none">${pic(u.pic, 2)}</div><div class="grow gap"><p class="big">${S.amount(g, k)}. <span class="${lo ? 'bad-t' : ''}">${S.daysLeft(g, k) < 1 ? WORDS.stock.lessThanADay : cap(S.days(min(99, floor(S.daysLeft(g, k))))) + ' left'}.</span></p>${bits.map(t => `<p>${t}</p>`).join('')}<p class="soft-t">${FACT[k].join(' ')}</p>${thin ? `<p class="soft-t">${WORDS.stock.halfATrayNow}</p>` : ''}</div></div>`,
        {
          wish() {
            const w = (g.wish = g.wish || []);
            if (on) g.wish = w.filter(x => x !== k);
            else {
              if (w.length > 2) w.shift();
              w.push(k);
            }
            A.play('tap');
            M.save();
            one(k);
          },
          thin() {
            S.setThin(g, !half);
            A.play('tap');
            M.save();
            one(k);
          }
        },
        (thin ? btn('thin', half ? WORDS.stock.wholeTraysAgain : WORDS.stock.halfTraysToday, '', 'soft') : '') +
          (g.fundOpen
            ? btn(
                'wish',
                (on ? pic('tick') : '') + (on ? WORDS.stock.onYourWishlist : WORDS.stock.putItOnThe),
                '',
                on ? '' : 'soft'
              )
            : ''),
        0,
        () => list()
      );
    };
    list();
    return h;
  };

  /* going to the store itself: what's left, and nothing else. More comes from the computer, under Shopping */
  P.larder = () => {
    const g = G();
    once('larder');
    return UI.open({
      title: WORDS.stock.theFoodStore,
      help: 'order',
      icon: 'bale',
      w: 42,
      html: `<div class="list">${Object.keys(D.SUP)
        .map(k => {
          const u = D.SUP[k],
            d = S.daysLeft(g, k),
            lo = S.supLow(g, k) && !S.coming(g, k);
          return `<div class="card line2">${pic(u.pic, 1)}<span class="grow"><b>${u.n}</b><br>${S.amount(g, k)}. ${comes(g, k) ? `<span class="soft-t">${comes(g, k)}</span>` : ''}</span><span class="${lo ? 'bad-t' : 'soft-t'}">${d < 1 ? WORDS.stock.lessThanADay : cap(S.days(min(99, floor(d)))) + ' left'}</span></div>`;
        })
        .join('')}</div>`,
      foot:
        `<span class="grow soft-t mid">${WORDS.stock.moreComesFromThe}</span>` + btn('close', WORDS.stock.rightThen),
      on: {
        close(v, b, h) {
          h.close();
        }
      }
    }).wait;
  };

  /* ---------- the box ---------- */
  const got = (o, g) => {
    const x = o.x;
    if (x.s) {
      const k = x.s[0];
      return o.over
        ? WORDS.stock.theStoreIsFull
        : `${WORDS.stock.inTheStoreNow(S.amount(g, k))} ${cap(S.days(min(99, floor(S.daysLeft(g, k)))))}.`;
    }
    if (x.cash) return gbp(x.cash) + WORDS.stock.forTheRescue;
    return x.well ? WORDS.stock.everybodyHasSomethingNew : WORDS.stock.thatHasCheeredYou;
  };
  P.leftBox = () => {
    const g = G(),
      q = g.dona;
    if (!q) return empty();
    const x = D.LEFT[q.i];
    once('box');
    A.play('page');
    return UI.open({
      title: WORDS.stock.leftAtTheGate,
      help: 'gifts',
      icon: 'box',
      w: 36,
      html: `<div class="row"><div class="mid" style="width:7em;flex:none">${pic(x.pic, 2.2)}</div><div class="grow gap"><p>${cap(x.t)}${WORDS.stock.andACard}</p><div class="notecard"><p>"${q.say}"</p><p class="right soft-t">${q.who}</p></div></div></div>`,
      foot: '<span class="grow"></span>' + btn('take', x.cash || x.you ? WORDS.stock.howKind : WORDS.stock.takeItIn),
      on: {
        take(v, b, h) {
          const o = S.leftTake(g);
          h.close();
          W.refresh();
          A.play(x.cash ? 'coin' : 'good');
          W.sparks(L.BOX[0], L.BOX[1] - 30, 8, ['#ee4630', '#ffd400', '#ff8a6e']);
          UI.toast(got(o, g), { pic: x.pic, cls: 'good' });
          M.save();
        },
        close(v, b, h) {
          h.close();
        }
      }
    }).wait;
  };
  const empty = () => {
    const g = G(),
      h = UI.open({ title: WORDS.stock.theBoxByThe, icon: 'box', w: 44, on: {} }),
      show = keep => {
        const w = (g.wish = g.wish || []);
        h.set({
          title: WORDS.stock.theBoxByThe,
          help: 'gifts',
          icon: 'box',
          keep,
          html: `<p>${WORDS.stock.whatWouldHelpMost} <span class="soft-t">${WORDS.stock.chooseUpToThree}</span></p><div class="grid3" style="margin-top:.2em">${Object.keys(
            D.WISH
          )
            .map(k =>
              btn(
                'wish',
                (w.includes(k) ? pic('tick') : '') + D.WISH[k][0],
                '',
                w.includes(k) ? '' : 'soft',
                `data-v="${k}"`
              )
            )
            .join('')}</div><p class="soft-t" style="margin-top:.4em">${WORDS.stock.peopleWhoWalkPast}</p>`,
          foot: '<span class="grow"></span>' + btn('close', WORDS.stock.thatWillDo),
          on: {
            close: () => {
              h.close();
              M.save();
            },
            wish(k) {
              if (w.includes(k)) g.wish = w.filter(x => x !== k);
              else {
                if (w.length > 2) w.shift();
                w.push(k);
              }
              A.play('tap');
              show(1);
            }
          }
        });
      };
    show();
    return h.wait;
  };

  /* ---------- the first time it rains with somebody out in it ---------- */
  P.rain = async () => {
    const g = G(),
      run = M.run,
      pens = S.getsWet(g),
      r = S.inPen(g, pens[0])[0],
      no = S.canBuy(g, 'cover'),
      say = t => S.say(t, r);
    g.rainAt = g.day;
    M.save();
    const b = W.buns[r.id],
      v = await UI.tell(
        [say(WORDS.stock.itsRainingAnd), say(WORDS.stock.theHutchIsDry)],
        [
          [WORDS.stock.backOfTheStore, WORDS.stock.costsNothing],
          [WORDS.stock.orderARainCover, no ? no + '.' : gbp(S.shopPrice(g, 'cover')) + WORDS.stock.upTomorrow, '', no],
          [WORDS.stock.getATowel, WORDS.stock.anHourOfDry]
        ]
      );
    if (run !== M.run) return;
    if (b && !b.hidden) W.hearts(b.x, b.y - 18, 1);
    if (v === 0) {
      S.tarp(g);
      W.refresh();
      A.play('hammer');
      await UI.tell(WORDS.stock.anOldTarpaulin);
    } else if (v === 1) {
      P.build('cover');
      await UI.tell(WORDS.stock.untilThen);
    } else await UI.tell(WORDS.stock.coldIsFine);
    if (run !== M.run) return;
    UI.hud();
    M.save();
  };

  /* ---------- collection tins, on a stool by the desk every Friday until they're counted ---------- */
  LL.TINS = [366, 172];
  LL.myTins = (g, put, spr) => {
    const n = S.tinsHere(g) ? g.tins.l.length : 0;
    if (!n) return;
    put(
      spr('tins' + n, () => {
        const p = new LL.Px(46, 40);
        p.rect(4, 26, 38, 4, LL.WOOD[3]);
        p.rect(4, 26, 38, 1, LL.WOOD[4]);
        p.rect(8, 30, 3, 9, LL.WOOD[2]);
        p.rect(35, 30, 3, 9, LL.WOOD[2]);
        const w = min(14, 28 / max(1, n));
        for (let i = 0; i < n; i++) {
          const x = round(23 - ((n - 1) * w) / 2 + i * w);
          p.rect(x - 5, 13, 10, 13, '#ee4630');
          p.rect(x - 5, 13, 2, 13, '#ff7a5c');
          p.rect(x - 5, 17, 10, 5, '#fff6df');
          p.rect(x - 2, 18, 3, 3, '#a93325');
          p.rect(x - 5, 12, 10, 1, '#ffa48c');
          p.rect(x - 2, 12, 4, 1, LL.INK);
          p.rect(x + 5, 13, 1, 13, LL.INK);
          p.rect(x - 6, 13, 1, 13, LL.INK);
        }
        return p.outline(LL.INK);
      }),
      LL.TINS[0],
      LL.TINS[1],
      LL.TINS[1],
      10
    );
  };
  P.tins = () => {
    const g = G();
    if (!S.tinsHere(g)) return;
    const l = g.tins.l,
      at = S.tinsAt(g),
      too = D.TINTOO[(g.day * 5) % D.TINTOO.length],
      odd = g.day % l.length,
      sum = l.reduce((a, b) => a + b, 0);
    A.play('coin');
    return UI.open({
      title: WORDS.stock.whatWasInThe,
      help: 'raise',
      icon: 'tin',
      w: 40,
      close: false,
      html: `<div class="list">${l
        .map(
          (a, i) =>
            `<div class="card line2">${pic('tin', 0.8)}<span class="grow"><b>${cap(at[i] || at[0])}</b>${i === odd ? `<br><span class="soft-t">${WORDS.stock.andInWithIt(too)}</span>` : ''}</span><b>${LL.money(a)}</b></div>`
        )
        .join('')}</div>`,
      foot:
        `<span class="grow big">${WORDS.stock.allTogether}: ${LL.money(sum)}</span>` +
        btn('put', WORDS.stock.putItAway),
      on: {
        put(v, b, h) {
          S.tinsCount(g, 1);
          h.close();
          W.refresh();
          A.play('spend');
          UI.toast(gbp(sum) + WORDS.stock.forTheRescue, { pic: 'coin', cls: 'good' });
          M.save();
        }
      }
    }).wait;
  };

  /* what you can press in the yard */
  P.storeSpots = (g, add) => {
    const worst = Object.keys(D.SUP)
      .filter(k => S.supLow(g, k) && !S.coming(g, k))
      .sort((a, b) => S.daysLeft(g, a) - S.daysLeft(g, b))[0];
    add({
      id: 'store',
      at: [L.STORE[0], 166],
      r: 27,
      soft: worst ? 0 : 1,
      label: worst
        ? WORDS.stock.isLow(D.SUP[worst].n.replace(' box', ''), worst === 'pellets')
        : WORDS.stock.lookInTheStore,
      icon: worst ? D.SUP[worst].pic : 'bale',
      do: () => P.larder()
    });
    if (g.fundOpen)
      add({
        id: 'box',
        at: [L.BOX[0], L.BOX[1] + 14],
        r: 28,
        soft: g.dona ? 0 : 1,
        label: g.dona ? WORDS.stock.seeWhatIsIn : WORDS.stock.theBoxByThe,
        icon: 'box',
        do: () => P.leftBox()
      });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
