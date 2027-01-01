/* The Lucky Lop: the people who help. Who is in today, where they are working, and what they have to say. The rules decide what gets done; this shows it */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    D = globalThis.LD,
    S = globalThis.Sim,
    { random, max, min } = Math,
    G = () => M.g;
  const id = k => 'h_' + k;
  const pick = a => a[(random() * a.length) | 0],
    pens = g => g.pens.filter(p => p.id !== 'ivy' && !S.isQuar(p.id) && S.inPen(g, p).length);
  /* the places somebody goes while doing a job: x, y, which way they face, what they do, for how long */
  const places = (g, h) => {
    const nth = max(0, g.help.indexOf(h)),
      at = (p, act, t) => {
        const [x, y] = W.penAt(p.id).at;
        return [x + [-30, 24, -4][nth % 3] + random() * 6, y + 2 + (nth % 2) * 5, 'u', act, t];
      },
      l = pens(g),
      o = W.PLACE;
    if (h.duty === 'am' || h.duty === 'pm')
      return [...l.map(p => at(p, 'tend', 2.6)), [o.heap[0] - 24, o.heap[1] + 2, 'u', 'tend', 2]];
    if (h.duty === 'eyes') return l.length ? l.map(p => at(p, 'sit', 5)) : [[o.sign[0] + 34, o.sign[1], 'd', '', 5]];
    if (h.duty === 'sit') {
      const r = g.rab
          .filter(r => !r.kits && !S.away(r) && !r.q && !S.isQuar(r.pen) && r.pen !== 'X')
          .sort((a, b) => a.hearts - b.hearts)[0],
        p = r && S.pen(g, r.pen);
      return p ? [at(p, 'sit', 16)] : [[o.bench[0] - 34, o.bench[1] + 2, 'd', '', 9]];
    }
    if (h.duty === 'garden')
      return [
        [o.heap[0] - 26, o.heap[1] + 4, 'u', 'tend', 4],
        [812, 424, 'r', 'tend', 3],
        ...(g.own.greensbed ? [[o.bed[0] - 20, o.bed[1] + 4, 'u', 'tend', 5]] : []),
        ...(g.own.garden ? [[700, 472, 'u', 'tend', 4]] : [])
      ];
    if (h.duty === 'stall')
      return g.own.shop
        ? [
            [118, 520, 'd', '', 7],
            [104, 522, 'r', 'wave', 2]
          ]
        : [
            [96, 262, 'd', '', 6],
            [118, 262, 'l', 'tend', 3]
          ];
    if (h.duty === 'drive')
      return g.own.van
        ? [
            [214, 516, 'r', '', 8],
            [286, 516, 'l', 'tend', 3]
          ]
        : [[92, 262, 'd', '', 9]];
    return [
      [330, 178, 'u', '', 6],
      [322, 180, 'u', 'tend', 3]
    ];
  };
  const brain = (n, dt) => {
    n.wait = (n.wait || 0) - dt;
    if (n.wait > 0) return;
    const h = S.helper(G(), n.k);
    if (!h || n.meet) return;
    n.act = '';
    const l = places(G(), h);
    if (!l.length) return;
    n.i = ((n.i ?? G().help.indexOf(h) * 2) + 1) % l.length;
    const [x, y, d, act, t] = l[n.i];
    W.walk(n, x, y, () => {
      n.dir = d;
      n.act = act;
      n.wait = t * (0.7 + random() * 0.7);
    });
  };
  const here = h => {
    const g = G(),
      t = S.HOURS[h.duty];
    return (
      !!t &&
      h.home !== g.day &&
      !S.halfBusy(g, h.k) &&
      g.min >= t[0] &&
      g.min < t[1] &&
      !(h.duty === 'stall' && !g.own.shop && (S.wd(g.day) !== 6 || g.min > 600)) &&
      !(h.duty === 'stall' && g.plan && g.plan.day === g.day && g.plan.k !== 'night' && g.min >= 615 && g.min < 780)
    );
  };
  const leave = n => {
    if (n.leaving) return;
    n.leaving = 1;
    n.chat = null;
    n.act = '';
    if (n.where !== W.scene.id || n.where === 'office') {
      W.gone(n.name);
      return;
    }
    W.walk(n, 60, 234, () => {
      n.ghost = 1;
      n.path = [[-14, 232]];
      n.then = () => W.gone(n.name);
    });
  };
  /* bring in whoever should be here, send home whoever should not. now: put them straight at work, for the start of the day or after loading */
  M.staff = now => {
    const g = G();
    if (!g || UI.onTitle || g.opening < 9 || M.ending) return;
    for (const h of g.help) {
      const nm = id(h.k),
        old = W.npc(nm),
        office = h.duty === 'desk';
      if (old && (old.duty !== h.duty || !here(h))) {
        if (now) W.gone(nm);
        else leave(old);
        if (!now) continue;
      } else if (old) continue;
      if (!here(h)) continue;
      const l = places(g, h),
        s = l[(g.day + g.help.indexOf(h) * 2) % l.length] || [480, 250, 'd', '', 3],
        walk = !now && !office && W.scene.id === 'yard' && g.min - S.HOURS[h.duty][0] < 15,
        n = W.person(
          nm,
          D.PEOPLE[h.k],
          walk ? -8 : office && !now ? 250 : s[0],
          walk ? 232 : office && !now ? 236 : s[1],
          office ? 'office' : 'yard'
        );
      n.k = h.k;
      n.duty = h.duty;
      n.sp = 62;
      n.brain = brain;
      n.dir = s[2];
      n.act = walk ? '' : s[3];
      n.wait = walk ? 0 : 2 + random() * 4;
      n.chat = () => M.chat(h.k);
      if (walk) {
        n.ghost = 1;
        n.path = [[64, 232]];
        n.then = () => {
          n.ghost = 0;
          n.wait = 0;
        };
      }
    }
    for (const n of [...W.npcs]) if (n.name.startsWith('h_') && !S.helper(g, n.k)) W.gone(n.name);
  };
  /* somebody has finished a pen */
  M.didPen = (k, pen) => {
    if (!W.scene || (pen === 'Q') !== !!W.scene.inside) return;
    const [x, y] = W.penAt(pen).top;
    W.sparks(x, y + 8, 6, ['#8ccb5d', '#ffd400', '#fff6df']);
  };
  /* a word with a helper. Worth having: they notice things, and they like being asked */
  M.chat = async k => {
    const g = G(),
      h = S.helper(g, k),
      n = W.npc(id(k));
    if (!h || UI.busy()) return;
    if (n) {
      n.dir = W.player.x >= n.x ? 'r' : 'l';
      n.path = null;
      n.then = null;
      n.act = '';
      n.wait = 2;
      n.say = 1;
      W.player.dir = W.player.x >= n.x ? 'l' : 'r';
    }
    const why = D.DUTY[h.duty].n,
      told = S.helpTell(g, k);
    if (h.mood < 38) {
      const v = await UI.talk(
        k,
        D.TIRED[k],
        [
          [WORDS.staff.haveADayOff, WORDS.staff.backAtTheSame],
          [WORDS.staff.canYouManage, WORDS.staff.theyWillTry]
        ],
        { why }
      );
      if (v === 0) {
        S.setDuty(g, k, 'off');
        UI.toast(S.nm(k) + WORDS.staff.hasADayOff, { pic: 'mug', cls: 'good' });
        M.staff();
      }
      M.save();
      return;
    }
    const w = told ? null : S.word(g, k);
    h.said = (h.said || 0) + 1;
    const v = await LL.Panels.company(
      k,
      told
        ? [
            D.TELL[h.said % D.TELL.length].replace('{r}', S.rabbit(g, told.id).name),
            /* what they'd be like to live with is said the way it is on their card */
            told.t || `${told.w} ${WORDS.bond.wants(D.MATE[S.rabbit(g, told.id).mate])}`
          ]
        : w.t,
      w && w.a ? w.a.map(a => [a[1], D.TONE[a[0]]]) : null,
      { why }
    );
    /* they have asked you something. What you say cheers them up, or it does not */
    if (w && w.a && v >= 0) {
      await UI.talk(k, S.answer(g, k, w, v), null, { why });
    }
    if (told) {
      A.play('heart');
      UI.toast(WORDS.staff.somethingNewAboutName(S.rabbit(g, told.id).name), { pic: 'paw', cls: 'good' });
    }
    M.save();
  };

  /* shoppers, when the shop is open: in through the gate, a look round, and out again with a bag */
  let next = 6;
  const shopper = dt => {
    const g = G();
    if (!g.own.shop || W.scene.id !== 'yard' || (W.calm && random() < 0.5)) return;
    const h = S.on(g, 'stall');
    if (!h || !here(h) || W.npc('shopper')) return;
    if ((next -= dt) > 0) return;
    next = 9 + random() * 16;
    const n = W.person('shopper', M.famLook((random() * 26) | 0), -8, 236);
    n.ghost = 1;
    n.sp = 66;
    n.path = [
      [92, 238],
      [95, 300],
      [94, 410],
      [112, 522],
      [140 + random() * 18, 524]
    ];
    n.then = () => {
      n.dir = 'u';
      n.wait = 0;
      setTimeout(() => {
        if (!W.npcs.includes(n)) return;
        n.carry = W.spr('bagc', () =>
          LL.thing(12, 14, p => {
            p.rect(1, 4, 10, 9, '#ee4630');
            p.rect(1, 4, 10, 1, '#ff8a6e');
            p.rect(3, 1, 1, 4, '#fff6df');
            p.rect(8, 1, 1, 4, '#fff6df');
            p.oval(6, 9, 2, 1.6, '#fff6df');
          })
        );
        n.path = [
          [112, 522],
          [94, 410],
          [95, 300],
          [92, 238],
          [-14, 236]
        ];
        n.then = () => W.gone('shopper');
      }, 2600);
    };
  };
  let t = 0;
  M.staffTick = dt => {
    shopper(dt);
    if ((t += dt) < 0.5) return;
    t = 0;
    M.staff();
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
