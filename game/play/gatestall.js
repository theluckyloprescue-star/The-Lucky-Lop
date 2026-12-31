/* The Lucky Lop: the stall by the gate. Standing at it, the page about it, the honesty box, the notebook, and who stops at it in the yard.
   The rules are in js/gatestall.js, the pictures are in stallart.js, and what's said is in words/gatestall.js */
(LL => {
  const { Px, INK } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    M = LL.Main,
    C = LL.Close,
    Art = LL.stallArt,
    S = globalThis.Sim,
    D = globalThis.LD,
    { max, min, round, floor, sin, PI } = Math,
    { pic, esc } = UI,
    { btn } = P.h,
    gbp = S.gbp,
    G = () => M.g;

  /* a stranger's look, or somebody's who has a name */
  const lookOf = x => (x.look = x.look || (x.who ? D.PEOPLE[x.who] : M.famLook(x.face || 0)));
  const nameOf = who => (who && D.PEOPLE[who] ? D.PEOPLE[who].n : '');
  const deal = (g, k, l) => l[S.k.deal(g, 'gs' + k, l.length)];

  /* ---------- behind the table ---------- */
  const TH = 98,
    faceBig = (look, talk, blink, mood) =>
      W.spr('gsf' + JSON.stringify([look, talk, blink, mood]), () => {
        const L = LL.who(look);
        return { canvas: () => Art.twice(LL.face({ ...L, tall: 1 }, talk, blink, mood).canvas()) };
      });
  /* what somebody's holding, on its own: two of the six cupcakes, say */
  const some = (m, n) => {
    if (S.isOdd(m)) return Art.thing(m);
    const o = m.o && { ...m.o };
    for (const k in o || {})
      if (Array.isArray(o[k]) && ['cup', 'slice', 'pot', 'herb'].includes(m.k)) o[k] = o[k].slice(0, n);
    return Art.thing({ ...m, n, o });
  };

  C.stand = () =>
    new Promise(done => {
      const g = G(),
        run = M.run,
        st = S.stand(g),
        kind = S.stallKind(g);
      /* everything has its own place for as long as you're there, so nothing shuffles along when something's sold */
      const slots = S.onTable(g).slice(0, 6);
      let x = null,
        v = {},
        cam = 0,
        next = null,
        biscuit = 0;
      const coins = [],
        o = { id: 'stand', cls: 'stand', help: 'haggle' };

      /* ---------- the card ---------- */
      const card = () => {
        const n = v.who ? nameOf(v.who) : '';
        return `<div class="c-tl"><button class="soft" data-c="pack">${WORDS.gatestall.packUp}</button>${st.money ? `<p class="plaque">${gbp(st.money)}</p>` : ''}</div>${
          v.t
            ? `<div class="gs ${v.tale ? 'tale' : ''}">${n && !v.tale ? `<div class="nm"><b>${esc(n)}</b></div>` : ''}<div class="say1">${[]
                .concat(v.t)
                .map(t => `<p>${esc(t)}</p>`)
                .join('')}${v.tell ? `<p class="tell">${esc(v.tell)}</p>` : ''}</div>${
                v.btns
                  ? `<div class="gsb n${v.btns.length} ${v.wide ? 'wide' : ''}">${v.btns.map(([l, k, c]) => `<button class="${c || ''}" data-c="pick" data-v="${k}">${esc(l)}</button>`).join('')}</div>`
                  : `<div class="gsb n1"><button class="soft" data-c="pick" data-v="1">${WORDS.gatestall.goOn}</button></div>`
              }</div>`
            : ''
        }`;
      };
      o.ui = card;
      const draw = () => C.on === o && C.ui(card());
      const ask = q =>
        new Promise(r => {
          v = q;
          v.at = C.t;
          v.long = [].concat(q.t).join(' ').length / 26;
          next = r;
          UI.heard && UI.heard(nameOf(q.who), [].concat(q.t).join(' '));
          draw();
        });
      /* a few lines, one at a time, like all the talk in the game. [who, line], or a line from whoever's standing there. 0 is the storyteller */
      const lines = async (list, last, more = {}) => {
        const l = list.map(a => (Array.isArray(a) ? a : [x.who || x.id2 || '', a]));
        let r;
        for (let i = 0; i < l.length; i++) {
          const [w, t] = l[i];
          r = await ask({
            who: w,
            tale: w === 0,
            t: S.gsSay(x, t),
            ...(i === l.length - 1 ? { btns: last, ...more } : {})
          });
        }
        return r;
      };
      const paid = (p, n = 1) => {
        if (!p) return;
        A.play('coin');
        for (let i = 0; i < min(5, 1 + round(p / 2)); i++) coins.push({ i, t: -i * 0.07, p: i ? 0 : p });
      };
      const settle = () => {
        /* what's gone leaves a gap, and something from underneath fills it once they've turned round */
        const t = S.onTable(g);
        for (let i = 0; i < 6; i++) if (slots[i] && !t.includes(slots[i])) slots[i] = null;
        for (const m of t)
          if (!slots.includes(m)) {
            const i = [0, 1, 2, 3, 4, 5].find(j => !slots[j]);
            if (i !== undefined) slots[i] = m;
          }
      };
      const hold = (m, n) => {
        x.im = some(m, n);
        x.took = { m, n };
        x.hold = 'mid';
        x.up = C.t;
      };
      /* they've paid for it, so it's theirs, and it isn't on the table any more */
      const sold = () => {
        x.took = null;
        x.mine = 1;
        const t = S.onTable(g);
        for (let i = 0; i < 6; i++) if (slots[i] && !t.includes(slots[i])) slots[i] = null;
      };
      const learnt = () => {
        if (x.new) UI.toast(`${WORDS.gatestall.written}: ${D.REGS[x.who].book}`, { pic: 'gsbook', ms: 5200 });
      };

      /* ---------- one person, from walking up to walking off ---------- */
      const story = async () => {
        const b = S.storyOf(g, x.who);
        if (!b) return;
        const r = S.reg(g, x.who),
          t = b.by !== undefined ? b.t[(r.a || {})[b.by] || 0] : b.t,
          l = [].concat(t);
        if (!b.a) {
          await lines(l);
          return S.storyDone(g, x.who);
        }
        const a = +(await lines(
          l,
          b.a.map((q, i) => [q[1], i, 'soft']),
          { wide: 1 }
        ));
        S.storyDone(g, x.who, a);
        await lines([b.a[a][2]]);
      };
      const haggle = async () => {
        const R = D.REGS[x.who],
          H = (k, d) => deal(g, d + (x.who || ''), (R && R[k]) || D.GHAG[d] || D.GHAG[k]);
        const open = (R ? R.open : D.GHAG.open)[x.line];
        let first = x.sore && R.sore ? [R.sore, open] : [open];
        if (!['up', 'swap'].includes(x.way)) first.push(H(x.at, x.at));
        x.hold = x.at;
        let t = first,
          tell = ['up', 'swap'].includes(x.way) ? '' : deal(g, 't' + x.at, D.GTELL[x.at]);
        for (;;) {
          const can = S.haggleCan(x),
            L = {
              take: [WORDS.gatestall.take(gbp(x.o)), 'take'],
              half: [WORDS.gatestall.half(gbp(S.halfOf(x))), 'half'],
              stick: [x.way === 'swap' ? WORDS.gatestall.money : WORDS.gatestall.stick(gbp(x.p)), 'stick'],
              treat: [WORDS.gatestall.treat, 'treat', 'soft'],
              swap: [WORDS.gatestall.swap, 'swap']
            };
          x.hold = x.at;
          x.mood = { near: '', mid: '', far: 'flat' }[x.at];
          const a = await ask({ who: x.who, t: t.map(q => S.gsSay(x, q)), tell, btns: can.map(k => L[k]) }),
            r = S.haggleDo(g, st, x, a);
          if (a === 'treat') biscuit = C.t;
          if (r.gone) {
            x.mood = 'flat';
            x.hold = 'far';
            A.play('no');
            await ask({
              who: x.who,
              t: S.gsSay(x, R && R.gone ? R.gone : deal(g, 'gone', D.GHAG.gone)),
              tell: WORDS.gatestall.pushed
            });
            return;
          }
          if (r.sold) {
            sold();
            paid(r.p);
            x.mood = r.right ? 'grin' : 'happy';
            x.hold = 'near';
            const q =
              a === 'swap'
                ? [H('yes', 'yes'), x.got]
                : [a === 'stick' && !R ? deal(g, 'full', D.GHAG.full) : H('yes', 'yes')];
            await ask({
              who: x.who,
              t: q.map(z => S.gsSay(x, z)),
              tell: r.right ? WORDS.gatestall.readWell + (r.more ? ' ' + WORDS.gatestall.extra(gbp(r.more)) : '') : ''
            });
            return 1;
          }
          t = [
            r.treat
              ? deal(g, 'treat', D.GHAG.treat)
              : r.again === 'mid' && r.last
                ? deal(g, 'push', D.GHAG.push)
                : H(x.at, x.at)
          ];
          tell = r.again === 'mid' && r.last && !r.treat ? '' : deal(g, 't' + x.at, D.GTELL[x.at]);
        }
      };
      const wish = async () => {
        const R = D.REGS[x.who],
          a = R.asks[x.ask],
          w = S.whatIs({ k: a.k });
        const y = await lines(a.say, [
          [WORDS.gatestall.willMake, 'y'],
          [WORDS.gatestall.cantMake, 'n', 'soft']
        ]);
        if (y !== 'y') {
          S.askNo(g);
          return lines([a.no]);
        }
        S.askYes(g, x);
        await lines([a.yes]);
        UI.toast(WORDS.gatestall.onYourList(S.thingN(w, 1), S.dayName(g.gs.want.by)), { pic: 'note' });
      };
      const person = async () => {
        const R = D.REGS[x.who];
        if (x.kind === 'scene') {
          const c = x.sc,
            say = typeof c.say === 'function' ? c.say(g, S) : c.say;
          x.who = c.who;
          x.look = c.who ? D.PEOPLE[c.who] : null;
          const i = +(await lines(
              c.who ? say : say.map(t => [0, t]),
              c.opts.map((q, i) => [q.you, i, 'soft']),
              { wide: 1 }
            )),
            had = st.money,
            q = S.sceneDo(g, st, x, i);
          paid(round((st.money - had) * 100) / 100);
          x.mood = 'happy';
          settle();
          return lines(q.them);
        }
        if (x.kind === 'empty') return lines([deal(g, 'empty', D.GEMPTY)]);
        if (x.kind === 'late') {
          const a = R.asks[x.want.i];
          x.what = S.whatIs({ k: a.k });
          return lines(
            [R.late],
            [
              [WORDS.gatestall.sorryNotYet, 'y'],
              [WORDS.gatestall.neverMind, 'n', 'soft']
            ].slice(0, 1)
          );
        }
        hold(x.m, x.n);
        if (x.kind === 'fetch') {
          const a = R.asks[g.gs.want.i],
            p = S.fetchPay(g, x);
          x.hold = 'near';
          x.mood = 'happy';
          await lines(a.take, [[WORDS.gatestall.handOver(gbp(p)), 'y']]);
          const got = S.fetchDo(g, st, x);
          sold();
          return paid(got);
        }
        if (x.kind === 'look') {
          x.mood = 'flat';
          x.hold = 'far';
          await lines(
            [R && R.far ? deal(g, 'far' + x.who, R.far) : deal(g, 'look', D.GLOOK)],
            [[WORDS.gatestall.neverMind, 'y', 'soft']]
          );
          x.took = null;
          x.im = null;
          return;
        }
        if (x.kind === 'haggle') {
          const y = await haggle();
          if (y) learnt();
          return;
        }
        await lines([(R ? R.buy : D.GBUY)[x.say]], [[WORDS.gatestall.sell(gbp(x.p)), 'y']]);
        const p = S.buyDo(g, st, x);
        sold();
        x.hold = 'near';
        x.mood = 'happy';
        paid(p);
        learnt();
        if (x.kind === 'chat') await story();
        if (x.ask !== undefined) await wish();
      };

      /* ---------- everybody, one after another ---------- */
      let packing = 0;
      const finish = async () => {
        if (packing > 1) return;
        packing = 2;
        const n = st.l.slice(0, st.i + 1).filter(q => q.done === 'sold').length;
        x = null;
        v = {};
        const r = S.standDone(g, st);
        const y = ask({
          t: [
            st.i >= st.l.length ? WORDS.gatestall.thatsAll + '.' : '',
            r.money > 0
              ? WORDS.gatestall.youTook(
                  gbp(r.money),
                  n === 1 ? WORDS.gatestall.onePerson : WORDS.gatestall.people(D.NUM[n] ? D.NUM[n].toLowerCase() : n)
                )
              : WORDS.gatestall.tookNothing
          ].filter(Boolean),
          btns: [[WORDS.gatestall.packUp, 'y']]
        });
        await y;
        M.save();
        await C.close(() => {
          W.refresh();
          UI.hud(1);
        });
        if (run === M.run) done(r);
      };
      const everybody = async () => {
        while (run === M.run && !packing) {
          x = S.standNext(g, st);
          if (!x) break;
          M.save();
          x.t0 = C.t;
          x.mood = '';
          if (x.kind !== 'scene' || x.sc.who) A.play('step');
          await person();
          if (run !== M.run || packing) return;
          v = {};
          draw();
          x.off = C.t;
          const was = x;
          await new Promise(r => setTimeout(r, W.calm ? 200 : 520));
          if (was !== x || run !== M.run || packing) return;
          settle();
          UI.hud(1);
        }
        if (run === M.run && !packing) finish();
      };

      /* ---------- touching it ---------- */
      const pick = k => {
        const f = next;
        if (!f) return;
        next = null;
        f(k);
      };
      const pack = () => {
        if (packing || !x) return;
        packing = 1;
        next = null;
        if (x.took && x.took.m && !x.mine) x.took = null;
        finish();
      };
      o.on = { pick: k => pick(k), pack };
      o.act = () => {
        const b = document.querySelectorAll('#close .gsb button');
        if (b.length === 1) b[0].click();
      };
      o.back = pack;
      o.up = (X, Y, tap) => {
        if (tap && !v.btns && next) pick('1');
      };

      /* ---------- drawing it ---------- */
      o.draw = (c, w, h, t, dt) => {
        const wx = LL.Weather,
          { k: sk, se } = wx.now(),
          ty = h - TH,
          key = `${sk}${se}${w}x${h}`,
          gx = Art.gateX(w),
          cx = round(w * 0.25);
        cam += dt;
        c.drawImage(
          W.spr('gsview' + key, () => Art.view(w, h, ty, sk, se)),
          0,
          0
        );
        /* whoever's next, waiting by the gate */
        if (st.i >= 0 && !packing)
          st.l.slice(st.i + 1, st.i + 3).forEach((q, i) => {
            if (q.kind === 'scene') return;
            const L = lookOf(q),
              im = W.spr('gsw' + JSON.stringify(L), () => LL.walker(LL.who(L), 'd', 0, '', 0, 0));
            c.drawImage(im, round(gx - im.width / 2 + (i ? 10 : 40)), round(ty - (i ? 27 : 6) - im.height));
          });
        /* the one who's here */
        if (x && !packing) {
          const inn = W.calm ? 1 : min(1, (t - x.t0) / 0.34),
            out = x.off ? min(1, (t - x.off) / (W.calm ? 0.2 : 0.5)) : 0,
            e = 1 - (1 - inn) ** 3,
            slide = round(-150 * (1 - e) - 190 * out * out),
            talking = v.t && !v.tale && t - v.at < v.long && floor(t * 8) % 2,
            blink = (t + (x.face || 3)) % 4.1 < 0.13 ? 1 : 0,
            who = v.who,
            stand = (L, X, on, mood) => {
              const im = faceBig(L, on ? 1 + (floor(t * 5) % 2) : 0, blink, mood || '');
              c.drawImage(im, round(X - im.width / 2 + slide), round(ty - im.height + 12 + sin(t * 1.7 + X) * 1.2));
              return im;
            },
            L = x.sc && !x.sc.who ? null : lookOf(x),
            pair = L && (L.with || (x.sc && x.sc.both)),
            lean = x.hold === 'far' ? -9 : 0,
            X = cx + (pair ? -34 : 0) + lean;
          if (L) {
            if (pair)
              stand(
                x.sc.both ? D.PEOPLE[x.sc.both] : L.with,
                cx + 62,
                talking && (who === x.sc.both || !x.sc.both),
                ''
              );
            stand(L, X, talking && !(pair && who === x.sc.both), x.mood);
          }
        }
        /* their arms go behind the edge of the table, and what's in their hands comes over it */
        let held = 0;
        if (x && x.im && !packing && !(x.hold === 'far' && !x.mine)) {
          const Z = LL.who(lookOf(x)),
            im = x.im,
            arm = Art.arm(Z.skin, Z.top),
            out = x.off ? min(1, (t - x.off) / 0.5) : 0,
            near = x.hold === 'near' || x.mine,
            up = W.calm ? 1 : min(1, (t - x.up) / 0.3),
            X = cx + (near ? 0 : 14) - 190 * out * out,
            Y = ty + (near ? -12 : 12) + (1 - up) * 30 + sin(t * 1.7 + cx) * 1.2,
            HY = round(min(Y - im.height * 0.45, ty - 8) - 14 + (1 - up) * 30);
          held = { im, x: round(X - im.width / 2), y: round(Y - im.height) };
          c.drawImage(arm, round(X - im.width / 2 - 33), HY);
          c.save();
          c.translate(round(X + im.width / 2 + 33), HY);
          c.scale(-1, 1);
          c.drawImage(arm, 0, 0);
          c.restore();
        }
        c.drawImage(
          W.spr(`gsfront${kind}${w}x${h}`, () => Art.front(w, h, ty, kind)),
          0,
          0
        );
        /* what's for sale */
        const by = h - 42;
        for (let i = 0; i < 6; i++) {
          const m = slots[i],
            Xi = round((w * (i + 0.5)) / 6);
          if (!m) continue;
          const took = x && x.took && x.took.m === m && x.hold !== 'far' ? x.took.n : 0,
            n = S.leftOf(m) - took;
          c.fillStyle = 'rgba(23,19,29,.25)';
          if (n > 0) {
            const im = took ? some(m, n) : Art.thing(m);
            c.fillRect(round(Xi - im.width * 0.4), by - 2, round(im.width * 0.8), 4);
            c.drawImage(im, round(Xi - im.width / 2), by - im.height);
          }
          const l = gbp(S.label(g, m)),
            q = W.spr('tag:' + l, () => LL.goods.tag(l));
          c.drawImage(q, round(Xi - q.width / 2), by + 4);
        }
        /* and what they've got hold of. How close it is says a lot */
        if (held) c.drawImage(held.im, held.x, held.y);
        if (x && x.sc && x.sc.id === 'robin') {
          const hop = floor(t * 0.7) % 5,
            im = Art.robin(floor(t * 3) % 2);
          c.drawImage(
            im,
            round(w * 0.1 + hop * w * 0.075),
            round(h - 82 - (W.calm ? 0 : sin(min(1, ((t * 0.7) % 1) * 3) * PI) * 9))
          );
        }
        C.outdoors(c, w, h, t, { sky: ty - 66, top: kind > 1 ? 19 : 0, floor: ty });
        /* money, on its way to the tin */
        for (const q of coins) {
          q.t += dt;
          if (q.t < 0 || q.t > 1.1) continue;
          const u = min(1, q.t / 0.55),
            X = cx + 10 + (w * 0.44 - cx) * u,
            Y = ty - 26 - sin(u * PI) * 44 + u * 40;
          if (u < 1) {
            c.drawImage(
              W.spr('gscoin', () => LL.P.coin()),
              round(X),
              round(Y)
            );
          }
          if (q.p) {
            const s = '+' + gbp(q.p),
              im = W.spr('gsplus' + s, () => LL.goods.tag(s));
            c.globalAlpha = min(1, (1.1 - q.t) * 3);
            c.drawImage(im, round(cx + 58), round(ty - 34 - q.t * 22));
            c.globalAlpha = 1;
          }
        }
        while (coins.length && coins[0].t > 1.1) coins.shift();
      };
      M.standing = () => ({ st, x, v, packing });
      C.open(o).then(ok => ok && everybody());
    });
  LL.P.gsbook = () => {
    const p = new Px(20, 20);
    p.rect(3, 2, 14, 16, '#2f6a94');
    p.rect(3, 2, 3, 16, '#1e4a6d');
    p.rect(7, 5, 8, 5, '#fffaf0');
    p.rect(8, 7, 6, 1, '#a93325');
    p.rect(16, 3, 1, 14, '#fffaf0');
    return p.outline(INK);
  };

  /* ---------- the page about it: the table, the box, and the notebook ---------- */
  const thing = (m, k = 0.8, x = '') => `<span class="gsthing" data-u="${m.u}" data-k="${k}" ${x}></span>`;
  const paint = root => {
    const g = G();
    for (const e of root.querySelectorAll('.gsthing')) {
      if (e.firstChild) continue;
      const m = e.dataset.what
        ? /^o\d/.test(e.dataset.what)
          ? { o: +e.dataset.what.slice(1) }
          : { k: e.dataset.what, n: 1, q: 2 }
        : S.wares(g).find(q => q.u === +e.dataset.u);
      if (m) e.append(UI.copy(Art.thing(m), +e.dataset.k));
    }
  };
  const nm = (m, n = 1) => S.big(S.thingN(S.whatIs(m), n).replace(/^(an?|some) /, ''));
  let sel = 0;
  P.gateStall = (tab = 'table', was) => {
    const g = G(),
      h =
        was ||
        UI.open({
          title: WORDS.gatestall.title,
          icon: S.stallKind(g) > 1 ? 'stall' : 'gstable',
          w: 50,
          help: tab === 'box' ? 'honesty' : 'gate',
          html: ''
        }),
      again = k => P.gateStall(k || tab, h),
      w = g.gs,
      t = S.onTable(g),
      under = S.underTable(g),
      no = S.standNo(g),
      tabs = `<div class="tabs">${[
        ['table', WORDS.gatestall.onTheTable],
        ['box', WORDS.gatestall.box],
        ['book', WORDS.gatestall.book]
      ]
        .map(([k, n]) => `<button data-a="tab" data-v="${k}" class="grow ${tab === k ? 'on' : ''}">${n}</button>`)
        .join('')}</div>`;
    if (![...t, ...under].some(m => m.u === sel)) sel = (t[0] || under[0] || { u: 0 }).u;
    const m = [...t, ...under].find(q => q.u === sel);

    /* what it's called, what it costs, and whether it's out. A price on something you've made was settled when you made it */
    const about = () => {
        const out = t.includes(m),
          move = out
            ? t.length > 1 || under.length
              ? btn('down', WORDS.gatestall.putAway, '', 'soft')
              : ''
            : btn('up', WORDS.gatestall.putOut);
        if (!S.isOdd(m)) {
          const n = S.leftOf(m),
            mine = !m.by && !D.MADE[m.k].grown;
          return `<div class="row"><span class="grow"><b>${nm(m)}</b><br>${gbp(S.label(g, m))}${n > 1 ? ' ' + WORDS.gatestall.aPiece : ''}. ${n > 1 ? (mine ? WORDS.gatestall.made(n) : WORDS.gatestall.nLeft(n)) : mine ? WORDS.gatestall.oneLeft : WORDS.gatestall.lastOne}.</span>${move}</div>${S.unset(g, [m.k]).length ? '' : `<p class="soft-t">${WORDS.gatestall.setOnce}</p>`}`;
        }
        const f = S.oddFair(g, m),
          top = max(0.5, floor(f * S.GS.cap * 2) / 2),
          q = m.p / f,
          say = m.p >= top ? 'most' : q > 1.12 ? 'dear' : q < 0.85 ? 'low' : 'fair';
        return `<div class="row"><span class="grow"><b>${nm(m)}</b><br><span class="${say === 'fair' ? 'good-t' : ''}">${WORDS.gatestall.cost[say]}</span></span><span class="step2">${btn('less', '-', '', 'soft', m.p <= 0.5 ? 'disabled' : '')}<b class="num">${gbp(m.p)}</b>${btn('more', '+', '', 'soft', m.p >= top ? 'disabled' : '')}</span>${move}</div><p class="soft-t">${WORDS.gatestall.left}. ${WORDS.gatestall.about(gbp(round(f)))}.</p>`;
      },
      table = () =>
        t.length || under.length
          ? `<div class="gsix">${t.map(q => `<button class="gslot ${q.u === sel ? 'on' : ''}" data-a="sel" data-v="${q.u}">${thing(q, UI.short ? 0.56 : 0.8)}<b>${gbp(S.label(g, q))}</b></button>`).join('')}${Array(
              6 - t.length
            )
              .fill('<span class="gslot none"></span>')
              .join(
                ''
              )}</div><div class="cols gsdet"><div class="card gap">${m ? about() : ''}</div><div class="card gap"><p class="big">${WORDS.gatestall.underneath}</p>${
              under.length
                ? `<div class="gsunder">${under.map(q => `<button class="gslot small ${q.u === sel ? 'on' : ''}" data-a="sel" data-v="${q.u}">${thing(q, UI.short ? 0.36 : 0.5)}</button>`).join('')}</div>`
                : `<p class="soft-t">${WORDS.gatestall.nothingUnder}</p>`
            }</div></div>`
          : `<p>${WORDS.gatestall.nothingAtAll}</p>`,
      want = () => {
        const q = w.want;
        return q
          ? `<div class="line2">${UI.face(q.who, 0.5)}<span class="grow">${WORDS.gatestall.wants(nameOf(q.who), S.thingN(q.k, 1), S.dayName(q.by))}</span></div>`
          : '';
      },
      box = () => {
        const b = w.box;
        if (!b)
          return `<div class="row gsbox"><span class="off">${pic('gsbigbox')}</span><div class="grow gap"><p class="big">${WORDS.gatestall.boxNone}</p>${S.boxSafe(g) && w.lost.length ? `<p class="soft-t">${WORDS.gatestall.boxSafe}</p>` : ''}</div></div>`;
        return `<div class="row gsbox">${pic('gsbigbox')}<div class="grow gap"><p class="big">${b.in ? WORDS.gatestall.boxIsIn : WORDS.gatestall.boxIsOut}</p>${S.theory(g) ? `<p><span class="soft-t">${WORDS.sunday.heard}:</span> "${S.theory(g)}"</p>` : ''}${S.boxSafe(g) && w.lost.length ? `<p class="soft-t">${WORDS.gatestall.boxSafe}</p>` : ''}<div class="row wrap">${b.l.length ? btn('empty', WORDS.gatestall.emptyIt(gbp(b.p))) : `<span class="soft-t">${WORDS.gatestall.boxEmpty}.</span>`}${btn('turn', b.in ? WORDS.gatestall.putItOut : WORDS.gatestall.takeIn, '', 'soft')}</div></div></div>`;
      },
      book = () => {
        const l = S.regs(g).filter(k => (w.reg[k] || {}).n);
        return `${want()}${
          l.length
            ? `<div class="grid2">${l
                .map(k => {
                  const r = w.reg[k],
                    R = D.REGS[k],
                    said = R.book.replace(/^[^.]+\. /, '');
                  return `<div class="card row gsreg">${UI.face(k, 0.7)}<div class="grow"><b>${esc(nameOf(k))}</b><p class="${r.like ? '' : 'soft-t'}">${r.like ? esc(said) : WORDS.gatestall.notYet}</p>${r.s ? `<p class="soft-t">${WORDS.gatestall.storyIs(r.s, R.story.length)}</p>` : ''}</div></div>`;
                })
                .join('')}</div>`
            : `<p>${WORDS.gatestall.bookEmpty}</p>`
        }`;
      };
    const up = w.pin && S.rabbit(g, w.pin);
    h.set({
      title: WORDS.gatestall.title,
      help: tab === 'box' && w.box ? 'honesty' : 'gate',
      html:
        tabs +
        `<div class="gap">${tab === 'table' ? (w.cut ? `<p>${WORDS.gatestall.cut}</p>` : '') + table() + want() : tab === 'box' ? box() : book()}</div>`,
      foot:
        btn('pin', up ? WORDS.gatestall.pinned(up.name) : WORDS.gatestall.pin, '', 'soft') +
        `<span class="grow right soft-t">${no ? no + '.' : ''}</span>` +
        btn('open', WORDS.gatestall.openUp, no ? '' : WORDS.gatestall.openUpSmall, '', no ? 'disabled' : ''),
      on: {
        tab: again,
        sel(v) {
          sel = +v;
          again();
        },
        less() {
          S.oddPrice(g, m, m.p - 0.5);
          again();
        },
        more() {
          S.oddPrice(g, m, m.p + 0.5);
          again();
        },
        down() {
          S.swap(g, m.u, under[0] && under[0].u, 2);
          sel = under[0] ? under[0].u : 0;
          M.save();
          again();
        },
        up() {
          S.swap(g, t.length > 5 ? t[t.length - 1].u : 0, m.u);
          M.save();
          again();
        },
        turn() {
          S.boxTurn(g);
          A.play('drop');
          M.save();
          W.refresh();
          again();
        },
        empty() {
          h.close();
          P.boxTip(() => P.gateStall('box'));
        },
        pin: () => P.pinUp(h, again),
        async open() {
          h.close();
          const run = M.run,
            keys = [...new Set(t.filter(q => !S.isOdd(q)).map(q => q.k))];
          if (S.unset(g, keys).length) await P.priceFirst(keys, 'made');
          if (run !== M.run) return;
          delete w.cut;
          await C.stand();
          M.save();
        }
      }
    });
    paint(h.pan);
    return h;
  };
  /* tipping the box out: the money, and who's left a note */
  P.boxTip = then => {
    const g = G(),
      o = S.boxEmpty(g);
    if (!o) return;
    A.play(o.p ? 'coin' : 'page');
    M.save();
    W.refresh();
    UI.hud(1);
    const note = e => S.boxNote(g, e),
      l = o.l;
    const h = UI.open({
      title: WORDS.gatestall.inTheBox,
      icon: 'honesty',
      help: 'honesty',
      w: 44,
      html: `<div class="row"><span>${pic('gsbigbox')}</span><p class="big grow">${WORDS.gatestall.tipOut(gbp(o.p))}</p></div><div class="gsnotes">${l
        .map(e => {
          const t = note(e);
          return `<div class="line2"><span class="i">${thing({ u: 0 }, 0.4, `data-what="${e[3]}"`)}</span>${e[1] ? UI.face(e[1], 0.4) : ''}<span class="grow">${t ? `"${esc(t)}"` : `<span class="soft-t">${esc(S.big(S.thingN(e[3], e[4])))}</span>`}</span><b>${e[5] ? gbp(e[5]) : pic('gsbutton')}</b></div>`;
        })
        .join('')}</div>`,
      foot: btn('close', 'Lovely')
    });
    paint(h.pan);
    h.wait.then(() => then && then());
    return h;
  };
  P.pinUp = (h, back) => {
    const g = G(),
      l = g.rab.filter(r => !S.pinNo(g, r)),
      now = g.gs.pin;
    h.set({
      title: WORDS.gatestall.pin,
      help: 'gate',
      html: `<p>${l.length ? WORDS.gatestall.pinSay : WORDS.gatestall.pinNobody}</p><div class="grid3">${l
        .map(
          r =>
            `<button class="gspin ${now === r.id ? 'on' : 'soft'}" data-a="put" data-v="${r.id}">${UI.bunny(r, 'front', 1, 1)}<span>${esc(r.name)}</span></button>`
        )
        .join('')}</div>`,
      foot: btn('back', 'Back', '', 'soft') + (now ? btn('off', WORDS.gatestall.pinDown, '', 'soft') : ''),
      on: {
        back: () => back(),
        put(v) {
          S.pinUp(g, l.find(r => String(r.id) === v).id);
          A.play('page');
          M.save();
          W.refresh();
          back();
        },
        off() {
          S.pinUp(g, 0);
          M.save();
          W.refresh();
          back();
        }
      }
    });
  };

  /* ---------- in the yard ---------- */
  LL.gateSpots = g => {
    if (!S.stallUp(g)) return [];
    const { x, at } = Art.AT,
      b = g.gs.box,
      l = [
        {
          id: 'gstall',
          at,
          r: 36,
          soft: 1,
          label: S.stallKind(g) > 1 ? WORDS.gatestall.theProperStall : WORDS.gatestall.theTable,
          icon: 'coin',
          do: () => P.gateStall()
        }
      ];
    if (b && !b.in && b.l.length)
      l.push({
        id: 'gsbox',
        at: [x + (S.stallKind(g) > 1 ? 44 : 36), at[1] + 2],
        r: 26,
        label: WORDS.gatestall.emptyTheBox,
        icon: 'honesty',
        do: () => P.boxTip()
      });
    return l;
  };
  /* somebody stops at the box. If you're out in the yard, you'll see them */
  let who = 0;
  LL.YOUNEWS.boxsold = e => {
    if (W.scene.id !== 'yard' || W.calm || C.on || W.npc('gsshop')) return W.scene.id === 'yard' && W.refresh();
    const [x, y] = Art.AT.out[who++ % 3],
      n = W.person('gsshop', e.who ? D.PEOPLE[e.who] : M.famLook((who * 7 + G().day) % 26), -8, 236);
    n.ghost = 1;
    n.sp = 62;
    n.path = [
      [120, 238],
      [246, 244],
      [244, 306],
      [x, y]
    ];
    n.then = () => {
      n.dir = 'u';
      const run = M.run;
      setTimeout(() => {
        if (run !== M.run || !W.npcs.includes(n)) return;
        if (W.scene.id === 'yard') {
          W.refresh();
          A.play('coin');
          W.sparks(Art.AT.x + 38, Art.AT.y - 40, 6, ['#ffd400', '#fff2a0']);
        }
        setTimeout(() => {
          n.path = [
            [244, 308],
            [246, 244],
            [120, 238],
            [-14, 236]
          ];
          n.then = () => W.gone('gsshop');
        }, 700);
      }, 1300);
    };
  };
  LL.YOUNEWS.boxgone = async e => {
    const run = M.run;
    G().gs.gone = null;
    await M.quiet();
    if (run !== M.run) return;
    A.play('sad');
    W.refresh();
    UI.open({
      title: WORDS.gatestall.boxGoneTitle,
      icon: 'honesty',
      help: 'honesty',
      w: 36,
      html: `<div class="row gsbox"><span class="off">${pic('gsbigbox')}</span><div class="grow gap"><p class="big">${WORDS.gatestall.boxGone(e.p ? gbp(e.p) : '')}</p><p class="soft-t">${WORDS.gatestall.boxGoneMore}</p></div></div>`,
      foot: btn('close', WORDS.gatestall.boxGoneOk)
    });
    M.save();
  };

  LL.P.gsbigbox = () => {
    const c = Art.box(),
      p = new Px(c.width, c.height),
      d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    p.d.set(d);
    return p;
  };
  LL.P.gsbutton = () => {
    const p = new Px(14, 14);
    p.oval(7, 7, 5.4, 5.4, '#2f6a94');
    p.oval(7, 6.6, 4.6, 4.6, '#4a90bd');
    p.oval(6, 5.4, 2, 1.4, '#a7d8ee');
    for (const [x, y] of [
      [5, 5],
      [8, 5],
      [5, 8],
      [8, 8]
    ])
      p.rect(x, y, 1, 1, INK);
    return p.outline(INK);
  };
  LL.P.gstable = () => {
    const p = new Px(26, 22);
    p.line(5, 11, 7, 20, '#8c97aa');
    p.line(20, 11, 18, 20, '#8c97aa');
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 22; x++) p.set(2 + x, 8 + y, ((x >> 2) + (y >> 1)) % 2 ? '#4a90bd' : '#fffaf0');
    p.oval(8, 5, 3, 3, '#ff8fb0');
    p.rect(5, 6, 6, 2, '#c98f4a');
    p.rect(14, 3, 6, 5, '#ffd45c');
    return p.outline(INK);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
