/* The Lucky Lop: the shape of a day. What is still to come, and how the day ended */
(LL => {
  const P = LL.Panels,
    M = LL.Main,
    UI = LL.UI,
    D = globalThis.LD,
    S = globalThis.Sim;
  const { pic } = UI,
    { btn, row, fam } = P.h,
    G = () => M.g;

  /* what is known about today, in order. A phone call or somebody at the gate is a surprise, so those are left out */
  const known = g => {
    const l = [],
      add = (t, words, icon) => l.push({ t, words, icon });
    for (const e of g.q) {
      if (e.k === 'deliver') add(e.t, e.free ? WORDS.day.hayFromFree(e.free) : WORDS.day.aDelivery, 'box');
      if (e.k === 'built') add(e.t, `${D.SHOP[e.b].n}: ready`, D.SHOP[e.b].pic);
      if (e.k === 'visit') add(e.t, WORDS.day.theVetComesTo, 'carrier');
      if (e.k === 'goodbye') {
        const a = g.apps.find(x => x.id === e.id);
        if (a) add(e.t, `${fam(a)}${WORDS.day.hereToTakeSomebody}`, 'house');
      }
    }
    if (g.plan && g.plan.day === g.day && g.min <= S.goAt(g.plan.k)[1])
      add(S.goAt(g.plan.k)[0], WORDS.day.leaveByNGoAt(D.EVENTS[g.plan.k].n, S.goAt(g.plan.k)[4]), 'tin');
    const show = S.showOn(g),
      big = S.bigDay(g),
      w = (g.bs && g.bs.wed) || {};
    if (show && g.min <= S.showAt(show.k)[1])
      add(S.showAt(show.k)[0], D.SHOWS[show.k].n + WORDS.band.openBy2 + S.showAt(show.k)[4], D.SHOWS[show.k].pic);
    if (w.st === 'yes' && w.box === g.day) add(610, WORDS.band.boxesCome, 'box');
    if (big === 'wed' && g.min < S.WEDAT) add(S.WEDAT, WORDS.band.theWedding, 'rings');
    if (big === 'meet' && g.min < 840) add(840, D.REUNION.n, 'photo');
    if (g.morn && g.morn.day === g.day && S.canMorn(g)) add(480, WORDS.day.theNeuteringMorningLeave, 'carrier');
    if (g.min < S.DUSK) add(S.DUSK, WORDS.day.eveningHayAndGreens, 'bale');
    add(S.END, WORDS.day.theClockStopsYou, 'moon');
    return l.sort((a, b) => a.t - b.t);
  };

  const SIGN = {
    phone: 'phone',
    visitor: 'talk',
    gate: 'tin',
    pen: 'bale',
    computer: 'files',
    board: 'board',
    ivy: 'paw',
    door: 'key',
    heap: 'bag',
    bench: 'mug',
    round: 'paw',
    band: 'tune'
  };

  /* the small page behind the date */
  P.today = () => {
    const g = G(),
      w = S.weather(g),
      jobs = UI.jobs().slice(0, 6),
      se = D.SEASONS[S.season(g.day)];
    const todo = jobs.map((t, i) => row('go', i, t.t, '', '', { pic: SIGN[t.w] || 'eye' })).join('');
    const ahead = known(g)
      .map(
        x =>
          `<div class="line2 tight"><span class="i">${pic(x.icon)}</span><b class="at">${S.clock(x.t)}</b><span class="grow">${x.words}</span></div>`
      )
      .join('');
    const h = UI.open({
      title: `${S.dayName(g.day)}, ${se} ${S.sd(g.day)}`,
      help: 'jobs',
      icon: w.k,
      w: 48,
      html: `<div class="cols"><div class="gap"><p class="big">${WORDS.day.stillToDo}</p>${todo || `<p>${WORDS.day.nothingAtAllEnjoy}</p>`}</div>
        <div class="gap"><p class="big">Today</p><div class="line2 tight"><span class="i">${pic(w.k)}</span><span class="grow">${S.WEATHER[w.k]}, ${w.t} degrees</span></div><div>${ahead}</div></div></div>`,
      foot: btn('lock', WORDS.day.lockUpForThe, '', 'soft') + btn('close', WORDS.day.carryOn),
      on: {
        go(i) {
          h.close();
          M.goTo(jobs[+i]);
        },
        lock() {
          h.close();
          M.lockUp();
        }
      }
    });
  };

  /* the first line of the evening page: who ended the day, and when */
  P.lockedAt = s =>
    s.how === 'out'
      ? WORDS.day.youCameHomeFrom
      : s.how === 'show'
        ? WORDS.day.theLastChair
        : s.at >= S.END
          ? WORDS.day.youLockedUpAfter
          : WORDS.day.youLockedUpAt(S.clock(s.at));
  /* Saturday night: what the week's money really did */
  P.weekLine = d => {
    const w = G().lastWeek;
    if (!w || w.end !== d || d < 6) return '';
    const add = o => Math.round(Object.values(o).reduce((a, b) => a + b, 0)),
      i = add(w.in),
      o = add(w.out),
      top = Object.keys(w.out).sort((a, b) => w.out[a] - w.out[b])[0];
    return `<div class="line2 tight">${pic('coin')}<span class="grow">${WORDS.day.thisWeekInOut(UI.gbp(i), UI.gbp(Math.abs(o)))}${top ? `. <span class="soft-t">${WORDS.day.mostWentOnTop(UI.low(top))}</span>` : ''}</span></div>`;
  };

  /* telling the rescue about a fault. It opens an email with the useful parts filled in. Nothing is sent by the game itself */
  P.fault = () => {
    const g = G(),
      l = [
        WORDS.day.versionAB(
          D.VERSION,
          LL.Out.play() ? ', Google Play' : LL.Out.app() ? ', Android app' : WORDS.day.inABrowser
        ),
        g ? WORDS.day.chapterDayChDay(g.ch, g.day, S.clock(g.min)) : WORDS.day.onTheTitleScreen,
        WORDS.day.screenByInnerWidthInnerHeight(innerWidth, innerHeight),
        WORDS.day.deviceUserAgent(navigator.userAgent),
        ...(LL.errs || []).map(e => 'Fault: ' + e)
      ].join('\n');
    const h = UI.open({
      title: WORDS.day.somethingWrong,
      icon: 'note',
      w: 40,
      html: `<div class="gap"><p>${WORDS.day.sorryAboutThatEmail} <b>info@theluckylop.co.uk</b> ${WORDS.day.andSayWhatHappened}</p><p class="soft-t">${WORDS.day.theseGoInThe}</p><textarea readonly rows="4" aria-label="Details for the email">${UI.esc(l)}</textarea></div>`,
      foot:
        btn('copy', WORDS.day.copyTheDetails, '', 'soft') +
        '<span class="grow"></span>' +
        btn('mail', WORDS.day.writeTheEmail),
      on: {
        async copy() {
          UI.toast((await LL.Out.copy(l)) ? 'Copied.' : WORDS.day.pressAndHoldThe, { pic: 'tick' });
        },
        mail() {
          LL.Out.mail('info@theluckylop.co.uk', WORDS.day.theLuckyLopGame, WORDS.day.whatHappenedWhatI + l);
        }
      }
    });
    return h;
  };
  P.h.known = known;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
