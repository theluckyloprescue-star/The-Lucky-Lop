/* The Lucky Lop: when there's a newer version on Google Play, everybody has to have it before they can play on. The owner asked for that.
   Only in the file that goes on Google Play (must: 1 in ids.js, put in by tools/app.js). Not the website's app, the demo, or the one to try.
   Google Play says if there's a newer one that this person can have. No internet or no answer, and they play as they are: nobody's ever locked out by a guess.
   It looks when the game's opened, and when somebody comes back after a good while away. Never in the middle of playing.
   It starts by itself and needs none of the game, so a version that's stuck on its loading screen can still be updated.
   The words are in words/screens/update.js. tests/update.js checks it */
(LL => {
  const U = (LL.Update = { on: 0 }),
    /* back sooner than this and they were only answering a message, or looking at an advert */
    AWAY = 30 * 60e3,
    /* what Google Play says: there's one waiting, or one's been started and never finished */
    THERE = 2,
    BEGUN = 3,
    DONE = 0,
    STOPPED = 1;
  const plug = () => {
    const c = window.Capacitor;
    return (LL.IDS.must && c && c.isNativePlatform && c.isNativePlatform() && c.Plugins && c.Plugins.AppUpdate) || null;
  };
  let box = null,
    busy = 0,
    left = 0,
    begun = 0;
  const say = t => (box.querySelector('.msg').textContent = t),
    label = t => (box.querySelector('button').textContent = t);
  /* the game stands still and quiet behind it */
  const hush = () => {
    try {
      LL.Audio.pause(true);
    } catch (e) {
      /* it hasn't got that far */
    }
  };
  const show = () => {
    if (U.on) return;
    U.on = 1;
    try {
      LL.Main.save();
    } catch (e) {
      /* nothing's open yet, so there's nothing to save */
    }
    hush();
    box = document.createElement('div');
    box.id = 'must';
    box.setAttribute('role', 'alertdialog');
    box.setAttribute('aria-label', WORDS.update.title);
    box.innerHTML = `<div><h2>${WORDS.update.title}</h2><p>${WORDS.update.why}</p><p>${WORDS.update.keep}</p><button>${WORDS.update.go}</button><p class="msg" role="status"></p></div>`;
    box.querySelector('button').onclick = go;
    document.getElementById('game').append(box);
  };
  const hide = () => {
    if (!U.on) return;
    U.on = 0;
    box.remove();
    box = null;
    try {
      LL.Audio.pause(false);
    } catch (e) {
      /* as above */
    }
  };
  const shop = async N => {
    try {
      await N.openAppStore();
      say(WORDS.update.look);
    } catch (e) {
      say(WORDS.update.noShop);
    }
  };
  const go = async () => {
    const N = plug();
    if (!N || busy) return;
    busy = 1;
    try {
      /* Google only lets one that's been started carry on from its own page */
      if (begun) return await shop(N);
      say(WORDS.update.asking);
      let c;
      try {
        await N.getAppUpdateInfo();
        c = (await N.performImmediateUpdate()).code;
      } catch (e) {
        c = -1;
      }
      if (!U.on) return;
      if (c === DONE) say('');
      else if (c === STOPPED) say(WORDS.update.stopped);
      else {
        begun = 1;
        label(WORDS.update.shop);
        say(WORDS.update.failed);
      }
    } finally {
      busy = 0;
    }
  };
  U.look = async () => {
    const N = plug();
    if (!N || busy || navigator.onLine === false) return;
    try {
      const a = (await N.getAppUpdateInfo()).updateAvailability;
      if (a === THERE || a === BEGUN) {
        show();
        if (a === BEGUN && !begun) {
          begun = 1;
          label(WORDS.update.shop);
        }
      } else if (a === 1) hide();
    } catch (e) {
      /* no answer: play on, and ask another time */
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      left = Date.now();
      return;
    }
    if (U.on) setTimeout(hush, 0);
    if (U.on || !(LL.Main && LL.Main.g) || Date.now() - left > AWAY) U.look();
  });
  /* keys and pads can't reach the game while it's up */
  addEventListener(
    'keydown',
    e => {
      if (!U.on || box.contains(e.target)) return;
      e.stopImmediatePropagation();
      e.preventDefault();
    },
    true
  );
  U.look();
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
