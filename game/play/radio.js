/* The Lucky Lop: the radio on the desk, and the line of text along the bottom while it's on. What's said next is in js/radio.js.
   It's only there for company, so it always gives way. Nothing's said while there's a page up, a message showing or anybody talking,
   it stands still so it can be read or not, and it never stops you doing anything */
(LL => {
  const { UI, World: W, Main: M, Panels: P, Audio: A, T, thing, INK } = LL,
    S = globalThis.Sim;

  /* ---------- what it looks like ---------- */
  /* An old one with a handle, in the green of a school dinner plate. The dial's lit when it's on */
  T.radio = on =>
    thing(34, 32, q => {
      /* the aerial, which doesn't go all the way in any more */
      q.line(27, 13, 32, 2, '#aab0bd');
      q.rect(31, 1, 2, 2, '#e9edf2');
      /* the handle */
      q.rect(6, 9, 1, 4, '#7b4a2d');
      q.rect(23, 9, 1, 4, '#7b4a2d');
      q.rect(7, 8, 16, 2, '#9c6238');
      q.rect(7, 8, 16, 1, '#c98d57');
      /* the case, lit from the top left like everything else */
      q.rect(2, 13, 27, 16, '#5fa39b');
      q.rect(2, 13, 27, 1, '#b5e3da');
      q.rect(2, 14, 27, 1, '#86c6bc');
      q.rect(2, 14, 1, 14, '#86c6bc');
      q.rect(28, 14, 1, 15, '#3f7a76');
      q.rect(2, 28, 27, 1, '#3f7a76');
      /* the front, and the cloth over the speaker */
      q.rect(4, 16, 23, 11, '#fff1d2');
      q.rect(4, 26, 23, 1, '#d9c39a');
      q.rect(5, 17, 11, 9, '#8a5a3a');
      for (let y = 0; y < 9; y++) for (let x = (y & 1) + 5; x < 16; x += 2) q.rect(x, 17 + y, 1, 1, '#b98256');
      /* the dial, with a red needle on it, and the two knobs */
      q.rect(17, 17, 9, 5, on ? '#ffd76a' : '#8b8474');
      q.rect(17, 17, 9, 1, on ? '#fff3b8' : '#a49c8a');
      for (const x of [18, 20, 22, 24]) q.rect(x, 20, 1, 1, on ? '#a8671c' : '#5d584c');
      q.rect(on ? 23 : 19, 18, 1, 4, '#d8372a');
      q.rect(18, 23, 2, 2, '#3a2a3a');
      q.rect(23, 23, 2, 2, '#3a2a3a');
      q.rect(18, 23, 1, 1, '#9a8aa0');
      q.rect(23, 23, 1, 1, '#9a8aa0');
      /* its feet */
      q.rect(5, 29, 3, 1, '#2f2430');
      q.rect(23, 29, 3, 1, '#2f2430');
    });
  /* the little one, for the line along the bottom */
  LL.P.radio = () => {
    const p = new LL.Px(19, 15);
    p.line(14, 4, 17, 1, '#aab0bd');
    p.rect(4, 2, 9, 1, '#9c6238');
    p.rect(3, 3, 1, 2, '#7b4a2d');
    p.rect(13, 3, 1, 2, '#7b4a2d');
    p.rect(1, 5, 16, 9, '#5fa39b');
    p.rect(1, 5, 16, 1, '#b5e3da');
    p.rect(2, 7, 14, 6, '#fff1d2');
    p.rect(3, 8, 6, 4, '#8a5a3a');
    for (let y = 0; y < 4; y++) for (let x = (y & 1) + 3; x < 9; x += 2) p.rect(x, 8 + y, 1, 1, '#b98256');
    p.rect(10, 8, 5, 3, '#ffd76a');
    p.rect(13, 8, 1, 3, '#d8372a');
    p.rect(10, 12, 1, 1, '#3a2a3a');
    p.rect(14, 12, 1, 1, '#3a2a3a');
    return p.outline(INK);
  };

  /* ---------- on the desk ---------- */
  const X = 291,
    Y = 98;
  LL.radioOffice = (g, put, spr, sc) => {
    const r = g.radio;
    if (!r) return;
    put(
      spr('radio' + r.on, () => T.radio(r.on)),
      X,
      Y,
      156.05,
      0
    );
    if (!r.on) return;
    const was = sc.live;
    sc.live = (x, cx, cy, t) => {
      if (was) was(x, cx, cy, t);
      /* the dial, which you can see across the room once it's dark */
      const a = W.ambient(W.min),
        late = Math.max(0, Math.min(1, (1 - (a[0] + a[1] + a[2]) / 3 - 0.07) * 3.2));
      if (late) {
        x.globalAlpha = late * 0.8;
        x.fillStyle = '#ffd76a';
        x.fillRect(X - cx, Y - 15 - cy, 9, 4);
        x.globalAlpha = 1;
      }
      /* and it's coming out of the end of the aerial, so you can see who's talking */
      if (st.line) {
        const n = W.calm ? 1 : Math.floor(t * 2.2) % 3;
        x.fillStyle = '#fff6df';
        for (let i = 0; i <= n && i < 2; i++)
          for (const f of [-1, 1]) {
            x.fillRect(X + 14 + f * (3 + i * 2) - cx, Y - 31 - i - cy, 1, 3 + i * 2);
            x.fillRect(X + 14 + f * (2 + i * 2) - cx, Y - 32 - i - cy, 1, 1);
            x.fillRect(X + 14 + f * (2 + i * 2) - cx, Y - 28 + i - cy, 1, 1);
          }
      }
    };
  };

  /* ---------- the line along the bottom ---------- */
  const SOON = 1.1,
    GAP = 13;
  const html = UI.hudHTML;
  /* it goes underneath the big button, not on top of it */
  UI.hudHTML = () => {
    const t = html(),
      i = t.indexOf('<div class="act">');
    return t.slice(0, i) + `<div class="onair">${UI.pic('radio')}<span></span></div>` + t.slice(i);
  };
  const line = () => document.querySelector('#hud .onair');
  let st = {};
  /* long enough to read it twice, the same as a message */
  const secs = t => Math.max(4.6, 2 + t.length * 0.075);
  const off = () => {
    const el = line();
    if (el) el.classList.remove('on');
    st.line = '';
  };
  /* lines the same length as each other, and the strip only as wide as they are. The big button comes and goes and changes size, so it keeps out of the way of that */
  let was = '';
  const fit = () => {
    const el = line(),
      b = document.querySelector('#hud .act'),
      words = el.querySelector('span'),
      now = [b.offsetWidth, b.offsetLeft, UI.f, UI.view.w, words.textContent].join();
    if (now === was) return;
    was = now;
    words.style.width = el.style.maxWidth = '';
    /* how much there is between this edge of the screen and the button */
    const left = UI.set.left,
      wide = UI.view.w,
      room =
        (left ? wide - b.offsetLeft - b.offsetWidth : b.offsetLeft) -
        (left ? wide - el.offsetLeft - el.offsetWidth : el.offsetLeft) -
        UI.p * 4;
    if (b.offsetWidth && room < el.offsetWidth) el.style.maxWidth = room + 'px';
    const all = document.createRange();
    all.selectNodeContents(words);
    const box = all.getBoundingClientRect();
    words.style.width = Math.ceil(UI.view.rot ? box.height : box.width) + 1 + 'px';
  };
  const say = (LL.radioLine = t => {
    const el = line();
    if (!el) return;
    el.querySelector('span').textContent = t;
    was = '';
    fit();
    el.classList.add('on');
    st.line = t;
    st.again = '';
    st.long = st.left = secs(t);
  });
  /* is there anything else going on? */
  const quiet = () =>
    !UI.busy() &&
    !UI.hidehud &&
    !M.cut &&
    !M.task &&
    !W.still &&
    !LL.Hints.on &&
    !document.getElementById('toasts').firstChild;
  const tick = dt => {
    const g = M.g,
      r = g && g.radio;
    if (st.g !== g) {
      off();
      st = { g };
    }
    if (!r || UI.onTitle || !W.scene || W.scene.id !== 'office') {
      if (st.line) off();
      st.in = 0;
      return;
    }
    if (!st.in) {
      st.in = 1;
      st.wait = r.new || S.radioRested(g) ? SOON : GAP;
    }
    const q = quiet();
    if (st.line) {
      st.left -= dt;
      if (q && r.on && st.left > 0) return fit();
      /* something came up before anybody could've read it, so he says it again afterwards */
      const again = r.on && st.left > st.long * 0.5 ? st.line : '';
      off();
      st.again = again;
      st.wait = again ? SOON * 2 : GAP;
      return;
    }
    if (!q) {
      st.wait = Math.max(st.wait, SOON);
      return;
    }
    st.wait -= dt;
    if (st.wait > 0) return;
    if (r.new) {
      delete r.new;
      st.wait = SOON;
      UI.toast(WORDS.radio.here, { pic: 'radio' });
    } else if (r.on) say(st.again || S.radioSays(g));
  };
  const update = W.update;
  W.update = (dt, x, y) => {
    update(dt, x, y);
    tick(dt);
  };

  /* ---------- the switch ---------- */
  const flick = () => {
    const g = M.g,
      r = g.radio;
    r.on = r.on ? 0 : 1;
    A.play('radio', 1, r.on);
    off();
    st.again = '';
    st.wait = SOON;
    W.refresh();
  };
  const you = P.youSpots;
  P.youSpots = (g, add) => {
    you(g, add);
    if (g.radio)
      add({
        id: 'radio',
        at: [X, 150],
        r: 20,
        box: [X - 13, Y - 18, 24, 14],
        tiny: 1,
        soft: 60,
        label: g.radio.on ? WORDS.radio.off : WORDS.radio.on,
        icon: 'radio',
        do: flick
      });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
