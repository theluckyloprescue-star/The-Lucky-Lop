/* The Lucky Lop: about one rescue in fifty that closes gets somebody odd at the gate. Rules only, no screen.
   It's only for when the money or people's trust runs out, never after a rabbit's been ignored, and never twice in the same rescue.
   Nothing in the game mentions it anywhere else. Please don't add a trophy, a handbook page or a line on Google Play: the owner wants whoever gets it to feel like the only one.
   g.lift: the day you were brought back to. The words are in words/lift.js, and what you see is in lift.js */
(root => {
  const S = root.Sim,
    { max, round } = Math,
    ODDS = 50;
  /* was everything all right first thing this morning? The last morning that was is kept, and that's where the lift goes. tests/lift.js checks you can win from it */
  S.wasFine = g =>
    !g.over && !g.ended && g.opening >= 9 && !g.letter && !g.debt && !g.insp && !(g.loan && g.loan.owe > g.cash) && g.cash >= 40 && g.trust >= 1 && !(g.low > 0);
  S.liftDue = g =>
    !!g.over && ['money', 'trust'].includes(g.over.k) && !g.lift && S.hash(g.seed, g.over.day, 5021) < 1 / ODDS;
  /* what to see to first, going by what went wrong in the end */
  S.liftFirst = g => {
    const W = root.WORDS,
      D = root.LD;
    if (g.over.k === 'trust') {
      const n = { forms: 0, phone: 0, advice: 0, rounds: 0 },
        why = {
          [W.sim.aFamilyCouldNot]: 'forms',
          [W.sim.youAskedAFamily]: 'forms',
          [W.sim.aFamilyGaveUp]: 'forms',
          [W.sim.gaveTheWrongAdvice]: 'advice',
          [W.life.gaveTheWrongAdvice]: 'advice',
          [W.sim.nobodyAnsweredThePhone]: 'phone',
          [W.sim.somebodyWaitedAtThe]: 'phone'
        };
      for (const [a, t, x] of [...(g.whyWas || []), ...(g.why || [])]) if (a < 0) n[why[t] || 'rounds'] += x;
      return Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    }
    const n = { loan: 0, wages: 0, shop: 0, vet: 0 },
      shop = new Set(Object.values(D.SHOP).map(u => u.n)),
      vet = [W.life.vetTreatment, W.life.theVetPaidLater, W.sim.emergencyVet, W.sim.vetAndGroomer];
    for (const [d, t, a] of g.led) {
      if (g.day - d > 16 || a > 0) continue;
      if (t === W.poorly.borrowedTime) n.loan -= a;
      else if (shop.has(t) || t === W.you.workClothes) n.shop -= a;
      else if (vet.includes(t)) n.vet -= a;
      else if (t === D.BILLS.wages.n) n.wages -= a;
    }
    const k = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    return n[k] >= 90 ? k : 'sell';
  };
  /* a day that was all right, as good as new. was: the rescue that closed */
  S.liftBack = g => {
    g.lift = g.day;
    return g;
  };
  /* somebody on Thump the morning after, and nobody believes them. It never comes up again */
  S.liftSeen = g => (g.lift && g.day - g.lift > 0 && g.day - g.lift < 3 ? g.lift + 1 : 0);
})(typeof globalThis !== 'undefined' ? globalThis : this);
