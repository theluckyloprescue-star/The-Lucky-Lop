/* The Lucky Lop: what the visits do in the first fortnight. Two people read your sign. You go round to Brenda's and bake. You get a page, with
   a photo on it. Brenda gets a job, and a hook for her mug. And there's a sign on the land next door.
   Who comes when is in js/fortnight.js, what they say is in words/fortnight.js, and the pictures are in fortart.js */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    PIC = LL.P,
    T = LL.fortArt,
    S = globalThis.Sim,
    D = globalThis.LD,
    { pic, face } = UI,
    { btn } = P.h,
    { hypot } = Math,
    G = () => M.g,
    me = W.player;
  void pic;

  /* ---------- two people going past ----------
     They come in as far as your sign, read it out to each other, and go. If you're indoors they wait until you've come out,
     because there's nobody to hear it otherwise. Anybody who's come on purpose goes first */
  const HEAR = 330,
    LATE = 1110;
  let two = null;
  const come = (id, who, x, from) => {
      const n = W.person(id, who, from, 234);
      n.ghost = 1;
      n.sp = 50;
      n.passer = 1;
      n.path = [
        [x, 240],
        [x, 264]
      ];
      n.then = () => {
        n.there = 1;
        n.dir = x < W.signAt(G()) ? 'r' : 'l';
      };
      return n;
    },
    go = () => {
      for (const [i, n] of [two.a, two.b].entries()) {
        n.say = 0;
        n.leaving = 1;
        n.path = [
          [n.x, 242],
          [-16 - i * 20, 234]
        ];
        n.then = () => W.gone(n.name);
      }
      LL.Hints.hide();
      two = null;
    },
    busy = g => S.atGate(g) || !!g.out.length || W.npcs.some(n => n.where === 'yard' && n.talk && !n.leaving);
  const reading = (g, dt) => {
    const { a, b } = two;
    if (!a.there || !b.there) return;
    if (two.t > 0) {
      if ((two.t -= dt) > 0) return;
      a.say = b.say = 0;
      LL.Hints.hide();
      two.gap = 0.3;
      return;
    }
    if ((two.gap -= dt) > 0) return;
    if (two.i >= D.READERS.length || (two.wait += dt) > 24) return go();
    if (UI.busy() || hypot(me.x - a.x, me.y - a.y) > HEAR) return;
    const [who, t] = D.READERS[two.i],
      n = who === 'a' ? a : b;
    if (
      !LL.Hints.say(
        t,
        () => [n.x + 4, n.y - 46],
        () => !!n.leaving
      )
    )
      return;
    n.say = 1;
    two.i++;
    two.t = 1.5 + t.length * 0.05;
  };
  const passing = dt => {
    const g = G();
    if (two) {
      if (two.run !== M.run || two.day !== g.day) return (two = null);
      if (busy(g) && !two.i) return go();
      return reading(g, dt);
    }
    if (g.fort.read !== g.day) return;
    if (g.min > LATE) return (g.fort.read = 0);
    const x = W.signAt(g);
    if (M.cut || UI.busy() || busy(g) || hypot(me.x - x, me.y - 262) > HEAR) return;
    g.fort.read = 0;
    two = {
      run: M.run,
      day: g.day,
      i: 0,
      t: 0,
      gap: 0.5,
      wait: 0,
      a: come('rd0', D.PEOPLE.brenda, x - 48, -40),
      b: come('rd1', D.PEOPLE.keith, x + 48, -14)
    };
  };

  /* ---------- a letter, for a rescue from before all this ---------- */
  const news = g => {
    g.fort.new = 0;
    A.play('page');
    const l = [
      'hello',
      S.patchOpen(g) && 'patch',
      S.sellOpen(g) && 'bunbay',
      S.landSign(g) && 'sign',
      !g.fort.lamp && 'lamps'
    ].filter(Boolean);
    UI.open({
      title: WORDS.fortnight.aNoteFrom,
      icon: 'note',
      w: 40,
      /* her name goes on the end of the last line, so it's never the one bit you'd have to scroll for */
      html: `<div class="paper gap">${l.map((k, i) => `<p>${i === l.length - 1 ? '<span class="by">Brenda</span>' : ''}${D.WHATSNEW[k]}</p>`).join('')}</div>`,
      foot: btn('close', WORDS.fortnight.thanksBrenda)
    });
    M.save();
  };
  let still = 0;
  const tick = M.staffTick;
  M.staffTick = dt => {
    tick(dt);
    const g = G(),
      sc = W.scene;
    if (!g || !g.fort || !sc || UI.onTitle || M.ending || g.opening < 9) return;
    if (sc.id !== 'yard') {
      /* you've gone in, so they've gone home */
      if (two) {
        W.gone('rd0');
        W.gone('rd1');
        LL.Hints.hide();
        two = null;
      }
    } else passing(dt);
    if (!g.fort.new) return;
    /* once the morning's own pages have all been and gone */
    still = !M.cut && !UI.busy() && !g.out.length && g.min < 1140 && !sc.away ? still + dt : 0;
    if (still > 2.5) news(g);
  };

  /* ---------- round to Brenda's ---------- */
  P.beatThen.bakes = (fx, step) => {
    if (step && !S.canMake(G())) P.make(1);
  };

  /* ---------- a page of your own ----------
     She walks you to the computer, and it opens on the photo she's told her sister about */
  P.beatThen.page = async (fx, step) => {
    if (!step) return;
    const g = G(),
      run = M.run,
      ph = S.firstPhoto(g);
    M.cut = 1;
    await M.fade(1);
    if (run !== M.run) return;
    W.go('office', 250, 178);
    me.dir = 'u';
    const n = W.person('bren', D.PEOPLE.brenda, 288, 182, 'office');
    n.dir = 'l';
    n.ghost = 1;
    await M.fade(0);
    M.cut = 0;
    if (run !== M.run) return;
    await P.computer('thump', ph ? { post: ph.id } : 'post').wait;
    if (run !== M.run || W.npc('bren') !== n) return;
    /* and off she goes, to have a look round */
    n.leaving = 1;
    n.path = [
      [288, 214],
      [250, 238]
    ];
    n.then = () => W.gone('bren');
  };

  /* ---------- what you'd like her to do ---------- */
  P.beatThen.hand = async (fx, step) => {
    if (step) return;
    const g = G(),
      run = M.run,
      l = Object.keys(D.HANDSAY).filter(d => !S.dutyNo(g, 'brenda', d)),
      h = S.helper(g, 'brenda');
    if (!h || !l.length) return;
    const i = await UI.talk(
      'brenda',
      D.HANDASK,
      l.map(d => [D.DUTY[d].n, D.DUTY[d].s.replace('{x}', D.DUTY[d].lv[S.helpLv(h)])])
    );
    if (i < 0 || run !== M.run) return;
    S.setDuty(g, 'brenda', l[i]);
    await UI.talk('brenda', D.HANDSAY[l[i]]);
    if (run === M.run) M.happen({ k: 'join', h: 'brenda' });
  };

  /* ---------- your own Saturday ---------- */
  P.beatThen.own = async (fx, step) => {
    const g = G(),
      run = M.run;
    if (!step || !S.satIs(g, 'fair') || !g.plan || g.plan.day !== g.day) return;
    const need = [...new Set([...D.PRICED.boot, ...S.madeTake(g, 'boot').map(m => m.k)])];
    await P.priceFirst(need, 'boot');
    if (run !== M.run) return;
    UI.toast(WORDS.fortnight.boot, { pic: 'tin', cls: 'good' });
    M.save();
  };

  /* ---------- the sign on the land next door ----------
     Where the path stops, by the hedge, and later by the gap into the orchard. It's always the next bit that isn't yours */
  const AT = { meadow: [914, 241], field: [480, 532], orchard: [1386, 526] };
  LL.landSign = (g, put, spr, sc) => {
    const k = S.landSign(g);
    if (!k) return;
    const [x, y] = AT[k];
    if (x > sc.w || y > sc.h) return;
    const p = D.SHOP[k] && S.couldBuild(g, k) ? UI.gbp(D.SHOP[k].price) : '';
    put(
      spr('oddysign' + p, () => T.sign(p)),
      x,
      y,
      y,
      24
    );
    sc.solids.push([x - 22, y - 6, 44, 8]);
  };
  const spots = P.littleSpots;
  P.littleSpots = (g, add) => {
    spots(g, add);
    const k = S.landSign(g);
    if (!k) return;
    const [x, y] = AT[k];
    if (Math.abs(me.x - x) > 260 || Math.abs(me.y - y) > 220) return;
    add({
      id: 'land',
      at: [x, y + 10],
      r: 34,
      box: [x - 30, y - 58, 60, 58],
      label: WORDS.sites.readTheSign,
      icon: 'eye',
      do: () => P.land(k)
    });
  };
  P.land = k => {
    const g = G();
    A.play('page');
    /* the long field goes up for sale in chapter 3, and then it's the page you buy it from */
    if (D.SHOP[k] && S.couldBuild(g, k)) return P.site(k);
    const o = D.LANDSIGN[k],
      se = D.SEASONS[S.season(g.day)],
      id = `land_${k}_${se}_${LL.Weather.now().k}`;
    PIC[id] = PIC[id] || (() => T.land(k, 150, 112, se));
    UI.open({
      title: D.LAND[k].n,
      icon: 'heart4',
      help: 'next',
      w: 42,
      html: `<div class="row site" style="align-items:flex-start"><div class="pic1">${UI.pic(id, 1)}</div><div class="grow gap"><div class="line2" style="align-items:flex-start">${face('farmer', 0.6)}<span class="grow">"${o.say}"</span></div><p>${o.when}</p><p class="good-t">${o.room}</p></div></div>`,
      foot: btn('close', WORDS.fortnight.niceSign)
    });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
