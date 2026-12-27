/* The Lucky Lop: the lovely bits. The clock on the shed, the band, Ivy's four-poster, the farmhouse fire,
   a painted pebble for every rabbit, how the yard looked before, and the little projects people bring you.
   Nothing here earns anything, and nothing here is ever late */
(LL => {
  const { Px, thing, WOOD, INK, rnd, planks } = LL,
    P = LL.Panels,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    S = globalThis.Sim,
    D = globalThis.LD,
    Ld = LL.Land,
    T = LL.T;
  const { min, max, round, floor, sin, cos, hypot, random, abs } = Math,
    G = () => M.g,
    me = W.player,
    pick = a => a[(random() * a.length) | 0],
    { btn } = P.h,
    spr = W.spr,
    SE = () => D.SEASONS[S.season(G().day)];

  /* ---------- the clock. Four minutes fast, and somebody very small comes out on the hour ---------- */
  const clock = dt => {
    const sc = W.scene,
      g = G();
    if (!g || !sc) return;
    const m = W.min + 4,
      h = floor(m / 60);
    if (Ld.hr !== undefined && h === Ld.hr + 1 && S.has(g, 'clock')) {
      Ld.up = 9;
      if (!sc.away) A.play('chime');
    }
    Ld.hr = h;
    Ld.up = max(0, (Ld.up || 0) - dt);
    if (!sc.clock) return;
    const q = floor(m / 5) * 5,
      up = Ld.up > 0 && floor(Ld.up * 1.6) % 3 ? 1 : 0,
      k = (q % 720) + 'u' + up;
    if (sc.clock.k !== k) {
      sc.clock.k = k;
      sc.clock.c = spr('clk' + k, () => Ld.clock(floor(q / 60), q % 60, up));
    }
  };

  /* ---------- the village band ---------- */
  const tuba = () =>
      thing(26, 26, p => {
        p.oval(17, 6, 7, 5, '#f0b429');
        p.oval(17, 5, 5, 3, '#a8741c');
        for (let j = 0; j < 12; j++) p.rect(14, 8 + j, 5, 1, j % 4 ? '#f0b429' : '#ffe58a');
        p.oval(11, 17, 7, 6, '#f0b429');
        p.oval(11, 17, 3, 2.4, '#a8741c');
        p.rect(3, 10, 2, 8, '#ffe58a');
        p.rect(3, 9, 5, 2, '#c98d1e');
      }),
    fiddle = () =>
      thing(24, 14, p => {
        p.oval(7, 8, 5, 4, '#a14a1c');
        p.oval(12, 7, 4, 3, '#c9642a');
        p.line(12, 6, 21, 2, '#3f2318');
        p.line(2, 12, 16, 1, '#f4ead2');
      }),
    drum = () =>
      thing(24, 20, p => {
        p.rect(3, 5, 18, 12, '#c4453a');
        p.oval(12, 17, 9, 2, '#a93325');
        p.oval(12, 5, 9, 3, '#fffaf0');
        for (let i = 0; i < 5; i++) p.line(4 + i * 4, 7, 6 + i * 4, 16, '#ffd400');
      });
  const BAND = [
    ['bm0', { skin: 'b', hair: 'grey', top: 'red', style: 'short', hat: 'flat' }, 1160, tuba],
    ['bm1', { skin: 'd', hair: 'black', top: 'red', style: 'curly' }, 1185, fiddle],
    ['bm2', { skin: 'a', hair: 'ginger', top: 'red', style: 'long' }, 1209, drum]
  ];
  const play1 = quiet => {
    const g = G();
    M.tune = 60;
    for (const [k, look, x, f] of BAND) {
      if (W.npc(k)) continue;
      const n = W.person(k, { n: WORDS.spots.theVillageBand, ...look }, x, 710, 'yard');
      n.ghost = 1;
      n.dir = 'd';
      n.band = 1;
      n.held = spr('hold' + k, f);
      n.bob = 1;
    }
    if (!quiet) {
      A.play('good');
      UI.toast(D.BANDSAY[(g.bandN = (g.bandN || 0) + 1) % D.BANDSAY.length], { pic: 'tune', cls: 'good', ms: 4200 });
      if (g.bandDay !== g.day) {
        g.bandDay = g.day;
        g.you = min(100, g.you + 6);
        S.tick(g, 10);
      }
    }
  };
  M.band = () => {
    if (M.tune > 0) return UI.tell([WORDS.spots.theyWillStopWhen, WORDS.spots.theyAreNotTired]);
    if (G().ribbon && G().ribbon.band) return P.ribbon('band');
    play1();
    const b = W.ivy;
    if (W.ivyOut && !W.ivyBusy && hypot(b.x - 1184, b.y - 760) < 420)
      b.go(1150, 752, 0, () => {
        b.pose = 'loaf';
        b.flip = 0;
        b.t = 12;
      });
  };
  const band = dt => {
    const g = G(),
      sc = W.scene;
    if (!S.has(g, 'band') || !sc || sc.away) return;
    if (
      !(M.tune > 0) &&
      S.wd(g.day) === 0 &&
      g.min > 840 &&
      g.min < 960 &&
      g.bandSun !== g.day &&
      !sc.inside &&
      !(g.ribbon && g.ribbon.band)
    ) {
      g.bandSun = g.day;
      play1(1);
      M.tune = 110;
      if (hypot(me.x - 1184, me.y - 720) > 300) UI.toast(WORDS.spots.musicFromTheOrchard, { pic: 'tune' });
    }
    if (M.tune > 0) {
      M.tune -= dt;
      const near = !sc.inside && hypot(me.x - 1184, me.y - 740) < 520;
      if (near && !M.mood) M.mood = 'band';
      else if (!near && M.mood === 'band') M.mood = null;
      if (random() < dt * 2 && near)
        W.say(1160 + random() * 50, 664 + random() * 8, pick(['la', 'oom', 'pah', 'toot']), '#fff2b0');
      if (M.tune <= 0) {
        M.tune = 0;
        if (M.mood === 'band') M.mood = null;
        for (const [k] of BAND) W.gone(k);
      }
    }
  };
  M.tuck = () => {
    const g = G(),
      b = W.ivy;
    g.tucked = g.day;
    me.act = 'tend';
    me.actT = 1;
    A.play('care');
    b.hops = [];
    b.go(Ld.BED[0], Ld.BED[1], 0, () => {
      b.pose = 'shut';
      b.t = 40;
      W.hearts(b.x, b.y - 34, 4);
      A.play('purr');
      g.tuckN = (g.tuckN || 0) + 1;
      g.you = min(100, g.you + 4);
      UI.toast(D.TUCK[(g.tuckN - 1) % D.TUCK.length], { pic: 'heart4', cls: 'good', ms: 4600 });
      M.save();
    });
  };
  Ld.BED = [424, 206];

  /* ---------- a painted pebble for every rabbit ---------- */
  const PEB = ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a', '#ff8fb0', '#a688bd', '#f59a4a', '#7cc4b0'];
  Ld.pebbles = (put, g) => {
    const l = g.gone.slice(0, 99),
      X = [];
    for (let i = 0; i < 99; i++) {
      const r = i % 2,
        c = i >> 1;
      const x = 98 + c * 11 + r * 5;
      X.push([x > 452 ? x + 56 : x, 211 + r * 5]);
    }
    l.forEach((r, i) =>
      put(
        spr('peb' + ((i * 3) % 8), () => Ld.pebble(PEB[(i * 3) % 8])),
        X[i][0],
        X[i][1],
        90
      )
    );
  };
  P.pebbles = () => {
    const g = G(),
      l = g.gone.slice().reverse();
    UI.open({
      title: WORDS.spots.thePebblePath,
      icon: 'heart4',
      w: 46,
      html: `<p>${WORDS.spots.oneForEveryRabbit}</p><div class="grid3" style="margin-top:.4em">${l.map((r, i) => `<div class="card line2">${UI.bunny(r, 'front', 0.5)}<span class="grow" style="line-height:1.1">${r.name}<br><small>${D.FAMILIES[r.fam] ? D.FAMILIES[r.fam][0] : WORDS.spots.aGoodHome}, ${r.days < 2 ? WORDS.spots.afterADay : 'after ' + r.days + ' days'}</small></span></div>`).join('')}</div>`,
      foot: btn('close', WORDS.spots.putItBack)
    });
  };

  /* ---------- how it looked then ---------- */
  /* draws the yard as it was on the first day of a season, from the few facts that were kept */
  const old = v => {
    const g = G(),
      was = [W.g, W.scene, W.min, W.buns, W.npcs, W.extra],
      n = S.has({ own: v.own }, 'run'),
      q = {
        ...g,
        day: v.day,
        min: 720,
        own: v.own,
        style: v.style || {},
        looks: v.looks || {},
        specs: v.specs || [],
        homes: v.homes,
        land: {},
        build: [],
        q: [],
        ribbon: {},
        save: null,
        pulled: [],
        proj: { done: v.proj || {} },
        gone: g.gone.filter(r => r.day < v.day),
        rab: [],
        wait: null,
        call: null,
        ch: v.ch || g.ch,
        muckpile: 0,
        pens: ['ivy', 'A', 'B', 'C', 'D', 'E'].slice(0, 2 + n).map(id => ({ id, j: {}, muck: 0 }))
      };
    for (const k in v.land) if (v.land[k]) q.land[k] = -99;
    const c = document.createElement('canvas');
    try {
      W.g = q;
      W.buns = {};
      W.npcs = [];
      W.extra = [];
      W.min = 720;
      const sc = W.yardScene(1),
        f = document.createElement('canvas');
      f.width = sc.w;
      f.height = sc.h;
      const x = f.getContext('2d');
      W.paint(x, sc, 0, 0, sc.w, sc.h, { window: 0, player: 0 });
      c.width = 660;
      c.height = 390;
      const y = c.getContext('2d');
      y.fillStyle = '#17131d';
      y.fillRect(0, 0, 660, 390);
      y.imageSmoothingEnabled = true;
      y.imageSmoothingQuality = 'high';
      const k = min(660 / sc.w, 390 / sc.h);
      y.drawImage(f, (660 - sc.w * k) / 2, (390 - sc.h * k) / 2, sc.w * k, sc.h * k);
      f.width = f.height = 1;
    } finally {
      [W.g, W.scene, W.min, W.buns, W.npcs, W.extra] = was;
    }
    return c;
  };
  const SN = ['spring', 'summer', 'autumn', 'winter'],
    name = v =>
      v.now
        ? 'Today'
        : `${['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'][floor(v.n / 4)] || 'Later'} ${SN[v.n % 4]}`,
    kept = new Map();
  P.then = () => {
    const g = G(),
      l = [
        ...(g.views || []),
        {
          now: 1,
          day: g.day,
          own: g.own,
          land: Object.fromEntries(Object.keys(D.LAND).map(k => [k, S.hasLand(g, k) ? 1 : 0])),
          style: g.style,
          looks: g.looks,
          specs: g.specs,
          homes: g.homes,
          ch: g.ch,
          proj: g.proj && g.proj.done
        }
      ];
    let i = 0;
    const h = UI.open({ title: WORDS.spots.thenAndNow, icon: 'photo', w: 46, on: {} }),
      show = async () => {
        const v = l[i];
        h.set({
          keep: 1,
          html: `<div class="then"></div>`,
          foot:
            `<span class="grow">${name(v)}: day ${v.day}, ${v.homes} good ${v.homes === 1 ? 'home' : 'homes'}</span>` +
            btn('less', 'Before', '', 'soft', i ? '' : 'disabled') +
            btn('more', 'After', '', '', i < l.length - 1 ? '' : 'disabled'),
          on: {
            less() {
              i = max(0, i - 1);
              show();
            },
            more() {
              i = min(l.length - 1, i + 1);
              show();
            },
            close: () => h.close()
          }
        });
        const k = g.seed + ':' + v.day + (v.now ? 'n' + Object.keys(v.own).length : '');
        await UI.wait(30);
        if (!kept.has(k)) {
          if (kept.size > 9) kept.clear();
          kept.set(k, old(v));
        }
        const b = h.pan.querySelector('.then');
        if (b && l[i] === v) {
          b.innerHTML = '';
          b.append(kept.get(k));
        }
      };
    show();
  };

  /* ---------- paint. It costs what paint costs ---------- */
  P.paintIt = (k, back) => {
    const g = G(),
      h = UI.open({ title: WORDS.spots.aNewColour, icon: 'star', w: 48, on: {} }),
      show = () =>
        h.set({
          keep: 1,
          head: `<span class="big">${UI.gbp(floor(g.cash))}</span>`,
          html: `<div class="grid3">${D.LOOKS[k]
            .map(v => {
              const on = S.lookOf(g, k) === v;
              return `<button class="${on ? '' : 'soft'} sitepick" data-a="go" data-v="${v}">${P.siteArt(k, 116, 104, 1, v)}<span>${D.LOOKN[v]}</span><small>${on ? WORDS.spots.howItIsNow : UI.gbp(S.LOOKCOST)}</small></button>`;
            })
            .join('')}</div>`,
          foot: btn('close', WORDS.spots.thatWillDo),
          on: {
            go(v) {
              if (S.lookOf(g, k) === v) return;
              if (!S.setLook(g, k, v)) return UI.toast(WORDS.spots.paintCostsPounds10, { cls: 'bad', now: 1 });
              A.play('tidy');
              W.refresh();
              M.save();
              show();
            },
            close: () => {
              h.close();
            }
          }
        });
    show();
    return h.wait.then(() => back && back());
  };

  /* ---------- little projects ---------- */
  const flower = (p, x, y, c) => {
    p.rect(x, y, 1, 5, '#5f9a4a');
    p.oval(x + 0.5, y - 0.5, 2, 2, c);
    p.set(x, y - 1, '#ffd400');
  };
  const pile = () =>
    thing(26, 22, p => {
      p.rect(12, 2, 2, 18, WOOD[2]);
      p.rect(6, 3, 14, 9, '#fffaf0');
      p.rect(8, 5, 9, 1, '#8a7b63');
      p.rect(8, 7, 7, 1, '#8a7b63');
      p.rect(8, 9, 5, 1, '#c4453a');
    });
  const DRAW = {
    owl: n =>
      thing(22, 26, p => {
        if (n) {
          const u = n === 1;
          planks(p, 4, 5, 14, 17, WOOD, 1, 5);
          p.rect(2, u ? 20 : 3, 18, 3, WOOD[1]);
          p.rect(2, u ? 20 : 3, 18, 1, WOOD[4]);
          p.oval(11, u ? 16 : 11, 3.4, 3.4, '#22151a');
          p.rect(9, u ? 8 : 18, 5, 1, WOOD[1]);
        }
      }),
    wild: (n, se) =>
      thing(118, 46, p => {
        p.oval(59, 26, 54, 17, n > 0 ? '#7a5a3f' : LL.SEASON[se].g[0]);
        if (n) for (let i = 0; i < 26; i++) p.oval(14 + rnd(i, 1, 61) * 90, 16 + rnd(i, 2, 61) * 20, 4, 1.4, '#5f4430');
        if (n > 1)
          for (let i = 0; i < (n > 2 ? 70 : 20); i++) {
            const x = 10 + rnd(i, 3, 61) * 98,
              y = 12 + rnd(i, 4, 61) * 24;
            if (((x - 59) / 54) ** 2 + ((y - 24) / 16) ** 2 > 1) continue;
            if (n > 2 && se !== 'winter')
              flower(p, round(x), round(y), ['#ee4630', '#ffffff', '#4a90bd', '#ffd400', '#ff8fb0'][i % 5]);
            else p.rect(round(x), round(y), 1, 3, '#6cb36a');
          }
      }),
    hog: n =>
      thing(62, 34, p => {
        if (n)
          for (const [x, y] of [
            [4, 22],
            [18, 23],
            [32, 22],
            [11, 14],
            [25, 14],
            [18, 7]
          ]) {
            p.rect(x, y, 26, 7, WOOD[2]);
            p.rect(x, y, 26, 1, WOOD[4]);
            p.oval(x + 26, y + 3.5, 3, 3.5, WOOD[3]);
            p.oval(x + 26, y + 3.5, 1.4, 1.8, WOOD[1]);
          }
        if (n > 1) {
          for (let i = 0; i < 40; i++)
            p.oval(
              6 + rnd(i, 1, 62) * 48,
              6 + rnd(i, 2, 62) * 22,
              3,
              2,
              ['#c98a3a', '#a86a2a', '#8a5a2a', '#d9a84a'][i % 4]
            );
          p.oval(32, 27, 7, 5, '#1d1418');
        }
      }),
    pond: n =>
      n > 2
        ? Ld.pond()
        : thing(100, 52, p => {
            if (n) {
              p.oval(50, 28, n > 1 ? 45 : 26, n > 1 ? 19 : 11, '#7a5a3f');
              p.oval(50, 30, n > 1 ? 40 : 21, n > 1 ? 15 : 7, '#5f4430');
              p.oval(50, 32, n > 1 ? 34 : 15, n > 1 ? 11 : 4, '#4b3029');
              for (let i = 0; i < 7; i++) p.oval(84 + rnd(i, 1, 63) * 12, 20 + rnd(i, 2, 63) * 14, 5, 3, '#8a6248');
            }
          }),
    glow: () =>
      thing(12, 34, p => {
        p.rect(5, 10, 2, 23, WOOD[2]);
        p.rect(5, 10, 1, 23, WOOD[4]);
        p.rect(2, 2, 8, 9, '#3b3547');
        p.rect(3, 4, 6, 6, '#ffd98a');
        p.rect(4, 5, 4, 4, '#fff2c0');
        p.rect(4, 1, 4, 1, '#8c93a5');
      }),
    books: () =>
      thing(24, 40, p => {
        p.rect(10, 20, 4, 19, WOOD[2]);
        p.rect(10, 20, 1, 19, WOOD[4]);
        p.rect(2, 6, 20, 16, '#2f6a94');
        p.rect(4, 8, 16, 12, '#fff6df');
        for (const [x, h, c] of [
          [5, 10, '#c4453a'],
          [8, 8, '#ffd400'],
          [10, 11, '#43855a'],
          [13, 9, '#80609a'],
          [16, 10, '#ee8a4a']
        ])
          p.rect(x, 20 - h, 2, h, c);
        for (let j = 0; j < 5; j++) p.rect(11 - j * 2.4, 1 + j, 2 + j * 4.8, 1, '#a93325');
      }),
    mural: n =>
      thing(74, 44, p => {
        p.rect(2, 2, 70, 40, '#f4ead2');
        p.rect(4, 4, 66, 36, '#8fd6f5');
        p.oval(36, 46, 48, 16, '#6cb36a');
        if (n) for (let i = 0; i < 11; i++) p.oval(9 + i * 5.6, 36 + (i % 2) * 2, 2, 2, '#2f7a4c');
        if (n > 1) {
          p.oval(58, 11, 5, 5, '#ffd400');
          for (let i = 0; i < 6; i++) p.rect(58 + cos(i) * 8, 11 + sin(i) * 8, 2, 1, '#ffd400');
          p.oval(30, 27, 12, 9, '#8c93a5');
          p.oval(20, 20, 7, 6, '#a9b0bf');
          p.oval(15, 24, 2.6, 6, '#8c93a5');
          p.oval(26, 24, 2.6, 6, '#8c93a5');
          p.set(18, 19, INK);
          p.set(22, 19, INK);
          p.rect(19, 22, 3, 1, '#ff8fb0');
          p.oval(47, 22, 3, 3, '#e8b088');
          p.rect(45, 25, 5, 8, '#24507a');
          p.rect(45, 33, 2, 4, INK);
          p.rect(48, 33, 2, 4, INK);
          p.line(44, 27, 40, 24, '#e8b088');
          for (const [x, c] of [
            [8, '#ee4630'],
            [62, '#ff8fb0'],
            [66, '#ffffff']
          ])
            flower(p, x, 32, c);
        }
      })
  };
  Ld.PAT = {
    owl: [1390, 306],
    wild: [1210, 524],
    hog: [866, 806],
    glow: [560, 772],
    pond: [600, 816],
    books: [130, 264],
    mural: [902, 122]
  };
  const LANT = [90, 190, 300, 380, 560, 660, 800, 890],
    stage = (g, k) =>
      S.projDone(g, k) ? D.PROJECTS.find(d => d.k === k).goes.length : g.proj && g.proj.k === k ? g.proj.n : -1;
  Ld.little = (sc, put, se, g) => {
    if (g.opening < 9) return;
    const q = S.project(g);
    for (const d of D.PROJECTS) {
      const n = stage(g, d.k),
        [x, y] = Ld.PAT[d.k],
        mine = q && q.d.k === d.k;
      if (x > sc.w || y > sc.h || (n < 0 && !mine)) continue;
      if (d.k === 'glow') {
        const full = d.goes.length;
        LANT.slice(0, n === full ? 8 : n > 0 ? 4 : 0).forEach(X => {
          put(spr('lant', DRAW.glow), X, 760, 760, 3);
          sc.lamps.push([X, 730]);
        });
      } else if (n > 0) {
        put(
          spr('pj' + d.k + n + se, () => DRAW[d.k](n, se)),
          x,
          y,
          d.k === 'mural' ? 100 : d.k === 'wild' || d.k === 'pond' ? y - 30 : d.k === 'owl' ? 330.5 : y,
          d.k === 'hog' ? 24 : 0
        );
        if (d.k === 'pond') sc.solids.push([x - 44, y - 34, 88, 26]);
        if (d.k === 'hog') sc.solids.push([x - 28, y - 14, 56, 14]);
        if (d.k === 'books') sc.solids.push([x - 6, y - 4, 12, 5]);
      }
      if (mine && n < d.goes.length) {
        const [a, b] =
          d.k === 'owl'
            ? [1384, 344]
            : d.k === 'mural'
              ? [856, 150]
              : d.k === 'pond'
                ? [x + 58, y + 2]
                : d.k === 'wild'
                  ? [x - 68, y]
                  : d.k === 'hog'
                    ? [x - 40, y + 2]
                    : [x, y];
        put(spr('pnote', pile), a, b, b, 4, 6);
      }
    }
  };
  const spotAt = k => {
    const [x, y] = Ld.PAT[k];
    return k === 'owl'
      ? [1384, 352]
      : k === 'mural'
        ? [896, 142]
        : k === 'pond'
          ? [x, y - 46]
          : k === 'wild'
            ? [x, y + 8]
            : k === 'hog'
              ? [x - 6, y - 26]
              : [x, y + 10];
  };
  /* somebody has an idea. Help today, another day, or never: it will still be there */
  const offer = async () => {
    const g = G(),
      run = M.run,
      q = S.project(g);
    if (!q) return;
    const d = q.d,
      i = q.n;
    const v = await UI.talk(
      d.who,
      i ? [WORDS.spots.itWillNotTake(d.goes[i])] : d.ask,
      q.can
        ? [
            [d.goes[i], '25 minutes'],
            [WORDS.spots.anotherDay, WORDS.spots.itCanWait]
          ]
        : [[WORDS.spots.anotherDay, g.min >= 1140 ? WORDS.spots.itIsGettingDark : WORDS.spots.enoughForToday]],
      { why: d.n }
    );
    if (run !== M.run || !q.can || v !== 0) return;
    me.act = 'tend';
    me.actT = 2;
    let n = 0;
    const iv = setInterval(() => {
      A.play(['dig', 'hammer', 'tidy'][D.PROJECTS.indexOf(d) % 3]);
      W.puff(me.x + 8, me.y, 3);
      if (++n > 3) clearInterval(iv);
    }, 460);
    me.done = async () => {
      const done = S.projGo(g);
      W.min = max(W.min, g.min - 25);
      W.refresh();
      if (done) {
        A.play('trophy');
        W.confetti(me.x, me.y - 40, 50);
        await UI.talk(d.who, d.end, null, { why: d.n });
      } else UI.toast(d.mid, { cls: 'good', pic: 'tick', ms: 5200 });
      M.save();
    };
  };
  P.littleSpots = (g, add) => {
    const far = (x, y) => abs(me.x - x) > 200 || abs(me.y - y) > 160,
      q = S.project(g),
      sc = W.scene;
    if (q) {
      const [x, y] = spotAt(q.d.k);
      if (x < sc.w && y < sc.h && !far(x, y))
        add({
          id: 'proj',
          at: [x, y],
          r: 34,
          label: q.on ? q.d.goes[q.n] : WORDS.spots.readTheNote,
          icon: q.on ? 'hand' : 'note',
          do: offer
        });
    }
    for (const d of D.PROJECTS)
      if (S.projDone(g, d.k)) {
        const [x, y] = spotAt(d.k);
        if (!far(x, y))
          add({
            id: 'pd' + d.k,
            at: [x, y],
            r: 26,
            soft: 1,
            label: 'Look',
            icon: 'eye',
            do: () => {
              const night = W.min > 1140,
                w = SE() === 'winter',
                n = (g['l' + d.k] = (g['l' + d.k] || 0) + 1);
              UI.tell(D.PROJDONE[d.k][d.k === 'owl' ? (night ? 1 : 0) : d.k === 'wild' ? (w ? 1 : 0) : n % 2]);
            }
          });
      }
    if (g.gone.length && !far(150, 214))
      add({
        id: 'peb',
        at: [150, 226],
        r: 18,
        soft: 1,
        label: WORDS.spots.lookAtThePebbles,
        icon: 'heart4',
        do: P.pebbles
      });
    if (S.hasLand(g, 'orchard')) {
      if (!far(1184, 806)) add({ id: 'bench3', at: [1184, 814], r: 26, label: M.sitLabel(), icon: 'mug', do: M.rest });
      if (!far(1112, 648))
        add({
          id: 'apple',
          at: [1112, 648],
          r: 24,
          soft: 1,
          label: 'Look',
          icon: 'eye',
          do: () => {
            const n = S.trees(g);
            UI.tell([
              WORDS.spots.appleOneForEvery(D.NUM[n] || n, n === 1 ? 'tree' : 'trees'),
              SE() === 'autumn'
                ? WORDS.spots.thereAreApplesA
                : SE() === 'spring'
                  ? WORDS.spots.allOfItIn
                  : WORDS.spots.itWasNothingBut
            ]);
          }
        });
    }
  };

  /* ---------- what comes out when it gets dark ---------- */
  const owl = f =>
    thing(12, 12, p => {
      p.oval(6, 7, 4.4, 4.6, '#a3683c');
      p.oval(6, 8, 2.8, 3, '#e3b077');
      p.rect(2, 1, 2, 3, '#a3683c');
      p.rect(8, 1, 2, 3, '#a3683c');
      if (!f) {
        p.oval(4, 5.4, 1.8, 1.8, '#ffd400');
        p.oval(8, 5.4, 1.8, 1.8, '#ffd400');
        p.set(4, 5, INK);
        p.set(8, 5, INK);
      } else {
        p.rect(3, 5, 3, 1, INK);
        p.rect(7, 5, 3, 1, INK);
      }
      p.set(6, 7, '#c4453a');
    });
  const hog = f =>
    thing(20, 13, p => {
      p.oval(9, 7, 7, 5, '#6b4a3a');
      for (let i = 0; i < 22; i++)
        p.line(
          3 + rnd(i, 1, 64) * 12,
          3 + rnd(i, 2, 64) * 6,
          2 + rnd(i, 1, 64) * 12,
          1 + rnd(i, 2, 64) * 6,
          i % 2 ? '#8b6248' : '#d9b98e'
        );
      p.oval(15, 8.5, 3, 2.4, '#e3b077');
      p.rect(18, 8, 1, 1, INK);
      p.set(15, 7, INK);
      p.rect(6 + f, 11, 2, 1, INK);
      p.rect(12 - f, 11, 2, 1, INK);
    });
  let t = 0,
    beat = 0;
  const night = dt => {
    const g = G(),
      sc = W.scene;
    if (!sc || sc.id !== 'yard') return;
    t += dt;
    if (t < 0.16) return;
    const d = t;
    t = 0;
    beat++;
    const dark = W.min > 1130 || W.min < 430,
      put = (k, on, make) => {
        let e = W.extra.find(x => x.k === k);
        if (!on) {
          if (e) W.extra = W.extra.filter(x => x !== e);
          return null;
        }
        if (!e) {
          e = { k, scene: 'yard', ...make() };
          W.extra.push(e);
        }
        return e;
      };
    const o = put('owl', S.projDone(g, 'owl') && dark, () => ({ x: 1390, y: 300, z: 330.7 }));
    if (o) o.c = spr('owl' + (beat % 23 < 2 ? 1 : 0), () => owl(beat % 23 < 2));
    const h = put('hog', S.projDone(g, 'hog') && dark && S.season(g.day) !== 3, () => ({ x: 840, y: 814, v: -1 }));
    if (h) {
      if (beat % 40 < 26) {
        h.x += h.v * 7 * d;
        if (h.x < 640) h.v = 1;
        if (h.x > 850) h.v = -1;
      }
      const f = beat % 40 < 26 ? beat % 2 : 0,
        c = spr('hog' + f, () => hog(f));
      h.c =
        h.v > 0
          ? c
          : W.spr('hogL' + f, () => {
              const q = document.createElement('canvas');
              q.width = c.width;
              q.height = c.height;
              const x = q.getContext('2d');
              x.translate(c.width, 0);
              x.scale(-1, 1);
              x.drawImage(c, 0, 0);
              return { canvas: () => q };
            });
    }
    const fl = put(
      'bfly',
      S.projDone(g, 'wild') && !dark && S.season(g.day) !== 3 && S.weather(g).k !== 'rain',
      () => ({ x: 1210, y: 500, a: 0 })
    );
    if (fl) {
      fl.a += d;
      fl.x = 1210 + sin(fl.a * 0.7) * 44;
      fl.y = 496 + cos(fl.a * 1.1) * 14;
      fl.up = 8 + sin(fl.a * 3) * 4;
      fl.z = 560;
      const f = beat % 2;
      fl.c = spr('bf' + f, () => {
        const p = new Px(9, 7);
        p.oval(2.4 + f, 3, 2.4 - f, 2.6, '#ff8a3c');
        p.oval(6.4 - f, 3, 2.4 - f, 2.6, '#ff8a3c');
        p.rect(4, 1, 1, 5, INK);
        return p;
      });
    }
  };
  const st = M.staffTick;
  M.staffTick = dt => {
    st(dt);
    if (!G() || !W.scene) return;
    clock(dt);
    band(dt);
    night(dt);
  };
  const zoom = (p, c, X, Y, f) => {
    X = round(X);
    Y = round(Y);
    for (let y = 0; y < c.h; y++)
      for (let x = 0; x < c.w; x++) {
        const i = (y * c.w + x) * 4;
        if (c.d[i + 3] > 40)
          p.rect(
            X + x * f,
            Y + y * f,
            f,
            f,
            '#' + [0, 1, 2].map(n => c.d[i + n].toString(16).padStart(2, '0')).join('')
          );
      }
  };
  const B = (LL.ivyBack = {
    /* out on the grass, with the shed behind */
    yard: (w, h, cx, by, g) => {
      const se = SE(),
        f = round(h * 0.42),
        p = new Px(w, h);
      LL.Weather.sky(p, w, f);
      for (let i = 0; i * 40 < w + 60; i++) {
        const t = LL.tree(se, 30 + (i % 4), 20);
        LL.light(t, [0.8, 0.86, 0.95]);
        p.blit(t, i * 40 - 26, f - t.h + 4 + (i % 2) * 4);
      }
      for (let x = 0; x < w; x += 80) p.blit(LL.wall(80, se, x), x, f - 14);
      LL.grass(p, se, 0, f + 2, w, h - f - 2);
      p.rect(0, f + 2, w, 5, LL.SEASON[se].g[0], 0.5);
      const s = LL.shed(se, g.style || {});
      p.oval(w - 92, f + 34, 62, 8, '#101c2c', 0.3);
      p.blit(s, w - 92 - (s.w >> 1), f + 34 - s.h);
      if (g.beats.flowers) zoom(p, T.flowerbed(se, 1), max(8, cx - 210), by - 96, 2);
      for (let i = 0; i < 40; i++) {
        const x = rnd(i, 1, 71) * w,
          y = f + 20 + rnd(i, 2, 71) * (h - f - 26);
        if (x > w - 160 && y < f + 50) continue;
        p.blit(i % 3 ? LL.tuft(se, i % 7) : LL.flowers(se, i % 5), x, y);
      }
      for (let i = 0; i < 60; i++) {
        const x = rnd(i, 3, 71) * w,
          H = 8 + rnd(i, 4, 71) * 12;
        p.line(x, h, x + 3, h - H, LL.SEASON[se].g[i % 2 ? 2 : 0]);
      }
      p.oval(cx, by + 2, 96, 15, '#101c2c', 0.16);
      LL.herGrass(p, g, cx, by);
      return p;
    },
    summer: (w, h, cx, by, g) => {
      const se = SE(),
        p = new Px(w, h),
        f = round(h * 0.5),
        x0 = round(w * 0.4);
      /* the garden past the railing is LL.ivyUnder */
      planks(p, x0, 0, w - x0, f + 18, ['#c3d0d8', '#dbe4ea', '#eef3f6', '#f8fbfc', '#ffffff'], 1, 13);
      p.rect(x0, 0, 7, f + 18, '#ffffff');
      p.rect(x0 + 6, 0, 1, f + 18, '#b9c4cd');
      const wx = w - 132;
      p.rect(wx, 22, 92, f - 38, '#b95a72');
      p.rect(wx + 4, 26, 84, f - 46, '#ffe9b8');
      p.rect(wx + 45, 26, 3, f - 46, '#b95a72');
      p.rect(wx + 4, round(f * 0.5), 84, 3, '#b95a72');
      for (let i = 0; i < 9; i++) p.oval(wx + 6 + i * 10, 28, 6, 8, '#e9b8bb');
      planks(p, 0, f + 16, w, h - f - 16, ['#8a6a4c', '#b08a63', '#d3ad80', '#ecd0a4'], 0, 17);
      p.rect(0, f + 14, w, 3, '#8a6a4c');
      for (let x = 8; x < x0; x += 17) {
        p.rect(x, f - 26, 5, 42, '#ffffff');
        p.rect(x + 4, f - 26, 1, 42, '#b9c4cd');
      }
      p.rect(0, f - 30, x0, 6, '#ffffff');
      p.rect(0, f - 25, x0, 1, '#b9c4cd');
      for (let i = 0; i < w / 26; i++) {
        const c = ['#ee4630', '#ffd400', '#4a90bd', '#6cb36a'][i % 4];
        for (let j = 0; j < 14; j++) p.rect(i * 26 + 4 + j * 0.7, 4 + j, 20 - j * 1.4, 1, c);
      }
      p.rect(0, 3, w, 1, '#8a7b63');
      p.oval(cx, by - 4, 150, 30, '#7a2422');
      p.oval(cx, by - 10, 150, 30, '#c4453a');
      p.oval(cx, by - 13, 138, 24, '#e0705c');
      for (const s of [-1, 1]) {
        p.oval(cx + s * 148, by - 8, 6, 6, '#ffd400');
        for (let i = 0; i < 5; i++) p.line(cx + s * 148, by - 4, cx + s * 148 - 6 + i * 3, by + 9, '#f0b429');
      }
      return p;
    },
    winter: (w, h, cx, by, g) => {
      const se = SE(),
        p = new Px(w, h),
        f = round(h * 0.56);
      /* what is outside the glass is LL.ivyUnder */
      p.rect(0, 0, w, f, '#d5eef0', 0.18);
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < f; j += 1) if (rnd(i, 1, 72) > 0.4) p.rect(i * 84 + j * 0.5, j, 7, 1, '#ffffff', 0.16);
      for (let x = 0; x < w; x += 64) {
        p.rect(x, 0, 5, f, '#f4f8f8');
        p.rect(x + 4, 0, 1, f, '#a9c4c8');
      }
      p.rect(0, round(f * 0.34), w, 4, '#f4f8f8');
      p.rect(0, f - 6, w, h - f + 6, '#b7afa4');
      for (let y = f + 2; y < h; y += 16)
        for (let x = (((y / 16) | 0) % 2) * 24; x < w + 24; x += 48) {
          p.rect(x - 24, y, 47, 15, '#c9c2b8');
          p.rect(x - 24, y, 47, 1, '#ddd6ca');
        }
      const palm = (x, y, H) => {
        for (let j = 0; j < H; j++)
          p.rect(x - 4 + sin(j / 30) * 5, y - j, 9 - (j / H) * 3, 1, j % 9 < 2 ? '#6b3f28' : '#8e5a30');
        const X = x + sin(H / 30) * 5,
          Y = y - H;
        for (let k = 0; k < 9; k++) {
          const a = 3.14 + (k / 8) * 3.14;
          for (let r = 0; r < 60; r++) {
            const q = X + cos(a) * r,
              z = Y + sin(a) * r * 0.5 + r * r * 0.012;
            p.rect(q, z, 3, 5 - r / 16, k % 2 ? '#43854a' : '#74b155');
            if (r % 4 === 0) p.line(q, z, q + cos(a) * 4, z + 9, k % 2 ? '#2f6a3c' : '#5a9a48');
          }
        }
      };
      palm(round(w * 0.1), h - 26, h * 0.62);
      palm(round(w * 0.9), h - 40, h * 0.66);
      for (const s of [0, 1])
        for (let i = 0; i < 34; i++) {
          const x = s ? w - rnd(i, 1, 73) * 130 : rnd(i, 1, 73) * 110,
            y = h - 4 - rnd(i, 2, 73) * 40;
          p.oval(x, y, 9, 6, ['#2f6a3c', '#4b9150', '#74b155', '#8ccb5d'][i % 4]);
          if (i % 4 === 0) p.oval(x, y - 6, 3.4, 3.4, ['#ff8fb0', '#ffd400', '#ee4630'][i % 3]);
        }
      p.rect(cx - 150, by - 14, 300, 12, '#a3683c');
      planks(p, cx - 150, by - 14, 300, 12, WOOD, 0, 6);
      p.rect(cx - 150, by - 15, 300, 2, WOOD[4]);
      for (const q of [-132, 116]) {
        p.rect(cx + q, by - 2, 16, 22, '#8f8a8c');
        p.rect(cx + q, by - 2, 16, 2, '#c9c2b8');
      }
      return p;
    },
    /* by the fire, with everybody on the wall */
    farm: (w, h, cx, by, g) => {
      const f = round(h * 0.52),
        p = C.art.room(w, h, {
          fy: f,
          blind: 1,
          wall: ['#4a3a4c', '#6b5468', '#7d6478'],
          floor: ['#3f2a24', '#5a3d31', '#6f4d3c', '#875f47']
        }),
        x = w - 176,
        y = f + 16;
      p.rect(x, 0, 150, y, '#6e6a75');
      for (let j = 0; j < y; j += 11)
        for (let i = (((j / 11) | 0) % 2) * -12; i < 150; i += 25) {
          p.rect(x + max(0, i), j, min(24, 150 - i), 10, ['#8f8a8c', '#7f7a7e', '#9a9498'][abs(i * 7 + j) % 3]);
        }
      p.rect(x - 10, f - 62, 170, 9, WOOD[2]);
      p.rect(x - 10, f - 62, 170, 2, WOOD[4]);
      p.rect(x + 28, f - 44, 94, 60, '#17131d');
      p.rect(x + 34, f - 38, 82, 54, '#2a1a18');
      for (const [a, c] of [
        [6, '#ffd400'],
        [126, '#fff6df']
      ]) {
        p.rect(x + a, f - 80, 8, 18, c);
        p.rect(x + a + 3, f - 85, 2, 5, INK);
      }
      p.oval(cx, by - 8, 168, 34, '#24507a');
      p.oval(cx, by - 12, 168, 34, '#2f6a94');
      p.oval(cx, by - 12, 156, 29, '#e9e0cc');
      p.oval(cx, by - 12, 148, 26, '#2f6a94');
      FR(w, h).forEach(([X, Y], i) => {
        const r = g.gone[g.gone.length - 1 - i];
        p.rect(X, Y, 38, 36, INK);
        p.rect(X + 1, Y + 1, 36, 34, ['#c98d1e', WOOD[3], '#fff6df'][i % 3]);
        p.rect(X + 4, Y + 4, 30, 28, ['#bfe6f7', '#f6d5d5', '#d8ec8d', '#ffe9b0'][i % 4]);
        if (r) {
          const b = LL.rabbit(r.coat, 'front', 0.8),
            q = new Px(30, 28);
          q.blit(b, 15 - (b.w >> 1), 30 - b.h + 3);
          p.blit(q, X + 4, Y + 4);
        }
      });
      return p;
    }
  });
  /* where the frames hang: in rows, on the left, clear of the words */
  const FR = (w, h) => {
    const l = [],
      f = round(h * 0.52);
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < floor((w - 214) / 46); c++) l.push([16 + c * 46 + r * 10, f - 50 - r * 42]);
    return l.filter(q => q[1] > 46 || q[0] > w * 0.46);
  };
  LL.ivyTap = {
    farm: (x, y, w, h) => {
      const g = G(),
        i = FR(w, h).findIndex(([X, Y]) => x > X && x < X + 38 && y > Y && y < Y + 36),
        r = i >= 0 && g.gone[g.gone.length - 1 - i];
      return r
        ? WORDS.spots.withYouAndHome(
            r.name,
            r.days < 2 ? WORDS.spots.oneDay : r.days + ' days',
            D.FAMILIES[r.fam] ? D.FAMILIES[r.fam][0].replace(/^The /, 'the ') : WORDS.spots.aGoodFamily
          )
        : i >= 0
          ? WORDS.spots.anEmptyFrameSomebody
          : '';
    }
  };
  /* what is behind the picture: the garden, just as it is now */
  LL.ivyUnder = {
    summer: (x, w, h, t) => LL.Weather.view(x, 0, 0, round(w * 0.4), round(h * 0.5) + 16, t, 1),
    winter: (x, w, h, t) => LL.Weather.view(x, 0, 0, w, round(h * 0.56) - 6, t)
  };
  /* and what moves in front of it */
  LL.ivyLive = {
    yard: (x, w, h, t) => C.outdoors(x, w, h, t, { sky: round(h * 0.42) - 14 }),
    summer: () => (C.lamp = 1),
    winter: () => (C.lamp = 1),
    farm: (x, w, h, t) => {
      C.lamp = 1;
      const f = round(h * 0.52),
        X = w - 176 + 40,
        Y = f + 14;
      x.fillStyle = WOOD[1];
      x.fillRect(X + 6, Y - 8, 58, 6);
      x.fillStyle = WOOD[2];
      x.fillRect(X + 14, Y - 13, 44, 6);
      for (let i = 0; i < 26; i++) {
        const u = (rnd(i, 1, 74) + t * (0.5 + rnd(i, 2, 74) * 0.7)) % 1,
          q = 1 - u;
        x.fillStyle = u < 0.3 ? '#fff2a0' : u < 0.6 ? '#ffb03a' : '#e2562c';
        x.globalAlpha = min(1, q * 1.4);
        const s = 3 + q * 8;
        x.fillRect(
          round(X + 14 + rnd(i, 3, 74) * 40 + sin(t * 3 + i) * 3 - s / 2),
          round(Y - 12 - u * 34),
          round(s),
          round(s)
        );
      }
      x.globalAlpha = 0.08 + sin(t * 5) * 0.015;
      x.fillStyle = '#ffb03a';
      for (let i = 5; i > 0; i--) {
        x.beginPath();
        x.ellipse(X + 34, Y - 4, i * 46, i * 24, 0, 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
      /* a guard in front of it, of course */ x.fillStyle = '#33303c';
      for (let i = 0; i <= 12; i++) x.fillRect(X - 6 + i * 7, Y - 34, 1, 38);
      for (let i = 0; i < 6; i++) x.fillRect(X - 6, Y - 34 + i * 7, 85, 1);
      x.fillRect(X - 7, Y - 36, 87, 2);
    }
  };
  void B;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
