/* The Lucky Lop: the parts every menu is made from. Sizes, pictures, talking, short messages, panels, and what sits round the edges */
(LL => {
  const UI = (LL.UI = {
    stack: [],
    view: { w: 780, h: 360, rot: 0, s: 2, dpr: 1 },
    set: { sfx: 0.8, music: 0.5, plain: 0, text: 1, left: 0, calm: 0, hints: 1, buzz: 1 }
  });
  const A = LL.Audio,
    W = LL.World,
    D = globalThis.LD,
    S = globalThis.Sim,
    $ = id => document.getElementById(id);
  let G;
  const V = UI.view;
  UI.el = html => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  UI.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  UI.gbp = (n, sign) =>
    (n < 0 ? '-' : sign && n > 0 ? '+' : '') +
    '£' +
    (Math.abs(n) % 1 > 0.004 ? Math.abs(n).toFixed(2) : Math.round(Math.abs(n)).toLocaleString('en-GB'));
  UI.wait = ms => new Promise(r => setTimeout(r, ms));
  /* a phrase used in the middle of a sentence: days and names keep their capital */
  UI.low = t =>
    /^(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|^(Ivy|Mr|Mrs|Dr|The Fourteen)\b/.test(t)
      ? t
      : t[0].toLowerCase() + t.slice(1);
  UI.list = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);

  /* ---- always landscape: if the screen is upright the whole game is drawn sideways ---- */
  UI.fit = () => {
    G = G || $('game');
    const vw = innerWidth,
      vh = innerHeight,
      touch = matchMedia('(pointer: coarse)').matches,
      up = vh > vw * 1.02,
      box = document.activeElement;
    /* the keyboard has come up over the bottom of the screen. Leave everything where it is until the typing's done */
    if (box && /^(INPUT|TEXTAREA)$/.test(box.tagName) && box.type !== 'range' && V.vw === vw && vh < V.vh) {
      box.addEventListener('blur', () => setTimeout(UI.fit, 350), { once: true });
      return;
    }
    let w = vw,
      h = vh,
      x = 0,
      y = 0;
    V.rot = 0;
    if (up && touch) {
      V.rot = 1;
      w = vh;
      h = vw;
    } else if (vw / vh < 1.3) {
      h = Math.round(vw / 1.3);
      y = (vh - h) >> 1;
    }
    V.w = w;
    V.h = h;
    V.x = x;
    V.y = y;
    V.vw = vw;
    V.vh = vh;
    const dpr = (V.dpr = window.devicePixelRatio || 1);
    G.style.width = w + 'px';
    G.style.height = h + 'px';
    G.style.transform = V.rot ? `translateX(${vw}px) rotate(90deg)` : `translate(${x}px,${y}px)`;
    const e = (a, b) => `env(safe-area-inset-${V.rot ? b : a}, 0px)`;
    G.style.setProperty('--l', e('left', 'top'));
    G.style.setProperty('--r', e('right', 'bottom'));
    G.style.setProperty('--t', e('top', 'right'));
    G.style.setProperty('--b', e('bottom', 'left'));
    /* writing is sized so each letter pixel is a whole number of screen pixels */
    const small = Math.min(w / 780, h / 360),
      want = 15.4 + Math.min(5.4, Math.max(-2, (small - 1) * 5.2)),
      big = UI.set.text - 1,
      step = big * (dpr >= 1.75 ? 1 : 0.5),
      ease = 1 + big * 0.17,
      one = Math.max(1, Math.round((want * dpr) / 10) + step) / dpr,
      head = Math.max(one * dpr, Math.round((want * 1.3 * dpr) / 10) + step) / dpr;
    G.style.setProperty('--p', one + 'px');
    G.style.setProperty('--f', (UI.set.plain ? want * 0.98 * ease : one * 10) + 'px');
    G.style.setProperty('--h', (UI.set.plain ? want * 1.25 * ease : head * 10) + 'px');
    G.style.setProperty('--H', h + 'px');
    G.classList.toggle('short', (UI.short = h / one < 290));
    UI.p = one;
    UI.f = UI.set.plain ? want * 0.98 * ease : one * 10;
    G.style.setProperty(
      '--lk',
      Math.max(
        1,
        Math.floor(Math.min((w * 0.42) / LL.LOGO[0].length, (h * (h / one < 290 ? 0.4 : 0.5)) / LL.LOGO.length) * dpr)
      ) /
        dpr +
        'px'
    );
    const s = (V.s = Math.max(1, Math.round((Math.min(w, h) * dpr) / 300)) / dpr);
    W.view.w = Math.ceil(w / s) + 1;
    W.view.h = Math.ceil(h / s) + 1;
    const c = $('c');
    if (c.width !== W.view.w || c.height !== W.view.h) {
      c.width = W.view.w;
      c.height = W.view.h;
    }
    c.style.width = c.width * s + 'px';
    c.style.height = c.height * s + 'px';
    G.classList.toggle('plain', !!UI.set.plain);
    G.classList.toggle('calm', !!UI.set.calm);
    $('hud').classList.toggle('left', !!UI.set.left);
    G.classList.toggle('rot', !!V.rot);
  };
  UI.at = (cx, cy) => (V.rot ? [cy, V.vw - cx] : [cx - V.x, cy - V.y]);

  /* ---- pictures inside menus ---- */
  const made = new Map();
  /* pictures of rabbits and faces from other days are thrown away */ UI.forget = () => {
    for (const k of made.keys()) if ((k[0] === 'b' && k[1] === '[') || (k[0] === 'f' && k[1] === '[')) made.delete(k);
  };
  UI.canvas = (k, f) => {
    let c = made.get(k);
    if (!c) {
      const p = f();
      c = p.canvas ? p.canvas() : p;
      made.set(k, c);
    }
    return c;
  };
  UI.copy = (c, s = 1) => {
    const n = document.createElement('canvas');
    n.width = c.width;
    n.height = c.height;
    n.getContext('2d').drawImage(c, 0, 0);
    n.style.width = `calc(${c.width * s}*var(--p))`;
    n.style.height = `calc(${c.height * s}*var(--p))`;
    return n;
  };
  UI.pic = (n, s = 1, x = '') => `<i class="pic" data-pic="${n}" data-s="${s}" ${x}></i>`;
  UI.face = (who, s = 1) =>
    `<i class="pic" data-face="${UI.esc(typeof who === 'string' ? who : JSON.stringify(who))}" data-s="${s}"></i>`;
  UI.bunny = (r, pose = 'front', k = 1.2, s = 1) =>
    `<i class="pic" data-bun="${UI.esc(JSON.stringify(r.id === 'ivy' ? 'ivy' : r.coat))}" data-pose="${pose}" data-k="${k}" data-s="${s}"${r.id && LL.tilt(r) ? ` data-tilt="${LL.tilt(r)}"` : ''}></i>`;
  UI.cup = (t, on, s = 1) => `<i class="pic" data-cup="${t[3]}" data-on="${on ? 1 : ''}" data-s="${s}"></i>`;
  /* how much to shrink a picture so that it is no bigger than this */
  UI.fit1 = (n, most) => {
    const c = LL.P[n] && UI.canvas('i:' + n, LL.P[n]);
    return c ? Math.min(1, Math.round((most / Math.max(c.width, c.height)) * 100) / 100) : 1;
  };
  UI.hearts = (n, s = 1) =>
    '<span class="hearts">' +
    [0, 1, 2, 3, 4].map(i => UI.pic('heart' + Math.round(Math.max(0, Math.min(1, n - i)) * 4), s)).join('') +
    '</span>';
  UI.prog = (a, n, c = '') =>
    `<span class="prog ${c}"><i style="width:${Math.max(0, Math.min(100, (a / (n || 1)) * 100))}%"></i></span>`;
  UI.bar = v =>
    `<span class="bar ${v < 35 ? 'low' : v < 60 ? 'mid' : ''}"><i style="width:${Math.max(3, Math.min(100, v))}%"></i></span>`;
  UI.look = o => (typeof o === 'string' ? D.PEOPLE[o] : o);
  const trim = c => {
    const x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let a = c.width,
      b = c.height,
      r = 0,
      d = 0;
    for (let j = 0; j < c.height; j++)
      for (let i = 0; i < c.width; i++)
        if (x[(j * c.width + i) * 4 + 3]) {
          a = Math.min(a, i);
          b = Math.min(b, j);
          r = Math.max(r, i);
          d = Math.max(d, j);
        }
    const n = document.createElement('canvas');
    n.width = Math.max(1, r - a + 1);
    n.height = Math.max(1, d - b + 1);
    n.getContext('2d').drawImage(c, -a, -b);
    return n;
  };
  UI.rabbitPic = (coat, pose = 'front', k = 1.2, o = {}) =>
    UI.canvas('b' + JSON.stringify([coat, pose, k, o]), () => trim(LL.rabbit(coat, pose, k, { ...o }).canvas()));
  UI.facePic = (who, talk = 0, blink = 0, mood = '') =>
    UI.canvas('f' + JSON.stringify([who, talk, blink, mood]), () => LL.face(LL.who(UI.look(who)), talk, blink, mood));
  UI.paint = r => {
    for (const i of r.querySelectorAll('i.pic')) {
      if (i.firstChild) continue;
      const d = i.dataset,
        s = +d.s || 1;
      let c;
      if (d.pic) c = UI.canvas('p' + d.pic, () => (LL.P[d.pic] || LL.NIGHTPIC[d.pic] || LL.P.star)());
      else if (d.face) c = UI.facePic(d.face[0] === '{' ? JSON.parse(d.face) : d.face);
      else if (d.bun)
        c = d.tilt
          ? UI.rabbitPic(JSON.parse(d.bun), 'front', +d.k, {
              tilt: +d.tilt,
              ...(+d.tilt > 0.4 ? { eyes: 'half' } : {})
            })
          : UI.rabbitPic(JSON.parse(d.bun), d.pose, +d.k);
      else if (d.cup) c = UI.canvas('cup' + d.cup + d.on, () => LL.T.cup(d.on ? 'gold' : 'off', d.cup));
      if (c) i.append(UI.copy(c, s));
    }
    return r;
  };

  /* ---- panels. on = { name(value, button) } for anything with data-a="name" ---- */
  UI.busy = () => UI.stack.length > 0 || !!UI.talking || !!UI.hold || !!(LL.Close && LL.Close.on);
  UI.GUARD = 350;
  /* a tap that lands on no button. With only one way on, it counts as that button. A page with choices waits for one of them.
     o.stay: nothing but its own buttons will do. o.ask: a question, so a tap outside must not answer it */
  UI.anywhere = (h, e) => {
    const o = h.o,
      out = !h.pan.contains(e.target),
      body = h.pan.querySelector('.body');
    if (
      o.stay ||
      h.pan.querySelector('textarea, input:not([type="range"])') ||
      e.target.closest('input, label, select, [data-live]')
    )
      return null;
    const all = [...h.pan.querySelectorAll('[data-a]')].filter(
      b => !b.disabled && b.dataset.a !== 'cue' && b.dataset.a !== 'help'
    );
    const acts = all.filter(b => b.dataset.a !== 'close'),
      shut = all.find(b => b.dataset.a === 'close');
    if (!acts.length && shut)
      return out || (h.pan.querySelector('footer [data-a="close"]') && body.scrollHeight <= body.clientHeight + 4)
        ? shut
        : null;
    if (acts.length === 1 && o.close === false) return acts[0];
    return out && o.close !== false && !o.ask ? shut || null : null;
  };
  /* one: a page that links round to itself (the handbook, your trophies, the scrapbook) is only ever open once. Going back to it shuts what was on top of it, unless one of those is waiting for an answer */
  UI.open = (o = {}) => {
    if (o.one) {
      const over = UI.stack.slice(UI.stack.findIndex(h => h.o.one === o.one) >>> 0);
      if (over.every(h => h.o.close !== false && (h.o.one || !h.o.stay))) over.reverse().forEach(h => h.close());
    }
    const h = { o, on: o.on || {}, born: Date.now() };
    /* a big moment: messages wait until it has been read */ if (o.quiet)
      for (const t of [...$('toasts').children].reverse()) if (t.again) t.again();
    h.veil = UI.el(
      `<div class="veil ${o.veil || ''}"><section class="pan ${o.cls || ''}" role="dialog" aria-label="${UI.esc(o.title || 'Menu')}"></section></div>`
    );
    h.pan = h.veil.firstChild;
    if (o.w) h.pan.style.setProperty('--w', o.w + 'em');
    h.set = (p = {}) => {
      /* a new page in the same frame, so a second tap that was meant for the last one doesn't press anything on this one */
      if (p.title !== undefined && p.title !== o.title && !p.keep) h.born = Date.now();
      if (p.title !== undefined) {
        o.head = o.help = o.foot = '';
        o.nobox = 0;
      }
      Object.assign(o, p);
      if (p.on) h.on = p.on;
      const b = h.pan.querySelector('.body'),
        y = p.keep && b ? b.scrollTop : 0;
      h.pan.innerHTML =
        (o.title !== undefined && o.title !== null
          ? `<header>${o.icon ? UI.pic(o.icon, UI.fit1(o.icon, 26)) : ''}<h2>${o.title}</h2>${o.head || ''}${o.help ? `<button data-a="help" data-v="${o.help}" class="soft q${LL.Help && LL.Help.dot(o.help) ? ' dot1' : ''}" aria-label="What is this?">?</button>` : ''}${o.close === false ? '' : `<button data-a="close" aria-label="Close">${UI.pic('cross')}</button>`}</header>`
          : '') +
        `<div class="body">${o.html || ''}</div><div class="cue"><button data-a="cue" class="soft" aria-label="More below">${UI.pic('down')}</button></div>` +
        (o.foot ? `<footer>${o.foot}</footer>` : '');
      const hd = h.pan.querySelector('header'),
        ft = h.pan.querySelector('footer'),
        bk = hd && ft && ft.querySelector('[data-a="back"],[data-a="desk"],[data-a="all"]');
      if (bk && /^(Back|All pages)$/.test(bk.textContent.trim())) {
        bk.className = 'soft bk';
        bk.setAttribute('aria-label', bk.textContent.trim());
        bk.innerHTML = UI.pic('back');
        hd.prepend(bk);
        const t = ft.textContent.trim();
        /* a page at the side of the screen is too narrow for a note up there (side.js) */
        if (!ft.querySelector('button, input') && !(t && h.veil.matches('.wide .side'))) {
          if (t) hd.querySelector('h2').insertAdjacentHTML('afterend', `<span class="hnote">${UI.esc(t)}</span>`);
          ft.remove();
        }
      }
      UI.paint(h.pan);
      const n = h.pan.querySelector('.body');
      n.addEventListener('scroll', UI.cue, { passive: true });
      if (y) n.scrollTop = y;
      o.draw && o.draw(h.pan, h);
      if (LL.Help) LL.Help.page(h);
      requestAnimationFrame(() => {
        UI.cue();
        UI.place();
      });
      return h;
    };
    /* the way out: the cross, a tap outside, the phone's own back button, and Close at the bottom all come through here. A page can do something
       of its own first, but whatever goes wrong in there, it always shuts */
    h.leave = (v, b) => {
      if (!h.on.close) return h.close();
      try {
        return h.on.close(v, b, h);
      } catch (e) {
        h.close();
        throw e;
      }
    };
    h.close = v => {
      if (h.dead) return;
      h.dead = 1;
      UI.stack = UI.stack.filter(x => x !== h);
      h.veil.remove();
      A.play('close');
      o.done && o.done(v);
      UI.hud(1);
    };
    h.wait = new Promise(r => {
      const d = o.done;
      o.done = v => {
        d && d(v);
        r(v);
      };
    });
    h.veil.addEventListener('click', e => {
      let b = e.target.closest('[data-a]');
      const bar = !b && e.target.closest('header');
      /* the little buttons in the title bar are easy to miss with a thumb, so near enough counts */ if (bar)
        b = [...bar.querySelectorAll('[data-a]')].find(x => {
          const q = x.getBoundingClientRect(),
            m = UI.p * 7;
          return e.clientX > q.left - m && e.clientX < q.right + m && e.clientY > q.top - m && e.clientY < q.bottom + m;
        });
      if (e.isTrusted && Date.now() - h.born < (o.guard || UI.GUARD)) return;
      if (!b) b = UI.anywhere(h, e);
      if (!b || b.disabled || !h.veil.contains(b)) return;
      const k = b.dataset.a,
        v = b.dataset.v;
      if (k === 'cue') {
        const n = h.pan.querySelector('.body');
        A.play('tap');
        n.scrollBy({ top: n.clientHeight * 0.8, behavior: UI.set.calm ? 'auto' : 'smooth' });
        return;
      }
      if (k === 'help') {
        b.classList.remove('dot1');
        A.play('page');
        return LL.Panels.book(v);
      }
      if (k === 'close') {
        if (o.close === false && !b.closest('footer')) return;
        return h.leave(v, b);
      }
      A.play(b.dataset.q || 'tap');
      if (!h.on[k]) return;
      /* if a button ever goes wrong, you're not left on a page that does nothing: it says so, and there's a way off it */
      const oops = e => {
        /* it still counts as a fault */
        setTimeout(() => {
          throw e;
        });
        UI.oops(h);
      };
      try {
        const o = h.on[k](v, b, h);
        if (o && o.catch) o.catch(oops);
      } catch (e) {
        oops(e);
      }
    });
    UI.stack.push(h);
    $('panels').append(h.veil);
    A.play('open');
    h.set();
    UI.hud(1);
    return h;
  };
  UI.top = () => UI.stack[UI.stack.length - 1];
  UI.cue = () => {
    const h = UI.top(),
      n = h && h.pan.querySelector('.body');
    if (n) h.pan.classList.toggle('below', n.scrollHeight - n.clientHeight - n.scrollTop > UI.p * 7);
  };
  /* held upright, the whole game is turned round, and a browser cannot scroll a turned page with a finger. So it is done by hand */
  UI.swipes = () => {
    const box = $('panels');
    let d = null,
      roll = 0,
      eat = 0,
      bar = null;
    const slide = e => {
      const q = bar.getBoundingClientRect(),
        lo = +bar.min || 0,
        hi = +bar.max || 1;
      bar.value = lo + Math.max(0, Math.min(1, (e.clientY - q.top) / q.height)) * (hi - lo);
      bar.dispatchEvent(new Event('input', { bubbles: true }));
    };
    box.addEventListener('pointerdown', e => {
      cancelAnimationFrame(roll);
      d = null;
      bar = V.rot ? e.target.closest('input[type="range"]') : null;
      if (bar) return slide(e);
      const n =
        (V.rot || e.pointerType !== 'mouse') && !e.target.closest('input, textarea') && e.target.closest('.body');
      /* by hand on every touch screen: the browser loses the lower part of a page that opens over another */ if (
        n &&
        n.scrollHeight > n.clientHeight + 2
      )
        d = { n, id: e.pointerId, y: UI.at(e.clientX, e.clientY)[1], v: 0, go: 0 };
    });
    box.addEventListener('pointermove', e => {
      if (bar) return slide(e);
      if (!d || e.pointerId !== d.id) return;
      const y = UI.at(e.clientX, e.clientY)[1],
        m = d.y - y;
      if (!d.go && Math.abs(m) < 7) return;
      d.go = 1;
      d.n.scrollTop += m;
      d.v = d.v * 0.6 + m * 0.4;
      d.y = y;
    });
    const up = () => {
      if (bar) {
        bar.dispatchEvent(new Event('change', { bubbles: true }));
        bar = null;
        return;
      }
      if (!d) return;
      const q = d;
      d = null;
      if (!q.go) return;
      eat = Date.now();
      const on = () => {
        if (Math.abs(q.v) < 0.4) return;
        q.n.scrollTop += q.v;
        q.v *= 0.94;
        roll = requestAnimationFrame(on);
      };
      if (!UI.set.calm) on();
    };
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
    /* a swipe is not a tap */ box.addEventListener(
      'click',
      e => {
        if (Date.now() - eat < 80) {
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true
    );
  };
  /* one step back, for the phone's own back button and the Escape key.
     UI.past: how to get past a picture that's got nothing on it to press, or only a Skip button */
  UI.past = null;
  UI.back = () => {
    if (UI.talking) {
      UI.talking.next();
      return 1;
    }
    const t = UI.top();
    if (!t) {
      if (!UI.past) return 0;
      UI.past();
      return 1;
    }
    const k = t.pan.querySelector('header .bk');
    if (k) k.click();
    else if (t.o.close !== false) t.leave();
    return 1;
  };
  UI.closeAll = () => {
    for (const h of [...UI.stack]) h.close();
    if (UI.talking) UI.talking.end(-1);
  };
  /* a button that didn't work. h: the page it's on. Trying again might be all it needs, and if it isn't, you can get off the page */
  let oops = 0;
  UI.oops = async h => {
    if (oops) return;
    oops = 1;
    const M = LL.Main,
      W = LL.World,
      cut = M.cut && !LL.Close.on;
    if (cut) {
      M.cut = 0;
      M.fade(0);
    }
    const open = UI.stack.includes(h),
      v = await UI.ask(
        WORDS.ui.wentWrong,
        WORDS.ui.yourRescueIsSafe,
        open ? [[WORDS.ui.tryItAgain], [WORDS.ui.closeThisPage, '', 'soft']] : [[WORDS.ui.carryOn]]
      );
    oops = 0;
    if (v === 1 && UI.stack.includes(h)) h.close();
    /* it broke halfway to somewhere, and there's no door out of there */
    if (cut && (!['yard', 'office'].includes(W.scene.id) || W.focus || W.nobody || UI.hidehud)) M.goBack();
  };
  /* a simple question. opts: [[label, small print, class]] */
  UI.ask = (title, text, opts, o = {}) =>
    UI.open({
      title,
      ask: opts.length > 1,
      w: o.w || 26,
      close: o.close,
      icon: o.icon,
      veil: o.veil,
      html: `${o.pic || ''}<p>${text}</p>${o.more || ''}`,
      foot: opts
        .map(
          (x, i) =>
            `<button data-a="pick" data-v="${i}" class="${x[2] || (i ? 'soft' : '')}">${x[0]}${x[1] ? ` <small>${x[1]}</small>` : ''}</button>`
        )
        .join(''),
      on: {
        pick(v, b, h) {
          h.close(+v);
        }
      }
    }).wait;

  /* ---- people talking. lines: strings, or [who, string]. Resolves with the number of the answer picked ---- */
  /* everything that's said, and every message, so it can be read again later. main.js keeps it. who: a name, nothing for the game itself, 0 for you */
  UI.heard = null;
  const heard = (who, t) => UI.heard && UI.heard(who, String(t).replace(/<[^>]+>/g, ''));
  /* one conversation at a time: they share a box, so if somebody's already talking, whoever's next waits till they've finished */
  UI.talk = (who, lines, opts, o = {}) => {
    const run = LL.Main && LL.Main.run;
    return UI.talking
      ? UI.talking.over.then(() => (run === (LL.Main && LL.Main.run) ? UI.talk(who, lines, opts, o) : -1))
      : speak(who, lines, opts, o);
  };
  const speak = (who, lines, opts, o) =>
    new Promise(done => {
      const box = $('talk'),
        /* a line with nothing in it would be a box with no words and no way on */
        list = (Array.isArray(lines) ? lines : [lines])
          .map(l => (Array.isArray(l) ? l : [who, l]))
          .filter((l, i, all) => l[1] || all.length === 1);
      let i = -1,
        full = '',
        shown = 0,
        timer = 0,
        fr = 0,
        faces = [],
        cur,
        bl = 0;
      let finished;
      const me = (UI.talking = {
        born: Date.now(),
        over: new Promise(f => (finished = f)),
        end: v => {
          clearInterval(timer);
          box.innerHTML = '';
          if (UI.talking === me) {
            UI.talking = null;
            $('catch').classList.remove('on');
          }
          UI.hud(1);
          done(v);
          finished();
        }
      });
      $('catch').classList.add('on');
      UI.hud(1);
      const show = () => {
        const [w, t] = list[i];
        cur = w;
        /* something behind it wants to know which line it's on, and whose */ if (o.on) o.on(i, w);
        heard(w === 'ivy' ? 'Ivy' : w ? (UI.look(w) || {}).n || o.name || '' : '', t);
        full = t;
        shown = 0;
        const iv = w === 'ivy',
          L = iv ? null : UI.look(w),
          nm = iv ? 'Ivy' : L ? L.n || o.name || '' : '';
        const why = typeof o.why === 'function' ? o.why(w) : o.why;
        box.innerHTML = `<div class="opts"></div><div class="speech ${iv ? 'ivy' : w ? '' : 'tale'}" tabindex="0" role="button">${w ? '<div class="who"></div>' : ''}<div class="what">${nm ? `<div class="name">${UI.esc(nm)}${why ? `<span class="why">${UI.esc(why)}</span>` : ''}</div>` : ''}<div class="line" aria-hidden="true"></div><div class="said" aria-live="polite">${UI.esc(t)}</div><span class="more"></span></div>${o.pic && w ? `<div class="pet">${o.pic}</div>` : ''}</div>`;
        if (o.pic) UI.paint(box);
        if (w) {
          faces = iv
            ? [0, 1, 2].map(k =>
                UI.rabbitPic('ivy', 'front', 1.75, k === 1 ? { eyes: 'half' } : k === 2 ? { twitch: 1 } : {})
              )
            : [
                UI.facePic(w, 0, 0, o.mood),
                UI.facePic(w, 1, 0, o.mood),
                UI.facePic(w, 2, 0, o.mood),
                UI.facePic(w, 0, 1, o.mood)
              ];
          box.querySelector('.who').append(UI.copy(faces[0]));
        }
        if (!t) ends();
      };
      const put = () => {
        const l = box.querySelector('.line');
        if (l) l.innerHTML = UI.esc(full.slice(0, shown)) + '<i>' + UI.esc(full.slice(shown)) + '</i>';
      };
      const face = k => {
          const c = box.querySelector('.who canvas');
          if (!c || !faces[k]) return;
          const x = c.getContext('2d');
          x.clearRect(0, 0, c.width, c.height);
          x.drawImage(faces[k], 0, 0);
        },
        ends = () => {
          shown = full.length;
          put();
          face(0);
          const last = i === list.length - 1;
          if (last && opts) {
            const q = box.querySelector('.opts');
            if (!q.firstChild) {
              me.asked = Date.now();
              q.innerHTML = opts
                .map((p, k) => {
                  const [t, d, c, no] = Array.isArray(p) ? p : [p];
                  return `<button data-k="${k}" class="${c || ''}" ${no ? 'disabled' : ''}>${t}${d ? `<small>${d}</small>` : ''}</button>`;
                })
                .join('');
              /* a lot of answers on a small screen sit closer together, so that none of them goes off the top */
              for (const c of ['tight', 'tighter']) if (box.offsetTop < 6) q.classList.add(c);
            }
          } else box.querySelector('.more').innerHTML = '▼'.replace('▼', UI.pic('paw'));
          UI.paint(box);
        };
      const next = () => {
        if (shown < full.length) return ends();
        if (i === list.length - 1) {
          if (!opts) {
            A.play('tap');
            me.end(0);
          }
          return;
        }
        i++;
        A.play('tap');
        show();
      };
      me.next = next;
      me.pick = k => {
        if (
          opts &&
          shown >= full.length &&
          i === list.length - 1 &&
          opts[k] &&
          !(Array.isArray(opts[k]) && opts[k][3])
        ) {
          A.play('tap');
          heard(0, Array.isArray(opts[k]) ? opts[k][0] : opts[k]);
          me.end(k);
        }
      };
      box.onclick = $('catch').onclick = e => {
        const b = e.target.closest('[data-k]');
        if (e.isTrusted && Date.now() - (b ? me.asked || 0 : me.born) < UI.GUARD) return;
        if (b) return me.pick(+b.dataset.k);
        next();
      };
      timer = setInterval(() => {
        fr++;
        if (shown < full.length) {
          shown = Math.min(full.length, shown + (UI.set.calm ? 99 : 2));
          put();
          /* people talk in text only: their mouths move, and there is no sound */
          if (fr % 3 === 0 && cur) {
            face(cur === 'ivy' ? 2 : 1 + (((fr / 3) | 0) % 2));
          }
          if (shown >= full.length) ends();
        } else {
          bl++;
          if (bl % 90 === 0) face(cur === 'ivy' ? 1 : 3);
          else if (bl % 90 === 4) face(0);
        }
      }, 34);
      i = 0;
      show();
      if (!UI.top()) A.play('open');
    });
  /* a way past something you're only watching, up in the corner. It's on top of whatever's catching taps for the next line.
     Gives back a way to take it down again, for when it's finished by itself */
  UI.skip = then => {
    const b = document.createElement('button');
    b.id = 'skip';
    b.className = 'soft';
    b.textContent = WORDS.ui.skip;
    const off = () => {
      b.remove();
      if (UI.past === go) UI.past = null;
    };
    const go = () => {
      A.play('tap');
      off();
      then();
    };
    b.onclick = e => {
      e.stopPropagation();
      go();
    };
    UI.past = go;
    G.append(b);
    return off;
  };
  UI.tell = (text, opts, o) => UI.talk(null, Array.isArray(text) ? text : [text], opts, o);

  /* ---- short messages at the top ---- */
  const queue = [];
  let live = 0;
  UI.toast = (text, o = {}) => {
    if (queue.some(q => q[0] === text) || [...$('toasts').children].some(t => t.again && t.textContent === text))
      return;
    queue.push([text, o]);
    pump();
  };
  /* nothing left to say at all: one rescue's messages don't follow you to the next one, or to the title */
  UI.quiet = () => {
    queue.length = 0;
    for (const t of [...$('toasts').children])
      if (t.again) {
        clearTimeout(t.off);
        t.again = null;
        t.remove();
        live--;
      }
  };
  UI.hush = () => {
    queue.length = 0;
    for (const t of $('toasts').children) t.classList.add('out');
  };
  /* over a page, one message at a time: in the title bar beside the title if there is room, otherwise just above the page */
  let spot = '';
  const place = (UI.place = () => {
    const T = $('toasts'),
      tp = UI.top(),
      hd = tp && tp.pan.querySelector('header'),
      bar = hd && hd.querySelector('h2');
    if (!bar || !T.firstChild) {
      if (spot) T.style.cssText = spot = '';
      return;
    }
    const key = [tp.pan.offsetTop, tp.pan.offsetLeft, bar.offsetWidth, bar.textContent, T.textContent].join();
    if (key === spot) return;
    spot = key;
    /* the page is only on one side of the screen, so there's room over the yard */
    if (LL.Side.on && LL.Side.on.h === tp) {
      const w = tp.pan.offsetWidth / 2;
      T.classList.remove('tight');
      T.style.cssText = `left:${V.w / 2 + (UI.set.left ? w : -w)}px;right:auto;transform:translateX(-50%);align-items:center;max-width:${V.w - w * 2 - UI.f * 2}px`;
      return;
    }
    const r = document.createRange();
    r.selectNodeContents(bar);
    const q = r.getBoundingClientRect(),
      free = bar.offsetWidth - (V.rot ? q.height : q.width) - UI.f * 0.8,
      up = tp.pan.offsetTop,
      s = T.style;
    T.classList.remove('tight');
    s.cssText = '';
    s.right = V.w - tp.pan.offsetLeft - bar.offsetLeft - bar.offsetWidth + 'px';
    s.maxWidth = UI.f * 28 + 'px';
    if (T.offsetWidth <= free) s.top = up + Math.max(0, (hd.offsetHeight - T.offsetHeight) / 2) + 'px';
    else if (up > T.offsetHeight + UI.p * 3) s.top = up - T.offsetHeight - UI.p * 2 + 'px';
    else {
      T.classList.add('tight');
      s.maxWidth = Math.max(UI.f * 14, free) + 'px';
    }
  });
  /* out in the yard, messages keep clear of the big button */
  const aside = () => {
    const T = $('toasts'),
      a = $('hud').querySelector('.act');
    if (!T.firstChild || spot) return;
    let by = 0;
    if (a && a.firstChild && !UI.busy()) {
      const w = T.offsetWidth / 2,
        m = UI.p * 3,
        l = a.offsetLeft;
      by = $('hud').classList.contains('left')
        ? Math.max(0, l + a.offsetWidth + m - (V.w / 2 - w))
        : Math.min(0, l - m - (V.w / 2 + w));
    }
    T.style.marginLeft = by ? Math.round(by) + 'px' : '';
  };
  const pump = (UI.pump = () => {
    const busy = UI.busy();
    $('toasts').classList.toggle('hush', busy);
    $('toasts').classList.toggle('over', busy);
    $('toasts').classList.toggle('side', !!UI.top());
    /* a page has opened: a message nobody has had time to read waits, the others go */ if (busy)
      for (const [i, t] of [...$('toasts').children]
        .reverse()
        .filter(t => t.again)
        .entries())
        if (!t.classList.contains('now') || (UI.top() && (i > 0 || UI.top().o.quiet))) {
          const seen = Date.now() - t.at > 1500;
          t.again();
          if (seen) queue.shift();
        }
    if (UI.top()) UI.cue();
    place();
    while (queue.length && queue[0][1].if && !queue[0][1].if()) queue.shift();
    if (live >= (UI.top() ? 1 : 2)) return;
    const at = !busy ? 0 : UI.top() && UI.top().o.quiet ? -1 : queue.findIndex(q => q[1].now);
    if (at < 0 || !queue.length) return;
    const [text, o] = queue.splice(at, 1)[0];
    if (!o.re) heard('', text);
    /* one that has to wait for a page to close is still only said once */
    o.re = 1;
    live++;
    const t = UI.paint(
      UI.el(
        `<div class="toast ${o.cls || ''} ${o.now ? 'now' : ''}" role="status">${o.html || (o.pic ? UI.pic(o.pic, UI.fit1(o.pic, 28)) : '')}<span>${UI.esc(text)}</span></div>`
      )
    );
    $('toasts').append(t);
    t.at = Date.now();
    place();
    aside();
    t.addEventListener('click', () => {
      if (!t.again) return;
      t.again = null;
      clearTimeout(t.off);
      t.remove();
      live--;
      pump();
    });
    t.again = () => {
      clearTimeout(t.off);
      t.remove();
      live--;
      queue.unshift([text, o]);
    };
    if (o.sound) A.play(o.sound);
    t.off = setTimeout(
      () => {
        t.again = null;
        t.classList.add('out');
        setTimeout(() => {
          t.remove();
          live--;
          pump();
        }, 300);
      },
      /* long enough to read it twice */
      Math.max(o.ms || 0, 3600, 1900 + text.length * 75)
    );
  });

  /* ---- round the edges: day, money, trust, how you are, jobs, and one big button ---- */
  UI.hudHTML = () =>
    `<div class="tl"><button class="plaque when" data-h="when"></button><div class="jobs"></div></div><div class="tr"><button class="plaque money" data-h="money"></button><button class="plaque trust" data-h="trust"></button><button class="plaque you" data-h="you"></button><button class="menu" data-h="menu" aria-label="Menu">${UI.pic('menu')}</button></div><div class="act"></div>`;
  const last = {};
  const put = (sel, html) => {
    if (last[sel] === html) return;
    last[sel] = html;
    const e = $('hud').querySelector(sel);
    if (e) {
      e.innerHTML = html;
      UI.paint(e);
    }
  };
  UI.hud = force => {
    const g = W.g,
      h = $('hud');
    if (!h) return;
    const hide = !g || UI.stack.length || UI.talking || UI.hidehud || UI.onTitle || (LL.Close && LL.Close.on);
    h.classList.toggle('gone', !!hide);
    h.classList.toggle('bare', !!g && g.opening < 5);
    h.classList.toggle('lone', !!(LL.Main && LL.Main.only));
    if (!g || UI.onTitle || (hide && !force)) return;
    if (!h.firstChild) {
      h.innerHTML = UI.hudHTML();
      UI.paint(h);
      for (const k in last) delete last[k];
    }
    const w = S.weather(g),
      n = S.season(g.day),
      night = g.min > 1200;
    put(
      '.when',
      `${UI.pic(night ? 'moon' : w.k)}<span>${S.dayName(g.day).slice(0, 3)}, ${D.SEASONS[n]} ${S.sd(g.day)}</span><b class="${g.min >= S.END ? 'late' : S.left(g) && g.min >= S.END - 30 ? 'late' : S.left(g) && g.min >= S.END - 60 ? 'soon' : ''}">${S.clock(Math.min(g.min, S.END))}</b>`
    );
    put('.money', `${UI.pic('coin')}<span class="${g.cash < 0 ? 'bad-t' : ''}">${UI.gbp(Math.round(g.cash))}</span>`);
    put('.trust', UI.hearts(g.trust));
    {
      /* it gives a little hop whenever something goes on your mind or comes off it */
      const y = h.querySelector('.you'),
        how = UI.how(g);
      if (last['.you'] !== how) {
        y.className = `plaque you s-${S.mugOf(g)}${last['.you'] ? ' hop' : ''}`;
        put('.you', how);
      }
    }
    const td = (UI.jobs ? UI.jobs() : S.todo(g)).slice(0, 3);
    put(
      '.jobs',
      td
        .map(
          (t, i) =>
            `<button data-h="job" data-v="${i}" class="${t.u > 1 ? 'hot' : 'u' + t.u}"><i class="dot"></i><span>${UI.esc(t.t)}</span></button>`
        )
        .join('')
    );
    UI.shown = td;
    const s = UI.spot;
    put(
      '.act',
      !s
        ? ''
        : (s.snap
            ? `<button class="two soft snap" data-h="snap">${UI.pic('photo')}<span>${WORDS.ui.takeAPhoto}</span></button>`
            : '') +
            (s.none
              ? ''
              : (s.alt
                  ? `<button class="two soft" data-h="alt">${UI.pic(s.alt.icon || 'eye')}<span>${s.alt.label}</span></button>`
                  : '') +
                `<button class="one ${s.cls || ''}" data-h="act">${UI.pic(s.icon || 'hand', UI.fit1(s.icon || 'hand', 24))}<span>${s.label}</span>${s.n > (s.dot ? 0 : 1) ? `<span class="n">${s.n}</span>` : ''}</button>`)
    );
    /* it stays pressed in while you're holding it, however many times what it says changes */
    const one = h.querySelector('.act .one');
    if (one) one.classList.toggle('down', !!(LL.Main && LL.Main.held));
    aside();
  };
  UI.reset = () => {
    for (const k in last) delete last[k];
    $('hud').innerHTML = '';
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
