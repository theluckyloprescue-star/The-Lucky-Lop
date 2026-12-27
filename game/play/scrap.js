/* The Lucky Lop: the scrapbook. Everybody who found a home, the photos you took, and the small things you noticed */
(LL => {
  const { Px, thing, WOOD, INK } = LL,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    K = LL.K,
    { min, max, ceil } = Math,
    G = () => M.g,
    pic = UI.pic;
  LL.T.scrapt = () =>
    thing(48, 32, p => {
      p.rect(4, 14, 3, 16, WOOD[1]);
      p.rect(41, 14, 3, 16, WOOD[1]);
      p.rect(2, 9, 44, 6, WOOD[2]);
      p.rect(2, 9, 44, 1, WOOD[4]);
      p.rect(10, 3, 13, 9, '#fffaf0');
      p.rect(24, 3, 13, 9, '#fffaf0');
      p.rect(9, 11, 29, 2, '#a93325');
      p.rect(23, 3, 1, 9, '#cbb88f');
      p.rect(12, 5, 5, 4, '#8fd6f5');
      p.rect(18, 7, 4, 1, '#b9a583');
      p.rect(26, 5, 4, 1, '#b9a583');
      p.rect(31, 5, 5, 5, '#b9e0a5');
    });
  const COAT = c =>
      c === 'ivy'
        ? c
        : { ear: 'lop', body: 'agouti', head: 'agouti', ears: 'brown', chest: 'fawn', feet: 'fawn', fur: 1 },
    bun =
      (coat, pose, k = 0.62) =>
      () =>
        LL.rabbit(COAT(coat), pose, k),
    man = k => () => {
      const q = LL.walker(LL.who(k), 'd', 0, '', 0, 0),
        o = new Px(q.w, 26);
      for (let y = 0; y < 26; y++)
        for (let x = 0; x < q.w; x++) {
          const i = (y * q.w + x) * 4;
          if (q.d[i + 3] > 80) o.set(x, y, '#' + [0, 1, 2].map(n => q.d[i + n].toString(16).padStart(2, '0')).join(''));
        }
      return o;
    };
  const ICON = {
    deliv: () => LL.bale(),
    dig: K.hole,
    spoon: K.spoon,
    glove: K.glove,
    wave: man('femi'),
    tea: K.mug,
    rhub: man('keith'),
    spar: K.sparrow,
    kseat: man('keith'),
    roof: bun('brown', 'stand'),
    towel: K.towel,
    duck: K.duck,
    snow: () => K.snowr(),
    prints: K.mound,
    nose: () => LL.butterfly('#ff8fb0'),
    robin: K.robin,
    balloon: K.balloon,
    icevan: K.lolly,
    apple: K.apple,
    leaves: () => K.leaves(2),
    noses: bun('brown', 'side'),
    snap: () => LL.P.photo(),
    news: man('mum'),
    hat: K.hat,
    snails: K.snail,
    web: () => {
      const p = new Px(36, 28);
      p.rect(0, 0, 36, 28, '#4a6b8f');
      p.blit(K.web(), 1, 1);
      return p;
    },
    drawing: K.drawing,
    lamb: K.lamb,
    mug: K.mug,
    sunfl: K.sunfl,
    bees: K.bee,
    ringer: () => K.bbird(1),
    cat: K.cat,
    brave: bun('brown', 'front'),
    pillow: bun('brown', 'flop'),
    hedg: K.hoglet,
    kite: K.kite,
    bats: () => K.bat(1),
    nest: () => K.tit(),
    dog: K.dog,
    hen: K.hen,
    swallow: () => K.swift(1),
    smell: man('teacher'),
    proud: man('nora'),
    sunp: bun('ivy', 'flop', 0.7),
    geese: () => K.goose(1)
  };
  for (const k in ICON) LL.P['mo_' + k] = ICON[k];
  LL.P.scrap = () => {
    const q = LL.T.scrapt(),
      o = new Px(34, 15);
    for (let y = 0; y < 15; y++)
      for (let x = 0; x < 34; x++) {
        const i = ((y + 1) * q.w + x + 7) * 4;
        if (q.d[i + 3] > 80) o.set(x, y, '#' + [0, 1, 2].map(n => q.d[i + n].toString(16).padStart(2, '0')).join(''));
      }
    return o;
  };
  /* a photo: somebody, somewhere, with a white edge */
  const POSE = { binky: 'hop1', flop: 'flop', ivy: 'front', thump: 'side' },
    BACK = ['sky', 'pink', 'leaf', 'sun'],
    photo = (r, pose, s = 0.9) =>
      `<span class="pola"><i class="${BACK[(r.name || '').length % 4]}">${UI.bunny({ id: r.id, coat: r.coat, name: r.name }, pose, s)}</i></span>`;
  const grp = x => {
    const k = 'grp' + G().seed + '_' + x.day;
    if (!LL.P[k]) LL.P[k] = () => LL.groupPic(x, 150, 96, 1);
    return k;
  };
  const NP = 8;
  let last = {};
  P.scrap = (tab = 'home') => {
    const g = G(),
      gone = [...g.gone].reverse(),
      ph = [...(g.shots || []), ...(g.group || []).map(x => ({ ...x, all: 1 }))].sort((a, b) => b.day - a.day),
      mo = Object.entries(S.mom(g).seen)
        .filter(([k]) => D.MOM[k])
        .sort((a, b) => b[1].d - a[1].d),
      L = { home: gone, photo: ph, seen: mo };
    let at = 0,
      cur = null;
    const { btn, day, cap, low } = P.h;
    const h = UI.open({ title: WORDS.scrap.theScrapbook, icon: 'scrap', w: 54, html: '', on: {} });
    const fam = r => (D.FAMILIES[r.fam] ? D.FAMILIES[r.fam][0].replace(/^The /, 'the ') : WORDS.scrap.aGoodFamily);
    const card = (x, i) =>
      tab === 'home'
        ? `<button class="soft shot" data-a="pick" data-v="${i}">${photo(x, ['front', 'loaf', 'side', 'happy'][x.id % 4] || 'front')}<b>${x.name}</b></button>`
        : tab === 'photo'
          ? x.all
            ? `<button class="soft shot" data-a="wide" data-v="${i}"><span class="pola"><i class="wide">${pic(grp(x), 0.5)}</i></span><b>Everybody</b><small>${low(day(x.day).replace(/^\w+, /, ''))}</small></button>`
            : `<div class="shot">${photo({ id: x.n === 'Ivy' ? 'ivy' : 0, coat: x.coat, name: x.n }, POSE[x.k] || 'front')}<b>${x.n}</b><small>${low(day(x.day).replace(/^\w+, /, ''))}</small></div>`
          : `<button class="soft shot ${cur === i ? 'on' : ''}" data-a="pick" data-v="${i}"><span class="thing">${pic('mo_' + x[0], min(1, UI.fit1('mo_' + x[0], 26)))}</span></button>`;
    const wide = x =>
      h.set({
        title: 'Everybody',
        icon: 'photo',
        html: `<div class="cols"><div class="fix">${pic(grp(x), document.querySelector('.short') ? 1 : 1.4)}</div><div class="gap"><p class="big">${day(x.day)}</p><p>${UI.list(x.l.map(r => r.n))}.</p></div></div>`,
        foot:
          btn('back', 'Back', '', 'soft') +
          '<span class="grow"></span>' +
          btn('close', WORDS.scrap.closeTheBook, '', 'soft'),
        on: {
          back() {
            show();
          }
        }
      });
    const one = r => {
      const n = r.days < 2 ? WORDS.scrap.oneDay : r.days + ' days',
        tale = S.plotKept(r);
      h.set({
        title: r.name,
        icon: 'heart4',
        html: `<div class="cols"><div class="fix">${photo(r, 'happy', 1.7)}</div><div class="gap"><p class="big">${WORDS.scrap.homeWith} ${fam(r)}${WORDS.scrap.sinceDay(day(r.day))}</p><p>${cap(r.from || WORDS.scrap.somewhereThatCouldNot)}${WORDS.scrap.withYouN(n)}</p>${r.trait && D.TRAITS[r.trait] ? `<p class="soft-t">${D.TRAITS[r.trait].n}. ${D.TRAITS[r.trait].d}</p>` : ''}${tale ? `<p><b>${cap(tale.n)}</b><br>${tale.t}.</p>` : ''}${r.nw ? `<blockquote>${r.nw}</blockquote>` : ''}</div></div>`,
        foot:
          btn('back', 'Back', '', 'soft') +
          '<span class="grow"></span>' +
          btn('close', WORDS.scrap.closeTheBook, '', 'soft'),
        on: {
          back() {
            show();
          }
        }
      });
    };
    const show = () => {
      const l = L[tab],
        SH = document.querySelector('.short'),
        N = tab === 'seen' ? (SH ? 10 : 15) : SH ? 4 : NP,
        pages = max(1, ceil(l.length / N));
      at = min(at, pages - 1);
      const a = l.slice(at * N, at * N + N),
        sel = tab === 'seen' ? l[cur === null ? (cur = at * N) : cur] : null,
        none = {
          home: WORDS.scrap.nobodyHasGoneHome,
          photo: WORDS.scrap.noPhotosYetWhen,
          seen: WORDS.scrap.nothingYetNowAnd
        }[tab];
      h.set({
        title: WORDS.scrap.theScrapbook,
        icon: 'scrap',
        keep: 1,
        html: `<div class="tabs">${[
          ['home', WORDS.scrap.wentHome],
          ['photo', 'Photos'],
          ['seen', WORDS.scrap.thingsYouNoticed]
        ]
          .map(([k, n]) => `<button data-a="tab" data-v="${k}" class="soft ${k === tab ? 'on' : ''}">${n}</button>`)
          .join(
            ''
          )}</div>${!l.length ? `<p class="mid soft-t empty">${none}</p>` : tab === 'seen' ? `<div class="cols"><div class="grid5" style="flex:1.5">${a.map((x, i) => card(x, at * N + i)).join('')}</div><div class="gap"><p class="big">${sel[1].t}</p><p class="soft-t">${day(sel[1].d)}${sel[1].n > 1 ? `. Seen ${sel[1].n === 2 ? 'twice' : sel[1].n + ' times'}` : ''}</p></div></div>` : `<div class="grid4">${a.map((x, i) => card(x, at * N + i)).join('')}</div>`}`,
        foot:
          (pages > 1
            ? btn('prev', 'Before', '', 'soft', at < pages - 1 ? '' : 'disabled') +
              `<span class="soft-t pgs">${WORDS.scrap.ofAtPages(at + 1, pages)}</span>` +
              btn('next', 'After', '', 'soft', at ? '' : 'disabled')
            : '') +
          '<span class="grow"></span>' +
          ((g.views || []).length ? btn('then', WORDS.scrap.thenAndNow, '', 'soft') : '') +
          btn('close', 'Close'),
        on: {
          tab(v) {
            tab = v;
            at = 0;
            cur = null;
            A.play('page');
            show();
          },
          pick(v) {
            if (tab === 'home') {
              A.play('page');
              return one(gone[+v]);
            }
            cur = +v;
            show();
          },
          wide(v) {
            A.play('page');
            wide(ph[+v]);
          },
          prev() {
            at++;
            cur = null;
            A.play('page');
            show();
          },
          next() {
            at--;
            cur = null;
            A.play('page');
            show();
          },
          then() {
            h.close();
            P.then();
          }
        }
      });
    };
    show();
    last = { tab };
    return h;
  };
  void last;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
