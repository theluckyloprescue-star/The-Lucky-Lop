/* The Lucky Lop: the website's demo. It says so at the start, and stops after the tenth day with a code for carrying on in the app.
   Only the copy made for the website has it: tools/build.js sets demo: 10 in that copy's ids.js, and an app takes no notice of it.
   Nobody's rescue is ever thrown away. It stays on their device, and the code brings it into the app just as they left it */
(LL => {
  const M = LL.Main,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    btn = P.h.btn;
  const X = (LL.Demo = {});
  X.days = () => (LL.Out.app() ? 0 : LL.IDS.demo || 0);
  X.over = g => !!X.days() && g.day > X.days();
  /* before the first rescue, and once for anybody who was playing already */
  X.hello = async again => {
    if (!X.days() || (again && UI.set.demo)) return;
    UI.set.demo = 1;
    M.saveSet();
    await UI.open({
      title: WORDS.demo.thisIsADemo,
      icon: 'gate',
      w: 34,
      html: `<div class="gap"><p>${WORDS.demo.theFirstTenDays}</p><p>${WORDS.demo.theRestIsIn}</p></div>`,
      foot: btn('close', WORDS.demo.letsGo)
    }).wait;
  };
  /* in the last few days, so nobody's surprised */
  X.left = g => {
    const n = X.days() - g.day;
    if (X.days() && n >= 0 && n < 3)
      UI.toast([WORDS.demo.lastDay, WORDS.demo.oneMore, WORDS.demo.twoMore][n], { pic: 'gate' });
  };
  /* the end. s is the rescue as it was saved */
  X.end = async s => {
    const code = await LL.Out.pack(s),
      just = s.g.day === X.days() + 1;
    const h = UI.open({
      title: just ? WORDS.demo.thatsYourTen : WORDS.demo.thisIsNowA,
      icon: 'gate',
      w: 46,
      html: `<div class="gap"><p>${just ? WORDS.demo.thankYou : WORDS.demo.youveGonePast}</p><p>${WORDS.demo.carryOnIn}</p><div class="card"><p>${WORDS.demo.stepOne}</p><p>${WORDS.demo.stepTwo}</p></div><textarea rows="2" readonly aria-label="${WORDS.demo.yourCode}">${code}</textarea><p class="soft-t msg">${WORDS.demo.androidOnly}</p></div>`,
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
  /* the tenth night's over: back to the title page, and then the end */
  X.done = async () => {
    const s = JSON.parse(JSON.stringify(M.pack()));
    await M.title();
    X.end(s);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
