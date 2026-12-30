/* The Lucky Lop: setting a price. The view moves in on the table, you turn the price up or down,
   and the people in front of you show straight away what they think of it */
(LL => {
  const { Px, INK } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    M = LL.Main,
    C = LL.Close,
    S = globalThis.Sim,
    D = globalThis.LD,
    Gd = LL.goods;
  const { round, min, max, sin, floor } = Math,
    clamp = (v, a, b) => max(a, min(b, v)),
    { pic, face } = UI,
    G = () => M.g;
  const money = (LL.money = v => (v < 1 ? round(v * 100) + 'p' : '£' + (v % 1 ? v.toFixed(2) : v)));

  /* ---------- what people make of it: five faces, and a few words ---------- */
  /* at a stall: who would buy. For the fee: who would write in, and who has thought it through. It never says what it all comes to: that's for you to weigh up */
  const crowd = (k, v) => {
    const g = G(),
      m = S.priceMood(g, k, v),
      fee = k === 'fee';
    if (fee) return { yes: [2, 3, 5, 3, 1][m], hm: [3, 2, 0, 0, 0][m] };
    const sell = S.willSellAt(g, v / S.fair(g, k));
    return { yes: max(sell < 0.3 ? 0 : 1, round(sell * 5)), hm: sell < 0.9 && sell > 0.3 ? 1 : 0 };
  };
  const people = (k, v) => {
    const c = crowd(k, v),
      m = S.priceMood(G(), k, v),
      l = [];
    for (let i = 0; i < 5; i++)
      l.push(
        `<span class="cust ${i < c.yes ? 'yes' : i < c.yes + c.hm ? 'hm' : 'gone'}">${face(M.famLook(i * 5 + 2), 0.42)}<b>${i < c.yes ? '' : i < c.yes + c.hm ? '?' : ''}</b></span>`
      );
    return `<span class="crowd">${l.join('')}</span><span class="risk z${m}">${D.PRICEWORD[k === 'fee' ? 'fee' : 'sell'][m]}</span>`;
  };

  /* ---------- the card with the price on it ---------- */
  const track = k => {
    const p = D.PRICES[k],
      /* what you've made can only go up so far */
      hi = S.priceTop(G(), k),
      at = v => clamp(((v - p.lo) / (hi - p.lo)) * 100, 0, 100),
      /* half a step wider on each side, so the marker is never half in one colour and half in the next */
      z = S.zones(G(), k),
      snap = (x, up) => (up ? floor(x / p.step + 0.001) + 0.5 : Math.ceil(x / p.step - 0.001) - 0.5) * p.step,
      e = [p.lo, snap(z[0]), snap(z[1]), snap(z[2], 1), snap(z[3], 1), hi].map(at);
    return `<div class="track" data-t="${k}">${[0, 1, 2, 3, 4].map(i => `<i class="z${i}" style="left:${e[i]}%;width:${e[i + 1] - e[i]}%"></i>`).join('')}<i class="now" style="left:${at(S.priceOf(G(), k))}%"></i><span class="lo">${money(p.lo)}</span><span class="hi">${money(hi)}</span></div>`;
  };
  const card = (k, o) => {
    const p = D.PRICES[k],
      v = S.priceOf(G(), k),
      last = !o.keys.some(x => !o.seen.has(x));
    return `<div class="pcard"><div class="p1"><span class="grow"><b>${p.n}</b> <small>${p.per || ''}</small></span><span class="step2">${C.btn('less', '-', v <= p.lo ? 'off' : '')}<b class="num">${money(v)}</b>${C.btn('more', '+', v >= S.priceTop(G(), k) ? 'off' : '')}</span></div>${track(k)}<div class="p2">${face(p.who, 0.5)}<span class="grow said">${S.priceSay(G(), k, v)}</span><span class="look">${people(k, v)}</span>${C.btn('keep', last ? (o.keys.length > 1 ? WORDS.prices.keepThesePrices : WORDS.prices.keepThisPrice) : WORDS.prices.nextOne, 'main')}</div></div>`;
  };

  /* keys: which prices. Resolves when they are kept */
  C.prices = (keys, kind) =>
    new Promise(done => {
      const g = G(),
        o = { id: 'prices', keys, seen: new Set(), cls: 'prices', help: 'price' };
      /* only what the bar's asking about now: anything you've been past still has a price, and can be tapped to go back to it */
      let k = keys.find(x => S.tag(g, x) === undefined) || keys[0],
        bump = 0;
      for (const x of keys)
        if (S.tag(g, x) === undefined) S.setPrice(g, x, S.priceStart(g, x));
        else o.seen.add(x);
      o.seen.add(k);
      const place = (w, i) =>
          keys.length < 2 ? w / 2 : w * (0.5 + (i - (keys.length - 1) / 2) * min(0.32, 0.96 / keys.length)),
        ui = () => {
          C.ui(o.ui());
          size();
        },
        size = () => {
          const e = document.querySelector('#close .pcard');
          o.room = e ? (UI.view.h - e.offsetHeight) / UI.view.s - 8 : 0;
        };
      o.ui = () =>
        (kind === 'fee' ? `<div class="c-tr"><div class="say1" style="max-width:17em">${D.FEEFACT}</div></div>` : '') +
        card(k, o);
      const turn = d => {
        const p = D.PRICES[k],
          was = S.priceOf(g, k);
        S.setPrice(g, k, was + d * p.step);
        if (S.priceOf(g, k) === was) return;
        bump = 0.25;
        const m = S.priceMood(g, k, S.priceOf(g, k)),
          m0 = S.priceMood(g, k, was);
        A.play(m === 2 && m0 !== 2 ? 'yes' : 'tick1');
        ui();
      };
      let sure = 0;
      const next = async () => {
        const n = keys.find(x => !o.seen.has(x));
        if (n) {
          k = n;
          o.seen.add(n);
          bump = 0.25;
          return ui();
        }
        /* a price that stays for good is worth being sure of */
        const l = keys.filter(S.kept);
        if (l.length) {
          if (sure) return;
          sure = 1;
          const v = await UI.ask(
            l.length > 1 ? WORDS.prices.theseStay : WORDS.prices.thisStays,
            l
              .map(
                x =>
                  `<b>${D.PRICES[x].n}: ${money(S.priceOf(g, x))}.</b> <span class="soft-t">${S.priceSay(g, x, S.priceOf(g, x))}</span>`
              )
              .join('<br>') + `</p><p>${l.length > 1 ? WORDS.prices.youCantChangeThem : WORDS.prices.youCantChangeIt}`,
            [[l.length > 1 ? WORDS.prices.keepThesePrices : WORDS.prices.keepThisPrice], [WORDS.prices.changeItNow]],
            { icon: 'coin', w: 34 }
          );
          sure = 0;
          if (v !== 0) return;
        }
        M.save();
        A.play('coin');
        C.close().then(ok => ok && done(1));
      };
      o.on = { less: () => turn(-1), more: () => turn(1), keep: next };
      o.act = next;
      o.back = next;
      o.keyX = d => turn(d);
      o.up = (x, y, tap) => {
        if (!tap) return;
        const w = W.view.w,
          i = keys.findIndex((_, i) => Math.abs(x - place(w, i)) < w * 0.15);
        if (i >= 0 && keys[i] !== k) {
          k = keys[i];
          o.seen.add(k);
          bump = 0.25;
          A.play('tap');
          ui();
        }
      };
      o.draw = (x, w, h, t, dt) => {
        bump = max(0, bump - dt);
        if (!o.room || o.w !== w + '/' + h) {
          o.w = w + '/' + h;
          size();
        }
        const base = round((o.room || h * 0.55) - (kind === 'fee' ? 4 : 24)),
          ty = max(34, round(kind === 'fee' ? base - 38 : base - 44));
        const wx = LL.Weather,
          { k: sk, se } = wx.now(),
          im = W.spr(`table${kind}${sk}${se}${w}x${h}`, () => Gd.table(w, h, kind, ty, sk, se));
        if (kind === 'fee') C.room(x, im, w, { fy: ty - 4, wx: w - 111 }, t);
        else {
          if (kind === 'tea') for (const a of [w * 0.1, w * 0.78]) wx.view(x, round(a + 4), 20, 70, 42, t);
          x.drawImage(im, 0, 0);
          if (kind === 'tea') C.lamp = 1;
          else if (kind === 'night') wx.fall(x, 0, 0, w, ty, t);
          else C.outdoors(x, w, h, t, { sky: ty - 17, floor: ty });
        }
        keys.forEach((q, i) => {
          const c = W.spr('good:' + q, Gd[q]),
            X = place(w, i),
            on = q === k,
            up = on ? round(sin(min(1, bump * 4) * 3.1) * 5) : 0,
            sc = base > 170 ? 2 : 1,
            cw = c.width * sc,
            ch = c.height * sc,
            by = base;
          x.fillStyle = 'rgba(23,19,29,.25)';
          x.fillRect(round(X - cw * 0.4), round(by - 3), round(cw * 0.8), 4);
          x.drawImage(c, round(X - cw / 2), round(by - ch - up), cw, ch);
          const T = W.spr('tag:' + money(S.priceOf(g, q)), () => Gd.tag(money(S.priceOf(g, q))));
          if (kind !== 'fee') x.drawImage(T, round(X - T.width / 2), round(by + 3));
          if (on && keys.length > 1) {
            x.fillStyle = INK;
            const Y = round(by - ch - 13 + (floor(t * 2.4) % 2));
            for (let j = 0; j < 6; j++) x.fillRect(round(X - 7 + j), Y + j, 14 - j * 2, 1);
            x.fillStyle = '#ffd400';
            for (let j = 1; j < 5; j++) x.fillRect(round(X - 7 + j + 1), Y + j, 12 - j * 2, 1);
          }
        });
      };
      C.open(o);
    });
  /* set these before going on, if they have never been set */
  P.priceFirst = async (keys, kind) => {
    const l = S.unset(G(), keys);
    if (!l.length) return 1;
    /* what you've made keeps its price, so only the new ones are asked about */
    await C.prices(keys.some(S.kept) ? l : keys, kind);
    return 1;
  };

  for (const k in D.PRICES)
    LL.P['good_' + k] = () => {
      const s = Gd[k](),
        n = 40 / s.w,
        p = new Px(40, max(8, round(s.h * n)));
      for (let y = 0; y < p.h; y++)
        for (let x = 0; x < 40; x++) {
          const i = (min(s.h - 1, floor(y / n)) * s.w + min(s.w - 1, floor(x / n))) * 4;
          if (s.d[i + 3] > 60) p.set(x, y, '#' + [0, 1, 2].map(n => s.d[i + n].toString(16).padStart(2, '0')).join(''));
        }
      return p;
    };
  for (const k in D.PRICES) LL.P[k] = LL.P[k] || LL.P['good_' + k];
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
