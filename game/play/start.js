/* The Lucky Lop: starting up, full screen, staying sideways, and installing from the website */
(LL => {
  const M = LL.Main,
    UI = LL.UI,
    native = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
  /* full screen and sideways, asked for on the first tap. Every step may be refused, and that is fine: the game turns itself */
  M.full = () => {
    if (native || M.fulled) return;
    M.fulled = 1;
    if (!matchMedia('(pointer: coarse)').matches) return;
    const d = document.documentElement,
      f = d.requestFullscreen || d.webkitRequestFullscreen;
    try {
      const p = f && f.call(d, { navigationUI: 'hide' });
      if (p && p.then)
        p.then(
          () => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})
        ).catch(() => {});
    } catch (e) {
      /* not here */
    }
  };
  /* back from another app, and the browser's dropped out of full screen: the next tap asks for it again.
     Somebody who left full screen on purpose is left alone */
  if (!native)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || !M.fulled || document.fullscreenElement) return;
      M.fulled = 0;
      addEventListener('pointerup', () => M.full(), { once: true });
    });
  /* held upright: say so for a moment. The game itself is already lying on its side */
  const turn = document.getElementById('turn');
  let seen = 0;
  const tell = () => {
    if (!UI.view.rot) {
      turn.classList.remove('on');
      return;
    }
    if (seen) return;
    seen = 1;
    turn.classList.add('on');
    setTimeout(() => turn.classList.remove('on'), 2600);
  };
  turn.addEventListener('click', () => turn.classList.remove('on'));
  if (native) {
    const { App, Haptics } = window.Capacitor.Plugins;
    if (App)
      App.addListener('backButton', () => {
        if (UI.back()) return;
        if (LL.Close.on) return LL.Close.back();
        if (M.g) LL.Panels.menu();
        else App.exitApp();
      });
    if (Haptics) UI.haptic = () => Haptics.impact({ style: 'LIGHT' }).catch(() => {});
  } else if ('serviceWorker' in navigator && location.protocol === 'https:' && !LL.host)
    navigator.serviceWorker.register('sw.js').catch(() => {});
  const go = () =>
    M.boot().then(() => {
      tell();
      if (LL.Store) LL.Store.boot();
      LL.Remind.boot();
      addEventListener('resize', () => setTimeout(tell, 60));
    });
  if (LL.host && LL.host.boot) LL.host.boot(go);
  else go();
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
