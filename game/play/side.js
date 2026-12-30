/* The Lucky Lop: two sides. On a tablet, a rabbit's page stands at one side of the screen and the yard carries on beside it, with their run in the middle of what's left.
   Tap somebody else's run and the page turns to them, and you wander over there. A phone hasn't got the room for both, so there the page is in the middle, the same as ever.
   How it looks is in ui.css, under "two sides". care.js and ties.js are the ones who ask for it */
(LL => {
  const W = LL.World,
    P = LL.Panels,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    S = globalThis.Sim,
    /* on: the page that's at the side, if there is one: { h, id, turn }. id is whose run it is */
    E = (LL.Side = { on: null }),
    game = document.getElementById('game');

  /* is that run somewhere you can see from where you're standing? */
  const here = id =>
    ['yard', 'office'].includes(W.scene.id) && (id === 'Q' || id === 'ivy') === (W.scene.id === 'office');
  /* the page has got some of the screen, so their run goes in the middle of the rest. It may show a bit past the edge of the yard, because the page is stood on it */
  const look = () => {
    const o = E.on;
    if (!o) return;
    const [x, y, w, h] = W.penAt(o.id).box,
      d = o.h.pan.offsetWidth / UI.view.s,
      left = UI.set.left;
    W.focus = UI.wide
      ? (o.focus = { x: x + w / 2 + ((left ? -1 : 1) * d) / 2, y: y + h / 2 + 24, past: left ? [d, 0] : [0, d] })
      : null;
  };
  const fit = UI.fit;
  UI.fit = () => {
    fit();
    UI.wide = !UI.short && UI.view.w / UI.p >= 470;
    game.classList.toggle('wide', UI.wide);
    game.classList.toggle('lefty', !!UI.set.left);
    look();
  };

  /* stand this page at the side, if there's room and there's a run to look at. turn(id) is how it changes to somebody else, if it can. small: there's not much on it, so it's not the height of the screen */
  E.put = (h, id, turn, small) => {
    if (!UI.wide || !id || !here(id) || C.on || UI.stack.length > 1) return;
    h.veil.classList.add('side');
    h.veil.classList.toggle('small', !!small);
    E.on = { h, id, turn };
    look();
    h.wait.then(() => {
      if (!E.on || E.on.h !== h) return;
      if (W.focus === E.on.focus) W.focus = null;
      E.on = null;
    });
  };
  /* whose run did you tap? */
  const whose = e => {
    const [x, y] = UI.at(e.clientX, e.clientY),
      [wx, wy] = W.toWorld(x / UI.view.s, y / UI.view.s),
      p = W.g.pens.find(p => {
        if (p.id === 'ivy' || p.wait || !here(p.id)) return 0;
        const [a, b, w, h] = W.penAt(p.id).box;
        return wx > a - 4 && wx < a + w + 4 && wy > b - 24 && wy < b + h + 6;
      });
    return p && p.id;
  };
  const any = UI.anywhere;
  UI.anywhere = (h, e) => {
    const o = E.on;
    if (o && o.h === h && o.turn && UI.wide && !h.pan.contains(e.target)) {
      const id = whose(e);
      if (id && id !== o.id) {
        const [x, y] = W.penAt(id).at;
        W.walk(W.player, x, y + 4);
        if (S.inPen(W.g, S.pen(W.g, id)).length) {
          A.play('page');
          o.id = id;
          look();
          o.turn(id);
        } else {
          h.close();
          P.pen(id);
        }
        return null;
      }
    }
    return any(h, e);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
