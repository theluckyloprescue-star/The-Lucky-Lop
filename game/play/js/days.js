/* The Lucky Lop: one special day a week, the tools, and Brenda in the yard of an afternoon.
   A special day always has a reason and is always a choice. It waits three days, then quietly passes. Nothing is lost by leaving it.
   A tool never takes a press away. It reaches further, or lets you do something you could not do before */
(root => {
  const S = root.Sim || require('./sim.js'), D = root.LD, { has, you, well } = S.k, { max, min } = Math;
  const dice = (g, n) => S.hash(g.seed, g.day, 700 + n), se = g => S.season(g.day), sd = g => S.sd(g.day), wet = (g, d = g.day) => ['rain', 'snow'].includes(S.weather(g, d).k);
  const fit = r => !S.away(r) && !r.kits && !r.ill && !(r.rest > 0);

  /* ---------- the special days ---------- */
  /* line: on the list in the corner. t: when in the day. dry: only out of the rain. gap: days before it can come round again. mins: what it takes */
  D.DAYS = {
    walk: { n: 'Dandelion walk', news: 'Brenda is off to pick dandelions. She will be by the gate from half past nine.', line: 'Dandelions with Brenda', pic: 'basket', t: [570, 1000], dry: 1, gap: 12, w: 2, mins: 45, if: g => g.beats.brenda && se(g) < 2,
      say: ['The lane is yellow with dandelions.', 'I have a spare basket. I have not said whose it is.'], go: 'Come on, then', end: ['Back by the gate, and nobody trod in anything.'] },
    brush: { n: 'Brushing day', news: 'Everybody is moulting. The brush is out on the grass, if you have half an hour.', line: 'Brushing day', pic: 'brush', t: [540, 1040], gap: 16, w: 3, mins: 40, if: g => S.moult(g) && S.brushList(g).length > 1,
      say: ['Everybody is growing a new coat.', 'The old one is on your sleeve.'], go: 'Fetch the brush' },
    photo: { n: 'A photo of everybody', news: 'Everybody is here at once. It would make a good photo.', line: 'A photo of everybody', pic: 'photo', t: [540, 1010], dry: 1, gap: 18, w: 1.4, mins: 30, if: g => S.photoList(g).length >= 4,
      say: ['Everybody is here. That will not last, and it should not.', 'Shall we get one of all of them, while we can?'], go: 'Line them up' },
    leaves: { n: 'Leaves', news: 'The leaves have come down. All of them, by the look of it.', line: 'Sweep up the leaves', pic: 'leaf', t: [500, 1040], dry: 1, gap: 9, w: 2.4, mins: 5, if: g => se(g) === 2 && sd(g) > 3 },
    lights: { n: 'Lights', news: 'It is getting dark early. There is a box of lights by the shed door.', line: 'Put the lights up', pic: 'star', t: [540, 1080], gap: 40, w: 9, mins: 30, if: g => se(g) === 3 && sd(g) < 9 && !S.lights(g),
      say: ['It is dark by four now.', 'There is a box of lights at the back of the shed. Some of them work.'], go: 'Get the box out' } };
  S.sp = g => g.sp = g.sp || { now: null, last: {}, next: 9, done: 0 };
  /* offered once a week, on a quiet morning. Not on the day of an event, and not while somebody is poorly */
  S.spDay = g => {
    const s = S.sp(g); if (s.now && g.day > s.now.until) s.now = null;
    if (s.now || g.over || g.opening < 9 || g.day < s.next || S.hardDay(g) || g.plan && g.plan.day === g.day || g.morn && g.morn.day === g.day) return;
    const l = Object.keys(D.DAYS).filter(k => { const u = D.DAYS[k]; return (s.last[k] === undefined || g.day - s.last[k] >= u.gap) && !(u.dry && wet(g) && wet(g, g.day + 1)) && u.if(g); }); if (!l.length) return;
    const W = l.map(k => D.DAYS[k].w / (1 + (s.last[k] === undefined ? 0 : .6))), sum = W.reduce((a, b) => a + b, 0); let t = dice(g, 1) * sum, i = 0; while (i < l.length - 1 && (t -= W[i]) >= 0) i++;
    s.now = { k: l[i], day: g.day, until: g.day + 2 }; s.next = g.day + 7; if (l[i] === 'leaves') s.now.left = [0, 1, 2, 3, 4, 5]; g.out.push({ k: 'spday', d: l[i] }); };
  /* the one that can be done this minute, or null */
  S.spOn = g => { const s = g.sp && g.sp.now; if (!s || g.over || S.canGo(g) || g.plan && g.plan.day === g.day && g.min > 540 && g.min < 900) return null; const u = D.DAYS[s.k]; return g.min >= u.t[0] && g.min < u.t[1] && !(u.dry && wet(g)) && !(s.k === 'brush' && !S.brushList(g).length) && !(s.k === 'photo' && S.photoList(g).length < 3) ? s : null; };
  const done = (g, k) => { const s = S.sp(g); s.last[k] = g.day; s.done++; s.now = null; you(g, 6); S.tick(g, D.DAYS[k].mins); };
  /* a basket of dandelions is a basket nobody had to buy */
  S.walkDone = (g, n) => { done(g, 'walk'); const q = min(8, n); if (q) S.stock(g, 'greens', q, 'picked'); for (const r of [g.ivy, ...g.rab]) if (q && !S.away(r) && !r.ill) well(r, 1); return q; };
  S.photoList = g => g.rab.filter(r => fit(r) && r.pen !== 'Q' && r.pen !== 'X');
  /* l: who is where, and who was looking. Kept in the scrapbook, and the newest one goes up on the wall */
  S.photoDone = (g, l) => { done(g, 'photo'); const n = l.filter(x => x.look).length; (g.group = g.group || []).push({ day: g.day, l, n }); if (g.group.length > 8) g.group.shift(); g.S += .3 + n * .12; return n; };
  S.sweep = (g, i) => { const s = g.sp.now; s.left = s.left.filter(x => x !== i); S.tick(g, 5); if (s.left.length) return 0; done(g, 'leaves'); g.muckpile = (g.muckpile || 0) + 2; g.leafpile = g.day; return 1; };
  S.lightsDone = (g, c) => { done(g, 'lights'); g.lights = { c, day: g.day }; };
  S.lights = g => g.lights && se(g) === 3 && g.day - g.lights.day < 14 ? g.lights.c : null;

  /* ---------- brushing somebody who is not Ivy ---------- */
  D.BRUSH = { bossy: ['{n} has moved the brush to where {s} wants it.', '{n} is holding still. It was {p} idea.'], digger: ['{n} is digging, very slowly, with one foot.', '{n} has gone soft at the edges.'], shy: ['{n} has not moved. {S} has not run, either.', '{n} let out a breath. You both did.'], clumsy: ['{n} fell over sideways, and stayed there.', '{n} has leaned on you, by accident, on purpose.'], greedy: ['{n} has tried the brush. It is not food.', '{n} is chewing, about nothing.'], cuddly: ['{n} has put {p} head flat on the floor. More.', '{n} is making a sound like very quiet knitting.'], zoomy: ['{n} is still for once. Quick, the other side.', '{n} did a lap and came back for the rest.'], thinker: ['{n} is watching where the fluff goes.', '{n} has worked out what the brush is for.'], messy: ['There is a leaf in there. And another.', '{n} is a different colour under all this.'], chatty: ['{n} has told you all about it.', '{n} is honking softly. It is a good review.'] };
  S.brushNo = (g, r) => S.away(r) || r.kits ? 'Not now' : r.ill ? 'Poorly' : r.rest > 0 ? 'Resting' : r.hearts < 1 ? 'Does not know you well enough yet' : r.brushed && g.day - r.brushed < 3 ? 'Brushed ' + (r.brushed === g.day ? 'today' : 'lately') : '';
  S.brushList = g => g.rab.filter(r => !S.brushNo(g, r) && fit(r)).sort((a, b) => b.coat.fur - a.coat.fur).slice(0, 4);
  /* a knot shows itself when the brush stops */
  S.brushed = (g, r, day) => { r.brushed = g.day; r.hearts = min(5, r.hearts + .12); well(r, 3); if (!day) S.tick(g, 12); const m = r.sign && r.sign.k === 'mat' && !r.sign.seen; if (m) { r.sign.seen = g.day; g.stats.spotted++; } return m ? 1 : 0; };
  S.brushDay = g => { done(g, 'brush'); if (!S.tool(g, 'brush')) S.toolGive(g, 'brush', 1); };

  /* ---------- the tools: each one from somebody, for a reason ---------- */
  D.TOOLS = {
    barrow: { n: 'The barrow', who: 'keith', if: g => g.beats.keith && g.day - g.beats.keith > 1, say: ['I have mended your barrow. It only ever went left.', 'Take it round with you. It holds more than you do.'], does: 'Take it on the round. The muck goes in as you tidy, and out on the heap at the end. Ivy would like a ride.' },
    broom: { n: 'The good broom', who: 'brenda', if: g => has(g, 'fitout') && g.beats.brenda, say: ['Look what was behind the shelves.', 'That is a proper broom. They do not make them.'], does: 'It reaches further, so you can tidy a run from the path. Leaves are no trouble at all.' },
    can: { n: 'The long-spouted can', who: 'keith', if: g => g.bedDay && g.day - g.bedDay > 1 && g.beats.keith, say: ['You cannot grow things with a jug.', 'Long spout. You will not have to bend. I have thought about this.'], does: 'It reaches further, so you can fill a water bowl from the path.' },
    brush: { n: 'The soft brush', who: 'the groomer', if: g => (g.combed || 0) > 0 && g.day > g.combed, say: ['A knot like that starts small.', 'Little and often. Have this one, I have a drawer of them.'], does: 'Brush anybody who trusts you, from the page about their run. It keeps knots away.' },
    lantern: { n: "Brenda's lantern", who: 'brenda', if: g => g.beats.brenda && (se(g) === 2 && sd(g) > 7 || se(g) === 3), say: ['You will be doing the last round in the dark.', 'This was my father\'s. It has never once gone out.'], does: 'It lights itself at dusk and goes round with you.' },
    bag: { n: "The vet's old bag", who: 'vet', if: g => S.vetLv(g) > 1, say: ['I have a new one. This one has had a good life.', 'You notice things. You may as well have a proper light to do it by.'], does: 'A little light and a magnifying glass. When you check somebody over, they put up with it for longer.' } };
  S.tool = (g, k) => !!(g.tools && g.tools[k]);
  S.toolGive = (g, k, quiet) => { (g.tools = g.tools || {})[k] = g.day; g.toolLast = g.day; if (g.toolAt === k) g.toolAt = null; if (!quiet) you(g, 3); };
  /* one at a time, a few days apart, waiting by the shed door until you pick it up */
  S.toolDay = g => { if (g.toolAt || g.over || g.opening < 9 || g.day - (g.toolLast || 0) < 4 && g.toolLast) return; const k = Object.keys(D.TOOLS).find(k => !S.tool(g, k) && D.TOOLS[k].if(g)); if (k) g.toolAt = k; };
  /* what the barrow brings back goes on the heap */
  S.tip = (g, n) => { g.muckpile = (g.muckpile || 0) + n / 4; return n; };
  D.RIDE = ['Ivy has got in. Ivy would like to be taken round.', 'Ivy is inspecting. Go slowly past the good ones.', 'She has waved at nobody. She has looked at everybody.', 'Ivy has decided this is how it should always have been.', 'Faster, but not over the stones.'];

  /* ---------- Brenda, some afternoons ---------- */
  D.BRENDA = [
    { t: ['I only came for the walk.', 'I have come for the walk four days running.'] },
    { t: ['Do you know what I like about a rabbit? No small talk.'] },
    { t: ['She looked at me as if I owed her money.', 'I went home and checked. I do not.'] },
    { t: ['Hay first. Everything else is decoration.', 'My sister had it on a tea towel.'] },
    { t: ['If one of them stops eating, you ring the vet. You do not put the kettle on first.', 'I say this as somebody who puts the kettle on first.'] },
    { t: ['Leave the buttercups on the lane where they are. They are poisonous.', 'A dandelion has one flower to a stalk. If you cannot tell, leave it.'], if: g => se(g) < 2 },
    { t: ['Shade before eleven, I always say.', 'They will not ask you for it.'], if: g => se(g) === 1 },
    { t: ['They grow a whole new coat, you know.', 'I have had this one since 1994.'], if: g => se(g) === 2 },
    { t: ['Keep them dry and out of the wind, and they will manage the cold better than you do.'], if: g => se(g) === 3 },
    { t: ['I saw {gone} go past in the car. Looking out of the window, like the mayor.'], if: g => S.goneLately(g) },
    { t: ['I read the rota on my way in. I wrote the rota.', 'It still holds up.'], if: g => g.beats.rota },
    { t: ['Keith has left a marrow on my step. There was no note.', 'There did not need to be a note.'], if: g => g.beats.keith && se(g) > 0 },
    { t: ['Is that the jar? I have put a button in it.', 'It is a good button.'], if: g => g.save },
    { t: ['You look tired. Sit down for ten minutes.', 'The muck will wait. It is famous for it.'], if: g => g.you < 45 },
    { t: ['I remember when this was one shed, and you.', 'Look at it now. Go on, look at it.'], if: g => g.ch > 2 },
    { t: ['Set a price you can say out loud without looking at your shoes.', 'That is all I know about business.'], if: g => g.day > 6 },
    { t: ['Two of them washing each other\'s ears. You do not get that on the television.'], if: g => g.rab.some(r => r.pair && !S.away(r)) } ];
  S.goneLately = g => { const r = g.gone[g.gone.length - 1]; return r && g.day - r.day < 5 ? r : null; };
  /* about one dry afternoon in three. Not when she is on the rota anyway */
  S.brendaIn = g => { const s = S.spOn(g); if (s && s.k === 'walk') return 1; if (!g.beats.brenda || g.opening < 9 || g.day - g.beats.brenda < 2 || wet(g) || g.min < 840 || g.min >= 975 || g.plan && g.plan.day === g.day) return 0; const h = S.helper(g, 'brenda'); if (h && h.duty !== 'off') return 0; return dice(g, 9) < .36 ? 2 : 0; };
  S.brendaSay = g => { const l = D.BRENDA.map((b, i) => i).filter(i => !D.BRENDA[i].if || D.BRENDA[i].if(g)), seen = g.bsaid = g.bsaid || {}, i = l.sort((a, b) => (seen[a] || 0) - (seen[b] || 0) || S.hash(g.seed, g.day, a) - S.hash(g.seed, g.day, b))[0]; seen[i] = g.day; const r = S.goneLately(g); return D.BRENDA[i].t.map(t => t.replace('{gone}', r ? r.name : '')); };
})(typeof globalThis !== 'undefined' ? globalThis : this);
if (typeof module !== 'undefined') module.exports = globalThis.Sim;
