/* The Lucky Lop: the tools you are given, where they hang, and what they look like in your hands. The barrow is one you push.
   What each is for, and who it comes from, is in js/days.js */
(LL => {
  const { Px, R, INK, rnd, WOOD, thing } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    P = LL.Panels,
    D = globalThis.LD,
    S = globalThis.Sim,
    H = P.h;
  const { min, max, round, floor, sin, hypot, abs, random } = Math,
    G = () => M.g,
    spr = W.spr;
  const RED = ['#7e221b', '#a93325', '#ee4630', '#ff7a5c', '#ffb39a'],
    STRAW = ['#8a6420', '#b5842f', '#d5a946', '#f0cf73', '#fae39d'],
    MUCK = ['#3a2a1e', '#54402c', '#6e553a', '#8a6d4c', '#a88a64'];

  /* ---------- drawings ---------- */
  const broom = (tall = 40) =>
    thing(14, tall, p => {
      p.rect(6, 1, 2, tall - 14, WOOD[3]);
      p.rect(6, 1, 1, tall - 14, WOOD[4]);
      p.rect(3, tall - 14, 8, 3, '#c4302a');
      for (let i = 0; i < 10; i++) p.rect(2 + i, tall - 11, 1, 8 + (i % 3), i % 2 ? STRAW[2] : STRAW[1]);
    });
  const can = () =>
    thing(32, 20, p => {
      p.soft([[11, 12, 8, 6]], ['#1f4a30', '#2f6a45', '#48936a', '#6fb98a', '#a6dcb4'], { k: 3, depth: 5 });
      p.line(18, 14, 29, 4, '#2f6a45');
      p.line(18, 15, 29, 5, '#48936a');
      p.rect(27, 2, 4, 3, '#6fb98a');
      p.line(4, 8, 9, 2, '#2f6a45');
      p.line(9, 2, 16, 4, '#2f6a45');
      p.rect(6, 5, 10, 2, '#1f4a30');
    });
  const lantern = lit =>
    thing(14, 22, p => {
      p.line(3, 6, 7, 1, '#3b3547');
      p.line(7, 1, 11, 6, '#3b3547');
      p.rect(3, 6, 8, 2, '#3b3547');
      p.rect(3, 8, 8, 9, lit ? '#ffe9a8' : '#a9c2cc');
      if (lit) p.rect(6, 10, 2, 5, '#fff8dc');
      p.rect(3, 8, 1, 9, '#554d63');
      p.rect(10, 8, 1, 9, '#554d63');
      p.rect(2, 17, 10, 3, '#3b3547');
    });
  const bag = () =>
    thing(24, 18, p => {
      p.soft([[12, 11, 10, 6]], ['#3b2317', '#5a3622', '#7a4a2c', '#a3683c', '#c78a52'], { k: 3, depth: 5 });
      p.rect(3, 7, 18, 2, '#50301f');
      p.line(8, 6, 10, 2, '#3b2317');
      p.line(10, 2, 14, 2, '#3b2317');
      p.line(14, 2, 16, 6, '#3b2317');
      p.rect(10, 9, 4, 4, '#fff6df');
      p.rect(11, 9, 2, 4, '#c4302a');
      p.rect(10, 10, 4, 2, '#c4302a');
    });
  const brush = () =>
    thing(20, 10, p => {
      p.rect(1, 2, 18, 4, WOOD[3]);
      p.rect(1, 2, 18, 1, WOOD[4]);
      for (let i = 0; i < 6; i++) p.rect(8 + i * 2, 6, 1, 3, '#fff6df');
    });
  /* the barrow from the side, from in front and from behind. load: 0 empty, 1 to 4 muck, 5 Ivy */
  const riding = (p, x, y, pose) => {
    const q = LL.rabbit('ivy', pose, 0.72);
    p.part(
      t => {
        t.blit(q, x - q.w / 2, y - q.h);
      },
      null,
      0
    );
  };
  const barrow = (d, load) =>
    thing(d === 'r' ? 38 : 30, 44, p => {
      const y = 20,
        ivy = load === 5,
        fill = (cx, cy, w) => {
          if (ivy) riding(p, cx, cy + 5, d === 'r' ? 'side' : d === 'u' ? 'back' : 'front');
          else if (load) p.soft([[cx, cy + 1 - load, w, 2 + load * 1.3]], MUCK, { fur: 2.4, seed: 3 });
          else p.oval(cx, cy + 1, w, 2, RED[0]);
        };
      if (d === 'r') {
        p.oval(29, y + 18, 4.5, 4.5, '#2b2633');
        p.oval(29, y + 18, 2, 2, '#a9a3a8');
        fill(20, y + 7, 9);
        p.line(3, y + 6, 18, y + 14, WOOD[2]);
        p.line(3, y + 7, 18, y + 15, WOOD[0]);
        p.part(t => t.soft([[20, y + 12, 11, 5]], RED, { depth: 5 }), RED[0], 0.5);
        p.rect(13, y + 15, 2, 7, '#3b3547');
      } else {
        const u = d === 'u';
        if (!u) {
          p.line(5, y - 2, 8, y + 10, WOOD[2]);
          p.line(24, y - 2, 21, y + 10, WOOD[2]);
        }
        fill(15, y + 6, 10);
        p.part(t => t.soft([[15, y + 12, 12, 5.5]], RED, { depth: 5 }), RED[0], 0.5);
        if (u) {
          p.line(5, y + 10, 5, y + 21, WOOD[2]);
          p.line(24, y + 10, 24, y + 21, WOOD[2]);
          p.rect(4, y + 19, 3, 3, INK);
          p.rect(23, y + 19, 3, 3, INK);
        } else {
          p.oval(15, y + 18, 3, 4.5, '#2b2633');
          p.oval(15, y + 18, 1.2, 2, '#a9a3a8');
        }
      }
    });
  const TOOL = { barrow: () => barrow('r', 0), broom: () => broom(), can, lantern: () => lantern(1), bag, brush };
  for (const k in TOOL) LL.P['tl_' + k] = TOOL[k];
  LL.P.broom =
    LL.P.broom ||
    (() =>
      thing(20, 20, p => {
        p.line(14, 2, 8, 11, WOOD[3]);
        p.line(15, 2, 9, 11, WOOD[4]);
        for (let i = 0; i < 7; i++) p.line(5 + i, 11 + (i >> 1), 2 + i, 17 + (i >> 2), i % 2 ? STRAW[2] : STRAW[1]);
      }));
  LL.toolPic = k => TOOL[k]();

  /* ---------- on the shed wall ---------- */
  const WALL = { broom: [434, 150], can: [450, 151], bag: [504, 151], lantern: [462, 132], brush: [520, 130] };
  const tag = () =>
    thing(14, 12, p => {
      p.rect(1, 3, 11, 7, '#fff6df');
      p.rect(2, 5, 8, 1, '#6e6a75');
      p.rect(2, 7, 6, 1, '#6e6a75');
      p.oval(11, 3, 2, 2, '#ee4630');
    });
  Ld0();
  function Ld0() {
    LL.Land.tools = (put, g, spr) => {
      for (const k in WALL)
        if (S.tool(g, k) && !(k === 'lantern' && dusk()))
          put(
            spr('tl' + k, () => (k === 'broom' ? broom(38) : k === 'lantern' ? lantern(0) : TOOL[k]())),
            ...WALL[k],
            150.6
          );
      if (g.toolAt && !g.over) {
        const k = g.toolAt,
          y = k === 'barrow' ? 172 : 160;
        put(
          spr('tn' + k, () => TOOL[k]()),
          506,
          y,
          y,
          10,
          12
        );
        put(spr('tag', tag), 516, y - 10, y + 0.2);
      }
    };
  }
  const dusk = () => W.min >= S.DUSK - 20 || W.min < 470;

  /* picking up a new one */
  const take = async () => {
    const g = G(),
      k = g.toolAt,
      u = D.TOOLS[k];
    if (!k || UI.busy()) return;
    A.play('trophy');
    const from = S.nm && D.PEOPLE[u.who] ? D.PEOPLE[u.who].n : u.who.replace(/^./, c => c.toUpperCase());
    S.toolGive(g, k);
    W.refresh();
    if (k === 'barrow') home();
    await UI.open({
      title: u.n,
      icon: 'star',
      w: 42,
      html: `<div class="row"><div class="toolbig">${UI.pic('tl_' + k, k === 'barrow' ? 2.4 : 2.6)}</div><div class="grow gap"><p class="soft-t">${WORDS.tools.aNoteFromFrom(from.replace(/^The /, 'the '))}</p><blockquote>${u.say.join(' ')}</blockquote><p class="big">${u.does}</p></div></div>`,
      foot: H.btn('close', k === 'barrow' ? WORDS.tools.thankYouKeith : WORDS.tools.hangItUp)
    }).wait;
    M.save();
  };
  /* what you have */
  P.tools = () => {
    const g = G(),
      l = Object.keys(D.TOOLS).filter(k => S.tool(g, k));
    return UI.open({
      title: WORDS.tools.yourTools,
      help: 'tools',
      icon: 'broom',
      w: 46,
      html: `<div class="list">${l.map(k => `<div class="card line2"><div class="toolsm">${UI.pic('tl_' + k, k === 'broom' ? 0.8 : 1)}</div><span class="grow"><b>${D.TOOLS[k].n}</b><br><span class="soft-t">${D.TOOLS[k].does}</span></span></div>`).join('')}</div>`
    });
  };

  /* ---------- in your hands ---------- */
  M.prop = (k, s) => {
    W.player.prop = { k, t: s, m: s };
  };
  /* how far a press can reach. The can and the broom are longer than your arm */
  M.far = j => {
    const g = G();
    return (j === 'water' && S.tool(g, 'can')) || (j === 'tidy' && S.tool(g, 'broom')) ? 46 : 20;
  };
  /* after a care press */
  M.toolJob = (j, x, y) => {
    const g = G(),
      pl = W.player;
    if (j === 'water' && S.tool(g, 'can')) {
      M.prop('can', 0.42);
      W.sparks(x, y - 4, 7, ['#8fd6f5', '#d5eef7', '#ffffff']);
    }
    if (j === 'tidy' && S.tool(g, 'broom')) {
      M.prop('broom', 0.42);
      /* the first few times, so you know what it's for */
      if ((g.sweeps = (g.sweeps || 0) + 1) < 4) W.say(pl.x, pl.y - 46, WORDS.main.halfTheTime, '#ffe58a');
      W.puff(x, y, 7);
      W.sparks(x, y - 3, 6, ['#fff6df', '#ffffff', '#f0cf73']);
    }
    if (j === 'tidy' && B.on && B.load < 4 && !B.ivy) {
      B.load++;
      W.toss(
        spr('muckb', () => new Px(7, 5).oval(3.5, 2.5, 3, 2, MUCK[2])),
        x,
        y - 6,
        B.x,
        B.y - 16,
        () => W.puff(B.x, B.y - 12, 2)
      );
      if (B.load === 4) UI.toast(WORDS.tools.theBarrowIsFull, { pic: 'tl_barrow' });
    }
  };
  W.propOf = n => {
    const q = n.prop;
    if (!q || q.t <= 0) return null;
    const u = 1 - q.t / q.m,
      l = n.dir === 'l' ? -1 : 1,
      c = spr('prop' + q.k, () => (q.k === 'broom' ? broom(32) : TOOL[q.k]()));
    return q.k === 'broom'
      ? { c, x: n.x + l * (9 + sin(u * 12) * 5), y: n.y + 1, rot: sin(u * 12) * 0.3 }
      : { c: l < 0 ? flip('propc', c) : c, x: n.x + l * 13, y: n.y - 10 - sin(u * 3.1) * 4, rot: 0 };
  };
  const flip = (k, c) =>
    spr('fl:' + k, () => {
      const p = new Px(c.width, c.height),
        t = document.createElement('canvas');
      t.width = c.width;
      t.height = c.height;
      const x = t.getContext('2d');
      x.translate(c.width, 0);
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      p.d.set(x.getImageData(0, 0, c.width, c.height).data);
      return p;
    });
  /* the lantern: in your hand from dusk, and a pool of light that comes too */
  W.lanternOn = () => {
    const g = G();
    return (
      !!g &&
      !UI.onTitle &&
      S.tool(g, 'lantern') &&
      W.scene &&
      !W.scene.inside &&
      (!W.scene.away || W.scene.walk) &&
      W.min >= S.DUSK - 20
    );
  };
  W.lanternPic = () => spr('lanh', () => lantern(1));

  /* ---------- the barrow ---------- */
  const HOME = [836, 416],
    B = (M.barrow = { x: HOME[0], y: HOME[1], d: 'r', load: 0, ivy: 0, on: 0, roll: 0, said: 0 });
  const home = () => {
    B.on = 0;
    B.ivy = 0;
    B.x = HOME[0];
    B.y = HOME[1];
    B.d = 'r';
    B.load = 0;
    draw();
  };
  M.barrowHome = home;
  const draw = () => {
    const g = G();
    W.extra = W.extra.filter(e => e.k !== 'barrow');
    if (!g || !W.scene || UI.onTitle || g.toolAt === 'barrow') return;
    /* mended, and waiting by the shed */ const load = B.ivy ? 5 : S.tool(g, 'barrow') ? B.load : -1,
      d = B.d === 'l' ? 'r' : B.d;
    let c = spr('bar' + d + load, () => (load < 0 ? LL.barrow() : barrow(d, load)));
    if (B.d === 'l') c = flip('bar' + load, c);
    const bob = B.on && W.player.move ? floor(B.roll / 7) % 2 : 0;
    W.extra.push({
      k: 'barrow',
      scene: 'yard',
      c,
      x: B.x,
      y: B.y + 1 + (load < 0 ? 0 : 1) - bob,
      z: B.y + (B.d === 'u' ? -3 : 2)
    });
  };
  const OFF = { r: [24, 1], l: [-24, 1], u: [0, -15], d: [0, 15] };
  const drop = say => {
    B.on = 0;
    if (B.ivy) out();
    draw();
    if (say) A.play('drop');
  };
  const out = () => {
    const g = G(),
      b = W.ivy;
    if (!B.ivy) return;
    B.ivy = 0;
    W.ivyRide = 0;
    W.ivyBusy = 0;
    b.x = B.x;
    b.y = B.y + 6;
    b.hops = [];
    b.pose = 'side';
    b.t = 1;
    b.go(B.x + (B.d === 'r' ? -20 : 20), B.y + 20, 0, () => {
      b.pose = 'front';
      b.t = 3;
    });
    W.puff(B.x, B.y + 4, 4);
    A.play('hop');
    draw();
    if (g.ride !== g.day && B.far > 160) {
      g.ride = g.day;
      g.rides = (g.rides || 0) + 1;
      S.k.well(g.ivy, 3);
      S.k.you(g, 3);
      UI.toast(D.RIDE[g.rides % D.RIDE.length], { pic: 'paw', cls: 'good' });
      M.save();
    }
  };
  const ride = () => {
    const g = G(),
      b = W.ivy;
    if (W.ivyBusy) return;
    W.ivyBusy = 1;
    b.go(B.x, B.y + 8, 1, () => {
      A.play('hop');
      W.puff(B.x, B.y, 4);
      b.x = B.x;
      b.y = B.y;
      B.ivy = 1;
      W.ivyRide = 1;
      B.far = 0;
      B.said = 0;
      W.hearts(B.x, B.y - 34, 2);
      UI.toast(D.RIDE[0], { pic: 'paw' });
      draw();
    });
    setTimeout(() => {
      if (!B.ivy) W.ivyBusy = 0;
    }, 3500);
  };
  const tip = () => {
    const g = G();
    W.player.act = 'tend';
    W.player.actT = 0.5;
    A.play('drop');
    W.puff(882, 414, 9);
    S.tip(g, B.load);
    B.load = 0;
    W.refresh();
    draw();
    M.save();
  };
  let last = [0, 0],
    lit = null;
  let seeT = 0,
    seen = '';
  const stock = dt => {
    const g = G();
    if (W.scene.id !== 'yard' || (seeT -= dt) > 0) return;
    seeT = 0.4;
    const k = W.mapNo + JSON.stringify(LL.Land.shelf(g)) + !!g.dona;
    if (seen && seen !== k && seen.split('{')[0] === k.split('{')[0]) W.refresh();
    seen = k;
  };
  M.toolTick = dt => {
    const g = G(),
      pl = W.player;
    if (!g || !W.scene || UI.onTitle) return;
    stock(dt);
    if (pl.prop && (pl.prop.t -= dt) <= 0) pl.prop = null;
    if (W.scene.id !== 'yard') {
      if (B.on) drop();
      return;
    }
    const dk = dusk();
    if (dk !== lit) {
      lit = dk;
      if (S.tool(g, 'lantern')) W.refresh();
    }
    if (B.on) {
      const o = OFF[pl.dir] || OFF.r,
        k = min(1, dt * 14),
        nx = pl.x + o[0],
        ny = pl.y + o[1],
        q = hypot(pl.x - last[0], pl.y - last[1]);
      B.d = pl.dir;
      if (pl.dir === 'u' || pl.dir === 'd') {
        B.x += (nx - B.x) * k;
        B.y = ny;
      } else {
        B.x = nx;
        B.y += (ny - B.y) * k;
      }
      if (q > 0 && q < 40) {
        B.roll += q;
        if (B.ivy) {
          B.far += q;
          if (floor(B.far / 170) > B.said) {
            B.said++;
            W.hearts(B.x, B.y - 34, 1);
          }
        }
      }
      if (B.ivy) {
        W.ivy.x = B.x;
        W.ivy.y = B.y;
      }
    }
    last = [pl.x, pl.y];
    draw();
  };
  /* never pushed into a new day, or left with somebody in it */
  M.barrowReset = () => {
    if (B.ivy) {
      B.ivy = 0;
      W.ivyRide = 0;
      W.ivyBusy = 0;
    }
    home();
  };
  P.toolSpots = (g, add) => {
    if (g.toolAt)
      add({ id: 'tool', at: [506, 172], r: 26, first: 1, label: WORDS.tools.whatIsThis, icon: 'eye', do: take });
    if (Object.keys(WALL).some(k => S.tool(g, k)))
      add({ id: 'tools', at: [440, 164], r: 18, soft: 1, label: WORDS.tools.yourTools, icon: 'broom', do: P.tools });
    if (!S.tool(g, 'barrow')) {
      if (g.toolAt === 'barrow') return;
      add({
        id: 'barrow',
        at: [B.x, B.y + 10],
        r: 24,
        soft: 1,
        label: WORDS.tools.lookAtTheBarrow,
        icon: 'eye',
        do: () => UI.tell(WORDS.tools.itHasAFlat)
      });
      return;
    }
    if (B.on) {
      if (B.load && hypot(W.player.x - 882, W.player.y - 434) < 56)
        add({
          id: 'tip',
          at: [W.player.x, W.player.y],
          r: 60,
          first: 1,
          label: WORDS.tools.tipItOut,
          icon: 'hand',
          do: tip
        });
      else if (B.ivy)
        add({
          id: 'ride',
          at: [W.player.x, W.player.y],
          r: 60,
          soft: 1,
          label: WORDS.tools.letIvyOut,
          icon: 'paw',
          do: out
        });
      else {
        add({
          id: 'putb',
          at: [W.player.x, W.player.y],
          r: 60,
          soft: 1,
          label: WORDS.tools.leaveTheBarrowHere,
          icon: 'tl_barrow',
          do: () => drop(1)
        });
        const b = W.ivy;
        if (!B.load && W.ivyOut && !W.ivyBusy && g.ivy.lv > 0 && hypot(b.x - W.player.x, b.y - W.player.y) < 64)
          add({
            id: 'ride',
            at: [W.player.x, W.player.y],
            r: 60,
            first: 1,
            label: WORDS.tools.offerIvyARide,
            icon: 'paw',
            do: ride
          });
      }
    } else
      add({
        id: 'barrow',
        at: [B.x, B.y + 8],
        r: 30,
        label: WORDS.tools.takeTheBarrow,
        icon: 'tl_barrow',
        do: () => {
          B.on = 1;
          B.far = 0;
          A.play('pick');
          draw();
        }
      });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
