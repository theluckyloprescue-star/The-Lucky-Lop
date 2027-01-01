/* The Lucky Lop: Thump, on the computer. It's set out the way people are used to: your page and a menu down the side, and a feed of posts
   with their photos, thumps and comments. The name, the look and the jokes are our own.
   The rules are in js/sim.js (S.post, S.comment, S.reply, S.under) and js/life.js (Dave and the myths). The words are in words/online.js
   and words/screens/thump.js */
(LL => {
  const M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    { pic, bunny, face, low, gbp, esc } = UI,
    { btn, pips } = P.h,
    { round, max, min, floor } = Math,
    S = globalThis.Sim,
    D = globalThis.LD,
    G = () => M.g;

  const many = n => n.toLocaleString('en-GB');
  /* ---------- the pieces everything's made of ---------- */
  /* people who only have a name on here use a picture of their rabbit */
  const FUR = [
      ['brown', 'fawn', 'brown', 'cream'],
      ['black', 'black', 'black', 'white'],
      ['white', 'fawn', 'brown', 'white'],
      ['white', 'charcoal', 'black', 'white'],
      ['agouti', 'agouti', 'brown', 'fawn'],
      ['fawn', 'fawn', 'brown', 'cream'],
      ['charcoal', 'charcoal', 'black', 'white'],
      ['cream', 'cream', 'fawn', 'white']
    ].map(([body, head, ears, chest], i) => ({
      ear: i % 2 ? 'up' : 'lop',
      body,
      head,
      ears,
      chest,
      feet: chest,
      fur: 1
    })),
    BACK = ['#8fc7e8', '#f4b6c2', '#a9d18e', '#ffd98a', '#c9b6e4', '#f2a98a', '#9fd8cb', '#d8c2a0'];
  const T = (P.tp = {});
  T.av = (who, small) => {
    const n = typeof who === 'number';
    return `<span class="av${small ? ' s' : ''}" style="--b:${who === 'page' ? '#f7d774' : n ? BACK[who % 8] : '#bfe0ee'}">${
      who === 'page'
        ? bunny({ id: 'ivy' }, 'front', 0.9)
        : n
          ? bunny({ coat: FUR[who % 8] }, 'front', 0.9)
          : face(who, 0.5)
    }</span>`;
  };
  T.name = who => (who === 'page' ? WORDS.thump.theLuckyLop : typeof who === 'number' ? D.USERS[who] : S.nm(who));
  /* one comment */
  T.say = (who, t, more = '', cls = '') =>
    `<div class="cmt ${cls}">${T.av(who, 1)}<div class="in"><p><b>${T.name(who)}</b><br>${t}</p>${more}</div></div>`;
  /* one post. q: something shared, in big letters. ph: a photo. n: how many thumps. l: the comments, ready made. more: how many others there are */
  T.post = ({ key = '', who, when, t = '', q = '', ph, n, l, more = 0, end = '', cls = '', opts }) => {
    const mine = on.has(key),
      closed = shut.has(key),
      said = l ? l.length + more : 0;
    return `<article class="card tp ${cls}"><div class="hd">${T.av(who)}<div class="grow"><b>${T.name(who)}</b><small>${when}</small></div></div>${
      t ? `<p class="tx">${t}</p>` : ''
    }${q ? `<p class="qu">${q}</p>` : ''}${ph ? `<div class="ph" data-ph="${esc(JSON.stringify(ph))}"></div>` : ''}${
      n === undefined
        ? ''
        : `<div class="nums">${pic('thump', 0.6)}<span class="grow">${many(n + (mine ? 1 : 0))}</span><span>${said ? WORDS.thump.comments(said) : WORDS.thump.noCommentsYet}</span></div>${opts ? '' : `<div class="acts"><button data-a="thump1" data-v="${key}" class="${mine ? 'on' : ''}">${pic('thump', 0.7)}<span>${mine ? WORDS.thump.thumped : WORDS.thump.thump}</span></button><button data-a="open1" data-v="${key}"${said ? '' : ' disabled'}>${pic('talk', 0.8)}<span>${closed || !said ? WORDS.thump.comments(said) : 'Hide'}</span></button></div>`}`
    }${l && l.length && !(closed && n !== undefined) ? `<div class="says">${l.join('')}${more ? `<small class="rest">${WORDS.thump.andMore(many(more))}</small>` : ''}</div>` : ''}${end}</article>`;
  };
  const when = d => {
    const n = G().day - d;
    return n < 1 ? WORDS.thump.today : n < 2 ? WORDS.thump.yesterday : WORDS.thump.daysAgo(n);
  };
  /* what you've thumped, which comments you've shut, and the answer you've just given. None of it matters tomorrow, so it isn't saved */
  let on = new Set(),
    shut = new Set(),
    last = null,
    /* how many older posts you've asked for */
    old = 0,
    was = '';

  /* ---------- photos, drawn to fit the space they've got ---------- */
  const cv = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };
  /* somebody off home: the gate, the family, and who's looking out of the carrier */
  const goodbye = (x, f, w, h, season) => {
    const { scenery, carrier, person, heart } = LL.snapKit,
      L = M.famLook(f.fam || 0),
      H = round(h * 0.62);
    x.drawImage(scenery('gate', w, h, season), 0, 0);
    person(x, L, w * 0.3, h);
    carrier(x, w * 0.62, h * 0.96, H * 1.3, H, [f]);
    heart(x, w * 0.46, h * 0.1, h > 70 ? 2 : 1);
  };
  const photo = (f, w, h) => {
    const { scenery, put, rab } = LL.snapKit,
      c = cv(w, h),
      x = c.getContext('2d'),
      ivy = f.k === 'ivy',
      season = ['spring', 'summer', 'autumn', 'winter'][S.season(f.day || G().day)],
      pose =
        { flop: 'flop', binky: 'hop1', ivy: 'loaf', friends: 'front', better: 'front', home: 'front' }[f.k] || 'side',
      r = ivy ? { id: 'ivy' } : f,
      p = rab(r, pose, ivy ? 0.9 : 1),
      s = max(1, floor((h * (pose === 'hop1' ? 0.62 : 0.78)) / p.height)),
      y = round(h * (pose === 'hop1' ? 0.74 : 0.94));
    x.imageSmoothingEnabled = false;
    if (f.k === 'home') return (goodbye(x, f, w, h, season), c);
    x.drawImage(scenery(ivy ? 'rug' : 'out', w, h, season), 0, 0);
    if (f.k === 'friends') {
      put(x, p, w * 0.4, y, { s });
      put(x, rab({ coat: FUR[(f.n.length + f.day) % 8] }, 'side', 1), w * 0.62, y, { s, flip: 1 });
    } else put(x, p, w / 2, y, { s, up: pose === 'hop1' ? round(h * 0.12) : 0 });
    return c;
  };
  /* across the top of your page: the yard, and whoever's in it today */
  const cover = (w, h) => {
    const { scenery, put, rab } = LL.snapKit,
      g = G(),
      c = cv(w, h),
      x = c.getContext('2d'),
      l = g.rab.filter(r => !r.away && !r.kits).slice(0, max(3, floor(w / 46)));
    x.imageSmoothingEnabled = false;
    x.drawImage(scenery('gate', w, h, ['spring', 'summer', 'autumn', 'winter'][S.season(g.day)]), 0, 0);
    l.forEach((r, i) => {
      const p = rab(r, ['side', 'front', 'loaf', 'flop'][(r.id + i) % 4], 0.8);
      put(x, p, w * 0.3 + ((i + 0.5) * w * 0.7) / l.length, h * (i % 2 ? 0.92 : 0.8), { flip: i % 2 });
    });
    return c;
  };
  const draw = pan => {
    for (const e of pan.querySelectorAll('.ph, .cover')) {
      if (e.querySelector('canvas')) continue;
      const w = max(40, floor(e.clientWidth / UI.p)),
        wide = e.classList.contains('cover'),
        h = max(24, min(floor(w * (wide ? 0.24 : 0.42)), wide ? 62 : UI.short ? 62 : 92)),
        c = wide ? cover(w, h) : photo(JSON.parse(e.dataset.ph), w, h);
      c.style.width = '100%';
      e.prepend(c);
    }
  };

  /* ---------- the page ---------- */
  /* other(app, page): over to something else on the computer */
  P.thumpApp = (h, page, t, again, other) => {
    const g = G(),
      cq = S.comment(g),
      al = g.album || [],
      dv = S.daveDue(g),
      my = dv < 0 ? S.mythDue(g) : -1,
      ask = dv >= 0 || my >= 0 || cq,
      feed = g.feed || [],
      go = v => {
        last = null;
        again(v);
      };
    /* the same day in the same rescue, since it was last opened. Going back to a Sunday starts it again */
    if (was !== [LL.Main.run, g.seed, g.day].join(' ')) {
      was = [LL.Main.run, g.seed, g.day].join(' ');
      on = new Set();
      last = null;
      old = 0;
    }
    /* till you've got a page of your own, it's only good for asking what people don't want any more */
    const mine = S.pageOpen(g),
      /* or straight to what you'd say about one of your photos */
      one = t && t.post;
    t = !mine ? 'sell' : one ? 'post' : t || 'talk';
    const mix = (l, n) => S.shuffle({ r: g.day * 31 + n * 7 }, { a: l }).a,
      side = 'style="justify-content:flex-start;text-align:left"',
      num = k => 12 + floor(S.hash(g.seed, g.day, k) * 160),
      /* the answers are your own comment, waiting to be sent */
      reply = html => `<div class="rep">${T.av('page', 1)}<div class="grow gap">${html}</div></div>`;
    let more = {},
      body = '';
    h.best = null;

    const own = (f, i) => {
      const u = S.under(g, f);
      return T.post({
        key: 'f' + f.day + f.n,
        who: 'page',
        when: when(f.day),
        t: f.t || WORDS.thump.aPhotoOf(f.n),
        ph: { k: f.k, n: f.n, coat: f.coat, day: f.day, fam: f.fam },
        n: f.likes,
        l: u.l.map(([who, x]) => T.say(who, x)),
        more: u.more,
        cls: last && last.post && !i ? 'fresh' : ''
      });
    };
    /* the newest three, and the rest of the six it keeps when you ask. On a phone all six are a lot of scrolling */
    const posts = (l, from = 0) => {
      const n = 3 + old;
      return (
        l.slice(0, n).map((f, i) => own(f, i + from)).join('') +
        (l.length > n ? btn('older', WORDS.thump.olderPosts, '', 'soft older') : wall)
      );
    };
    /* Willie's written on your page, because there wasn't a picture to write it under. It was there before any of your own, so it's always at the bottom */
    const wall = S.halfWall(g) ? T.post({ who: 'willie', when: when(S.halfWall(g)), t: D.HALF.thump }) : '';
    /* what came of what you've just said */
    const back = o => `<p class="end">${pic(o.ok ? 'tick' : 'cross')} ${o.t}</p>`,
      /* whoever's waiting for an answer. a: what you said, once you've said it */
      asking = () => {
        if (dv >= 0) {
          const q = mix(D.DAVE[dv][1], dv);
          h.best = q.findIndex(x => x.ok === 2);
          return {
            who: 'dave',
            when: '@hutchdave',
            t: D.DAVE[dv][0],
            n: num(3),
            end: `<div class="line2 win"><span class="soft-t">${WORDS.panels.winningHimOver}</span>${pips(min(3, g.dave), 3)}</div>`,
            opts: q.map((x, i) => btn('dave', x.t, '', 'soft', `data-v="${x.ok}" data-i="${i}" ${side}`)).join('')
          };
        }
        if (my >= 0) {
          const m = D.MYTHS[my],
            q = mix(
              m.slice(1).map((x, i) => [x, i]),
              my
            );
          h.best = q.findIndex(x => x.ok === D.MYTHOK[my]);
          return {
            who: my % 8,
            when: WORDS.thump.sharedAPost,
            t: WORDS.panels.everybodyIsSharingThis,
            q: m[0],
            n: num(4),
            opts: q.map(x => btn('myth', x.t, '', 'soft', `data-v="${x.ok}" ${side}`)).join('')
          };
        }
        if (cq)
          return {
            who: cq.who,
            when: WORDS.thump.today,
            t: cq.k === 'eat' ? WORDS.panels.canMyRabbitHave2 + D.EAT[cq.i][0] + '?' : D.NORMAL[cq.i][0],
            n: num(5),
            opts: `<div class="row wrap">${(cq.k === 'eat'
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
              .join('')}</div>`
          };
        return null;
      },
      q = asking(),
      /* far enough down to read this one, clear of the arrow at the bottom */
      downTo = (e, soft) => {
        const y = h.pan.querySelector('.body');
        if (!e || !y) return;
        const n = e.getBoundingClientRect().bottom - y.getBoundingClientRect().bottom + UI.p * 26;
        if (n > 0) y.scrollBy({ top: n, behavior: soft && !W.calm ? 'smooth' : 'auto' });
      },
      /* you've answered: your comment goes under their post, and stays there until you go somewhere else */
      said = (o, b) => {
        last = { ...q, opts: '', end: back(o), l: [T.say('page', b.textContent.trim(), '', 'new')], cls: 'fresh' };
        A.play(o.ok ? 'good' : 'no');
        M.save();
        again('talk');
        /* down to your comment, and what came of it */
        downTo(h.pan.querySelector('.fresh .end'));
      };

    if (t === 'post')
      body =
        g.posted === g.day
          ? `<div class="card"><p>${WORDS.panels.thatIsEnoughInternet}</p></div>`
          : al.length
            ? `<div class="card tp"><div class="hd">${T.av('page')}<div class="grow"><b>${WORDS.thump.newPost}</b><small>${WORDS.panels.pickAPhotoTo}</small></div></div><div class="roll">${al
                .slice(-8)
                .map(p => {
                  const r = p.k !== 'ivy' && g.rab.find(x => x.name === p.n);
                  return `<button class="soft" data-a="post" data-v="${p.id}"><span class="ph" data-ph="${esc(JSON.stringify({ k: p.k, n: p.n, coat: p.coat, day: p.day, fam: p.fam }))}"></span><small>${p.n}${r && r.know.t ? ', ' + low(D.TRAITS[r.trait].n) : ''}</small></button>`;
                })
                .join(
                  ''
                )}</div>${g.ch > 1 ? `<p class="soft-t">${WORDS.panels.peopleSponsorRabbitsThey}</p>` : ''}</div>`
            : `<div class="card"><p>${WORDS.panels.youNeedAPhoto}</p></div>`;
    else if (t === 'sell') [body, more] = P.askPage(() => again('sell'), other);
    else if (t === 'me')
      body = `<div class="card tp me"><div class="cover"></div><div class="hd">${T.av('page')}<div class="grow"><b class="big">${WORDS.thump.theLuckyLop}</b><small>${WORDS.thump.rabbitRescue}, ${WORDS.thump.followers(many(S.follow(g)))}</small></div></div></div><div class="card about"><b>${WORDS.thump.about}</b><div class="line2">${pic('thump')}<span class="grow">${WORDS.thump.followersWord}</span><b>${many(S.follow(g))}</b></div><div class="line2">${pic('people')}<span class="grow">Supporters</span><b>${S.supporters(g)}</b></div>${
        g.ch > 1
          ? `<div class="line2">${pic('heart4')}<span class="grow">${WORDS.panels.monthlySponsors2}</span><b>${S.spon(g)}</b></div><div class="line2">${pic('coin')}<span class="grow">${WORDS.panels.theyGiveEachSunday}</span><b>${gbp(round(S.spon(g) * S.SPON))}</b></div>`
          : ''
      }</div>${feed.length || wall ? posts(feed) : `<div class="card"><p class="soft-t">${WORDS.panels.yourPostsWillBe}</p></div>`}`;
    else
      body = `<div class="card tp comp">${T.av('page')}${
        g.posted === g.day
          ? `<span class="grow soft-t">${WORDS.panels.thatIsEnoughInternet}</span>`
          : `<button class="grow soft" data-a="tab" data-v="post" ${side}>${WORDS.thump.whatsHappening}</button>`
      }${pic('camera')}</div>${last && last.post ? `<div class="card on">${back(last)}</div>${feed[0] ? own(feed[0], 0) : ''}` : ''}${last && !last.post ? T.post({ key: 'last', ...last }) : ''}${
        q
          ? T.post({
              key: 'q' + g.day,
              ...q,
              end: (q.end || '') + reply(`<small>${WORDS.thump.answer}</small>` + q.opts)
            })
          : ''
      }${
        g.sale && g.sale.st === 'asked'
          ? `<div class="card line2">${pic('talk')}<span class="grow">${WORDS.thump.haveAnswered(g.sale.l.length)}</span>${btn('tab', WORDS.thump.haveALook, '', 'soft', 'data-v="sell"')}</div>`
          : ''
      }${
        S.liftSeen(g)
          ? T.post({
              key: 'light',
              who: D.LIFT.seen[0],
              when: when(S.liftSeen(g)),
              t: D.LIFT.seen[1],
              n: 3,
              l: D.LIFT.said.map(([w, t]) => T.say(w, t))
            })
          : ''
      }${(g.cross || [])
        /* somebody's noticed a rabbit who's been left */
        .filter(c => c.day <= g.day && g.day - c.day < 8)
        .map(c =>
          T.post({
            key: 'x' + c.day + c.n,
            who: c.who,
            when: when(c.day),
            t: D.SEENIT[c.i].replace(/\{n\}/g, c.n),
            n: num(7 + c.i) + 40,
            l: []
          })
        )
        .join('')}${posts(feed.slice(last && last.post ? 1 : 0), 1)}${!q && !last && !feed.length && !wall ? `<div class="card"><p>${WORDS.panels.nobodyNeedsPuttingRight}</p></div>` : ''}`;

    const NAV = [
      mine && ['talk', WORDS.thump.home, 'house', ask],
      mine && ['post', WORDS.panels.postAPhoto, 'camera', S.canPost(g)],
      S.sellOpen(g) && ['sell', WORDS.asking.thingsToSell, 'box', 0],
      mine && ['me', WORDS.panels.yourPage, 'people', 0]
    ].filter(Boolean);
    page(
      'Thump',
      'thump',
      `<div class="fb"><nav><div class="who">${T.av('page')}<div class="grow"><b>${WORDS.thump.theLuckyLop}</b><small>${mine ? WORDS.thump.followers(many(S.follow(g))) : WORDS.thump.noPageYet}</small></div></div>${NAV.map(
        ([k, n, i, dot]) =>
          `<button data-a="tab" data-v="${k}" class="${t === k ? 'on' : ''}"><span class="ic">${pic(i, UI.fit1(i, 15))}</span><span class="grow">${n}</span>${dot ? '<b class="ping">1</b>' : ''}</button>`
      ).join('')}</nav><div class="feed">${body}</div></div>`,
      {
        ...more,
        tab: go,
        thump1(k) {
          on.has(k) ? on.delete(k) : on.add(k);
          A.play(on.has(k) ? 'hop' : 'tap');
          h.held = 1;
          again(t);
        },
        older() {
          old = 9;
          A.play('page');
          h.held = 1;
          again(t);
        },
        open1(k) {
          shut.has(k) ? shut.delete(k) : shut.add(k);
          h.held = 1;
          again(t);
        },
        dave(v, b) {
          S.daveSay(g, +v);
          said(
            {
              ok: +v === 2,
              t:
                +v === 2
                  ? [WORDS.panels.daveIsTypingDave, WORDS.panels.daveSaysHeWill, WORDS.panels.fairPointSaysDave][
                      min(2, g.dave - 1)
                    ]
                  : +v === 1
                    ? WORDS.panels.trueButNowHe
                    : WORDS.panels.thatWasNotRight
            },
            b
          );
        },
        myth(v, b) {
          const ok = S.mythSay(g, +v);
          said({ ok, t: ok ? WORDS.panels.shared40TimesOne : WORDS.panels.hmmThatIsNot }, b);
        },
        reply(v, b) {
          const o = S.reply(g, v);
          said({ ok: o.ok, t: (o.ok ? '' : 'Oops. ') + o.say }, b);
        },
        post(v) {
          const ph = al.find(x => x.id === +v),
            o = S.captions(g, ph);
          h.best = o.findIndex(x => x.ok);
          page(
            WORDS.thump.newPost,
            'thump',
            `<div class="fb two"><div class="card tp"><div class="hd">${T.av('page')}<div class="grow"><b>${WORDS.thump.theLuckyLop}</b><small>${ph.n}</small></div></div><div class="ph" data-ph="${esc(JSON.stringify({ k: ph.k, n: ph.n, coat: ph.coat, day: ph.day, fam: ph.fam }))}"></div></div><div class="feed"><p class="big">${WORDS.panels.whatDoYouWrite}</p>${o.map((x, i) => btn('cap', x.t, '', 'soft', `data-v="${i}" ${side}`)).join('')}</div></div>`,
            {
              desk: () => go('post'),
              cap(i) {
                const r = S.post(g, ph, o[+i].ok, o[+i].t);
                last = {
                  post: 1,
                  first: g.feed[0].first,
                  ok: r.ok,
                  t: r.ok
                    ? WORDS.panels.thumpsLikes(many(r.likes)) +
                      (r.more > 0 ? WORDS.thump.newFollowers(r.more) : '') +
                      (r.sp
                        ? WORDS.panels.willSponsorEveryMonth(
                            r.sp > 1 ? r.sp + ' people' : 'Somebody',
                            r.r
                              ? r.r.name
                              : (ph && ph.k === 'ivy') || (ph && ph.n === 'Ivy')
                                ? 'Ivy'
                                : WORDS.thump.theRescue
                          )
                        : WORDS.panels.somebodyMadeItTheir)
                    : WORDS.panels.thumpsAndALot(many(r.likes), S.follow(g) > 150) +
                      (r.more < 0 ? WORDS.thump.stoppedFollowing(-r.more) : '')
                };
                A.play(r.ok ? 'good' : 'no');
                M.save();
                again('talk');
              }
            }
          );
          h.pan.classList.add('thumps');
          draw(h.pan);
        }
      },
      '',
      h.held,
      t === 'me' ? (g.ch > 1 ? 'spon' : 'fans') : t === 'sell' ? 'selling' : ''
    );
    h.held = 0;
    h.pan.classList.add('thumps');
    draw(h.pan);
    /* what they've said comes in one at a time (ui.css has the same times), and you can hear each one */
    if (!W.calm)
      h.pan
        .querySelectorAll('.fresh .cmt')
        .forEach((_, i) => setTimeout(() => h.dead || A.play('pip', 1, i), 600 + i * 500));
    /* the first time anybody's ever answered you, so you're taken down to what they said */
    if (last && last.first) {
      last.first = 0;
      setTimeout(() => {
        if (!h.dead) downTo(h.pan.querySelector('.fresh .cmt'), 1);
      }, 1100);
    }
    if (one && al.some(x => x.id === one)) h.on.post(one);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
