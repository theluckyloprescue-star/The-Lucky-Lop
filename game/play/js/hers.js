/* The Lucky Lop: Ivy's own things. Six places, and a few to choose from for each. Some are bought, some are given.
   They change how her corner looks and nothing else: no other rule reads any of this */
(root => {
  const S = root.Sim || require('./sim.js'), D = root.LD, { out } = S.k;

  D.HERPLACE = { bed: 'Bed', bowl: 'Bowl', hide: 'Hideout', toy: 'Toy', sign: 'Name sign', rug: 'Rug' };
  /* k, name, cost in pounds, what she makes of it. If it is a present: who from, when, and what is said */
  D.HERS = {
    bed: [
      { k: 'cushion', n: 'Red cushion', c: 0, say: 'She has gone back to the red one. It was never about the others.' },
      { k: 'basket', n: 'Wicker basket', c: 12, say: 'She has sat on it. She is looking at the old one. You may take the old one away.' },
      { k: 'cloud', n: 'Very soft pillow', c: 15, say: 'She sank. There was a pause. She has decided she meant to.' },
      { k: 'straw', n: 'Nest of straw', gift: 'Mr Oddy', if: g => g.beats.farmer, tell: 'Mr Oddy has left an armful of straw. "For the big one," he said.', say: 'She has moved all of it. It was in the wrong place.' },
      { k: 'quilt', n: 'Patchwork quilt', gift: 'Maureen', if: g => g.beats.maureen, tell: 'Maureen has made Ivy a quilt. It has forty squares. She counted them out loud.', say: 'She went round it twice, and sat on the best square. They were all the best square.' },
      { k: 'poster', n: 'Four-poster', lux: 1, say: 'The curtains are drawn. You may knock.' }],
    bowl: [
      { k: 'plain', n: 'Plain bowl', c: 0, say: 'A bowl. It has a bottom. She has checked.' },
      { k: 'stripe', n: 'Blue stripes', c: 5, say: 'She has not noticed the stripes. She has noticed that it was empty.' },
      { k: 'flower', n: 'Painted flowers', c: 6, say: 'She tried one of the flowers first. It was a painting.' },
      { k: 'big', n: 'The big one', c: 8, say: 'It holds twice as much. It is empty twice as fast.' },
      { k: 'china', n: 'Best china', gift: 'Brenda', if: g => g.beats.brenda && g.ivy.lv >= 2, tell: 'Brenda has given Ivy a china bowl. It has a small crack. Brenda says most of us do.', say: 'It is much too good for every day. She uses it every day.' }],
    hide: [
      { k: '', n: 'Nothing yet', c: 0, say: 'It has gone. She is sitting where it was.' },
      { k: 'box', n: 'Cardboard box', c: 2, say: 'Her name is on it, in felt pen. She feels that settles it.' },
      { k: 'tent', n: 'Striped tent', c: 12, say: 'She is in it. You may not come in. There is a flap.' },
      { k: 'house', n: 'Wooden house', c: 15, say: 'She went in at the front and came out at the back. The builder has been told.' },
      { k: 'log', n: 'Hollow log', gift: 'Keith', if: g => g.beats.keith && g.day > 16, tell: 'Keith has brought Ivy a hollow log. He checked it was hollow by looking at her through it.', say: 'She fits. It was close. Nobody said anything.' },
      { k: 'castle', n: 'Cardboard castle', gift: 'you', if: g => g.stats.made > 3, tell: 'There were some boxes left over from the stall. They are a castle now.', say: 'She has taken the castle. Nobody was defending it.' }],
    toy: [
      { k: '', n: 'Nothing yet', c: 0, say: 'You have tidied it away. She has noticed. She notices everything.' },
      { k: 'cups', n: 'Stacking cups', c: 5, say: 'You stacked them. She knocked them down. You may be doing this for some time.' },
      { k: 'ball', n: 'Willow ball', c: 5, say: 'She pushed it. It rolled away. She looked at you until you fetched it.' },
      { k: 'pins', n: 'Wooden skittles', c: 9, say: 'All three, in one go. She did not look back.' },
      { k: 'carrot', n: 'Grass carrot', c: 6, say: 'She ate the top first. She always starts at the top.' }],
    sign: [
      { k: 'tape', n: 'Felt pen on tape', c: 0, say: 'IVY, in felt pen. The Y is a bit squashed.' },
      { k: 'wood', n: 'Wooden sign', c: 6, say: 'She cannot read. She sat under it as if she could.' },
      { k: 'slate', n: 'Slate, in chalk', c: 8, say: 'It says Do Not Argue. Nobody was going to.' },
      { k: 'month', n: 'Rabbit of the month', c: 9, if: g => g.ivy.lv >= 3, no: 'When she trusts you more', say: 'Rabbit of the month. It is the same rabbit every month.' },
      { k: 'brass', n: 'Brass plate', gift: 'the helpers', if: g => g.help.length > 1 && g.ch > 1, tell: 'The helpers put their coins together. Ivy has a brass plate. It says Manager.', say: 'It says Manager. She was doing it anyway.' }],
    rug: [
      { k: '', n: 'Bare floor', c: 0, say: 'The floor again. She has opinions about the floor.' },
      { k: 'rag', n: 'Rag rug', c: 8, say: 'She dug at one corner for a minute and a half. It has been approved.' },
      { k: 'stars', n: 'Night sky', c: 10, say: 'She is lying on the stars. All of them.' },
      { k: 'meadow', n: 'Daisy rug', c: 10, say: 'She tried to eat a daisy. She will try again tomorrow.' },
      { k: 'round', n: 'Crochet circle', gift: 'a neighbour', if: g => g.S >= 60, tell: 'There was a rug at the gate, with a note: "For the grey one." It is just her size. That is quite a size.', say: 'She has sat in the exact middle, to hold it down.' }] };

  /* what she has out now, and what is hers. Missing in older games, so it is made when it is needed */
  S.hers = g => { const h = g.hers = g.hers || { on: {}, own: [] }; for (const p in D.HERS) if (h.on[p] === undefined || !D.HERS[p].some(x => x.k === h.on[p])) h.on[p] = D.HERS[p][0].k; const lux = S.has(g, 'poster') ? 1 : 0; if (lux && !h.lux) { h.lux = 1; h.on.bed = 'poster'; } else if (!lux && h.on.bed === 'poster') h.on.bed = 'cushion'; return h; };
  S.herItem = (p, k) => D.HERS[p].find(x => x.k === k);
  S.herOwn = (g, p, k) => { const u = S.herItem(p, k); if (u.lux) return !!S.has(g, 'poster'); return u.c === 0 || S.hers(g).own.includes(p + ':' + k); };
  /* '' or why not */
  S.herNo = (g, p, k) => { const u = S.herItem(p, k); if (S.herOwn(g, p, k)) return ''; if (u.lux) return 'A luxury, in Upgrades'; if (u.gift) return u.gift === 'you' ? 'Make a few things for the stall first' : 'Somebody may bring one'; if (u.if && !u.if(g)) return u.no; return u.c > g.cash ? 'Costs £' + u.c : ''; };
  S.herPut = (g, p, k) => { if (S.herNo(g, p, k)) return 0; const h = S.hers(g), u = S.herItem(p, k); let paid = 0; if (!S.herOwn(g, p, k)) { S.pay(g, 'Things for Ivy', -u.c); h.own.push(p + ':' + k); paid = u.c; } h.on[p] = k; return { say: u.say, paid }; };
  /* a present, at most one every few days, and always from somebody with a reason */
  S.herDay = g => { const h = S.hers(g); if (g.day < 6 || g.day - (h.gift || 0) < 4) return; for (const p in D.HERS) for (const u of D.HERS[p]) if (u.gift && !S.herOwn(g, p, u.k) && u.if(g)) { h.own.push(p + ':' + u.k); h.gift = g.day; h.fresh = p; out(g, 'hers', { p, i: u.k }); return; } };
  S.herCount = g => Object.keys(D.HERS).reduce((n, p) => n + D.HERS[p].filter(u => u.k && S.herOwn(g, p, u.k)).length, 0);
})(typeof globalThis !== 'undefined' ? globalThis : this);
