/* The Lucky Lop: small things that nobody has to do.
   Little projects: one at a time, a bit each day, free, and never urgent. Somebody turns up with an idea, and you can help or not.
   What they leave behind is only there to be looked at */
(root => {
  const S = root.Sim || require('./sim.js'), D = root.LD, { has, you, trust } = S.k, { min, max } = Math;

  /* k, who has the idea, when it can come up, where it goes, and how many goes it takes */
  D.PROJECTS = [
    { k: 'owl', n: 'An owl box', who: 'keith', if: g => S.hasLand(g, 'meadow') && g.beats.keith, goes: ['Hold the ladder', 'Hold it still this time'],
      ask: ['I have made an owl box. It has been in my shed for four years, waiting for a tree.', 'You have a tree. I only need somebody to hold the ladder.'], mid: 'It is up. It is also upside down. Keith would like another go tomorrow.', end: ['The right way up, and nobody fell off.', 'Now we wait. Owls do not like to be rushed. Look after dark.'] },
    { k: 'wild', n: 'A wildflower patch', who: 'maureen', if: g => S.hasLand(g, 'meadow') && g.beats.maureen && S.season(g.day) !== 3, goes: ['Rake it over', 'Scatter the seed', 'Water it in'],
      ask: ['I have half a sack of wildflower seed, and a corner of your meadow looks lonely.', 'It would take three goes. Little ones.'], mid: 'Bare earth, and a lot of hope. Maureen says to come back another day.', end: ['That is it done. Poppies, daisies, cornflowers, and one I cannot remember.', 'The bees will tell each other.'] },
    { k: 'hog', n: 'A hedgehog corner', who: 'sam', if: g => S.hasLand(g, 'field') && g.beats.sam2, goes: ['Pile up the logs', 'Fill it with leaves'],
      ask: ['I read about hedgehogs until two in the morning.', 'They want logs, leaves and to be left alone. I feel the same way.'], mid: 'A neat pile of logs. Sam says it is too neat, and has messed it up.', end: ['It looks like a mess. That is how you know it is right.', 'They only come out when it is getting dark.'] },
    { k: 'glow', n: 'Lanterns for the long path', who: 'femi', if: g => S.hasLand(g, 'field') && g.beats.femi, goes: ['Hang up half of them', 'Hang up the rest'],
      ask: ['I found eleven old lanterns at the tip. They were going to be thrown away.', 'The long path is very dark. I walked into a tree on Tuesday.'], mid: 'Half a path of lanterns. The other half is still trees.', end: ['There. Now I will only walk into trees I can see.', 'Come out this evening. It looks like something from a film.'] },
    { k: 'pond', n: 'A small pond', who: 'dave', if: g => S.hasLand(g, 'field') && g.beats.dave2, goes: ['Dig a bit', 'Dig a bit more', 'Fill it up'],
      ask: ['I have got a spade, and I have got Sundays.', 'My dad had a pond. I would like to dig one. If you want one.'], mid: 'It is a hole. Dave is very happy with it.', end: ['We put a ramp in, so that nothing can get stuck.', 'He would have liked this. Thank you.'] },
    { k: 'books', n: 'The book box', who: 'pemberton', if: g => g.beats.pem3, goes: ['Hold the nails'],
      ask: ['I have built a small box for books. Anybody may take one. Anybody may leave one.', 'It is waterproof. I tested it for a week.'], mid: '', end: ['I have put in eleven books, in order.', 'They will not stay in order. I am learning to live with that.'] },
    { k: 'mural', n: 'A picture on the wall', who: 'teacher', if: g => g.ch >= 4 && (g.talks || 0) + (g.tally.lessons || 0) > 0, goes: ['Mix the paint', 'Hold the small ones up'],
      ask: ['Class 4B would like to paint you a picture. It would be a large one.', 'There is a bare bit of wall behind your runs. I promise most of the paint would go on the wall.'], mid: 'So far it is a sky, a hill, and eleven green handprints.', end: ['The big one is Ivy. The small one next to her is you.', 'They wanted you to know that it is to scale.'] } ];

  const st = g => g.proj = g.proj || { k: '', n: 0, day: 0, next: 0, done: {} };
  /* the one that is being offered, or being built. Something new only comes along a few days after the last one */
  S.project = g => { const p = st(g); if (g.opening < 9 || g.ch < 2) return null; let d = p.k && D.PROJECTS.find(x => x.k === p.k); if (d && p.n >= d.goes.length) { p.done[p.k] = g.day; p.k = ''; p.n = 0; d = null; } if (!d) { if (g.day < p.next) return null; d = D.PROJECTS.find(x => !p.done[x.k] && x.if(g)); if (!d) return null; } return { d, n: p.k ? p.n : 0, on: !!p.k, can: p.day !== g.day && g.min < 1140 && g.min > 480 }; };
  S.projDone = (g, k) => !!(g.proj && g.proj.done[k]);
  /* a bit more of it. True when that was the last bit */
  S.projGo = g => { const q = S.project(g), p = st(g); if (!q || !q.can) return 0; p.k = q.d.k; p.n++; p.day = g.day; you(g, 3); S.tick(g, 25); if (p.n < q.d.goes.length) return 0; p.done[p.k] = g.day; p.k = ''; p.n = 0; p.next = g.day + 5; g.tally.projects = (g.tally.projects || 0) + 1; trust(g, .05); g.good = min(6, g.good + .15); return 1; };
  void has; void max;
})(typeof globalThis !== 'undefined' ? globalThis : this);
