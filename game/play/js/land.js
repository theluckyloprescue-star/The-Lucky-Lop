/* The Lucky Lop: more land, the buildings on it, and what you can do in each.
   Every building has one set place, one price and one gentle thing to do. None of them is a daily job, and none is needed to finish the story.
   The luxuries at the end give no advantage at all. They are only lovely */
(root => {
  const S = root.Sim || require('./sim.js'), D = root.LD, { has, out, trust, you, well, deal } = S.k, { hash } = S, { min, max, round } = Math, clamp = (v, a, b) => max(a, min(b, v));

  /* ---------- the land ---------- */
  D.LAND = { meadow: { n: 'The meadow', by: 'Chapter 2' }, field: { n: 'The long field', by: 'After the long field' }, orchard: { n: 'The orchard', by: 'When the story ends' } };
  /* -1 still overgrown, 0 and 1 being cleared, 2 open */
  S.landStage = (g, id) => g.land[id] === undefined ? -1 : clamp(g.day - g.land[id], 0, 2);
  S.hasLand = (g, id) => S.landStage(g, id) === 2;
  S.landNo = (g, id) => { const n = S.landStage(g, id); return n === 2 ? '' : n < 0 ? D.LAND[id].by : 'Still being cleared'; };
  S.openLand = (g, id) => { if (g.land[id] !== undefined) return; g.land[id] = g.day; out(g, 'land', { id }); };

  /* ---------- what can be built ---------- */
  const U = D.SHOP; Object.assign(U, {
    play: { n: 'Play run', price: 150, ch: 2, max: 1, aisle: 'Places', pic: 'run', land: 'meadow', days: 3, d: 'Twice the size, with things to climb, dig and hide in.', gain: 'Take a rabbit out to play, and see what they love' },
    field: { n: 'The long field', price: 120, ch: 3, max: 1, aisle: 'Places', pic: 'gate', days: 1, d: 'Mr Oddy only grows nettles on it. He would let it go.', gain: 'Room for three more buildings' },
    workshop: { n: 'Workshop', price: 220, ch: 3, max: 1, aisle: 'Places', pic: 'tools', land: 'field', days: 3, d: 'A proper bench, and a drawer nobody can open.', gain: 'Make a toy for a rabbit, or something for the stall' },
    cottage: { n: 'New arrivals cottage', price: 260, ch: 3, max: 1, aisle: 'Places', pic: 'house', land: 'field', days: 3, d: 'A quiet first night, away from everybody.', gain: 'Newcomers settle sooner, and fewer fall ill' },
    glass: { n: 'Greenhouse', price: 200, ch: 4, max: 1, aisle: 'Places', pic: 'herb', land: 'meadow', days: 3, d: 'Warm, bright and full of parsley.', gain: 'Your own greens, even in winter' },
    tea: { n: 'Tea room', price: 350, ch: 4, max: 1, aisle: 'Places', pic: 'mug', land: 'field', days: 3, d: 'Four tables, and Brenda in charge.', gain: 'Hold an open afternoon, whenever you like' },
    poster: { n: "Ivy's four-poster bed", price: 300, ch: 3, max: 1, aisle: 'Luxuries', pic: 'crown', lux: 1, days: 2, d: 'Velvet curtains. She has been hinting.', gain: 'Only lovely. No other use at all' },
    clock: { n: 'A clock that chimes', price: 500, ch: 3, max: 1, aisle: 'Luxuries', pic: 'clock', lux: 1, homes: 30, days: 3, d: 'For the front of the shed. Somebody small comes out on the hour.', gain: 'Only lovely. Often right' },
    summer: { n: "Ivy's summerhouse", price: 800, ch: 3, max: 1, aisle: 'Luxuries', pic: 'heart4', lux: 1, heart: 5, land: 'meadow', days: 3, d: 'A veranda, a cushion, and a view of everybody working.', gain: 'Only lovely. She may let you sit in it' },
    band: { n: 'Bandstand', price: 1200, ch: 5, max: 1, aisle: 'Luxuries', pic: 'tune', lux: 1, homes: 50, land: 'orchard', days: 3, d: 'Under the apple trees, with lights.', gain: 'Only lovely. The village band will never leave' },
    winter: { n: 'Winter garden', price: 1600, ch: 5, max: 1, aisle: 'Luxuries', pic: 'flower', lux: 1, homes: 70, land: 'field', days: 3, d: 'Glass, palm trees and a warm bench.', gain: 'Only lovely. Best in the snow' },
    farm: { n: 'The old farmhouse', price: 2400, ch: 5, max: 1, aisle: 'Luxuries', pic: 'house', lux: 1, homes: 100, land: 'meadow', days: 3, d: 'It has stood dark on the hill since before you came.', gain: 'Only home' } });
  D.AISLES.push('Places', 'Luxuries');
  Object.assign(D.WHY, { play: 'A play run', workshop: 'A workshop', cottage: 'A cottage for newcomers', glass: 'A greenhouse', tea: 'A tea room' });
  if (D.ASKFIT) Object.assign(D.ASKFIT, { play: ['zoomy digger shy pair', '{n} has a lot of running to catch up on.'], workshop: ['thinker messy digger', '{n} needs something to do. Everybody saw the photo.'], cottage: ['new shy fear', '{n} knows what a first night is like.'], glass: ['greedy thin', '{n} and greens. People understood at once.'], tea: ['chatty cuddly', '{n} would make a good host.'] });

  /* a sign stands where something could go. Two at the most, and what you are saving for comes first */
  D.SITES = ['hut', 'play', 'field', 'shop', 'workshop', 'cottage', 'spec', 'glass', 'tea', 'garden', 'summer', 'winter', 'band', 'farm'];
  S.SPEC = ['care', 'barn', 'class'];
  const could = (g, k) => !S.canBuy({ ...g, cash: 1e7, build: g.build.filter(b => b.k === k), q: g.q.filter(e => e.k !== 'built' || e.b === k) }, k);
  S.couldBuild = could;
  S.specLeft = g => S.SPEC.filter(k => could(g, k));
  S.signs = g => { const l = D.SITES.filter(k => k === 'spec' ? S.specLeft(g).length : could(g, k)), s = g.save && (S.SPEC.includes(g.save) ? 'spec' : g.save); l.sort((a, b) => (b === s) - (a === s)); return l.slice(0, 2); };
  /* where each special building stands: the first one in the yard, the others in the meadow */
  S.specAt = (g, k) => { const l = (g.specs = g.specs || S.SPEC.filter(x => has(g, x))); return l.indexOf(k); };
  const inst = S.install; S.install = (g, k) => { const was = has(g, k); if (S.SPEC.includes(k) && !was) { S.specAt(g, k); g.specs.push(k); } inst(g, k); if (k === 'field') S.openLand(g, 'field'); if (U[k].days > 1 && k !== 'field') { g.ribbon = g.ribbon || {}; g.ribbon[k] = g.day; } };
  /* how far along: 0 agreed, 1 pegs and string, 2 a frame */
  S.building = g => g.build.filter(b => U[b.k].days > 1).map(b => ({ k: b.k, at: clamp(g.day - (b.at ?? g.day), 0, 2), day: b.day }));
  const nx = S.next; S.next = g => { nx(g); if (g.ch >= 2) S.openLand(g, 'meadow'); };
  S.landDay = g => { if (g.won && g.land.orchard === undefined) S.openLand(g, 'orchard'); };

  /* ---------- the play run. Two halves, so that nobody has to share with a stranger ---------- */
  D.SPOTS = { dig: ['the dig box', 'digging'], look: ['the lookout', 'keeping a lookout'], tube: ['the tunnel', 'hiding in the tunnel'], sun: ['the sunny patch', 'lying in the sun'] };
  const SPOT = { bossy: 'look', digger: 'dig', shy: 'tube', clumsy: 'sun', greedy: 'dig', cuddly: 'sun', zoomy: 'tube', thinker: 'look', messy: 'dig', chatty: 'look' }, SK = Object.keys(D.SPOTS);
  S.spotOf = r => r.spot = r.spot || (hash(r.day, r.id.length + r.id.charCodeAt(r.id.length - 1), 3) < .62 ? SPOT[r.trait] : SK[hash(r.day, r.id.charCodeAt(r.id.length - 1), 4) * 4 | 0]);
  D.PLAYSAY = {
    dig: ['{n} has dug down to the bottom, and is checking for a second bottom.', '{n} is moving the soil from one end to the other.', 'You can see the back half of {n}.'],
    look: ['{n} is on the lookout. Nobody asked {h}.', '{n} surveys the meadow like a tiny landlord.', '{n} has seen a cow. {S} is staying calm.'],
    tube: ['{n} went in one end. Nobody has come out of the other.', 'A nose. Then no nose. Then a nose.', '{n} does three laps, and every lap goes through the tunnel.'],
    sun: ['{n} falls over sideways, very slowly, on purpose.', '{n} has found the warm bit, and is using all of it.', '{n} is asleep with one ear still working.'] };
  D.PLAYKNOW = { dig: '{n} would dig all day. A dig box is the way to {p} heart.', look: '{n} likes to be up high, where {s} can see everything.', tube: '{n} feels brave when there is a tunnel to hide in.', sun: '{n} just wants a sunny spot, and somebody to share it with.' };
  S.playNo = (g, r, any) => { if (!has(g, 'play')) return 'Not built yet'; const w = S.weather(g).k, m = S.partner(g, r), l = [r, m].filter(Boolean); if (w === 'rain') return 'Too wet today'; if (w === 'hot') return 'Too hot today'; if (w === 'snow' || w === 'frost') return 'Too cold today'; if (l.some(x => x.away || S.away(x))) return 'Not here'; if (l.some(x => x.kits)) return 'Looking after babies'; if (l.some(x => x.ill)) return 'Poorly. Not today'; if (l.some(x => x.rest > 0)) return 'Resting after the vet'; if (l.some(x => !x.jabs)) return 'Needs the vet first'; if (l.some(x => x.sign && x.sign.seen)) return 'Needs treatment first'; if (l.some(x => x.cot === g.day)) return 'Only just arrived'; if (!any && r.played === g.day) return 'Has been out today'; if (g.min >= 1080) return 'Too late today'; return ''; };
  S.playAt = g => g.play && g.play.day === g.day ? g.play : g.play = { day: g.day, L: [], R: [] };
  S.isOut = (g, r) => !!g.play && g.play.day === g.day && !r.away && !(r.rest > 0) && !S.away(r) && (g.play.L.includes(r.id) || g.play.R.includes(r.id));
  S.playSide = g => { const p = S.playAt(g); return !p.L.length ? 'L' : !p.R.length ? 'R' : ''; };
  S.playGo = (g, id) => { const r = S.rabbit(g, id), side = S.playSide(g); if (!r || !side || S.playNo(g, r)) return ''; const l = [r, S.partner(g, r)].filter(Boolean); S.playAt(g)[side] = l.map(x => x.id); for (const x of l) { x.played = g.day; x.plays = (x.plays || 0) + 1; S.spotOf(x); } g.tally.plays = (g.tally.plays || 0) + 1; S.tick(g, 12); return side; };
  S.playHome = (g, side) => { const p = S.playAt(g), l = p[side]; p[side] = []; if (l.length) S.tick(g, 8); return l; };
  /* sit and watch. The second time somebody goes out, or the first if you are lucky, you see what they love best */
  S.playWatch = (g, side) => { const p = S.playAt(g), l = p[side].map(id => S.rabbit(g, id)).filter(Boolean); if (!l.length) return null; if (p['w' + side]) return { l, again: 1 }; p['w' + side] = 1; let found = null; for (const r of l) { r.hearts = min(5, r.hearts + (r.hearts < 3 ? .14 : .08)); well(r, 6); if (!r.know.spot && !found && (r.plays > 1 || hash(g.seed, g.day, 330) < .5)) { r.know.spot = 1; found = r; r.hearts = min(5, r.hearts + .15); S.count(g, 'learned'); } } you(g, 5); S.tick(g, 15); return { l, found }; };

  /* ---------- the workshop: one thing a day, shared with the work table ---------- */
  D.TOYS = { ball: { n: 'A willow ball', d: 'To push, and then to eat', say: '{n} pushed it, chased it, and ate a corner. It is a ball. It had no corners.' }, tube: { n: 'A stuffed tube', d: 'Cardboard, packed with hay', say: '{n} threw it, then pulled out every bit of hay to see how it worked.' }, mat: { n: 'A grass mat', d: 'To dig at, and lie on', say: '{n} dug at it for ten minutes, turned round, and fell asleep on it.' } };
  D.TOYFACT = 'Plain willow, cardboard and grass. No glue, no paint and nothing that comes off in their teeth.';
  S.toyNo = g => !has(g, 'workshop') ? 'Needs the workshop' : g.makeDay === g.day ? 'That is enough for today' : g.cash < 1 ? 'Costs £1' : '';
  S.toyFor = (g, id, k) => { const r = S.rabbit(g, id), first = !r.toy; r.toy = k; g.makeDay = g.day; g.tally.toys = (g.tally.toys || 0) + 1; r.hearts = min(5, r.hearts + (first ? .3 : .1)); well(r, 6); S.pay(g, 'Baking and craft things', -1); S.tick(g, 45); return S.say(D.TOYS[k].say, r); };

  /* ---------- the cottage: a newcomer's first night ---------- */
  D.BLANKETS = { stars: 'The one with stars', patch: 'The patchwork one', soft: 'The very soft one' };
  S.cotNew = g => has(g, 'cottage') ? g.rab.filter(r => r.cot === g.day && !S.away(r)) : [];
  const arr = S.arrive; S.arrive = (g, list, pen) => { const p = arr(g, list, pen); if (p && has(g, 'cottage')) { for (const r of list) r.cot = g.day; for (const j of S.allJobs(g, p)) p.j[j] = g.min; } return p; };
  S.cotSit = (g, id, k) => { const r = S.rabbit(g, id), l = [r, S.partner(g, r)].filter(Boolean), first = !r.know.t; for (const x of l) { x.blanket = k; x.know.t = 1; x.hearts = min(5, x.hearts + .35); well(x, 6); } you(g, 3); S.tick(g, 25); return { first, l }; };
  /* the ones nobody sat with still had a quiet night */
  S.cotNight = g => { for (const r of S.cotNew(g)) if (!r.blanket) { r.hearts = min(5, r.hearts + .1); well(r, 3); } };

  /* ---------- the greenhouse: choose what to sow, and pick it a few days later ---------- */
  D.SOW = [4, 1, 3, 2, 0].map(i => D.LOVES[i]).concat('thyme'); S.GROW = 5;
  S.sow = (g, k) => { g.sown = { k, day: g.day }; S.tick(g, 10); };
  S.sownIn = g => g.sown ? max(0, S.GROW - (g.day - g.sown.day)) : -1;
  S.pickHerb = g => { const k = g.sown.k, l = g.rab.filter(r => !S.away(r) && !r.ill && D.LOVES[r.love] === k), pots = (g.made || []).length < D.MOST; g.sown = null; g.herbs = (g.herbs || 0) + 1; S.stock(g, 'greens', 6, 'grown'); if (pots) g.made = [...(g.made || []), { k: 'herb', q: 2, n: 2, day: g.day }]; for (const r of l) { r.know.love = 1; r.hearts = min(5, r.hearts + .15); well(r, 3); } S.tick(g, 10); return { k, l, pots }; };

  /* ---------- the tea room: an open afternoon, when you fancy one ---------- */
  D.TEASAY = ['We only came for the cake. We have been here two hours.', 'Is that Ivy? She is bigger than on the internet.', 'My nan would love it here. She is 91. She would want a job.', 'I came last year. There was nothing here but nettles.', 'You did all this for rabbits? Good.', 'I asked for a small slice. Brenda does not know the word.', 'It is so quiet here. Apart from Keith.', 'We drove past the sign for years. We should have stopped.'];
  D.TEABUILT = { play: 'We watched them in the play run. One of them fell asleep mid-jump.', workshop: 'Did somebody here make those toys? They are better than the shop ones.', cottage: 'A cottage, just for their first night. I have stayed in worse hotels.', glass: 'Your greenhouse smells wonderful. Is that all for them?', garden: 'Whose garden is that? The large one. Of course it is.', barn: 'We saw two of them meet in the barn. Nobody breathed.', class: 'My class came here in spring. They still talk about it.', care: 'The little room for the poorly ones. That got me.', hut: 'Your helpers seem happy. Is there a list?', band: 'A bandstand! Does it do weddings?', winter: 'Palm trees. In Sheffield.', farm: 'I remember that house when it was dark. Look at it now.', clock: 'Your clock is four minutes fast, and I would not change it.', summer: 'Is it true that she has a summerhouse?' };
  D.TEANEWS = ['{n} is asleep on the good chair. We sit on the floor now.', '{n} says hello. {S} said it by throwing a bowl.', 'We brought a photo of {n}. We brought eleven.', '{n} runs to the door when we come home. We cry every time.', '{n} has a favourite radio station. It is not ours.', 'We still talk about the day we came for {n}.'];
  S.teaNo = g => !has(g, 'tea') ? 'Not built yet' : g.teaDay && g.day - g.teaDay < 6 ? 'Once a week is plenty' : g.min < 720 ? 'From 12:00' : g.min > 930 ? 'Too late today' : S.left(g) ? 'Finish the morning round first' : g.cash < 4 ? 'Costs £4' : '';
  S.teaOpen = g => { const w = S.weather(g).k, n = max(3, round((5 + min(80, S.fans(g)) * .05) * (w === 'rain' ? .7 : w === 'sun' ? 1.1 : 1) * S.steepNow(g))), p = S.priceOf(g, 'tea'), sold = max(1, round(n * S.willSell(g, 'tea'))), money = sold * p + round(n * .4) * 1, guests = []; S.pay(g, 'Tea room, milk and biscuits', -4); S.pay(g, 'Tea room', money); g.raised += money; g.teaDay = g.day; g.tally.teas = (g.tally.teas || 0) + 1; g.S += 1.5; g.good = min(6, g.good + .2); trust(g, .03); g.county += .4;
    const homes = g.gone.filter(x => g.day - x.day > 5), built = Object.keys(D.TEABUILT).filter(k => has(g, k)); if (homes.length) { const h = homes[hash(g.seed, g.day, 340) * homes.length | 0]; guests.push({ fam: h.fam, id: h.id, t: S.say(D.TEANEWS[deal(g, 'teanews', D.TEANEWS.length)], h), app: h.app }); }
    if (built.length) { const k = built[deal(g, 'teabuilt' + built.length, built.length)]; guests.push({ face: hash(g.seed, g.day, 341) * 9 | 0, t: D.TEABUILT[k] }); } while (guests.length < 3) guests.push({ face: hash(g.seed, g.day, 342 + guests.length) * 9 | 0, t: D.TEASAY[deal(g, 'teasay', D.TEASAY.length)] }); you(g, 4); S.tick(g, 90); return { n, sold, money, guests, high: S.priceMood('tea', p) > 2 }; };

  /* ---------- step inside the special buildings ---------- */
  D.LESSONS = [['Why two is better than one', 'They drew you 26 pairs of rabbits. One pair is a rabbit and a dinosaur. They are happy.'], ['What a rabbit eats', '"HAY," they shouted, for eleven minutes. Their teacher has asked you never to come back, in a nice way.'], ['How to sit with a shy one', 'Twenty-six children sat on a floor and did not move. Nobody at the school believes it.'], ['How big a home should be', 'They measured it out in the playground. It is bigger than the staff room. They have written to somebody.'], ['When to ring the vet', 'One of them went home and checked the hamster, the cat and her dad.']];
  S.schoolNo = g => !has(g, 'class') ? 'Not built yet' : g.schoolDay && g.day - g.schoolDay < 6 ? 'Once a week is plenty' : [0, 6].includes(S.wd(g.day)) ? 'No school today' : g.min > 720 ? 'Mornings only' : S.season(g.day) === 1 && S.wd(g.day) % 2 ? 'Not today' : '';
  S.school = (g, i) => { g.schoolDay = g.day; g.taught = [...(g.taught || []), i].slice(-4); g.tally.lessons = (g.tally.lessons || 0) + 1; g.S += 1; g.county += .6; trust(g, .03); you(g, -2); S.tick(g, 45); return D.LESSONS[i][1]; };
  S.lessons = g => D.LESSONS.map((l, i) => i).filter(i => !(g.taught || []).includes(i)).slice(0, 3);
  /* company for somebody poorly. It is quiet in there */
  S.careFor = g => has(g, 'care') ? g.rab.filter(r => r.ill && r.ill.vet && !S.away(r) && r.kept !== g.day) : [];
  S.careSit = (g, id) => { const r = S.rabbit(g, id); r.kept = g.day; r.hearts = min(5, r.hearts + .15); well(r, 5); you(g, 2); S.tick(g, 20); return r; };

  /* ---------- colours. Each building comes finished. Paint is only for fun, and it costs what paint costs ---------- */
  D.LOOKS = { play: ['oak', 'white', 'green'], workshop: ['green', 'red', 'blue'], cottage: ['green', 'rose', 'blue'], glass: ['white', 'black', 'green'], tea: ['plum', 'mint', 'sun'] };
  D.LOOKN = { oak: 'Oak', white: 'White', green: 'Green', red: 'Red', blue: 'Blue', rose: 'Rose', black: 'Black', plum: 'Plum', mint: 'Mint', sun: 'Sunny' };
  S.lookOf = (g, k) => (g.looks || {})[k] || (D.LOOKS[k] || [''])[0]; S.LOOKCOST = 10;
  S.setLook = (g, k, v) => { if (S.lookOf(g, k) === v) return 1; if (g.cash < S.LOOKCOST) return 0; S.pay(g, 'Paint and trimmings', -S.LOOKCOST); g.looks = { ...(g.looks || {}), [k]: v }; return 1; };

  /* ---------- seeing how far you have come ---------- */
  /* an apple tree for every ten good homes, and a painted pebble for every rabbit */
  S.trees = g => min(9, Math.floor(g.homes / 10));
  /* one picture of the yard from the first day of each season, kept very small: it is drawn again when somebody looks */
  S.keepView = g => { const v = g.views = g.views || [], n = Math.floor((g.day - 1) / 14); if (v.some(x => x.n === n)) return; v.push({ n, day: g.day, own: { ...g.own }, land: Object.fromEntries(Object.keys(D.LAND).map(k => [k, S.hasLand(g, k) ? 1 : 0])), style: { ...g.style }, looks: { ...(g.looks || {}) }, specs: [...(g.specs || [])], homes: g.homes, ch: g.ch, proj: { ...((g.proj && g.proj.done) || {}) } }); if (v.length > 16) v.splice(1, 1); };
  /* somebody goes home while they are out playing: the other half carries on */
  const bye = S.goodbye; S.goodbye = (g, a) => { /* a name on the small plate of the run they lived in */ for (const id of a.r) { const b = S.rabbit(g, id), p = b && S.pen(g, b.pen); if (p) p.was = [...(p.was || []).filter(n => n !== b.name), b.name].slice(-12); } const r = bye(g, a); if (g.play) for (const s of ['L', 'R']) g.play[s] = (g.play[s] || []).filter(id => S.rabbit(g, id)); return r; };
})(typeof globalThis !== 'undefined' ? globalThis : this);
