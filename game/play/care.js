/* The Lucky Lop: one rabbit at a time. The pen card, getting to know them, the vet, moving, making friends, foster homes */
(LL => {
  const P = LL.Panels,
    UI = LL.UI,
    W = LL.World,
    A = LL.Audio,
    M = LL.Main,
    D = globalThis.LD,
    S = globalThis.Sim,
    { pic, bunny, hearts, bar, gbp, prog } = UI,
    { tickRow, btn, row, chip, pips, dur, cap, when, stage, kindOf, once } = P.h;
  const G = () => M.g,
    who = l => M.who(l),
    both = r => [r, S.partner(G(), r)].filter(Boolean),
    low = LL.UI.low,
    feel = v =>
      v < 35 ? 'Poorly' : v < 55 ? 'Low' : v < 75 ? WORDS.care.allRight : v < 90 ? 'Happy' : WORDS.care.veryHappy;
  P.penName = id =>
    ({
      Q: WORDS.care.theQuarantinePen,
      N: WORDS.care.theNewArrivals,
      X: WORDS.care.theSpareCrate,
      ivy: WORDS.care.ivysCorner
    })[id] || 'Run ' + (1 + ['A', 'B', 'C', 'D', 'E'].indexOf(id));

  /* ---------- a pen and who is in it: how they are, who they are, what next ---------- */
  const WATCH = [
    [WORDS.care.nIsLoafingAll, 'loaf'],
    [WORDS.care.nIsMovingThe, 'munch'],
    [WORDS.care.nIsWashingP, 'wash'],
    [WORDS.care.nIsWatchingA, 'stand'],
    [WORDS.care.nIsChewing, 'munch'],
    [WORDS.care.nIsLookingAt, 'front'],
    [WORDS.care.nHasFloppedOver, 'flop'],
    [WORDS.care.nIsSittingIn, 'rack'],
    [WORDS.care.nIsAsleepS, 'nap'],
    [WORDS.care.nLooksVeryPleased, 'happy']
  ]; /* what they are doing, and how the picture shows it */
  const doing = (g, r, i) =>
      r.kits || (r.sign && !r.sign.seen) || r.ill || r.rest > 0
        ? null
        : (w => (w[1] === 'happy' && (r.well < 85 || r.hearts < 3) ? WATCH[0] : w))(
            (L => L[(g.day * 5 + r.name.length + i * 2 + (typeof r.id === 'number' ? r.id * 3 : 0)) % L.length])([
              ...WATCH,
              ...((D.WATCH2 && D.WATCH2[r.trait]) || [])
            ])
          ),
    posed = (g, r, i) => {
      const w = doing(g, r, i);
      return w
        ? w[1]
        : r.kits
          ? 'loaf'
          : r.sign && !r.sign.seen
            ? { gut: 'half', chest: 'half', drops: 'half', ears: 'front', flies: 'front' }[r.sign.k] || 'side'
            : 'half';
    };
  const seeing = (g, r, i) =>
    S.say(
      r.kits
        ? WORDS.care.nIsInThe
        : r.sign && !r.sign.seen
          ? D.SIGNS[r.sign.k].see
          : r.ill
            ? MEND(r)
            : r.rest > 0
              ? WORDS.care.nIsRestingAnd
              : doing(g, r, i)[0],
      r
    );
  P.h.seeing = seeing;
  /* the small plate on each run */ P.h.plate = (g, id) => {
    const l = (S.pen(g, id) || {}).was || [];
    return l.length ? ` <span class="plateline">${WORDS.care.thePlateOnThis(UI.list(l.slice(-6)))}</span>` : '';
  };
  P.pen = (id, tab = 'now') => {
    if (id === 'ivy') return P.ivy();
    const g = G();
    let p = S.pen(g, id),
      cur = 0;
    if (!p) return;
    if (!S.inPen(g, p).length) return P.empty(id);
    const h = UI.open({ title: '', icon: 'paw', w: 50, html: '', on: {} });
    /* on a tablet it goes at the side, and a tap on another run turns to whoever's in there */
    LL.Side.put(h, id, v => {
      p = S.pen(g, v);
      cur = 0;
      tab = 'now';
      show();
    });
    const need = (ok, t) => chip(pic(ok ? 'tick' : 'cross') + t, ok ? 'good' : '');
    const now = l => {
      if (l.some(r => r.q)) return P.h.notebook(l.find(r => r.q));
      const why = l.map(r => S.ready(g, r)),
        any = t => why.some(w => w.includes(t)),
        one = l[0],
        away = l.find(r => r.away),
        wel = Math.min(...l.map(r => r.well)),
        /* they've eaten and they've slept, but nobody's happy who isn't speaking to their friend */
        cross = l.some(r => r.edge > g.day || (S.wobOf(g, r) || {}).w > 1),
        b = S.bondOf(g, one.id),
        tip = l.find(r => r.sign && !r.sign.seen && r.sign.tip);
      let t = `<div class="line2"><span class="grow">${WORDS.care.trustsPeople}</span>${hearts(Math.min(...l.map(r => r.hearts)))}</div>${l.some(r => r.ill) ? '' : `<div class="line2"><span class="grow">Feeling: <span class="${wel < 55 || cross ? 'bad-t' : 'good-t'}">${cross && wel >= 55 ? WORDS.care.unsettled : low(feel(wel))}</span></span>${bar(cross ? Math.min(wel, 50) : wel)}</div>`}`;
      for (const r of l.filter(r => r.ill)) {
        const I = D.ILL[r.ill.k],
          n = S.illDays(g, r);
        t += `<div class="card ${r.ill.vet ? '' : 'bad'}"><div class="line2"><b class="grow">${l.length > 1 ? r.name + ': ' + low(I.n) : I.n}</b><span>${r.ill.vet ? (n > 1 ? n + WORDS.care.daysToGo : WORDS.care.betterTomorrow) : WORDS.care.needsTheVet}</span></div>${prog(I.days - Math.max(0, r.ill.left), I.days)}<p class="soft-t">${S.say(I.d, r)}</p></div>`;
      }
      {
        const o = l.find(r => S.isOut(g, r));
        if (o) t += `<p class="good-t">${WORDS.care.outInThePlay(who(l), l.length > 1 ? 'are' : 'is')}</p>`;
        else if (S.cotNew(g).some(r => l.includes(r))) t += `<p class="good-t">${WORDS.care.aFirstQuietNight}</p>`;
      }
      for (const r of l)
        if (r.edge > g.day) t += `<p class="bad-t">${WORDS.bond.isOnEdge(r.name, S.dayName(r.edge))}</p>`;
      if (tip)
        t += `<p class="bad-t">${tip.sign.tip === 'you' ? WORDS.level.yourEyesMore(tip.name) : WORDS.care.isWorriedAboutCheck(tip.sign.tip, tip.name)}</p>`;
      if (S.wobOf(g, one)) t += row('tie', '', WORDS.ties.theirPage, P.tieSay(one), '', { pic: 'heart0', c: '' });
      if (b) {
        const o = S.rabbit(g, b.a === one.id ? b.b : b.a);
        t += `<div class="card line2">${pic('heart2')}<span class="grow">${WORDS.care.makingFriendsWithA(o ? o.name : '?')}<br><span class="soft-t">${D.BONDSAY[S.bondStage(b)]}</span></span></div>`;
      }
      if (away && away.back)
        return (
          t +
          `<p class="good-t">${
            away.away === 'own'
              ? S.say(WORDS.care.theirFamilyIsComing(when(away.back)), away)
              : WORDS.care.onlyStaying(away.name, when(away.back))
          }</p>`
        );
      if (away) {
        const a = g.apps.find(a => a.id === away.away) || {};
        return (
          t +
          `<p class="good-t">${WORDS.care.aFamilyTheyCome(who(l), l.length > 1 ? 'have' : 'has', when(a.when || g.day + 1))}</p>`
        );
      }
      if (one.kits) return t + `<p>${WORDS.care.babiesFirstTheRest}</p>`;
      if (!why.some(w => w.length)) return t + `<p class="good-t">${WORDS.care.readyForANew}</p>`;
      return (
        t +
        (l.some(r => r.ill && !r.ill.vet)
          ? ''
          : `<div class="chips"><span class="soft-t">${WORDS.care.beforeANewHome}</span>${need(!any(WORDS.care.needsTheVet) && !any(WORDS.care.restingAfterTheVet), any(WORDS.care.restingAfterTheVet) ? WORDS.care.restingAfterTheVet : WORDS.care.jabsAndNeutering)}${need(!any(WORDS.care.needsMoreTrustIn), WORDS.care.threeHeartsOfTrust)}${need(!any(WORDS.care.needsBuildingUp) && !l.some(r => r.ill), WORDS.care.feelingWell)}${any(WORDS.ties.notGettingOn) ? need(0, WORDS.ties.gettingOn) : ''}</div>`)
      );
    };
    const about = l => {
      const r = l[cur],
        T = D.TRAITS[r.trait],
        k = r.know,
        L = S.lines(r),
        line = (i, ok, t, q) =>
          `<div class="line2" style="min-height:1.35em">${pic(i)}<span class="grow ${ok ? '' : 'soft-t'}">${ok ? t : q}</span></div>`,
        next = S.TALEAT[r.tale];
      return `<p>${k.t ? `<b>${T.n}.</b> ${T.d} <span class="soft-t">${S.say(T.fx, r)}.</span>` : S.say(WORDS.care.youDoNotKnow, r)}</p><div class="facts">${line(k.love ? 'heart4' : 'heart0', k.love, 'Loves ' + D.LOVES[r.love], 'Something ' + (r.sex === 'boy' ? 'he' : 'she') + ' loves')}${line('hot', k.fear, 'Dreads ' + D.FEARS[r.fear], 'Something ' + (r.sex === 'boy' ? 'he' : 'she') + ' dreads')}${line('hand', k.joy, 'Loves ' + S.joyIs(r), S.say(WORDS.joys.somethingSheLikes, r))}${
        r.pair
          ? line('people', 1, 'Has ' + (S.partner(g, r) || {}).name)
          : line(
              'people',
              P.h.likes(r).length,
              P.h
                .likes(r)
                .map((t, i) => (i ? low(t) : t))
                .join(', '),
              WORDS.bond.sitToFindOut(r.sex === 'boy' ? "he's" : "she's")
            )
      }</div>${S.joySigns(r).length ? `<p class="soft-t">${WORDS.joys.soFar} ${S.joySigns(r).join(' ')}</p>` : ''}<hr><p class="soft-t">${cap(r.from)}${WORDS.care.hereForAB(g.day - r.day < 1 ? WORDS.care.oneDay : g.day - r.day + 1 + ' days', r.ever ? ' ' + D.ILL[r.ever].n + WORDS.care.forLife : '', r.spon ? WORDS.care.monthlySponsors + r.spon + '.' : '', P.h.plate(g, r.pen))}</p>${L.slice(
        0,
        r.tale
      )
        .map((x, i) => `<blockquote>${S.taleLine(g, r, i)}</blockquote>`)
        .join('')}${k.five ? `<blockquote>${S.fiveIs(r)}</blockquote>` : ''}${
        (r.notes || []).length
          ? `<p class="soft-t">${WORDS.newcomers.whatYouWrote} ${[...new Set(r.notes.map(n => S.noteText(g, r, n)))]
              .slice(0, 3)
              .join(' ')}</p>`
          : ''
      }${r.tale < 3 ? `<p class="soft-t">${WORDS.care.itTakesTrustAbout(r.tale ? WORDS.care.thereIsMoreTo : S.say(WORDS.care.sHasAStory, r), next > 3 ? 'four' : next > 2 ? 'three' : 'two')}</p>` : k.five || r.away ? '' : `<p class="soft-t">${S.say(WORDS.joys.oneMoreThing, r)}</p>`}`;
    };
    const plans = l => {
      const r = l[0],
        b = S.bondOf(g, r.id),
        o = [],
        nm = who(l);
      o.push(
        row('move', '', WORDS.care.moveToAnotherPen, '10 minutes', r.kits ? WORDS.care.notWhileTheBabies : '', {
          pic: 'house'
        })
      );
      if (r.pair && l.length > 1)
        o.push(
          row('tie', '', WORDS.ties.theirPage, P.tieSay(r), '', {
            pic: S.wobOf(g, r) ? 'heart0' : 'heart4',
            c: S.wobOf(g, r) ? '' : 'soft'
          })
        );
      if (g.ch > 1 && !r.pair)
        o.push(
          b
            ? row('bond', '', 'Meet ' + S.rabbit(g, b.a === r.id ? b.b : b.a).name, D.BONDSAY[S.bondStage(b)], '', {
                pic: 'heart2'
              })
            : row('mate', '', WORDS.care.findAFriend, WORDS.care.twoFriendsNeedOnly, S.bondNo(g, r), { pic: 'heart2' })
        );
      if (g.foster.length) {
        const no = g.foster.map(f => S.fosterNo(g, r, f));
        o.push(
          row(
            'foster',
            '',
            WORDS.care.aFosterHome,
            WORDS.care.freesThisPenThey,
            no.every(x => x) ? (no.length > 1 ? WORDS.care.noFosterHomeIs : no[0]) : '',
            { pic: 'people' }
          )
        );
      }
      if (g.ivy.lv >= 5 && !r.q)
        o.push(
          row(
            'guard',
            '',
            g.guard === r.id ? WORDS.care.ivySitsBy + r.name + WORDS.care.atNight : WORDS.care.askIvyToSit + r.name,
            g.guard === r.id ? WORDS.care.tapToStop : WORDS.care.moreTrustEveryNight,
            '',
            { pic: 'paw', c: g.guard === r.id ? '' : 'soft' }
          )
        );
      if (g.ch > 1)
        o.push(
          row(
            'pass',
            '',
            'Send ' + nm + WORDS.care.toAnotherRescue,
            WORDS.care.oneFavourYouHave(g.fav),
            S.transferNo(g, r),
            { pic: 'carrier', s: 0.45 }
          )
        );
      return o.join('') + (g.ch < 2 ? `<p class="soft-t">${WORDS.care.thereWillBeMore}</p>` : '');
    };
    const show = keep => {
      const l = S.inPen(g, p);
      if (!l.length) return h.close();
      cur = Math.min(cur, l.length - 1);
      const one = l[0],
        /* somebody who needs Rebecca, or the groomer, and you know it */
        ail = l.find(r => !r.q && S.ails(r).some(x => x.a === 'ill' || x.o.told)),
        sick = !ail && l.find(r => r.sign && r.sign.seen),
        J = S.vetJob(g, one),
        nu = l.some(r => r.q),
        need = !ail && !!J.c && !one.kits,
        no = need ? S.vetCan(g, one) : '';
      h.set({
        title: who(l),
        icon: 'paw',
        keep,
        help: tab === 'plans' ? 'room' : tab === 'about' ? 'know' : nu ? 'notes' : 'ready',
        nobox: tab === 'about',
        head: `<span>${P.penName(p.id)}</span>`,
        html: `<div class="cols"><div class="gap"><div class="stage tight"></div>${tab === 'about' && l.length > 1 ? `<div class="tabs" style="margin:0">${l.map((x, i) => `<button data-a="cur" data-v="${i}" class="grow ${i === cur ? 'on' : ''}">${x.name}</button>`).join('')}</div>` : ''}<p>${l.length > 1 && S.wobOf(g, one) ? P.tieLine(one) : (nu ? l.slice(0, 1) : l).map((r, i) => seeing(g, r, i)).join(' ')}</p><div class="chips">${(nu && l.length > 1 ? [] : l).map(r => (r.know.t ? chip(l.length > 1 ? r.name + ': ' + low(D.TRAITS[r.trait].n) : D.TRAITS[r.trait].n) : chip(l.length > 1 ? r.name + ': ?' : WORDS.care.notSureYet, 'none'))).join('')}${l.length > 1 ? (nu ? chip(WORDS.newcomers.theyCameTogether) : S.wobOf(g, one) ? chip(P.tieSay(one), 'bad') : chip(WORDS.care.bestFriends, 'good')) : chip(one.sex === 'boy' ? 'Boy' : 'Girl')}${l.some(r => r.old) ? chip('Old') : ''}${l.some(r => r.ever) ? chip(WORDS.care.extraCareForLife, 'bad') : ''}</div></div><div class="gap"><div class="tabs" style="margin:0">${[
          ['now', 'Today'],
          ['about', 'About'],
          ['plans', 'Plans']
        ]
          .map(([k, n]) => `<button data-a="tab" data-v="${k}" class="grow ${tab === k ? 'on' : ''}">${n}</button>`)
          .join('')}</div>${tab === 'now' ? now(l) : tab === 'about' ? about(l) : plans(l)}</div></div>`,
        foot:
          tab === 'plans'
            ? ''
            : (ail ? btn('ring', WORDS.poorly.ringRebecca, '', 'red', `data-v="${ail.id}"`) : '') +
              (sick ? btn('treat', 'Treat ' + sick.name, '', 'red', `data-v="${sick.id}"`) : '') +
              (need
                ? btn(
                    'vet',
                    nu ? WORDS.newcomers.toTheVets : 'Vet',
                    no ? low(no) : nu ? '' : gbp(J.c),
                    '',
                    no ? 'disabled' : ''
                  )
                : '') +
              (nu ? [] : l)
                .map(r =>
                  btn(
                    'look',
                    l.length > 1 ? 'Check ' + r.name : WORDS.care.checkOver,
                    l.length > 1 ? '' : '10 min',
                    'soft',
                    `data-v="${r.id}"`
                  )
                )
                .join('') +
              (S.tool(g, 'brush') && l.some(r => !S.brushNo(g, r)) ? btn('comb', 'Brush', '12 min', 'soft') : ''),
        on: {
          tab(v) {
            tab = v;
            show();
          },
          cur(v) {
            cur = +v;
            show(1);
          },
          ring(v) {
            h.close();
            P.ring(v);
          },
          comb() {
            h.close();
            P.brush(l.filter(r => !S.brushNo(g, r)).map(r => r.id));
          },
          look(v) {
            h.close();
            P.look(v);
          },
          treat(v) {
            h.close();
            P.treat(v);
          },
          vet() {
            P.trip(one, h, show);
          },
          move() {
            P.move(one, h, show);
          },
          mate() {
            P.mates(one, h, show);
          },
          tie() {
            P.tie(one.id, h, show);
          },
          bond() {
            P.bond(S.bondOf(g, one.id), h, show);
          },
          foster() {
            P.fosterPick(one, h, show);
          },
          guard() {
            g.guard = g.guard === one.id ? null : one.id;
            A.play('purr');
            show(1);
          },
          async pass() {
            const v = await UI.ask(
              'Send ' + who(l) + WORDS.care.toAnotherRescue2,
              WORDS.care.theyWillBeLooked,
              [[WORDS.care.sendThem, WORDS.care.usesAFavour, 'red'], [WORDS.care.keepThemHere]],
              { pic: `<p class="mid">${bunny(one, 'back', 1.5)}</p>` }
            );
            if (v !== 0) return;
            S.transfer(g, one);
            h.close();
            W.min = Math.max(W.min, g.min - 30);
            M.save();
          }
        }
      });
      if (!h.pan.style.minHeight) h.pan.style.minHeight = `min(${h.pan.offsetHeight}px, 100%)`;
      const st = stage(h.pan.querySelector('.stage'), l, kindOf(one));
      st.pose = l.map((r, i) => posed(g, r, i));
      if (S.wobOf(g, one) && l.length > 1) P.tieSit(st, S.wobOf(g, one).w);
    };
    show();
    return h;
  };
  /* an empty pen, and who might need it */
  P.empty = id => {
    const g = G(),
      p = S.pen(g, id),
      kept = g.booked.some(b => b.pen === id),
      o = [];
    if (kept) return UI.tell(WORDS.care.cleanAndReadySomebody);
    if (p.spare) return UI.tell(WORDS.care.theSpareCrateFine);
    const gone = g.rab.filter(r => r.was === id && S.away(r));
    if (gone.length) return UI.tell(WORDS.ties.keptWhile(who(gone)));
    if (g.list.length)
      o.push(row('list', '', WORDS.care.ringTheWaitingList, g.list.length + ' waiting', S.listNo(g), { pic: 'phone' }));
    if (g.big && g.big.left)
      o.push(
        row(
          'big',
          '',
          WORDS.care.fetchTwoOfThe,
          g.big.left + (g.big.left > 1 ? ' pairs' : ' pair') + ' still there',
          S.bigNo(g),
          { pic: 'carrier', s: 0.45 }
        )
      );
    if (g.rab.some(r => S.foster(r)))
      o.push(row('foster', '', WORDS.care.bringSomebodyBackFrom, '', '', { pic: 'people' }));
    const mv = g.rab.filter(r => !S.away(r) && !S.moveNo(g, r, id) && (!r.pair || r.id < r.pair));
    if (mv.length) o.push(row('move', '', WORDS.care.moveSomebodyInHere, '10 minutes', '', { pic: 'house' }));
    if (!o.length) return UI.tell(g.ch > 4 ? WORDS.care.cleanReadyAndNot : WORDS.care.cleanEmptyAndReady);
    const h = UI.open({
      title: P.penName(id),
      help: 'room',
      icon: 'house',
      w: 32,
      html: `<div class="gap"><p>${WORDS.care.cleanEmptyAndReadyPlate(P.h.plate(g, id))}</p>${o.join('')}</div>`,
      on: {
        list() {
          h.close();
          P.computer('list');
        },
        big() {
          h.close();
          P.computer('big');
        },
        foster() {
          h.close();
          P.computer('foster');
        },
        move() {
          h.set({
            title: WORDS.care.whoMovesTo + low(P.penName(id)) + '?',
            help: 'room',
            icon: 'house',
            html: `<div class="list">${mv.map(r => row('go', r.id, who(both(r)), 'From ' + low(P.penName(r.pen)), '', { end: bunny(r, 'side', 0.7) })).join('')}</div>`,
            on: {
              go(v) {
                S.moveTo(g, S.rabbit(g, v), id);
                h.close();
                M.save();
              }
            }
          });
        }
      }
    });
    LL.Side.put(
      h,
      id,
      v => {
        h.close();
        P.pen(v);
      },
      1
    );
  };

  /* something there's a word for, and now you know it */
  const newWord = (g, q, r) =>
    q.ph && !q.other && S.learnWord(g, q.ph, r)
      ? `<br><span class="know1">${pic('talk', 0.8)} ${WORDS.newcomers.inYourPhrasebook(D.PHRASE[q.ph].n)}</span>`
      : '';

  /* the part worth sitting still for: something new about somebody */
  P.learned = (r, o) => {
    const g = G(),
      T = D.TRAITS[r.trait],
      b = [],
      pal = S.partner(g, r),
      /* with a pair, it might be the other one who's telling you */
      by = (o.tale && S.rabbit(g, o.tale.id)) || r;
    if (o.first)
      b.push(
        `<div class="line2">${pic('paw')}<p class="grow"><span class="word">${T.n}.</span> ${T.d} <span class="soft-t">${S.say(T.fx, r)}.</span></p></div>`
      );
    if (o.learned)
      b.push(
        (o.learned.t
          ? `<div class="line2">${pic({ love: 'heart4', fear: 'hot' }[o.learned.k])}<p class="grow">${o.learned.t}</p></div>`
          : '') +
          (pal
            ? ''
            : `<div class="line2">${pic('people')}<p class="grow">${o.learned.w}${o.learned.k === 'mate' ? ` ${WORDS.bond.wants(D.MATE[r.mate])}` : ''}</p></div>`)
      );
    if (o.joy)
      b.push(
        `<div class="line2">${pic('hand')}<p class="grow">${S.say(WORDS.joys.youKnowNow, r).replace('{x}', S.joyIs(r))} <span class="soft-t">${WORDS.joys.anyDay}</span></p></div>`
      );
    if (o.five)
      b.push(
        `<blockquote class="new"><p class="big">${o.five}</p></blockquote><p class="soft-t">${WORDS.joys.thatsAll}</p>`
      );
    if (o.tale) {
      for (let i = 0; i < o.tale.n - 1; i++) b.push(`<blockquote class="soft-t">${S.taleLine(g, by, i)}</blockquote>`);
      b.push(`<blockquote class="new"><p class="big">${o.tale.t}</p></blockquote>`);
    }
    setTimeout(() => A.play(o.tale ? 'trophy' : 'good'), 120);
    const h = UI.open({
        title: o.five
          ? WORDS.joys.allFive
          : o.tale
            ? S.own(by.name).replace(/^./, c => c.toUpperCase()) + ' story'
            : WORDS.care.gettingToKnow + r.name,
        icon: o.tale ? 'talk' : 'heart4',
        w: 46,
        html: `<div class="cols"><div class="gap"><div class="stage"></div><div class="line2"><span class="grow">${WORDS.care.trustsPeople}</span>${hearts(r.hearts)}</div></div><div class="gap">${b.join('')}${pal ? `<p class="soft-t">${WORDS.care.wasListeningName(pal.name)}</p>` : ''}</div></div>`,
        foot: btn('close', o.tale && o.tale.n > 2 ? WORDS.care.stayABitLonger : WORDS.care.iWillRememberThat)
      }),
      st = stage(h.pan.querySelector('.stage'), [r], kindOf(r));
    st.all(o.tale && o.tale.n < 3 ? 'loaf' : 'happy');
    st.love(o.tale ? 8 : 4);
    return h.wait;
  };

  /* ---------- a trip to the vet ---------- */
  P.trip = (r, h, back) => {
    if (r.q) return P.firstTrip(r, h, back);
    if (S.vetJob(G(), r).ill) {
      h.close();
      return P.ring(r.id);
    }
    const g = G(),
      l = both(r),
      J = S.vetJob(g, r),
      t = S.vetTime(g, r),
      dr = S.on(g, 'drive'),
      no = S.vetCan(g, r),
      go = async () => {
        h.close();
        let q;
        const act = () => {
          q = S.vetGo(g, r.id);
        };
        if (dr || S.away(r)) {
          M.cut = 1;
          await M.fade(1);
          A.play('door');
          act();
          W.min = g.min;
          W.refresh();
          await UI.wait(250);
          await M.fade(0);
          M.cut = 0;
        } else await LL.Away.trip(S.has(g, 'van'), act, { stop: LL.Away.vetStop(r, l) });
        A.play('spend');
        UI.toast(`${who(l)}: ${q.rest ? WORDS.care.homeAndResting : WORDS.care.backHome}`, {
          pic: 'tick',
          cls: 'good',
          ms: 3400
        });
        if (q.rest && once('rest')) UI.toast(WORDS.care.checkTheStitchesEvery, { pic: 'heart4' });
        P.pop('home');
        M.save();
      };
    h.set({
      title: WORDS.care.aTripToThe,
      icon: 'carrier',
      help: 'vet',
      html: `<div class="row" style="align-items:flex-start"><div>${bunny(r, 'loaf', 1.5)}</div><div class="grow gap">${`<p class="big">${who(l)}: ${[l.some(x => !x.jabs) ? 'jabs' : '', l.some(x => !x.neut) ? 'neutering' : ''].filter(Boolean).join(' and ')}</p>${l.some(x => !x.neut) ? `<p>${WORDS.care.thenTwoDaysOf}</p>` : ''}`}${J.first ? `<p class="good-t">${WORDS.care.yourFirstOneIs}</p>` : ''}${l.length > 1 ? `<p class="soft-t">${WORDS.care.theyGoTogetherSo}</p>` : ''}<p class="soft-t">${WORDS.care.youWillBeBack(dr ? S.nm(dr.k) + WORDS.care.drivesSoItOnly + dur(t) : WORDS.care.itTakes + dur(t), S.clock(Math.min(S.END, g.min + t)))}</p>${no ? `<p class="bad-t">${no}.</p>` : P.h.leaves(J.c, 'p', 1)}</div></div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        '<span class="grow"></span>' +
        btn('go', WORDS.care.goNow, gbp(J.c), '', no ? 'disabled' : ''),
      on: { back: () => back(), go }
    });
  };

  /* ---------- who goes where ---------- */
  const MEND = r => (r.ill.vet ? D.ILL[r.ill.k].mend : '{n} ' + D.ILL[r.ill.k].seen + '.');
  /* what it's like to live there. While anybody lives in quarantine, nobody new can come */
  const penSay = (P.h.penSay = (p, r) => {
    const g = G(),
      T = r.know.t && r.trait;
    return S.isQuar(p.id)
      ? T === 'zoomy' || T === 'digger'
        ? r.name + WORDS.care.getsRestlessIndoorsAfter
        : S.say(WORDS.newcomers.nobodyNewThen, r)
      : p.spare
        ? WORDS.care.onlyForANight
        : WORDS.care.outsideWithRoomTo +
          ((g.own.shade || 0) > ['A', 'B', 'C', 'D', 'E'].indexOf(p.id) ? WORDS.care.inTheShade : '');
  });
  P.move = (r, h, back) => {
    const g = G(),
      l = both(r);
    h.set({
      title: 'Move ' + who(l),
      icon: 'house',
      help: 'room',
      html: `<div class="grid2">${g.pens
        .filter(
          p => p.id !== 'ivy' && !p.wait && (p.id !== 'N' || r.q) && (!p.spare || S.inPen(g, p).length || g.ch > 1)
        )
        .map(p =>
          row('go', p.id, P.penName(p.id), penSay(p, r), S.moveNo(g, r, p.id), {
            pic: S.isQuar(p.id) ? 'heart4' : 'house'
          })
        )
        .join(
          ''
        )}</div><p class="soft-t" style="margin-top:.4em">${WORDS.care.movingTakesA(S.away(r) ? (S.has(g, 'van') ? WORDS.care.aQuarterOfAn : WORDS.care.halfAnHour) : 'ten minutes')}</p>`,
      foot: btn('back', 'Back', '', 'soft'),
      on: {
        back: () => back(),
        go(v) {
          S.moveTo(g, r, v);
          h.close();
          M.save();
        }
      }
    });
  };
  P.fosterPick = (r, h, back) => {
    const g = G(),
      l = both(r);
    h.set({
      title: WORDS.care.aFosterHomeFor + who(l),
      icon: 'people',
      help: 'foster',
      html: `<p class="soft-t">${WORDS.care.theyGetBetterAnd}</p><div class="list" style="margin-top:.4em">${g.foster.map(f => row('go', f.id, f.n, D.LIMITS[f.lim][0], S.fosterNo(g, r, f), { pic: 'house' })).join('')}</div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        `<span class="grow right soft-t">${WORDS.care.takingThemTakesMinutes(S.has(g, 'van') ? 12 : 25)}</span>`,
      on: {
        back: () => back(),
        go(v) {
          S.fosterGo(g, r, S.fosterOf(g, v));
          h.close();
          M.save();
        }
      }
    });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
