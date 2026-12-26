/* The Lucky Lop: the shape of a day. What is still to come, and how the day ended */
(LL => {
  const P = LL.Panels, M = LL.Main, UI = LL.UI, D = globalThis.LD, S = globalThis.Sim;
  const { pic } = UI, { btn, row, fam } = P.h, G = () => M.g;

  /* what is known about today, in order. A phone call or somebody at the gate is a surprise, so those are left out */
  const known = g => {
    const l = [], add = (t, words, icon) => l.push({ t, words, icon });
    for (const e of g.q) {
      if (e.k === 'deliver') add(e.t, e.free ? `Hay from ${e.free}` : 'A delivery', 'box');
      if (e.k === 'built') add(e.t, `${D.SHOP[e.b].n}: ready`, D.SHOP[e.b].pic);
      if (e.k === 'visit') add(e.t, 'The vet comes to look round', 'carrier');
      if (e.k === 'goodbye') { const a = g.apps.find(x => x.id === e.id); if (a) add(e.t, `${fam(a)}: here to take somebody home`, 'house'); }
    }
    if (g.plan && g.plan.day === g.day && g.min <= S.goAt(g.plan.k)[1]) add(S.goAt(g.plan.k)[0], `${D.EVENTS[g.plan.k].n}. Leave by ${S.goAt(g.plan.k)[4]}`, 'tin');
    if (g.morn && g.morn.day === g.day && S.canMorn(g)) add(480, 'The neutering morning. Leave by 11:30', 'carrier');
    if (g.min < S.DUSK) add(S.DUSK, 'Evening hay and greens', 'bale');
    add(S.END, 'The clock stops. You lock up when you like', 'moon');
    return l.sort((a, b) => a.t - b.t);
  };

  const SIGN = { phone: 'phone', visitor: 'talk', gate: 'tin', pen: 'bale', computer: 'files', board: 'board', ivy: 'paw', door: 'key', heap: 'bag', bench: 'mug', round: 'paw' };

  /* the small page behind the date */
  P.today = () => {
    const g = G(), w = S.weather(g), jobs = UI.jobs().slice(0, 6), se = D.SEASONS[S.season(g.day)];
    const todo = jobs.map((t, i) => row('go', i, t.t, '', '', { pic: SIGN[t.w] || 'eye' })).join('');
    const ahead = known(g).map(x => `<div class="line2 tight"><span class="i">${pic(x.icon)}</span><b class="at">${S.clock(x.t)}</b><span class="grow">${x.words}</span></div>`).join('');
    const h = UI.open({
      title: `${S.dayName(g.day)}, ${se} ${S.sd(g.day)}`, icon: w.k, w: 48,
      html: `<div class="cols"><div class="gap"><p class="big">Still to do</p>${todo || '<p>Nothing at all. Enjoy it.</p>'}</div>
        <div class="gap"><p class="big">Today</p><div class="line2 tight"><span class="i">${pic(w.k)}</span><span class="grow">${S.WEATHER[w.k]}, ${w.t} degrees</span></div><div>${ahead}</div></div></div>`,
      foot: btn('lock', 'Lock up for the night', '', 'soft') + btn('close', 'Carry on'),
      on: { go(i) { h.close(); M.goTo(jobs[+i]); }, lock() { h.close(); M.lockUp(); } }
    });
  };

  /* the first line of the evening page: who ended the day, and when */
  P.lockedAt = s => s.how === 2 ? 'You came home from the music night, and slept very well.'
    : s.at >= S.END ? 'You locked up after nine. A late one.'
    : `You locked up at ${S.clock(s.at)}.`;
  /* Saturday night: what the week's money really did */
  P.weekLine = d => {
    const w = G().lastWeek; if (!w || w.end !== d || d < 6) return '';
    const add = o => Math.round(Object.values(o).reduce((a, b) => a + b, 0)), i = add(w.in), o = add(w.out), top = Object.keys(w.out).sort((a, b) => w.out[a] - w.out[b])[0];
    return `<div class="line2 tight">${pic('coin')}<span class="grow">This week: ${UI.gbp(i)} in, ${UI.gbp(Math.abs(o))} out${top ? `. <span class="soft-t">Most went on ${UI.low(top)}</span>` : ''}</span></div>`;
  };

  /* telling the rescue about a fault. It opens an email with the useful parts filled in. Nothing is sent by the game itself */
  P.fault = () => {
    const g = G(), l = [`Version ${D.VERSION}${LL.Out.app() ? ', Android app' : ', in a browser'}`, g ? `Chapter ${g.ch}, day ${g.day}, ${S.clock(g.min)}` : 'On the title screen', `Screen ${innerWidth} by ${innerHeight}`, `Device: ${navigator.userAgent}`, ...(LL.errs || []).map(e => 'Fault: ' + e)].join('\n');
    const h = UI.open({
      title: 'Something wrong?', icon: 'note', w: 40,
      html: `<div class="gap"><p>Sorry about that. Email <b>info@theluckylop.co.uk</b> and say what happened, and what you were doing.</p><p class="soft-t">These go in the email for you. There is nothing personal in them.</p><textarea readonly rows="4" aria-label="Details for the email">${UI.esc(l)}</textarea></div>`,
      foot: btn('copy', 'Copy the details', '', 'soft') + '<span class="grow"></span>' + btn('mail', 'Write the email'),
      on: {
        async copy() { UI.toast(await LL.Out.copy(l) ? 'Copied.' : 'Press and hold the words to copy them.', { pic: 'tick' }); },
        mail() { LL.Out.mail('info@theluckylop.co.uk', 'The Lucky Lop game: something wrong', 'What happened:\n\n\nWhat I was doing:\n\n\n' + l); }
      }
    });
    return h;
  };
  P.h.known = known;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
