/* The Lucky Lop: setting a price. The view moves in on the table, you turn the price up or down,
   and the people in front of you show straight away what they think of it */
(LL => {
  const { Px, INK } = LL, W = LL.World, UI = LL.UI, A = LL.Audio, P = LL.Panels, M = LL.Main, C = LL.Close, S = globalThis.Sim, D = globalThis.LD, Gd = LL.goods;
  const { round, min, max, sin, floor } = Math, { pic, face } = UI, G = () => M.g;
  const money = LL.money = v => v < 1 ? round(v * 100) + 'p' : '£' + (v % 1 ? v.toFixed(2) : v);

  /* ---------- what people make of it: five faces, and five coins ---------- */
  /* at a stall: who would buy, and what it all comes to. For the fee: who would write in, and who has thought it through */
  const crowd = (k, v) => {
    const m = S.priceMood(k, v), fee = k === 'fee';
    if (fee) { const c = max(1, round(v / 20)); return { yes: [2, 4, 5, 3, 1][m], hm: [3, 1, 0, 0, 0][m], coins: min(5, c) }; }
    const mid = (D.PRICES[k].a + D.PRICES[k].b) / 2, r = v / mid, sell = r < 1 ? 1 : max(.04, S.willSellAt(r)); return { yes: max(sell < .3 ? 0 : 1, round(sell * 5)), hm: sell < .97 && sell > .3 ? 1 : 0, coins: min(5, max(1, round(S.worth(r) * 4.6))) };
  };
  const people = (k, v) => { const c = crowd(k, v), l = []; for (let i = 0; i < 5; i++) l.push(`<span class="cust ${i < c.yes ? 'yes' : i < c.yes + c.hm ? 'hm' : 'gone'}">${face(M.famLook(i * 5 + 2), .42)}<b>${i < c.yes ? '' : i < c.yes + c.hm ? '?' : ''}</b></span>`); return `<span class="crowd">${l.join('')}</span><span class="coins" role="img" aria-label="${c.coins} of 5">${[0, 1, 2, 3, 4].map(i => `<i class="${i < c.coins ? 'on' : ''}">${pic('coin')}</i>`).join('')}</span>`; };

  /* ---------- the card with the price on it ---------- */
  const track = k => { const p = D.PRICES[k], at = v => (v - p.lo) / (p.hi - p.lo) * 100, v = S.priceOf(G(), k); return `<div class="track" data-t="${k}"><i class="ok" style="left:${at(p.a)}%;width:${at(p.b) - at(p.a)}%"></i><i class="now" style="left:${at(v)}%"></i><span class="lo">${money(p.lo)}</span><span class="mid1" style="left:${max(24, min(76, at((p.a + p.b) / 2)))}%">Good range: ${money(p.a)} to ${money(p.b)}</span><span class="hi">${money(p.hi)}</span></div>`; };
  const card = (k, o) => { const p = D.PRICES[k], v = S.priceOf(G(), k), last = !o.keys.some(x => !o.seen.has(x)); return `<div class="pcard"><div class="p1"><span class="grow"><b>${p.n}</b> <small>${p.per || ''}</small></span><span class="step2">${C.btn('less', '-', v <= p.lo ? 'off' : '')}<b class="num">${money(v)}</b>${C.btn('more', '+', v >= p.hi ? 'off' : '')}</span></div>${track(k)}<div class="p2">${face(p.who, .5)}<span class="grow said">${S.priceSay(k, v)}</span><span class="look">${people(k, v)}</span>${C.btn('keep', last ? o.keys.length > 1 ? 'Keep these prices' : 'Keep this price' : 'Next one', 'main')}</div></div>`; };

  /* keys: which prices. Resolves when they are kept */
  C.prices = (keys, kind) => new Promise(done => {
    const g = G(), o = { keys, seen: new Set(), cls: 'prices' }; let k = keys.find(x => S.tag(g, x) === undefined) || keys[0], bump = 0;
    for (const x of keys) if (S.tag(g, x) === undefined) S.setPrice(g, x, S.priceStart(x)); else o.seen.add(x); o.seen.add(k);
    const place = (w, i) => keys.length < 2 ? w / 2 : w * (.5 + (i - (keys.length - 1) / 2) * min(.32, .96 / keys.length)), ui = () => { C.ui(o.ui()); size(); }, size = () => { const e = document.querySelector('#close .pcard'); o.room = e ? (UI.view.h - e.offsetHeight) / UI.view.s - 8 : 0; };
    const tip = LL.Hints.line('price', 'Set a price. The green part is a good range.'); o.ui = () => (kind === 'fee' ? `<div class="c-tr"><div class="say1" style="max-width:17em">${D.FEEFACT}</div></div>` : '') + (tip ? `<div class="c-tl">${tip}</div>` : '') + card(k, o);
    const turn = d => { const p = D.PRICES[k], was = S.priceOf(g, k); S.setPrice(g, k, was + d * p.step); if (S.priceOf(g, k) === was) return; bump = .25; const m = S.priceMood(k, S.priceOf(g, k)), m0 = S.priceMood(k, was); A.play(m === 2 && m0 !== 2 ? 'yes' : 'tick1'); ui(); };
    const next = () => { const n = keys.find(x => !o.seen.has(x)); if (n) { k = n; o.seen.add(n); bump = .25; return ui(); } M.save(); A.play('coin'); C.close().then(ok => ok && done(1)); };
    o.on = { less: () => turn(-1), more: () => turn(1), keep: next }; o.act = next; o.back = next; o.keyX = d => turn(d);
    o.up = (x, y, tap) => { if (!tap) return; const w = W.view.w, i = keys.findIndex((_, i) => Math.abs(x - place(w, i)) < w * .15); if (i >= 0 && keys[i] !== k) { k = keys[i]; o.seen.add(k); bump = .25; A.play('tap'); ui(); } };
    o.draw = (x, w, h, t, dt) => { bump = max(0, bump - dt); if (!o.room || o.w !== w + '/' + h) { o.w = w + '/' + h; size(); } const base = round((o.room || h * .55) - (kind === 'fee' ? 4 : 24)), ty = max(34, round(kind === 'fee' ? base - 38 : base - 44)); x.drawImage(W.spr(`table${kind}${w}x${h}`, () => Gd.table(w, h, kind, ty)), 0, 0);
      keys.forEach((q, i) => { const c = W.spr('good:' + q, Gd[q]), X = place(w, i), on = q === k, up = on ? round(sin(min(1, bump * 4) * 3.1) * 5) : 0, sc = base > 170 ? 2 : 1, cw = c.width * sc, ch = c.height * sc, by = base; x.fillStyle = 'rgba(23,19,29,.25)'; x.fillRect(round(X - cw * .4), round(by - 3), round(cw * .8), 4); x.drawImage(c, round(X - cw / 2), round(by - ch - up), cw, ch); const T = W.spr('tag:' + money(S.priceOf(g, q)), () => Gd.tag(money(S.priceOf(g, q)))); if (kind !== 'fee') x.drawImage(T, round(X - T.width / 2), round(by + 3)); if (on && keys.length > 1) { x.fillStyle = INK; const Y = round(by - ch - 13 + (floor(t * 2.4) % 2)); for (let j = 0; j < 6; j++) x.fillRect(round(X - 7 + j), Y + j, 14 - j * 2, 1); x.fillStyle = '#ffd400'; for (let j = 1; j < 5; j++) x.fillRect(round(X - 7 + j + 1), Y + j, 12 - j * 2, 1); } }); };
    C.open(o);
  });
  /* set these before going on, if they have never been set */
  P.priceFirst = async (keys, kind) => { const l = S.unset(G(), keys); if (!l.length) return 1; await C.prices(kind === 'made' ? l : keys, kind); return 1; };

  /* ---------- every price you have set, on one page ---------- */
  const kindOf = k => k === 'fee' ? 'fee' : k === 'night' ? 'night' : k === 'tea' ? 'tea' : k === 'bits' ? 'boot' : ['cup', 'slice', 'whole'].includes(k) ? 'cake' : 'made';
  D.PRICEWORD = ['Far too low', 'A bit low', 'A good price', 'A bit high', 'Far too high'];
  P.prices = (h, page, back) => { const g = G(), l = Object.keys(D.PRICES).filter(k => S.tag(g, k) !== undefined); page('Prices', 'coin', l.length ? `<div class="grid2">${l.map(k => { const v = S.priceOf(g, k), m = S.priceMood(k, v); return P.h.row('set', k, D.PRICES[k].n, `${D.PRICEWORD[m]}`, '', { img: UI.pic('good_' + k), end: `<b class="big ${m === 2 ? 'good-t' : m === 0 || m === 4 ? 'bad-t' : ''}">${money(v)}</b>` }); }).join('')}</div><p class="soft-t" style="margin-top:.4em">Change a price whenever you like. People notice within a few days.</p>` : '<p>Nothing to price yet. The first family, or the first stall, will need one.</p>', { async set(k) { h.close(); const kd = kindOf(k); await C.prices(kd === 'cake' ? D.PRICED.cake.slice() : [k], kd); P.computer('prices'); } }); void back; };
  for (const k in D.PRICES) LL.P['good_' + k] = () => { const s = Gd[k](), n = 40 / s.w, p = new Px(40, max(8, round(s.h * n))); for (let y = 0; y < p.h; y++) for (let x = 0; x < 40; x++) { const i = (min(s.h - 1, floor(y / n)) * s.w + min(s.w - 1, floor(x / n))) * 4; if (s.d[i + 3] > 60) p.set(x, y, '#' + [0, 1, 2].map(n => s.d[i + n].toString(16).padStart(2, '0')).join('')); } return p; };
  for (const k in D.PRICES) LL.P[k] = LL.P[k] || LL.P['good_' + k];
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
