/* The Lucky Lop: people who can walk. Front, back and side views, a four-step walk, sitting, carrying, and hats. Needs scene.js */
(LL => {
  const { Px, INK, thing } = LL;
  /* o: skin, hair, top, leg (ramps), style 'short'|'long'|'bun'|'curly'|'bald', hat, glasses, beard, apron, logo. dir: 'd'|'u'|'r'. f: 0-3. act: ''|'sit'|'carry'|'tend'|'wave'. say: mouth open */
  LL.walker = (o, dir = 'd', f = 0, act = '', say = 0, blink = 0) => {
    const {
      skin,
      hair,
      top,
      leg = ['#3c3a4a', '#55576d', '#737894', '#949ab2', '#b7bccd'],
      style = 'short',
      hat,
      glasses,
      beard,
      apron,
      logo = 0,
      boots = ['#24503a', '#3a7a4b', '#6cb36a']
    } = o;
    const sit = act === 'sit',
      w = 34,
      h = sit ? 42 : 56,
      cx = 17,
      st = [0, 1, 0, -1][f],
      up = sit ? 0 : f % 2 ? 0 : 1,
      by = sit ? -14 : 0;
    return thing(w, h, p => {
      const S = (l, r, q = {}) => p.soft(l, r, { depth: 4, ...q }),
        part = (fn, a = 0.4) => p.part(fn, INK, a),
        Y = y => y - (sit ? 0 : up) + 1;
      const boot = (x, y, side) => {
        p.rect(x, y, side ? 8 : 6, 5, boots[1]);
        p.rect(x, y, side ? 5 : 6, 1, boots[2]);
        p.rect(x, y + 4, side ? 8 : 6, 1, boots[0]);
      };
      if (sit) {
        if (dir === 'r') {
          S(
            [
              [cx + 1, 35, 7, 3.6],
              [cx + 6, 36, 4, 3]
            ],
            leg,
            { depth: 3 }
          );
          boot(cx + 7, 36, 1);
        } else {
          S(
            [
              [cx - 5.6, 35, 6, 3.8],
              [cx + 5.6, 35, 6, 3.8]
            ],
            leg,
            { depth: 3 }
          );
          boot(cx - 11, 37);
          boot(cx + 5, 37);
        }
      } else if (dir === 'r') {
        const a = st * 4.6,
          L = (x, rr, far) => {
            S([[cx + x * 0.55, 40, 2.9, 7.6, rr]], far ? leg.map((c, i) => leg[Math.max(0, i - 1)]) : leg, {
              depth: 3
            });
            boot(Math.round(cx - 3 + x), 47 - (st && Math.sign(x) < 0 ? 2 : 0), 1);
          };
        L(-a, a * 0.075, 1);
        L(a, -a * 0.075, 0);
      } else
        for (const q of [-1, 1]) {
          const k = st * q,
            lift = k < 0 ? 3 : 0;
          S([[cx + q * 3.5, 40 - lift * 0.5, 2.9, 7.4 - lift * 0.4]], leg, { depth: 3 });
          boot((cx + q * 3.5 - 3) | 0, 47 - lift + (k > 0 ? 1 : 0));
        }
      const ty = Y(27),
        back = dir === 'u',
        side = dir === 'r',
        hy = Y(11.5);
      if (style === 'long' && !back)
        S(side ? [[cx - 3.4, hy + 4.5, 5, 9]] : [[cx, hy + 3.6, 8.6, 9.6]], hair, { depth: 5 });
      if (side) {
        const far = [[cx + 1 - st * 3.4, ty + 0.5, 2.2, 5.8, st * 0.5]];
        if (act !== 'carry')
          S(
            far,
            top.map((c, i) => top[Math.max(0, i - 1)]),
            { depth: 3 }
          );
      }
      part(t => t.soft(side ? [[cx, ty, 5.4, 7.7]] : [[cx, ty, 6.7, 7.7]], top, { depth: 4.5 }), 0);
      if (apron && !back) {
        p.rect(cx - (side ? 0 : 4), ty - 2, side ? 5 : 8, 9, '#fff6df');
        p.rect(cx - (side ? 0 : 4), ty - 2, side ? 5 : 8, 1, '#ffffff');
        p.rect(cx - (side ? 0 : 1), ty + 2, 2, 2, '#ee4630');
      }
      if (logo && !back && !side) {
        p.rect(cx + 1, ty - 3, 3, 1, '#ee4630');
        p.rect(cx + 1, ty - 2, 3, 1, '#ffd400');
      }
      const hand = (x, y) => p.oval(x, y, 1.9, 1.9, skin[2]);
      if (side) {
        if (act === 'carry' || act === 'tend') {
          part(t => t.soft([[cx + 5, ty, 5, 2.3]], top, { depth: 3 }));
          hand(cx + 10.4, ty + 0.4);
        } else if (act === 'wave') {
          part(t => t.soft([[cx + 4.4, ty - 6, 2.3, 5.4, 0.5]], top, { depth: 3 }));
          hand(cx + 7.4, ty - 12);
        } else {
          const s = sit ? 0.6 : st * 0.5;
          part(t => t.soft([[cx + (sit ? 3 : st * 2.8), ty + 0.4, 2.4, 6, -s]], top, { depth: 3 }));
          hand(cx + (sit ? 7 : st * 6), ty + 6.4 - Math.abs(st) * 1.2);
        }
      } else
        for (const q of [-1, 1]) {
          if (act === 'carry' && !back) {
            part(t => t.soft([[cx + q * 6, ty + 1, 2.4, 4.6, q * 0.7]], top, { depth: 3 }));
            hand(cx + q * 3.4, ty + 4.6);
          } else if (act === 'wave' && q > 0) {
            const sw = f % 2 ? 1.6 : 0;
            part(t => t.soft([[cx + 8.4, ty - 7, 2.3, 5.6, 0.35]], top, { depth: 3 }));
            hand(cx + 10 + sw, ty - 13.4);
          } else {
            const k = st * q;
            part(t => t.soft([[cx + q * 7.7, ty - k * 0.8, 2.4, 6 - Math.abs(k) * 0.5, -q * 0.16]], top, { depth: 3 }));
            hand(cx + q * 8.5, ty + 6.6 - k * 1.2);
          }
        }
      const HD = side ? [[cx + 0.8, hy, 6.8, 7]] : [[cx, hy, 7.1, 7.1]];
      part(t => t.soft(HD, back && style !== 'bald' ? hair : skin, { depth: 6 }), 0.4);
      if (back) {
        if (style === 'long') part(t => t.soft([[cx, hy + 4, 7.8, 9]], hair, { depth: 5 }), 0.3);
        if (style === 'curly')
          S(
            [
              [cx - 4, hy - 4, 4.6, 4.4],
              [cx + 4, hy - 4, 4.6, 4.4],
              [cx, hy, 7.8, 6]
            ],
            hair,
            { fur: 1.6 }
          );
        if (style === 'bun') part(t => t.soft([[cx, hy - 8, 3.6, 3.2]], hair, { depth: 3 }), 0.4);
        if (style === 'bald') S([[cx, hy + 3, 7, 3]], hair, { depth: 3 });
      } else if (side) {
        if (style !== 'bald')
          S(
            [
              [cx - 1, hy - 4.6, 7, 4.2],
              [cx - 4, hy - 0.6, 3.2, 5]
            ],
            hair,
            { k: 2, fur: 0.6 }
          );
        else S([[cx - 4.6, hy + 1.4, 2.4, 3.4]], hair, { depth: 3 });
        if (style === 'curly')
          S(
            [
              [cx - 3, hy - 4, 5.4, 4.8],
              [cx + 3, hy - 5, 4, 3.2]
            ],
            hair,
            { fur: 1.6 }
          );
        if (style === 'bun') part(t => t.soft([[cx - 6.4, hy - 5, 3.2, 3.2]], hair, { depth: 3 }), 0.4);
        if (blink) p.rect(cx + 4, hy + 1, 2, 1, '#2a1c28');
        else {
          p.rect(cx + 4, hy - 0.5, 2, 3, '#2a1c28');
          p.rect(cx + 5, hy - 0.5, 1, 1, '#ffffff');
        }
        p.rect(cx + 7, hy + 1.6, 1, 2, skin[1]);
        p.rect(cx + 2, hy + 3.4, 2, 1, '#f0948a', 0.7);
        p.rect(cx + 5, hy + 4.6, say ? 2 : 2, say ? 2 : 1, '#a34f4a');
        if (beard) S([[cx + 2.4, hy + 5, 4.4, 2.8]], hair, { fur: 1 });
        if (glasses) {
          p.rect(cx + 3, hy - 1, 4, 1, INK);
          p.rect(cx + 3, hy + 3, 4, 1, INK);
          p.rect(cx + 3, hy - 1, 1, 5, INK);
          p.rect(cx + 6, hy - 1, 1, 5, INK);
          p.rect(cx - 2, hy, 5, 1, INK);
        }
      } else {
        if (style !== 'bald')
          S(
            [
              [cx, hy - 5.1, 7.7, 4.3],
              [cx - 6.4, hy - 1.8, 2.2, 4],
              [cx + 6.4, hy - 2.2, 2, 3.6]
            ],
            hair,
            { k: 2, fur: 0.6 }
          );
        else
          S(
            [
              [cx - 6.4, hy + 0.6, 1.8, 3],
              [cx + 6.4, hy + 0.6, 1.8, 3]
            ],
            hair,
            { depth: 3 }
          );
        if (style === 'curly')
          S(
            [
              [cx - 5, hy - 5, 4.4, 4.2],
              [cx + 5, hy - 5, 4.4, 4.2],
              [cx, hy - 7, 5, 3.6]
            ],
            hair,
            { fur: 1.6 }
          );
        if (style === 'bun') part(t => t.soft([[cx, hy - 9.4, 3.4, 3]], hair, { depth: 3 }), 0.4);
        for (const x of [cx - 4, cx + 2]) {
          if (blink) p.rect(x, hy + 1, 2, 1, '#2a1c28');
          else {
            p.rect(x, hy - 0.5, 2, 3, '#2a1c28');
            p.rect(x, hy - 0.5, 1, 1, '#ffffff');
          }
        }
        p.rect(cx - 5, hy + 3.4, 2, 1, '#f0948a', 0.7);
        p.rect(cx + 3, hy + 3.4, 2, 1, '#f0948a', 0.7);
        p.rect(cx - 1, hy + 4.6, 2, say ? 2 : 1, '#a34f4a');
        if (beard) {
          S([[cx, hy + 6, 5.4, 2.8]], hair, { fur: 1 });
          p.rect(cx - 1, hy + 4.6, 2, 1, '#a34f4a');
        }
        if (glasses)
          for (const x of [cx - 5, cx + 1]) {
            p.rect(x, hy - 1, 4, 1, INK);
            p.rect(x, hy + 3, 4, 1, INK);
            p.rect(x, hy - 1, 1, 5, INK);
            p.rect(x + 3, hy - 1, 1, 5, INK);
          }
        if (glasses) p.rect(cx - 1, hy, 2, 1, INK);
      }
      if (hat) {
        const c = {
          flat: ['#4a4038', '#6b5d4c', '#8c7a62', '#a99679', '#c4b395'],
          woolly: ['#7e221b', '#a93325', '#ee4630', '#ff7a5c', '#ffb39a'],
          sun: ['#b98f4a', '#d9b26a', '#f0d08c', '#fae6b4', '#fff6dc'],
          post: ['#6b1d1b', '#97302a', '#c4453a', '#e0705c', '#ffa48c']
        }[hat];
        part(
          t =>
            t.soft(
              hat === 'sun'
                ? [
                    [cx, hy - 4.4, 11, 2.4],
                    [cx, hy - 7, 6.6, 3.6]
                  ]
                : hat === 'woolly'
                  ? [[cx, hy - 5.4, 7.8, 4.6]]
                  : [[cx + (side ? 2 : 0), hy - 5.6, side ? 8.4 : 8, 3.2]],
              c,
              { depth: 4 }
            ),
          0.6
        );
        if (hat === 'woolly') {
          S([[cx, hy - 10, 2.4, 2.4]], ['#c9ac7f', '#dcc9a3', '#fff6df', '#ffffff', '#ffffff'], { fur: 1, depth: 2 });
          p.rect(cx - 7, hy - 3, 14, 2, c[3]);
        }
        if (hat === 'sun') p.rect(cx - 6, hy - 6, 12, 1, '#ee4630');
      }
    });
  };
  /* a child is the same drawing with a third of the rows below the chin left out */
  const grown = LL.walker;
  LL.walker = (o, ...how) => {
    const c = grown(o, ...how);
    if (!o.kid) return c;
    const keep = [],
      n = new Px(c.w, c.h),
      row = c.w * 4;
    for (let y = 0; y < c.h; y++) if (y < 24 || y % 3) keep.push(y);
    keep.forEach((y, i) => n.d.set(c.d.subarray(y * row, (y + 1) * row), (c.h - keep.length + i) * row));
    return n;
  };
  /* a person made from the lists in data.js */
  LL.who = (k, look) => {
    const D = globalThis.LD,
      x = typeof k === 'string' ? D.PEOPLE[k] : k;
    return {
      ...x,
      skin: D.SKIN[x.skin || 'a'],
      hair: D.HAIR[x.hair || 'brown'],
      top: D.TOP[x.top || 'navy'],
      style: x.style || (x.long ? 'long' : 'short')
    };
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
if (typeof module !== 'undefined') module.exports = globalThis.LL;
