/* The Lucky Lop: every sound is made here, live, so there are no sound files to load.
   Quiet by design: soft plucks, soft thuds, and music that gains an instrument as the rescue grows. */
(LL => {
  const A = LL.Audio = { on: 1, sfx: .8, music: .5, ready: 0 };
  let ac, out, sBus, mBus, rBus, noise, rain, wind;
  const rnd = (a, b) => a + Math.random() * (b - a), now = () => ac.currentTime;

  A.start = () => { // only ever from a tap
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { ac = new C(); } catch (e) { return; }
    out = ac.createGain(); const squash = ac.createDynamicsCompressor(); squash.threshold.value = -16; squash.ratio.value = 4; out.connect(squash); squash.connect(ac.destination);
    sBus = ac.createGain(); mBus = ac.createGain(); rBus = ac.createGain(); sBus.connect(out); rBus.connect(out);
    /* a small warm room for the music */
    const echo = ac.createDelay(1), fb = ac.createGain(), warm = ac.createBiquadFilter(); echo.delayTime.value = .33; fb.gain.value = .26; warm.type = 'lowpass'; warm.frequency.value = 2600; mBus.connect(warm); warm.connect(out); warm.connect(echo); echo.connect(fb); fb.connect(echo); fb.connect(out);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    A.ready = 1; A.levels(); beat = now() + .3; bar = 0;
  };
  A.levels = () => { if (!ac) return; const on = A.on && !A.hush ? 1 : 0; sBus.gain.setTargetAtTime(on * A.sfx, now(), .05); rBus.gain.setTargetAtTime(on * A.sfx, now(), .3); mBus.gain.setTargetAtTime(on * A.music * .9, now(), .4); };
  A.pause = p => { A.hush = p; A.levels(); if (ac && p) setTimeout(() => A.hush && ac.suspend().catch(() => {}), 600); if (ac && !p) ac.resume().catch(() => {}); };

  /* building blocks */
  const tone = (f, t, len, vol, type = 'sine', to, bus = sBus) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g); g.connect(bus); o.start(t); o.stop(t + len + .03); };
  const hiss = (t, len, vol, f, q = 1, type = 'bandpass', to, bus = sBus) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + len); b.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.012, len / 4)); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(b); b.connect(g); g.connect(bus); s.start(t, Math.random()); s.stop(t + len + .02); };
  const N = n => 440 * 2 ** ((n - 69) / 12), pluck = (n, t, v, len = .5, bus = sBus) => { tone(N(n), t, len, v, 'triangle', 0, bus); tone(N(n + 12), t, len * .5, v * .22, 'sine', 0, bus); };

  const S = {
    step: t => hiss(t, .06, .06, rnd(700, 1100), 1.4), stepin: t => { hiss(t, .04, .05, rnd(300, 420), 2); tone(rnd(110, 130), t, .05, .05); },
    tap: t => { tone(620, t, .05, .1, 'square', 760); }, back: t => tone(520, t, .07, .09, 'square', 360), open: t => { hiss(t, .1, .07, 1800, .8, 'bandpass', 3600); tone(420, t, .09, .06, 'triangle', 640); }, close: t => { hiss(t, .09, .06, 3000, .8, 'bandpass', 1400); },
    no: t => { tone(196, t, .12, .13, 'square', 160); tone(150, t + .1, .16, .12, 'square', 120); }, yes: t => { pluck(76, t, .16, .22); pluck(83, t + .08, .16, .34); }, good: t => [72, 76, 79, 84].forEach((n, i) => pluck(n, t + i * .07, .15, .4)),
    coin: t => { tone(1318, t, .08, .09, 'square'); tone(1976, t + .07, .24, .09, 'square'); }, spend: t => { tone(988, t, .07, .07, 'square'); tone(740, t + .07, .14, .07, 'square'); },
    water: t => { for (let i = 0; i < 6; i++) tone(rnd(500, 1100), t + i * .045, .07, .05, 'sine', rnd(900, 1500)); hiss(t, .34, .07, 1500, .7, 'bandpass', 2600); }, hay: t => { for (let i = 0; i < 7; i++) hiss(t + i * .04, .06, rnd(.05, .1), rnd(2400, 5200), 1.2); }, greens: t => { for (let i = 0; i < 4; i++) hiss(t + i * .06, .04, .11, rnd(3200, 5200), 2.4); }, tidy: t => { hiss(t, .2, .1, 900, .8, 'bandpass', 2400); hiss(t + .22, .16, .1, 700, .8, 'bandpass', 1500); }, ice: t => [88, 91, 95].forEach((n, i) => tone(N(n), t + i * .05, .3, .05)), care: t => { pluck(79, t, .1, .3); pluck(84, t + .1, .1, .3); },
    munch: t => { for (let i = 0; i < 3; i++) hiss(t + i * .11, .045, .05, rnd(1800, 2600), 3); }, hop: t => tone(105, t, .08, .13, 'sine', 62), thump: t => { tone(92, t, .3, .5, 'sine', 38); hiss(t, .08, .12, 220, .8, 'lowpass'); }, binky: t => { tone(420, t, .2, .06, 'triangle', 980); tone(980, t + .2, .16, .05, 'triangle', 640); }, purr: t => { for (let i = 0; i < 9; i++) hiss(t + i * .06, .03, .035, 900, 3); },
    heart: t => { pluck(81, t, .1, .28); pluck(88, t + .06, .08, .3); }, ring: t => { for (let i = 0; i < 2; i++) for (let k = 0; k < 9; k++) tone(k % 2 ? 1180 : 960, t + i * .55 + k * .043, .05, .075, 'square'); }, pick: t => { hiss(t, .03, .12, 1500, 2); tone(240, t, .06, .08); }, hang: t => { hiss(t, .04, .12, 900, 2); tone(170, t, .08, .1); },
    door: t => { hiss(t, .12, .07, 420, 1.4); tone(150, t + .1, .1, .12, 'sine', 90); }, knock: t => [0, .14, .28].forEach(d => { tone(190, t + d, .07, .2, 'sine', 120); hiss(t + d, .03, .07, 700, 1); }), bell: t => { tone(N(88), t, .7, .09); tone(N(95), t, .5, .04); tone(N(84), t + .16, .8, .08); }, hammer: t => [0, .18, .36].forEach(d => { hiss(t + d, .05, .16, 1900, 2.4); tone(240, t + d, .06, .13, 'square', 150); }), dig: t => { hiss(t, .16, .12, 520, .9); hiss(t + .2, .18, .1, 640, .9); }, grow: t => [67, 71, 74, 79, 83].forEach((n, i) => pluck(n, t + i * .08, .1, .5)), lift: t => tone(140, t, .22, .09, 'triangle', 240), drop: t => { tone(120, t, .16, .24, 'sine', 60); hiss(t, .08, .08, 500, .8); },
    photo: t => { hiss(t, .03, .16, 3600, 1); hiss(t + .09, .05, .12, 2400, 1); }, page: t => hiss(t, .16, .08, 2600, .7, 'bandpass', 5200), stamp: t => { tone(100, t, .12, .34, 'sine', 50); hiss(t, .05, .12, 900, .8); }, tea: t => { hiss(t, .7, .05, 2600, 4, 'bandpass', 4200); }, type: t => hiss(t, .02, .06, rnd(2200, 3400), 3), trophy: t => { [67, 72, 76, 79, 84].forEach((n, i) => pluck(n, t + i * .1, .16, .6)); [72, 76, 79].forEach(n => tone(N(n), t + .55, 1.1, .05, 'triangle')); }, sad: t => { pluck(72, t, .12, .5); pluck(71, t + .22, .12, .5); pluck(67, t + .44, .12, .9); }, night: t => [79, 76, 72, 67].forEach((n, i) => pluck(n, t + i * .22, .09, .9)), morning: t => [67, 72, 74, 79].forEach((n, i) => pluck(n, t + i * .13, .11, .6)), step2: t => {}
  };
  A.play = (k, vol) => { if (!A.ready || !A.on || !S[k]) return; try { S[k](now() + .004, vol); } catch (e) { /* a sound is never worth stopping for */ } };
  /* a little voice for each person: a run of soft blips at their own pitch */
  A.blip = (v = 1) => { if (!A.ready || !A.on) return; const f = 230 * v * rnd(.92, 1.14); tone(f, now(), .055, .06, 'triangle', f * .9); };

  /* rain, wind and small animals */
  const loop = (f, q, type) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b); b.connect(g); g.connect(rBus); s.start(); return g; };
  let birdAt = 0;
  A.scene = { inside: 0, weather: 'sun', season: 0, min: 600, homes: 0, mood: 'day' };
  A.tick = () => { if (!A.ready || ac.state !== 'running') return; const s = A.scene, t = now(); if (!rain) { rain = loop(2600, .5, 'highpass'); wind = loop(300, .8, 'bandpass'); }
    rain.gain.setTargetAtTime(s.quiet ? 0 : s.weather === 'rain' ? (s.inside ? .018 : .05) : 0, t, .8); wind.gain.setTargetAtTime(s.quiet ? 0 : s.season === 3 ? (s.inside ? .05 : .11) : .02, t, 1.5);
    if (t > birdAt && !s.quiet) { birdAt = t + rnd(1.6, 6); const v = s.inside ? .3 : 1; if (s.min > 1210 || s.min < 390) { if (s.season === 1 || s.season === 0) for (let i = 0; i < 5; i++) tone(4200, t + i * .06, .03, .008 * v, 'square', 0, rBus); else if (Math.random() < .3) { tone(420, t, .3, .035 * v, 'sine', 380, rBus); tone(420, t + .5, .7, .035 * v, 'sine', 360, rBus); } } else if (s.weather !== 'rain' && s.season < 3) { const b = rnd(2200, 3600), n = 2 + Math.random() * 4 | 0; for (let i = 0; i < n; i++) tone(b * rnd(.9, 1.2), t + i * .11, .09, .022 * v, 'sine', b * rnd(.8, 1.3), rBus); } }
    song(t); };

  /* music: four gentle chords, a wandering tune, and more players as more rabbits find homes */
  let beat = 0, bar = 0, last = 0; const KEYS = [0, 2, -3, -5], CH = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]], PENTA = [72, 74, 76, 79, 81, 84, 86, 88];
  const TUNES = { day: [2, -1, 3, -1, 4, 3, 2, -1, 1, -1, 2, 3, 1, -1, -1, -1, 2, -1, 4, -1, 5, 4, 3, -1, 2, 1, 0, -1, 1, -1, -1, -1], dusk: [4, -1, -1, 3, 2, -1, -1, -1, 1, -1, -1, 2, 0, -1, -1, -1, 3, -1, -1, 2, 1, -1, -1, -1, 0, -1, 1, -1, 0, -1, -1, -1], busy: [0, 2, 3, -1, 4, 3, 4, -1, 5, 4, 3, 2, 3, -1, 1, -1, 0, 2, 3, -1, 4, 5, 6, -1, 5, 4, 3, 1, 0, -1, -1, -1] };
  const song = t => { if (A.music <= 0) { beat = Math.max(beat, t); return; } const s = A.scene, mood = s.mood, night = mood === 'dusk' || mood === 'title', E = mood === 'busy' ? .21 : night ? .36 : .29; if (beat < t - 1) beat = t + .1; while (beat < t + .35) { const i = bar % 32, c = CH[(bar >> 3) % 4], k = KEYS[s.season] || 0, ply = s.homes, rest = (bar >> 7) % 4 === 3 && mood !== 'busy'; if (!rest) { if (i % 8 === 0) { for (const n of c.slice(0, 3)) tone(N(n - 12 + k), beat, E * 8.4, .034, 'sine', 0, mBus); tone(N(c[0] - 24 + k), beat, E * 3.6, .1, 'triangle', 0, mBus); } if (i % 8 === 4) tone(N(c[0] - 24 + k), beat, E * 3, .06, 'triangle', 0, mBus);
        if (i % 2 === 0 || mood === 'busy') pluck(c[[0, 2, 1, 3][(bar >> (mood === 'busy' ? 0 : 1)) % 4]] + k, beat, .032, E * 2.4, mBus); const tune = TUNES[night ? 'dusk' : mood] || TUNES.day, on = (bar >> 5) % 3 !== 2, n = tune[i]; if (on && n >= 0) { last = Math.max(0, Math.min(7, n + ((bar >> 5) % 2 && Math.random() < .3 ? (Math.random() < .5 ? 1 : -1) : 0))); pluck(PENTA[last] + k - (night ? 12 : 0), beat, .062, E * 3.4, mBus); if (ply >= 3) tone(N(PENTA[last] + k - 12), beat, E * 2.6, .02, 'sine', 0, mBus); }
        if (ply >= 1 && !night && i % 4 === 2) hiss(beat, .05, .014, 6000, 1, 'highpass', 0, mBus); if (ply >= 2 && !night && i % 8 === 0) tone(96, beat, .14, .07, 'sine', 48, mBus); if (ply >= 5 && i % 8 === 6) pluck(c[1] + 12 + k, beat, .024, E * 3, mBus); } beat += E * (i % 2 ? .96 : 1.04); bar++; } };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
