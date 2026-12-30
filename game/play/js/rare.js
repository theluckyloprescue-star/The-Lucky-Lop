/* The Lucky Lop: rare good sights. A double rainbow, a night full of shooting stars, or every rabbit in the yard lying down at once.
   They only come to a rescue that's doing well, and nobody ever says one's on its way. There's no list of them, nothing's counted, and you don't get
   anything for it: all there is is the sight of it. So they don't go in the handbook, the reminders or the scrapbook.
   ../rare.js shows the two in the yard, and ../window.js has the stars.
   g.rare: the day each of them was last seen, so the next one isn't too soon: { bow, fall, lie } */
(root => {
  const S = root.Sim || require('./sim.js'),
    { hash } = S;

  const fresh = S.fresh,
    check = S.check;
  S.fresh = () => ({ ...fresh(), rare: {} });
  S.check = g => {
    const o = check(g);
    g.rare = g.rare || {};
    return o;
  };

  S.RARE = {
    /* the first day there could be one, and how many days between any two */
    from: 10,
    gap: 6,
    /* how likely each of them is on a day that's right for it: the first time, and every time after */
    bow: [0.7, 0.3],
    fall: [0.22, 0.08],
    lie: [0.55, 0.2]
  };
  const RUNS = ['A', 'B', 'C', 'D', 'E', 'X'],
    SALT = { bow: 61, fall: 67, lie: 71 },
    clear = k => k === 'sun' || k === 'hot';
  /* nobody left waiting for Rebecca, nobody fallen out, everybody happy enough, and people think well of the place */
  S.goingWell = g =>
    g.day >= S.RARE.from &&
    g.trust >= 3 &&
    g.rab.length > 0 &&
    !(g.warns || []).length &&
    !g.rab.some(r => r.edge > g.day || S.ails(r).some(x => (x.o.w || 0) > 0 || S.cantWait(x))) &&
    g.rab.reduce((n, r) => n + r.well, 0) / g.rab.length >= 60;
  /* everybody outside, and whether there's any of them who wouldn't lie down today. Long claws never stopped anybody */
  const POORLY = ['gut', 'chest', 'drops', 'flies', 'tilt'];
  S.outside = g => g.rab.filter(r => RUNS.includes(r.pen) && !S.away(r));
  const couldnt = r => r.ill || (r.sign && POORLY.includes(r.sign.k));
  const RIGHT = {
    /* it's got to rain, with the sun out as well. It's never warm enough in winter for rain */
    bow: g => S.weather(g).k === 'rain' && S.season(g.day) !== 3,
    /* a warm afternoon, and enough of them for it to be something to see */
    lie: g => {
      const l = S.outside(g);
      return clear(S.weather(g).k) && S.season(g.day) !== 3 && l.length > 2 && !l.some(couldnt);
    },
    /* a clear night, and not too much moon. The first fortnight's nights have all got a picture of their own already */
    fall: g => {
      const n = g.day % 28,
        w = S.weather(g).k;
      return (clear(w) || w === 'frost') && !(n > 11 && n < 17) && g.day > 15;
    }
  };
  /* is it today? It's always the same answer for the same day, so going back to your last save doesn't change it */
  S.rareOn = (g, k) =>
    S.goingWell(g) &&
    RIGHT[k](g) &&
    g.day - Math.max(-99, ...Object.values(g.rare)) > S.RARE.gap &&
    hash(g.seed, g.day, SALT[k]) < S.RARE[k][g.rare[k] ? 1 : 0];
  S.rareSeen = (g, k) => {
    g.rare[k] = g.day;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
