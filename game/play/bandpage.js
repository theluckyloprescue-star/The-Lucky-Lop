/* The Lucky Lop: the pages at the bandstand. Picking something to put on, what to spend on it, and getting ready for it in the week before.
   The day itself is in band.js. The sums are in js/band.js, and the words are in words/band.js and words/screens/band.js */
(LL => {
  const P = LL.Panels,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    S = globalThis.Sim,
    D = globalThis.LD,
    { btn, row, chip, day, cap } = P.h,
    { pic, gbp } = UI,
    G = () => M.g,
    X = D.SHOWS,
    K = S.BAND,
    /* a picture that's no bigger than the words beside it */
    ico = k => ({ pic: k, s: UI.fit1(k, 24) }),
    sky = k => S.WEATHER[k].toLowerCase(),
    /* a shorter way of saying which Saturday */
    date = d => D.SEASONS[S.season(d)].replace(/^./, m => m.toUpperCase()) + ' ' + S.sd(d);

  P.band = () => {
    const g = G();
    if (UI.busy() || M.cut || !S.has(g, 'band')) return;
    if (g.ribbon && g.ribbon.band) return P.ribbon('band');
    if (g.bs.wed && g.bs.wed.st === 'here') return P.wedBox();
    return g.bs.plan ? booked() : pick();
  };

  /* ---------- what's on ---------- */
  const pick = () => {
    const g = G(),
      b = g.bs,
      no = S.showNo(g),
      l = b.last,
      meet = b.meet && b.meet.on ? WORDS.band.itsOn(day(b.meet.on)) : S.meetNo(g),
      wed = b.wed && b.wed.st === 'no';
    const h = UI.open({
      one: 'band',
      title: WORDS.band.theBandstand,
      icon: 'tune',
      help: 'band',
      w: 54,
      html: `<div class="gap"><p class="${no ? 'bad-t' : ''}">${
        no ||
        (l
          ? l.n
            ? WORDS.band.lastOne(
                X[l.k].the,
                l.n,
                l.net < 0 ? WORDS.band.lost(gbp(-l.net)) : WORDS.band.made(gbp(l.net))
              )
            : WORDS.band.nobodyCame(X[l.k].the)
          : WORDS.band.onlyLeaves)
      }${/* it isn't a week on Saturday, because there's only just been one */ !no && l && S.nextSat(l.day + K.gap) > S.nextSat(g.day + K.soon) ? ' ' + WORDS.band.nextOne(day(S.showDays(g)[0])) : ''}</p><div class="grid3">${Object.keys(
        X
      )
        .map(k => row('k', k, X[k].n, X[k].d, S.showShut(g, k) || (no ? X[k].d : ''), ico(X[k].pic)))
        .join('')}${S.meetOpen(g) ? row('meet', 1, D.REUNION.n, D.REUNION.d, meet, ico('photo')) : ''}</div></div>`,
      foot: (wed ? btn('ring', WORDS.band.ringThem, '', 'soft') : '') + btn('tune', WORDS.band.askTheBand, '', 'soft'),
      on: {
        k(v) {
          plan(h, v);
        },
        meet() {
          ask(h);
        },
        tune() {
          h.close();
          M.band(1);
        },
        async ring() {
          h.close();
          await P.wedRing();
        }
      }
    });
  };
  /* the picnic for everybody you've found */
  const ask = h => {
    const g = G(),
      R = D.REUNION,
      d = S.meetDay(g);
    h.set({
      title: R.n,
      icon: 'photo',
      help: 'meet',
      html: `<div class="gap"><p class="big">${R.d}</p><p>${R.why}</p><p>${WORDS.band.itdBe(day(d), S.meetWho(g).length)}</p></div>`,
      foot: btn('back', 'Back', '', 'soft') + btn('go', WORDS.band.askEverybody),
      on: {
        back() {
          h.close();
          pick();
        },
        go() {
          S.meetPlan(g);
          A.play('good');
          h.close();
          UI.toast(WORDS.band.itsBooked(R.n, day(d)), { pic: 'photo', cls: 'good', now: 1 });
          M.save();
        }
      }
    });
  };

  /* ---------- planning one: which Saturday and who's on, then what to spend ---------- */
  const plan = (h, k, o, two) => {
    const g = G(),
      e = X[k],
      run = M.run,
      days = S.showDays(g);
    o = o || { k, day: days[0], act: 0, food: 20, stalls: 0, posters: 0, tent: 0, sit: 0, did: {} };
    const one = keep =>
      h.set({
        title: e.n,
        icon: e.pic,
        help: 'band',
        keep,
        html: `<div class="gap"><p class="soft-t">${e.tip}${S.showSame(g, k) ? ` <span class="bad-t">${WORDS.band.sameAgain}</span>` : ''}</p><p class="big">${WORDS.band.whichSaturday}</p><div class="grid3">${days
          .map(d => {
            const c = S.showCast(g, d);
            return row(
              'day',
              d,
              date(d),
              S.showGuessed(g, d) ? WORDS.band.onlyAGuess(S.WEATHER[c]) : S.WEATHER[c],
              '',
              { ...ico(c), c: o.day === d ? '' : 'soft' }
            );
          })
          .join('')}</div><p class="big">${WORDS.band.whosOn}</p><div class="grid3">${e.acts
          .map((a, i) =>
            row('act', i, a.n, a.d, '', {
              c: o.act === i ? '' : 'soft',
              end: chip(a.c ? gbp(S.showCost(g, { ...o, act: i }).act) : WORDS.band.free)
            })
          )
          .join('')}</div></div>`,
        foot: btn('back', 'Back', '', 'soft') + btn('next', WORDS.band.next),
        on: {
          back() {
            h.close();
            pick();
          },
          day(v) {
            o.day = +v;
            one(1);
          },
          act(v) {
            o.act = +v;
            one(1);
          },
          async next() {
            /* nobody knows what a ticket ought to be till you've thought about it once */
            if (!S.unset(g, [e.price]).length) return spend();
            h.close();
            await P.priceFirst([e.price], e.eve ? 'night' : 'show');
            if (run === M.run) plan(UI.open({ one: 'band', w: 54 }), k, o, 1);
          }
        }
      });
    /* a row of buttons with one of them pressed, and what it costs at the end */
    const choose = (a, t, l, now, c) =>
      `<span>${t}</span><div class="s">${l.map(([v, n]) => `<button data-a="${a}" data-v="${v}" class="${now === v ? '' : 'soft'}">${n}</button>`).join('')}</div><b>${c ? gbp(c) : ''}</b>`;
    const spend = keep => {
      const c = S.showCost(g, o),
        q = S.showGuess(g, o),
        shy = S.nervous(g).length;
      h.set({
        title: e.n,
        icon: e.pic,
        help: 'band',
        keep,
        html: `<div class="gap"><div class="segs">${choose(
          'food',
          WORDS.band.foodFor(e.food),
          K.foods.map(n => [n, n || WORDS.band.nobody]),
          o.food,
          c.food
        )}${choose(
          'stalls',
          WORDS.band.stalls,
          [WORDS.band.none, WORDS.band.two, WORDS.band.four].map((t, i) => [i, t]),
          o.stalls,
          c.stalls
        )}${choose(
          'posters',
          WORDS.band.posters,
          [WORDS.band.none, WORDS.band.aFew, WORDS.band.everywhere].map((t, i) => [i, t]),
          o.posters,
          c.posters
        )}</div><div class="grid${e.loud ? 3 : 2}">${row('tent', 1, WORDS.band.aTent, WORDS.band.inCase, '', {
          c: o.tent ? '' : 'soft',
          end: chip(gbp(K.tent))
        })}${
          e.loud
            ? row('sit', 1, WORDS.band.aSitter, WORDS.band.notKeen(shy), '', {
                c: o.sit ? '' : 'soft',
                end: chip(gbp(K.sit))
              })
            : ''
        }${row('price', 1, WORDS.band.ticketsAre(LL.money(S.priceOf(g, e.price))), WORDS.band.changeIt, '', ico('ticket'))}</div><p class="big">${o.tent ? WORDS.band.aboutTent(q.n, q.wet) : WORDS.band.about(q.n, q.wet)}</p><p>${
          q.hi <= 0
            ? WORDS.band.willLose
            : q.lo < 0
              ? WORDS.band.couldMake(gbp(-q.lo), gbp(q.hi))
              : WORDS.band.shouldMake(gbp(q.lo), gbp(q.hi))
        }</p></div>`,
        foot:
          btn('back', 'Back', '', 'soft') +
          `<span class="grow">${P.h.leaves(c.all)}</span>` +
          btn('go', WORDS.band.bookIt, gbp(c.all), '', c.all > g.cash ? 'disabled' : ''),
        on: {
          back() {
            one();
          },
          food: v => set('food', +v),
          stalls: v => set('stalls', +v),
          posters: v => set('posters', +v),
          tent: () => set('tent', o.tent ? 0 : 1),
          sit: () => set('sit', o.sit ? 0 : 1),
          async price() {
            h.close();
            await LL.Close.prices([e.price], e.eve ? 'night' : 'show');
            if (run === M.run) plan(UI.open({ one: 'band', w: 54 }), k, o, 1);
          },
          go() {
            S.showPlan(g, o);
            A.play('spend');
            h.close();
            UI.toast(WORDS.band.itsBooked(e.n, day(o.day)), { pic: e.pic, cls: 'good', now: 1 });
            M.save();
          }
        }
      });
    };
    const set = (n, v) => {
      o[n] = v;
      spend(1);
    };
    two ? spend() : one();
  };

  /* ---------- once it's booked ---------- */
  const booked = () => {
    const g = G(),
      p = g.bs.plan,
      e = X[p.k],
      t = S.showAt(p.k),
      h = UI.open({ one: 'band', w: 54 });
    const show = keep => {
      const job = S.showJob(g),
        n = Object.keys(p.did).length,
        all = Object.keys(D.SHOWJOBS).length,
        q = S.showGuess(g, p),
        c = S.showCast(g, p.day),
        today = p.day === g.day,
        go = S.canShow(g),
        late = today && g.min > t[1],
        has = [
          e.acts[p.act].n.replace(/ as well$/, ''),
          p.food ? WORDS.band.peopleFed(e.food, p.food) : WORDS.band.nothingToEat,
          p.stalls && [WORDS.band.twoStalls, WORDS.band.fourStalls][p.stalls - 1],
          p.posters && [WORDS.band.somePosters, WORDS.band.lotsOfPosters][p.posters - 1],
          p.tent && WORDS.band.aTent,
          p.sit && WORDS.band.sitterToo
        ].filter(Boolean);
      h.set({
        title: e.n,
        icon: e.pic,
        help: 'band',
        keep,
        html: `<div class="gap"><p class="big">${day(p.day)}. ${WORDS.band.daysToGo(p.day - g.day)}</p><div class="line2 tight">${pic(c, UI.fit1(c, 20))}<span class="grow">${S.showGuessed(g, p.day) ? WORDS.band.farOff(sky(c)) : WORDS.band.forecast(sky(c))} ${p.tent ? WORDS.band.aboutTent(q.n, q.wet) : WORDS.band.about(q.n, q.wet)}</span></div><div class="row wrap">${has.map(x => chip(x)).join('')}</div><p>${WORDS.band.gettingReady(n, all)}. ${n < all && g.help.length ? WORDS.band.helpersWill : ''}</p><div class="grid2">${
          job
            ? row('job', job, D.SHOWJOBS[job].n, WORDS.band.aQuarter, '', { c: '', ...ico('tools') })
            : n < all && !today
              ? `<div class="card dim">${WORDS.band.oneADay}</div>`
              : ''
        }${today ? '' : row('move', 1, WORDS.band.moveIt, gbp(S.showMoveCost(g)), g.cash < S.showMoveCost(g) ? gbp(S.showMoveCost(g)) : '')}${
          p.tent || today ? '' : row('tent', 1, WORDS.band.hireATent, gbp(K.tent), g.cash < K.tent ? gbp(K.tent) : '')
        }${p.sit || !e.loud || late ? '' : row('sit', 1, WORDS.band.getASitter, gbp(K.sit), g.cash < K.sit ? gbp(K.sit) : '')}</div>${today && !go && !late ? `<p>${WORDS.band.opensAt(t[3], t[4])}</p>` : ''}</div>`,
        foot: go ? btn('go', WORDS.band.openTheGate, '', 'green') : '',
        on: {
          job() {
            const k = S.showJobDo(g);
            if (!k) return;
            A.play('tidy');
            W.sparks(W.player.x, W.player.y - 20, 8);
            UI.toast(D.SHOWJOBS[k].t, { pic: 'tools', cls: 'good', now: 1, ms: 5200 });
            M.save();
            show(1);
          },
          tent() {
            if (!S.showTent(g)) return;
            A.play('spend');
            UI.toast(WORDS.band.tentBooked, { pic: 'tick', cls: 'good', now: 1 });
            M.save();
            show(1);
          },
          sit() {
            if (!S.showSit(g)) return;
            A.play('spend');
            UI.toast(WORDS.band.sitterBooked, { pic: 'tick', cls: 'good', now: 1 });
            M.save();
            show(1);
          },
          async move() {
            const d = S.showMoveTo(g),
              v = await UI.ask(WORDS.band.moveAsk, WORDS.band.moveSure(cap(day(d)), gbp(S.showMoveCost(g))), [
                [WORDS.band.moveIt, gbp(S.showMoveCost(g))],
                [WORDS.band.leaveIt]
              ]);
            if (v !== 0 || !S.showMove(g)) return;
            A.play('spend');
            UI.toast(WORDS.band.moved(day(g.bs.plan.day)), { pic: e.pic, cls: 'good', now: 1 });
            M.save();
            show(1);
          },
          go() {
            h.close();
            P.show();
          }
        }
      });
    };
    show();
  };
  LL.Band.plan = (k, o, two) => plan(UI.open({ one: 'band', w: 54 }), k, o, two);
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
