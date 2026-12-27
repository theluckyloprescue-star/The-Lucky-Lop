/* The Lucky Lop: small things that nobody has to do.
   Little projects: one at a time, a bit each day, free, and never urgent. Somebody turns up with an idea, and you can help or not.
   What they leave behind is only there to be looked at */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { has, you, trust } = S.k,
    { min, max } = Math;

  /* k, who has the idea, when it can come up, where it goes, and how many goes it takes */
  D.PROJECTS = [
    {
      k: 'owl',
      n: WORDS.little.anOwlBox,
      who: 'keith',
      if: g => S.hasLand(g, 'meadow') && g.beats.keith,
      goes: [WORDS.little.holdTheLadder, WORDS.little.holdItStillThis],
      ask: [WORDS.little.iHaveMadeAn, WORDS.little.youHaveATree],
      mid: WORDS.little.itIsUpIt,
      end: [WORDS.little.theRightWayUp, WORDS.little.nowWeWaitOwls]
    },
    {
      k: 'wild',
      n: WORDS.little.aWildflowerPatch,
      who: 'maureen',
      if: g => S.hasLand(g, 'meadow') && g.beats.maureen && S.season(g.day) !== 3,
      goes: [WORDS.little.rakeItOver, WORDS.little.scatterTheSeed, WORDS.little.waterItIn],
      ask: [WORDS.little.iHaveHalfA, WORDS.little.itWouldTakeThree],
      mid: WORDS.little.bareEarthAndA,
      end: [WORDS.little.thatIsItDone, WORDS.little.theBeesWillTell]
    },
    {
      k: 'hog',
      n: WORDS.little.aHedgehogCorner,
      who: 'sam',
      if: g => S.hasLand(g, 'field') && g.beats.sam2,
      goes: [WORDS.little.pileUpTheLogs, WORDS.little.fillItWithLeaves],
      ask: [WORDS.little.iReadAboutHedgehogs, WORDS.little.theyWantLogsLeaves],
      mid: WORDS.little.aNeatPileOf,
      end: [WORDS.little.itLooksLikeA, WORDS.little.theyOnlyComeOut]
    },
    {
      k: 'glow',
      n: WORDS.little.lanternsForTheLong,
      who: 'femi',
      if: g => S.hasLand(g, 'field') && g.beats.femi,
      goes: [WORDS.little.hangUpHalfOf, WORDS.little.hangUpTheRest],
      ask: [WORDS.little.iFoundElevenOld, WORDS.little.theLongPathIs],
      mid: WORDS.little.halfAPathOf,
      end: [WORDS.little.thereNowIWill, WORDS.little.comeOutThisEvening]
    },
    {
      k: 'pond',
      n: WORDS.little.aSmallPond,
      who: 'dave',
      if: g => S.hasLand(g, 'field') && g.beats.dave2,
      goes: [WORDS.little.digABit, WORDS.little.digABitMore, WORDS.little.fillItUp],
      ask: [WORDS.little.iHaveGotA, WORDS.little.myDadHadA],
      mid: WORDS.little.itIsAHole,
      end: [WORDS.little.wePutARamp, WORDS.little.heWouldHaveLiked]
    },
    {
      k: 'books',
      n: WORDS.little.theBookBox,
      who: 'pemberton',
      if: g => g.beats.pem3,
      goes: [WORDS.little.holdTheNails],
      ask: [WORDS.little.iHaveBuiltA, WORDS.little.itIsWaterproofI],
      mid: '',
      end: [WORDS.little.iHavePutIn, WORDS.little.theyWillNotStay]
    },
    {
      k: 'mural',
      n: WORDS.little.aPictureOnThe,
      who: 'teacher',
      if: g => g.ch >= 4 && (g.talks || 0) + (g.tally.lessons || 0) > 0,
      goes: [WORDS.little.mixThePaint, WORDS.little.holdTheSmallOnes],
      ask: [WORDS.little.class4BWouldLike, WORDS.little.thereIsABare],
      mid: WORDS.little.soFarItIs,
      end: [WORDS.little.theBigOneIs, WORDS.little.theyWantedYouTo]
    }
  ];

  const st = g => (g.proj = g.proj || { k: '', n: 0, day: 0, next: 0, done: {} });
  /* the one that is being offered, or being built. Something new only comes along a few days after the last one */
  S.project = g => {
    const p = st(g);
    if (g.opening < 9 || g.ch < 2) return null;
    let d = p.k && D.PROJECTS.find(x => x.k === p.k);
    if (d && p.n >= d.goes.length) {
      p.done[p.k] = g.day;
      p.k = '';
      p.n = 0;
      d = null;
    }
    if (!d) {
      if (g.day < p.next) return null;
      d = D.PROJECTS.find(x => !p.done[x.k] && x.if(g));
      if (!d) return null;
    }
    return { d, n: p.k ? p.n : 0, on: !!p.k, can: p.day !== g.day && g.min < 1140 && g.min > 480 };
  };
  S.projDone = (g, k) => !!(g.proj && g.proj.done[k]);
  /* a bit more of it. True when that was the last bit */
  S.projGo = g => {
    const q = S.project(g),
      p = st(g);
    if (!q || !q.can) return 0;
    p.k = q.d.k;
    p.n++;
    p.day = g.day;
    you(g, 3);
    S.tick(g, 25);
    if (p.n < q.d.goes.length) return 0;
    p.done[p.k] = g.day;
    p.k = '';
    p.n = 0;
    p.next = g.day + 5;
    g.tally.projects = (g.tally.projects || 0) + 1;
    trust(g, 0.05);
    g.good = min(6, g.good + 0.15);
    return 1;
  };
  void has;
  void max;
})(typeof globalThis !== 'undefined' ? globalThis : this);
