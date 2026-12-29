/* The Lucky Lop: counting players.
   It adds one to a few totals in the rescue's website statistics, such as "game: new player" or "game: reached chapter 2".
   It never sends a name, a code, or anything about the person or their rescue. This device remembers what it has already added, so nobody is counted twice.
   The title screen says so once, and Settings has a switch. It only counts on the rescue's website and in the app, never on a test computer.
   To see the totals, open theluckylop.goatcounter.com and type game: in the filter. To add one, put a line in C.see.
   If this changes, the game's privacy page (tools/web_pages.py) and the answers on Google's form have to change too */
(LL => {
  const C = (LL.Count = {}),
    M = LL.Main,
    UI = LL.UI,
    KEY = 'll.count',
    TO = 'https://theluckylop.goatcounter.com/count',
    DAYS = [1, 3, 7, 14, 28, 56, 84];
  let st = { told: 0, first: '', got: {}, wait: [] },
    busy = 0;
  try {
    st = { ...st, ...JSON.parse(M.store.get(KEY) || '{}') };
  } catch (e) {
    /* a new start */
  }
  const keep = () => M.store.set(KEY, JSON.stringify(st));

  /* where this copy is being played. Nothing, if it isn't one of ours */
  C.place = () => {
    if (LL.Out.app())
      return LL.IDS.now ? 'the advert test app' : LL.IDS.play ? 'the Google Play app' : "our website's app";
    return /^(www\.)?theluckylop\.co\.uk$/.test(location.hostname) ? 'a browser' : '';
  };
  C.on = () => !!(C.place() && UI.set.count);
  /* somebody whose browser says "don't track me" has already answered */
  C.start = () => {
    if (UI.set.count === undefined) UI.set.count = navigator.globalPrivacyControl ? 0 : 1;
  };

  /* the note on the title screen: there until it's been answered, or a rescue's been started with it showing */
  C.note = () => C.on() && !st.told;
  C.told = () => {
    if (st.told) return;
    st.told = 1;
    keep();
  };
  /* the switch in Settings, and the button on the note */
  C.set = v => {
    UI.set.count = v ? 1 : 0;
    st.told = 1;
    if (!v) st.wait = [];
    keep();
    M.saveSet();
  };

  /* add one to a total, unless this device already has. when: a day, a week or a month, for the ones that start again */
  const add = (n, when = 1) => {
    if (st.got[n] === when) return;
    st.got[n] = when;
    if (!st.wait.includes(n)) st.wait.push(n);
  };
  const two = n => String(n).padStart(2, '0'),
    date = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  C.see = () => {
    const g = M.g;
    if (!g || UI.onTitle || !C.on() || !st.told) return;
    const now = new Date(),
      day = date(now),
      month = day.slice(0, 7),
      monday = date(new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7))),
      small = Math.min(screen.width, screen.height),
      was = st.wait.length + JSON.stringify(st.got).length;
    if (!st.first) st.first = day;
    add('new player');
    add('played today', day);
    add('played this week', monday);
    add('played this month', month);
    add('plays in ' + C.place(), month);
    add('plays on a ' + (navigator.maxTouchPoints ? (small < 600 ? 'phone' : 'tablet') : 'computer'), month);
    add('has version ' + globalThis.LD.VERSION);
    if (st.first !== day) add('came back another day');
    if (now - new Date(st.first + 'T00:00:00') > 7 * 864e5) add('came back after a week');
    add(g.mode === 'gentle' ? 'chose Gentle' : g.mode === 'hard' ? 'chose Up against it' : 'chose a real rescue');
    for (const d of DAYS) if (g.day > d) add('finished day ' + d);
    for (let c = 2; c <= g.ch; c++) add('reached chapter ' + c);
    if (g.won) add('finished the story');
    if (g.over) add('had to close');
    if (was !== st.wait.length + JSON.stringify(st.got).length) keep();
    C.send();
  };
  /* one at a time, and never in the game's way. No internet: they wait until there is some */
  C.send = async () => {
    if (busy) return;
    busy = 1;
    while (st.wait.length && C.on()) {
      const n = 'game: ' + st.wait[0];
      try {
        await fetch(`${TO}?p=${encodeURIComponent(n)}&t=${encodeURIComponent(n)}&e=1&rnd=${Date.now()}`, {
          mode: 'no-cors',
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          cache: 'no-store'
        });
      } catch (e) {
        break;
      }
      st.wait.shift();
      keep();
      await UI.wait(1500);
    }
    busy = 0;
  };
  setInterval(() => {
    if (!document.hidden) C.see();
  }, 10e3);
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
