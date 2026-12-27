/* The Lucky Lop: running the place. The phone, the waiting list, helpers, the vet, foster homes, grants, the map, the handbook, and what comes next */
(LL => {
  const P = LL.Panels,
    UI = LL.UI,
    W = LL.World,
    A = LL.Audio,
    M = LL.Main,
    D = globalThis.LD,
    S = globalThis.Sim,
    { pic, face, bunny, hearts, bar, gbp, prog } = UI,
    { tickRow, btn, row, chip, pips, dur, cap, when, day, stage, once } = P.h;
  const G = () => M.g,
    who = l => M.who(l),
    low = LL.UI.low,
    frame = f => `<div class="fr">${f}</div>`,
    small = 'min-height:2em;padding:.1em .5em .2em',
    MO = (P.more = {});
  const fact = f => (f ? chip(f.t, f.bad ? 'bad' : f.good ? 'good' : '') : '');

  /* ---------- somebody rings up, or comes to the gate: ask first, then decide ---------- */
  P.phone = async c => {
    const g = G();
    if (!c) return;
    /* somebody who left a note gets a ring back, like anybody else */
    const gate = c.gate && !c.note;
    A.play(gate ? 'yes' : 'pick');
    P.pop(gate ? 'guest' : 'desk');
    if (g.call === c) g.call = null;
    if (g.door === c) g.door = null;
    if (S.chatty(c)) return P.chat(c);
    if (c.k !== 'call') return P.advice(c);
    const d = S.callOf(c),
      me = M.callLook(c),
      /* a line, or [0, line] for the storyteller */
      line = x => (Array.isArray(x) ? `<p class="soft-t">${x[1]}</p>` : `<p>${x}</p>`);
    const asked = new Set(),
      facts = [];
    let kind = 0;
    const lines = [...d.open];
    if (d.pair) facts.push(S.callFact(g, c, 'pair'));
    const h = UI.open({
      title:
        d.title ||
        (c.due
          ? WORDS.run.theyCannotWaitAny
          : c.note
            ? WORDS.run.youRingTheNumber
            : c.again
              ? gate
                ? WORDS.run.theyHaveComeBack
                : WORDS.run.theyHaveRungBack
              : gate
                ? WORDS.run.somebodyIsAtThe
                : WORDS.run.somebodyNeedsHelp),
      icon: gate ? 'people' : 'phone',
      cls: 'call',
      w: 54,
      close: false,
      on: {
        ask(v) {
          asked.add(+v);
          S.tick(g, 1);
          lines.length = 0;
          lines.push([0, d.ask[v][0]], d.ask[v][1]);
          const f = d.ask[v][2] && !c.star && S.callFact(g, c, d.ask[v][2]);
          if (f) facts.push(f);
          show();
        },
        kind() {
          kind = 1;
          S.kindCall(g, c);
          lines.length = 0;
          lines.push([0, d.kind[0]], d.kind[1]);
          show();
          A.play('heart');
        },
        go(v) {
          const o = S.callDo(g, c, v);
          h.close();
          if (gate) M.off('asker');
          else A.play('hang');
          if (o.no) {
            UI.toast(WORDS.run.thereIsNowhereTo, { cls: 'bad', now: 1 });
            return;
          }
          W.min = Math.max(W.min, g.min - 30);
          A.play(o.ok === 1 ? 'good' : o.ok ? 'yes' : 'no');
          UI.open({
            title: o.ok === 1 ? WORDS.run.goodCall : o.ok ? WORDS.run.thatWillDo : WORDS.run.ohDear,
            icon: o.ok ? 'tick' : 'cross',
            w: 34,
            html: `<div class="row" style="align-items:flex-start">${frame(face(me))}<div class="grow gap"><p>${o.back}</p><p class="big">${o.say}</p>${o.at ? `<p class="soft-t">${gate ? WORDS.run.theyHaveGoneTo(S.clock(o.at), o.crate ? WORDS.run.toTheSpareCrate : '') : WORDS.run.arrivingAtAboutAt(S.clock(o.at), o.crate ? WORDS.run.toTheSpareCrate : '')}</p>` : ''}${o.list ? `<p class="soft-t">${WORDS.run.theyAreOnThe}</p>` : ''}${o.fav !== undefined ? `<p class="soft-t">${WORDS.run.favoursLeftYouGet(o.fav)}</p>` : ''}</div></div>`,
            foot: btn('close', WORDS.run.carryOn)
          });
          M.save();
        }
      }
    });
    const hint = g.ch > 1 && once('phone2'),
      show = () => {
        const free = S.freePens(g),
          crate = S.canCrate(g),
          hw = S.hayWith(g, d.pair ? 2 : 1),
          feed = !d.ans && hw[1] < 9 && hw[1] < hw[0] ? WORDS.run.hayWouldLastNot(S.days(hw[1]), hw[0]) : '',
          an = d.ans || {
            take:
              (free.length
                ? cap(UI.list(free.slice(0, 2).map((p, i) => (i ? low(P.penName(p.id)) : P.penName(p.id))))) +
                  (free.length > 1 ? WORDS.run.areFree : WORDS.run.isFree)
                : crate
                  ? WORDS.run.noPenIsFree
                  : WORDS.run.thereIsNowhereToPut) + (free.length || crate ? feed : ''),
            help: WORDS.run.noPenNeededIt + (d.cost ? WORDS.run.n20MinutesAnd + gbp(d.cost) : '20 minutes'),
            list: WORDS.run.onlyIfTheyCan + (g.list.length ? WORDS.run.waitingAlready(g.list.length) : ''),
            refer: g.fav ? WORDS.run.usesAFavourYou(g.fav) : WORDS.run.youHaveNoFavours,
            no: WORDS.run.itCostsTrustIf
          },
          o = (k, t, no, c2) => row('go', k, t, an[k], no ? an[k] : '', { c: c2 || 'soft' });
        h.set({
          html: `<div class="cols"><div class="gap" style="flex:1.12"><div class="row" style="align-items:flex-start">${frame(face(me))}<div class="grow">${lines.map(line).join('')}</div></div><div class="chips">${facts.map(fact).join('') || (asked.size || g.day > 20 ? '' : `<span class="soft-t">${hint ? WORDS.run.someCallersCanWait : WORDS.run.askBeforeYouAnswer}</span>`)}</div><div class="grid2">${d.ask.map((q, i) => btn('ask', q[0], '', 'soft', `data-v="${i}" ${asked.has(i) ? 'disabled' : ''} style="line-height:1.05"`)).join('')}${d.kind && !kind ? btn('kind', '"' + d.kind[0] + '"', '', 'soft', 'style="line-height:1.05"') : ''}</div></div><div class="list"><p class="soft-t">${WORDS.run.whatIsBestFor}</p>${d.only ? o('take', WORDS.run.bringHerHere, 0, '') : o('take', WORDS.run.weWillTake + (d.pair ? 'them both' : WORDS.run.theRabbit) + ' in', !free.length && !crate, free.length ? '' : 'soft') + o('help', WORDS.run.helpThemKeepThe) + o('list', WORDS.run.putThemOnThe) + o('refer', WORDS.run.askAnotherRescue, !g.fav) + (g.ch > 1 || !free.length ? o('no', WORDS.run.sayNoKindly) : '')}</div></div>`
        });
      };
    show();
    return h.wait;
  };
  /* somebody who only rang for a word */
  P.chat = async c => {
    const g = G(),
      run = M.run,
      x = S.ringOf(c.ring);
    if (!x) return;
    const r = c.r ? S.anybody(g, c.r) : null,
      say = t => S.say(t, r),
      lines = l => l.map(t => (Array.isArray(t) ? [t[0], say(t[1])] : say(t))),
      about = { why: WORDS.run.onThePhone },
      /* whoever took a rabbit home looks the way they did at the gate */
      me = x.who === 'home' && r && r.fam !== undefined ? M.famLook(r.fam) : D.PEOPLE[x.who],
      /* until they say who they are, it is only a number */
      o = await P.answer(x, x.num ? { ...me, n: WORDS.run.unknownNumber } : me, lines(S.opens(g, x, r)), about, r, say);
    if (!o || run !== M.run) return;
    const back = S.them(g, o, r);
    S.ringDone(g, x.id, x.opts.indexOf(o));
    A.play('yes');
    if (back) await UI.talk(me, lines(back), null, about);
    if (run !== M.run) return;
    A.play('hang');
    M.save();
  };

  /* ---------- people waiting for a pen ---------- */
  MO.list = (h, page, again) => {
    const g = G(),
      no = S.listNo(g),
      crate = !S.freePens(g).length,
      l = g.list.slice().sort((a, b) => a.by - b.by);
    page(
      WORDS.run.waitingList,
      'phone',
      l.length
        ? `<div class="list">${l
            .map(e => {
              const n = e.by - g.day,
                two = S.callOf(e.c).pair;
              return `<div class="card"><div class="line2"><span class="grow">${S.short(e.c)}</span><span class="${n < 2 ? 'bad-t' : 'soft-t'}">${n < 1 ? WORDS.run.needsAnAnswerToday : n === 1 ? WORDS.run.canWaitUntilTomorrow : WORDS.run.canWaitUntil + S.dayName(e.by)}</span></div><div class="row"><div class="chips grow">${two ? chip(WORDS.run.twoRabbits) : ''}${e.c.star ? '' : fact(S.callFact(g, e.c, 'ill')) + fact(S.callFact(g, e.c, 'vet'))}</div>${btn('ref', WORDS.run.askAFavour, g.fav + ' left', 'soft', `data-v="${e.id}" ${g.fav ? '' : 'disabled'}`)}${btn('take', no ? no : crate ? WORDS.run.useTheSpareCrate : WORDS.run.ringThemThereIs, '', crate ? 'soft' : '', `data-v="${e.id}" ${no ? 'disabled' : ''}`)}</div></div>`;
            })
            .join('')}</div>`
        : `<p>${WORDS.run.nobodyIsWaitingWhen}</p>`,
      {
        take(v) {
          const o = S.listTake(
            g,
            g.list.find(e => e.id === +v)
          );
          A.play('good');
          UI.toast(WORDS.run.theyWillBeHere(S.clock(o.at)), { pic: 'carrier', cls: 'good', now: 1 });
          M.save();
          again();
        },
        ref(v) {
          if (
            !S.listRefer(
              g,
              g.list.find(e => e.id === +v)
            )
          )
            return;
          A.play('yes');
          UI.toast(WORDS.run.anotherRescueHasMade, { pic: 'tick', cls: 'good', now: 1 });
          M.save();
          again();
        }
      },
      '',
      1,
      'list'
    );
  };

  /* ---------- helpers: who does what ---------- */
  const mood = m => (m > 72 ? 'happy' : m > 42 ? 'fine' : m > 24 ? 'tired' : WORDS.run.wornOut),
    brief = h => (D.DUTY[h.duty].s || D.DUTY[h.duty].d).replace('{x}', D.DUTY[h.duty].lv[S.helpLv(h, h.duty)]),
    duty = (h, d = h.duty) => D.DUTY[d].d.replace('{x}', D.DUTY[d].lv[S.helpLv(h, d)]);
  MO.help = (h, page, again) => {
    const g = G(),
      on = g.help.filter(x => x.duty !== 'off').length,
      max = S.maxHelp(g);
    page(
      'Helpers',
      'people',
      g.help.length
        ? `<div class="grid2">${g.help.map(x => `<button class="soft opt" data-a="who" data-v="${x.k}">${face(x.k, UI.short ? 0.45 : 0.55)}<span class="grow"><span>${S.nm(x.k)}: ${low(D.DUTY[x.duty].n)}</span><small>${x.home === g.day ? WORDS.run.atHomeTodayResting : x.duty === 'off' && x.was ? WORDS.run.backWhenTheyFeel : D.HELP[x.k].paid ? brief(x) + '. ' + gbp(S.PAY) + WORDS.run.aDay : brief(x)}</small></span><span class="mid"><span>${bar(x.mood)}</span><small>${mood(x.mood)}</small></span></button>`).join('')}</div><p class="soft-t" style="margin-top:.4em">${WORDS.run.tapSomebodyToChange(g.help.length > max && max < 5 ? WORDS.run.aHelpersHutMakes : '')}</p>`
        : `<p>${WORDS.run.nobodyYetSomebodyWill}</p>`,
      {
        who(v) {
          pickDuty(v);
        }
      },
      g.help.length ? `<span>${WORDS.run.workingOfOnMax(on, max)}</span>` : '',
      1,
      'help'
    );
    const pickDuty = k => {
      const x = S.helper(g, k),
        H = D.HELP[k];
      page(
        WORDS.run.whatShouldDoNm(S.nm(k)),
        'people',
        `<div class="row" style="margin-bottom:.3em">${frame(face(k, UI.short ? 0.36 : 0.6))}<p class="grow">${H.q}. <span class="soft-t">${WORDS.run.likesList(UI.list(H.good.length > 3 ? ['anything'] : H.good.map(d => low(D.DUTY[d].n))))}</span></p></div><div class="grid3">${Object.keys(
          D.DUTY
        )
          .map(d =>
            row('set', d, (H.good.includes(d) ? '<b>*</b> ' : '') + D.DUTY[d].n, duty(x, d), S.dutyNo(g, k, d), {
              c: x.duty === d ? '' : 'soft',
              pic: D.DUTY[d].pic,
              s: ['carrier', 'tin', 'basket'].includes(D.DUTY[d].pic) ? 0.5 : 1
            })
          )
          .join('')}</div>`,
        {
          set(d) {
            if (S.setDuty(g, k, d)) {
              A.play('yes');
              M.staff && M.staff(1);
              M.save();
            }
            again();
          },
          desk: again
        },
        `<span class="soft-t">${WORDS.run.theyAreGoodAt}</span>`,
        0,
        'help'
      );
    };
  };

  /* ---------- the vet ---------- */
  MO.vet = (h, page, again) => {
    const g = G(),
      lv = S.vetLv(g),
      V = D.VETS[g.vet.at],
      nx = S.VX[lv + 1],
      need = g.rab.filter(r => (S.vetJob(g, r).ill || S.vetJob(g, r).c) && !r.kits && (!r.pair || r.id < r.pair)),
      says = S.vetSays(g),
      mv = S.vetMoveNo(g),
      mo = S.mornNo(g);
    page(
      WORDS.run.theVet,
      'heart4',
      `<div class="cols"><div class="gap">${says ? `<div class="row" style="align-items:flex-start">${frame(face('vet', 0.7))}<p class="grow">"${UI.esc(says)}"</p></div>` : ''}<div class="card gap"><p class="big">${g.beats.vetpick ? V.n : WORDS.run.theVet}</p><p>${D.VETLV[lv]}</p>${nx ? prog(g.vet.xp - S.VX[lv], nx - S.VX[lv]) + `<p class="soft-t">${WORDS.run.nextA(D.VETLV[lv + 1])}</p>` : `<p class="good-t">${WORDS.run.youCouldNotKnow}</p>`}</div>${g.beats.vetpick ? `<p class="soft-t">${V.a.join('. ')}.</p>${btn('swap', WORDS.run.changeTo + low(D.VETS[g.vet.at === 'near' ? 'town' : 'near'].n), mv ? low(mv) : '', 'soft stack', mv ? 'disabled' : '')}` : ''}${g.vet.tab ? `<div class="card bad line2"><span class="grow">${WORDS.run.youOweByTab(gbp(g.vet.tab), S.dayName(g.vet.by))}</span>${btn('pay', WORDS.run.payNow, '', '', g.cash >= g.vet.tab ? '' : 'disabled')}</div>` : ''}</div><div class="gap">${g.beats.morn ? `<div class="card gap"><p class="big">${WORDS.run.aNeuteringMorning}</p><p class="soft-t">${WORDS.run.theVetComesTo(gbp(45))}</p>${g.morn ? `<p class="good-t">${WORDS.run.bookedForWithRabbits(when(g.morn.day), g.morn.n)}</p>` : mo ? `<p class="soft-t">${mo}.</p>` : btn('morn', WORDS.run.bookIt + S.mornN(g) + ' rabbits', gbp(S.mornCost(g)))}</div>` : ''}<p class="soft-t">${need.length ? WORDS.run.whoNeedsToGo : WORDS.run.nobodyNeedsToGo}</p>${need
        .slice(0, 5)
        .map(r => {
          const J = S.vetJob(g, r),
            no = S.away(r) ? '' : S.vetCan(g, r);
          return row(
            'trip',
            r.id,
            who([r, S.partner(g, r)].filter(Boolean)),
            (J.ill ? J.ill.map(x => D.ILL[x.ill.k].n).join(', ') : WORDS.run.jabsAndNeutering) + ', ' + gbp(J.c),
            no && no !== WORDS.life.notEnoughMoneyYet ? no : '',
            { end: bunny(r, 'side', 0.6) }
          );
        })
        .join('')}</div></div>`,
      {
        swap() {
          const to = g.vet.at === 'near' ? 'town' : 'near';
          UI.ask(
            WORDS.run.changeTo + low(D.VETS[to].n) + '?',
            D.VETS[to].d + ' ' + D.VETS[to].a.join('. ') + WORDS.run.theyWillNeedTo,
            [['Change'], [WORDS.run.stayWhereWeAre]]
          ).then(v => {
            if (v === 0) {
              S.vetMove(g, to);
              A.play('yes');
              M.save();
              again();
            }
          });
        },
        pay() {
          S.payTab(g);
          A.play('spend');
          M.save();
          again();
        },
        morn() {
          const m = S.mornBook(g);
          A.play('good');
          UI.toast(WORDS.run.bookedForBeIn(S.dayName(m.day)), { pic: 'carrier', cls: 'good', now: 1, ms: 3600 });
          M.save();
          again();
        },
        trip(v) {
          P.trip(S.rabbit(g, v), h, again);
        }
      },
      '',
      1,
      'vet'
    );
  };

  /* ---------- foster homes ---------- */
  MO.foster = (h, page, again) => {
    const g = G(),
      no = S.fosterAskNo(g);
    page(
      WORDS.run.fosterHomes,
      'house',
      `<div class="list">${
        g.foster
          .map(f => {
            const l = g.rab.filter(r => r.pen === f.id),
              r = l[0];
            return `<div class="card row">${r ? bunny(r, 'side', 0.8) : pic('house')}<div class="grow"><p>${f.n}${r ? ': ' + who(l) : ''}</p><p class="soft-t">${r ? (r.ill ? WORDS.run.toGoNIllDays(D.ILL[r.ill.k].n, S.days(S.illDays(g, r))) : S.isReady(g, r) ? WORDS.run.readyForANew : r.away ? WORDS.run.hasAFamily : S.ready(g, r)[0] || WORDS.run.doingWell) : 'Free. ' + D.LIMITS[f.lim][0]}</p></div>${r ? hearts(Math.min(...l.map(x => x.hearts))) + btn('back1', WORDS.run.bringBack, '', 'soft', `data-v="${r.id}"`) : ''}</div>`;
          })
          .join('') || `<p>${WORDS.run.noneYet}</p>`
      }</div>`,
      {
        ask() {
          const f = S.fosterAsk(g);
          A.play('good');
          UI.toast(WORDS.run.saidYesNB(f.n, D.LIMITS[f.lim][0]), { pic: 'house', cls: 'good', now: 1 });
          M.save();
          again();
        },
        back1(v) {
          P.move(S.rabbit(g, v), h, again);
        }
      },
      btn(
        'ask',
        WORDS.run.lookForAnotherHome,
        no ? low(no) : WORDS.run.n30MinAndSome,
        no ? 'soft' : '',
        no ? 'disabled' : ''
      ),
      1,
      'foster'
    );
  };

  /* ---------- one house, fourteen rabbits ---------- */
  MO.big = (h, page, again) => {
    const g = G(),
      b = g.big;
    if (!b || !b.left)
      return page(
        WORDS.run.theFourteen,
        'carrier',
        `<p>${b && b.lost ? WORDS.run.otherRescuesTookThe(b.lost * 2) : WORDS.run.allFourteenAreOut}</p>`,
        {}
      );
    const n = b.by - g.day,
      no = S.bigNo(g),
      ok = f => (S.fosterFull(g, f) ? WORDS.run.hasSomebodyAlready : f.lim === 'one' ? WORDS.run.oneRabbitNotTwo : ''),
      t = S.has(g, 'van') ? 35 : 65;
    page(
      WORDS.run.theFourteen,
      'paw',
      `<div class="cols"><div class="gap"><p class="big">${WORDS.run.rabbitsAreStillIn(b.left * 2)}</p><p class="${n < 5 ? 'bad-t' : ''}">${WORDS.run.itIsSoldA(n < 1 ? 'today' : n < 2 ? 'tomorrow' : 'in ' + n + WORDS.run.daysOn + S.dayName(b.by))}</p><div class="line2"><span class="grow soft-t">${WORDS.run.outSoFar}</span>${pips(7 - b.left, 7)}</div><p class="soft-t">${WORDS.run.theyComeInPairs(b.done ? WORDS.run.theyAreNeuteredAlready : g.beats.morn ? WORDS.run.aNeuteringMorningWould : WORDS.run.theyAllNeedThe)}</p><p class="soft-t">${WORDS.run.ifTimeRunsOut}</p></div><div class="list"><p class="soft-t">${WORDS.run.whereCanTheNext}</p>${S.freePens(
        g
      )
        .map(p => row('go', p.id, P.penName(p.id), dur(t) + WORDS.run.thereAndBack, no, { pic: 'house' }))
        .join(
          ''
        )}${g.foster.map(f => row('go', f.id, f.n + WORDS.run.aFosterHome, D.LIMITS[f.lim][0], ok(f) || no, { pic: 'people' })).join('')}${!S.freePens(g).length && !g.foster.some(f => !ok(f)) ? `<p class="bad-t">${WORDS.run.thereIsNoRoom}</p>` : ''}</div></div>`,
      {
        async go(v) {
          h.close();
          await LL.Away.trip(S.has(g, 'van'), () => S.bigFetch(g, v));
          M.save();
        }
      },
      '',
      1,
      'big'
    );
  };

  /* ---------- grants: say what they want to hear, as long as it is true ---------- */
  MO.grant = (h, page) => {
    const g = G(),
      N = S.grantNow(g);
    if (!N)
      return page(
        'Grants',
        'coin',
        `<p>${g.grants[g.ch] ? WORDS.run.sentThereWillBe : WORDS.run.nothingToApplyFor}</p>${g.tally.grants ? `<p class="soft-t">${WORDS.run.fromGrantsSoFar(gbp(g.tally.grants))}</p>` : ''}`,
        {}
      );
    const l = S.grantFacts(g),
      p = new Set(),
      show = k => {
        page(
          N.n,
          'coin',
          `<div class="gap"><p><b>${WORDS.run.upToAmt(gbp(N.amt))}</b> "${N.say}"</p><p class="soft-t">${WORDS.run.pickTheThreeThings}</p><div class="grid2">${l.map((x, i) => `<button data-a="f" data-v="${i}" class="opt ${p.has(i) ? '' : 'soft'}">${pic(p.has(i) ? 'tick' : 'note', p.has(i) ? 1 : 0.7)}<span class="grow">${S.factText(x)}</span></button>`).join('')}</div></div>`,
          {
            f(v) {
              v = +v;
              p.has(v) ? p.delete(v) : p.size < 3 && p.add(v);
              show(1);
            },
            send() {
              const pk = [...p].map(i => l[i]),
                o = S.grantDo(g, pk);
              A.play(o.a ? (o.full ? 'trophy' : 'good') : 'no');
              page(
                o.full ? WORDS.run.theySaidYes : o.a ? WORDS.run.theySaidYesTo : WORDS.run.notThisTime,
                o.a ? 'tick' : 'cross',
                `<div class="gap"><p class="big">${o.a ? gbp(o.a) + WORDS.run.willArriveInThree : WORDS.run.itWasANice}</p>${pk.map(x => tickRow(S.factGood(g, x), S.factText(x))).join('')}${o.full ? '' : `<p class="soft-t">${WORDS.run.theOnesTheyLiked}</p>`}</div>`,
                {}
              );
              M.save();
            }
          },
          btn('send', WORDS.run.sendIt, p.size + ' of 3', '', p.size === 3 ? '' : 'disabled'),
          k,
          'money'
        );
        h.best = l.map((x, i) => (S.factGood(g, x) ? i : -1)).filter(i => i >= 0);
      };
    show();
  };

  /* ---------- the shop that sells rabbits ---------- */
  MO.pet = (h, page) => {
    const g = G(),
      n = Math.round(g.shopAsk);
    page(
      WORDS.run.thePetShop,
      'people',
      `<div class="cols"><div class="gap"><p class="big">${WORDS.run.heStillSellsRabbits}</p><div class="line2"><span class="grow">${WORDS.run.changingHisMind}</span><b>${n}%</b></div>${prog(n, 100, 'gold')}<p class="soft-t">${n < 30 ? WORDS.run.itIsJustWhat : n < 60 ? WORDS.run.aFewPeopleHave : n < 90 ? WORDS.run.iHaveStartedWriting : WORDS.run.comeAndSeeMe}</p></div><div class="gap"><p class="soft-t">${WORDS.run.whatHelpsPeopleSee}</p>${[
        ['thump', WORDS.run.puttingMythsRightOn],
        ['tin', WORDS.run.aStallWithLeaflets],
        ['house', WORDS.run.goodHomesForRabbits],
        ['heart4', WORDS.run.threeAndAHalf]
      ]
        .map(x => `<div class="line2">${pic(x[0], x[0] === 'tin' ? 0.6 : 1)}<span class="grow">${x[1]}</span></div>`)
        .join('')}</div></div>`,
      {},
      '',
      0,
      'shop'
    );
  };

  /* ---------- the map: six places, and what each one needs ---------- */
  const mapPic = (g, on) => {
    const p = new LL.Px(240, 136),
      r = g.region || 0,
      se = D.SEASONS[S.season(g.day)],
      C = LL.SEASON[se].g,
      R = (i, k) => LL.rnd(i, k, 31 + r * 7);
    p.rect(0, 0, 240, 136, C[1]);
    for (let i = 0; i < 420; i++) p.rect(R(i, 1) * 238, R(i, 2) * 135, 3, 1, C[i % 3 ? 2 : 0], 0.5);
    const sea = r === 1;
    if (sea) {
      for (let y = 0; y < 136; y++) {
        const x = 206 + Math.sin(y / 11) * 7 + Math.sin(y / 5) * 3;
        p.rect(x, y, 240 - x, 1, '#4a90bd');
        p.rect(x, y, 3, 1, '#f0dfae');
        if (y % 7 === 0) p.rect(x + 8 + R(y, 4) * 14, y, 7, 1, '#a7d8ee');
      }
    }
    if (r === 3 || r === 0)
      for (const [x, y, w] of [
        [214, 30, 22],
        [190, 18, 18],
        [226, 58, 16],
        ...(r === 3
          ? [
              [30, 22, 24],
              [66, 14, 18],
              [20, 60, 16],
              [120, 18, 20]
            ]
          : [])
      ]) {
        for (let j = 0; j < w * 0.7; j++)
          p.rect(
            x - j * 0.9,
            y - w * 0.35 + j,
            j * 1.8,
            1,
            j < 3 && r === 3 ? '#ffffff' : ['#6f8f6a', '#7f9f76'][j % 2]
          );
      }
    let px = 0,
      py = 96;
    for (let x = 0; x < 240; x++) {
      const y = 96 + Math.sin(x / 23 + r) * 12 + Math.sin(x / 9) * 3;
      if (!sea || x < 205) {
        p.rect(x, y, 1, 4, '#4a90bd');
        p.rect(x, y, 1, 1, '#a7d8ee');
      }
      px = x;
      py = y;
    }
    const L = D.PLACES.map(q => [q.x * 2.2 + 10, q.y * 1.15 + 14]);
    for (const [a, b] of [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 5],
      [4, 5]
    ]) {
      const [x0, y0] = L[a],
        [x1, y1] = L[b],
        n = Math.hypot(x1 - x0, y1 - y0) / 4;
      for (let i = 0; i < n; i++)
        p.rect(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n + Math.sin(i / 3) * 1.5, 2, 1, '#e5cb9e');
    }
    for (let i = 0; i < 26; i++) {
      const x = R(i, 7) * 200 + 8,
        y = R(i, 8) * 116 + 10;
      if (L.some(q => Math.hypot(q[0] - x, q[1] - y) < 17)) continue;
      p.oval(x, y, 4, 3.4, '#2f5d34');
      p.oval(x - 1, y - 1, 3, 2.4, '#4b9150');
    }
    D.PLACES.forEach((q, i) => {
      const [x, y] = L[i],
        ok = S.placeQuiet(g, q);
      for (let k = 0; k < (r === 2 ? 6 : 4); k++) {
        const a = x - 12 + (k % 3) * 9 + (k > 2 ? 4 : 0),
          b = y - 6 + (k > 2 ? 7 : 0),
          hh = r === 2 ? 9 + R(i, k) * 7 : 6;
        p.rect(a, b - hh + 6, 8, hh, '#111111');
        p.rect(a + 1, b - hh + 7, 6, hh - 2, ok ? '#fff6df' : '#d9c9ac');
        p.rect(a, b - hh + 5, 8, 2, ['#c4453a', '#4a90bd', '#8a6038'][(i + k) % 3]);
        if (ok) p.rect(a + 3, b - hh + 9, 2, 2, '#ffd400');
      }
    });
    return p;
  };
  MO.map = (h, page, again) => {
    const g = G(),
      l = S.places(g),
      n = S.mapSteps(g),
      lap = S.canLap(g);
    page(
      cap(D.REGIONS[g.region || 0].n.replace(/^The/, 'the')),
      'house',
      `<div class="cols"><div style="flex:1.55"><div class="map"><span class="art"></span>${l
        .map(p => {
          const v = g.map.v[p.id],
            q = v[0] + v[1];
          return `<button data-a="go" data-v="${p.id}" class="${q > 1 ? 'green' : q ? '' : 'soft'}" style="left:${(p.x * 2.2 + 10) / 2.4}%;top:${(p.y * 1.15 + 14 + 15) / 1.36}%">${cap(p.n.replace(/^The /, ''))} ${pips(q, 2)}</button>`;
        })
        .join(
          ''
        )}</div></div><div class="gap"><p>${g.won && !g.lapOn ? WORDS.run.itIsQuietHere : WORDS.run.thesePlacesAreWhere}</p><div class="line2"><span class="grow">Quieter</span><b>${WORDS.run.of12N(n)}</b></div>${prog(n, 12, 'gold')}<p class="soft-t">${g.map.day === g.day && g.map.n >= 2 ? WORDS.run.youHaveDoneTwo : WORDS.run.youCanDoTwo}</p>${lap ? btn('lap', WORDS.run.startOn + low(S.nextRegion(g).n), 'six new places') : ''}${g.lap > 1 || g.won ? `<p class="soft-t">${WORDS.run.areasMadeQuietLaps((g.tally.laps || 0) + (g.won ? 1 : 0))}</p>` : ''}</div></div>`,
      {
        go(v) {
          place(l.find(p => p.id === v));
        },
        lap() {
          S.lapStart(g);
          A.play('trophy');
          M.save();
          again();
        }
      },
      '',
      0,
      'quiet'
    );
    const a = h.pan.querySelector('.art');
    a.append(mapPic(g).canvas());
    const place = (p, by = '') => {
      const v = g.map.v[p.id],
        done = p.need.filter((k, i) => v[i]),
        show = keep =>
          page(
            cap(p.n.replace(/^The/, 'the')),
            'house',
            `<div class="cols"><div class="gap"><p class="big">${p.say}</p><div class="line2"><span class="grow">Quieter</span>${pips(v[0] + v[1], 2)}</div>${done.map(k => tickRow(1, D.PROJ[k].n)).join('')}${v[0] && v[1] ? `<p class="good-t">${WORDS.run.nobodyHereNeedsTo}</p>` : `<p class="soft-t">${done.length ? WORDS.run.oneMoreThingWould : WORDS.run.twoThingsWouldDo}</p><p class="soft-t">${WORDS.run.whoGoes}</p><div class="row wrap"><button data-a="by" data-v="" class="${by ? 'soft' : ''}" style="${small}">You</button>${g.help.map(x => `<button data-a="by" data-v="${x.k}" class="${by === x.k ? '' : 'soft'}" style="${small}">${S.nm(x.k)}</button>`).join('')}</div>`}</div><div class="list" style="flex:1.1">${Object.keys(
              D.PROJ
            )
              .map(k => {
                const J = D.PROJ[k];
                return row(
                  'do',
                  k,
                  J.n,
                  `${gbp(S.projCost(g, k))}, ${by ? WORDS.run.andADayOut + S.nm(by) : dur(J.min)}`,
                  done.includes(k) ? 'Done' : v[0] && v[1] ? ' ' : S.projNo(g, k, by || undefined)
                );
              })
              .join('')}</div></div>`,
            {
              desk: again,
              by(x) {
                by = x;
                show(1);
              },
              do(k) {
                const o = S.proj(g, p.id, k, by || undefined);
                W.min = Math.max(W.min, g.min - 60);
                A.play(o.ok ? (o.quiet ? 'trophy' : 'good') : 'no');
                M.save();
                page(
                  o.quiet ? p.n + WORDS.run.isQuiet : o.ok ? WORDS.run.thatHelped : WORDS.run.notQuite,
                  o.ok ? 'tick' : 'cross',
                  `<div class="row">${o.ok ? bunny({ id: 'ivy' }, 'loaf', 1.4) : ''}<div class="grow gap"><p class="big">${o.say}</p><p class="soft-t">${o.quiet ? WORDS.run.fewerCallsWillCome : o.ok ? WORDS.run.thereIsOneMore : D.PROJ[k].d + '.'}</p></div></div>`,
                  { desk: () => place(p, '') }
                );
              }
            },
            '',
            keep,
            'quiet'
          );
      show();
    };
  };

  /* ---------- the handbook: one page at a time, and only what you have met ---------- */
  P.book = id => {
    const g = G(),
      l = D.BOOK.filter(b => !g || b[2] <= g.ch),
      seen = g ? g.pages : {},
      h = UI.open({ title: 'Handbook', icon: 'note', w: 48, on: {} }),
      list = () =>
        h.set({
          title: 'Handbook',
          icon: 'note',
          html: `<div class="grid3">${btn('care', WORDS.run.realCareFacts, '', 'green')}${l.map(b => btn('go', b[1] + (g && g.ch > 1 && b[2] === g.ch && !seen[b[0]] ? ' <b>new</b>' : ''), '', 'soft', `data-v="${b[0]}" style="line-height:1.1"`)).join('')}</div>${g && g.ch < 5 ? `<p class="soft-t" style="margin-top:.4em">${WORDS.run.morePagesArriveAs}</p>` : ''}`,
          on: { go: show, care }
        }),
      show = v => {
        const i = l.findIndex(b => b[0] === v),
          b = l[i];
        if (!b) return list();
        if (g) seen[v] = seen[v] || g.day;
        h.set({
          title: b[1],
          icon: 'note',
          html: `${b[4] ? `<div class="row" style="align-items:flex-start"><div>${bunny({ id: b[4] }, 'front', 1.65)}</div><div class="grow gap">` : '<div class="gap">'}${b[3].map((t, j) => `<p class="${j ? '' : 'big'}">${t}</p>`).join('')}</div>${b[4] ? '</div>' : ''}`,
          foot:
            btn('all', WORDS.run.allPages, '', 'soft') +
            '<span class="grow"></span>' +
            (l[i + 1] ? btn('go', 'Next: ' + low(l[i + 1][1]), '', 'soft', `data-v="${l[i + 1][0]}"`) : '') +
            btn('close', WORDS.run.gotIt),
          on: { all: list, go: show }
        });
      },
      care = () =>
        h.set({
          title: WORDS.run.realCareFacts,
          icon: 'heart4',
          html: `<div class="grid2">${D.TIPS.map(t => `<div class="card"><p class="bad-t">${t[0]}</p><p>${t[1]}</p></div>`).join('')}</div><p class="soft-t" style="margin-top:.5em">${WORDS.run.allOfThisComes}</p>`,
          foot: btn('all', WORDS.run.allPages, '', 'soft'),
          on: { all: list }
        });
    id === 'care' ? care() : id ? show(id) : list();
    return h;
  };

  /* ---------- things to look at in the yard, once they are built ---------- */
  P.sights = (g, add) => {
    const own = g.own,
      A = LL.Grow.AT,
      look = (id, at, label, t, r = 26) => add({ id, at, r, soft: 1, label, icon: 'eye', do: () => UI.tell(t()) });
    if (own.hut)
      add({
        id: 'hut',
        at: [A.hut[0] + 18, A.hut[1] + 11],
        r: 28,
        soft: 1,
        label: g.tea ? WORDS.run.lookInTheHut : WORDS.run.putTheKettleOn,
        icon: 'mug',
        do: () =>
          g.tea
            ? UI.tell(
                g.help.length ? [WORDS.run.twoMugsOneBiscuit, WORDS.run.theBiscuitsAreFor] : WORDS.run.cleanMugsNobodyTo
              )
            : M.tea()
      });
    if (own.van)
      look('van', [A.van[0], A.van[1] + 12], WORDS.run.lookAtTheVan, () =>
        S.on(g, 'drive')
          ? S.nm(S.on(g, 'drive').k) + WORDS.run.hasMovedTheSeat
          : [WORDS.run.itHasADent, WORDS.run.itSmellsOfHay][g.day % 2]
      );
    if (own.shop)
      look('shop', [A.shop[0] + 22, A.shop[1] + 12], WORDS.run.lookInTheShop, () => {
        const h = S.on(g, 'stall');
        return h ? WORDS.run.openHasArrangedThe(S.nm(h.k)) : WORDS.run.closedItNeedsA;
      });
    if (own.garden)
      look('garden', [A.garden[0], A.garden[1] - 24], WORDS.run.ivysGarden, () =>
        g.beats.gopen ? [WORDS.run.thePathGoesTo, WORDS.run.sheHasMovedA][g.day % 2] : WORDS.run.itIsNearlyRight
      );
  };

  /* ---------- a goal for the week, and what you get for it ---------- */
  P.aims = () => {
    const g = G(),
      l = g.aimOpts,
      pc = {
        homes: 'house',
        raise: 'coin',
        tidy: 'tick',
        know: 'paw',
        trust: 'heart4',
        thanks: 'note',
        phone: 'phone',
        spot: 'eye',
        friends: 'heart2',
        heal: 'star'
      };
    if (!l || !l.length) {
      g.aimOpts = null;
      return;
    }
    return UI.open({
      title: WORDS.run.whatShallWeDo,
      icon: 'star',
      w: 44,
      close: false,
      html: `<p class="soft-t">${WORDS.run.pickOneDoIt}</p><div class="list" style="margin-top:.4em">${l.map(k => row('go', k, S.aimText({ k, x: D.WEEKLY[k].x[g.ch - 1] }), '', '', { pic: pc[k] || 'star' })).join('')}</div>`,
      foot: btn('no', WORDS.run.noGoalThisWeek, '', 'soft'),
      on: {
        go(v, b, h) {
          S.setAim(g, v);
          A.play('good');
          M.save();
          h.close();
        },
        no(v, b, h) {
          S.setAim(g, null);
          h.close();
        }
      }
    }).wait;
  };
  P.gift = () => {
    const g = G();
    A.play('trophy');
    return UI.open({
      title: WORDS.run.youDidIt,
      icon: 'star',
      w: 40,
      close: false,
      html: `<div class="row">${bunny({ id: 'ivy' }, 'front', 1.5)}<div class="grow"><p class="big">${g.aim ? S.aimText(g.aim) + '. Done.' : WORDS.run.theWeekWentTo}</p><p class="soft-t">${WORDS.run.soHowShallWe}</p></div></div><div class="list" style="margin-top:.4em">${Object.keys(
        S.GIFT
      )
        .map(k =>
          row('go', k, S.GIFT[k][0], S.GIFT[k][1], k === 'cake' && !g.help.length ? WORDS.run.nobodyToShareIt : '', {
            pic: { paper: 'note', cake: 'mug', favour: 'people' }[k]
          })
        )
        .join('')}</div>`,
      on: {
        go(v, b, h) {
          S.aimGift(g, v);
          A.play('coin');
          M.save();
          h.close();
          UI.toast(S.GIFT[v][1] + '.', { pic: 'star', cls: 'good' });
        }
      }
    }).wait;
  };

  /* ---------- a new chapter ---------- */
  P.chapter = n => {
    const g = G(),
      c = D.CHAPTERS[n];
    return UI.open({
      title: WORDS.run.chapterNN2(n, c.n),
      icon: 'house',
      quiet: 1,
      veil: 'clear',
      w: 50,
      close: false,
      html: `<div class="cols"><div class="gap"><div class="row">${bunny({ id: 'ivy' }, ['front', 'side', 'stand', 'front', 'loaf'][n - 1], 1.6)}<div class="grow gap">${(c.say || []).map(t => `<p class="big">${t}</p>`).join('')}</div></div></div><div class="list"><p class="soft-t">${WORDS.run.newThisChapter}</p>${(c.news || []).map(x => `<div class="card line2">${pic(x[0], x[0] === 'carrier' ? 0.5 : 1)}<span class="grow">${x[1]}<br><span class="soft-t">${x[2]}.</span></span></div>`).join('')}</div></div>`,
      foot: `<span class="soft-t grow">${WORDS.run.theBigPlanOn}</span>` + btn('ok', WORDS.run.letUsGetOn),
      on: {
        ok(v, b, h) {
          h.close();
        }
      }
    }).wait;
  };
  P.next = () => {
    const g = G();
    if (!S.canNext(g)) return;
    S.next(g);
    g.out = g.out.filter(e => e.k !== 'chapter');
    W.refresh();
    M.save();
    return P.open(g.ch);
  };
  P.open = n => {
    A.play('trophy');
    return LL.Away.card(['Chapter ' + n, D.CHAPTERS[n].n], n, () => P.chapter(n));
  };

  /* ---------- a perk that lasts, for each area made quiet ---------- */
  P.perks = t => {
    const g = G();
    if (!g.perkOpts) return;
    return UI.open({
      title: t || WORDS.run.somethingToKeep,
      icon: 'star',
      w: 42,
      close: false,
      html: `<p>${WORDS.run.wordTravelsChooseOne}</p><div class="list" style="margin-top:.4em">${g.perkOpts.map(k => row('go', k, D.PERKS[k][0] + (S.perk(g, k) ? ' (again)' : ''), D.PERKS[k][1], '', { pic: { hands: 'people', vet: 'heart4', name: 'star', soft: 'paw', feed: 'bale', fav: 'talk', spon: 'coin' }[k], s: k === 'feed' ? 0.6 : 1 })).join('')}</div>`,
      on: {
        go(v, b, h) {
          S.takePerk(g, v);
          A.play('trophy');
          M.save();
          h.close();
          UI.toast(D.PERKS[v][0] + '.', { pic: 'star', cls: 'good' });
        }
      }
    }).wait;
  };

  /* ---------- the neutering morning ---------- */
  P.mornEvent = async () => {
    const g = G(),
      n = S.left(g);
    if (
      n &&
      (await UI.ask(WORDS.run.startNow, WORDS.run.notDoneYetYou(n, n > 1 ? WORDS.run.jobsAre : WORDS.run.jobIs), [
        [WORDS.run.startAnyway, '', 'red'],
        [WORDS.run.finishTheRoundFirst]
      ])) !== 0
    )
      return;
    const q = S.mornMoments(g);
    let i = 0,
      right = 0;
    M.cut = 1;
    await M.fade(1);
    M.mood = 'busy';
    LL.Away.morn(1);
    M.fade(0).then(() => {
      M.cut = 0;
    });
    const h = UI.open({
        title: WORDS.run.theNeuteringMorning,
        icon: 'carrier',
        veil: 'clear low',
        w: 46,
        close: false,
        on: {}
      }),
      ON = {
        pick(v) {
          if (h.did) return;
          h.did = 1;
          const a = q[i].a[+v];
          right += a.ok ? 1 : 0;
          A.play(a.ok ? 'good' : 'no');
          h.pan.querySelector('.say').innerHTML =
            `<span class="${a.ok ? 'good-t' : 'bad-t'}">${a.ok ? '' : WORDS.run.notThat}</span>${q[i].w}`;
          h.pan.querySelectorAll('[data-a="pick"]').forEach((x, k) => {
            x.disabled = true;
            if (q[i].a[k].ok) {
              x.disabled = false;
              x.className = 'green';
              x.style.pointerEvents = 'none';
            }
          });
          h.pan.querySelector('footer').innerHTML = btn('next', i < 3 ? 'Next' : WORDS.run.clearUp);
        },
        next() {
          if (++i < 4) return show();
          const o = S.mornDo(g, right);
          M.mood = null;
          W.min = g.min;
          W.refresh();
          A.play('trophy');
          h.set({
            title: WORDS.run.allDone,
            icon: 'tick',
            html: `<div class="gap"><p class="big">${WORDS.run.rabbitsOneMorningN(o.n + o.out)}</p><p>${right > 2 ? WORDS.run.itRanLikeClockwork : WORDS.run.itWasABit}</p><p class="soft-t">${WORDS.run.theyNeedQuietAnd(right > 2 ? WORDS.run.aDay2 : WORDS.run.twoDays, o.out ? WORDS.run.theRestOfThe : '')}</p></div>`,
            foot: btn('ok', WORDS.run.putTheKettleOn),
            on: {
              async ok() {
                h.close();
                M.cut = 1;
                await M.fade(1);
                LL.Away.morn(0);
                await M.fade(0);
                M.cut = 0;
                M.save();
              }
            }
          });
        }
      },
      show = () => {
        h.did = 0;
        h.best = q[i].a.findIndex(a => a.ok);
        h.set({
          title: WORDS.run.theNeuteringMorning,
          icon: 'carrier',
          html: `<div class="row" style="align-items:flex-start">${frame(face('vet'))}<div class="grow gap"><p class="big">${q[i].d}</p><p class="say soft-t">${WORDS.run.whatDoYouDo}</p></div></div><div class="grid3" style="margin-top:.5em">${q[i].a.map((a, k) => btn('pick', a.t, '', 'soft', `data-v="${k}" data-q="none" style="line-height:1.1"`)).join('')}</div>`,
          foot: `<span class="grow right soft-t">${WORDS.run.of4I(i + 1)}</span>`,
          on: ON
        });
      };
    show();
  };

  /* ---------- the day the phone does not ring ---------- */
  P.finale = async () => {
    const g = G(),
      run = M.run;
    M.cut = 1;
    M.mood = 'title';
    await M.fade(1);
    M.cut = 0;
    const T = D.THANKS5;
    for (let i = 0; i < T.length; i++) {
      await UI.tell(T[i]);
      if (run !== M.run) return;
      if (i < T.length - 1) await UI.wait(250);
    }
    if (W.scene.inside) W.go('yard', 440, 350);
    W.ivyOut = 1;
    W.ivy.x = 470;
    W.ivy.y = 342;
    W.ivy.pose = 'loaf';
    W.ivy.t = 60;
    W.player.dir = 'r';
    await M.fade(0);
    await UI.wait(900);
    await UI.talk('ivy', ['...']);
    await UI.tell(WORDS.run.sheMovesOverThere);
    A.play('trophy');
    W.confetti(470, 300, 90);
    M.mood = null;
    if (run !== M.run) return;
    await UI.wait(1500 / (UI.quick || 1));
    await LL.Away.ending(() => P.win(1));
    M.save();
  };
  P.lapWin = async e => {
    const g = G();
    A.play('trophy');
    W.confetti(W.player.x, W.player.y - 40, 70);
    await UI.open({
      title: e.n + ': quiet',
      icon: 'star',
      quiet: 1,
      w: 38,
      close: false,
      html: `<div class="row">${bunny({ id: 'ivy' }, 'loaf', 1.7)}<div class="grow gap"><p class="big">${e.t}</p><p>${WORDS.run.sixMorePlacesKnow}</p></div></div>`,
      foot: btn('ok', WORDS.run.whatNext),
      on: {
        ok(v, b, h) {
          h.close();
        }
      }
    }).wait;
    await P.perks();
    M.save();
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
