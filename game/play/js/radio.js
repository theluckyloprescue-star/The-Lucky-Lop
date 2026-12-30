/* The Lucky Lop: the radio in the office, and what's said on it next. The words are in words/radio.js, and ../radio.js is what you see.
   It turns up on the desk once the shed's been fitted out, and it's only there for company: nothing on it matters, and you can switch it off.
   g.radio: { on: is it switched on, new: 1 until you've been told about it, n: how many things have been said,
     road, ads, hello: how far through each lot it's got, day: the last day it did the travel, at: the minute anything was last said } */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { has } = S.k;

  S.RADIO = {
    /* the first few days are full enough without it */
    from: 5,
    /* how long it leaves you alone, in the game's minutes, before it says something as you walk in */
    rest: 20,
    /* one in this many is only him saying hello */
    hello: 7
  };

  const start = S.startDay;
  S.startDay = g => {
    const o = start(g);
    if (!g.radio && g.day >= S.RADIO.from && has(g, 'fitout'))
      g.radio = { on: 1, new: 1, n: 0, road: 0, ads: 0, hello: 0, day: 0, at: 0 };
    return o;
  };

  /* Everybody's rescue hears them in an order of its own, and nothing comes round again until they've all been on.
     It shuffles by the rescue's number and not the game's dice, so having the radio on never changes anything that's going to happen */
  const next = (g, k, salt) => {
    const l = D.RADIO[k],
      i = g.radio[k]++,
      round = Math.floor(i / l.length);
    return l.map((t, j) => [S.hash(g.seed, j + 1, salt + round), t]).sort((a, b) => a[0] - b[0])[i % l.length][1];
  };
  S.radioRested = g => g.day * 1440 + g.min - g.radio.at >= S.RADIO.rest;
  S.radioSays = g => {
    const r = g.radio,
      road = D.RADIO.road;
    r.at = g.day * 1440 + g.min;
    if (!r.n++) return D.RADIO.first;
    /* the travel comes first, and there's only ever one lot of it a day. It's one long story, so it's told in order */
    if (r.day !== g.day) {
      r.day = g.day;
      return road[r.road++ % road.length];
    }
    return r.n % S.RADIO.hello ? next(g, 'ads', 300) : next(g, 'hello', 500);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
