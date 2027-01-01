/* The Lucky Lop: the special days, as things you do with your hands: the dandelion walk, brushing, the photo of everybody, the leaves and the lights.
   What each one is worth is in js/days.js */
(LL => {
  const { Px, R, INK, rnd, WOOD, thing } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    D = globalThis.LD,
    S = globalThis.Sim;
  const { min, max, round, floor, sin, cos, hypot, abs, random, PI } = Math,
    G = () => M.g,
    art = C.art,
    soft = art.soft,
    pic = (k, f) => W.spr('day:' + k, f),
    pick = a => a[(random() * a.length) | 0],
    btn = C.btn;
  const saybox = (who, name, t) =>
    `<div class="c-tl"><div class="nm">${who ? UI.face(who, 0.5) : ''}<b>${name}</b></div><p class="say1">${t}</p></div>`;
  const put1 = t => {
    const e = document.querySelector('#close .say1');
    if (e) e.textContent = t;
  };

  /* ---------- what grows on the lane ---------- */
  const GRN = ['#2f5d34', '#437a42', '#5f9a4a', '#8ccb5d', '#c3ea88'],
    YEL = ['#c98a12', '#e8ae1c', '#ffd02e', '#ffe25e', '#fff2a0'];
  const rosette = (p, x, y, n, k = 1) => {
    for (let i = 0; i < 9; i++) {
      const a = PI + ((i + 0.5) * PI) / 9,
        L = (17 + rnd(i, n) * 7) * k;
      for (let j = 2; j < L; j++) {
        const X = x + cos(a) * j,
          Y = y + sin(a) * j * 0.46,
          t = 1.6 * (1 - j / L) + 0.8 + (j % 5 === 2 ? 1.6 : 0);
        p.rect(X - t, Y - t * 0.5, t * 2, t + 1, GRN[j % 5 === 2 ? 1 : ((i + j) >> 2) % 2 ? 2 : 3]);
      }
      p.line(x, y, x + cos(a) * L * 0.8, y + sin(a) * L * 0.37, GRN[4]);
    }
  };
  const PLANT = {
    dandelion: (n, bare) =>
      soft(58, 52, p => {
        rosette(p, 29, 46, n);
        const l = bare ? [[-10, 13, 1]] : [[-11, 23, 0], [1, 33, 0], [12, 20, 0], ...(n % 2 ? [[18, 30, 1]] : [])];
        for (const [dx, h, clock] of l) {
          p.line(29 + dx * 0.2, 44, 29 + dx, 44 - h, '#a9cf78');
          p.line(30 + dx * 0.2, 44, 30 + dx, 44 - h, '#6fa552');
          if (clock) {
            p.oval(29 + dx, 43 - h, 5, 5, '#f4f2ea', 0.85);
            for (let i = 0; i < 9; i++) p.set(29 + dx + cos(i * 0.7) * 4.6, 43 - h + sin(i * 0.7) * 4.6, '#ffffff');
            p.oval(29 + dx, 43 - h, 1.4, 1.4, '#a58d5f');
          } else {
            p.soft([[29 + dx, 43 - h, 6, 4]], YEL, { k: 2, depth: 3, fur: 2, seed: n + dx });
            p.rect(27 + dx, 46 - h, 4, 2, GRN[1]);
          }
        }
      }),
    buttercup: n =>
      soft(52, 62, p => {
        for (const [dx, h] of [
          [-15, 32],
          [-5, 46],
          [7, 38],
          [15, 50],
          [1, 26]
        ]) {
          p.line(26 + dx * 0.15, 58, 26 + dx * 0.6, 58 - h * 0.5, GRN[1]);
          p.line(26 + dx * 0.6, 58 - h * 0.5, 26 + dx, 58 - h, GRN[2]);
          const x = 26 + dx,
            y = 57 - h;
          for (const [a, b] of [
            [-3, 0],
            [3, 0],
            [0, -3],
            [-2, 2],
            [2, 2]
          ])
            p.oval(x + a, y + b, 2.2, 1.9, '#ffe14a');
          p.rect(x - 3, y - 1, 2, 1, '#fff8b8');
          p.rect(x + 1, y - 3, 2, 1, '#fff8b8');
          p.rect(x - 1, y - 1, 2, 2, '#e0a21c');
        }
        for (const [x, y] of [
          [18, 54],
          [33, 55],
          [26, 50],
          [12, 57],
          [39, 58]
        ])
          for (const a of [-0.9, 0, 0.9]) p.line(x, y, x + sin(a) * 6, y - cos(a) * 6, GRN[2]);
      }),
    foxglove: n =>
      soft(40, 104, p => {
        p.line(20, 100, 20, 8, GRN[1]);
        p.line(21, 100, 21, 8, GRN[2]);
        for (const [x, y, a] of [
          [11, 96, 0.3],
          [30, 96, -0.3],
          [13, 90, 0.5],
          [28, 89, -0.5]
        ])
          p.soft([[x, y, 9, 3.4, a]], GRN, { k: 2, depth: 3 });
        for (let i = 0; i < 13; i++) {
          const y = 14 + i * 5.2,
            s = 0.5 + i * 0.05,
            sd = i % 2 ? 1 : -1,
            x = 20 + sd * (3 + i * 0.4);
          p.soft([[x, y, 3.2 * s + 1.4, 4 * s + 1]], ['#5a2a5e', '#8a3f86', '#b660ac', '#d98cc8', '#f3c3e4'], {
            k: 2,
            depth: 3
          });
          if (i > 4) {
            p.oval(x + sd, y + 3 * s, 2 * s, 1.4 * s, '#f7dcf0');
            p.set(x + sd, y + 3 * s, '#5a2a5e');
          }
        }
        p.oval(20, 8, 2, 3, GRN[3]);
      }),
    ivy: n =>
      soft(76, 64, p => {
        for (const [x, y, a, b] of [
          [8, 60, 22, 8],
          [22, 58, 60, 14],
          [40, 60, 52, 34],
          [60, 60, 70, 22]
        ])
          p.line(x, y, a, b, '#4a3a2c');
        for (let i = 0; i < 26; i++) {
          const x = 8 + rnd(i, n, 3) * 60,
            y = 8 + rnd(i, n, 5) * 50,
            d = i % 3;
          p.oval(x, y, 4.4, 3.4, ['#1f4a30', '#2a5c39', '#35703f'][d]);
          p.oval(x - 3.4, y + 1, 2.4, 2, ['#1f4a30', '#2a5c39', '#35703f'][d]);
          p.oval(x + 3.4, y + 1, 2.4, 2, ['#1f4a30', '#2a5c39', '#35703f'][d]);
          p.line(x, y - 3, x, y + 3, '#a9cfa0');
          p.line(x - 3, y + 1, x + 3, y + 1, '#7fb07c');
        }
      }),
    sprayed: n => {
      const d = PLANT.dandelion(n),
        s = 'SPRAYED',
        w = LL.width(s) + 8;
      return soft(max(74, w + 30), 66, p => {
        p.blit(d, 0, 14);
        const x = p.w - w - 2;
        p.rect(x + w / 2 - 2, 16, 4, 48, WOOD[2]);
        p.rect(x + w / 2 - 2, 16, 1, 48, WOOD[4]);
        p.rect(x, 4, w, 17, INK);
        p.rect(x + 1, 5, w - 2, 15, '#fff6df');
        LL.text(p, s, x + 4, 8, '#c4302a');
      });
    }
  };
  const daisies = n => {
    const p = new Px(26, 14);
    for (let i = 0; i < 6; i++) {
      const x = (3 + rnd(i, n, 2) * 19) | 0,
        y = (3 + rnd(i, n, 4) * 6) | 0;
      p.line(x, y, x, y + 4, GRN[1]);
      p.rect(x - 1, y - 1, 3, 3, '#ffffff');
      p.set(x, y, '#ffd02e');
    }
    return p;
  };
  const basket = n =>
    soft(92, 62, p => {
      p.line(12, 26, 28, 5, WOOD[2]);
      p.line(13, 26, 29, 5, WOOD[3]);
      p.line(28, 5, 64, 5, WOOD[3]);
      p.line(28, 6, 64, 6, WOOD[1]);
      p.line(64, 5, 80, 26, WOOD[2]);
      p.line(63, 5, 79, 26, WOOD[3]);
      for (let i = 0; i < min(24, n * 3); i++) {
        const x = 16 + rnd(i, 7) * 60,
          y = 25 - rnd(i, 8) * min(13, n * 2);
        p.part(q => q.soft([[x, y, 8, 2.8, (rnd(i, 9) - 0.5) * 1.4]], GRN, { k: 2, depth: 3 }), GRN[0], 0.5);
        if (i % 3 === 0) p.soft([[x, y - 3, 5, 3.4]], YEL, { k: 2, depth: 3, fur: 2, seed: i });
      }
      p.rect(9, 27, 74, 30, WOOD[2]);
      for (let y = 0; y < 5; y++)
        for (let x = 0; x < 12; x++)
          p.rect(10 + x * 6 + (y % 2) * 3, 29 + y * 6, 5, 4, (x + y) % 2 ? WOOD[3] : WOOD[4]);
      p.rect(6, 24, 80, 5, WOOD[3]);
      p.rect(6, 24, 80, 1, WOOD[4]);
      p.rect(6, 28, 80, 1, WOOD[0]);
    });
  const sheep = () =>
    soft(48, 40, p => {
      p.soft([[24, 26, 19, 13]], ['#b9b3a6', '#d8d2c4', '#efeadd', '#faf7ef', '#ffffff'], { k: 3, depth: 6, fur: 4 });
      p.part(
        q => q.soft([[24, 20, 8, 11]], ['#17131d', '#2b2633', '#3b3547', '#554d63', '#6e6680'], { k: 3, depth: 5 }),
        INK,
        0.6
      );
      p.soft([[12, 14, 6, 2.6, 0.4]], ['#17131d', '#2b2633', '#3b3547', '#554d63', '#6e6680'], { k: 2, depth: 2 });
      p.soft([[36, 14, 6, 2.6, -0.4]], ['#17131d', '#2b2633', '#3b3547', '#554d63', '#6e6680'], { k: 2, depth: 2 });
      p.rect(19, 17, 3, 3, '#ffe9a8');
      p.rect(27, 17, 3, 3, '#ffe9a8');
      p.rect(20, 18, 2, 1, INK);
      p.rect(28, 18, 2, 1, INK);
    });
  /* one stretch of lane: hills, wall, verge, track. The next one joins on to it */
  const lane = (w, h, i, se) => {
    const p = new Px(w, h),
      X = x => i * w + x,
      wy = round(h * 0.4),
      gy = wy + 18,
      ty = round(h * 0.86),
      H = (x, a, b, c) => sin(x / a + c) * b + sin(x / (a * 0.43) + c * 2) * b * 0.4;
    const k = LL.Weather.now().k,
      fine = k === 'sun' || k === 'hot';
    LL.Weather.sky(p, w, round(h * 0.4), k);
    if (fine) {
      p.rect(0, 0, w, h, '#a9dcf5');
      p.rect(0, round(h * 0.16), w, h, '#c4e8f8');
      p.rect(0, round(h * 0.27), w, h, '#dff3fb');
    }
    for (const [a, b, s] of [
      [0.14, 0.1, 1],
      [0.55, 0.17, 1.3],
      [1.2, 0.08, 1.1],
      [1.9, 0.15, 1.4],
      [2.5, 0.1, 1]
    ]) {
      const cx = a * w - i * w,
        cy = b * h;
      for (const [u, v, r] of [
        [0, 0, 18],
        [-18, 4, 12],
        [18, 4, 13],
        [32, 6, 8]
      ])
        p.oval(cx + u * s, cy + v * s, r * s, r * 0.45 * s, '#ffffff', fine ? 0.92 : 0.5);
    }
    for (let x = 0; x < w; x++) {
      const a = round(h * 0.25 + H(X(x), 90, 9, 1)),
        b = round(h * 0.32 + H(X(x), 60, 6, 4));
      p.rect(x, a, 1, h, '#9cc3a8');
      if ((X(x) >> 2) % 3 === 0) p.set(x, a + 3 + rnd(X(x), 2) * 12, '#86b096');
      p.rect(x, b, 1, h, ((X(x) / 46) | 0) % 2 ? '#8fc06a' : '#83b661');
      p.set(x, b, '#a5d17f');
    }
    const st = ['#4d4a59', '#6e6a75', '#8f8a8c', '#afa8a0', '#cdc4b4'];
    p.rect(0, wy - 7, w, 28, st[0]);
    for (let y = 0; y < 3; y++) {
      let x = -((i * w + y * 9) % 19),
        n = 0;
      while (x < w) {
        const q = 13 + ((rnd(X(x) | 0, y, 5) * 12) | 0),
          t = 1 + ((rnd(X(x) | 0, y, 9) * 3) | 0);
        p.rect(x, wy + 1 + y * 7, q - 1, 6, st[t]);
        p.rect(x, wy + 1 + y * 7, q - 1, 1, st[min(4, t + 1)]);
        p.rect(x, wy + 6 + y * 7, q - 1, 1, st[t - 1]);
        x += q;
        n++;
      }
    }
    for (let x = -((i * w) % 11), n = 0; x < w; n++) {
      const q = 9 + ((rnd(X(x) | 0, 77) * 5) | 0);
      p.rect(x, wy - 8, q - 1, 8, st[3]);
      p.rect(x, wy - 8, q - 1, 2, st[4]);
      p.rect(x + q - 2, wy - 6, 1, 6, st[1]);
      x += q;
    }
    LL.grass(p, se, 0, gy, w, ty - gy);
    for (let k = 0; k < w / 7; k++) {
      const x = k * 7 + rnd(k, i, 31) * 6,
        y = gy + 4 + rnd(k, i, 32) * 5;
      for (let b = 0; b < 5; b++)
        p.line(x + b * 2, y + 4, x + b * 2 + (rnd(b, k, i) - 0.5) * 7, y - 7 - rnd(b, k, i + 4) * 9, GRN[1 + (b % 3)]);
    }
    p.rect(0, ty, w, h - ty, '#b8a07c');
    p.rect(0, ty, w, 2, '#8f7a5a');
    for (let k = 0; k < w / 3; k++) {
      const x = rnd(k, i, 41) * w,
        y = ty + 3 + rnd(k, i, 42) * (h - ty - 4);
      p.rect(x, y, 3 + rnd(k, 43) * 3, 2, k % 3 ? '#cdb892' : '#9f8864');
    }
    for (let k = 0; k < w / 5; k++) {
      const x = k * 5 + rnd(k, i, 44) * 4;
      p.line(x, ty + 1, x + (rnd(k, i, 45) - 0.5) * 5, ty - 5 - rnd(k, i, 46) * 5, GRN[1 + (k % 3)]);
    }
    return p;
  };
  P.walk = async () => {
    const g = G(),
      se = ['spring', 'summer', 'autumn', 'winter'][S.season(g.day)],
      v = { i: 0, off: 0, got: 0, gone: {}, fly: [], t: 0, wob: {}, n: 0, say: D.WALKSAY.hello },
      KIND = [
        ['dandelion', 'buttercup', 'dandelion', 'dandelion'],
        ['dandelion', 'foxglove', 'dandelion', 'ivy', 'dandelion'],
        ['sprayed', 'dandelion', 'buttercup', 'dandelion', 'dandelion']
      ];
    /* where each plant is: spread along the verge, never under a button */
    const spots = KIND.map((l, i) => {
      const o = l.map((k, j) => ({ k, id: i * 10 + j, n: (g.day * 7 + i * 5 + j * 3) % 97 }));
      const sh = o
        .map((e, j) => [S.hash(g.seed, g.day, 300 + i * 10 + j), e])
        .sort((a, b) => a[0] - b[0])
        .map(x => x[1]);
      return sh.map((e, j) => ({
        ...e,
        fx: (j + 0.5 + (S.hash(g.seed, g.day, 340 + i * 10 + j) - 0.5) * 0.5) / sh.length,
        fy: S.hash(g.seed, g.day, 370 + i * 10 + j)
      }));
    });
    const say = t => {
        v.say = t;
        put1(t);
      },
      last = () => v.i === 2,
      ui = () =>
        saybox('brenda', 'Brenda', v.say) +
        `<div class="c-br">${btn('on', last() ? WORDS.days.headBack : WORDS.days.walkOn, v.i || v.got ? '' : 'soft')}</div>`;
    const place = (e, i, w, h) => ({
      x: i * w + 30 + e.fx * (w - 60),
      y: e.k === 'ivy' ? h * 0.53 : h * (0.62 + e.fy * 0.2)
    });
    const spr1 = e => {
      const bare = v.gone[e.id];
      return pic(e.k + e.n + (bare ? 'x' : ''), () => PLANT[e.k](e.n, bare));
    };
    const take = (e, x, y) => {
      if (e.k === 'dandelion') {
        if (v.gone[e.id]) return;
        v.gone[e.id] = 1;
        v.got++;
        v.fly.push({ x, y: y - 26, t: 0 });
        A.play('greens');
        say(v.got === 8 ? D.WALKSAY.full : D.WALKSAY.got[v.n++ % D.WALKSAY.got.length]);
      } else {
        v.wob[e.id] = 0.5;
        A.play('no');
        say(D.WALKSAY[e.k]);
      }
    };
    const finish = async () => {
      if (v.end) return;
      v.end = 1;
      const n = v.got;
      if (!n) {
        say(D.WALKSAY.none);
        await UI.wait(1300);
      }
      await C.close(() => {
        const q = S.walkDone(g, n);
        W.min = max(W.min, g.min - 45);
        W.refresh();
        M.save();
        if (q)
          UI.toast(WORDS.days.greensForDinnersFrom(UI.low(D.NUM[q] || String(q))), {
            pic: 'basket',
            cls: 'good',
            sound: 'good'
          });
      });
    };
    const o = {
      id: 'walk',
      ui,
      act() {
        if (v.off !== v.i) return;
        const e = spots[v.i].find(e => e.k === 'dandelion' && !v.gone[e.id]);
        if (e) {
          const q = place(e, v.i, W.view.w, W.view.h);
          take(e, q.x - v.i * W.view.w, q.y);
        } else o.on.on();
      },
      back() {
        finish();
      },
      on: {
        on() {
          if (v.end || v.off !== v.i) return;
          if (last()) return finish();
          v.i++;
          A.play('step');
          say(D.WALKSAY.on[v.i - 1]);
          C.ui(ui());
        }
      },
      up(x, y) {
        if (v.end || v.off !== v.i) return;
        const { w, h } = W.view;
        let b = null,
          bd = 34;
        for (const e of spots[v.i]) {
          const q = place(e, v.i, w, h),
            c = spr1(e),
            d = hypot(max(0, abs(q.x - v.i * w - x) - 9), max(0, abs(q.y - c.height * 0.45 - y) - c.height * 0.4));
          if (d < bd) {
            bd = d;
            b = [e, q];
          }
        }
        if (b) take(b[0], b[1].x - v.i * w, b[1].y);
      },
      draw(x, w, h, t, dt) {
        if (v.off < v.i) {
          v.off = min(v.i, v.off + dt / 1.15);
          if (floor(v.off * 5) !== v.st) {
            v.st = floor(v.off * 5);
            A.play('step', 0.5);
          }
        }
        const u = v.off - floor(v.off),
          ease = floor(v.off) + u * u * (3 - 2 * u),
          ox = round(ease * w);
        for (let i = 0; i < 3; i++)
          if (i * w - ox < w && (i + 1) * w - ox > 0)
            x.drawImage(
              pic(`lane${w}x${h}${i}${se}${S.weather(g).k}`, () => lane(w, h, i, se)),
              i * w - ox,
              0
            );
        if (ox > w * 0.2 && ox < w * 1.9) {
          const c = pic('sheep', sheep),
            Y = round(h * 0.4 - 8 - 24 + (sin(t * 1.4) > 0.3 ? 2 : 0));
          x.save();
          x.beginPath();
          x.rect(0, 0, w, round(h * 0.4) - 8);
          x.clip();
          x.drawImage(c, round(w * 1.52) - ox, Y);
          x.restore();
        }
        C.outdoors(x, w, h, t, { sky: round(h * 0.25) });
        const L = [];
        for (let i = 0; i < 3; i++)
          for (const e of spots[i]) {
            const q = place(e, i, w, h);
            if (abs(q.x - ox - w / 2) < w / 2 + 60) L.push([q.y, e, q.x - ox]);
            if (i === round(ease))
              for (let k = 0; k < 2; k++)
                L.push([h * (0.6 + rnd(e.id, k, 9) * 0.22), null, (i + rnd(e.id, k, 8)) * w - ox, e.id + k]);
          }
        L.sort((a, b) => a[0] - b[0]);
        for (const [Y, e, X, n] of L) {
          if (!e) {
            x.drawImage(
              pic('dais' + (n % 9), () => daisies(n % 9)),
              round(X),
              round(Y - 12)
            );
            continue;
          }
          const c = spr1(e),
            wb = (v.wob[e.id] = max(0, (v.wob[e.id] || 0) - dt)),
            dx = wb ? sin(wb * 40) * 3 * wb : sin(t * 1.3 + e.id) * 0.8;
          if (e.k !== 'ivy') {
            x.fillStyle = 'rgba(20,40,24,.2)';
            x.fillRect(round(X - 17), round(Y - 3), 34, 4);
          }
          x.drawImage(c, round(X - c.width / 2 + dx), round(Y - c.height + 3));
        }
        /* a butterfly, minding its own business */
        {
          const X = ((t * 19) % (w + 80)) - 40,
            Y = h * 0.5 + sin(t * 1.9) * 16,
            c = pic('bfly' + (floor(t * 7) % 2), () => {
              const q = LL.butterfly('#ffffff'),
                p = new Px(q.w * 2, q.h * 2);
              for (let j = 0; j < p.h; j++)
                for (let i = 0; i < p.w; i++) {
                  const k = ((j >> 1) * q.w + (i >> 1)) * 4;
                  if (q.d[k + 3] && !(floor(t * 7) % 2 && (i >> 1) % 2)) {
                    const z = (j * p.w + i) * 4;
                    for (let m = 0; m < 4; m++) p.d[z + m] = q.d[k + m];
                  }
                }
              return p;
            });
          x.drawImage(c, round(X), round(Y));
        }
        const bx = 14,
          by = h - 66,
          c = pic('bask' + min(8, v.got), () => basket(min(8, v.got)));
        x.fillStyle = 'rgba(20,14,24,.26)';
        x.fillRect(bx + 8, by + 58, 78, 4);
        x.drawImage(c, bx, by);
        for (const f of v.fly) {
          f.t += dt * 2.1;
          const q = min(1, f.t),
            X = f.x + (bx + 46 - f.x) * q,
            Y = f.y + (by + 18 - f.y) * q - sin(q * PI) * 46;
          x.drawImage(
            pic('flying', () =>
              soft(30, 26, p => {
                rosette(p, 15, 22, 3, 0.55);
                p.soft([[15, 7, 6, 4]], YEL, { k: 2, depth: 3, fur: 2 });
                p.line(15, 11, 15, 20, '#a9cf78');
              })
            ),
            round(X - 15),
            round(Y - 13)
          );
        }
        v.fly = v.fly.filter(f => f.t < 1);
      }
    };
    await C.open(o);
    return o;
  };

  /* ---------- brushing: one after another, and then the pile ---------- */
  const heap = (n, ears) =>
    soft(
      150,
      92,
      p => {
        const k = min(1, n / 5),
          L = [[75, 80, 24 + 44 * k, 8 + 10 * k]];
        if (k > 0.2) L.push([75, 72 - 12 * k, 20 + 26 * k, 8 + 14 * k]);
        if (k > 0.6) L.push([75, 52 - 10 * k, 12 + 12 * k, 8 + 8 * k]);
        p.soft(L, R.silver, { k: 5, depth: 8, fur: 7, seed: 5 });
        for (let i = 0; i < n * 9; i++)
          p.set(40 + rnd(i, 3) * 70, 50 + rnd(i, 4) * 36, ['#a8743f', '#f1e6cf', '#4a4652'][i % 3], 0.7);
        if (ears) {
          for (const s of [-1, 1]) p.soft([[75 + s * 11, 24, 5, 14, s * 0.2]], R.silver, { k: 3, depth: 5, fur: 4 });
          p.rect(67, 42, 4, 4, INK);
          p.rect(79, 42, 4, 4, INK);
          p.rect(73, 49, 4, 2, '#e58a9a');
        }
      },
      null
    );
  P.brush = async (ids, day) => {
    const g = G(),
      list = ids.map(id => S.rabbit(g, id)).filter(Boolean),
      NEED = 5,
      v = { i: 0, n: 0, run: 0, fluff: [], hand: null, love: [], pile: 0, tap: 0, end: 0, say: '', done: [] };
    if (!list.length) return;
    const r = () => list[v.i],
      line = k => S.say((D.BRUSH[r().trait] || D.BRUSH.cuddly)[k], r()),
      say = t => {
        v.say = t;
        put1(t);
      };
    const start = () => {
      v.n = 0;
      v.run = 0;
      v.fin = 0;
      v.say = v.i ? WORDS.days.nextName(r().name) : S.say(WORDS.days.slowlyTheWayThe, r());
      C.ui(ui());
    };
    const ui = () =>
      v.end
        ? saybox('', WORDS.days.brushingDay, v.say) + `<div class="c-br">${btn('bye', WORDS.days.clearItUp)}</div>`
        : saybox('', r().name, v.say) +
          `<div class="c-br">${v.fin ? btn('next', v.i < list.length - 1 ? 'Next: ' + list[v.i + 1].name : day ? WORDS.days.thatIsEverybody : WORDS.days.allDone) : btn('stroke', 'Brush')}</div><div class="c-bl">${btn('stop', v.done.length || v.n ? WORDS.days.stopThere : WORDS.days.notNow, 'soft')}</div>`;
    const groom = (d, x, y) => {
      if (v.fin || v.end) return;
      v.run += d;
      if (v.run < 90) return;
      v.run = 0;
      v.n++;
      A.play('bristle');
      const m = S.moult(g) ? 3 : 2;
      for (let i = 0; i < m; i++)
        v.fluff.push({
          x,
          y,
          vx: -30 + random() * 60,
          vy: -34 - random() * 26,
          t: 0,
          n: (1 + random() * 5) | 0,
          c: r().coat.body
        });
      if (v.n === 2) say(line(0));
      if (v.n >= NEED) {
        v.fin = 1;
        v.pile++;
        const knot = S.brushed(g, r(), day);
        v.done.push(r());
        for (let i = 0; i < 3; i++) v.love.push({ x: -20 + random() * 40, t: -i * 0.25 });
        say(knot ? S.say(WORDS.days.theBrushHasStopped, r()) : line(1));
        A.play(knot ? 'no' : 'good');
        if (knot) v.knot = r().id;
        C.ui(ui());
      }
    };
    const leave = async () => {
      if (v.shut) return;
      v.shut = 1;
      await C.close(() => {
        if (day) {
          if (v.done.length) S.brushDay(g);
        }
        W.min = max(W.min, g.min - 45);
        W.refresh();
        M.save();
        if (day && v.done.length)
          UI.toast(
            S.tool(g, 'brush') === true && g.toolLast === g.day
              ? WORDS.days.theSoftBrushIs
              : WORDS.days.everybodyIsASize,
            { pic: 'brush', cls: 'good' }
          );
        else if (v.done.length) UI.toast(S.say(WORDS.days.nFeelsLighter, v.done[0]), { pic: 'brush', cls: 'good' });
      });
      if (v.knot && S.rabbit(g, v.knot) && S.rabbit(g, v.knot).sign) P.treat(v.knot, 1);
    };
    const o = {
      id: 'brush',
      inside: 1,
      ui,
      state: v,
      act() {
        v.end ? leave() : v.fin ? o.on.next() : o.on.stroke();
      },
      back() {
        v.end || !v.done.length ? leave() : o.on.stop();
      },
      on: {
        stroke() {
          v.tap = 0.4;
          groom(95, C.cx + 26, C.cy);
        },
        next() {
          if (v.i < list.length - 1) {
            v.i++;
            A.play('hop');
            start();
          } else if (day && v.done.length > 1) {
            v.end = 1;
            v.say = pick([WORDS.days.thatIsAnotherWhole, WORDS.days.ivyHasLookedAt]);
            A.play('trophy');
            C.ui(ui());
          } else leave();
        },
        stop() {
          leave();
        },
        bye() {
          leave();
        }
      },
      down(x, y) {
        v.hand = [x, y];
      },
      move(x, y, dx, dy) {
        v.hand = [x, y];
        if (abs(x - C.cx) < 110 && y > C.cy - 150 && y < C.cy + 40) groom(hypot(dx, dy), x, y);
      },
      up(x, y, tap) {
        v.hand = null;
        if (tap && abs(x - C.cx) < 110) {
          v.tap = 0.4;
          groom(95, x, y);
        }
      },
      draw(x, w, h, t, dt) {
        const sc = round((h / 60) * 10) / 10,
          cx = (C.cx = round(w / 2 - 10)),
          by = h - 28;
        C.cy = by - 38;
        v.tap = max(0, v.tap - dt);
        C.room(
          x,
          pic(`brush${w}x${h}`, () => {
            const p = art.room(w, h, { fy: round(h * 0.43), wx: w - 111 });
            p.oval(cx, by - 8, 150, 38, '#3f6a5a');
            p.oval(cx, by - 12, 150, 38, '#567f6d');
            p.oval(cx, by - 12, 140, 33, '#6b9a84');
            p.oval(cx, by - 12, 134, 30, '#567f6d');
            return p;
          }),
          w,
          { fy: round(h * 0.43), wx: w - 111 },
          t
        );
        if (v.end) {
          const c = pic('heap6', () => heap(6, 1));
          C.sit(x, c, cx, by, 3);
          const q = C.big(
            ['ivy', floor(t / 2.6) % 3 === 1 ? 'front' : 'side', 0, floor(t * 0.95) % 2 ? { breath: 1.6 } : {}],
            round(sc * 0.8 * 10) / 10
          );
          C.sit(x, q, cx + 126, by + 4, sc * 0.8, 0);
          return;
        }
        if (v.pile) {
          const c = pic('heap' + v.pile, () => heap(v.pile));
          C.sit(x, c, max(80, cx - 170), by + 6, 2.4);
        }
        const br = floor(t * 0.95) % 2 ? { breath: 1.6 } : {},
          on = v.hand || v.tap,
          pose = v.fin ? 'loaf' : 'front',
          q = v.fin
            ? { eyes: 'happy', ...br }
            : v.n >= 2 && on
              ? { eyes: 'half', ...br }
              : floor(t * 8) % 31 === 0
                ? { eyes: 'shut' }
                : br;
        C.sit(x, C.big([r().coat, pose, 0, q], sc), cx, by - 2, sc);
        const hd = v.hand || (v.tap ? [cx + sin(t * 9) * 16, by - sc * 26] : null);
        if (hd && !v.fin) {
          const { look } = LL.Main,
            { skin } = LL.me(look),
            [px, py] = art.HAND.BRUSH;
          x.drawImage(
            W.spr('close:brushing' + skin.join() + look.on.top, () => art.brushing(skin, LL.cut(look.on.top))),
            round(hd[0] - px),
            round(hd[1] - py)
          );
        }
        for (const f of v.fluff) {
          f.t += dt;
          f.x += (f.vx + sin(f.t * 3 + f.n) * 14) * dt;
          f.y += f.vy * dt;
          f.vy += 34 * dt;
          x.globalAlpha = max(0, min(1, 2.6 - f.t));
          x.drawImage(
            pic('fl' + f.n + f.c, () =>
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
                    R[f.c] || R.silver,
                    { k: 4, depth: 5, fur: 4, seed: f.n }
                  ),
                null
              )
            ),
            round(f.x - 13),
            round(f.y - 10)
          );
          x.globalAlpha = 1;
        }
        v.fluff = v.fluff.filter(f => f.t < 2.6);
        for (const e of v.love) {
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
            round(by - sc * 34 - e.t * 34)
          );
          x.globalAlpha = 1;
        }
        v.love = v.love.filter(e => e.t < 1.6);
      }
    };
    v.say = S.say(WORDS.days.slowlyTheWayThe, r());
    await C.open(o);
    return o;
  };

  /* ---------- a photo of everybody ---------- */
  const OFF = {
    greedy: 'eat',
    digger: 'eat',
    shy: 'back',
    cuddly: 'flop',
    zoomy: 'hop1',
    thinker: 'stand',
    bossy: 'back',
    clumsy: 'flop',
    messy: 'wash',
    chatty: 'side'
  };
  /* where they sit: the small ones on the bales, Ivy in the middle of the front */
  const seats = (n, w, h) => {
    const back = (n - 1) >> 1,
      front = n - back,
      L = [],
      row = (m, y, k) => {
        for (let i = 0; i < m; i++)
          L.push([w * (0.47 + (m > 1 ? (i / (m - 1) - 0.5) * min(0.6, m * 0.145) : 0)), y, k]);
      };
    row(back, h * 0.6, 0);
    row(front, h * 0.86, 1);
    const mid = back + (front >> 1),
      iv = L.splice(mid, 1)[0];
    return [iv, ...L];
  };
  const lawn = (w, h, se, n, k) => {
    const p = new Px(w, h),
      hy = round(h * 0.3);
    LL.Weather.sky(p, w, hy + 10, k);
    for (let x = -10, i = 0; x < w + 20; i++) {
      p.blit(LL.bush(se, i % 5, 15), x, hy - 22 + (i % 2) * 2);
      x += 27;
    }
    LL.grass(p, se, 0, hy + 8, w, h - hy - 8);
    const by = round(h * 0.6),
      back = (n - 1) >> 1,
      W0 = min(0.6, back * 0.145) * w + 70;
    if (back)
      for (let x = w * 0.47 - W0 / 2, i = 0; x < w * 0.47 + W0 / 2 - 10; x += 46, i++)
        p.blit(
          soft(50, 40, q => {
            q.rect(1, 6, 48, 32, '#d5a946');
            q.rect(1, 6, 48, 9, '#f0cf73');
            for (let k = 0; k < 130; k++)
              q.rect(1 + rnd(k, i, 1) * 45, 6 + rnd(k, i, 2) * 30, 4, 1, rnd(k, i, 3) > 0.5 ? '#b5842f' : '#fae39d');
            q.rect(13, 6, 2, 32, '#ee4630');
            q.rect(35, 6, 2, 32, '#ee4630');
          }),
          round(x),
          by - 13
        );
    const f = LL.Grow.bunting(162);
    for (let x = -30; x < w; x += 160) p.blit(f, x, 4);
    return p;
  };
  /* a finished one, for the wall and the scrapbook */
  /* the newest one, small, in a frame on the office wall */
  LL.groupFrame = rec => {
    const q = LL.groupPic(rec, 150, 96, 0),
      p = new LL.Px(30, 22),
      o = 1;
    p.rect(0, 0, 30, 22, LL.INK || '#17131d');
    p.rect(o, o, 28, 20, '#c98f3f');
    p.rect(o, o, 28, 1, '#f0cf73');
    p.rect(2, 2, 26, 18, '#17131d');
    const s = q.canvas ? q.canvas() : q,
      c = document.createElement('canvas');
    c.width = 24;
    c.height = 16;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingEnabled = true;
    x.imageSmoothingQuality = 'high';
    x.drawImage(s, 0, 0, s.width, s.height, 0, 0, 24, 16);
    const d = x.getImageData(0, 0, 24, 16).data,
      hx = n => n.toString(16).padStart(2, '0');
    for (let j = 0; j < 16; j++)
      for (let i = 0; i < 24; i++) {
        const k = (j * 24 + i) * 4;
        p.rect(3 + i, 3 + j, 1, 1, '#' + hx(d[k]) + hx(d[k + 1]) + hx(d[k + 2]));
      }
    return p;
  };
  LL.groupPic = (rec, w = 150, h = 96, frame = 1) => {
    const p = lawn(
        w,
        h,
        ['spring', 'summer', 'autumn', 'winter'][S.season(rec.day)],
        rec.l.length,
        S.weather(W.g, rec.day).k
      ),
      L = seats(rec.l.length, w, h),
      sc = min(1, w / (rec.l.length > 6 ? 200 : 170));
    rec.l
      .map((e, i) => [e, L[i]])
      .sort((a, b) => a[1][1] - b[1][1] || (a[0].near ? 1 : 0))
      .forEach(([e, [x, y]]) => {
        const q = LL.rabbit(e.coat, e.p, (e.coat === 'ivy' ? 1.15 : 0.92) * sc * (e.near ? 1.9 : 1), e.o || {});
        p.blit(q, x - q.w / 2, y - q.h + 2 + (e.near ? h * 0.12 : 0));
      });
    if (!frame) return p;
    const f = new Px(w + 8, h + 8);
    f.rect(0, 0, w + 8, h + 8, '#fffaf0');
    f.blit(p, 4, 4);
    return f.outline(INK);
  };
  P.groupPhoto = async () => {
    const g = G(),
      all = [{ id: 'ivy', name: 'Ivy', coat: 'ivy', trait: 'bossy' }, ...S.photoList(g).slice(0, 9)],
      se = ['spring', 'summer', 'autumn', 'winter'][S.season(g.day)],
      v = {
        left: 3,
        rus: 2,
        near: 0,
        shot: null,
        best: null,
        say: WORDS.days.threeGoesWaitUntil,
        b: all.map((r, i) => ({ r, p: 'front', t: 0.6 + i * 0.3, blink: 0 }))
      };
    const say = t => {
        v.say = t;
        put1(t);
      },
      looking = b => b.p === 'front' && !b.blink,
      ui = () =>
        saybox('', 'Everybody', v.say) +
        (v.shot
          ? `<div class="c-br">${v.left ? btn('again', `${WORDS.days.tryAgain}<small>${WORDS.days.leftLeft(v.left)}</small>`, 'soft') : ''}${btn('keep', v.best && v.best.n > v.shot.n ? WORDS.days.keepTheBetterOne : WORDS.days.keepThisOne)}</div>`
          : `<div class="c-br">${btn('rustle', WORDS.days.rustleABag, 'soft').replace('<button', v.rus ? '<button' : '<button disabled')}${btn('take', WORDS.days.takeIt)}</div><div class="c-bl">${btn('stop', WORDS.days.leaveIt, 'soft')}</div>`);
    const shift = b => {
      if (v.rustled > 0) {
        b.p = 'front';
        b.t = v.rustled + random() * 0.5;
        return;
      }
      if (random() < 0.5) {
        b.p = 'front';
        b.t = 1 + random() * 1.7;
      } else {
        b.p = random() < 0.5 ? OFF[b.r.trait] || 'side' : pick(['side', 'wash', 'stand', 'back', 'loaf']);
        b.t = 0.9 + random() * 1.5;
        b.flip = random() < 0.5;
      }
    };
    const take = () => {
      if (v.shot) return;
      v.left--;
      A.play('photo');
      M.flash = 1;
      const l = v.b.map(b => ({
          n: b.r.name,
          coat: b.r.coat,
          p: b.p,
          look: looking(b) ? 1 : 0,
          ...(b.blink ? { o: { eyes: 'shut' } } : {}),
          ...(b.r.id === 'ivy' && v.near ? { near: 1 } : {})
        })),
        n = l.filter(e => e.look).length;
      v.shot = { l, n };
      if (!v.best || n > v.best.n) v.best = v.shot;
      const N = l.length,
        miss = l.filter(e => !e.look);
      C.ui('');
      setTimeout(() => {
        if (C.on !== o) return;
        v.say = v.near
          ? WORDS.days.itIsMostlyIvy
          : n === N
            ? WORDS.days.everybodyAllOfThem
            : miss.length === 1
              ? l.find(e => !e.look).o
                ? WORDS.days.blinkedN(miss[0].n)
                : WORDS.days.everybodyButN(miss[0].n)
              : WORDS.days.ofLookingAB(
                  (D.NUM[n] || String(n)).replace(/^./, c => c.toUpperCase()),
                  D.NUM[N] || N
                );
        if (n === N) A.play('trophy');
        C.ui(ui());
      }, 500);
    };
    const leave = async rec => {
      if (v.shut) return;
      v.shut = 1;
      await C.close(() => {
        if (rec) {
          S.photoDone(g, rec.l);
          W.min = max(W.min, g.min - 30);
        }
        W.refresh();
        M.save();
        if (rec) UI.toast(WORDS.days.oneForTheWall, { pic: 'photo', cls: 'good' });
      });
    };
    const o = {
      id: 'photo',
      ui,
      state: v,
      act() {
        v.shot ? o.on.keep() : take();
      },
      back() {
        leave(null);
      },
      on: {
        take,
        again() {
          v.shot = null;
          v.rustled = 0;
          if (v.near) {
            v.near = 0;
          }
          say(pick([WORDS.days.rightEverybodyBack, WORDS.days.onceMore]));
          C.ui(ui());
        },
        keep() {
          leave(v.best);
        },
        stop() {
          leave(null);
        },
        rustle() {
          if (!v.rus) return;
          v.rus--;
          A.play('greens');
          v.rustled = 1.5;
          for (const b of v.b) b.t = random() * 0.35;
          if (!v.rus) {
            v.come = 1.1;
            say(WORDS.days.ivyWouldLikeTo);
          } else say(WORDS.days.everyEarInThe);
          C.ui(ui());
        }
      },
      draw(x, w, h, t, dt) {
        const L = seats(all.length, w, h),
          sc = round(min(2.3, w / (all.length > 7 ? 270 : 235)) * 10) / 10;
        x.drawImage(
          pic(`lawn${w}x${h}${se}${S.weather(g).k}${all.length}`, () => lawn(w, h, se, all.length, S.weather(g).k)),
          0,
          0
        );
        C.outdoors(x, w, h, t, { sky: round(h * 0.2) });
        v.rustled = max(0, (v.rustled || 0) - dt);
        if (v.come > 0 && !v.shot && (v.come -= dt) <= 0) v.near = 1;
        if (!v.shot)
          for (const b of v.b) {
            b.blink = max(0, b.blink - dt);
            if ((b.t -= dt) <= 0) shift(b);
            if (b.p === 'front' && random() < dt * 0.16) b.blink = 0.16;
          }
        v.b
          .map((b, i) => [b, L[i]])
          .sort((a, b) => a[1][1] - b[1][1] || (a[0].r.id === 'ivy' ? 1 : 0))
          .forEach(([b, [X, Y]]) => {
            const iv = b.r.id === 'ivy',
              near = iv && v.near,
              s = round((iv ? 1.25 : 1) * sc * (near ? 1.9 : 1) * 10) / 10,
              c = C.big(
                [
                  b.r.coat,
                  near ? 'front' : b.p,
                  0,
                  b.blink ? { eyes: 'shut' } : v.rustled > 0 && b.p === 'front' && floor(t * 6) % 2 ? { twitch: 1 } : {}
                ],
                s
              );
            C.sit(x, c, X, Y + (near ? h * 0.13 : 0), s, b.flip && b.p !== 'front');
          });
        if (v.shot) {
          x.strokeStyle = '#fffaf0';
          x.lineWidth = 12;
          x.strokeRect(6, 6, w - 12, h - 12);
        } else {
          x.fillStyle = 'rgba(255,255,255,.75)';
          for (const [a, b, c, d] of [
            [16, 44, 18, 2],
            [16, 44, 2, 14],
            [w - 34, 44, 18, 2],
            [w - 18, 44, 2, 14],
            [16, h - 22, 18, 2],
            [16, h - 34, 2, 14],
            [w - 34, h - 22, 18, 2],
            [w - 18, h - 34, 2, 14]
          ])
            x.fillRect(a, b, c, d);
        }
      }
    };
    await C.open(o);
    return o;
  };

  /* ---------- the lights ---------- */
  const BULB = {
      w: ['#ffe9a8', '#fff8dc', '#ffd98a'],
      r: ['#ff5a45', '#ffb3a3', '#ff5a45'],
      g: ['#5fd06a', '#c8f5c4', '#5fd06a'],
      b: ['#5cb8ff', '#d2ecff', '#5cb8ff'],
      y: ['#ffd400', '#fff3a0', '#ffd400'],
      p: ['#ff8fc0', '#ffdcea', '#ff8fc0']
    },
    BK = Object.keys(BULB),
    NB = 12;
  const hang = (i, w, sag = 1) => [(w * i) / (NB - 1), sin((i / (NB - 1)) * PI * 3) ** 2 * 5 * sag];
  P.lights = async () => {
    const g = G(),
      v = {
        c: Array(NB)
          .fill('')
          .map((_, i) => BK[[0, 1, 4, 2][i % 4]]),
        on: 0,
        t0: 0,
        say: WORDS.days.tapABulbTo
      };
    const set = f => {
        v.c = v.c.map((_, i) => f(i));
        A.play('tap');
      },
      ui = () =>
        saybox('', WORDS.days.theLights, v.say) +
        `<div class="c-br">${v.on ? btn('done', WORDS.days.leaveThemOn) : btn('on', WORDS.days.switchOn)}</div>` +
        (v.on
          ? ''
          : `<div class="c-bl">${btn('warm', WORDS.days.allWhite, 'soft')}${btn('mix', WORDS.days.everyColour, 'soft')}${btn('two', WORDS.days.redAndGreen, 'soft')}</div>`),
      at = (i, w, h) => {
        const W1 = min(w - 60, 330),
          [a, b] = hang(i, W1, 2);
        return [(w - W1) / 2 + a, h * 0.34 + b];
      };
    const leave = async ok => {
      if (v.shut) return;
      v.shut = 1;
      await C.close(() => {
        if (ok) {
          S.lightsDone(g, v.c.join(''));
          W.min = max(W.min, g.min - 30);
          UI.toast(WORDS.days.theyWillBeOn, { pic: 'star', cls: 'good' });
        }
        W.refresh();
        M.save();
      });
    };
    const o = {
      id: 'lights',
      inside: 1,
      ui,
      state: v,
      act() {
        v.on ? leave(1) : o.on.on();
      },
      back() {
        leave(v.on);
      },
      on: {
        warm() {
          set(() => 'w');
        },
        mix() {
          set(i => BK[(i * 5 + 1) % BK.length]);
        },
        two() {
          set(i => (i % 2 ? 'r' : 'g'));
        },
        on() {
          v.on = 1;
          v.t0 = C.t;
          A.play('trophy');
          v.say = WORDS.days.thereSomebodyInsideHas;
          C.ui(ui());
        },
        done() {
          leave(1);
        }
      },
      up(x, y) {
        if (v.on) return;
        const { w, h } = W.view;
        let b = -1,
          bd = 24;
        for (let i = 0; i < NB; i++) {
          const [X, Y] = at(i, w, h),
            d = hypot(X - x, Y + 8 - y);
          if (d < bd) {
            bd = d;
            b = i;
          }
        }
        if (b >= 0) {
          v.c[b] = BK[(BK.indexOf(v.c[b]) + 1) % BK.length];
          A.play('tap');
        }
      },
      draw(x, w, h, t) {
        const W1 = min(w - 60, 330),
          X0 = (w - W1) / 2;
        x.drawImage(
          pic(`shed${w}x${h}${JSON.stringify(g.style)}`, () => {
            const p = new Px(w, h),
              y0 = round(h * 0.34),
              pa = LL.PAINT[(g.style || {}).wall] || LL.PAINT.wood;
            p.rect(0, 0, w, h, '#141b3a');
            for (let i = 0; i < 60; i++) p.set(rnd(i, 1) * w, rnd(i, 2) * h * 0.3, i % 4 ? '#8a93c4' : '#ffffff');
            LL.planks(p, round(X0), y0, round(W1), h - y0, pa, 1, 19);
            const rf = LL.ROOF[(g.style || {}).roof] || LL.ROOF.slate;
            for (let j = 0; j < round(h * 0.24); j++)
              for (let i = -14; i < W1 + 14; i++) {
                const r = (j / 13) | 0,
                  q = (i + (r % 2) * 11 + 400) % 22;
                p.set(
                  X0 + i,
                  y0 - round(h * 0.24) + j,
                  j < 4
                    ? '#e8eff5'
                    : j % 13 === 12 || q === 0
                      ? rf[0]
                      : j % 13 === 0
                        ? rf[3]
                        : rnd(((i + (r % 2) * 11 + 400) / 22) | 0, r, 4) > 0.75
                          ? rf[1]
                          : rf[2]
                );
              }
            p.rect(X0 - 14, y0 - 1, W1 + 28, 4, rf[0]);
            const wx = round(w / 2 - 44),
              wy = round(h * 0.52);
            p.rect(wx - 4, wy - 4, 96, 70, INK);
            p.rect(wx - 3, wy - 3, 94, 68, '#f4ead2');
            p.rect(wx + 1, wy + 1, 86, 60, '#ffd98a');
            p.rect(wx + 1, wy + 1, 86, 20, '#ffe7b0');
            p.oval(wx + 44, wy + 62, 40, 12, '#e3b56a');
            p.rect(0, h - 16, w, 16, '#c9d6e6');
            p.rect(0, h - 16, w, 2, '#eef4fa');
            art.dark ? 0 : 0;
            for (let y = 0; y < h; y++)
              for (let q = 0; q < w; q++)
                if (!(q > wx && q < wx + 87 && y > wy && y < wy + 61)) p.set(q, y, '#0f1433', 0.42);
            return p;
          }),
          0,
          0
        );
        const wx = round(w / 2 - 44),
          wy = round(h * 0.52),
          look = v.on ? min(1, (t - v.t0) / 0.8) : 0;
        x.save();
        x.beginPath();
        x.rect(wx + 1, wy + 1, 86, 60);
        x.clip();
        const c = C.big(['ivy', 'front', 0, floor(t * 8) % 29 === 0 ? { eyes: 'shut' } : {}], 1.7);
        x.drawImage(c, round(wx + 44 - c.width / 2), round(wy + 70 - c.height * (0.35 + look * 0.6)));
        x.restore();
        x.fillStyle = '#f4ead2';
        x.fillRect(wx + 42, wy, 3, 62);
        x.fillRect(wx, wy + 29, 88, 3);
        x.fillStyle = '#0c1020';
        for (let i = 0; i < NB - 1; i++) {
          const [a, b] = at(i, w, h),
            [e, f] = at(i + 1, w, h),
            n = 14;
          for (let k = 0; k <= n; k++)
            x.fillRect(round(a + ((e - a) * k) / n), round(b + ((f - b) * k) / n + sin((k / n) * PI) * 3), 2, 2);
        }
        for (let i = 0; i < NB; i++) {
          const [a, b] = at(i, w, h),
            q = BULB[v.c[i]],
            lit = v.on && t - v.t0 > i * 0.09;
          if (lit) {
            x.globalCompositeOperation = 'lighter';
            const gl = pic('gl' + v.c[i], () => {
              const p = new Px(76, 76);
              for (let y = 0; y < 76; y++)
                for (let z = 0; z < 76; z++) {
                  const k = 1 - hypot(z - 38, y - 38) / 38;
                  if (k > 0) p.set(z, y, q[0], (Math.ceil(k * 6) / 6) * 0.34);
                }
              return p;
            });
            x.globalAlpha = 0.8 + sin(t * 3 + i * 2) * 0.2;
            x.drawImage(gl, round(a - 38), round(b - 28));
            x.globalAlpha = 1;
            x.globalCompositeOperation = 'source-over';
          }
          x.drawImage(
            pic('bulb' + v.c[i] + (lit ? 1 : 0), () =>
              soft(18, 24, p => {
                p.rect(6, 1, 6, 6, '#2b3350');
                const m = lit ? [q[0], q[0], q[1], '#ffffff', '#ffffff'] : ['#1a2036', q[0], q[0], q[0], q[1]];
                p.soft([[9, 14, 6, 8]], m, { k: 2, depth: 4 });
              })
            ),
            round(a - 9),
            round(b - 1)
          );
        }
      }
    };
    await C.open(o);
    return o;
  };
  /* the same lights, small, along the edge of the shed */
  const litShed = (x, cx, cy, t) => {
    const c = S.lights(G());
    if (!c) return;
    const on = W.min > 930 || W.min < 500;
    for (let i = 0; i < NB; i++) {
      const [a, b] = hang(i, 104),
        X = round(428 + a - cx),
        Y = round(90 + b - cy),
        q = BULB[c[i]] || BULB.w;
      x.fillStyle = '#2b2633';
      x.fillRect(X, Y - 1, 2, 1);
      if (on) {
        x.globalCompositeOperation = 'lighter';
        x.globalAlpha = 0.3 + sin(t * 2.4 + i * 1.7) * 0.08;
        const gl = pic('sgl' + c[i], () => {
          const p = new Px(20, 20);
          for (let y = 0; y < 20; y++)
            for (let z = 0; z < 20; z++) {
              const k = 1 - hypot(z - 10, y - 10) / 10;
              if (k > 0) p.set(z, y, q[0], (Math.ceil(k * 5) / 5) * 0.7);
            }
          return p;
        });
        x.drawImage(gl, X - 9, Y - 8);
        x.globalAlpha = 1;
        x.globalCompositeOperation = 'source-over';
      }
      x.fillStyle = q[0];
      x.fillRect(X, Y, 2, 3);
      x.fillStyle = q[1];
      x.fillRect(X, Y, 1, 1);
    }
  };

  /* ---------- in the yard ---------- */
  const PATCH = [
      [250, 452],
      [450, 402],
      [566, 428],
      [664, 408],
      [868, 306],
      [906, 462]
    ],
    PILE = [604, 402];
  const leafy = (n, big) =>
    thing(big ? 60 : 44, big ? 34 : 18, p => {
      const L = LL.SEASON.autumn.leaf;
      if (big)
        p.soft(
          [
            [30, 25, 26, 7],
            [30, 18, 17, 9]
          ],
          [L[0], L[1], L[2], L[3], L[4]],
          { k: 4, depth: 6, fur: 5 }
        );
      for (let i = 0; i < (big ? 90 : 46); i++) {
        const a = rnd(i, n, 1) * PI * 2,
          r = Math.sqrt(rnd(i, n, 2)),
          x = p.w / 2 + cos(a) * r * (p.w / 2 - 4),
          y = (big ? 22 : 9) + sin(a) * r * (big ? 9 : 6);
        p.rect(x, y, 3, 2, L[i % 5]);
        p.set(x + 1, y + 1, L[(i + 2) % 5]);
      }
    });
  const tripod = () =>
    thing(22, 38, p => {
      p.line(11, 14, 3, 36, '#3b3547');
      p.line(11, 14, 19, 36, '#3b3547');
      p.line(11, 14, 11, 34, '#554d63');
      p.rect(4, 4, 14, 10, '#2b2633');
      p.rect(4, 4, 14, 2, '#554d63');
      p.oval(11, 9, 3.4, 3.4, '#8fd6f5');
      p.rect(7, 1, 7, 4, '#3b3547');
    });
  const lightbox = () =>
    thing(30, 20, p => {
      p.rect(2, 7, 26, 12, '#b98a55');
      p.rect(2, 7, 26, 3, '#dcb079');
      for (let i = 0; i < 9; i++) p.rect(4 + i * 2.6, 3 + ((i * 5) % 4), 2, 3, BULB[BK[i % 6]][0]);
    });
  const fluffbox = () =>
    thing(32, 22, p => {
      p.soft([[16, 9, 12, 6]], R.silver, { k: 3, depth: 5, fur: 4 });
      for (let y = 0; y < 3; y++)
        for (let x = 0; x < 7; x++) p.rect(3 + x * 4 + (y % 2), 11 + y * 3, 3, 2, (x + y) % 2 ? WOOD[3] : WOOD[4]);
      p.line(20, 5, 29, 1, WOOD[3]);
      p.rect(14, 4, 8, 3, WOOD[2]);
    });
  /* on clear grass, away from everything else you can use */
  const SPOT = { brush: [640, 388], photo: [513, 308], lights: [446, 160] };
  LL.Land.special = (put, g, spr, sc) => {
    const s = g.sp && g.sp.now;
    if (g.leafpile === g.day || (s && s.k === 'leaves' && s.left.length < 6))
      put(
        spr('lpile' + (g.leafpile === g.day), () => leafy(9, 1)),
        ...PILE,
        PILE[1],
        20
      );
    if (s && !g.over) {
      if (s.k === 'leaves')
        for (const i of s.left)
          put(
            spr('lp' + i, () => leafy(i)),
            PATCH[i][0],
            PATCH[i][1],
            1
          );
      if (s.k === 'brush') put(spr('fluffb', fluffbox), ...SPOT.brush, SPOT.brush[1], 12, 20);
      if (s.k === 'photo') {
        const [x, y] = SPOT.photo,
          bale = spr('bale', () => LL.bale());
        put(bale, x - 20, y - 18, y - 18, 12, 20);
        put(bale, x + 8, y - 20, y - 20, 12, 20);
        put(spr('trip', tripod), x, y + 22, y + 22, 8, 8);
      }
      if (s.k === 'lights') put(spr('lbox', lightbox), ...SPOT.lights, 160, 10, 20);
    }
    if (S.lights(g)) {
      const was = sc.live;
      sc.live = (x, cx, cy, t) => {
        if (was) was(x, cx, cy, t);
        litShed(x, cx, cy, t);
      };
    }
  };
  const DO = {
      brush: g =>
        P.brush(
          S.brushList(g).map(r => r.id),
          1
        ),
      photo: () => P.groupPhoto(),
      lights: () => P.lights(),
      walk: () => P.walk()
    },
    invite = async k => {
      const g = G(),
        u = D.DAYS[k],
        v =
          k === 'walk'
            ? await UI.talk(
                'brenda',
                u.say,
                [
                  [u.go, u.mins + ' min'],
                  [WORDS.days.anotherDay, '', 'soft']
                ],
                { why: u.n }
              )
            : await UI.tell(u.say, [
                [u.go, u.mins + ' min'],
                [WORDS.days.anotherDay, '', 'soft']
              ]);
      if (v === 0) await DO[k](g);
    };
  P.special = P.invite = invite;
  /* the leaves: one press for each patch, or two without a proper broom. Then somebody jumps in */
  let swept = {};
  const sweep = i => {
    const g = G(),
      [x, y] = PATCH[i],
      pl = W.player,
      good = S.tool(g, 'broom');
    pl.act = 'tend';
    pl.actT = 0.5;
    M.prop && M.prop('broom', 0.6);
    A.play('tidy');
    const L = LL.SEASON.autumn.leaf;
    W.sparks(x, y - 4, good ? 22 : 10, L.slice(1, 5));
    if (!good && !swept[i]) {
      swept[i] = 1;
      UI.toast(WORDS.days.theBroomHasEleven, { pic: 'broom' });
      return;
    }
    swept = {};
    const end = S.sweep(g, i);
    for (let k = 0; k < 5; k++)
      W.toss(
        W.spr('leaf1' + (k % 3), () => new Px(4, 3).rect(0, 0, 4, 3, L[1 + (k % 3)])),
        x + k * 5 - 10,
        y - 6,
        PILE[0] - 10 + k * 5,
        PILE[1] - 12,
        k ? null : () => W.puff(...PILE, 3)
      );
    W.refresh();
    if (end) jump();
    M.save();
  };
  const jump = () => {
    const g = G(),
      b = W.ivy;
    UI.toast(WORDS.days.thatIsAllOf, { pic: 'leaf', cls: 'good', sound: 'good' });
    if (!W.ivyOut || W.ivyBusy || W.ivyAway || g.ivy.lv < 1) return;
    W.ivyBusy = 1;
    b.go(PILE[0] - 46, PILE[1] + 4, 1, () => {
      b.go(PILE[0], PILE[1] + 1, 1, () => {
        W.puff(PILE[0], PILE[1] - 10, 8);
        W.sparks(PILE[0], PILE[1] - 14, 34, LL.SEASON.autumn.leaf);
        A.play('binky');
        b.pose = 'loaf';
        b.t = 14;
        W.say && W.say(PILE[0], PILE[1] - 40, 'flump', '#fff6df');
        W.hearts(PILE[0], PILE[1] - 30, 2);
        if (W.moment) W.moment(b, 'ivy');
        setTimeout(() => {
          W.ivyBusy = 0;
          UI.toast(WORDS.days.oneVeryGoodPile, { pic: 'paw' });
        }, 5200);
      });
    });
  };
  P.daySpots = (g, add) => {
    const s = S.spOn(g);
    if (s && s.k === 'leaves')
      for (const i of s.left)
        add({
          id: 'special' + i,
          at: [PATCH[i][0], PATCH[i][1] + 6],
          r: 30,
          label: WORDS.days.sweepUp,
          icon: 'leaf',
          n: s.left.length,
          do: () => sweep(i)
        });
    else if (s && SPOT[s.k])
      add({
        id: 'special',
        at: [SPOT[s.k][0], SPOT[s.k][1] + 12],
        r: 30,
        first: 1,
        label: D.DAYS[s.k].n,
        icon: D.DAYS[s.k].pic,
        do: () => invite(s.k)
      });
  };

  if (!LL.P.leaf)
    LL.P.leaf = () =>
      thing(20, 20, p => {
        const L = LL.SEASON.autumn.leaf;
        p.soft([[10, 9, 7, 6, -0.6]], L.slice(0, 5), { k: 2, depth: 4 });
        p.line(5, 14, 14, 5, L[0]);
        p.line(3, 17, 6, 13, WOOD[1]);
      });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
