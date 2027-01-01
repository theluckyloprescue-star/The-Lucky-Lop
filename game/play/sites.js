/* The Lucky Lop: signs with a heart on them, saving up in a jar, and things going up in the yard.
   A sign says what could go there and what it costs. Nothing on these pages is ever urgent */
(LL => {
  const P = LL.Panels,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    S = globalThis.Sim,
    D = globalThis.LD,
    Ld = LL.Land,
    Gr = LL.Grow,
    { Px, thing, WOOD, INK } = LL;
  const { pic, gbp, face } = UI,
    { btn, row, cap, low } = P.h,
    G = () => M.g,
    me = W.player,
    { min, max, round, hypot, random } = Math;
  const SPEC = S.SPEC,
    seNow = () => D.SEASONS[S.season(G().day)],
    priceOf = k => S.shopPrice(G(), k),
    /* the one thing that's cheaper this week, if you've got the eye for it */
    bargain = k => {
      const d = S.deal(G());
      return d && d.k === k && !d.sup ? `<p class="deal1">${WORDS.level.bargain}</p>` : '';
    };

  /* ---------- pictures of what could stand here ---------- */
  /* the ones big enough to have a picture of their own. The rest only have their little one */
  const sited = u => u.aisle === 'Places' || u.aisle === 'Luxuries' || u.spec || u.art;
  const art = (P.siteArt = (k, w = 150, h = 112, s = 1, look) => {
    const se = seNow(),
      lk = look || S.lookOf(G(), k),
      id = `site_${k}_${w}_${h}_${se}_${lk}`;
    LL.P[id] = LL.P[id] || (() => draw(k, w, h, se, lk));
    return UI.pic(id, s);
  });
  /* the shed once it's been done up. It's the same room as the office, only smaller: a proper floor, shelves, a light and a pen for newcomers */
  const room = (w, h) => {
    const p = new Px(w, h),
      X = w >> 1,
      F = round(h * 0.52),
      top = F - 9;
    p.rect(0, 0, w, F, '#7b9a85');
    for (let x = (X % 24) - 30; x < w; x += 24) p.rect(x, 0, 12, F, '#a3bfa6', 0.4);
    p.rect(0, top, w, 8, '#f4ead2');
    p.rect(0, F - 1, w, 2, '#b9a583');
    LL.planks(p, 0, F + 1, w, h - F - 1, ['#6b4a3a', '#8b6248', '#a87a58', '#bd9069'], 0, 11);
    /* the light, and what it falls on */
    p.oval(X, F + 4, w * 0.44, 9, '#ffe7a8', 0.16);
    for (let j = 0; j < top - 8; j++) p.rect(X - 8 - j * 0.9, 9 + j, 17 + j * 1.8, 1, '#fff2c4', 0.13);
    p.rect(X - 1, 0, 2, 4, INK);
    for (let j = 0; j < 6; j++) p.rect(X - 5 - j, 4 + j, 10 + j * 2, 1, j ? '#ffd400' : '#fff2b0');
    p.rect(X - 11, 10, 22, 1, '#a87a12');
    /* two shelves on each side of it, with everything where you can find it */
    for (const [x, l] of [
      [X - 62, '#d5a946'],
      [X + 20, '#4a90bd']
    ])
      for (const [y, i] of [
        [top - 7, 0],
        [top - 25, 1]
      ]) {
        const at = x + 3;
        if (i) {
          p.rect(at, y - 9, 11, 9, WOOD[3]);
          p.rect(at, y - 9, 11, 2, WOOD[4]);
          p.rect(at + 13, y - 7, 6, 7, '#ee4630');
          p.rect(at + 13, y - 7, 2, 7, '#ff8a6e');
          p.rect(at + 21, y - 10, 5, 10, l);
          p.rect(at + 22, y - 12, 3, 2, '#fffaf0');
          p.rect(at + 28, y - 8, 7, 8, '#fff6df');
          p.rect(at + 28, y - 5, 7, 2, '#ee4630');
        } else {
          p.rect(at, y - 3, 13, 3, '#8fd6f5');
          p.rect(at, y - 6, 13, 3, '#fff6df');
          p.rect(at, y - 9, 13, 3, '#f2a7c3');
          p.rect(at + 15, y - 8, 6, 8, '#74b155');
          p.rect(at + 15, y - 8, 2, 8, '#a5d77d');
          p.rect(at + 23, y - 6, 12, 6, '#b98a55');
          p.rect(at + 23, y - 6, 12, 1, '#e3bd88');
        }
        p.rect(x, y, 42, 3, WOOD[2]);
        p.rect(x, y, 42, 1, WOOD[4]);
        p.rect(x, y + 3, 42, 1, INK, 0.35);
      }
    /* the red rug, and the pen */
    p.oval(X + 46, h - 13, 27, 10, '#97302a');
    p.oval(X + 46, h - 13.6, 25, 8.8, '#c4453a');
    p.oval(X + 46, h - 13.6, 19, 6, '#e0705c');
    p.oval(X + 46, h - 13.6, 16, 4.6, '#c4453a');
    const [l, t, W1, H1] = [X - 46, h - 47, 84, 43];
    p.rect(l + 3, h - 5, W1, 3, '#1c1420', 0.3);
    p.rect(l, t, W1, H1, INK);
    p.rect(l + 1, t + 1, W1 - 2, H1 - 2, '#e9e0cc');
    for (let i = 0; i < 34; i++)
      p.rect(l + 3 + LL.rnd(i, 7) * (W1 - 9), t + 14 + LL.rnd(i, 8) * (H1 - 18), 3, 1, i % 3 ? '#cfc4a8' : '#f0cf73');
    p.rect(l + 1, t + 1, W1 - 2, 11, '#2a2136', 0.2);
    LL.mesh(p, l + 1, t + 1, W1 - 2, 11, 0.4);
    LL.beam(p, l, t, W1, 2);
    p.blit(LL.T.hide(), l + 6, t + 5);
    p.oval(l + 44, t + 25, 6.4, 2.8, '#3a4a5e');
    p.oval(l + 44, t + 24.3, 5.8, 2.1, '#9fb6c8');
    p.oval(l + 44, t + 24.6, 4.2, 1.2, '#4a90bd');
    p.blit(LL.T.rack(2), l + 51, t + 2);
    LL.mesh(p, l + 1, h - 17, W1 - 2, 11, 0.3);
    LL.beam(p, l, h - 18, W1, 2);
    LL.beam(p, l, h - 6, W1, 2);
    for (const x of [l, l + W1 - 2]) LL.beam(p, x, t, 2, H1);
    return p;
  };
  const draw = (k, w, h, se, lk) => {
    if (k === 'fitout') return room(w, h);
    const p = new Px(w, h),
      put = (c, y = h - 12) => {
        p.oval(w / 2, y - 1, c.w * 0.48, 5, '#101c2c', 0.3);
        p.blit(c, round((w - c.w) / 2), round(y - c.h + 2));
      };
    LL.grass(p, se);
    if (k === 'play') {
      const q = new Px(134, 98);
      LL.runParts.runBack(q, 4, 27, 126, 66, se);
      q.blit(Ld.digbox(), 10, 62);
      q.blit(LL.tunnel(), 54, 44);
      q.blit(Ld.ramp(), 84, 34);
      LL.runParts.runFront(q, 4, 27, 126, 66);
      put(q, h - 6);
    } else if (k === 'field' || k === 'meadow') {
      for (let i = 0; i < 7; i++) p.blit(LL.bush(se, 2 + (i % 5), 10), i * 24 - 8, 2);
      p.blit(Ld.gate(), 53, 6);
      for (const [x, y, i] of [
        [8, 44, 1],
        [100, 40, 2],
        [46, 62, 3],
        [112, 78, 0],
        [16, 84, 4],
        [66, 88, 1]
      ])
        p.blit(Ld.bramble(i, se), x - 9, y - 10);
    } else if (k === 'poster') {
      p.rect(0, 0, w, h, '#7b9a85');
      for (let x = 0; x < w; x += 24) p.rect(x, 0, 12, h, '#a3bfa6', 0.4);
      LL.planks(p, 0, h - 34, w, 34, ['#6b4a3a', '#8b6248', '#a87a58', '#bd9069'], 0, 13);
      put(LL.poster(), h - 10);
    } else if (k === 'farm') {
      p.rect(0, 0, w, h, '#24305f');
      for (let i = 0; i < 26; i++) p.set(LL.rnd(i, 1, 8) * w, LL.rnd(i, 2, 8) * 50, '#fff6df');
      p.blit(Ld.farm(se, 1), round((w - 190) / 2), h - 66);
      p.rect(0, h - 8, w, 8, LL.SEASON[se].g[0]);
    } else
      put(
        (k === 'shop' ? LL.shopHouse : k === 'garden' ? Gr.arch : k === 'gate' ? Gr.gate : Ld[k] || Gr[k])(
          se,
          D.LOOKS[k] ? lk : undefined
        )
      );
    return p;
  };
  /* the same, for a photo in the scrapbook: whatever the season was then */
  LL.sitePic = (k, w, h, se) => draw(k, w, h, se, S.lookOf(G(), k));
  /* the four-poster, for the office and for the page */
  LL.poster = () =>
    thing(84, 74, p => {
      p.oval(42, 66, 34, 6, '#5a3a6b');
      for (const x of [6, 74]) {
        p.rect(x, 8, 5, 60, WOOD[2]);
        p.rect(x, 8, 1, 60, WOOD[4]);
        p.oval(x + 2, 6, 3, 3, '#ffd400');
      }
      p.rect(4, 10, 76, 10, '#7a2f55');
      p.rect(4, 10, 76, 2, '#b95a86');
      for (let i = 0; i < 9; i++) p.oval(9 + i * 8.4, 20, 4, 3.4, '#7a2f55');
      for (let i = 0; i < 9; i++) p.set(9 + i * 8.4, 23, '#ffd400');
      for (const [x, s] of [
        [11, 1],
        [73, -1]
      ])
        for (let j = 0; j < 42; j++) {
          const w = 12 - Math.sin((j / 41) * 3.1) * 5;
          p.rect(s > 0 ? x : x - w, 20 + j, w, 1, j % 9 < 5 ? '#98406c' : '#7a2f55');
        }
      p.rect(8, 52, 68, 14, '#fff6df');
      p.oval(42, 52, 30, 7, '#ffffff');
      p.oval(42, 52, 24, 5, '#ffe3ee');
      p.rect(8, 62, 68, 5, '#b95a86');
      for (let i = 0; i < 6; i++) p.oval(15 + i * 11, 64, 1.6, 1.6, '#ffd400');
    });

  /* ---------- the page behind a sign ---------- */
  const after = (g, k) => {
    const left = g.cash - priceOf(k);
    if (left < 0)
      return `<p class="soft-t">${WORDS.sites.youHaveItNeeds(gbp(Math.floor(g.cash)), gbp(Math.ceil(-left)))}</p>`;
    return P.h.leaves(priceOf(k));
  };
  P.site = async k => {
    const g = G();
    if (k === 'spec') {
      const l = S.specLeft(g);
      if (l.length > 1) {
        const h = UI.open({
          title: WORDS.sites.somethingSpecialCouldGo,
          help: 'spec',
          icon: 'heart4',
          w: 44,
          html: `<div class="grid${l.length}">${l.map(x => `<button class="soft sitepick" data-a="go" data-v="${x}">${art(x, 116, 104)}<span>${D.SHOP[x].n}</span><small>${D.SHOP[x].gain}</small></button>`).join('')}</div>`,
          foot: btn('close', WORDS.sites.notYet, '', 'soft'),
          on: {
            go(v) {
              h.close();
              P.site(v);
            }
          }
        });
        return;
      }
      k = l[0];
      if (!k) return;
    }
    const u = D.SHOP[k],
      no = S.canBuy(g, k),
      save = g.save === k,
      wait = u.days || 1;
    const h = UI.open({
      title: u.n,
      help: S.SPEC.includes(k) ? 'spec' : 'land',
      icon: 'heart4',
      w: 42,
      html: `<div class="row site" style="align-items:flex-start"><div class="pic1">${art(k)}</div><div class="grow gap"><div class="line2" style="align-items:flex-start">${face('brenda', 0.6)}<span class="grow">${D.SITESAY[k] || u.d}</span></div><p class="good-t">${u.gain}</p>${P.h.adds(k)}${bargain(k)}${no === WORDS.sim.beingBuilt ? '' : after(g, k)}${no && !no.startsWith('Costs') ? `<p class="bad-t">${no}</p>` : ''}</div></div>`,
      foot:
        btn('close', WORDS.sites.notYet, '', 'soft') +
        '<span class="grow"></span>' +
        btn('save', save ? WORDS.sites.stopSaving : WORDS.sites.saveForIt, '', 'soft') +
        `<button data-a="buy" ${no ? 'disabled' : ''}>${k === 'field' ? WORDS.sites.buyIt : WORDS.sites.buildIt} <small>${gbp(priceOf(k))}</small></button>`,
      on: {
        save() {
          saveFor(k);
          h.close();
        },
        buy() {
          h.close();
          buildIt(k);
        }
      }
    });
    void wait;
  };
  const saveFor = k => {
    const g = G(),
      on = g.save !== k;
    S.saveFor(g, k);
    A.play(on ? 'coin' : 'tap');
    UI.toast(on ? WORDS.sites.savingForTheJar(S.k.the(D.SHOP[k].n)) : WORDS.sites.youAreNotSaving, {
      pic: 'jar',
      now: 1,
      cls: on ? 'good' : ''
    });
    W.refresh();
    M.save();
  };
  P.saveFor = saveFor;
  /* buy or build. Pegs and string go in at once, and until tomorrow it can still be undone */
  const build = (P.build = k => {
    const g = G(),
      u = D.SHOP[k],
      o = S.buy(g, k);
    A.play('spend');
    if (o.wait || !W.scene.inside) W.refresh();
    else W.refresh();
    if (Ld.AT[k] || SPEC.includes(k)) {
      const [x, y] = Ld.at(g, k);
      if (!W.scene.inside && hypot(x - me.x, y - me.y) < 320) {
        A.play('hammer');
        W.puff(x - 20, y, 5);
        W.puff(x + 20, y, 5);
      }
    }
    UI.toast(
      o.wait
        ? WORDS.sites.readyNB(u.n, o.wait > 1 ? 'in ' + (D.NUM[o.wait] || o.wait).toLowerCase() + ' days' : 'tomorrow')
        : k === 'tin'
          ? WORDS.stock.itsOnTheCounter(S.tinsAt(g).pop())
          : u.n + ' bought.',
      { cls: 'good', now: 1, pic: 'tick' }
    );
    M.builders();
    M.save();
    return o;
  });
  /* the desk has to be moved before a new floor goes down, and there's something under it (half.js). Leave it where it is and nothing's been bought */
  const buildIt = async k => {
    if (S.halfFirst(G(), k)) {
      UI.closeAll();
      if (!(await LL.Half.find())) return;
    }
    build(k);
  };
  /* while it goes up: what it looks like, who is there, and the one thing you can do */
  P.going = k => {
    const g = G(),
      b = g.build.find(x => x.k === k),
      u = D.SHOP[k];
    if (!b) return;
    const at = S.building(g).find(x => x.k === k),
      d = b.day - g.day,
      can = S.canUndo(g, k),
      help = S.lendNo(g, k);
    const h = UI.open({
      title: u.n,
      help: 'build',
      nobox: 1,
      icon: 'tools',
      w: 36,
      html: `<div class="row"><div class="pic1">${art(k)}</div><div class="grow gap"><p class="big">${[WORDS.sites.pegsStringAndA, WORDS.sites.theFloorIsDown, WORDS.sites.thereIsAFrame][at ? at.at : 0]}</p><p>${WORDS.sites.readyA(d > 1 ? 'in ' + D.NUM[d].toLowerCase() + ' days' : 'tomorrow')}</p>${b.lent ? `<p class="soft-t">${WORDS.sites.youHaveLentA}</p>` : ''}</div></div>`,
      foot:
        (can ? btn('undo', WORDS.sites.changeYourMind, gbp(priceOf(k)) + ' back', 'soft') : '') +
        '<span class="grow"></span>' +
        (help
          ? btn('close', WORDS.sites.leaveThemToIt)
          : btn('close', WORDS.sites.leaveThemToIt, '', 'soft') + btn('lend', WORDS.sites.lendAHand, '40 minutes')),
      on: {
        async undo() {
          S.undo(g, k);
          h.close();
          A.play('coin');
          UI.toast(WORDS.sites.backNoHarmDone(gbp(priceOf(k))), { pic: 'coin', now: 1 });
          W.refresh();
          M.builders();
          M.save();
        },
        lend() {
          h.close();
          me.act = 'tend';
          me.actT = 1.6;
          let n = 0;
          const t = setInterval(() => {
            A.play('hammer');
            if (++n > 2) clearInterval(t);
          }, 420);
          me.done = () => {
            S.lend(g, k);
            W.min = max(W.min, g.min - 40);
            UI.toast(WORDS.sites.thatIsAGood, { pic: 'tools', cls: 'good' });
            M.save();
          };
        }
      }
    });
  };
  S.lendNo = (g, k) => {
    const b = g.build.find(x => x.k === k);
    return !b || b.lent
      ? 'Done'
      : b.day - g.day < 2
        ? WORDS.sites.nearlyDone
        : g.min > 990
          ? WORDS.sites.tooLateToday
          : g.min < 480
            ? WORDS.sites.tooEarly
            : '';
  };
  S.lend = (g, k) => {
    const b = g.build.find(x => x.k === k);
    if (!b || b.lent) return;
    b.lent = 1;
    b.day--;
    b.at--;
    g.you = max(0, g.you - 5);
    S.tick(g, 40);
  };

  /* ---------- the ribbon ---------- */
  P.ribbon = async k => {
    const g = G(),
      run = M.run;
    if (!g.ribbon || !g.ribbon[k]) return;
    delete g.ribbon[k];
    const [x, y] = Ld.at(g, k),
      sy = k === 'play' ? y + 6 : y;
    me.act = 'tend';
    me.actT = 0.5;
    A.play('trophy');
    W.refresh();
    W.confetti(x, sy - 30, 60);
    W.confetti(x - 30, sy - 14, 24);
    M.flash = 0.5;
    M.save();
    UI.toast(D.READY[k] ? `${D.SHOP[k].n}. ${D.READY[k]}` : D.SHOP[k].n + WORDS.sites.isOpen, {
      pic: D.SHOP[k].pic,
      cls: 'good',
      ms: 4600,
      now: 1
    });
    /* Ivy has to approve it. She does this by rubbing her chin on the corner */
    const b = W.ivy;
    if (W.ivyOut && !W.ivyBusy && hypot(b.x - x, b.y - y) < 900) {
      b.hops = [];
      b.x = x + (me.x > x ? -60 : 60);
      b.y = sy + 14;
      W.puff(b.x, b.y, 4);
      b.go(x + (me.x > x ? -24 : 24), sy + 8, 0, () => {
        b.flip = me.x > x ? 0 : 1;
        b.pose = 'chin';
        b.t = 3.2;
        setTimeout(() => {
          if (run === M.run && b.pose === 'chin') W.hearts(b.x, b.y - 26, 2);
        }, 1200);
      });
    }
  };

  /* ---------- the jar ---------- */
  Ld.jar = f =>
    thing(26, 44, p => {
      p.rect(3, 26, 20, 16, WOOD[2]);
      p.rect(3, 26, 20, 2, WOOD[4]);
      p.rect(3, 33, 20, 1, WOOD[1]);
      p.rect(3, 38, 20, 1, WOOD[1]);
      p.rect(7, 4, 12, 3, '#c4453a');
      p.rect(7, 4, 12, 1, '#ff8a6e');
      p.rect(6, 7, 14, 19, '#cfe6ee');
      const n = round(17 * f);
      if (n) {
        p.rect(7, 25 - n, 12, n, '#ffd400');
        p.rect(7, 25 - n, 12, 1, '#fff2a0');
        for (let i = 0; i < n * 2; i++) p.rect(7 + LL.rnd(i, 3) * 10, 25 - LL.rnd(i, 4) * n, 2, 1, '#c98d1e');
      }
      p.rect(7, 8, 1, 16, '#ffffff', 0.8);
      p.rect(17, 9, 1, 12, '#ffffff', 0.4);
    });
  P.jar = () => {
    const g = G(),
      j = S.jar(g);
    if (!j) return P.shop();
    const u = D.SHOP[j.k],
      week = S.weekCost(g),
      no = S.canBuy(g, j.k);
    const h = UI.open({
      title: WORDS.sites.theJar,
      help: 'jar',
      icon: 'jar',
      w: 40,
      html: `<div class="row" style="align-items:flex-start"><div class="pic1">${sited(u) ? art(j.k) : pic(u.pic, 2)}</div><div class="grow gap"><p class="big">${u.n}</p>${UI.prog(j.have, j.price, 'gold')}<p>${WORDS.sites.ofHavePrice(gbp(j.have), gbp(j.price))}</p><p class="soft-t">${WORDS.sites.aWeekOfHay(gbp(week))}</p>${j.full && no ? `<p class="bad-t">${no}</p>` : ''}</div></div>`,
      foot:
        btn('close', WORDS.sites.putItDown, '', 'soft') +
        '<span class="grow"></span>' +
        btn('other', WORDS.sites.saveForSomethingElse, '', 'soft') +
        (j.full && !no ? btn('buy', j.k === 'field' ? WORDS.sites.buyIt : WORDS.sites.buildIt, gbp(j.price)) : ''),
      on: {
        other() {
          h.close();
          P.shop(u.aisle);
        },
        buy() {
          h.close();
          buildIt(j.k);
        }
      }
    });
  };

  /* ---------- everything you can save for ---------- */
  /* on the computer, or straight from a sign in the yard. on: the computer, back: how to get out of here again */
  P.shop = (tab, on, back) => {
    const g = G();
    const T = [...D.AISLES, WORDS.sites.yourStyle];
    tab = T.includes(tab) ? tab : T.includes(g.tab) ? g.tab : 'Homes';
    const order = {};
    const rank = k => {
        const no = S.canBuy(g, k);
        return !no ? 0 : no.startsWith('Costs') ? 1 : S.has(g, k) >= D.SHOP[k].max ? 4 : no.startsWith('Being') ? 2 : 3;
      },
      list = t =>
        (order[t] =
          order[t] ||
          Object.keys(D.SHOP)
            .filter(k => D.SHOP[k].aisle === t)
            .map((k, i) => [rank(k), i, k])
            .sort((a, b) => a[0] - b[0] || a[1] - b[1])
            .map(x => x[2]));
    const card = k => {
      const u = D.SHOP[k],
        no = S.canBuy(g, k),
        own = S.has(g, k),
        dear = no.startsWith('Costs'),
        all = own >= u.max,
        wait = no === WORDS.sim.beingBuilt,
        b = g.build.find(x => x.k === k),
        big = sited(u),
        dim = no && !dear && !all && !wait;
      const right =
        wait && b
          ? 'Ready ' + (b.day - g.day > 1 ? 'in ' + D.NUM[b.day - g.day].toLowerCase() + ' days' : 'tomorrow')
          : all && u.max > 1
            ? WORDS.sites.youHaveAll + u.max
            : no;
      return `<div class="card ${dim ? 'dim' : ''}"><div class="row" style="align-items:flex-start"><span class="thumb ${big ? 'big2' : ''}">${big ? art(k, 112, 100, 0.62) : pic(u.pic, 0.9)}</span><div class="grow"><p class="ttl"><span>${u.n}${own && own < u.max && k !== 'clock' ? ` <span class="soft-t">${WORDS.sites.youHaveOwn(own)}</span>` : ''}</span>${no ? `<span class="${dear ? '' : 'soft-t'}">${dear ? gbp(priceOf(k)) : right}</span>` : ''}</p><p class="soft-t">${u.d}</p><p class="good-t">${u.gain}</p>${all ? '' : P.h.adds(k)}${bargain(k)}</div></div>${all || (wait && !S.canUndo(g, k)) ? '' : `<div class="row end" style="margin-top:.3em">${wait ? btn('undo', WORDS.sites.changeYourMind, gbp(priceOf(k)) + ' back', 'soft', `data-v="${k}"`) : dim && !u.lux ? '' : btn('save', g.save === k ? 'Saving' : WORDS.sites.saveForIt, '', g.save === k ? 'green' : 'soft', `data-v="${k}"`) + (no ? '' : btn('buy', big ? WORDS.sites.buildIt : 'Buy', gbp(priceOf(k)), '', `data-v="${k}"`))}</div>`}</div>`;
    };
    const h = on || UI.open({ title: 'Upgrades', help: 'build', icon: 'star', w: 52, on: {} }),
      show = keep => {
        g.tab = tab;
        const j = S.jar(g),
          style = tab === WORDS.sites.yourStyle;
        h.set({
          title: 'Upgrades',
          help: 'build',
          icon: 'star',
          keep,
          foot: back ? btn('back', 'Back', '', 'soft') : '',
          head: `${j ? `<button class="soft jarchip" data-a="jar">${pic('jar', 0.8)}<span>${WORDS.sites.ofHavePrice(gbp(j.have), gbp(j.price))}</span></button>` : ''}<span class="big">${gbp(Math.floor(g.cash))}</span>`,
          html: `<div class="tabs">${T.map(t => `<button data-a="tab" data-v="${t}" class="${t === tab ? 'on' : ''}">${t}</button>`).join('')}</div>${style ? P.styleHTML() : `<div class="grid2">${list(tab).map(card).join('')}</div>`}`,
          on: {
            back,
            close: () => h.close(),
            jar() {
              h.close();
              P.jar();
            },
            tab(v) {
              tab = v;
              show();
            },
            save(v) {
              saveFor(v);
              show(1);
            },
            undo(v) {
              S.undo(g, v);
              A.play('coin');
              W.refresh();
              M.builders();
              show(1);
            },
            buy(v) {
              if (S.halfFirst(g, v)) return buildIt(v);
              build(v);
              show(1);
            },
            st(v) {
              const [k, x] = v.split(':');
              if ((g.style[k] || D.STYLE_FIRST[k]) === x) return;
              const c = g.painted === g.day + k ? 0 : 10;
              if (g.cash < c) return UI.toast(WORDS.sites.paintCostsPounds10, { cls: 'bad', now: 1 });
              if (c) S.pay(g, WORDS.sites.paintAndTrimmings, -c);
              g.painted = g.day + k;
              g.style[k] = x;
              A.play('tidy');
              W.refresh();
              show(1);
            }
          }
        });
        if (style) UI.paintShed(h.pan.querySelector('.shedpic'), g);
      };
    show();
  };

  /* ---------- the people doing the work ---------- */
  const crowd = g => {
    const met = { keith: 'keith', sam: 'sam2', maureen: 'maureen', tess: 'tess' },
      here = k => g.beats[met[k]] && !S.helper(g, k) && !W.npc('h_' + k);
    return ['keith', 'sam', 'maureen', 'tess'].filter(here);
  };
  const TOOL = {};
  void TOOL;
  /* who should be out there now, and where: [name, who, x, y, facing, words] */
  const wanted = g => {
    if (g.opening < 9 || g.min < 555 || g.min > 1005 || S.weather(g).k === 'rain') return [];
    const l = [],
      free = crowd(g),
      who = () => free.shift();
    if (g.beats.dave2 && !S.helper(g, 'dave')) free.unshift('dave');
    for (const id of ['meadow', 'field', 'orchard']) {
      const n = S.landStage(g, id);
      if (n < 0 || n > 1) continue;
      const [[ax, ay], [bx, by]] = {
          meadow: [
            [1120, 262],
            [1290, 300]
          ],
          field: [
            [560, 672],
            [360, 676]
          ],
          orchard: [
            [1290, 660],
            [1130, 700]
          ]
        }[id],
        a = who(),
        b = who();
      if (a) l.push(['cl0', a, ax, ay, 'r', D.CLEARSAY[a]]);
      if (b) l.push(['cl1', b, bx, by, 'l', D.CLEARSAY[b]]);
      break;
    }
    const b = S.building(g).find(b => b.k !== 'poster');
    if (b) {
      const [x, y] = Ld.at(g, b.k),
        w = Ld.WIDE[b.k],
        p = who(),
        q = who(),
        yy = b.k === 'play' ? y - 34 : y + 6;
      if (p) l.push(['bd0', p, x - w * (b.k === 'play' ? 0.2 : 0.32), yy, 'u', D.BUILDSAY[p]]);
      if (q)
        l.push([
          'bd1',
          q,
          x + w * 0.5 + (b.k === 'summer' ? -w - 16 : 20),
          y + 14,
          b.k === 'summer' ? 'r' : 'l',
          D.BUILDSAY[q]
        ]);
    }
    return l;
  };
  M.builders = now => {
    const g = G();
    if (!g || UI.onTitle || M.ending || !W.scene || W.scene.away) return;
    const l = wanted(g);
    for (const n of [...W.npcs])
      if (
        n.crew &&
        !l.some(
          x => (x[0] === n.name && x[1] === n.k && hypot(x[2] - n.x, x[3] - n.y) < 6) || (x[0] === n.name && n.path)
        )
      )
        W.gone(n.name);
    for (const [nm, k, x, y, d, say] of l) {
      if (W.npc(nm)) continue;
      const n = W.person(nm, D.PEOPLE[k], x, y, 'yard');
      n.crew = 1;
      n.k = k;
      n.dir = d;
      n.act = 'tend';
      n.wait = 3 + random() * 4;
      n.brain = (n, dt) => {
        if ((n.wait -= dt) > 0) return;
        n.act = n.act ? '' : 'tend';
        n.wait = n.act ? 4 + random() * 4 : 1.4;
        if (n.act) {
          W.puff(n.x + (d === 'l' ? -9 : 9), n.y, 3);
          if (nm[0] === 'b' && hypot(n.x - me.x, n.y - me.y) < 150) W.sound && W.sound('hammer', n);
        }
      };
      n.chat = async () => {
        n.dir = me.x >= n.x ? 'r' : 'l';
        n.act = '';
        n.wait = 3;
        me.dir = me.x >= n.x ? 'l' : 'r';
        n.said = (n.said ?? g.day) + 1;
        await UI.talk(k, [(say || [WORDS.sites.lovelyDayForIt])[n.said % (say || [1]).length]]);
        n.dir = d;
      };
    }
    void now;
  };
  const staff = M.staff;
  M.staff = now => {
    staff(now);
    M.builders(now);
  };

  /* ---------- pulling up brambles. Nobody has to: they will all be gone in two days ---------- */
  S.pullUp = (g, id, i) => {
    g.pulled = g.pulled || [];
    if (g.pulled.includes(id + i)) return 0;
    g.pulled.push(id + i);
    S.tick(g, 5);
    const n = Ld.PULL[id].filter((_, j) => !g.pulled.includes(id + j)).length;
    if (!n) {
      g.land[id] = g.day - 2;
      g.tally.cleared = (g.tally.cleared || 0) + 1;
    }
    return n || -1;
  };
  const pull = (id, i) => {
    const g = G();
    if (M.working) return;
    M.working = 1;
    const [x, y] = Ld.PULL[id][i];
    me.dir = me.x > x ? 'l' : 'r';
    me.act = 'tend';
    me.actT = 0.5;
    A.play('dig');
    me.done = () => {
      M.working = 0;
      const n = S.pullUp(g, id, i);
      W.puff(x, y, 8);
      W.sparks(x, y - 8, 8, ['#2f6a3c', '#5fa75a', '#5a2450']);
      W.refresh();
      if (n === -1) {
        A.play('trophy');
        W.confetti(me.x, me.y - 40, 60);
        M.builders();
        UI.toast(WORDS.sites.isClearYouDid(D.LAND[id].n), { pic: 'gate', cls: 'good', ms: 4200 });
      }
      M.save();
    };
  };

  /* ---------- everything out there that can be tapped ---------- */
  /* what the button at the bandstand says, if it isn't only there to be looked at */
  const bandSays = g =>
    S.canShow(g) ? WORDS.band.openTheGate : g.bs && g.bs.wed && g.bs.wed.st === 'here' ? WORDS.band.openTheBoxes : '';
  const IN = {
    play: WORDS.sites.thePlayRun,
    workshop: WORDS.sites.goIntoTheWorkshop,
    cottage: WORDS.sites.goIntoTheCottage,
    glass: WORDS.sites.goIntoTheGreenhouse,
    tea: WORDS.sites.goIntoTheTea,
    care: WORDS.sites.goIntoTheCare,
    barn: WORDS.sites.goIntoTheBarn,
    class: 'Go into the classroom',
    summer: WORDS.sites.ivysSummerhouse,
    band: WORDS.sites.theBandstand,
    winter: WORDS.sites.goIntoTheWinter,
    farm: WORDS.sites.goHome
  };
  /* which signs are up. It's a lot of adding up for something that's asked sixty times a second, so the answer's kept for half of one */
  let up = { l: [], at: 0, k: '' };
  const signs = g => {
    const t = performance.now(),
      k = [g.seed, g.day, g.save, g.build.length, Object.keys(g.own).length].join();
    if (up.k !== k || t - up.at > 500) up = { l: S.signs(g), at: t, k };
    return up.l;
  };
  P.yardSpots = (g, add) => {
    if (g.opening < 9) return;
    const far = (x, y) => Math.abs(me.x - x) > 260 || Math.abs(me.y - y) > 220;
    const jar = S.jar(g);
    if (jar) add({ id: 'jar', at: [527, 176], r: 17, label: WORDS.sites.lookAtTheJar, icon: 'jar', do: P.jar });
    for (const k of signs(g)) {
      if (k === S.landSign(g)) continue;
      const [x, y] = Ld.sign(g, k);
      if (far(x, y)) continue;
      add({
        id: 'sg' + k,
        at: [x, y + 10],
        r: 28,
        box: [x - 14, y - 34, 28, 36],
        label: WORDS.sites.readTheSign,
        icon: 'heart4',
        do: () => P.site(k)
      });
    }
    for (const b of S.building(g)) {
      if (b.k === 'poster') continue;
      const [x, y] = Ld.at(g, b.k),
        w = Ld.WIDE[b.k];
      if (far(x, y)) continue;
      add({
        id: 'bd' + b.k,
        at: [x, y + 12],
        r: 30,
        box: [x - w / 2, y - 30, w, 30],
        label: WORDS.sites.seeHowItIs,
        icon: 'tools',
        do: () => P.going(b.k)
      });
    }
    for (const id in Ld.PULL) {
      const n = S.landStage(g, id);
      if (n < 0 || n > 1) continue;
      Ld.PULL[id].forEach(([x, y], i) => {
        if ((g.pulled || []).includes(id + i) || far(x, y)) return;
        add({
          id: 'pl' + id + i,
          at: [x, y + 6],
          r: 26,
          box: [x - 16, y - 20, 32, 20],
          label: WORDS.sites.pullItUp,
          icon: 'hand',
          do: () => pull(id, i)
        });
      });
    }
    for (const k in IN) {
      if (!S.has(g, k) || (SPEC.includes(k) && !Ld.at(g, k))) continue;
      /* while somebody new is in there, it's their pen you're standing at */
      if (k === 'cottage' && g.rab.some(r => r.pen === 'N' && !S.away(r)) && !(g.ribbon && g.ribbon[k])) continue;
      const [x, y] = Ld.at(g, k),
        w = Ld.WIDE[k],
        bow = g.ribbon && g.ribbon[k],
        at = k === 'play' ? [x, y + 14] : [x, y + 12];
      if (far(...at)) continue;
      add({
        id: 'go' + k,
        at,
        r: 30,
        first: bow ? 1 : 0,
        box: k === 'play' ? [1090, 272, 240, 154] : [x - w / 2, y - 40, w, 42],
        label: bow ? WORDS.sites.undoTheRibbon : (k === 'band' && bandSays(g)) || IN[k],
        icon: bow ? 'star' : k === 'play' ? 'run' : k === 'band' ? 'tune' : 'door',
        cls: bow ? 'red' : '',
        do: () => (bow ? P.ribbon(k) : P.place(k))
      });
    }
  };
  /* ribbons on things that are not out in the yard are undone when you first see them */
  P.siteNews = e => {
    const u = D.SHOP[e.b],
      n = u.n,
      are = /s$/.test(n) ? WORDS.sites.areReady : WORDS.sites.isReady;
    A.play('hammer');
    W.refresh();
    const yard = Ld.AT[e.b] || SPEC.includes(e.b);
    UI.toast(
      n + are + (yard && G().ribbon && G().ribbon[e.b] ? WORDS.sites.goAndSee : D.READY[e.b] ? ' ' + D.READY[e.b] : ''),
      { pic: u.pic, cls: 'good', ms: 4400 }
    );
    if (!yard && G().ribbon) delete G().ribbon[e.b];
    if (!W.scene.inside) W.confetti(480, 120, 24);
  };
  P.landNews = e => {
    let [a, b] = D.LANDSAY[e.id];
    const w = ['keith', 'maureen'].filter(k => G().beats[k]).map(S.nm);
    if (e.id === 'meadow')
      b +=
        w.length > 1
          ? WORDS.sites.haveBroughtRakesList(UI.list(w))
          : w.length
            ? WORDS.sites.hasBroughtARake(w[0])
            : WORDS.sites.youCouldPullA;
    W.refresh();
    M.builders();
    UI.toast(a + ' ' + b, { pic: 'gate', cls: 'good', ms: 5200, sound: 'yes' });
  };
  void row;
  void cap;
  void low;
  void INK;
  void min;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
