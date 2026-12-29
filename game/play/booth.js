/* The Lucky Lop: the photo booth. Four photos, and you can change your hair, your face or your top between them.
   Then the strip drops out and turns over, and you write your name on the back. Every new rescue starts here,
   and you can come back from the office for a new strip whenever you like */
(LL => {
  const { Px, INK } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    S = globalThis.Sim,
    D = globalThis.LD,
    B = (LL.Booth = {});
  const { min, max, round, floor, random } = Math;
  const one = l => l[floor(random() * l.length)];

  /* ---------- pictures. Only the last hundred or so are kept, because "Surprise me" makes a lot of them ---------- */
  const made = new Map(),
    keep = (k, f) => {
      let c = made.get(k);
      if (!c) {
        if (made.size > 120) made.clear();
        made.set(k, (c = f()));
      }
      return c;
    };
  B.keep = keep;
  const tall = (look, mood = '', blink = 0) =>
    keep('t' + LL.meKey(look) + mood + blink, () => LL.face({ ...LL.me(look), tall: 1 }, 0, blink, mood));
  const BLUE = ['#2b5a86', '#36719f', '#4a90bd', '#5fa6cf', '#4a90bd', '#36719f'];
  const curtain = (p, x, y, w, h, n = 2) => {
    for (let i = 0; i < w; i++) p.rect(x + i, y, 1, h, BLUE[floor(i / n) % BLUE.length]);
    for (let i = 0; i < w; i += n * 6) p.rect(x + i, y, 1, h, '#214a70');
  };
  /* one photo, 48 x 50 */
  B.FRAME = [48, 50];
  const photo = (B.photo = q =>
    keep('p' + LL.meKey(q.look) + q.mood + (q.blink || 0), () => {
      const p = new Px(48, 50);
      curtain(p, 0, 0, 48, 50, 1);
      p.blit(tall(q.look, q.mood, q.blink ? 1 : 0), -6, -3);
      return p;
    }));
  /* the whole strip, 56 x 217. n: how many have come out so far */
  B.strip = (l, n = 4) => {
    const p = new Px(56, 217);
    p.rect(0, 0, 56, 217, '#fffef8');
    for (let i = 0; i < 4; i++) {
      p.rect(4, 4 + i * 53, 48, 50, '#d9d3c4');
      if (i < n && l[i]) p.blit(photo(l[i]), 4, 4 + i * 53);
    }
    return p;
  };
  /* the strip on the board in the office, 12 x 38: four tiny people */
  B.mini = l => {
    const p = new Px(12, 38);
    p.rect(0, 0, 12, 38, '#fffef8');
    l.forEach((q, i) => {
      const o = LL.me(q.look),
        y = 2 + i * 9,
        hat = o.wear.head;
      p.rect(2, y, 8, 8, '#4a90bd');
      p.rect(3, y + 6, 6, 2, o.wear.top.a[2]);
      p.rect(4, y + 2, 4, 4, o.skin[3]);
      if (o.style !== 'bald') {
        p.rect(4, y + 1, 4, 2, o.hair[2]);
        if (/long|bob|plaits|curly|afro/.test(o.style)) {
          p.rect(3, y + 2, 1, 4, o.hair[1]);
          p.rect(8, y + 2, 1, 4, o.hair[1]);
        }
      }
      if (hat) p.rect(3, y + 1, 6, 2, hat.a[2]);
    });
    return p;
  };

  /* ---------- the booth ---------- */
  const word = (p, s, x, y, c, f = 2) => {
    const t = new Px(LL.width(s) + 4, 14);
    LL.text(t, s, 1, 1, c);
    for (let j = 0; j < t.h; j++)
      for (let i = 0; i < t.w; i++) if (t.d[(j * t.w + i) * 4 + 3]) p.rect(x + i * f, y + j * f, f, f, c);
  };
  /* where everything goes. The buttons are HTML, and start at q.px */
  const plan = (w, h) => {
    const tight = w < 500,
      /* how big you are in the glass. There's more of you on a bigger screen */
      k = w >= 620 && h >= 316 ? 3 : 2,
      high = 60 + 80 * k,
      top = max(4, round((h - max(high, 224)) / 2)),
      sx = tight ? 9 : 20,
      wx = sx + 56 + (tight ? 12 : 20),
      W1 = 60 * k,
      H1 = 80 * k;
    return {
      k,
      W1,
      H1,
      sx,
      sy: top + round((max(high, 224) - 217) / 2),
      wx,
      wy: top + 54,
      px: wx + W1 + (tight ? 10 : 18),
      top,
      high: max(high, 224)
    };
  };
  const shell = (w, h, q) =>
    keep(`s${w}x${h}`, () => {
      const p = new Px(w, h);
      p.rect(0, 0, w, h, '#a93325');
      for (let x = 0; x < w; x += 14) {
        p.rect(x, 0, 2, h, '#8c281d');
        p.rect(x + 2, 0, 2, h, '#c2452f');
      }
      /* the metal everything's fixed to */
      const X = 4,
        Y = max(1, q.top - 5),
        R = q.px - 6,
        H = min(h - Y - 1, q.high + 10);
      p.rect(X, Y, R - X, H, INK);
      p.rect(X + 2, Y + 2, R - X - 4, H - 4, '#c3c8d6');
      p.rect(X + 2, Y + 2, R - X - 4, 2, '#e6e9f0');
      p.rect(X + 2, Y + H - 5, R - X - 4, 3, '#8f96ab');
      for (let y = Y + 8; y < Y + H - 8; y += 3) p.rect(X + 2, y, R - X - 4, 1, '#bbc1d0');
      for (const [a, b] of [
        [X + 5, Y + 5],
        [R - 9, Y + 5],
        [X + 5, Y + H - 10],
        [R - 9, Y + H - 10]
      ]) {
        p.oval(a + 2, b + 2, 2.4, 2.4, '#7d8398');
        p.rect(a + 1, b + 1, 1, 1, '#f4f6fa');
      }
      /* the slot the photos come out of */
      p.rect(q.sx - 4, q.sy - 4, 64, 225, INK);
      p.rect(q.sx - 2, q.sy - 2, 60, 221, '#3a3f55');
      p.rect(q.sx - 2, q.sy - 2, 60, 3, '#23273a');
      for (let i = 0; i < 4; i++) {
        const y = q.sy + 4 + i * 53;
        p.rect(q.sx + 4, y, 48, 50, '#454b63');
        p.rect(q.sx + 5, y + 1, 46, 48, '#363b50');
        word(p, String(i + 1), q.sx + 23, y + 14, '#454b63');
      }
      /* the sign */
      const sw = q.W1 + 8;
      p.rect(q.wx - 4, q.top + 1, sw, 34, INK);
      p.rect(q.wx - 2, q.top + 3, sw - 4, 30, '#ee4630');
      p.rect(q.wx - 2, q.top + 3, sw - 4, 2, '#ff8a6e');
      p.rect(q.wx - 2, q.top + 30, sw - 4, 3, '#a93325');
      const t = WORDS.you.photos,
        tx = q.wx + round(q.W1 / 2) - LL.width(t);
      word(p, t, tx + 1, q.top + 7, '#7a2018');
      word(p, t, tx, q.top + 6, '#fff6df');
      /* the window */
      p.rect(q.wx - 5, q.wy - 5, q.W1 + 10, q.H1 + 10, INK);
      p.rect(q.wx - 3, q.wy - 3, q.W1 + 6, q.H1 + 6, '#8f96ab');
      p.rect(q.wx - 3, q.wy - 3, q.W1 + 6, 2, '#e6e9f0');
      curtain(p, q.wx, q.wy, q.W1, q.H1, 3);
      p.rect(q.wx, q.wy, q.W1, 3, '#1d4468', 0.6);
      return p;
    });

  const TABS = ['you', 'hair', 'clothes', 'face'];
  const tab = () => ({
    you: WORDS.you.tabYou,
    hair: WORDS.you.tabHair,
    clothes: WORDS.you.tabClothes,
    face: WORDS.you.tabFace
  });
  /* somebody nobody's seen before. own: the tops there are to pick from */
  B.anybody = tops => {
    const sex = random() < 0.5 ? 'm' : 'f',
      style = one(D.STYLES)[0];
    return {
      sex,
      skin: one(Object.keys(D.SKIN)),
      hair: one(Object.keys(D.HAIR)),
      style: style === 'bald' && random() < 0.5 ? 'short' : style,
      glasses: random() < 0.28 ? 1 : 0,
      beard: sex === 'm' && random() < 0.4 ? 1 : 0,
      freckles: random() < 0.2 ? 1 : 0,
      on: { ...S.USUAL, top: one(tops) }
    };
  };

  /* o.look: how you look now, if there is a now. o.tops: what you can put on. o.back: where Back goes. o.done(strip, look, name, mode).
     o.name, o.mode: what's on the back already. o.again: this isn't the first strip. o.pin: it's for a rescue that's already going */
  B.open = o => {
    const L = JSON.parse(JSON.stringify(o.look || B.anybody(o.tops))),
      strip = [];
    L.on = { ...S.USUAL, ...(L.on || {}) };
    let t0 = 'you',
      mood = '',
      pulled = 0,
      busy = 0,
      count = -1,
      flash = 0,
      fresh = 0,
      pop = 0,
      say = o.again ? WORDS.you.backAgain : WORDS.you.onePhoto,
      rows = { pics: [] };
    /* one of the first three might catch you with your eyes shut. That's how you know it's a real one */
    const oops = random() < 0.4 ? floor(random() * 3) : -1;
    const small = (kind, v) => `<canvas class="th" data-th="${kind}" data-k="${v}"></canvas>`;
    const pick = (k, v, on, html, cls = '', label = '') =>
      `<button class="sw ${on ? 'on' : ''} ${cls}" data-c="${k}" data-v="${v}" aria-pressed="${on ? 'true' : 'false'}"${label ? ` aria-label="${label}"` : ''}>${html}</button>`;
    const dot = c => `<i class="sq" style="background:${c}"></i>`;
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const body = () =>
      ({
        you: () =>
          `<div class="two">${pick('sex', 'f', L.sex === 'f', WORDS.you.woman, 'wd')}${pick('sex', 'm', L.sex === 'm', WORDS.you.man, 'wd')}</div><div class="many n4">${Object.keys(
            D.SKIN
          )
            .map((k, i) => pick('skin', k, L.skin === k, dot(D.SKIN[k][2]), '', 'Skin ' + (i + 1)))
            .join('')}</div>`,
        hair: () =>
          `<div class="many pics n6">${D.STYLES.map(([k, n]) => pick('style', k, L.style === k, small('hair', k), 'pc', n)).join('')}</div><div class="many n6 low">${Object.keys(
            D.HAIR
          )
            .map(k => pick('hair', k, L.hair === k, dot(D.HAIR[k][2]), '', cap(k)))
            .join('')}</div>`,
        clothes: () =>
          `<div class="many pics n4">${o.tops
            .map(k => pick('wear', k, L.on[S.wearPart(k)] === k, small('wear', k), 'pc', S.wearName(k)))
            .join('')}</div>`,
        face: () =>
          `<div class="three">${['glasses', 'beard', 'freckles'].map(k => pick('has', k, L[k], { glasses: WORDS.you.glasses, beard: WORDS.you.beard, freckles: WORDS.you.freckles }[k], 'wd')).join('')}</div><div class="many pics n4">${D.PULL.map(([k, n]) => pick('mood', k, mood === k, small('mood', k), 'pc', n)).join('')}</div>`
      })[t0]();
    const html = () =>
        `<div class="booth" style="left:calc(${scene.q.px} * var(--s))${UI.view.h > 480 ? `;top:calc(${scene.q.top - 5} * var(--s));height:calc(${scene.q.high + 10} * var(--s));bottom:auto` : ''}"><div class="msg" aria-live="polite">${say}</div><div class="tabs">${TABS.map(k => `<button class="${k === t0 ? 'on' : ''}" data-c="tab" data-v="${k}">${tab()[k]}</button>`).join('')}</div><div class="picks" data-t="${t0}">${body()}</div><div class="go">${C.btn('back', WORDS.you.back, 'soft')}${C.btn('any', WORDS.you.surpriseMe, 'soft')}${strip.length ? C.btn('rest', WORDS.you.thatllDo, 'soft') : ''}${C.btn('snap', WORDS.you.takeThePhoto, 'red')}</div></div>`,
      ui = () => {
        const b = document.querySelector('#close .booth .picks'),
          at = b && b.dataset.t === t0 ? b.scrollTop : 0;
        C.ui(html());
        const n = document.querySelector('#close .booth .picks');
        if (n) n.scrollTop = at;
      };
    const wait = ms => UI.wait(ms),
      run = M.run,
      here = () => C.on === scene && run === M.run;
    /* a photo, and what the machine thinks of it */
    const snap = async quick => {
      if (busy) return;
      busy = 1;
      ui();
      if (!quick)
        for (count = 0; count < 3; count++) {
          A.play('tick1');
          await wait(430);
          if (!here()) return;
        }
      count = -1;
      const n = strip.length,
        blink = n === oops && !quick;
      flash = 1;
      fresh = 0;
      A.play('photo');
      strip.push({ look: JSON.parse(JSON.stringify(L)), mood, ...(blink ? { blink: 1 } : {}) });
      const next = strip.length;
      if (next < 4) {
        t0 = TABS[next];
        say = [, WORDS.you.photo2, WORDS.you.photo3, WORDS.you.photo4][next];
        if (blink) say = WORDS.you.youBlinked + ' ' + say;
        /* nobody takes the last one seriously */
        if (next === 3 && !pulled) mood = one(['tongue', 'puff', 'wink', 'gasp', 'cross']);
      }
      await wait(quick ? 120 : 420);
      if (!here()) return;
      busy = 0;
      if (next < 4) return ui();
      say = '';
      C.ui('');
      await wait(quick ? 700 : 900);
      if (here()) over(o, strip, L);
    };
    const change = f => {
      if (busy) return;
      f();
      pop = 1;
      if (say === WORDS.you.onePhoto || say === WORDS.you.backAgain) say = WORDS.you.photo1;
      ui();
    };
    const scene = {
      id: 'booth',
      cls: 'inbooth',
      q: plan(W.view.w, W.view.h),
      ui: () => html(),
      back: () => !busy && o.back(),
      act: () => snap(),
      pics() {
        /* as big as there's room for, in whole pixels of the screen */
        const b = document.querySelector('#close .booth .picks');
        if (b) {
          const [cols, W1, H1, rows, less] = {
              hair: [6, 50, 40, 2, 2],
              clothes: [4, 48, 44, max(2, Math.ceil(o.tops.length / 4)), 0],
              face: [4, 34, 27, 2, 1],
              you: [4, 50, 40, 2, 1]
            }[t0],
            em = UI.f,
            wide = (b.clientWidth - UI.p * 6 - (cols - 1) * UI.p * 2) / cols - UI.p * 4 - em * 0.4,
            high = (b.clientHeight - UI.p * 6 - less * (em * 2.3 + UI.p * 2)) / min(rows, 3) - UI.p * 6 - em * 0.4,
            d = UI.view.dpr;
          b.style.setProperty('--k', max(1, floor(min(wide / W1, high / H1, UI.p * 2.2) * d)) / d + 'px');
        }
        for (const c of document.querySelectorAll('#close canvas.th')) {
          const { th, k } = c.dataset;
          let p;
          if (th === 'wear') p = keep('w' + k, () => LL.wearPic(k));
          else {
            const l = th === 'hair' ? { ...L, style: k, on: { ...L.on, head: '' } } : L,
              f = tall(l, th === 'mood' ? k : '', 0),
              [X, Y, w1, h1] = th === 'mood' ? [13, 15, 34, 27] : [5, 2, 50, 40];
            p = keep('c' + th + LL.meKey(l) + k, () => {
              const n = new Px(w1, h1);
              n.blit(f, -X, -Y);
              return n;
            });
          }
          c.width = p.w;
          c.height = p.h;
          c.getContext('2d').drawImage(p.canvas(), 0, 0);
          c.style.setProperty('--w', p.w * (th === 'wear' ? 2 : 1));
          c.style.setProperty('--h1', p.h * (th === 'wear' ? 2 : 1));
        }
      },
      on: {
        back: () => !busy && o.back(),
        tab(v) {
          if (busy) return;
          t0 = v;
          ui();
        },
        sex: v =>
          change(() => {
            L.sex = v;
          }),
        skin: v =>
          change(() => {
            L.skin = v;
          }),
        style: v =>
          change(() => {
            L.style = v;
          }),
        hair: v =>
          change(() => {
            L.hair = v;
            if (L.style === 'bald') L.style = 'short';
          }),
        has: v =>
          change(() => {
            L[v] = L[v] ? 0 : 1;
          }),
        mood: v =>
          change(() => {
            mood = v;
            pulled = 1;
          }),
        wear: v =>
          change(() => {
            const p = S.wearPart(v);
            L.on[p] = L.on[p] === v && S.canBare(p) ? '' : v;
          }),
        any: () =>
          change(() => {
            const n = B.anybody(o.tops.filter(k => S.wearPart(k) === 'top'));
            Object.assign(L, { ...n, on: { ...L.on, top: n.on.top } });
          }),
        snap: () => snap(),
        async rest() {
          if (busy) return;
          while (strip.length < 4 && here()) {
            await snap(1);
            if (strip.length === 4) break;
          }
        }
      },
      draw(x, w, h, t, dt) {
        const q = (scene.q = plan(w, h));
        x.drawImage(shell(w, h, q).canvas(), 0, 0);
        /* bulbs round the sign */
        for (let i = 0; i * 14 < q.W1 - 4; i++) {
          const X = q.wx + 4 + i * 14,
            on = (i + floor(t * 2)) % 3;
          x.fillStyle = on ? '#ffd400' : '#fff6c0';
          x.fillRect(X, q.top + 31, 3, 2);
        }
        /* three lamps, for the countdown */
        for (let i = 0; i < 3; i++) {
          const X = q.wx + round(q.W1 / 2) - 25 + i * 20;
          x.fillStyle = INK;
          x.fillRect(X, q.top + 39, 10, 8);
          x.fillStyle = count >= i ? '#ffd400' : '#5a4a3a';
          x.fillRect(X + 2, q.top + 41, 6, 4);
          if (count >= i) {
            x.fillStyle = 'rgba(255,212,0,.25)';
            x.fillRect(X - 3, q.top + 36, 16, 14);
          }
        }
        /* you, in the glass */
        pop = max(0, pop - dt * 6);
        const blink = floor(t * 9) % 38 < 2 ? 1 : 0,
          f = tall(L, mood, count >= 0 ? 0 : blink).canvas();
        x.save();
        x.beginPath();
        x.rect(q.wx, q.wy, q.W1, q.H1);
        x.clip();
        const up = round(pop * 5) + (floor(t * 1.1) % 2 && !UI.set.calm ? 1 : 0);
        x.drawImage(f, q.wx, q.wy - up + 1, q.W1, q.H1 + 1 + up);
        if (flash > 0) {
          x.fillStyle = `rgba(255,255,255,${min(1, flash * 1.4)})`;
          if (!UI.set.calm) x.fillRect(q.wx, q.wy, q.W1, q.H1);
        }
        x.fillStyle = 'rgba(255,255,255,.16)';
        for (let i = 0; i < q.H1; i++) x.fillRect(q.wx + round(q.W1 * 0.8) - (i >> 1), q.wy + i, 9, 1);
        x.restore();
        /* what's come out so far. The newest one's still turning up */
        fresh = min(1, fresh + dt * 1.1);
        const n = strip.length;
        x.fillStyle = '#fffef8';
        if (n) x.fillRect(q.sx, q.sy, 56, 4 + n * 53 + (n === 4 ? 1 : 0));
        strip.forEach((p, i) => {
          const X = q.sx + 4,
            Y = q.sy + 4 + i * 53;
          x.fillStyle = '#efe9da';
          x.fillRect(X, Y, 48, 50);
          x.globalAlpha = i === n - 1 ? fresh : 1;
          x.drawImage(photo(p).canvas(), X, Y);
          x.globalAlpha = 1;
        });
        flash = max(0, flash - dt * 2.6);
        if (flash > 0 && !UI.set.calm) {
          x.fillStyle = `rgba(255,255,255,${flash * 0.35})`;
          x.fillRect(0, 0, w, h);
        }
      }
    };
    if (o.already) return C.put(scene);
    return C.open(scene);
  };

  /* a box to write in. set: what to do with it once it's been tidied up. tidy: how. It's for a name unless you say so */
  B.typing = (b, ask, set, tidy = S.tidyName) => {
    b.onkeydown = e => {
      if (e.key === 'Enter') b.blur();
    };
    b.oninput = () => set(tidy(b.value));
    b.onblur = () => {
      b.value = tidy(b.value);
      set(b.value);
    };
    /* the game's lying on its side in an upright browser, and a keyboard would come up the wrong way round. So the browser asks instead */
    if (UI.view.rot) {
      b.readOnly = true;
      b.onclick = () => {
        const v = window.prompt(ask, b.value);
        if (v !== null) set((b.value = tidy(v)));
      };
    }
  };

  /* ---------- the back of the strip ---------- */
  /* three ways to play, from the kindest up. What each one changes is S.WAYS in js/sim.js */
  B.WAYS = {
    gentle: [WORDS.you.gentle, WORDS.panels.youCannotLoseThe],
    real: [WORDS.panels.realRescue, WORDS.panels.youCanLoseMiss],
    hard: [WORDS.you.upAgainstIt, WORDS.you.lessMoneyBigger]
  };
  const over = (o, strip, look) => {
    let mode = o.mode || 'real',
      name = o.name || '',
      t1 = 0,
      ready = 0,
      fitted = 0;
    const box = () => document.querySelector('#close .back1 input');
    const read = () => {
      const b = box();
      if (b) name = S.tidyName(b.value);
    };
    const ui = () => {
      C.ui(
        `<div class="back1"><label><span>${WORDS.you.writeYourName}</span><input type="text" maxlength="${S.NAMELONG}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${UI.esc(name)}"></label><p>${WORDS.you.staysHere}</p></div><div class="back2"><p class="say1">${WORDS.you.notForABus}</p>${
          o.pin
            ? ''
            : `<div class="three">${Object.keys(B.WAYS)
                .map(
                  k =>
                    `<button class="${mode === k ? '' : 'soft'}" data-c="mode" data-v="${k}" aria-pressed="${mode === k ? 'true' : 'false'}"><span>${B.WAYS[k][0]}</span>${UI.short ? '' : `<small>${B.WAYS[k][1]}</small>`}</button>`
                )
                .join('')}</div>${UI.short ? `<p class="how">${B.WAYS[mode][1]}</p>` : ''}`
        }<div class="go">${C.btn('redo', WORDS.you.doThemAgain, 'soft')}${C.btn('done', o.pin ? WORDS.you.pinThemUp : WORDS.you.start, 'red')}</div>${o.pin ? '' : `<p class="later">${WORDS.you.changeLater}</p>`}</div>`
      );
      if (box()) B.typing(box(), WORDS.you.writeYourName, v => (name = v));
      fitted = 0;
    };
    /* big letters on a small screen: something has to go, and it's the joke first */
    const fit = room => {
      const b = document.querySelector('#close .back2');
      for (const k of ['.say1', '.later']) if (b.offsetHeight > room && b.querySelector(k)) b.querySelector(k).remove();
      fitted = 1;
    };
    const scene = {
      id: 'booth',
      cls: 'inbooth',
      back: () => again(),
      on: {
        mode(v) {
          read();
          mode = v;
          ui();
        },
        redo: () => again(),
        done() {
          read();
          A.play('stamp');
          o.done(strip, look, name, mode);
        }
      },
      draw(x, w, h, t, dt) {
        t1 = min(1, t1 + dt * (UI.set.calm ? 4 : 1.25));
        const q = plan(w, h),
          s = keep('strip' + JSON.stringify(strip), () => B.strip(strip)).canvas();
        /* the desk it's landed on */
        x.drawImage(desk(w, h).canvas(), 0, 0);
        /* 0 to 0.45: it slides out. Then it turns over, and the back opens out along the top */
        const u = min(1, t1 / 0.45),
          v = max(0, min(1, (t1 - 0.45) / 0.4)),
          ease = 1 - (1 - u) * (1 - u),
          sx = round(q.sx + w * 0.03 * ease),
          sy = round((h - 217) / 2 - (1 - ease) * 40);
        x.fillStyle = 'rgba(20,12,24,.3)';
        x.fillRect(sx + 3, sy + 4, 56, 217);
        x.drawImage(s, sx, sy);
        if (v > 0 && !ready) {
          ready = 1;
          A.play('page');
          ui();
        }
        const bw = min(w - sx - 90, 330),
          X = sx + 56 + round((w - sx - 56 - bw) / 2);
        const H = round(76 * v),
          Y0 = max(12, round((h - 260) / 2)),
          Y = Y0 + round((76 - H) / 2);
        if (H > 2) {
          x.fillStyle = 'rgba(20,12,24,.3)';
          x.fillRect(X + 3, Y + 4, bw, H);
          x.fillStyle = '#fbf3df';
          x.fillRect(X, Y, bw, H);
          x.fillStyle = '#efe2c2';
          x.fillRect(X, Y + H - 3, bw, 3);
        }
        const e = document.querySelector('#close .back1');
        if (e) {
          for (const [n, y] of [
            [e, Y0],
            [document.querySelector('#close .back2'), Y0 + 84]
          ]) {
            n.style.left = `calc(${X} * var(--s))`;
            n.style.top = `calc(${y} * var(--s))`;
            n.style.width = `calc(${bw} * var(--s))`;
            n.style.opacity = v < 1 ? 0 : 1;
          }
          if (!fitted) fit((h - Y0 - 84) * UI.view.s - 3);
        }
      }
    };
    /* what you've written and picked stays, even if the photos don't */
    const again = () => {
      read();
      return B.open({ ...o, look, name, mode, already: 1 });
    };
    C.put(scene);
  };
  const desk = (w, h) =>
    keep(`d${w}x${h}`, () => {
      const p = new Px(w, h),
        c = ['#8f5a38', '#9a633e', '#a56c45'];
      for (let y = 0, i = 0; y < h; y += 26, i++) {
        p.rect(0, y, w, 26, c[(i * 2 + 1) % 3]);
        p.rect(0, y, w, 1, '#b57a45');
        p.rect(0, y + 25, w, 1, '#6b3f28');
        for (let n = 0; n < 9; n++)
          p.rect(
            floor(LL.rnd(i, n, 4) * w),
            y + 5 + floor(LL.rnd(n, i, 9) * 16),
            18 + floor(LL.rnd(i, n, 6) * 46),
            1,
            '#7f4f31',
            0.6
          );
      }
      return p;
    });

  /* ---------- a new rescue ---------- */
  B.start = () => {
    document.getElementById('title').classList.remove('on');
    const tops = Object.keys(S.fresh().me.own).filter(k => S.wearPart(k) === 'top');
    return B.open({
      /* somebody who's played before starts from how they looked last time */
      look: M.look
        ? { ...M.look, on: { ...S.USUAL, top: tops.includes((M.look.on || {}).top) ? M.look.on.top : S.USUAL.top } }
        : null,
      tops,
      back: () => M.title(),
      done(strip, look, name, mode) {
        const me = { name, look, strip, first: strip },
          i = M.slots().findIndex(s => !s),
          go = v => M.newGame(v, me, mode);
        if (i >= 0) go(i);
        else LL.Panels.slots(go);
      }
    });
  };
  /* a new strip, for the board. from: what to do when it's all over */
  B.again = from => {
    const g = M.g,
      m = g.me;
    return B.open({
      again: !!m.strip,
      pin: 1,
      look: m.look,
      name: m.name,
      tops: Object.keys(m.own).filter(k => ['top', 'head', 'neck'].includes(S.wearPart(k))),
      back: () => C.close(from),
      done(strip, look, name) {
        S.photographed(g, strip, look, name);
        M.look = g.me.look;
        W.me(M.look);
        C.close(from).then(() => {
          W.refresh();
          M.save();
        });
      }
    });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
