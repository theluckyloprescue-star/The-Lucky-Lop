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
        p.blit(LL.hutch(se), 6, 6);
        p.blit(LL.T.rack(2), 168, 24);
        p.blit(LL.T.water(1), 146, 44);
        LL.mesh(p, 0, 0, 210, 34, 0.28);
        LL.beam(p, 0, 32, 210, 3);
        for (let i = 0; i < 5; i++) p.blit(LL.tuft(se, i + 2), 12 + i * 44, 92 - c + (i % 2) * 6);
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
      wash: [{}, { nod: 2 }],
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
      const cut = UI.short && /tight|short/.test(host.className) ? 22 : 0;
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
        if (kind !== 'run') wx.view(x, ...PANE(cut), now);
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
            f = L[L.length > 2 && st.t % 31 > 27 ? 2 : ((st.t / (fast ? 2 : 8)) | 0) % Math.min(2, L.length)],
            im = UI.rabbitPic(r.id === 'ivy' ? 'ivy' : r.coat, REAL[q] || q, q === 'rack' ? 0.95 : k, f);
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
  const kindOf = r => (r.id === 'ivy' ? 'ivy' : r.pen === 'Q' ? 'shed' : 'run');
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
    const h = UI.open({
      title: 'Checking ' + r.name,
      stay: 1,
      icon: 'eye',
      w: 46,
      html: `<p class="mid say">${WORDS.panels.isAnythingWrongTap}</p><div class="grid3" style="margin-top:.4em">${rows.map(x => `<button class="soft" data-a="row" data-v="${x.k}" style="flex-direction:column;align-items:flex-start;text-align:left;gap:0"><b>${x.k}</b><span>${cap(x.t)}</span></button>`).join('')}</div>`,
      foot: btn('fine', WORDS.panels.allFine),
      on: {
        row(v, b) {
          const a = S.lookPick(g, id, v);
          if (a.found) {
            A.play('good');
            h.close();
            P.treat(id, 1);
          } else {
            A.play('no');
            b.classList.add('shake');
            b.disabled = true;
            h.pan.querySelector('.say').innerHTML =
              `<span class="bad-t">${WORDS.panels.thatIsNormal}</span> ${a.stop ? S.say(WORDS.panels.nHasHadEnough, r) : WORDS.panels.lookAgain}`;
            if (a.stop) {
              h.pan.querySelectorAll('[data-a]').forEach(x => {
                if (x.dataset.a !== 'fine') x.disabled = true;
              });
              const f = h.pan.querySelector('[data-a="fine"]');
              f.textContent = WORDS.panels.stopForNow;
              f.dataset.a = 'close';
            }
          }
        },
        fine() {
          const a = S.lookPick(g, id, null);
          h.close();
          if (a.miss) {
            UI.toast(S.say(WORDS.panels.hmmSomethingAboutN, r), { pic: 'eye', cls: 'bad', sound: 'no' });
          } else UI.toast(S.say(WORDS.panels.nIsAbsolutelyFine, r), { pic: 'tick', cls: 'good', sound: 'yes' });
        }
      }
    });
  };
  P.treat = (id, fresh) => {
    const g = G(),
      r = S.rabbit(g, id);
    if (!r || !r.sign) return;
    const s = D.SIGNS[r.sign.k],
      c = S.price(g, r);
    const h = UI.open({
      title: fresh ? WORDS.panels.youFoundIt : 'Treating ' + r.name,
      icon: 'eye',
      w: 36,
      html: `<div class="row"><div>${bunny(r, 'loaf', 1.5)}</div><div class="grow"><p class="big">${s.row}: ${s.find}.</p><p class="soft-t">${S.say(s.why, r)}</p><p class="say">${WORDS.panels.whatDoYouDo}</p></div></div><div class="gap" style="margin-top:.5em">${s.a.map((a, i) => btn('do', S.say(a[0], r), a[1] && c ? gbp(c) : '', 'soft', `data-v="${i}"`)).join('')}</div>`,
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
          A.play(o.cost ? 'spend' : 'good');
          if (o.cost) A.play('good');
          W.clearRabbit(id);
          UI.open({
            title: WORDS.panels.wellSpotted,
            icon: 'tick',
            w: 28,
            html: `<div class="row"><div>${bunny(r, 'front', 1.5)}</div><p class="grow big">${o.say}</p></div>${o.cost ? `<p class="soft-t">${WORDS.panels.costCost(gbp(o.cost))}</p>` : ''}`,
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

  /* ---------- selling a donated thing ---------- */
  P.sell = (h, back) => {
    const g = G(),
      it = S.sellItem(g);
    h.best = it[4];
    const art = `<div class="mid" style="width:9em;flex:none">${pic('box', 3)}</div>`;
    h.set({
      title: WORDS.panels.somethingToSell,
      icon: 'box',
      html: `<div class="row">${art}<div class="grow gap"><p class="big">${it[0]}</p><p>${it[1]}</p><p>${it[2]}</p></div></div><p class="soft-t say" style="margin-top:.3em">${WORDS.panels.whatPriceDoYou}</p><div class="grid3">${it[3].map((p, i) => btn('price', gbp(p), '', 'soft', `data-v="${i}" data-q="none"`)).join('')}</div>`,
      foot: btn('desk', 'Back', '', 'soft') + '<span class="grow"></span>',
      on: {
        desk: back,
        close: () => h.close(),
        price(v) {
          if (h.did) return;
          h.did = 1;
          const o = S.sell(g, +v);
          A.play(o.r > 0 ? 'good' : o.r ? 'no' : 'coin');
          h.pan.querySelector('.say').innerHTML =
            o.r > 0
              ? `<span class="good-t">${WORDS.panels.justRightWillCome(gbp(o.a))}</span>`
              : o.r
                ? `<span class="bad-t">${WORDS.panels.nobodyWantsItAt}</span>`
                : WORDS.panels.soldInFourMinutes(gbp(o.a));
          h.pan.querySelectorAll('[data-a="price"]').forEach((x, i) => {
            x.disabled = true;
            if (i === it[4]) {
              x.disabled = false;
              x.className = 'green';
              x.style.pointerEvents = 'none';
            } else if (i === +v) x.className = 'off';
          });
          M.save();
        }
      }
    });
    h.did = 0;
  };

  /* ---------- the computer. It only shows what you have met so far. [key, name, picture, number on the corner, shown when] ---------- */
  const APPS = [
    [
      'orders',
      WORDS.panels.foodStore,
      'appOrders',
      g => Object.keys(D.SUP).filter(k => S.supLow(g, k) && !S.coming(g, k)).length
    ],
    ['fam', 'Families', 'appFam', g => g.apps.filter(a => a.st === 'new').length],
    ['fund', 'Fundraising', 'appFund', g => (g.promise && g.promise.met ? '!' : 0), g => g.fundOpen],
    ['prices', 'Prices', 'appPrices', 0, g => Object.keys(g.price).length],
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
      g => (S.canPost(g) || S.comment(g) || S.daveDue(g) >= 0 || S.mythDue(g) >= 0 ? '!' : 0)
    ],
    ['thanks', 'Thank-yous', 'appThanks', g => g.owe || 0],
    ['grant', 'Grants', 'appGrant', g => (S.grantNow(g) ? '!' : 0), g => S.grantNow(g) || g.tally.grants],
    ['map', WORDS.panels.theMap, 'appMap', 0, g => g.map],
    ['pet', WORDS.panels.thePetShop, 'appPet', 0, g => g.beats.pet1 && !g.beats.pet3],
    ['homes', WORDS.panels.happyHomes, 'appMsg', 0, g => g.gone.length],
    ['guide', 'Handbook', 'appGuide', 0]
  ];
  P.computer = app => {
    const g = G(),
      h = UI.open({ title: WORDS.panels.theComputer, stay: 1, w: 50, on: {}, done: () => P.pop('desk') }),
      MO = P.more;
    const wasClose = () => h.close(),
      desk = () => {
        const l = APPS.filter(a => !a[4] || a[4](g));
        h.set({
          title: WORDS.panels.theComputer,
          icon: null,
          html: `<div class="screen ${l.length > 8 ? 'many' : ''}" style="--n:${l.length > 12 ? 7 : l.length > 10 ? 6 : 5}">${l
            .map(([k, n, i, f, un]) => {
              const d = f ? f(g) : 0;
              return `<button class="app" data-a="app" data-v="${k}">${pic(i, 1.5)}<span>${n}</span>${d ? `<span class="dot">${d}</span>` : un && !g.pages['app_' + k] ? '<span class="dot new">new</span>' : ''}</button>`;
            })
            .join('')}</div>`,
          on: { app: go, close: wasClose }
        });
      },
      go = v => {
        g.pages['app_' + v] = g.pages['app_' + v] || g.day;
        apps[v]();
      };
    const page = (title, icon, html, on, foot = '', keep, help) =>
      h.set({
        title,
        icon,
        html,
        help,
        foot: btn('desk', 'Back', '', 'soft') + '<span class="grow"></span>' + foot,
        keep,
        on: { desk, close: wasClose, ...on }
      });
    const apps = {
      orders: () =>
        P.supplies(h, (title, icon, html, on, foot = '', keep, back) =>
          page(title, icon, html, { ...on, ...(back ? { desk: back } : {}) }, foot, keep)
        ),

      fam: () => {
        const l = g.apps.filter(a => a.st !== 'home');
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
                        : 'Coming ' + when(a.when) + ', 14:00',
                    '',
                    {
                      end:
                        face(M.famLook(a.fam), 0.5) +
                        pic(a.st === 'new' ? 'talk' : a.st === 'booked' ? 'house' : 'hand')
                    }
                  );
                })
                .join('')}</div>`
            : `<p>${WORDS.panels.nobodyYetA(g.rab.length ? WORDS.panels.familiesWriteInWhen : WORDS.panels.youNeedARabbit)}</p>`,
          {
            open(v) {
              const a = g.apps.find(x => x.id === v);
              if (a.st === 'new') P.form(a, h, apps.fam);
              else
                UI.toast(a.st === 'booked' ? WORDS.panels.allAgreedBeIn : WORDS.panels.theyArePuttingIt, {
                  pic: 'house',
                  now: 1
                });
            }
          },
          '',
          0,
          'ready'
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
          what = pr && S.whyName(pr);
        page(
          'Fundraising',
          'tin',
          `<div class="cols"><div class="card gap"><p class="big">Saturday</p>${pl ? `<p>${WORDS.panels.setOffFromThe(D.EVENTS[pl.k].n, when(pl.day), at[3], at[4])}</p>${by ? `<p class="good-t">${WORDS.panels.willRunItIf(S.nm(by.k))}</p>` : ''}<p class="soft-t">${WORDS.panels.inTheBoxTo((g.made || []).length, S.canMake(g) ? S.canMake(g) + '.' : WORDS.panels.thereIsTimeTo)}</p>${S.canMake(g) ? '' : btn('make', WORDS.panels.goToTheWork, '', 'soft')}` : `<p class="soft-t">${WORDS.panels.sellThingsToPeople(g.ch > 1 ? WORDS.panels.orPutOnA : '')}</p><p>${WORDS.panels.forecastForSaturdayA(S.WEATHER[S.weather(g, sat).k].toLowerCase())}</p>${btn('plan', WORDS.panels.planSomething)}`}</div><div class="card gap"><p class="big">${WORDS.panels.anAppeal}</p>${pr ? `<p>${WORDS.panels.youPromisedWhat(what)}</p>${pr.met ? `<p class="good-t">${WORDS.panels.youDidItTell}</p>${btn('kept', WORDS.panels.showThem)}` : `<p class="${pr.by - g.day < 4 ? 'bad-t' : 'soft-t'}">${WORDS.panels.byPrBy(S.whyDo(pr), day(pr.by))}</p>`}` : no ? `<p class="soft-t">${no}.</p>` : `<p class="soft-t">${WORDS.panels.askPeopleToPay}</p>${btn('ask', WORDS.panels.writeAnAppeal)}`}</div></div><div class="card line2" style="margin-top:.4em">${pic('box')}<span class="grow">${WORDS.panels.donatedThings} <b>${g.box || 0}</b> ${S.canSell(g) ? `<span class="soft-t">${S.canSell(g)}.</span>` : `<span class="soft-t">${WORDS.panels.sellOneOnlineToday}</span>`}</span>${S.canSell(g) ? '' : btn('sell', WORDS.panels.sellOne, '20 min')}</div><div class="row" style="margin-top:.4em"><span>Supporters: <b>${Math.round(g.S)}</b></span>${g.ch > 1 ? `<span>${WORDS.panels.monthlySponsors} <b>${S.spon(g)}</b></span>` : ''}<span class="grow right">Goodwill</span>${bar((g.good / 6) * 100)}</div>`,
          {
            make() {
              h.close();
              M.goTo({ w: 'make' });
            },
            sell() {
              P.sell(h, apps.fund);
            },
            plan() {
              P.plan(h, apps.fund);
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

      thump: t => {
        const cq = S.comment(g),
          al = g.album || [],
          dv = S.daveDue(g),
          my = dv < 0 ? S.mythDue(g) : -1,
          ask = dv >= 0 || my >= 0 || cq;
        t = t || (ask ? 'talk' : 'post');
        const mix = (l, n) => S.shuffle({ r: g.day * 31 + n * 7 }, { a: l }).a,
          say = (o, pc, back) => {
            A.play(o.ok ? 'good' : 'no');
            M.save();
            UI.toast(o.t, { pic: pc || (o.ok ? 'tick' : 'cross'), cls: o.ok ? 'good' : 'bad', now: 1, ms: 3600 });
            back();
          };
        let body;
        h.best = null;
        if (t === 'post')
          body =
            g.posted === g.day
              ? `<p>${WORDS.panels.thatIsEnoughInternet}</p>`
              : al.length
                ? `<p>${WORDS.panels.pickAPhotoTo}</p><div class="row wrap" style="margin-top:.3em">${al
                    .slice(-8)
                    .map(p => {
                      const r = p.k !== 'ivy' && g.rab.find(x => x.name === p.n);
                      return `<button class="soft" data-a="post" data-v="${p.id}" style="flex-direction:column;gap:0">${bunny(p.k === 'ivy' ? { id: 'ivy' } : p, p.k === 'flop' ? 'flop' : p.k === 'binky' ? 'hop1' : 'side', 0.8)}<small>${p.n}${r && r.know.t ? ', ' + low(D.TRAITS[r.trait].n) : ''}</small></button>`;
                    })
                    .join(
                      ''
                    )}</div>${g.ch > 1 ? `<p class="soft-t" style="margin-top:.3em">${WORDS.panels.peopleSponsorRabbitsThey}</p>` : ''}`
                : `<p>${WORDS.panels.youNeedAPhoto}</p>`;
        else if (t === 'talk') {
          if (dv >= 0) {
            const q = mix(D.DAVE[dv][1], dv);
            h.best = q.findIndex(x => x.ok === 2);
            body = `<div class="card gap"><div class="line2"><span class="grow soft-t">@hutchdave</span><span class="soft-t">${WORDS.panels.winningHimOver}</span>${pips(Math.min(3, g.dave), 3)}</div><p class="big">"${D.DAVE[dv][0]}"</p>${q.map((x, i) => btn('dave', x.t, '', 'soft', WORDS.panels.dataVDataI(x.ok, i))).join('')}</div>`;
          } else if (my >= 0) {
            const M0 = D.MYTHS[my],
              q = mix(
                M0.slice(1).map((x, i) => [x, i]),
                my
              );
            h.best = q.findIndex(x => x.ok === D.MYTHOK[my]);
            body = `<div class="card gap"><p class="soft-t">${WORDS.panels.everybodyIsSharingThis}</p><p class="big">"${M0[0]}"</p>${q.map(x => btn('myth', x.t, '', 'soft', WORDS.panels.dataVStyleJustify(x.ok))).join('')}</div>`;
          } else if (cq)
            body = `<div class="card gap"><p class="soft-t">@${D.USERS[cq.who]} asks</p><p class="big">${cq.k === 'eat' ? WORDS.panels.canMyRabbitHave2 + D.EAT[cq.i][0] + '?' : D.NORMAL[cq.i][0]}</p><div class="row">${(cq.k ===
            'eat'
              ? [
                  ['y', WORDS.panels.yesEveryDay],
                  ['s', WORDS.panels.aLittleAsA],
                  ['n', WORDS.panels.noNever]
                ]
              : [
                  ['n', WORDS.panels.thatIsNormal2],
                  ['v', WORDS.panels.ringAVet]
                ]
            )
              .map(x => btn('reply', x[1], '', 'soft', `data-v="${x[0]}"`))
              .join('')}</div></div>`;
          else body = `<p>${WORDS.panels.nobodyNeedsPuttingRight}</p>`;
        } else
          body = `<div class="cols"><div class="gap"><div class="line2">${pic('people')}<span class="grow">Supporters</span><b>${Math.round(g.S)}</b></div>${g.ch > 1 ? `<div class="line2">${pic('heart4')}<span class="grow">${WORDS.panels.monthlySponsors2}</span><b>${S.spon(g)}</b></div><div class="line2">${pic('coin')}<span class="grow">${WORDS.panels.theyGiveEachSunday}</span><b>${gbp(Math.round(S.spon(g) * S.SPON))}</b></div>` : ''}</div><div class="gap">${
            (g.feed || []).length
              ? g.feed
                  .slice(0, 3)
                  .map(
                    f =>
                      `<div class="card line2">${bunny(f.k === 'ivy' ? { id: 'ivy' } : f, f.k === 'flop' ? 'flop' : 'side', 0.7)}<span class="grow">${f.n}<br><span class="soft-t">${f.likes} thumps</span></span></div>`
                  )
                  .join('')
              : `<p class="soft-t">${WORDS.panels.yourPostsWillBe}</p>`
          }</div></div>`;
        page(
          'Thump',
          'thump',
          `<div class="tabs">${[
            ['talk', WORDS.panels.answerPeople + (ask ? ' <b>!</b>' : '')],
            ['post', WORDS.panels.postAPhoto + (S.canPost(g) ? ' <b>!</b>' : '')],
            ['me', WORDS.panels.yourPage]
          ]
            .map(([k, n]) => `<button data-a="tab" data-v="${k}" class="${t === k ? 'on' : ''}">${n}</button>`)
            .join('')}</div>${body}`,
          {
            tab(v) {
              apps.thump(v);
            },
            dave(v) {
              S.daveSay(g, +v);
              say(
                {
                  ok: +v === 2,
                  t:
                    +v === 2
                      ? [WORDS.panels.daveIsTypingDave, WORDS.panels.daveSaysHeWill, WORDS.panels.fairPointSaysDave][
                          Math.min(2, g.dave - 1)
                        ]
                      : +v === 1
                        ? WORDS.panels.trueButNowHe
                        : WORDS.panels.thatWasNotRight
                },
                'thump',
                () => apps.thump()
              );
            },
            myth(v) {
              const ok = S.mythSay(g, +v);
              say({ ok, t: ok ? WORDS.panels.shared40TimesOne : WORDS.panels.hmmThatIsNot }, 0, () => apps.thump());
            },
            post(v) {
              const ph = al.find(x => x.id === +v),
                o = S.captions(g, ph);
              h.best = o.findIndex(x => x.ok);
              page(
                WORDS.panels.whatDoYouWrite,
                'thump',
                `<div class="row" style="align-items:flex-start"><div class="polaroid">${bunny(ph.k === 'ivy' ? { id: 'ivy' } : ph, ph.k === 'flop' ? 'flop' : ph.k === 'binky' ? 'hop1' : 'side', 1.3)}<br>${ph.n}</div><div class="grow gap">${o.map((x, i) => btn('cap', x.t, '', 'soft', `data-v="${i}"`)).join('')}</div></div>`,
                {
                  cap(i) {
                    const r = S.post(g, ph, o[+i].ok);
                    say(
                      {
                        ok: r.ok,
                        t: r.ok
                          ? WORDS.panels.thumpsLikes(r.likes) +
                            (r.sp
                              ? WORDS.panels.willSponsorEveryMonth(
                                  r.sp > 1 ? r.sp + ' people' : 'Somebody',
                                  r.r ? r.r.name : 'Ivy'
                                )
                              : WORDS.panels.somebodyMadeItTheir)
                          : WORDS.panels.thumpsAndALot(r.likes)
                      },
                      'thump',
                      () => apps.thump()
                    );
                  }
                }
              );
            },
            reply(v) {
              const o = S.reply(g, v);
              say({ ok: o.ok, t: (o.ok ? '' : 'Oops. ') + o.say }, 0, () => apps.thump());
            }
          },
          '',
          0,
          g.ch > 1 ? 'spon' : 'fans'
        );
      },

      thanks: () => {
        if (!g.owe)
          return page(
            'Thank-yous',
            'note',
            `<p>${WORDS.panels.allDoneYouHave(g.thanks, g.thanks === 1 ? 'note' : 'notes')}</p><p class="soft-t">${WORDS.panels.peopleWhoAreThanked}</p>`,
            {}
          );
        const n = S.noteFor(g),
          sit = rn() < 0.3 && g.own.fitout;
        let nudge = sit ? 2 : 0;
        h.best = n.a.findIndex(x => x.ok);
        page(
          'Thank-yous',
          'note',
          `<p><b>${n.who}</b> ${WORDS.panels.gaveYou} <b>${n.gave}</b>.</p><p class="soft-t say">${WORDS.panels.whichNoteGoesIn}</p><div class="gap" style="margin-top:.4em;position:relative">${n.a.map((x, i) => btn('send', x.t, '', 'soft', WORDS.panels.dataVStyleJustifyContent(i))).join('')}${sit ? `<button class="sitter" data-a="nudge" style="position:absolute;right:8%;top:-8%;background:none;border:0;box-shadow:none;clip-path:none" aria-label="Ivy is sitting on it">${bunny({ id: 'ivy' }, 'loaf', 1.6)}</button>` : ''}</div>`,
          {
            nudge(v, b) {
              nudge--;
              A.play(nudge ? 'step' : 'hop');
              if (nudge) {
                b.style.right = '46%';
                b.style.top = '22%';
                h.pan.querySelector('.say').textContent = WORDS.panels.ivyHasMovedTo;
              } else {
                b.remove();
                h.pan.querySelector('.say').textContent = WORDS.panels.ivyHasGoneShe;
              }
            },
            card() {
              h.card = !h.card;
              const b = h.pan.querySelector('[data-a="card"]');
              b.classList.toggle('green', h.card);
            },
            send(v) {
              const ok = n.a[+v].ok;
              if (sit && ok) S.trophy(g, 'paper');
              const own = ok && h.card && S.ownCard(g);
              h.card = 0;
              S.noteDone(g, ok);
              A.play(ok ? 'stamp' : 'no');
              UI.toast(
                ok ? (own ? WORDS.panels.sentInOneOf : WORDS.panels.sentTheyWillPut) : WORDS.panels.sentTheyWereA,
                { pic: 'note', cls: ok ? 'good' : 'bad', now: 1, ms: 1500 }
              );
              M.save();
              apps.thanks();
            }
          },
          (n => (n ? btn('card', WORDS.panels.useACardYou, WORDS.panels.itThanksThemTwice, 'soft') : ''))(
            (g.made || []).filter(m => m.k === 'card').reduce((a, m) => a + m.n, 0)
          ) + `<span class="soft-t">${WORDS.panels.toWriteOwe(g.owe)}</span>`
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
      prices: () => P.prices(h, page),
      list: () => MO.list(h, page, apps.list),
      help: () => MO.help(h, page, apps.help),
      vet: () => MO.vet(h, page, apps.vet),
      foster: () => MO.foster(h, page, apps.foster),
      big: () => MO.big(h, page, apps.big),
      grant: () => MO.grant(h, page),
      pet: () => MO.pet(h, page),
      map: () => MO.map(h, page, apps.map)
    };
    if (app) {
      desk();
      go(app);
    } else desk();
    return h;
  };

  /* a family's form: tap what is not right yet */
  const homeOf = a => D.HOMES[a.home][0].replace('{f}', a.pair ? 'Everybody' : a.f),
    extraOf = a => (a.care ? D.CARE[a.care - 1] + '.' : '');
  P.form = (a, h, back) => {
    const g = G(),
      marks = new Set(),
      rows = Object.keys(D.FORM).filter(k => a.rows[k]),
      w = a.want && S.rabbit(g, a.want),
      first = once('form');
    const show = keep =>
      h.set({
        title: fam(a),
        icon: 'people',
        keep,
        help: 'care',
        head: `<span class="hnote">${WORDS.panels.wouldLikeA(a.pair ? WORDS.panels.aBondedPair : WORDS.panels.oneRabbit)}</span>`,
        html: `<div class="cols"><div class="fix gap mid" style="width:9.4em"><div class="fr" style="align-self:center">${face(M.famLook(a.fam))}</div><p class="soft-t">"${D.FAMILIES[a.fam][4]}"</p>${w ? `<p>${WORDS.panels.theyAskedAbout} <b>${w.name}</b>.</p>` : ''}</div><div class="paper"><p class="${first ? 'bad-t' : 'soft-t'}">${first ? WORDS.panels.tapAnyAnswerThat : WORDS.panels.tapAnythingThatIs}</p>${rows.map(k => `<button class="field ${marks.has(k) ? 'mark' : ''}" data-a="mark" data-v="${k}"><span class="q">${D.FORM[k].q}</span><span class="grow">${a.rows[k].t}</span><span class="box"></span></button>`).join('')}<p style="padding:.3em .2em 0"><span class="soft-t">${WORDS.panels.theHome} </span>${homeOf(a)} ${extraOf(a)}</p></div></div>`,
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
          mark(v) {
            marks.has(v) ? marks.delete(v) : marks.add(v);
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
          yes() {
            P.pick(a, h, () => show());
          }
        }
      });
    show();
  };
  P.pick = (a, h, back) => {
    const g = G(),
      names = r => (r.pair ? M.who([r, S.partner(g, r)].filter(Boolean)) : r.name),
      l = g.rab
        .filter(r => !!r.pair === !!a.pair && (!r.pair || r.id < r.pair) && !r.away)
        .sort((x, y) => S.isReady(g, y) - S.isReady(g, x));
    h.set({
      title: WORDS.panels.whoWouldSuitThem,
      icon: 'people',
      help: 'ready',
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
        `<p>${WORDS.panels.theyWillWaitUntil(a.pair ? WORDS.panels.youHaveNoPairs : WORDS.panels.youHaveNoSingle, S.dayName(a.until))}</p>`
      }</div>`,
      foot:
        btn('back', 'Back', '', 'soft') +
        `<span class="grow soft-t mid">${a.held ? WORDS.panels.theyWillWaitUntil2 + S.dayName(a.until) + '.' : ''}</span>` +
        (l.length && !a.held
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
        hold() {
          S.appHold(g, a);
          A.play('good');
          UI.toast(WORDS.panels.theyWillWaitUntilUntil(S.dayName(a.until)), { pic: 'people', cls: 'good', now: 1 });
          M.save();
          h.close();
          P.computer('fam');
        },
        async go(v) {
          if (S.unset(g, ['fee']).length) {
            const run = M.run;
            h.close();
            await P.priceFirst(['fee'], 'fee');
            if (run !== M.run) return;
          }
          const r = S.rabbit(g, v),
            k = await UI.ask(
              WORDS.panels.areYouSure,
              `${WORDS.panels.willGoHomeWith(names(r))} ${fam(a).replace(/^The/, 'the')} ${WORDS.panels.theAdoptionFeeIs(when(Math.max(g.day + 1, g.pause || 0)), LL.money(S.fee(g)), r.pair ? WORDS.panels.forEachOfThem : '')}`,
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
          help: 'raise',
          html: `<div class="grid${l.length > 2 ? 3 : 2}">${l.map(x => row('k', x, D.EVENTS[x].n, D.EVENTS[x].d, S.planNo(g, x), { c: k === x ? '' : 'soft' })).join('')}</div><div class="gap" style="margin-top:.5em"><div class="row wrap"><button class="${po ? '' : 'soft'}" data-a="po">${po ? pic('tick') : ''}Posters: £6 <small>${WORDS.panels.about8MorePeople}</small></button>${can && k !== 'night' ? `<button class="${leaf ? '' : 'soft'}" data-a="leaf">${leaf ? pic('tick') : ''}Leaflets: £5 <small>${WORDS.panels.aboutThePetShop}</small></button>` : ''}${S.unset(g, D.PRICED[k]).length ? '' : btn('prices', WORDS.panels.changePrices, '', 'soft')}</div><p>${WORDS.panels.saturdayA(S.WEATHER[S.weather(g, d).k].toLowerCase())} ${cap(D.EVENTS[k].costs)}: ${gbp(c)}.${S.unset(g, D.PRICED[k]).length ? WORDS.panels.youChooseThePrices : WORDS.panels.yourPricesPriced(priced())}</p><p class="big">${hi <= 5 ? WORDS.panels.youWillProbablyLose : WORDS.panels.youCouldMakeTo(gbp(Math.max(0, lo)), gbp(hi))}</p><p class="soft-t">${k === 'night' ? WORDS.panels.youLeaveAtAbout : again ? WORDS.panels.youDidTheSame : WORDS.panels.moreSupportersMeansMore}</p></div>`,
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
              if (S.unset(g, D.PRICED[k]).length) {
                h.close();
                await P.priceFirst(D.PRICED[k].slice(), k);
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
        html: `${strip(g)}<div class="cols"><div class="gap" style="flex:1.3">${l.map(goalRow).join('')}</div><div class="gap">${g.won ? `<p>${WORDS.panels.theStoryIsFinished}</p><p class="soft-t">${g.lapOn ? WORDS.panels.makeSixNewPlaces : WORDS.panels.whenYouAreReady}</p>` : `<p class="soft-t">${WORDS.panels.theProblem}</p><p class="big">${c.why}.</p>`}${next ? `<p class="good-t">${WORDS.panels.youHaveDoneIt(D.CHAPTERS[g.ch + 1].n)}</p>` : g.visit ? `<p class="good-t">${WORDS.panels.theVetComesAt(when(g.visit), S.VISITAT)}</p>` : S.canVisit(g) ? `<p class="good-t">${WORDS.panels.everythingIsDoneLook}</p>` : g.visitOff > g.day ? `<p>${WORDS.panels.youDidNotPass(when(g.visitOff))}</p>` : g.ch < 5 && !g.won ? `<p class="soft-t">${WORDS.panels.whenTheListIs}</p>` : ''}${g.map ? btn('map', WORDS.panels.openTheMap, '', 'soft') : ''}</div></div>`,
        foot:
          (g.ch < 5 && !next && !g.won
            ? btn('list', WORDS.panels.whatTheVetLooks, '', 'soft')
            : btn('win', WORDS.panels.howYouDid, '', 'soft')) +
          ((g.views || []).length ? btn('then', WORDS.panels.thenAndNow, '', 'soft') : '') +
          '<span class="grow"></span>' +
          (S.canVisit(g)
            ? btn('ask', WORDS.panels.askTheVetTo, '', 'red')
            : next
              ? btn('next', WORDS.panels.startChapter + (g.ch + 1), '', 'red')
              : ''),
        on: {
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
            P.then();
          },
          list() {
            const r = S.inspect(g),
              ok = r.filter(x => x.ok).length;
            h.set({
              title: WORDS.panels.whatTheVetLooks,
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
  P.trophies = () => {
    const g = G(),
      n = Object.keys(g.tro).length;
    let cur = null;
    const h = UI.open({ title: WORDS.panels.trophiesOfNLength(n, D.TROPHIES.length), icon: 'star', w: 46, on: {} }),
      show = () =>
        h.set({
          keep: 1,
          html: `<div class="cols"><div style="flex:1.8;display:grid;grid-template-columns:repeat(8,1fr);gap:calc(2*var(--p))">${D.TROPHIES.map((t, i) => `<button class="soft" data-a="t" data-v="${i}" style="padding:.2em;min-height:3em;${cur === i ? 'background:#fff2a0' : ''}" aria-label="${t[1]}">${UI.cup(t, g.tro[t[0]])}</button>`).join('')}</div><div class="gap">${cur === null ? `<p class="soft-t">${WORDS.panels.tapOneToSee}</p>` : (t => `<p class="big">${t[1]}</p><p>${t[2]}.</p><p class="soft-t">${g.tro[t[0]] ? WORDS.panels.wonOn + day(g.tro[t[0]]) + '.' : t[4] > g.ch ? WORDS.panels.fromChapter + t[4] + '.' : WORDS.panels.notYet2}</p>`)(D.TROPHIES[cur])}</div></div>`,
          on: {
            t(v) {
              cur = +v;
              show();
            }
          }
        });
    show();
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
      icon: 'coin',
      w: 44,
      head: `<span class="big">${gbp(g.cash)}</span>`,
      html: `<div class="cols"><div><p class="big">${WORDS.panels.moneyIn}</p>${col(g.week.in, 1)}</div><div><p class="big">${WORDS.panels.moneyOut}</p>${col(g.week.out, 0)}</div></div><hr><div class="line2"><span class="grow">${WORDS.panels.thisWeekSoFar}</span><b>${gbp(sum(g.week.in) + sum(g.week.out), 1)}</b></div>${lw ? `<div class="line2 soft-t"><span class="grow">${WORDS.panels.lastWeek}</span>${gbp(sum(lw.in) + sum(lw.out), 1)}</div>` : ''}<p class="${g.cash < 0 ? 'bad-t' : 'soft-t'}">${g.cash < 0 ? WORDS.panels.youOweMoneyAfter(g.debt) : WORDS.panels.moneyComesFromStalls}</p>`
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
      }${g.letter ? `<p class="bad-t">${D.LETTERS[g.letter.k].goal} ${g.letter.k === 'money' ? '' : WORDS.panels.goodDaysSoFar(g.letter.good)}</p>` : ''}</div>`
    });
  };
  P.you = () => {
    const g = G();
    UI.open({
      title: WORDS.panels.yourEnergy,
      icon: 'mug',
      w: 32,
      html: `<div class="gap"><p class="mid">${bar(g.you).replace('class="bar', 'class="wide bar')}</p><p>${g.you < 20 ? WORDS.panels.youAreWornOut : g.you < 50 ? WORDS.panels.youAreGettingTired : WORDS.panels.youAreDoingFine}</p><p class="soft-t">${WORDS.panels.teaASitDown}</p>${g.known ? `<p>${WORDS.talk.people(D.KNOWN[g.known].n)}</p>` : ''}</div>`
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
      const k = await UI.talk(
        who,
        now,
        left.map(i => {
          const no = S.optNo(g, b, i);
          return [say(b.opts[i][0]), no || say(b.opts[i][1] || ''), '', no];
        }),
        about
      );
      if (k < 0 || run !== M.run) return null;
      const o = b.opts[left[k]];
      if (!o.ask) return o;
      left.splice(k, 1);
      now = S.them(g, o, r).map(x => (Array.isArray(x) ? [x[0], say(x[1])] : say(x)));
    }
  };
  P.beat = async b => {
    const g = G(),
      run = M.run,
      tw = S.isTwist(b.id),
      r = tw && g.twr ? S.anybody(g, g.twr) : S.guest(g, b.guest),
      reg = S.nextRegion(g),
      say = t => S.say(String(t).replace(/\{ring\}/g, reg ? reg.ring : ''), r),
      /* a line, or [who, line]. 0 is the storyteller */
      lines = l => l.map(x => (Array.isArray(x) ? [x[0], say(x[1])] : say(x))),
      hello = S.hello(g, b),
      about = { why: say(b.why || ''), pic: b.pic ? pic(b.pic, 1.6) : r ? bunny(r, 'front', 1.1) : '' },
      o = await P.answer(b, b.who, [...(hello ? [hello] : []), ...lines(S.opens(g, b, r))], about, r, say);
    if (!o) return;
    const back = S.them(g, o, r),
      end = tw ? o[3] : Array.isArray(b.end) ? b.end[b.opts.indexOf(o)] : b.end,
      txt = end ? say(end) : '';
    if (o[2] && o[2].guest) M.putDown();
    S.beatDone(g, b.id, o[2]);
    A.play(b.id === 'celeb' ? 'trophy' : 'yes');
    if (b.id === 'celeb') W.confetti(480, 130, 60);
    W.refresh();
    if (back) await UI.talk(b.who, lines(back), null, { pic: about.pic });
    if (o[2] && o[2].does === 'heat') await P.heat();
    if (txt) await UI.tell(txt);
    if (run !== M.run) return;
    W.refresh();
    M.off('visitor');
    M.off('visitor2');
    M.staff && M.staff(1);
    P.pop('guest');
    M.save();
  };
  P.heat = () =>
    UI.open({
      title: WORDS.panels.hotWeatherIsComing,
      icon: 'hot',
      w: 40,
      html: `<div class="gap"><p>${WORDS.panels.rabbitsCopeWithCold}</p>${[
        [WORDS.panels.shadeAllDay, WORDS.panels.aShadeSailCovers],
        [WORDS.panels.movingAir, WORDS.panels.aFanLooksAfter],
        [WORDS.panels.somethingCool, WORDS.panels.withoutShadeOrA],
        [WORDS.panels.freshWater, WORDS.panels.moreOfItThan],
        [WORDS.panels.checkForFlies, WORDS.panels.twiceADayWhile]
      ]
        .map(x => tickRow(1, `${x[0]}: <span class="soft-t">${x[1]}.</span>`))
        .join('')}<p class="soft-t">${WORDS.panels.shadeSailsAndFans}</p></div>`,
      foot: btn('close', WORDS.panels.getReady)
    }).wait;
  P.post = async () => {
    const g = G(),
      c = S.readCard(g);
    P.pop('post');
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
      crate = e.pen === 'X',
      sick = l.find(r => r.ill),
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
      html: `<div class="cols"><div class="gap" style="flex:1.1"><div class="stage tight"></div><div class="chips">${chip(l.length > 1 ? WORDS.panels.theyStayTogether : one.sex === 'boy' ? 'Boy' : 'Girl')}${l.some(r => !r.jabs || !r.neut) ? chip(WORDS.panels.needsTheVet, 'bad') : chip(WORDS.panels.jabsAndNeuteringDone, 'good')}${sick ? chip(D.ILL[sick.ill.k].n, 'bad') : ''}</div></div><div class="gap"><p class="big nm">${M.who(l)}</p><p>${cap(one.from)}.</p>${l.map(r => `<p>${seenIn(r)}</p>`).join('')}<p class="soft-t">${WORDS.panels.whatReallyLikeSit(l.length > 1 ? WORDS.panels.areThey : 'is ' + (one.sex === 'boy' ? 'he' : 'she'))}</p>${crate ? `<p class="bad-t">${WORDS.panels.thereIsOnlyThe}</p>` : ''}${nm.length ? `<p>${WORDS.panels.isThatTheRight}</p><div class="row wrap">${nm.map(n => btn('nm', n, '', 'soft', `data-v="${n}" style="min-height:2em"`)).join('')}</div>` : ''}</div></div>`,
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
    if (star === 'nutmeg' && once('look1'))
      await UI.talk(
        'walker',
        [WORDS.panels.thereYouGoShe, WORDS.panels.sheClicksWhenShe],
        [[WORDS.panels.iWillLookHer, WORDS.panels.goToHerPen]]
      );
    else if (star === 'bramble' || one.star === 'bramble')
      await UI.talk(
        'sam',
        [WORDS.panels.theyLikeParsleyShe],
        [WORDS.panels.youDidTheRight, WORDS.panels.theyWillBeFine]
      );
    else if (sick && once('ill1')) UI.toast(WORDS.panels.needsTheVetToday(sick.name), { pic: 'heart4' });
    else if (once('new1')) UI.toast(WORDS.panels.newcomersOftenHaveSomething, { pic: 'eye' });
    if (g.rab.length > 1 && !S.freePens(g).length && once('full1'))
      UI.toast(g.ch > 1 ? WORDS.panels.everyPenIsFull : WORDS.panels.everyPenIsFullNow, { pic: 'house' });
    M.save();
  };
  P.back = e => {
    const g = G(),
      l = e.ids.map(id => S.rabbit(g, id)).filter(Boolean);
    if (!l.length) return;
    A.play('sad');
    UI.open({
      title: `${M.who(l)} ${l.length > 1 ? 'are' : 'is'} back`,
      icon: 'house',
      w: 40,
      close: false,
      html: `<div class="row"><div>${bunny(l[0], 'back', 1.6)}</div><div class="grow gap"><p class="big">${e.why}</p>${e.rule ? `<p>${e.rule}</p><p class="soft-t">${WORDS.panels.itWasOnThe}</p>` : `<p class="soft-t">${WORDS.panels.matchWhatARabbit}</p>`}<p class="soft-t">${WORDS.panels.theirFeeWentBack(gbp(60 * l.length))}</p></div></div>`,
      foot: btn('close2', WORDS.panels.comeHereYou),
      on: {
        close2(v, b, h) {
          h.close();
          M.save();
        }
      }
    });
  };
  /* what you found out about them goes with them */
  P.goodbye = async a => {
    const g = G(),
      run = M.run,
      r = S.rabbit(g, a.r[0]);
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
    const o = S.goodbye(g, a);
    W.sync();
    if (!o) {
      M.off('fam' + a.id);
      return;
    }
    W.confetti(404, 200, 50);
    A.play('trophy');
    W.min = Math.max(W.min, g.min - 40);
    /* their own goodbye, if their story got to the end. If not, one that goes with what they are like */
    const own = l.filter(x => x.plot && x.plot.end),
      bye = (own.length ? own : [r]).map(x => x.name + ' ' + S.plotBye(g, x)),
      days = g.day - r.day,
      tell = l
        .flatMap(x => [
          x.know.love && `${l.length > 1 ? x.name : cap(x.sex === 'boy' ? 'he' : 'she')} loves ${D.LOVES[x.love]}`,
          x.know.fear && `${l.length > 1 ? x.name : cap(x.sex === 'boy' ? 'he' : 'she')} dreads ${D.FEARS[x.fear]}`
        ])
        .filter(Boolean)
        .slice(0, 3);
    const h = UI.open({
      title: `${M.who(l)} went home`,
      icon: 'heart4',
      w: 46,
      close: false,
      html: `<div class="row" style="align-items:flex-start"><div class="mid gap"><div class="polaroid">${l.map(x => bunny(x, 'front', l.length > 1 ? 1.1 : 1.6)).join('')}<br>${M.who(l)}</div><p><span class="stamp">Home</span></p></div><div class="grow gap">${bye.map(t => `<p class="big">${t}.</p>`).join('')}<div class="line2">${pic('carrier', 0.45)}<span class="grow">${WORDS.panels.cameToYouFrom(low(r.from))}</span></div><div class="line2">${pic('sun')}<span class="grow">${WORDS.panels.withYouForA(days < 2 ? WORDS.panels.aDay : days + ' days')}</span>${hearts(r.hearts)}</div>${tell.length ? `<div class="line2">${pic('talk')}<span class="grow">${WORDS.panels.youToldThemA(l.length > 1 ? tell.join('. ') : low(tell.join('. ')))}</span></div>` : ''}<p class="soft-t">${WORDS.panels.adoptionGoodHomesFound(l.length > 1 ? 'fees' : 'fee', gbp((a.fee ?? 60) * l.length), g.homes, look.n)}</p></div></div>`,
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
    M.off('fam' + a.id);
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
          ...o.list.map(x => [
            x.k,
            WORDS.panels.madeByYouT(D.MADE[x.k].t),
            x.got
              ? `${LL.money(x.got)}. ${D.MADEHEARD[x.k](x.m || {})}`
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
    const adv = LL.Store ? LL.Store.due(s) : 0,
      next = s.next.slice(0, near.length > 2 ? 3 : 4),
      says = `<div class="card row" style="align-items:flex-start">${bunny({ id: 'ivy' }, 'front', 0.9)}<div class="grow"><p>"${s.review.t}"</p><p>${[1, 2, 3, 4, 5].map(i => pic(i <= s.review.th ? 'thump' : 'thump0', 0.8)).join(' ')} <span class="soft-t">${WORDS.panels.ivysReview}</span></p></div></div>`,
      right =
        1 + Math.min(4, lines.length) + (s.bad ? 1 : 0) + Math.max(1, ws.length) >
        near.length * 1.7 + (near.length ? 1.2 : 0) + (aim ? 1 : 0) + 1 + next.length + (s.warn ? 1.5 : 0);
    const h = UI.open({
      title: `${S.dayName(d)}, ${D.SEASONS[S.season(d)]} ${S.sd(d)}`,
      icon: 'moon',
      cls: 'night',
      guard: 900,
      veil: 'clear',
      w: 52,
      close: false,
      head: `<span class="plaque">${hearts(s.trust[1])}${Math.abs(dt) > 0.02 ? `<span class="${dt < 0 ? 'bad-t' : 'good-t'}">${dt < 0 ? 'down' : 'up'}</span>` : ''}</span><span class="plaque">${pic('coin')}<b>${gbp(Math.round(s.cash[1]))}</b>${dm ? `<span class="${dm < 0 ? 'bad-t' : 'good-t'}">${gbp(dm, 1)}</span>` : ''}</span>`,
      html: `<div class="cols"><div class="gap">${s.at ? `<p class="soft-t">${P.lockedAt(s)}</p>` : ''}${P.weekLine(d)}<p class="big">${s.perfect ? (ws.some(t => why[t][0] < 0) ? WORDS.panels.aMixedDay : WORDS.panels.aGoodDay) : lines.length ? WORDS.panels.missedToday : WORDS.panels.notQuiteEverything}</p>${lines.length ? `<div>${lines.slice(0, 3).join('')}${lines.length > 3 ? `<p class="soft-t">${WORDS.panels.andMoreLength(lines.length - 3)}</p>` : ''}</div>` : ''}${s.bad && !why[WORDS.panels.nobodyAnsweredThePhone] && !why[WORDS.panels.somebodyWaitedAtThe] ? tickRow(0, s.bad > 1 ? s.bad + WORDS.panels.callsNotAnswered : WORDS.panels.aCallNotAnswered) : ''}${ws.length ? `<div>${ws.map(t => `<div class="line2 tight">${pic(why[t][0] > 0 ? 'tick' : 'cross')}<span class="grow ${why[t][0] > 0 ? 'good-t' : ''}">${t}${why[t][1] > 1 ? ' (' + why[t][1] + ')' : ''}</span></div>`).join('')}</div>` : s.perfect ? `<p class="soft-t">${WORDS.panels.everybodyFedWateredAnd}</p>` : ''}${right ? '' : says}</div><div class="gap">${near.length ? `<p class="big">${WORDS.panels.soClose}</p>${near.map(x => `<div><div class="line2 tight">${pic(x.pic)}<span class="grow">${x.t}</span>${x.n > 1 && x.a !== undefined ? `<b class="soft-t">${x.pic === 'coin' ? '' : Math.floor(x.a) + '/' + x.n}</b>` : ''}</div>${x.n ? UI.prog(x.a, x.n, 'gold') : ''}</div>`).join('')}` : ''}${aim ? `<div class="line2 tight">${pic(aim.done ? 'tick' : 'star')}<span class="grow">${WORDS.panels.thisWeekAim(S.aimText(aim))}</span><b class="soft-t">${Math.floor(aim.have)}/${aim.x}</b></div>` : ''}<p class="soft-t">Tomorrow</p><div>${next.map(x => `<div class="line2 tight">${pic('paw', 0.8)}<span class="grow">${x[0]}${x[1] ? `. <span class="soft-t">${x[1]}</span>` : ''}</span></div>`).join('')}</div>${s.warn ? `<p class="bad-t">${s.warn}</p>` : ''}${right ? says : ''}</div></div>`,
      foot:
        (adv
          ? `<span class="soft-t grow" data-adv>${WORDS.panels.aShortAdvertIs}</span>${btn('noads', WORDS.panels.noAdverts, '', 'soft')}`
          : '') +
        btn('stop', WORDS.panels.stopForNow, '', 'soft') +
        btn('go', s.over ? WORDS.panels.whatHappensNow : WORDS.panels.startTomorrow),
      on: {
        noads() {
          P.noAds();
        },
        go() {
          h.close(1);
        },
        stop() {
          h.close(2);
        }
      }
    });
    if (s.perfect && !s.win) A.play('good');
    let v = await h.wait;
    if (run !== M.run) return;
    if (s.over) return P.over(s.over);
    if (s.letter) await P.letter(s.letter);
    if (s.saved) await P.saved(s.saved);
    if (s.rescued) await P.rescued(s.rescued);
    if (run !== M.run) return;
    if (v === 2) {
      S.startDay(g);
      g.out = g.out.filter(e => e.k !== 'morning');
      W.min = g.min;
      M.dayDone = 1;
      W.scene.id = 'office';
      W.player.x = 250;
      W.player.y = 228;
      M.save();
      return M.title();
    }
    if (LL.Store && !s.win) {
      await LL.Store.afterDay(adv);
      if (run !== M.run) return;
    }
    M.morning();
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
    if (g.perkOpts) await P.perks();
    if (run !== M.run) return;
    if (g.aimOpts && g.opening >= 9) await P.aims();
    if (run !== M.run) return;
    if (g.day === 3) UI.toast(WORDS.panels.twoRoundsADay, { pic: 'sun' });
    else if (g.morn && g.morn.day === g.day) UI.toast(WORDS.panels.theNeuteringMorningIs, { pic: 'carrier' });
    else if (plan) UI.toast(WORDS.panels.todaySetOffFrom(D.EVENTS[plan.k].n, S.goAt(plan.k)[4]), { pic: 'tin' });
    else if (w.k === 'hot') UI.toast(WORDS.panels.veryHotTodayCool, { pic: 'hot' });
    else if (g.letter)
      UI.toast(D.LETTERS[g.letter.k].goal + (g.letter.k === 'money' ? '' : WORDS.panels.goodDaysGood(g.letter.good)), {
        pic: 'post',
        cls: 'bad'
      });
    else if (S.canNext(g)) UI.toast(WORDS.panels.theNextChapterIs, { pic: 'house' });
    M.save();
  };
  P.letter = k => {
    const l = D.LETTERS[k],
      g = G();
    A.play('sad');
    return UI.open({
      title: l.t,
      icon: 'post',
      veil: asleep(),
      w: 38,
      close: false,
      html: `<div class="paper gap"><p class="big">${l.d}</p><p><b>${l.goal}</b></p><p class="soft-t">${k === 'money' ? (g.letter && g.letter.whip ? WORDS.panels.theVillageHadA : WORDS.panels.aStallOnSaturday) : WORDS.panels.waterHayGreensAnd}</p></div><p class="soft-t" style="margin-top:.5em">${g.mode === 'gentle' ? WORDS.panels.youCannotLoseIn : WORDS.panels.ifItDoesNot}</p>`,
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
    const g = G(),
      wk = M.lastWeek();
    A.play('sad');
    const h = UI.open({
      title: WORDS.panels.theRescueHasClosed,
      icon: 'house',
      quiet: 1,
      veil: asleep(),
      w: 42,
      close: false,
      html: `<div class="row" style="align-items:flex-start"><div>${bunny({ id: 'ivy' }, 'loaf', 1.7)}</div><div class="grow gap"><p class="big">${D.LOST[k]}</p><p>${WORDS.panels.everyRabbitHasGone}</p><p class="soft-t">${WORDS.panels.youLastedDaysAnd(g.day - 1, g.homes, g.homes === 1 ? 'home' : 'homes', k === 'money' ? WORDS.panels.nextTimeOrderLess : WORDS.panels.nextTimeTwoFull)}</p></div></div>`,
      foot:
        btn('title', WORDS.panels.titleScreen, '', 'soft') +
        btn('again', WORDS.panels.startAgain, '', 'soft') +
        (wk && wk.g.day < g.day ? btn('week', WORDS.panels.goBackToSunday, day(wk.g.day)) : ''),
      on: {
        week() {
          h.close();
          M.begin(M.slot, wk);
        },
        again() {
          const s = M.slot,
            l = M.look;
          h.close();
          M.newGame(s, l, g.mode);
        },
        title() {
          M.drop(M.slot);
          h.close();
          M.g = null;
          M.title();
        }
      }
    });
  };

  /* ---------- finishing a chapter, finishing the story, and telling people ---------- */
  const tally = g =>
    [
      ['house', WORDS.panels.homesFound, g.homes],
      ['sun', WORDS.panels.daysOpen, g.day],
      ['coin', WORDS.panels.moneyRaised, gbp(Math.round(g.raised))],
      ['eye', WORDS.panels.problemsSpotted, g.stats.spotted],
      g.ch > 1 || g.won ? ['heart2', WORDS.panels.friendshipsMade, g.tally.pairs || 0] : null,
      g.ch > 1 || g.won ? ['phone', WORDS.panels.keptAtHomeWith, g.stats.kept || 0] : null,
      ['star', 'Trophies', Object.keys(g.tro).length + ' of ' + D.TROPHIES.length]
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
    for (let x = 0; x < 400; x += 80) p.blit(LL.wall(80, se, x), x, 52);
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
      [Object.keys(g.tro).length + ' of 24', 'trophies'],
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
  P.share = async () => {
    const g = G(),
      c = LL.shareCard(g),
      words = WORDS.panels.inTheLuckyLop(S.days(g.day), g.homes, g.homes === 1 ? 'home' : 'homes');
    const h = UI.open({
      title: WORDS.panels.shareHowYouDid,
      icon: 'photo',
      w: 40,
      html: `<div class="cols"><div style="flex:1.5"><img alt="Your results" style="width:100%;border:calc(2*var(--p)) solid #111;image-rendering:pixelated;display:block"></div><div class="gap"><p>${WORDS.panels.thisPictureIsAll}</p><p class="soft-t">${WORDS.panels.everyShareHelpsA}</p><p class="soft-t msg"></p></div></div>`,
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
  };

  /* ---------- title, new game, menu, settings ---------- */
  P.title = () => {
    const t = document.getElementById('title'),
      sl = M.slots(),
      last = sl
        .map((s, i) => [s, i])
        .filter(x => x[0])
        .sort((a, b) => b[0].at - a[0].at)[0];
    t.classList.add('on');
    t.innerHTML = `<div class="side"><div class="mid"><div class="logo"></div><div class="sub">${WORDS.panels.rescueManagementGame}</div></div><div class="btns">${last ? `<button class="main red" data-t="go" data-v="${last[1]}">${WORDS.panels.carryOn}</button><button data-t="new">${WORDS.panels.newRescue}</button><button class="soft" data-t="slots">${WORDS.panels.myRescues}</button>` : `<button class="main red" data-t="new">${WORDS.panels.startARescue}</button><button class="soft wide" data-t="bring">${WORDS.panels.bringInARescue}</button>`}<button class="soft" data-t="set">Settings</button><button class="soft" data-t="about">About</button></div></div>${LL.Out.done() ? '' : `<div class="dev"><b>${WORDS.panels.stillInDevelopment}</b>${WORDS.panels.someThingsMayGo}</div>`}${LL.Count.note() ? `<div class="tell"><b>${WORDS.count.title}</b><p>${WORDS.count.what}</p><button data-t="fine">${WORDS.count.fine}</button><button class="soft" data-t="nocount">${WORDS.count.no}</button></div>` : ''}<div class="foot">${WORDS.panels.aGameForA}<br>theluckylop.co.uk<br>${WORDS.panels.versionAB(D.VERSION, !LL.Out.play() || LL.Out.done() ? '' : LL.Store && LL.Store.test() ? ' (advert test)' : ' (test version)')}</div>`;
    LL.Out.newer().then(v => {
      const e = t.querySelector('.dev');
      if (v && e && UI.onTitle) {
        e.innerHTML = `<b>${WORDS.panels.thereIsANewer}</b>${WORDS.panels.getFromTheluckylopCo(v)}`;
        e.classList.add('new');
        e.onclick = () => LL.Out.link('https://theluckylop.co.uk/game');
      }
    });
    const lc0 = UI.canvas('biglogo', () => {
      const q = new LL.Px(LL.LOGO[0].length + 2, LL.LOGO.length + 2);
      LL.drawLogo(q, q.w / 2, 1);
      return q;
    });
    t.querySelector('.logo').append(UI.copy(lc0, 1));
    const lc = t.querySelector('.logo canvas');
    lc.style.setProperty('--lw', lc.width);
    lc.style.setProperty('--lh', lc.height);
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
      if (k === 'go') M.begin(+b.dataset.v, sl[+b.dataset.v]);
      else if (k === 'new') P.newGame();
      else if (k === 'slots') P.slots();
      else if (k === 'bring') P.code(1);
      else if (k === 'set') P.settings();
      else P.about();
    };
  };
  P.slots = pickFor => {
    const sl = M.slots();
    const h = UI.open({
      title: pickFor ? WORDS.panels.whichOneCanGo : WORDS.panels.myRescues,
      icon: 'house',
      w: 40,
      html: `<div class="list">${sl.map((s, i) => (s ? `<div class="card line2">${pic('house')}<span class="grow">${S.dayName(s.g.day)}, ${D.SEASONS[S.season(s.g.day)]} ${S.sd(s.g.day)}<br><span class="soft-t">${WORDS.panels.chapterFoundChHomes(s.g.ch, s.g.homes, s.g.homes === 1 ? 'home' : 'homes', s.g.mode === 'gentle' ? 'Gentle' : WORDS.panels.realRescue)}</span></span>${pickFor ? btn('use', WORDS.panels.replaceThis, '', 'red', `data-v="${i}"`) : btn('del', 'Delete', '', 'soft', `data-v="${i}"`) + btn('go', 'Play', '', '', `data-v="${i}"`)}</div>` : `<div class="card line2 dim">${pic('house')}<span class="grow">Empty</span></div>`)).join('')}</div>${pickFor ? '' : `<p style="margin-top:.5em">${btn('code', WORDS.panels.bringInARescue, WORDS.panels.fromAnotherDevice, 'soft')}</p>`}`,
      on: {
        go(v) {
          h.close();
          M.begin(+v, sl[+v]);
        },
        use(v) {
          h.close();
          pickFor(+v);
        },
        async del(v) {
          const k = await UI.ask(WORDS.panels.deleteThisRescue, WORDS.panels.itCannotBeBrought, [
            [WORDS.panels.deleteIt, '', 'red'],
            [WORDS.panels.keepIt]
          ]);
          if (k === 0) {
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
  P.newGame = () => {
    const L = (M.look = { skin: 'd', hair: 'brown', style: 'short', ...(M.look || {}) });
    let mode = 'real';
    const sty = [
        ['short', 'Short'],
        ['long', 'Long'],
        ['bun', 'Bun'],
        ['curly', 'Curly'],
        ['bald', 'Bald']
      ],
      h = UI.open({ title: WORDS.panels.aNewRescue, stay: 1, icon: 'house', w: 48, on: {} }),
      show = () => {
        h.set({
          keep: 1,
          html: `<div class="cols"><div class="fix mid gap" style="width:calc(94*var(--p))"><div style="background:var(--sky);border:calc(2*var(--p)) solid #111;align-self:center">${face({ ...L, top: 'navy', logo: 1 }, 1.5)}</div><p class="soft-t">${WORDS.panels.thisIsYou}</p></div><div class="gap"><div class="row wrap"><span style="width:3.4em">Skin</span>${Object.keys(
            D.SKIN
          )
            .map(
              k =>
                `<button data-a="skin" data-v="${k}" aria-label="Skin ${k}" style="background:${D.SKIN[k][2]};min-width:2.4em;min-height:2em;box-shadow:${L.skin === k ? 'inset 0 0 0 calc(2*var(--p)) #fff' : 'none'}">&nbsp;</button>`
            )
            .join('')}</div><div class="row wrap"><span style="width:3.4em">Hair</span>${Object.keys(D.HAIR)
            .map(
              k =>
                `<button data-a="hair" data-v="${k}" aria-label="${k}" style="background:${D.HAIR[k][2]};min-width:2.4em;min-height:2em;box-shadow:${L.hair === k ? 'inset 0 0 0 calc(2*var(--p)) #fff' : 'none'}">&nbsp;</button>`
            )
            .join(
              ''
            )}</div><div class="row wrap"><span style="width:3.4em">Style</span>${sty.map(([k, n]) => `<button data-a="style" data-v="${k}" class="${L.style === k ? '' : 'soft'}" style="min-height:2em;padding:.1em .5em .2em">${n}</button>`).join('')}<button data-a="gl" class="${L.glasses ? '' : 'soft'}" style="min-height:2em;padding:.1em .5em .2em">Glasses</button></div><hr><div class="grid2"><button data-a="mode" data-v="real" class="${mode === 'real' ? '' : 'soft'}" style="flex-direction:column;gap:0"><span>${WORDS.panels.realRescue}</span><small>${WORDS.panels.youCanLoseMiss}</small></button><button data-a="mode" data-v="gentle" class="${mode === 'gentle' ? '' : 'soft'}" style="flex-direction:column;gap:0"><span>Gentle</span><small>${WORDS.panels.youCannotLoseThe}</small></button></div></div></div>`,
          foot: btn('start', 'Start', '', 'red'),
          on: {
            skin(v) {
              L.skin = v;
              show();
            },
            hair(v) {
              L.hair = v;
              show();
            },
            style(v) {
              L.style = v;
              show();
            },
            gl() {
              L.glasses = L.glasses ? 0 : 1;
              show();
            },
            mode(v) {
              mode = v;
              show();
            },
            start() {
              const i = M.slots().findIndex(s => !s);
              h.close();
              if (i >= 0) M.newGame(i, L, mode);
              else P.slots(v => M.newGame(v, L, mode));
            }
          }
        });
      };
    show();
  };
  P.menu = () => {
    const g = G();
    const h = UI.open({
      title: WORDS.panels.havingASitDown,
      icon: 'mug',
      w: 34,
      html: `<div class="grid2">${btn('ivy', WORDS.panels.stuckAskIvy, '', '')}${btn('book', 'Handbook', '', 'soft')}${btn('trophies', 'Trophies', '', 'soft')}${btn('share', WORDS.panels.shareHowYouDid, '', 'soft')}${btn('settings', 'Settings', '', 'soft')}${btn('code', WORDS.panels.moveToAnotherDevice, '', 'soft')}${btn('about', WORDS.panels.aboutTheRescue, '', 'soft')}${btn('fault', WORDS.panels.somethingWrong, '', 'soft')}</div><p class="soft-t mid" style="margin-top:.5em">${WORDS.panels.theClockIsStopped}</p>`,
      foot:
        (M.frozen && g.opening < 8 ? btn('skip', WORDS.panels.skipTheOpening, '', 'soft') : '') +
        btn('quit', WORDS.panels.stopForNow, '', 'soft') +
        btn('close', WORDS.panels.carryOn),
      on: {
        ivy() {
          h.close();
          P.hint();
        },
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
  P.settings = () => {
    const s = UI.set,
      on = (k, t, d) =>
        `<div class="line2"><span class="grow">${t}${d ? `<br><span class="soft-t">${d}</span>` : ''}</span>${btn('flip', s[k] ? 'On' : 'Off', '', s[k] ? 'green' : 'soft', `data-v="${k}" style="min-width:3.6em"`)}</div>`;
    const h = UI.open({ title: 'Settings', icon: 'menu', w: 44, on: {} }),
      show = () => {
        h.set({
          keep: 1,
          html: `<div class="cols"><div class="gap"><label>Sounds<input type="range" min="0" max="1" step="0.05" value="${s.sfx}" data-r="sfx"></label><label>Music<input type="range" min="0" max="1" step="0.05" value="${s.music}" data-r="music"></label><div class="line2"><span class="grow">${WORDS.panels.sizeOfWriting}</span>${['Small', 'Medium', 'Big'].map((n, i) => btn('size', n, '', s.text === i ? '' : 'soft', `data-v="${i}" style="min-height:2em;padding:.1em .5em .2em"`)).join('')}</div>${LL.Count.place() ? on('count', WORDS.count.countMe, WORDS.count.never) : ''}</div><div class="gap">${on('plain', WORDS.panels.plainLetters, WORDS.panels.easierToRead)}${on('left', 'Left-handed', WORDS.panels.swapsTheButtonsOver)}${on('calm', WORDS.panels.lessMovement, WORDS.panels.noShakingLessWeather)}${on('hints', WORDS.panels.gentleHints, WORDS.panels.oneShortLineOnce)}</div></div>${LL.Store && LL.Store.on() ? `<div class="row wrap" style="margin-top:.5em">${btn('noads', LL.Store.free() ? WORDS.panels.noAdvertsPaid : WORDS.panels.playWithoutAdverts, '', 'soft')}${LL.Store.choices() ? btn('adset', WORDS.panels.advertChoices, '', 'soft') : ''}${LL.Store.test() ? btn('adtest', WORDS.panels.advertTest, '', 'soft') : ''}</div>` : ''}`,
          on: {
            noads() {
              P.noAds();
            },
            adset() {
              P.adChoices();
            },
            adtest() {
              P.adTest();
            },
            flip(v) {
              s[v] = s[v] ? 0 : 1;
              if (v === 'count') LL.Count.set(s.count);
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
    const shop = LL.Store && LL.Store.on(),
      play = LL.Out.play();
    return UI.open({
      title: 'About',
      icon: 'heart4',
      w: 46,
      html: `<div class="cols"><div class="gap"><p class="big">${WORDS.panels.aGameForAReal}</p><p>${WORDS.panels.theLuckyLopIs}</p><p>${WORDS.panels.theCareFactsCome}</p><p class="soft-t">${WORDS.panels.allThePeopleAnd}</p><div class="row wrap">${btn('go', WORDS.panels.theRealRescue, '', 'soft', `data-v="https://theluckylop.co.uk/${play ? 'about' : ''}"`)}${btn('go', WORDS.panels.realCareGuides, '', 'soft', 'data-v="https://theluckylop.co.uk/rabbit-care/"')}${btn('go', 'Privacy', '', 'soft', 'data-v="https://theluckylop.co.uk/game-privacy"')}${play ? btn('go', 'Terms', '', 'soft', 'data-v="https://theluckylop.co.uk/game-terms"') : ''}${shop && !LL.Store.free() ? btn('noads', WORDS.panels.noAdverts, '', 'soft') : ''}</div></div><div class="gap">${LL.Out.done() ? `<p class="big">${WORDS.panels.goodToKnow}</p>` : `<p class="big">${WORDS.panels.stillInDevelopment}</p><p>${WORDS.panels.someThingsMayGoWrong} </p>`}<div>${btn('fault', WORDS.panels.somethingWrong, '', 'soft')}</div>${shop ? tickRow(1, LL.Store.free() ? WORDS.panels.noAdvertsThankYou : WORDS.panels.freeWithAShort) : tickRow(1, WORDS.panels.freeWithNoAdverts)}${tickRow(1, WORDS.panels.noAccountNeeded)}${LL.Count.place() ? tickRow(1, WORDS.count.players) : ''}${tickRow(1, WORDS.panels.yourRescueIsSaved)}</div></div>`,
      on: {
        go(v) {
          LL.Out.link(v);
        },
        fault() {
          P.fault();
        },
        noads() {
          P.noAds();
        }
      }
    });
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
            const s = await LL.Out.unpack(h.pan.querySelector('textarea').value);
            if (!s) {
              h.pan.querySelector('.msg').textContent = WORDS.panels.thatCodeDoesNot;
              A.play('no');
              return;
            }
            const i = M.slots().findIndex(x => !x);
            h.close();
            if (i >= 0) M.begin(i, s);
            else
              P.slots(v => {
                M.drop(v);
                M.begin(v, s);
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
