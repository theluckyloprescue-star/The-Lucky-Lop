/* The Lucky Lop: what's really outside the window by the shed door, for the last look out of it at night.
   The yard you walk about in is drawn from above. This is the same yard from inside, at the height your eyes are: every single thing in it is where it
   really stands, so whatever's in front of the window is in front of it here, and whatever's behind the shed can't be seen at all.
   The window's in the front of the shed. It looks down the yard, the same way as the bench, so it has the bench's hills and the bench's village.
   Nothing's stretched. Everything's drawn again in the window's own dots, at the size it'd be from here.
   window.js says which way you're looking, and puts in whatever moves */
(LL => {
  const { Px, rnd, hex, WOOD, INK } = LL,
    W = LL.World,
    S = globalThis.Sim,
    D = globalThis.LD,
    { round, floor, ceil, min, max, abs, sin, cos, hypot, sqrt, PI } = Math,
    Y = (LL.paneYard = {}),
    BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
    bay = (x, y) => (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

  /* ---------- the same drawings, another size ----------
     Px.at says how big, and then whatever's drawn comes out that size, a dot at a time: a line's still one dot wide, and a plank's still a row of whole dots.
     w and h are what the drawing thinks it is. W and H are how many dots there really are */
  class Big extends Px {
    constructor(w, h, k) {
      super(max(1, round(w * k.x)), max(1, round(h * k.y)));
      this.W = this.w;
      this.H = this.h;
      this.w = w;
      this.h = h;
      this.k = k;
    }
    dot(x, y, c, a = 1) {
      if (x < 0 || y < 0 || x >= this.W || y >= this.H) return;
      const i = (y * this.W + x) * 4,
        d = this.d,
        v = hex(c);
      if (a >= 1 || !d[i + 3]) {
        d[i] = v[0];
        d[i + 1] = v[1];
        d[i + 2] = v[2];
        d[i + 3] = a >= 1 ? 255 : a * 255;
      } else for (let j = 0; j < 3; j++) d[i + j] += (v[j] - d[i + j]) * a;
    }
    real(x, y) {
      return x >= 0 && y >= 0 && x < this.W && y < this.H && this.d[(y * this.W + x) * 4 + 3] > 0;
    }
    fill(x0, y0, x1, y1, c, a) {
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) this.dot(x, y, c, a);
      return this;
    }
    set(x, y, c, a) {
      const { x: q, y: r } = this.k;
      x |= 0;
      y |= 0;
      this.fill(round(x * q), round(y * r), round((x + 1) * q), round((y + 1) * r), c, a);
    }
    on(x, y) {
      return this.real(floor(((x | 0) + 0.5) * this.k.x), floor(((y | 0) + 0.5) * this.k.y));
    }
    hole(x, y) {
      const { x: q, y: r } = this.k;
      for (let b = round(y * r); b < round((y + 1) * r); b++)
        for (let a = round(x * q); a < round((x + 1) * q); a++)
          if (a >= 0 && b >= 0 && a < this.W && b < this.H) this.d[(b * this.W + a) * 4 + 3] = 0;
    }
    /* however small it gets, there's always one dot of it */
    rect(x, y, w, h, c, a) {
      if (w <= 0 || h <= 0) return this;
      const { x: q, y: r } = this.k,
        x0 = round(floor(x) * q),
        y0 = round(floor(y) * r);
      return this.fill(
        x0,
        y0,
        max(x0 + 1, round((floor(x) + ceil(w)) * q)),
        max(y0 + 1, round((floor(y) + ceil(h)) * r)),
        c,
        a
      );
    }
    line(x0, y0, x1, y1, c, a) {
      const { x: q, y: r } = this.k,
        th = max(1, round(min(q, r) * 0.8)),
        A = (x0 + 0.5) * q,
        B = (y0 + 0.5) * r,
        dx = (x1 - x0) * q,
        dy = (y1 - y0) * r,
        n = ceil(max(abs(dx), abs(dy))) || 1;
      for (let i = 0; i <= n; i++) {
        const X = floor(A + (dx * i) / n - (th - 1) / 2),
          Z = floor(B + (dy * i) / n - (th - 1) / 2);
        if (abs(dx) > abs(dy)) this.fill(X, Z, X + 1, Z + th, c, a);
        else this.fill(X, Z, X + th, Z + 1, c, a);
      }
      return this;
    }
    oval(cx, cy, rx, ry, c, a) {
      const { x: q, y: r } = this.k;
      cx *= q;
      cy *= r;
      rx = max(0.6, rx * q);
      ry = max(0.6, ry * r);
      for (let y = floor(cy - ry); y <= cy + ry; y++)
        for (let x = floor(cx - rx); x <= cx + rx; x++)
          if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) this.dot(x, y, c, a);
      return this;
    }
    put(s, X, Z, w, h, get) {
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const i = get(x, y),
            a = s.d[i + 3],
            tx = X + x,
            ty = Z + y;
          if (!a || tx < 0 || ty < 0 || tx >= this.W || ty >= this.H) continue;
          const o = (ty * this.W + tx) * 4;
          if (a === 255 || !this.d[o + 3]) for (let k = 0; k < 4; k++) this.d[o + k] = s.d[i + k];
          else for (let k = 0; k < 3; k++) this.d[o + k] += ((s.d[i + k] - this.d[o + k]) * a) / 255;
        }
      return this;
    }
    blit(s, X, Z, flip) {
      const { x: q, y: r } = this.k,
        x0 = round((X | 0) * q),
        y0 = round((Z | 0) * r);
      if (s.k) return this.put(s, x0, y0, s.W, s.H, (x, y) => (y * s.W + (flip ? s.W - 1 - x : x)) * 4);
      return this.put(
        s,
        x0,
        y0,
        round(s.w * q),
        round(s.h * r),
        (x, y) =>
          (min(s.h - 1, floor((y + 0.5) / r)) * s.w + min(s.w - 1, floor(((flip ? s.w * q - 1 - x : x) + 0.5) / q))) * 4
      );
    }
    edge(t, fn) {
      const l = [];
      for (let y = 0; y < this.H; y++)
        for (let x = 0; x < this.W; x++)
          if (!t.real(x, y) && (t.real(x - 1, y) || t.real(x + 1, y) || t.real(x, y - 1) || t.real(x, y + 1)))
            l.push([x, y]);
      l.forEach(([x, y]) => fn(x, y));
      return this;
    }
    /* the further off it is, the fainter the line round it */
    outline(c) {
      return this.edge(this, (x, y) => this.dot(x, y, c, this.k.ink));
    }
    part(fn, line, a = 0.55) {
      const t = new Big(this.w, this.h, this.k);
      fn(t);
      if (line) this.edge(t, (x, y) => this.real(x, y) && this.dot(x, y, line, a));
      return this.put(t, 0, 0, t.W, t.H, (x, y) => (y * t.W + x) * 4);
    }
    /* art.js does this for everything that's round. Here it's worked out once for each dot, and the light on it from the dots either side: there are a lot of leaves on a tree */
    soft(list, ramp, o = {}) {
      const { x: q, y: r } = this.k,
        s = sqrt(q * r),
        k = max(0.8, (o.k ?? 2.5) * s),
        deep = max(1, (o.depth ?? 5) * s),
        fur = (o.fur || 0) * min(1.4, s),
        bias = o.bias || 0,
        seed = o.seed || 1,
        n = ramp.length - 1,
        pad = list.length > 1 ? k : 1.5,
        L = [];
      let x0 = 1e9,
        y0 = 1e9,
        x1 = -1e9,
        y1 = -1e9;
      for (const [cx, cy, a, b, t = 0] of list) {
        const X = cx * q,
          Z = cy * r,
          A = max(0.7, a * q),
          C = max(0.7, b * r),
          e = max(A, C) + pad;
        L.push(X, Z, A, C, cos(t), sin(t), min(A, C));
        x0 = min(x0, X - e);
        x1 = max(x1, X + e);
        y0 = min(y0, Z - e);
        y1 = max(y1, Z + e);
      }
      x0 = floor(x0) - 1;
      y0 = floor(y0) - 1;
      const w = ceil(x1) + 2 - x0,
        h = ceil(y1) + 2 - y0,
        F = new Float32Array(w * h),
        H = new Float32Array(w * h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          let m = 1e9;
          for (let i = 0; i < L.length; i += 7) {
            const dx = x + x0 + 0.5 - L[i],
              dy = y + y0 + 0.5 - L[i + 1],
              u = (dx * L[i + 4] + dy * L[i + 5]) / L[i + 2],
              v = (dy * L[i + 4] - dx * L[i + 5]) / L[i + 3],
              d = (sqrt(u * u + v * v) - 1) * L[i + 6],
              g = k - abs(m - d);
            m = g > 0 ? min(m, d) - (g / k) * g * 0.25 : min(m, d);
          }
          F[y * w + x] = m;
          const e = min(1, max(0, -m / deep));
          H[y * w + x] = sqrt(1 - (1 - e) * (1 - e)) * deep;
        }
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x,
            j = fur ? (rnd(x + x0, (y + y0) >> 1, seed) - 0.5) * fur : 0;
          if (F[i] + j * 1.4 > 0) continue;
          const a = (H[i - 1] - H[i + 1]) / 2,
            b = (H[i - w] - H[i + w]) / 2,
            v = (a * -0.42 + b * -0.68 + 0.6) / sqrt(a * a + b * b + 1) + bias + j * 0.35;
          this.dot(x + x0, y + y0, ramp[min(n, v < -0.02 ? 0 : v < 0.34 ? 1 : v < 0.7 ? 2 : v < 0.92 ? 3 : 4)], o.a);
        }
      return this;
    }
    planks(x, y, w, h, ramp, v, step) {
      const { x: q, y: r } = this.k,
        x0 = round(x * q),
        y0 = round(y * r),
        n = max(3, step * (v ? q : r));
      for (let j = 0; j < round((y + h) * r) - y0; j++)
        for (let i = 0; i < round((x + w) * q) - x0; i++) {
          const u = v ? i : j,
            b = floor(u / n),
            a = u - ceil(b * n);
          this.dot(
            x0 + i,
            y0 + j,
            a < 0 || u + 1 >= (b + 1) * n
              ? ramp[0]
              : a < 1
                ? ramp[3]
                : rnd(v ? b * 9 + (j >> 3) : i >> 3, v ? a : b * 7 + a, 3) > 0.82
                  ? ramp[1]
                  : ramp[2]
          );
        }
      return this;
    }
    tiles(x, y, w, h, c, se) {
      const { x: q, y: r } = this.k,
        SNOW = ['#b9c8da', '#e8eff5', '#ffffff'],
        x0 = round(x * q),
        y0 = round(y * r),
        X = round((x + w) * q) - x0,
        Z = round((y + h) * r) - y0,
        tall = max(3, round(6 * r)),
        wide = max(5, round(10 * q));
      for (let j = 0; j < Z; j++)
        for (let i = 0; i < X; i++) {
          const k = j % tall,
            e = k === tall - 1 || (i + (floor(j / tall) % 2) * (wide >> 1)) % wide === 0,
            u = se === 'winter' && j < Z - 7 * r ? SNOW : c;
          this.dot(x0 + i, y0 + j, e ? u[0] : k === 0 ? u[2] : u[1]);
        }
      return this.fill(x0 - 1, y0 + Z - 1, x0 + X + 1, y0 + Z + max(1, round(r)) - 1, c[0]);
    }
    /* you can't read it from over here. You can see there's something written on it */
    text(s, x, y, c) {
      const { x: q, y: r } = this.k;
      if (q >= 0.95 && r >= 0.95) {
        const t = { set: (a, b, e, f) => this.set(a, b, e, f) };
        return LL.text(t, s, x, y, c);
      }
      let X = round(x * q);
      const Z = round((y + 1.5) * r),
        h = max(2, round(6 * r));
      for (const ch of s) {
        const w = max(1, round((ch === ' ' ? 3 : LL.width(ch) + 1) * q));
        if (ch !== ' ')
          for (let j = 0; j < h; j++)
            for (let i = 0; i < max(1, w - 1); i++)
              if (i === 0 || rnd(ch.charCodeAt(0), i + j * 5, 3) > 0.45) this.dot(X + i, Z + j, c, 0.85);
        X += w;
      }
      return x;
    }
    /* somebody's left a light on */
    pane(x, y, w, h) {
      const { x: q, y: r } = this.k,
        y0 = round(y * r),
        y1 = round((y + h) * r),
        f = hex('#f4ead2');
      for (let b = y0; b < y1; b++)
        for (let a = round(x * q); a < round((x + w) * q); a++) {
          const i = (b * this.W + a) * 4;
          if (this.d[i] === f[0] && this.d[i + 1] === f[1] && this.d[i + 2] === f[2]) continue;
          const u = (b - y0) / (y1 - y0);
          this.dot(a, b, u < 0.3 ? '#fff0b8' : u < 0.7 ? '#ffdc8a' : '#ffc766');
        }
    }
    canvas() {
      const c = document.createElement('canvas');
      c.width = this.W;
      c.height = this.H;
      c.getContext('2d').putImageData(new ImageData(this.d, this.W, this.H), 0, 0);
      return c;
    }
  }
  Px.Big = Big;
  /* fn draws something. x and y: how many times its own size */
  const sized = (fn, x, y = x) => {
    const s = min(x, y),
      ink = s > 1 ? 1 : s > 0.75 ? 0.75 : 0.5;
    Px.at = { x, y, ink };
    try {
      return fn();
    } finally {
      Px.at = null;
    }
  };

  /* ---------- where your eyes are ----------
     Places are the yard's own: across, down the page (that's away from the shed), and up. turn: how far round to the right you're looking, from straight out.
     hz: how far down the picture the horizon is */
  const EX = 445,
    EZ = 156,
    EYE = 46,
    NEAR = 6;
  const looking = (w, h, turn, hz) => {
    const a = (turn * PI) / 180,
      s = sin(a),
      c = cos(a),
      f = w * 0.555,
      cx = w / 2,
      p = new Px(w, h),
      d = p.d,
      /* how far away the nearest thing is, at every dot */
      far = new Float32Array(w * h).fill(1e9),
      /* what sort of thing it is, for the line round it */
      who = new Uint8Array(w * h),
      /* and which bits are ground: 1 grass, 2 path, 3 slabs */
      kind = new Uint8Array(w * h),
      /* how far away the nearest bit of wire is */
      wire = new Float32Array(w * h).fill(1e9);
    const V = { w, h, turn, hz, f, cx, p, far, who, kind, wire };
    /* somewhere in the yard, in the picture: across, down, and how far away it is */
    V.at = (x, y, z = 0) => {
      const dx = x - EX,
        dy = y - EZ,
        t = dy * c - dx * s;
      return [cx + (f * (-dx * c - dy * s)) / t, hz + (f * (EYE - z)) / t, t];
    };
    /* and back again: where a dot is, if it's this far away */
    V.where = (x, y, t) => {
      const r = (x + 0.5 - cx) / f;
      return [EX + t * (-s - c * r), EZ + t * (c - s * r), EYE - (t * (y + 0.5 - hz)) / f];
    };
    const put = (i, t, v, k) => {
      far[i] = t;
      who[i] = k;
      kind[i] = 0;
      i *= 4;
      d[i] = v[0];
      d[i + 1] = v[1];
      d[i + 2] = v[2];
      d[i + 3] = 255;
    };
    V.put = put;
    /* a flat thing with four corners: one corner, the two sides that go from it, and what colour it is at every spot on it.
       thin: it's wire, with holes in it. So the dots of it go on what's behind it, and don't get in the way of anything */
    V.face = (o, u, v, paint, k = 0, thin = 0) => {
      const lu = hypot(...u),
        lv = hypot(...v),
        U = u.map(q => q / lu),
        U2 = v.map(q => q / lv),
        N = [U[1] * U2[2] - U[2] * U2[1], U[2] * U2[0] - U[0] * U2[2], U[0] * U2[1] - U[1] * U2[0]],
        e = [o[0] - EX, o[1] - EZ, o[2] - EYE],
        K = e[0] * N[0] + e[1] * N[1] + e[2] * N[2];
      /* which dots it could be in. Whatever's level with your ears doesn't count */
      const cs = [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1]
        ].map(([i, j]) => {
          const x = e[0] + u[0] * i + v[0] * j,
            y = e[1] + u[1] * i + v[1] * j;
          return [-x * c - y * s, y * c - x * s, -(e[2] + u[2] * i + v[2] * j)];
        }),
        l = [];
      cs.forEach((a, i) => {
        const b = cs[(i + 1) % 4];
        if (a[1] >= NEAR) l.push(a);
        if (a[1] >= NEAR !== b[1] >= NEAR) {
          const q = (NEAR - a[1]) / (b[1] - a[1]);
          l.push(a.map((v, n) => v + (b[n] - v) * q));
        }
      });
      if (!l.length) return;
      const xs = l.map(q => cx + (f * q[0]) / q[1]),
        ys = l.map(q => hz + (f * q[2]) / q[1]),
        x0 = max(0, floor(min(...xs))),
        x1 = min(w - 1, ceil(max(...xs))),
        y0 = max(0, floor(min(...ys))),
        y1 = min(h - 1, ceil(max(...ys)));
      for (let y = y0; y <= y1; y++) {
        const dz = -(y + 0.5 - hz) / f;
        for (let x = x0; x <= x1; x++) {
          const r = (x + 0.5 - cx) / f,
            dx = -s - c * r,
            dy = c - s * r,
            q = dx * N[0] + dy * N[1] + dz * N[2];
          if (abs(q) < 1e-7) continue;
          const t = K / q,
            i = y * w + x;
          if (t < NEAR || t >= far[i]) continue;
          const a = t * dx - e[0],
            b = t * dy - e[1],
            g = t * dz - e[2],
            A = a * U[0] + b * U[1] + g * U[2],
            B = a * U2[0] + b * U2[1] + g * U2[2];
          if (A < 0 || B < 0 || A > lu || B > lv) continue;
          const C = paint(A, B, t, x, y);
          if (!C) continue;
          const col = typeof C === 'string' ? hex(C) : C;
          if (thin) {
            if (d[i * 4 + 3]) for (let e = 0; e < 3; e++) d[i * 4 + e] += (col[e] - d[i * 4 + e]) * thin;
            if (t < wire[i]) wire[i] = t;
          } else put(i, t, col, k);
        }
      }
    };
    /* a post, a rail, a leg. col: [dark, middle, light] */
    V.beam = (a, b, wide, col, k = 0) => {
      const eye = q => {
        const x = q[0] - EX,
          y = q[1] - EZ;
        return [-x * c - y * s, y * c - x * s, EYE - q[2]];
      };
      let A = eye(a),
        B = eye(b);
      if (A[1] < NEAR && B[1] < NEAR) return;
      if (A[1] < NEAR || B[1] < NEAR) {
        if (B[1] < NEAR) [A, B] = [B, A];
        const q = (NEAR - A[1]) / (B[1] - A[1]);
        A = A.map((v, i) => v + (B[i] - v) * q);
      }
      const [lo, mid, hi] = col.map(hex),
        ax = cx + (f * A[0]) / A[1],
        ay = hz + (f * A[2]) / A[1],
        bx = cx + (f * B[0]) / B[1],
        by = hz + (f * B[2]) / B[1],
        up = abs(by - ay) > abs(bx - ax),
        n = max(1, ceil(max(abs(by - ay), abs(bx - ax))));
      if (n > 4000) return;
      for (let i = 0; i <= n; i++) {
        const q = i / n,
          x = ax + (bx - ax) * q,
          y = ay + (by - ay) * q,
          t = 1 / (1 / A[1] + (1 / B[1] - 1 / A[1]) * q),
          th = max(1, round((wide * f) / t));
        for (let j = 0; j < th; j++) {
          const X = up ? round(x - th / 2) + j : floor(x),
            Z = up ? floor(y) : round(y - th / 2) + j;
          if (X < 0 || Z < 0 || X >= w || Z >= h) continue;
          const m = Z * w + X;
          if (t - 0.6 < far[m]) put(m, t - 0.6, j === 0 && th > 1 ? hi : j === th - 1 && th > 2 ? lo : mid, k);
        }
      }
    };
    /* a drawing, stood up facing you. X, Z: where the middle of the bottom of it goes, in the picture. t: how far away */
    V.stamp = (q, X, Z, t) => {
      const qw = q.W || q.w,
        qh = q.H || q.h,
        x0 = round(X - qw / 2),
        y0 = round(Z - qh);
      for (let y = max(0, -y0); y < qh && y0 + y < h; y++)
        for (let x = max(0, -x0); x < qw && x0 + x < w; x++) {
          const n = (y * qw + x) * 4,
            al = q.d[n + 3];
          if (!al) continue;
          const i = (y0 + y) * w + x0 + x;
          if (t >= far[i]) continue;
          if (al === 255 || !d[i * 4 + 3]) put(i, t, [q.d[n], q.d[n + 1], q.d[n + 2]], 0);
          else {
            const o = i * 4;
            for (let e = 0; e < 3; e++) d[o + e] += ((q.d[n + e] - d[o + e]) * al) / 255;
            far[i] = t;
            who[i] = kind[i] = 0;
          }
        }
    };
    return V;
  };
  Y.looking = looking;

  /* ---------- the ground ---------- */
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  /* the big pale patches and the dark ones are the ones you walk over in the day: scene.js */
  const lie = (x, y) => sin(x * 0.031 + y * 0.017) + sin(y * 0.053 - x * 0.023 + 2) + sin((x + y) * 0.011);
  const ground = (V, g, se, sc) => {
    const { w, h, hz, f, far } = V,
      G = LL.SEASON[se].g.map(hex),
      T = [mix(G[2], G[3], 0.4), G[2], mix(G[1], G[2], 0.55), mix(G[1], G[2], 0.12), mix(G[0], G[1], 0.72)],
      P = (
        se === 'winter' ? ['#8b8ea3', '#b3b8c8', '#cfd4de', '#e6e9ee'] : ['#9a7a58', '#bd9a6c', '#d3b384', '#e5cb9e']
      ).map(hex),
      SLAB = (se === 'winter' ? ['#7d86a0', '#9aa3b8', '#aeb6c8'] : ['#6d6876', '#8f8a8c', '#a5a0a1']).map(hex),
      ways = LL.Yard.narrow(g, W.ways(g, sc.lack)).map(([l, r]) => {
        const xs = l.map(q => q[0]),
          ys = l.map(q => q[1]);
        return { l, r, box: [min(...xs) - r - 9, min(...ys) - r - 9, max(...xs) + r + 9, max(...ys) + r + 9] };
      }),
      /* how far off the nearest path it is. Less than nothing, and it's on one */
      path = (x, y) => {
        let n = 9;
        for (const { l, r, box } of ways) {
          if (x < box[0] || y < box[1] || x > box[2] || y > box[3]) continue;
          for (let i = 0; i < l.length - 1; i++) {
            const [a, b] = l[i],
              [q, s] = l[i + 1],
              L = (q - a) ** 2 + (s - b) ** 2 || 1,
              u = max(0, min(1, ((x - a) * (q - a) + (y - b) * (s - b)) / L));
            n = min(n, hypot(x - a - u * (q - a), (y - b - u * (s - b)) * 1.25) - r);
          }
        }
        return n;
      },
      pens = ['A', 'B', 'C', 'D', 'E'].filter(id => S.pen(g, id)).map(id => W.PENS[id]),
      /* where it stops being yours */
      east = LL.Land.near(g, 'meadow') ? sc.w : 958,
      south = LL.Land.near(g, 'field') ? sc.h : 556,
      foot = hz + (f * EYE) / 420,
      H = h - foot;
    V.ground = (y0, y1) => {
      for (let y = max(y0, ceil(hz)); y < min(h, y1); y++) {
        const t = (f * EYE) / (y + 0.5 - hz),
          /* how much ground there is in one dot */
          big = t / f;
        for (let x = 0; x < w; x++) {
          const [X, Z] = V.where(x, y, t),
            i = y * w + x;
          if (Z > south || X < 2 || X > east) continue;
          const e = (bay(x, y) - 0.5) * 1.1,
            run = pens.find(([a, b]) => X > a - 4 && X < a + 124 && Z > b - 3 && Z < b + 97),
            n = run
              ? 9
              : path(X, Z) + sin(X * 0.37 + Z * 0.21) * 0.7 + sin(X * 0.11 - Z * 0.5) * 0.6 + e * min(1.4, big + 0.5);
          let c,
            k = 1;
          if (run && !(X > run[0] && X < run[0] + 120 && Z > run[1] && Z < run[1] + 92)) {
            const a = X - run[0] + 3,
              b = Z - run[1] + 2;
            c = SLAB[min(a % 9, b % 9) < max(0.7, big) ? 0 : rnd(floor(a / 9), floor(b / 9), 4) > 0.6 ? 2 : 1];
            k = 3;
          } else if (n < 0) {
            k = 2;
            /* flat stones, here and there along it */
            const a = floor(X / 13),
              b = floor(Z / 9),
              u = X - a * 13 - 3.5 - rnd(a, b, 21) * 6,
              v = Z - b * 9 - 3 - rnd(a, b, 22) * 3,
              m = n < -4 && rnd(a, b, 23) > 0.62 ? hypot(u / 3.2, v / 1.9) : 9;
            c =
              m < 0.8
                ? P[3]
                : m < 1.1
                  ? P[0]
                  : n > -1.3
                    ? P[0]
                    : n > -2.8
                      ? P[1]
                      : P[
                          rnd(floor(x / 3), y, 5) > 0.95
                            ? 1
                            : rnd(x >> 1, y, 6) > 0.96
                              ? 3
                              : n < -5 && bay(x, y) < 0.22
                                ? 3
                                : 2
                        ];
          } else {
            const m = lie(X, Z);
            let q = (max(0, y - foot) / H) ** 0.8 * 3.6 - (m > 1.05 ? 0.8 : m < -1.25 ? -0.9 : 0) + (run ? 0.3 : 0);
            /* the grass grows over the edge of a path */
            if (n < 2) q += 0.6;
            q = max(0, min(3.99, q));
            const j = floor(q);
            c = T[j + ((q - j - 0.3) / 0.4 > bay(x, y) ? 1 : 0)];
          }
          V.put(i, t, c, 0);
          V.kind[i] = k;
        }
      }
    };
    /* blades of it, longer the nearer they are. Never on a path */
    V.blades = () => {
      for (let i = 0; i < w * 0.9; i++) {
        const v = rnd(i, 6, 4) ** 0.62,
          x = floor(rnd(i, 5, 4) * w),
          y = floor(foot + 5 + v * (H - 5)),
          m = y * w + x;
        if (y >= h || V.kind[m] !== 1) continue;
        const n = 1 + v * 5,
          t = far[m] * 0.99,
          c = [T[4], G[3], T[1]];
        for (const [a, q, e] of [
          [-2, 0.7, 0],
          [0, 1, 1],
          [2, 0.8, 2]
        ])
          for (let b = 0; b <= n * q; b++) {
            const X = round(x + a * v * (1 + (b / n) * 0.7)),
              j = round(y - b) * w + X;
            if (X >= 0 && X < w && j >= 0 && far[j] >= t) V.put(j, far[j], c[(i + e) % 3], 0);
          }
      }
    };
  };
  /* what somebody or something throws on the ground, even at night */
  const shade = (V, x, y, r, k = 0.26) => {
    const [X, Z, t] = V.at(x, y);
    if (t < NEAR) return;
    const a = (V.f * r) / t,
      b = max(1.4, (V.f * EYE * r * 0.5) / (t * t));
    for (let j = floor(-b); j <= b; j++)
      for (let i = floor(-a); i <= a; i++) {
        const m = 1 - hypot(i / a, j / b),
          X1 = round(X + i),
          Y1 = round(Z + j),
          n = Y1 * V.w + X1;
        if (m <= 0 || X1 < 0 || Y1 < 0 || X1 >= V.w || Y1 >= V.h || !V.kind[n]) continue;
        if (m > 0.3 || m * 3.3 > bay(X1, Y1))
          for (let e = 0; e < 3; e++) V.p.d[n * 4 + e] += ([20, 32, 62][e] - V.p.d[n * 4 + e]) * k;
      }
  };

  /* ---------- what's stood on it ---------- */
  const POST = [WOOD[0], WOOD[2], WOOD[4]],
    WIRE = hex('#dfe4ea'),
    HIGH = 24;
  /* one of the runs. A bit at a time: the wood, and then the wire, which has to go on after whatever's behind it */
  const run = (V, x, y, w, h, gate) => {
    const post = (a, b) => V.beam([a, b, 0], [a, b, HIGH + 0.5], 3, POST, 1),
      rail = (a, b, c, d, z, q = 2.6) => V.beam([a, b, z], [c, d, z], q, POST, 1);
    for (const a of [x, x + w]) for (const b of [y, y + h]) post(a, b);
    for (const b of [y, y + h]) {
      rail(x, b, x + w, b, HIGH - 1);
      rail(x, b, x + w, b, 1.4);
      if (gate) post(x + w / 2, b);
    }
    for (const a of [x, x + w]) {
      rail(a, y, a, y + h, HIGH - 1);
      rail(a, y, a, y + h, 1.4);
    }
    if (!gate) return;
    rail(x + w / 2, y, x + w / 2, y + h, HIGH - 1, 2);
    /* the way in. It's on a hinge at the end nearest the shed's side of the yard, and it's got a lock on. When it's open, it's right open */
    const d = x + w / 2 + 8,
      b = y + h,
      open = gate === 'open',
      at = q => (open ? [d + 20 - q * 0.42, b + q * 0.9] : [d + 20 - q, b + 0.4]);
    for (const q of [0, 20]) {
      const [X, Z] = at(q);
      V.beam([X, Z, 1], [X, Z, HIGH - 1.5], 2, POST, 1);
    }
    for (const z of [2.6, HIGH - 2.5]) V.beam([...at(0), z], [...at(20), z], 2, POST, 1);
    const [X, Z] = at(18);
    V.beam([X, Z + 0.6, 10], [X, Z + 0.6, 14], 3, ['#8a6a10', '#ffd400', '#fff0a0'], 1);
    if (open) for (const q of [d, d + 20]) V.beam([q, b, 0], [q, b, HIGH], 2, POST, 1);
  };
  const wires = (V, x, y, w, h, gate) => {
    const net = st => (a, b, t, X, Z) => {
        /* it's thin, so it's only ever a dot wide. Too far off to see the holes, and it's a haze */
        const big = t / V.f;
        if (big * 2.2 > st) return (X + Z) & 1 ? WIRE : null;
        return a % st < big || b % st < big ? WIRE : null;
      },
      d = x + w / 2 + 8,
      up = [0, 0, HIGH - 1],
      wall = (a, b, u) => V.face([a, b, 0], u, up, net(3.4), 0, 0.3);
    wall(x, y, [w, 0, 0]);
    if (gate === 'open') {
      wall(x, y + h, [d - x, 0, 0]);
      wall(d + 20, y + h, [x + w - d - 20, 0, 0]);
      wall(d + 20, y + h, [-8.4, 18, 0]);
    } else wall(x, y + h, [w, 0, 0]);
    for (const a of [x, x + w]) wall(a, y, [0, h, 0]);
    V.face([x, y, HIGH], [w, 0, 0], [0, h, 0], net(4.6), 0, 0.13);
  };
  /* the dark line round anything that's near enough to have one */
  const edges = V => {
    const { w, h, far, who, p } = V,
      ink = hex(INK),
      l = [];
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (who[i] === 1) continue;
        let t = 1e9;
        for (const j of [i - 1, i + 1, i - w, i + w]) if (who[j] === 1) t = min(t, far[j]);
        if (t < far[i] - 1.5) l.push([i, t]);
      }
    for (const [i, t] of l) {
      const a = max(0.24, min(0.95, 1.2 - t / 260));
      if (!p.d[i * 4 + 3]) V.put(i, t, ink, 0);
      else {
        for (let e = 0; e < 3; e++) p.d[i * 4 + e] += (ink[e] - p.d[i * 4 + e]) * a;
        far[i] = t;
      }
    }
  };

  /* leaves: one clump of a hedge, the size it is from here */
  const clumps = new Map(),
    clump = (se, r, bias, seed) => {
      const q = max(3, round(r * 2)),
        k = [se, q, bias, seed].join();
      if (!clumps.has(k)) {
        const p = new Px(q * 2 + 6, q * 2 + 6);
        p.soft([[q + 3, q + 3, q * 0.66, q * 0.5]], LL.Bench.art.HEDGE[se], {
          k: 1,
          depth: max(1.2, q * 0.45),
          fur: 0.7,
          bias,
          seed
        });
        clumps.set(k, p);
      }
      return clumps.get(k);
    },
    HEDGE = 25;
  /* one bush's worth of it. along: does it go across the bottom of the yard, or down the side */
  const hedge = (V, x, y, i, se, along) => {
    const [X, , t] = V.at(x, y);
    if (t < NEAR || X < -40 || X > V.w + 40) return;
    const s = V.f / t,
      R = LL.Bench.art.HEDGE[se],
      half = 9.5,
      to = o => (along ? [x + o, y] : [x, y + o]);
    /* solid, behind the leaves */
    V.face([...to(-half), 0], [...(along ? [half * 2, 0] : [0, half * 2]), 0], [0, 0, HEDGE * 0.76], (a, b) =>
      b < 4 ? R[0] : R[1]
    );
    for (const [n, at, r0, bias] of [
      [2, 0.86, 0.24, -0.42],
      [1, 0.58, 0.29, -0.2],
      [0, 0.28, 0.3, 0.02]
    ])
      for (const j of [0, 1]) {
        const q = i * 2 + j,
          o = (j - 0.5) * half + (n - 1) * 3.2 + (rnd(q, n, 7) - 0.5) * 2,
          l = to(o),
          m = l[along ? 0 : 1],
          top = HEDGE + sin(m / 41) * 1.8 + sin(m / 15) * 0.8,
          [a, b, d] = V.at(...l, top * (1 - at) + (rnd(q, n + 4, 7) - 0.5) * 2),
          c = clump(se, HEDGE * (r0 + rnd(q, n, 9) * 0.1) * (V.f / d), bias, q & 3);
        V.stamp(c, a, b + c.h / 2, d - 3 + n);
      }
    /* may blossom in spring, dog roses after */
    if ((se !== 'spring' && se !== 'summer') || rnd(i, 1, 8) < 0.5) return;
    const C = se === 'spring' ? ['#ffffff', '#fbeaf0'] : ['#f7b7c8', '#ffe3ea'];
    for (let j = 0; j < (se === 'spring' ? 7 : 3); j++) {
      const [a, b, d] = V.at(...to(rnd(i, j, 11) * 13 - 6), HEDGE * (0.4 + rnd(i, 2, 8) * 0.4) + rnd(i, j, 12) * 6 - 3);
      for (let e = 0; e < max(1, round(s * 1.8)); e++) {
        const X1 = round(a) + e,
          Y1 = round(b),
          m = Y1 * V.w + X1;
        if (X1 >= 0 && X1 < V.w && Y1 >= 0 && Y1 < V.h && d - 6 < V.far[m]) V.put(m, d - 6, hex(C[j % 2]), 0);
      }
    }
  };

  /* any drawing out of the yard, stood where it stands. low: how much flatter it looks from here. up: how far off the ground it is */
  const stand = (V, how, x, y, o = {}) => {
    const [X, Z, t] = V.at(x, y, o.up || 0);
    if (t < 24) return;
    const s = V.f / t,
      low = o.low || 1,
      q = sized(how, s, s * low),
      w = q.W || q.w;
    if (X + w / 2 < 0 || X - w / 2 > V.w) return;
    V.stamp(q, X, Z + 2 * s * low, t - 1);
  };
  /* one that's lying on the ground. The drawing's of the top of it, so from here you only see the edge. a: what the yard's got. deep: how far it goes back. up: how thick it is */
  const lay = (V, a, x, y, deep, up) => {
    const [X, Z, t] = V.at(x, y - deep / 2);
    if (t < 24) return;
    const s = V.f / V.at(x, y)[2],
      tall = Z - V.at(x, y + deep / 2, up)[1],
      q = sized(a.c.how, s, tall / a.c.height);
    V.stamp(q, X, Z + 1, t);
  };
  /* a tunnel, end on. The ones along the front of the shed all have an end pointing at you */
  const tube = () => {
    const B = ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc', '#a7d8ee'],
      p = new Px(26, 22);
    p.soft([[14, 10.5, 9.5, 8.5]], B, { depth: 6 });
    p.oval(12, 11, 9.4, 9, B[2]);
    p.oval(11.6, 10.6, 8.8, 8.4, B[3]);
    p.oval(12.2, 11.4, 8, 7.6, B[1]);
    p.oval(12.2, 11.6, 7, 6.8, '#0f1828');
    /* the way out at the other end */
    p.oval(13.6, 10.4, 3, 2.8, '#22384f');
    p.oval(13.8, 10, 1.8, 1.7, '#365a70');
    return p.outline(INK);
  };
  const card = () => {
    const p = new Px(13, 13);
    p.rect(1, 1, 11, 9, '#cfc4ae');
    p.rect(1, 1, 11, 1, '#e9dfca');
    p.rect(1, 9, 11, 1, '#a89c84');
    p.rect(6, 1, 1, 9, '#b8ac94');
    return p.outline(INK);
  };
  /* what's different from here. The rest of it just stands there */
  const OTHER = {
    tunnel: (V, a, x, y) => (abs(y - 180) < 8 ? stand(V, tube, x + (x < EX ? 17 : -17), y) : stand(V, a.c.how, x, y)),
    hbed: (V, a) => lay(V, a, 470, 340, 24, 8),
    ptground: (V, a, x) => lay(V, a, x, 397, 47, 0),
    ptrows: (V, a, x) => lay(V, a, x, 394, 47, 11),
    ptpegs: (V, a, x) => lay(V, a, x, 397, 47, 7),
    fbed: (V, a, x, y) => stand(V, a.c.how, x, y, { low: 0.82 }),
    /* the back of the card on the front of a run */
    pl: (V, a, x, y) => stand(V, card, x, y + 5)
  };
  /* what doesn't get drawn: things on the front of the shed, things on top of a run, and the brambles out in somebody else's field */
  const SKIP = /^(solar|cool|tag|tnb|pb|pf|sail|cover|x[bfc]|lbox$|peb|gnone|br(sp|su|au|wi))/;

  /* ---------- a long way off ----------
     The bench's own hills, its fields and its village, painted once, and a good deal wider than the window. Which bit of it you get is which way you're looking */
  const away = (V, se) => {
    const B = LL.Bench,
      was = [B.lit, B.flock],
      { f, w, h, hz, p, far } = V,
      u = f / 300,
      wide = round(w + f * 2.3),
      q = B.art.land(
        { w: wide, h: 1, u, sky: round(28 * u), foot: round(52 * u) + 34, vx: round(wide / 2 + f * 0.13) },
        se,
        'sun',
        1
      ),
      /* where its top left corner goes */
      x0 = round(wide / 2 - V.cx + (f * V.turn * PI) / 180),
      y0 = round(hz - 47 * u),
      lit = B.lit;
    [B.lit, B.flock] = was;
    for (let y = max(0, y0); y < min(h, y0 + q.h); y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x,
          j = ((y - y0) * q.w + x + x0) * 4;
        if (p.d[i * 4 + 3] || x + x0 < 0 || x + x0 >= q.w || !q.d[j + 3]) continue;
        V.put(i, 1e8, [q.d[j], q.d[j + 1], q.d[j + 2]], 0);
      }
    /* the lights in the village: the ones there's nothing in front of */
    V.village = lit
      .map(([a, b]) => [a - x0, b + y0])
      .filter(([x, y]) => x >= 0 && x < w && y >= 0 && y < h && far[y * w + x] === 1e8);
  };

  /* ---------- and then it gets dark ----------
     The moon's on all of it, and there's a warm patch round every lamp, on whatever's really near one. The further off things are, the more they go the colour of the night.
     Anything with a light on inside stays lit */
  const LIT = new Set([0xfff0b8, 0xffdc8a, 0xffc766, 0xffd98a, 0xfff2b0]),
    HAZE = [38, 52, 100];
  const light = (V, se, o) => {
    const snow = se === 'winter' ? 0.8 : 1,
      amb = (o.dull ? [0.3, 0.35, 0.52] : [0.36, 0.43, 0.7]).map(v => v * snow),
      warm = [1.02, 0.86, 0.6].map(v => v * (snow < 1 ? 0.86 : 1)),
      /* where they are, how high up, how far it goes and how bright it is */
      L = [...V.sc.lamps.map(([x, y]) => [x, y + 50, 40, 112, 0.94]), ...(o.lights || [])],
      T = LL.paneArt;
    /* how much of a lamp there is on something */
    const lamp = (X, Z, U) => {
      let v = 0;
      for (const [a, b, c, r, k] of L) {
        const q = 1 - hypot(X - a, Z - b, (U - c) * 0.55) / r;
        if (q > 0) v = 1 - (1 - v) * (1 - k * min(1, q * 1.25) ** 1.5);
      }
      return v;
    };
    V.tint = (X, Z, U = 4) => mix(amb, warm, lamp(X, Z, U));
    V.dark = (y0, y1) => {
      const { w, h, p, far, kind } = V,
        d = p.d;
      for (let y = y0; y < min(h, y1); y++)
        for (let x = 0; x < w; x++) {
          const i = y * w + x,
            j = i * 4,
            t = far[i];
          if (!d[j + 3] || LIT.has((d[j] << 16) | (d[j + 1] << 8) | d[j + 2])) continue;
          const v = t < 1e7 ? T.step(lamp(...V.where(x, y, t)), x, y, kind[i] ? 9 : 16) : 0,
            z = (t > 1e7 ? 0.12 : max(0, min(0.3, (t - 230) / 900))) * (1 - v);
          for (let e = 0; e < 3; e++) {
            const c = d[j + e] * (amb[e] + (warm[e] - amb[e]) * v);
            d[j + e] = c + (HAZE[e] * (snow < 1 ? 1.3 : 1) - c) * z;
          }
        }
    };
    /* the lamps themselves, if you can see them: across, down, and how big */
    V.heads = V.sc.lamps
      .map(([x, y]) => [...V.at(x, y + 46, 45), x])
      .filter(([X, Z, t]) => t > 30 && X > -30 && X < V.w + 30 && Z > -30)
      .map(([X, Z, t]) => [X, Z, V.f / t, t]);
  };
  /* everything that's nearer than this, to go on top of somebody who's stood there. With the wire of the run, if they're in one */
  const front = V => {
    const kept = new Map();
    V.front = t => {
      const k = round(t);
      if (kept.has(k)) return kept.get(k);
      const { w, h, p, far, wire, kind } = V,
        q = new Px(w, h);
      for (let i = 0; i < w * h; i++) {
        const j = i * 4;
        /* not the grass, though. That's what they're lying on */
        if (far[i] < k && p.d[j + 3] && !kind[i]) for (let e = 0; e < 4; e++) q.d[j + e] = p.d[j + e];
        else if (wire[i] < k) {
          const l = V.tint(...V.where(i % w, floor(i / w), wire[i]));
          for (let e = 0; e < 3; e++) q.d[j + e] = WIRE[e] * l[e];
          q.d[j + 3] = 82;
        }
      }
      const c = q.canvas();
      kept.set(k, c);
      return c;
    };
  };

  /* ---------- all of it ----------
     o.turn, o.hz: where you're looking. o.dull: there's no moon. o.lights: any more lamps. o.open: a run with its gate open.
     It takes a while, so it's a list of small jobs: do some with V.work(how many milliseconds), and it says when it's finished */
  Y.plan = (w, h, o) => {
    const g = W.g,
      sc = W.yardScene(),
      se = D.SEASONS[S.season(g.day)],
      V = looking(w, h, o.turn, o.hz),
      jobs = [],
      runs = ['A', 'B', 'C', 'D', 'E']
        .filter(id => S.pen(g, id))
        .map(id => [...W.PENS[id], 120, 92, id === o.open ? 'open' : 'shut']);
    if (S.pen(g, 'X')) runs.push([...W.PENS.X, 88, 54, '']);
    V.sc = sc;
    ground(V, g, se, sc);
    for (let y = floor(o.hz); y < h; y += 16) jobs.push(() => V.ground(y, y + 16));
    jobs.push(V.blades);
    let n = 0;
    const things = [];
    for (const a of sc.items) {
      const k = a.c.what || '',
        x = a.cx ?? a.x + a.c.width / 2,
        y = a.cy ?? a.y + a.c.height - 2;
      if (/^bu(sp|su|au|wi)/.test(k)) {
        /* the hedges: along the bottom, and down the sides. Any other bush is out in somebody else's field */
        const along = abs(y - 555) < 3,
          i = n++;
        if (along || x === 3 || x === 957 || x > 1400) things.push(() => hedge(V, x, y, i, se, along));
        continue;
      }
      /* level with the front of the shed, or behind it */
      if (y < 152 || !a.c.how || SKIP.test(k) || V.at(x, y)[2] < 30) continue;
      if (a.sh && !a.flat) jobs.push(() => shade(V, x, y, a.sh));
      const f = OTHER[Object.keys(OTHER).find(q => k.startsWith(q))];
      things.push(() => (f ? f(V, a, x, y) : stand(V, a.c.how, x, y)));
    }
    jobs.push(
      () => runs.forEach(r => run(V, ...r)),
      ...things,
      () => edges(V),
      () => away(V, se),
      () => runs.forEach(r => wires(V, ...r)),
      () => light(V, se, o)
    );
    if (!o.day) for (let y = 0; y < h; y += 24) jobs.push(() => V.dark(y, y + 24));
    jobs.push(() => {
      front(V);
      V.back = V.p.canvas();
    });
    V.work = ms => {
      const t = performance.now();
      while (jobs.length && performance.now() - t < ms) jobs.shift()();
      return !jobs.length;
    };
    return V;
  };
  Y.sized = sized;
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
