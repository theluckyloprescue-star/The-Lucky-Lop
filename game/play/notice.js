/* The Lucky Lop: noticing. When a run is done, you see one small thing about who lives in it. Usually it is nothing.
   When it is something, this is how you find out. And a few more things in the yard that are worth stopping for */
(LL => {
  const W = LL.World, UI = LL.UI, M = LL.Main, P = LL.Panels, D = globalThis.LD, S = globalThis.Sim, { max, min, round } = Math, G = () => M.g;
  D.WATCH2 = {
    bossy: [['{n} has moved the bowl. It was in the wrong place.', 'stand'], ['{n} is sitting in the doorway, so that nobody else can.', 'loaf'], ['{n} has seen you, and is not impressed so far.', 'front']],
    digger: [['Most of the litter is now outside the tray. {n} is very busy.', 'munch'], ['{n} has started a hole. It is a long-term project.', 'munch'], ['There is a small heap of earth next to {n}. {S} is saying nothing.', 'front']],
    shy: [['{n} is behind the box. One ear is not.', 'back'], ['{n} came out while you did the water. Then you looked.', 'front'], ['{n} is watching you from the hay. {S} has not moved away.', 'loaf']],
    clumsy: [['{n} fell off the box, and is washing as if that was the plan.', 'wash'], ['{n} has one foot in the water bowl.', 'front'], ['{n} missed the jump. Nobody saw. You saw.', 'side']],
    greedy: [['{n} has finished, and is checking for more.', 'munch'], ['{n} heard the greens box from the far end of the run.', 'stand'], ['{n} is eating as if there was a prize.', 'munch']],
    cuddly: [['{n} is leaning on the wire where your hand usually is.', 'loaf'], ['{n} has put {p} head down flat, in case anybody was about to stroke it.', 'nap'], ['{n} is purring with {p} teeth. You only changed the water.', 'half']],
    zoomy: [['{n} has done three laps since you got here.', 'stand'], ['{n} is keeping still, which means something is about to happen.', 'front'], ['{n} went past. And again.', 'side']],
    thinker: [['{n} is looking at the latch, and at how it works.', 'stand'], ['{n} has put the ball in the tray again. On purpose, you think.', 'front'], ['{n} is working something out.', 'loaf']],
    messy: [['{n} is wearing most of breakfast.', 'munch'], ['There is hay on {n}. There is also hay under {n}.', 'loaf'], ['{n} has washed one ear, and called it a day.', 'wash']],
    chatty: [['{n} honked at you. You said good morning back.', 'front'], ['{n} is telling the next run all about you.', 'stand'], ['{n} is muttering into the hay.', 'munch']] };

  /* ---------- the caption ---------- */
  let el = null, left = 0, at = null; const seen = {};
  const place = () => { const s = UI.view.s, w = el.offsetWidth, h = el.offsetHeight, x = (at[0] - W.cam.x) * s, y = (at[1] - W.cam.y) * s, r = x + 20 * s + w < UI.view.w - 8; el.style.left = round(r ? x + 20 * s : max(6, x - 20 * s - w)) + 'px'; el.style.top = round(min(UI.view.h * .62 - h, max(UI.view.h * .13, y - 46 * s - h / 2))) + 'px'; el.classList.toggle('l', !r); };
  P.notice = p => { const g = G(), k = p.id + g.day; if (seen[k] || UI.set.notice === 0) return; const l = S.inPen(g, p).filter(r => r.id !== 'ivy'); if (!l.length) return; seen[k] = 1; const i = max(0, l.findIndex(r => r.sign && !r.sign.seen)), j = l[i].sign ? i : g.day % l.length, r = l[j], t = P.h.seeing(g, r, j); if (!t) return; el = el || document.getElementById('cap'); el.innerHTML = `${UI.bunny(r, 'front', .62)}<p>${t}</p>`; UI.paint(el); el.className = 'on'; at = [W.player.x, W.player.y]; left = r.sign && !r.sign.seen ? 5.6 : 4.2; place(); };
  P.noticeTick = dt => { if (!left) return; left = max(0, left - dt); if (UI.busy() || M.cut || UI.onTitle || Math.hypot(W.player.x - at[0], W.player.y - at[1]) > 150) left = 0; if (!left) { el.className = ''; return; } place(); };
  P.noticeOff = () => { left = 0; if (el) el.className = ''; for (const k in seen) delete seen[k]; };

  /* ---------- things in the yard, from the first day ---------- */
  const se = g => S.season(g.day), wx = g => S.weather(g).k, by = (g, l, n = 0) => l[(g.day * 3 + n) % l.length];
  D.SIGHT = {
    gate: { at: [36, 218], t: g => wx(g) === 'snow' ? 'Somebody has written "hello" in the snow on the gate.' : wx(g) === 'rain' ? 'The gate squeaks less in the rain.' : by(g, ['The gate squeaks on the way out, and not on the way in. Nobody has fixed it. You would miss it.', 'Every one of them came in through here. Most of them have gone out again, in the good way.', g.gone.length > 2 ? 'You can always tell when a family is walking back out. They go very, very carefully.' : 'You leave it on the latch, in case.']) },
    box: { at: [66, 220], t: g => by(g, ['No post. Ivy has already checked.', 'A leaflet about double glazing. The runs are fine as they are.', 'Nothing today. The postman waved, though.'], 1) },
    line: { at: g => g.own.shop && g.own.hut && g.ch >= 4 ? [548, 424] : [300, 436], if: g => se(g) !== 3 && wx(g) !== 'rain', t: g => by(g, ['Four towels, all of them for rabbits. You dry your hands on your coat.', 'One of these used to be your good towel.', 'They smell of outside. It is the best thing about them.'], 2) },
    lamp: { at: [552, 254], t: g => g.min >= S.DUSK - 60 ? by(g, ['It has just come on. It always beats you to it.', se(g) === 1 ? 'There are nine moths. They are having a meeting.' : 'There is a warm patch underneath it, about one person wide.']) : 'It comes on by itself at dusk. Nobody remembers wiring it up.' },
    wall: { at: [900, 104], if: g => !g.own.land || 1, t: g => by(g, [se(g) === 0 ? 'Lambs, over the wall. They have noticed you. They have told everybody.' : 'Sheep, over the wall. They looked first.', 'You can see the whole valley from here, if you stand on the big stone. Somebody has worn it flat.', 'There is moss in the shape of a rabbit. Or it is just moss.'], 3) },
    tree: { at: [540, 532], t: g => ['It has all come out at once, as if somebody had told it to.', 'It is ten degrees cooler under here. The rabbits worked that out first.', 'It is letting go of everything, one leaf at a time.', wx(g) === 'snow' ? 'The snow has filled in all the twigs. It looks like a drawing of a tree.' : 'You can see an old nest, now the leaves are off. It is very well made.'][se(g)] },
    bush: { at: [250, 270], t: g => by(g, ['Something in this bush is very cross, and about four centimetres long.', 'There is a wren in here. It is louder than the van.', 'Ivy has been through this bush. You can see exactly where.'], 1) },
    beds: { at: [664, 344], if: g => g.own.greensbed && !S.canPick(g), t: g => se(g) === 3 ? 'Nothing to pick. It is all going on underneath.' : by(g, ['Parsley, doing its best. A few more days.', 'It has been nibbled, about Ivy height.', 'Something has come up that you did not plant. It looks very sure of itself.'], 2) } };
  P.moreSights = (g, add) => { for (const k in D.SIGHT) { const u = D.SIGHT[k]; if (u.if && !u.if(g)) continue; add({ id: 'see' + k, at: typeof u.at === 'function' ? u.at(g) : u.at, r: 20, soft: 1, label: 'Look', icon: 'eye', do: () => UI.tell(u.t(g)) }); } };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
