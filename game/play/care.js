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
    ({ Q: WORDS.care.theQuietPen, X: WORDS.care.theSpareCrate, ivy: WORDS.care.ivysCorner })[id] ||
    'Run ' + (1 + ['A', 'B', 'C', 'D', 'E'].indexOf(id));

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
    const g = G(),
      p = S.pen(g, id);
    if (!p) return;
    if (!S.inPen(g, p).length) return P.empty(id);
    let cur = 0;
    const h = UI.open({ title: '', icon: 'paw', w: 50, html: '', on: {} });
    const need = (ok, t) => chip(pic(ok ? 'tick' : 'cross') + t, ok ? 'good' : '');
    const now = l => {
      const why = l.map(r => S.ready(g, r)),
        any = t => why.some(w => w.includes(t)),
        one = l[0],
        away = l.find(r => r.away),
        wel = Math.min(...l.map(r => r.well)),
        b = S.bondOf(g, one.id),
        tip = l.find(r => r.sign && !r.sign.seen && r.sign.tip);
      let t = `<div class="line2"><span class="grow">${WORDS.care.trustsPeople}</span>${hearts(Math.min(...l.map(r => r.hearts)))}</div>${l.some(r => r.ill) ? '' : `<div class="line2"><span class="grow">Feeling: <span class="${wel < 55 ? 'bad-t' : 'good-t'}">${low(feel(wel))}</span></span>${bar(wel)}</div>`}`;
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
      if (tip) t += `<p class="bad-t">${WORDS.care.isWorriedAboutCheck(tip.sign.tip, tip.name)}</p>`;
      if (b) {
        const o = S.rabbit(g, b.a === one.id ? b.b : b.a);
        t += `<div class="card line2">${pic('heart2')}<span class="grow">${WORDS.care.makingFriendsWithA(o ? o.name : '?')}<br><span class="soft-t">${D.BONDSAY[S.bondStage(b)]}</span></span>${pips(b.n, b.need)}</div>`;
      }
      if (away && away.back) return t + `<p class="good-t">${WORDS.care.onlyStaying(away.name, when(away.back))}</p>`;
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
          : `<div class="chips"><span class="soft-t">${WORDS.care.beforeANewHome}</span>${need(!any(WORDS.care.needsTheVet) && !any(WORDS.care.restingAfterTheVet), any(WORDS.care.restingAfterTheVet) ? WORDS.care.restingAfterTheVet : WORDS.care.jabsAndNeutering)}${need(!any(WORDS.care.needsMoreTrustIn), WORDS.care.threeHeartsOfTrust)}${need(!any(WORDS.care.needsBuildingUp) && !l.some(r => r.ill), WORDS.care.feelingWell)}</div>`)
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
      return `<p>${k.t ? `<b>${T.n}.</b> ${T.d} <span class="soft-t">${S.say(T.fx, r)}.</span>` : S.say(WORDS.care.youDoNotKnow, r)}</p><div class="facts">${line(k.love ? 'heart4' : 'heart0', k.love, 'Loves ' + D.LOVES[r.love], 'Something ' + (r.sex === 'boy' ? 'he' : 'she') + ' loves')}${line('hot', k.fear, 'Dreads ' + D.FEARS[r.fear], 'Something ' + (r.sex === 'boy' ? 'he' : 'she') + ' dreads')}${r.pair ? line('people', 1, 'Has ' + (S.partner(g, r) || {}).name) : line('people', k.mate, D.MATE[r.mate], WORDS.care.theSortOfFriend + (r.sex === 'boy' ? 'he' : 'she') + ' would like')}</div><hr><p class="soft-t">${cap(r.from)}${WORDS.care.hereForAB(g.day - r.day < 1 ? WORDS.care.oneDay : g.day - r.day + 1 + ' days', r.ever ? ' ' + D.ILL[r.ever].n + WORDS.care.forLife : '', r.spon ? WORDS.care.monthlySponsors + r.spon + '.' : '', P.h.plate(g, r.pen))}</p>${L.slice(
        0,
        r.tale
      )
        .map((x, i) => `<blockquote>${S.taleLine(g, r, i)}</blockquote>`)
        .join(
          ''
        )}${r.tale < 3 ? `<p class="soft-t">${WORDS.care.itTakesTrustAbout(r.tale ? WORDS.care.thereIsMoreTo : S.say(WORDS.care.sHasAStory, r), next > 4 ? 'four' : next > 2 ? 'three' : 'two')}</p>` : ''}`;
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
      if (g.ivy.lv >= 5)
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
        sick = l.find(r => r.sign && r.sign.seen),
        J = S.vetJob(g, one),
        need = !!(J.ill || J.c) && !one.kits,
        a = need ? S.vetCan(g, one) : '',
        no = a && S.vetCan(g, one, 1) ? a : '';
      h.set({
        title: who(l),
        icon: 'paw',
        keep,
        help: tab === 'plans' ? 'room' : tab === 'about' ? 'know' : 'ready',
        head: `<span>${P.penName(p.id)}</span>`,
        html: `<div class="cols"><div class="gap"><div class="stage tight"></div>${tab === 'about' && l.length > 1 ? `<div class="tabs" style="margin:0">${l.map((x, i) => `<button data-a="cur" data-v="${i}" class="grow ${i === cur ? 'on' : ''}">${x.name}</button>`).join('')}</div>` : ''}<p>${l.map((r, i) => seeing(g, r, i)).join(' ')}</p><div class="chips">${l.map(r => (r.know.t ? chip(l.length > 1 ? r.name + ': ' + low(D.TRAITS[r.trait].n) : D.TRAITS[r.trait].n) : chip(l.length > 1 ? r.name + ': ?' : WORDS.care.notSureYet, 'none'))).join('')}${l.length > 1 ? chip(WORDS.care.bestFriends, 'good') : chip(one.sex === 'boy' ? 'Boy' : 'Girl')}${l.some(r => r.old) ? chip('Old') : ''}${l.some(r => r.ever) ? chip(WORDS.care.extraCareForLife, 'bad') : ''}</div></div><div class="gap"><div class="tabs" style="margin:0">${[
          ['now', 'Today'],
          ['about', 'About'],
          ['plans', 'Plans']
        ]
          .map(([k, n]) => `<button data-a="tab" data-v="${k}" class="grow ${tab === k ? 'on' : ''}">${n}</button>`)
          .join('')}</div>${tab === 'now' ? now(l) : tab === 'about' ? about(l) : plans(l)}</div></div>`,
        foot:
          tab === 'plans'
            ? ''
            : (sick ? btn('treat', 'Treat ' + sick.name, '', 'red', `data-v="${sick.id}"`) : '') +
              (need
                ? btn('vet', 'Vet', no ? low(no) : gbp(J.c), J.ill && !no ? 'red' : '', no ? 'disabled' : '')
                : '') +
              l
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
              (S.tool(g, 'brush') && l.some(r => !S.brushNo(g, r)) ? btn('comb', 'Brush', '12 min', 'soft') : '') +
              btn('sit', WORDS.care.sitTogether, one.sat === g.day ? 'again' : '30 min'),
        on: {
          tab(v) {
            tab = v;
            show();
          },
          cur(v) {
            cur = +v;
            show(1);
          },
          comb() {
            h.close();
            P.brush(l.filter(r => !S.brushNo(g, r)).map(r => r.id));
          },
          sit() {
            h.close();
            P.sit(l.slice().sort((x, y) => S.knows(x) - S.knows(y) || x.hearts - y.hearts)[0].id);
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
    if (g.rab.some(S.away)) o.push(row('foster', '', WORDS.care.bringSomebodyBackFrom, '', '', { pic: 'people' }));
    const mv = g.rab.filter(r => !S.away(r) && !S.moveNo(g, r, id) && (!r.pair || r.id < r.pair));
    if (mv.length) o.push(row('move', '', WORDS.care.moveSomebodyInHere, '10 minutes', '', { pic: 'house' }));
    if (!o.length) return UI.tell(g.ch > 4 ? WORDS.care.cleanReadyAndNot : WORDS.care.cleanEmptyAndReady);
    const h = UI.open({
      title: P.penName(id),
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
  };

  /* ---------- sitting together: read what the rabbit is telling you ---------- */
  P.sit = async id => {
    const g = G(),
      r = S.rabbit(g, id),
      q = S.sit(g, id);
    let i = 0,
      right = 0,
      st;
    W.player.act = 'sit';
    W.player.actT = 0;
    const end = quiet => {
      h.close();
      const o = quiet ? S.sitQuiet(g, id) : S.sitDone(g, id, right);
      W.player.act = '';
      W.min = Math.max(W.min, g.min - 60);
      const b = W.buns[id];
      if (b && (right || quiet)) W.hearts(b.x, b.y - 20, right + 1);
      M.save();
      P.pop('sat', { n: r.name });
      const pal = S.partner(g, r);
      if (o.first || o.learned || o.tale) return P.learned(r, o);
      UI.toast(
        quiet
          ? WORDS.care.youSatWithFor(r.name)
          : right === 3
            ? WORDS.care.trustsYouALot(r.name)
            : right === 2
              ? WORDS.care.trustsYouMoreName(r.name)
              : right
                ? WORDS.care.trustsYouALittle(r.name)
                : WORDS.care.isNotSureAbout(r.name),
        { pic: 'heart' + (right + 1), cls: right > 1 || quiet ? 'good' : '' }
      );
      if (pal && right) UI.toast(pal.name + WORDS.care.wasWatchingAndAgrees, { pic: 'paw' });
    };
    const h = UI.open({ title: WORDS.care.sittingWith + r.name, icon: 'paw', w: 48, close: false, html: '', on: {} }),
      ON = {
        pick(v) {
          const a = q[i].a[+v];
          if (h.did) return;
          h.did = 1;
          if (a.ok) {
            right++;
            A.play('heart');
            st.love(5);
            st.all(q[i].worry ? 'loaf' : q[i].pose === 'flop' ? 'flop' : 'happy');
          } else {
            A.play('no');
            st.all('back');
          }
          h.pan.querySelectorAll('[data-a="pick"]').forEach((x, k) => {
            x.disabled = true;
            if (q[i].a[k].ok) {
              x.disabled = false;
              x.className = 'green';
              x.style.pointerEvents = 'none';
            } else if (+v === k) x.className = 'off';
            else x.remove();
          });
          h.pan.querySelector('.say').innerHTML =
            `<span class="${a.ok ? 'good-t' : 'bad-t'}">${a.ok ? '' : WORDS.care.notThat}</span>${S.say(q[i].w, r)}`;
          h.pan.querySelector('footer').innerHTML = btn(
            'next',
            i < q.length - 1 ? WORDS.care.carryOn : WORDS.care.getUp
          );
          h.pan.querySelector('footer button').focus({ preventScroll: true });
        },
        next() {
          if (++i < q.length) return show();
          end();
        },
        quiet() {
          end(1);
        }
      };
    const show = () => {
      h.did = 0;
      h.best = q[i].a.findIndex(a => a.ok);
      h.set({
        html: `<div class="cols"><div style="flex:1.25"><div class="stage"></div></div><div class="gap"><p class="big">${S.say(q[i].d, r)}</p><p class="say soft-t">${WORDS.care.whatDoYouDo}</p>${q[i].a.map((a, k) => btn('pick', S.say(a.t, r), '', 'soft', `data-v="${k}" data-q="none"`)).join('')}</div></div>`,
        foot:
          (i ? '' : btn('quiet', WORDS.care.justSitQuietly, WORDS.care.noQuestionsLessTrust, 'soft')) +
          `<span class="grow right soft-t">${WORDS.care.ofILength(i + 1, q.length)}</span>`,
        on: ON
      });
      st = stage(h.pan.querySelector('.stage'), [r], kindOf(r));
      st.all(q[i].pose || 'side');
      if (q[i].pose === 'hop1') st.jump = 1;
    };
    show();
  };
  /* the part worth sitting still for: something new about somebody */
  P.learned = (r, o) => {
    const g = G(),
      T = D.TRAITS[r.trait],
      b = [],
      pal = S.partner(g, r);
    if (o.first)
      b.push(
        `<div class="line2">${pic('paw')}<p class="grow"><span class="word">${T.n}.</span> ${T.d} <span class="soft-t">${S.say(T.fx, r)}.</span></p></div>`
      );
    if (o.learned)
      b.push(
        `<div class="line2">${pic({ love: 'heart4', fear: 'hot', mate: 'people' }[o.learned.k])}<p class="grow">${o.learned.t}</p></div>`
      );
    if (o.tale) {
      for (let i = 0; i < o.tale.n - 1; i++) b.push(`<blockquote class="soft-t">${S.taleLine(g, r, i)}</blockquote>`);
      b.push(`<blockquote class="new"><p class="big">${o.tale.t}</p></blockquote>`);
    }
    setTimeout(() => A.play(o.tale ? 'trophy' : 'good'), 120);
    const h = UI.open({
        title: o.tale
          ? S.own(r.name).replace(/^./, c => c.toUpperCase()) + ' story'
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
    const g = G(),
      l = both(r),
      J = S.vetJob(g, r),
      t = S.vetTime(g, r),
      dr = S.on(g, 'drive'),
      no = S.vetCan(g, r),
      late = g.ch > 1 ? S.vetCan(g, r, 1) : 'x',
      go = async later => {
        h.close();
        let q;
        const act = () => {
          q = S.vetGo(g, r.id, later);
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
        UI.toast(
          `${who(l)}: ${q.ill ? WORDS.care.seenByTheVet : q.rest ? WORDS.care.homeAndResting : WORDS.care.backHome}`,
          { pic: 'tick', cls: 'good', ms: 3400 }
        );
        if (q.later) UI.toast(WORDS.care.youOweTheVet(gbp(g.vet.tab), S.dayName(q.later)), { pic: 'coin' });
        if (q.rest && once('rest')) UI.toast(WORDS.care.checkTheStitchesEvery, { pic: 'heart4' });
        P.pop('home');
        M.save();
      };
    h.set({
      title: WORDS.care.aTripToThe,
      icon: 'carrier',
      help: 'vet',
      html: `<div class="row" style="align-items:flex-start"><div>${bunny(r, 'loaf', 1.5)}</div><div class="grow gap">${J.ill ? J.ill.map(x => `<p class="big">${x.name} ${S.say(D.ILL[x.ill.k].seen, x)}.</p><p>${WORDS.care.itShouldTakeAbout(S.say(D.ILL[x.ill.k].d, x), S.days(S.illDays(g, x)))}</p>`).join('') : `<p class="big">${who(l)}: ${[l.some(x => !x.jabs) ? 'jabs' : '', l.some(x => !x.neut) ? 'neutering' : ''].filter(Boolean).join(' and ')}</p>${l.some(x => !x.neut) ? `<p>${WORDS.care.thenTwoDaysOf}</p>` : ''}`}${J.first ? `<p class="good-t">${WORDS.care.yourFirstOneIs}</p>` : ''}${l.length > 1 ? `<p class="soft-t">${WORDS.care.theyGoTogetherSo}</p>` : ''}<p class="soft-t">${WORDS.care.youWillBeBack(dr ? S.nm(dr.k) + WORDS.care.drivesSoItOnly + dur(t) : WORDS.care.itTakes + dur(t), S.clock(Math.min(S.END, g.min + t)))}</p>${no ? `<p class="bad-t">${no}.</p>` : ''}</div></div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        '<span class="grow"></span>' +
        (late !== 'x' && S.vetLv(g) > 1
          ? btn('later', WORDS.care.payIn10Days, late ? low(late) : gbp(J.c), 'soft', late ? 'disabled' : '')
          : '') +
        btn('go', WORDS.care.goNow, gbp(J.c), '', no ? 'disabled' : ''),
      on: { back: () => back(), go: () => go(0), later: () => go(1) }
    });
  };

  /* ---------- who goes where ---------- */
  const MEND = r => (r.ill.vet ? D.ILL[r.ill.k].mend : '{n} ' + D.ILL[r.ill.k].seen + '.');
  P.move = (r, h, back) => {
    const g = G(),
      l = both(r),
      T = r.know.t && r.trait,
      say = p =>
        p.id === 'Q'
          ? T === 'zoomy' || T === 'digger'
            ? r.name + WORDS.care.getsRestlessIndoorsAfter
            : T === 'shy' || r.ill
              ? WORDS.care.quietJustRightFor + r.name
              : WORDS.care.quietIndoorsBestFor
          : p.spare
            ? WORDS.care.onlyForANight
            : WORDS.care.outsideWithRoomTo +
              ((g.own.shade || 0) > ['A', 'B', 'C', 'D', 'E'].indexOf(p.id) ? WORDS.care.inTheShade : '');
    h.set({
      title: 'Move ' + who(l),
      icon: 'house',
      help: 'room',
      html: `<div class="grid2">${g.pens
        .filter(p => p.id !== 'ivy' && !p.wait && (!p.spare || S.inPen(g, p).length || g.ch > 1))
        .map(p =>
          row('go', p.id, P.penName(p.id), say(p), S.moveNo(g, r, p.id), { pic: p.id === 'Q' ? 'heart4' : 'house' })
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

  /* ---------- making friends ---------- */
  const GUESS = {
    good: [WORDS.care.theyShouldGetOn, 'good-t'],
    maybe: [WORDS.care.itCouldGoEither, ''],
    hard: [WORDS.care.itWillTakeA, 'bad-t']
  };
  P.mates = (r, h, back) => {
    const g = G(),
      l = S.mates(g, r),
      full = g.bonds.length >= S.bondMax(g);
    h.set({
      title: WORDS.care.aFriendFor + r.name,
      icon: 'heart2',
      help: 'bond',
      html: `<p>${r.know.mate ? D.MATE[r.mate] + '.' : WORDS.care.youDoNotKnowWhat(r.name)}</p>${full ? `<p class="bad-t">${WORDS.care.atATimeIs(S.bondMax(g) > 1 ? WORDS.care.twoIntroductions : WORDS.care.oneIntroduction)}</p>` : ''}<div class="list" style="margin-top:.4em">${
        l
          .map(x => {
            const k = S.matchKnown(r, x),
              m = S.match(g, r, x);
            return row(
              'go',
              x.id,
              `${x.name}: ${x.know.t ? low(D.TRAITS[x.trait].n) : WORDS.care.notSureYet2}`,
              k
                ? `<span class="${GUESS[m][1]}">${GUESS[m][0]}</span>. About ${S.bondNeed(g, m)} good meetings`
                : x.know.mate
                  ? D.MATE[x.mate]
                  : WORDS.care.sitWithThemBoth,
              full ? ' ' : '',
              { end: bunny(x, 'side', 0.8) }
            );
          })
          .join('') || `<p>${WORDS.care.nobodyElseIsReady}</p>`
      }</div>`,
      foot: btn('back', 'Back', '', 'soft'),
      on: {
        back: () => back(),
        go(v) {
          const b = S.bondStart(g, r, S.rabbit(g, v));
          P.bond(b, h, back);
        }
      }
    });
  };
  P.bond = (b, h, back) => {
    const g = G(),
      l = [b.a, b.b].map(i => S.rabbit(g, i)),
      no = S.bondCan(g, b),
      known = S.matchKnown(...l),
      z = S.bondStage(b);
    h.set({
      title: who(l),
      icon: 'heart2',
      help: 'bond',
      html: `<div class="cols"><div class="gap"><div class="stage"></div><div class="line2"><span class="grow">${D.BONDSAY[z]}</span>${pips(b.n, b.need)}</div></div><div class="gap"><p>${z === 'start' ? WORDS.care.theyMeetSomewhereNew : WORDS.care.aBitLongerTogether}</p><p class="soft-t">${WORDS.care.someChasingAndGrumbling}</p>${known ? `<p class="${GUESS[b.m][1]}">${GUESS[b.m][0]}.</p>` : ''}<p class="soft-t">${WORDS.care.theyKeepTheirOwn}</p>${no ? `<p class="bad-t">${no}.</p>` : ''}</div></div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        '<span class="grow"></span>' +
        btn('stop', WORDS.care.leaveIt, '', 'soft') +
        btn('go', WORDS.care.letThemMeet, no ? '' : '40 min', '', no ? 'disabled' : ''),
      on: {
        back: () => back(),
        async stop() {
          if (
            b.n > 0 &&
            (await UI.ask(WORDS.care.stopHere, WORDS.care.willHaveToStart(who(l)), [
              ['Stop', '', 'red'],
              [WORDS.care.keepGoing]
            ])) !== 0
          )
            return;
          S.bondStop(g, b);
          back();
        },
        go() {
          h.close();
          P.meet(b);
        }
      }
    });
    stage(h.pan.querySelector('.stage'), l, 'run');
  };
  P.meet = b => {
    const g = G(),
      l = [b.a, b.b].map(i => S.rabbit(g, i)),
      q = S.bondSit(g, b);
    let i = 0,
      right = 0,
      slip = 0,
      st;
    const h = UI.open({
      title: `${l[0].name} meets ${l[1].name}`,
      icon: 'heart2',
      w: 48,
      close: false,
      html: '',
      on: {}
    });
    /* how each scene looks, before and after you do the right thing: {a}, {b}, which way they face, how far apart, then hearts, a hop, or a board between them */
    const ACT = [
      ['back', 'back', 'in', 14, 'loaf', 'loaf', 'out', 14],
      ['hop1', 'hop1', 'same', 0, 'side', 'loaf', 'in', 26, 0, 1],
      ['loaf', 'loaf', 'in', -10, 'loaf', 'loaf', 'out', 58],
      ['eat', 'side', 'in', -10, 'eat', 'wash', 'in', -16, 3],
      ['loaf', 'wash', 'in', -14, 'half', 'wash', 'in', -16, 3],
      ['side', 'side', 'in', 20, 'loaf', 'loaf', 'in', 20],
      ['hop1', 'hop1', 'out', 0, 'loaf', 'loaf', 'in', 44, 0, 1, 1],
      ['eat', 'side', 'in', 0, 'eat', 'eat', 'in', -6, 2],
      ['stand', 'loaf', 'in', -30, 'side', 'side', 'in', 14],
      ['side', 'loaf', 'in', 20, 'side', 'side', 'in', 52],
      ['loaf', 'loaf', 'in', 4, 'loaf', 'flop', 'in', 4, 2],
      ['flop', 'loaf', 'in', -8, 'flop', 'half', 'in', -12, 3]
    ];
    const pose = (n, after) => {
      const s = ACT[q[n].i];
      if (!s) return;
      const o = after ? 4 : 0,
        first = l[0].id === q[n].who;
      st.pose = first ? [s[o], s[o + 1]] : [s[o + 1], s[o]];
      st.flip = { in: [0, 1], out: [1, 0], same: [0, 0] }[s[o + 2]];
      st.want = s[o + 3];
      st.stiff = q[n].i === 2 && !after;
      st.box = q[n].i === 9 ? (after ? [-1, 2] : [first ? 1 : 0, 1]) : null;
      if (after) {
        st.jump = 0;
        st.board = s[10] || 0;
        if (s[8]) st.love(s[8]);
      } else {
        st.gap = st.want;
        st.jump = s[9] ? 1 : 0;
      }
    };
    const ON = {
      pick(v) {
        const a = q[i].a[+v];
        if (h.did) return;
        h.did = 1;
        if (a.ok) {
          right++;
          A.play(q[i].bad ? 'good' : 'heart');
          pose(i, 1);
        } else {
          if (q[i].bad) {
            slip = 1;
            W.quake = 2;
          }
          A.play(q[i].bad ? 'sad' : 'no');
          st.all('back');
          st.want = 44;
        }
        h.pan.querySelectorAll('[data-a="pick"]').forEach((x, k) => {
          x.disabled = true;
          if (q[i].a[k].ok) {
            x.disabled = false;
            x.className = 'green';
            x.style.pointerEvents = 'none';
          } else if (+v === k) x.className = 'off';
          else x.remove();
        });
        h.pan.querySelector('.say').innerHTML =
          `<span class="${a.ok ? 'good-t' : 'bad-t'}">${a.ok ? '' : WORDS.care.notThat}</span>${q[i].w}`;
        h.pan.querySelector('footer').innerHTML = btn('next', i < 2 ? WORDS.care.carryOn : WORDS.care.thatWillDoFor);
      },
      next() {
        if (++i < 3) return show();
        fin();
      }
    };
    const show = () => {
      h.did = 0;
      h.best = q[i].a.findIndex(a => a.ok);
      h.set({
        html: `<div class="cols"><div style="flex:1.2"><div class="stage"></div></div><div class="gap"><p class="big">${q[i].d}</p><p class="say soft-t">${WORDS.care.whatDoYouDo}</p>${q[i].a.map((a, k) => btn('pick', a.t, '', 'soft', `data-v="${k}" data-q="none"`)).join('')}</div></div>`,
        foot: `<span class="grow right soft-t">${WORDS.care.of3I(i + 1)}</span>`,
        on: ON
      });
      st = stage(h.pan.querySelector('.stage'), l, 'run');
      pose(i);
    };
    const fin = () => {
      const o = S.bondDone(g, b, right, slip);
      W.min = Math.max(W.min, g.min - 50);
      A.play(o.done ? 'trophy' : o.slip ? 'sad' : right > 1 ? 'good' : 'yes');
      h.set({
        title: o.done
          ? WORDS.care.theyAreFriends
          : o.slip
            ? WORDS.care.enoughForNow
            : right > 1
              ? WORDS.care.thatWentWell
              : WORDS.care.aSlowStart,
        icon: o.slip ? 'cross' : 'heart4',
        html: `<div class="cols"><div><div class="stage"></div></div><div class="gap"><p class="big">${o.done ? D.BONDSAY.done : o.slip ? WORDS.care.itNearlyTurnedInto : D.BONDSAY[o.stage]}</p><p>${o.done ? WORDS.care.theyShareOnePen : o.slip ? WORDS.care.nobodyIsHurtGive(S.dayName(g.day + 2)) : right > 1 ? WORDS.care.sameAgainTomorrow : WORDS.care.theyDidNotLearn}</p>${o.done ? '' : `<div class="line2"><span class="grow soft-t">${WORDS.care.soFar}</span>${pips(o.now, o.need)}</div>`}</div></div>`,
        foot: btn('ok', o.done ? WORDS.care.lookAtThem : 'Right'),
        on: {
          ok() {
            h.close();
            M.save();
          }
        }
      });
      st = stage(h.pan.querySelector('.stage'), l, 'run');
      st.all(o.done ? 'flop' : o.slip ? 'back' : right > 1 ? 'loaf' : 'side');
      if (o.done) st.love(9);
    };
    show();
    return h.wait;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
