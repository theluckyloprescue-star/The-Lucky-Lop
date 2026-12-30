/* The Lucky Lop: stepping inside. Every building has one room, and one gentle thing to do there.
   Each room is a close-up: a picture, a line or two, and a couple of buttons */
(LL => {
  const { Px, thing, INK, WOOD, rnd } = LL,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    Ld = LL.Land;
  const { min, max, round, floor, sin, cos, PI, abs, random } = Math,
    G = () => M.g,
    art = C.art,
    pic = (k, f) => W.spr('close:' + k, f),
    pick = a => a[(random() * a.length) | 0],
    { btn, row } = P.h;

  /* ---------- the parts every room is made of ---------- */
  /* words on the left, what you can do on the right, the way out on the left at the bottom */
  const page = v =>
    `<div class="c-tl"><div class="nm"><b>${v.name}</b></div>${v.say ? `<p class="say1">${v.say}</p>` : ''}</div><div class="c-br">${(
      v.do || []
    )
      .filter(Boolean)
      .map(
        ([k, t, s, no, val, c]) =>
          `<button class="big1 ${c || ''}" data-c="${k}" ${val !== undefined ? `data-v="${val}"` : ''} ${no ? 'disabled' : ''}><span>${t}${no || s ? `<small>${no || s}</small>` : ''}</span></button>`
      )
      .join(
        ''
      )}</div><div class="c-bl">${v.stuck ? '' : (v.paint ? C.btn('paint', WORDS.rooms.newColour, 'soft') : '') + C.btn('out', v.out || WORDS.rooms.goOutside, 'soft')}</div>`;
  let at = '';
  const room = (v, o) => {
    const ui = () => page(v),
      show = (say, d) => {
        if (say !== undefined) v.say = say;
        if (d !== undefined) v.do = d;
        if (C.on === me) C.ui(ui());
      },
      me = {
        id: 'room_' + at,
        inside: 1,
        weather: S.weather(G()).k,
        ui,
        ...o,
        on: { out: () => leave(), paint: () => P.paintIt(v.paint), ...o.on },
        back: () => !v.stuck && leave()
      };
    const leave =
      o.leave ||
      (async () => {
        M.save();
        await C.close(() => W.refresh());
      });
    return { me, show, leave, go: () => C.open(me) };
  };
  /* somebody, at the size they are in the yard */
  const who = (x, look, X, Y, t, o = {}) => {
    const bl = (floor(t * 9) + round(X)) % 41 < 2 ? 1 : 0,
      say = o.say && floor(t * 8) % 2 ? 1 : 0,
      l = LL.who(look),
      c = pic('pp' + JSON.stringify(l) + (o.dir || 'd') + (o.act || '') + bl + say + (o.f || 0), () =>
        LL.walker(l, o.dir === 'l' ? 'r' : o.dir || 'd', o.f || 0, o.act || '', say, bl)
      );
    const s = pic('ppsh', () => {
      const p = new Px(26, 9);
      p.oval(13, 4.5, 12, 4, '#120d18', 0.32);
      return p;
    });
    x.drawImage(s, round(X - 13), round(Y - 5));
    if (o.dir === 'l') {
      x.save();
      x.translate(round(X + c.width / 2), round(Y - c.height + 4));
      x.scale(-1, 1);
      x.drawImage(c, 0, 0);
      x.restore();
    } else x.drawImage(c, round(X - c.width / 2), round(Y - c.height + 4));
    return c;
  };
  const breath = t => (floor(t * 0.95) % 2 ? { breath: 1.6 } : {}),
    bun = (x, r, pose, X, Y, s, o = {}) => {
      const c = C.big([r.coat || r, pose, 0, o.e || {}], s);
      C.sit(x, c, X, Y, s, o.flip, o.z || 0);
      return c;
    };
  const hearts = l => ({
    add(X, Y, n = 3) {
      for (let i = 0; i < n; i++) l.push({ x: X - 16 + random() * 32, y: Y, t: -i * 0.25 });
    },
    draw(x, dt) {
      for (const e of l) {
        e.t += dt;
        if (e.t < 0) continue;
        if (!e.on) {
          e.on = 1;
          A.play('heart');
        }
        x.globalAlpha = max(0, min(1, 1.6 - e.t));
        x.drawImage(
          W.spr('heart', () => LL.heart()),
          round(e.x + sin(e.t * 4) * 5),
          round(e.y - e.t * 34)
        );
        x.globalAlpha = 1;
      }
      for (let i = l.length; i--;) if (l[i].t > 1.6) l.splice(i, 1);
    }
  });
  const light = (p, x, y, a, b, c = '#ffd98a', k = 0.05, n = 9) => {
    for (let i = n; i > 0; i--) p.oval(x, y, (a * i) / n, (b * i) / n, c, k);
  };
  const planked = (w, h, fy, wall, floorC = ['#5a3d31', '#7d5641', '#976b4d', '#ab8061'], up = 1) => {
    const p = new Px(w, h);
    LL.planks(p, 0, 0, w, fy, wall, up, up ? 13 : 9);
    p.rect(0, fy - 3, w, 4, wall[0]);
    LL.planks(p, 0, fy, w, h - fy, floorC, 0, 17);
    return p;
  };
  const table = (p, x, y, w, c = WOOD) => {
    LL.planks(p, x, y, w, 9, c, 0, 9);
    p.rect(x, y, w, 1, c[4]);
    p.rect(x, y + 9, w, 2, c[1]);
    for (const q of [x + 6, x + w - 12]) {
      p.rect(q, y + 11, 6, 34, c[2]);
      p.rect(q, y + 11, 1, 34, c[4]);
    }
  };
  const bale = (p, x, y, w = 52, h = 30) => {
    p.rect(x, y, w, h, '#d5a946');
    p.rect(x, y, w, 3, '#fae39d');
    for (let i = 0; i < w * 1.3; i++)
      p.rect(x + rnd(i, x, 3) * (w - 4), y + 3 + rnd(i, x, 4) * (h - 4), 4, 1, i % 2 ? '#f0cf73' : '#b5842f');
    p.rect(x + 9, y, 2, h, '#ee4630');
    p.rect(x + w - 11, y, 2, h, '#ee4630');
    p.rect(x, y + h - 1, w, 1, '#8a6428');
  };
  LL.rooms = {
    page,
    room,
    who,
    bun,
    hearts,
    light,
    planked,
    table,
    bale,
    meadow: (...a) => meadow(...a),
    nest: (...a) => nest(...a)
  };

  /* ---------- the play run: sit on the grass and watch ---------- */
  const DIG = () =>
    art.soft(118, 52, p => {
      p.rect(4, 14, 110, 34, WOOD[2]);
      LL.planks(p, 4, 24, 110, 24, WOOD, 0, 8);
      p.rect(8, 10, 102, 18, '#5a3a28');
      for (let i = 0; i < 40; i++)
        p.oval(12 + rnd(i, 1, 40) * 94, 13 + rnd(i, 2, 40) * 13, 4, 2, i % 2 ? '#6f4a34' : '#4b3029');
      p.rect(2, 8, 114, 4, WOOD[4]);
      p.rect(2, 12, 114, 1, WOOD[1]);
      p.rect(2, 24, 114, 3, WOOD[3]);
    });
  const TUBE = () =>
      art.soft(110, 62, p => {
        for (let i = 0; i < 40; i++)
          p.oval(34 + i * 1.3, 32, 22, 26, i > 33 ? '#2f6a94' : i % 9 < 2 ? '#3b7ba8' : '#4a90bd');
        p.oval(60, 14, 34, 5, '#79b9dc', 0.7);
        p.oval(30, 32, 23, 27, '#79b9dc');
        p.oval(30, 33, 18, 22, '#141b3d');
      }),
    LOOK = () =>
      art.soft(124, 78, p => {
        p.rect(48, 14, 72, 9, WOOD[4]);
        LL.planks(p, 48, 17, 72, 9, WOOD, 0, 9);
        for (const x of [54, 106]) {
          p.rect(x, 26, 7, 48, WOOD[2]);
          p.rect(x, 26, 2, 48, WOOD[4]);
        }
        for (let i = 0; i < 44; i++) p.rect(4 + i, 72 - i * 1.2, 6, 5, i % 7 < 2 ? WOOD[1] : WOOD[3]);
      });
  const meadow = (w, h, se) => {
    const p = new Px(w, h),
      g = LL.SEASON[se].g,
      f = round(h * 0.36);
    LL.Weather.sky(p, w, f);
    for (let i = 0; i * 34 < w + 40; i++) {
      const t = LL.tree(se, 30 + (i % 4), 17);
      LL.light(t, [0.78, 0.84, 0.94]);
      p.blit(t, i * 34 - 18, f - t.h + 8 + (i % 2) * 3);
    }
    LL.grass(p, se, 0, f, w, h - f);
    p.rect(0, f, w, 6, g[0], 0.5);
    LL.mesh(p, 0, round(f * 0.42), w, f + 14 - round(f * 0.42), 0.34);
    for (let x = 20; x < w; x += 120) {
      p.rect(x, round(f * 0.36), 5, f + 18 - round(f * 0.36), WOOD[2]);
      p.rect(x, round(f * 0.36), 1, f + 18 - round(f * 0.36), WOOD[4]);
    }
    p.rect(0, round(f * 0.38), w, 4, WOOD[3]);
    p.rect(0, round(f * 0.38), w, 1, WOOD[4]);
    p.rect(0, f + 12, w, 4, WOOD[3]);
    p.rect(0, f + 16, w, 1, WOOD[1]);
    if (se !== 'winter') light(p, w * 0.5, h * 0.86, 78, 20, '#fff2b0', 0.06, 6);
    for (let i = 0; i < 26; i++) p.blit(LL.tuft(se, i % 7), rnd(i, 1, 41) * w, f + 26 + rnd(i, 2, 41) * (h - f - 40));
    return p;
  };
  P.playWatch = side => {
    const g = G(),
      o1 = S.playWatch(g, side);
    if (!o1) return;
    const l = o1.l,
      v = { name: UI.list(l.map(r => r.name)), out: WORDS.rooms.leaveThemToIt, say: '' },
      H = [],
      ht = hearts(H),
      se = D.SEASONS[S.season(g.day)];
    let at = null,
      told = 0,
      dirt = [];
    const spots = (w, h) => ({
      dig: [w * 0.2, h * 0.84],
      tube: [w * 0.35, h * 0.62],
      look: [w * 0.84, h * 0.66],
      sun: [w * 0.56, h * 0.88]
    });
    const go = (b, k) => {
        b.to = k;
        b.st = 'hop';
        b.fx = b.x;
        b.fy = b.y;
        b.p = 0;
      },
      r1 = room(v, {
        draw(x, w, h, t, dt) {
          const s = round((h / 200) * 10) / 10,
            sp = spots(w, h);
          x.drawImage(
            pic(`mead${se}${S.weather(g).k}${w}x${h}`, () => meadow(w, h, se)),
            0,
            0
          );
          C.outdoors(x, w, h, t, { sky: round(h * 0.36) });
          if (!at)
            at = l.map((r, i) => ({ r, x: w * (0.5 + i * 0.12), y: h * 0.8, st: 'sit', t: 0.5 + i * 0.8, n: 0, p: 0 }));
          const D1 = pic('digb', DIG),
            T1 = pic('tubb', TUBE),
            L1 = pic('lookb', LOOK);
          x.drawImage(L1, round(sp.look[0] - 84), round(sp.look[1] - 48));
          x.drawImage(T1, round(sp.tube[0] - 30), round(sp.tube[1] - 48));
          const list = at.slice().sort((a, b) => a.y - b.y);
          for (const b of list) {
            b.t -= dt;
            if (b.st === 'sit' && b.t <= 0) {
              const best = S.spotOf(b.r);
              go(b, b.n++ % 2 === 0 ? best : pick(['dig', 'look', 'tube', 'sun']));
            }
            if (b.st === 'hop') {
              const q = sp[b.to],
                X = q[0] + (at.indexOf(b) ? 30 : 0),
                Y = q[1] + (at.indexOf(b) ? 6 : 0),
                d = Math.hypot(X - b.fx, (Y - b.fy) * 2) || 1;
              b.p = min(1, b.p + (dt * 150) / d);
              b.x = b.fx + (X - b.fx) * b.p;
              b.y = b.fy + (Y - b.fy) * b.p;
              const u = ((b.p * d) / 40) % 1;
              b.flip = X < b.fx ? 1 : 0;
              if (b.p < 1) {
                bun(x, b.r, u < 0.7 ? 'hop1' : 'hop2', b.x, b.y, s, { flip: b.flip, z: abs(sin(u * PI)) * 14 });
                if (u < 0.12) A.play('hop');
                continue;
              }
              b.st = b.to;
              b.t = 4.5 + random() * 2;
              if (b.to === S.spotOf(b.r) && (!told || (told < 2 && b.n > 2))) {
                told++;
                const f = o1.found === b.r,
                  line = S.say(D.PLAYSAY[b.to][(g.day + b.r.plays) % 3], b.r);
                r1.show(f ? S.say(D.PLAYKNOW[b.to], b.r) : line);
                if (f) {
                  A.play('good');
                  ht.add(b.x, b.y - s * 26, 4);
                }
              }
            }
            const q = breath(t + b.r.name.length),
              K = b.st;
            if (K === 'dig') {
              bun(x, b.r, 'eat', b.x, b.y - 14, s, { flip: b.flip, e: floor(t * 7) % 2 ? { dip: 1.8 } : {} });
              if (floor(t * 9) !== b.dd) {
                b.dd = floor(t * 9);
                if (b.dd % 5 === 0) A.play('dig');
                for (let i = 0; i < 2; i++)
                  dirt.push({
                    x: b.x + (b.flip ? 24 : -24) * s * 0.5,
                    y: b.y - 8,
                    vx: (b.flip ? 1 : -1) * (30 + random() * 60),
                    vy: -60 - random() * 60,
                    t: 0
                  });
              }
            } else if (K === 'look')
              bun(x, b.r, 'stand', sp.look[0] + 2, sp.look[1] - 33, s, {
                e: floor(t * 3) % 5 ? q : { twitch: 1 },
                flip: floor(t / 2.4) % 2
              });
            else if (K === 'tube') {
              x.save();
              x.beginPath();
              x.ellipse(round(sp.tube[0]), round(sp.tube[1] - 15), 18, 22, 0, 0, 7);
              x.clip();
              const c = C.big([b.r.coat, 'front', 0, floor(t * 5) % 7 ? {} : { twitch: 1 }], s);
              x.drawImage(
                c,
                round(sp.tube[0] - c.width / 2),
                round(sp.tube[1] + 12 - c.height + max(0, sin(t * 1.1)) * 26)
              );
              x.restore();
            } else
              bun(x, b.r, K === 'sun' ? 'flop' : 'loaf', b.x, b.y, s, {
                flip: b.flip,
                e: K === 'sun' ? { eyes: 'half', ...q } : q
              });
            if (K !== 'sit' && K !== 'hop' && b.t <= 0) {
              b.st = 'sit';
              b.t = 0.1;
            }
          }
          x.drawImage(D1, round(sp.dig[0] - 59), round(sp.dig[1] - 26), D1.width, D1.height);
          x.fillStyle = '#6f4a34';
          for (const d of dirt) {
            d.t += dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            d.vy += 260 * dt;
            x.fillRect(round(d.x), round(d.y), 2, 2);
          }
          dirt = dirt.filter(d => d.t < 0.8);
          ht.draw(x, dt);
        }
      });
    v.say = o1.again ? WORDS.rooms.youHaveSatHere : WORDS.rooms.outAndNotSure(v.name);
    return r1.go();
  };
  /* who could go out, and who is out already */
  P.playPick = () => {
    const g = G(),
      h = UI.open({ title: WORDS.rooms.thePlayRun, icon: 'run', w: 46, on: {} }),
      done = () => {
        W.refresh();
        M.save();
      },
      show = () => {
        const p = S.playAt(g),
          out = ['L', 'R'].filter(s => p[s].length),
          seen = new Set(),
          l = g.rab.filter(r => {
            if (r.away || S.away(r) || S.isOut(g, r) || seen.has(r.id)) return 0;
            const m = S.partner(g, r);
            if (m) seen.add(m.id);
            return 1;
          }),
          full = !S.playSide(g),
          nm = r => UI.list([r, S.partner(g, r)].filter(Boolean).map(x => x.name));
        l.sort((a, b) => (S.playNo(g, a) ? 1 : 0) - (S.playNo(g, b) ? 1 : 0));
        h.set({
          title: WORDS.rooms.thePlayRun,
          help: 'play',
          icon: 'run',
          html: `${out
            .map(s => {
              const m = p[s].map(id => S.rabbit(g, id)).filter(Boolean);
              return `<div class="card row">${m.map(r => UI.bunny(r, 'front', 0.7)).join('')}<span class="grow">${WORDS.rooms.outNowListB(UI.list(m.map(r => r.name)), m.length > 1 ? 'are' : 'is')}</span>${btn('watch', WORDS.rooms.sitAndWatch, p['w' + s] ? '' : '15 minutes', '', `data-v="${s}"`)}${btn('home', WORDS.rooms.bringIn, '', 'soft', `data-v="${s}"`)}</div>`;
            })
            .join('')}${
            full
              ? `<p class="soft-t" style="margin-top:.3em">${WORDS.rooms.bothHalvesAreBusy}</p>`
              : `<p style="margin:.2em 0">${out.length ? WORDS.rooms.roomForOneMore : WORDS.rooms.whoWouldLikeTo}</p><div class="grid2">${
                  l
                    .map(r => {
                      const no = S.playNo(g, r);
                      return row(
                        'go',
                        r.id,
                        nm(r),
                        r.know.spot
                          ? 'Loves ' + D.SPOTS[S.spotOf(r)][0]
                          : r.plays
                            ? WORDS.rooms.hasBeenOutBefore
                            : WORDS.rooms.neverBeenOut,
                        no,
                        { img: UI.bunny(r, 'side', 0.62) }
                      );
                    })
                    .join('') || `<p>${WORDS.rooms.nobodyIsFreeJust}</p>`
                }</div>`
          }`,
          foot:
            btn('paint', WORDS.rooms.newColour, '', 'soft') +
            '<span class="grow"></span>' +
            btn('close', WORDS.rooms.leaveIt, '', 'soft'),
          on: {
            paint() {
              h.close();
              P.paintIt('play', P.playPick);
            },
            go(id) {
              const s = S.playGo(g, id);
              if (!s) return;
              h.close();
              done();
              A.play('hop');
              P.playWatch(s);
            },
            watch(s) {
              h.close();
              P.playWatch(s);
            },
            home(s) {
              S.playHome(g, s);
              A.play('hop');
              done();
              show();
            }
          }
        });
      };
    show();
  };

  /* ---------- the workshop ---------- */
  const bench = (w, h) => {
    const f = round(h * 0.52),
      p = planked(w, h, f, ['#33463c', '#42594c', '#557161', '#6c8a78', '#8fab9a']),
      cx = w / 2;
    p.rect(cx - 150, 18, 300, 62, INK);
    p.rect(cx - 148, 20, 296, 58, WOOD[2]);
    for (let y = 24; y < 76; y += 8) for (let x = cx - 142; x < cx + 142; x += 8) p.set(x, y, WOOD[0]);
    const tool = (x, y, k) => {
      p.rect(x + 3, y + 8, 4, 30, WOOD[3]);
      p.rect(x + 3, y + 8, 1, 30, WOOD[4]);
      if (k === 0) {
        p.rect(x - 4, y, 18, 9, '#8c97aa');
        p.rect(x - 4, y, 18, 2, '#dfe6ee');
      } else if (k === 1) {
        for (let i = 0; i < 30; i++) p.rect(x + 4 - 1, y - 4 + i, 3 + i * 0.3, 1, i % 2 ? '#b9c4d2' : '#8c97aa');
        p.rect(x - 1, y + 26, 14, 12, WOOD[3]);
      } else if (k === 2) {
        p.rect(x + 3, y - 4, 4, 22, '#b9c4d2');
        p.rect(x + 1, y + 18, 8, 18, '#c4453a');
        p.rect(x + 1, y + 18, 2, 18, '#ff8a6e');
      } else {
        p.oval(x + 5, y + 4, 8, 8, '#8c97aa');
        p.oval(x + 5, y + 4, 4, 4, WOOD[2]);
      }
    };
    [
      [-132, 0],
      [-104, 1],
      [-76, 2],
      [-50, 0],
      [-22, 3],
      [10, 2],
      [38, 0],
      [66, 1],
      [96, 3],
      [122, 2]
    ].forEach(([a, k]) => tool(round(cx + a), 30, k));
    const y = round(h * 0.56);
    table(p, round(cx - 170), y, 340);
    p.rect(cx + 60, y + 11, 74, 20, WOOD[2]);
    p.rect(cx + 62, y + 13, 70, 16, WOOD[3]);
    p.rect(cx + 62, y + 13, 70, 1, WOOD[4]);
    p.oval(cx + 97, y + 21, 4, 3, '#ffd400');
    p.rect(cx + 96, y + 21, 2, 4, INK);
    p.rect(cx - 150, y - 13, 26, 13, '#8c97aa');
    p.rect(cx - 156, y - 17, 38, 5, '#66718a');
    p.rect(cx - 144, y - 25, 4, 9, '#b9c4d2');
    for (let i = 0; i < 40; i++)
      p.oval(cx - 160 + rnd(i, 1, 44) * 320, y + 52 + rnd(i, 2, 44) * 30, 5, 2, i % 2 ? '#e3b077' : '#d9a463');
    bale(p, 18, h - 60);
    bale(p, w - 78, h - 58);
    light(p, cx, 6, 190, 120, '#ffe9b0', 0.02, 10);
    return p;
  };
  LL.toyPic = (k, s = 1) =>
    pic('toy' + k + s, () =>
      k === 'ball'
        ? art.soft(46, 44, p => {
            p.oval(23, 22, 19, 19, '#c98f4a');
            for (let i = 0; i < 9; i++) {
              p.line(6 + i * 2, 8 + i * 4, 40 - i, 12 + i * 3.6, i % 2 ? '#8e5a30' : '#eac27c');
              p.line(9 + i * 3, 38 - i, 15 + i * 3, 5 + i, i % 2 ? '#a9713c' : '#8e5a30');
            }
            p.oval(16, 14, 5, 4, '#f6dda0', 0.5);
          })
        : k === 'tube'
          ? art.soft(58, 40, p => {
              p.rect(14, 10, 32, 20, '#b57a45');
              p.rect(14, 10, 32, 4, '#d9a463');
              p.oval(14, 20, 4, 10, '#8e5a30');
              p.oval(46, 20, 5, 10, '#7a4a26');
              for (let i = 0; i < 13; i++) {
                p.line(46, 13 + i, 50 + rnd(i, 4) * 6, 6 + i * 2.3, i % 2 ? '#d5a946' : '#f0cf73');
                p.line(14, 13 + i, 9 - rnd(i, 5) * 6, 8 + i * 2, i % 2 ? '#d5a946' : '#fae39d');
              }
            })
          : art.soft(64, 34, p => {
              for (let j = 0; j < 20; j++)
                p.rect(8 - j * 0.2, 7 + j, 48 + j * 0.4, 1, j % 4 < 2 ? '#d5a946' : '#c0913a');
              for (let i = 0; i < 13; i++) p.rect(8 + i * 4, 7, 1, 20, '#a87a2a');
              for (let i = 0; i < 22; i++) p.rect(5 + i * 2.5, 27, 1, 3, '#f0cf73');
            })
    );
  const workshop = () => {
    const g = G();
    let toy = '',
      done1 = null,
      ham = 0;
    const v = { name: WORDS.rooms.theWorkshop, paint: 'workshop' },
      H = [],
      ht = hearts(H);
    const menu = say =>
      r.show(say, [
        ['toy', WORDS.rooms.makeAToy, '45 minutes, £1', S.toyNo(g)],
        P.make ? ['stall', WORDS.rooms.makeSomethingToSell, '', S.canMake(g)] : null,
        ['drawer', WORDS.rooms.tryTheDrawer, '', '', undefined, 'soft']
      ]);
    const r = room(v, {
      draw(x, w, h, t, dt) {
        x.drawImage(
          pic(`bench${w}x${h}`, () => bench(w, h)),
          0,
          0
        );
        C.lamp = 1;
        const y = round(h * 0.56),
          cx = w / 2;
        if (ham > 0) ham -= dt;
        if (toy && !done1) {
          const c = LL.toyPic(toy),
            k = 0.5 + 0.5 * sin(t * 9);
          x.drawImage(c, round(cx - 40 - c.width / 2), round(y - c.height + 4 - (done1 ? 0 : k * 2)));
        }
        if (done1) {
          const c = LL.toyPic(toy),
            s = 1.7;
          bun(x, done1, toy === 'mat' ? 'flop' : 'side', cx + 56, h - 22, s, {
            e: toy === 'mat' ? { eyes: 'half', ...breath(t) } : floor(t * 6) % 2 ? { nod: 2 } : { nod: 4 },
            flip: toy !== 'mat'
          });
          x.drawImage(c, round(cx - 24), round(h - 20 - c.height + 6 + (toy === 'ball' ? -abs(sin(t * 3)) * 4 : 0)));
        }
        ht.draw(x, dt);
      },
      on: {
        drawer() {
          const n = (g.drawer = (g.drawer || 0) + 1);
          A.play('knock');
          menu(S.has(g, 'farm') ? WORDS.rooms.itIsEmptyNow : D.DRAWER[min(n, D.DRAWER.length) - 1]);
        },
        stall: async () => {
          await r.leave();
          P.make();
        },
        toy() {
          r.show(WORDS.rooms.whatWillYouMake + D.TOYFACT, [
            ...Object.keys(D.TOYS).map(k => ['kind', D.TOYS[k].n, D.TOYS[k].d, '', k, 'soft']),
            ['menu', 'Back', '', '', undefined, 'soft']
          ]);
        },
        menu() {
          toy = '';
          menu(WORDS.rooms.itSmellsOfSawdust);
        },
        kind(k) {
          toy = k;
          const l = g.rab.filter(r => !r.away && !S.away(r) && !r.kits),
            best = l.slice().sort((a, b) => (a.toy ? 1 : 0) - (b.toy ? 1 : 0) || a.hearts - b.hearts);
          const h = UI.open({
            title: WORDS.rooms.whoIsItFor,
            icon: 'paw',
            w: 44,
            html: `<div class="grid2">${best.map(r => row('go', r.id, r.name, r.toy ? 'Has ' + low(D.TOYS[r.toy].n) : WORDS.rooms.noToyYet, '', { img: UI.bunny(r, 'side', 0.62) })).join('') || `<p>${WORDS.rooms.nobodyIsHereTo}</p>`}</div>`,
            foot: btn('close', 'Back', '', 'soft'),
            on: {
              go(id) {
                h.close();
                make(id);
              },
              close() {
                h.close();
                toy = '';
                menu(WORDS.rooms.itSmellsOfSawdust);
              }
            }
          });
        }
      }
    });
    const make = id => {
      v.stuck = 1;
      r.show(WORDS.rooms.measureCutTieAnd, []);
      let n = 0;
      const run = M.run,
        iv = setInterval(() => {
          if (run !== M.run || C.on !== r.me) return clearInterval(iv);
          A.play(toy === 'tube' ? 'hay' : 'hammer');
          if (++n < 4) return;
          clearInterval(iv);
          const say = S.toyFor(g, id, toy);
          W.min = max(W.min, g.min - 45);
          done1 = S.rabbit(g, id);
          v.stuck = 0;
          A.play('good');
          ht.add(W.view.w / 2 + 56, W.view.h * 0.6, 4);
          menu(say);
          M.save();
        }, 520);
    };
    v.say = g.met.shopfirst ? WORDS.rooms.itSmellsOfSawdust : WORDS.rooms.aProperBenchAnd;
    g.met.shopfirst = g.met.shopfirst || g.day;
    r.go();
    menu(v.say);
  };
  const low = UI.low;

  /* ---------- the cottage ---------- */
  const BL = { stars: ['#2f3e6b', '#ffe58a'], patch: ['#c4453a', '#fff6df'], soft: ['#f0b7c8', '#fff0f4'] };
  const nest = (w, h, k) => {
    const f = round(h * 0.46),
      p = art.room(w, h, { fy: f, wx: round(w * 0.5 - 40), wall: ['#7a6a86', '#8a7a96', '#a597b0'] }),
      cx = round(w * 0.56),
      y = h - 30;
    p.rect(26, f - 26, 46, 48, INK);
    p.rect(27, f - 25, 44, 46, WOOD[3]);
    p.rect(27, f - 25, 44, 2, WOOD[4]);
    p.rect(30, f - 5, 38, 1, WOOD[1]);
    p.rect(44, f - 40, 10, 15, '#c98d1e');
    for (let j = 0; j < 14; j++) p.rect(41 - j * 0.5, f - 54 + j, 16 + j, 1, '#ffe9b0');
    light(p, 49, f - 40, 150, 100, '#ffd98a', 0.045, 10);
    p.oval(cx, y + 4, 138, 30, '#8a6428');
    p.oval(cx, y, 134, 28, '#d5a946');
    for (let i = 0; i < 330; i++) {
      const a = rnd(i, 1, 45) * 6.28,
        d = Math.sqrt(rnd(i, 2, 45));
      p.rect(cx + cos(a) * d * 130, y + sin(a) * d * 26, 6, 1, ['#f0cf73', '#fae39d', '#b5842f'][i % 3]);
    }
    if (k) {
      const [a, b] = BL[k];
      for (let j = 0; j < 26; j++) {
        const ww = 96 * Math.sqrt(1 - ((j - 13) / 13.4) ** 2);
        p.rect(cx - ww, y - 12 + j, ww * 2, 1, a);
      }
      for (let i = 0; i < 26; i++) {
        const an = rnd(i, 3, 46) * 6.28,
          d = Math.sqrt(rnd(i, 4, 46)) * 0.86,
          X = cx + cos(an) * d * 90,
          Y = y + 1 + sin(an) * d * 11;
        if (k === 'stars') {
          p.rect(X - 1, Y, 3, 1, b);
          p.rect(X, Y - 1, 1, 3, b);
        } else if (k === 'patch') p.rect(X - 4, Y - 2, 9, 4, i % 3 ? b : '#ffd400');
        else p.oval(X, Y, 3, 1.4, b);
      }
    }
    return p;
  };
  const cottage = () => {
    const g = G(),
      l = S.cotNew(g),
      H = [],
      ht = hearts(H);
    let k = (l[0] && l[0].blanket) || '',
      sat = !!k;
    const r0 = l[0],
      v = { name: WORDS.rooms.newArrivals, paint: 'cottage' },
      said = D.BLANKETS;
    const r = room(v, {
      draw(x, w, h, t, dt) {
        C.room(
          x,
          pic(`nest${k}${w}x${h}`, () => nest(w, h, k)),
          w,
          { fy: round(h * 0.46), wx: round(w * 0.5 - 40) },
          t
        );
        const cx = round(w * 0.56),
          s = round((h / 92) * 10) / 10;
        l.forEach((q, i) =>
          bun(
            x,
            q,
            sat ? 'loaf' : 'front',
            cx + (l.length > 1 ? (i ? 46 : -46) : 0),
            h - 30,
            s * (l.length > 1 ? 0.8 : 1),
            {
              flip: i,
              e: sat
                ? { eyes: floor(t / 3) % 3 ? 'half' : 'shut', ...breath(t) }
                : floor(t * 6) % 9
                  ? breath(t)
                  : { twitch: 1 }
            }
          )
        );
        ht.draw(x, dt);
      },
      on: {
        bl(q) {
          k = q;
          const o = S.cotSit(g, r0.id, q);
          W.min = max(W.min, g.min - 25);
          sat = 1;
          A.play('care');
          ht.add(W.view.w * 0.56, W.view.h * 0.5, 5);
          r.show(WORDS.rooms.youSitOnThe(S.say(WORDS.rooms.nLetsOutA, r0), o.first ? ' ' + S.traitSay(r0) : ''), []);
          M.save();
        }
      }
    });
    v.say = !r0
      ? WORDS.rooms.nobodyNewTonightThe(g.tally.cot ? WORDS.rooms.haveHadAQuiet(g.tally.cot) : '')
      : sat
        ? S.say(WORDS.rooms.nIsAsleepOr, r0)
        : S.say(WORDS.rooms.nHasOnlyJust, r0);
    v.do = r0 && !sat ? Object.keys(said).map(q => ['bl', said[q], '', '', q, 'soft']) : [];
    r.go();
  };
  S.traitSay = r => {
    const t = D.TRAITS && D.TRAITS[r.trait];
    return t ? S.say(WORDS.rooms.youThinkNMight + (t.n || t[0] || r.trait).toLowerCase() + '.', r) : '';
  };

  /* ---------- the care room ---------- */
  const ward = (w, h) => {
    const f = round(h * 0.5),
      p = art.room(w, h, {
        fy: f,
        wx: w - 118,
        wall: ['#a9bccb', '#c6d5df', '#e0eaf0'],
        floor: ['#7d8da0', '#8b9bae', '#9aa9bb', '#a9b7c7']
      });
    const q = round(w * 0.42),
      y0 = f - 88;
    p.rect(q, y0, 74, 78, INK);
    p.rect(q + 1, y0 + 1, 72, 76, '#ffffff');
    p.rect(q + 1, y0 + 30, 72, 1, '#c3d0d8');
    p.rect(q + 1, y0 + 31, 72, 1, '#e6edf0');
    for (const [a, b, c] of [
      [6, 12, '#c4453a'],
      [16, 14, '#4a90bd'],
      [26, 12, '#6cb36a'],
      [38, 14, '#ffd400'],
      [50, 12, '#a688bd'],
      [60, 14, '#c4453a']
    ]) {
      p.rect(q + a, y0 + b, 7, 30 - b, c);
      p.rect(q + a, y0 + b, 7, 3, '#e6edf0');
    }
    p.rect(q + 27, y0 + 50, 20, 6, '#ee4630');
    p.rect(q + 34, y0 + 43, 6, 20, '#ee4630');
    light(p, w / 2, h * 0.5, 230, 110, '#fff2d0', 0.03, 9);
    return p;
  };
  const care = () => {
    const g = G(),
      l = g.rab.filter(r => r.ill && r.ill.vet && !S.away(r)).slice(0, 3),
      H = [],
      ht = hearts(H),
      v = { name: WORDS.rooms.theCareRoom },
      X = (w, i) => w * (l.length === 1 ? 0.5 : l.length === 2 ? 0.34 + i * 0.34 : 0.24 + i * 0.27);
    const list = () =>
        S.careFor(g)
          .slice(0, 3)
          .map(r => ['sit', WORDS.rooms.sitWith + r.name, '20 minutes', '', r.id, 'soft']),
      r = room(v, {
        draw(x, w, h, t, dt) {
          C.room(
            x,
            pic(`ward${w}x${h}`, () => ward(w, h)),
            w,
            { fy: round(h * 0.5), wx: w - 118 },
            t
          );
          const s = round((h / 150) * 10) / 10,
            y = h - 40,
            bed = pic('sickbed', () =>
              art.soft(118, 44, p => {
                p.oval(59, 26, 56, 16, '#7f8fd0');
                p.oval(59, 22, 56, 16, '#9fb0ea');
                p.oval(59, 21, 46, 11, '#e6ecff');
                p.oval(59, 20, 40, 9, '#ffffff');
              })
            );
          (l.length ? l : [null]).forEach((q, i) => {
            const cx = round(l.length ? X(w, i) : w / 2);
            x.drawImage(bed, cx - 59, y - 22);
            if (q) bun(x, q, 'loaf', cx, y + 2, s, { e: { eyes: 'shut', ...breath(t + i) }, flip: i % 2 });
          });
          ht.draw(x, dt);
        },
        on: {
          sit(id) {
            const i = l.findIndex(q => q.id === id),
              q = S.careSit(g, id);
            W.min = max(W.min, g.min - 20);
            A.play('purr');
            ht.add(X(W.view.w, i), W.view.h * 0.55, 4);
            r.show(S.say(pick([WORDS.rooms.nDoesNotOpen, WORDS.rooms.youReadNThe, WORDS.rooms.nPutsPChin]), q), list());
            M.save();
          }
        }
      });
    v.say = l.length ? WORDS.rooms.itIsWarmIn : WORDS.rooms.nobodyIsPoorlyThat;
    v.do = list();
    r.go();
  };

  /* ---------- the barn ---------- */
  const barnIn = (w, h) => {
    const f = round(h * 0.54),
      p = planked(
        w,
        h,
        f,
        ['#5e1c1b', '#7a2f28', '#8f3f32', '#a5543f', '#bf6f55'],
        ['#a87a2a', '#c0913a', '#d5a946', '#e8c267']
      );
    for (const x of [0, round(w * 0.33), round(w * 0.66), w - 8]) {
      p.rect(x, 0, 8, f + 6, WOOD[1]);
      p.rect(x, 0, 2, f + 6, WOOD[3]);
    }
    p.rect(0, 14, w, 8, WOOD[2]);
    p.rect(0, 14, w, 2, WOOD[4]);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3 - i; j++) {
        bale(p, 12 + j * 54 + i * 27, f - 14 - i * 31);
        bale(p, w - 66 - j * 54 - i * 27, f - 14 - i * 31);
      }
    for (let i = 0; i < 300; i++)
      p.rect(rnd(i, 1, 47) * w, f + 8 + rnd(i, 2, 47) * (h - f - 10), 7, 1, i % 2 ? '#fae39d' : '#b5842f');
    p.rect(round(w / 2) - 1, 22, 2, 22, INK);
    p.rect(round(w / 2) - 7, 44, 14, 16, '#c98d1e');
    p.rect(round(w / 2) - 5, 46, 10, 12, '#ffe9b0');
    light(p, w / 2, 60, 210, 150, '#ffd98a', 0.035, 10);
    return p;
  };
  P.h.barnIn = barnIn;
  const barn = () => {
    const g = G(),
      seen = new Set(),
      pairs = g.rab
        .filter(r => {
          const m = S.partner(g, r);
          if (!m || seen.has(r.id) || S.away(r)) return 0;
          seen.add(m.id);
          return 1;
        })
        .slice(0, 3),
      v = { name: WORDS.rooms.theFriendshipBarn },
      n = g.bonds.filter(b => S.rabbit(g, b.a) && S.rabbit(g, b.b));
    const r = room(v, {
      draw(x, w, h, t) {
        x.drawImage(
          pic(`barnin${w}x${h}`, () => barnIn(w, h)),
          0,
          0
        );
        C.lamp = 1;
        const s = round((h / 140) * 10) / 10;
        pairs.forEach((q, i) => {
          const X = w * (pairs.length === 1 ? 0.5 : pairs.length === 2 ? 0.36 + i * 0.28 : 0.26 + i * 0.24),
            m = S.partner(g, q);
          bun(x, q, i % 2 ? 'loaf' : 'flop', X - 20 * s, h - 26, s, { e: { eyes: 'half', ...breath(t + i) } });
          bun(x, m, 'loaf', X + 20 * s, h - 24, s, {
            flip: 1,
            e: { eyes: floor(t / 4 + i) % 2 ? 'shut' : 'half', ...breath(t + i + 0.5) }
          });
        });
      },
      on: {
        async meet(i) {
          const b = n[+i];
          await r.leave();
          const h = UI.open({ title: '', icon: 'heart2', w: 48, html: '', on: {} });
          P.bond(b, h, () => h.close());
        }
      }
    });
    v.say = pairs.length
      ? WORDS.rooms.neitherOfThemRemembers(
          UI.list(pairs.map(q => WORDS.rooms.andNameName2(q.name, S.partner(g, q).name)))
        )
      : WORDS.rooms.newStrawSoftLight;
    v.do = n.map((b, i) => [
      'meet',
      UI.list([b.a, b.b].map(x => S.rabbit(g, x).name)),
      WORDS.rooms.letThemMeet,
      S.bondCan(g, b),
      i,
      'soft'
    ]);
    r.go();
  };

  /* ---------- the classroom ---------- */
  const class1 = (w, h) => {
    const f = round(h * 0.5),
      p = art.room(w, h, { fy: f, wx: w - 104, wall: ['#c9a24a', '#e0bd6a', '#efd795'] }),
      cx = round(w / 2);
    p.rect(cx - 104, 12, 208, f - 26, INK);
    p.rect(cx - 102, 14, 204, f - 30, WOOD[3]);
    p.rect(cx - 98, 18, 196, f - 38, '#2c5f48');
    for (let i = 0; i < 80; i++) p.rect(cx - 96 + rnd(i, 1, 48) * 186, 20 + rnd(i, 2, 48) * (f - 44), 6, 1, '#3a7059');
    p.rect(cx - 98, f - 19, 196, 3, WOOD[4]);
    for (const [a, c] of [
      [-80, '#ffffff'],
      [-66, '#ffd400'],
      [-52, '#ff8fb0']
    ])
      p.rect(cx + a, f - 21, 8, 2, c);
    [
      ['#ee4630', 'A'],
      ['#4a90bd', 'B'],
      ['#6cb36a', 'C']
    ].forEach(([c, t], i) => {
      p.rect(14 + i * 26, 24 + (i % 2) * 6, 22, 24, INK);
      p.rect(15 + i * 26, 25 + (i % 2) * 6, 20, 22, '#fffaf0');
      LL.text(p, t, 22 + i * 26, 31 + (i % 2) * 6, c);
    });
    return p;
  };
  const classroom = () => {
    const g = G();
    let lesson = -1,
      t0 = 0;
    const v = { name: WORDS.rooms.theClassroom },
      kids = [...Array(9)].map((_, i) => ({
        skin: 'abcd'[(i * 7) % 4],
        hair: ['black', 'brown', 'blonde', 'ginger'][(i * 5) % 4],
        style: ['short', 'long', 'curly', 'bun'][i % 4],
        top: ['red', 'blue', 'green', 'yellow'][i % 4]
      }));
    const list = () => S.lessons(g).map(i => ['teach', D.LESSONS[i][0], '45 minutes', '', i, 'soft']),
      no = S.schoolNo(g),
      here = !no || g.schoolDay === g.day;
    const r = room(v, {
      draw(x, w, h, t) {
        const cx = round(w / 2),
          f = round(h * 0.5),
          open = lesson >= 0 || !S.schoolNo(g);
        C.room(
          x,
          pic(`class${w}x${h}`, () => class1(w, h)),
          w,
          { fy: round(h * 0.5), wx: w - 104 },
          t
        );
        const b = pic('chalk', () => {
          const p = new Px(70, 54),
            c = '#e3f3d3';
          for (const [a, d] of [
            [26, 0],
            [42, 0]
          ]) {
            p.rect(a, d + 2, 2, 20, c);
            p.rect(a + 6, d + 2, 2, 20, c);
            p.rect(a + 1, d, 6, 2, c);
          }
          for (let i = 0; i < 40; i++) {
            const an = (i / 40) * 6.28;
            p.rect(38 + cos(an) * 17, 36 + sin(an) * 14, 2, 2, c);
          }
          p.oval(31, 34, 2, 2, c);
          p.oval(45, 34, 2, 2, c);
          p.rect(37, 39, 3, 2, c);
          p.rect(20, 42, 9, 1, c);
          p.rect(48, 42, 9, 1, c);
          return p;
        });
        x.drawImage(b, cx - 35, 22);
        if (open || t0) {
          who(x, M.you(), cx + 64, f + 30, t, { dir: 'd', say: t - t0 < 3 && lesson >= 0 });
          kids.forEach((k, i) => {
            const X = cx - 132 + (i % 5) * 66 + (i > 4 ? 33 : 0),
              Y = h - 12 - (i > 4 ? 40 : 0) - 8;
            who(x, k, X, Y + (lesson >= 0 && (floor(t * 3) + i) % 6 === 0 ? -3 : 0), t + i, {
              dir: 'u',
              act: lesson >= 0 && (floor(t * 0.8) + i) % 4 === 0 ? 'wave' : 'sit'
            });
          });
        }
      },
      on: {
        teach(i) {
          lesson = +i;
          t0 = C.t;
          const say = S.school(g, lesson);
          W.min = max(W.min, g.min - 45);
          A.play('good');
          r.show(say, []);
          M.save();
        }
      }
    });
    v.say =
      here && !no
        ? WORDS.rooms.class4BAreHere
        : g.schoolDay === g.day
          ? WORDS.rooms.theyHaveGoneThere
          : WORDS.rooms.twentySixEmptyChairs(no);
    v.do = here && !no ? list() : [];
    r.go();
  };

  /* ---------- the tea room ---------- */
  const cafe = (w, h) => {
    const f = round(h * 0.5),
      p = art.room(w, h, {
        fy: f,
        wx: 22,
        wall: ['#c98f95', '#e9b8bb', '#f6d5d5'],
        floor: ['#8a6a5a', '#a5816c', '#b9947c', '#cbaa92']
      }),
      x0 = w - 190;
    p.rect(x0, f - 22, 176, 44, INK);
    LL.planks(p, x0 + 1, f - 21, 174, 42, ['#5a3a6b', '#6b4a7c', '#80609a', '#a688bd', '#c7b3d4'], 1, 12);
    p.rect(x0 - 3, f - 26, 182, 6, '#fff6df');
    p.rect(x0 - 3, f - 20, 182, 1, '#d9c39a');
    for (const [k, a] of [
      ['cup', 6],
      ['slice', 92]
    ])
      p.blit(LL.goods[k](), x0 + a, f - 70);
    p.rect(x0 + 34, 16, 110, 24, INK);
    p.rect(x0 + 35, 17, 108, 22, '#2c5f48');
    LL.text(p, WORDS.rooms.teaCakeMoreCake, x0 + 46, 22, '#e3f3d3');
    return p;
  };
  const seat = c =>
    pic('seat' + c, () =>
      art.soft(74, 44, p => {
        p.oval(37, 14, 34, 9, c);
        p.oval(37, 12, 34, 9, '#fffaf0');
        p.rect(3, 12, 68, 8, '#fffaf0');
        for (let i = 0; i < 9; i++) p.rect(3 + i * 8, 14, 4, 12 - abs(i - 4), c);
        p.rect(34, 24, 6, 16, WOOD[2]);
        p.oval(37, 40, 13, 3, WOOD[1]);
        p.rect(20, 6, 9, 6, '#ffffff');
        p.rect(20, 6, 9, 1, '#b9772f');
        p.rect(44, 6, 9, 6, '#ffffff');
        p.rect(44, 6, 9, 1, '#b9772f');
        p.oval(36, 11, 6, 2, '#ffffff');
        p.oval(36, 9, 4, 3, '#e0a24a');
      })
    );
  const tearoom = () => {
    const g = G();
    let guests = [],
      at = -1,
      sum = null;
    const v = { name: WORDS.rooms.theTeaRoom, paint: 'tea' },
      look = q => (q.fam !== undefined ? M.famLook(q.fam) : M.famLook(q.face * 3 + 1));
    const menu = () => [
      ['open', WORDS.rooms.holdAnOpenAfternoon, WORDS.rooms.aboutAnHourAnd, S.teaNo(g)],
      [
        'cup',
        WORDS.rooms.sitDownWithBrenda,
        '',
        g.sipped === g.day ? WORDS.rooms.youHaveHadTwo : '',
        undefined,
        'soft'
      ],
      S.tag(g, 'tea') !== undefined
        ? ['price', WORDS.rooms.changeThePrice, LL.money(S.priceOf(g, 'tea')) + ' now', '', undefined, 'soft']
        : null
    ];
    const nextG = () => {
      at++;
      if (at < guests.length) {
        r.show('"' + guests[at].t + '"', [
          ['next', at < guests.length - 1 ? WORDS.rooms.goToTheNext : WORDS.rooms.washUp]
        ]);
      } else {
        r.show(
          WORDS.rooms.peopleCameAndStayed(
            sum.n,
            sum.sold,
            UI.gbp(sum.money, 1),
            sum.high ? WORDS.rooms.aFewReadThe : ''
          ),
          []
        );
        v.stuck = 0;
        r.show();
        A.play('coin');
      }
    };
    const r = room(v, {
      draw(x, w, h, t) {
        C.room(
          x,
          pic(`cafe${w}x${h}`, () => cafe(w, h)),
          w,
          { fy: round(h * 0.5), wx: 22 },
          t
        );
        const f = round(h * 0.5);
        who(x, D.PEOPLE.brenda, w - 100, f - 16 + 4, t, { say: at < 0 && v.br });
        x.drawImage(
          pic(`cafe${w}x${h}`, () => cafe(w, h)),
          w - 193,
          f - 26,
          182,
          50,
          w - 193,
          f - 26,
          182,
          50
        );
        const T = [
          [0.2, 0.74],
          [0.43, 0.9],
          [0.68, 0.78]
        ];
        T.forEach(([a, b], i) => {
          const X = round(w * a),
            Y = round(h * b),
            q = guests[i],
            c = ['#ee4630', '#4a90bd', '#6cb36a'][i];
          if (q) {
            who(x, look(q), X - 40, Y + 6, t, { dir: 'r', act: 'sit', say: at === i });
            if (i !== 1) who(x, M.famLook(i * 4 + 9), X + 40, Y + 6, t + 2, { dir: 'l', act: 'sit' });
          }
          x.drawImage(seat(c), X - 37, Y - 28);
        });
        if (at >= 0 && at < guests.length) {
          const [a, b] = T[at],
            Y = round(h * b) - 62 + (floor(t * 2.4) % 2);
          x.drawImage(
            W.spr('arrow', () => LL.arrow()),
            round(w * a) - 48,
            Y
          );
        }
      },
      act: () => {
        if (at >= 0 && at < guests.length) nextG();
      },
      up: (x, y, tap) => {
        if (tap && at >= 0 && at < guests.length) nextG();
      },
      on: {
        price: async () => {
          await r.leave();
          await C.prices(['tea'], 'tea');
          tearoom();
        },
        open: async () => {
          if (S.unset(g, ['tea']).length) {
            await r.leave();
            await P.priceFirst(['tea'], 'tea');
            tearoom();
            return;
          }
          v.stuck = 1;
          sum = S.teaOpen(g);
          W.min = max(W.min, g.min - 90);
          guests = sum.guests;
          A.play('bell');
          r.show(WORDS.rooms.theDoorHasNot, [['next', WORDS.rooms.sayHello]]);
          M.save();
        },
        next: nextG,
        cup() {
          g.sipped = g.day;
          g.you = min(100, g.you + 6);
          S.tick(g, 10);
          v.br = 1;
          A.play('tea');
          r.show(D.BRENDATEA[(g.sips = (g.sips || 0) + 1) % D.BRENDATEA.length], menu());
          M.save();
        }
      }
    });
    D.BRENDATEA = D.BRENDATEA || [
      WORDS.rooms.iWantedATea,
      WORDS.rooms.thatEndTableIs,
      WORDS.rooms.yourKeithHasHad,
      WORDS.rooms.iPutMyMothers,
      WORDS.rooms.aLadyCriedAt
    ];
    v.say = S.teaNo(g) ? WORDS.rooms.fourTablesAndBrenda : WORDS.rooms.fourTablesAndBrendaIn;
    v.do = menu();
    r.go();
  };

  /* ---------- the greenhouse ---------- */
  const leaves = ['#2f5d34', '#437a42', '#5f9a4a', '#8ccb5d', '#c3ea88'],
    house2 = (w, h, se) => {
      const p = new Px(w, h),
        f = round(h * 0.6);
      p.rect(0, 0, w, f, se === 'winter' ? '#d5e3ec' : '#bfe6ee', 0.24);
      for (let x = 0; x < w; x += 58) {
        p.rect(x, 0, 4, f, '#f4f8f8');
        p.rect(x + 3, 0, 1, f, '#a9c4c8');
      }
      for (const y of [round(f * 0.3), round(f * 0.68)]) p.rect(0, y, w, 3, '#f4f8f8');
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < f; j++) if ((j + i * 23) % 60 < 3) p.rect(i * 70 + j * 0.5, j, 5, 1, '#ffffff', 0.4);
      p.rect(0, f, w, h - f, '#8f8a8c');
      for (let y = f; y < h; y += 13)
        for (let x = (((y / 13) | 0) % 2) * 16; x < w; x += 32) {
          p.rect(x, y, 31, 12, '#b7afa4');
          p.rect(x, y, 31, 1, '#cfc7bb');
        }
      for (const s of [0, 1]) {
        const x0 = s ? w - 150 : 0;
        LL.planks(p, x0, f - 8, 150, 22, WOOD, 0, 9);
        p.rect(x0, f - 12, 150, 5, '#5a3a28');
        for (let i = 0; i < 46; i++) {
          const X = x0 + 6 + rnd(i, s, 49) * 138,
            H = 6 + rnd(i, s, 50) * 26;
          p.line(X, f - 10, X, f - 10 - H, leaves[1]);
          p.oval(X, f - 10 - H, 5, 4, leaves[1 + (i % 4)]);
          p.oval(X + 3, f - 12 - H * 0.6, 4, 3, leaves[1 + ((i + 1) % 4)]);
          if (i % 9 === 0) p.oval(X, f - 13 - H, 2.4, 2.4, ['#ee4630', '#ffd400', '#ff8fb0'][i % 3]);
        }
      }
      return p;
    };
  const pot3 = n =>
    pic('grow' + n, () =>
      art.soft(150, 130, p => {
        const x = 75,
          y = 124;
        if (n >= 0) {
          const k = [0, 10, 24, 40, 56, 66][n];
          for (let i = 0; i < [2, 6, 13, 22, 34, 46][n]; i++) {
            const a = PI * (0.12 + rnd(i, n, 51) * 0.76),
              r = k * (0.5 + rnd(i, n, 52) * 0.5),
              X = x + cos(a) * r,
              Y = y - 44 - sin(a) * r;
            p.line(x + (X - x) * 0.2, y - 42, X, Y, leaves[1]);
            p.oval(X, Y, 3 + n * 0.9, 2.4 + n * 0.7, leaves[1 + (i % 4)]);
          }
        }
        for (let j = 0; j < 40; j++) p.rect(x - 34 + j * 0.3, y - 40 + j, 68 - j * 0.6, 1, '#c9764a');
        for (let j = 0; j < 40; j++) {
          p.rect(x - 34 + j * 0.3, y - 40 + j, 9, 1, '#e39a6c');
          p.rect(x + 34 - j * 0.3 - 12, y - 40 + j, 12, 1, '#8f4a2c');
        }
        p.rect(x - 38, y - 50, 76, 12, '#c9764a');
        p.rect(x - 38, y - 50, 76, 2, '#e39a6c');
        p.rect(x - 38, y - 39, 76, 1, '#8f4a2c');
        p.oval(x, y - 50, 33, 4, '#4b3029');
        if (n > 1)
          for (let i = 0; i < n * 3; i++)
            p.oval(x - 26 + rnd(i, n, 53) * 52, y - 51 - rnd(i, n, 54) * 6, 5, 4, leaves[1 + (i % 4)]);
      })
    );
  const NAME = { thyme: 'Thyme' },
    herbName = k => NAME[k] || k[0].toUpperCase() + k.slice(1);
  const greenhouse = () => {
    const g = G(),
      v = { name: WORDS.rooms.theGreenhouse, paint: 'glass' },
      H = [],
      ht = hearts(H),
      se = D.SEASONS[S.season(g.day)];
    const menu = () => {
        const n = S.sownIn(g);
        return n < 0
          ? D.SOW.map(k => ['sow', herbName(k), '', '', k, 'soft'])
          : n === 0
            ? [['pick', WORDS.rooms.pickThe + low(herbName(g.sown.k)), '10 minutes']]
            : [];
      },
      line = () => {
        const n = S.sownIn(g);
        return n < 0
          ? WORDS.rooms.whatWillYouSow
          : n
            ? WORDS.rooms.readyInYouDo(herbName(g.sown.k), D.NUM[n].toLowerCase(), n > 1 ? 'days' : 'day')
            : WORDS.rooms.theIsReadyHerbName(low(herbName(g.sown.k)));
      };
    const r = room(v, {
      draw(x, w, h, t, dt) {
        LL.Weather.view(x, 0, 0, w, round(h * 0.6), t);
        x.drawImage(
          pic(`gh${se}${w}x${h}`, () => house2(w, h, se)),
          0,
          0
        );
        C.lamp = 1;
        const n = S.sownIn(g),
          c = pot3(n < 0 ? -1 : min(5, S.GROW - n));
        x.drawImage(c, round(w * 0.42 - 75), round(h - 22 - 124));
        ht.draw(x, dt);
      },
      on: {
        sow(k) {
          S.sow(g, k);
          A.play('dig');
          P.pop('beds');
          r.show(line(), menu());
          M.save();
        },
        pick() {
          const o = S.pickHerb(g);
          A.play('greens');
          if (o.l.length) ht.add(W.view.w * 0.42, W.view.h * 0.5, 4);
          r.show(
            WORDS.rooms.enoughForSixDinners(
              o.pots ? WORDS.rooms.andTwoPotsTo : '',
              o.l.length ? WORDS.rooms.ateItBeforeYou(UI.list(o.l.map(q => q.name))) : WORDS.rooms.itSmellsLikeSummer
            ),
            menu()
          );
          M.save();
        }
      }
    });
    v.say = line();
    v.do = menu();
    r.go();
  };

  /* ---------- the way in ---------- */
  const ROOMS = {
    workshop,
    cottage,
    care,
    barn,
    class: classroom,
    tea: tearoom,
    glass: greenhouse,
    play: () => P.playPick()
  };
  P.place = k => {
    if (UI.busy() || M.cut) return;
    const g = G();
    g.been = g.been || {};
    g.been[k] = g.day;
    at = k;
    if (ROOMS[k]) return ROOMS[k]();
    if (k === 'band') return M.band(1);
    return P.ivy({ place: k });
  };
  void thing;
  void Ld;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
