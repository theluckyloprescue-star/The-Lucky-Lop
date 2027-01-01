/* The Lucky Lop: the last day of the story. Who comes through the gate, who says something, and what they say. It all comes from what you've done, and from what
   you said to people when you met them, and nobody tells you which bits are yours. The words are in words/lastday.js, and lastday.js draws it.
   g.gave           { scene: [every answer you gave in it, counting from 0] }, since 0.37.0. Before that, there's only what people remember about you (g.mind)
   g.stats.looked   how many times Ms Hallam's had to come and look round */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { min } = Math,
    /* a helper who's this worn out nods off */
    WORN = 35;

  /* ---------- what you said ---------- */
  const check = S.check;
  S.check = g => {
    check(g);
    /* in 0.36.0 it was in g.said, which is the list of messages (main.js). Only the robots' rescues have it there */
    if (g.said && !Array.isArray(g.said)) {
      g.gave = g.said;
      delete g.said;
    }
    g.gave = g.gave || {};
    return g;
  };
  S.say1 = (g, id, i) => {
    if (i < 0) return;
    const l = ((g.gave = g.gave || {})[id] = g.gave[id] || []);
    if (!l.includes(i)) l.push(i);
  };
  const beatDone = S.beatDone;
  S.beatDone = (g, id, fx) => {
    const b = S.beatOf(id);
    beatDone(g, id, fx);
    if (b)
      S.say1(
        g,
        id,
        b.opts.findIndex(o => o[2] === fx)
      );
  };
  /* every answer you gave in that scene. An older rescue only knows about the ones somebody's kept in mind, and only if just one of the answers would've done it */
  S.youSaid = (g, id) => {
    if (g.gave && g.gave[id]) return g.gave[id];
    const b = S.beatOf(id),
      l = [];
    if (!b || !(g.beats[id] || g.tw[id])) return l;
    const keys = b.opts.map(o => Object.entries((o[2] || {}).mind || {}).map(([w, k]) => w + '.' + [].concat(k)[0]));
    keys.forEach((k, i) => {
      if (
        k.some(
          q =>
            keys.filter(z => z.includes(q)).length === 1 &&
            (g.mind[q.split('.')[0]] || []).some(m => m.k === q.split('.')[1])
        )
      )
        l.push(i);
    });
    return l;
  };

  /* ---------- Ms Hallam said you'd never see her again, if you always rang your vet ---------- */
  const hallam = S.hallam;
  S.hallam = g => {
    const o = hallam(g);
    if (o) S.count(g, 'looked');
    return o;
  };
  const clean = g => S.youSaid(g, 'hallam').length > 0 && !g.stats.looked && !g.stats.fine && !g.insp;

  /* ---------- the day itself ----------
     folk    everybody you've met, and the one you've known longest first
     asleep  the helper who's most worn out, if any of them are
     guests  people who only come because of something you did: the man with the cat carrier, the man from the pet shop, Josie and Amir, and Ms Hallam
     willie  bale: you went halves with him, so he brings one to sit on. chair: you didn't, so there's an empty chair. Nothing if you've never met
     say     [who, what they say]. Brenda, and then the few you've got to know best, in the order you met them */
  S.lastDay = g => {
    const L = D.LASTDAY,
      folk = S.lampWho(g),
      worn = g.help
        .filter(h => h.k !== 'brenda' && folk.includes(h.k) && h.mood < WORN)
        .sort((a, b) => a.mood - b.mood)[0],
      asleep = worn ? worn.k : '',
      guests = [
        (g.tw.carrier_photo || S.youSaid(g, 'carrier').some(i => i < 2)) && 'paul',
        g.beats.pet3 && 'manager',
        g.bs && g.bs.wed && g.bs.wed.st === 'done' && 'pair',
        clean(g) && 'hallam'
      ].filter(Boolean),
      end = (g.half || {}).end;
    /* what somebody's got to say: whatever goes with the first thing in their list that you really said to them */
    const line = k => {
      const l = L.say[k],
        q = Object.keys(l).find(q => {
          const [id, i] = q.split('.');
          return i !== undefined && S.youSaid(g, id).includes(+i) && !(q === 'maureen.1' && !folk.includes('farmer'));
        });
      return { t: l[q || 'any'], yours: !!q };
    };
    /* how well you've got to know them: how far they've got with their own story, whether you said something they've remembered, and how you've looked after them */
    const near = k => {
      const h = S.helper(g, k);
      return (((g.tale || {})[k] || {}).i || 0) + (line(k).yours ? 2 : 0) + (h ? (h.mood - 50) / 25 : 0);
    };
    const best = folk
      .filter(k => k !== 'brenda' && k !== asleep)
      .map((k, i) => [k, near(k) - i * 0.01])
      .sort((a, b) => b[1] - a[1])
      .slice(0, guests.length > 2 ? 3 : 4)
      .map(x => x[0]);
    return {
      folk,
      asleep,
      guests,
      willie: end === 'half' ? 'bale' : end === 'all' ? 'chair' : '',
      say: folk.filter(k => k === 'brenda' || best.includes(k)).map(k => [k, line(k).t]),
      last: g.beats.cuppa ? L.list : L.last
    };
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
