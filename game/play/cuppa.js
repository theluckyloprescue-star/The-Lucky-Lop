/* The Lucky Lop: ten minutes on the bench with Brenda, in the middle of chapter 3. Whatever you said to her at the gate, the next thing you know you're
   sat down with a mug each, and that's where she tells you what's left to do. What she says is in words/story.js, under cuppa.
   This puts the two of you on the bench, and when she's finished it puts everything back how it was */
(LL => {
  const { Px, thing } = LL,
    M = LL.Main,
    W = LL.World,
    P = LL.Panels,
    UI = LL.UI,
    A = LL.Audio,
    L = LL.Lens,
    { round, floor, min, sin } = Math,
    me = W.player,
    /* where you each sit, and the middle of the bench */
    SEAT = { you: 573, her: 547, y: 338 },
    MID = 560;

  /* a mug, with the steam coming off it. It's a tall picture with the mug at the bottom, so that it's down in their hands. The steam's gone before it
     gets as far as their chins */
  const TALL = 42,
    mug = (hers, f) =>
      W.spr(`cuppa${hers}${f}`, () => {
        const p = new Px(15, TALL);
        for (let i = 0; i < 8; i++) {
          const x = 5 + (hers ? 1 : 0) + round(sin(i / 1.9 + f * 1.57) * 1.5);
          if ((i + f) % 4) p.rect(x, TALL - 14 - i, 1, 1, '#ffffff', 0.85 - i / 12);
        }
        p.blit(
          thing(13, 11, q => LL.fortArt.cup(q, 2, 1, hers)),
          0,
          TALL - 12
        );
        return p;
      });

  P.beatGo.cuppa = async () => {
    const run = M.run,
      n = W.npc('visitor'),
      was = { hud: UI.hidehud, cut: M.cut };
    let on = 1,
      t = 0,
      last = performance.now();
    M.cut = 1;
    await M.fade(1);
    if (run !== M.run) return null;
    UI.hush();
    UI.hidehud = 1;
    UI.hud(1);
    /* she can't be sat here and doing her job as well, and nobody else is on the bench */
    for (const k of ['h_brenda', 'by_brenda']) W.gone(k);
    P.momOff();
    if (n)
      Object.assign(n, {
        x: SEAT.her,
        y: SEAT.y,
        dir: 'd',
        act: 'hold',
        path: null,
        then: null,
        talk: null,
        carry: null,
        move: 0
      });
    Object.assign(me, { x: SEAT.you, y: SEAT.y, dir: 'd', act: 'hold', actT: 0, keep: '', path: null, then: null });
    W.snap();
    /* the two of them up at the top, over what's being said */
    const z = W.calm ? 1 : L.crisp(1.8);
    L.open({ x: MID, y: SEAT.y - 20 + (0.17 * W.view.h) / z, z, dim: W.calm ? 0.3 : 0.45 });
    const steam = now => {
      if (!on || run !== M.run) return;
      t += min(0.1, (now - last) / 1000);
      last = now;
      const f = W.calm ? 0 : floor(t * 2.6) % 4;
      me.held = mug(0, f);
      if (n) n.held = mug(1, (f + 2) % 4);
      requestAnimationFrame(steam);
    };
    steam(last);
    A.play('tea');
    await M.fade(0);
    return {
      on: (i, who) => n && (n.say = who === 'brenda' ? 1 : 0),
      async end() {
        if (run === M.run) await M.fade(1);
        on = 0;
        me.held = null;
        if (me.act === 'hold') me.act = '';
        UI.hidehud = was.hud;
        L.close();
        if (run !== M.run) return;
        /* she's drunk hers, and gone back to what she was doing */
        W.gone('visitor');
        Object.assign(me, { x: MID, y: SEAT.y + 14, dir: 'd' });
        W.snap();
        M.cut = was.cut;
        UI.hud(1);
        if (M.staff) M.staff(1);
        await M.fade(0);
      }
    };
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
