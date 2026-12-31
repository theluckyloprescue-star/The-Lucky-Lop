/* The Lucky Lop: BunBay, on the computer. What's up, what's sold, and what people have offered. Putting something up is a photo, some words
   and a price. Once it's gone you wrap it at the table, it waits by the office door, and the courier comes first thing.
   The rules are in js/bunbay.js, the pictures in bunbayart.js, what people say in words/bunbay.js, and the small words in
   words/screens/bunbay.js */
(LL => {
  const { Px, INK, rnd } = LL,
    M = LL.Main,
    W = LL.World,
    UI = LL.UI,
    A = LL.Audio,
    P = LL.Panels,
    C = LL.Close,
    B = LL.bunArt,
    { pic, esc } = UI,
    { btn, cap } = P.h,
    S = globalThis.Sim,
    D = globalThis.LD,
    { max, min, round, floor, sin, cos, PI } = Math,
    G = () => M.g,
    gbp = v => LL.money(v);

  /* ---------- the pieces it's made of ---------- */
  const name = x => cap(S.bunN(x)),
    kind = x => (x.m ? x.m.k : D.SELL[x.i].k),
    /* what you've written about it: plain, friendly, or showing off */
    pitch = x => (x.w ? D.PITCH[kind(x)][x.w - 1] : x.m ? WORDS.bunbay.madeByHand : D.SELL[x.i].note),
    from = x => (x.m ? WORDS.bunbay.madeHere : WORDS.bunbay.from(S.nm(D.SELL[x.i].who)));
  /* a photo that fits whatever space it's got. They're painted once the page is up, because that's when they know how wide they are */
  let shots = [];
  const shot = (x, ph, h, more = '') => `<span class="bshot" data-n="${shots.push({ x, ph, h }) - 1}">${more}</span>`;
  const paint = pan => {
    for (const e of pan.querySelectorAll('.bshot')) {
      if (e.querySelector('canvas')) continue;
      const q = shots[+e.dataset.n],
        w = max(24, Math.ceil(e.clientWidth / UI.p));
      e.prepend(UI.copy(q.ph < 0 ? shelfPic(q.x, w, q.h) : B.photo(q.x, q.ph, w, q.h)));
      const s = e.querySelector('.bstamp');
      if (s) s.append(UI.copy(B.stamp(WORDS.bunbay.sold), q.h > 70 ? 1.2 : 1));
    }
  };
  /* what nobody's taken a photo of yet: on a shelf, as it came */
  const shelfPic = (x, w, h) =>
    W.spr(['bunshelf', x.m ? JSON.stringify([x.m.k, x.m.o || 0, x.m.n]) : x.i, w, h].join(), () => {
      const p = new Px(w, h),
        c = B.thing(x, h >= 52 ? 2 : 1),
        q = new Px(c.width, c.height),
        y = h - 9;
      q.d.set(c.getContext('2d').getImageData(0, 0, c.width, c.height).data);
      p.rect(0, 0, w, h, '#e9d6b0');
      for (let i = 0; i < w; i += 14) p.rect(i, 0, 7, h, '#f2e3c4', 0.7);
      p.rect(0, y, w, 5, '#a87a4e');
      p.rect(0, y, w, 1, '#d0a068');
      p.rect(0, y + 5, w, 2, '#8a5c38', 0.5);
      p.oval(w / 2, y, q.w * 0.5, 2, '#2b1c22', 0.3);
      return p.blit(q, round(w / 2 - q.w / 2), y - q.h);
    });
  /* somebody on BunBay: a square with the first letter of what they call themselves */
  const BACK = ['#4a90bd', '#c4453a', '#4b9150', '#80609a', '#c9661d', '#3f8f8a', '#b0547a', '#7a5a3a'],
    av = i => {
      const n = D.BUYERS[i],
        l = (n.match(/[a-z0-9]/i) || ['?'])[0].toUpperCase();
      return `<span class="bav" style="--b:${BACK[i % 8]}">${l}</span>`;
    };
  const say = (i, t) =>
    `<div class="bsay">${av(i)}<div class="grow"><b>${esc(D.BUYERS[i])}</b><p>${esc(t)}</p></div></div>`;
  const offerSays = x => D.OFFERS[x.off.kind][x.off.say].replace(/\{p\}/g, gbp(x.off.p)).replace(/\{a\}/g, gbp(x.p));
  const tile = o =>
    `<${o.a ? 'button' : 'div'} class="btile ${o.cls || ''}"${o.a ? ` data-a="${o.a}" data-v="${o.v === undefined ? '' : o.v}"` : ''}>${o.top}<span class="nm1">${o.t}</span><span class="sm1">${o.m || ''}</span>${o.go ? `<span class="go ${o.soft ? 'soft' : ''}">${o.go}</span>` : ''}</${o.a ? 'button' : 'div'}>`;

  /* ---------- wrapping it, at the table ----------
     Nothing here can go wrong. Some paper, three bits of tape, and something on top */
  /* how big it all is. A phone's further away from it than a tablet, so there it's drawn bigger. two: everything small is twice the size */
  const sizes = h => {
    const two = h > 320 ? 1 : 0,
      pw = two ? 216 : 154,
      ph = two ? 134 : 96;
    return { two, pw, ph, fw: round(pw * 0.36), fh: round(ph * 0.36) };
  };
  /* a piece of the paper, w across and h down. fold: the lines where it's been folded. off: how far into the sheet it starts */
  const paperPic = (k, w, h, o = {}) =>
    W.spr(['bunpap', k, w, h, o.fold ? 1 : 0].join(), () => {
      const p = new Px(w, h),
        c = B.PAPER[k];
      p.rect(0, 0, w, h, c[2]);
      if (k === 0)
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            const n = rnd(x >> 3, y, 3);
            if (n > 0.86) p.set(x, y, c[3], 0.5);
            if (n < 0.1) p.set(x, y, c[1], 0.4);
          }
      if (k === 1) {
        /* last week's news, too small to read */
        for (let y = 0; y < h; y += 58) {
          LL.text(p, WORDS.bunbay.lastWeeks[(y / 58) % 2], 8 + ((y / 58) % 2) * 22, y + 6, '#4a4744');
          p.rect(6, y + 19, w - 12, 1, '#8d8a86');
          for (let n = 0; n * 40 < w; n++)
            for (let r = 0; r < 11; r++) {
              const L = 30 - floor(rnd(n, r + y, 6) * 9);
              if (n % 3 === 1 && r < 7) {
                p.rect(8 + n * 40, y + 23 + r * 3, 31, 3, r < 3 ? '#b7c4cc' : '#9aa58d');
                continue;
              }
              for (let i = 0; i < L; i++)
                if (rnd(i >> 1, r + n * 13 + y, 5) > 0.2) p.set(8 + n * 40 + i, y + 23 + r * 3, '#8d8a86');
            }
        }
      }
      if (k === 2)
        for (let j = 0; j * 9 < h; j++)
          for (let i = 0; i * 14 < w + 8; i++) p.oval(4 + i * 14 - (j % 2) * 7, 5 + j * 9, 2, 2, '#fff6df');
      /* the edges */
      p.rect(0, 0, w, 1, '#ffffff', 0.5);
      p.rect(0, 0, 1, h, '#ffffff', 0.35);
      p.rect(0, h - 1, w, 1, c[0], 0.7);
      p.rect(w - 1, 0, 1, h, c[0], 0.5);
      if (o.fold) {
        const m = round(w / 2),
          n = round(h * 0.34);
        p.rect(m, 0, 1, h, c[0], 0.8);
        p.rect(m + 1, 0, 1, h, '#ffffff', 0.4);
        for (const [y, d] of [
          [0, 1],
          [h - 1, -1]
        ])
          for (let i = 0; i < n; i++) {
            p.set(m - n + i, y + d * i, c[0], 0.75);
            p.set(m + n - i, y + d * i, c[0], 0.75);
          }
        for (let i = 0; i < 4; i++) {
          p.rect(0, h - 1 - i, w, 1, c[0], 0.16);
          p.rect(w - 1 - i, 0, 1, h, c[0], 0.14);
        }
      }
      return p.outline(INK);
    });
  /* tape: you can just about see through it, and it's been torn off, not cut */
  const big = (k, two, f) => W.spr(k + two, () => (two ? B.twice(f()) : f())),
    tape = (v, two) =>
      big('buntape' + v, two, () => {
        const p = v ? new Px(14, 34) : new Px(40, 14);
        for (let y = 0; y < p.h; y++)
          for (let x = 0; x < p.w; x++) {
            const e = v ? y : x,
              f = v ? x : y,
              n = (v ? p.h : p.w) - 1;
            if (e < 2 && f % 3 === 1 - (e % 2)) continue;
            if (e > n - 2 && f % 3 === e % 2) continue;
            p.set(x, y, f === 0 ? '#fffdf0' : f === (v ? p.w : p.h) - 1 ? '#d9c48c' : '#f6e7b4', 0.82);
          }
        return p;
      });
  /* who it's going to */
  const label = (who, two) =>
    big('bunlab' + who, two, () => {
      const w = max(52, LL.width(who) + 14),
        p = new Px(w, 27);
      p.rect(0, 0, w, 27, '#fffdf6');
      p.rect(0, 0, w, 7, '#3f8f8a');
      p.rect(0, 0, w, 1, '#7cc4bd');
      for (let i = 0; i < 4; i++) p.rect(4 + i * 5, 3, 3, 2, '#fffdf6', 0.8);
      LL.text(p, who, round(w / 2 - LL.width(who) / 2), 11, '#2f3f74');
      p.rect(0, 26, w, 1, '#d9cba8');
      return p;
    });
  const TOP = [
    /* string, and a bow. It crosses where the label isn't */
    (w, h, two) => {
      const p = new Px(w, h + 12),
        m = round(w * 0.24),
        y = round(h * 0.34) + 6,
        t = two ? 5 : 3,
        z = two ? 2 : 1.3,
        cord = (x0, y0, a, b) => {
          p.rect(x0, y0, a, b, '#e9d3a6');
          a > b ? p.rect(x0, y0 + b - 1, a, 1, '#8a6a3c', 0.6) : p.rect(x0 + a - 1, y0, 1, b, '#8a6a3c', 0.6);
          for (let i = 0; i < max(a, b); i += t)
            for (let j = 0; j < t; j++)
              a > b ? p.set(x0 + i + j, y0 + j, '#b58f58') : p.set(x0 + j, y0 + i + j, '#b58f58');
        };
      cord(m - (t >> 1), 6, t, h);
      cord(0, y - (t >> 1), w, t);
      for (const f of [-1, 1]) {
        for (let i = 0; i < 16 * z; i++) {
          const X = m + f * i * 0.95,
            Y = y + i * 0.62 + sin(i / (4 * z)) * 1.5 * z;
          p.rect(X, Y, t - 1, t - 1, i % 5 < 2 ? '#b58f58' : '#e9d3a6');
        }
        for (let a = 0; a < 6.3; a += 0.02) {
          const X = m + f * (10.5 + cos(a) * 9.5) * z,
            Y = y - 6 * z + (sin(a) * 5.5 + cos(a) * -2.4) * z;
          p.rect(X, Y, t - 1, t - 1, floor(a * 7) % 3 === 0 ? '#b58f58' : a > 3.1 ? '#f6e7c4' : '#dcc08c');
        }
      }
      p.oval(m + 0.5, y, 4 * z, 3.4 * z, '#8a6a3c');
      p.oval(m + 0.5, y - 0.4 * z, 3.2 * z, 2.6 * z, '#e9d3a6');
      p.oval(m, y - z, 1.6 * z, z, '#f6e7c4');
      return p;
    },
    /* a round sticker, with somebody on it */
    (w, h, two) => {
      const z = two ? 1.43 : 1.1,
        n = round(46 * z),
        p = new Px(n, n);
      p.oval(n / 2, n / 2, n / 2 - 1, n / 2 - 1, '#fffdf6');
      p.oval(n / 2, n / 2, n / 2 - 1 - 2 * z, n / 2 - 1 - 2 * z, '#ee8a35');
      p.oval(n / 2, n / 2, n / 2 - 1 - 5 * z, n / 2 - 1 - 5 * z, '#ffe2a8');
      const r = LL.rabbit(LD.STARS.clover.coat, 'front', 1.2 * z, {});
      p.blit(r, round(n / 2 - r.w / 2), round(n * 0.89) - r.h);
      return p.outline('#c9b48a');
    },
    /* a rubber stamp. There's not much ink left on it */
    (w, h, two) => {
      const a = WORDS.bunbay.withCare,
        q = new Px(LL.width(a) + 34, 26),
        R1 = '#b3261b',
        P1 = '#fdf0da';
      q.rect(0, 0, q.w, 26, R1);
      q.rect(2, 2, q.w - 4, 1, P1);
      q.rect(2, 23, q.w - 4, 1, P1);
      q.rect(2, 2, 1, 22, P1);
      q.rect(q.w - 3, 2, 1, 22, P1);
      LL.text(q, a, 26, 8, P1);
      /* a paw */
      q.oval(14, 16, 4.6, 3.8, P1);
      for (const [x, y] of [
        [9, 11],
        [12.4, 8.4],
        [16.4, 8.4],
        [19.6, 11]
      ])
        q.oval(x, y, 1.6, 2, P1);
      const p = two ? B.twice(q) : q;
      for (let y = 0; y < p.h; y++)
        for (let x = 0; x < p.w; x++) {
          const n = rnd(x >> (two ? 2 : 1), y >> (two ? 1 : 0), 8);
          p.d[(y * p.w + x) * 4 + 3] = n < 0.07 ? 60 : n < 0.2 ? 190 : 245;
        }
      return p;
    }
  ];
  const topPic = (k, w, h, two) => W.spr(['buntop', k, w, h, two].join(), () => TOP[k](w, h, two));
  for (const k of [0, 1, 2])
    LL.P['buntop' + k] = () => {
      const p = new Px(22, 18);
      if (k === 0) {
        for (const f of [-1, 1]) {
          p.oval(11 + f * 5, 7, 4.6, 3.4, '#e9d3a6');
          p.oval(11 + f * 5, 7, 2.6, 1.6, '#fff6df');
          p.line(11, 8, 11 + f * 6, 15, '#c9a06a');
          p.line(12, 8, 12 + f * 6, 15, '#e9d3a6');
        }
        p.oval(11.5, 8, 2, 2, '#b58f58');
      } else if (k === 1) {
        p.oval(11, 9, 8, 8, '#fffdf6');
        p.oval(11, 9, 6.6, 6.6, '#ee8a35');
        for (const x of [8, 12]) p.rect(x, 3, 2, 6, '#fff6df');
        p.oval(11, 11, 4, 3.4, '#fff6df');
        p.rect(9, 10, 1, 2, INK);
        p.rect(12, 10, 1, 2, INK);
      } else {
        p.oval(11, 4, 4, 3, '#8a5228');
        p.rect(9, 5, 4, 5, '#a86a38');
        p.rect(4, 10, 14, 4, '#c98a4a');
        p.rect(4, 14, 14, 2, '#b3261b');
      }
      return p.outline(INK);
    };

  const wrap = async x => {
    const g = G(),
      run = M.run,
      who = D.BUYERS[x.by],
      st = {
        i: 0,
        t: 0,
        paper: g.bun.wrap ? g.bun.wrap[0] : 0,
        top: -1,
        tape: 0,
        pop: 9,
        off: 0,
        say: WORDS.bunbay.thatllDo[x.u % WORDS.bunbay.thatllDo.length]
      };
    let me;
    const redraw = () => C.on === me && C.ui(me.ui()),
      go = i => {
        st.i = i;
        st.t = 0;
        redraw();
      },
      out = () => C.close(() => W.refresh()).then(ok => ok && run === M.run && P.computer('bun')),
      done = () => {
        if (st.i === 4) return;
        S.bunWrap(g, x, st.paper, max(0, st.top));
        M.save();
        A.play('lift');
        go(4);
      },
      middle = (w, h) => [round(w / 2), round((h - (h > 320 ? 62 : 40)) / 2) + 6];
    const sw = (k, v, on, inner, name) =>
      `<button class="sw ${on ? 'on' : ''}" data-c="${k}" data-v="${v}" aria-label="${name}">${inner}</button>`;
    me = {
      id: 'wrap',
      cls: 'mk',
      help: 'bunbay',
      ui: () => {
        const last = g.bun.wrap;
        return `<div class="c-tl"><p class="say1">${st.i === 0 ? WORDS.bunbay.whichPaper : st.i === 1 ? WORDS.bunbay.wrapThe(S.bunThe(x)) : st.i === 2 ? (st.tape ? WORDS.bunbay.oneMore : WORDS.bunbay.tapeIt) : st.top < 0 ? WORDS.bunbay.somethingOnTop : st.say}</p></div>${
          st.i === 0
            ? `<div class="c-bm">${[0, 1, 2].map(k => sw('paper', k, st.paper === k, pic('paper' + k, 1), WORDS.bunbay.papers[k])).join('')}${last ? C.btn('same', WORDS.bunbay.sameAsLastTime, 'soft') : ''}${C.btn('fold', WORDS.bunbay.foldIt, 'main')}</div>`
            : st.i === 3
              ? `<div class="c-bm">${[0, 1, 2].map(k => sw('top', k, st.top === k, pic('buntop' + k, 1), WORDS.bunbay.tops[k])).join('')}<button class="main" data-c="go"${st.top < 0 ? ' disabled' : ''}>${WORDS.bunbay.byTheDoorWithIt}</button></div>`
              : ''
        }${st.i === 0 ? `<div class="${UI.short ? 'c-tr' : 'c-bl'}">${C.btn('out', WORDS.bunbay.notNow, 'soft')}</div>` : ''}`;
      },
      draw(v, w, h, t, dt) {
        st.t += dt;
        st.pop += dt;
        v.drawImage(
          W.spr('buntable' + w + 'x' + h, () => LL.cardTable(w, h)),
          0,
          0
        );
        C.lamp = 1;
        const [X, Y] = middle(w, h),
          { two, pw, ph, fw, fh } = sizes(h),
          k = st.paper,
          at = (c, a, b, A1 = c.width, B1 = c.height) =>
            v.drawImage(c, round(a), round(b), max(1, round(A1)), max(1, round(B1))),
          sh = (a, b, c, d, q = 5) => {
            v.fillStyle = 'rgba(30,18,24,.28)';
            v.fillRect(round(a) + q - 1, round(b) + q, round(c), round(d));
          };
        if (st.i < 2) {
          /* one flat sheet, with the thing in the middle. In come the sides, and then the top and the bottom */
          const u = st.i ? min(1, st.t / 1.05) : 0,
            turn = (a, b) => cos(PI * max(0, min(1, (u - a) / (b - a)))),
            L = turn(0, 0.4),
            Q = turn(0.22, 0.62),
            V = turn(0.6, 1),
            x0 = X - pw / 2,
            y0 = Y - ph / 2,
            all = paperPic(k, pw + fw * 2, ph + fh * 2),
            /* a piece of the sheet: where it is on it, and where it goes */
            bit = (a, b, c, d, A1, B1, C1, D1) => {
              if (C1 >= 1 && D1 >= 1) v.drawImage(all, a, b, c, d, round(A1), round(B1), round(C1), round(D1));
            },
            lw = fw * max(0, L),
            rw = fw * max(0, Q),
            vh = fh * max(0, V);
          sh(x0 - lw, y0 - vh, pw + lw + rw, ph + vh * 2);
          bit(fw, 0, pw, fh, x0, y0 - vh, pw, vh);
          bit(fw, fh + ph, pw, fh, x0, y0 + ph, pw, vh);
          bit(fw, fh, pw, ph, x0, y0, pw, ph);
          bit(0, 0, fw, ph + fh * 2, x0 - lw, y0 - fh, lw, ph + fh * 2);
          bit(fw + pw, 0, fw, ph + fh * 2, x0 + pw, y0 - fh, rw, ph + fh * 2);
          /* where it's going to fold */
          if (!st.i) {
            v.fillStyle = 'rgba(60,40,30,.26)';
            for (let i = 0; i < ph + fh * 2; i += 5)
              for (const q of [x0, x0 + pw]) v.fillRect(round(q), round(y0 - fh + i), 1, 3);
            for (let i = 0; i < pw; i += 5) for (const q of [y0, y0 + ph]) v.fillRect(round(x0 + i), round(q), 3, 1);
          }
          const c = B.thing(x, two ? 3 : 2);
          v.fillStyle = 'rgba(30,18,24,.24)';
          v.beginPath();
          v.ellipse(X + 4, Y + c.height / 2 - 1, c.width * 0.54, c.height * 0.12, 0, 0, 7);
          v.fill();
          at(c, X - c.width / 2, Y - c.height / 2);
          if (L < 0) {
            sh(x0, y0 - vh, -fw * L, ph + vh * 2, 3);
            at(paperPic(k, fw, ph + fh * 2), x0, y0 - fh, -fw * L, ph + fh * 2);
          }
          if (Q < 0) {
            sh(x0 + pw + fw * Q - 5, y0 - vh, -fw * Q, ph + vh * 2, 3);
            at(paperPic(k, fw, ph + fh * 2), x0 + pw + fw * Q, y0 - fh, -fw * Q, ph + fh * 2);
          }
          if (V < 0) {
            const H = -fh * V;
            sh(x0, y0, pw, H, 2);
            at(paperPic(k, pw, fh), x0, y0, pw, H);
            at(paperPic(k, pw, fh), x0, y0 + ph - H, pw, H);
          }
          if (st.i && u >= 1) {
            A.play('page');
            go(2);
          }
          return;
        }
        /* wrapped up */
        const off = st.i === 4 ? min(1, st.t / 0.5) : 0,
          dx = off * off * (w / 2 + pw),
          lift = st.i === 4 ? sin(min(1, st.t / 0.18) * PI * 0.5) * 6 : 0,
          px = X - pw / 2 + dx,
          py = Y - ph / 2 - lift;
        sh(px + lift, py + lift, pw, ph, two ? 9 : 6);
        at(paperPic(k, pw, ph, { fold: 1 }), px, py);
        const TA = [
          [0, 0.5, 0.5],
          [1, 0.5, 0.04],
          [1, 0.5, 0.96]
        ];
        TA.forEach(([up, a, b], i) => {
          const c = tape(up, two),
            z = i === st.tape - 1 && st.pop < 0.14 ? 1.35 - (st.pop / 0.14) * 0.35 : 1;
          if (i < st.tape)
            at(c, px + pw * a - (c.width * z) / 2, py + ph * b - (c.height * z) / 2, c.width * z, c.height * z);
          else if (i === st.tape && st.i === 2) {
            /* where the next bit goes */
            v.fillStyle = floor(t * 2.5) % 2 ? '#ffffff' : '#ee4630';
            const a0 = round(px + pw * a - c.width / 2),
              b0 = round(py + ph * b - c.height / 2),
              d = two ? 2 : 1;
            for (let i = 0; i < c.width; i += 4 * d)
              for (const q of [0, c.height - d]) v.fillRect(a0 + i, b0 + q, 2 * d, d);
            for (let i = 0; i < c.height; i += 4 * d)
              for (const q of [0, c.width - d]) v.fillRect(a0 + q, b0 + i, d, 2 * d);
          }
        });
        if (st.top >= 0) {
          const o = topPic(st.top, pw, ph, two),
            z = st.pop < 0.16 ? 1.4 - (st.pop / 0.16) * 0.4 : 1,
            m = two ? 8 : 9,
            [a, b] = [
              [px + pw / 2, py + ph / 2],
              [px + o.width / 2 + m, py + o.height / 2 + m],
              [px + o.width / 2 + m, py + o.height / 2 + m]
            ][st.top];
          at(o, a - (o.width * z) / 2, b - (o.height * z) / 2, o.width * z, o.height * z);
        }
        if (st.i > 2) {
          const c = label(who, two),
            m = two ? 6 : 8;
          v.fillStyle = 'rgba(30,18,24,.25)';
          v.fillRect(round(px + pw - c.width - m) + 1, round(py + ph - c.height - m) + 2, c.width, c.height);
          at(c, px + pw - c.width - m, py + ph - c.height - m);
        }
        if (st.i === 4 && st.t > 0.55 && !st.off) {
          st.off = 1;
          A.play('drop');
          out();
        }
      },
      tap() {
        if (st.i === 0) return me.on.fold();
        if (st.i === 2) {
          st.tape++;
          st.pop = 0;
          A.play('stick');
          if (st.tape > 2) go(3);
          else redraw();
        }
      },
      up(X, Y, tap) {
        if (tap && st.i === 2) me.tap();
      },
      act() {
        if (st.i === 3) st.top < 0 ? me.on.top(0) : done();
        else me.tap();
      },
      back() {
        if (st.i === 0) out();
      },
      on: {
        paper(v) {
          st.paper = +v;
          A.play('page');
          redraw();
        },
        fold() {
          if (st.i) return;
          A.play('page');
          go(1);
        },
        same() {
          st.paper = g.bun.wrap[0];
          st.top = g.bun.wrap[1];
          st.tape = 3;
          A.play('stick');
          st.pop = 0;
          go(3);
        },
        top(v) {
          st.top = +v;
          st.pop = 0;
          A.play(['page', 'stick', 'stamp'][v]);
          redraw();
        },
        go: () => st.top >= 0 && done(),
        out
      }
    };
    /* for the robot that plays the game */
    M.wrapStep = () => ({ i: st.i, tape: st.tape, top: st.top, C: C.on === me });
    await C.open(me);
  };

  /* ---------- the page ---------- */
  /* other(app, page): over to something else on the computer */
  P.bunApp = (h, page, t, again, other) => {
    const g = G(),
      photoH = UI.short ? 50 : 84,
      show = (title, html, on, foot = '', keep) => {
        page(title, 'bunbay', html, on, foot, keep, 'bunbay');
        h.pan.classList.add('bunb');
        paint(h.pan);
      };
    const wrapIt = x => {
      h.close();
      wrap(x);
    };

    /* ---------- the front page ---------- */
    const front = () => {
      shots = [];
      const up = S.bunUp(g),
        sold = S.bunSold(g),
        door = S.bunDoor(g),
        could = S.bunCould(g),
        s = g.sale,
        l = [],
        rest = [];
      for (const x of sold)
        l.push(
          tile({
            a: 'see',
            v: x.u,
            cls: 'on',
            top: shot(x, x.ph, photoH, '<i class="bstamp"></i>'),
            t: name(x),
            m: WORDS.bunbay.soldTo(`<b>${gbp(x.got)}</b>`, esc(D.BUYERS[x.by])),
            go: WORDS.bunbay.wrapIt
          })
        );
      for (const x of [...up].sort((a, b) => !!b.off - !!a.off))
        l.push(
          tile({
            a: 'see',
            v: x.u,
            cls: x.off ? 'on' : '',
            top: shot(x, x.ph, photoH),
            t: name(x),
            m: `<b>${gbp(x.p)}</b> <small>${x.day >= g.day ? WORDS.bunbay.upToday : WORDS.bunbay.up(S.dayName(x.day))}</small>`,
            go: x.off ? WORDS.bunbay.offerOf(gbp(x.off.p)) : WORDS.bunbay.changeIt,
            soft: !x.off
          })
        );
      if (up.length < S.BUN.most) {
        const x = could[0];
        if (x)
          l.push(
            tile({
              a: 'put',
              cls: 'next',
              top: shot(x, -1, photoH),
              t: name(x),
              m: `<small>${could.length > 1 ? WORDS.bunbay.oneOf(could.length) : from(x)}</small>`,
              go: WORDS.bunbay.putItUp
            })
          );
      }
      /* the rest of it is only worth a line, once there are three of them */
      const and = o =>
        l.length < 3
          ? l.push(tile({ ...o, top: `<span class="bshot plain" style="--h:${photoH}">${pic(o.p, o.n)}</span>` }))
          : rest.push(
              `<div class="line2 bline"><span class="i">${pic(o.p, UI.fit1(o.p, 20))}</span><span class="grow">${o.t}${/[.?!]$/.test(o.t) ? '' : ':'} ${o.m}</span>${o.go ? btn(o.a, o.go, '', 'soft') : ''}</div>`
            );
      for (const x of door)
        and({
          cls: 'wait',
          p: 'parcel' + x.wrap[0] + x.wrap[1],
          n: UI.short ? 1.5 : 2,
          t: WORDS.bunbay.byTheDoor,
          m: `<small>${esc(name(x))}. ${WORDS.bunbay.inTheMorning}.</small>`
        });
      /* and when the shelf's empty, somebody on Thump will have something */
      if (up.length < S.BUN.most && !g.bun.shelf.length) {
        const y = S.thing(g),
          no = S.canAskFor(g),
          x = could[0];
        if (s && s.st === 'asked')
          and({
            a: 'ask',
            cls: x ? '' : 'on',
            p: 'talk',
            n: 2,
            t: WORDS.bunbay.theyHaveAnswered,
            m: `<small>${WORDS.thump.haveAnswered(s.l.length)}</small>`,
            go: WORDS.bunbay.haveALook,
            soft: !!x
          });
        else if (s && y)
          and({
            cls: 'wait',
            p: 'sell_' + y.k,
            n: UI.short ? 1.6 : 2,
            t: WORDS.bunbay.onItsWay,
            m: `<small>${s.st === 'here' ? WORDS.asking.isAtTheGateWith(S.giver(g), y.n) + '.' : WORDS.asking.isBringing(S.giver(g), y.n, LL.Panels.saleWhen(g))}</small>`
          });
        else if (!x || !no)
          and({
            a: no ? '' : 'ask',
            cls: no ? 'wait' : '',
            p: 'appThump',
            n: 1.5,
            t: WORDS.bunbay.nothingToSell,
            m: `<small>${no ? no + '.' : WORDS.bunbay.somebodyHas}</small>`,
            go: no ? '' : WORDS.asking.askOnThump,
            soft: 1
          });
      }
      while (l.length < 3)
        l.push(
          `<div class="btile none">${pic('bunbay', 1.6)}<span class="sm1">${WORDS.bunbay.roomForMore}</span></div>`
        );
      const said = S.bunSays(g);
      show(
        WORDS.bunbay.bunBay,
        `<div class="btiles">${l.join('')}</div>${rest.join('')}${said.length ? `<p class="bh">${WORDS.bunbay.whatPeopleSay}</p><div class="bsays">${said.map(q => say(q.who, D.BOUGHT[q.say].replace(/\{the\}/g, S.bunThe(q.k ? { m: { k: q.k, n: D.MADE[q.k].n } } : q)))).join('')}</div>` : ''}`,
        {
          see(v) {
            const x = S.bunGet(g, +v);
            if (!x) return front();
            if (x.sold) return wrapIt(x);
            if (x.off) return offer(x);
            put(x);
          },
          put() {
            const c = S.bunCould(g);
            c.length > 1 ? pick(c) : c.length && put(c[0]);
          },
          ask: () => other('thump', 'sell')
        },
        g.bun.n ? `<span class="soft-t">${WORDS.bunbay.soldSoFar(g.bun.n)}</span>` : ''
      );
      S.bunLook(g);
    };

    /* ---------- an offer ---------- */
    const offer = async x => {
      const o = x.off,
        v = await UI.open({
          title: WORDS.bunbay.anOffer,
          icon: 'bunbay',
          help: 'bunbay',
          w: 34,
          cls: 'bunb',
          ask: 1,
          html: `${say(o.who, offerSays(x))}<div class="line2 boff">${pic(itsPic(x))}<span class="grow">${WORDS.bunbay.youAsked(gbp(x.p))} ${WORDS.bunbay.aboutFair(gbp(S.bunStart(g, x)))}</span></div>`,
          foot:
            btn('pick', WORDS.bunbay.noThankYou, '', 'soft', 'data-v="0"') +
            btn('pick', WORDS.bunbay.goOnThen(gbp(o.p)), '', '', 'data-v="1" data-q="none"'),
          on: {
            pick(v, b, me) {
              me.close(+v);
            }
          }
        }).wait;
      if (M.g !== g || v === undefined || x.off !== o) return;
      if (v) {
        S.bunYes(g, x);
        A.play('good');
      } else {
        S.bunNoThanks(g, x);
        UI.toast(WORDS.bunbay.theyUnderstood, { pic: 'bunbay', now: 1 });
      }
      M.save();
      if (!h.dead) front();
    };

    /* ---------- which one? ---------- */
    const pick = c => {
      shots = [];
      show(
        WORDS.bunbay.whichOne,
        `<div class="btiles">${c.map((x, i) => tile({ a: 'this', v: i, cls: 'next', top: shot(x, -1, UI.short ? 50 : 64), t: name(x), m: `<small>${from(x)}</small>` })).join('')}</div>`,
        { this: v => put(c[+v]), desk: front }
      );
    };

    /* ---------- a photo, some words and a price. With something that's already up, it's only the price ---------- */
    const put = what => {
      const old = !!what.u,
        x = old ? { ...what } : { ...(what.m ? { m: what.m } : { i: what.i }), ph: 0, w: 0 };
      let mine = old;
      if (!old) x.p = S.bunStart(g, x);
      const track = () => {
        const hi = S.bunTop(g, x),
          z = S.bunZones(g, x),
          at = v => max(0, min(100, ((v - 0.5) / (hi - 0.5)) * 100)),
          half = v => (v < 5 ? 0.25 : 0.5),
          e = [0.5, z[0] + half(z[0]) * 0.6, z[1], z[2], z[3], hi].map(at);
        return `<div class="track">${[0, 1, 2, 3, 4].map(i => `<i class="z${i}" style="left:${e[i]}%;width:${max(0, e[i + 1] - e[i])}%"></i>`).join('')}<i class="now" style="left:${at(x.p)}%"></i></div>`;
      };
      const draw = () => {
        shots = [];
        const days = S.bunDays(g, x),
          /* nothing goes today if it's put up this late */
          d = !days && S.bunLate(g, x, g.min + (old ? 0 : S.BUN.up)) ? 1 : days,
          m = S.bunMood(g, x),
          no = !old && S.bunNo(g),
          opt = (k, i, on, inner, does) =>
            `<button class="bopt ${on ? 'on' : ''}" data-a="${k}" data-v="${i}" aria-label="${(k === 'ph' ? WORDS.bunbay.photos : WORDS.bunbay.ways)[i]}">${inner}<small>${WORDS.bunbay.does[does]}</small></button>`;
        show(
          name(x),
          `<div class="bput"><div class="card bprev">${shot(x, x.ph, UI.short ? 74 : 112)}<p class="nm1">${name(x)} <b>${gbp(x.p)}</b></p><p>${esc(pitch(x))}</p></div><div class="bset">${
            old
              ? `<p class="soft-t">${x.day >= g.day ? WORDS.bunbay.upToday : WORDS.bunbay.up(S.dayName(x.day))}. ${x.no ? WORDS.bunbay.saidNo(x.no) : ''}</p>`
              : `<div class="brow">${[0, 1, 2].map(i => opt('ph', i, x.ph === i, shot(x, i, UI.short ? 26 : 40), S.BUN.photo[i])).join('')}</div><div class="brow">${[0, 1, 2].map(i => opt('way', i, x.w === i, `<span>${WORDS.bunbay.ways[i]}</span>`, S.BUN.words[i])).join('')}</div>`
          }<div class="bprice"><span class="step2">${btn('less', '-', '', x.p <= 0.5 ? 'off' : '')}<b class="num">${gbp(x.p)}</b>${btn('more', '+', '', x.p >= S.bunTop(g, x) ? 'off' : '')}</span>${track()}</div><div class="bgo ${old ? 'two' : ''}"><p class="bfair">${WORDS.bunbay.aboutFair(gbp(S.bunStart(g, x)))} <span class="risk z${m}">${d < 0 ? WORDS.bunbay.tooDear : WORDS.bunbay.gone[min(3, d)]}</span></p>${
            old
              ? `<div class="row end">${btn('down', WORDS.bunbay.takeItDown, '', 'soft')}${btn('up', WORDS.bunbay.leaveIt, '', '', 'data-q="none"')}</div>`
              : no
                ? `<span class="soft-t">${no}.</span>`
                : btn('up', WORDS.bunbay.putItUp, '', '', 'data-q="none"')
          }</div></div></div>`,
          {
            desk: front,
            ph(v) {
              x.ph = +v;
              if (!mine) x.p = S.bunStart(g, x);
              A.play('photo');
              draw();
            },
            way(v) {
              x.w = +v;
              if (!mine) x.p = S.bunStart(g, x);
              draw();
            },
            less: () => turn(-1),
            more: () => turn(1),
            up() {
              if (old) {
                S.bunPrice(g, what, x.p);
                M.save();
                return front();
              }
              if (!S.bunPut(g, what, x.ph, x.w, x.p)) return;
              A.play('good');
              UI.toast(WORDS.bunbay.itsUp, { pic: 'bunbay', cls: 'good', now: 1, ms: 2200 });
              M.save();
              front();
            },
            down() {
              S.bunDown(g, what);
              A.play('drop');
              UI.toast(WORDS.bunbay.itsDown, { pic: 'bunbay', now: 1 });
              M.save();
              front();
            }
          },
          '',
          1
        );
      };
      const turn = d => {
        const m = S.bunMood(g, x),
          v = S.bunNudge(g, x, d);
        if (v === x.p) return;
        x.p = v;
        mine = true;
        if (S.bunMood(g, x) === 2 && m !== 2) A.play('yes');
        draw();
      };
      draw();
    };
    front();
  };

  /* ---------- the news ---------- */
  const itsPic = x => (x.m ? 'good_' + x.m.k : 'sell_' + D.SELL[x.i].k);
  LL.YOUNEWS.bunsold = e => {
    const x = S.bunGet(G(), e.u);
    if (x)
      UI.toast(WORDS.bunbay.hasSold(S.bunThe(x), gbp(x.got)), { pic: itsPic(x), cls: 'good', sound: 'good', ms: 3600 });
  };
  /* only the very first one's worth stopping for. After that there's a number on the computer */
  LL.YOUNEWS.bunoffer = () => {
    const g = G();
    if (!g.bun.n && !g.bun.l.some(x => x.no))
      UI.toast(WORDS.bunbay.firstOffer, { pic: 'bunbay', sound: 'ping', ms: 3400 });
  };
  /* the courier's been. They always leave a card. And if you said yes to something as well as the money, that's come too */
  LL.YOUNEWS.courier = e => {
    W.refresh();
    UI.toast(`${WORDS.bunbay.lobbit}: ${D.LOBBIT[G().bun.card]}`, { pic: 'lobbit', sound: 'knock', ms: 5200 });
    for (const k of e.w) UI.toast(D.BUNSWAPS[k], { pic: 'box', sound: 'yes', ms: 5000 });
  };

  /* ---------- by the office door, in the paper you chose ---------- */
  LL.PARCELS = [303, 251];
  LL.myParcels = (g, put, spr) =>
    S.bunDoor(g)
      .slice(0, 4)
      .forEach((x, i) => {
        const [a, b] = x.wrap,
          [w, h] = x.m ? [20, 13] : [24, 16];
        put(
          spr(['bunpar', a, b, w, h].join(), () => B.parcel(a, b, w, h)),
          LL.PARCELS[0] + (i % 2) * 22,
          LL.PARCELS[1] - (i > 1 ? 15 : 0),
          120.6 + i * 0.1
        );
      });
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
