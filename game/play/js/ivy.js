/* The Lucky Lop: time with Ivy. Her moods, what she will put up with, and how many treats are too many.
   She is always in the mood for a treat. Treats never buy affection: noticing how she feels does.
   Treat advice follows theluckylop.co.uk: safe leaves are fine most days, sugary things are a small piece now and then */
(root => {
  const S = root.Sim || require('./sim.js'), D = root.LD, { out, note, well } = S.k, { hash } = S;

  /* ---------- words ---------- */
  D.TREATS = {
    dandelion: { n: 'A dandelion leaf', d: 'Fine most days' }, parsley: { n: 'Some parsley', d: 'Fine most days' }, coriander: { n: 'Some coriander', d: 'Fine most days' }, basil: { n: 'A basil leaf', d: 'Fine most days' }, mint: { n: 'A sprig of mint', d: 'Fine most days' },
    carrot: { n: 'A bit of carrot', d: 'Sugary. Now and then', sugar: 1 }, apple: { n: 'A bit of apple', d: 'Sugary. Now and then', sugar: 1 }, strawberry: { n: 'Half a strawberry', d: 'Sugary. Now and then', sugar: 1 } };
  D.IVYT = {
    yes: ['Her chin is down. That means yes.', 'She has sat down facing you. That is an invitation.', 'She nudged your hand, then looked away. It was her.', 'She is pretending to wash. She has washed that bit twice.', 'She has moved over. There is room for one person.'],
    no: { food: 'That is her back. She has not had her breakfast.', hot: 'That is her back. It is too hot for a fuss.', sleep: 'She was asleep. She would like to be again.', fresh: 'There is somebody new here. She is thinking about it.', busy: ['She is busy. She has not said with what.', 'She got up on the wrong side. It was your side.', 'She has turned her back. You will never know why.', 'She is looking at a wall. It is a good wall.'], done: 'She has had enough of you for one day.' },
    early: { stroke: 'Not yet. She only came for the leaf.', brush: 'She does not trust your hands with that yet.' },
    fast: ['Slower. She is not a carpet.', 'Too fast. She has closed one eye at you.'], purr: 'Her teeth are chattering, very softly. That is a purr.', near: 'Her ears have moved. That is nearly enough.', over: 'That was enough. She has told you with her back.',
    flop: 'She has flopped on to your foot. Do not mention it.', asleep: 'She is asleep on your feet. You cannot get up now.',
    fluff: 'It comes off in clouds. There is a whole other rabbit here.', smooth: 'A little fur, and one very smooth rabbit.', bored: 'She has stopped enjoying this. So have you.', brushed: 'All done. She is smaller. She does not agree.',
    up: 'She has stood up, to make sure you have noticed her.', took: ['Gone. She is checking your other hand.', 'That took one second. She says she never had it.', 'She ate it, and then your sleeve, a little.'], much: 'She took it. She will not want her hay now.', banned: 'The vet said no more of that this week.',
    kind: ['You left her in peace. She watched you go.', 'You got up quietly. She opened one eye.', 'You left it there. She will remember that.'], stay: 'You sat there. She did not mind.', bye: ['She has gone back to being busy.', 'She looks pleased. It will pass.', 'She was here first. You may come again.'] };
  D.IVYVET = ['She is not hungry. She is full of carrot.', 'Leaves are fine. Sugary things are a small piece, now and then. None this week, please.'];

  /* lines from before that do not fit somebody sitting in front of you */
  const AWAY = /back on you|other way|sideways|asleep|eating/;
  /* ---------- her mood today, always for a reason ---------- */
  const day = g => { if (!g.it || g.it.day !== g.day) g.it = { day: g.day, leaf: 0, sugar: 0, brush: 0, done: 0, full: 0 }; return g.it; }; S.ivyDay = day;
  const pers = g => (g.ivys = g.ivys || { sugar: [], ban: 0, brushed: 0 });
  S.ivyMood = g => {
    const p = S.pen(g, 'ivy'), h = hash(g.seed, g.day, 71), it = day(g), N = D.IVYT.no;
    if (it.done || g.ivy.sat === g.day && g.day > 2) return { k: 'no', why: 'done', t: N.done };
    if (!p.j.hay) return { k: 'no', why: 'food', t: N.food };
    if (S.weather(g).k === 'hot' && !S.cooled(g, p)) return { k: 'no', why: 'hot', t: N.hot };
    if (g.min >= 780 && g.min < 900 && hash(g.seed, g.day, 72) < .4) return { k: 'no', why: 'sleep', t: N.sleep };
    if ((g.today.newbie || g.rab.some(r => r.in === g.day)) && h < .4) return { k: 'no', why: 'fresh', t: N.fresh };
    if (h > .87) return { k: 'no', why: 'busy', t: N.busy[g.day % N.busy.length] };
    /* the first few times, a line that says how to read her. After that, whatever she is up to */
    const l = D.IVYMOMENTS.filter(m => m.lv <= g.ivy.lv && !AWAY.test(m.d)), m = l[(g.day * 7 + g.seed) % l.length];
    return (g.ivys && g.ivys.n || 0) < 4 || g.day % 3 === 0 ? { k: 'yes', why: '', t: D.IVYT.yes[(g.day + g.seed) % D.IVYT.yes.length] } : { k: 'yes', why: '', t: m.d, bye: m.w };
  };
  /* what she lets you do: a leaf, then stroking, then the brush */
  S.ivyCan = (g, what) => what === 'treat' ? 1 : what === 'stroke' ? g.ivy.lv >= 2 : g.ivy.lv >= 3;
  S.moult = g => { const s = S.season(g.day), d = S.sd(g.day); return (s === 0 || s === 2) && d >= 4 && d <= 13; };
  /* two treats to choose from: one leaf, one sugary thing, whatever is in season */
  S.treats = g => { const l = ['dandelion', 'parsley', 'coriander', 'basil', 'mint'], s = S.season(g.day), leaf = s === 3 ? ['parsley', 'coriander'][g.day % 2] : l[g.day % 5]; return [leaf, s === 1 ? 'strawberry' : s === 2 ? 'apple' : 'carrot']; };
  S.treatNo = (g, k) => D.TREATS[k].sugar && pers(g).ban > g.day ? 'Not this week. The vet said' : '';
  S.treat = (g, k) => {
    const it = day(g), pr = pers(g), sugar = D.TREATS[k].sugar;
    if (sugar) { it.sugar++; pr.sugar = [...pr.sugar.filter(d => g.day - d < 7), g.day]; } else it.leaf++;
    const over = sugar ? it.sugar > 1 || pr.sugar.length > 2 : it.leaf > 2;
    if (over) { it.full = 1; well(g.ivy, -4); if (sugar && pr.sugar.length >= 4 && !(pr.ban > g.day)) { pr.ban = g.day + 7; pr.sugar = []; if (g.ch > 1 || g.beats.vet1) out(g, 'ivyvet', {}); } }
    return { over, first: it.leaf + it.sugar === 1 };
  };
  /* the end of a visit. right: 0 to 3, how well you read her. The first visit of a day is the one that counts */
  S.ivyVisit = (g, right, short) => { const it = day(g), first = !it.done && g.ivy.sat !== g.day; it.done = 1; pers(g).n = (pers(g).n || 0) + (first ? 1 : 0); if (short && !first) return { xp: 0, again: 1 }; return S.sitDone(g, 'ivy', first ? right : 0); };
  S.ivyBrushed = g => { day(g).brush = 1; pers(g).brushed = g.day; well(g.ivy, 3); };
  /* at the end of the day: too many treats, and she leaves her hay */
  S.ivyNight = g => { if (g.it && g.it.day === g.day && g.it.full) { well(g.ivy, -4); note(g, 'Ivy left half her hay last night. Too many treats.'); } };
})(typeof globalThis !== 'undefined' ? globalThis : this);
