/* The Lucky Lop: the scrapbook. One book with the whole rescue in it: the first page, a calendar, a page for every week, one for every rabbit,
   your presents, the small things you noticed, and the yard, a picture a week.
   js/book.js remembers it all, words/scrapbook.js has the captions, snaps.js draws the photos, and this file is the book */
(LL => {
  const { Px, thing, WOOD } = LL,
    UI = LL.UI,
    A = LL.Audio,
    M = LL.Main,
    W = LL.World,
    P = LL.Panels,
    S = globalThis.Sim,
    D = globalThis.LD,
    { min, max, round, floor, ceil, abs } = Math,
    G = () => M.g;
  /* what a year's called, and when a week was. The calendar on the wall (weeks.js) says it the same way */
  LL.yearIs = y => WORDS.scrap.yearN(D.NUM[y] ? D.NUM[y].toLowerCase() : y);
  LL.weekIs = w => {
    const a = w * 7 - 6;
    return `${S.cap(D.SEASONS[S.season(a)])} ${S.sd(a)} to ${S.sd(a + 6)}, ${P.h.low(LL.yearIs(S.yearOf(w)))}`;
  };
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

  /* ---------- paper, tape and pressed flowers ---------- */
  /* the corner you turn a page by */
  LL.P.curl = () => {
    const p = new Px(20, 20);
    for (let i = 0; i < 20; i++) {
      p.rect(19 - i, i, i + 1, 1, '#d8c394');
      p.rect(19 - i, i, max(0, i - 2), 1, '#fffdf6');
      p.set(19 - i, i, '#8a6b3f');
    }
    p.rect(0, 19, 20, 1, '#8a6b3f');
    for (const [x, y, w] of [
      [12, 10, 1],
      [12, 11, 2],
      [8, 12, 7],
      [8, 13, 8],
      [8, 14, 7],
      [12, 15, 2],
      [12, 16, 1]
    ])
      p.rect(x, y, w, 1, '#a93325');
    return p;
  };
  const FLOWER = [
    /* spring: a primrose */
    p => {
      p.line(11, 14, 10, 30, '#6f8a4c');
      p.oval(6, 24, 5, 2.4, '#8aa35f');
      p.oval(15, 27, 5, 2.2, '#7b9553');
      for (const [x, y] of [
        [11, 5],
        [6, 9],
        [16, 9],
        [8, 14],
        [14, 14]
      ])
        p.oval(x, y, 3.6, 3.4, '#f0dc83');
      p.oval(11, 10, 3, 3, '#e3b844');
      p.set(11, 10, '#a9772c');
    },
    /* summer: a daisy, with a buttercup behind it */
    p => {
      p.line(12, 14, 9, 31, '#7d9453');
      p.line(17, 9, 13, 30, '#8aa35f');
      p.oval(18, 7, 3.4, 3, '#e8c13e');
      for (let i = 0; i < 9; i++) p.oval(10 + Math.cos(i * 0.7) * 5.4, 11 + Math.sin(i * 0.7) * 5.2, 2.3, 2, '#fffaf0');
      p.oval(10, 11, 2.8, 2.6, '#dba83a');
    },
    /* autumn: an oak leaf */
    p => {
      p.line(11, 12, 12, 32, '#8f5a2e');
      for (const [x, y, a, b] of [
        [11, 6, 4, 4],
        [6, 11, 4, 3],
        [16, 11, 4, 3],
        [6, 17, 4.4, 3],
        [17, 17, 4.4, 3],
        [11, 16, 5, 8],
        [8, 23, 3, 2.6],
        [15, 23, 3, 2.6]
      ])
        p.oval(x, y, a, b, '#c9803a');
      p.line(11, 5, 12, 26, '#8f5a2e');
      p.line(11, 13, 6, 10, '#a9672f');
      p.line(12, 13, 17, 10, '#a9672f');
      p.line(11, 19, 6, 16, '#a9672f');
      p.line(12, 19, 17, 16, '#a9672f');
    },
    /* winter: a sprig of holly */
    p => {
      p.line(11, 8, 12, 31, '#6b4a2c');
      for (const [x, y, s] of [
        [6, 9, -1],
        [17, 12, 1],
        [6, 19, -1],
        [17, 22, 1]
      ]) {
        p.oval(x, y, 5.4, 3, '#4d7350');
        p.rect(x - 4, y, 8, 1, '#7c9f74');
        p.set(x + s * 5, y - 2, '#4d7350');
        p.set(x + s * 5, y + 2, '#4d7350');
        p.set(x, y - 3, '#4d7350');
      }
      for (const [x, y] of [
        [10, 14],
        [13, 16],
        [11, 18]
      ])
        p.oval(x, y, 1.8, 1.8, '#b9473a');
    }
  ];
  FLOWER.forEach((f, i) => {
    LL.P['pressed' + i] = () => {
      const p = new Px(24, 36);
      f(p);
      const o = p.outline('#7a6238');
      /* the bit of tape that holds it down */
      for (let y = 0; y < 5; y++) o.rect(3 + (y % 2), 27 + y, 18, 1, '#efdc9f', 0.86);
      return o;
    };
  });
  const papers = new Map();
  /* a sheet of the paper it's made of. side: 1 for the right-hand page */
  const paper = (w, h, side, end) => {
    const k = [w, h, side, end].join();
    if (!papers.has(k)) {
      const p = new Px(w, h),
        { rnd } = LL;
      p.rect(0, 0, w, h, end ? '#b9574a' : '#fbf2dc');
      if (end) {
        /* the inside of the cover */
        for (let y = 6, j = 0; y < h; y += 16, j++)
          for (let x = 5 + (j % 2) * 11; x < w; x += 22) {
            p.rect(x, y, 2, 6, '#c9695b');
            p.rect(x + 4, y, 2, 6, '#c9695b');
            p.rect(x - 1, y + 5, 8, 5, '#c9695b');
          }
      } else
        for (let i = 0; i < (w * h) / 90; i++)
          p.rect(rnd(i, 1, side) * w, rnd(i, 2, side) * h, 1 + (i % 3), 1, i % 4 ? '#f5e8c9' : '#fffaec');
      const X = n => (side ? n : w - 1 - n);
      /* darker where it goes down into the middle, and a line where it stops */
      for (let i = 0; i < 14; i++)
        p.rect(
          X(i),
          0,
          1,
          h,
          '#5a3a1c',
          [0.42, 0.3, 0.24, 0.19, 0.15, 0.12, 0.1, 0.08, 0.06, 0.05, 0.04, 0.03, 0.02, 0.01][i]
        );
      p.rect(X(w - 1), 0, 1, h, '#c9b27c');
      p.rect(0, h - 1, w, 1, '#c9b27c');
      p.rect(0, 0, w, 1, '#e9d9b0');
      papers.set(k, p.canvas().toDataURL());
    }
    return papers.get(k);
  };

  /* ---------- somebody to look at it with ---------- */
  /* they come and stand next to you while the book's out, unless it's whoever does the phone, who's in here already */
  const comeIn = k => {
      const n = W.npc('h_' + k);
      if (n && n.where === 'office') return null;
      /* if they were still on the way out from last time, they turn round and come back */
      W.gone('look');
      const y = W.player,
        p = W.person('look', D.PEOPLE[k], y.x + 26, y.y + 3, 'office');
      p.dir = 'l';
      y.dir = 'r';
      return p;
    },
    goHome = p => p && W.walk(p, 250, 236, () => W.gone(p.name));

  /* ---------- the book ---------- */
  /* to: where it opens. Nothing for the calendar, 'week' and a number, 'rab' and an id, or 'with' and whoever's looking at it with you */
  P.scrap = (to, n) => {
    const g = G(),
      { day, cap } = P.h,
      calm = UI.set.calm;
    /* whatever happened today goes in before you look */
    S.bookLook(g);
    let all = S.bookAll(g),
      fronts = S.bookFronts(g, all);
    const now = S.weekOf(g.day),
      rabs = ['ivy', ...S.bookRabbits(g)],
      gifts = S.bookGifts(g, all).reverse(),
      seen = all.filter(e => e.k === 'mom'),
      weeks = S.yardWeeks(g),
      weekend = k => min(k * 7, g.day);
    /* tonight, if somebody's looking at it with you: what they've said so far */
    const eve = to === 'with' && D.LOOKING[n] ? { k: n, n: {}, all: 0, gap: 1, seen: {} } : null,
      pal = eve && comeIn(n);
    /* the book, in the order it's bound. Each part has as many pages as it needs */
    const parts = [{ k: 'first' }];
    for (let y = 1; y <= S.yearOf(now); y++) parts.push({ k: 'cal', n: y });
    for (let w = 1; w <= now; w++) parts.push({ k: 'week', n: w });
    parts.push({ k: 'rabs' });
    for (const id of rabs) parts.push({ k: 'rab', n: id });
    if (gifts.length) parts.push({ k: 'gifts' });
    if (seen.length) parts.push({ k: 'seen' });
    parts.push({ k: 'yard' });
    const find = (k, x) => parts.findIndex(p => p.k === k && (x === undefined || p.n === x)),
      TABS = [
        ['first', WORDS.scrap.pageOne, find('first')],
        ['cal', WORDS.scrap.theWeeks, find('cal', S.yearOf(now))],
        ['rabs', WORDS.scrap.rabbits, find('rabs')],
        ['gifts', WORDS.scrap.presents, find('gifts')],
        ['seen', WORDS.scrap.noticed, find('seen')],
        ['yard', WORDS.scrap.theYard, find('yard')]
      ].filter(t => t[2] >= 0),
      TAB = {
        first: 'first',
        cal: 'cal',
        week: 'cal',
        rabs: 'rabs',
        rab: 'rabs',
        gifts: 'gifts',
        seen: 'seen',
        yard: 'yard'
      };

    const h = UI.open({
      one: 'scrap',
      cls: 'album',
      help: 'scrap',
      veil: 'dark',
      stay: 1,
      html: `<div class="cover"><div class="edge l"></div><div class="edge r"></div><div class="spread"><div class="leaf l"><div class="in"></div></div><div class="leaf r"><div class="in"></div></div></div><button class="corner back" data-a="prev" aria-label="${WORDS.scrap.turnBack}">${UI.pic('curl')}</button><button class="corner on" data-a="next" aria-label="${WORDS.scrap.turnOver}">${UI.pic('curl')}</button></div><nav class="marks"><div class="row end"><button data-a="help" data-v="scrap" class="soft shut" aria-label="What is this?">?</button><button data-a="close" class="shut" aria-label="${WORDS.scrap.closeTheBook}">${UI.pic('cross')}</button></div>${TABS.map(([k, t]) => `<button data-a="tab" data-v="${k}" data-q="none" class="mark m-${k}">${t}</button>`).join('')}</nav>`,
      on: {
        tab: k => {
          const p = parts[at.c],
            c = TABS.find(t => t[0] === k)[2];
          /* from a week, back to the year it was in. From a rabbit, back to where their picture is */
          if (k === 'cal' && p.k === 'week') return go(find('cal', S.yearOf(p.n)), 0);
          if (k === 'rabs' && p.k === 'rab')
            return go(
              c,
              max(
                0,
                pages(c).findIndex(t => t.includes(`data-v="${p.n}"`))
              ) >> 1
            );
          go(c, 0);
        },
        prev: () => step(-1),
        next: () => step(1),
        week: w => go(find('week', +w), 0),
        rab: id => go(find('rab', id), 0),
        pick: () => choose(),
        pen: () => $('.mine').focus(),
        share: w => {
          M.save();
          P.shareWeek(+w);
        },
        put: i => chosen(+i),
        hush: () => hush(),
        close: () => h.close()
      },
      done() {
        removeEventListener('keydown', keys, true);
        watch.disconnect();
        stop = 1;
        LL.snapsAway();
        for (const u of yards.values()) URL.revokeObjectURL(u);
        if (eve) {
          clearTimeout(soonSay);
          /* shut again straight away, it doesn't count, and they'll look at it with you later */
          const bye = eve.all || eve.gap > 2 ? S.bookLooked(g, eve) : '';
          /* what they say when it's shut. An evening with it waits for that */
          h.said = new Promise(r =>
            setTimeout(async () => {
              if (M.g !== g || UI.onTitle || M.ending) return r();
              if (bye) await UI.talk(eve.k, bye);
              goHome(pal);
              r();
            })
          );
        }
        M.save();
      }
    });
    const cover = h.pan.querySelector('.cover'),
      spread = h.pan.querySelector('.spread'),
      $ = q => h.pan.querySelector(q);
    let at = { c: 0, s: 0 },
      pw = 0,
      ph = 0,
      line = 0,
      stop = 0,
      finish = null,
      picking = 0,
      made = new Map();

    /* ---------- how big a page is, in the game's own pixels ---------- */
    const measure = () => {
      const i = $('.leaf .in'),
        l = $('.leaf');
      pw = floor(i.clientWidth / UI.p);
      ph = floor(i.clientHeight / UI.p);
      line = parseFloat(getComputedStyle(i).fontSize) / UI.p;
      const w = round(l.offsetWidth / UI.p),
        q = round(l.offsetHeight / UI.p);
      for (const [k, side, end] of [
        ['--pl', 0],
        ['--pr', 1],
        ['--pe', 0, 1]
      ])
        cover.style.setProperty(k, `url(${paper(w, q, side, end)})`);
      made = new Map();
    };

    /* ---------- photos ---------- */
    let stuck = [];
    /* k: 2 for one that's drawn twice as big and then made small, so there's more in it */
    const photo = (e, w, q, k = 1) => {
        w = round(w);
        q = round(q);
        return `<i class="ph" data-n="${stuck.push([e, w * k, q * k]) - 1}" style="width:calc(${w}*var(--p));height:calc(${q}*var(--p))"></i>`;
      },
      /* a print with a white edge, stuck in with tape. Never quite straight */
      print = (e, w, q, t = '', c = '', k = 1) => {
        const a = LL.rnd(e.d, e.id.length, 7);
        return `<span class="print ${c}" style="--tilt:${((a - 0.5) * 2.6).toFixed(2)}deg;--tape:${((a - 0.5) * 16).toFixed(0)}deg">${photo(e, w, q, k)}${t ? `<b>${t}</b>` : ''}</span>`;
      },
      /* a photo with something written next to it */
      IW = () => (pw > 215 ? 64 : 56),
      item = (e, when, i) => {
        const [t, l] = S.bookSay(g, e),
          w = IW();
        return `<div class="it ${i % 2 ? 'alt' : ''}">${print(e, w, w * 0.75)}<div>${t ? `<b>${t}</b>` : ''}${l ? `<p class="ink">${l}</p>` : ''}${when ? `<small>${when}</small>` : ''}</div></div>`;
      };
    /* the photos on a page are drawn one after another, so that turning over never has to wait for them */
    let queue = [];
    const stick = i => {
      const s = LL.snapOf(...stuck[+i.dataset.n]),
        c = UI.copy(s);
      c.className = s.className || (s.width * UI.p > i.clientWidth * 1.2 ? 'fine' : '');
      c.style.width = c.style.height = '100%';
      i.append(c);
    };
    const fill = (root, ready) => {
      for (const i of root.querySelectorAll('i.ph:empty')) {
        const [e, w, q] = stuck[+i.dataset.n];
        if (!ready || LL.snapHas(e, w, q)) stick(i);
        else queue.push(i);
      }
    };
    const work = () => {
      if (stop) return;
      const t = performance.now();
      /* a picture of the whole yard takes longest, so it goes last */
      queue.sort((a, b) => (stuck[+a.dataset.n][0].k === 'yard') - (stuck[+b.dataset.n][0].k === 'yard'));
      while (queue.length && performance.now() - t < 14) {
        const i = queue.shift();
        if (i.isConnected && !i.firstChild) stick(i);
      }
      if (queue.length) requestAnimationFrame(work);
    };

    /* how tall a page's big picture can be, once everything else that goes on the page is there */
    const spare = (c, rest) => {
      const probe = UI.el(`<div class="leaf l probe ${c}"><div class="in">${rest}</div></div>`),
        box = probe.firstChild;
      spread.append(probe);
      const l = box.lastElementChild,
        free = floor((box.clientHeight - l.offsetTop - l.offsetHeight) / UI.p);
      probe.remove();
      return free - 10;
    };

    /* ---------- pages that fill themselves ---------- */
    /* puts one thing under another until the page is full, and then starts the next page */
    const flow = (list, head = '', first = '') => {
      const probe = UI.el(`<div class="leaf l probe ${first}"><div class="in"></div></div>`),
        box = probe.firstChild,
        out = [];
      spread.append(probe);
      let cur = head;
      box.innerHTML = head;
      UI.paint(box);
      const H = box.clientHeight + 1;
      for (const b of list) {
        const x = UI.el(b);
        box.append(x);
        if (cur && x.offsetTop + x.offsetHeight > H) {
          out.push(cur);
          cur = '';
          probe.className = 'leaf l probe';
          box.textContent = '';
          box.append(x);
        }
        cur += b;
      }
      if (cur || !out.length) out.push(cur);
      probe.remove();
      return out;
    };
    const rows = (l, k) => Array.from({ length: ceil(l.length / k) }, (_, i) => l.slice(i * k, i * k + k)),
      year = LL.yearIs,
      inWeek = d => WORDS.scrap.weekN(S.weekOf(d));

    const PAGES = {
      first: () => [
        UI.pic('scrapsign', 2),
        g.me && g.me.first
          ? P.firstPage(g)
          : `<div class="page0"><h2>${WORDS.scrap.theScrapbook}</h2>${print({ k: 'yard', id: 'yard', d: weekend(weeks.find(w => w) || 1) }, pw - 20, round((pw - 20) * 0.6), WORDS.scrap.weekN(weeks.find(w => w) || 1))}</div>`
      ],
      /* a year is two pages: spring and summer, then autumn and winter. A season's name and its flower, then its two weeks */
      cal(y) {
        const W1 = min(100, floor((pw - 46) / 2) - 6),
          H1 = min(round(W1 * 0.94), floor((ph - line * 1.4) / 2 - line * 3.4 - 15));
        const season = s => {
          const a = (y - 1) * S.WEEKS + s * 2 + 1;
          if (a > now) return '<section></section>';
          return `<section><h3>${cap(D.SEASONS[s])}${UI.pic('pressed' + s)}</h3>${[a, a + 1]
            .filter(w => w <= now)
            .map(w => {
              const e = fronts[w],
                [t, l] = S.bookSay(g, e),
                /* ", so far" is left off where the frame's too narrow for it (see .wk .print b) */
                name = w === now ? WORDS.scrap.weekNow(w).replace(/,.*/, x => `<i>${x}</i>`) : WORDS.scrap.weekN(w);
              return `<button class="wk" data-a="week" data-v="${w}" data-q="none">${print(e, W1, H1, name, '', H1 < 46 ? 2 : 1)}<span class="ink">${UI.esc(S.bookWords(g, w)) || t || l}</span></button>`;
            })
            .join('')}</section>`;
        };
        return [
          `<h2 class="yr">${year(y)}</h2>${season(0)}${season(1)}`,
          `<h2 class="yr">&nbsp;</h2>${season(2)}${season(3)}`
        ];
      },
      /* the picture on its front, with your own words under it if you've written some, and then everything else from the week */
      week(w) {
        const e = fronts[w],
          [t, l] = S.bookSay(g, e),
          head = `<header><h2>${WORDS.scrap.weekN(w)}</h2><small>${LL.weekIs(w)}</small></header>`,
          foot = `<textarea class="mine" rows="3" maxlength="${S.WRITE}" data-n="${w}" placeholder="${UI.esc(l || t)}" aria-label="${WORDS.scrap.yourOwnWords}" autocomplete="off" spellcheck="false" enterkeyhint="done">${UI.esc(S.bookWords(g, w))}</textarea><div class="two"><button class="soft" data-a="pick" data-q="none">${pw < 200 ? '' : UI.pic('camera', UI.fit1('camera', 16))}${WORDS.scrap.anotherPicture}</button><button class="soft" data-a="pen">${WORDS.scrap.yourOwnWords}</button><button class="soft" data-a="share" data-v="${w}">${WORDS.weeks.shortShare}</button></div>`,
          fh = max(30, min(round((pw - 14) * 0.7), floor(spare('is-week', head + foot) - (l ? line + 1 : 0)))),
          fw = min(pw - 14, round(fh * 1.7));
        return [
          head + print(e, fw, fh, l ? t : '', 'big') + foot,
          ...flow(
            S.bookWeek(g, w, all)
              .filter(x => x.id !== e.id)
              .map((x, i) => item(x, S.dayName(x.d), i))
          )
        ];
      },
      /* everybody who's ever been here, in the order they came */
      rabs() {
        const W1 = min(64, floor(pw / 3) - 10),
          r = max(2, floor((ph - line * 1.4) / (W1 * 0.7 + line * 1.1 + 11))),
          H1 = min(round(W1 * 0.8), floor((ph - line * 1.4) / r - line * 1.1 - 11)),
          card = id => {
            const b = S.bookWho(g, id),
              d = id === 'ivy' ? 1 : g.book.r[id].d;
            return `<button class="who" data-a="rab" data-v="${id}" data-q="none">${print({ k: 'shot', id: 'p' + id, d, x: 'front', r: [id] }, W1, H1, b.name, '', W1 < 50 ? 2 : 1)}</button>`;
          };
        return rows(rabs, 3 * r).map(
          (l, i) =>
            `${i ? '' : `<h2 class="yr">${WORDS.scrap.everybody}</h2>`}<div class="faces">${l.map(card).join('')}</div>`
        );
      },
      rab(id) {
        const q = S.bookRabbit(g, id, all),
          r = q.r,
          ivy = id === 'ivy',
          came = all.find(e => (e.k === 'in' || e.k === 'stay') && e.r.includes(id)) || {
            k: 'in',
            id: 'in' + id,
            d: q.d || 1,
            r: [id]
          },
          face = (x, d) => ({ k: 'shot', id: 'q' + id + x, d, x, r: [id], y: id }),
          /* the big picture at the top of the page, with the rest of the page under it */
          front = (head, rest) => {
            const fh = max(30, min(round((pw - 14) * 0.62), spare('is-rab', head + rest)));
            return head + print(face('front', q.d || 1), min(pw - 14, round(fh * 1.6)), fh, '', 'big') + rest;
          },
          W3 = min(62, floor(pw / 3) - 10),
          three = l =>
            `<div class="strip3">${l.map(e => print(e, W3, round(W3 * 0.76), '', '', W3 < 50 ? 2 : 1)).join('')}</div>`;
        if (ivy) {
          const l = all.filter(
              e =>
                e.k === 'hers' || e.k === 'stash' || (e.k === 'tro' && /^(leaf|paper|softie|asleep|stash)$/.test(e.x))
            ),
            looks = {};
          /* one photo of each way she sits, the newest ones */
          for (const e of q.shots) looks[LL.sits(e)] = e;
          const shots = Object.values(looks)
            .sort((a, b) => a.d - b.d)
            .slice(-3);
          return flow(
            l.map((e, i) => item(e, inWeek(e.d), i)),
            front('<header><h2>Ivy</h2></header>', shots.length > 1 ? three(shots) : ''),
            'is-rab'
          );
        }
        const l = [],
          bit = (t, x) => l.push(`<div class="bit"><b>${t}</b>${x.map(z => `<p class="ink">${z}</p>`).join('')}</div>`);
        if (q.know.length) bit(WORDS.scrap.whatWeFoundOut, q.know);
        if (q.tale.length) bit(WORDS.scrap.gettingToKnow(r.name), q.tale);
        const mine = all.filter(
          e =>
            e.r &&
            e.r.includes(id) &&
            !['in', 'stay', 'shot', 'home', 'bye', 'own', 'moved', 'kits', 'off', 'card', 'news'].includes(e.k)
        );
        const shots = q.shots.slice(-3);
        mine.forEach((e, i) => l.push(item(e, inWeek(e.d), i)));
        if (shots.length) l.push(three(shots));
        const last = all.filter(
          e => e.r && e.r.includes(id) && ['home', 'bye', 'own', 'moved', 'kits', 'off'].includes(e.k)
        );
        last.forEach((e, i) => l.push(item(e, day(e.d), i)));
        if (q.bye) l.push(`<div class="bit"><p class="ink">${q.bye}.</p></div>`);
        if (q.story) bit(cap(q.story.n), [q.story.t + '.']);
        for (const e of all)
          if ((e.k === 'card' || e.k === 'news') && e.r[0] === id) l.push(item(e, inWeek(e.d), l.length));
        return [
          front(
            `<header><h2>${r.name}</h2><small>${day(q.d)}</small></header>`,
            `<div class="came">${pw < 160 ? print(came, 44, 33) : print(came, 56, 42)}<p class="tag">${cap(r.from || WORDS.scrap.somewhereThatCouldNot)}.</p></div>${D.TRAITS[r.trait] ? `<p class="ink">${D.TRAITS[r.trait].n}. ${D.TRAITS[r.trait].d}</p>` : ''}`
          ),
          ...flow(l)
        ];
      },
      gifts: () =>
        flow(
          gifts.map((e, i) => item(e, e.k === 'wear' ? WORDS.scrap.fromWho(S.nm(e.y), S.weekOf(e.d)) : inWeek(e.d), i)),
          `<h2 class="yr">${WORDS.scrap.presents}</h2>`
        ),
      seen: () =>
        flow(
          seen.map((e, i) => {
            const k = g.mom.seen[e.x].n;
            return item(e, inWeek(e.d) + (k > 1 ? '. ' + WORDS.scrap.seenTimes(k) : ''), i);
          }),
          `<h2 class="yr">${WORDS.scrap.thingsYouNoticed}</h2>`
        ),
      /* every picture from the week, to choose the front one from */
      pick(w) {
        const l = all.filter(e => S.weekOf(e.d) === w),
          W1 = min(64, floor(pw / 3) - 10);
        picks = [...l, { k: 'yard', id: 'yard', d: weekend(w) }];
        return flow(
          rows(picks, 3).map(
            r =>
              `<div class="faces">${r.map(e => `<button class="who ${fronts[w].id === e.id ? 'now' : ''}" data-a="put" data-v="${picks.indexOf(e)}" data-q="none">${print(e, W1, round(W1 * 0.76), '', '', W1 < 50 ? 2 : 1)}</button>`).join('')}</div>`
          ),
          `<h2 class="yr">${WORDS.scrap.whichOne}</h2>`
        );
      },
      yard: () => ['', '']
    };
    let picks = [];
    const pages = c => {
      const p = parts[c],
        k = picking ? 'pick' : p.k,
        id = k + (p.n || '');
      if (!made.has(id)) made.set(id, PAGES[k](p.n));
      return made.get(id);
    };

    /* ---------- turning over ---------- */
    const leaf = (html, side, k) =>
      UI.paint(UI.el(`<div class="leaf ${side} is-${k}"><div class="in">${html || ''}</div></div>`));
    const settle = root => {
      for (const b of root.querySelectorAll('textarea')) {
        const w = +b.dataset.n;
        /* a phone's keyboard comes up over half the page, so the book moves up out of its way while you're writing */
        if (matchMedia('(pointer: coarse)').matches && !UI.view.rot) {
          const V = window.visualViewport;
          let up = 0;
          const keyboard = () => {
            const on = (V ? V.height : innerHeight) < UI.view.vh * 0.85;
            if (up && !on) b.blur();
            up = on;
          };
          b.addEventListener('focus', () => {
            const y = b.getBoundingClientRect().top - cover.getBoundingClientRect().top;
            cover.style.transform = `translateY(${-max(0, round(y - UI.p * 5))}px)`;
            (V || window).addEventListener('resize', keyboard);
          });
          b.addEventListener('blur', () => {
            cover.style.transform = '';
            (V || window).removeEventListener('resize', keyboard);
          });
        }
        LL.Booth.typing(b, WORDS.scrap.yourOwnWords, v => S.bookWrite(g, w, v), S.tidyWords);
      }
    };
    /* what they say pops up at the edge of the page. It's gone when you tap it, or turn over */
    let soonSay = 0;
    const hush = () => {
        clearTimeout(soonSay);
        const b = $('.pal');
        if (b) b.remove();
      },
      speak = t => {
        hush();
        if (!t || stop) return;
        const b = UI.el(
            `<button class="pal" data-a="hush" data-q="none"><span class="who"></span><span class="says">${UI.esc(t)}</span></button>`
          ),
          faces = [0, 1, 2].map(i => UI.facePic(eve.k, i)),
          c = UI.copy(faces[0]),
          x = c.getContext('2d');
        b.firstChild.append(c);
        cover.append(b);
        A.play('tap');
        if (calm) return;
        /* their mouth moves for about as long as it'd take to say */
        let i = 0;
        const talk = setInterval(() => {
          const on = b.isConnected && ++i < t.length / 4;
          x.clearRect(0, 0, c.width, c.height);
          x.drawImage(faces[on ? 1 + (i % 2) : 0], 0, 0);
          if (!on) clearInterval(talk);
        }, 110);
      },
      /* a moment after the page is down */
      remark = (k, n) => {
        if (!eve || picking) return;
        clearTimeout(soonSay);
        soonSay = setTimeout(() => {
          const t = S.bookTalk(g, eve, { k, n }, all);
          if (t) speak(t);
        }, 550);
      };
    /* puts the two pages for this place in the book in front of you. dir: which way the page goes over, or 0 for no turning at all */
    const show = dir => {
      if (finish) finish();
      wide(0);
      hush();
      const p = parts[at.c],
        k = picking ? 'pick' : p.k,
        l = pages(at.c),
        a = leaf(l[at.s * 2], 'l', k),
        b = leaf(l[at.s * 2 + 1], 'r', k),
        [oa, ob] = spread.children;
      settle(a);
      settle(b);
      queue = [];
      for (const m of h.pan.querySelectorAll('.mark')) m.classList.toggle('on', m.dataset.v === TAB[p.k]);
      $('.corner.back').disabled = !picking && !at.c && !at.s;
      $('.corner.on').disabled = !picking && at.c === parts.length - 1;
      /* how much of the book is on each side */
      const far = at.c / (parts.length - 1);
      cover.style.setProperty('--el', 1 + round(far * 4));
      cover.style.setProperty('--er', 1 + round((1 - far) * 4));
      const end = () => {
        finish = null;
        spread.replaceChildren(a, b);
        fill(spread, 1);
        work();
        if (p.k === 'yard' && !picking) wide(1);
        else {
          soon();
          if (!at.s) remark(p.k, p.n);
        }
      };
      if (!dir || calm) return end();
      A.play('page');
      fill(a, 1);
      fill(b, 1);
      queue = [];
      /* the page that's going over has the old one on its front and the new one on its back */
      const f = UI.el(`<div class="turn ${dir > 0 ? 'over' : 'back'}"></div>`);
      if (dir > 0) {
        f.append(ob, a);
        a.classList.add('rear');
        spread.append(b);
      } else {
        f.append(oa, b);
        b.classList.add('rear');
        spread.prepend(a);
      }
      spread.append(f);
      let over = 0;
      const done = () => {
        if (over) return;
        over = 1;
        a.classList.remove('rear');
        b.classList.remove('rear');
        end();
      };
      finish = done;
      f.addEventListener('transitionend', done);
      setTimeout(done, 420);
      f.getBoundingClientRect();
      f.classList.add('go');
    };
    const go = (c, s, dir) => {
      if (c < 0) return;
      const was = at.c * 1000 + at.s;
      picking = 0;
      at = { c, s };
      const d = dir ?? Math.sign(c * 1000 + s - was);
      if (d || dir === 0) show(d);
      else show(0);
    };
    const step = d => {
      const n = ceil(pages(at.c).length / 2);
      if (parts[at.c].k === 'yard' && !picking && flick(d)) return;
      if (at.s + d >= 0 && at.s + d < n) {
        at = { c: at.c, s: at.s + d };
        return show(d);
      }
      if (picking) return chosen(-1);
      const c = at.c + d;
      if (c < 0 || c >= parts.length) return;
      go(c, d < 0 ? ceil(pages(c).length / 2) - 1 : 0, d);
    };
    /* the photos for the next page are drawn while you look at this one */
    let idle = 0;
    const soon = () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (stop || finish) return;
        const n = ceil(pages(at.c).length / 2),
          l = picking
            ? []
            : at.s + 1 < n
              ? pages(at.c).slice(at.s * 2 + 2, at.s * 2 + 4)
              : parts[at.c + 1]
                ? pages(at.c + 1).slice(0, 2)
                : [],
          want = l.flatMap(t => [...(t || '').matchAll(/class="ph" data-n="(\d+)"/g)].map(m => stuck[+m[1]]));
        const one = () => {
          if (stop || finish || queue.length) return;
          const x = want.shift();
          if (!x) return;
          if (x[0].k !== 'yard' && !LL.snapHas(...x)) LL.snapOf(...x);
          setTimeout(one, 30);
        };
        one();
      }, 500);
    };

    /* ---------- choosing the picture for the front of a week ---------- */
    const choose = () => {
      picking = 1;
      made.delete('pick' + parts[at.c].n);
      at = { c: at.c, s: 0 };
      A.play('page');
      show(0);
    };
    const chosen = i => {
      const w = parts[at.c].n;
      if (i >= 0) {
        S.bookPick(g, w, picks[i].id);
        A.play('photo');
        M.save();
        fronts = S.bookFronts(g, all);
        for (const k of [...made.keys()]) if (/^(cal|week)/.test(k)) made.delete(k);
      }
      picking = 0;
      at = { c: at.c, s: 0 };
      show(0);
    };

    /* ---------- the yard, by flicking the corner ---------- */
    const yards = new Map();
    let yn = -1,
      flicking = 0;
    const yardOf = async i => {
      const w = weeks[i];
      if (!yards.has(w)) {
        const v = w === now ? { ...S.yardNow(g), day: g.day } : S.yardWeek(g, w),
          c = LL.oldYard(v),
          b = await new Promise(r => c.toBlob(r, 'image/webp', 0.9));
        if (stop) return '';
        yards.set(w, URL.createObjectURL(b));
      }
      return yards.get(w);
    };
    const wide = async on => {
      const old = $('.wide');
      if (!on) {
        flicking = 0;
        if (old) old.remove();
        return;
      }
      yn = max(0, yn);
      cover.append(UI.el('<div class="wide"><figure><img alt=""><i></i></figure><p></p></div>'));
      await yardAt(yn);
    };
    const yardAt = async i => {
      const w = weeks[i],
        u = await yardOf(i),
        b = $('.wide');
      if (!b || stop) return;
      const m = b.querySelector('img');
      m.src = u;
      if (m.decode) await m.decode().catch(() => 0);
      const v = w === now ? S.yardNow(g) : S.yardWeek(g, w);
      yn = i;
      b.querySelector('p').textContent =
        (w ? (w === now ? WORDS.scrap.weekNow(w) : WORDS.scrap.weekN(w)) : WORDS.scrap.theFirstDay) +
        '. ' +
        WORDS.scrap.goodHomes(v.homes) +
        '.';
      $('.corner.back').disabled = false;
      $('.corner.on').disabled = i === weeks.length - 1;
      b.classList.add('on');
      hush();
      if (!flicking) remark('yard', w);
      /* the next one, while you look at this one */
      clearTimeout(idle);
      idle = setTimeout(() => !stop && !flicking && i + 1 < weeks.length && yardOf(i + 1), 250);
    };
    /* one week on or back. Gives back 0 when there isn't one, and then the page turns instead */
    const flick = d => {
      const i = yn + d;
      if (i < 0 || i >= weeks.length) return d > 0;
      if (!flicking) {
        A.play('page');
        yardAt(i);
      }
      return 1;
    };
    /* hold the corner down, and they all go by */
    const run = async d => {
      flicking = d;
      while (flicking && !stop && $('.wide')) {
        const i = yn + d,
          t = performance.now();
        if (i < 0 || i >= weeks.length) break;
        A.play('page');
        await yardAt(i);
        await UI.wait(max(20, 170 - (performance.now() - t)));
      }
      flicking = 0;
    };

    /* ---------- fingers and keys ---------- */
    let from = null,
      hold = 0,
      late = 0,
      swiped = 0,
      mine = 0;
    cover.addEventListener('pointerdown', e => {
      const c = e.target.closest('.corner');
      if (c && parts[at.c].k === 'yard' && !c.disabled) {
        const d = c.classList.contains('on') ? 1 : -1;
        hold = setTimeout(() => {
          hold = -1;
          run(d);
        }, 320);
      }
      from = e.target.closest('textarea') ? null : [...UI.at(e.clientX, e.clientY), e.target.closest('button')];
    });
    const up = e => {
      clearTimeout(hold);
      flicking = 0;
      if (!from) return;
      const [x, y] = UI.at(e.clientX, e.clientY),
        [x0, y0, b] = from,
        dx = x - x0,
        dy = y - y0;
      from = null;
      if (abs(dx) > UI.p * 26 && abs(dx) > abs(dy) * 1.6) {
        swiped = Date.now();
        step(dx < 0 ? 1 : -1);
      } else if (b && hold !== -1 && e.type === 'pointerup' && abs(dx) + abs(dy) < UI.p * 8)
        /* a browser can lose the first tap after a swipe. One that never becomes a click is made into one here */
        late = setTimeout(() => {
          if (!b.isConnected) return;
          mine = Date.now();
          b.click();
        }, 120);
    };
    cover.addEventListener('pointerup', up);
    cover.addEventListener('pointercancel', up);
    cover.addEventListener('pointerleave', () => (flicking = 0));
    cover.addEventListener('contextmenu', e => e.preventDefault());
    /* letting go after a swipe, or after holding the corner, isn't a tap as well. And nothing's ever tapped twice */
    h.pan.addEventListener(
      'click',
      e => {
        clearTimeout(late);
        if (Date.now() - swiped < 350 || hold === -1 || (e.isTrusted && Date.now() - mine < 400)) {
          e.stopPropagation();
          hold = 0;
        }
      },
      true
    );
    const keys = e => {
      if (UI.top() !== h || (e.target.closest && e.target.closest('textarea'))) return;
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      e.stopPropagation();
      step(d);
    };
    addEventListener('keydown', keys, true);

    /* a different size of screen has different pages. Anything being written stays where it is */
    let size = '';
    const watch = new ResizeObserver(() => {
      const s = cover.offsetWidth + 'x' + cover.offsetHeight + UI.p;
      if (s === size || (document.activeElement && document.activeElement.closest('.album textarea'))) return;
      size = s;
      measure();
      at.s = min(at.s, ceil(pages(at.c).length / 2) - 1);
      show(0);
    });
    size = cover.offsetWidth + 'x' + cover.offsetHeight + UI.p;
    watch.observe(cover);
    measure();
    at = {
      c: max(
        0,
        to === 'week'
          ? find('week', n)
          : to === 'rab'
            ? find('rab', n)
            : to && find(to) >= 0
              ? find(to)
              : find('cal', S.yearOf(now))
      ),
      s: 0
    };
    show(0);
    if (eve) {
      clearTimeout(soonSay);
      soonSay = setTimeout(() => speak(S.bookLine(g, eve.k, 'sit')), 450);
    }
    return h;
  };
  /* the sign, for the inside of the cover */
  LL.P.scrapsign = () => LL.sign();
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
