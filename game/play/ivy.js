/* The Lucky Lop: time with Ivy. Tap her, and you are sitting on the floor in front of her.
   Stroke her slowly, brush her, or offer a treat, and she decides how it goes. The rules are in js/ivy.js */
(LL => {
  const { Px, R, INK } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    D = globalThis.LD,
    S = globalThis.Sim;
  const { min, max, round, floor, sin, hypot, abs, random } = Math,
    G = () => M.g,
    art = C.art,
    soft = art.soft,
    pic = (k, f) => W.spr('close:' + k, f),
    pick = a => a[(random() * a.length) | 0];

  /* ---------- hands and things ---------- */
  const SLEEVE = ['#141a33', '#1f2a4d', '#2f3e6b', '#4a5c8d', '#6f82ad'];
  /* your hand, in your own skin, with the cuff of whatever you've got on. It stops there, so there's never an arm across the room. It points up and to the
     left, because you're sat on this side of them. on: what you're wearing on top. z: how big, next to the one for Ivy.
     It's flat, for stroking, unless it's holding something: [the picture, and the x and y of the bit you've got hold of]. FLAT is the middle of your hand,
     and TIPS is the ends of your fingers, for putting it in the right place */
  const TURN = 0.8,
    [UX, UY] = [-Math.cos(TURN), -sin(TURN)],
    MID = [56, 54];
  art.HAND = { FLAT: [52, 50], TIPS: [33, 36] };
  art.hand = (skin, on, z = 1, holds) => {
    const H = skin.slice(0, 5),
      size = [round(122 * z), round(116 * z)],
      bare = on && on.short,
      c = bare ? H : on ? on.arms || on.a : SLEEVE,
      /* u: towards the ends of your fingers. v: towards your thumb */
      at = (u, v) => [(MID[0] + UX * u + UY * v) * z, (MID[1] + UY * u - UX * v) * z],
      e = (u, v, a, b, r = 0) => [...at(u, v), a * z, b * z, Math.atan2(UY, UX) - r],
      put = (t, l, k, depth) => t.soft(l, H, { k: k * z, depth }),
      shine = (t, u, v, a, b, col, n) => t.oval(...at(u, v), a * z, b * z, col, n),
      crease = (t, a, ...l) => {
        for (let i = 1; i < l.length; i++) t.line(...[...at(...l[i - 1]), ...at(...l[i])].map(round), H[0], a);
      },
      wrist = [e(-14, 0, 14, 12.2), e(-25, 0, 9, 10.3), ...(bare ? [e(-34, 0, 9, 10.8), e(-41, 0, 7, 11.2)] : [])],
      sleeve = t => {
        if (bare) return;
        const l = [0, 1, 2, 3, 4, 5].map(i => e(-32 - i * 3, 0, 7, 13 + i * 0.6));
        t.part(q => {
          q.soft(l, c, { k: 6 * z, depth: 8 });
          if (on && !on.arms) LL.weave(q, c, on.f, ...at(0, 0).map(round), max(1, round(2 * z)));
        });
      },
      cuff = t => {
        if (!bare)
          t.part(q => q.soft([e(-30.5, 0, 4.2, 14.4)], [INK, ...c.slice(0, 4)], { k: 2 * z, depth: 4 }), INK, 0.7);
      };
    if (!holds)
      return soft(...size, p => {
        /* each finger: where the knuckle is, how long, how thick, and which way it leans. The one next to your thumb's first */
        const F = [
            [12, 11.6, 20, 5.1, 0.1],
            [14.5, 4, 23, 5.3, 0.02],
            [13.5, -4, 21, 5.1, -0.06],
            [10.5, -11.4, 15.5, 4.5, -0.16]
          ],
          along = ([u, v, , , r], d) => [u + d * Math.cos(r), v + d * sin(r)];
        sleeve(p);
        p.part(
          t =>
            put(
              t,
              [
                e(0, 0, 17, 16.6),
                ...wrist,
                /* your thumb grows out of the side of your hand, and bends back in at the end */
                e(-12, 8, 11, 8.6, 0.5),
                e(-5, 13.4, 10, 7.4, 0.6),
                e(2.4, 18.6, 8.6, 6, 0.52),
                e(9.4, 22, 7.2, 5.2, 0.28),
                ...F.flatMap(f => [
                  e(...along(f, f[2] * 0.42), f[2] * 0.62, f[3], f[4]),
                  e(...along(f, f[2] * 0.92), f[3] * 1.15, f[3] * 0.93, f[4])
                ])
              ],
              2.2,
              5.4
            ),
          H[0]
        );
        crease(p, 0.6, [9, 7.9], [22, 8.4], [33, 9.2]);
        crease(p, 0.6, [11, 0], [36, -0.2]);
        crease(p, 0.6, [9, -7.8], [20, -8.4], [29, -9.4]);
        for (const f of F) {
          shine(p, f[0] - 2.2, f[1] - 0.2, 2.2, 1.7, H[3], 0.75);
          shine(p, ...along(f, f[2] + 1.8), 2.6, 2.2, H[4], 0.8);
        }
        shine(p, 14, 22.8, 2, 2, H[4], 0.6);
        cuff(p);
      });
    /* the ends of your fingers go round the back of it, and your thumb's on this side */
    const K = [
        [13, 9.5],
        [15, 2.6],
        [14.2, -4.6],
        [11.4, -11.2]
      ],
      p = new Px(...size),
      [im, x, y] = holds,
      [X, Y] = at(17, 15);
    p.blit(
      soft(...size, t => put(t, [e(16, 15, 6.4, 4.4, 0.9), e(18, 12, 5, 4.4, 0.4)], 2, 4)),
      0,
      0
    );
    if (im) p.blit(im, round(X - x), round(Y - y));
    p.blit(
      soft(...size, t => {
        sleeve(t);
        t.part(
          q =>
            put(
              q,
              [
                e(1, 0, 15.5, 15.8),
                ...wrist,
                ...K.map(([u, v]) => e(u, v, 6.6, 4.5)),
                e(-10, 8, 11, 8.6, 0.5),
                e(-2, 13.4, 10, 7.2, 0.46),
                e(6, 17, 8.6, 5.8, 0.2),
                e(11.6, 17.8, 6.4, 5, -0.05)
              ],
              2.4,
              5.6
            ),
          H[0]
        );
        crease(t, 0.6, [10, 6.2], [18, 6.4]);
        crease(t, 0.6, [11, -1], [20, -1]);
        crease(t, 0.6, [9, -8], [17, -8.2]);
        for (const [u, v] of K) shine(t, u - 1.5, v, 2.4, 1.8, H[3], 0.7);
        /* the line along the top of your thumb goes before it gets to your wrist */
        crease(t, 0.55, [18, 13.2], [11, 12.4]);
        crease(t, 0.34, [11, 12.4], [5, 10.8]);
        crease(t, 0.16, [5, 10.8], [0, 8.4]);
        shine(t, 13, 18, 2.2, 2, H[4], 0.7);
        cuff(t);
      }),
      0,
      0
    );
    return p;
  };
  const WOODY = ['#6b3f28', '#8f5a38', '#b57a45', '#d9a463', '#f0c98a'];
  art.brush = () =>
    soft(96, 60, p => {
      p.soft([[70, 16, 22, 6, -0.35]], WOODY, { k: 3, depth: 5 });
      p.part(t => t.soft([[32, 30, 24, 9, -0.35]], WOODY, { k: 3, depth: 6 }), INK, 0.5);
      for (let i = 0; i < 20; i++) p.rect(12 + i * 2.2, 41 - i * 0.82, 1, 9, i % 2 ? '#fff6df' : '#d8cdb8');
    });
  /* and in use, with your hand round the handle. BRUSH is the middle of the bristles */
  art.HAND.BRUSH = [32, 69];
  art.brushing = (skin, on) => {
    const p = new Px(140, 118);
    p.blit(art.brush(), 0, 37);
    p.blit(art.hand(skin, on, 1, []), 18, 2);
    return p;
  };
  art.fluff = n =>
    soft(
      26,
      20,
      p =>
        p.soft(
          [
            [13, 11, 8, 5],
            [8, 9, 5, 4],
            [18, 9, 5, 4]
          ],
          R.silver,
          { k: 4, depth: 5, fur: 4, seed: n }
        ),
      null
    );
  const GREEN = ['#2f5d34', '#437a42', '#5f9a4a', '#8ccb5d', '#c3ea88'];
  const leafy = (p, list) => p.soft(list, GREEN, { k: 2, depth: 3 });
  const TREAT = {
    dandelion: () =>
      soft(30, 32, p => {
        p.line(15, 30, 15, 8, '#5f9a4a');
        leafy(p, [
          [15, 7, 4, 6],
          [10, 12, 5, 2.4, 0.5],
          [20, 12, 5, 2.4, -0.5],
          [9, 18, 5, 2.4, 0.5],
          [21, 18, 5, 2.4, -0.5],
          [11, 23, 4, 2, 0.5],
          [19, 23, 4, 2, -0.5]
        ]);
      }),
    parsley: () =>
      soft(30, 32, p => {
        for (const x of [9, 15, 21]) p.line(15, 30, x, 12, '#5f9a4a');
        p.soft(
          [
            [8, 10, 6, 5],
            [15, 7, 6, 5],
            [22, 10, 6, 5]
          ],
          GREEN,
          { k: 2, depth: 3, fur: 3 }
        );
      }),
    coriander: () =>
      soft(30, 32, p => {
        for (const x of [8, 15, 22]) p.line(15, 30, x, 13, '#5f9a4a');
        leafy(p, [
          [7, 11, 4, 3.4],
          [12, 8, 3.4, 3],
          [18, 8, 3.4, 3],
          [23, 11, 4, 3.4],
          [15, 13, 4, 3.4]
        ]);
      }),
    basil: () =>
      soft(30, 32, p => {
        p.line(15, 30, 15, 16, '#5f9a4a');
        leafy(p, [
          [15, 10, 7, 8],
          [8, 18, 5, 4, 0.4],
          [22, 18, 5, 4, -0.4]
        ]);
        p.line(15, 4, 15, 16, '#437a42');
      }),
    mint: () =>
      soft(30, 32, p => {
        p.line(15, 30, 15, 5, '#437a42');
        leafy(p, [
          [10, 9, 5, 3, 0.5],
          [20, 9, 5, 3, -0.5],
          [9, 16, 6, 3.4, 0.4],
          [21, 16, 6, 3.4, -0.4],
          [15, 5, 3, 4]
        ]);
      }),
    carrot: () =>
      soft(24, 20, p => {
        p.soft([[12, 11, 8, 6]], ['#a14a1c', '#c9642a', '#e8893a', '#f7ab5a', '#ffd08a'], { k: 2, depth: 4 });
        p.oval(12, 10, 3, 2, '#f7ab5a');
      }),
    apple: () =>
      soft(26, 22, p => {
        p.soft([[13, 12, 10, 7]], ['#8a2b22', '#c4453a', '#f7f0c8', '#fbf6dc', '#ffffff'], { k: 2, depth: 5 });
        p.rect(4, 15, 18, 3, '#c4453a');
        p.oval(13, 11, 1.6, 1.2, '#6b3f28');
      }),
    strawberry: () =>
      soft(22, 24, p => {
        p.soft(
          [
            [11, 14, 7, 7],
            [11, 18, 4, 4]
          ],
          ['#8a1f1c', '#b32d27', '#dd4436', '#f26b58', '#ffa48c'],
          { k: 2, depth: 4 }
        );
        for (const [x, y] of [
          [8, 13],
          [13, 12],
          [11, 16],
          [8, 18],
          [14, 17]
        ])
          p.set(x, y, '#ffe08a');
        leafy(p, [
          [7, 7, 4, 2, 0.3],
          [15, 7, 4, 2, -0.3],
          [11, 6, 3, 3]
        ]);
      })
  };
  art.treat = k => TREAT[k]();
  LL.treatPic = k => pic('treat' + k, TREAT[k]);

  /* ---------- the scene ---------- */
  P.ivy = (o1 = {}) => {
    if (M.cut || C.on) return;
    const g = G(),
      at =
        o1.place && LL.ivyBack[o1.place]
          ? o1.place
          : !o1.place && W.scene && W.scene.id === 'yard' && S.weather(g).k !== 'rain'
            ? 'yard'
            : o1.place === 'poster'
              ? 'poster'
              : '';
    const o = scene(null, at);
    return C.open(o).then(ok => {
      if (ok) o.begin();
    });
  };
  /* only the newest background is kept: some of them are large */
  let bgK = '',
    bgC = null;
  const back1 = (k, f) => {
    if (bgK !== k) {
      bgC = f().canvas();
      bgK = k;
    }
    return bgC;
  };
  /* the very first leaf, in the opening. Resolves when she has eaten it */
  P.ivyLeaf = () =>
    new Promise(done => {
      const run = M.run,
        o = scene({ leaf: done });
      C.open(o).then(ok => {
        if (run === M.run && ok) o.begin();
      });
    });

  function scene(first, place) {
    const g = G(),
      v = {
        mood: first ? { k: 'yes', t: D.OPEN.leaf[0] } : S.ivyMood(g),
        say: '',
        mode: '',
        bliss: 0,
        over: 0,
        fast: 0,
        strokes: 0,
        brushed: 0,
        treats: 0,
        touched: 0,
        score: 0,
        end: 0,
        stand: 0,
        back: 0,
        sleep: 0,
        fluff: [],
        hearts: [],
        hand: null,
        warn: 0,
        any: 0,
        t: 0,
        menu: 0
      };
    const lv = g.ivy.lv,
      moult = S.moult(g),
      NEED = moult ? 7 : 4,
      again = !first && (S.ivyDay(g).done || (g.ivy.sat === g.day && g.day > 2)),
      skin = LL.me(M.look).skin;
    v.back = v.mood.k === 'no' ? 1 : 0;
    v.say = v.mood.t;
    if (v.mood.why === 'sleep') {
      v.back = 0;
      v.doze = 1;
    }
    if (D.PLACEIVY && D.PLACEIVY[place] && v.mood.k !== 'no') {
      const n = ((g.sat = g.sat || {})[place] = ((g.sat || {})[place] || 0) + 1);
      v.say = D.PLACEIVY[place][(n - 1) % D.PLACEIVY[place].length];
    }
    const button = (k, name, small, img, off) =>
      `<button class="big1 ${v.mode === k ? '' : 'soft'}" data-c="${k}" ${off ? 'disabled' : ''}><canvas data-pic1="${img}"></canvas><span>${name}${small ? `<small>${small}</small>` : ''}</span></button>`;
    const ui = () => {
      const head = `<div class="c-tl"><div class="nm"><b>Ivy</b><small>${WORDS.ivy.frenchLop}</small>${[1, 2, 3, 4, 5].map(i => UI.pic(lv >= i ? 'heart4' : 'heart0', 0.8)).join('')}</div><p class="say1">${v.say}</p></div>`;
      if (first)
        return (
          head + (v.mode ? '' : `<div class="c-br">${button('leaf', WORDS.ivy.holdOutTheLeaf, '', 'dandelion')}</div>`)
        );
      if (v.end)
        return head + `<div class="c-br">${C.btn('bye', v.sleep ? WORDS.ivy.stayForAWhile : WORDS.ivy.getUp)}</div>`;
      if (v.menu)
        return (
          head +
          `<div class="c-br">${S.treats(g)
            .map(
              k =>
                `<button class="big1 soft" data-c="give" data-v="${k}" ${S.treatNo(g, k) ? 'disabled' : ''}><canvas data-pic1="${k}"></canvas><span>${D.TREATS[k].n}<small>${S.treatNo(g, k) || D.TREATS[k].d}</small></span></button>`
            )
            .join('')}</div><div class="c-bl">${C.btn('nomenu', 'Back', 'soft')}</div>`
        );
      return (
        head +
        `<div class="c-br">${button('stroke', 'Stroke', S.ivyCan(g, 'stroke') ? '' : WORDS.ivy.notYet, 'hand')}${button('brush', 'Brush', S.ivyCan(g, 'brush') ? '' : WORDS.ivy.notYet, 'brush')}${button('treat', 'Treat', '', S.treats(g)[0])}</div><div class="c-bl">${C.btn('bye', v.any ? WORDS.ivy.leaveHerBe : v.mood.k === 'no' ? WORDS.ivy.leaveHerBe : WORDS.ivy.getUp, 'soft')}${P.things ? C.btn('things', WORDS.ivy.herThings, 'soft') : ''}</div>`
      );
    };
    const draw1 = () => {
      if (C.on === o) C.ui(ui());
    };
    const pics = () => {
      for (const c of document.querySelectorAll('#close canvas[data-pic1]')) {
        const k = c.dataset.pic1,
          q =
            k === 'hand'
              ? LL.UI.canvas('i:hand1', () => LL.P.hand())
              : k === 'brush'
                ? pic('brush', art.brush)
                : pic('treat' + k, TREAT[k]);
        c.width = q.width;
        c.height = q.height;
        c.getContext('2d').drawImage(q, 0, 0);
        const f = k === 'hand' ? 1 : min(1, 24 / max(q.width, q.height));
        c.style.width = `calc(${round(q.width * f)}*var(--p))`;
        c.style.height = `calc(${round(q.height * f)}*var(--p))`;
      }
    };
    const say = t => {
      if (v.say === t) return;
      v.say = t;
      const e = document.querySelector('#close .say1');
      if (e) e.textContent = t;
    };
    const heart = n => {
      for (let i = 0; i < n; i++) v.hearts.push({ x: -20 + random() * 40, y: 0, t: -i * 0.25 });
    };
    /* she has had enough: her back, and that is that */
    const enough = t => {
      if (v.end) return;
      v.end = 1;
      v.back = 1;
      v.fed = 1;
      v.hand = null;
      v.mode = '';
      say(t);
      A.play('thump');
      draw1();
    };
    const love = () => {
      v.score++;
      heart(3);
    };

    /* a hand on her: how fast it moves, and for how long */
    const stroke = (d, dt) => {
      if (v.end || !d) return;
      v.any = v.touched = 1;
      if (v.mood.k === 'no') {
        v.annoy = (v.annoy || 0) + dt;
        if (v.annoy > 0.5) enough(v.mood.why === 'done' ? D.IVYT.no.done : D.IVYT.over);
        return;
      }
      if (!S.ivyCan(g, 'stroke')) {
        v.pull = 1;
        say(D.IVYT.early.stroke);
        return;
      }
      const sp = d / dt;
      if (sp > 620) {
        v.fast += dt;
        if (v.fast > 0.35) {
          say(pick(D.IVYT.fast));
          v.bliss = max(0, v.bliss - 0.25);
          v.fast = -0.6;
          v.flinch = 0.5;
        }
        return;
      }
      v.fast = max(0, v.fast - dt);
      const add = (min(dt, 0.35) * min(1, sp / 90)) / 4.4;
      if (v.bliss < 1) {
        v.bliss = min(1, v.bliss + add);
        if (v.bliss > 0.45 && !v.purr) {
          v.purr = 1;
          say(D.IVYT.purr);
        }
        if (v.bliss >= 1) {
          love();
          A.play('purr');
          if (lv >= 5) {
            v.sleep = 1;
            v.end = 1;
            v.hand = null;
            v.mode = '';
            say(D.IVYT.asleep);
            return draw1();
          }
          if (lv >= 4) say(D.IVYT.flop);
        }
      } else {
        v.over += add;
        if (v.over > 0.75 && !v.warn) {
          v.warn = 1;
          say(D.IVYT.near);
        }
        if (v.over > 1.35) {
          v.score = max(0, v.score - 1);
          enough(D.IVYT.over);
        }
      }
    };
    const groom = (d, dt, px, py) => {
      if (v.end || !d) return;
      v.any = v.touched = 1;
      if (v.mood.k === 'no') return stroke(d, dt);
      if (!S.ivyCan(g, 'brush')) {
        v.pull = 1;
        return say(D.IVYT.early.brush);
      }
      v.run = (v.run || 0) + d;
      if (v.run < 95) return;
      v.run = 0;
      v.brushed++;
      A.play('bristle');
      if (v.brushed <= NEED)
        for (let i = 0; i < (moult ? 3 : 1); i++)
          v.fluff.push({
            x: px,
            y: py,
            vx: -30 + random() * 60,
            vy: -34 - random() * 26,
            t: 0,
            n: (1 + random() * 5) | 0
          });
      if (v.brushed === 2) say(moult ? D.IVYT.fluff : D.IVYT.smooth);
      if (v.brushed === NEED) {
        if (!S.ivyDay(g).brush) {
          S.ivyBrushed(g);
          love();
        }
        say(D.IVYT.brushed);
        A.play('good');
      } else if (v.brushed === NEED + 3) say(D.IVYT.bored);
      else if (v.brushed > NEED + 5) {
        v.score = max(0, v.score - 1);
        enough(D.IVYT.over);
      }
    };
    /* always yes. She stands up, takes it, and looks for the other hand */
    const give = k => {
      v.any = 1;
      v.menu = 0;
      v.mode = first ? 'x' : '';
      v.offer = { k, t: 0 };
      v.stand = 1;
      v.wasBack = v.back;
      v.back = 0;
      v.doze = 0;
      if (!first) say(D.IVYT.up);
      draw1();
      A.play('greens');
    };
    const took = () => {
      const k = v.offer.k;
      v.offer = null;
      v.chew = 1.6;
      A.play('munch');
      setTimeout(() => A.play('munch'), 380);
      if (first) {
        say(D.OPEN.leaf[1]);
        heart(1);
        v.done1 = 1;
        return;
      }
      const r = S.treat(g, k);
      v.treats++;
      if (r.first && !r.over) love();
      say(r.over ? D.IVYT.much : pick(D.IVYT.took));
    };
    const finish = async () => {
      if (v.closed) return;
      v.closed = 1;
      let right = 0,
        words = '';
      const kind = !v.touched && v.mood.k === 'no' && !v.fed;
      if (!again) {
        if (kind) {
          right = v.mood.why === 'food' ? 0 : v.any ? 2 : 3;
          words = pick(D.IVYT.kind);
        } else if (v.any) right = min(3, v.score + (v.fed || v.warn ? 0 : 1));
        else if (v.t > 5) {
          right = 1;
          words = D.IVYT.stay;
        }
        if (!words && v.any && !v.end) words = v.mood.bye && v.score > 0 ? v.mood.bye : pick(D.IVYT.bye);
      }
      const count = !again && (right > 0 || v.any);
      let o1 = null;
      if (count) o1 = S.ivyVisit(g, right);
      else if (v.any) S.ivyVisit(g, 0, 1);
      if (words && right) {
        say(words);
        if (kind) heart(2);
        await UI.wait(1500);
        if (C.on !== o) return;
      }
      await C.close();
      if (o1 && o1.xp)
        UI.toast(
          ['', WORDS.ivy.ivyWillRememberThat, WORDS.ivy.ivyEnjoyedThatDo, WORDS.ivy.ivyIsVeryFond][min(3, o1.xp)],
          { pic: 'heart4', cls: 'good' }
        );
      M.save();
    };

    const o = {
      pics,
      id: 'ivy',
      inside: 1,
      ui,
      draw1,
      state: v,
      async begin() {
        draw1();
      },
      act() {
        if (first) {
          if (!v.mode) o.on.leaf();
          return;
        }
        if (v.end) return finish();
        if (v.mode === 'stroke') {
          v.hand = v.hand || [0, 0];
          stroke(110, 0.3);
          v.tapT = 0.4;
        } else if (v.mode === 'brush') {
          groom(100, 0.4, C.cx + 30, C.cy);
          v.tapT = 0.4;
        }
      },
      back() {
        if (!first) v.menu ? o.on.nomenu() : finish();
      },
      on: {
        leaf() {
          give('dandelion');
        },
        stroke() {
          v.menu = 0;
          v.mode = 'stroke';
          if (!S.ivyCan(g, 'stroke')) say(D.IVYT.early.stroke);
          draw1();
        },
        brush() {
          v.menu = 0;
          v.mode = 'brush';
          if (!S.ivyCan(g, 'brush')) say(D.IVYT.early.brush);
          draw1();
        },
        treat() {
          if (v.offer) return;
          v.menu = 1;
          draw1();
        },
        nomenu() {
          v.menu = 0;
          draw1();
        },
        give(k) {
          if (!S.treatNo(g, k)) give(k);
        },
        bye() {
          finish();
        },
        things() {
          P.things(() => {
            draw1();
          });
        }
      },
      down(x, y) {
        if (first || v.end) return;
        if (!v.mode) {
          v.mode = 'stroke';
          draw1();
        }
        v.hand = [x, y];
      },
      move(x, y, dx, dy, dt) {
        if (first || v.end || !v.mode) return;
        v.hand = [x, y];
        if (abs(x - C.cx) < 120 && y > C.cy - 170 && y < C.cy + 20) {
          const d = hypot(dx, dy);
          if (v.mode === 'brush') groom(d, dt, x, y);
          else stroke(d, dt);
        }
      },
      up(x, y, tap) {
        v.hand = null;
        if (tap && !first && place && LL.ivyTap[place] && !(abs(x - C.cx) < 120 && y > C.cy - 170)) {
          const s = LL.ivyTap[place](x, y, W.view.w, W.view.h);
          if (s) {
            v.hand = null;
            return say(s);
          }
        }
        if (tap && !first && !v.end && abs(x - C.cx) < 120) {
          v.tapT = 0.4;
          v.hand = null;
          if (v.mode === 'brush') groom(100, 0.4, x, y);
          else stroke(110, 0.3);
        }
      },
      draw(x, w, h, t, dt) {
        v.t += dt;
        const sc = round((h / 51) * 10) / 10,
          cx = (C.cx = round(w / 2 - 14)),
          by = h - 26;
        C.cy = by - 40;
        const im = back1(
          place
            ? `${place}${w}x${h}:${g.day}:${JSON.stringify([g.style, g.looks, g.beats.flowers, g.gone.length, S.hers(g).on.toy])}`
            : `ivyroom${w}x${h}:${LL.thingsKey ? LL.thingsKey(g) : ''}`,
          () => {
            if (place && LL.ivyBack[place]) return LL.ivyBack[place](w, h, cx, by, g);
            const p = art.room(w, h, { fy: round(h * 0.43), wx: w - 111 });
            if (LL.dressRoom) LL.dressRoom(p, g, cx, by);
            else {
              p.oval(cx, by - 11, 176, 46, '#7a2422');
              p.oval(cx, by - 16, 176, 46, '#b23a32');
              p.oval(cx, by - 16, 167, 41, '#c4453a');
              p.oval(cx, by - 16, 162, 38, '#e0705c');
              p.oval(cx, by - 16, 157, 35, '#c4453a');
            }
            return p;
          }
        );
        if (place && LL.ivyBack[place]) {
          if (LL.ivyUnder[place]) LL.ivyUnder[place](x, w, h, t);
          x.drawImage(im, 0, 0);
          LL.ivyLive[place](x, w, h, t);
        } else C.room(x, im, w, { fy: round(h * 0.43), wx: w - 111 }, t);
        v.tapT = max(0, (v.tapT || 0) - dt);
        v.flinch = max(0, (v.flinch || 0) - dt);
        v.chew = max(0, (v.chew || 0) - dt);
        if (v.offer) {
          v.offer.t += dt;
          if (v.offer.t > 1.5) took();
        } else if (v.stand && !v.chew) {
          v.stand = 0;
          if (v.wasBack && !v.end) {
            v.back = 1;
          }
          if (v.done1) {
            v.done1 = 0;
            setTimeout(async () => {
              await C.close();
              first.leaf();
            }, 1500);
          }
        }
        if (v.pull) {
          v.pullT = 0.7;
          v.pull = 0;
        }
        v.pullT = max(0, (v.pullT || 0) - dt);
        const br = floor(t * 0.95) % 2 ? { breath: 1.6 } : {},
          blink = floor(t * 8) % 31 === 0;
        let pose = 'front',
          q = br,
          s = sc;
        if (v.sleep) {
          pose = 'loaf';
          q = { eyes: 'shut', ...br };
        } else if (v.back) {
          pose = 'back';
          q = {};
        } else if (v.stand) {
          pose = v.chew ? 'front' : 'stand';
          s = v.chew ? sc : round(sc * 9.15) / 10;
          q = v.chew ? (floor(t * 7) % 2 ? { twitch: 1 } : {}) : br;
        } else if (v.doze) q = { eyes: 'shut', ...br };
        else if (v.warn && !v.end) q = { twitch: 1 };
        else if (v.flinch) q = { eyes: 'half' };
        else if (v.bliss > 0.45 && (v.hand || v.tapT || v.bliss >= 1)) q = { eyes: 'happy', ...br };
        else if (v.bliss > 0.12 && v.hand) q = { eyes: 'half', ...br };
        else if (blink) q = { eyes: 'shut' };
        const c = C.big(['ivy', pose, 0, q], s),
          lean = v.pullT > 0 ? -7 : 0;
        C.sit(x, c, cx + lean, by - 2, s);
        if (v.bliss > 0.45 && (v.hand || v.tapT) && v.mode === 'stroke' && floor(t / 0.9) !== v.pr) {
          v.pr = floor(t / 0.9);
          A.play('purr');
        }
        const mine = (k, f) => pic(k + skin.join() + M.look.on.top, () => f(LL.cut(M.look.on.top))),
          hand = (im, [px, py], X, Y) => x.drawImage(im, round(X - px), round(Y - py));
        if (v.offer) {
          /* up from your side, as far as her chin */
          const u = min(1, v.offer.t / 0.7),
            k = v.offer.k;
          hand(
            mine('offer' + k, on => art.hand(skin, on, 1, [TREAT[k](), 15, 28])),
            [34, 26],
            cx + 20 + (1 - u) * 90,
            by - sc * 24 + (1 - u) * 60
          );
        }
        const hd = v.hand || (v.tapT > 0 ? [cx + sin(t * 9) * 16, by - sc * 32] : null);
        if (hd && v.mode && !v.offer && !v.end) {
          if (v.mode === 'brush')
            hand(
              mine('brushing', on => art.brushing(skin, on)),
              art.HAND.BRUSH,
              ...hd
            );
          else
            hand(
              mine('hand', on => art.hand(skin, on)),
              art.HAND.FLAT,
              ...hd
            );
        }
        for (const f of v.fluff) {
          f.t += dt;
          f.x += (f.vx + sin(f.t * 3 + f.n) * 14) * dt;
          f.y += f.vy * dt;
          f.vy += 34 * dt;
          x.globalAlpha = max(0, min(1, 2.6 - f.t));
          x.drawImage(
            pic('fluff' + f.n, () => art.fluff(f.n)),
            round(f.x - 13),
            round(f.y - 10)
          );
          x.globalAlpha = 1;
        }
        v.fluff = v.fluff.filter(f => f.t < 2.6);
        for (const e of v.hearts) {
          e.t += dt;
          if (e.t < 0) continue;
          if (!e.on) {
            e.on = 1;
            A.play('heart');
          }
          x.globalAlpha = max(0, min(1, 1.6 - e.t));
          x.drawImage(
            W.spr('heart', () => LL.heart()),
            round(cx + e.x + sin(e.t * 4) * 5),
            round(by - sc * 38 - e.t * 34)
          );
          x.globalAlpha = 1;
        }
        v.hearts = v.hearts.filter(e => e.t < 1.6);
      }
    };
    return o;
  }
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
