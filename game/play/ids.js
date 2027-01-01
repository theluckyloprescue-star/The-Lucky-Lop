/* The Lucky Lop: which copy of the game this is.
   play: 1 in an app made for Google Play, which does its own updates. dev: 1 while the game says "Still in development".
   must: 1 in the file for Google Play, where everybody has to have the newest version. See update.js.
   demo: how many days are free, before it's one payment for the rest. 0 here, so the testers' app never stops.
   tools/app.js changes those four, only in the finished app, and tools/build.js puts demo in the website's copy.
   numbers: where the owner's numbers page is, for count.js. tools/numbers.js puts it in. Empty, and nothing's counted */
(LL => {
  LL.IDS = {
    play: 0,
    must: 0,
    demo: 20,
    numbers: 'https://lucky-lop-numbers.theluckylop.workers.dev',
    dev: 1
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
