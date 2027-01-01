/* The Lucky Lop: every sound is made here, live, so there are no sound files to load.
   Quiet by design: soft plucks and soft thuds. The music's in tune.js. */
(LL => {
  const A = (LL.Audio = { on: 1, sfx: 0.8, music: 0.5, ready: 0 });
  let ac, out, sBus, mBus, rBus, warm, noise, rain, wind;
  /* a bit up or down, and a bit louder or softer: see VARY */
  let bend = 1,
    loud = 1;
  const rnd = (a, b) => a + Math.random() * (b - a),
    now = () => ac.currentTime;

  A.start = () => {
    // only ever from a tap
    if (ac) {
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      return;
    }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    try {
      ac = new C();
    } catch (e) {
      return;
    }
    out = ac.createGain();
    const squash = ac.createDynamicsCompressor();
    squash.threshold.value = -16;
    squash.ratio.value = 4;
    out.connect(squash);
    squash.connect(ac.destination);
    sBus = ac.createGain();
    mBus = ac.createGain();
    rBus = ac.createGain();
    sBus.connect(out);
    rBus.connect(out);
    /* a small warm room for the music */
    const echo = ac.createDelay(1),
      fb = ac.createGain();
    warm = ac.createBiquadFilter();
    echo.delayTime.value = 0.33;
    fb.gain.value = 0.26;
    warm.type = 'lowpass';
    warm.frequency.value = 2600;
    mBus.connect(warm);
    warm.connect(out);
    warm.connect(echo);
    echo.connect(fb);
    fb.connect(echo);
    fb.connect(out);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    A.ready = 1;
    A.levels();
  };
  A.levels = () => {
    if (!ac) return;
    const on = A.on && !A.hush ? 1 : 0;
    sBus.gain.setTargetAtTime(on * A.sfx, now(), 0.05);
    rBus.gain.setTargetAtTime(on * A.sfx, now(), 0.3);
    mBus.gain.setTargetAtTime(on * A.music * 0.9, now(), 0.4);
  };
  A.pause = p => {
    A.hush = p;
    A.levels();
    if (ac && p) setTimeout(() => A.hush && ac.suspend().catch(() => {}), 600);
    if (ac && !p) ac.resume().catch(() => {});
  };

  /* building blocks */
  const tone = (f, t, len, vol, type = 'sine', to, bus = sBus) => {
    const o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f * bend, t);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to * bend), t + len);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol * loud, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + len + 0.03);
  };
  const hiss = (t, len, vol, f, q = 1, type = 'bandpass', to, bus = sBus) => {
    const s = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      g = ac.createGain();
    s.buffer = noise;
    b.type = type;
    b.frequency.setValueAtTime(f * bend, t);
    if (to) b.frequency.exponentialRampToValueAtTime(to * bend, t + len);
    b.Q.value = q;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol * loud, t + Math.min(0.012, len / 4));
    g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    s.connect(b);
    b.connect(g);
    g.connect(bus);
    s.start(t, Math.random());
    s.stop(t + len + 0.02);
  };
  /* something that comes up and goes away again, instead of starting with a knock: a wave, a breath, an owl.
     type 'noise' for the wave, or the shape of a note. up: how much of it's spent getting there */
  const swell = (f, t, len, vol, type, to, bus = sBus, up = 0.4) => {
    const g = ac.createGain();
    let s;
    if (type === 'noise') {
      const b = ac.createBiquadFilter();
      s = ac.createBufferSource();
      s.buffer = noise;
      s.loop = true;
      b.type = 'bandpass';
      b.Q.value = 0.6;
      b.frequency.setValueAtTime(f, t);
      b.frequency.exponentialRampToValueAtTime(to || f, t + len * up);
      b.frequency.exponentialRampToValueAtTime(f, t + len);
      s.connect(b);
      b.connect(g);
    } else {
      s = ac.createOscillator();
      s.type = type;
      s.frequency.setValueAtTime(f, t);
      s.frequency.exponentialRampToValueAtTime(to || f, t + len);
      s.connect(g);
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + len * up);
    g.gain.linearRampToValueAtTime(vol * 0.6, t + len * (0.4 + up * 0.6));
    g.gain.linearRampToValueAtTime(0, t + len);
    g.connect(bus);
    s.start(t);
    s.stop(t + len + 0.03);
  };
  /* a tawny owl: one long one, a gap where you think that's it, and then the wobbly one */
  const owl = (t, v, bus) => {
    const hoo = (d, len, f, q, up) => {
      swell(f, t + d, len, 0.05 * v * q, 'sine', f * 0.95, bus, up);
      swell(f * 2, t + d, len * 0.8, 0.005 * v * q, 'sine', f * 1.9, bus, up);
    };
    hoo(0, 0.7, 800, 1, 0.2);
    hoo(1.75, 0.13, 770, 0.5, 0.3);
    for (let i = 0; i < 6; i++) hoo(2.05 + i * 0.085, 0.1, 775 + (i % 2) * 16, 0.55 + i * 0.05, 0.4);
    hoo(2.56, 0.85, 810, 1, 0.15);
  };
  const N = n => 440 * 2 ** ((n - 69) / 12),
    pluck = (n, t, v, len = 0.5, bus = sBus) => {
      tone(N(n), t, len, v, 'triangle', 0, bus);
      tone(N(n + 12), t, len * 0.5, v * 0.22, 'sine', 0, bus);
    };
  /* what the music's played with: tune.js */
  A.kit = { tone, hiss, pluck, N, now: () => (ac ? now() : 0), ac: () => ac, bus: () => mBus };

  const S = {
    step: t => hiss(t, 0.06, 0.06, rnd(700, 1100), 1.4),
    stepin: t => {
      hiss(t, 0.04, 0.05, rnd(300, 420), 2);
      tone(rnd(110, 130), t, 0.05, 0.05);
    },
    tap: t => {
      tone(620, t, 0.05, 0.1, 'square', 760);
    },
    back: t => tone(520, t, 0.07, 0.09, 'square', 360),
    open: t => {
      hiss(t, 0.1, 0.07, 1800, 0.8, 'bandpass', 3600);
      tone(420, t, 0.09, 0.06, 'triangle', 640);
    },
    close: t => {
      hiss(t, 0.09, 0.06, 3000, 0.8, 'bandpass', 1400);
    },
    no: t => {
      tone(196, t, 0.12, 0.13, 'square', 160);
      tone(150, t + 0.1, 0.16, 0.12, 'square', 120);
    },
    yes: t => {
      pluck(76, t, 0.16, 0.22);
      pluck(83, t + 0.08, 0.16, 0.34);
    },
    good: t => [72, 76, 79, 84].forEach((n, i) => pluck(n, t + i * 0.07, 0.15, 0.4)),
    coin: t => {
      tone(1318, t, 0.08, 0.09, 'square');
      tone(1976, t + 0.07, 0.24, 0.09, 'square');
    },
    spend: t => {
      tone(988, t, 0.07, 0.07, 'square');
      tone(740, t + 0.07, 0.14, 0.07, 'square');
    },
    water: t => {
      for (let i = 0; i < 6; i++) tone(rnd(500, 1100), t + i * 0.045, 0.07, 0.05, 'sine', rnd(900, 1500));
      hiss(t, 0.34, 0.07, 1500, 0.7, 'bandpass', 2600);
    },
    hay: t => {
      for (let i = 0; i < 7; i++) hiss(t + i * 0.04, 0.06, rnd(0.05, 0.1), rnd(2400, 5200), 1.2);
    },
    greens: t => {
      for (let i = 0; i < 4; i++) hiss(t + i * 0.06, 0.04, 0.11, rnd(3200, 5200), 2.4);
    },
    tidy: t => {
      hiss(t, 0.2, 0.1, 900, 0.8, 'bandpass', 2400);
      hiss(t + 0.22, 0.16, 0.1, 700, 0.8, 'bandpass', 1500);
    },
    ice: t => [88, 91, 95].forEach((n, i) => tone(N(n), t + i * 0.05, 0.3, 0.05)),
    /* people clapping. n: how many of them */
    clap: (t, v, n = 20) => {
      const l = Math.min(60, 8 + n * 0.8);
      for (let i = 0; i < l; i++) {
        const a = rnd(0, 0.5 + Math.min(1, n / 30));
        hiss(t + a, 0.03, rnd(0.02, 0.045) * (1 - a * 0.4), rnd(1100, 2400), 1.6);
      }
    },
    care: t => {
      pluck(79, t, 0.1, 0.3);
      pluck(84, t + 0.1, 0.1, 0.3);
    },
    munch: t => {
      for (let i = 0; i < 3; i++) hiss(t + i * 0.11, 0.045, 0.05, rnd(1800, 2600), 3);
    },
    hop: t => tone(105, t, 0.08, 0.13, 'sine', 62),
    /* somebody lying down all in one go, some way off */
    /* a shooting star, a long way up. n: which. 9 is the big one */
    fall: (t, v, n = 0) => {
      const k = n > 8 ? 74 : 84 + [0, 7, 2, 9, 4, 12, 5, 7][n % 8];
      tone(N(k), t, n > 8 ? 2.6 : 0.9, 0.02 * v, 'sine', N(k) * 0.985, rBus);
      tone(N(k + 12), t, n > 8 ? 1.7 : 0.5, 0.006 * v, 'sine', N(k + 12) * 0.97, rBus);
      if (n > 8) {
        swell(900, t, 2.4, 0.012, 'noise', 380, rBus, 0.5);
        [79, 81, 86].forEach((m, i) => tone(N(m), t + 0.5 + i * 0.34, 1.5, 0.009, 'sine', 0, rBus));
      }
    },
    flump: (t, v = 1) => {
      tone(96, t, 0.2, 0.2 * v, 'sine', 46);
      hiss(t + 0.02, 0.12, 0.05 * v, 320, 0.7, 'lowpass');
    },
    thump: t => {
      tone(92, t, 0.3, 0.5, 'sine', 38);
      hiss(t, 0.08, 0.12, 220, 0.8, 'lowpass');
    },
    binky: t => {
      tone(420, t, 0.2, 0.06, 'triangle', 980);
      tone(980, t + 0.2, 0.16, 0.05, 'triangle', 640);
    },
    /* five small voices, all at once */
    cheeps: (t, v = 1) => {
      for (let i = 0; i < 12; i++) {
        const f = rnd(4300, 6200);
        tone(f, t + i * 0.075 + rnd(0, 0.04), 0.05, 0.014 * v, 'sine', f * rnd(0.82, 1.1));
      }
    },
    /* small wings */
    flit: (t, v = 1) => {
      for (let i = 0; i < 6; i++) hiss(t + i * 0.045, 0.025, 0.028 * v, rnd(700, 1100), 1.2);
    },
    purr: t => {
      for (let i = 0; i < 9; i++) hiss(t + i * 0.06, 0.03, 0.035, 900, 3);
    },
    heart: t => {
      pluck(81, t, 0.1, 0.28);
      pluck(88, t + 0.06, 0.08, 0.3);
    },
    ring: t => {
      for (let i = 0; i < 2; i++)
        for (let k = 0; k < 9; k++) tone(k % 2 ? 1180 : 960, t + i * 0.55 + k * 0.043, 0.05, 0.075, 'square');
    },
    pick: t => {
      hiss(t, 0.03, 0.12, 1500, 2);
      tone(240, t, 0.06, 0.08);
    },
    hang: t => {
      hiss(t, 0.04, 0.12, 900, 2);
      tone(170, t, 0.08, 0.1);
    },
    door: t => {
      hiss(t, 0.12, 0.07, 420, 1.4);
      tone(150, t + 0.1, 0.1, 0.12, 'sine', 90);
    },
    chime: t => {
      [
        [76, 0],
        [72, 0.36],
        [74, 0.72],
        [67, 1.08]
      ].forEach(([n, d]) => {
        tone(N(n), t + d, 1.3, 0.1);
        tone(N(n + 12), t + d, 0.7, 0.03);
        tone(N(n + 19), t + d, 0.4, 0.012);
      });
      tone(N(55), t + 1.7, 2.2, 0.12);
      tone(N(67), t + 1.7, 1.6, 0.04);
    },
    /* Denise's van. It was an ice-cream van, and the tune's a bit tired */
    cone: t =>
      [79, 76, 79, 84, 83, 79, 76, 72].forEach((n, i) => {
        const at = t + i * 0.17 + (i > 4 ? 0.05 : 0);
        tone(N(n) * 1.008, at, 0.34, 0.05, 'triangle');
        tone(N(n + 12) * 0.996, at, 0.2, 0.018);
      }),
    /* a message, and a van coming in backwards */
    ping: t => {
      pluck(84, t, 0.12, 0.3);
      pluck(91, t + 0.1, 0.12, 0.45);
    },
    beep: t => tone(988, t, 0.3, 0.028, 'square'),
    /* a photo booth, humming to itself. And then setting off */
    hum: t => {
      tone(82, t, 2.6, 0.09, 'triangle', 86);
      tone(123.5, t + 0.1, 2.4, 0.05, 'sine', 129);
      tone(165, t + 0.3, 1.9, 0.025, 'triangle', 160);
      for (let i = 0; i < 5; i++) tone(740 + (i % 2) * 110, t + 0.3 + i * 0.4, 0.05, 0.012, 'square');
    },
    whirr: t => {
      for (let i = 0; i < 16; i++) hiss(t + i * (0.13 - i * 0.004), 0.05, 0.05, 700 + i * 170, 3);
      tone(110, t, 1.7, 0.08, 'triangle', 440);
      tone(165, t + 0.2, 1.5, 0.04, 'sine', 660);
    },
    knock: t =>
      [0, 0.14, 0.28].forEach(d => {
        tone(190, t + d, 0.07, 0.2, 'sine', 120);
        hiss(t + d, 0.03, 0.07, 700, 1);
      }),
    bell: t => {
      tone(N(88), t, 0.7, 0.09);
      tone(N(95), t, 0.5, 0.04);
      tone(N(84), t + 0.16, 0.8, 0.08);
    },
    hammer: t =>
      [0, 0.18, 0.36].forEach(d => {
        hiss(t + d, 0.05, 0.16, 1900, 2.4);
        tone(240, t + d, 0.06, 0.13, 'square', 150);
      }),
    dig: t => {
      hiss(t, 0.16, 0.12, 520, 0.9);
      hiss(t + 0.2, 0.18, 0.1, 640, 0.9);
    },
    grow: t => [67, 71, 74, 79, 83].forEach((n, i) => pluck(n, t + i * 0.08, 0.1, 0.5)),
    /* an old gate or a hatch, and a spade finding something */
    creak: t => {
      tone(170, t, 0.14, 0.05, 'sawtooth', 240);
      tone(230, t + 0.13, 0.2, 0.04, 'sawtooth', 130);
    },
    /* a gate that shuts behind you */
    latch: t => {
      hiss(t, 0.03, 0.06, 2300, 3);
      tone(620, t, 0.05, 0.03, 'triangle', 480);
      tone(980, t + 0.05, 0.04, 0.016, 'triangle');
    },
    /* the lamp by the bed, and then the window */
    lamp: t => {
      hiss(t, 0.02, 0.1, 2100, 3);
      tone(1250, t, 0.025, 0.045, 'triangle', 700);
      tone(190, t + 0.014, 0.06, 0.08, 'sine', 130);
    },
    /* the radio in the office. n: 1 it's going on, 0 it's going off. A click either way, and a bit of a crackle while it finds the station */
    radio: (t, v, n) => {
      hiss(t, 0.02, 0.09, 1900, 3);
      tone(900, t, 0.03, 0.04, 'triangle', 520);
      if (!n) return;
      swell(1500, t + 0.05, 0.5, 0.03, 'noise', 3200);
      tone(620, t + 0.12, 0.22, 0.007, 'sine', 1240);
      tone(1240, t + 0.3, 0.16, 0.005, 'sine', 990);
    },
    hinge: t => {
      hiss(t, 0.04, 0.05, 1500, 2);
      tone(210, t + 0.01, 0.05, 0.05, 'sine', 150);
      tone(290, t + 0.1, 0.34, 0.013, 'sawtooth', 372);
      tone(376, t + 0.4, 0.3, 0.009, 'sawtooth', 300);
      swell(420, t + 0.1, 2.2, 0.03, 'noise', 900);
    },
    owl: (t, v = 1) => owl(t, v, sBus),
    /* somebody's said something under your post. n: how many have already, and it goes up as they do */
    pip: (t, v = 1, n = 0) => pluck(79 + [0, 2, 5, 7, 9][n % 5], t, 0.055 * v, 0.2),
    /* one for each colour. It goes up to the seventh note and stops there, so it wants finishing, and the second bow comes back down and finishes it */
    bow: (t, v = 1, n = 0) => {
      const up = [72, 74, 76, 77, 79, 81, 83],
        m = n < 7 ? up[n] : up[13 - n] + 12;
      tone(N(m), t, 1.9, 0.05 * v, 'sine');
      tone(N(m + 12), t + 0.01, 1.1, 0.016 * v, 'sine');
      tone(N(m + 19), t + 0.02, 0.5, 0.006 * v, 'sine');
      pluck(m, t, 0.022 * v, 0.5);
    },
    clang: t => {
      tone(523, t, 0.7, 0.13, 'triangle', 516);
      tone(1318, t, 0.4, 0.05, 'sine', 1300);
      hiss(t, 0.05, 0.12, 2600, 2);
    },
    lift: t => tone(140, t, 0.22, 0.09, 'triangle', 240),
    /* the other side of the back wall: a goose, a vegetable coming up, a door, and somebody who isn't pleased */
    honk: t => {
      tone(392, t, 0.15, 0.05, 'sawtooth', 330);
      tone(415, t + 0.19, 0.22, 0.05, 'sawtooth', 305);
    },
    pull: t => {
      hiss(t, 0.1, 0.09, 900, 1, 'bandpass', 2200);
      tone(210, t + 0.05, 0.1, 0.16, 'sine', 620);
    },
    /* seeds going in, a can of water, and something coming up out of the ground. Each one's a bit higher than the last */
    seed: t => {
      hiss(t, 0.025, 0.05, rnd(3600, 5200), 4);
      tone(rnd(1500, 2100), t, 0.03, 0.022, 'sine', 900);
    },
    pour: (t, v = 1) => {
      hiss(t, 0.42, 0.05 * v, 2300, 0.6, 'bandpass', 3100);
      for (let i = 0; i < 7; i++) tone(rnd(700, 1500), t + i * 0.05, 0.05, 0.022 * v, 'sine', rnd(1100, 2000));
    },
    pop: (t, v = 1, n = 0) => {
      const f = N(60 + [0, 2, 4, 7, 9][n % 5] + Math.floor(n / 5) * 12);
      hiss(t, 0.06, 0.06 * v, 1000, 1, 'bandpass', 2400);
      tone(f * 0.5, t, 0.1, 0.12 * v, 'sine', f);
      tone(f, t + 0.05, 0.2, 0.08 * v, 'triangle');
    },
    /* a light coming on. n: how many are on already, and it goes up as they do */
    lit: (t, v = 1, n = 0) => {
      const s = 55 + [0, 2, 5, 7, 9][n % 5] + Math.floor(n / 5) * 12;
      hiss(t, 0.025, 0.05 * v, 4600, 4);
      tone(N(s + 12), t, 0.7, 0.05 * v, 'sine');
      tone(N(s + 24), t, 0.3, 0.016 * v, 'sine');
      tone(N(s), t, 0.5, 0.03 * v, 'triangle');
    },
    /* and all of them on */
    alight: t => {
      [48, 60, 64, 67, 72, 76, 79].forEach((n, i) => {
        tone(N(n), t + i * 0.07, 3.4 - i * 0.2, i ? 0.05 : 0.09, i ? 'triangle' : 'sine');
        tone(N(n + 12), t + i * 0.07, 1.6, 0.014, 'sine');
      });
    },
    /* a bit of sticky tape */
    stick: t => {
      hiss(t, 0.16, 0.07, 3100, 2, 'bandpass', 1500);
      hiss(t + 0.17, 0.05, 0.12, 900, 1, 'lowpass');
      tone(300, t + 0.17, 0.06, 0.07, 'sine', 190);
    },
    slam: t => {
      tone(84, t, 0.3, 0.5, 'sine', 36);
      hiss(t, 0.12, 0.26, 340, 0.7, 'lowpass');
      for (let i = 0; i < 3; i++) hiss(t + 0.08 + i * 0.05, 0.03, 0.05 - i * 0.012, 2100, 3);
    },
    /* a van that isn't yours, coming, and stopping. Then the back of it, and then it going (closed.js) */
    van: t => {
      swell(52, t, 3.3, 0.16, 'sawtooth', 66, sBus, 0.3);
      swell(190, t, 3.3, 0.14, 'noise', 330, sBus, 0.35);
      hiss(t + 3.15, 0.34, 0.09, 2600, 1.4, 'bandpass', 900);
    },
    vanoff: t => {
      swell(48, t, 4.2, 0.16, 'sawtooth', 84, sBus, 0.35);
      swell(200, t, 4.4, 0.14, 'noise', 420, sBus, 0.3);
    },
    shutter: t => {
      for (let i = 0; i < 15; i++) hiss(t + i * 0.085, 0.04, 0.05 + i * 0.004, rnd(1500, 2300), 2.4);
      swell(240, t, 1.35, 0.06, 'noise', 520, sBus, 0.7);
    },
    cross: t => {
      tone(196, t, 0.12, 0.07, 'sawtooth', 190);
      tone(185, t + 0.15, 0.12, 0.07, 'sawtooth', 179);
      tone(147, t + 0.3, 0.46, 0.09, 'sawtooth', 138);
    },
    drop: t => {
      tone(120, t, 0.16, 0.24, 'sine', 60);
      hiss(t, 0.08, 0.08, 500, 0.8);
    },
    photo: t => {
      hiss(t, 0.03, 0.16, 3600, 1);
      hiss(t + 0.09, 0.05, 0.12, 2400, 1);
    },
    page: t => hiss(t, 0.16, 0.08, 2600, 0.7, 'bandpass', 5200),
    stamp: t => {
      tone(100, t, 0.12, 0.34, 'sine', 50);
      hiss(t, 0.05, 0.12, 900, 0.8);
    },
    tea: t => {
      hiss(t, 0.7, 0.05, 2600, 4, 'bandpass', 4200);
    },
    type: t => hiss(t, 0.02, 0.06, rnd(2200, 3400), 3),
    trophy: t => {
      [67, 72, 76, 79, 84].forEach((n, i) => pluck(n, t + i * 0.1, 0.16, 0.6));
      [72, 76, 79].forEach(n => tone(N(n), t + 0.55, 1.1, 0.05, 'triangle'));
    },
    sad: t => {
      pluck(72, t, 0.12, 0.5);
      pluck(71, t + 0.22, 0.12, 0.5);
      pluck(67, t + 0.44, 0.12, 0.9);
    },
    night: t => [79, 76, 72, 67].forEach((n, i) => pluck(n, t + i * 0.22, 0.09, 0.9)),
    morning: t => [67, 72, 74, 79].forEach((n, i) => pluck(n, t + i * 0.13, 0.11, 0.6)),
    hint: t => {
      tone(880, t, 0.09, 0.05, 'triangle');
      tone(1174, t + 0.08, 0.12, 0.04, 'triangle');
    },
    tick1: t => hiss(t, 0.02, 0.05, 3200, 6),
    brush1: t => {
      hiss(t, 0.16, 0.06, 1100, 0.7, 'bandpass', 700);
    },
    bristle: t => {
      hiss(t, 0.2, 0.055, 2400, 0.8, 'bandpass', 1500);
    },
    step2: t => {}
  };
  /* Nothing you do twice sounds quite the same twice. Only noises: a note that's off is worse than a note you've heard before */
  const VARY = new Set(
    (
      'step stepin hay water greens tidy munch hop thump dig hammer creak hinge latch pull seed pour ' +
      'slam drop page stamp type brush1 bristle stick knock hang lift door photo pick lamp tick1'
    ).split(' ')
  );
  /* what you feel as well, if you've got a phone in your hand. One for something shutting, two for something big, and nothing else, or you'd stop noticing */
  const FEEL = { latch: 1, lamp: 1, stamp: 1, trophy: 2, alight: 2 };
  /* an ice cream van, a long way off */ S.icevan = t =>
    [
      [76, 0],
      [79, 0.22],
      [84, 0.44],
      [83, 0.88],
      [79, 1.1],
      [81, 1.32],
      [77, 1.76],
      [81, 1.98],
      [79, 2.2],
      [76, 2.64],
      [74, 2.86],
      [72, 3.08]
    ].forEach(([n, d]) => {
      tone(N(n), t + d, 0.5, 0.026, 'triangle');
      tone(N(n + 12), t + d, 0.3, 0.01);
    });
  /* n: which one of a run it is, for the sounds that go up */
  A.play = (k, vol, n) => {
    if (FEEL[k] && LL.UI && LL.UI.buzz) LL.UI.buzz(FEEL[k]);
    if (!A.ready || !A.on || !S[k]) return;
    if (VARY.has(k)) {
      bend = 2 ** (rnd(-1.6, 1.6) / 12);
      loud = rnd(0.85, 1.1);
    }
    try {
      S[k](now() + 0.004, vol, n);
    } catch (e) {
      /* a sound is never worth stopping for */
    }
    bend = loud = 1;
  };
  A.has = k => !!S[k];

  /* rain, wind and small animals */
  const loop = (f, q, type) => {
    const s = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      g = ac.createGain();
    s.buffer = noise;
    s.loop = true;
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    g.gain.value = 0;
    s.connect(b);
    b.connect(g);
    g.connect(rBus);
    s.start();
    return g;
  };
  let birdAt = 0,
    hearAt = 0;
  /* what a room sounds like with nobody talking. Each one says how long until it wants to do it again */
  const HEAR = {
    /* a fire's mostly cracks */
    fire: t => {
      for (let i = 0; i < 3; i++)
        hiss(t + rnd(0, 0.5), rnd(0.012, 0.045), rnd(0.02, 0.075), rnd(900, 3600), 2, 'bandpass', 0, rBus);
      if (Math.random() < 0.12) tone(rnd(120, 180), t + 0.2, 0.05, 0.05, 'sine', 80, rBus);
      return rnd(0.2, 0.7);
    },
    /* in it comes, and out it goes, and in it comes */
    sea: t => {
      swell(380, t, 4.2, 0.09, 'noise', 1500, rBus, 0.45);
      swell(1500, t + 3.1, 3.4, 0.035, 'noise', 2600, rBus, 0.2);
      return rnd(5.6, 7.4);
    },
    /* somebody else's telly, through a cushion */
    telly: t => {
      const n = (3 + Math.random() * 5) | 0,
        b = rnd(105, 190);
      for (let i = 0; i < n; i++)
        tone(b * rnd(0.85, 1.2), t + i * 0.16 + rnd(0, 0.04), 0.13, 0.02, 'triangle', b * rnd(0.8, 1.1), rBus);
      return n * 0.17 + rnd(0.3, 1.5);
    },
    clock: t => {
      hiss(t, 0.014, 0.016, 2500, 7, 'bandpass', 0, rBus);
      hiss(t + 1, 0.014, 0.012, 1900, 7, 'bandpass', 0, rBus);
      return 2;
    },
    /* something's on the stove, and something's in the sink */
    pots: t => {
      if (Math.random() < 0.6) swell(1300, t, 1.8, 0.012, 'noise', 2100, rBus);
      else {
        const f = rnd(1500, 2300);
        tone(f, t, 0.16, 0.012, 'triangle', f * 0.99, rBus);
        tone(f * 1.5, t + 0.01, 0.1, 0.006, 'sine', 0, rBus);
      }
      return rnd(1.2, 3.4);
    },
    /* eleven miles an hour */
    bus: t => {
      for (let i = 0; i < 6; i++) tone(rnd(50, 54), t + i * 0.11, 0.13, 0.07, 'triangle', 46, rBus);
      return 0.66;
    }
  };
  A.scene = { inside: 0, weather: 'sun', season: 0, min: 600, homes: 0, shine: 0, mood: 'day', hear: '' };
  A.tick = () => {
    if (!A.ready || ac.state !== 'running') return;
    const s = A.scene,
      t = now();
    if (!rain) {
      rain = loop(2600, 0.5, 'highpass');
      wind = loop(300, 0.8, 'bandpass');
    }
    rain.gain.setTargetAtTime(
      s.quiet || s.weather !== 'rain' ? 0 : (s.inside ? 0.018 : 0.05) * (1 - 0.7 * (s.shine || 0)),
      t,
      0.8
    );
    /* lone: there's nobody left to make a noise */
    wind.gain.setTargetAtTime(s.quiet ? 0 : s.lone ? 0.1 : s.season === 3 ? (s.inside ? 0.05 : 0.11) : 0.02, t, 1.5);
    /* the music's a bit rounder with a roof over it */
    warm.frequency.setTargetAtTime(s.inside ? 1900 : 2600, t, 0.6);
    if (HEAR[s.hear] && !s.quiet && t > hearAt) hearAt = t + HEAR[s.hear](t);
    if (t > birdAt && !s.quiet && !s.lone) {
      birdAt = t + rnd(1.6, 6);
      const v = s.inside ? 0.3 : 1;
      if (s.min > 1210 || s.min < 390) {
        if (s.season === 1 || s.season === 0)
          for (let i = 0; i < 5; i++) tone(4200, t + i * 0.06, 0.03, 0.008 * v, 'square', 0, rBus);
        else if (Math.random() < 0.12) {
          owl(t, 0.7 * v, rBus);
          birdAt = t + rnd(9, 20);
        }
      } else if ((s.weather !== 'rain' || s.shine > 0.5) && s.season < 3) {
        const b = rnd(2200, 3600),
          n = (2 + Math.random() * 4) | 0;
        for (let i = 0; i < n; i++)
          tone(b * rnd(0.9, 1.2), t + i * 0.11, 0.09, 0.022 * v, 'sine', b * rnd(0.8, 1.3), rBus);
      }
    }
    /* the music's in tune.js */
    A.song(t);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
