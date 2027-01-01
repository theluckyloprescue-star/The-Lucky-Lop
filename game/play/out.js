/* The Lucky Lop: anything that leaves the game. Sharing, saving a picture, copying, links, and moving a rescue to another device.
   Works in the Android app, on the website and in a plain browser: each step falls back to a simpler one */
(LL => {
  const O = (LL.Out = {}),
    plug = n =>
      window.Capacitor &&
      window.Capacitor.isNativePlatform &&
      window.Capacitor.isNativePlatform() &&
      window.Capacitor.Plugins &&
      window.Capacitor.Plugins[n];
  const blob = c => new Promise(r => c.toBlob(r, 'image/png')),
    NAME = 'the-lucky-lop.png';
  O.copy = async t => {
    try {
      await navigator.clipboard.writeText(t);
      return true;
    } catch (e) {
      const a = document.createElement('textarea');
      a.value = t;
      a.style.cssText = 'position:fixed;opacity:0';
      document.body.append(a);
      a.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (er) {
        /* not allowed */
      }
      a.remove();
      return ok;
    }
  };
  O.share = async (c, words) => {
    const Sh = plug('Share'),
      Fs = plug('Filesystem');
    try {
      if (Sh && Fs) {
        const f = await Fs.writeFile({ path: NAME, data: c.toDataURL('image/png').split(',')[1], directory: 'CACHE' });
        await Sh.share({ text: words, files: [f.uri], dialogTitle: WORDS.out.shareHowYouDid });
        return 'Done.';
      }
      const file = new File([await blob(c)], NAME, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: words });
        return 'Done.';
      }
    } catch (e) {
      if (e && (e.name === 'AbortError' || /cancel/i.test(e.message || ''))) return WORDS.out.notShared;
    }
    return O.save(c);
  };
  O.save = async c => {
    try {
      if (LL.host && LL.host.save) {
        const r = await LL.host.save(await blob(c), NAME);
        if (r) return r;
      }
      if (plug('Share')) return O.share(c, '');
      const u = URL.createObjectURL(await blob(c)),
        a = document.createElement('a');
      a.href = u;
      a.download = NAME;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 4000);
      return WORDS.out.savedToYourDownloads;
    } catch (e) {
      return WORDS.out.pressAndHoldThe;
    }
  };
  O.app = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  /* the app from Google Play, and is it the finished one, or the testers'? */
  O.play = () => O.app() && !!LL.IDS.play;
  O.done = () => O.play() && !LL.IDS.dev;
  O.mail = (to, subject, body) => {
    const a = document.createElement('a');
    a.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.body.append(a);
    a.click();
    a.remove();
  };
  /* the Android app cannot update itself, so its title screen looks at one small file on the rescue's website. No internet, no line */
  O.newer = async () => {
    /* Google Play does its own updates */
    if (!O.app() || O.play()) return '';
    try {
      const c = new AbortController(),
        t = setTimeout(() => c.abort(), 6000),
        r = await fetch('https://theluckylop.co.uk/game/version.json', { cache: 'no-store', signal: c.signal });
      clearTimeout(t);
      const v = r.ok && (await r.json()).version;
      return O.ahead(v) ? v : '';
    } catch (e) {
      return '';
    }
  };
  /* is that a newer version than this one? */
  O.ahead = v => {
    const n = s => String(s).split('.').map(Number),
      a = n(v),
      b = n(globalThis.LD.VERSION);
    if (!v || a.length !== 3 || a.some(isNaN)) return false;
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
    return false;
  };
  /* the last few faults, kept only here, for the "Something wrong?" page */
  LL.errs = LL.errs || [];
  const err = m => {
    m = String(m || 'unknown').slice(0, 160);
    if (!LL.errs.includes(m)) LL.errs.push(m);
    if (LL.errs.length > 3) LL.errs.shift();
  };
  O.fault = e => err(e && e.message);
  window.addEventListener('error', e => err(e.message + ' ' + (e.filename || '').split('/').pop() + ':' + e.lineno));
  window.addEventListener('unhandledrejection', e => err((e.reason && e.reason.message) || e.reason));
  O.link = u => {
    const a = document.createElement('a');
    a.href = u;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.append(a);
    a.click();
    a.remove();
  };
  /* a rescue as a line of letters. Squashed first where the browser can */
  const squash = async (b, way) =>
      new Uint8Array(
        await new Response(
          new Blob([b])
            .stream()
            .pipeThrough(way === 'in' ? new CompressionStream('gzip') : new DecompressionStream('gzip'))
        ).arrayBuffer()
      ),
    b64 = u => {
      let s = '';
      for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192));
      return btoa(s);
    },
    un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  O.pack = async o => {
    const raw = new TextEncoder().encode(JSON.stringify(o));
    try {
      return 'LOP1' + b64(await squash(raw, 'in'));
    } catch (e) {
      return 'LOP0' + b64(raw);
    }
  };
  O.unpack = async t => {
    try {
      t = t.replace(/\s+/g, '');
      if (!/^LOP[01]/.test(t)) return null;
      const u = un(t.slice(4)),
        raw = t[3] === '1' ? await squash(u, 'out') : u,
        o = JSON.parse(new TextDecoder().decode(raw));
      return o && o.v === 1 && o.g && Array.isArray(o.g.pens) && o.g.ivy ? o : null;
    } catch (e) {
      return null;
    }
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
