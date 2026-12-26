/* The Lucky Lop: the food store, and the box at the gate.
   Everything that goes into the store or out of it passes through S.stock, which remembers who, what and why.
   So the shelf, the message and the money can never disagree. Donations always have a person and a reason */
(root => {
  const S = root.Sim || require('./sim.js'), D = root.LD, { has, trust, well, you } = S.k, { hash } = S, { min, max, floor, round } = Math;

  /* ---------- in and out. n is in rabbit-days: what one rabbit gets through in a day ---------- */
  S.stock = (g, k, n, why, who) => {
    const was = g.sup[k], most = S.room(g, k) * 1.3, now = n < 0 ? max(0, was + n) : max(was, min(most, was + n)), d = now - was, B = g.sbook = g.sbook || [];
    g.sup[k] = now; if (!n) return { in: 0, over: 0 };
    const e = B.find(e => e.day === g.day && e.k === k && e.why === why && e.who === who); if (e) e.n += d; else { B.unshift({ day: g.day, k, n: d, why, who }); if (B.length > 30) B.length = 30; }
    if (n > 0) (g.lastIn = g.lastIn || {})[k] = { day: g.day, n, why, who }; return { in: d, over: n - d };
  };

  /* ---------- the same things in words ---------- */
  const many = (w, n) => n === 1 ? w : w + (/x$/.test(w) ? 'es' : 's'); S.many = many;
  S.amount = (g, k) => { const one = D.SUP[k].one, x = g.sup[k] / D.SUP[k].lasts, n = floor(x + .1), f = x - n; if (x < .03) return 'None left'; if (n < 1) return f < .3 ? 'The last of a ' + one : f < .65 ? 'About half a ' + one : 'Most of a ' + one; return n + ' ' + many(one, n) + (f > .65 ? ' and most of another' : f > .4 ? ' and a half' : f > .12 ? ' and a bit' : ''); };
  const HAND = { hay: 'an armful', greens: 'a few handfuls', pellets: 'a scoop', litter: 'a few scoops' };
  S.howMuch = (k, n) => { const one = D.SUP[k].one, x = n / D.SUP[k].lasts, w = round(x); return x < .35 ? HAND[k] : x < .8 ? 'half a ' + one : max(1, w) + ' ' + many(one, max(1, w)); };
  /* how fast it goes, and who is responsible */
  S.usesDay = (g, k) => g.pens.reduce((s, p) => s + (k === 'litter' ? S.mess(g, p) : k === 'pellets' ? S.eats(g, p) * .5 : S.eats(g, p)), 0) * (k === 'greens' ? max(.02, 1 - S.garden(g)) : 1) || 1;
  S.daysLeft = (g, k) => g.sup[k] / S.usesDay(g, k);
  S.supLow = (g, k) => { const d = S.daysLeft(g, k); return d < .9 ? 2 : d < 2.2 ? 1 : 0; };
  S.oneLasts = (g, k) => { const d = D.SUP[k].lasts / S.usesDay(g, k), one = D.SUP[k].one; return d < 1.4 ? `You use about a ${one} a day.` : `A ${one} lasts about ${S.days(round(d))}.`; };
  S.eater = (g, k) => { const l = [g.ivy, ...g.rab.filter(r => !S.away(r))].map(r => ({ r, n: r === g.ivy || r.id === 'ivy' ? 1.4 : r.kits ? 2 : k === 'litter' ? (r.trait === 'messy' ? 2 : 1) : (r.trait === 'greedy' ? 1.5 : 1) * (r.ill && D.ILL[r.ill.k].eat || 1) })).sort((a, b) => b.n - a.n), t = l[0]; if (!t || t.n < 1.2) return ''; if (t.r.kits) return S.say(k === 'litter' ? '{n} has babies in there. It takes twice the litter.' : '{n} is feeding babies, and eats for two.', t.r); if (t.r === g.ivy || t.r.id === 'ivy') return k === 'litter' ? 'Ivy uses the most. She is a large rabbit.' : 'Ivy gets through the most. She would like that kept quiet.'; return S.say(k === 'litter' ? '{n} makes twice the mess of anybody else.' : '{n} eats half as much again as anybody else.', t.r); };
  S.lastInSay = (g, k) => { const e = g.lastIn && g.lastIn[k]; if (!e) return ''; const m = S.howMuch(k, e.n), d = e.day === g.day ? 'today' : e.day === g.day - 1 ? 'yesterday' : g.day - e.day < 7 ? 'on ' + S.dayName(e.day) : S.days(g.day - e.day) + ' ago'; return 'Last in: ' + m + { bought: ', delivered ', fetched: ', fetched ', lent: ', borrowed ', picked: ', from the lane ', grown: ', picked ', appeal: ', paid for by the appeal, ', gift: ` from ${low(e.who || 'a friend')}, ` }[e.why] + d + '.'; };
  const low = t => t.replace(/^(The|A) /, m => m.toLowerCase()); S.lowThe = low;
  /* how long the hay would last with this many more to feed */
  S.hayWith = (g, n) => { const u = S.usesDay(g, 'hay'); return [floor(g.sup.hay / u), floor(g.sup.hay / (u + n))]; };

  /* half a tray today, and the rest when the litter comes. It keeps feet dry for three days or so, and no longer */
  S.thinNo = g => S.daysLeft(g, 'litter') >= 3 ? 'There is plenty' : '';
  S.setThin = (g, on) => { g.thin = on ? g.day : 0; };

  /* an appeal for a month of hay. People pay the farmer, so it comes as bales, a few every week */
  if (D.ASKFIT) D.ASKFIT.hay = ['greedy big thin', '{n} and a mountain of hay. People understood.'];
  S.hayWhy = g => g.day < 6 || g.orders.some(o => o.why === 'appeal') ? null : { k: 'hay', n: 'A month of hay', c: Math.ceil(S.usesDay(g, 'hay') * 28 / D.SUP.hay.lasts) * round(S.supPrice(g, 'hay')), pic: 'bale' };
  S.hayComes = (g, t) => { const n = max(1, round(t / S.supPrice(g, 'hay'))), a = max(1, Math.ceil(n / 4)); for (let i = 0, left = n; left > 0; i++, left -= a) g.orders.push({ l: { hay: min(a, left) }, day: g.day + 2 + i * 7, why: 'appeal' }); return n; };

  /* ---------- the box at the gate ----------
     t what it is, s goes in the store, cash, box things to sell, well comfort for everybody, you a lift for you, ivy something of hers, ty the right thing to write back */
  D.LEFT = [
    { k: 'hay', w: 9, t: 'a bale of hay', pic: 'bale', s: ['hay', 14], ty: 'Thank you for the hay. Ivy has inspected it. It is hay.' },
    { k: 'greens', w: 7, t: 'a bag of parsley', pic: 'greens', s: ['greens', 7], ty: 'Thank you for the parsley. It lasted eleven seconds.' },
    { k: 'greens', w: 5, t: 'a box of dandelion leaves', pic: 'greens', se: [0, 1, 2], s: ['greens', 9], ty: 'Thank you for the dandelions. You picked every one, and they could tell.' },
    { k: 'greens', w: 3, t: 'a bunch of carrot tops', pic: 'greens', s: ['greens', 5], ty: 'Thank you for the carrot tops. The orange bit was very nice too.' },
    { k: 'litter', w: 6, t: 'a box of old newspapers', pic: 'litter', s: ['litter', 14], ty: 'Thank you for the papers. They are reading them, in a way.' },
    { k: 'litter', w: 3, t: 'a sack of paper litter', pic: 'litter', s: ['litter', 40], ty: 'Thank you for the litter. It is not a glamorous present. It is a very good one.' },
    { k: 'pellets', w: 4, t: 'a small bag of pellets', pic: 'bag', s: ['pellets', 30], ty: 'Thank you for the pellets. Everybody stood very close to the bag.' },
    { k: 'soft', w: 4, t: 'some old towels', pic: 'box', well: 3, ty: 'Thank you for the towels. They are the good kind.' },
    { k: 'soft', w: 3, t: 'a blanket', pic: 'box', well: 3, ty: 'Thank you for the blanket. Somebody is already asleep on it.' },
    { k: 'soft', w: 3, t: 'six cardboard boxes', pic: 'box', well: 3, ty: 'Thank you for the boxes. They have all been moved into.' },
    { k: 'sale', w: 16, t: 'a box of things to sell', pic: 'box', box: 2, ty: 'Thank you for the things to sell. The teapot has already found a home.' },
    { k: 'sale', w: 12, t: 'a carrier bag of books and mugs', pic: 'box', box: 2, ty: 'Thank you for the books. We only meant to read the one.' },
    { k: 'sale', w: 8, t: 'a lamp, a clock and a duck', pic: 'box', box: 3, ty: 'Thank you for the lamp, the clock and the duck. Mostly the duck.' },
    { k: 'cash', w: 4, t: '£5 in a jam jar', pic: 'tin', cash: 5, ty: 'Thank you for the £5. We are using the jar as well.' },
    { k: 'cash', w: 3, t: '£10 and a poem', pic: 'tin', cash: 10, ty: 'Thank you for the £10. The poem is on the shed door.' },
    { k: 'cash', w: 1, t: 'an envelope with no name', pic: 'tin', cash: 15, anon: 1, ty: 'Thank you, whoever you are. You know what you did.' },
    { k: 'nice', w: 2, t: 'twelve scones', pic: 'mug', you: 14, ty: 'Thank you for the scones. There were twelve. There are none.' },
    { k: 'nice', w: 2, t: 'a very large courgette', pic: 'greens', you: 6, ty: 'Thank you for the courgette. It has its own chair.' },
    { k: 'nice', w: 2, t: 'a found umbrella', pic: 'box', you: 6, ty: 'Thank you for the umbrella. We have hung it over the leaky bit.' } ];
  /* who might leave something. Neighbours, not characters: a name, and a gate they walk past */
  D.NEAR = ['Number 12', 'Mr Lund', 'Mrs Ode', 'Fern', 'Mr Bell', 'The bakery', 'A Mrs Smith', 'The café', 'The library', 'The bus driver', 'Mrs Chen', 'The post office', 'The quiz team', 'The choir'];
  /* why now. Every one of these is true when it is said */
  D.LEFTSAY = {
    saw: ['We saw {n} online.', 'We have shown everybody the photo of {n}.', '{n} made my whole bus laugh.', 'I did not plan to cry at a photo of {n}.'],
    home: ['{n} is very well. This is for whoever has that pen now.', '{n} is asleep on my foot. This is from both of us.', '{n} has the run of the house. This is to say thank you.'],
    card: ['Your card is on our fridge.', 'Nobody writes back any more. You did.', 'You wrote such a nice card.'],
    stall: ['I said on Saturday that I would.', 'It was lovely to meet you at the stall.'],
    list: ['It was on your list.', 'We read your list. Tick!', 'You asked, so here it is.'],
    cold: ['It is so cold out. I thought of them.', 'For the winter. Keep them cosy.'], hot: ['It is far too warm. I hope they have shade.'],
    big: ['For the big one. She looked at me.', 'For Ivy. She did not say thank you. I respect that.'],
    pass: ['I was only passing.', 'For the rabbits.', 'I had one once. He was called Gravy.', 'My mum says you do good work.', 'No need to say thank you.'] };
  D.WISH = { hay: ['Hay', 'bale'], greens: ['Greens', 'greens'], litter: ['Litter', 'litter'], pellets: ['Pellets', 'bag'], soft: ['Towels and boxes', 'box'], sale: ['Things to sell', 'coin'] };

  const roll = (g, n) => hash(g.seed, g.day, 700 + n);
  /* one at most in a day, never on top of another, and never as a surprise with no reason */
  S.leftRate = g => { const f = g.feed && g.feed[0]; return min(.5, .14 + g.S * .0024 + g.good * .025 + (f && f.ok && g.day - f.day < 3 ? .12 : 0)); };
  S.leftDay = g => { if (g.dona || !g.fundOpen || g.day < 6 || roll(g, 0) > S.leftRate(g)) return; const wish = (g.wish || []).length && roll(g, 1) < .6 ? g.wish : null, se = S.season(g.day), l = D.LEFT.map((x, i) => ({ x, i })).filter(({ x }) => (!x.se || x.se.includes(se)) && (!wish || wish.includes(x.k)) && !(x.box && g.box > 6)); if (!l.length) return; let n = roll(g, 2) * l.reduce((s, { x }) => s + x.w, 0), at = l[0]; for (const q of l) if ((n -= q.x.w) < 0) { at = q; break; }
    const f = g.feed && g.feed[0], home = g.gone.filter(r => g.day - r.day > 4 && r.fam !== undefined), w = [], add = (k, c, who, name) => { for (let i = 0; i < c; i++) w.push([k, who, name]); }, near = () => D.NEAR[roll(g, 3) * D.NEAR.length | 0], pals = Object.keys(g.pals || {});
    if (wish) add('list', 6); if (f && f.ok && g.day - f.day < 5 && f.n) add('saw', 5, null, f.n); if (home.length) { const r = home[roll(g, 4) * home.length | 0]; add('home', 3, D.FAMILIES[r.fam][0], r.name); } if (pals.length) add('card', 3, pals[roll(g, 5) * pals.length | 0]); if (g.lastEvent && g.day - g.lastEvent.day < 6) add('stall', 3); if (se === 3) add('cold', 2); if (S.weather(g).k === 'hot') add('hot', 3); if (g.ivy.lv > 1) add('big', 1); add('pass', 2);
    const [why, who, name] = w[roll(g, 6) * w.length | 0], say = D.LEFTSAY[why]; g.dona = { i: at.i, who: at.x.anon ? 'Somebody' : who || near(), say: at.x.anon ? 'No name. Just a rabbit, drawn quite badly.' : say[roll(g, 7) * say.length | 0].replace('{n}', name || ''), why, day: g.day }; };
  /* take it in. If the store is full, what is left over goes to the next rescue along */
  S.leftTake = g => { const q = g.dona; if (!q) return null; const x = D.LEFT[q.i], o = { ...q, x, over: 0 }; g.dona = null; g.stats.gifts = (g.stats.gifts || 0) + 1;
    if (x.s) { const r = S.stock(g, x.s[0], x.s[1], 'gift', q.who); if (r.over > x.s[1] * .3) { o.over = 1; g.good = min(6, g.good + .1); } } if (x.cash) { S.pay(g, 'One-off gifts', x.cash); g.raised += x.cash; S.count(g, 'raised', x.cash); } if (x.box) g.box = min(9, (g.box || 0) + x.box); if (x.you) you(g, x.you); if (x.well) for (const r of [g.ivy, ...g.rab]) if (!S.away(r)) well(r, x.well);
    g.good = min(6, g.good + .04); S.owed(g, q.who, x.t, x.ty); S.tick(g, 5); return o; };

  /* ---------- thank-you notes: always to somebody who gave something, about what they gave ---------- */
  D.GAVE = {
    appeal: [['£10 for the appeal', 'Thank you for the £10. It went exactly where we said it would.'], ['£5 of birthday money', 'Thank you for your birthday money. We will not forget that.'], ['£20 and a kind note', 'Thank you for the £20. The note is pinned up by the kettle.'], ['£3 and a stamp', 'Thank you for the £3. This is your stamp. It has come home.'], ['a pound a week', 'Thank you for the pound a week. It adds up. So does kindness.']],
    stall: [['£5, and would not take the change', 'Thank you for not taking the change. We did notice.'], ['two hours behind the table', 'Thank you for two hours on your feet. The table missed you when you sat down.'], ['a lift home from the stall', 'Thank you for the lift. We are sorry about the hay in your car.']] };
  S.owed = (g, who, gave, ty) => { const l = g.givers = g.givers || []; l.push({ who, gave, ty }); if (l.length > 6) l.shift(); g.owe = min(6, (g.owe || 0) + 1); };
  /* n people gave something at a stall, or to an appeal */
  S.owe = (g, n, why = 'stall') => { const l = D.GAVE[why] || D.GAVE.stall, a = floor(roll(g, 8) * l.length), b = floor(roll(g, 9) * D.NEAR.length); for (let i = 0; i < n; i++) S.owed(g, D.NEAR[(b + i) % D.NEAR.length], l[(a + i) % l.length][0], l[(a + i) % l.length][1]); };
  S.noteFor = g => { const l = g.givers = g.givers || []; if (!l.length) l.push({ who: 'The quiz team', gave: '£5 in coins', ty: 'Thank you for the coins. We counted them twice. It was lovely.' }); const q = l[0], all = [...new Set([...D.LEFT, ...D.GAVE.appeal.map(x => ({ ty: x[1] })), ...D.GAVE.stall.map(x => ({ ty: x[1] }))].map(x => x.ty))].filter(t => t !== q.ty), a = floor(roll(g, 10 + (g.thanks % 7)) * all.length), b = (a + 1 + floor(roll(g, 20 + (g.thanks % 7)) * (all.length - 1))) % all.length; return { who: q.who, gave: q.gave, a: S.shuffle(g, { a: [[q.ty, 1], [all[a], 0], [all[b], 0]] }).a }; };
  const noteDone = S.noteDone; S.noteDone = (g, ok) => { const q = (g.givers || []).shift(); if (ok && q && q.who !== 'Somebody') { const p = g.pals = g.pals || {}; p[q.who] = (p[q.who] || 0) + 1; const k = Object.keys(p); if (k.length > 8) delete p[k[0]]; } return noteDone(g, ok); };
})(typeof globalThis !== 'undefined' ? globalThis : this);
