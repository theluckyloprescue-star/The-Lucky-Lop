/* The Lucky Lop: noticing. When a run is done, you see one small thing about who lives in it. Usually it is nothing.
   When it is something, this is how you find out. And a few more things in the yard that are worth stopping for */
(LL => {
  const W = LL.World,
    UI = LL.UI,
    M = LL.Main,
    P = LL.Panels,
    D = globalThis.LD,
    S = globalThis.Sim,
    { max, min, round } = Math,
    G = () => M.g;

  /* ---------- the caption ---------- */
  let el = null,
    left = 0,
    at = null,
    who = null;
  const seen = {};
  const place = () => {
    const s = UI.view.s,
      w = el.offsetWidth,
      h = el.offsetHeight,
      x = (at[0] - W.cam.x) * s,
      y = (at[1] - W.cam.y) * s,
      r = x + 20 * s + w < UI.view.w - 8;
    if (who) {
      /* it is about somebody sitting next to you: over the two of you if there is room, or else on your other side, so it never covers them */
      const wx = (who.x - W.cam.x) * s,
        wy = (who.y - W.cam.y) * s,
        lo = UI.view.h * 0.13,
        up = min(y - 46 * s, wy - 38 * s) - h,
        side = wx > x ? x - 16 * s - w : x + 16 * s,
        list = document.querySelector('#hud .tl');
      let l = (x + wx) / 2 - w / 2,
        t = up;
      if (up < lo) {
        if (side >= 6 && side + w < UI.view.w - 8) {
          l = side;
          t = min(UI.view.h * 0.62 - h, max(lo, y - 46 * s - h / 2));
        } else t = min(UI.view.h - h - 8, max(y, wy) + 8 * s);
      }
      /* and clear of the list of jobs, if it can be */
      const edge = list ? list.offsetLeft + list.offsetWidth + 6 : 0;
      if (l < edge && t < list.offsetTop + list.offsetHeight) l = min(edge, max(x, wx));
      el.style.left = round(max(6, min(UI.view.w - w - 8, l))) + 'px';
      el.style.top = round(t) + 'px';
      return;
    }
    el.style.left = round(r ? x + 20 * s : max(6, x - 20 * s - w)) + 'px';
    el.style.top = round(min(UI.view.h * 0.62 - h, max(UI.view.h * 0.13, y - 46 * s - h / 2))) + 'px';
    el.classList.toggle('l', !r);
  };
  P.notice = p => {
    const g = G(),
      k = p.id + g.day;
    if (seen[k] || UI.set.notice === 0) return;
    const l = S.inPen(g, p).filter(r => r.id !== 'ivy');
    if (!l.length || (P.popOn && P.popOn())) return;
    seen[k] = 1;
    const i = max(
        0,
        l.findIndex(r => r.sign && !r.sign.seen)
      ),
      j = l[i].sign ? i : g.day % l.length,
      r = l[j],
      t = P.h.seeing(g, r, j);
    if (!t) return;
    P.caption(UI.bunny(r, 'front', 0.62), t, r.sign && !r.sign.seen ? 5.6 : 4.2);
  };
  /* a picture and a line next to you, for a few seconds. Nothing stops for it */
  P.caption = (pic, t, secs, about = null) => {
    who = about;
    if (UI.heard) UI.heard('', t.replace(/<[^>]+>/g, ''));
    el = el || document.getElementById('cap');
    el.innerHTML = `${pic}<p>${t}</p>`;
    UI.paint(el);
    el.className = 'on';
    at = [W.player.x, W.player.y];
    left = Math.max(secs * 1.3, 2.5 + t.length * 0.075);
    place();
  };
  P.capOff = () => {
    left = 0;
    if (el) el.className = '';
  };
  P.noticeTick = dt => {
    if (!left) return;
    left = max(0, left - dt);
    if (UI.busy() || M.cut || UI.onTitle || Math.hypot(W.player.x - at[0], W.player.y - at[1]) > 150) left = 0;
    if (!left) {
      el.className = '';
      return;
    }
    place();
  };
  P.noticeOff = () => {
    left = 0;
    if (el) el.className = '';
    for (const k in seen) delete seen[k];
  };

  /* ---------- things in the yard, from the first day ---------- */
  const se = g => S.season(g.day),
    wx = g => S.weather(g).k,
    by = (g, l, n = 0) => l[(g.day * 3 + n) % l.length];
  D.SIGHT = {
    gate: {
      at: [36, 218],
      t: g =>
        wx(g) === 'snow'
          ? WORDS.notice.somebodyHasWrittenHello
          : wx(g) === 'rain'
            ? WORDS.notice.theGateSqueaksLess
            : by(g, [
                WORDS.notice.theGateSqueaksOn,
                WORDS.notice.everyOneOfThem,
                g.gone.length > 2 ? WORDS.notice.youCanAlwaysTell : WORDS.notice.youLeaveItOn
              ])
    },
    box: {
      at: [66, 220],
      t: g =>
        by(g, [WORDS.notice.noPostIvyHas, WORDS.notice.aLeafletAboutDouble, WORDS.notice.nothingTodayThePostman], 1)
    },
    line: {
      at: g => (g.own.shop && g.own.hut && g.ch >= 4 ? [548, 424] : [300, 436]),
      if: g => se(g) !== 3 && wx(g) !== 'rain',
      t: g => by(g, [WORDS.notice.fourTowelsAllOf, WORDS.notice.oneOfTheseUsed, WORDS.notice.theySmellOfOutside], 2)
    },
    lamp: {
      at: [552, 254],
      t: g =>
        g.min >= S.DUSK - 60
          ? by(g, [
              WORDS.notice.itHasJustCome,
              se(g) === 1 ? WORDS.notice.thereAreNineMoths : WORDS.notice.thereIsAWarm
            ])
          : WORDS.notice.itComesOnBy
    },
    wall: {
      at: [900, 104],
      if: g => !g.own.land || 1,
      t: g =>
        by(
          g,
          [
            se(g) === 0 ? WORDS.notice.lambsOverTheWall : WORDS.notice.sheepOverTheWall,
            WORDS.notice.youCanSeeThe,
            WORDS.notice.thereIsMossIn
          ],
          3
        )
    },
    tree: {
      at: [540, 532],
      t: g =>
        [
          WORDS.notice.itHasAllCome,
          WORDS.notice.itIsTenDegrees,
          WORDS.notice.itIsLettingGo,
          wx(g) === 'snow' ? WORDS.notice.theSnowHasFilled : WORDS.notice.youCanSeeAn
        ][se(g)]
    },
    bush: {
      at: [250, 270],
      t: g => by(g, [WORDS.notice.somethingInThisBush, WORDS.notice.thereIsAWren, WORDS.notice.ivyHasBeenThrough], 1)
    },
    beds: {
      at: [664, 344],
      if: g => g.own.greensbed && !S.canPick(g),
      t: g =>
        se(g) === 3
          ? WORDS.notice.nothingToPickIt
          : by(g, [WORDS.notice.parsleyDoingItsBest, WORDS.notice.itHasBeenNibbled, WORDS.notice.somethingHasComeUp], 2)
    }
  };
  P.moreSights = (g, add) => {
    for (const k in D.SIGHT) {
      const u = D.SIGHT[k];
      if (u.if && !u.if(g)) continue;
      add({
        id: 'see' + k,
        at: typeof u.at === 'function' ? u.at(g) : u.at,
        r: 20,
        soft: 1,
        label: 'Look',
        icon: 'eye',
        do: () => UI.tell(u.t(g))
      });
    }
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
