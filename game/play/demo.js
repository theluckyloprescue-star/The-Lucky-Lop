/* The Lucky Lop: the free days. Everybody can play the first ones for nothing, and LL.IDS.demo says how many.
   In the app from Google Play, one payment opens the rest there and then (store.js). The website has nothing to sell: its copy stops, with a code for carrying on in the app.
   The title page says so before anybody starts, and there's a word about it on each of the last three days, so it's never a surprise.
   Nobody's rescue is ever thrown away. It's kept just as they left it, for whenever they come back.
   tools/app.js puts the number in the app that everybody gets, and tools/build.js in the website's copy. The testers' app has none, and never stops */
(LL => {
  const M = LL.Main,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    btn = P.h.btn;
  const X = (LL.Demo = {});
  X.days = () => (LL.Store.whole() ? 0 : LL.IDS.demo);
  X.over = g => !!X.days() && g.day > X.days();
  /* what the title page says about it: a line, and a smaller one */
  X.badge = () => {
    const n = X.days();
    return !n ? null : LL.Out.app() ? [WORDS.demo.freeDays(n), WORDS.demo.thenPay] : [WORDS.demo.badge, WORDS.demo.badgeText(n)];
  };
  /* on the website, before the first rescue, and once for anybody who was playing already */
  X.hello = async again => {
    if (!X.days() || LL.Out.app() || (again && UI.set.demo)) return;
    UI.set.demo = 1;
    M.saveSet();
    await UI.open({
      title: WORDS.demo.thisIsADemo,
      icon: 'gate',
      w: 34,
      html: `<div class="gap"><p>${WORDS.demo.theFirstDays(X.days())}</p><p>${WORDS.demo.theRestIsIn}</p></div>`,
      foot: btn('close', WORDS.demo.letsGo)
    }).wait;
  };
  /* in the last few days, so nobody's surprised */
  X.left = g => {
    const n = X.days() - g.day;
    if (X.days() && n >= 0 && n < 3) UI.toast((LL.Out.app() ? WORDS.demo.left : WORDS.demo.leftHere)[n], { pic: 'gate' });
  };
  /* the end. s is the rescue as it was saved, and slot is which one it is */
  X.end = async (s, slot) => {
    const n = X.days(),
      just = s.g.day === n + 1;
    if (LL.Store.on()) {
      /* paid on another phone? Google might only just have said so. And whoever pays now carries straight on */
      const yes =
        (await LL.Store.sure()) ||
        (await LL.Store.page({
          title: just ? WORDS.demo.thatsYourDays(n) : WORDS.demo.pastIt,
          icon: 'gate',
          top: `${just ? `<p>${WORDS.demo.thankYou(n)} ${WORDS.demo.stillSummer}</p>` : `<p>${WORDS.demo.gonePast(n)}</p>`}<p>${WORDS.demo.itsSafe}</p>`
        }));
      return yes ? M.begin(slot, s) : undefined;
    }
    const code = await LL.Out.pack(s);
    const h = UI.open({
      title: just ? WORDS.demo.thatsYourDays(n) : WORDS.demo.thisIsNowA,
      icon: 'gate',
      w: 46,
      html: `<div class="gap"><p>${just ? WORDS.demo.thankYou(n) : WORDS.demo.youveGonePast(n)}</p><p>${WORDS.demo.carryOnIn}</p><div class="card"><p>${WORDS.demo.stepOne}</p><p>${WORDS.demo.stepTwo}</p></div><textarea rows="2" readonly aria-label="${WORDS.demo.yourCode}">${code}</textarea><p class="soft-t msg">${WORDS.demo.androidOnly}</p></div>`,
      foot:
        btn('close', WORDS.demo.close, '', 'soft') +
        btn('copy', WORDS.demo.copyMyCode, '', 'soft') +
        btn('join', WORDS.demo.howToJoin),
      on: {
        join() {
          LL.Out.link('https://theluckylop.co.uk/game#join');
        },
        async copy() {
          const ok = await LL.Out.copy(code),
            t = h.pan.querySelector('textarea'),
            m = h.pan.querySelector('.msg');
          t.focus();
          t.select();
          m.className = 'good-t msg';
          m.textContent = ok ? WORDS.demo.copied : WORDS.panels.pressAndHoldThe;
          A.play(ok ? 'good' : 'tap');
        }
      }
    });
    return h.wait;
  };
  /* the last free night's over: back to the title page, and then the end */
  X.done = async () => {
    const s = JSON.parse(JSON.stringify(M.pack())),
      slot = M.slot;
    await M.title();
    X.end(s, slot);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
