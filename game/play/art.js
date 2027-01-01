/* The Lucky Lop: the drawing kit. Everything is drawn in code at true pixel size. */
const LL = (() => {
  const C = {},
    hex = h => C[h] || (C[h] = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)));
  const rnd = (x, y, s = 0) => {
    let n = Math.imul((x * 374761393 + y * 668265263 + s * 1442695041) | 0, 1274126177);
    n = n ^ (n >>> 13);
    n = Math.imul(n, 1103515245);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  class Px {
    constructor(w, h) {
      /* the same drawing again, at another size: windowyard.js */
      if (Px.at && new.target === Px) return new Px.Big(w, h, Px.at);
      this.w = w;
      this.h = h;
      this.d = new Uint8ClampedArray(w * h * 4);
    }
    set(x, y, c, a = 1) {
      x |= 0;
      y |= 0;
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
      const i = (y * this.w + x) * 4,
        d = this.d,
        v = hex(c);
      if (a >= 1 || !d[i + 3]) {
        d[i] = v[0];
        d[i + 1] = v[1];
        d[i + 2] = v[2];
        d[i + 3] = a >= 1 ? 255 : a * 255;
      } else for (let k = 0; k < 3; k++) d[i + k] += (v[k] - d[i + k]) * a;
    }
    on(x, y) {
      return x >= 0 && y >= 0 && x < this.w && y < this.h && this.d[(y * this.w + x) * 4 + 3] > 0;
    }
    rect(x, y, w, h, c, a) {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c, a);
      return this;
    }
    /* nothing there after all */
    hole(x, y) {
      if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[(y * this.w + x) * 4 + 3] = 0;
    }
    line(x0, y0, x1, y1, c, a) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0;
      for (let i = 0; i <= n; i++)
        this.set(Math.round(x0 + ((x1 - x0) * i) / (n || 1)), Math.round(y0 + ((y1 - y0) * i) / (n || 1)), c, a);
      return this;
    }
    oval(cx, cy, rx, ry, c, a) {
      for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
        for (let x = Math.floor(cx - rx); x <= cx + rx; x++)
          if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) this.set(x, y, c, a);
      return this;
    }
    blit(s, X, Y, flip) {
      X |= 0;
      Y |= 0;
      for (let y = 0; y < s.h; y++)
        for (let x = 0; x < s.w; x++) {
          const i = (y * s.w + x) * 4,
            a = s.d[i + 3];
          if (!a) continue;
          const tx = X + (flip ? s.w - 1 - x : x),
            ty = Y + y;
          if (tx < 0 || ty < 0 || tx >= this.w || ty >= this.h) continue;
          const o = (ty * this.w + tx) * 4;
          if (a === 255 || !this.d[o + 3]) {
            for (let k = 0; k < 4; k++) this.d[o + k] = s.d[i + k];
          } else for (let k = 0; k < 3; k++) this.d[o + k] += ((s.d[i + k] - this.d[o + k]) * a) / 255;
        }
      return this;
    }
    outline(c) {
      const add = [];
      for (let y = 0; y < this.h; y++)
        for (let x = 0; x < this.w; x++)
          if (!this.on(x, y) && (this.on(x - 1, y) || this.on(x + 1, y) || this.on(x, y - 1) || this.on(x, y + 1)))
            add.push([x, y]);
      add.forEach(p => this.set(p[0], p[1], c));
      return this;
    }
    /* a part drawn over earlier parts gets a soft inner line so shapes read clearly */
    part(fn, line, a = 0.55) {
      const t = new Px(this.w, this.h);
      fn(t);
      if (line)
        for (let y = 0; y < this.h; y++)
          for (let x = 0; x < this.w; x++)
            if (!t.on(x, y) && this.on(x, y) && (t.on(x - 1, y) || t.on(x + 1, y) || t.on(x, y - 1) || t.on(x, y + 1)))
              this.set(x, y, line, a);
      return this.blit(t, 0, 0);
    }
    /* soft union of ellipses [cx,cy,rx,ry,rot], lit from the top left, using a five-tone ramp (dark to light) */
    soft(list, ramp, o = {}) {
      const { k = 2.5, fur = 0, depth = 5, seed = 1, bias = 0, a = 1 } = o,
        /* worked out once for each of them: this gets asked millions of times */
        L = [];
      for (const [cx, cy, rx, ry, r = 0] of list) L.push(cx, cy, rx, ry, Math.cos(r), Math.sin(r), Math.min(rx, ry));
      const n7 = L.length;
      const f = (x, y) => {
        let m = 1e9;
        for (let i = 0; i < n7; i += 7) {
          const dx = x - L[i],
            dy = y - L[i + 1],
            c = L[i + 4],
            s = L[i + 5],
            u = (dx * c + dy * s) / L[i + 2],
            v = (-dx * s + dy * c) / L[i + 3],
            q = (Math.sqrt(u * u + v * v) - 1) * L[i + 6],
            h = k - Math.abs(m - q);
          if (h > 0) m = Math.min(m, q) - (h / k) * (h / k) * k * 0.25;
          else if (q < m) m = q;
        }
        return m;
      };
      const H = (x, y) => {
        const q = Math.min(1, Math.max(0, -f(x, y) / depth));
        return Math.sqrt(1 - (1 - q) ** 2) * depth;
      };
      let x0 = 1e9,
        y0 = 1e9,
        x1 = -1e9,
        y1 = -1e9;
      for (const [cx, cy, rx, ry] of list) {
        const r = Math.max(rx, ry) + k;
        x0 = Math.min(x0, cx - r);
        x1 = Math.max(x1, cx + r);
        y0 = Math.min(y0, cy - r);
        y1 = Math.max(y1, cy + r);
      }
      for (let y = Math.floor(y0); y <= y1; y++)
        for (let x = Math.floor(x0); x <= x1; x++) {
          const X = x + 0.5,
            Y = y + 0.5,
            j = fur ? (rnd(x >> 0, y >> 1, seed) - 0.5) * fur : 0;
          if (f(X, Y) + j * 1.4 > 0) continue;
          const nx = -(H(X + 0.7, Y) - H(X - 0.7, Y)) / 1.4,
            ny = -(H(X, Y + 0.7) - H(X, Y - 0.7)) / 1.4,
            l = 1 / Math.hypot(nx, ny, 1);
          let q = (nx * -0.42 + ny * -0.68 + 0.6) * l + bias + j * 0.35;
          const n = ramp.length,
            t = q < -0.02 ? 0 : q < 0.34 ? 1 : q < 0.7 ? 2 : q < 0.92 ? 3 : 4;
          this.set(x, y, ramp[Math.min(n - 1, t)], a);
        }
      return this;
    }
    canvas(scale = 1) {
      const c = document.createElement('canvas');
      c.width = this.w;
      c.height = this.h;
      c.getContext('2d').putImageData(new ImageData(this.d, this.w, this.h), 0, 0);
      return c;
    }
  }

  /* ---------- coats, taken from photos on the rescue's website ---------- */
  const R = {
    silver: ['#5b5566', '#827c89', '#a9a3a8', '#c8c1bf', '#e2dcd4'],
    charcoal: ['#2f2c3b', '#474252', '#625c69', '#7e7780', '#9a9294'],
    cream: ['#8d8188', '#b5a8a6', '#d6cabf', '#ece2d4', '#fbf5ea'],
    white: ['#8f96b0', '#b8bfd2', '#dde1ea', '#f2f3f5', '#ffffff'],
    black: ['#17141f', '#262230', '#383343', '#514a5b', '#716878'],
    agouti: ['#3b3230', '#5c4d44', '#7f6b5a', '#a28c72', '#c4ae8d'],
    orange: ['#6e3a1f', '#9c5a2a', '#c8803c', '#e2a558', '#f3c982'],
    fawn: ['#7a5f55', '#a2836f', '#c7a88b', '#dfc6a6', '#f1e1c6'],
    choc: ['#33211f', '#50342b', '#714c3a', '#94684c', '#b58a66'],
    blue: ['#47506a', '#66718a', '#8c97aa', '#b0b9c5', '#d3d9dd'],
    brown: ['#4a3029', '#6f4a37', '#97694a', '#bb8c62', '#d9b286'],
    pink: ['#a85a68', '#c87c84', '#e2a09f', '#f0bfb8', '#fadcd2'],
    /* Ivy's own colours, matched to her photos: warm grey, darker ears, a pale coat underneath */
    ivyhead: ['#554c50', '#7f7572', '#a59b96', '#c6bbb2', '#e4dad0'],
    ivycoat: ['#655c60', '#928886', '#b9b0a9', '#d6cdc3', '#eee7dc'],
    ivyears: ['#2c292e', '#474347', '#665f62', '#87807e', '#ada49e']
  };
  const COATS = {
    /* a French Lop: the biggest rabbit here, thickset, with a broad head and ears that hang well below her jaw */
    ivy: {
      ear: 'lop',
      body: 'ivycoat',
      head: 'ivyhead',
      ears: 'ivyears',
      chest: 'cream',
      feet: 'cream',
      fur: 1,
      big: 1
    },
    tink: {
      ear: 'lop',
      body: 'white',
      head: 'charcoal',
      ears: 'charcoal',
      chest: 'white',
      feet: 'white',
      blaze: 1.5,
      fur: 2.6,
      cap: 1
    },
    sweep: { ear: 'lop', body: 'silver', head: 'charcoal', ears: 'charcoal', chest: 'silver', feet: 'cream', fur: 1 },
    miffy: { ear: 'up', body: 'orange', head: 'orange', ears: 'choc', chest: 'fawn', feet: 'fawn', fur: 3.2, shag: 1 },
    squinkie: { ear: 'up', body: 'agouti', head: 'agouti', ears: 'agouti', chest: 'agouti', feet: 'agouti', fur: 0.8 },
    squidgy: { ear: 'up', body: 'black', head: 'black', ears: 'black', chest: 'black', feet: 'black', fur: 0.6 },
    poppy: {
      ear: 'half',
      body: 'black',
      head: 'black',
      ears: 'charcoal',
      chest: 'charcoal',
      feet: 'black',
      fur: 2,
      eye2: '#7fb9e6'
    },
    ziggy: { ear: 'lop', body: 'blue', head: 'blue', ears: 'blue', chest: 'white', feet: 'white', fur: 1 },
    luna: { ear: 'lop', body: 'fawn', head: 'fawn', ears: 'fawn', chest: 'cream', feet: 'cream', blaze: 1.2, fur: 1 },
    stella: {
      ear: 'up',
      body: 'white',
      head: 'white',
      ears: 'white',
      chest: 'white',
      feet: 'white',
      fur: 0.5,
      eye: '#38507c'
    },
    lola: {
      ear: 'up',
      body: 'brown',
      head: 'brown',
      ears: 'brown',
      chest: 'cream',
      feet: 'cream',
      blaze: 0.7,
      fur: 1.4
    },
    custard: { ear: 'lop', body: 'orange', head: 'orange', ears: 'brown', chest: 'orange', feet: 'orange', fur: 1.2 },
    minnie: {
      ear: 'lop',
      body: 'white',
      head: 'orange',
      ears: 'charcoal',
      chest: 'white',
      feet: 'white',
      blaze: 1.6,
      fur: 0.8,
      patch: 'orange'
    },
    fluffs: { ear: 'up', body: 'cream', head: 'cream', ears: 'fawn', chest: 'white', feet: 'cream', fur: 2.8, shag: 1 },
    ernie: { ear: 'lop', body: 'fawn', head: 'fawn', ears: 'agouti', chest: 'cream', feet: 'cream', fur: 2, shag: 1 },
    sausage: {
      ear: 'lop',
      body: 'charcoal',
      head: 'charcoal',
      ears: 'charcoal',
      chest: 'silver',
      feet: 'cream',
      blaze: 0.6,
      fur: 1
    }
  };
  const INK = '#2a2136';

  /* pose: side | front | back | loaf | flop | stand | wash | scratch | hop1 | hop2 | eat ; s = scale ; o = the small changes that make it move:
     wink shuts one eye halfway (from the front), and paw lifts a front foot by that much (from the side).
     tilt puts their head over on one side, by that much (from the front) */
  /* one picture turned round a point, and put down on top of another. Each dot's looked up from where it came from, so there are no holes */
  const turned = (top, under, px, py, a, drop) => {
    const { w, h, d } = top,
      u = under.d,
      cs = Math.cos(a),
      sn = Math.sin(a);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const dx = x + 0.5 - px,
          dy = y + 0.5 - py - drop,
          X = Math.floor(px + dx * cs + dy * sn),
          Y = Math.floor(py - dx * sn + dy * cs);
        if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const i = (Y * w + X) * 4,
          j = (y * w + x) * 4,
          q = d[i + 3] / 255;
        if (!q) continue;
        for (let k = 0; k < 3; k++) u[j + k] = d[i + k] * q + u[j + k] * (1 - q);
        u[j + 3] = Math.max(u[j + 3], d[i + 3]);
      }
    return under;
  };
  /* how far over their head is: a long way while they're poorly with it, and a little for good if it never quite went back */
  const tilt = r =>
    r.id === 'ivy'
      ? 0
      : (r.sign && r.sign.k === 'tilt' && r.sign.w > 0) || (r.ill && r.ill.k === 'tilt') || (r.q && r.q.now === 'tilt')
        ? 0.62
        : r.ever === 'tilt'
          ? 0.27
          : 0;
  function rabbit(coat, pose = 'side', s = 1, o = {}) {
    const c = typeof coat === 'string' ? COATS[coat] : coat,
      r = n => R[c[n]] || R.white,
      S = s * (c.big ? 1.18 : 1),
      W = Math.ceil(48 * S),
      /* stood up, tall ears need more room over them, or the tips get cut off */
      Hh = Math.ceil((pose === 'stand' && c.ear !== 'lop' ? 50 : 46) * S),
      ox = W / 2,
      oy = Hh - 3;
    let p = new Px(W, Hh);
    const E = (x, y, a, b, q = 0) => [ox + x * S, oy + y * S, a * S, b * S, q],
      d = 5 * S,
      F = c.fur || 0,
      fo = (x = {}) => ({ k: 3 * S, depth: d, fur: F * (S < 1.5 ? 0.42 : Math.min(1.5, S * 0.62)), ...x });
    const big = S >= 1.28,
      br = o.breath || 0,
      bw = c.big ? 1.17 : 1,
      hw = c.big ? 1.13 : 1,
      hang = c.big ? 1 : 0,
      line = R[c.body][0];
    const eyeAt = (x, y, look = 0, col) => {
      const X = ox + x * S,
        Y = oy + y * S;
      const st = o.eyes || 'open';
      if (st === 'open') {
        if (big) {
          const a = (c.big ? 1.3 : 1.45) * S,
            b = (c.big ? 1.55 : 1.75) * S;
          p.oval(X, Y, a + 0.9, b + 0.9, R[c.head][0]);
          p.oval(X, Y, a, b, '#1b1420');
          p.oval(X, Y + b * 0.35, a * 0.7, b * 0.5, c.eye || (col ? col : '#5a3524'));
          if (col) (p.oval(X, Y, a * 0.85, b * 0.85, col), p.oval(X, Y, a * 0.45, b * 0.55, '#1b1420'));
          p.oval(X - a * 0.35, Y - b * 0.4, Math.max(1, a * 0.34), Math.max(1, b * 0.3), '#ffffff');
        } else {
          p.rect(X - 1, Y - 1, 2, 3, '#1b1420');
          if (col) p.set(X, Y, col);
          p.set(X - 1, Y - 1, '#ffffff');
        }
      } else if (st === 'half') {
        if (big) {
          const a = 1.5 * S,
            b = 1.6 * S /* the lid is her own fur: keep what was there, draw the eye, then put the top half back */,
            x0 = Math.max(0, Math.floor(X - a - 3)),
            x1 = Math.min(p.w, Math.ceil(X + a + 3)),
            y0 = Math.max(0, Math.floor(Y - b - 3)),
            y1 = Math.round(Y - b * 0.15),
            fur = [];
          for (let j = y0; j < y1; j++) fur.push(p.d.slice((j * p.w + x0) * 4, (j * p.w + x1) * 4));
          p.oval(X, Y, a + 0.9, b + 0.9, R[c.head][0]);
          p.oval(X, Y, a, b, '#1b1420');
          p.oval(X - a * 0.3, Y + b * 0.2, Math.max(1, a * 0.28), Math.max(1, b * 0.22), '#ffffff');
          fur.forEach((f, j) => p.d.set(f, ((y0 + j) * p.w + x0) * 4));
          p.line(X - a - 1, Y - b * 0.15, X + a + 1, Y - b * 0.15 + (look || 0), INK);
          if (S > 2.6) p.line(X - a - 1, Y - b * 0.15 + 1, X + a + 1, Y - b * 0.15 + 1 + (look || 0), INK);
        } else {
          p.rect(X - 1, Y, 2, 2, '#1b1420');
          p.line(X - 2, Y - 1, X + 1, Y - 1, INK);
        }
      } else {
        /* shut: a small curve, the same at both ends, with no gaps in it. The eye on the right is the other one's mirror image */
        const a = big ? 1.6 * S : 1.6,
          n = Math.max(4, Math.round(a * 2)),
          deep = Math.round(a * 0.55),
          at = X > ox ? W - n - Math.round(W - X - n / 2) : Math.round(X - n / 2);
        for (let i = 0; i < n; i++) {
          const far = Math.min(
              Math.round(deep * Math.sqrt(1 - ((2 * i) / (n - 1) - 1) ** 2)),
              S > 2.6 ? deep : Math.min(i, n - 1 - i)
            ),
            yy = Math.floor(Y) + (st === 'happy' ? -far : far);
          p.set(at + i, yy, INK);
          if (S > 2.6) p.set(at + i, yy + 1, INK);
        }
      }
    };
    const lop = (x, y, rot, len = 6, back) =>
      p.part(
        t =>
          t.soft(
            [
              E(x, y - len * 0.55, 2.6, 2.6),
              E(x + rot * 3, y, 2.9, len * 0.8, -rot * 0.4),
              E(x + rot * 4, y + len * 0.5, 3, 2.8)
            ],
            r('ears'),
            fo({ k: 2.5 * S, depth: 3.4 * S, fur: F * 0.4, bias: back ? -0.22 : 0.02 })
          ),
        INK,
        0.6
      );
    const up = (x, y, rot, len = 7, inner = 1, back) => {
      p.part(
        t =>
          t.soft(
            [E(x, y, 2.5, len, rot), E(x + Math.sin(rot) * len * 0.3, y - len * 0.2, 2.7, len * 0.62, rot)],
            r('ears'),
            fo({ depth: 3 * S, fur: F * 0.3, bias: back ? -0.25 : 0 })
          ),
        INK,
        0.5
      );
      if (inner) p.soft([E(x + 0.3, y + 0.6, 1.15, len * 0.68, rot)], R.pink, { k: 1, depth: 3 * S, bias: -0.1 });
    };
    /* the paler fur round each eye */
    const ring = (x, y) => {
      for (const q of [-1, 1]) p.oval(ox + q * x * S, oy + y * S, 2.5 * S, 2.7 * S, R[c.head][4], 0.42);
    };
    /* the paler fur round the nose */
    const muzzle = (y, k = 1) =>
      p.soft(
        [E(-2 * hw * k, y, 3 * hw * k, 2.3 * k), E(2 * hw * k, y, 3 * hw * k, 2.3 * k)],
        R[c.head].slice(1).concat(R[c.head][4]),
        { k: 1.5 * S, depth: 4 * S, bias: 0.08 }
      );
    const nose = (x, y, side) => {
      const X = ox + x * S,
        Y = oy + y * S,
        tw = o.twitch ? 1 : 0;
      if (big && side) {
        p.oval(X, Y - tw, 1.05 * S, 0.72 * S, '#8f4a58');
        p.oval(X, Y - 0.22 * S - tw, 0.85 * S, 0.5 * S, '#d98a8f');
        p.line(X - 0.5 * S, Y + 0.7 * S, X - 0.8 * S, Y + 1.6 * S, R[c.head][0]);
        p.line(X - 0.8 * S, Y + 1.6 * S, X - 2.8 * S, Y + 2.2 * S, R[c.head][0]);
      } else if (big) {
        p.oval(X, Y - tw, 1.05 * S, 0.72 * S, '#8f4a58');
        p.oval(X, Y - 0.22 * S - tw, 0.85 * S, 0.5 * S, '#d98a8f');
        p.line(X, Y + 0.6 * S, X, Y + 1.7 * S, R[c.head][0]);
        p.line(X - 1.3 * S, Y + 2.2 * S, X, Y + 1.7 * S, R[c.head][0]);
        p.line(X, Y + 1.7 * S, X + 1.3 * S, Y + 2.2 * S, R[c.head][0]);
      } else {
        p.rect(X - 1, Y - tw, 2, 1, '#cf7f86');
      }
    };
    const whisk = (x, y, dir, len = 6) => {
      if (!big) return;
      for (let i = -1; i <= 1; i++)
        p.line(
          ox + x * S,
          oy + (y + i * 0.7) * S,
          ox + (x + dir * len) * S,
          oy + (y + i * 2 - 0.5) * S,
          '#ffffff',
          0.55
        );
    };
    /* the same muzzle, nose and whiskers from the side. x and y are the tip of the nose. Any smaller, and whiskers look like a beard */
    const profile = (x, y) => {
      const fine = S >= 1.65;
      if (fine && !c.blaze)
        p.soft([E(x - 2.3, y + 1.6, 2.4, 1.8)], R[c.head].slice(1).concat(R[c.head][4]), {
          k: S,
          depth: 4 * S,
          bias: 0.08
        });
      nose(x, y, 1);
      if (fine) whisk(x - 2.6, y + 1.7, -1, 4.6);
    };

    if (pose === 'front' || pose === 'eat') {
      const dip = pose === 'eat' ? 3 + (o.dip || 0) : 0,
        hy = dip - br;
      p.soft([E(0, -7.5 - br * 0.3, 9.6 * bw, 8), E(0, -3.5, 10 * bw, 4)], r('body'), fo());
      p.part(
        t => t.soft([E(0, -8.5 - br * 0.3, 5.6 * bw, 6.2), E(0, -5, 6 * bw, 3.8)], r('chest'), fo({ fur: F + 0.8 })),
        null
      );
      if (c.big)
        p.part(
          t => t.soft([E(0, -10 + hy * 0.6, 7.6, 3.2)], r('chest'), fo({ fur: F + 0.6, depth: 3 * S })),
          R[c.chest][1],
          0.8
        ); /* a proper dewlap */
      for (const q of [-1, 1])
        p.part(t => t.soft([E(q * 4, -1.6, 3.3, 2.1)], r('feet'), fo({ depth: 3 * S, fur: 0 })), line, 0.7);
      /* a tilted head gets drawn by itself, and goes on at the end */
      const sat = p;
      if (o.tilt) p = new Px(W, Hh);
      if (c.ear === 'up' || c.ear === 'half') {
        up(-3.6, -26.5 + hy, -0.2, 7.4);
        if (c.ear === 'half')
          p.part(
            t =>
              t.soft(
                [E(5, -23.4 + hy, 2.5, 2.4), E(8.6, -23.6 + hy, 3.4, 2.4, 0.1), E(11.6, -21 + hy, 2.2, 3.2, -0.35)],
                r('ears'),
                fo({ depth: 3 * S, fur: 0 })
              ),
            INK,
            0.5
          );
        else up(3.6, -26.5 + hy, 0.2, 7.4);
      }
      if (c.ear === 'lop') {
        const sw = o.sway || 0;
        for (const q of [-1, 1])
          p.part(
            t =>
              t.soft(
                [
                  E(q * 6.4 * hw, -21 + hy, 3.2, 2.4),
                  E(q * 9.2 * hw, -17.2 + hy + hang * 0.6, 3, 4.2 + hang, -q * 0.3),
                  E(q * (9.9 * hw + sw * q), -11.6 + hy + hang * 1.9, 3.3 + hang * 0.2, 4.6 + hang * 1.2)
                ],
                r('ears'),
                fo({ k: 3 * S, depth: 3.6 * S, fur: F * 0.3, bias: q > 0 ? -0.06 : 0.06 })
              ),
            INK,
            0.6
          );
      }
      p.part(
        t =>
          t.soft(
            [E(0, -18.6 + hy, 7.2 * hw, 6), E(0, -14.8 + hy, 7.1 * hw, 4.7)],
            r('head'),
            fo({ fur: F * (c.shag ? 1.1 : 0.4) })
          ),
        INK,
        c.ear === 'lop' ? 0.5 : 0.35
      );
      if (c.shag) p.soft([E(0, -23.4 + hy, 4.6, 2.4)], r('head'), fo({ fur: S < 1.5 ? 1.6 : 3.2, bias: 0.12 }));
      if (c.blaze)
        p.soft([E(0, -19.5 + hy, 1.1 * c.blaze, 4.6), E(0, -14.5 + hy, 2.4 * c.blaze, 2.6)], R.white, {
          k: 3 * S,
          depth: 6 * S,
          bias: 0.1
        });
      else muzzle(-13.2 + hy);
      if (c.big && big) ring(4.5 * hw, -18.2 + hy);
      eyeAt(-4.5 * hw, -18.2 + hy, 0.5, null);
      if (o.wink) o = { ...o, eyes: 'half' };
      eyeAt(4.5 * hw, -18.2 + hy, -0.5, c.eye2);
      nose(0, -14.8 + hy);
      whisk(-3.4 * hw, -13.2 + hy, -1);
      whisk(3.4 * hw, -13.2 + hy, 1);
      if (o.tilt) p = turned(p, sat, ox, oy - 13 * S, o.tilt, 2.2 * S * o.tilt);
    } else if (pose === 'back') {
      if (c.ear !== 'lop') {
        up(-3.4, -25, -0.18, 7.2, 0);
        up(3.4, -25, 0.18, 7.2, 0);
      }
      p.soft([E(0, -17, 7.2 * hw, 6)], r('head'), fo({ bias: -0.06 }));
      if (c.ear === 'lop') {
        lop(-7.6 * hw, -14, -0.2, 7 + hang, 1);
        lop(7.6 * hw, -14, 0.2, 7 + hang, 1);
      }
      p.part(t => t.soft([E(0, -7.8, 10.2 * bw, 8.4), E(0, -4, 10.8 * bw, 4.4)], r('body'), fo()), line, 0.7);
      p.part(t => t.soft([E(0, -3.6, 3.4, 3.1)], R.cream, fo({ fur: 2.4, depth: 3 * S })), line, 0.7);
    } else if (pose === 'loaf') {
      const hy = -br;
      p.soft([E(-4, -3.5, 3, 3)], R.white, fo({ fur: 2 }));
      p.soft([E(-3, -6.5 + hy * 0.4, 11.5 * bw, 6.8), E(5, -5.6 + hy * 0.4, 7, 5.6)], r('body'), fo());
      p.part(t => t.soft([E(8, -3.5, 5, 3.4)], r('chest'), fo({ depth: 3 * S })), line, 0.5);
      if (c.ear !== 'lop') {
        up(6, -15.5 + hy, -0.95, 6, 0, 1);
        up(8, -16 + hy, -0.8, 6.4);
      }
      p.part(
        t =>
          t.soft(
            [E(9.5, -10 + hy, 6.4 * hw, 5.3 * hw), E(13, -8.4 + hy, 3.6 * hw, 3.1 * hw)],
            r('head'),
            fo({ fur: F * 0.5 })
          ),
        line,
        0.75
      );
      if (c.blaze) p.soft([E(14.4, -8.6 + hy, 1.7 * c.blaze, 1.9)], R.white, { k: 2, depth: 4 * S });
      if (c.ear === 'lop') lop(6.4 - hang * 0.4, -8 + hy, -0.15, 6.6 + hang * 0.4);
      eyeAt(11, -10.6 + hy);
      profile(16 + hang * 0.6, -9.2 + hy);
    } else if (pose === 'flop') {
      p.part(
        t => t.soft([E(-15, -1.8, 5, 1.7, -0.1), E(-14, -4, 5, 1.7, 0.1)], r('feet'), fo({ depth: 2.4 * S, fur: 0 })),
        null
      );
      p.part(
        t => t.soft([E(-7, -6 - br * 0.5, 9 * bw, 6.4), E(2, -5.2 - br * 0.4, 8.5, 5.4)], r('body'), fo()),
        line,
        0.5
      );
      p.part(t => t.soft([E(-4, -3.2, 9, 3), E(4, -3, 5, 2.7)], r('chest'), fo({ fur: F + 0.5, depth: 4 * S })), null);
      p.part(t => t.soft([E(5, -1.4, 5.4, 1.6, 0.06)], r('feet'), fo({ depth: 2.4 * S, fur: 0 })), line, 0.5);
      if (c.ear !== 'lop') up(10, -11, -1.1, 6, 1);
      p.part(
        t =>
          t.soft([E(12, -5.4, 6.2 * hw, 5 * hw), E(15.6, -4.4, 3.4 * hw, 2.9 * hw)], r('head'), fo({ fur: F * 0.5 })),
        line,
        0.75
      );
      if (c.ear === 'lop')
        p.part(
          t =>
            t.soft(
              [E(8.4, -8.6, 2.6, 2.4), E(4.4 - hang * 0.8, -10.4 + (o.sway || 0), 5.6 + hang, 2.7, 0.3)],
              r('ears'),
              fo({ depth: 3.2 * S, fur: F * 0.4 })
            ),
          INK,
          0.6
        );
      if (!o.eyes) o.eyes = 'happy';
      eyeAt(13, -6.2);
      profile(18.4 + hang * 0.6, -5);
    } else if (pose === 'stand') {
      /* up on the back legs, having a look */
      const hy = -br;
      p.soft([E(-6, -3.4, 3, 3)], R.cream, fo({ fur: 2.2, depth: 3 * S }));
      p.soft([E(0, -9, 7.4 * bw, 8.6), E(0, -15.5 + hy * 0.5, 6 * bw, 7), E(0, -3.4, 9 * bw, 3.8)], r('body'), fo());
      p.part(
        t => t.soft([E(0, -13 + hy * 0.4, 4.6 * bw, 8), E(0, -7, 5 * bw, 5)], r('chest'), fo({ fur: F + 0.6 })),
        null
      );
      for (const q of [-1, 1]) {
        p.part(t => t.soft([E(q * 5, -1.6, 3.6, 2.1)], r('feet'), fo({ depth: 3 * S, fur: 0 })), line, 0.7);
        p.part(t => t.soft([E(q * 2.8, -14 + hy * 0.5, 1.6, 3)], r('feet'), fo({ depth: 2.4 * S, fur: 0 })), line, 0.6);
      }
      if (c.ear !== 'lop') {
        up(-3.2, -34 + hy, -0.14, 7);
        up(3.2, -34 + hy, 0.14, 7);
      } else
        for (const q of [-1, 1])
          p.part(
            t =>
              t.soft(
                [
                  E(q * 6 * hw, -28 + hy, 3, 2.3),
                  E(q * 8.4 * hw, -24 + hy + hang * 0.5, 2.8, 4 + hang * 0.8, -q * 0.3),
                  E(q * 8.8 * hw, -19 + hy + hang * 1.6, 3 + hang * 0.2, 4 + hang)
                ],
                r('ears'),
                fo({ k: 3 * S, depth: 3.4 * S, fur: F * 0.3 })
              ),
            INK,
            0.6
          );
      p.part(
        t => t.soft([E(0, -26 + hy, 6.8 * hw, 5.6), E(0, -22.6 + hy, 6.4 * hw, 4.2)], r('head'), fo({ fur: F * 0.4 })),
        INK,
        0.4
      );
      if (c.blaze)
        p.soft([E(0, -27 + hy, 1.1 * c.blaze, 4), E(0, -22.4 + hy, 2.2 * c.blaze, 2.4)], R.white, {
          k: 3 * S,
          depth: 6 * S,
          bias: 0.1
        });
      else muzzle(-20.9 + hy, 0.92);
      if (c.big && big) ring(4.2 * hw, -25.6 + hy);
      eyeAt(-4.2 * hw, -25.6 + hy, 0.5, null);
      eyeAt(4.2 * hw, -25.6 + hy, -0.5, c.eye2);
      nose(0, -22.4 + hy);
      whisk(-3.1 * hw, -20.9 + hy, -1);
      whisk(3.1 * hw, -20.9 + hy, 1);
    } else if (pose === 'wash') {
      /* sat up, washing their face: both paws at the mouth, then one of them rubs a cheek. nod says how far up it goes (1.8 is all the way), and under nought
         it's the other paw. You can always see the eyes and the nose. With paws over those there's no face left, and two paws look like two big eyes */
      const n = o.nod || 0,
        u = Math.min(1, Math.abs(n) / 1.8),
        rub = n < 0 ? 1 : -1,
        h = u * 1.3 - br;
      p.soft([E(0, -7.5, 9.4 * bw, 8), E(0, -3.5, 9.8 * bw, 4)], r('body'), fo());
      p.part(t => t.soft([E(0, -8.5, 5.4 * bw, 6.2)], r('chest'), fo({ fur: F + 0.8 })), null);
      for (const q of [-1, 1])
        p.part(t => t.soft([E(q * 4.6, -1.6, 3.4, 2.1)], r('feet'), fo({ depth: 3 * S, fur: 0 })), line, 0.7);
      if (c.ear !== 'lop') {
        up(-3.8, -26 + h, -0.3, 7);
        up(3.8, -26 + h, 0.3, 7);
      } else
        for (const q of [-1, 1])
          p.part(
            t =>
              t.soft(
                [
                  E(q * 6.6 * hw, -20.6 + h, 3.1, 2.4),
                  E(q * (9.2 + u * 0.8) * hw, -16.4 + h + hang * 0.6, 3, 4.4 + hang, -q * 0.3),
                  E(q * (9.8 + u * 1.2) * hw, -11.6 + h + hang * 1.6, 3.1, 4 + hang)
                ],
                r('ears'),
                fo({ k: 3 * S, depth: 3.5 * S, fur: F * 0.3 })
              ),
            INK,
            0.6
          );
      p.part(
        t => t.soft([E(0, -18.2 + h, 7.1 * hw, 5.9), E(0, -14.6 + h, 6.9 * hw, 4.6)], r('head'), fo({ fur: F * 0.4 })),
        INK,
        0.4
      );
      if (c.blaze)
        p.soft([E(0, -19 + h, 1.1 * c.blaze, 4.2), E(0, -14.3 + h, 2.3 * c.blaze, 2.4)], R.white, {
          k: 3 * S,
          depth: 6 * S,
          bias: 0.1
        });
      else muzzle(-13.1 + h, 0.95);
      const e = o.eyes;
      o.eyes = 'happy';
      eyeAt(-4.5 * hw, -18 + h);
      eyeAt(4.5 * hw, -18 + h);
      o.eyes = e;
      nose(0, -14.7 + h);
      for (const q of [-1, 1]) {
        const v = q === rub ? u : 0;
        p.part(
          t =>
            t.soft(
              [
                E(q * (4.4 + v * 1.6), -7.6 - v * 0.6, 2, 3.4, q * 0.5),
                E(q * (2.1 + v * 2.1), -10.4 - v * 2.8, 2.1, 2.3, q * (0.3 + v * 0.2))
              ],
              r('feet'),
              fo({ k: 2 * S, depth: 2.6 * S, fur: 0, bias: 0.06 })
            ),
          line,
          0.95
        );
      }
    } else {
      const h1 = pose === 'hop1',
        h2 = pose === 'hop2',
        itch = pose === 'scratch',
        paw = o.paw || 0,
        lift = h1 ? -5 : h2 ? -1.5 : 0,
        /* cross: ears flat back along the neck, and the head's low */
        flat = o.flat ? 1 : 0,
        hy = lift - br + (o.nod || 0) + (itch ? 1.6 + (o.dip || 0) * 0.5 : 0) + flat * 2.6,
        sx = h1 ? 2.5 : 0;
      p.soft([E(-13.5 * bw - sx, -6.4 + lift, 3, 3)], R.cream, fo({ fur: 2.6, depth: 3 * S }));
      if (h1) p.soft([E(-14, -3 + lift * 0.2, 5, 1.8, -0.5)], r('feet'), fo({ depth: 3 * S, fur: 0 }));
      p.soft(
        [
          E(-5 * bw - sx, -8.4 + lift - br * 0.4, 9.4 * bw, 8.2 - (h1 ? 1.4 : 0)),
          E(3.5, -7.6 + lift - br * 0.3, 7.4, 6.8)
        ],
        r('body'),
        fo()
      );
      if (c.patch) p.soft([E(-6, -10.5 + lift, 4.4, 3.4)], R[c.patch], fo({ depth: 9 * S }));
      p.part(t => t.soft([E(7, -7 + lift, 4.6, 5.4)], r('chest'), fo({ fur: F + 0.6 })), null);
      if (!h1) p.part(t => t.soft([E(-5.4 * bw, -5.4 + lift, 6, 5)], r('body'), fo({ bias: 0.05 })), line, 0.5);
      if (h1)
        p.part(
          t => t.soft([E(11, -4.2 + lift * 0.4, 4.6, 1.7, 0.45)], r('feet'), fo({ depth: 3 * S, fur: 0 })),
          line,
          0.7
        );
      else {
        if (!itch) p.part(t => t.soft([E(-4, -1.6, 6.2, 1.9)], r('feet'), fo({ depth: 3 * S, fur: 0 })), line, 0.7);
        p.part(
          t =>
            t.soft(
              [E(8 + paw * 0.4, -1.7 - paw, 3.6 - paw * 0.2, 1.9, paw * 0.16)],
              r('feet'),
              fo({ depth: 3 * S, fur: 0 })
            ),
          line,
          0.7
        );
      }
      if (c.ear === 'up' || c.ear === 'half') {
        if (flat) {
          up(1.6, -19 + hy, -1.42, 7, 0, 1);
          up(3, -20.6 + hy, -1.3, 7.2, 0);
        } else up(6.2, -25 + hy, h1 ? -0.8 : -0.32, 7, 0, 1);
        if (flat) {
          /* both of them are down already */
        } else if (c.ear === 'half')
          p.part(
            t => t.soft([E(8, -20 + hy, 2.6, 2.4), E(5, -17.5 + hy, 2.6, 4.4, 0.5)], r('ears'), fo({ depth: 3 * S })),
            INK,
            0.5
          );
        else up(9, -25.6 + hy, h1 ? -0.6 : -0.1, 7.2);
      }
      p.part(
        t =>
          t.soft(
            [E(9.6, -15.4 + hy, 6.7 * hw, 5.7 * hw), E(13.6, -13.4 + hy, 3.9 * hw, 3.4 * hw)],
            r('head'),
            fo({ fur: F * (c.shag ? 1.1 : 0.5) })
          ),
        line,
        0.75
      );
      if (c.big && !h1)
        p.part(
          t => t.soft([E(9.6, -9 + hy * 0.5, 5.2, 2.9)], r('chest'), fo({ depth: 3 * S, fur: 1.5 })),
          R[c.chest][1],
          0.6
        );
      if (c.shag) p.soft([E(9, -20.4 + hy, 3.6, 2)], r('head'), fo({ fur: S < 1.5 ? 1.6 : 3.2, bias: 0.12 }));
      if (c.blaze) p.soft([E(14.8, -13.6 + hy, 1.8 * c.blaze, 2.1)], R.white, { k: 2, depth: 4 * S, bias: 0.1 });
      if (c.ear === 'lop')
        lop(
          6.2 - (h1 || flat ? 3 : 0) - hang * 0.4,
          -13.4 + hy - (h1 ? 2 : flat ? 3.4 : 0) + hang * 0.7,
          flat ? -1.25 : h1 ? -0.9 : -0.12 - (o.sway || 0),
          7 + hang * 1.5
        );
      if (itch) {
        /* a back foot, right up behind the ear */
        const q = o.dip || 0;
        p.part(
          t =>
            t.soft(
              [E(-1.6 + q * 0.5, -10.6 - q * 0.4, 5.4, 2.5, -0.72), E(3.4 + q, -15.4 - q, 3.5, 1.8, -0.5)],
              r('feet'),
              fo({ depth: 3 * S, fur: 0 })
            ),
          line,
          0.8
        );
        if (!o.eyes) o = { ...o, eyes: 'happy' };
      }
      eyeAt(11.4, -16.2 + hy);
      profile(17 + hang * 0.7, -14.2 + hy);
    }
    return p.outline(o.ink || INK);
  }
  const shadow = (p, x, y, rx, ry = rx * 0.32) => p.oval(x, y, rx, ry, '#1d2a3a', 0.28);
  return { Px, R, COATS, rabbit, tilt, rnd, hex, shadow, INK };
})();
if (typeof module !== 'undefined') module.exports = LL;
