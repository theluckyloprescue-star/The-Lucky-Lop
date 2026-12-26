/* The Lucky Lop: things you make yourself, for the stall. One a day, about three quarters of an hour.
   They wait in a box until the next stall, and you set the price of each */
(root => {
  const S = root.Sim || require('./sim.js'), D = root.LD, { has, deal } = S.k, { hash } = S, { round } = Math;

  /* n how many you get, cost what goes into it, bake 1 for the kitchen side of the table */
  D.MADE = {
    cup: { t: 'Cupcakes', d: 'Six, with icing', n: 6, cost: 2, bake: 1, need: ['flour', 'eggs', 'butter', 'sugar'] },
    slice: { t: 'Flapjack', d: 'Four large slices', n: 4, cost: 2, bake: 1, need: ['oats', 'butter', 'syrup', 'sugar'] },
    whole: { t: 'Carrot cake', d: 'One, for people only', n: 1, cost: 3, bake: 1, need: ['flour', 'eggs', 'carrots', 'sugar'] },
    card: { t: 'Cards', d: 'Three, made by hand', n: 3, cost: 0 },
    pot: { t: 'Painted pots', d: 'Two, any colour', n: 2, cost: 0 },
    flags: { t: 'Bunting', d: 'One long string', n: 1, cost: 0 },
    herb: { t: 'Pots of herbs', d: 'Two, from the garden', n: 2, cost: 0 },
    toy: { t: 'Rabbit toys', d: 'Two, from the workshop', n: 2, cost: 1 } };
  D.LARDER = { flour: 'Flour', eggs: 'Eggs', butter: 'Butter', sugar: 'Sugar', oats: 'Oats', syrup: 'Syrup', carrots: 'Carrots', hay: 'Hay', paint: 'Paint', glue: 'Glue', soap: 'Soap', pellets: 'Pellets' };
  D.LARDERNO = { hay: 'That is hay. Ivy is watching you.', paint: 'It is a lovely blue. No.', glue: 'It would hold together. No.', soap: 'It would be very clean. No.', pellets: 'Those are not chocolate chips.' };
  D.MADESAY = [['It has character.', 'Somebody will love it. Somebody kind.', 'Brenda says it is very handmade.'], ['That will do nicely.', 'That will sell.', 'Keith nodded at it. That is high praise.'], ['Lovely. You nearly kept it.', 'Brenda has asked for one.', 'That is going at the front of the table.']];
  D.MOST = 8;

  S.madeNo = (g, k) => { const u = D.MADE[k]; if (u.bake && !g.beats.brenda) return 'Brenda has the recipe'; if (k === 'herb' && !has(g, 'greensbed') && !has(g, 'glass')) return 'Needs a greens bed'; if (k === 'toy' && !has(g, 'workshop')) return 'Needs the workshop'; if (u.cost && u.cost > g.cash) return 'Costs £' + u.cost; return ''; };
  S.canMake = g => !g.fundOpen ? 'Not yet' : g.makeDay === g.day ? 'That is enough for today' : (g.made || []).length >= D.MOST ? 'The box is full. Hold a stall' : '';
  /* q: 1 has character, 2 good, 3 lovely */
  S.madeIt = (g, k, q, o, by) => { const u = D.MADE[k], m = { k, q, n: u.n, day: g.day }; if (o) m.o = o; if (by) m.by = by; g.made = [...(g.made || []), m]; if (!by) g.makeDay = g.day; g.stats.made = (g.stats.made || 0) + 1; if (u.cost) S.pay(g, 'Baking and craft things', -u.cost); if (!by) S.tick(g, 45); return D.MADESAY[q - 1][g.stats.made % 3]; };
  /* the quick way, for somebody helping, or a pretend player */
  S.craft = (g, by) => { const l = Object.keys(D.MADE).filter(k => !S.madeNo(g, k)), k = l[deal(g, 'make', 97) % l.length]; S.madeIt(g, k, 2, null, by); return k; };
  /* sold in the last week: people have one already, so it goes for a little less */
  S.again = (g, k) => { const d = (g.sold || {})[k]; return d && g.day - d < 8 ? .85 : 1; };
  /* one thing fewer to write: a card you made yourself says thank you twice over */
  S.useCard = g => { const i = (g.made || []).findIndex(m => m.k === 'card'); if (i < 0) return 0; const m = g.made[i]; if (--m.n < 1) g.made.splice(i, 1); return 1; };

  S.ownCard = g => { const who = g.givers && g.givers[0]; if (!S.useCard(g)) return 0; g.good = Math.min(6, g.good + .13); g.S += .3; if (who && who.who !== 'Somebody') { const p = g.pals = g.pals || {}; p[who.who] = (p[who.who] || 0) + 1; } return 1; };

  /* at a stall: four things fit on the table, the nicest first. What nobody buys comes home, except cake, which is eaten */
  S.madeTake = (g, kind) => kind === 'night' ? [] : (g.made || []).filter(m => kind === 'cake' || !D.MADE[m.k].bake).sort((a, b) => (kind === 'cake' ? D.MADE[b.k].bake || 0 : 0) - (kind === 'cake' ? D.MADE[a.k].bake || 0 : 0) || b.q - a.q).slice(0, 4);
  S.madeSell = (g, kind) => {
    const l = S.madeTake(g, kind), o = []; let money = 0;
    l.forEach((m, i) => { const p = S.priceOf(g, m.k), ok = hash(g.seed, g.day, 400 + i) < S.willSell(g, m.k) * (m.q < 2 ? .85 : 1); let got = 0; if (ok) { got = p * m.n * (m.q > 2 ? 1.2 : 1) * S.again(g, m.k); g.made = g.made.filter(x => x !== m); } else if (D.MADE[m.k].bake) g.made = g.made.filter(x => x !== m); money += got; o.push({ k: m.k, n: m.n, p, got: round(got * 100) / 100, q: m.q, m, eaten: !ok && D.MADE[m.k].bake ? 1 : 0 }); });
    for (const x of o) if (x.got) (g.sold = g.sold || {})[x.k] = g.day; return { l: o, money: round(money * 100) / 100 };
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
