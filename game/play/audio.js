/* The Lucky Lop: every sound is made here, live, so there are no sound files to load.
   Quiet by design: soft plucks, soft thuds, and music that gains an instrument as the rescue grows. */
(LL => {
  const A = (LL.Audio = { on: 1, sfx: 0.8, music: 0.5, ready: 0 });
  let ac, out, sBus, mBus, rBus, noise, rain, wind;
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
      fb = ac.createGain(),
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
    beat = now() + 0.3;
    bar = 0;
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
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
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
    b.frequency.setValueAtTime(f, t);
    if (to) b.frequency.exponentialRampToValueAtTime(to, t + len);
    b.Q.value = q;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.012, len / 4));
    g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    s.connect(b);
    b.connect(g);
    g.connect(bus);
    s.start(t, Math.random());
    s.stop(t + len + 0.02);
  };
  const N = n => 440 * 2 ** ((n - 69) / 12),
    pluck = (n, t, v, len = 0.5, bus = sBus) => {
      tone(N(n), t, len, v, 'triangle', 0, bus);
      tone(N(n + 12), t, len * 0.5, v * 0.22, 'sine', 0, bus);
    };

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
    care: t => {
      pluck(79, t, 0.1, 0.3);
      pluck(84, t + 0.1, 0.1, 0.3);
    },
    munch: t => {
      for (let i = 0; i < 3; i++) hiss(t + i * 0.11, 0.045, 0.05, rnd(1800, 2600), 3);
    },
    hop: t => tone(105, t, 0.08, 0.13, 'sine', 62),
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
    lift: t => tone(140, t, 0.22, 0.09, 'triangle', 240),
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
  A.play = (k, vol) => {
    if (!A.ready || !A.on || !S[k]) return;
    try {
      S[k](now() + 0.004, vol);
    } catch (e) {
      /* a sound is never worth stopping for */
    }
  };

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
  let birdAt = 0;
  A.scene = { inside: 0, weather: 'sun', season: 0, min: 600, homes: 0, mood: 'day' };
  A.tick = () => {
    if (!A.ready || ac.state !== 'running') return;
    const s = A.scene,
      t = now();
    if (!rain) {
      rain = loop(2600, 0.5, 'highpass');
      wind = loop(300, 0.8, 'bandpass');
    }
    rain.gain.setTargetAtTime(s.quiet ? 0 : s.weather === 'rain' ? (s.inside ? 0.018 : 0.05) : 0, t, 0.8);
    wind.gain.setTargetAtTime(s.quiet ? 0 : s.season === 3 ? (s.inside ? 0.05 : 0.11) : 0.02, t, 1.5);
    if (t > birdAt && !s.quiet) {
      birdAt = t + rnd(1.6, 6);
      const v = s.inside ? 0.3 : 1;
      if (s.min > 1210 || s.min < 390) {
        if (s.season === 1 || s.season === 0)
          for (let i = 0; i < 5; i++) tone(4200, t + i * 0.06, 0.03, 0.008 * v, 'square', 0, rBus);
        else if (Math.random() < 0.3) {
          tone(420, t, 0.3, 0.035 * v, 'sine', 380, rBus);
          tone(420, t + 0.5, 0.7, 0.035 * v, 'sine', 360, rBus);
        }
      } else if (s.weather !== 'rain' && s.season < 3) {
        const b = rnd(2200, 3600),
          n = (2 + Math.random() * 4) | 0;
        for (let i = 0; i < n; i++)
          tone(b * rnd(0.9, 1.2), t + i * 0.11, 0.09, 0.022 * v, 'sine', b * rnd(0.8, 1.3), rBus);
      }
    }
    song(t);
  };

  /* music: four gentle chords, a wandering tune, and more players as more rabbits find homes */
  let beat = 0,
    bar = 0,
    last = 0;
  const KEYS = [0, 2, -3, -5],
    CH = [
      [60, 64, 67, 71],
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [55, 59, 62, 65]
    ],
    PENTA = [72, 74, 76, 79, 81, 84, 86, 88];
  const TUNES = {
    day: [2, -1, 3, -1, 4, 3, 2, -1, 1, -1, 2, 3, 1, -1, -1, -1, 2, -1, 4, -1, 5, 4, 3, -1, 2, 1, 0, -1, 1, -1, -1, -1],
    dusk: [
      4, -1, -1, 3, 2, -1, -1, -1, 1, -1, -1, 2, 0, -1, -1, -1, 3, -1, -1, 2, 1, -1, -1, -1, 0, -1, 1, -1, 0, -1, -1, -1
    ],
    busy: [0, 2, 3, -1, 4, 3, 4, -1, 5, 4, 3, 2, 3, -1, 1, -1, 0, 2, 3, -1, 4, 5, 6, -1, 5, 4, 3, 1, 0, -1, -1, -1],
    band: [4, 4, 5, 4, 3, -1, 2, -1, 3, 3, 4, 3, 2, -1, 1, -1, 2, 2, 3, 4, 5, -1, 6, -1, 5, 4, 3, 1, 0, -1, 0, -1]
  };
  const song = t => {
    if (A.music <= 0) {
      beat = Math.max(beat, t);
      return;
    }
    const s = A.scene,
      mood = s.mood,
      night = mood === 'dusk' || mood === 'title',
      brass = mood === 'band',
      E = brass ? 0.19 : mood === 'busy' ? 0.21 : night ? 0.36 : 0.29;
    if (beat < t - 1) beat = t + 0.1;
    while (beat < t + 0.35) {
      const i = bar % 32,
        c = CH[(bar >> 3) % 4],
        k = KEYS[s.season] || 0,
        ply = s.homes,
        rest = (bar >> 7) % 4 === 3 && mood !== 'busy' && !brass;
      if (brass) {
        /* oom, pah */ if (i % 4 === 0) {
          tone(N(c[i % 8 ? 2 : 0] - 24), beat, E * 1.8, 0.1, 'triangle', 0, mBus);
          tone(N(c[i % 8 ? 2 : 0] - 12), beat, E * 1.4, 0.022, 'square', 0, mBus);
        } else if (i % 4 === 2) for (const n of c.slice(1)) tone(N(n), beat, E * 0.8, 0.02, 'square', 0, mBus);
        const n = TUNES.band[i];
        if (n >= 0) {
          tone(N(PENTA[n]), beat, E * 1.6, 0.035, 'sawtooth', 0, mBus);
          tone(N(PENTA[n] - 12), beat, E * 1.6, 0.03, 'triangle', 0, mBus);
        }
        if (i % 4 === 0) tone(90, beat, 0.12, 0.1, 'sine', 46, mBus);
        else if (i % 2 === 0) hiss(beat, 0.06, 0.02, 5200, 1, 'highpass', 0, mBus);
      } else if (!rest) {
        if (i % 8 === 0) {
          for (const n of c.slice(0, 3)) tone(N(n - 12 + k), beat, E * 8.4, 0.034, 'sine', 0, mBus);
          tone(N(c[0] - 24 + k), beat, E * 3.6, 0.1, 'triangle', 0, mBus);
        }
        if (i % 8 === 4) tone(N(c[0] - 24 + k), beat, E * 3, 0.06, 'triangle', 0, mBus);
        if (i % 2 === 0 || mood === 'busy')
          pluck(c[[0, 2, 1, 3][(bar >> (mood === 'busy' ? 0 : 1)) % 4]] + k, beat, 0.032, E * 2.4, mBus);
        const tune = TUNES[night ? 'dusk' : mood] || TUNES.day,
          on = (bar >> 5) % 3 !== 2,
          n = tune[i];
        if (on && n >= 0) {
          last = Math.max(
            0,
            Math.min(7, n + ((bar >> 5) % 2 && Math.random() < 0.3 ? (Math.random() < 0.5 ? 1 : -1) : 0))
          );
          pluck(PENTA[last] + k - (night ? 12 : 0), beat, 0.062, E * 3.4, mBus);
          if (ply >= 3) tone(N(PENTA[last] + k - 12), beat, E * 2.6, 0.02, 'sine', 0, mBus);
        }
        if (ply >= 1 && !night && i % 4 === 2) hiss(beat, 0.05, 0.014, 6000, 1, 'highpass', 0, mBus);
        if (ply >= 2 && !night && i % 8 === 0) tone(96, beat, 0.14, 0.07, 'sine', 48, mBus);
        if (ply >= 5 && i % 8 === 6) pluck(c[1] + 12 + k, beat, 0.024, E * 3, mBus);
      }
      beat += E * (i % 2 ? 0.96 : 1.04);
      bar++;
    }
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
