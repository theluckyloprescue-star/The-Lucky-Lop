/* The Lucky Lop: getting dressed. The wardrobe in the office, the photos on the board, the parcels, Denise's van at the gate
   on a Wednesday, and Eventually on the computer. The rules are in js/you.js, and the clothes are in words/wardrobe.js */
(LL => {
  const { Px, INK, WOOD, rnd } = LL,
    T = LL.T,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    C = LL.Close,
    M = LL.Main,
    P = LL.Panels,
    B = LL.Booth,
    S = globalThis.Sim,
    D = globalThis.LD,
    G = () => M.g;
  const { min, max, round, floor } = Math,
    keep = B.keep,
    id = k => k.split(':')[0];

  /* ---------- pictures ---------- */
  LL.P.shirt = () =>
    LL.thing(14, 13, p => {
      p.rect(3, 1, 8, 11, '#4a90bd');
      p.rect(0, 2, 14, 3, '#4a90bd');
      p.rect(1, 5, 2, 2, '#36719f');
      p.rect(11, 5, 2, 2, '#36719f');
      p.rect(3, 1, 8, 1, '#79b9dc');
      p.rect(5, 1, 4, 2, '#fff6df');
      p.rect(9, 3, 2, 9, '#36719f');
    });
  LL.P.parcel = () => T.cardbox();
  LL.P.appWear = () =>
    LL.thing(30, 30, p => {
      p.rect(1, 1, 28, 28, '#c77ab0');
      p.rect(2, 2, 26, 2, '#ffffff', 0.4);
      p.blit(LL.wearPic('stripe:red'), 4, 6);
    });
  for (const [k, c] of [
    ['star1', '#ffd400'],
    ['star0', '#d9c9a4']
  ])
    LL.P[k] = () =>
      LL.thing(11, 11, p => {
        p.rect(5, 1, 1, 9, c);
        p.rect(4, 3, 3, 5, c);
        p.rect(1, 4, 9, 2, c);
        p.rect(3, 5, 5, 3, c);
        p.rect(2, 8, 2, 1, c);
        p.rect(7, 8, 2, 1, c);
      });
  /* the name of a picture of one thing to wear, for UI.pic */
  const pic = k => {
    const n = 'wear_' + k;
    LL.P[n] = LL.P[n] || (() => LL.wearPic(k));
    return n;
  };
  /* you, wearing it, before it's yours */
  const onMe = k => {
    const l = G().me.look,
      look = { ...l, on: { ...l.on, [S.wearPart(k)]: k } },
      n = 'me_' + S.mark(LL.meKey(look));
    LL.P[n] = LL.P[n] || (() => LL.walker(LL.me(look), 'd', 0));
    return n;
  };
  /* the same, on a hanger or a hook. shape: only the shape of it */
  const hung = (k, shape) =>
    keep('h' + k + (shape ? 1 : 0), () => {
      const q = LL.wearPic(k, 0, shape),
        at = S.wearPart(k),
        up = at === 'top' || at === 'legs' ? 5 : at === 'feet' || at === 'wrist' ? 0 : 3,
        p = new Px(max(q.w, 14), q.h + up),
        c = p.w >> 1;
      if (up === 5) {
        p.rect(c - 1, 0, 3, 1, '#dfe3ee');
        p.rect(c + 1, 1, 1, 1, '#dfe3ee');
        p.rect(c, 2, 1, 4, '#dfe3ee');
      } else if (up) p.rect(c - 1, 0, 3, 4, '#e3b077');
      p.blit(q, (p.w - q.w) >> 1, up);
      return p;
    });

  /* ---------- the wardrobe, in the office. It fills up as you do ---------- */
  T.robe = own => {
    const p = new Px(52, 60),
      of = part => own.filter(k => S.wearPart(k) === part).map(k => LL.cut(k));
    /* a hat or two on the top */
    of('head')
      .slice(-2)
      .forEach((c, i) => {
        p.rect(8 + i * 20, 6, 14, 4, c.a[2]);
        p.rect(11 + i * 20, 3, 8, 4, c.a[3]);
        p.rect(8 + i * 20, 9, 14, 1, c.a[1]);
      });
    p.rect(1, 10, 50, 49, WOOD[2]);
    p.rect(1, 10, 50, 2, WOOD[4]);
    p.rect(1, 12, 3, 46, WOOD[3]);
    p.rect(48, 12, 3, 46, WOOD[1]);
    p.rect(5, 13, 42, 37, '#38221e');
    p.rect(5, 13, 42, 2, '#251614');
    p.rect(5, 16, 42, 1, '#c8ccd8');
    of('top')
      .slice(-8)
      .forEach((c, i) => {
        const x = 7 + i * 5,
          n = 16 + (c.len || 0);
        p.rect(x + 1, 15, 1, 3, '#c8ccd8');
        p.rect(x, 18, 4, n, c.a[2]);
        p.rect(x, 18, 1, n, c.a[3]);
        p.rect(x + 3, 18, 1, n, c.a[1]);
        if (c.f && c.b) for (let y = 21; y < 18 + n; y += 4) p.rect(x, y, 4, 2, c.b[3]);
        if (c.id === 'patch')
          for (let y = 0; y < n; y += 4)
            p.rect(
              x,
              18 + y,
              4,
              4,
              LL.DYE[['teal', 'mustard', 'purple', 'red', 'green', 'blue', 'cream'][(y / 4) % 7]][2]
            );
      });
    of('feet')
      .slice(-5)
      .forEach((c, i) => {
        p.rect(7 + i * 8, 46, 3, 4, c.a[2]);
        p.rect(11 + i * 8, 46, 3, 4, c.a[1]);
        p.rect(7 + i * 8, 46, 3, 1, c.a[3]);
      });
    p.rect(5, 50, 42, 7, WOOD[3]);
    p.rect(5, 50, 42, 1, WOOD[1]);
    p.rect(24, 53, 4, 1, WOOD[0]);
    return p.outline(INK);
  };
  /* the bottom left corner, well away from Ivy's bowl and hay */
  LL.ROBE = [39, 222];
  LL.myOffice = (g, put, spr, sc) => {
    const m = g.me;
    if (!m || (g.opening < 9 && g.day < 3)) return;
    const own = Object.keys(m.own);
    put(
      spr('robe' + own.length + (own[own.length - 1] || ''), () => T.robe(own)),
      LL.ROBE[0],
      LL.ROBE[1],
      LL.ROBE[1],
      24
    );
    sc.solids.push([0, LL.ROBE[1] - 50, LL.ROBE[0] + 26, 50]);
    /* your photos, pinned in the corner of the board. Until there are any, there's a gap */
    sc.items.push({
      c: spr('strip' + (m.strip ? JSON.stringify(m.strip) : ''), () => {
        const p = new Px(14, 41);
        if (m.strip) {
          p.rect(2, 3, 12, 38, '#111111', 0.25);
          p.blit(B.mini(m.strip), 1, 2);
        } else p.rect(1, 2, 12, 38, '#e8c899');
        p.oval(7, 2, 1.6, 1.6, '#ee4630');
        return p;
      }),
      x: 25,
      y: 49,
      z: 1.2
    });
    if (S.parcels(g).length)
      put(
        spr('parcel', () => T.cardbox()),
        290,
        248,
        248,
        12
      );
  };

  /* ---------- a mirror, with you in it ---------- */
  /* k: how much bigger than life. The biggest that fits */
  const size = (w, h) => max(1, min(floor(w / 26), floor(h / 55)));
  const glass = (x, q, look, dir, t, hop) => {
    const [X, Y, W1, H1] = q,
      k = size(W1, H1),
      blink = floor(t * 9) % 38 < 2 ? 1 : 0,
      d = dir === 'l' ? 'r' : dir,
      c = keep('g' + LL.meKey(look) + d + blink, () => LL.walker(LL.me(look), d, 0, '', 0, blink)).canvas(),
      w = c.width * k,
      h = c.height * k,
      x0 = X + round((W1 - w) / 2),
      y0 = Y + H1 - h - 3 - round(hop * 6);
    x.save();
    x.beginPath();
    x.rect(X, Y, W1, H1);
    x.clip();
    x.fillStyle = 'rgba(18,13,24,.22)';
    x.fillRect(X + round(W1 / 2) - 9 * k, Y + H1 - 7, 18 * k, 4);
    if (dir === 'l') {
      x.translate(x0 + w, y0);
      x.scale(-1, 1);
      x.drawImage(c, 0, 0, w, h);
    } else x.drawImage(c, x0, y0, w, h);
    x.restore();
    x.save();
    x.beginPath();
    x.rect(X, Y, W1, H1);
    x.clip();
    x.fillStyle = 'rgba(255,255,255,.13)';
    for (let i = 0; i < H1; i++) x.fillRect(X + round(W1 * 0.86) - (i >> 1), Y + i, 8, 1);
    x.restore();
  };
  const frame1 = (p, [X, Y, W1, H1], inside = ['#a9c3cf', '#bcd3dc', '#8d7a6a']) => {
    p.rect(X - 6, Y - 6, W1 + 12, H1 + 12, INK);
    p.rect(X - 4, Y - 4, W1 + 8, H1 + 8, WOOD[2]);
    p.rect(X - 4, Y - 4, W1 + 8, 2, WOOD[4]);
    p.rect(X - 4, Y - 4, 2, W1 ? H1 + 8 : 0, WOOD[3]);
    p.rect(X - 1, Y - 1, W1 + 2, H1 + 2, INK);
    p.rect(X, Y, W1, H1, inside[0]);
    for (let i = 0; i < W1; i += 16) p.rect(X + i, Y, 8, H1, inside[1]);
    p.rect(X, Y + H1 - 22, W1, 22, inside[2]);
    p.rect(X, Y + H1 - 22, W1, 1, '#f4ead2');
  };
  /* the size of the clothes on the rail: as big as fits, in whole pixels of the screen.
     rows: how many you can see at once. tag: room for a price under each of them. less: what else is in there */
  const fill = (cols, rows, tag, less = 0) => {
    const b = document.querySelector('#close .picks');
    if (!b) return;
    const d = UI.view.dpr,
      em = UI.f,
      l = [...b.querySelectorAll('canvas.th')],
      ps = l.map(c => hung(c.dataset.k, c.dataset.shape)),
      wide = max(22, ...ps.map(p => p.w)),
      high = max(18, ...ps.map(p => p.h)),
      w1 = (b.clientWidth - UI.p * 6 - (cols - 1) * UI.p * 2) / cols - em * 0.4 - UI.p * 4,
      h1 = (b.clientHeight - less - UI.p * 6) / rows - em * (tag ? 1.5 : 0.4) - UI.p * 6;
    b.style.setProperty('--k', max(1, floor(min(w1 / wide, h1 / high, UI.p * 3) * d)) / d + 'px');
    l.forEach((c, i) => {
      const p = ps[i];
      c.width = p.w;
      c.height = p.h;
      c.getContext('2d').drawImage(p.canvas(), 0, 0);
      c.style.setProperty('--w', p.w);
      c.style.setProperty('--h1', p.h);
    });
  };
  const cell = (k, on, under = '', shape = 0, cls = '') =>
    `<button class="sw pc hang ${on ? 'on' : ''} ${cls}" data-c="wear" data-v="${k}" aria-pressed="${on ? 'true' : 'false'}" aria-label="${UI.esc(S.wearName(k) + ', ' + S.wearDye(k))}"><canvas class="th" data-k="${k}"${shape ? ' data-shape="1"' : ''}></canvas>${under ? `<small>${under}</small>` : ''}</button>`;
  /* where the clothes go, on the right. The buttons start at px */
  const place = q =>
    `left:calc(${q.px} * var(--s))${q.top > 10 ? `;top:calc(${q.top} * var(--s));bottom:calc(${q.top} * var(--s))` : ''}`;
  const TURN = { d: 'r', r: 'u', u: 'l', l: 'd' };

  /* ---------- the wardrobe, open ---------- */
  const ROW = [
    ['top', () => WORDS.you.tops],
    ['legs', () => WORDS.you.legs],
    ['feet', () => WORDS.you.feet],
    ['head', () => WORDS.you.hats],
    ['neck', () => WORDS.you.neck],
    ['wrist', () => WORDS.you.wrist]
  ];
  const room = (w, h) => {
    const top = max(10, round((h - 300) / 2)),
      W1 = w < 500 ? 104 : w > 620 && h > 316 ? 150 : 124,
      X = w < 500 ? 14 : 24;
    /* the button to turn round goes underneath. On a phone there's only just room for both */
    return {
      glass: h < 290 ? [X, 9, W1, h - 47] : [X, top + 6, W1, h - top * 2 - 42],
      px: X + W1 + (w < 500 ? 14 : 24),
      top
    };
  };
  const wall = (w, h, q, g) => {
    const fit = !!g.own.fitout,
      paint = LL.PAINT[(g.style || {}).room || 'sage'];
    return keep(`robe${w}x${h}${fit}${(g.style || {}).room || ''}`, () => {
      const p = new Px(w, h),
        fy = q.glass[1] + q.glass[3] + 1;
      if (fit) {
        p.rect(0, 0, w, fy, paint[2]);
        for (let x = 0; x < w; x += 24) p.rect(x, 0, 12, fy, paint[3], 0.4);
      } else LL.planks(p, 0, 0, w, fy, WOOD, 1, 11);
      p.rect(0, fy - 7, w, 7, '#f4ead2');
      p.rect(0, fy - 1, w, 1, '#b9a583');
      LL.planks(p, 0, fy, w, h - fy, ['#6b4a3a', '#8b6248', '#a87a58', '#bd9069'], 0, 13);
      const [X, Y, W1, H1] = q.glass;
      p.rect(X - 2, Y + H1 + 4, W1 + 4, 5, '#000000', 0.2);
      frame1(p, q.glass);
      /* the wardrobe's own back and sides, behind the rail */
      p.rect(q.px - 9, 0, w - q.px + 9, h, INK);
      p.rect(q.px - 7, 0, w - q.px + 7, h, WOOD[2]);
      p.rect(q.px - 7, 0, 3, h, WOOD[4]);
      p.rect(q.px - 1, 0, w, h, '#38221e');
      for (let x = q.px + 20; x < w; x += 34) p.rect(x, 0, 1, h, '#2a1815');
      return p;
    });
  };
  const when = d => P.h.low(P.h.day(d).replace(/^\w+, /, ''));
  const whence = (g, k) => {
    const [d, f] = g.me.own[k];
    return !f
      ? WORDS.you.youHadThis
      : f === 'van'
        ? WORDS.you.fromTheVan(when(d))
        : f === 'web'
          ? WORDS.you.fromEventually(when(d))
          : f === 'homes'
            ? WORDS.you.fromTheFamilies(when(d))
            : f === 'level'
              ? WORDS.level.earnedOn(when(d))
              : f === 'dug'
                ? WORDS.you.dugUp(when(d))
                : WORDS.you.fromSomebody(S.nm(f), when(d));
  };
  P.robe = (part, then) => {
    const g = G(),
      m = g.me;
    let tab = part || 'top',
      dir = 'd',
      hop = 0,
      cur = m.look.on[tab];
    const label = () => {
      if (!cur) return `<p>${WORDS.you.nothingOn}</p>`;
      const r = S.rares(g).find(x => x.k === cur && !x.got);
      return r
        ? `<p><b>${WORDS.you.notYoursYet}</b></p><p>${D.WEAR[id(cur)].tag}. ${WORDS.you.soFar(r.have, r.need)}</p>`
        : `<p><b>${S.wearName(cur)}</b> <i>${P.h.cap(S.wearDye(cur))}. ${whence(g, cur)}.</i></p><p>${S.wearSay(cur)}</p>`;
    };
    const html = () =>
      `<div class="booth robe" style="${place(scene.q)}"><div class="tabs">${ROW.filter(
        ([k]) => k !== 'wrist' || S.rack(g, k).length
      )
        .map(([k, n]) => `<button class="${k === tab ? 'on' : ''}" data-c="tab" data-v="${k}">${n()}</button>`)
        .join('')}</div><div class="picks" data-t="${tab}"><div class="many pics hung" style="--n:5">${S.rack(g, tab)
        .map(x =>
          x.got
            ? cell(x.k, m.look.on[tab] === x.k, '', 0, m.own[x.k][1] && !m.own[x.k][2] ? 'new' : '')
            : cell(x.k, cur === x.k, `${x.have}/${x.need}`, 1, 'far')
        )
        .join(
          ''
        )}</div></div><div class="msg tag">${label()}</div><div class="go">${C.btn('shut', WORDS.you.shutTheDoors, 'soft')}${C.btn('photos', m.strip ? WORDS.you.newPhotos : WORDS.you.firstPhotos, 'soft')}${S.canBare(tab) && m.look.on[tab] ? C.btn('off', WORDS.you.takeItOff) : ''}</div></div><div class="under" style="left:calc(${scene.q.glass[0]} * var(--s));width:calc(${scene.q.glass[2]} * var(--s))">${C.btn('turn', WORDS.you.turnRound, 'soft')}</div>`;
    const ui = () => {
      const b = document.querySelector('#close .picks'),
        at = b && b.dataset.t === tab ? b.scrollTop : 0;
      C.ui(html());
      const n = document.querySelector('#close .picks');
      if (n) n.scrollTop = at;
    };
    const leave = then2 => {
      A.play('door');
      M.look = m.look;
      W.me(M.look);
      C.close(() => W.refresh()).then(ok => {
        if (!ok) return;
        M.save();
        (then2 || then || (() => {}))();
      });
    };
    const scene = {
      id: 'robe',
      help: 'wear',
      cls: 'inbooth',
      q: room(W.view.w, W.view.h),
      ui: () => html(),
      pics: () => fill(5, 2),
      back: () => leave(),
      up: (x, y, tap) => {
        const [X, Y, W1, H1] = scene.q.glass;
        if (tap && x > X && x < X + W1 && y > Y && y < Y + H1) scene.on.turn();
      },
      on: {
        shut: () => leave(),
        photos: () => leave(() => B.again()),
        turn() {
          dir = TURN[dir];
          hop = 0.4;
        },
        tab(v) {
          tab = v;
          cur = m.look.on[tab];
          ui();
        },
        off() {
          S.takeOff(g, tab);
          cur = '';
          hop = 1;
          ui();
        },
        wear(v) {
          cur = v;
          if (S.owns(g, v)) {
            if (m.look.on[tab] === v && S.canBare(tab)) {
              S.takeOff(g, tab);
              cur = '';
            } else S.putOn(g, v);
            m.own[v][2] = 1;
            hop = 1;
          }
          ui();
        }
      },
      draw(x, w, h, t, dt) {
        const q = (scene.q = room(w, h));
        hop = max(0, hop - dt * 5);
        x.drawImage(wall(w, h, q, g).canvas(), 0, 0);
        glass(x, q.glass, m.look, dir, t, UI.set.calm ? 0 : hop);
        C.lamp = 1;
      }
    };
    A.play('door');
    return C.open(scene);
  };

  /* ---------- something new. how: who it's from, 'homes' or 'web' ---------- */
  P.wearCard = (k, how) => {
    const g = G(),
      r = D.WEAR[id(k)].rare || D.WEAR[id(k)].found;
    A.play(r ? 'trophy' : 'good');
    const h = UI.open({
      title: S.wearName(k),
      icon: 'shirt',
      w: 36,
      stay: 1,
      html: `<div class="cols"><div class="fix mid"><div class="gotone ${r ? 'rare' : ''}">${UI.pic(pic(k), 3)}</div></div><div class="gap"><p class="big">${how === 'homes' ? WORDS.you.theFamiliesCard : how === 'web' ? WORDS.you.itCame(S.wearMany(k)) : how === 'dug' ? WORDS.you.youDugItUp : how === 'level' ? WORDS.level.earned : WORDS.you.fromNm(S.nm(how))}</p><p>${S.wearSay(k)}</p><p class="soft-t">${WORDS.you.itIsInTheWardrobe(S.wearMany(k))}</p></div></div>`,
      foot:
        P.h.btn('close', WORDS.you.hangItUp(S.wearMany(k)), '', 'soft') +
        P.h.btn('on', WORDS.you.putItOn(S.wearMany(k))),
      on: {
        on() {
          S.putOn(g, k);
          g.me.own[k][2] = 1;
          M.look = g.me.look;
          W.me(M.look);
          h.close();
        }
      },
      done() {
        W.refresh();
        M.save();
      }
    });
    return h.wait;
  };
  P.parcel = async () => {
    const g = G(),
      p = S.unwrap(g);
    if (!p) return;
    A.play('page');
    W.refresh();
    await P.wearCard(p.k, p.from);
  };

  /* ---------- the photos on the board ---------- */
  const row = l => {
    const n = 'row' + S.mark(JSON.stringify(l));
    LL.P[n] =
      LL.P[n] ||
      (() => {
        const p = new Px(213, 58);
        p.rect(0, 0, 213, 58, '#fffef8');
        l.forEach((q, i) => p.blit(B.photo(q), 4 + i * 52, 4));
        return p.outline('#b9a880');
      });
    return n;
  };
  P.myStrip = async () => {
    const g = G(),
      m = g.me;
    if (!m.strip) {
      const v = await UI.ask(
        WORDS.you.theresAGap,
        WORDS.you.theBoothIsAt,
        [[WORDS.you.goAndGetThem], [WORDS.you.notToday, '', 'soft']],
        { icon: 'photo' }
      );
      return v === 0 ? B.again() : null;
    }
    const h = UI.open({
      title: WORDS.you.yourPhotos,
      icon: 'photo',
      w: 40,
      stay: 1,
      html: `<div class="mid mystrip">${UI.pic(row(m.strip), UI.short ? 1.4 : 1.6)}</div><label class="onback"><span>${WORDS.you.onTheBack}</span><input type="text" maxlength="${S.NAMELONG}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${UI.esc(m.name)}"></label>`,
      foot:
        P.h.btn('again', WORDS.you.newPhotos, '', 'soft') +
        '<span class="grow"></span>' +
        P.h.btn('close', WORDS.you.pinThemBack),
      on: {
        again() {
          h.next = 1;
          h.close();
        }
      },
      done() {
        M.save();
        if (h.next) B.again();
      }
    });
    B.typing(h.pan.querySelector('input'), WORDS.you.onTheBack, v => (m.name = v));
  };
  /* one photo, for the list of your rescues: the first one, where you're sitting up straight */
  LL.passport = m => {
    if (!m || !m.strip) return '';
    const n = 'pass' + S.mark(JSON.stringify(m.strip[0]));
    LL.P[n] =
      LL.P[n] ||
      (() => {
        const p = new Px(52, 54);
        p.rect(0, 0, 52, 54, '#fffef8');
        p.blit(B.photo(m.strip[0]), 2, 2);
        return p.outline('#b9a880');
      });
    return n;
  };
  /* the first page of the scrapbook: your strip stuck in, and your name. A phone's page isn't tall enough for all four, so there it's been cut in half */
  P.firstPage = g => {
    const m = g.me,
      cut = UI.short ? [0, 1] : [2],
      print = half => {
        const n = 'strip' + half + S.mark(JSON.stringify(m.first));
        LL.P[n] =
          LL.P[n] ||
          (() => {
            const s = B.strip(m.first);
            if (half > 1) return s;
            const p = new Px(56, 110);
            p.blit(s, 0, half ? -107 : 0);
            return p;
          });
        return `<span class="print" style="--tilt:${half ? 0.8 : -1.2}deg;--tape:${half ? -6 : 5}deg">${UI.pic(n)}</span>`;
      };
    return `<div class="page1 ${UI.short ? 'halves' : ''}"><div class="strips">${cut.map(print).join('')}</div><div><p class="ink big">${m.name ? UI.esc(m.name) : WORDS.you.noNameYet}</p><p class="ink">${m.began ? WORDS.you.takenOn(P.h.day(m.began)) : WORDS.you.theDayYouStarted}</p></div></div>`;
  };

  /* ---------- Denise's van ---------- */
  /* parked by the gate, 80 x 60 */
  T.van = () =>
    LL.thing(82, 62, p => {
      const Y = 14;
      /* the cone on the roof. It's staying */
      for (let i = 0; i < 9; i++) p.rect(64 + (i >> 1), 6 + i, 10 - (i >> 1) * 2, 1, i % 2 ? '#d9934a' : '#f0b870');
      p.oval(69, 5, 5.4, 3.6, '#fff6df');
      p.oval(69, 3, 3.6, 2.6, '#ffd3e3');
      p.rect(68, 0, 2, 2, '#ee4630');
      p.rect(4, Y + 1, 74, 34, '#fff6df');
      p.rect(2, Y + 8, 4, 27, '#fff6df');
      p.rect(4, Y, 74, 2, '#ffffff');
      for (let x = 2; x < 78; x++) p.rect(x, Y + 22 + (floor(x / 4) % 2), 1, 14, x < 76 ? '#f3a6c4' : '#d977a2');
      p.rect(2, Y + 33, 76, 3, '#c25f8d');
      /* the cab */
      p.rect(5, Y + 5, 12, 13, INK);
      p.rect(6, Y + 6, 10, 11, '#8fd6f5');
      p.rect(7, Y + 7, 3, 9, '#d3f0fb');
      p.rect(2, Y + 26, 3, 4, '#ffd400');
      /* the hatch, and what's hanging in it */
      p.rect(22, Y + 4, 36, 18, INK);
      p.rect(23, Y + 5, 34, 16, '#3a2540');
      ['red', 'teal', 'mustard', 'blue', 'purple', 'green'].forEach((c, i) => {
        p.rect(25 + i * 5, Y + 9, 4, 10, LL.DYE[c][2]);
        p.rect(25 + i * 5, Y + 9, 1, 10, LL.DYE[c][3]);
      });
      p.rect(20, Y + 21, 40, 2, '#a3683c');
      for (let i = 0; i < 10; i++) {
        p.rect(20 + i * 4, Y + 1, 4, 6, i % 2 ? '#fff6df' : '#ee4630');
        p.rect(20 + i * 4 + 1, Y + 7, 2, 1, i % 2 ? '#fff6df' : '#ee4630');
      }
      LL.text(p, WORDS.you.vanSign, 19, Y + 24, '#ffffff');
      for (const x of [16, 62]) {
        p.oval(x, Y + 38, 7, 7, '#23202b');
        p.oval(x, Y + 38, 3.4, 3.4, '#b7bccd');
        p.oval(x, Y + 38, 1.4, 1.4, '#737894');
      }
    });
  let van = 0;
  LL.VANAT = [68, 172];
  LL.myYard = (g, put, spr, sc) => {
    if (!g.me || !van || LL.Main.only) return;
    put(
      spr('denisevan', () => T.van()),
      LL.VANAT[0],
      LL.VANAT[1],
      LL.VANAT[1],
      34
    );
    sc.solids.push([LL.VANAT[0] - 38, LL.VANAT[1] - 14, 76, 14]);
  };
  /* she's there first thing, and she goes at five, when you're looking the other way */
  P.vanTick = now => {
    const g = G();
    if (!g || !g.me) return;
    const here = S.vanHere(g) ? 1 : 0;
    /* a new day, or a rescue that's just been opened: the yard's about to be drawn anyway */
    if (now) return void (van = here);
    if (here !== van) {
      const s = W.scene;
      if (s && s.id === 'yard' && W.cam.x < 150 && W.cam.y < 230) return;
      van = here;
      if (s && s.id === 'yard') W.refresh();
    }
    const n = W.npc('denise');
    if (van && !n) {
      const q = W.person('denise', D.PEOPLE.denise, 98, 186);
      q.dir = 'd';
      q.k = 'denise';
      q.label = WORDS.you.lookAtTheRail;
      q.box = [LL.VANAT[0] - 38, LL.VANAT[1] - 24, 76, 22];
      q.chat = () => P.van();
    } else if (!van && n) W.gone('denise');
  };

  /* on a tablet there's room for two rows */
  const big = () => UI.view.h > 620;
  const stall = (w, h) => {
    const top = max(0, round((h - 330) / 2)),
      tight = w < 500,
      W1 = tight ? 76 : w > 620 && h > 316 ? 116 : 94,
      H1 = min(h - 34, 240 + (h > 330 ? 40 : 0)) - 20,
      hatch = tight ? 100 : 126,
      X = hatch + (tight ? 22 : 34);
    return { glass: [X, h - H1 - 14 - (h > 330 ? 20 : 0), W1, H1], hatch, px: X + W1 + (tight ? 12 : 18), top };
  };
  const awning = H =>
    keep('awn' + H, () => {
      const n = Math.ceil((H + 18) / 14),
        p = new Px(n * 14 + 2, 34);
      for (let i = 0; i < n; i++) {
        const c = i % 2 ? '#fff6df' : '#ee4630';
        p.rect(1 + i * 14, 3, 14, 23, c);
        p.oval(8 + i * 14 - 0.5, 26, 6.6, 5, c);
        p.rect(1 + i * 14, 3, 14, 2, '#ffffff', 0.4);
        p.rect(1 + i * 14, 20, 14, 1, '#000000', 0.12);
      }
      p.rect(1, 1, n * 14, 2, INK);
      return p.outline(INK);
    });
  const side = (w, h, q) =>
    keep(`van${w}x${h}`, () => {
      const p = new Px(w, h),
        H = q.hatch,
        gy = h - 26;
      p.rect(0, 0, w, h, '#74b155');
      for (let i = 0; i < 120; i++)
        p.rect(rnd(i, 1, 7) * w, gy + rnd(i, 2, 7) * 26, 3, 1, i % 2 ? '#5f9a4a' : '#8ccb5d');
      p.rect(0, 0, w, gy + 6, INK);
      p.rect(0, 0, w, gy + 4, '#fff6df');
      for (let x = 0; x < w; x++) {
        const y = 150 + round(Math.sin(x / 11) * 4);
        p.rect(x, y, 1, gy + 4 - y, '#f3a6c4');
        p.rect(x, y, 1, 3, '#ffd3e3');
      }
      p.rect(0, gy - 6, w, 10, '#c25f8d');
      /* where the prices of the lollies were. She never got the last ones off */
      for (const [x, c] of [
        [18, '#ee4630'],
        [40, '#5fc0e8'],
        [62, '#ffd400']
      ]) {
        p.rect(x, 178, 12, 20, '#fff6df');
        p.rect(x + 2, 180, 8, 11, c);
        p.rect(x + 3, 181, 2, 8, '#ffffff', 0.5);
        p.rect(x + 5, 191, 2, 6, '#d9b26a');
      }
      p.rect(80, 178, 10, 3, '#fff6df');
      p.rect(80, 184, 7, 2, '#fff6df');
      /* the hatch */
      p.rect(8, 30, H + 8, 112, INK);
      p.rect(10, 32, H + 4, 108, '#4a3350');
      for (let y = 0; y < 2; y++) {
        p.rect(10, 62 + y * 34, H + 4, 3, WOOD[2]);
        for (let i = 0; i < H / 14; i++) {
          const c =
            LL.DYE[['red', 'teal', 'mustard', 'blue', 'cream', 'green', 'purple', 'rust', 'pink'][(i * 2 + y * 5) % 9]];
          for (let j = 0; j < 3; j++) p.rect(12 + i * 14, 50 + y * 34 + j * 4, 12, 4, c[3 - j]);
        }
      }
      p.rect(4, 140, H + 16, 6, WOOD[3]);
      p.rect(4, 140, H + 16, 1, WOOD[4]);
      p.rect(4, 146, H + 16, 2, WOOD[1]);
      frame1(p, q.glass, ['#bfe0ee', '#d3ecf5', '#7fb35f']);
      return p;
    });
  P.van = async () => {
    const g = G(),
      m = g.me,
      hi = S.vanHello(g);
    if (hi && hi.length > 1) {
      const run = M.run;
      await UI.talk('denise', hi, null, { why: WORDS.you.sheDoesClothes });
      if (run !== M.run) return;
    }
    let cur = '',
      say = hi && hi.length === 1 ? hi[0] : S.rail(g).length ? WORDS.you.tryAnything : S.vanSay(g, 'bare'),
      dir = 'd',
      hop = 0,
      bought = 0,
      talk = 1.6;
    const look = () => (cur ? { ...m.look, on: { ...m.look.on, [S.wearPart(cur)]: cur } } : m.look),
      item = () => S.rail(g).find(x => x.k === cur);
    const html = () => {
      const x = item();
      return `<div class="booth van" style="${place(scene.q)}"><div class="msg says"><b>Denise</b><span aria-live="polite">${UI.esc(say)}</span></div><div class="picks"><div class="many pics hung" style="--n:${big() ? 3 : 5}">${S.rail(
        g
      )
        .map(x =>
          cell(x.k, cur === x.k, x.got ? WORDS.you.yours : UI.gbp(x.price), 0, x.got ? 'far' : x.cheap ? 'cheap' : '')
        )
        .join(
          ''
        )}</div><div class="about">${x ? `<b>${S.wearName(cur)}</b> <i>${P.h.cap(S.wearDye(cur))}</i><span>${x.cheap && !x.got ? WORDS.you.wasFull(UI.gbp(x.full), S.railWhy(g, cur), S.wearMany(cur)) : S.wearSay(cur)}</span>` : `<i>${WORDS.you.youHave(UI.gbp(g.cash))}</i>`}</div></div><div class="go">${C.btn('bye', WORDS.you.leaveHer, 'soft')}${x && !x.got ? C.btn('buy', WORDS.you.buyIt(UI.gbp(x.price), S.wearMany(cur)), g.cash < x.price ? 'off' : 'red') : ''}</div></div>`;
    };
    const ui = () => C.ui(html());
    const tell = t => {
      say = t;
      talk = 1.6;
    };
    const leave = () => {
      M.look = m.look;
      W.me(M.look);
      C.close(() => W.refresh()).then(ok => {
        if (!ok) return;
        if (!bought) UI.toast(S.vanSay(g, 'bye'), { pic: 'shirt' });
        M.save();
      });
    };
    const scene = {
      id: 'van',
      help: 'wear',
      cls: 'inbooth',
      q: stall(W.view.w, W.view.h),
      ui: () => html(),
      pics: () => fill(...(big() ? [3, 2, 1, UI.f * 3.4] : [5, 1, 1, UI.f * 2.8])),
      back: () => leave(),
      up: (x, y, tap) => {
        const [X, Y, W1, H1] = scene.q.glass;
        if (tap && x > X && x < X + W1 && y > Y && y < Y + H1) {
          dir = TURN[dir];
          hop = 0.4;
        }
      },
      on: {
        bye: () => leave(),
        wear(v) {
          if (v === cur) cur = '';
          else {
            cur = v;
            hop = 1;
            dir = 'd';
            if (!item().got) tell(S.vanSay(g, 'on', v));
          }
          ui();
        },
        buy() {
          const x = item();
          if (!S.buyVan(g, cur)) {
            A.play('no');
            tell(S.vanSay(g, 'short', cur));
          } else {
            A.play('spend');
            S.putOn(g, x.k);
            m.own[x.k][2] = 1;
            hop = 1;
            bought = 1;
            tell(S.vanSay(g, 'sold', x.k));
          }
          ui();
        }
      },
      draw(x, w, h, t, dt) {
        const q = (scene.q = stall(w, h));
        hop = max(0, hop - dt * 5);
        talk = max(0, talk - dt);
        x.drawImage(side(w, h, q).canvas(), 0, 0);
        /* Denise, in the hatch */
        const mouth = talk > 0 ? [0, 1, 2, 1][floor(t * 9) % 4] : 0,
          f = keep('den' + mouth + (floor(t * 9) % 41 < 2 ? 1 : 0), () =>
            LL.face(LL.who('denise'), mouth, floor(t * 9) % 41 < 2 ? 1 : 0, '')
          ).canvas(),
          k = q.hatch < 120 ? 1.5 : 2;
        x.save();
        x.beginPath();
        x.rect(10, 40, q.hatch + 4, 100);
        x.clip();
        x.drawImage(f, 12 + round((q.hatch - 60 * k) / 2), 140 - 56 * k, 60 * k, 60 * k);
        x.restore();
        /* the awning's in front of her */
        x.drawImage(awning(q.hatch).canvas(), 1, 11);
        glass(x, q.glass, look(), dir, t, UI.set.calm ? 0 : hop);
        C.lamp = 2;
      }
    };
    A.play('cone');
    return C.open(scene);
  };

  /* ---------- Eventually ---------- */
  /* when they'll have it in again */
  const next = v => D.SEASONS[D.WEAR[v].se[0]];
  const stars = n => [0, 1, 2, 3, 4].map(i => UI.pic(i < n ? 'star1' : 'star0', 1)).join('');
  P.eventually = page => {
    const g = G(),
      { btn } = P.h;
    const list = keep =>
      page(
        WORDS.you.eventuallySays,
        'shirt',
        `<div class="shelf1">${S.shelf(g)
          .map(x => {
            const k = (x.l.find(c => !c.got && !c.way) || x.l[0]).k,
              left = x.l.filter(c => !c.got).length;
            return `<button class="soft ${x.now ? '' : 'dim'}" data-a="see" data-v="${x.id}"><i class="hold">${UI.pic(pic(k), UI.short ? 1.5 : 2)}</i><span>${S.wearName(k)}</span><b>${!left ? WORDS.you.yours : x.now ? UI.gbp(x.price) : WORDS.you.inSeason(next(x.id))}</b></button>`;
          })
          .join('')}</div>`,
        {
          see(v) {
            A.play('page');
            one(v);
          }
        },
        '',
        keep
      );
    const one = (v, c) => {
      const x = S.shelf(g).find(q => q.id === v),
        sel = x.l.find(q => q.k === c) || x.l.find(q => !q.got && !q.way) || x.l[0],
        [n, says] = D.REVIEWS[v],
        no = sel.got
          ? WORDS.you.yours
          : sel.way
            ? WORDS.you.onItsWay
            : !x.now
              ? WORDS.you.backInThe(next(v))
              : g.cash < x.price
                ? WORDS.you.notEnough
                : '';
      page(
        S.wearName(sel.k),
        'shirt',
        `<div class="cols"><div class="fix two1"><div class="gotone">${UI.pic(pic(sel.k), 3)}</div><div class="gotone me1">${UI.pic(onMe(sel.k), 2)}</div></div><div class="gap"><p>${S.wearSay(sel.k)}</p><div class="dyes">${x.l.map(q => `<button class="soft ${q.k === sel.k ? 'on' : ''}" data-a="dye" data-v="${q.k}" aria-label="${S.wearDye(q.k)}"><i style="background:${LL.DYE[q.k.split(':')[1]][2]}"></i>${q.got ? UI.pic('tick', 1) : ''}</button>`).join('')}<span>${P.h.cap(S.wearDye(sel.k))}</span></div><div class="card rev"><span class="stars">${stars(n)}</span><p>"${says}"</p></div></div></div>`,
        {
          desk: () => list(1),
          dye: q => one(v, q),
          order() {
            if (!S.orderWear(g, sel.k)) return;
            A.play('spend');
            UI.toast(WORDS.you.ordered, { pic: 'parcel', cls: 'good' });
            M.save();
            one(v, sel.k);
          }
        },
        no
          ? `<span class="soft-t">${no}</span>`
          : P.h.leaves(x.price) + btn('order', WORDS.you.orderIt(UI.gbp(x.price), S.wearMany(sel.k)), '', 'red')
      );
    };
    list();
  };

  /* ---------- what you can tap ---------- */
  P.youSpots = (g, add) => {
    const m = g.me;
    if (!m || (g.opening < 9 && g.day < 3)) return;
    add({
      id: 'robe',
      at: [LL.ROBE[0] + 5, LL.ROBE[1] + 13],
      r: 26,
      box: [LL.ROBE[0] - 24, LL.ROBE[1] - 56, 48, 56],
      label: WORDS.you.theWardrobe,
      icon: 'shirt',
      do: () => P.robe()
    });
    add({
      id: 'strip',
      at: [112, 152],
      r: 12,
      soft: 1,
      tiny: 1,
      box: [25, 49, 14, 41],
      label: m.strip ? WORDS.you.yourPhotos : WORDS.you.theGap,
      icon: 'photo',
      do: P.myStrip
    });
    if (S.parcels(g).length)
      add({
        id: 'parcel',
        at: [288, 240],
        r: 26,
        first: 1,
        label: WORDS.you.openTheParcel,
        icon: 'parcel',
        cls: 'red',
        do: P.parcel
      });
  };
  /* ---------- what's happened ---------- */
  LL.YOUNEWS = {
    wear: async e => {
      const run = M.run;
      await M.quiet();
      if (run === M.run) P.wearCard(e.w, e.from);
    },
    booth: async () => {
      const run = M.run;
      await M.quiet();
      if (run === M.run) B.again();
    },
    parcel: e => {
      W.refresh();
      UI.toast(e.late === undefined ? WORDS.you.parcelByTheDoor : WORDS.you.keithHasHadIt(D.WEEK[e.late]), {
        pic: 'parcel',
        sound: 'knock',
        cls: 'good',
        ms: 4200
      });
    },
    van: e =>
      UI.toast(e.first ? WORDS.you.aTuneInTheLane : WORDS.you.vanIsHere, { pic: 'shirt', sound: 'cone', ms: 4200 })
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
