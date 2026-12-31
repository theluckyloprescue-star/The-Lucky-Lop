/* The Lucky Lop: little moments. Two or three a day, each with a reason, most of them only there to be noticed.
   Nothing here nags: no message, no list. One at most asks for something, and it waits a few days, then quietly passes.
   They use their own dice (the day and the save), so nothing else in the game moves because of them */
(root => {
  const S = root.Sim || require('./sim.js'),
    D = root.LD,
    { has, you, well } = S.k,
    { max, min } = Math;
  const sing = r => !S.away(r) && r.pen && !S.isQuar(r.pen) && r.pen !== 'X' && !r.q && !r.kits,
    fine = r => sing(r) && !r.ill && !r.sign && !(r.rest > 0),
    wx = (g, d = g.day) => S.weather(g, d).k,
    se = g => S.season(g.day),
    dry = g => !['rain', 'snow'].includes(wx(g)),
    sunny = g => ['sun', 'hot'].includes(wx(g)),
    dice = (g, n) => S.hash(g.seed, g.day, 900 + n);
  const inToday = g =>
      g.help.filter(h => h.duty && h.duty !== 'off' && h.duty !== 'desk' && h.duty !== 'drive' && h.home !== g.day),
    SIDE = [
      ['A', 'C'],
      ['B', 'D']
    ];

  /* t: when it can be found. rest: days before it can come round again. w: how likely. if: the reason (may give back who it is about).
     say: what you see. opts: something you could do, if you like. wait: how many days it waits for an answer. stay: it is there until the season turns */
  D.MOM = {
    deliv: {
      t: [575, 800],
      rest: 9,
      w: 3,
      see: WORDS.moments.whatIsIvyDoing,
      if: g => dry(g) && g.ivy.lv > 0 && g.q.some(e => e.k === 'deliver' && e.l && e.l.hay),
      say: WORDS.moments.ivyIsSittingOn,
      opts: [[WORDS.moments.offerSomeParsley], ['Wait']],
      do: (g, v) => (v ? WORDS.moments.youWaitedSheWaited : WORDS.moments.sheHasEatenThe)
    },
    dig: {
      t: [500, 1080],
      rest: 14,
      w: 3,
      wait: 3,
      who: r => fine(r) && r.trait === 'digger',
      if: g => !g.mom.dig,
      say: WORDS.moments.nHasDugA,
      opts: [[WORDS.moments.fillItIn], [WORDS.moments.letHCarryOn]],
      do: (g, v, r) => {
        if (v) {
          g.mom.dig = { id: r.id, day: g.day };
          well(r, 3);
          return WORDS.moments.youLeftItS;
        }
        return WORDS.moments.nWatchedYouFill;
      }
    },
    spoon: {
      t: [500, 1080],
      rest: 99,
      w: 9,
      who: (r, g) =>
        g.mom.dig && g.mom.dig.id === r.id && sing(r) && g.day - g.mom.dig.day > 1 && g.day - g.mom.dig.day < 12,
      say: WORDS.moments.nHasDugUp
    },
    glove: {
      t: [480, 1080],
      rest: 12,
      w: 1.4,
      wait: 2,
      if: g => !g.dona && (g.gone.some(r => r.day === g.day - 1) || (g.lastEvent && g.day - g.lastEvent.day < 2)),
      say: WORDS.moments.thereIsAGlove,
      opts: [[WORDS.moments.putItInThe], [WORDS.moments.leaveItThere]],
      do: (g, v) => {
        if (v) return WORDS.moments.stillOnTheGate;
        g.mom.glove = g.day;
        return WORDS.moments.somebodyWillBeBack;
      }
    },
    wave: {
      t: [870, 990],
      rest: 7,
      w: 1.6,
      see: WORDS.moments.whoIsThat,
      if: g => g.S >= 40 && dry(g) && S.wd(g.day) % 6 && g.rab.some(sing),
      pick: g => g.rab.filter(sing),
      say: WORDS.moments.sixFacesOverThe,
      opts: [['Wave'], [WORDS.moments.holdUpAPhoto]],
      do: (g, v) => {
        g.S += 0.3;
        return v ? WORDS.moments.thereWasANoise : WORDS.moments.theyAllWavedBack;
      }
    },
    tea: {
      t: [560, 980],
      rest: 9,
      w: 1.4,
      if: g => inToday(g).length > 1 && dry(g),
      say: [WORDS.moments.aSaysTheMilk, WORDS.moments.aAndBHave, WORDS.moments.bHasMadeThe]
    },
    rhub: {
      t: [600, 760],
      rest: 30,
      w: 1.2,
      see: WORDS.moments.talkToKeith,
      talk: 'keith',
      if: g => g.beats.keith && se(g) < 2 && dry(g) && !S.keithBusy(g),
      say: [[WORDS.moments.myRhubarbIsUp, WORDS.moments.iKnowNotFor, WORDS.moments.iOnlyWantedTo]]
    },
    spar: {
      t: [470, 690],
      rest: 8,
      w: 1.2,
      if: g => se(g) < 2 && sunny(g),
      say: [WORDS.moments.elevenSparrowsAllTalking, WORDS.moments.theSparrowsHaveHad]
    },
    kseat: {
      t: [810, 970],
      rest: 12,
      w: 1.2,
      see: WORDS.moments.isThatKeith,
      if: g => g.beats.keith && sunny(g) && !S.keithBusy(g),
      say: [WORDS.moments.keithSatDownFor, WORDS.moments.heIsNotAsleep]
    },
    roof: {
      t: [660, 860],
      rest: 7,
      w: 1.4,
      who: r => fine(r) && r.hearts >= 1.5 && r.trait !== 'shy',
      say: [WORDS.moments.nIsOnThe, WORDS.moments.nCanSeeEverything]
    },
    towel: {
      t: [500, 1020],
      rest: 10,
      w: 1,
      if: g => wx(g) === 'cloud',
      say: WORDS.moments.theWindHasHad,
      opts: [[WORDS.moments.fetchItDown], [WORDS.moments.leaveIt]],
      do: (g, v) => (v ? WORDS.moments.youLeftItThe : WORDS.moments.downItComesIt)
    },
    duck: {
      t: [470, 860],
      rest: 10,
      w: 1.8,
      if: g => dry(g) && wx(g, g.day - 1) === 'rain' && se(g) < 3,
      say: [WORDS.moments.thereIsADuck, WORDS.moments.theDuckIsBack]
    },
    snow: {
      t: [480, 1000],
      rest: 30,
      w: 5,
      wait: 2,
      see: WORDS.moments.lookAtTheSnow,
      if: g => wx(g) === 'snow' && !S.momStay(g, 'snowr'),
      say: WORDS.moments.thereIsJustEnough,
      opts: [[WORDS.moments.makeASnowRabbit, '15 min'], [WORDS.moments.leaveItWhite]],
      do: (g, v) => {
        if (v) return WORDS.moments.youLeftItNot;
        S.tick(g, 15);
        g.mom.stay.snowr = g.day;
        return WORDS.moments.itHasVeryGood;
      }
    },
    prints: {
      t: [470, 900],
      rest: 20,
      w: 3,
      if: g => wx(g) === 'snow' && g.ivy.lv > 0,
      say: WORDS.moments.bigFlatFootprintsAll
    },
    nose: {
      t: [620, 960],
      rest: 10,
      w: 1.3,
      who: r => fine(r),
      if: g => se(g) < 2 && sunny(g),
      say: WORDS.moments.aButterflyHasSat
    },
    robin: {
      t: [470, 720],
      rest: 9,
      w: 1.2,
      if: g => se(g) > 1,
      say: [WORDS.moments.theRobinIsOn, WORDS.moments.theRobinHasFollowed]
    },
    balloon: { t: [690, 860], rest: 25, w: 0.7, if: g => dry(g) && g.rab.some(sing), say: WORDS.moments.aRedBalloonOn },
    icevan: {
      t: [780, 960],
      rest: 5,
      w: 3,
      see: WORDS.moments.whatIsThatTune,
      if: g => wx(g) === 'hot',
      say: WORDS.moments.itIsTheIce,
      opts: [[WORDS.moments.getOne, '£2'], [WORDS.moments.notToday]],
      do: (g, v) => {
        if (v || g.cash < 2) return WORDS.moments.youLetItGo;
        S.pay(g, WORDS.moments.teaAndTreats, -2);
        you(g, 9);
        return WORDS.moments.youHadYoursBy;
      }
    },
    apple: {
      t: [520, 960],
      rest: 9,
      w: 1.6,
      if: g => se(g) === 2,
      say: WORDS.moments.anAppleHasCome,
      opts: [[WORDS.moments.cutACleanOne, WORDS.moments.aThinSliceEach], [WORDS.moments.leaveItForThe]],
      do: (g, v) => {
        if (v) return WORDS.moments.theBlackbirdsHaveCalled;
        for (const r of [g.ivy, ...g.rab]) if (!S.away(r) && !r.ill) well(r, 2);
        return WORDS.moments.noCoreNoPips;
      }
    },
    leaves: {
      t: [560, 900],
      rest: 12,
      w: 2,
      if: g => se(g) === 2 && dry(g) && g.ivy.lv > 0,
      say: WORDS.moments.somebodyHasSweptThe
    },
    noses: {
      t: [500, 1000],
      rest: 9,
      w: 3,
      if: g => {
        if (g.ch < 2 || !dry(g)) return 0;
        for (const [a, b] of SIDE) {
          const x = g.rab.filter(r => r.pen === a),
            y = g.rab.filter(r => r.pen === b);
          if (
            x.length === 1 &&
            y.length === 1 &&
            [...x, ...y].every(r => fine(r) && r.neut && !r.pair && !r.away) &&
            !S.bondOf(g, x[0].id) &&
            !S.bondOf(g, y[0].id) &&
            S.match(g, x[0], y[0]) === 'good'
          )
            return { id: x[0].id, id2: y[0].id };
        }
        return 0;
      },
      say: WORDS.moments.nAndMHave,
      do0: (g, r, e) => {
        const o = S.rabbit(g, e.id2);
        for (const x of [r, o]) if (x) S.likeAll(x);
      }
    },
    snap: {
      t: [600, 840],
      rest: 14,
      w: 1.2,
      see: WORDS.moments.sayHello,
      talk: 'any',
      if: g => g.S >= 18 && dry(g),
      say: [
        [WORDS.moments.isItAllRight, WORDS.moments.mySisterHasRabbits],
        [WORDS.moments.iFollowYouOnline, WORDS.moments.noILikeIt]
      ],
      do0: g => {
        g.S += 0.4;
      }
    },
    news: {
      t: [600, 900],
      rest: 5,
      w: 2.4,
      see: WORDS.moments.sayHello,
      talk: 'fam',
      if: g => {
        if (!dry(g)) return 0;
        const l = g.gone.filter(r => g.day - r.day > 5 && r.fam !== undefined && !(g.mom.told || []).includes(r.id));
        return l.length ? { gid: l[(dice(g, 31) * l.length) | 0].id } : 0;
      },
      do0: (g, r, e) => {
        (g.mom.told = g.mom.told || []).push(e.gid);
        if (g.mom.told.length > 30) g.mom.told.shift();
        g.S += 0.3;
        g.good = min(6, g.good + 0.05);
      }
    },
    hat: {
      t: [480, 900],
      rest: 25,
      w: 1,
      if: g => g.beats.brenda && wx(g) === 'cloud',
      say: WORDS.moments.thatIsBrendasHat
    },
    snails: {
      t: [470, 960],
      rest: 9,
      w: 1.2,
      if: g => (wx(g) === 'rain' || wx(g, g.day - 1) === 'rain') && se(g) < 3,
      say: [WORDS.moments.twoSnailsOnThe, WORDS.moments.theSameTwoSnails]
    },
    web: { t: [470, 680], rest: 11, w: 1.3, if: g => se(g) === 2 && dry(g), say: WORDS.moments.aWebAcrossThe },
    drawing: {
      t: [520, 1000],
      rest: 40,
      w: 1.6,
      if: g => g.S >= 30 && S.wd(g.day) % 6,
      say: WORDS.moments.somebodyFromClass4B
    },
    lamb: {
      t: [500, 900],
      rest: 14,
      w: 1.4,
      if: g => g.beats.farmer && se(g) === 0 && dry(g),
      say: WORDS.moments.oneOfMrOddys
    },
    mug: {
      t: [600, 900],
      rest: 8,
      w: 1.6,
      if: g => inToday(g).length && dry(g),
      say: WORDS.moments.aMugOfTea,
      opts: [[WORDS.moments.drinkIt], [WORDS.moments.leaveItForNow]],
      do: (g, v) => {
        if (v) return WORDS.moments.itWillStillBe;
        you(g, 12);
        return WORDS.moments.itIsExactlyHow;
      }
    },
    sunfl: {
      t: [470, 1200],
      rest: 99,
      w: 2,
      stay: 1,
      /* not if you've planted some yourself */
      if: g => se(g) === 1 && S.sd(g.day) > 4 && !(g.half && g.half.sow),
      say: [WORDS.moments.aSunflowerHasCome, WORDS.moments.theSunflowerIsTaller]
    },
    bees: {
      t: [560, 960],
      rest: 11,
      w: 1.5,
      if: g => g.beats.flowers && se(g) < 2 && sunny(g),
      say: WORDS.moments.fourFlowersAndFour
    },
    ringer: {
      t: [500, 880],
      rest: 15,
      w: 1.1,
      see: WORDS.moments.isThatThePhone,
      if: g => g.day > 9 && se(g) < 2 && dry(g),
      say: WORDS.moments.thePhoneIsRinging
    },
    cat: {
      t: [600, 960],
      rest: 12,
      w: 1.2,
      if: g => g.ivy.lv > 0 && dry(g),
      say: g =>
        (g.beats.pem1 ? WORDS.moments.mrPembertonsCat : WORDS.moments.nextDoorsCat) + WORDS.moments.hasLookedAtIvy
    },
    brave: {
      t: [480, 1020],
      rest: 4,
      w: 2.6,
      who: (r, g) =>
        fine(r) &&
        !r.pair &&
        r.hearts >= 1.6 &&
        r.hearts < 3.4 &&
        g.day - r.day > 3 &&
        !(g.mom.brave || []).includes(r.id),
      say: WORDS.moments.nHeardYouComing,
      do0: (g, r) => {
        (g.mom.brave = g.mom.brave || []).push(r.id);
        if (g.mom.brave.length > 40) g.mom.brave.shift();
      }
    },
    pillow: {
      t: [640, 980],
      rest: 8,
      w: 1.6,
      who: (r, g) => fine(r) && r.pair && S.partner(g, r) && fine(S.partner(g, r)),
      say: [WORDS.moments.nIsUsingM, WORDS.moments.nAndMHaveBeen]
    },
    hedg: {
      t: [470, 900],
      rest: 10,
      w: 4,
      if: g =>
        has(g, 'camera') &&
        S.hash(g.seed, g.day - 1, 9) <= 0.8 &&
        ((S.hash(g.seed, g.day - 1, 10) * D.NIGHT.length) | 0) === 0,
      say: WORDS.moments.verySmallFootprintsTwice
    },
    kite: {
      t: [560, 1000],
      rest: 20,
      w: 1,
      wait: 2,
      if: g => wx(g) === 'cloud' && se(g) !== 3,
      say: WORDS.moments.thereIsAKite,
      opts: [[WORDS.moments.getItDown, '10 min'], [WORDS.moments.notNow]],
      do: (g, v) => {
        if (v) return '';
        S.tick(g, 10);
        g.S += 0.5;
        return WORDS.moments.itTookARake;
      }
    },
    bats: { t: [1090, 1250], rest: 9, w: 1.1, if: g => se(g) < 3 && dry(g), say: WORDS.moments.batsOverThePath },
    nest: {
      t: [470, 1200],
      rest: 99,
      w: 2,
      stay: 1,
      if: g => se(g) === 0 && g.day > 6 && S.sd(g.day) < 9,
      say: [WORDS.moments.aBlueTitHas, WORDS.moments.thereIsALot]
    },
    dog: {
      t: [930, 1080],
      rest: 8,
      w: 1.2,
      if: g => g.day > 5,
      say: [WORDS.moments.somebodyWalksAnOld, WORDS.moments.theOldDogStopped]
    },
    hen: {
      t: [500, 900],
      rest: 20,
      w: 1.2,
      see: WORDS.moments.isThatAHen,
      if: g => g.beats.farmer && dry(g),
      say: WORDS.moments.thereIsAHen,
      opts: [[WORDS.moments.ringMrOddy], [WORDS.moments.letHerLookRound]],
      do: (g, v) => (v ? WORDS.moments.sheLookedRoundThen : WORDS.moments.heSaysSheDoes)
    },
    swallow: {
      t: [480, 1080],
      rest: 50,
      w: 2,
      if: g => se(g) === 0 && S.sd(g.day) > 6 && dry(g),
      say: WORDS.moments.theFirstSwallowIt
    },
    smell: {
      t: [620, 960],
      rest: 9,
      w: 3,
      see: WORDS.moments.sayHello,
      talk: 'any',
      if: g => dry(g) && (g.made || []).some(m => ['cup', 'slice', 'whole'].includes(m.k) && g.day - m.day < 2),
      say: [[WORDS.moments.isThatCakeIt, WORDS.moments.iWillWaitFor]],
      do0: g => {
        g.S += 0.4;
      }
    },
    proud: {
      t: [600, 960],
      rest: 4,
      w: 4,
      see: WORDS.moments.sayHello,
      talk: 'any',
      if: g => {
        const r = g.ribbon || {},
          k = Object.keys(r).filter(k => g.day - r[k] < 5 && g.day > r[k] && !(g.mom.proud || []).includes(k))[0];
        return k && dry(g) ? { b: k } : 0;
      },
      say: g => {
        const e = S.momFind(g, 'proud'),
          n = S.k.the(D.SHOP[e.b].n);
        return [[WORDS.moments.weCameToSee + n + '.', WORDS.moments.iSaidItWould]];
      },
      do0: (g, r, e) => {
        (g.mom.proud = g.mom.proud || []).push(e.b);
        g.S += 0.4;
      }
    },
    sunp: { t: [560, 960], rest: 8, w: 1.2, in: 'office', if: g => sunny(g), say: WORDS.moments.ivyIsAsleepIn },
    geese: {
      t: [960, 1150],
      rest: 12,
      w: 1.1,
      if: g => se(g) === 2 && dry(g),
      say: WORDS.moments.geeseGoingSomewhereWarm
    }
  };

  S.momFind = (g, k) => (g.mom.now || []).find(e => e.k === k) || (g.mom.ask && g.mom.ask.k === k ? g.mom.ask : null);
  /* things that stay for a season: a flower, a nest, a rabbit made of snow */
  S.momStay = (g, k) => {
    const m = S.mom(g),
      d = m.stay[k];
    return d !== undefined && S.season(d) === S.season(g.day) && g.day - d < 14 && !(k === 'snowr' && g.day - d > 6)
      ? g.day - d + 1
      : 0;
  };
  /* how the nest in the sign is getting on: building, eggs, then a lot of shouting, five faces, and on the last day of spring they fly */
  S.nestAt = g => {
    const n = g.mom ? S.momStay(g, 'nest') : 0;
    return !n ? '' : S.sd(g.day) === 14 ? 'fly' : n < 3 ? 'build' : n < 4 ? 'eggs' : n < 6 ? 'feed' : 'faces';
  };
  S.mom = g => (g.mom = g.mom || { seen: {}, last: {}, now: [], ask: null, stay: {}, day: 0 });
  /* a bad day needs you elsewhere: somebody is poorly, or the vet is waited for */
  S.hardDay = g => g.rab.some(r => r.ill && !r.ill.vet && !S.away(r)) || g.visit === g.day || g.debt > 0;
  const made = (g, k, i) => {
    const u = D.MOM[k],
      m = g.mom;
    if ((m.last[k] !== undefined && g.day - m.last[k] < u.rest) || (u.stay && S.momStay(g, k))) return null;
    let e = { k, day: g.day };
    if (u.who) {
      const l = g.rab.filter(r => u.who(r, g));
      if (!l.length) return null;
      e.id = l[(dice(g, 100 + i) * l.length) | 0].id;
    }
    if (u.if) {
      const c = u.if(g);
      if (!c) return null;
      if (typeof c === 'object') Object.assign(e, c);
    }
    if (u.pick) {
      const l = u.pick(g);
      if (!l.length) return null;
      e.id = l[(dice(g, 100 + i) * l.length) | 0].id;
    }
    if (k === 'tea') {
      const l = inToday(g);
      e.a = l[0].k;
      e.b = l[1].k;
    }
    return e;
  };
  /* choose today's. Called once each morning, after everything else is known */
  S.momDay = g => {
    const m = S.mom(g),
      hard = S.hardDay(g);
    m.now = [];
    m.day = g.day;
    if (m.ask && (g.day > m.ask.until || (m.ask.id && !S.rabbit(g, m.ask.id)))) m.ask = null;
    if (m.glove && g.day > m.glove) {
      if (!g.dona) {
        const i = D.LEFT.findIndex(x => x.t === 'some old towels');
        g.dona = {
          i,
          who: WORDS.moments.somebodyWithTwoGloves,
          say: WORDS.moments.youKeptItSafe,
          why: 'glove',
          day: g.day
        };
      }
      delete m.glove;
    }
    if (g.day < 3 || g.opening < 9) return;
    /* one fewer on a day when one of the rabbits has something to show you, so that days never fill up */
    const told = !hard && S.plotToday && S.plotToday(g).length ? 1 : 0;
    let n = (hard ? 1 : dice(g, 0) < 0.45 ? 3 : 2) - (m.ask && !hard ? 1 : 0) - told,
      folk = 0;
    const l = Object.keys(D.MOM)
      .map((k, i) => ({ k, u: D.MOM[k], e: made(g, k, i) }))
      .filter(x => x.e && !(x.u.wait && (hard || m.ask)) && !(hard && (x.u.opts || x.u.talk)));
    for (let i = 0; i < n && l.length; i++) {
      const W = l.map(x => x.u.w * (m.seen[x.k] ? 0.5 : 1)),
        sum = W.reduce((a, b) => a + b, 0);
      let t = dice(g, 10 + i) * sum,
        at = 0;
      while (at < l.length - 1 && (t -= W[at]) >= 0) at++;
      const x = l.splice(at, 1)[0];
      if (x.u.talk) {
        if (folk) {
          i--;
          continue;
        }
        folk = 1;
      }
      m.last[x.k] = g.day;
      if (x.u.wait) {
        x.e.until = g.day + x.u.wait - 1;
        m.ask = x.e;
        for (let j = l.length - 1; j >= 0; j--) if (l[j].u.wait) l.splice(j, 1);
      } else m.now.push(x.e);
      if (x.u.stay) m.stay[x.k] = g.day;
      /* one thing about each rabbit is plenty */ if (x.e.id)
        for (let j = l.length - 1; j >= 0; j--) if (l[j].e.id === x.e.id || l[j].e.id2 === x.e.id) l.splice(j, 1);
    }
  };
  /* what is there to be found right now */
  S.momNow = g => {
    const m = S.mom(g),
      on = e => {
        const [a, b] = D.MOM[e.k].t;
        return g.min >= a && g.min < b && !(e.id && !S.rabbit(g, e.id));
      };
    return [...m.now.filter(e => !e.over && e.day === g.day), ...(m.ask && !m.ask.over ? [m.ask] : [])].filter(on);
  };
  const who = (g, e) => (e.id ? S.rabbit(g, e.id) : null);
  S.momFill = (g, e, t) => {
    const r = who(g, e),
      o = r && (e.id2 ? S.rabbit(g, e.id2) : r.pair ? S.partner(g, r) : null),
      q = e.gid && g.gone.find(x => x.id === e.gid);
    t = t.replace(/\{m\}/g, o ? o.name : WORDS.moments.aFriend);
    if (e.a) t = t.replace('{a}', S.nm(e.a)).replace('{b}', S.nm(e.b));
    return S.say(t, r || q || { name: '', sex: 'girl' });
  };
  /* the words for one, as a list of lines */
  S.momSay = (g, e) => {
    const u = D.MOM[e.k];
    if (e.k === 'news')
      return D.MOMNEWS[((g.mom.seen.news || {}).n || 0) % D.MOMNEWS.length].map(t => S.momFill(g, e, t));
    let s = typeof u.say === 'function' ? u.say(g) : u.say;
    if (Array.isArray(s)) s = s[(g.mom.seen[e.k] ? g.mom.seen[e.k].n : 0) % s.length];
    return (Array.isArray(s) ? s : [s]).map(t => S.momFill(g, e, t));
  };
  /* noticed: into the scrapbook, with the words as they were. Gives back 1 the first time */
  S.momSeen = (g, e, t) => {
    const m = g.mom,
      u = D.MOM[e.k],
      s = m.seen[e.k],
      r = who(g, e);
    if (u.do0 && !e.did) {
      e.did = 1;
      u.do0(g, r, e);
    }
    if (e.did2) return 0;
    e.did2 = 1;
    m.seen[e.k] = { n: (s ? s.n : 0) + 1, d: g.day, t };
    if (e.gid) {
      const q = g.gone.find(x => x.id === e.gid);
      if (q) q.nw = t;
    }
    return s ? 0 : 1;
  };
  S.momDo = (g, e, v) => {
    const u = D.MOM[e.k],
      t = u.do ? u.do(g, v, who(g, e), e) : '';
    if (g.mom.ask === e && !t) {
      return '';
    }
    if (g.mom.ask === e) g.mom.ask = null;
    e.over = 1;
    return t ? S.momFill(g, e, t) : '';
  };
  S.momCount = g => Object.keys(S.mom(g).seen).length;
})(typeof globalThis !== 'undefined' ? globalThis : this);
