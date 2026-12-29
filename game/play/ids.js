/* The Lucky Lop: which app this is, and the advert codes for the Google Play one. The website version has no adverts, and never uses them.
   app: the app's code. full: the full-screen advert's code. These two are Google's own practice ones: they show practice adverts and earn nothing.
   test: 1 while the practice codes are in. now: 1 shows an advert at the end of every day, to see that they work.
   Change those four with tools/ids.js, never by hand.
   play: 1 in an app made for Google Play, which does its own updates. dev: 1 while the game says "Still in development".
   tools/app.js changes those two, only in the finished app.
   demo: how many days the website's copy lets you play. tools/build.js sets it, only in that copy, and no app ever stops */
(LL => {
  LL.IDS = {
    app: 'ca-app-pub-3940256099942544~3347511713',
    full: 'ca-app-pub-3940256099942544/1033173712',
    test: 1,
    now: 0,
    play: 0,
    dev: 1,
    demo: 10
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
