/* The Lucky Lop: every screen you can open. The rules live in js/sim.js; these only show them and pass on what was picked */
(LL => {
  const P = (LL.Panels = {}),
    UI = LL.UI,
    W = LL.World,
    A = LL.Audio,
    M = LL.Main,
    D = globalThis.LD,
    S = globalThis.Sim,
    { pic, face, bunny, hearts, bar, gbp, esc, el } = UI;
  const G = () => M.g,
    rn = Math.random,
    cap = s => s[0].toUpperCase() + s.slice(1),
    low = LL.UI.low,
    fam = a => D.FAMILIES[a.fam][0],
    day = d => S.dayName(d) + ', ' + D.SEASONS[S.season(d)] + ' ' + S.sd(d),
    when = d => (d === G().day ? 'today' : d === G().day + 1 ? 'tomorrow' : 'on ' + S.dayName(d));
  const tickRow = (ok, t, x = '') =>
      `<div class="line2">${pic(ok ? 'tick' : 'cross')}<span class="grow ${ok ? 'good-t' : ''}">${t}</span>${x}</div>`,
    btn = (a, t, x = '', c = '', d = '') =>
      `<button data-a="${a}" class="${c}" ${d}>${t}${x ? ` <small>${x}</small>` : ''}</button>`;
  /* the pieces every page is made of. row: one wide choice. When it cannot be picked, the small print says why */
  const row = (a, v, t, small, no, o = {}) => {
    const why = no && String(no).trim(),
      s = why || small;
    return `<button data-a="${a}" data-v="${v}" class="opt ${o.c ?? 'soft'}" ${no ? 'disabled' : ''}>${o.img || o.pic ? `<span class="ico">${o.img || pic(o.pic, o.s || 1)}</span>` : ''}<span class="grow"><span>${t}</span>${s ? `<small class="${why && why !== small ? 'no' : ''}">${s}</small>` : ''}</span>${o.end || ''}</button>`;
  };
  const chip = (t, c = '') => `<span class="chip ${c}">${t}</span>`,
    pips = (n, of) =>
      `<span class="pips" role="img" aria-label="${Math.floor(n + 0.01)} of ${of}">${Array.from({ length: of }, (_, i) => `<i class="${n >= i + 0.99 ? 'on' : n > i + 0.2 ? 'half' : ''}"></i>`).join('')}</span>`,
    frame = f => `<div class="fr">${f}</div>`;
  const dur = m =>
    m >= 26 && m <= 34
      ? WORDS.panels.halfAnHour
      : m < 56
        ? Math.max(5, Math.round(m / 5) * 5) + ' minutes'
        : m < 70
          ? WORDS.panels.aboutAnHour
          : m < 105
            ? WORDS.panels.anHourAndA
            : m < 140
              ? WORDS.panels.aboutTwoHours
              : 'about ' + Math.round(m / 60) + ' hours';
  /* true the first time only. For things worth saying once */
  const once = k => {
    const g = G();
    if (!g || g.met[k]) return 0;
    g.met[k] = g.day;
    return 1;
  };
  P.h = { tickRow, btn, row, chip, pips, dur, cap, low, fam, day, when, once, frame };

  /* ---------- a little living picture of a rabbit ---------- */
  const PANE = c => (c ? [16, 5, 40, 20] : [16, 8, 44, 28]);
  const back = (kind, c = 0) =>
    UI.canvas('bg' + kind + c + S.season(W.g.day), () => {
      /* c: how much shorter it is, for a phone */ const H = 112 - c,
        up = c ? 14 : 0,
        p = new LL.Px(210, H),
        se = D.SEASONS[S.season(W.g.day)];
      if (kind === 'run') {
        LL.grass(p, se);
        p.rect(0, 0, 210, 40, '#2a2136', 0.18);
        /* the fence is behind everything that's in the pen */
        LL.mesh(p, 0, 0, 210, 34, 0.28);
        LL.beam(p, 0, 32, 210, 3);
        p.blit(LL.hutch(se), 6, 6);
        p.blit(LL.T.rack(2), 168, 24);
        p.blit(LL.T.water(1), 146, 44);
        for (let i = 0; i < 5; i++) p.blit(LL.tuft(se, i + 2), 12 + i * 44, 92 - c + (i % 2) * 6);
      } else if (kind === 'vet') {
        /* a kennel at the surgery: the same tiles, a steel floor and a blanket */
        const top = 50 - up,
          ST = ['#5b6b78', '#8496a4', '#a9b8c4', '#c9d4dc', '#eef3f6'];
        p.rect(0, 0, 210, top, '#f4f7f5');
        for (let y = 0; y * 10 < top - 12; y++) {
          p.rect(0, 21 + y * 10, 210, 1, '#d3dedb');
          for (let x = y % 2 ? 2 : 10; x < 210; x += 16) p.rect(x, 12 + y * 10, 1, 9, '#d3dedb');
        }
        p.rect(0, 0, 210, 9, '#cfe3d8');
        p.rect(0, 9, 210, 3, '#4f9a86');
        p.rect(0, 9, 210, 1, '#7cc0a9');
        p.rect(0, top - 3, 210, 3, '#8fa69e');
        p.rect(0, top, 210, H - top, ST[3]);
        p.rect(0, top, 210, 2, ST[1]);
        for (let i = 0; i < 90; i++)
          p.rect(LL.rnd(i, 4) * 206, top + 4 + LL.rnd(i, 5) * (H - top - 6), 3, 1, i % 2 ? ST[2] : ST[4]);
        /* the sides of the kennel */
        for (const x of [0, 202]) {
          p.rect(x, 0, 8, H, ST[2]);
          p.rect(x ? 202 : 7, 0, 1, H, ST[0]);
          p.rect(x + 3, 0, 1, H, ST[4]);
        }
        /* a fleece, with paw prints on it */
        p.oval(98, 97 - c, 72, 14, '#3d6a8f');
        p.oval(98, 94 - c, 72, 13, '#6ba4c9');
        p.oval(98, 92 - c, 64, 10, '#8cc0df');
        for (const [x, y] of [
          [42, 92],
          [70, 86],
          [128, 87],
          [152, 93],
          [60, 99],
          [136, 100]
        ]) {
          p.oval(x, y - c + 1, 2.4, 1.7, '#e6f3fa');
          for (const q of [-3, 0, 3]) p.rect(x + q, y - c - 2 + (q ? 1 : 0), 1, 1, '#e6f3fa');
        }
        /* her card, on a clip */
        p.rect(28, 13, 24, 18, ST[0]);
        p.rect(29, 14, 22, 16, '#fffdf6');
        p.rect(36, 11, 8, 4, ST[1]);
        p.rect(31, 18, 12, 1, '#c4453a');
        for (const [y, w] of [
          [21, 17],
          [24, 14],
          [27, 9]
        ])
          p.rect(31, y, w, 1, '#8496a4');
        p.blit(LL.T.rack(2), 162, 36 - up);
        p.blit(LL.T.water(1), 146, 58 - up);
      } else {
        const ivy = kind === 'ivy';
        if (ivy) {
          p.rect(0, 0, 210, 50 - up, '#7b9a85');
          for (let x = 0; x < 210; x += 24) p.rect(x, 0, 12, 50 - up, '#a3bfa6', 0.4);
          p.rect(0, 46 - up, 210, 5, '#f4ead2');
          LL.planks(p, 0, 51 - up, 210, H - 51 + up, ['#6b4a3a', '#8b6248', '#a87a58', '#bd9069'], 0, 13);
          p.oval(105, 96 - c, 72, 14, '#8f2a28');
          p.oval(105, 92 - c, 72, 14, '#c4453a');
          p.oval(105, 90 - c, 62, 10, '#e0705c');
        } else {
          LL.planks(p, 0, 0, 210, 46 - up, LL.WOOD, 1, 9);
          p.rect(0, 44 - up, 210, 4, LL.WOOD[0]);
          p.rect(0, 48 - up, 210, H - 48 + up, '#e9e0cc');
          for (let i = 0; i < 160; i++)
            p.rect(LL.rnd(i, 1) * 208, 50 - up + LL.rnd(i, 2) * (60 - c + up), 4, 1, i % 3 ? '#cfc4a8' : '#f0cf73');
        }
        p.blit(LL.T.rack(2), 170, 36 - up);
        p.blit(LL.T.water(1), 148, 56 - up);
        /* a window. What is outside it shows through, as it happens */
        const [a, b, q, d] = PANE(c);
        p.rect(a - 3, b - 3, q + 6, d + 6, '#8a6a4c');
        p.rect(a - 2, b - 2, q + 4, d + 4, '#f4ead2');
        LL.Weather.hole(p, a, b, q, d);
        p.rect(a + (q >> 1) - 1, b, 2, d, '#f4ead2');
        p.rect(a, b + (d >> 1) - 1, q, 2, '#f4ead2');
        p.rect(a - 5, b + d + 3, q + 10, 2, '#d9a463');
      }
      return p;
    });
  const POSES = {
      side: [{}, { breath: 1.8 }, { twitch: 1 }],
      front: [{}, { breath: 1.8 }, { twitch: 1 }],
      loaf: [{}, { breath: 1.6 }],
      flop: [{}, { breath: 2 }],
      wash: [{}, { nod: 2 }, {}, { nod: -2 }],
      eat: [{}, { dip: 1.8 }],
      stand: [{}, { breath: 1.6 }],
      back: [{}],
      hop1: [{}],
      happy: [{ eyes: 'happy' }, { eyes: 'happy', breath: 1.8 }],
      half: [{ eyes: 'half' }, { eyes: 'half', breath: 1.6 }],
      nap: [{ eyes: 'shut' }, { eyes: 'shut', breath: 1.6 }],
      rack: [{}, { breath: 1.8 }, { twitch: 1 }],
      munch: [{ nod: 2 }, { nod: 5 }]
    },
    REAL = { happy: 'front', half: 'loaf', nap: 'loaf', rack: 'front', munch: 'side' };
  const hideBox = n =>
      UI.canvas('hide' + n, () =>
        LL.thing(50, 38, p => {
          p.rect(3, 8, 44, 28, '#b57a45');
          for (const y of [16, 25]) p.rect(3, y, 44, 1, '#8e5a30');
          p.rect(3, 33, 44, 3, '#9a6638');
          p.rect(1, 4, 48, 6, '#d9a463');
          p.rect(1, 8, 48, 2, '#a9713c');
          for (const c of n === 2 ? [13, 37] : [25]) {
            p.oval(c, 27, 8, 9, '#1d1423');
            p.rect(c - 8, 27, 17, 9, '#1d1423');
            if (n === 1) {
              p.rect(c - 4, 24, 2, 3, '#fff6dc');
              p.rect(c + 3, 24, 2, 3, '#fff6dc');
            }
          }
        })
      ),
    stage = (P.stage = (host, list, kind, k) => {
      const c = document.createElement('canvas');
      const cut = (UI.short || (UI.wide && host.closest('.side'))) && /tight|short/.test(host.className) ? 22 : 0;
      c.width = 210;
      c.height = 112 - cut;
      host.append(c);
      const x = c.getContext('2d'),
        st = {
          pose: list.map((r, i) => ['side', 'loaf'][i % 2]),
          flip: list.map((r, i) => i),
          fx: [],
          jump: 0,
          t: 0,
          gap: 0,
          want: 0,
          board: 0,
          stiff: 0,
          box: null,
          /* something from props.js that they are sitting in, or next to */
          prop: ''
        };
      x.imageSmoothingEnabled = false;
      k = k || (list.length > 1 ? 1.3 : list[0] && list[0].id === 'ivy' ? 1.75 : 1.65);
      const draw = () => {
        if (!c.isConnected && st.t > 5) return clearInterval(id);
        st.t++;
        st.gap += (st.want - st.gap) * 0.22;
        const wx = LL.Weather,
          now = st.t * 0.08;
        if (kind !== 'run' && kind !== 'vet') wx.view(x, ...PANE(cut), now);
        x.drawImage(back(kind, cut), 0, 0);
        if (kind === 'run') wx.run(x, 210, 112 - cut, now);
        if (st.box && st.box[1] === 2) x.drawImage(hideBox(2), 80, 58 - cut);
        const pr = LL.PROPS[st.prop],
          up = pr ? pr.up || 0 : 0,
          half = h => {
            if (!pr || !pr[h]) return;
            const im = UI.canvas('ps' + st.prop + h + (pr.over ? JSON.stringify(list[0].coat) : ''), () =>
              LL.propPic(st.prop, h, 1, list[0].coat)
            );
            x.drawImage(im, 105 - (im.width >> 1), 99 - cut - im.height + LL.propFoot(1));
          };
        half('back');
        list.forEach((r, i) => {
          if (pr && pr.over) return;
          const q = (pr && pr.pose) || st.pose[i],
            L = POSES[q] || POSES.side,
            fast = ['munch', 'eat', 'wash'].includes(q),
            f =
              L[
                fast ? (st.t >> 1) % L.length : L.length > 2 && st.t % 31 > 27 ? 2 : (st.t >> 3) % Math.min(2, L.length)
              ],
            /* somebody whose head's over on one side faces you, so you can see it */
            lean = q === 'rack' || q === 'back' || q === 'hop1' ? 0 : LL.tilt(r),
            im = UI.rabbitPic(
              r.id === 'ivy' ? 'ivy' : r.coat,
              lean ? 'front' : REAL[q] || q,
              q === 'rack' ? 0.95 : k,
              lean ? { breath: f.breath, twitch: f.twitch, eyes: lean > 0.4 ? 'half' : f.eyes, tilt: lean } : f
            );
          if (q === 'rack') {
            const R = UI.canvas('rack2', () => LL.T.rack(2)),
              [a, b] = kind === 'run' ? [168, 24] : [170, 36 - (cut ? 14 : 0)],
              half = (R.height * 0.5) | 0;
            x.drawImage(im, a + ((R.width - im.width) >> 1), b + R.height - 5 - im.height);
            x.drawImage(R, 0, half, R.width, R.height - half, a, b + half, R.width, R.height - half);
            return;
          }
          const X = Math.round(
              list.length > 1
                ? 72 + i * 64 + (i ? 0.5 : -0.5) * st.gap + (st.stiff && st.t % 9 < 2 ? 1 : 0)
                : 105 + (pr ? pr.x || 0 : 0)
            ),
            Y = 98 - cut - up - Math.round(Math.max(0, Math.sin(st.jump * 3.14)) * 26);
          x.fillStyle = 'rgba(16,28,44,.28)';
          x.beginPath();
          x.ellipse(X, 98 - cut, im.width * 0.46, 5, 0, 0, 7);
          if (!up) x.fill();
          if (st.box && st.box[1] === 1 && st.box[0] === i) {
            x.drawImage(hideBox(st.t % 34 < 3 ? 0 : 1), X - 25, 62 - cut);
            return;
          }
          x.save();
          /* down a hole: nothing shows below the ground */
          if (up < 0) {
            x.beginPath();
            x.rect(0, 0, 210, 100 - cut);
            x.clip();
          }
          x.translate(X, 0);
          if (st.flip[i]) x.scale(-1, 1);
          x.drawImage(im, Math.round(-im.width / 2), Y - im.height + 2);
          x.restore();
        });
        half('front');
        if (st.board)
          x.drawImage(
            UI.canvas('board', () =>
              LL.thing(9, 44, p => {
                p.rect(1, 1, 7, 42, '#c98f52');
                p.rect(1, 1, 2, 42, '#e0ad6c');
                p.rect(6, 1, 2, 42, '#9a6638');
                for (const y of [12, 27]) p.rect(1, y, 7, 1, '#7c4f2a');
                p.outline('#2a1a1f');
              })
            ),
            100,
            60 - cut
          );
        if (kind === 'run') wx.runLight(x, 210, 112 - cut);
        else wx.tint(x, 0, 0, 210, 112 - cut, wx.indoors(wx.now().a));
        if (st.jump > 0) st.jump = Math.max(0, st.jump - 0.12);
        st.fx = st.fx.filter(h => (h.l -= 0.05) > 0);
        for (const h of st.fx) {
          h.y -= 1.4;
          h.x += Math.sin(h.y / 6) * 0.6;
          x.drawImage(
            UI.canvas('hrt', () => LL.heart()),
            h.x | 0,
            h.y | 0
          );
        }
      };
      const id = setInterval(draw, 80);
      draw();
      st.love = n => {
        for (let i = 0; i < n; i++) st.fx.push({ x: 78 + rn() * 48, y: 60 + rn() * 16, l: 1 + rn() * 0.6 });
      };
      st.all = q => {
        st.pose = st.pose.map(() => q);
      };
      return st;
    });
  const kindOf = r => (r.id === 'ivy' ? 'ivy' : S.isQuar(r.pen) ? 'shed' : 'run');
  Object.assign(P.h, { stage, kindOf });

  /* ---------- Ivy ---------- */
  P.ivyUp = lv => {
    const x = D.IVY[lv];
    if (!x) return;
    A.play('trophy');
    const h = UI.open({
      title: x[0],
      icon: 'heart4',
      w: 32,
      quiet: 1,
      html: `<div class="gap"><div class="stage short"></div><p class="mid big">${x[1]}</p></div>`,
      foot: btn('close', WORDS.panels.sayNothingAboutIt)
    });
    const st = stage(h.pan.querySelector('.stage'), [G().ivy], 'ivy');
    st.all(['', 'munch', 'back', 'happy', 'flop', 'half'][lv]);
    st.love(6);
  };

  /* ---------- the nine-point check ---------- */
  P.look = id => {
    const g = G(),
      r = S.rabbit(g, id),
      rows = S.look(g, id);
    const bad = rows.find(x => x.dot),
      h = UI.open({
        title: 'Checking ' + r.name,
        help: 'check',
        stay: 1,
        icon: 'eye',
        w: 46,
        html: `<p class="mid say">${S.say(bad ? (bad.dot > 1 ? WORDS.panels.aRedDot : WORDS.panels.anOrangeDot) : WORDS.panels.nothingWrongWithN, r)}</p><div class="grid3 nine">${rows.map(x => `<button class="soft${x.dot ? ' dot' + x.dot : ''}" data-a="row" data-v="${x.k}"><b>${x.k}</b><span>${cap(x.t)}</span>${x.dot ? `<i role="img" aria-label="${x.dot > 1 ? WORDS.panels.serious : WORDS.panels.somethingSmall}"></i>` : ''}</button>`).join('')}</div>`,
        foot: bad
          ? btn('close', WORDS.panels.notYet, '', 'soft') +
            btn('row', WORDS.panels.seeToIt, '', '', `data-v="${bad.k}"`)
          : btn('fine', WORDS.panels.allFine),
        on: {
          row(v) {
            if (S.lookPick(g, id, v).found) {
              A.play('good');
              h.close();
              return P.treat(id, 1);
            }
            h.pan.querySelector('.say').innerHTML = `<b>${v}:</b> ${low(WORDS.panels.thatIsNormal)}`;
          },
          fine() {
            S.lookPick(g, id, null);
            h.close();
            UI.toast(S.say(WORDS.panels.nIsAbsolutelyFine, r), { pic: 'tick', cls: 'good', sound: 'yes' });
          }
        }
      });
  };
  P.treat = (id, fresh) => {
    const g = G(),
      r = S.rabbit(g, id);
    if (!r || !r.sign) return;
    /* you know what this one is already */
    if (r.sign.told) return P.ring(id);
    const s = D.SIGNS[r.sign.k],
      c = S.price(g, r);
    const h = UI.open({
      title: fresh ? WORDS.panels.youFoundIt : 'Treating ' + r.name,
      help: 'check',
      nobox: 1,
      icon: 'eye',
      w: 36,
      html: `<div class="row"><div>${bunny(r, 'loaf', 1.5)}</div><div class="grow"><p class="big">${s.row}: ${s.find}.</p><p class="soft-t">${S.say((s.whys && s.whys[r.sign.why]) || s.why, r)}</p><p class="say">${WORDS.panels.whatDoYouDo}</p></div></div><div class="gap" style="margin-top:.5em">${s.a.map((a, i) => btn('do', S.say(a[0], r), a[1] && c ? gbp(c) : '', 'soft', `data-v="${i}"`)).join('')}</div>`,
      on: {
        do(v, b) {
          const o = S.fix(g, id, +v);
          W.min = Math.max(W.min, g.min - 40);
          if (!o.ok) {
            A.play('no');
            b.classList.add('shake');
            b.disabled = true;
            h.pan.querySelector('.say').innerHTML = `<span class="bad-t">${o.say}</span>`;
            return;
          }
          h.close();
          A.play('good');
          if (o.go) return P.ring(id);
          W.clearRabbit(id);
          UI.open({
            title: WORDS.panels.wellSpotted,
            icon: 'tick',
            w: 28,
            html: `<div class="row"><div>${bunny(r, 'front', 1.5)}</div><p class="grow big">${o.say}</p></div>`,
            foot: btn('close', 'Good')
          });
        }
      }
    });
  };

  /* ---------- people who ring to ask something ---------- */
  P.advice = c => {
    const g = G(),
      eat = c.k === 'eat',
      d = eat ? D.EAT[c.i] : D.NORMAL[c.i],
      who = M.famLook(c.i * 7 + g.seed);
    who.n = WORDS.panels.onThePhone;
    const h = UI.open({
      title: eat ? WORDS.panels.canMyRabbitEat : WORDS.panels.isThisNormal,
      help: 'care',
      icon: 'phone',
      w: 34,
      close: false,
      html: `<div class="row" style="align-items:flex-start"><div style="background:var(--sky);border:var(--p) solid #111">${face(who)}</div><p class="grow big">${eat ? WORDS.panels.canMyRabbitHave(d[0]) : d[0]}</p></div><div class="${eat ? 'grid3' : 'grid2'}" style="margin-top:.6em">${(eat
        ? [
            ['y', 'Yes', WORDS.panels.everyDayIsFine],
            ['s', WORDS.panels.aLittle, WORDS.panels.asATreat],
            ['n', 'No', 'never']
          ]
        : [
            ['n', WORDS.panels.thatIsNormal2, WORDS.panels.nothingToWorryAbout],
            ['v', WORDS.panels.ringAVet, 'straight away']
          ]
      )
        .map(x => btn('say', x[1], x[2], 'soft', `data-v="${x[0]}" style="flex-direction:column;gap:0"`))
        .join('')}</div>`,
      on: {
        say(v) {
          const o = S.advise(g, c, v);
          M.online = null;
          h.close();
          A.play(o.ok ? 'good' : 'no');
          UI.open({
            title: o.ok ? WORDS.panels.goodAdvice : WORDS.panels.notQuite,
            icon: o.ok ? 'tick' : 'cross',
            w: 30,
            html: `<p class="big">${o.say}</p>${o.ok ? '' : `<p class="soft-t">${WORDS.panels.youRangThemBack}</p>`}`,
            foot: btn('close', WORDS.panels.carryOn)
          });
        }
      }
    });
    return h.wait;
  };

  /* ---------- the computer. It only shows what you have met so far. [key, name, picture, number on the corner, shown when] ---------- */
  /* every shop's in one place */
  const SHOPS = [
    [
      'orders',
      WORDS.panels.foodStore,
      'appOrders',
      g => Object.keys(D.SUP).filter(k => S.supLow(g, k) && !S.coming(g, k)).length
    ],
    ['build', 'Upgrades', 'appBuild', 0],
    ['wear', WORDS.you.eventually, 'appWear', 0, g => g.me && (g.day > 5 || g.me.old)]
  ];
  const APPS = [
    ['shops', 'Shopping', 'appShops', g => SHOPS.reduce((n, a) => n + (a[3] ? a[3](g) : 0), 0)],
    [
      'fam',
      'Families',
      'appFam',
      g => g.apps.filter(a => a.st === 'new').length,
      g => !S.newOrder(g) || g.apps.length || g.homes || g.beats.app1
    ],
    ['fund', 'Fundraising', 'appFund', g => (g.promise && g.promise.met ? '!' : 0), g => g.fundOpen],
    ['bun', WORDS.bunbay.bunBay, 'appBun', g => S.bunDot(g), g => S.sellOpen(g)],
    [
      'list',
      WORDS.panels.waitingList,
      'appList',
      g => (S.freePens(g).length ? g.list.length : 0),
      g => g.ch > 1 || g.list.length
    ],
    [
      'help',
      'Helpers',
      'appHelp',
      g => (g.help.some(h => h.duty !== 'off' && h.mood < 30) ? '!' : 0),
      g => g.help.length
    ],
    [
      'vet',
      WORDS.panels.theVet,
      'appVet',
      g => ((g.vet.tab && g.vet.by - g.day < 3) || (g.beats.morn && !S.mornNo(g)) ? '!' : 0),
      g => g.ch > 1
    ],
    [
      'big',
      WORDS.panels.theFourteen,
      'appBig',
      g =>
        !S.bigNo(g) && (S.freePens(g).length || g.foster.some(f => !S.fosterFull(g, f) && f.lim !== 'one')) ? '!' : 0,
      g => g.big && g.big.left
    ],
    ['foster', WORDS.panels.fosterHomes, 'appFoster', 0, g => g.foster.length],
    [
      'thump',
      'Thump',
      'appThump',
      g => (S.canPost(g) || S.comment(g) || S.daveDue(g) >= 0 || S.mythDue(g) >= 0 ? '!' : 0),
      g => S.sellOpen(g) || S.pageOpen(g)
    ],
    [
      'thanks',
      'Thank-yous',
      'appThanks',
      g => g.owe || 0,
      g => !S.newOrder(g) || g.owe || g.thanks || (g.givers || []).length
    ],
    [
      'loan',
      WORDS.poorly.borrowedTime,
      'appLoan',
      g => (g.loan && g.loan.due - g.day < 3 ? '!' : 0),
      g => g.loan || !S.loanNo(g)
    ],
    ['grant', 'Grants', 'appGrant', g => (S.grantNow(g) ? '!' : 0), g => S.grantNow(g) || g.tally.grants],
    ['map', WORDS.panels.theMap, 'appMap', 0, g => g.map],
    ['pet', WORDS.panels.thePetShop, 'appPet', 0, g => g.beats.pet1 && !g.beats.pet3],
    ['homes', WORDS.panels.happyHomes, 'appMsg', 0, g => g.gone.length],
    ['guide', 'Handbook', 'appGuide', 0]
  ];
  /* how many things on the computer you haven't seen to or looked at yet. It's the same dots that are on the pages, added up */
  const fresh = (g, k, un) =>
    k === 'shops' ? SHOPS.some(a => a[4] && a[4](g) && !g.pages['app_' + a[0]]) : !!un && !g.pages['app_' + k];
  P.unseen = g => APPS.filter(a => (!a[4] || a[4](g)) && ((a[3] && a[3](g)) || fresh(g, a[0], a[4]))).length;
  /* which page of the handbook the question mark opens, in each one */
  const HELP = {
    shops: 'order',
    orders: 'order',
    fam: 'fam',
    fund: 'raise',
    bun: 'bunbay',
    list: 'list',
    help: 'help',
    vet: 'vet',
    big: 'big',
    foster: 'foster',
    thump: 'thump',
    thanks: 'thanks',
    grant: 'grant',
    loan: 'loan',
    map: 'map',
    pet: 'shop',
    wear: 'wear',
    homes: 'homes'
  };
  /* app: straight to one of them. at: and to one page of it */
  P.computer = (app, at) => {
    const g = G(),
      h = UI.open({ title: WORDS.panels.theComputer, stay: 1, w: 50, on: {}, done: () => P.pop('desk') }),
      MO = P.more;
    let now = '';
    const wasClose = () => h.close(),
      screen = l =>
        `<div class="screen ${l.length > 8 ? 'many' : ''}" style="--n:${l.length > 12 ? 7 : l.length > 10 ? 6 : 5}">${l
          .map(([k, n, i, f, un]) => {
            const d = f ? f(g) : 0,
              isNew = fresh(g, k, un);
            return `<button class="app" data-a="app" data-v="${k}">${pic(i, 1.5)}<span>${n}</span>${d ? `<span class="dot">${d}</span>` : isNew ? '<span class="dot new">new</span>' : ''}</button>`;
          })
          .join('')}</div>`,
      desk = () => {
        /* out of a shop, and back to the other shops */
        if (SHOPS.some(a => a[0] === now)) return go('shops');
        h.pan.classList.remove('thumps', 'bunb');
        h.app = '';
        h.set({
          title: WORDS.panels.theComputer,
          icon: null,
          html: screen(APPS.filter(a => !a[4] || a[4](g))),
          on: { app: go, close: wasClose }
        });
      },
      go = v => go2(v),
      /* straight to one page of something */
      go2 = (v, t) => {
        g.pages['app_' + v] = g.pages['app_' + v] || g.day;
        now = h.app = v;
        apps[v](t);
      };
    const page = (title, icon, html, on, foot = '', keep, help) => {
      h.pan.classList.remove('thumps', 'bunb');
      h.set({
        title,
        icon,
        html,
        help: help || HELP[now],
        foot: btn('desk', 'Back', '', 'soft') + '<span class="grow"></span>' + foot,
        keep,
        on: { desk, close: wasClose, ...on }
      });
    };
    const apps = {
      shops: () => page('Shopping', 'shopbag', screen(SHOPS.filter(a => !a[4] || a[4](g))), { app: go }),
      build: () => P.shop('', h, desk),
      wear: () => P.eventually(page),
      orders: () =>
        P.supplies(h, (title, icon, html, on, foot = '', keep, back) =>
          page(title, icon, html, { ...on, ...(back ? { desk: back } : {}) }, foot, keep)
        ),

      fam: () => {
        const l = g.apps.filter(a => a.st !== 'home'),
          /* families you've got nobody at all for */
          none = l.filter(a => a.st === 'new' && !a.held && !S.kin(g, a).length);
        page(
          'Families',
          'people',
          l.length
            ? `<div class="list">${l
                .map(a => {
                  const w = a.want && S.rabbit(g, a.want);
                  return row(
                    'open',
                    a.id,
                    `${fam(a)} <span class="soft-t">${a.pair ? WORDS.panels.wouldLikeAPair : w ? WORDS.panels.askedAbout + w.name : WORDS.panels.wouldLikeOneRabbit}</span>`,
                    a.st === 'new'
                      ? (a.held ? WORDS.panels.happyToWaitUntil : WORDS.panels.waitingForAnAnswer) + S.dayName(a.until)
                      : a.st === 'fixing'
                        ? WORDS.panels.puttingSomethingRightBack + when(a.back)
                        : 'Coming ' + when(a.when) + ', ' + S.clock(S.homeAt(g, a)),
                    '',
                    {
                      end:
                        face(M.famLook(a.fam), 0.5) +
                        pic(a.st === 'new' ? 'talk' : a.st === 'booked' ? 'house' : 'hand')
                    }
                  );
                })
                .join(
                  ''
                )}</div>${none.length ? `<p class="soft-t" style="margin-top:.4em">${WORDS.panels.nobodyForThemYet}</p>` : ''}`
            : `<p>${WORDS.panels.nobodyYetA(g.rab.length ? WORDS.panels.familiesWriteInWhen : WORDS.panels.youNeedARabbit)}</p>`,
          {
            nobody() {
              for (const a of none) S.appPass(g, a);
              A.play('page');
              UI.toast(WORDS.panels.theyAllUnderstood, { pic: 'people', now: 1 });
              M.save();
              apps.fam();
            },
            async fee() {
              h.close();
              await LL.Close.prices(['fee'], 'fee');
              P.computer('fam');
            },
            open(v) {
              const a = g.apps.find(x => x.id === v);
              if (a.st === 'new') P.form(a, h, apps.fam);
              else
                UI.toast(
                  a.st === 'booked'
                    ? WORDS.panels.allAgreedBeIn(S.clock(S.homeAt(g, a)))
                    : WORDS.panels.theyArePuttingIt,
                  { pic: 'house', now: 1 }
                );
            }
          },
          (none.length > 1 ? btn('nobody', WORDS.panels.tellThemAllTheres, '', 'soft') : '') +
            (S.tag(g, 'fee') === undefined
              ? ''
              : btn('fee', WORDS.panels.changeTheFee, LL.money(S.priceOf(g, 'fee')) + ' now', 'soft'))
        );
      },

      fund: () => {
        if (!g.fundOpen) return page('Fundraising', 'tin', `<p>${WORDS.panels.nothingHereYetSomebody}</p>`, {});
        const sat = S.nextSat(g.day + 1),
          pr = g.promise,
          no = S.canAppeal(g),
          pl = g.plan,
          at = pl && S.goAt(pl.k),
          by = pl && pl.k !== 'night' && g.help.find(x => x.duty === 'stall'),
          what = pr && S.whyName(pr),
          /* whatever's on at the bandstand. If it's this Saturday, there isn't a stall as well */
          bp = g.bs && g.bs.plan,
          show = S.showOn(g, sat) || S.showOn(g),
          there = btn('band', WORDS.band.goThere, '', 'soft'),
          stand = !S.has(g, 'band')
            ? ''
            : bp
              ? WORDS.band.comingUp(cap(D.SHOWS[bp.k].the), bp.day - g.day)
              : S.showNo(g)
                ? ''
                : WORDS.band.orTheBandstand;
        page(
          'Fundraising',
          'tin',
          `<div class="cols"><div class="card gap"><p class="big">Saturday</p>${show ? `<p>${WORDS.band.nextSaturday(D.SHOWS[show.k].the, S.showAt(show.k)[3], S.showAt(show.k)[4])}</p>${there}` : pl ? `<p>${WORDS.panels.setOffFromThe(D.EVENTS[pl.k].n, when(pl.day), at[3], at[4])}</p>${by ? `<p class="good-t">${WORDS.panels.willRunItIf(S.nm(by.k))}</p>` : ''}<p class="soft-t">${WORDS.panels.inTheBoxTo((g.made || []).length, S.canMake(g) ? S.canMake(g) + '.' : WORDS.panels.thereIsTimeTo)}</p>${S.canMake(g) ? '' : btn('make', WORDS.panels.goToTheWork, '', 'soft')}` : `<p class="soft-t">${WORDS.panels.sellThingsToPeople(g.ch > 1 ? WORDS.panels.orPutOnA : '')}</p><p>${WORDS.panels.forecastForSaturdayA(S.WEATHER[S.weather(g, sat).k].toLowerCase())}</p>${btn('plan', WORDS.panels.planSomething)}`}${show || !stand ? '' : `<p class="soft-t">${stand}</p>${pl ? '' : there}`}</div><div class="card gap"><p class="big">${WORDS.panels.anAppeal}</p>${pr ? `<p>${WORDS.panels.youPromisedWhat(what)}</p>${pr.met ? `<p class="good-t">${WORDS.panels.youDidItTell}</p>${btn('kept', WORDS.panels.showThem)}` : `<p class="${pr.by - g.day < 4 ? 'bad-t' : 'soft-t'}">${WORDS.panels.byPrBy(S.whyDo(pr), day(pr.by))}</p>`}` : no ? `<p class="soft-t">${no}.</p>` : `<p class="soft-t">${WORDS.panels.askPeopleToPay}</p>${btn('ask', WORDS.panels.writeAnAppeal)}`}</div></div>${S.stallUp(g) ? `<p style="margin-top:.4em">${WORDS.gatestall.onFunds(S.onTable(g).length, S.boxOut(g) && g.gs.box.p ? gbp(g.gs.box.p) : '')}</p>` : ''}<div class="row" style="margin-top:.4em"><span>Supporters: <b>${S.supporters(g)}</b></span>${g.ch > 1 ? `<span>${WORDS.panels.monthlySponsors} <b>${S.spon(g)}</b></span>` : ''}${S.has(g, 'tin') ? `<span>${WORDS.stock.tinsBackOn(S.has(g, 'tin'))}</span>` : ''}<span class="grow right">Goodwill</span>${bar((g.good / 6) * 100)}</div>`,
          {
            make() {
              h.close();
              M.goTo({ w: 'make' });
            },
            plan() {
              P.plan(h, apps.fund);
            },
            band() {
              h.close();
              M.goTo({ w: 'band' });
            },
            ask() {
              P.appeal(h, apps.fund);
            },
            kept() {
              const q = S.keepPromise(g);
              A.play('trophy');
              h.close();
              M.save();
              UI.open({
                title: WORDS.panels.promiseKept,
                icon: 'tick',
                w: 32,
                html: `<div class="row">${q.why === 'vet' && S.rabbit(g, q.at) ? bunny(S.rabbit(g, q.at), 'loaf', 1.2) : pic(D.SHOP[q.why] ? D.SHOP[q.why].pic : q.why === 'place' ? 'appMap' : 'heart4', 1.4)}<p class="grow big">${WORDS.panels.theyWereDelightedA(q.why === 'vet' ? WORDS.panels.youPostedAPicture((S.rabbit(g, q.at) || { name: 'everybody' }).name) : q.why === 'place' ? WORDS.panels.youShowedEverybodyHow : WORDS.panels.youShowedEverybodyWhat(q.why === 'morning' ? WORDS.panels.paidFor : 'bought'))}</p></div>`,
                foot: btn('close', 'Lovely')
              });
            }
          },
          '',
          0,
          'raise'
        );
      },

      thump: t => P.thumpApp(h, page, t, apps.thump, go2),
      bun: t => P.bunApp(h, page, t, apps.bun, go2),

      /* who you owe a card, and what they gave. You make the card itself at the table: www/cards.js */
      thanks: () => {
        if (g.owe) S.noteFor(g);
        const l = (g.givers || []).slice(0, g.owe || 0),
          out = S.mail(g).out;
        page(
          'Thank-yous',
          'note',
          (l.length
            ? `<p>${WORDS.cards.youOwe}</p><div class="grid2" style="margin:.4em 0">${l
                .map(
                  q =>
                    `<div class="card line2">${pic('heart4')}<span class="grow">${q.who}<br><span class="soft-t">${q.gave}</span></span></div>`
                )
                .join('')}</div>`
            : `<p>${WORDS.panels.allDoneYouHave(g.thanks, g.thanks === 1 ? 'card' : 'cards')}</p><p class="soft-t">${WORDS.panels.peopleWhoAreThanked}</p>`) +
            (out ? `<p class="soft-t">${WORDS.cards.waiting(out)}</p>` : ''),
          {
            make() {
              h.close();
              P.makeCard();
            }
          },
          l.length ? btn('make', WORDS.cards.makeACard, '', 'green') : ''
        );
      },

      homes: () => {
        const l = [...g.gone].reverse();
        page(
          WORDS.panels.happyHomes,
          'house',
          l.length
            ? `<div class="homes">${l
                .slice(0, 36)
                .map(
                  r =>
                    `<div class="polaroid" style="transform:none">${bunny(r, 'front', 0.9)}<br>${r.name}${r.sp ? ' ' + pic('star', 0.6) : ''}<br><span class="soft-t">${D.FAMILIES[r.fam][0]}</span></div>`
                )
                .join(
                  ''
                )}</div>${l.length > 36 ? `<p class="soft-t">${WORDS.panels.andMoreBeforeThem(l.length - 36)}</p>` : ''}`
            : `<p>${WORDS.panels.nobodyYetTheFirst}</p>`,
          {},
          `<span class="soft-t">${WORDS.panels.goodHomesHomes(g.homes)}</span>`
        );
      },
      guide: () => P.book(),
      list: () => MO.list(h, page, apps.list),
      help: () => MO.help(h, page, apps.help),
      vet: () => MO.vet(h, page, apps.vet),
      foster: () => MO.foster(h, page, apps.foster),
      big: () => MO.big(h, page, apps.big),
      grant: () => MO.grant(h, page),
      loan: () => MO.loan(h, page, () => go('loan')),
      pet: () => MO.pet(h, page),
      map: () => MO.map(h, page, apps.map)
    };
    if (app) {
      desk();
      go2(app, at);
    } else desk();
    return h;
  };

  /* a family's form: tap what is not right yet */
  const homeOf = a => D.HOMES[a.home][0].replace('{f}', a.pair ? 'Everybody' : a.f),
    extraOf = a => (a.care ? D.CARE[a.care - 1] + '.' : '');
  P.form = (a, h, back) => {
    const g = G(),
      marks = new Set(),
      fine = new Set(),
      rows = Object.keys(D.FORM).filter(k => a.rows[k]),
      w = a.want && S.rabbit(g, a.want),
      first = once('form1'),
      rule = k => (a.pair && D.FORM[k].rule2) || D.FORM[k].rule;
    /* nobody here who could go to them, ready or not */
    if (!S.kin(g, a).length)
      return h.set({
        title: fam(a),
        icon: 'people',
        help: 'fam',
        html: `<div class="cols"><div class="fix gap mid" style="width:9.4em"><div class="fr" style="align-self:center">${face(M.famLook(a.fam))}</div><p class="soft-t">"${D.FAMILIES[a.fam][4]}"</p></div><div class="gap"><p class="big">${a.pair ? WORDS.panels.youHaveNoPairs : WORDS.panels.youHaveNoSingle}</p><p>${WORDS.panels.askThemToWaitOr}</p></div></div>`,
        foot:
          btn('back', 'Back', '', 'soft') +
          '<span class="grow"></span>' +
          btn('none', WORDS.panels.tellThemTheresNobody, WORDS.panels.theyLookSomewhereElse, a.held ? '' : 'soft') +
          (a.held ? '' : btn('hold', WORDS.panels.askThemToWait, 'until ' + S.dayName(g.day + S.HOLD))),
        on: { close: () => h.close(), back, ...sayNobody(a, h) }
      });
    const show = keep =>
      h.set({
        title: fam(a),
        icon: 'people',
        keep,
        help: 'care',
        head: `<span class="hnote">${WORDS.panels.wouldLikeA(a.pair ? WORDS.panels.aBondedPair : WORDS.panels.oneRabbit)}</span>`,
        html: `<div class="cols"><div class="fix gap mid" style="width:9.4em"><div class="fr" style="align-self:center">${face(M.famLook(a.fam))}</div><p class="soft-t">"${D.FAMILIES[a.fam][4]}"</p>${a.via !== undefined ? `<p class="good-t">${WORDS.level.sentBy(D.FAMILIES[a.via][0])}</p>` : ''}${w ? `<p>${WORDS.panels.theyAskedAbout} <b>${w.name}</b>.</p>` : ''}</div><div class="paper"><p class="${first ? 'bad-t' : 'soft-t'}">${WORDS.panels.tapAnAnswer}</p>${rows.map(k => `<button class="field ${marks.has(k) ? 'mark' : fine.has(k) ? 'fine' : ''}" data-a="see" data-v="${k}"><span class="q">${D.FORM[k].q}</span><span class="grow">${a.rows[k].t}</span><span class="box">${marks.has(k) ? pic('cross') : fine.has(k) ? pic('tick') : ''}</span></button>`).join('')}<p style="padding:.3em .2em 0"><span class="soft-t">${WORDS.panels.theHome} </span>${homeOf(a)} ${extraOf(a)}</p></div></div>`,
        foot:
          btn('back', 'Back', '', 'soft') +
          btn('no', WORDS.panels.notForUs, '', 'soft') +
          '<span class="grow"></span>' +
          (marks.size
            ? btn(
                'ask',
                marks.size > 1 ? WORDS.panels.askThemToFix(marks.size) : WORDS.panels.askThemToFixIt,
                '',
                'red'
              )
            : btn('yes', WORDS.panels.allFinePickA)),
        on: {
          close: () => h.close(),
          back,
          /* what a rabbit needs, and then it's up to you */
          async see(k) {
            const v = await UI.ask(
              D.FORM[k].q,
              `"${a.rows[k].t}"`,
              [
                [WORDS.panels.thatsFine, '', fine.has(k) ? 'green' : 'soft'],
                [WORDS.panels.askThemToFixIt, '', marks.has(k) ? 'red' : 'soft']
              ],
              {
                w: 34,
                icon: 'people',
                more: `<div class="card line2">${pic('paw')}<span class="grow"><b>${WORDS.panels.whatARabbitNeeds}</b><br>${rule(k)}</span></div>`
              }
            );
            if (v !== 0 && v !== 1) return;
            marks.delete(k);
            fine.delete(k);
            (v ? marks : fine).add(k);
            A.play('type');
            show(1);
          },
          async no() {
            const v = await UI.ask(WORDS.panels.sayNo, `${fam(a)} ${WORDS.panels.willFindARabbit}`, [
              [WORDS.panels.sayNoKindly],
              [WORDS.panels.goBack]
            ]);
            if (v === 0) {
              S.appPass(g, a);
              M.save();
              back();
            }
          },
          ask() {
            const bad = [...marks].filter(k => a.rows[k].bad).map(k => a.rows[k].w),
              o = S.appAsk(g, a, [...marks]);
            M.save();
            if (o.gone) {
              UI.toast(fam(a) + WORDS.panels.haveHadEnoughOf, { cls: 'bad', sound: 'no', now: 1 });
              return back();
            }
            A.play(o.wrong.length ? 'no' : 'good');
            UI.open({
              title: o.wrong.length ? WORDS.panels.someOfThatWas : WORDS.panels.goodEyes,
              icon: o.wrong.length ? 'cross' : 'tick',
              w: 34,
              html: `<div class="gap">${bad.map(t => `<p class="big">${t}</p>`).join('')}${o.wrong.map(k => `<p class="bad-t">${WORDS.panels.thatAnswerWasFine(D.FORM[k].q.replace('?', ''))}</p>`).join('')}<p class="soft-t">${o.right.length ? WORDS.panels.theyWillPutIt + when(o.back) + '.' : WORDS.panels.theyWereABit + when(o.back) + '.'}</p></div>`,
              foot: btn('close', WORDS.panels.carryOn)
            });
            back();
          },
          /* nobody gets brought back over something you weren't told about. It says there's something, and you find what */
          async yes() {
            if (rows.some(k => a.rows[k].bad) && !a.told) {
              const v = await UI.ask(
                WORDS.panels.haveAnotherLook,
                WORDS.panels.somethingOnThisForm,
                [[WORDS.panels.lookAgain], [WORDS.panels.pickARabbitAnyway, WORDS.panels.theyMightBringThem, 'soft']],
                { icon: 'eye', w: 34 }
              );
              if (v !== 1) return;
              a.told = 1;
              M.save();
            }
            P.pick(a, h, () => show());
          }
        }
      });
    show();
  };
  /* there's nobody for them just now: say so, or ask them to wait */
  const sayNobody = (a, h) => ({
    none() {
      S.appPass(G(), a);
      A.play('page');
      UI.toast(fam(a) + WORDS.panels.understandAndTheyll, { pic: 'people', now: 1 });
      M.save();
      h.close();
      P.computer('fam');
    },
    hold() {
      S.appHold(G(), a);
      A.play('good');
      UI.toast(WORDS.panels.theyWillWaitUntilUntil(S.dayName(a.until)), { pic: 'people', cls: 'good', now: 1 });
      M.save();
      h.close();
      P.computer('fam');
    }
  });
  P.pick = (a, h, back) => {
    const g = G(),
      names = r => (r.pair ? M.who([r, S.partner(g, r)].filter(Boolean)) : r.name),
      l = g.rab
        .filter(r => !!r.pair === !!a.pair && (!r.pair || r.id < r.pair) && !r.away)
        .sort((x, y) => S.isReady(g, y) - S.isReady(g, x));
    h.set({
      title: WORDS.panels.whoWouldSuitThem,
      icon: 'people',
      help: 'fam',
      html: `<div class="card line2">${pic('house')}<span class="grow">${homeOf(a)} ${extraOf(a)}</span></div><div class="list" style="margin-top:.4em">${
        l
          .map(r => {
            const ok = S.isReady(g, r),
              why = [...new Set([...S.ready(g, r), ...(r.pair && S.partner(g, r) ? S.ready(g, S.partner(g, r)) : [])])],
              asked = a.want === r.id || (r.pair && a.want === r.pair);
            return row(
              'go',
              r.id,
              `${names(r)}${r.know.t ? ': ' + low(D.TRAITS[r.trait].n) : ''}${asked ? ` <span class="soft-t">${WORDS.panels.theyAsked}</span>` : ''}`,
              ok ? (r.know.t || r.ever || r.old ? 'Needs ' + S.say('{fit}', r) : WORDS.panels.youDoNotKnow) : why[0],
              ok ? '' : why[0],
              { end: bunny(r, 'side', 0.8) }
            );
          })
          .join('') ||
        `<p>${a.pair ? WORDS.panels.youHaveNoPairs : WORDS.panels.youHaveNoSingle} ${WORDS.panels.askThemToWaitOr}</p>`
      }</div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        `<span class="grow soft-t mid">${a.held ? WORDS.panels.theyWillWaitUntil2 + S.dayName(a.until) + '.' : ''}</span>` +
        (a.held ? '' : btn('none', WORDS.panels.tellThemTheresNobody, WORDS.panels.theyLookSomewhereElse, 'soft')) +
        (!a.held
          ? btn(
              'hold',
              WORDS.panels.askThemToWait,
              'until ' + S.dayName(g.day + S.HOLD),
              l.some(r => S.isReady(g, r)) ? 'soft' : ''
            )
          : ''),
      on: {
        close: () => h.close(),
        back,
        ...sayNobody(a, h),
        async go(v) {
          if (S.unset(g, ['fee']).length) {
            const run = M.run;
            h.close();
            await P.priceFirst(['fee'], 'fee');
            if (run !== M.run) return;
          }
          const r = S.rabbit(g, v);
          /* the wrong sort of home, and you're told so before they go, not after */
          if (!S.fits(a, r)) {
            const w = await UI.ask(
              r.know.t || r.ever || r.old ? WORDS.panels.isThisTheRight : WORDS.panels.youDontKnowThem(names(r)),
              r.know.t || r.ever || r.old
                ? `${homeOf(a)} ${extraOf(a)} ${S.say(WORDS.panels.needsAndThisIsnt, r)}`
                : S.say(WORDS.panels.nobodyKnowsWhat, r),
              [[WORDS.panels.pickSomebodyElse], [WORDS.panels.sendThemAnyway, WORDS.panels.theyMightBringThem, 'soft']],
              { icon: 'eye', w: 36, pic: `<p class="mid">${bunny(r, 'front', 1.3)}</p>` }
            );
            if (w !== 1) return;
          }
          const k = await UI.ask(
            WORDS.panels.areYouSure,
            `${WORDS.panels.willGoHomeWith(names(r))} ${fam(a).replace(/^The/, 'the')} ${WORDS.panels.theAdoptionFeeIs(when(S.homeDay(g, a)), LL.money(S.fee(g)), r.pair ? WORDS.panels.forEachOfThem : '')}`,
            [['Yes'], [WORDS.panels.notYet]],
            { pic: `<p class="mid">${bunny(r, 'front', 1.5)}</p>` }
          );
          if (k !== 0) return;
          S.appYes(g, a, v);
          A.play('good');
          h.close();
          M.save();
        }
      }
    });
  };

  /* planning a Saturday, and writing an appeal */
  const C1 = LL.Close;
  P.plan = (h, back, st = {}) => {
    const g = G(),
      run = M.run;
    let k = st.k || (g.lastEvent && g.lastEvent.k === 'boot' && !S.planNo(g, 'cake') ? 'cake' : 'boot'),
      po = st.po || 0,
      leaf = st.leaf || 0;
    const again1 = () => {
        const h2 = P.computer('fund');
        P.plan(
          h2,
          () => {
            h2.close();
            P.computer('fund');
          },
          { k, po, leaf }
        );
      },
      priced = () =>
        D.PRICED[k]
          .map(
            x =>
              `${D.PRICES[x].n.replace(/^An? /, '').replace(/^./, m => m.toUpperCase())} ${LL.money(S.priceOf(g, x))}`
          )
          .join(', ');
    const d = S.nextSat(g.day + 1),
      can = g.beats.pet1 && !g.beats.pet3,
      show = keep => {
        const lf = leaf && k !== 'night' ? 1 : 0,
          G0 = S.guess(g, k, d, po),
          lo = Math.round(G0[0] * (lf ? 0.9 : 1)) - lf * 5,
          hi = Math.round(G0[1] * (lf ? 0.9 : 1)) - lf * 5,
          c = D.EVENTS[k].cost + (po ? 6 : 0) + lf * 5,
          again = g.lastEvent && g.lastEvent.k === k && d - g.lastEvent.day < 8,
          l = Object.keys(D.EVENTS).filter(x => S.planNo(g, x).slice(0, 7) !== 'Chapter');
        h.set({
          title: WORDS.panels.planForSaturday,
          icon: 'tin',
          keep,
          help: 'stall',
          html: `<div class="grid${l.length > 2 ? 3 : 2}">${l.map(x => row('k', x, D.EVENTS[x].n, D.EVENTS[x].d, S.planNo(g, x), { c: k === x ? '' : 'soft' })).join('')}</div><div class="gap" style="margin-top:.5em"><div class="row wrap"><button class="${po ? '' : 'soft'}" data-a="po">${po ? pic('tick') : ''}Posters: £6 <small>${WORDS.panels.about8MorePeople}</small></button>${can && k !== 'night' ? `<button class="${leaf ? '' : 'soft'}" data-a="leaf">${leaf ? pic('tick') : ''}Leaflets: £5 <small>${WORDS.panels.aboutThePetShop}</small></button>` : ''}${S.unset(g, D.PRICED[k]).length || D.PRICED[k].some(S.kept) ? '' : btn('prices', WORDS.panels.changePrices, '', 'soft')}</div><p>${WORDS.panels.saturdayA(S.WEATHER[S.weather(g, d).k].toLowerCase())} ${cap(D.EVENTS[k].costs)}: ${gbp(c)}.${S.unset(g, D.PRICED[k]).length ? WORDS.panels.youChooseThePrices : WORDS.panels.yourPricesPriced(priced())}</p><p class="big">${hi <= 5 ? WORDS.panels.youWillProbablyLose : WORDS.panels.youCouldMakeTo(gbp(Math.max(0, lo)), gbp(hi))}</p><p class="soft-t">${k === 'night' ? WORDS.panels.youLeaveAtAbout : again ? WORDS.panels.youDidTheSame : WORDS.panels.moreSupportersMeansMore}</p>${P.h.leaves(c)}</div>`,
          foot:
            btn('back', 'Back', '', 'soft') +
            '<span class="grow"></span>' +
            btn('go', WORDS.panels.bookIt, gbp(c), '', c > g.cash ? 'disabled' : ''),
          on: {
            close: () => h.close(),
            back,
            k(v) {
              k = v;
              show(1);
            },
            po() {
              po = po ? 0 : 1;
              show(1);
            },
            leaf() {
              leaf = leaf ? 0 : 1;
              show(1);
            },
            async prices() {
              h.close();
              await C1.prices(D.PRICED[k].slice(), k);
              if (run === M.run) again1();
            },
            async go() {
              const need = [
                ...new Set([
                  ...D.PRICED[k],
                  ...S.unset(
                    g,
                    S.madeTake(g, k).map(m => m.k)
                  )
                ])
              ];
              if (S.unset(g, need).length) {
                h.close();
                await P.priceFirst(need, k);
                if (run !== M.run) return;
                back = () => P.computer('fund');
              }
              S.planEvent(g, { k, why: 'vet', posters: po, leaf: lf, day: d });
              A.play('spend');
              UI.toast(
                D.EVENTS[k].n +
                  ' booked. ' +
                  (k === 'night' ? WORDS.panels.doTheEveningRound : WORDS.panels.doTheMorningRound),
                { pic: 'tin', cls: 'good', now: 1 }
              );
              M.save();
              back();
            }
          }
        });
      };
    show();
  };
  P.appeal = (h, back) => {
    const g = G(),
      can = S.whys(g),
      top = S.reach(g),
      key = w => w.k + (w.at ? ':' + w.at : '');
    let step = 0,
      why = null,
      qs = null,
      who = null;
    const picks = [],
      said = [],
      face = o =>
        o.r === 'ivy'
          ? bunny({ id: 'ivy' }, 'loaf', 0.42)
          : o.r
            ? bunny(S.rabbit(g, o.r), 'loaf', 0.6)
            : pic('people', 0.8),
      show = () => {
        if (!why)
          return h.set({
            title: WORDS.panels.whatIsItFor,
            icon: 'tin',
            help: 'raise',
            html: `<p>${WORDS.panels.aReallyGoodAppeal} <b>${gbp(Math.round(top / 5) * 5)}</b> ${WORDS.panels.todayYouThenHave}</p><p class="soft-t">${WORDS.panels.theBarShowsHow}</p><div class="grid2" style="margin-top:.4em">${can.map(w => row('why', key(w), w.n, gbp(w.c), '', { pic: w.pic, s: 0.5, img: w.k === 'vet' ? face({ r: w.at }) : '', end: `<span class="cover">${bar(Math.min(100, (top / w.c) * 100))}</span>` })).join('')}</div>`,
            foot: btn('back', 'Back', '', 'soft') + '<span class="grow"></span>',
            on: {
              close: () => h.close(),
              back,
              why(v) {
                why = can.find(w => key(w) === v);
                qs = S.askQs(g, why);
                show();
              }
            }
          });
        const { q, o } = qs[step];
        h.best = o.reduce((m, x, i) => (x.v > o[m].v ? i : m), 0);
        h.set({
          title: q,
          help: 'raise',
          icon: 'tin',
          html: `<div class="gap">${said.length ? `<p class="soft-t">${WORDS.panels.soFarSaid(said.map((s, i) => (i ? low(s.t) : s.t)).join(', '))}</p>` : `<p class="soft-t">${WORDS.panels.youAreRaisingMoney(S.whyName(why))}</p>`}<div class="grid2">${o.map((x, i) => (step ? btn('go', x.t, '', 'soft', `data-v="${i}"`) : `<button data-a="go" data-v="${i}" class="opt soft"><span class="ico">${face(x)}</span><span class="grow"><span>${x.t}</span>${x.s ? `<small>${x.s}</small>` : ''}</span></button>`)).join('')}</div></div>`,
          foot: `<span class="soft-t grow">${WORDS.panels.of3Step(step + 1)}</span>`,
          on: {
            close: () => h.close(),
            go(v) {
              const x = o[+v];
              picks.push(x.v);
              said.push(x);
              if (!step) who = x.r;
              if (++step < 3) return show();
              const r = S.appeal(g, why, picks, who);
              h.close();
              M.save();
              A.play(r.q > 0.7 ? 'trophy' : r.q > 0.45 ? 'coin' : 'no');
              UI.open({
                title:
                  r.q > 0.7
                    ? WORDS.panels.whatAResponse
                    : r.q > 0.45
                      ? WORDS.panels.notBadAtAll
                      : WORDS.panels.aQuietResponse,
                icon: 'coin',
                w: 42,
                html: `<p class="big">${r.people === 1 ? WORDS.panels.onePerson : r.people + ' people'} gave ${gbp(r.t)}.${r.full ? WORDS.panels.thatCoversIt : ''}</p><div class="list" style="margin:.4em 0">${said.map(s => tickRow(s.v > 0, `<span class="${s.v > 1 ? '' : 'soft-t'}">${s.t}: ${s.w}</span>`)).join('')}</div><p class="soft-t">${r.bales ? WORDS.panels.thatIsTheyCome(r.bales, r.bales > 1 ? 'bales' : 'bale', when(g.day + 2)) : WORDS.panels.halfIsHereNow(S.whyDo(why), day(g.promise.by))}</p>`,
                foot: btn('close', WORDS.panels.thankYou)
              });
            }
          }
        });
      };
    show();
  };

  /* ---------- the catalogue, and making it yours ---------- */
  D.STYLE_FIRST = { wall: 'wood', door: 'blue', roof: 'slate', extra: '', room: 'sage' };
  P.styleHTML = () => {
    const g = G(),
      N = { wall: 'Walls', door: 'Door', roof: 'Roof', extra: 'Trimmings', room: 'Inside' },
      L = { ...D.STYLE, room: D.STYLE.wall.filter(x => x[0] !== 'wood') };
    return `<div class="cols"><div class="fix"><div class="stage shedpic" style="width:calc(150*var(--p))"></div></div><div class="gap">${Object.keys(
      N
    )
      .map(k =>
        k === 'room' && !g.own.fitout
          ? ''
          : `<div class="row wrap"><span style="width:5.4em">${N[k]}</span>${L[k].map(([v, n]) => `<button data-a="st" data-v="${k}:${v}" class="${(g.style[k] ?? D.STYLE_FIRST[k]) === v ? '' : 'soft'}" style="min-height:1.9em;padding:.1em .5em .2em">${n}</button>`).join('')}</div>`
      )
      .join('')}<p class="soft-t">${WORDS.panels.pounds10AChange}</p></div></div>`;
  };
  UI.paintShed = (host, g) => {
    const p = new LL.Px(150, 130),
      se = D.SEASONS[S.season(g.day)];
    LL.grass(p, se);
    const s = LL.shed(se, g.style);
    p.oval(75, 122, 56, 5, '#101c2c', 0.3);
    p.blit(s, 16, 8);
    if (g.style.extra) LL.deco(p, g.style.extra, 75, 122);
    host.append(UI.copy(p.canvas()));
    host.firstChild.style.width = '100%';
    host.firstChild.style.height = 'auto';
  };

  /* ---------- the big plan on the wall: where this is going ---------- */
  const strip = g =>
    `<div class="strip">${[1, 2, 3, 4, 5].map(i => `<div class="${g.won || i < g.ch ? 'done' : i === g.ch ? 'now' : ''}">${g.won || i < g.ch ? pic('tick', 0.7) : `<small>${i}</small>`} <span>${g.won || i <= g.ch ? D.CHAPTERS[i].n : '?'}</span></div>`).join('')}</div>`;
  const goalRow = x =>
    `<div class="goal ${x.ok ? 'ok' : ''}"><div class="line2">${pic(x.ok ? 'tick' : x.last ? 'talk' : 'star')}<span class="grow">${x.t}</span>${x.n > 1 ? `<b>${WORDS.panels.ofHaveN(Math.floor(x.have), x.n)}</b>` : ''}</div>${x.n > 1 && !x.ok ? UI.prog(x.have, x.n, 'gold') : ''}</div>`;
  P.board = () => {
    const g = G(),
      l = S.goals(g),
      c = D.CHAPTERS[g.ch],
      next = S.canNext(g);
    const h = UI.open({
      title: g.won ? WORDS.panels.stillOpen : WORDS.panels.chapterChN(g.ch, c.n),
      icon: 'house',
      w: 48,
      on: {}
    });
    const main = () =>
      h.set({
        title: g.won ? WORDS.panels.stillOpen : WORDS.panels.chapterChN(g.ch, c.n),
        icon: 'house',
        help: g.won ? '' : 'plan',
        html: `${strip(g)}<div class="cols"><div class="gap" style="flex:1.3">${l.map(goalRow).join('')}</div><div class="gap">${P.pieces(g)}${g.won ? `<p>${WORDS.panels.theStoryIsFinished}</p><p class="soft-t">${g.lapOn ? WORDS.panels.makeSixNewPlaces : WORDS.panels.whenYouAreReady}</p>` : `<p class="soft-t">${WORDS.panels.theProblem}</p><p class="big">${c.why}.</p>`}${next ? `<p class="good-t">${WORDS.panels.youHaveDoneIt(D.CHAPTERS[g.ch + 1].n)}</p>` : g.visit ? `<p class="good-t">${WORDS.panels.theVetComesAt(when(g.visit), S.VISITAT)}</p>` : S.canVisit(g) ? `<p class="good-t">${WORDS.panels.everythingIsDoneLook}</p>` : g.visitOff > g.day ? `<p>${g.visitMiss ? WORDS.panels.youMissedHer(when(g.visitOff)) : WORDS.panels.youDidNotPass(when(g.visitOff))}</p>` : g.ch < 5 && !g.won ? `<p class="soft-t">${WORDS.panels.whenTheListIs}</p>` : ''}${P.pieceNext(g)}${g.map ? btn('map', WORDS.panels.openTheMap, '', 'soft') : ''}</div></div>`,
        foot:
          (g.ch < 5 && !next && !g.won
            ? btn('list', WORDS.panels.whatTheVetLooks, '', 'soft')
            : btn('win', WORDS.panels.howYouDid, '', 'soft')) +
          (g.day > 7 ? btn('then', WORDS.panels.thenAndNow, '', 'soft') : '') +
          '<span class="grow"></span>' +
          (S.canVisit(g)
            ? btn('ask', WORDS.panels.askTheVetTo, '', 'red')
            : next
              ? btn('next', WORDS.panels.startChapter + (g.ch + 1), '', 'red')
              : ''),
        on: {
          piece(k) {
            h.close();
            P.piece(k);
          },
          ask() {
            S.askVisit(g);
            A.play('good');
            h.close();
            UI.toast(WORDS.panels.theVetComesAtDo(when(g.visit), S.VISITAT), { pic: 'talk', cls: 'good' });
            M.save();
          },
          next() {
            h.close();
            P.next();
          },
          win() {
            h.close();
            g.won ? P.win() : P.passed();
          },
          map() {
            h.close();
            P.computer('map');
          },
          then() {
            h.close();
            P.scrap('yard');
          },
          list() {
            const r = S.inspect(g),
              ok = r.filter(x => x.ok).length;
            h.set({
              title: WORDS.panels.whatTheVetLooks,
              help: 'plan',
              icon: 'eye',
              html: `<p>${WORDS.panels.asThingsAreRight} <b>${WORDS.panels.ofOkLength(ok, r.length)}</b>${WORDS.panels.sheAsksThreeQuestions}</p><div class="grid2" style="margin-top:.4em">${r.map(x => tickRow(x.ok, x.t)).join('')}</div>`,
              foot: btn('back', 'Back', '', 'soft'),
              on: { back: main }
            });
          }
        }
      });
    main();
  };
  /* tab: 'cups', or 'level' for your rosettes. on: the page, if it's already open */
  P.trophies = (tab = 'cups', on) => {
    const g = G(),
      n = Object.keys(g.tro).length,
      tabs = cur =>
        `<div class="tabs">${[
          ['cups', WORDS.level.trophies],
          ['level', WORDS.level.yourLevel]
        ]
          .map(([k, n]) => `<button data-a="tab" data-v="${k}" class="grow ${cur === k ? 'on' : ''}">${n}</button>`)
          .join('')}</div>`;
    let cur = null;
    const h = on || UI.open({ title: '', one: 'cups', icon: 'star', w: 48, on: {} }),
      show = () =>
        h.set({
          keep: 1,
          title: WORDS.panels.trophiesOfNLength(n, S.trophies(g).length),
          icon: 'star',
          help: '',
          foot: '',
          html: `${tabs('cups')}<div class="cols"><div style="flex:1.8;display:grid;grid-template-columns:repeat(9,1fr);gap:calc(2*var(--p))">${S.trophies(
            g
          )
            .map(
              (t, i) =>
                `<button class="soft" data-a="t" data-v="${i}" style="padding:.2em;min-height:3em;${cur === i ? 'background:#fff2a0' : ''}" aria-label="${t[1]}">${UI.cup(t, g.tro[t[0]])}</button>`
            )
            .join(
              ''
            )}</div><div class="gap">${cur === null ? `<p class="soft-t">${WORDS.panels.tapOneToSee}</p>` : (t => `<p class="big">${t[1]}</p><p>${t[2]}.</p><p class="soft-t">${g.tro[t[0]] ? WORDS.panels.wonOn + day(g.tro[t[0]]) + '.' : t[4] > g.ch ? WORDS.panels.fromChapter + t[4] + '.' : WORDS.panels.notYet2}</p>`)(S.trophies(g)[cur])}</div></div>`,
          on: {
            t(v) {
              cur = +v;
              show();
            },
            tab: v => P.trophies(v, h)
          }
        });
    if (tab === 'level') P.levelPage(h, tabs);
    else show();
  };
  P.money = () => {
    const g = G(),
      col = (o, sg) => {
        const k = Object.keys(o).sort((a, b) => Math.abs(o[b]) - Math.abs(o[a]));
        return k.length
          ? k
              .slice(0, 7)
              .map(
                x =>
                  `<div class="line2" style="min-height:1.3em"><span class="grow">${x}</span><span class="${sg ? 'good-t' : 'bad-t'}">${gbp(Math.abs(o[x]))}</span></div>`
              )
              .join('')
          : `<p class="soft-t">${WORDS.panels.nothingYet}</p>`;
      },
      sum = o => Object.values(o).reduce((a, b) => a + b, 0),
      lw = g.lastWeek;
    UI.open({
      title: WORDS.panels.theMoneyBook,
      help: 'money',
      icon: 'coin',
      w: 44,
      head: `<span class="big">${gbp(g.cash)}</span>`,
      html: `<div class="cols"><div><p class="big">${WORDS.panels.moneyIn}</p>${col(g.week.in, 1)}</div><div><p class="big">${WORDS.panels.moneyOut}</p>${col(g.week.out, 0)}</div></div><hr><div class="line2"><span class="grow">${WORDS.panels.thisWeekSoFar}</span><span class="${sum(g.week.in) + sum(g.week.out) < 0 ? 'bad-t' : 'good-t'}">${gbp(sum(g.week.in) + sum(g.week.out), 1)}</span></div>${lw ? `<div class="line2 soft-t"><span class="grow">${WORDS.panels.lastWeek}</span>${gbp(sum(lw.in) + sum(lw.out), 1)}</div>` : ''}<p class="${g.cash < 0 ? 'bad-t' : 'soft-t'}">${g.cash < 0 ? WORDS.panels.youOweMoneyAfter(g.debt) : WORDS.panels.moneyComesFromStalls}</p>${P.pennies() || `<hr><div class="line2"><b>${WORDS.sunday.soFar}</b><span class="grow">${WORDS.sunday.soFarT(gbp(S.due(g).a))}</span></div>`}`,
      foot: g.sun.p
        ? btn('paper', WORDS.sunday.lastPaper, '', 'soft') + '<span class="grow"></span>' + btn('close', 'Done')
        : '',
      on: { paper: () => P.paper() }
    });
  };
  P.trust = () => {
    const g = G();
    UI.open({
      title: 'Trust',
      icon: 'heart4',
      help: 'trust',
      w: 36,
      html: `<div class="gap"><p class="mid">${hearts(g.trust, 1.6)}</p><p>${WORDS.panels.howMuchPeopleBelieve}</p><p class="soft-t">${WORDS.panels.itGoesUpWhen}</p>${
        g.why.length || (g.whyWas || []).length
          ? `<hr><p class="soft-t">${g.why.length ? 'Today' : 'Yesterday'}</p>` +
            (g.why.length ? g.why : g.whyWas)
              .slice(-3)
              .map(w => tickRow(w[0] > 0, w[1]))
              .join('')
          : ''
      }${g.letter ? `<p class="bad-t">${S.lastChance(g, g.letter.k).goal} ${g.letter.k === 'money' ? '' : WORDS.panels.goodDaysSoFar(g.letter.good)}</p>` : ''}</div>`
    });
  };

  /* ---------- people at the gate ---------- */
  /* somebody has said something, and you answer. A question gets its answer, and then you still have to choose.
     Gives back the answer you chose */
  P.answer = async (b, who, now, about, r, say) => {
    const g = G(),
      run = M.run,
      left = b.opts.map((o, i) => i).filter(i => !b.opts[i].when || b.opts[i].when(g, S, r));
    for (;;) {
      const k = await P.company(
        who,
        now,
        left.map(i => {
          const no = S.optNo(g, b, i);
          return [say(b.opts[i][0]), no || say(S.small(g, b.opts[i])), '', no];
        }),
        about,
        b.id
      );
      if (k < 0 || run !== M.run) return null;
      const o = b.opts[left[k]];
      if (!o.ask) return o;
      S.say1(g, b.id, left[k]);
      left.splice(k, 1);
      now = S.them(g, o, r).map(x => (Array.isArray(x) ? [x[0], say(x[1])] : say(x)));
    }
  };
  P.beat = async b => {
    b = S.asMet(G(), b);
    /* whoever they came about might have been promised to somebody since this morning. Then it's one of the others */
    if (b.r && (b.here || b.opts.some(o => (o[2] || {}).adopts))) {
      const was = S.rabbit(G(), G().twr),
        now = !was || was.away || S.away(was) ? b.r(G(), S) : was;
      if (now) G().twr = now.id;
      /* nobody it could be about any more, so they're only passing */
      else if (b.here) {
        G().wait = null;
        M.off('visitor');
        return M.save();
      }
    }
    const g = G(),
      run = M.run,
      tw = S.isTwist(b.id),
      r = tw && g.twr ? S.anybody(g, g.twr) : S.guest(g, b.guest),
      reg = S.nextRegion(g),
      say = t => S.say(String(t).replace(/\{ring\}/g, reg ? reg.ring : ''), r),
      /* a line, or [who, line]. 0 is the storyteller */
      lines = l => l.map(x => (Array.isArray(x) ? [x[0], say(x[1])] : say(x))),
      about = {
        why: say((typeof b.why === 'function' ? b.why(g) : b.why) || ''),
        pic: b.pic ? pic(b.pic, 1.6) : r ? bunny(r, 'front', 1.1) : ''
      },
      o = await P.answer(b, b.who, lines(S.openers(g, b, r)), about, r, say);
    if (!o) return;
    const back = [...(S.them(g, o, r) || []), ...S.lastWords(g, b, r)],
      end = tw ? o[3] : S.ending(g, b, b.opts.indexOf(o)),
      txt = end ? say(end) : '';
    if (o[2] && o[2].guest) M.putDown();
    S.beatDone(g, b.id, o[2]);
    A.play(b.id === 'celeb' ? 'trophy' : 'yes');
    if (b.id === 'celeb') W.confetti(480, 130, 60);
    W.refresh();
    /* the rest of it might be said somewhere else */
    const there = P.beatGo[b.id] ? await P.beatGo[b.id]() : null;
    if (run !== M.run) return;
    if (back.length) await UI.talk(b.who, lines(back), null, { pic: about.pic, on: there && there.on });
    if (there) await there.end();
    if (o[2] && o[2].does === 'heat') await LL.Help.tell('hot');
    if (run === M.run && P.beatThen[b.id]) await P.beatThen[b.id](o[2] || {}, 0);
    if (txt) await UI.tell(txt);
    if (run !== M.run) return;
    W.refresh();
    M.off('visitor');
    M.off('visitor2');
    M.staff && M.staff(1);
    P.pop('guest');
    M.save();
    if (P.beatThen[b.id]) P.beatThen[b.id](o[2] || {}, 1);
  };
  /* anything that happens as part of a visit: (what you chose, 0 while they're still here, or 1 once they've gone) */
  P.beatThen = {};
  /* somewhere the two of you go once you've answered, and what they say next is said there. It gives back on(line, who), and end() for when they've finished */
  P.beatGo = {};
  /* news of a rabbit from its new home */
  P.postcard = async () => {
    const g = G(),
      c = S.readCard(g);
    if (c) {
      A.play('page');
      const h = UI.open({
        title: WORDS.panels.aPostcard,
        icon: 'post',
        w: 36,
        html: `<div class="row" style="align-items:flex-start"><div class="polaroid">${bunny(c.r, 'front', 1.4)}<br>${c.r.name}</div><div class="grow gap"><p class="big">${c.t}</p><p class="soft-t">${WORDS.panels.fromFam(c.fam.replace(/^The/, 'the'))}</p></div></div>`,
        foot: btn('close', WORDS.panels.pinItUp)
      });
      await h.wait;
    }
  };
  P.post = async () => {
    const g = G();
    P.pop('post');
    await P.postcard();
    if (M.g !== g) return;
    const w0 = g.wait && S.beatOf(g.wait),
      b = w0 && w0.who === 'letter' ? w0 : null;
    if (b && b.id !== 'letter1') return P.photo(b);
    if (b) {
      const r = g.gone[0];
      UI.open({
        title: b.title,
        icon: 'post',
        w: 36,
        html: `<div class="paper gap"><p>${WORDS.panels.dearLuckyLop}</p><p class="big">${r ? r.name + ' ' + S.plotLetter(r) : WORDS.panels.thankYouForEverything}</p><p>${WORDS.panels.weWouldNotSwap(r && r.sex === 'boy' ? 'him' : 'her')}</p><p class="soft-t">${r ? D.FAMILIES[r.fam][0] : WORDS.panels.aFriend}</p></div>`,
        foot: btn('close', WORDS.panels.pinItUp, '3 new supporters'),
        done() {
          S.beatDone(g, b.id, b.opts[0][2]);
        }
      });
    }
  };
  /* a letter from somebody you have met. It may have a picture in it: photo is the name of one in things.js */
  P.photo = b => {
    const g = G(),
      r = S.whom(g) || S.guest(g, b.guest),
      o = b.opts[0];
    A.play('page');
    const h = UI.open({
      title: b.title,
      icon: 'post',
      w: 47,
      html: `<div class="row" style="align-items:flex-start">${b.photo || r ? '<div class="polaroid snap"></div>' : ''}<div class="paper grow gap">${S.opens(
        g,
        b,
        r
      )
        .map(t => `<p>${S.say(t, r)}</p>`)
        .join('')}<p>${S.say(b.from, r)}</p><p class="soft-t">${S.say(b.ps, r)}</p></div></div>`,
      foot: btn('close', o[0], S.say(o[1], r)),
      done() {
        S.beatDone(g, b.id, o[2]);
        W.refresh();
        M.save();
      }
    });
    const at = h.pan.querySelector('.snap'),
      coat = r && r.coat;
    if (b.photo)
      at.append(
        UI.copy(
          UI.canvas(b.photo + JSON.stringify(coat), () => LL.T[b.photo](coat)),
          UI.short ? 1 : 1.3
        )
      );
    else if (at) at.append(UI.copy(UI.rabbitPic(coat, 'front', 1.4), 1));
    return h.wait;
  };
  const seenIn = r =>
    r.ill
      ? S.say('{n} ' + D.ILL[r.ill.k].seen + '.', r)
      : r.old
        ? S.say(WORDS.panels.nIsNotYoung, r)
        : r.hearts < 0.8
          ? S.say(WORDS.panels.nIsRightAt, r)
          : S.say(WORDS.panels.nIsHavingA, r);
  P.arrive = async e => {
    const g = G(),
      run = M.run,
      l = e.ids.map(id => S.rabbit(g, id)).filter(Boolean),
      one = l[0];
    if (!one) return;
    A.play('bell');
    const star = one.star,
      big = one.big,
      crate = e.pen === 'X';
    if (one.q) {
      /* somebody new. You don't know who's in there until they come out */
      const hide = n => l.forEach(r => W.buns[r.id] && (W.buns[r.id].gone = n));
      W.sync();
      hide(1);
      await P.carrier(l);
      if (run !== M.run) return;
      W.sync();
      hide(0);
      if (star === 'nutmeg' && once('look1')) {
        await UI.talk(
          'walker',
          [WORDS.panels.thereYouGoShe, WORDS.panels.sheClicksWhenShe],
          [[WORDS.newcomers.illWriteThatDown, WORDS.newcomers.itGoesInYour]]
        );
        if (run !== M.run) return;
        S.write(g, { id: one.id, k: 'click', i: 't0' });
        A.play('type');
      } else if (star === 'bramble')
        await UI.talk(
          'sam',
          [WORDS.panels.theyLikeParsleyShe],
          [WORDS.panels.youDidTheRight, WORDS.panels.theyWillBeFine]
        );
      return M.save();
    }
    const sick = l.find(r => r.ill),
      nm = !star && !one.handed && l.length < 2 ? S.names(g, 3, one.sex) : [];
    const h = UI.open({
      title: big
        ? WORDS.panels.twoOfTheFourteen
        : l.length > 1
          ? WORDS.panels.twoNewArrivals
          : star
            ? WORDS.panels.isHereName(one.name)
            : WORDS.panels.aNewArrival,
      icon: 'carrier',
      w: 44,
      close: false,
      html: `<div class="cols"><div class="gap" style="flex:1.1"><div class="stage tight"></div><div class="chips">${chip(l.length > 1 ? WORDS.panels.theyStayTogether : one.sex === 'boy' ? 'Boy' : 'Girl')}${l.some(r => !r.jabs || !r.neut) ? chip(WORDS.panels.needsTheVet, 'bad') : chip(WORDS.panels.jabsAndNeuteringDone, 'good')}${sick ? chip(D.ILL[sick.ill.k].n, 'bad') : ''}</div></div><div class="gap"><p class="big nm">${M.who(l)}</p><p>${cap(one.from)}.</p>${l.map(r => `<p>${seenIn(r)}</p>`).join('')}<p class="soft-t">${WORDS.panels.whatReallyLikeSit(l.length > 1 ? WORDS.panels.areThey : 'is ' + (one.sex === 'boy' ? 'he' : 'she'))}</p>${nm.length ? `<p>${WORDS.panels.isThatTheRight}</p><div class="row wrap">${nm.map(n => btn('nm', n, '', 'soft', `data-v="${n}" style="min-height:2em"`)).join('')}</div>` : ''}</div></div>`,
      foot: btn('close2', 'Welcome'),
      on: {
        nm(v) {
          one.name = v;
          h.pan.querySelector('.nm').textContent = v;
        },
        close2() {
          h.close();
        }
      }
    });
    const st = stage(h.pan.querySelector('.stage'), l, e.pen === 'Q' || crate ? 'shed' : 'run');
    if (sick) st.all('half');
    await h.wait;
    if (run !== M.run) return;
    W.sync();
    if (!sick && UI.set.hints !== 0 && once('new1')) UI.toast(WORDS.panels.newcomersOftenHaveSomething, { pic: 'eye' });
    M.save();
  };
  P.back = async e => {
    const g = G(),
      l = e.ids.map(id => S.rabbit(g, id)).filter(Boolean);
    if (!l.length) return;
    /* they say sorry themselves, and then you see what it was */
    if (e.fam !== undefined) await UI.talk(M.famLook(e.fam), [WORDS.panels.wereSoSorry[(e.fam + g.day) % 4]]);
    A.play('sad');
    return UI.open({
      title: `${M.who(l)} ${l.length > 1 ? 'are' : 'is'} back`,
      icon: 'house',
      w: 40,
      close: false,
      html: `<div class="row"><div>${bunny(l[0], 'back', 1.6)}</div><div class="grow gap"><p class="big">${e.why}</p>${e.rule ? `<p>${e.rule}</p><p class="soft-t">${WORDS.panels.itWasOnThe}</p>` : `<p class="soft-t">${WORDS.panels.matchWhatARabbit}</p>`}<p class="soft-t">${WORDS.panels.theirFeeWentBack(gbp((e.fee ?? 60) * l.length))}</p></div></div>`,
      foot: btn('close2', WORDS.panels.comeHereYou),
      on: {
        close2(v, b, h) {
          h.close();
          M.save();
        }
      }
    }).wait;
  };
  /* what you found out about them goes with them */
  P.goodbye = async a => {
    const g = G(),
      run = M.run,
      r = a.r && S.rabbit(g, a.r[0]);
    if (!r) {
      M.off('fam' + a.id);
      return;
    }
    const l = a.r.map(id => S.rabbit(g, id)).filter(Boolean),
      look = M.famLook(a.fam),
      k = await UI.talk(
        look,
        [
          D.FAMILIES[a.fam][4],
          WORDS.panels.weHaveBroughtA(a.pair ? 'far too many toys' : a.f + WORDS.panels.isWaitingAtHome)
        ],
        [[WORDS.panels.sayGoodbyeToWho(M.who(l))]]
      );
    if (k < 0) return;
    A.play('trophy');
    /* their own goodbye, if their story got to the end. If not, one that goes with what they are like */
    const own = l.filter(x => x.plot && x.plot.end),
      bye = (own.length ? own : [r]).map(x => x.name + ' ' + S.plotBye(g, x)),
      days = g.day - r.day,
      /* and the last of their story, if there wasn't time for it */
      last = S.lastWord(g, l),
      it = x => (l.length > 1 ? x.name : cap(x.sex === 'boy' ? 'he' : 'she')),
      tell = ['joy', 'love', 'fear']
        .flatMap(k =>
          l.map(
            x =>
              x.know[k] &&
              `${it(x)} ${k === 'fear' ? 'dreads ' + D.FEARS[x.fear] : 'loves ' + (k === 'love' ? D.LOVES[x.love] : S.joyIs(x))}`
          )
        )
        .filter(Boolean)
        .slice(0, 3);
    const h = UI.open({
      title: WORDS.panels.goodbyeWho(M.who(l)),
      icon: 'heart4',
      w: 46,
      close: false,
      html: `<div class="row" style="align-items:flex-start"><div class="mid gap"><div class="polaroid">${l.map(x => bunny(x, 'front', l.length > 1 ? 1.1 : 1.6)).join('')}<br>${M.who(l)}</div><p><span class="stamp">Home</span></p></div><div class="grow gap">${bye.map(t => `<p class="big">${t}.</p>`).join('')}${last.map(t => `<blockquote class="new">${t}</blockquote>`).join('')}<div class="line2">${pic('carrier', 0.45)}<span class="grow">${WORDS.panels.cameToYouFrom(low(r.from))}</span></div><div class="line2">${pic('sun')}<span class="grow">${WORDS.panels.withYouForA(days < 2 ? WORDS.panels.aDay : days + ' days')}</span>${hearts(r.hearts)}</div>${tell.length ? `<div class="line2">${pic('talk')}<span class="grow">${WORDS.panels.youToldThemA(l.length > 1 ? tell.join('. ') : low(tell.join('. ')))}</span></div>` : ''}<p class="soft-t">${WORDS.panels.adoptionGoodHomesFound(l.length > 1 ? 'fees' : 'fee', gbp((a.fee ?? 60) * l.length), g.homes + 1, look.n)}</p></div></div>`,
      foot: btn('close2', WORDS.panels.waveThemOff),
      on: {
        close2(v, b, q) {
          q.close();
        }
      }
    });
    setTimeout(() => A.play('stamp'), 260);
    await h.wait;
    if (run !== M.run) return;
    /* only now do they go. If the game's closed before this, they're still here and so's the family */
    S.goodbye(g, a);
    W.sync();
    W.min = Math.max(W.min, g.min - 40);
    /* the first one, and anybody with a story of their own: you walk them to the gate (held.js) */
    if (
      LL.Held.due(
        'bye',
        l.some(x => x.star || (x.plot && x.plot.end))
      )
    ) {
      M.save();
      await LL.Held.bye('fam' + a.id, l);
      if (run !== M.run) return;
    } else {
      W.confetti(404, 200, 50);
      const n = W.npc('fam' + a.id);
      if (n) n.carry = W.spr('carr0', () => LL.T.carrier(0));
      M.off('fam' + a.id);
    }
    P.pop('bye', { two: l.length > 1 });
    M.save();
  };

  /* ---------- Saturday: a stall in the morning, or a show in the evening ---------- */
  P.event = async () => {
    const g = G(),
      run = M.run,
      left = S.left(g),
      k0 = g.plan.k,
      night = k0 === 'night';
    if (left) {
      const v = await UI.ask(
        WORDS.panels.setOffNow,
        WORDS.panels.notDoneYetLeft(
          left,
          left > 1 ? WORDS.panels.jobsAre : WORDS.panels.jobIs,
          night ? WORDS.panels.youWillNotBe : WORDS.panels.youWillBeBack
        ),
        [[WORDS.panels.goAnyway, '', 'red'], [WORDS.panels.finishTheRoundFirst]]
      );
      if (v !== 0) return;
    }
    M.cut = 1;
    await M.fade(1);
    const p = S.goEvent(g),
      cs = S.customers(g, p.k),
      cake = p.k === 'cake';
    let i = 0,
      q = 0,
      take = 0;
    M.mood = night ? 'title' : 'busy';
    LL.Away.open(p.k, cs);
    LL.stallMade(W.scene, S.madeTake(g, p.k));
    M.fade(0).then(() => {
      M.cut = 0;
    });
    const h = UI.open({
      title: D.EVENTS[p.k].n,
      icon: 'tin',
      veil: 'clear low',
      w: 46,
      close: false,
      on: {
        pick(v, b) {
          if (h.did) return;
          h.did = 1;
          const c = cs[i];
          let say, ok, got;
          if (cake || night) {
            ok = c.a[+v].ok;
            q += ok ? 1 : 0;
            got = ok ? 3 : 0;
            say = night
              ? (ok ? '' : WORDS.panels.notQuite2) + c.w
              : ok
                ? [WORDS.panels.perfectHowDidYou, WORDS.panels.thatIsTheOne, WORDS.panels.goOnThenTwo][i % 3]
                : WORDS.panels.notThatLoveNever;
          } else {
            const r = S.haggle(c, v);
            q += r.q;
            ok = r.q > 0.9;
            got = r.got;
            say = r.say;
          }
          take += got;
          LL.Away.served(got > 0);
          A.play(got ? (night ? 'good' : 'coin') : 'no');
          h.pan.querySelector('.say').innerHTML = `<span class="${ok ? 'good-t' : got ? '' : 'bad-t'}">${say}</span>`;
          h.pan.querySelectorAll('[data-a="pick"]').forEach((x, n) => {
            x.disabled = true;
            if (cake || night ? c.a[n].ok : x.dataset.v === c.kind) {
              x.disabled = false;
              x.className = 'green';
              x.style.pointerEvents = 'none';
            }
          });
          h.pan.querySelector('footer').innerHTML =
            `<span class="grow soft-t">${WORDS.panels.ofILength(i + 1, cs.length)}</span>` +
            btn(
              'next',
              i < cs.length - 1 ? (night ? WORDS.panels.carryOn : WORDS.panels.nextPlease) : WORDS.panels.packUp
            );
        },
        next() {
          LL.Away.next();
          if (++i < cs.length) return show();
          done();
        }
      }
    });
    const show = () => {
      h.did = 0;
      const c = cs[i];
      h.best = cake || night ? c.a.findIndex(a => a.ok) : ['hold', 'half', 'sell'].indexOf(c.kind);
      h.set({
        html: `<div class="row" style="align-items:flex-start"><div class="fr">${face(night ? (/Keith/.test(c.say) ? 'keith' : 'brenda') : M.famLook(c.face))}</div><div class="grow gap"><p class="big">${night ? c.say : `"${c.say}"`}</p>${night ? `<p class="soft-t">${WORDS.panels.whatDoYouDo}</p>` : cake ? `<p class="soft-t">${WORDS.panels.whichCakeDoThey}</p>` : `<p>${cap(c.item)}${WORDS.panels.theLabelSaysThey(gbp(c.price), gbp(c.offer))}</p>`}<p class="say">&nbsp;</p></div><div class="fix">${pic('stall', 1)}</div></div><div class="grid3" style="margin-top:.4em">${
          cake || night
            ? c.a.map((x, n) => btn('pick', cap(x.t), '', 'soft', `data-v="${n}" data-q="none"`)).join('')
            : [
                ['hold', WORDS.panels.stickTo + gbp(c.price)],
                ['half', WORDS.panels.meetAt + gbp((c.price + c.offer) / 2)],
                ['sell', WORDS.panels.takeThe + gbp(c.offer)]
              ]
                .map(x => btn('pick', x[1], '', 'soft', `data-v="${x[0]}" data-q="none"`))
                .join('')
        }</div>`,
        foot: `<span class="grow soft-t">${WORDS.panels.ofILength(i + 1, cs.length)}</span>`
      });
    };
    const sold = o => {
        const l = [
          ...o.sold.l
            .filter(x => x.n)
            .map(x => [
              x.k,
              WORDS.panels.atNManyMoney(x.n, many(x.k, x.n), LL.money(x.p)),
              x.left
                ? ['cup', 'slice', 'whole'].includes(x.k)
                  ? x.left + WORDS.panels.leftOver
                  : x.k === 'night'
                    ? ''
                    : x.left + ' came home'
                : x.out
                  ? WORDS.panels.allGoneEarly
                  : WORDS.panels.nearlyAllGone,
              x.left
            ]),
          ...o.list.map((x, i) => [
            x.k,
            WORDS.panels.madeByYouT(D.MADE[x.k].t),
            x.got
              ? `${LL.money(x.got)}. ${x.q ? D.MADEHEARD[x.k](x.m || {}) : D.BADHEARD[(g.day + i) % 4]}`
              : x.eaten
                ? WORDS.panels.nobodyBoughtItSo
                : WORDS.panels.cameHomeWithYou,
            !x.got
          ])
        ];
        return l.length
          ? `<div class="sold">${l.map(([k, t, s, b]) => `<div class="card line2">${pic('good_' + k, 0.8)}<span class="grow">${t}<br><small class="${b ? 'bad-t' : 'good-t'}">${s}</small></span></div>`).join('')}</div>`
          : '';
      },
      many = (k, n) =>
        ({
          cup: ['cupcake', 'cupcakes'],
          slice: ['slice', 'slices'],
          whole: ['whole cake', 'whole cakes'],
          bits: ['thing', 'things'],
          night: ['ticket', 'tickets']
        })[k][n > 1 ? 1 : 0],
      said = o =>
        o.talk < 0
          ? `<p class="bad-t">${WORDS.panels.peopleLookedAtThe}</p>`
          : o.lucky < 0.9
            ? `<p class="bad-t">${WORDS.panels.aBitDearToday}</p>`
            : o.lucky > 1.1
              ? `<p class="good-t">${WORDS.panels.gotAwayWithIt}</p>`
              : o.talk > 0
                ? `<p>${WORDS.panels.itWentFastAt}</p>`
                : '';
    const done = () => {
      const o = S.eventDone(g, q / cs.length);
      M.mood = null;
      A.play('trophy');
      h.set({
        title: night ? WORDS.panels.lightsOut : WORDS.panels.allPackedUp,
        html: `<div class="gap"><p class="big">${WORDS.panels.peopleCameYouTook(o.n, gbp(o.money))}</p>${sold(o)}${said(o)}<p>${night ? (o.q > 0.8 ? WORDS.panels.theyWillBeTalking : o.q > 0.5 ? WORDS.panels.itWentWellThe : WORDS.panels.itHadItsMoments) : o.q > 0.8 ? WORDS.panels.youReadPeopleBeautifully : o.q > 0.5 ? WORDS.panels.youGotTheHang : WORDS.panels.peopleLikedYouThey}${o.late < 1 ? (night ? WORDS.panels.youWereLateSo : WORDS.panels.youWereLateSoYou) : ''}</p>${o.fans ? `<p>${WORDS.talk.fansHere(o.fans)}</p>` : ''}<p class="soft-t">${night ? WORDS.panels.itIsVeryLate : k0 === 'cake' ? WORDS.panels.notOneCrumbWent : WORDS.panels.nobodyBoughtTheGoose}</p></div>`,
        foot: btn('home', WORDS.panels.goHome),
        on: {
          async home() {
            h.close();
            if (run !== M.run) return;
            if (night) {
              W.min = g.min;
              return M.lockUp('out');
            }
            M.cut = 1;
            await M.fade(1);
            LL.Away.shut();
            M.cut = 0;
            W.min = g.min;
            W.go('yard', 60, 230);
            W.player.dir = 'r';
            await M.fade(0);
            if (g.owe && once('owe1')) UI.toast(WORDS.panels.giftsCameTooWrite, { pic: 'note' });
            P.pop('home');
            M.save();
          }
        }
      });
    };
    show();
  };

  /* ---------- the vet's visit ---------- */
  P.visit = async () => {
    const g = G();
    const k = await UI.talk(
      'vet',
      [WORDS.panels.helloIWillJust, WORDS.panels.pretendIAmNot],
      [[WORDS.panels.showHerRound]]
    );
    if (k < 0) return;
    const list = S.inspect(g),
      qs = S.quiz(g);
    let right = 0,
      i = 0;
    const h = UI.open({
      title: WORDS.panels.theVetsVisit,
      icon: 'talk',
      w: 44,
      close: false,
      html: `<div class="grid2">${list.map((x, n) => `<div class="card line2 chk" data-n="${n}"><span class="ico" style="width:1.4em"></span><span class="grow">${x.t}</span></div>`).join('')}</div>`,
      foot: `<span class="soft-t">${WORDS.panels.sheIsWritingSomething}</span>`,
      on: {}
    });
    for (let n = 0; n < list.length; n++) {
      await UI.wait(520);
      const c = h.pan.querySelector(`[data-n="${n}"]`);
      if (!c) return;
      c.classList.add(list[n].ok ? 'good' : 'bad');
      c.querySelector('.ico').innerHTML = pic(list[n].ok ? 'tick' : 'cross');
      UI.paint(c);
      A.play(list[n].ok ? 'yes' : 'no');
    }
    await UI.wait(500);
    const ask = () => {
      h.did = 0;
      const q = qs[i];
      h.best = q.a.findIndex(a => a.ok);
      h.set({
        title: WORDS.panels.threeQuickQuestions,
        html: `<div class="row" style="align-items:flex-start"><div style="background:var(--sky);border:var(--p) solid #111">${face('vet')}</div><p class="grow big">${q.d}</p></div><div class="grid3" style="margin-top:.6em">${q.a.map((a, n) => btn('pick', a.t, '', 'soft', `data-v="${n}" data-q="none"`)).join('')}</div>`,
        foot: `<span class="grow soft-t">${WORDS.panels.of3I(i + 1)}</span>`,
        on: {
          pick(v) {
            if (h.did) return;
            h.did = 1;
            const ok = q.a[+v].ok;
            right += ok;
            A.play(ok ? 'good' : 'no');
            h.pan.querySelectorAll('[data-a="pick"]').forEach((x, n) => {
              x.disabled = true;
              if (q.a[n].ok) {
                x.disabled = false;
                x.className = 'green';
                x.style.pointerEvents = 'none';
              }
            });
            h.pan.querySelector('footer').innerHTML = btn('next', i < 2 ? 'Next' : 'Well?');
          },
          next() {
            if (++i < 3) return ask();
            fin();
          }
        }
      });
    };
    const fin = () => {
      const o = S.visitDone(g, list, right),
        bad = list.filter(x => !x.ok);
      A.play(o.ok ? 'trophy' : 'sad');
      h.set({
        title: o.ok ? WORDS.panels.youPassed : WORDS.panels.notQuiteYet,
        icon: o.ok ? 'star' : 'cross',
        html: `<div class="row" style="align-items:flex-start"><div style="background:var(--sky);border:var(--p) solid #111">${face('vet')}</div><div class="grow gap"><p class="big">${o.ok ? WORDS.panels.thisIsAProper : WORDS.panels.youAreClosePut}</p><p>${WORDS.panels.outOfYouNeeded(o.n, o.of, o.of - 1, o.ok ? '' : WORDS.panels.youCanAskHer(when(g.visitOff)))}</p>${o.ok ? `<p class="soft-t">${WORDS.panels.sheSaysItTo}</p>` : bad.map(x => `<p class="bad-t">${x.t}</p>`).join('') + (right < 3 ? `<p class="bad-t">${WORDS.panels.herQuestionsOf3(right)}</p>` : '')}</div></div>`,
        foot: btn('ok', o.ok ? WORDS.panels.thankYou : WORDS.panels.thankYouIWill),
        on: {
          ok() {
            h.close();
            M.off('vet');
            M.save();
            if (o.ok) P.passed();
          }
        }
      });
    };
    ask();
  };

  /* ---------- the end of the day: what went right, what is nearly there, and what comes next ---------- */
  const asleep = () => (W.scene && W.scene.id === 'sleep' ? 'clear' : 'solid');
  P.night = async s => {
    const g = G(),
      run = M.run,
      d = s.day;
    const lines = s.L.map(
        x =>
          `<div class="line2 tight">${pic('cross')}<span class="grow">${x.who}: ${new Set(x.m).size > 3 ? 'nearly everything' : UI.list([...new Set(x.m)].map(low))}</span></div>`
      ),
      why = {};
    for (const [a, t] of s.why) why[t] = [a, (why[t] ? why[t][1] : 0) + 1];
    const ws = Object.keys(why)
        .filter(t => t !== WORDS.life.youDidWhatYou && !(lines.length && t === WORDS.sim.rabbitsWaitedTooLong))
        .slice(0, lines.length > 2 ? 3 : 4),
      dt = s.trust[1] - s.trust[0],
      dm = Math.round(s.cash[1] - s.cash[0]),
      near = (s.close || []).slice(0, s.over ? 0 : 3),
      aim = s.aim && !near.some(x => x.t === S.aimText(s.aim)) ? s.aim : null;
    const next = s.next.slice(0, (near.length > 2 ? 3 : 4) - (s.tease ? 1 : 0)),
      says = `<div class="card row says" style="align-items:flex-start">${bunny({ id: 'ivy' }, 'front', 0.9)}<div class="grow"><p>"${s.review.t}"</p><p>${[1, 2, 3, 4, 5].map(i => pic(i <= s.review.th ? 'ivyOn' : 'ivyOff')).join(' ')} <span class="soft-t">${WORDS.panels.ivysReview}</span></p></div></div>`;
    const h = UI.open({
      title: `${S.dayName(d)}, ${D.SEASONS[S.season(d)]} ${S.sd(d)}`,
      icon: 'moon',
      cls: 'night',
      guard: 900,
      veil: 'clear',
      w: 52,
      close: false,
      head: `<span class="plaque">${hearts(s.trust[1])}${Math.abs(dt) > 0.02 ? `<span class="${dt < 0 ? 'bad-t' : 'good-t'}">${dt < 0 ? 'down' : 'up'}</span>` : ''}</span><span class="plaque">${pic('coin')}<b>${gbp(Math.round(s.cash[1]))}</b>${dm ? `<span class="${dm < 0 ? 'bad-t' : 'good-t'}">${gbp(dm, 1)}</span>` : ''}</span>`,
      html: `<div class="cols"><div class="gap">${s.at ? `<p class="soft-t">${P.lockedAt(s)}${s.did ? ' ' + s.did : ''}</p>` : ''}${P.weekLine(d)}<p class="big">${s.perfect ? (ws.some(t => why[t][0] < 0) ? WORDS.panels.aMixedDay : WORDS.panels.aGoodDay) : lines.length ? WORDS.panels.missedToday : WORDS.panels.notQuiteEverything}</p>${lines.length ? `<div>${lines.slice(0, 3).join('')}${lines.length > 3 ? `<p class="soft-t">${WORDS.panels.andMoreLength(lines.length - 3)}</p>` : ''}</div>` : ''}${s.bad && !why[WORDS.panels.nobodyAnsweredThePhone] && !why[WORDS.panels.somebodyWaitedAtThe] ? tickRow(0, s.bad > 1 ? s.bad + WORDS.panels.callsNotAnswered : WORDS.panels.aCallNotAnswered) : ''}${ws.length ? `<div>${ws.map(t => `<div class="line2 tight">${pic(why[t][0] > 0 ? 'tick' : 'cross')}<span class="grow ${why[t][0] > 0 ? 'good-t' : ''}">${t}${why[t][1] > 1 ? ' (' + why[t][1] + ')' : ''}</span></div>`).join('')}</div>` : s.perfect ? `<p class="soft-t">${WORDS.panels.everybodyFedWateredAnd}</p>` : ''}</div><div class="gap">${near.length ? `<p class="big">${WORDS.panels.soClose}</p>${near.map(x => `<div><div class="line2 tight">${pic(x.pic)}<span class="grow">${x.t}</span>${x.n > 1 && x.a !== undefined ? `<b class="soft-t">${x.pic === 'coin' ? '' : Math.floor(x.a) + '/' + x.n}</b>` : ''}</div>${x.n ? UI.prog(x.a, x.n, 'gold') : ''}</div>`).join('')}` : ''}${aim ? `<div class="line2 tight">${pic(aim.done ? 'tick' : 'star')}<span class="grow">${WORDS.panels.thisWeekAim(S.aimText(aim))}</span><b class="soft-t">${Math.floor(aim.have)}/${aim.x}</b></div>` : ''}<p class="soft-t">Tomorrow</p><div>${s.tease ? `<div class="line2 tight">${pic('star')}<span class="grow">${s.tease}</span></div>` : ''}${next.map(x => `<div class="line2 tight">${pic('paw', 0.8)}<span class="grow">${x[0]}${x[1] ? `. <span class="soft-t">${x[1]}</span>` : ''}</span></div>`).join('')}</div>${s.warn ? `<p class="bad-t">${s.warn}</p>` : ''}${says}</div></div>`,
      foot:
        btn('stop', WORDS.panels.stopForNow, '', 'soft') +
        btn('go', s.over ? WORDS.panels.whatHappensNow : WORDS.panels.startTomorrow),
      on: {
        go() {
          h.close(1);
        },
        stop() {
          h.close(2);
        }
      }
    });
    /* what Ivy thought goes under whichever side's shorter, so there's as little to scroll as there can be */
    const ends = [...h.pan.querySelectorAll('.cols > .gap')].map(c =>
      Math.max(0, ...[...c.children].filter(x => !x.matches('.says')).map(x => x.getBoundingClientRect().bottom))
    );
    if (ends[0] < ends[1]) h.pan.querySelector('.cols > .gap').append(h.pan.querySelector('.says'));
    if (s.perfect && !s.win) A.play('good');
    let v = await h.wait;
    if (run !== M.run) return;
    if (s.over) {
      if (LL.Lift && (await LL.Lift.comes())) return;
      if (run !== M.run) return;
      /* she comes in the morning, and you're there for all of it */
      if (!(await LL.Closed.play(g.over))) return;
      LL.Away.shut();
      LL.Away.sleep(1);
      M.fade(0);
      return P.over(s.over);
    }
    if (s.hallam && s.hallam.k === 'takes') {
      if (!(await LL.Closed.play(s.hallam))) return;
      LL.Away.shut();
      LL.Away.sleep();
      M.fade(0);
      await P.taken(s.hallam);
    }
    /* she came while you were in, and it was all right. You still get told */
    if (s.hallam && P.hallamSays[s.hallam.k]) await P.hallamSays[s.hallam.k](s.hallam);
    if (run !== M.run) return;
    if (s.lorna && run === M.run) await P.lornaPhoto(s.lorna);
    if (run !== M.run) return;
    if (s.level) await P.levelUp(s.level);
    else await P.skillsDue();
    if (run !== M.run) return;
    if (s.letter) await P.letter(s.letter);
    if (s.saved) await P.saved(s.saved);
    if (s.rescued) await P.rescued(s.rescued);
    if (run !== M.run) return;
    if (v === 2) {
      await P.lastLook();
      if (run !== M.run) return;
      S.startDay(g);
      g.out = g.out.filter(e => e.k !== 'morning');
      W.min = g.min;
      M.dayDone = 1;
      W.scene.id = 'office';
      W.player.x = 250;
      W.player.y = 228;
      M.keep();
      M.save();
      return LL.Demo.over(g) ? LL.Demo.done() : M.title();
    }
    /* the last thing every night: a look out of the window (window.js) */
    await P.lastLook();
    if (run !== M.run) return;
    M.morning();
  };
  /* what the morning says when there's something on at the bandstand: [the words, the picture] */
  P.bandToday = () => {
    const g = G(),
      p = S.showOn(g),
      w = (g.bs && g.bs.wed) || {},
      big = S.bigDay(g);
    return p
      ? [WORDS.band.todayShow(D.SHOWS[p.k].n, S.showAt(p.k)[3], S.showAt(p.k)[4]), { pic: D.SHOWS[p.k].pic, ms: 5200 }]
      : big === 'wed'
        ? [WORDS.band.todayWed, { pic: 'rings' }]
        : big === 'meet'
          ? [WORDS.band.todayMeet, { pic: 'photo' }]
          : w.st === 'yes' && w.box === g.day
            ? [WORDS.band.todayBoxes, { pic: 'box' }]
            : null;
  };
  P.morning = async () => {
    const g = G(),
      run = M.run,
      w = S.weather(g),
      n = S.nightOf(g),
      plan = g.plan && g.plan.day === g.day ? g.plan : null;
    UI.toast(WORDS.panels.degreesDayBT(S.dayName(g.day), S.WEATHER[w.k], w.t), { pic: w.k });
    if (n && g.nightDay !== g.day) {
      g.nightDay = g.day;
      await UI.open({
        title: WORDS.panels.nightCamera,
        icon: 'nightcam',
        w: 30,
        html: `<div class="mid gap"><div>${pic(n[0], 3)}</div><p>${n[1] === '0:00' ? WORDS.panels.allNight : n[1]}: ${n[2]}</p></div>`,
        foot: btn('close', 'Interesting')
      }).wait;
    }
    if (run !== M.run) return;
    if (g.gift) await P.gift();
    if (run !== M.run) return;
    if (S.thingDue(g)) await P.yourThing();
    if (run !== M.run) return;
    if (g.perkOpts) await P.perks();
    if (run !== M.run) return;
    /* on a Sunday the week ahead comes after the post */
    if (S.wd(g.day) === 0 && S.calDue(g) && g.opening >= 9 && !S.onDesk(g)) await P.weeks();
    if (run !== M.run) return;
    if (g.aimOpts && g.opening >= 9 && !S.onDesk(g)) await P.aims();
    if (run !== M.run) return;
    await P.warnings();
    if (run !== M.run) return;
    LL.Demo.left(g);
    if (S.paperHere(g))
      UI.toast(S.onDesk(g) ? WORDS.sunday.itsSunday : WORDS.sunday.readThePaper + '.', { pic: 'post' });
    if (g.tarp && g.tarp === g.day - 1) UI.toast(WORDS.stock.tarpInATree, { pic: 'tarp' });
    if (g.day === 3) UI.toast(WORDS.panels.twoRoundsADay, { pic: 'sun' });
    else if (g.morn && g.morn.day === g.day) UI.toast(WORDS.panels.theNeuteringMorningIs, { pic: 'carrier' });
    else if (plan) UI.toast(WORDS.panels.todaySetOffFrom(D.EVENTS[plan.k].n, S.goAt(plan.k)[4]), { pic: 'tin' });
    else if (P.bandToday()) UI.toast(...P.bandToday());
    else if (w.k === 'hot') UI.toast(WORDS.panels.veryHotTodayCool, { pic: 'hot' });
    else if (g.letter)
      UI.toast(
        S.lastChance(g, g.letter.k).goal + (g.letter.k === 'money' ? '' : WORDS.panels.goodDaysGood(g.letter.good)),
        { pic: 'post', cls: 'bad' }
      );
    else if (S.canNext(g)) UI.toast(WORDS.panels.theNextChapterIs, { pic: 'house' });
    M.save();
  };
  P.letter = k => {
    const g = G(),
      l = S.lastChance(g, k);
    A.play('sad');
    return UI.open({
      title: l.t,
      help: 'wrong',
      icon: 'post',
      veil: asleep(),
      w: 38,
      close: false,
      html: `<div class="paper gap"><p class="big">${l.d}</p><p><b>${l.goal}</b></p><p class="soft-t">${k === 'money' ? (g.letter && g.letter.whip ? WORDS.panels.theVillageHadA : WORDS.panels.aStallOnSaturday) : WORDS.panels.waterHayGreensAnd}</p></div><p class="soft-t" style="margin-top:.5em">${S.way(g).safe ? WORDS.panels.youCannotLoseIn : WORDS.panels.ifItDoesNot}</p>`,
      foot: btn('ok', WORDS.panels.iCanFixThis),
      on: {
        ok(v, b, h) {
          h.close();
        }
      }
    }).wait;
  };
  P.saved = k => {
    A.play('trophy');
    return UI.open({
      title: WORDS.panels.youTurnedItRound,
      icon: 'star',
      quiet: 1,
      veil: asleep(),
      w: 34,
      html: `<div class="row">${bunny({ id: 'ivy' }, 'loaf', 1.5)}<p class="grow big">${WORDS.panels.ivyNeverDoubtedIt(k === 'money' ? WORDS.panels.youAreOutOf : WORDS.panels.everybodyHasBeenFed)}</p></div>`,
      foot: btn('close', 'Phew')
    }).wait;
  };
  P.rescued = k => {
    A.play('yes');
    return UI.open({
      title: WORDS.panels.theVillageSteppedIn,
      icon: 'people',
      quiet: 1,
      veil: asleep(),
      w: 34,
      html: `<p class="big">${k === 'money' ? WORDS.panels.theyHeldASale : WORDS.panels.theyCameRoundWith}</p><p class="soft-t">${WORDS.panels.inGentleThereIs}</p>`,
      foot: btn('close', WORDS.panels.thankThem)
    }).wait;
  };
  P.over = k => {
    /* from here on it's a closed rescue, and opening it comes straight to this page */
    G().over.seen = 1;
    M.save(1);
    if (k === 'ill') return P.closed(G().over);
    const g = G(),
      wk = M.sundays().filter(w => w.g.day < g.day);
    A.play('sad');
    const h = UI.open({
      title: WORDS.panels.theRescueHasClosed,
      icon: 'house',
      quiet: 1,
      veil: asleep(),
      w: 42,
      close: false,
      html: `<div class="cols"><div class="stage tight"></div><div class="grow gap"><p class="big">${D.LOST[k]}</p><p>${WORDS.panels.everyRabbitHasGone}</p><p class="soft-t">${WORDS.panels.youLastedDaysAnd(g.day - 1, g.homes, g.homes === 1 ? 'home' : 'homes', k === 'money' ? WORDS.panels.nextTimeOrderLess : WORDS.panels.nextTimeTwoFull)}</p></div></div>`,
      foot:
        btn('title', WORDS.panels.titleScreen, '', 'soft') +
        btn('again', WORDS.panels.startAgain, '', 'soft') +
        (wk.length
          ? btn(
              'week',
              wk.length > 1 ? WORDS.panels.goBackToASunday : WORDS.panels.goBackToSunday,
              wk.length > 1 ? '' : day(wk[0].g.day)
            )
          : ''),
      on: {
        week() {
          if (wk.length > 1) return P.sundays(wk);
          h.close();
          M.toSunday(wk[0]);
        },
        again() {
          const s = M.slot;
          h.close();
          M.newGame(s, S.meAgain(g.me), g.mode);
        },
        /* it stays in its slot, with every Sunday it's kept, and opens at this page */
        title() {
          h.close();
          M.title();
        }
      }
    });
    /* an empty run */
    stage(h.pan.querySelector('.stage'), [], 'run');
  };

  /* a rescue that can't be opened: main.js. It's left exactly as it was, and going back to a Sunday keeps a copy of it, in case an update can mend it */
  P.wontOpen = slot => {
    const wk = M.sundays(slot);
    A.play('no');
    return UI.open({
      title: WORDS.panels.wontOpen,
      icon: 'house',
      w: 40,
      html: `<div class="gap"><p>${WORDS.panels.itsStillSafe}</p><p>${WORDS.panels.tellUsAndWell}</p>${wk.length ? `<p class="soft-t">${WORDS.panels.orGoBack}</p>` : ''}</div>`,
      foot:
        btn('close', WORDS.panels.notNow, '', 'soft') +
        (wk.length
          ? btn(
              'week',
              wk.length > 1 ? WORDS.panels.goBackToASunday : WORDS.panels.goBackToSunday,
              wk.length > 1 ? '' : day(wk[0].g.day),
              'soft'
            )
          : '') +
        btn('tell', WORDS.panels.tellUs),
      on: {
        tell() {
          P.fault();
        },
        week() {
          M.slot = slot;
          M.store.set('ll.old.' + slot, M.store.get('ll.save.' + slot));
          if (wk.length > 1) return P.sundays(wk);
          UI.closeAll();
          M.toSunday(wk[0]);
        }
      }
    });
  };

  /* which Sunday? The trouble's often started well before the last one, so you can see how things stood on each of them */
  P.sundays = wk =>
    UI.open({
      title: WORDS.panels.whichSunday,
      icon: 'house',
      quiet: 1,
      veil: asleep(),
      w: 40,
      html: `<p class="soft-t">${WORDS.panels.furtherBackGivesYou}</p><div class="grid2" style="margin-top:.4em">${wk
        .map((w, i) => {
          const n = w.g.rab.length;
          return row(
            'pick',
            i,
            day(w.g.day),
            `${gbp(Math.round(w.g.cash))}, ${n} ${n === 1 ? 'rabbit' : 'rabbits'}${w.g.letter ? WORDS.panels.aLetterHadCome : w.g.debt ? WORDS.panels.owingMoney : ''}`
          );
        })
        .join('')}</div>`,
      foot: btn('close', WORDS.panels.notYet, '', 'soft'),
      on: {
        pick(v) {
          UI.closeAll();
          M.toSunday(wk[+v]);
        }
      }
    });

  /* ---------- finishing a chapter, finishing the story, and telling people ---------- */
  const tally = g =>
    [
      ['house', WORDS.panels.homesFound, g.homes],
      ['sun', WORDS.panels.daysOpen, g.day],
      ['coin', WORDS.panels.moneyRaised, gbp(Math.round(g.raised))],
      ['eye', WORDS.panels.problemsSpotted, g.stats.spotted],
      g.ch > 1 || g.won ? ['heart2', WORDS.panels.friendshipsMade, g.tally.pairs || 0] : null,
      g.ch > 1 || g.won ? ['phone', WORDS.panels.keptAtHomeWith, g.stats.kept || 0] : null,
      ['star', 'Trophies', Object.keys(g.tro).length + ' of ' + S.trophies(g).length]
    ]
      .filter(Boolean)
      .map(x => `<div class="line2 tight">${pic(x[0])}<span class="grow">${x[1]}</span><b>${x[2]}</b></div>`)
      .join('');
  P.passed = () => {
    const g = G(),
      n = g.ch,
      nx = D.CHAPTERS[n + 1],
      ok = S.canNext(g);
    if (ok) {
      A.play('trophy');
      W.confetti(W.player.x, W.player.y - 40, 60);
    }
    const h = UI.open({
      title: ok ? WORDS.panels.chapterFinishedN(n) : WORDS.panels.howYouAreDoing,
      icon: 'star',
      quiet: 1,
      w: 46,
      html: `<div class="cols"><div class="mid gap"><div>${bunny({ id: 'ivy' }, 'front', 1.9)}</div><p class="soft-t">${ok ? [WORDS.panels.iDidMostOf, WORDS.panels.iLetThemHelp, WORDS.panels.theyAllMovedIn, WORDS.panels.iHaveAlwaysBeen][n - 1] || '' : WORDS.panels.notBadForA}</p></div><div style="flex:1.5"><p class="big">${ok ? [WORDS.panels.oneShedOneVery, WORDS.panels.youAreNotOn, WORDS.panels.allOfThemSafe, WORDS.panels.peopleKnowWhatA][n - 1] || '' : ''}</p>${tally(g)}</div></div>`,
      foot:
        btn('share', WORDS.panels.shareHowYouDid, '', 'soft') +
        '<span class="grow"></span>' +
        (ok
          ? btn('close', WORDS.panels.notYet, WORDS.panels.stayInThisChapter, 'soft') +
            btn('next', WORDS.panels.startChapter + (n + 1), nx.n, 'red')
          : btn('close', WORDS.panels.carryOn)),
      on: {
        share() {
          P.share();
        },
        next() {
          h.close();
          P.next();
        },
        close() {
          h.close();
          if (ok && once('next' + n)) UI.toast(WORDS.panels.startTheNextChapter, { pic: 'house' });
        }
      }
    });
    return h.wait;
  };
  P.win = () => {
    const g = G();
    A.play('trophy');
    return UI.open({
      title: WORDS.panels.nobodyNeededToRing,
      icon: 'phone',
      quiet: 1,
      veil: 'clear',
      w: 50,
      close: false,
      html: `<div class="cols"><div class="mid gap"><div>${bunny({ id: 'ivy' }, 'loaf', 2)}</div><p class="soft-t">${WORDS.panels.iDidMostOf}</p></div><div style="flex:1.6"><p class="big">${WORDS.panels.youStartedWithOne}</p>${tally(g)}<p class="soft-t" style="margin-top:.3em">${WORDS.panels.theRescueStaysOpen}</p></div></div>`,
      foot:
        btn('share', WORDS.panels.shareHowYouDid, '', 'soft') +
        '<span class="grow"></span>' +
        btn('ok', WORDS.panels.carryOnForAlways),
      on: {
        share() {
          P.share();
        },
        ok(v, b, h) {
          h.close();
        }
      }
    }).wait;
  };
  LL.shareCard = g => {
    const p = new LL.Px(400, 225),
      se = D.SEASONS[S.season(g.day)],
      CR = '#fff6df';
    LL.grass(p, se);
    p.rect(0, 0, 400, 26, LL.SEASON[se].g[0], 0.5);
    for (let i = 0; i < 9; i++) {
      const t = LL.tree(se, 2 + (i % 6), 20 + (i % 5));
      p.blit(t, -10 + i * 48 - 6, 62 - t.h + (i % 3) * 3);
    }
    for (let x = 0; x < 400; x += 80) p.blit(LL.wall(80, se, x), x - 1, 52);
    const s = LL.shed(se, g.style);
    p.oval(78, 164, 58, 8, '#101c2c', 0.3);
    p.blit(s, 20, 52);
    if (g.style.extra) LL.deco(p, g.style.extra, 79, 166);
    const iv = LL.rabbit('ivy', 'front', 1.9, { eyes: 'half' });
    p.oval(150, 210, 38, 7, '#101c2c', 0.3);
    p.blit(iv, 150 - (iv.w >> 1), 212 - iv.h);
    p.rect(196, 14, 194, 197, '#111111');
    p.rect(198, 16, 190, 193, CR);
    p.rect(198, 16, 190, 1, '#ffffff');
    p.rect(198, 206, 190, 3, '#ead9b0');
    LL.drawLogo ? LL.logo(p, 293, 22) : 0;
    const mid = (t, y, c = '#111111') => LL.text(p, t, Math.round(293 - LL.width(t) / 2), y, c);
    mid(
      g.won
        ? WORDS.panels.nobodyNeededToRing2
        : g.passed
          ? 'Chapter ' + Math.min(4, g.passed) + ' finished'
          : WORDS.panels.myRabbitRescue,
      62,
      '#a93325'
    );
    [
      [g.homes, g.homes === 1 ? 'rabbit home found' : 'good homes found'],
      [g.day, g.day === 1 ? 'day open' : WORDS.panels.daysOpen2],
      [gbp(Math.round(g.raised)), WORDS.panels.raisedInTheGame],
      [g.stats.spotted, 'problems spotted'],
      [Object.keys(g.tro).length + ' of ' + S.trophies(g).length, 'trophies'],
      [g.ivy.lv + ' of 5', 'how much Ivy likes me']
    ].forEach(([a, b], i) => {
      LL.text(p, String(a), 252 - LL.width(String(a)), 80 + i * 15, '#a93325');
      LL.text(p, b, 260, 80 + i * 15, '#111111');
    });
    mid(WORDS.panels.theLuckyLopA, 176);
    mid('rabbit rescue. theluckylop.co.uk', 188, '#a93325');
    const c = document.createElement('canvas');
    c.width = 1200;
    c.height = 675;
    const x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    x.drawImage(p.canvas(), 0, 0, 1200, 675);
    return c;
  };
  P.share = () => {
    const g = G();
    P.shareIt(LL.shareCard(g), WORDS.panels.inTheLuckyLop(S.days(g.day), g.homes, g.homes === 1 ? 'home' : 'homes'), {
      title: WORDS.panels.shareHowYouDid,
      alt: 'Your results'
    });
  };
  /* anything you can send to somebody. c: the picture. words: what goes with it */
  P.shareIt = (c, words, { title, alt }) => {
    const h = UI.open({
      title,
      icon: 'photo',
      w: 40,
      html: `<div class="cols"><div style="flex:1.5"><img alt="${alt}" style="width:min(100%,calc(var(--H)*1.02));border:calc(2*var(--p)) solid #111;image-rendering:auto;display:block"></div><div class="gap"><p>${WORDS.panels.thisPictureIsAll}</p><p class="soft-t">${WORDS.panels.everyShareHelpsA}</p><p class="soft-t msg"></p></div></div>`,
      foot:
        btn('copy', WORDS.panels.copyTheWords, '', 'soft') +
        btn('save', WORDS.panels.saveThePicture, '', 'soft') +
        btn('send', 'Share'),
      on: {
        async send() {
          const r = await LL.Out.share(c, words);
          h.pan.querySelector('.msg').textContent = r;
        },
        async save() {
          h.pan.querySelector('.msg').textContent = await LL.Out.save(c);
        },
        async copy() {
          const ok = await LL.Out.copy(words);
          h.pan.querySelector('.msg').textContent = ok ? 'Copied.' : WORDS.panels.copyingIsNotAllowed;
        }
      }
    });
    h.pan.querySelector('img').src = c.toDataURL('image/png');
    return h.wait;
  };

  /* ---------- title, new game, menu, settings ---------- */
  P.title = () => {
    const t = document.getElementById('title'),
      sl = M.slots(),
      last = sl
        .map((s, i) => [s, i])
        .filter(x => x[0])
        .sort((a, b) => b[0].at - a[0].at)[0];
    /* somebody who's never played hasn't heard what it's called yet, and this isn't where they find out: title.js */
    const known = LL.Name.known(),
      free = LL.Demo.badge(),
      b = (k, text, cls = '', v) =>
        `<button class="${cls}" data-t="${k}"${v === undefined ? '' : ` data-v="${v}"`}>${text}</button>`,
      main = last
        ? b('go', WORDS.panels.carryOn, 'main red', last[1])
        : b('new', WORDS.panels.startARescue, 'main red'),
      set = b('set', 'Settings', 'soft') + b('about', 'About', 'soft'),
      ver = WORDS.panels.versionAB(D.VERSION, !LL.Out.play() || LL.Out.done() ? '' : ' (test version)');
    t.classList.add('on');
    t.classList.toggle('first', !known);
    t.innerHTML =
      (known
        ? `<div class="side"><div class="mid"><div class="logo"></div></div><div class="btns">${main}${last ? b('new', WORDS.panels.newRescue) + b('slots', WORDS.panels.myRescues, 'soft') : b('bring', WORDS.panels.bringInARescue, 'soft wide')}${set}</div></div><div class="foot">${WORDS.panels.aGameForA}<br>theluckylop.co.uk<br>${ver}</div>`
        : `<div class="way"><div>${last ? b('slots', WORDS.panels.myRescues, 'soft') : b('bring', WORDS.panels.bringInARescue, 'soft')}</div>${main}<div>${set}</div></div><div class="foot">${ver}</div>`) +
      (free
        ? `<div class="dev"><b>${free[0]}</b>${known || LL.Out.app() ? free[1] : ''}</div>`
        : LL.Out.done()
          ? ''
          : `<div class="dev"><b>${WORDS.panels.stillInDevelopment}</b>${known ? WORDS.panels.someThingsMayGo : ''}</div>`) +
      (LL.Count.note()
        ? `<div class="tell"><b>${WORDS.count.title}</b><p>${WORDS.count.what}</p><button data-t="fine">${WORDS.count.fine}</button><button class="soft" data-t="nocount">${WORDS.count.no}</button></div>`
        : '');
    LL.Out.newer().then(v => {
      const e = t.querySelector('.dev');
      if (v && e && UI.onTitle) {
        e.innerHTML = `<b>${WORDS.panels.thereIsANewer}</b>${WORDS.panels.getFromTheluckylopCo(v)}`;
        e.classList.add('new');
        e.onclick = () => LL.Out.link('https://theluckylop.co.uk/game');
      }
    });
    if (known) {
      const lc0 = UI.canvas('biglogo', () => {
        const q = new LL.Px(LL.LOGO[0].length + 2, LL.LOGO.length + 2);
        LL.drawLogo(q, q.w / 2, 1);
        return q;
      });
      t.querySelector('.logo').append(UI.copy(lc0, 1));
      const lc = t.querySelector('.logo canvas');
      lc.style.setProperty('--lw', lc.width);
      lc.style.setProperty('--lh', lc.height);
    }
    UI.paint(t);
    t.onclick = e => {
      const b = e.target.closest('[data-t]');
      if (!b || UI.stack.length) return;
      A.start();
      M.full();
      A.play('tap');
      const k = b.dataset.t;
      if (k === 'fine' || k === 'nocount') {
        LL.Count.set(k === 'fine');
        t.querySelector('.tell').remove();
        if (k === 'nocount') UI.toast(WORDS.count.off);
        return;
      }
      if (k === 'go') LL.Demo.hello(1).then(() => M.begin(+b.dataset.v, sl[+b.dataset.v]));
      else if (k === 'new') P.newGame();
      else if (k === 'slots') P.slots();
      else if (k === 'bring') P.code(1);
      else if (k === 'set') P.settings();
      else P.about();
    };
  };
  P.slots = pickFor => {
    const sl = M.slots(),
      sure = () =>
        UI.ask(WORDS.panels.deleteThisRescue, WORDS.panels.itCannotBeBrought, [
          [WORDS.panels.deleteIt, '', 'red'],
          [WORDS.panels.keepIt]
        ]);
    const h = UI.open({
      title: pickFor ? WORDS.panels.whichOneCanGo : WORDS.panels.myRescues,
      icon: 'house',
      w: 40,
      html: `<div class="list">${sl.map((s, i) => (s ? `<div class="card line2">${LL.passport(s.g.me) ? pic(LL.passport(s.g.me), 0.75) : pic('house')}<span class="grow">${s.g.me && s.g.me.name ? `<b>${UI.esc(s.g.me.name)}</b><br>` : ''}${S.dayName(s.g.day)}, ${D.SEASONS[S.season(s.g.day)]} ${S.sd(s.g.day)}<br><span class="soft-t">${WORDS.panels.chapterFoundChHomes(s.g.ch, s.g.homes, s.g.homes === 1 ? 'home' : 'homes', LL.Booth.WAYS[s.g.mode] ? LL.Booth.WAYS[s.g.mode][0] : WORDS.panels.realRescue)}</span></span>${pickFor ? btn('use', WORDS.panels.replaceThis, '', 'red', `data-v="${i}"`) : btn('del', 'Delete', '', 'soft', `data-v="${i}"`) + btn('go', 'Play', '', '', `data-v="${i}"`)}</div>` : `<div class="card line2 dim">${pic('house')}<span class="grow">Empty</span></div>`)).join('')}</div>${pickFor ? '' : `<p style="margin-top:.5em">${btn('code', WORDS.panels.bringInARescue, WORDS.panels.fromAnotherDevice, 'soft')}</p>`}`,
      on: {
        go(v) {
          h.close();
          M.begin(+v, sl[+v]);
        },
        async use(v) {
          if ((await sure()) !== 0) return;
          h.close();
          pickFor(+v);
        },
        async del(v) {
          if ((await sure()) === 0) {
            M.drop(+v);
            h.close();
            P.title();
            P.slots();
          }
        },
        code() {
          h.close();
          P.code(1);
        }
      }
    });
  };
  P.newGame = async () => {
    await LL.Demo.hello();
    LL.Booth.start();
  };
  P.menu = () => {
    const g = G();
    const h = UI.open({
      title: WORDS.panels.havingASitDown,
      icon: 'mug',
      w: 48,
      html: `<div class="grid3">${M.only ? '' : btn('ivy', WORDS.panels.stuckAskIvy, '', '')}${btn('brief', WORDS.panels.whatsBeenSaid, '', 'soft')}${btn('book', 'Handbook', '', 'soft')}${btn('trophies', 'Trophies', '', 'soft')}${btn('share', WORDS.panels.shareHowYouDid, '', 'soft')}${btn('settings', 'Settings', '', 'soft')}${M.only ? '' : btn('save', WORDS.panels.saveTheGame, '', 'soft')}${btn('code', WORDS.panels.moveToAnotherDevice, '', 'soft')}${btn('about', WORDS.panels.aboutTheRescue, '', 'soft')}${btn('fault', WORDS.panels.somethingWrong, '', 'soft')}</div><p class="soft-t mid" style="margin-top:.5em">${WORDS.panels.theClockIsStopped}</p>`,
      foot:
        (M.frozen && g.opening < 8 ? btn('skip', WORDS.panels.skipTheOpening, '', 'soft') : '') +
        btn('quit', WORDS.panels.stopForNow, '', 'soft') +
        btn('close', WORDS.panels.carryOn),
      on: {
        ivy() {
          h.close();
          P.hint();
        },
        brief() {
          P.brief();
        },
        save: P.saveNow,
        book() {
          P.book();
        },
        trophies() {
          P.trophies();
        },
        share() {
          P.share();
        },
        settings() {
          P.settings();
        },
        code() {
          P.code();
        },
        fault() {
          P.fault();
        },
        about() {
          P.about();
        },
        skip() {
          h.close();
          M.skip();
        },
        quit() {
          h.close();
          M.quit();
        }
      }
    });
  };
  P.hint = () => {
    const t = (UI.jobs() || [])[0];
    if (!t) return UI.talk('ivy', WORDS.panels.youAreDoingIt);
    const s =
      {
        phone: WORDS.panels.thatThingInThe,
        visitor: WORDS.panels.thereIsAPerson,
        gate: WORDS.panels.youHaveSomewhereTo,
        X: WORDS.panels.somebodyIsSleepingIn,
        heap: WORDS.panels.thereIsAHeap,
        bench: WORDS.panels.nothingNeedsYouSit,
        pen: WORDS.panels.somebodyIsWaitingFor,
        computer: WORDS.panels.goAndPressThings,
        board: WORDS.panels.lookAtTheBoard,
        ivy: WORDS.panels.youMaySitWith,
        door: WORDS.panels.goToBedThe,
        round: WORDS.panels.followTheYellowArrow
      }[t.w] || WORDS.panels.oneOfTheOthers;
    return UI.talk('ivy', [s, t.t + '.'.replace(/^\./, /[.!?]$/.test(t.t) ? '' : '.')]);
  };
  /* which way of playing this rescue is on. It's chosen at the start, and stays */
  P.modeName = g =>
    g.mode === 'gentle' ? WORDS.you.gentle : g.mode === 'hard' ? WORDS.you.upAgainstIt : WORDS.panels.realRescue;
  P.saveNow = () => {
    const g = G(),
      ok = M.save();
    if (ok)
      UI.toast(WORDS.panels.savedAt(S.dayName(g.day), S.clock(g.min)), {
        pic: 'tick',
        cls: 'good',
        sound: 'yes',
        now: 1,
        re: 1
      });
  };
  /* everything that's been said lately, newest first */
  P.brief = () => {
    const g = G(),
      l = (g.said || []).slice().reverse();
    let on = 0;
    return UI.open({
      title: WORDS.panels.whatsBeenSaid,
      nobox: 1,
      icon: 'talk',
      w: 48,
      html: l.length
        ? `<div class="said-l">${l
            .map(([d, m, who, t]) => {
              const head =
                d === on ? '' : `<p class="big">${d === g.day ? WORDS.panels.earlierToday : S.dayName(d)}</p>`;
              on = d;
              return `${head}<div class="line2 said-1"><span class="soft-t">${S.clock(m)}</span><p class="grow">${who === 0 ? `<b>${WORDS.panels.youSaid}</b> ` : who ? `<b>${UI.esc(who)}</b> ` : ''}${UI.esc(t)}</p></div>`;
            })
            .join('')}</div>`
        : `<p>${WORDS.panels.nothingSaidYet}</p>`,
      on: {}
    }).wait;
  };
  P.settings = () => {
    const s = UI.set,
      g = UI.onTitle ? null : G(),
      /* they may have said yes to messages, and Android no */
      is = k => s[k] && !(k === 'remind' && LL.Remind.blocked()),
      on = (k, t, d) =>
        `<div class="line2"><span class="grow">${t}${d ? `<br><span class="soft-t">${d}</span>` : ''}</span>${btn('flip', is(k) ? 'On' : 'Off', '', is(k) ? 'green' : 'soft', `data-v="${k}" style="min-width:3.6em"`)}</div>`;
    const h = UI.open({ title: 'Settings', icon: 'menu', w: 44, on: {} }),
      show = () => {
        h.set({
          keep: 1,
          html: `${g ? `<p class="how1"><span class="soft-t">${WORDS.panels.howHardItIs}</span> <b>${P.modeName(g)}</b></p>` : ''}<div class="cols"><div class="gap"><label>Sounds<input type="range" min="0" max="1" step="0.05" value="${s.sfx}" data-r="sfx"></label><label>Music<input type="range" min="0" max="1" step="0.05" value="${s.music}" data-r="music"></label><div class="line2"><span class="grow">${WORDS.panels.sizeOfWriting}</span>${['Small', 'Medium', 'Big'].map((n, i) => btn('size', n, '', s.text === i ? '' : 'soft', `data-v="${i}" style="min-height:2em;padding:.1em .5em .2em"`)).join('')}</div>${UI.buzz ? on('buzz', WORDS.panels.aBuzz, WORDS.panels.whenAJobsDone) : ''}${LL.Count.can() ? on('count', WORDS.count.countMe, WORDS.count.never) : ''}</div><div class="gap">${on('plain', WORDS.panels.plainLetters, WORDS.panels.easierToRead)}${on('left', 'Left-handed', WORDS.panels.swapsTheButtonsOver)}${on('calm', WORDS.panels.lessMovement, WORDS.panels.noShakingLessWeather)}${on('hints', WORDS.panels.explainThings, WORDS.panels.aBoxTheFirst)}</div></div>${g ? `<div class="cols own2"><div class="line2"><span class="grow">${WORDS.panels.saveTheGame}<br><span class="soft-t">${WORDS.panels.itSavesItself}</span></span>${btn('save', WORDS.panels.saveNow, '', 'soft')}</div><div class="line2"><span class="grow">${WORDS.panels.whatsBeenSaid}<br><span class="soft-t">${WORDS.panels.messagesAndWhat}</span></span>${btn('brief', WORDS.panels.readIt, '', 'soft')}</div></div>` : ''}${LL.Remind.can() ? `<div style="margin-top:.5em">${on('remind', WORDS.remind.fromTheRabbits, LL.Remind.blocked() ? WORDS.remind.phoneSaysNo : WORDS.remind.whenYouHavent)}</div>` : ''}${LL.Store.on() ? `<div class="row wrap" style="margin-top:.5em">${btn('whole', WORDS.store.theWholeGame, '', 'soft')}</div>` : ''}`,
          on: {
            brief() {
              P.brief();
            },
            save: P.saveNow,
            whole() {
              P.whole();
            },
            flip(v) {
              if (v === 'remind') return void LL.Remind.set(!is(v)).then(() => h.dead || show());
              s[v] = s[v] ? 0 : 1;
              if (v === 'count') LL.Count.set(s.count);
              if (v === 'hints' && s.hints) LL.Help.back();
              if (v === 'buzz') UI.buzz();
              M.saveSet();
              show();
            },
            size(v) {
              s.text = +v;
              M.saveSet();
              UI.fit();
              show();
            }
          }
        });
        h.pan.querySelectorAll('[data-r]').forEach(r => {
          r.oninput = () => {
            s[r.dataset.r] = +r.value;
            M.saveSet();
          };
          r.onchange = () => A.play('yes');
        });
      };
    show();
  };
  P.about = () => {
    const play = LL.Out.play(),
      free = LL.Demo.days();
    const h = UI.open({
      title: 'About',
      icon: 'heart4',
      w: 46,
      html: `<div class="cols"><div class="gap"><p class="big">${WORDS.panels.aGameForAReal}</p><p>${WORDS.panels.theLuckyLopIs}</p><p>${WORDS.panels.theCareFactsCome}</p><p class="soft-t">${WORDS.panels.allThePeopleAnd}</p><div class="row wrap">${btn('go', WORDS.panels.theRealRescue, '', 'soft', `data-v="https://theluckylop.co.uk/${play ? 'about' : ''}"`)}${btn('go', WORDS.panels.realCareGuides, '', 'soft', 'data-v="https://theluckylop.co.uk/rabbit-care/"')}${btn('go', 'Privacy', '', 'soft', 'data-v="https://theluckylop.co.uk/game-privacy"')}${play ? btn('go', 'Terms', '', 'soft', 'data-v="https://theluckylop.co.uk/game-terms"') : ''}${LL.Store.on() ? btn('whole', WORDS.store.theWholeGame, '', 'soft') : ''}</div></div><div class="gap">${LL.Out.done() ? `<p class="big">${WORDS.panels.goodToKnow}</p>` : `<p class="big">${WORDS.panels.stillInDevelopment}</p><p>${WORDS.panels.someThingsMayGoWrong} </p>`}<div>${btn('fault', WORDS.panels.somethingWrong, '', 'soft')}</div>${LL.Out.app() ? tickRow(1, free ? WORDS.store.daysFreeThen(free) : WORDS.store.yoursThankYou) : ''}${tickRow(1, WORDS.store.noAdverts)}${tickRow(1, WORDS.panels.noAccountNeeded)}${LL.Count.can() ? tickRow(1, WORDS.count.players) : ''}${tickRow(1, WORDS.panels.yourRescueIsSaved)}</div></div>`,
      on: {
        go(v) {
          LL.Out.link(v);
        },
        fault() {
          P.fault();
        },
        async whole() {
          /* they've just paid, so what it says here about the free days isn't true any more */
          if ((await P.whole()) && free) {
            h.close();
            P.about();
          }
        }
      }
    });
    return h;
  };
  P.code = async into => {
    const g = G();
    if (into) {
      const h = UI.open({
        title: WORDS.panels.bringInARescue,
        icon: 'house',
        w: 40,
        html: `<p>${WORDS.panels.pasteTheCodeFrom}</p><textarea rows="4" spellcheck="false" autocomplete="off" aria-label="Code" style="margin-top:.4em"></textarea><p class="bad-t msg">&nbsp;</p>`,
        foot: btn('ok', WORDS.panels.bringItIn),
        on: {
          async ok() {
            const s = await LL.Out.unpack(h.pan.querySelector('textarea').value),
              ahead = s && LL.Out.ahead(s.ver);
            if (!s || ahead) {
              h.pan.querySelector('.msg').textContent = ahead
                ? WORDS.panels.thatIsFromANewer
                : WORDS.panels.thatCodeDoesNot;
              A.play('no');
              return;
            }
            /* it's only just got here, so nobody needs telling where they'd got to */
            s.at = Date.now();
            /* it's kept before it's opened. If it's gone past the free days, all that opens is the page with the price on, and that says it's safe here */
            const put = n => {
              M.store.set('ll.save.' + n, JSON.stringify(s));
              if (LL.Demo.over(s.g)) P.title();
              M.begin(n, s);
            };
            const i = M.slots().findIndex(x => !x);
            h.close();
            if (i >= 0) put(i);
            else
              P.slots(v => {
                M.drop(v);
                put(v);
              });
          }
        }
      });
      return;
    }
    const c = await LL.Out.pack(M.pack());
    const h = UI.open({
      title: WORDS.panels.moveToAnotherDevice,
      icon: 'house',
      w: 40,
      html: `<p>${WORDS.panels.copyThisCodeOn}</p><textarea rows="4" readonly aria-label="Your code" style="margin-top:.4em">${c}</textarea><p class="good-t msg">&nbsp;</p>`,
      foot: btn('copy', WORDS.panels.copyTheCode),
      on: {
        async copy() {
          const ok = await LL.Out.copy(c);
          const t = h.pan.querySelector('textarea');
          t.focus();
          t.select();
          h.pan.querySelector('.msg').textContent = ok ? 'Copied.' : WORDS.panels.pressAndHoldThe;
        }
      }
    });
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
