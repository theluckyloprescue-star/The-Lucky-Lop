/* The Lucky Lop: the camera moving in and out. It leans in when something's worth a closer look, and pulls back to show you the whole yard.
   The rest of the time the game draws one dot at a fixed size, straight onto its own canvas. While the lens is on, it draws on a second canvas
   laid over the first, at every pixel the screen's got, so the dots stay crisp and don't shimmer while they change size.
   LL.Lens.open(o), then LL.Lens.to(o, ms) as many times as you like, then LL.Lens.close(). o is any of:
     x, y   what's in the middle, in the scene's own dots
     z      how close: 1 is the ordinary view, 2 is twice as big, 0.5 shows twice as much
     dim    how dark it gets round the edges, 0 to 1
   It works on a close-up as well. Then the scene's just the size of the screen */
(LL => {
  const W = LL.World,
    UI = LL.UI,
    V = UI.view,
    L = (LL.Lens = { on: 0, flat: 0, x: 0, y: 0, z: 1, dim: 0 }),
    { round, floor, ceil, min, max, abs } = Math;
  let el = null,
    x = null,
    /* the picture at one dot to a pixel, and the same picture with every dot blown up to a whole number of pixels */
    small = null,
    big = null,
    /* which bit of the scene is in the small one, and when it was painted */
    at = null,
    was = 0,
    go = null;
  const EASE = {
      both: p => (p < 0.5 ? 4 * p * p * p : 1 - (2 - 2 * p) ** 3 / 2),
      out: p => 1 - (1 - p) ** 3,
      even: p => p
    },
    lerp = (a, b, p) => a + (b - a) * p,
    sheet = () => {
      const c = document.createElement('canvas');
      return [c, c.getContext('2d')];
    },
    /* how many of the screen's own pixels go to one dot, in the ordinary view. It's always a whole number */
    dots = () => round(V.s * V.dpr),
    /* what there is to look at. flat: it's a close-up */
    place = () => (L.flat ? W.view : W.scene);

  /* what you'd see with the camera there. It never looks past the edge of the scene, as long as the scene's big enough */
  const frame = o => {
    const sc = place(),
      k = dots() * o.z,
      w = (V.w * V.dpr) / k,
      h = (V.h * V.dpr) / k,
      top = -(sc.head || 0),
      keep = (v, lo, hi) => (hi < lo ? (lo + hi) / 2 : max(lo, min(hi, v)));
    return { k, w, h, x: keep(o.x - w / 2, 0, sc.w - w), y: keep(o.y - h / 2, top, sc.h - h) };
  };
  /* how far back you can go and still have the yard fill the screen */
  L.wide = () => {
    const sc = W.scene,
      n = dots();
    return max((V.w * V.dpr) / n / sc.w, (V.h * V.dpr) / n / (sc.h + (sc.head || 0)));
  };
  /* the nearest size to this one that needs no smoothing at all */
  L.crisp = z => max(1, round(dots() * z)) / dots();

  L.open = (o = {}) => {
    el = el || document.getElementById('lens');
    if (!x) x = el.getContext('2d');
    if (!L.on) {
      const [X, Y] = (L.flat = LL.Close.on ? 1 : 0) ? [0, 0] : [W.cam.x, W.cam.y];
      Object.assign(L, { x: X + W.view.w / 2, y: Y + W.view.h / 2, z: 1, dim: 0 });
    }
    Object.assign(L, o);
    L.on = 1;
    go = null;
    at = null;
  };
  /* over there, in this long. It finishes at once if you've asked for less movement */
  L.to = (o, ms = 1000, how = 'both') =>
    new Promise(then => {
      if (go) go.then();
      const from = { x: L.x, y: L.y, z: L.z, dim: L.dim };
      go = { from, o: { ...from, ...o }, t: 0, ms: W.calm ? 1 : ms, how: EASE[how], then };
      at = null;
    });
  /* the ordinary camera takes over from the same place */
  L.close = () => {
    if (!L.on) return;
    if (go) go.then();
    go = null;
    L.on = 0;
    if (L.flat || !W.scene || W.scene.screen) return;
    const f = frame({ ...L, z: 1 });
    W.cam.x = f.x;
    W.cam.y = f.y;
  };
  /* once the ordinary picture's been drawn underneath, this one can go */
  L.hide = () => {
    if (!el || !el.classList.contains('on')) return;
    el.classList.remove('on');
    /* the big sheets are only wanted for a few seconds at a time */
    el.width = el.height = 1;
    small = big = at = null;
  };

  /* every frame while it's on. It gives back what it drew on, ready for anything that goes on top */
  L.paint = dt => {
    const n = dots(),
      w = round(V.w * V.dpr),
      h = round(V.h * V.dpr);
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
      at = null;
    }
    el.classList.add('on');
    if (go) {
      go.t += dt * 1000 * (UI.quick || 1);
      const p = min(1, go.t / go.ms),
        e = go.how(p),
        { from: a, o: b } = go;
      for (const k of ['x', 'y', 'dim']) L[k] = lerp(a[k], b[k], e);
      L.z = a.z * (b.z / a.z) ** e;
      if (p >= 1) {
        const f = go.then;
        go = null;
        f();
      }
    }
    const f = frame(L);
    /* painting the whole yard takes a while, so when there's a lot of it, it's done twenty times a second and the camera glides over that */
    const now = performance.now();
    const gone = at && (f.x < at.x || f.y < at.y || f.x + f.w > at.x + at.w || f.y + f.h > at.y + at.h);
    if (!at || gone || now - was > at.gap) {
      /* everything this move is going to need, and a dot all the way round, but never past the edge of the scene */
      const all = [f, ...(go ? [frame(go.from), frame(go.o)] : [])],
        sc = W.scene,
        in1 = (v, lo, hi) => (hi - lo < 1 ? v : max(lo, min(hi, v))),
        /* a close-up's all painted, every time */
        r = L.flat
          ? [0, 0, W.view.w, W.view.h]
          : [
              in1(floor(min(...all.map(q => q.x))) - 1, 0, sc.w),
              in1(floor(min(...all.map(q => q.y))) - 1, -(sc.head || 0), sc.h),
              in1(ceil(max(...all.map(q => q.x + q.w))) + 1, 0, sc.w),
              in1(ceil(max(...all.map(q => q.y + q.h))) + 1, 0, sc.h)
            ];
      const sw = r[2] - r[0],
        sh = r[3] - r[1];
      if (!small) small = sheet();
      if (small[0].width !== sw || small[0].height !== sh) {
        small[0].width = sw;
        small[0].height = sh;
      }
      const v = { ...W.view },
        c = { ...W.cam };
      W.view.w = sw;
      W.view.h = sh;
      if (L.flat) LL.Close.paint(small[1], dt);
      else {
        W.cam.x = r[0];
        W.cam.y = r[1];
        W.draw(small[1]);
      }
      Object.assign(W.view, v);
      Object.assign(W.cam, c);
      at = { x: r[0], y: r[1], w: sw, h: sh, gap: sw * sh > v.w * v.h * 1.7 ? 48 : 0 };
      was = now;
    }
    const X = f.x - at.x,
      Y = f.y - at.y,
      whole = round(f.k);
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    if (abs(f.k - whole) < 0.004) {
      /* a whole number of pixels to a dot: it goes straight on */
      x.imageSmoothingEnabled = false;
      x.drawImage(small[0], round(-X * whole), round(-Y * whole), at.w * whole, at.h * whole);
    } else {
      const m = ceil(f.k),
        cw = min(at.w - floor(X), ceil(f.w) + 2),
        ch = min(at.h - floor(Y), ceil(f.h) + 2);
      if (!big) big = sheet();
      if (big[0].width < cw * m || big[0].height < ch * m) {
        /* big enough for the whole of this move, so it's only made the once */
        const ks = go ? [frame(go.from).k, frame(go.o).k] : [f.k];
        let a = 0,
          b = 0;
        for (let j = floor(min(...ks)); j <= ceil(max(...ks)); j++) {
          const k = max(j, min(...ks));
          a = max(a, (ceil(w / k) + 3) * (j + 1));
          b = max(b, (ceil(h / k) + 3) * (j + 1));
        }
        big[0].width = max(a, cw * m);
        big[0].height = max(b, ch * m);
      }
      const b = big[1];
      b.imageSmoothingEnabled = false;
      b.drawImage(small[0], floor(X), floor(Y), cw, ch, 0, 0, cw * m, ch * m);
      x.imageSmoothingEnabled = true;
      x.imageSmoothingQuality = 'medium';
      x.drawImage(big[0], 0, 0, cw * m, ch * m, -(X - floor(X)) * f.k, -(Y - floor(Y)) * f.k, cw * f.k, ch * f.k);
    }
    if (L.dim > 0.01) {
      const q = x.createRadialGradient(w / 2, h / 2, h * 0.34, w / 2, h / 2, w * 0.62);
      q.addColorStop(0, 'rgba(18,13,24,0)');
      q.addColorStop(1, `rgba(18,13,24,${0.78 * L.dim})`);
      x.fillStyle = q;
      x.fillRect(0, 0, w, h);
    }
    /* whatever's drawn next is measured in dots, the same as on the ordinary canvas */
    x.setTransform(n, 0, 0, n, 0, 0);
    x.imageSmoothingEnabled = false;
    return x;
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
