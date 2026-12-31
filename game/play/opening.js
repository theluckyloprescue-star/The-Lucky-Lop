/* The Lucky Lop: how it all starts. The paper, a message, a night at the vet's, an idea, a delivery and a sign.
   The words are D.OPEN in words/callers.js, and the owner approves them. The pictures are in close.js and scenes.js.
   Until the van's been, there's nothing in the yard for rabbits: S.bare in js/stock.js.
   It never says what happened to her sisters, and nothing in the game may */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    T = LL.T,
    C = LL.Close,
    D = globalThis.LD,
    S = globalThis.Sim;
  const P = W.player,
    spr = W.spr,
    G = () => M.g,
    YOU = (M.you = () => ({ me: { ...M.look, on: { ...M.look.on } }, n: 'You' }));
  const carrier = o => spr('carr' + o, () => T.carrier(o));

  /* straw on the shed floor, and who is lying on it */
  const straw = () =>
    spr('straw', () => {
      const p = new LL.Px(150, 54),
        c = ['#b08a3a', '#d8b65a', '#f0d58a', '#c9a24a'];
      for (let i = 0; i < 210; i++) {
        const a = LL.rnd(i, 1, 21) * 6.283,
          d = Math.sqrt(LL.rnd(i, 2, 21)),
          x = 75 + Math.cos(a) * d * 64,
          y = 27 + Math.sin(a) * d * 20;
        p.line(x, y, x + LL.rnd(i, 3, 21) * 9 - 4, y + LL.rnd(i, 4, 21) * 3 - 1, c[i % 4]);
      }
      return p;
    });
  const bed = () => {
    W.extra = W.extra.filter(e => e.k !== 'straw');
    W.extra.push({ k: 'straw', scene: 'office', c: straw(), x: 404, y: 252, z: 170 });
  };
  const SPOTS = [
    ['sis1', 'loaf', 372, 226],
    ['sis0', 'loaf', 398, 244],
    ['sis2', 'half', 432, 222],
    ['sis3', 'shut', 446, 242]
  ];
  const sisters = () => {
    for (const [k, pose, x, y] of SPOTS)
      W.extra.push({
        k: 'sis',
        scene: 'office',
        c: spr('small' + k + pose, () => LL.rabbit(k, 'loaf', 0.68, { eyes: pose === 'loaf' ? 'open' : pose })),
        x,
        y,
        z: y
      });
  };
  const night = (min, scene, x, y, dir) => {
    const g = G();
    g.min = W.min = min;
    W.ivyAway = 1;
    W.ivyOut = 0;
    W.ivyBusy = 1;
    W.go(scene, x, y);
    P.dir = dir;
    P.act = '';
    P.path = null;
  };

  M.opening = async () => {
    const g = G(),
      run = M.run,
      live = () => M.run === run && !M.skipped,
      iv = S.pen(g, 'ivy'),
      O = D.OPEN,
      task = M.doTask;
    M.skipped = 0;
    M.frozen = 1;
    const pause = async ms => {
      M.cut = 1;
      await UI.wait(ms);
      M.cut = 0;
    };
    const scene = make =>
      new Promise(r => {
        const o = make(r);
        C.put(o);
        o.ready && o.ready();
        M.fade(0).then(() => {
          if (live()) M.cut = 0;
        });
      });

    /* 1. an evening in with the paper, and then a message */
    if (g.opening < 1) {
      if (!g.someday) {
        await M.someday();
        if (!live()) return;
      }
      night(1290, 'office', 250, 180, 'u');
      M.cut = 1;
      M.mood = 'title';
      await scene(C.paper);
      if (!live()) return;
      M.cut = 1;
      await M.fade(1);
      if (!live()) return;
      await scene(C.advert);
      if (!live()) return;
      M.cut = 1;
      await UI.wait(300);
      await M.fade(1);
      if (!live()) return;
      g.opening = 1;
      C.clear();
      M.save();
    }
    /* 2. they arrive */
    if (g.opening < 2) {
      night(1262, 'yard', 480, 196, 'l');
      W.npcs = [];
      const f = W.person('caller', D.PEOPLE.caller, 96, 236);
      f.ghost = 1;
      f.dir = 'r';
      W.extra = [
        [58, 238],
        [76, 244]
      ].map(([x, y]) => ({ k: 'carrier', scene: 'yard', c: carrier(0), x, y }));
      await M.fade(0);
      if (!live()) return;
      M.cut = 0;
      UI.toast(O.later, { pic: 'moon' });
      await task(O.gate, 'yard', 128, 238, WORDS.opening.sayHello, { icon: 'talk', mx: 96, my: 218, face: 'l' });
      if (!live()) return;
      f.say = 1;
      await UI.talk('caller', O.arrive, [[O.reply]]);
      f.say = 0;
      if (!live()) return;
      await task(O.lift, 'yard', 90, 242, WORDS.opening.pickThemUp, {
        icon: 'carrier',
        snd: 'lift',
        mx: 67,
        my: 240,
        face: 'l'
      });
      if (!live()) return;
      W.extra = [];
      P.carry = carrier(0);
      f.carry = carrier(0);
      f.sp = 84;
      f.path = [
        [150, 236],
        [452, 232],
        [470, 186]
      ];
      f.then = () => {
        f.dir = 'u';
      };
      g.opening = 2;
      M.save();
    }
    if (g.opening < 3) {
      if (g.min < 1200) night(1262, 'yard', 128, 238, 'r');
      W.ivyAway = 1;
      P.carry = carrier(0);
      bed();
      /* it's dark if the rescue's just been opened here */
      M.fade(0);
      await task(O.carry, 'office', 366, 214, WORDS.opening.putThemDown, {
        icon: 'carrier',
        snd: 'drop',
        mx: 404,
        my: 214,
        face: 'r'
      });
      if (!live()) return;
      P.carry = null;
      W.gone('caller');
      bed();
      sisters();
      W.ivyAway = 0;
      W.ivyBusy = 1;
      const b = W.ivy;
      b.hops = [];
      b.x = 412;
      b.y = 232;
      b.flip = 1;
      b.pose = 'front';
      b.t = 99;
      W.puff(404, 236, 8);
      await pause(700);
      if (!live()) return;
      await task(O.water, 'office', 384, 184, WORDS.opening.freshWater, { snd: 'water' });
      if (!live()) return;
      P.act = 'tend';
      P.actT = 0.4;
      await task(O.hay, 'office', 458, 184, 'Hay', { snd: 'hay' });
      if (!live()) return;
      P.act = 'tend';
      P.actT = 0.4;
      await pause(1500);
      if (!live()) return;
      /* 3. something is not right */
      M.cut = 1;
      await M.fade(1);
      if (!live()) return;
      C.put(C.five());
      await M.fade(0);
      if (!live()) return;
      await UI.wait(1500);
      if (!live()) return;
      M.cut = 0;
      await UI.tell(O.five);
      if (!live()) return;
      await UI.talk(YOU(), [O.wrong], [[WORDS.opening.ringTheVet, '', 'red']]);
      if (!live()) return;
      A.play('pick');
      M.cut = 1;
      await UI.wait(500);
      await M.fade(1);
      if (!live()) return;
      C.clear();
      g.opening = 3;
      M.save();
    }
    /* out into the rain, 4. the waiting room, and then the vet's room, where there's only Ivy */
    if (g.opening < 4) {
      night(1290, 'yard', 480, 176, 'd');
      W.npcs = [];
      W.extra = [];
      P.carry = carrier(0);
      M.cut = 1;
      await M.fade(0);
      if (!live()) return;
      A.play('door');
      await new Promise(r => {
        W.walk(P, 300, 234, r);
        setTimeout(r, 3600);
      });
      if (!live()) return;
      await M.fade(1);
      if (!live()) return;
      P.path = null;
      P.carry = null;
      const over = scene(C.waiting);
      await UI.wait(1900);
      if (!live()) return;
      await UI.tell(O.serious);
      if (!live()) return;
      await over;
      if (!live()) return;
      M.cut = 1;
      await M.fade(1);
      if (!live()) return;
      await scene(C.table);
      if (!live()) return;
      M.cut = 1;
      await M.fade(1);
      if (!live()) return;
      C.clear();
      g.opening = 4;
      M.save();
    }
    /* 5. home at dawn */
    if (g.opening < 5) {
      night(338, 'yard', 44, 234, 'r');
      W.npcs = [];
      W.extra = [];
      bed();
      P.carry = carrier(0);
      M.cut = 1;
      await M.fade(0);
      if (!live()) return;
      await UI.wait(900);
      M.cut = 0;
      if (!live()) return;
      await UI.talk(YOU(), [O.justUs]);
      if (!live()) return;
      await task(O.carryHer, 'office', 378, 218, WORDS.opening.putHerDown, {
        icon: 'carrier',
        snd: 'drop',
        mx: 420,
        my: 208,
        face: 'r'
      });
      if (!live()) return;
      P.carry = null;
      W.extra.push({ k: 'carrier', scene: 'office', c: carrier(0), x: 434, y: 214, z: 200 });
      await task(O.open, 'office', 378, 218, WORDS.opening.openIt, {
        icon: 'carrier',
        snd: 'door',
        mx: 434,
        my: 200,
        face: 'r'
      });
      if (!live()) return;
      M.cut = 1;
      W.extra = W.extra.filter(e => e.k !== 'carrier');
      W.extra.push({ k: 'carrier', scene: 'office', c: carrier(1), x: 434, y: 214, z: 200 });
      const b = W.ivy;
      W.ivyAway = 0;
      W.ivyBusy = 1;
      b.x = 432;
      b.y = 216;
      b.flip = 1;
      b.hops = [];
      b.pose = 'front';
      b.t = 99;
      await UI.wait(1700);
      if (!live()) return;
      await new Promise(r => {
        b.go(404, 238, 0, r);
        setTimeout(r, 4000);
      });
      if (!live()) return;
      b.pose = 'side';
      b.t = 99;
      await UI.wait(1400);
      if (!live()) return;
      b.flip = 0;
      await UI.wait(1300);
      if (!live()) return;
      b.pose = 'loaf';
      M.cut = 0;
      await task(O.sit, 'office', 366, 238, WORDS.opening.sitDown, { icon: 'paw', mx: 372, my: 232, face: 'r' });
      if (!live()) return;
      P.act = 'sit';
      P.actT = 0;
      P.dir = 'r';
      M.cut = 1;
      await UI.wait(1600);
      if (!live()) return;
      b.pose = 'half';
      b.t = 99;
      await UI.wait(2200);
      if (!live()) return;
      A.play('night');
      await M.fade(1);
      if (!live()) return;
      await UI.wait(600);
      P.act = '';
      g.day = 2;
      S.startDay(g);
      S.firstMorning(g);
      g.out = [];
      W.min = g.min;
      W.ivyBusy = 0;
      W.extra = [];
      g.opening = 5;
      W.go('office', 326, 226);
      P.dir = 'r';
      A.play('morning');
      M.save();
      await M.fade(0);
      if (!live()) return;
      M.cut = 0;
    }
    /* 6. the next morning: breakfast, a leaf, and an idea */
    if (g.opening < 6 && g.first !== 2) {
      W.ivyAway = 0;
      /* one instrument by itself, until there's something to join in with */
      M.mood = 'soft';
      if (S.jobs(g, iv).length) {
        M.round = O.breakfast;
        UI.toast(O.next, { pic: 'sun' });
      }
      await new Promise(r => {
        const t = setInterval(() => {
          if (!live() || !S.jobs(g, iv).length) {
            clearInterval(t);
            r();
          }
        }, 200);
      });
      M.round = null;
      if (!live()) return;
      await UI.wait(700);
      if (!live()) return;
      if (g.ivy.lv < 1) {
        await LL.Panels.ivyLeaf();
        if (!live()) return;
        g.ivy.xp = 1;
        g.ivy.lv = 1;
        g.ivy.sat = 2;
        S.trophy(g, 'leaf');
        M.save();
        await UI.wait(700);
        if (!live()) return;
      }
      /* 7. everything a rescue needs, from the computer. A rescue from before there was a first order has it all already */
      if (g.first) {
        await UI.tell(O.idea);
        if (!live()) return;
        await task(O.order, 'office', ...W.OPLACE.computer, WORDS.opening.useTheComputer, { icon: 'hand', face: 'u' });
        if (!live()) return;
        M.cut = 1;
        await M.fade(1);
        if (!live()) return;
        await scene(C.order);
        if (!live()) return;
        M.save();
        M.cut = 1;
        await UI.wait(300);
        await M.fade(1);
        if (!live()) return;
        C.clear();
      }
    }
    /* 8. nine o'clock, and somebody's reversing through the gate */
    if (g.opening < 6 && g.first === 2) {
      M.mood = 'soft';
      S.jump(g, 540);
      g.out = [];
      W.min = g.min;
      W.ivyAway = 0;
      W.ivyIn = 1;
      W.npcs = [];
      P.act = '';
      P.carry = null;
      /* the yard as it's going to be takes a moment to paint, so it's painted now, while the screen's dark */
      W.lack = 0;
      W.yardScene();
      W.lack = null;
      W.go('yard', 452, 198);
      P.dir = 'l';
      const van = { k: 'van', scene: 'yard', c: spr('wagon', T.wagon), x: -70, y: 256, z: 256 };
      W.extra = [van];
      W.focus = { x: 220, y: 240 };
      W.snap();
      M.cut = 1;
      await M.fade(0);
      if (!live()) return;
      UI.toast(O.morning, { pic: 'sun' });
      const beep = setInterval(() => A.play('beep'), 620);
      A.play('beep');
      await C.slide(van, 96, 2900);
      clearInterval(beep);
      if (!live()) return;
      A.play('door');
      const n = W.person('driver', D.PEOPLE.driver, 66, 240);
      n.ghost = 1;
      n.sp = 96;
      await UI.wait(350);
      if (!live()) return;
      await new Promise(r => {
        n.path = [
          [150, 240],
          [168, 244]
        ];
        n.then = r;
        setTimeout(r, 2600);
      });
      if (!live()) return;
      n.dir = 'r';
      /* out it all comes */
      for (const [k, c, x, y, snd] of [
        ['panels', T.panels, 196, 282, 'drop'],
        ['hutch', () => LL.hutch('spring'), 252, 282, 'drop'],
        ['bale', LL.bale, 290, 276, 'hay'],
        ['bale', LL.bale, 298, 290, 'hay'],
        ['bale', LL.bale, 294, 264, 'hay'],
        ['box', T.cardbox, 222, 296, 'drop'],
        ['box', T.cardbox, 328, 290, 'drop']
      ]) {
        n.act = 'tend';
        n.actT = 0.3;
        W.extra.push({ k: 'pile', what: k, scene: 'yard', c: spr('first' + k, c), x, y });
        W.puff(x, y, 4);
        A.play(snd);
        await UI.wait(k === 'bale' ? 210 : 330);
        if (!live()) return;
      }
      W.focus = null;
      M.cut = 0;
      await task(O.van, 'yard', 204, 246, WORDS.opening.sayHello, { icon: 'talk', mx: 168, my: 218, face: 'l' });
      if (!live()) return;
      n.say = 1;
      await UI.talk('driver', O.driver, [[O.saidIt]]);
      if (!live()) return;
      await UI.talk('driver', O.driver2);
      if (!live()) return;
      n.say = 0;
      /* the van goes by itself, while you get on with it */
      n.path = [
        [150, 240],
        [66, 240]
      ];
      n.then = () => {
        W.gone('driver');
        A.play('door');
        C.slide(van, -90, 2300).then(() => {
          W.extra = W.extra.filter(q => q !== van);
        });
      };
      const take = k => {
        W.extra = W.extra.filter(q => q.what !== k);
      };
      take('panels');
      P.carry = spr('firstpanels', T.panels);
      A.play('lift');
      await task(O.build, 'yard', 314, 212, WORDS.opening.buildIt, {
        icon: 'tools',
        snd: 'hammer',
        mx: 314,
        my: 176,
        face: 'u'
      });
      if (!live()) return;
      /* up it goes, and everything else finds its place */
      P.carry = null;
      P.act = 'tend';
      P.actT = 1.1;
      W.puff(314, 190, 6);
      M.cut = 1;
      W.focus = { x: 420, y: 190 };
      await UI.wait(520);
      if (!live()) return;
      for (const [lack, x, y, snd, gone, ms] of [
        [3, 314, 190, 'hammer', '', 760],
        [2, 288, 140, 'drop', 'hutch', 620],
        [1, 559, 146, 'hay', 'bale', 620],
        [0, 470, 348, 'drop', 'box', 420]
      ]) {
        W.lack = lack;
        take(gone);
        W.refresh();
        W.puff(x, y, 8);
        W.sparks(x, y - 22, 10);
        A.play(snd);
        await UI.wait(ms);
        if (!live()) return;
      }
      W.extra = W.extra.filter(q => q === van);
      S.firstHere(g);
      W.lack = null;
      W.focus = null;
      P.act = '';
      M.save();
      /* somebody wants to see what all that was about */
      const b = W.ivy;
      W.ivyIn = 0;
      W.ivyOut = 1;
      W.ivyBusy = 1;
      b.x = 480;
      b.y = 160;
      b.hops = [];
      await new Promise(r => {
        b.go(466, 222, 0, () => b.go(346, 216, 0, r));
        setTimeout(r, 7000);
      });
      if (!live()) return;
      b.flip = 0;
      b.pose = 'front';
      b.t = 99;
      P.dir = 'r';
      await UI.wait(500);
      if (!live()) return;
      M.cut = 0;
    }
    /* 9. the sign */
    if (g.opening < 6) {
      await UI.talk(YOU(), [O.ready]);
      if (!live()) return;
      M.cut = 1;
      await M.fade(1);
      if (!live()) return;
      await scene(C.sign);
      if (!live()) return;
      M.cut = 1;
      await M.fade(1);
      if (!live()) return;
      C.clear();
      W.extra = [];
      /* nothing but the birds, while you carry it out there */
      M.mood = 'none';
      P.carry = spr('hsign', () => LL.handSign());
      W.go('office', 250, 228);
      P.dir = 'd';
      W.ivyIn = 1;
      await M.fade(0);
      if (!live()) return;
      M.cut = 0;
      await task(O.sign, 'yard', 290, 290, WORDS.opening.putItUp, { snd: 'hammer', mx: 330, my: 280, face: 'r' });
      if (!live()) return;
      P.carry = null;
      g.opening = 6;
      W.refresh();
      W.sparks(330, 250, 16);
      M.save();
      await pause(700);
      if (!live()) return;
      /* and that's the first time anybody sees what the game's called: title.js */
      await LL.Name.show();
      if (!live()) return;
    }
    if (g.opening < 8) {
      W.ivyIn = 0;
      W.ivyOut = 1;
      W.ivyBusy = 1;
      const b = W.ivy;
      b.x = 480;
      b.y = 160;
      b.hops = [];
      M.cut = 1;
      await new Promise(r => {
        b.go(470, 224, 0, () => b.go(364, 276, 0, r));
        setTimeout(r, 9000);
      });
      if (!live()) return;
      b.flip = 1;
      b.pose = 'chin';
      b.t = 9;
      await UI.wait(1100);
      M.cut = 0;
      if (!live()) return;
      await UI.tell(O.chin);
      W.ivyBusy = 0;
      if (!live()) return;
      g.opening = 8;
      M.save();
    }
    /* the title card for chapter 1: shown again if they stop here, which does no harm */
    if (g.opening < 9) {
      W.ivyBusy = 0;
      A.play('morning');
      await LL.Away.card(['Chapter 1', D.CHAPTERS[1].n], 1);
      if (!live()) return;
      if (!g.call && !g.beats.nutcall) {
        S.jump(g, 640);
        g.out = g.out.filter(e => e.k !== 'ring');
      }
      if (g.call) {
        g.call.until = 9999;
        await UI.tell(O.ring);
        if (!live()) return;
        await task(WORDS.opening.answerThePhone, 'office', ...W.OPLACE.phone, WORDS.opening.answerThePhone, {
          icon: 'phone',
          cls: 'red',
          snd: 'pick'
        });
        if (!live()) return;
        await LL.Panels.phone(g.call);
      }
      if (!live()) return;
      /* on the way, or already in */
      const nut = g.beats.nutcall || g.q.some(e => e.k === 'bring') || g.held || g.rab.length;
      if (nut) g.beats.nutcall = 2;
      g.opening = 9;
      M.frozen = 0;
      M.save();
      if (nut) UI.toast(WORDS.opening.sheIsOnHer, { pic: 'house' });
    }
    M.frozen = 0;
  };

  /* skipping is always allowed. The sign is up, Ivy has had her breakfast, and the phone is about to ring */
  M.skip = async () => {
    const g = G();
    M.skipped = 1;
    M.run++;
    M.task = null;
    M.round = null;
    M.mood = null;
    W.marks = [];
    M.cut = 1;
    UI.closeAll();
    await M.fade(1);
    C.clear();
    P.act = '';
    P.carry = null;
    P.path = null;
    W.npcs = [];
    W.extra = [];
    W.ivyAway = 0;
    W.ivyBusy = 0;
    W.ivyIn = 0;
    W.ivyOut = 0;
    W.lack = null;
    W.focus = null;
    /* it might have been showing how the rescue could look one day */
    W.g = g;
    W.buns = {};
    /* the same money and the same food in the shed as somebody who saw it all */
    if (g.day < 2) {
      g.day = 2;
      S.startDay(g);
      S.firstMorning(g);
    }
    S.firstHere(g);
    g.out = [];
    const p = S.pen(g, 'ivy');
    for (const j of ['water', 'hay', 'greens', 'tidy']) if (!p.j[j]) S.doJob(g, p, j);
    if (g.ivy.lv < 1) {
      g.ivy.xp = 1;
      g.ivy.lv = 1;
      g.tro.leaf = 2;
    }
    g.opening = 8;
    W.min = g.min;
    W.go('office', 250, 228);
    M.cut = 0;
    M.skipped = 0;
    M.save();
    M.opening();
  };

  /* four little pots, waiting beside an empty bed */
  T.pots = () => {
    const p = new LL.Px(46, 24);
    for (let i = 0; i < 4; i++) {
      const x = 2 + i * 11;
      p.rect(x, 13, 9, 8, '#111');
      p.rect(x + 1, 14, 7, 6, '#c4643a');
      p.rect(x + 1, 14, 7, 2, '#e08a5a');
      p.rect(x + 4, 7, 1, 7, '#437a42');
      p.rect(x + 2, 9, 2, 1, '#6cb36a');
      p.oval(x + 4.5, 5, 3, 3, '#111');
      p.oval(x + 4.5, 5, 2.2, 2.2, ['#ffd400', '#ff8fb0', '#fff6df', '#8fd6f5'][i]);
      p.set(x + 4, 5, '#cf9d17');
    }
    return p;
  };
  /* four plants by her cushion, from the second morning on. Nothing asks for it, and nothing is said about it */
  M.flowerSpot = add => {
    const g = G();
    if (g.beats.flowers || g.opening < 9 || W.scene.id !== 'yard' || !W.flowerAt) return;
    const [x, y] = W.flowerAt;
    add({
      id: 'flowers',
      at: [x - 40, y + 18],
      arrow: [x, y],
      r: 44,
      label: WORDS.opening.plantTheFlowers,
      icon: 'flowers',
      do: M.plant
    });
  };
  /* Ivy hops over and sits down. Set W.ivyBusy back to 0 when she may wander off again */
  const comes = async (x, y, ms) => {
    const b = W.ivy;
    W.ivyBusy = 1;
    await new Promise(r => {
      b.go(x, y, 0, r);
      setTimeout(r, ms);
    });
    b.flip = b.x > W.player.x ? 1 : 0;
    b.pose = 'loaf';
    b.t = 30;
  };
  /* looking at them, once they are in the ground. If Ivy is close by, now and then she comes and looks as well */
  M.flowers = async () => {
    const g = G(),
      run = M.run,
      b = W.ivy,
      free = W.ivyOut && !W.ivyBusy && !W.ivyRide && !W.ivyAway && g.ivy.lv > 0,
      l = S.flowers(g, free && Math.hypot(b.x - P.x, b.y - P.y) < 380);
    if (M.cut) return;
    P.act = 'tend';
    P.actT = 0.8;
    if (l.beside && Math.hypot(b.x - P.x, b.y - P.y) > 34) {
      M.cut = 1;
      await comes(P.x + (b.x < P.x ? -24 : 24), P.y + 3, 4000);
      if (run !== M.run) return;
      M.cut = 0;
      await UI.wait(300);
      if (run !== M.run) return;
    }
    await UI.tell(l.t);
    if (l.beside && run === M.run) W.ivyBusy = 0;
    M.save();
  };
  M.plant = async () => {
    const g = G(),
      run = M.run,
      [x, y] = W.flowerAt;
    if (M.cut) return;
    M.cut = 1;
    P.dir = 'r';
    P.act = 'tend';
    P.actT = 1.2;
    A.play('dig');
    await UI.wait(900);
    if (run !== M.run) return;
    g.beats.flowers = g.day;
    W.refresh();
    A.play('grow');
    W.sparks(x, y - 12, 18, ['#ff8fb0', '#ffd400', '#fff6df']);
    /* she comes to see */
    const b = W.ivy,
      was = W.ivyOut;
    if (!W.scene.inside) {
      W.ivyOut = 1;
      if (!was) {
        b.x = 480;
        b.y = 160;
        b.hops = [];
      }
      await comes(x + 44, y + 14, 7000);
      if (run !== M.run) return;
      await UI.wait(1400);
      if (run !== M.run) return;
      W.ivyBusy = 0;
    }
    S.tick(g, 10);
    M.cut = 0;
    M.save();
    if (!W.scene.inside && D.PLANTED) UI.tell(D.PLANTED);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
