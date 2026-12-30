/* The Lucky Lop: the biscuit tin, the two halves of a map, and Keith, who had the other one.
   When he comes is worked out in js/half.js, the pictures are in halfart.js, and the words are in words/half.js and words/screens/half.js.
   Through the gate, it's field.js, and the digging's in digup.js */
(LL => {
  const { Px, INK } = LL,
    M = LL.Main,
    W = LL.World,
    C = LL.Close,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    Art = LL.halfArt,
    { MW, MH, BW, BH, BUP, tear } = Art,
    { btn } = P.h,
    { round, floor, min, max, sin, cos, abs, random, PI } = Math,
    S = globalThis.Sim,
    D = globalThis.LD,
    H = D.HALF,
    WORDS = globalThis.WORDS,
    G = () => M.g,
    pic = (k, f) => W.spr('half:' + k, f),
    wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- a scene you can stand up from ---------- */
  const say = (t, who) =>
      `<div class="c-tl">${who ? `<div class="nm"><b>${who}</b></div>` : ''}<p class="say1">${t}</p></div>`,
    foot = l => `<div class="c-br">${l.filter(Boolean).join('')}</div>`,
    /* the map takes up all the right-hand side, so its buttons go on the left */
    side = l => `<div class="c-bl">${l.filter(Boolean).join('')}</div>`;
  /* opens a close-up, and comes back when it's shut. make gets a function that shuts it, with what to answer */
  const scene = make =>
    new Promise(done => {
      const run = M.run,
        o = make(async v => {
          if (o.shut) return;
          o.shut = 1;
          await C.close();
          done(run === M.run ? v : undefined);
        });
      o.id = o.id || 'half';
      o.cls = o.cls || 'mk half';
      C.open(o).then(ok => ok || done());
    });

  /* ---------- the map ---------- */
  const half = r => pic('side' + r, () => Art.side(r)),
    /* where it goes on the table: over to the right, so what's said doesn't cover it */
    place = (w, h) => [round(w - MW - 14), round((h - MH) / 2)],
    shade = (x, c, X, Y) => {
      x.globalAlpha = 0.3;
      x.drawImage(
        W.spr('half:shade' + c.width + (c === half(1)), () => {
          const p = new Px(c.width, c.height),
            d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
          for (let i = 0; i < c.width * c.height; i++)
            if (d[i * 4 + 3]) p.set(i % c.width, floor(i / c.width), '#1e100e');
          return p;
        }),
        round(X + 4),
        round(Y + 5)
      );
      x.globalAlpha = 1;
    },
    tape = (x, X, Y, n = 9) =>
      Art.TAPE.forEach((y, i) => {
        if (i >= n) return;
        const c = pic('tape' + i, () => Art.strip(i));
        x.globalAlpha = 0.6;
        x.drawImage(c, X + tear(y + 5) - (c.width >> 1), Y + y);
        x.globalAlpha = 1;
      }),
    /* every X you've done gets a tick, in a proper pen */
    ticks = (x, X, Y, g) => {
      const m = S.half(g);
      S.halfPlan(g).stones.forEach((q, i) => {
        if (m.dug.includes(q)) x.drawImage(pic('tick', Art.tick), X + Art.X[i][0] - 2, Y + Art.X[i][1] - 3);
      });
    },
    bench = (w, h) => pic('bench' + w + 'x' + h, () => Art.floor(w, h));

  /* ---------- the biscuit tin ----------
     how: '' you've shifted the desk for a new floor, and there's a hatch under it. 'shelf' the new floor's been down for ages, and the builders found the tin.
     v.st: 0 the hatch, 1 the tin, 2 the tin with its lid off. v.up: how far it's got with what it's doing, from 0 to 1 */
  const hatch = how =>
    scene(shut => {
      const shelf = how === 'shelf',
        v = { st: shelf ? 1 : 0, up: 1, see: '', saw: {}, y0: 0, dust: [] },
        got = () => {
          const g = G();
          if (!S.half(g).tin) S.halfTin(g, 0);
          A.play('drop');
          shut(1);
        },
        ui = () =>
          v.see
            ? say(v.see === 'half' ? H.drawing : H.seeds) + side([C.btn('back', WORDS.half.goOn, 'main')])
            : say(shelf && v.st === 1 ? H.onTheShelf : H.under[v.st]) +
              foot(
                v.st === 0
                  ? [C.btn('go', WORDS.half.liftIt, 'main')]
                  : v.st === 1
                    ? [C.btn('go', WORDS.half.openTheTin, 'main')]
                    : [
                        C.btn('half', WORDS.half.theDrawing, v.saw.half ? 'soft' : 'main'),
                        C.btn('seeds', WORDS.half.thePaper, v.saw.seeds ? 'soft' : 'main'),
                        v.saw.half && v.saw.seeds ? C.btn('got', WORDS.half.putItOnTheShelf, 'main') : ''
                      ]
              ),
        show = () => C.ui(ui()),
        look = k => {
          A.play('page');
          v.see = k;
          v.saw[k] = 1;
          show();
        },
        back = () => {
          v.see = '';
          show();
        },
        go = () => {
          if (v.see) return back();
          if (v.up < 1) return;
          if (v.st === 0) A.play('creak');
          else if (v.st === 1) A.play('lift');
          else return v.saw.half ? (v.saw.seeds ? got() : look('seeds')) : look('half');
          v.up = 0;
          v.st++;
          for (let i = 0; i < 18; i++)
            v.dust.push({ u: random(), a: (random() - 0.5) * 20, b: -8 - random() * 18, l: 1 + random() * 1.2, y: 0 });
          show();
        };
      /* the hatch, swinging up and over on its hinges. e: 0 it's shut, 1 it's leaning right back */
      const door = (x, X, Y, e) => {
        const a = e * 1.72,
          n = round(BH * (cos(a) - 0.6 * sin(a)));
        if (n > 3) {
          x.drawImage(pic('hatch', Art.hatch), 0, 0, BW, BH, X, Y, BW, n);
          if (e) x.drawImage(pic('hatch', Art.hatch), 0, BH, BW, 6, X, Y + n, BW, 6);
        } else {
          const c = pic('hatchup', Art.hatchup),
            t = e < 1 ? min(BUP, max(3, -n)) : BUP;
          /* it's in the light, so there's a shadow behind it */
          x.fillStyle = 'rgba(20,12,14,.3)';
          x.fillRect(X + BW, Y - t + 9, 9, t - 13);
          x.drawImage(c, 0, 0, BW, BUP, X, Y - t, BW, t);
        }
      };
      const tin = (x, open, X, Y) =>
        x.drawImage(
          pic('tin' + open, () => Art.tin(open)),
          round(X),
          round(Y)
        );
      return {
        ui,
        inside: 1,
        draw(x, w, h, t, dt) {
          C.lamp = 1;
          if (v.see) {
            x.drawImage(bench(w, h), 0, 0);
            if (v.see === 'half') {
              const [X, Y] = place(w, h),
                c = half(0);
              shade(x, c, X + 70, Y);
              return x.drawImage(c, X + 70, Y);
            }
            const c = pic('seeds', Art.seeds),
              X = round(w * 0.98 - c.width - (w > 550 ? 40 : 0)),
              Y = round((h - c.height) / 2);
            x.fillStyle = 'rgba(30,16,14,.24)';
            x.fillRect(X + 8, Y + 12, c.width - 10, c.height - 14);
            return x.drawImage(c, X, Y);
          }
          const { width: TW, height: TH } = pic('tin0', () => Art.tin(0)),
            lid = pic('lid', Art.lid),
            X = round(w * 0.6 - BW / 2),
            Y = round(h * 0.405),
            TX = X + round((BW - TW) / 2);
          v.up = min(1, v.up + dt * (v.st > 1 && !shelf ? 1.05 : 1.6));
          /* the tin where it's been put down, and its lid going down next to it. k: how far that's got */
          const down = (TY, k) => {
            x.fillStyle = 'rgba(20,12,14,.42)';
            x.fillRect(TX + 14, TY + TH - 5, TW - 20, 9);
            x.fillRect(TX + 24, TY + TH + 3, TW - 42, 3);
            tin(x, k > 0 ? 1 : 0, TX, TY);
            if (k > 0) off1(x, lid, [TX + 6, TY + 15], [TX - 106, TY + TH - 22], 1 - (1 - k) ** 3);
          };
          if (shelf) {
            const TY = round(h * 0.56 - TH / 2);
            x.drawImage(bench(w, h), 0, 0);
            down(TY, v.st > 1 ? v.up : 0);
            return motes(x, TX, TY - 6, TW, dt);
          }
          x.drawImage(
            pic('slab' + w + 'x' + h, () => Art.slab(w, h, X, Y)),
            0,
            0
          );
          if (v.st) x.drawImage(pic('hole', Art.hole), X, Y);
          /* down the hole, so the bottom of it's behind the edge. Then it comes up and out, and goes down on the floor in front */
          const IN = Y + 20,
            OUT = min(h - TH - 12, Y + 26),
            u = v.st > 1 ? min(1, v.up / 0.62) : 0,
            TY = round(IN + (OUT - IN) * u - sin(u * PI) * 46);
          if (v.st && u < 0.5) {
            x.save();
            x.beginPath();
            x.rect(X, 0, BW, Y + BH);
            x.clip();
            x.fillStyle = 'rgba(12,7,10,.4)';
            x.fillRect(TX + TW - 3, TY + 40, 13, TH);
            tin(x, 0, TX, TY);
            /* it's a bit dark down there */
            x.fillStyle = `rgba(16,9,13,${0.26 * (1 - u * 2)})`;
            x.fillRect(X, Y, BW, BH);
            x.restore();
          }
          door(x, X, Y, v.st > 1 ? 1 : v.st ? 1 - (1 - v.up) ** 2 : 0);
          if (u >= 1) down(OUT, (v.up - 0.62) / 0.38);
          else if (u >= 0.5) tin(x, 0, TX, TY);
          motes(x, X, Y + BH * 0.5, BW, dt);
        },
        act: go,
        back: () => (v.see ? back() : v.st > 1 ? got() : shut(0)),
        down: (x, y) => (v.y0 = y),
        up(x, y, tap) {
          if (tap ? v.st < 2 || v.see : !v.st && v.y0 - y > 14) go();
        },
        on: { go, back, half: () => look('half'), seeds: () => look('seeds'), got }
      };
      /* the lid, on its way from a to b */
      function off1(x, lid, a, b, e) {
        x.fillStyle = 'rgba(20,12,14,.34)';
        if (e > 0.96) x.fillRect(b[0] + 16, b[1] + 31, lid.width - 26, 7);
        x.drawImage(lid, round(a[0] + (b[0] - a[0]) * e), round(a[1] + (b[1] - a[1]) * e - sin(e * PI) * 34));
      }
      /* dust, off anything that's been shut a long time */
      function motes(x, X, Y, w, dt) {
        for (const q of v.dust) {
          q.l -= dt;
          q.u += (q.a * dt) / w;
          q.y += q.b * dt;
          x.globalAlpha = max(0, min(0.7, q.l * 0.6));
          x.fillStyle = '#d9c9ac';
          x.fillRect(round(X + q.u * w), round(Y + q.y), 2, 1);
        }
        x.globalAlpha = 1;
        v.dust = v.dust.filter(q => q.l > 0);
      }
    });
  /* opening the tin, and then asking about it. how: see hatch. 1 if you've got the tin now, and 0 if you left it for another time */
  const find = async (how = '') => {
    const g = G(),
      run = M.run,
      m = S.half(g);
    if (m.tin) return 1;
    if (!(await hatch(how)) || run !== M.run) return 0;
    W.refresh();
    M.save();
    if (g.beats.keith) await UI.tell(H.known);
    else if (!S.pageOpen(g)) {
      m.how = 1;
      await UI.tell([H.askGate, H.asked[1]]);
    } else {
      m.how = max(0, await UI.tell(H.ask, H.asks)) ? 1 : 0;
      if (run !== M.run) return 0;
      await UI.tell(H.asked[m.how]);
    }
    if (run !== M.run) return 0;
    M.save();
    return 1;
  };

  /* ---------- the two halves ---------- */
  const join = () =>
    scene(shut => {
      const v = { off: null, hold: null, on: 0, n: 0, tt: 0 },
        ui = () =>
          (v.on ? say(H.whole, S.nm('keith')) : say(H.put)) +
          side([v.on ? C.btn('out', WORDS.half.goOn, 'main') : C.btn('go', WORDS.half.putThemTogether, 'main')]),
        go = () => {
          if (v.on) return v.n > 2 && shut(1);
          v.slide = 1;
        };
      return {
        ui,
        inside: 1,
        draw(x, w, h, t, dt) {
          C.lamp = 1;
          const [X, Y] = place(w, h);
          if (!v.off) v.off = h > 300 ? [9, 34] : [11, -13];
          if (v.slide && !v.on) {
            const k = max(0, 1 - dt * 9);
            v.off = [v.off[0] * k, v.off[1] * k];
            if (abs(v.off[0]) + abs(v.off[1]) < 1.5) {
              v.off = [0, 0];
              v.on = 1;
              A.play('trophy');
              C.ui(ui());
            }
          }
          x.drawImage(bench(w, h), 0, 0);
          const a = half(0),
            b = half(1),
            BX = round(X + v.off[0]),
            BY = round(Y + v.off[1] - (v.hold ? 3 : 0));
          shade(x, a, X, Y);
          shade(x, b, BX, BY + (v.hold ? 3 : 0));
          x.drawImage(a, X, Y);
          x.drawImage(b, BX, BY);
          if (!v.on) return;
          /* three bits of tape, one after the other */
          if (v.n < 3 && (v.tt += dt) > 0.28 * (v.n + 1)) {
            v.n++;
            A.play('stick');
          }
          tape(x, X, Y, v.n);
        },
        down(x, y) {
          if (!v.on && !v.slide) v.hold = [x - v.off[0], y - v.off[1]];
        },
        move(x, y) {
          if (v.hold) v.off = [x - v.hold[0], y - v.hold[1]];
        },
        up() {
          /* wherever you let go, it finds its way */
          if (v.hold) v.slide = 1;
          v.hold = null;
        },
        act: go,
        back: go,
        on: { go, out: go }
      };
    });

  /* ---------- looking at the map ---------- */
  const howMany = m =>
    !m.join ? H.drawing : m.n > 2 ? WORDS.half.allFound : m.n ? WORDS.half.foundThem(m.n) : WORDS.half.nothingYet;
  const map = () => {
    const g = G(),
      m = S.half(g);
    if (!m.tin || UI.busy()) return;
    return scene(shut => ({
      inside: 1,
      help: m.join ? 'half' : '',
      ui: () =>
        say(howMany(m), m.join ? WORDS.half.theMap : WORDS.half.halfAMap) +
        side([C.btn('out', WORDS.half.close, 'main')]),
      draw(x, w, h) {
        C.lamp = 1;
        x.drawImage(bench(w, h), 0, 0);
        paint(x, w, h, g);
      },
      act: () => shut(1),
      back: () => shut(1),
      on: { out: () => shut(1) }
    }));
  };
  /* it's got the same map on it wherever you look at it */
  const paint = (x, w, h, g) => {
    const m = S.half(g),
      [X, Y] = place(w, h),
      a = half(0),
      dx = m.join ? 0 : 70;
    shade(x, a, X + dx, Y);
    x.drawImage(a, X + dx, Y);
    if (!m.join) return;
    shade(x, half(1), X, Y);
    x.drawImage(half(1), X, Y);
    tape(x, X, Y);
    ticks(x, X, Y, g);
  };

  /* ---------- Keith ---------- */
  const NAME = 'half_keith',
    AT = { half: [522, 268, 'u'], tell: [522, 268, 'd'], sow: [836, 494, 'd'] };
  const off = n => {
    n.leaving = 1;
    n.talk = null;
    n.say = 0;
    n.act = '';
    n.sp = 64;
    if (W.scene.id !== 'yard') return W.gone(NAME);
    W.walk(n, 60, 234, () => {
      n.ghost = 1;
      n.path = [[-14, 232]];
      n.then = () => W.gone(NAME);
    });
  };
  const talk = (l, a, o) => UI.talk('keith', l, a ? a.map(x => [x[0], x[2]]) : null, { why: WORDS.half.theMap, ...o });
  /* what he says, and what he says back */
  const ask = async (l, a) => {
    const v = max(0, await talk(l, a));
    await talk(a[v][1]);
    return v;
  };
  /* the old gate. It takes him three goes, and you get to watch */
  const HEDGE = {
    spring: ['#2f7a4c', '#55a552', '#c3ea88'],
    summer: ['#2f6b45', '#4b9150', '#a5cf68'],
    autumn: ['#7a3528', '#dd8a3c', '#f4c25e'],
    winter: ['#7d9a92', '#dfe9f2', '#ffffff']
  };
  const bolt = async (g, live, n) => {
    const [X, Y] = LL.Field.GATE,
      leaf = HEDGE[D.SEASONS[S.season(g.day)]],
      go = (x, y) => Promise.race([new Promise(r => W.walk(n, x, y, r)), wait(9000)]);
    M.cut = 1;
    W.focus = n;
    n.sp = 98;
    await go(X, 100);
    if (!live()) return;
    Object.assign(n, { x: X, y: 100, path: null, then: null, dir: 'u' });
    await wait(500);
    for (let i = 0; i < 3 && live(); i++) {
      n.act = 'tend';
      A.play(i < 2 ? 'pull' : 'slam');
      W.quake = W.calm ? 0 : 1.4 + i * 0.8;
      W.say(X, 44, WORDS.half.heave[i], '#fff2b0');
      for (const d of [-16, 0, 16]) W.sparks(X + d, 62 - i * 6, 3 + i * 2, leaf);
      await wait(520);
      if (!live()) return;
      n.act = '';
      await wait(i < 2 ? 620 : 120);
    }
    if (!live()) return;
    A.play('clang');
    setTimeout(() => A.play('creak'), 200);
    W.quake = W.calm ? 0 : 3;
    S.halfJoin(g);
    W.refresh();
    for (const d of [-20, -8, 8, 20]) W.sparks(X + d, 60, 8, leaf);
    W.puff(X, 84, 6);
    M.save();
    await wait(1100);
    if (!live()) return;
    n.dir = 'd';
    M.cut = 0;
    return 1;
  };
  const VISIT = {
    async half(g, live, n) {
      const m = S.half(g);
      if (
        !max(
          0,
          await talk(
            [...(g.beats.keith && m.how < 2 ? H.fromMet : H.from)[m.how], ...H.was],
            H.wasTo.map(q => [q])
          )
        )
      ) {
        /* he goes pink, and you can leave it there or not */
        if (!live()) return;
        const v = max(0, await talk(H.lie, H.lieTo));
        if (!live()) return;
        if (v) {
          const l = H.lieTo[v][1];
          await talk(l.slice(0, 1));
          if (!live()) return;
          await talk(l.slice(1), null, { pic: UI.pic('kitty', 1) });
        } else await talk(H.lieTo[v][1]);
        if (!live()) return;
        S.halfBook(g, v + 1);
      }
      if (!live()) return;
      if (!(await join()) || !live()) return;
      await ask(H.then, H.thenTo);
      if (!live()) return;
      if (!(await bolt(g, live, n))) return;
      await talk(H.bolt);
      if (!live()) return;
      await talk(H.bye);
      W.focus = null;
      if (live()) UI.toast(WORDS.half.gateIsOpen, { pic: 'gate', cls: 'good', sound: 'good' });
      return 1;
    },
    async tell(g, live) {
      const m = S.half(g);
      if (S.halfSecret(g)) await ask(H.secret, H.secretTo);
      if (!live()) return;
      await ask(H.hello, H.helloTo[m.end] || H.helloTo.half);
      if (!live()) return;
      /* either way of putting it, he won't have it */
      await talk(
        H.pay,
        H.payTo.map(q => [q[0], '', q[1]])
      );
      if (!live()) return;
      await talk(H.no2);
      if (!live()) return;
      const v = max(
        0,
        await UI.talk(
          'keith',
          H.where,
          H.wheres.map(a => [a[0], a[1]]),
          { why: WORDS.half.theMap }
        )
      );
      if (!live()) return;
      S.halfHang(g, v ? 'gate' : 'shed');
      W.refresh();
      A.play('hammer');
      M.save();
      await UI.tell(H.up[v]);
      if (!live()) return;
      if (m.sow) {
        /* they went in a while back, when the story was a different one */
      } else if (S.halfWarm(g)) {
        await talk(H.seedy);
        if (live()) await plant(g, live);
      } else await talk(H.late2);
      if (!live()) return;
      await talk(H.done);
      return 1;
    },
    async sow(g, live) {
      await ask(H.spring, H.springTo);
      if (!live()) return;
      await plant(g, live);
      if (!live()) return;
      await talk(H.bye);
      return 1;
    }
  };
  const plant = async (g, live) => {
    await talk(H.plant);
    if (!live()) return;
    S.halfSow(g);
    A.play('grow');
    W.refresh();
    W.sparks(D.HALFBED[0], D.HALFBED[1] - 8, 8, ['#8ccb5d', '#ffd400', '#fff6df']);
    M.save();
  };
  let meeting = 0;
  const meet = async n => {
    const g = G(),
      run = M.run,
      k = S.halfKeith(g);
    if (UI.busy() || !k) return;
    meeting = run;
    const hi = n.talk,
      live = () => run === M.run && M.g === g;
    n.talk = null;
    n.say = 1;
    n.dir = abs(W.player.x - n.x) < 12 ? (W.player.y < n.y ? 'u' : 'd') : W.player.x < n.x ? 'l' : 'r';
    const ok = await VISIT[k](g, live, n);
    if (!live()) return;
    meeting = 0;
    M.cut = 0;
    W.focus = null;
    n.say = 0;
    /* you went off half way through. He's in no hurry */
    if (!ok && S.halfKeith(g) === k) return (n.talk = hi);
    off(n);
    M.save();
  };
  /* he walks in from the gate if you're there to see it */
  const come = (g, k) => {
    const [x, y, d] = AT[k],
      me = W.player,
      m = S.half(g),
      out = W.scene.id === 'yard',
      walk = out && m.told !== g.day,
      n = W.person(NAME, D.PEOPLE.keith, walk ? -8 : x, walk ? 232 : y);
    m.his = g.day;
    n.dir = d;
    n.sp = 64;
    if (k === 'sow') n.carry = pic('spadec', Art.spades);
    const here = () => {
      n.dir = d;
      n.label = k === 'half' && !g.beats.keith ? WORDS.half.talkToTheMan : WORDS.half.talkToKeith;
      n.talk = meet;
    };
    if (walk) {
      n.ghost = 1;
      n.path = [[64, 232]];
      n.then = () => {
        n.ghost = 0;
        W.walk(n, x, y, here);
      };
    } else here();
    if (m.told !== g.day) {
      m.told = g.day;
      UI.toast(
        k === 'half'
          ? g.beats.keith
            ? WORDS.half.keithsHere
            : WORDS.half.somebodyByTheShed
          : k === 'tell'
            ? WORDS.half.keithsAsking
            : WORDS.half.keithsBack,
        { pic: 'people', if: () => G() === g && S.halfKeith(g) === k }
      );
    }
  };
  let t = 0;
  const folk = P.folkTick;
  P.folkTick = dt => {
    folk(dt);
    if ((t += dt) < 0.25) return;
    t = 0;
    const g = G();
    if (!g || UI.onTitle || M.ending || UI.busy() || M.cut) return;
    const k = S.halfKeith(g),
      n = W.npc(NAME);
    if (k && !n) come(g, k);
    else if (n && !k && !n.leaving && meeting !== M.run) off(n);
  };

  /* ---------- where it all is ---------- */
  /* the tin's on the end of the trophy shelf. The hatch is under the desk, so you never see it in the room */
  const KEPT = [477, 99];
  LL.halfOffice = (g, put, spr) => {
    if (S.halfShelf(g)) put(spr('hkept', Art.kept), KEPT[0], KEPT[1], 1.5);
  };
  LL.halfYard = (g, put, spr) => {
    if (g.opening < 9) return;
    const m = S.half(g),
      f = S.halfFlowers(g),
      snow = S.weather(g).k === 'snow';
    if (f >= 0)
      put(
        spr('hsun' + f + snow, () => Art.flowers(f, snow)),
        D.HALFBED[0],
        D.HALFBED[1] + 7,
        f < 1 ? 2 : D.HALFBED[1],
        0
      );
    if (m.hang === 'shed') put(spr('hsignw', Art.small), 446, 146, 151.5);
    if (m.hang === 'gate') put(spr('hsigng', Art.tiny), 32, 206, 207.5);
  };
  const spots = (g, add) => {
    if (g.opening < 9) return;
    const m = S.half(g);
    if (W.scene.id === 'office') {
      if (S.halfShelf(g))
        add({
          id: 'halfb',
          at: [KEPT[0], 134],
          r: 14,
          tiny: 1,
          box: [KEPT[0] - 9, KEPT[1] - 16, 18, 16],
          label: WORDS.half.lookInTheTin,
          icon: 'eye',
          do: () => (m.tin ? tinPage() : find('shelf'))
        });
      return;
    }
    if (W.scene.id !== 'yard') return;
    if (m.sow)
      add({
        id: 'halfs',
        at: [D.HALFBED[0], D.HALFBED[1] + 10],
        r: 30,
        soft: 1,
        label: WORDS.half.look,
        icon: 'eye',
        do: () => UI.tell(H.flowers[S.halfFlowers(g)])
      });
    if (m.hang)
      add({
        id: 'halfh',
        at: m.hang === 'shed' ? [444, 158] : [32, 214],
        r: m.hang === 'shed' ? 17 : 15,
        soft: 1,
        label: WORDS.half.look,
        icon: 'eye',
        do: () => UI.tell(H.signLook[(m.reads = (m.reads || 0) + 1) % H.signLook.length])
      });
  };
  const mom = P.momSpots;
  P.momSpots = (g, add) => {
    mom(g, add);
    spots(g, add);
  };

  /* ---------- the tin, with what's been found so far ---------- */
  for (const [k, f] of [
    ['hjar', Art.jar],
    ['hsign', Art.enamel],
    ['hbox', Art.matchbox],
    ['hspoon', Art.spoon],
    ['htea', Art.tea],
    ['hmap', Art.scrap],
    ['hseeds', Art.twist]
  ])
    LL.P[k] = f;
  const tinPage = () => {
    const g = G(),
      m = S.half(g),
      plan = S.halfPlan(g),
      f = H.finds,
      l = [
        ['hmap', m.join ? WORDS.half.theMap : WORDS.half.halfAMap, m.join ? howMany(m) : ''],
        m.n > 0 && ['hjar', f[1].n, f[1].keep],
        m.n > 1 && !m.hang && ['hsign', f[2].n, f[2].keep],
        m.dug.includes(plan.jokes[0]) && ['hbox', f.a.n, f.a.keep],
        m.dug.includes(plan.jokes[1]) && ['hspoon', f.b.n, f.b.keep],
        m.x && ['htea', f.cash.n, f[m.end === 'half' ? 'cash' : 'watch'].keep],
        ['hseeds', m.sow ? H.tinPaper : H.tinSeeds, '']
      ].filter(Boolean),
      h = UI.open({
        title: WORDS.half.theTin,
        icon: 'note',
        w: 34,
        help: m.join ? 'half' : '',
        html: `<div class="gap"><p class="soft-t">${H.tin}</p>${l
          .map(
            ([p, a, b]) =>
              `<div class="card tin1"><span class="tinpic">${UI.pic(p, p === 'hsign' ? 0.38 : p === 'hseeds' ? 0.8 : 0.5)}</span><div><b>${a}</b>${b ? `<p>${b}</p>` : ''}</div></div>`
          )
          .join('')}</div>`,
        foot: btn('close', WORDS.half.done, '', 'soft') + btn('map', WORDS.half.lookAtTheMap),
        on: {
          map() {
            h.close();
            map();
          }
        }
      });
    return h.wait;
  };

  /* the line in the corner: over to Keith, or off to the old gate with a spade */
  const go = M.goTo;
  M.goTo = q => {
    if (!q || q.w !== 'half') return go(q);
    const g = G();
    if (!g || UI.busy() || M.cut) return;
    const n = W.npc(NAME);
    A.play('tap');
    if (W.scene.inside) {
      const s = M.spots().find(s => s.id === 'door');
      if (s) W.walk(W.player, s.at[0], s.at[1], () => s.do());
      return;
    }
    if (S.halfKeith(g)) {
      if (!n) return;
      M.want = 'n' + NAME;
      return W.walk(W.player, n.x + 27, n.y + 1);
    }
    M.want = 'backgate';
    W.walk(W.player, LL.Field.GATE[0], 106);
  };
  LL.YOUNEWS.sunout = () => UI.toast(H.sunsOut, { pic: 'star', cls: 'good' });
  LL.Half = { find, map, paint, join, tin: tinPage, shelf: KEPT, kit: { say, foot, side, scene, wait } };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
