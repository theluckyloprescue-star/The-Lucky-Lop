/* The Lucky Lop: digging up Willie's vegetables, and what Willie's got to say about it.
   What's in which square, and how many pebbles there are in a hole, is worked out in js/half.js. The field's in field.js, the pictures are
   in fieldart.js and halfart.js, and the words are in words/half.js */
(LL => {
  const { Px, INK, rnd } = LL,
    M = LL.Main,
    W = LL.World,
    C = LL.Close,
    UI = LL.UI,
    A = LL.Audio,
    Field = LL.Field,
    F = LL.FieldArt,
    Q = LL.halfArt,
    { say, scene, side, wait } = LL.Half.kit,
    { round, floor, ceil, min, max, sin, cos, abs, hypot, PI, random } = Math,
    S = globalThis.Sim,
    D = globalThis.LD,
    H = D.HALF,
    WORDS = globalThis.WORDS,
    ID = 'willie',
    COLS = S.PATCHW,
    ROWS = S.PATCHH,
    ALL = COLS * ROWS,
    G = () => M.g,
    pic = (k, f) => W.spr('digup:' + k, f);

  /* ---------- where it all goes ----------
     The patch is over on the right, so what's said and the buttons have the left-hand side to themselves */
  const lay = (w, h) => {
    const t = w > 550 ? 44 : 41,
      r = h > 300 ? 42 : 38,
      X = w - t * COLS - 16,
      Y = h - r * ROWS - (h > 300 ? 40 : 22);
    return {
      t,
      r,
      X,
      Y,
      W: t * COLS,
      H: r * ROWS,
      at: i => [X + (i % COLS) * t + t / 2, Y + floor(i / COLS) * r + r - 5],
      /* the heap of what you've pulled up, and the stones you've found */
      heap: [X - (w > 550 ? 74 : 66), h - (h > 300 ? 34 : 20)],
      tok: [w > 550 ? 14 : 10, h > 300 ? 152 : 118]
    };
  };
  const behind = (w, h, se, open) =>
    pic(['back', w, h, se, open].join(), () => {
      const p = new Px(w, h),
        L = lay(w, h);
      LL.grass(p, se, 0, 0, w, h);
      /* his front door, and what's parked outside it, a bit further off */
      const HX = L.X + round(L.W * 0.66),
        HY = L.Y - (h > 300 ? 46 : 42);
      F.paths(
        p,
        [
          [
            [
              [HX - 27, HY - 4],
              [HX - 34, HY + 12],
              [HX - 96, HY + 18],
              [L.X - 60, HY + 24],
              [-20, HY + 30]
            ],
            8
          ]
        ],
        se
      );
      p.oval(HX - 14, HY + 2, 78, 7, INK, 0.2);
      p.blit(F.hut(se, { open, no: WORDS.half.no }), HX - 69, HY - 122);
      const tr = F.tractor(WORDS.half.doreen, se);
      p.oval(HX - 138, HY + 1, 52, 6, INK, 0.26);
      p.blit(tr, HX - 138 - (tr.w >> 1), HY + 5 - tr.h);
      for (let i = 0; i < 30; i++) {
        const x = rnd(i, 1, 71) * w,
          y = HY + 34 + rnd(i, 2, 71) * (h - HY - 40);
        if (x > L.X - 30 && y < L.Y + L.H + 14) continue;
        const c = i % 3 ? LL.tuft(se, i % 7) : LL.flowers(se, i % 5);
        p.blit(c, round(x), round(y));
      }
      F.edging(p, L.X, L.Y, L.W, L.H, 7);
      F.soil(p, L.X, L.Y, L.W, L.H, L.r, se, 5);
      p.rect(L.X - 8, L.Y + L.H + 10, L.W + 16, 4, INK, 0.2);
      /* it's in the shade, just under the front board and down one side */
      p.rect(L.X, L.Y, L.W, 4, INK, 0.3);
      p.rect(L.X, L.Y + 4, L.W, 2, INK, 0.14);
      p.rect(L.X, L.Y, 3, L.H, INK, 0.2);
      return p;
    });
  /* where each thing lands on the heap: four, then three on top of them, and so on, and after that it only gets messier */
  const PILE = [
      [-46, 0],
      [-15, 3],
      [16, 2],
      [46, 0],
      [-31, -17],
      [1, -15],
      [31, -17],
      [-16, -33],
      [15, -33],
      [0, -49]
    ],
    pile = i => {
      const [x, y] = PILE[i % PILE.length],
        k = floor(i / PILE.length);
      return [x + (k ? (rnd(i, 1, 72) - 0.5) * 26 : 0), y - k * 9];
    };
  const pebble = n =>
    pic('peb' + n, () => {
      const p = new Px(15, 11),
        c = [
          ['#5b5866', '#8a8795', '#b3b0bb', '#cfcdd5', '#f1f0f4'],
          ['#6a5a50', '#948272', '#b9a892', '#d6c9b3', '#f3ecdc'],
          ['#4f5a68', '#76869a', '#9fb0c2', '#c4d1dc', '#eef4f8']
        ][n];
      p.soft([[7.5, 5.6, 5.4, 3.7, (n - 1) * 0.2]], c, { depth: 3, seed: n });
      return p.outline(INK);
    });
  const PEB = [
    [[0, 1]],
    [
      [-8, 1],
      [8, 2]
    ],
    [
      [-12, 1],
      [0, 5],
      [12, 0]
    ]
  ];
  /* the corners round the square you're on */
  const brackets = (x, X, Y, a, b, c) => {
    const l = 9;
    for (const [d, k] of [
      [2, INK],
      [0, c]
    ])
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ]) {
        const px = X + u * a,
          py = Y + v * b;
        x.fillStyle = k;
        x.fillRect(round(px - (u ? l : 0) - (u ? 0 : 0) - d / 2), round(py - (v ? 2 : 0) - d / 2), l + d, 2 + d);
        x.fillRect(round(px - (u ? 2 : 0) - d / 2), round(py - (v ? l : 0) - d / 2), 2 + d, l + d);
      }
  };
  /* as loud as a word can be */
  const oi = () =>
    pic('oi', () => {
      const p = new Px(124, 74),
        bits = (dx, dy, c) => {
          const r = (x, y, w, h) => p.rect(x + dx, y + dy, w, h, c);
          /* the O */
          for (let j = 0; j < 58; j++) {
            const e = j < 6 ? 6 - j : j > 51 ? j - 51 : 0,
              i = max(0, abs(j - 28.5) - 13);
            if (i > 4) r(4 + e, 4 + j, 46 - e * 2, 1);
            else {
              r(4 + e, 4 + j, 16 + ceil(i) - e, 1);
              r(34 - ceil(i), 4 + j, 16 + ceil(i) - e, 1);
            }
          }
          /* the I */
          r(58, 4, 18, 58);
          /* and the ! */
          for (let j = 0; j < 38; j++) r(86 + (j >> 3), 4 + j, 20 - (j >> 3) * 2, 1);
          r(88, 47, 16, 15);
        };
      for (let i = 5; i > 0; i--) bits(i, i, '#5f1b1c');
      bits(0, 0, '#ee4630');
      const top = [],
        red = (x, y) => p.on(x, y) && p.d[(y * p.w + x) * 4] === 0xee;
      for (let x = 0; x < p.w; x++) for (let y = 1; y < p.h; y++) if (red(x, y) && !red(x, y - 1)) top.push([x, y]);
      for (const [x, y] of top) for (let j = 0; j < 3; j++) p.set(x, y + j, j ? '#ff7a58' : '#ffc0a4');
      return p.outline(INK).outline('#fff6df').outline(INK);
    });

  /* ---------- digging ----------
     it: the square your spade's in. fly: what's in the air, on its way to the heap. find: what's turned up, till you've put it away */
  const PIC = { 1: 'jar', 2: 'enamel', a: 'matchbox', b: 'spoon', cash: 'cash', watch: 'watch' };
  const game = () =>
    scene(shut => {
      const g = G(),
        m = S.half(g),
        se = D.SEASONS[S.season(g.day)],
        rows = F.ROWS[se],
        kind = i => rows[floor(i / COLS)],
        plan = S.halfPlan(g),
        /* he's had his say, so there's only the one square to do */
        last = m.end && !m.x ? plan.stones.find(i => !m.dug.includes(i)) : -1,
        v = {
          cur: last >= 0 ? last : -1,
          it: null,
          next: -1,
          fly: [],
          bits: [],
          heap: m.dug.map((i, k) => ({ i, k })),
          drop: {},
          find: null,
          oi: 0,
          sh: 0,
          z: [],
          zt: 1,
          txt: last >= 0 ? H.one[m.end] : m.dug.length ? H.near[0] : H.start
        },
        near = i => S.halfSquare(g, i).near;
      if (last < 0 && m.dug.length) v.txt = H.near[near(m.dug[m.dug.length - 1])];
      const ui = () => {
          const f = v.find;
          if (v.oi) return '';
          if (f)
            return (
              say(H.finds[f.k].t, H.finds[f.k].n) +
              side([
                C.btn('go', f.k === 'cash' || f.k === 'watch' ? WORDS.half.takeIt : WORDS.half.putItInTheTin, 'main')
              ])
            );
          return (
            say(v.txt) +
            side([C.btn('map', WORDS.half.lookAtTheMap, 'soft'), C.btn('out', WORDS.half.stopForNow, 'soft')])
          );
        },
        show = () => C.ui(ui()),
        earth = (x, y, n, up = 1) => {
          for (let i = 0; i < n; i++)
            v.bits.push({
              x: x + (random() - 0.5) * 26,
              y: y - 6 + (random() - 0.5) * 8,
              a: (random() - 0.5) * 130,
              b: -(50 + random() * 90) * up,
              l: 0.5 + random() * 0.3,
              s: 1 + floor(random() * 3),
              c: F.pal.DIRT[1 + floor(random() * 3)]
            });
        },
        start = i => {
          if (v.oi || v.find || m.dug.includes(i) || (last >= 0 && i !== last)) return;
          if (v.it) return (v.next = i);
          v.cur = i;
          v.it = { i, t: 0, hit: 0, out: 0 };
        },
        /* what was under it */
        turn = i => {
          const [x, y] = v.L.at(i),
            q = S.halfDig(g, i);
          if (!q) {
            /* it's got too late, or it's started to rain */
            const why = S.halfWhy(g);
            v.it = null;
            if (['late', 'wet'].includes(why) && !v.told) {
              v.told = 1;
              C.close(() => UI.tell(why === 'late' ? D.HALF.late : D.HALF.wet));
            }
            return;
          }
          if (q.k === 'willie') {
            /* you were so close */
            v.oi = 0.001;
            v.next = -1;
            A.play('slam');
            C.ui('');
            return;
          }
          A.play('pull');
          earth(x, y, 16, 1.2);
          v.fly.push({ i, k: v.heap.length + v.fly.length, x, y, t: 0 });
          v.drop[i] = { t: 0, n: 0, m: q.near };
          M.save();
          if (q.k) {
            v.wait = { k: q.k, t: 0.62 };
            v.next = -1;
          } else {
            v.txt = H.near[q.near];
            show();
          }
        },
        away = () => {
          const f = v.find;
          if (!f || f.up < 1) return;
          if (f.k === 'cash' || f.k === 'watch') return shut(f.k);
          v.find = null;
          v.cur = -1;
          A.play('stamp');
          v.txt = m.n < 3 && /[12]/.test(f.k) ? WORDS.half.stones(m.n) + '. ' + H.near[near(f.i)] : H.near[near(f.i)];
          show();
        },
        veg = (i, n = i) => pic(['v', kind(i), se, n % 3].join(), () => F.veg(kind(i), se, 1, n % 3)),
        pulled = i => pic(['pu', kind(i), se, i % 3].join(), () => F.pulled(kind(i), se, i % 3));
      return {
        ui,
        cls: 'mk half dig',
        help: 'half',
        draw(x, w, h, t, dt) {
          const L = (v.L = lay(w, h)),
            open = v.oi > 0 || (last >= 0 && m.end === 'half') ? 1 : 0;
          x.save();
          if (v.sh > 0 && !W.calm) x.translate(round(sin(t * 70) * v.sh), round(cos(t * 53) * v.sh * 0.6));
          v.sh = max(0, v.sh - dt * 7);
          x.drawImage(behind(w, h, se, open), 0, 0);
          /* he's asleep in there, until he isn't */
          if (!m.end && !v.oi) {
            if ((v.zt -= dt) < 0) {
              v.zt = 1.2;
              v.z.push({ x: L.X + L.W * 0.66 + 20, y: L.Y - (h > 300 ? 92 : 78), t: 0 });
            }
            for (const q of v.z) {
              q.t += dt;
              const k = q.t < 0.8 ? 0 : 1;
              x.globalAlpha = max(0, min(1, 3 - q.t));
              x.drawImage(
                pic('z' + k, () => zed(k ? 9 : 6)),
                round(q.x + sin(q.t * 2.6) * 5 + q.t * 13),
                round(q.y - q.t * 12 - k * 2)
              );
            }
            x.globalAlpha = 1;
            v.z = v.z.filter(q => q.t < 3);
          }
          if (last >= 0 && m.end === 'half') {
            /* he couldn't stop in for this */
            const c = pic('him' + (floor(t * 3) % 2), () => LL.walker(LL.who(D.PEOPLE.willie), 'd', 0, '', 0, 0));
            x.drawImage(c, round(L.X + L.W * 0.34 - c.width / 2), round(L.Y - 14 - c.height - abs(sin(t * 5)) * 3));
          }
          /* the square you're thinking about */
          if (last >= 0 && !v.it && !v.find) {
            const [a, b] = L.at(last);
            x.globalAlpha = 0.2 + 0.16 * sin(t * 5);
            x.fillStyle = '#fff2a0';
            x.fillRect(round(a - L.t / 2), round(b + 5 - L.r), L.t, L.r);
            x.globalAlpha = 1;
          }
          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
              const i = r * COLS + c,
                [X, Y] = L.at(i),
                got = m.dug.includes(i);
              if (got) {
                x.drawImage(
                  pic('hole' + (i % 5), () => F.hole(1, i % 5)),
                  round(X - 24),
                  round(Y - 26)
                );
                const q = v.drop[i],
                  stone = plan.stones.includes(i),
                  n = stone ? 0 : near(i);
                if (stone)
                  x.drawImage(
                    pic('tok1', () => Q.token(1)),
                    round(X - 19),
                    round(Y - 24)
                  );
                if (q) q.t += dt;
                for (let j = 0; j < n; j++) {
                  const [dx, dy] = PEB[n - 1][j],
                    u = q ? min(1, max(0, (q.t - 0.18 - j * 0.16) / 0.22)) : 1;
                  if (u <= 0) continue;
                  if (q && u >= 1 && q.n <= j) {
                    q.n = j + 1;
                    A.play('tick1');
                  }
                  x.drawImage(pebble((i + j) % 3), round(X + dx - 7), round(Y - 14 + dy - (1 - u) * 22));
                }
              }
            }
            for (let c = 0; c < COLS; c++) {
              const i = r * COLS + c;
              if (m.dug.includes(i)) continue;
              const [X, Y] = L.at(i),
                k = veg(i),
                it = v.it && v.it.i === i ? v.it : null,
                j = it && it.hit ? round(sin(it.t * 60) * 1.6) : 0;
              x.drawImage(
                k,
                round(X - k.width / 2 + j),
                round(Y - k.height + 6 - (it && it.hit ? (it.t - 0.3) * 14 : 0))
              );
            }
          }
          if (v.cur >= 0 && !v.find && !v.oi && (v.keys || v.it || last >= 0)) {
            const [a, b] = L.at(v.cur);
            brackets(x, a - L.t / 2 + 1, b + 6 - L.r, L.t - 2, L.r - 2, '#fff6df');
          }
          /* everything you've pulled up so far */
          for (const q of v.heap) {
            const c = pulled(q.i),
              [a, b] = pile(q.k);
            if (q.k < 4) {
              x.fillStyle = 'rgba(26,18,32,.2)';
              x.fillRect(round(L.heap[0] + a - 20), round(L.heap[1] + b - 1), 40, 4);
            }
            x.drawImage(c, round(L.heap[0] + a - c.width / 2), round(L.heap[1] + b - c.height + 6));
          }
          /* three stones, and which of them you've got */
          for (let i = 0; i < 3; i++)
            x.drawImage(
              pic('tok' + (m.n > i ? 1 : 0), () => Q.token(m.n > i ? 1 : 0)),
              L.tok[0] + i * 44,
              L.tok[1]
            );
          /* the spade goes in, and up it comes */
          const it = v.it;
          if (it && !v.oi) {
            it.t += dt * (W.calm ? 1.5 : 1.15);
            const [X, Y] = L.at(it.i),
              u = it.t,
              sp = pic('spade', Q.spade),
              dy = u < 0.3 ? -58 * (1 - (u / 0.3) ** 2) : u < 0.62 ? (u - 0.3) * 22 : 7 - (u - 0.62) * 170;
            if (u >= 0.3 && !it.hit) {
              it.hit = 1;
              A.play('dig');
              earth(X, Y, 9);
              v.sh = 1.4;
            }
            x.globalAlpha = u > 0.72 ? max(0, 1 - (u - 0.72) * 5) : 1;
            /* what's gone into the ground doesn't show */
            const sink = u < 0.3 ? 0 : u < 0.62 ? 14 : 0;
            x.drawImage(
              sp,
              0,
              0,
              sp.width,
              sp.height - sink,
              round(X + 5),
              round(Y - sp.height + 4 + dy),
              sp.width,
              sp.height - sink
            );
            x.globalAlpha = 1;
            if (u >= 0.62 && !it.out) {
              it.out = 1;
              turn(it.i);
            }
            if (u > 0.92 && v.it === it) {
              v.it = null;
              if (v.next >= 0 && !v.wait) {
                const n = v.next;
                v.next = -1;
                start(n);
              }
            }
          }
          for (const q of v.fly) {
            q.t += dt * 1.9;
            const u = min(1, q.t),
              c = pulled(q.i),
              [a, b] = pile(q.k),
              X = q.x + (L.heap[0] + a - q.x) * u,
              Y = q.y + (L.heap[1] + b - q.y) * u - sin(u * PI) * 54;
            x.drawImage(c, round(X - c.width / 2), round(Y - c.height + 6));
            if (u >= 1) {
              v.heap.push({ i: q.i, k: q.k });
              A.play('thump', 0.6);
            }
          }
          v.fly = v.fly.filter(q => q.t < 1);
          for (const b of v.bits) {
            b.l -= dt;
            b.b += 300 * dt;
            b.x += b.a * dt;
            b.y += b.b * dt;
            x.fillStyle = b.c;
            x.fillRect(round(b.x), round(b.y), b.s, b.s);
          }
          v.bits = v.bits.filter(b => b.l > 0);
          if (v.wait && (v.wait.t -= dt) < 0) {
            const k = v.wait.k;
            v.wait = null;
            v.find = { k, i: v.cur, up: 0 };
            A.play(/a|b/.test(k) && k.length === 1 ? 'page' : 'trophy');
            show();
          }
          C.outdoors(x, w, h, t, { sky: 0 });
          if (v.find) found(x, w, h, t, dt, L);
          x.restore();
          if (v.oi) {
            /* the door's open, and so is his mouth */
            v.oi += dt;
            if (v.oi > 0.34 && !v.said) {
              v.said = 1;
              v.sh = 5;
              A.play('cross');
            }
            if (v.said) {
              const c = oi(),
                u = min(1, (v.oi - 0.34) * 7),
                k = u < 1 ? 0.4 + u * 0.8 : 1;
              x.drawImage(
                c,
                round(L.X + L.W * 0.4 - (c.width * k) / 2 + (W.calm ? 0 : sin(t * 60) * max(0, 3 - v.oi * 2))),
                round(L.Y + 6 - (c.height * k) / 4),
                round(c.width * k),
                round(c.height * k)
              );
            }
            if (v.oi > 1.7 && !v.gone) {
              v.gone = 1;
              shut('willie');
            }
          }
        },
        act() {
          if (v.oi) return;
          if (v.find) return away();
          if (v.cur < 0) {
            v.cur = m.dug.length ? m.dug[m.dug.length - 1] : 0;
            v.keys = 1;
            return;
          }
          start(v.cur);
        },
        /* and for anybody with a keyboard */
        key(k) {
          const d = {
            arrowleft: [-1, 0],
            arrowright: [1, 0],
            arrowup: [0, -1],
            arrowdown: [0, 1],
            a: [-1, 0],
            d: [1, 0],
            w: [0, -1],
            s: [0, 1]
          }[k];
          if (!d || v.oi || v.find || last >= 0) return;
          if (v.it) return 1;
          v.keys = 1;
          const i = max(0, v.cur);
          v.cur = max(0, min(ROWS - 1, floor(i / COLS) + d[1])) * COLS + max(0, min(COLS - 1, (i % COLS) + d[0]));
          return 1;
        },
        back() {
          if (v.oi) return;
          if (v.find) return away();
          shut(0);
        },
        up(x, y, tap) {
          if (!tap || !v.L || v.oi) return;
          if (v.find) return away();
          const L = v.L,
            c = floor((x - L.X) / L.t),
            r = floor((y - L.Y) / L.r);
          if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return;
          v.keys = 0;
          start(r * COLS + c);
        },
        on: { go: away, out: () => shut(0), map: () => !v.it && !v.wait && shut('map') }
      };
      /* what you've found, held up to the light */
      function found(x, w, h, t, dt, L) {
        const f = v.find,
          F1 = H.finds[f.k],
          big = f.k.length > 1 || +f.k;
        f.up = min(1, f.up + dt * 1.7);
        const e = 1 - (1 - f.up) ** 3,
          c = pic('find' + f.k, Q[PIC[f.k]]),
          n = pic('note' + f.k, () => Q.note(F1.note, w > 550 ? 150 : 136)),
          gap = 8,
          all = c.width + gap + n.width,
          X = round(L.X + L.W + 8 - all),
          my = round(h * 0.56);
        x.fillStyle = `rgba(20,12,24,${(e * 0.56).toFixed(2)})`;
        x.fillRect(-8, -8, w + 16, h + 16);
        if (big) {
          /* light, going slowly round behind it */
          const cx = X + c.width / 2,
            a0 = W.calm ? 0 : t * 0.22;
          x.fillStyle = `rgba(255,226,140,${(e * 0.15).toFixed(3)})`;
          for (let k = 0; k < 10; k++) {
            const a = a0 + (k / 10) * PI * 2,
              r = 118 * e;
            x.beginPath();
            x.moveTo(cx, my);
            x.lineTo(cx + cos(a - 0.15) * r, my + sin(a - 0.15) * r);
            x.lineTo(cx + cos(a + 0.15) * r, my + sin(a + 0.15) * r);
            x.fill();
          }
        }
        x.drawImage(c, X, round(my - c.height / 2 + (1 - e) * 40 + (W.calm ? 0 : sin(t * 1.8) * 2)));
        const u = max(0, min(1, f.up * 2 - 1));
        if (u) {
          x.globalAlpha = u;
          x.drawImage(n, X + c.width + gap, round(my - n.height / 2 - (1 - u) * 14));
          x.globalAlpha = 1;
        }
        if (big)
          for (let k = 0; k < 7; k++) {
            const q = (t * 0.7 + k / 7) % 1,
              a = k * 2.4;
            x.globalAlpha = sin(q * PI) * e;
            x.fillStyle = k % 2 ? '#fff2a0' : '#ffffff';
            const sx = round(X + c.width / 2 + cos(a) * c.width * 0.56),
              sy = round(my + sin(a) * c.height * 0.5);
            x.fillRect(sx - 2, sy, 5, 1);
            x.fillRect(sx, sy - 2, 1, 5);
          }
        x.globalAlpha = 1;
        /* whatever the weather's doing, you can see what you've found */
        C.lamp = 0;
      }
    });
  /* a bit of a snore */
  const zed = n => {
    const p = new Px(n + 4, n + 4);
    p.rect(2, 2, n, 2, '#ffffff');
    p.rect(2, n, n, 2, '#ffffff');
    for (let i = 0; i < n - 2; i++) p.rect(n - i - 1 + (i ? 0 : 1), 3 + i, 2, 1, '#ffffff');
    return p.outline(INK);
  };

  /* ---------- Willie ---------- */
  const { DOOR, STAND } = Field.at;
  const face = (l, a, mood) => UI.talk(ID, l, a, { mood });
  const person = (x, y) => {
    let n = W.npc(ID);
    if (!n) n = W.person(ID, D.PEOPLE.willie, x, y, ID);
    n.brain = null;
    n.act = '';
    return n;
  };
  const walk = (n, x, y, sp) => {
    n.sp = sp;
    return Promise.race([new Promise(r => W.walk(n, x, y, r)), wait(6000)]);
  };
  /* you can feel him coming */
  const stomp = async (n, x, y, live) => {
    let on = 1;
    const at = walk(n, x, y, 132).then(() => (on = 0));
    while (on && live()) {
      A.play('thump', 0.7);
      W.quake = W.calm ? 0 : 1.2;
      W.puff(n.x, n.y, 2);
      await Promise.race([at, wait(260)]);
    }
  };
  const door = open => {
    if (Field.open === open) return;
    Field.open = open;
    W.refresh();
  };
  const row = async (g, live) => {
    const m = S.half(g),
      P = W.player,
      X = P.x - 34 < 444 ? P.x + 34 : P.x - 34;
    M.cut = 1;
    door(1);
    P.dir = 'u';
    const n = person(...DOOR);
    n.dir = 'd';
    /* watch him come */
    W.focus = n;
    await wait(420);
    await stomp(n, X, P.y + 1, live);
    if (!live()) return;
    n.x = X;
    n.y = P.y + 1;
    n.path = null;
    n.dir = X < P.x ? 'r' : 'l';
    P.dir = X < P.x ? 'l' : 'r';
    M.cut = 0;
    W.focus = null;
    const c = m.dug.length,
      out = H.out.map(l => (typeof l === 'string' ? l.replace('{n}', c) : l));
    A.play('cross');
    let v = max(
      0,
      await face(
        out,
        H.outTo.map(q => [q[0]]),
        'cross'
      )
    );
    if (!live()) return;
    await face(H.outTo[v][1], null, 'cross');
    if (!live()) return;
    v = max(0, await face(H.want, H.wantTo, 'cross'));
    if (!live()) return;
    S.halfSay(g, !v);
    M.save();
    if (!v) {
      await face(H.yes);
      return live();
    }
    await face(H.no, null, 'cross');
    if (!live()) return;
    M.cut = 1;
    W.focus = n;
    await stomp(n, ...DOOR, live);
    if (!live()) return;
    W.focus = { x: DOOR[0], y: DOOR[1] };
    W.gone(ID);
    /* once isn't enough */
    for (const k of [0, 1, 0]) {
      door(k);
      A.play(k ? 'creak' : 'slam');
      if (!k) {
        W.quake = W.calm ? 0 : 3.4;
        W.puff(DOOR[0], DOOR[1], 5);
        for (let i = 0; i < 3; i++) W.sparks(Field.at.HUT[0] - 40 + i * 40, 150, 3, ['#ad5a3e', '#c97a55', '#d5cbb6']);
      }
      await wait(k ? 700 : 520);
      if (!live()) return;
    }
    UI.toast(H.remember, {
      html: `<i class="pic" data-face="willie" data-s=".5"></i>`,
      cls: 'bad',
      sound: 'sad',
      ms: 5600
    });
    await wait(1900);
    W.focus = null;
    M.cut = 0;
    return live();
  };
  /* he's got his half, so he's off to tell somebody. There's only the goose */
  const home = async n => {
    n.brain = null;
    n.act = '';
    n.leaving = 1;
    await walk(n, ...DOOR, 60);
    if (W.npc(ID) !== n) return;
    W.gone(ID);
    door(0);
    A.play('close');
  };
  /* the middle of a square on the screen, for the checks */
  Field.square = i => lay(W.view.w, W.view.h).at(i);
  let going = 0;
  Field.dig = async () => {
    const g = G(),
      run = M.run,
      live = () => run === M.run && M.g === g && W.scene.id === ID,
      m = S.half(g);
    if (going || UI.busy() || S.halfWhy(g)) return;
    going = 1;
    try {
      for (;;) {
        /* shut the game half way through, and he'll still be stood there */
        if (m.end === 'half' && !m.x && !W.npc(ID)) {
          door(1);
          person(...STAND).dir = 'r';
        }
        const k = await game();
        if (!live()) return;
        W.refresh();
        if (k === 'map') {
          await LL.Half.map();
          if (!live()) return;
          continue;
        }
        if (k === 'willie') {
          if (!(await row(g, live))) return;
          continue;
        }
        if (k === 'cash') {
          const n = person(...STAND);
          M.save();
          await face(H.fifty);
          if (live()) home(n);
        }
        if (k === 'watch') {
          /* he's straight on to Thump, as soon as you've stopped admiring it */
          (async () => {
            await wait(2500);
            await M.quiet();
            await wait(3800);
            /* only if there's something there to read, and wherever you've got to by then */
            const at = run === M.run && M.g === g && S.halfWrote(g);
            if (at)
              UI.toast(at === 'page' ? WORDS.half.willieOnPage : WORDS.half.willieWrote, {
                pic: 'phone',
                sound: 'ping'
              });
          })();
        }
        M.save();
        return;
      }
    } finally {
      going = 0;
      if (run === M.run) M.cut = 0;
      W.focus = null;
    }
  };
  /* passing the time of day with him, once it's all over */
  Field.chat = async () => {
    const g = G(),
      m = S.half(g),
      l = H.after[m.end];
    if (!l || UI.busy()) return;
    const n = W.npc(ID),
      i = (m.said = (m.said || 0) + 1) - 1;
    if (n) {
      n.dir = W.player.x < n.x ? 'l' : 'r';
      n.act = '';
      n.bt = 3;
    }
    await face(
      l[i % l.length],
      [H.afterTo[m.end === 'half' ? 0 : 1]].map(q => [q]),
      m.end === 'all' ? 'cross' : ''
    );
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
