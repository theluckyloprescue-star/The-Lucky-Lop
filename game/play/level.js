/* The Lucky Lop: your level, as you see it. The rosettes, the page at bedtime, picking a skill, and the page in the office. You only ever hear about it at
   bedtime, and there's nothing about it in the yard.
   The sums are in js/level.js. The skills and what's said are in words/level.js, and the buttons are in words/screens/level.js */
(LL => {
  const { Px, INK } = LL,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    { round, max, min, hypot, atan2, PI } = Math,
    G = () => M.g,
    { btn } = P.h,
    { gbp, pic } = UI;

  /* ---------- the rosettes ----------
     A different colour for every three levels, gold once the story's nearly told, and one of a kind at the very end */
  const DYE = {
      green: ['#1f4a33', '#2f7048', '#4b9a5c', '#7fc47a', '#b9e6a4'],
      blue: ['#1d3660', '#2c5590', '#4a82bf', '#83b4df', '#c3e0f3'],
      red: ['#6b1d22', '#a02f30', '#d24b41', '#ee8570', '#fbc3ae'],
      purple: ['#3d2359', '#5f3a85', '#8a5cb3', '#b590d6', '#dfc8ef'],
      teal: ['#0f4249', '#1b6a70', '#31979a', '#74c5c0', '#bfe9e0'],
      gold: ['#7a4c0e', '#b87a18', '#efb92e', '#ffdd6b', '#fff3b8'],
      off: ['#9c8a70', '#ab9a80', '#b9a98f', '#c5b79f', '#d1c5af']
    },
    CREAM = ['#a48f74', '#d3c0a0', '#efe1c4', '#fbf3e0', '#ffffff'],
    dyeOf = n =>
      n > 19 ? 'red' : n > 15 ? 'teal' : n > 12 ? 'gold' : n > 9 ? 'purple' : n > 6 ? 'red' : n > 3 ? 'blue' : 'green';
  /* a ring of folded ribbon. n folds, from r0 out to r1, lit from the top left */
  const pleats = (p, cx, cy, r0, r1, n, ramp, turn = 0) => {
    for (let y = -r1 - 1; y <= r1 + 1; y++)
      for (let x = -r1 - 1; x <= r1 + 1; x++) {
        const d = hypot(x, y);
        if (d < r0) continue;
        const a = ((atan2(y, x) + turn) / (2 * PI)) * n,
          f = a - Math.floor(a),
          edge = r1 - (f < 0.5 ? 0.5 - f : f - 0.5) * (r1 > 12 ? 2.6 : 1.2);
        if (d > edge) continue;
        const light = (-x * 0.6 - y * 0.8) / (d || 1),
          k =
            (f < 0.32 ? 1 : f < 0.72 ? 0 : -1) +
            (light > 0.55 ? 1 : light < -0.5 ? -1 : 0) +
            (d > edge - 1.3 ? 0.6 : 0);
        p.set(cx + x, cy + y, ramp[max(0, min(4, round(2 + k)))]);
      }
  };
  const tail = (p, x, y, w, h, lean, ramp) => {
    for (let j = 0; j < h; j++) {
      const X = round(x + (lean * j) / h),
        cut = j > h - w / 2 ? j - (h - w / 2) : 0;
      for (let i = 0; i < w; i++) {
        const mid = Math.abs(i - (w - 1) / 2);
        if (cut && mid < cut) continue;
        p.set(X + i, y + j, ramp[i === 0 ? 3 : i > w - 3 ? 1 : j < h * 0.24 ? 1 : 2]);
      }
    }
  };
  /* s: 3 for the one at bedtime, 2 for the page in the office, 1 for the ribbon on the wall */
  LL.rosette = (n, s = 2, off = 0) => {
    const c = DYE[off ? 'off' : dyeOf(n)],
      top = n > 19 && !off;
    if (s < 2) {
      const p = new Px(9, 12);
      tail(p, 2, 6, 2, 6, -1, c);
      tail(p, 5, 6, 2, 6, 1, c);
      p.oval(4.5, 4.5, 4.4, 4.4, c[1]);
      p.oval(4.2, 4.2, 3.6, 3.6, c[2]);
      p.set(2, 2, c[4]);
      p.set(3, 1, c[3]);
      p.oval(4.5, 4.5, 2, 2, CREAM[3]);
      return p;
    }
    const big = s > 2,
      R = big ? 22 : 11,
      w = R * 2 + 4,
      p = new Px(w, big ? 68 : 34),
      cx = w / 2 - 0.5,
      cy = R + 1.5;
    if (big) {
      if (top) tail(p, cx - 4, cy + 8, 9, 38, 0, DYE.gold);
      tail(p, cx - 13, cy + 10, 11, 35, -4, c);
      tail(p, cx + 3, cy + 10, 11, 35, 4, c);
    } else {
      tail(p, cx - 6, cy + 5, 5, 17, -2, c);
      tail(p, cx + 2, cy + 5, 5, 17, 2, c);
    }
    pleats(p, cx, cy, big ? 9 : 5, R, big ? 22 : 13, c);
    if (big) pleats(p, cx, cy, 9, 16, 18, top ? DYE.gold : CREAM, 0.12);
    const r = big ? 11.5 : 6.6,
      k = top ? DYE.gold : CREAM;
    p.oval(cx + 0.5, cy + 0.5, r, r, off ? c[1] : k[1]);
    p.oval(cx + 0.5, cy + 0.5, r - 1, r - 1, off ? c[3] : k[3]);
    if (big && !off) p.oval(cx + 0.5 - 2, cy + 0.5 - 3, r - 5, r - 6, k[4], 0.5);
    const t = String(n),
      q = new Px(12, 7);
    /* the letters have a line through the nought, and it looks like an eight on here */
    LL.text(q, t.replace(/0/g, 'O'), 0, 0, off ? '#7c6c55' : INK);
    let x1 = 0;
    for (let y = 0; y < 7; y++) for (let x = 0; x < 12; x++) if (q.on(x, y)) x1 = max(x1, x + 1);
    const z = big ? 2 : 1,
      X = round(cx + 0.5 - (x1 * z) / 2),
      Y = round(cy + 0.5 - (7 * z) / 2);
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 12; x++) if (q.on(x, y)) p.rect(X + x * z, Y + y * z, z, z, off ? '#7c6c55' : INK);
    return off ? p : p.outline(INK);
  };
  for (let n = 1; n <= S.TOP; n++) {
    LL.P['ros' + n] = () => LL.rosette(n, 2);
    LL.P['rosoff' + n] = () => LL.rosette(n, 2, 1);
    LL.P['rosbig' + n] = () => LL.rosette(n, 3);
  }
  /* the long ribbon on the office wall, with every one you've got pinned to it */
  LL.levelRibbon = n => {
    const p = new Px(24, 92);
    p.rect(3, 6, 18, 78, '#24355c');
    p.rect(3, 6, 1, 78, '#3d548a');
    p.rect(20, 6, 1, 78, '#182542');
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 1 + Math.abs(8 - i * 2); j++) p.rect(3 + i * 2, 84 + j, 2, 1, i > 7 ? '#1c2b4e' : '#24355c');
    p.rect(2, 4, 20, 3, '#8a5a34');
    p.rect(2, 4, 20, 1, '#c08a52');
    p.line(3, 4, 12, 0, '#d8c9a8');
    p.line(20, 4, 12, 0, '#d8c9a8');
    p.outline(INK);
    for (let i = 0; i < n; i++) p.blit(LL.rosette(i + 1, 1), 3 + (i % 2) * 9, 8 + (i >> 1) * 7 + (i % 2) * 3);
    return p;
  };

  /* ---------- what a level opens ---------- */
  const wear = k => {
    const n = 'wear_' + k;
    LL.P[n] = LL.P[n] || (() => LL.wearPic(k));
    return n;
  };
  /* tight: when there's a lot to tell you, what it's for goes on the same line as its name */
  const line = (im, n, small, cost = '', tight = 0) =>
    `<div class="line2 opens ${tight ? 'tight' : ''}"><span class="i">${pic(im, UI.fit1(im, tight ? 15 : 20))}</span><span class="grow">${n}${small ? `${tight ? '. ' : '<br>'}<span class="soft-t">${small}</span>` : ''}</span>${cost ? `<span>${cost}</span>` : ''}</div>`;
  const price = k => (S.has(G(), k) >= D.SHOP[k].max ? pic('tick') : gbp(S.shopPrice(G(), k)));
  const opens = (n, have) => {
    const l = S.opensAt(n).filter(k => !have || !have[k]),
      tight = l.length > 2;
    return l.map(k => {
      const u = D.SHOP[k],
        e = D.EVENTS[k],
        x = D.SHOWS[k];
      return k === 'run'
        ? line('run', WORDS.level.twoRuns, u.gain, price(k), tight)
        : u
          ? line(u.pic, u.n, S.waits(G(), k) || u.gain, price(k), tight)
          : e
            ? line('tune', e.n, e.d, '', tight)
            : x
              ? line(x.pic, x.n, WORDS.level.atTheBandstand, '', tight)
              : line(
                  wear(k),
                  S.wearName(k),
                  S.level(G()) < n ? WORDS.level.forWardrobe : WORDS.level.inWardrobe,
                  '',
                  tight
                );
    });
  };

  /* ---------- bedtime ---------- */
  P.levelUp = async L => {
    const run = M.run;
    A.play('trophy');
    const l = opens(L.n, G().lv.keep),
      by = L.by
        .map(
          k =>
            `<div class="line2 tight got"><span class="i">${pic(D.LEVELBY[k][1])}</span><span class="grow">${D.LEVELBY[k][0]}</span></div>`
        )
        .join(''),
      picks = L.pick.length,
      h = UI.open({
        title: L.first ? WORDS.level.firstTime : WORDS.level.level(L.n),
        icon: 'star',
        cls: 'night',
        veil: 'clear',
        help: 'level',
        w: 46,
        guard: 700,
        close: false,
        html: `<div class="cols"><div class="fix mid rosette1">${pic('rosbig' + L.n, 1.5)}</div><div class="gap">${
          L.first
            ? `<p class="big">${WORDS.level.firstSay(L.n)}</p><p>${WORDS.level.firstKeep}</p>${picks ? `<p>${WORDS.level.firstPicks(picks)}</p>` : ''}`
            : `<p class="big">${D.LEVELSAY[L.n]}</p>${by ? `<div><p class="soft-t">${WORDS.level.gotHere}</p>${by}</div>` : ''}<div><p class="soft-t">${WORDS.level.readyTomorrow}</p>${l.join('') || (picks ? '' : `<p>${WORDS.level.nothingNew}</p>`)}${picks ? line('star', WORDS.level.aSkill, '') : ''}</div>`
        }</div></div>`,
        foot: btn('go', picks ? WORDS.level.letsSee : WORDS.level.sleepOnIt),
        on: { go: () => h.close() }
      });
    await h.wait;
    if (run === M.run) await P.skillsDue();
  };
  /* one after another, for anybody who's got more than one to pick */
  P.skillsDue = async () => {
    const run = M.run;
    while (run === M.run && G() && G().lv.due.length) if (!(await P.pickSkill(G().lv.due[0]))) return;
  };
  P.pickSkill = async n => {
    const g = G(),
      l = S.skillsAt(n);
    let cur = '';
    const h = UI.open({ title: '', icon: 'star', cls: 'night', veil: 'clear', w: 50, close: false, on: {} }),
      show = () =>
        h.set({
          title: WORDS.level.pickOne,
          icon: 'star',
          help: 'level',
          keep: 1,
          head: `<span class="plaque">${WORDS.level.level(n)}</span>`,
          html: `<p>${WORDS.level.pickSay}</p><div class="grid3 skills">${l
            .map(
              k =>
                `<button class="${cur === k ? 'on' : 'soft'}" data-a="see" data-v="${k}" aria-pressed="${cur === k}"><span class="skpic">${pic(D.SKILLS[k].pic, UI.fit1(D.SKILLS[k].pic, 22) * 1.6)}</span><b>${D.SKILLS[k].n}</b><small>${D.SKILLS[k].d}</small></button>`
            )
            .join('')}</div>`,
          foot: `<button data-a="go" ${cur ? '' : 'disabled'}>${WORDS.level.thatsMe}</button>`,
          on: {
            see(k) {
              cur = k;
              A.play('tap');
              show();
            },
            go() {
              if (!cur) return;
              S.pickSkill(g, cur);
              A.play('good');
              M.save();
              h.close(1);
            }
          }
        });
    show();
    return h.wait;
  };

  /* ---------- the page in the office: every rosette, and what's still to come. cur: the level you're reading about, or 'skills' ---------- */
  P.levelPage = (h, tabs, cur = S.level(G())) => {
    const g = G(),
      L = g.lv,
      got = cur <= L.n,
      picks = S.PICKS.includes(cur),
      one = () => {
        const o = opens(cur),
          sk = L.sk[cur],
          when =
            cur === 1
              ? WORDS.level.startHere
              : got
                ? L.up[cur]
                  ? WORDS.level.gotOn(P.h.day(L.up[cur]))
                  : WORDS.level.gotBefore
                : cur === L.n + 1 && S.levelNear(g) > 0.8
                  ? WORDS.level.almost
                  : WORDS.level.notYet,
          skill = !picks
            ? ''
            : sk
              ? line(D.SKILLS[sk].pic, D.SKILLS[sk].n, D.SKILLS[sk].d)
              : got
                ? line('star', WORDS.level.aSkill, WORDS.level.notChosen)
                : `<p class="soft-t">${WORDS.level.oneOf}</p>` +
                  S.skillsAt(cur)
                    .map(k => line(D.SKILLS[k].pic, D.SKILLS[k].n, ''))
                    .join('');
        return `<div><p class="big">${WORDS.level.level(cur)}</p><p class="soft-t">${when}</p></div>${got ? `<p>${D.LEVELSAY[cur]}</p>` : ''}${
          skill || o.length
            ? `<div>${skill}${o.length ? `<p class="soft-t">${got ? WORDS.level.opened : WORDS.level.opens}</p>${o.join('')}` : ''}</div>`
            : got
              ? ''
              : `<p>${WORDS.level.onlyRosette}</p>`
        }`;
      },
      /* what you've picked, and when there's another */
      skills = () => {
        const l = S.PICKS.filter(n => L.sk[n]),
          next = S.PICKS.find(n => n > L.n);
        return `<p class="big">${WORDS.level.skills}</p>${l.length ? `<div class="list">${l.map(n => P.h.row('see', n, D.SKILLS[L.sk[n]].n, '', '', { pic: D.SKILLS[L.sk[n]].pic, s: UI.fit1(D.SKILLS[L.sk[n]].pic, 18) })).join('')}</div>` : ''}<p class="soft-t">${
          L.due.length
            ? WORDS.level.pickTonight(L.due.length)
            : next
              ? l.length
                ? WORDS.level.nextSkill(next)
                : WORDS.level.firstSkill(next)
              : WORDS.level.noMoreSkills
        }</p>`;
      };
    h.set({
      title: WORDS.level.yourLevel,
      icon: 'star',
      help: 'level',
      keep: 1,
      html: `${tabs('level')}<div class="cols"><div class="rosettes">${[...Array(S.TOP)]
        .map(
          (_, i) =>
            `<button class="soft ${cur === i + 1 ? 'on' : ''}" data-a="see" data-v="${i + 1}" aria-label="${WORDS.level.level(i + 1)}">${pic((i < L.n ? 'ros' : 'rosoff') + (i + 1))}</button>`
        )
        .join(
          ''
        )}<button class="soft ${cur === 'skills' ? 'on' : ''}" data-a="see" data-v="skills" aria-label="${WORDS.level.skills}">${pic('star', 1.5)}</button></div><div class="gap">${cur === 'skills' ? skills() : one()}</div></div>`,
      foot: '',
      on: { see: v => P.levelPage(h, tabs, +v || v), tab: v => P.trophies(v, h) }
    });
  };

  /* ---------- good company: one more thing to say ----------
     Takes the place of a plain UI.talk. The extra question gets its answer, and then you still have to say something about whatever they came for.
     Calm, and the extra thing's a wiser one. Frazzled, and one of the ordinary answers comes out sharper than you meant (js/mug.js) */
  P.company = async (who, lines, opts, about, scene) => {
    const g = G(),
      run = M.run,
      m = S.wise(g, who, scene) || S.more(g, who, scene),
      cross = S.snappy(g, opts, scene),
      said = cross
        ? opts.map((o, i) => (i === cross.i ? [cross.t + ' ' + o[0], WORDS.mug.snappier, ...o.slice(2)] : o))
        : opts;
    /* what it costs comes before whatever they'd have said anyway */
    const sharp = async v => {
      if (cross && v === cross.i && run === M.run) await UI.talk(who, [[0, S.snapped(g, who)]], null, about);
      return v;
    };
    if (!m) return sharp(await UI.talk(who, lines, said, about));
    const base = said || [[WORDS.level.seeYou, '', 'soft']];
    const v = await UI.talk(who, lines, [...base, [m.you, m.wise ? WORDS.mug.wiser : WORDS.level.oneMore]], about);
    if (v < base.length || run !== M.run) return said ? sharp(v) : -1;
    m.wise ? S.wiseSaid(g, m) : S.moreSaid(g, m);
    if (g.min > LL.World.min) LL.World.min = g.min;
    A.play('yes');
    return sharp(await UI.talk(who, m.them, said, about));
  };

  /* ---------- good with pennies: what there is to pay by Sunday ---------- */
  P.pennies = () => {
    const g = G(),
      p = S.pennies(g);
    if (!p) return '';
    if (p.wait)
      return `<hr><div class="line2 tight">${pic('coin')}<span class="grow soft-t">${WORDS.level.onWednesday}</span></div>`;
    return `<hr><p class="big">${WORDS.level.untilSunday}</p>${
      p.l.length
        ? p.l
            .map(
              ([n, c]) =>
                `<div class="line2" style="min-height:1.3em"><span class="grow">${n}</span><span class="bad-t">${gbp(c)}</span></div>`
            )
            .join('') +
          `<div class="line2"><span class="grow ${p.left < 0 ? 'bad-t' : 'good-t'}">${p.left < 0 ? WORDS.level.short(gbp(-p.left)) : WORDS.level.leaves(gbp(p.left))}</span></div>`
        : `<p>${WORDS.level.nothingToPay}</p>`
    }`;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
