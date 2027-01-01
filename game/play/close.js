/* The Lucky Lop: close-ups. The view moves in and the whole screen becomes one picture you can touch:
   the advert, the waiting room, painting the sign, and time with Ivy. Each scene is an object with a draw function and a few buttons */
(LL => {
  const { Px, rnd, INK, R, COATS } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    $ = id => document.getElementById(id);
  const { hypot, min, max, round, sin, cos, floor, sqrt } = Math;
  const C = (LL.Close = { on: null, t: 0 });

  /* ---------- opening, closing, touching ---------- */
  const box = () => $('close');
  const at = e => {
    const [x, y] = UI.at(e.clientX, e.clientY),
      s = UI.view.s;
    return [x / s, y / s];
  };
  C.size = () => {
    box().style.setProperty('--s', UI.view.s + 'px');
  };
  C.put = o => {
    C.on = o;
    C.t = 0;
    o.pt = null;
    C.size();
    UI.hush();
    UI.hud(1);
    const b = box();
    b.className = 'on' + (o.cls ? ' ' + o.cls : '');
    C.ui(o.ui ? o.ui() : '');
    if (LL.Help) LL.Help.page(o);
  };
  C.ui = html => {
    box().innerHTML = html;
    UI.paint(box());
    /* a scene with little pictures of its own in the buttons paints them now, before anybody sees them */
    if (C.on && C.on.pics) C.on.pics();
    C.size();
  };
  C.clear = () => {
    C.on = null;
    const b = box();
    b.className = '';
    b.innerHTML = '';
    UI.hud(1);
  };
  /* the screen closes to black, the picture changes, and it opens again */
  C.open = async o => {
    const M = LL.Main,
      run = M.run;
    M.cut = 1;
    await M.fade(1);
    if (run !== M.run) return 0;
    C.put(o);
    await M.fade(0);
    if (run !== M.run) return 0;
    M.cut = 0;
    return 1;
  };
  C.close = async then => {
    const M = LL.Main,
      run = M.run;
    if (!C.on) return 1;
    M.cut = 1;
    await M.fade(1);
    if (run !== M.run) return 0;
    C.clear();
    then && then();
    await M.fade(0);
    if (run !== M.run) return 0;
    M.cut = 0;
    return 1;
  };
  C.act = () => {
    const o = C.on;
    if (o && o.act && !LL.Main.cut) o.act();
  };
  C.back = () => {
    const o = C.on;
    if (o && o.back && !LL.Main.cut) o.back();
  };
  C.input = () => {
    const b = box();
    b.addEventListener('pointerdown', e => {
      A.start();
      const o = C.on;
      if (!o || LL.Main.cut || e.target.closest('button,input,label')) return;
      const [x, y] = at(e);
      o.pt = { id: e.pointerId, x, y, x0: x, y0: y, t: performance.now() };
      try {
        b.setPointerCapture(e.pointerId);
      } catch (er) {
        /* fine */
      }
      o.down && o.down(x, y);
    });
    b.addEventListener('pointermove', e => {
      const o = C.on;
      if (!o || !o.pt || o.pt.id !== e.pointerId || LL.Main.cut) return;
      const [x, y] = at(e),
        q = o.pt,
        dx = x - q.x,
        dy = y - q.y,
        now = performance.now(),
        dt = max(1, now - q.t) / 1000;
      q.x = x;
      q.y = y;
      q.t = now;
      o.move && o.move(x, y, dx, dy, dt);
    });
    const up = e => {
      const o = C.on;
      if (!o || !o.pt || o.pt.id !== e.pointerId) return;
      const q = o.pt;
      o.pt = null;
      if (!LL.Main.cut) o.up && o.up(q.x, q.y, hypot(q.x - q.x0, q.y - q.y0) < 8);
    };
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
    b.addEventListener('click', e => {
      const o = C.on,
        t = e.target.closest('[data-c]');
      if (!o || !t || LL.Main.cut || t.disabled) return;
      const f = o.on && o.on[t.dataset.c];
      if (f) {
        if (t.dataset.q !== 'none') A.play('tap');
        f(t.dataset.v, t);
      }
    });
    addEventListener('resize', () => setTimeout(C.size, 30));
  };
  C.paint = (x, dt) => {
    const { w, h } = W.view,
      o = C.on;
    C.t += dt;
    x.imageSmoothingEnabled = false;
    C.lamp = 0;
    o.draw(x, w, h, C.t, dt);
    /* the light of the hour, over everybody. lamp 1: indoors, with a lamp on. 2: outdoors, with a lantern once it is dark */
    const X = LL.Weather;
    if (C.lamp === 1) X.tint(x, 0, 0, w, h, X.indoors(X.now().a));
    if (C.lamp === 2) X.lantern(x, 0, 0, w, h, w / 2, h * 0.72, w * 0.62);
  };
  const btn = (C.btn = (k, t, cls = '', v = '') =>
    `<button class="${cls}" data-c="${k}"${v !== '' ? ` data-v="${v}"` : ''}>${t}</button>`);
  C.skip = () => `<div class="c-tr">${btn('skip', 'Skip', 'soft')}</div>`;

  /* ---------- drawing helpers ---------- */
  const art = (C.art = {}),
    pic = (k, f) => W.spr('close:' + k, f);
  const soft = (art.soft = (w, h, f, line = INK) => {
    const p = new Px(w, h);
    f(p);
    if (line) p.outline(line);
    return p;
  });
  const glow = (p, cx, cy, a, b, c = '#ffd98a', k = 0.05, n = 9) => {
    for (let i = n; i > 0; i--) p.oval(cx, cy, (a * i) / n, (b * i) / n, c, k);
  };
  const dark = (p, k = 0.45, c = '#0f1433') => {
    for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, c, k);
  };
  /* the game's own letters, drawn large */
  const big = (p, s, x, y, c, f = 2) => {
    const t = new Px(LL.width(s) + 4, 14);
    LL.text(t, s, 1, 1, c);
    for (let j = 0; j < t.h; j++)
      for (let i = 0; i < t.w; i++) if (t.d[(j * t.w + i) * 4 + 3]) p.rect(x + i * f, y + j * f, f, f, c);
  };
  C.big = (k, s, lift = 0) => {
    const o = k[3] || {},
      c = pic('r:' + JSON.stringify(k[0]) + k[1] + s + JSON.stringify(o), () => LL.rabbit(k[0], k[1], s, o));
    c.lift = lift;
    return c;
  };
  const sit = (x, c, X, Y, s, flip, z = 0) => {
    const S = pic('sh' + round(s * 10), () => {
      const p = new Px(round(26 * s), round(6 * s));
      p.oval(p.w / 2, p.h / 2, p.w / 2, p.h / 2, '#120d18', 0.34);
      return p;
    });
    x.drawImage(S, round(X - S.width / 2), round(Y - S.height / 2));
    if (flip) {
      x.save();
      x.translate(round(X + c.width / 2), round(Y - z - c.height + 3 * s));
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      x.restore();
    } else x.drawImage(c, round(X - c.width / 2), round(Y - z - c.height + 3 * s));
  };
  C.sit = sit;

  const plaster = (p, x, y, w, h, c = ['#6d8a78', '#7b9a85', '#a3bfa6']) => {
    p.rect(x, y, w, h, c[1]);
    for (let i = x; i < x + w; i += 30) p.rect(i, y, 15, h, c[2], 0.32);
  };
  /* the shed, seen from the floor */
  art.room = (w, h, o = {}) => {
    const p = new Px(w, h),
      fy = o.fy || 118,
      wx = o.wx ?? w - 121;
    plaster(p, 0, 0, w, fy, o.wall);
    p.rect(0, fy - 9, w, 2, o.wall ? o.wall[0] : '#5a7565', 0.5);
    p.rect(0, fy - 7, w, 9, '#f4ead2');
    p.rect(0, fy + 1, w, 2, '#a99c84');
    LL.planks(p, 0, fy + 3, w, h - fy - 3, o.floor || ['#5a3d31', '#7d5641', '#976b4d', '#ab8061'], 0, 19);
    if (o.blind) return p;
    const y0 = max(6, fy - 90),
      v = y => y0 + y - 14;
    p.rect(wx - 4, v(14), 82, 70, '#8a6a4c');
    p.rect(wx - 2, v(16), 78, 66, '#f4ead2');
    LL.Weather.hole(p, round(wx + 2), v(20), 70, 58);
    p.rect(wx - 2, v(78), 78, 4, '#f4ead2');
    p.rect(wx - 4, v(82), 82, 4, '#8a6a4c');
    p.rect(wx + 36, v(18), 3, 62, '#f4ead2');
    p.rect(wx, v(46), 74, 3, '#f4ead2');
    p.rect(wx - 8, v(84), 90, 5, '#a87a58');
    p.rect(wx - 8, v(84), 90, 1, '#d9a463');
    return p;
  };
  /* that room, with whatever is outside its window just now. im: the painted room. o: the same fy and wx it was painted with */
  C.room = (x, im, w, o, t) => {
    const wx = round(o.wx ?? w - 121),
      fy = o.fy || 118;
    LL.Weather.view(x, wx + 2, max(6, fy - 90) + 6, 70, 58, t);
    x.drawImage(im, 0, 0);
    C.lamp = 1;
    if (!LL.Weather.sunny()) return;
    x.fillStyle = 'rgba(255,233,176,.13)';
    for (let j = 0; j < 40; j++) x.fillRect(round(wx - 40 - j * 0.9), fy + 14 + j, 66, 1);
  };
  /* somewhere outdoors: what is falling, and the light. o: see LL.Weather.over */
  C.outdoors = (x, w, h, t, o) => {
    LL.Weather.over(x, w, h, t, o);
    C.lamp = 2;
  };
  /* rain down a small window. n: which streaks */
  const rain = (art.rain = (x, X, Y, w, h, t) => {
    x.fillStyle = '#8fa6d8';
    for (let i = 0; i < 26; i++) {
      const u = (rnd(i, 5, 31) + t * (1.1 + rnd(i, 7, 31))) % 1;
      x.fillRect(round(X + rnd(i, 6, 31) * (w - 1)), round(Y + u * (h - 6)), 1, 5);
    }
  });

  /* ---------- the advert ---------- */
  const SIS = [
    { ear: 'lop', body: 'silver', head: 'charcoal', ears: 'charcoal', chest: 'cream', feet: 'cream', fur: 1 },
    { ear: 'lop', body: 'fawn', head: 'fawn', ears: 'brown', chest: 'cream', feet: 'cream', fur: 1 },
    { ear: 'lop', body: 'cream', head: 'cream', ears: 'silver', chest: 'white', feet: 'white', fur: 1 },
    { ear: 'lop', body: 'silver', head: 'silver', ears: 'charcoal', chest: 'white', feet: 'white', blaze: 1.4, fur: 1 }
  ];
  SIS.forEach((c, i) => {
    COATS['sis' + i] = c;
  });
  C.SIS = SIS;
  const screen = (art.screen = (w, h) => [
    min(w - 130, 440),
    min(h - 58, 236)
  ]); /* the computer screen, in the middle */
  art.desk = (w, h) => {
    const [SW, SH] = screen(w, h),
      p = new Px(w, h),
      x = round((w - SW) / 2),
      y = round((h - SH) / 2) - 8;
    p.rect(0, 0, w, h, '#221c33');
    for (let i = 0; i < w; i += 30) p.rect(i, 0, 15, h, '#282140');
    glow(p, w / 2, y + 84, w * 0.56, 170, '#7fb2e0', 0.035, 10);
    const d = y + SH + 14;
    p.rect(0, d, w, h - d, '#4a3226');
    p.rect(0, d, w, 2, '#8f6a4c');
    p.rect(x - 10, y - 10, SW + 20, SH + 20, '#17131d');
    p.rect(x - 7, y - 7, SW + 14, SH + 14, '#4a4658');
    p.rect(x - 5, y - 5, SW + 10, 3, '#6d6880');
    p.rect(w / 2 - 18, d - 6, 36, 9, '#33303c');
    p.rect(w / 2 - 54, d + 1, 108, 4, '#17131d');
    const m = x + SW + 24,
      my = d - 18;
    p.rect(m, my, 20, 22, INK);
    p.rect(m + 1, my + 1, 18, 20, '#ee4630');
    p.rect(m + 1, my + 1, 4, 20, '#ff8a6e');
    p.rect(m + 20, my + 5, 6, 2, INK);
    p.rect(m + 24, my + 6, 2, 9, INK);
    p.rect(m + 20, my + 14, 6, 2, INK);
    p.rect(m + 2, my + 1, 16, 2, '#6b3f28');
    return p;
  };
  art.photo = () => {
    const p = new Px(100, 78),
      one = (k, s, x, y) => {
        const r = LL.rabbit(k, 'front', s);
        p.oval(x, y - 1, 11 * s, 2.4 * s, '#120d18', 0.35);
        p.blit(r, round(x - r.w / 2), round(y - r.h + 3 * s));
      };
    p.rect(0, 0, 100, 78, '#9a9086');
    p.rect(2, 2, 96, 74, '#b8ada0');
    p.rect(2, 52, 96, 24, '#d8b65a');
    for (let i = 0; i < 60; i++)
      p.rect(2 + rnd(i, 1, 9) * 92, 52 + rnd(i, 2, 9) * 23, 4, 1, i % 2 ? '#f0d58a' : '#b08a3a');
    for (const q of [
      ['sis0', 1.05, 20, 58],
      ['sis2', 1.05, 42, 56],
      ['sis1', 1.05, 80, 58],
      ['sis3', 1.1, 28, 73],
      ['ivy', 1.45, 61, 74]
    ])
      one(...q);
    return p;
  };
  C.advert = done => {
    const O = globalThis.LD.OPEN,
      words = O.answer;
    let n = -1,
      typed = 0,
      sent = 0;
    const ui = () => {
      const { w, h } = W.view,
        [SW, SH] = screen(w, h);
      return `<div class="ad" style="left:calc(${round((w - SW) / 2)}*var(--s));top:calc(${round((h - SH) / 2) - 8}*var(--s));width:calc(${SW}*var(--s));height:calc(${SH}*var(--s))">
      <div class="bar1">${WORDS.close.smallAdsPets}</div><div class="row1"><canvas width="100" height="78"></canvas><div><p class="big">${O.ad[0]}</p><p>${O.ad[1]}</p><p>${O.ad[2]}</p><p class="soft-t">${WORDS.close.postedTonight}</p></div></div>
      <div class="row2"><p class="reply">${n < 0 ? '' : words.slice(0, typed)}<i>${words.slice(max(0, typed))}</i></p>${btn(n < 0 ? 'write' : 'send', n < 0 ? WORDS.close.writeBack : 'Send', typed < words.length && n >= 0 ? 'off' : '')}</div></div>${C.skip()}`;
    };
    const draw1 = () => {
      C.ui(ui());
    };
    const o = {
      id: 'advert',
      ui,
      pics() {
        const c = box().querySelector('.ad canvas');
        if (c) c.getContext('2d').drawImage(pic('photo', art.photo), 0, 0);
      },
      inside: 1,
      weather: 'cloud',
      draw(x, w, h, t, dt) {
        x.drawImage(
          pic(`desk${w}x${h}`, () => art.desk(w, h)),
          0,
          0
        );
        if (n >= 0 && typed < words.length) {
          n += dt * 26;
          if ((n | 0) > typed) {
            typed = min(words.length, n | 0);
            if (typed % 2) A.play('type');
            draw1();
          }
        }
      },
      act() {
        if (n < 0) o.on.write();
        else if (typed < words.length) {
          typed = words.length;
          draw1();
        } else o.on.send();
      },
      up(x, y, tap) {
        if (tap && n >= 0 && typed < words.length) {
          typed = words.length;
          draw1();
        }
      },
      on: {
        write() {
          n = 0;
          typed = 0;
          draw1();
        },
        send() {
          if (sent || typed < words.length) return;
          sent = 1;
          A.play('page');
          done();
        },
        skip: () => LL.Main.skip()
      }
    };
    o.ready = draw1;
    return o;
  };

  /* ---------- all five, on the first night ---------- */
  /* drawn high up, so the words underneath never cover them */
  art.straw = (w, h) => {
    const k = h / 271,
      p = art.room(w, h, { night: 1, fy: round(h * 0.2), wx: w + 60 }),
      cx = w / 2 - 6,
      cy = h * 0.5;
    for (let i = 0; i < 560; i++) {
      const a = rnd(i, 1, 21) * 6.283,
        d = sqrt(rnd(i, 2, 21)),
        x = cx + cos(a) * d * 206 * k,
        y = cy + sin(a) * d * 50 * k;
      p.line(
        x,
        y,
        x + rnd(i, 3, 21) * 14 - 7,
        y + rnd(i, 4, 21) * 4 - 2,
        ['#b08a3a', '#d8b65a', '#f0d58a', '#c9a24a'][i % 4]
      );
    }
    dark(p, 0.3);
    glow(p, cx, cy - 30 * k, 230 * k, 130 * k, '#ffcf7a', 0.045, 10);
    const c = LL.T.carrier(1);
    p.blit(c, round(cx - 232 * k), round(cy - 44 * k));
    p.blit(c, round(cx - 204 * k), round(cy - 30 * k));
    return p;
  };
  C.five = () => {
    const o = {
      id: 'five',
      inside: 1,
      weather: 'rain',
      draw(x, w, h, t) {
        x.drawImage(
          pic(`straw${w}x${h}`, () => art.straw(w, h)),
          0,
          0
        );
        const k = h / 271,
          cx = w / 2 - 6,
          cy = h * 0.5,
          b = floor(t * 0.9) % 2 ? { breath: 1.6 } : {},
          low = { eyes: 'half', ...b },
          big1 = round(24 * k) / 10,
          small = round(17 * k) / 10;
        for (const [r, pose, s, X, Y, e] of [
          ['sis1', 'loaf', small, -58, -22, low],
          ['sis2', 'front', small, 62, -20, low],
          ['sis0', 'loaf', small, -112, 2, low],
          ['sis3', 'loaf', small, 122, 4, { eyes: 'shut', ...b }],
          ['ivy', 'front', big1, 6, 26, b]
        ])
          sit(x, C.big([r, pose, 0, e], s), cx + X * k, cy + Y * k, s);
      },
      act() {
        /* the talking does it */
      }
    };
    return o;
  };

  /* ---------- the waiting room. The story says one thing, and then there's only the clock ---------- */
  art.waiting = (w, h) => {
    const p = new Px(w, h),
      ox = round((w - 427) / 2),
      f = round(h * 0.66),
      X = v => v + ox,
      Y = v => v + f - 158;
    p.rect(0, 0, w, f, '#8fb8c4');
    p.rect(0, 0, w, f, '#2c3f5e', 0.45);
    p.rect(0, f - 40, w, 40, '#7fa3ae', 0.5);
    p.rect(0, f - 42, w, 3, '#dfe8ec');
    p.rect(0, f - 2, w, 5, '#dfe8ec');
    for (let y = f + 3; y < h; y++)
      for (let x = 0; x < w; x++) p.set(x, y, (((x / 26) | 0) + ((y / 13) | 0)) % 2 ? '#7d8da0' : '#8b9bae');
    p.rect(X(300), Y(40), 66, 120, '#5a6b80');
    p.rect(X(303), Y(43), 60, 117, '#dfe8ec');
    p.rect(X(303), Y(43), 60, 2, '#ffffff');
    p.rect(X(320), Y(56), 26, 34, '#5a6b80');
    p.oval(X(355), Y(106), 3, 3, '#8c93a5');
    p.oval(X(214), Y(44), 17, 17, INK);
    p.oval(X(214), Y(44), 15, 15, '#fffaf0');
    for (let i = 0; i < 12; i++) p.rect(X(214) + sin(i * 0.5236) * 12, Y(44) - cos(i * 0.5236) * 12, 1, 1, INK);
    p.rect(X(36), Y(30), 82, 60, '#dfe8ec');
    p.rect(X(40), Y(34), 74, 52, '#141b3d');
    p.rect(X(32), Y(90), 90, 4, '#ffffff');
    for (let i = 0; i < 6; i++) {
      const x = X(42 + i * 38);
      p.rect(x, Y(136), 31, 20, '#2f6a94');
      p.rect(x, Y(136), 31, 2, '#4a90bd');
      p.rect(x - 1, Y(158), 33, 8, '#4a90bd');
      p.rect(x - 1, Y(158), 33, 2, '#79b9dc');
      p.rect(x + 2, Y(166), 2, 14, '#33303c');
      p.rect(x + 27, Y(166), 2, 14, '#33303c');
    }
    dark(p, 0.3, '#141433');
    return p;
  };
  C.waiting = done => {
    let gone = 0;
    const go = () => {
        if (gone) return;
        gone = 1;
        done();
      },
      LONG = 9;
    const o = {
      id: 'wait',
      inside: 1,
      weather: 'rain',
      quiet: 1,
      ui: C.skip,
      draw(x, w, h, t) {
        x.drawImage(
          pic(`waiting${w}x${h}`, () => art.waiting(w, h)),
          0,
          0
        );
        const ox = round((w - 427) / 2),
          f = round(h * 0.66),
          X = v => v + ox,
          Y = v => v + f - 158,
          k = min(1, t / LONG);
        rain(x, X(40), Y(34), 74, 52, t);
        x.fillStyle = '#b9c6d2';
        x.fillRect(X(76), Y(34), 2, 52);
        /* the light behind the door. Somebody walks past it, now and then */
        const lit = 0.72 + sin(t * 1.3) * 0.05,
          past = [2.2, 5.1, 7.4].some(q => Math.abs(t - q) < 0.32);
        x.fillStyle = past ? '#a98f5e' : '#ffe9b0';
        x.globalAlpha = lit;
        x.fillRect(X(322), Y(58), 22, 30);
        x.fillRect(X(303), Y(157), 60, 4);
        for (let j = 0; j < 30; j++) {
          x.globalAlpha = lit * (0.3 - j * 0.009);
          x.fillRect(X(300 - j * 0.8), Y(161 + j), 66 + j * 1.6, 1);
        }
        x.globalAlpha = 1;
        /* the night goes by on the clock */
        const m = 22.4 + k * 6.7,
          a1 = (m / 12) * 6.283,
          a2 = (m % 1) * 6.283;
        x.strokeStyle = INK;
        x.lineWidth = 1;
        for (const [a, l, c] of [
          [a1, 7, INK],
          [a2, 11, '#a93325']
        ]) {
          x.fillStyle = c;
          for (let i = 0; i < l; i++) x.fillRect(round(X(214) + sin(a) * i), round(Y(44) - cos(a) * i), 1, 1);
        }
        const you = pic('you' + JSON.stringify(LL.Main.look) + (floor(t * 10) % 37 < 2 ? 1 : 0), () =>
          LL.walker(LL.me(LL.Main.look), 'd', 0, 'sit', 0, floor(t * 10) % 37 < 2 ? 1 : 0)
        );
        x.drawImage(you, X(134) - (you.width >> 1), Y(180) - you.height);
        const cr = pic('carr', () => LL.T.carrier(1));
        x.drawImage(cr, X(166), Y(153));
        if (floor(t) !== o.sec) {
          o.sec = floor(t);
          A.play('tick1');
        }
        if (t > LONG + 0.6 && !UI.talking) go();
      },
      act: () => C.t > 2.5 && go(),
      up: (x, y, tap) => {
        if (tap && C.t > 2.5) go();
      },
      on: { skip: () => LL.Main.skip() }
    };
    return o;
  };

  /* ---------- painting the sign ---------- */
  const RED = '#c4453a',
    MUD = '#6b4a32',
    LETTERS = [];
  for (const [line, y] of [
    [WORDS.close.theLucky, 8],
    ['Lop', 62]
  ])
    for (let i = 0; i < line.length; i++)
      if (line[i] !== ' ') LETTERS.push({ c: line[i], x: 24 + LL.width(line.slice(0, i)) * 6 + (i ? 6 : 0), y });
  const BW = 340,
    BH = 126;
  art.floor = (w, h) => {
    const p = art.room(w, h, { fy: round(h * 0.29), wx: w - 104 }),
      y = round(h * 0.37);
    p.rect(14, y, w - 28, h - y - 8, '#d8cdb8', 0.92);
    for (let c = 0; c * 65 < w - 60; c++)
      for (let j = 0; j < (h - y) / 6 - 3; j++)
        if (rnd(c, j, 41) > 0.16) p.rect(22 + c * 65, y + 6 + j * 6, 34 + rnd(c, j, 42) * 20, 1, '#a99c84', 0.75);
    p.rect(w / 2, y, 1, h - y - 8, '#b9ad96');
    return p;
  };
  art.board = () => {
    const p = new Px(BW + 4, BH + 4);
    p.rect(0, 0, BW + 4, BH + 4, INK);
    LL.planks(p, 2, 2, BW, BH, ['#8f6a4c', '#b08a63', '#d3ad80', '#ecd0a4'], 0, 24);
    return p;
  };
  art.letter = c => {
    const p = new Px(LL.width(c) * 6 + 12, 74);
    big(p, c, 0, 0, RED, 6);
    return p;
  };
  art.paw = () => {
    const p = new Px(12, 12);
    p.oval(6, 8, 4, 3, MUD);
    p.oval(2, 4, 1.6, 1.9, MUD);
    p.oval(6, 2.4, 1.6, 1.9, MUD);
    p.oval(10, 4, 1.6, 1.9, MUD);
    return p;
  };
  art.pot = () =>
    soft(34, 34, p => {
      p.rect(2, 5, 28, 26, '#8c93a5');
      p.rect(2, 5, 28, 3, '#cbd2de');
      p.oval(16, 5, 14, 4, INK);
      p.oval(16, 5, 12, 3, RED);
      p.rect(6, 13, 20, 11, '#fff6df');
      p.rect(9, 16, 14, 5, RED);
    });
  art.dip = () => {
    const p = new Px(66, 46);
    const bl = (x, y, X, Y) => {
      for (let i = -1; i < 3; i++)
        p.line(x + (i > 0 ? 1 : 0), y + i, X, Y + i, [INK, '#d9a463', '#b57a45', INK][i + 1]);
    };
    bl(7, 38, 60, 4);
    p.oval(5, 40, 6, 4, INK);
    p.oval(5, 40, 5, 3, RED);
    p.oval(11, 36, 3, 2.4, '#cbd2de');
    return p;
  };
  C.sign = done => {
    let n = 0,
      part = 0,
      brush = null,
      ivy = { x: 1, y: 0, st: 'wait', t: 0 },
      paws = [],
      end = 0,
      idle = 0;
    const N = LETTERS.length,
      HOPS = [
        [0.62, 0.5],
        [0.36, 0.62],
        [0.1, 0.5]
      ];
    /* there has to be room for Ivy at the end of the board. On a narrow screen there isn't quite, so she sits in front of the corner of it */
    const geo = (w, h) => ({ bx: max(8, min(round((w - BW) / 2) - 24, w - BW - 90)), by: round(h * 0.4) });
    const add = d => {
      if (ivy.st === 'over' || n >= N) return;
      idle = 0;
      part += d;
      while (part >= 1 && n < N) {
        part--;
        n++;
        A.play('brush1');
        if (n === 6) {
          ivy.st = 'over';
          ivy.i = 0;
          ivy.t = 0;
          part = 0;
        }
      }
      if (n >= N) {
        part = 0;
        if (!end) {
          end = 1;
          A.play('good');
          C.ui(ui());
        }
      }
    };
    const ui = () =>
      end
        ? `<div class="c-br">${btn('out', WORDS.close.takeItOutside)}</div>`
        : `<div class="c-tl"><p class="say1">${WORDS.close.paintTheSign}</p></div>${C.skip()}`;
    const o = {
      id: 'sign',
      inside: 1,
      ui,
      on: {
        out() {
          if (o.did) return;
          o.did = 1;
          done();
        },
        skip: () => LL.Main.skip()
      },
      act() {
        if (end) o.on.out();
        else add(1);
      },
      down(x, y) {
        brush = [x, y];
      },
      move(x, y, dx, dy) {
        brush = [x, y];
        add(min(0.35, hypot(dx, dy) / 46));
      },
      up(x, y, tap) {
        if (tap) add(1);
      },
      draw(x, w, h, t, dt) {
        const { bx, by } = geo(w, h);
        C.room(
          x,
          pic(`floor${w}x${h}`, () => art.floor(w, h)),
          w,
          { fy: round(h * 0.29), wx: w - 104 },
          t
        );
        x.drawImage(pic('board', art.board), bx - 2, by - 2);
        LETTERS.forEach((l, i) => {
          if (i > n || (i === n && part <= 0)) return;
          const c = pic('let' + l.c, () => art.letter(l.c)),
            k = i < n ? 1 : part;
          x.drawImage(c, 0, 0, round(c.width * k), c.height, bx + l.x, by + l.y, round(c.width * k), c.height);
        });
        for (const q of paws) x.drawImage(pic('paw1', art.paw), bx + q[0] - 6, by + q[1] - 6);
        x.drawImage(pic('pot', art.pot), bx - 14, by + BH + 2);
        /* she waits at the end of the board, crosses it when the paint is wet, and sees nothing wrong with that */
        const home = [min(bx + BW + 44, w - 46), by + BH - 6];
        let X = home[0],
          Y = home[1],
          z = 0,
          pose = ['ivy', 'front', 0, floor(t * 0.9) % 2 ? { breath: 1.6 } : {}],
          flip = 0;
        if (ivy.st === 'over') {
          ivy.t += dt;
          const path = [[1, 0], ...HOPS, [0.36, 0.6], [0.66, 0.5], [1, 0]],
            d = 0.52,
            i = floor(ivy.t / d),
            pause = 3;
          let j = i;
          if (ivy.t > d * 3) j = ivy.t < d * 3 + pause ? 3 : floor((ivy.t - pause) / d);
          const pos = v => (v[1] ? [bx + v[0] * BW + 40, by + v[1] * BH + 26] : home);
          if (ivy.t > d * 3 && ivy.t < d * 3 + pause) {
            [X, Y] = pos(path[3]);
          } else if (j >= path.length - 1) {
            ivy.st = 'done';
          } else {
            const u = ((ivy.t > d * 3 ? ivy.t - pause : ivy.t) / d) % 1,
              a = pos(path[j]),
              b = pos(path[j + 1]);
            X = a[0] + (b[0] - a[0]) * u;
            Y = a[1] + (b[1] - a[1]) * u;
            z = sin(u * 3.14) * 13;
            pose = ['ivy', u < 0.5 ? 'hop1' : 'hop2', 0, {}];
            flip = b[0] < a[0] ? 1 : 0;
            if (j !== ivy.j) {
              ivy.j = j;
              A.play('hop');
              if (path[j][1]) {
                const [px, py] = path[j];
                paws.push([px * BW + 30, py * BH + 4], [px * BW + 48, py * BH + 12]);
              }
            }
          }
        }
        if (end) pose = ['ivy', 'front', 0, { eyes: 'happy', ...(floor(t * 0.9) % 2 ? { breath: 1.6 } : {}) }];
        sit(x, C.big(pose, 2.5), X, Y, 2.5, flip, z);
        if (!end) {
          const l = LETTERS[min(N - 1, n)],
            q = brush || [bx + l.x + 10 + part * 16, by + l.y + 30];
          x.drawImage(pic('dip', art.dip), round(q[0] - 5), round(q[1] - 42));
        }
        /* nobody is held up here: left alone, it paints itself, slowly */
        if ((idle += dt) > 6 && !end) add(dt * 0.9);
      }
    };
    return o;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
