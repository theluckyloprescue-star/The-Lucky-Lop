/* The Lucky Lop: the music. It's played live, a note at a time, so it never comes round quite the same twice and there's nothing to load.
   There's a tune for each season, and they all start with the same little climb, so they sound like one family. The evening has its own, and so
   does a busy day out.
   Who's playing depends on what's going on: PART. It's always the same tune in the same place, with more of them or fewer: everybody at a busy
   stall, one instrument for a poorly rabbit, next to nothing while two rabbits meet. More of them join in as more rabbits find homes.
   To change a tune, change the notes between the quote marks. A bar's a chord (or two), a line, and then one thing for each step: a note to play,
   or a dot to let the last one ring. C5's the C in the middle of the tune, C6's the one above it. B flat is A#, and so on */
(LL => {
  const A = LL.Audio,
    { max, min, floor, random } = Math,
    { tone, hiss, pluck, N, now } = A.kit;

  /* ---------- the tunes ---------- */
  const SPRING = {
    n: 8,
    E: 0.29,
    voice: 'pluck',
    tune: [
      'C | E5 . G5 . A5 G5 E5 .',
      'Am | D5 . E5 G5 D5 . . .',
      'F | E5 . A5 . C6 A5 G5 .',
      'G | E5 D5 C5 . D5 . . .',
      'C | E5 . G5 . A5 G5 E5 .',
      'Am | D5 . E5 G5 A5 . . .',
      'F G | C6 . A5 G5 . E5 D5 .',
      'C | C5 . . . . . . .',
      'F | A5 . C6 . D6 C6 A5 .',
      'C | G5 . A5 G5 E5 . . .',
      'Dm | F5 . A5 . C6 A5 F5 .',
      'G | G5 . . A5 B5 . . .',
      'C | E5 . G5 . A5 G5 E5 .',
      'Em | G5 . B5 . A5 . G5 .',
      'F G | A5 . G5 E5 D5 . E5 .',
      'C | C5 . . . . . . .'
    ],
    /* the second time round it goes somewhere else to finish */
    turn: [
      'C | E5 . G5 . A5 G5 E5 .',
      'C7 | G5 . A#5 . A5 . G5 .',
      'F Fm | A5 . C6 . G#5 . G5 .',
      'C | E5 . . . . . . .'
    ]
  };
  const SUMMER = {
    n: 8,
    E: 0.28,
    swing: 0.16,
    voice: 'uke',
    back: 'strum',
    tune: [
      'D | F#5 . . A5 . B5 A5 .',
      'D | . . F#5 . E5 . D5 .',
      'G | G5 . . B5 . D6 B5 .',
      'D | A5 . . . . . . .',
      'D | F#5 . . A5 . B5 A5 .',
      'D | . . F#5 . E5 . D5 .',
      'G A | B4 . D5 . E5 . F#5 .',
      'D | D5 . . . . . . .',
      'Bm | B5 . . A5 . F#5 . D5',
      'G | B5 . . A5 . G5 . .',
      'D | A5 . . F#5 . E5 . D5',
      'A | E5 . . . . . F#5 G5',
      'D | A5 . . F#5 . A5 B5 .',
      'F#m | C#6 . . A5 . . . .',
      'G A | B5 . A5 . G5 . E5 .',
      'D | D5 . . . . . . .'
    ],
    turn: [
      'D | A5 . . F#5 . A5 B5 .',
      'D7 | C6 . . B5 . A5 . .',
      'G Gm | B5 . . A5 A#5 . A5 G5',
      'D | F#5 . . . . . . .'
    ]
  };
  /* autumn goes in threes */
  const AUTUMN = {
    n: 6,
    E: 0.3,
    voice: 'reed',
    back: 'waltz',
    tune: [
      'F | A4 . C5 . D5 C5',
      'Dm | A4 . D5 . . .',
      'A# | D5 . F5 . G5 F5',
      'C | E5 . C5 . . .',
      'F | A4 . C5 . D5 C5',
      'Dm | F5 . . . E5 D5',
      'A# C | C5 . D5 E5 . .',
      'F | F5 . . . . .',
      'Dm | F5 . A5 . G5 F5',
      'Am | E5 . C5 . . .',
      'A# | D5 . F5 . E5 D5',
      'F | C5 . A4 . . .',
      'Gm | A#4 . D5 . F5 D5',
      'Dm | A4 . D5 . . .',
      'Gm | G4 . A#4 . D5 .',
      'C | C5 . . . . .',
      'F | A4 . C5 . D5 C5',
      'Dm | F5 . . . E5 D5',
      'A# C | C5 . D5 E5 . .',
      'F | F5 . . . . .'
    ],
    turn: ['F | A4 . C5 . D5 C5', 'F7 | D#5 . . . D5 C5', 'A# A#m | D5 . . C#5 . .', 'F | C5 . . . . .']
  };
  const WINTER = {
    n: 8,
    E: 0.35,
    voice: 'bell',
    back: 'few',
    tune: [
      'G | B5 . . D6 . E6 D6 .',
      'Em | B5 . . . . . . .',
      'C | E5 . G5 . A5 . B5 .',
      'G | D5 . . . . . . .',
      'G | B5 . . D6 . E6 D6 .',
      'Em | G6 . . . F#6 . E6 .',
      'C D | D6 . B5 . A5 . F#5 .',
      'G | G5 . . . . . . .',
      'C | E6 . . D6 . C6 . .',
      'G | D6 . . B5 . G5 . .',
      'Am | C6 . . B5 . A5 . .',
      'D | A5 . . . F#5 . A5 .',
      'G | B5 . . D6 . E6 D6 .',
      'Em | G6 . . . F#6 . E6 .',
      'C D | D6 . B5 . A5 . F#5 .',
      'G | G5 . . . . . . .'
    ],
    turn: ['G | B5 . . D6 . E6 D6 .', 'G7 | F6 . . E6 . D6 . .', 'C Cm | E6 . . . D#6 . . .', 'G | D6 . . . . . . .']
  };
  /* these two are written in C, and move up or down with the season */
  const DUSK = {
    n: 8,
    E: 0.36,
    moves: 1,
    voice: 'pluck',
    tune: [
      'C | A4 . . G4 E4 . . .',
      'Am | D4 . . E4 C4 . . .',
      'F | G4 . . E4 D4 . . .',
      'G C | C4 . D4 . C4 . . .',
      'C | A4 . . G4 E4 . . .',
      'Am | D4 . . E4 C4 . . .',
      'F | C5 . . A4 G4 . . .',
      'C | E4 . . G4 E4 . . .',
      'Dm | F4 . . E4 D4 . . .',
      'G | D4 . E4 . D4 . . .',
      'C | A4 . . G4 E4 . . .',
      'G C | D4 . E4 . C4 . . .'
    ]
  };
  const BUSY = {
    n: 8,
    E: 0.21,
    moves: 1,
    voice: 'pluck',
    tune: [
      'C | C5 E5 G5 . A5 G5 A5 .',
      'Am | C6 A5 G5 E5 G5 . D5 .',
      'F | C5 E5 G5 . A5 C6 D6 .',
      'G C | C6 A5 G5 D5 C5 . . .',
      'C | C5 E5 G5 . A5 G5 A5 .',
      'Am | C6 A5 G5 E5 G5 . D5 .',
      'F | A5 . A5 C6 A5 . G5 .',
      'C | E5 . E5 G5 E5 . D5 .',
      'F | A5 . A5 C6 D6 . C6 .',
      'G | B5 . A5 . G5 . . .'
    ]
  };
  /* four men and a euphonium */
  const BAND = {
    n: 8,
    E: 0.19,
    moves: 1,
    voice: 'brass',
    tune: [
      'C | A5 A5 C6 A5 G5 . E5 .',
      'Am | G5 G5 A5 G5 E5 . D5 .',
      'F | E5 E5 G5 A5 C6 . D6 .',
      'G C | C6 A5 G5 D5 C5 . C5 .'
    ]
  };
  const SEASON = [SPRING, SUMMER, AUTUMN, WINTER],
    KEYS = [0, 2, -3, -5];

  /* ---------- who's playing. 1's as loud as they get. h is how many rabbits have found homes ---------- */
  const PART = {
    day: h => ({
      pad: 1,
      bass: 1,
      harp: 1,
      lead: 1,
      under: h >= 3 ? 1 : 0,
      shake: h >= 1 ? 1 : 0,
      drum: h >= 2 ? 1 : 0,
      bell: h >= 5 ? 1 : 0
    }),
    full: () => ({ pad: 1, bass: 1.1, harp: 1.15, lead: 1.1, under: 1, shake: 1.2, drum: 1.2, bell: 1 }),
    soft: () => ({ lead: 0.8 }),
    still: () => ({ hum: 1, drip: 1 }),
    dusk: h => ({ pad: 1, bass: 1, harp: 1, lead: 1, under: h >= 3 ? 1 : 0, bell: h >= 5 ? 1 : 0 }),
    night: () => ({ pad: 0.55, lead: 0.7 }),
    busy: h => ({
      pad: 1,
      bass: 1,
      harp: 1,
      lead: 1,
      under: h >= 3 ? 1 : 0,
      shake: h >= 1 ? 1 : 0,
      drum: h >= 2 ? 1 : 0,
      bell: h >= 5 ? 1 : 0
    }),
    band: () => ({ lead: 1, bass: 1, harp: 1, drum: 1 }),
    /* the last of the rabbits going out to the van: one thing playing, and a long way between the notes */
    last: () => ({ lead: 0.62, pad: 0.42 }),
    name: () => ({ pad: 1.1, bass: 1.2, harp: 1.1, lead: 1.15, under: 1, shake: 1.2, drum: 1.2, bell: 1.1 }),
    none: () => ({})
  };
  const PIECE = { dusk: () => DUSK, last: () => DUSK, title: () => DUSK, night: () => DUSK, busy: () => BUSY, band: () => BAND },
    /* slower than it's written, for these */
    SLOW = { soft: 1.3, still: 1.35, night: 1.2, last: 1.75 },
    PARTS = { ...PART, title: PART.dusk };
  A.SONGS = { SPRING, SUMMER, AUTUMN, WINTER, DUSK, BUSY, BAND };
  A.PARTS = PARTS;

  /* ---------- reading the notes ---------- */
  const ROOT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
    KIND = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10] },
    noteOf = s => ROOT[s[0]] + (s[1] === '#' ? 1 : 0) + 12 * (+s.slice(-1) + 1),
    into = (n, lo) => lo + ((((n - lo) % 12) + 12) % 12);
  const chord = s => {
    const m = /^([A-G]#?)(.*)$/.exec(s),
      r = ROOT[m[1][0]] + (m[1][1] ? 1 : 0),
      t = KIND[m[2]].map(k => (r + k) % 12);
    return {
      /* the bass, the held notes (always close together, wherever the chord goes), and the ones the harp goes up and down */
      bass: into(r, 36),
      five: into(r + 7, 36),
      pad: t.map(k => into(k, 52)).sort((a, b) => a - b),
      harp: [into(r, 57), ...t.slice(1).map(k => into(k, into(r, 57)))].concat(
        into(r, 57) + (m[2] === '' && 'CFDG'.includes(m[1]) ? 11 : 12)
      ),
      all: t
    };
  };
  const read = (A.readBar = s => {
    const [c, l] = s.split(' | ');
    return { c: c.split(' ').map(chord), l: l.split(' ').map(x => (x === '.' ? 0 : noteOf(x))) };
  });
  for (const p of [...Object.values(A.SONGS)]) {
    p.bars = p.tune.map(read);
    p.end = (p.turn || []).map(read);
  }

  /* ---------- the instruments ---------- */
  let all = null,
    lay = null,
    to = {};
  /* everybody plays into here. When the music has to stop dead, this is what's switched off */
  const seat = () => {
    const ac = A.kit.ac(),
      keep = to;
    all = ac.createGain();
    all.connect(A.kit.bus());
    lay = {};
    to = {};
    for (const k of ['pad', 'bass', 'harp', 'lead', 'under', 'shake', 'drum', 'bell', 'hum', 'drip']) {
      lay[k] = ac.createGain();
      lay[k].gain.value = keep[k] || 0;
      lay[k].connect(all);
      to[k] = keep[k] || 0;
    }
  };
  A.cut = (s = 0.12) => {
    if (!all) return;
    const old = all;
    old.gain.setTargetAtTime(0, now(), s);
    setTimeout(() => old.disconnect(), s * 6000 + 200);
    seat();
  };
  /* a note that swells instead of being struck. sag: how much of it's left by the end */
  const blow = (f, t, len, v, type, bus, rise = 0.05, wob = 0, sag = 1) => {
    const ac = A.kit.ac(),
      o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (wob) {
      const l = ac.createOscillator(),
        d = ac.createGain();
      l.frequency.value = 4.8;
      d.gain.setValueAtTime(0, t);
      d.gain.linearRampToValueAtTime(0, t + 0.22);
      d.gain.linearRampToValueAtTime(f * wob, t + 0.6);
      l.connect(d);
      d.connect(o.frequency);
      l.start(t);
      l.stop(t + len + 0.1);
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + rise);
    if (sag < 1) g.gain.exponentialRampToValueAtTime(v * sag, t + max(rise + 0.05, len * 0.72));
    else g.gain.setValueAtTime(v, t + max(rise, len * 0.62));
    g.gain.linearRampToValueAtTime(0, t + len);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + len + 0.03);
  };
  const VOICE = {
    pluck: (n, t, len, v, bus) => pluck(n, t, v, max(0.5, min(len, 1.3)), bus),
    /* four strings, and a thumb */
    uke: (n, t, len, v, bus) => {
      tone(N(n), t, max(0.4, min(len, 1.1)), v * 1.08, 'triangle', 0, bus);
      tone(N(n) * 2, t, 0.16, v * 0.3, 'triangle', 0, bus);
      hiss(t, 0.012, v * 0.25, 2600, 2, 'bandpass', 0, bus);
    },
    /* something with a reed in it, played indoors */
    reed: (n, t, len, v, bus) => {
      blow(N(n), t, max(0.3, len * 0.96), v * 0.52, 'triangle', bus, 0.045, 0.004);
      blow(N(n) * 3, t, max(0.25, len * 0.8), v * 0.045, 'sine', bus, 0.06);
    },
    bell: (n, t, len, v, bus) => {
      tone(N(n), t, max(1.4, min(len, 2.6)), v * 0.85, 'sine', 0, bus);
      tone(N(n) * 2.76, t, 0.5, v * 0.16, 'sine', 0, bus);
      tone(N(n) * 5.4, t, 0.14, v * 0.06, 'sine', 0, bus);
    },
    brass: (n, t, len, v, bus) => {
      tone(N(n), t, len, v * 0.56, 'sawtooth', 0, bus);
      tone(N(n - 12), t, len, v * 0.48, 'triangle', 0, bus);
    }
  };
  /* what the harp does behind it: up and down, a strum, a waltz, or hardly anything */
  const BACK = {
    broken: (c, i, t, E, fast, bus) => {
      if (i % 2 === 0 || fast) pluck(c.harp[[0, 2, 1, 3][(fast ? i : i >> 1) % 4]], t, 0.032, E * 2.4, bus);
    },
    strum: (c, i, t, E, fast, bus) => {
      if (i === 2 || i === 5 || i === 6)
        c.harp
          .slice(0, 3)
          .map(n => into(n, 62))
          .sort((a, b) => a - b)
          .forEach((n, j) =>
            tone(N(n), t + (i === 6 ? 2 - j : j) * 0.013, E * 1.7, i === 5 ? 0.008 : 0.016, 'triangle', 0, bus)
          );
    },
    waltz: (c, i, t, E, fast, bus) => {
      if (i === 2 || i === 4) for (const n of c.harp.slice(1, 3)) tone(N(n), t, E * 1.9, 0.021, 'triangle', 0, bus);
    },
    few: (c, i, t, E, fast, bus) => {
      if (i === 0 || i === 4) tone(N(c.harp[i ? 2 : 1] + 12), t, E * 7, 0.016, 'sine', 0, bus);
    },
    band: (c, i, t, E, fast, bus) => {
      if (i % 4 === 2) for (const n of c.harp.slice(1, 3)) tone(N(n), t, E * 0.8, 0.02, 'square', 0, bus);
    }
  };

  /* ---------- playing it ---------- */
  let at = 0,
    i = 0,
    bar = 0,
    pass = 0,
    form = [],
    piece = null,
    key = 0,
    mood = '',
    slow = 1;
  /* the order things come in: a couple of bars with no tune, the tune, a breather, the tune again with the other ending, and then a rest.
     The rest's when you hear the birds. Nothing's loud enough or long enough to be waiting for */
  const plan = p => {
    const t = p.bars.map((b, j) => ({ b, j })),
      thin = (n, from = 0) =>
        Array.from({ length: n }, (_, j) => ({ b: p.bars[(from + j) % p.bars.length], quiet: 1 }));
    if (p === BAND) return t;
    if (p === BUSY) return [...t, ...t];
    const two = p.end.length ? [...t.slice(0, -p.end.length), ...p.end.map(b => ({ b }))] : t,
      gap = Array.from({ length: p === AUTUMN ? 14 : 11 }, () => ({ rest: 1 }));
    return [...thin(2), ...t, ...thin(4), ...two.map(x => ({ ...x, again: 1 })), ...gap];
  };
  /* two bars that climb up to the name, and where in them each of its words lands, in steps. The last one's the tune starting */
  const CLIMB = [
      { c: chord('F'), l: { 6: 79 }, h: [65, 69, 72, 77, 81, 77, 72, 69] },
      { c: chord('G'), l: { 0: 83, 2: 84, 4: 86 }, h: [67, 71, 74, 79, 83, 79, 83, 86] }
    ],
    LANDS = [6, 8, 12, 16];
  A.NAMED = LANDS.map(s => s * SPRING.E);

  /* the tune from its very first note, with the climb in front of it */
  A.from = () => {
    if (!A.ready) return;
    A.cut(0.05);
    piece = SEASON[A.scene.season || 0];
    key = 0;
    form = plan(piece).slice(2);
    bar = -2;
    i = 0;
    pass = 0;
    mood = 'name';
    slow = 1;
    at = now() + 0.05;
    level(PARTS.name(9), 0.01);
    A.scene.mood = 'name';
    A.song(now());
  };

  /* everybody comes in and drops out gently, unless they're told not to */
  const level = (want, s = 0.55) => {
    for (const k in lay) {
      const v = want[k] || 0;
      if (to[k] === v) continue;
      to[k] = v;
      lay[k].gain.setTargetAtTime(v, now(), s);
    }
  };

  const climb = (b, E) => {
    const { c, l, h } = CLIMB[b];
    if (i === 0) {
      for (const n of c.pad) blow(N(n), at, E * 8.2, 0.03, 'sine', lay.pad, 0.5);
      tone(N(c.bass), at, E * 7, 0.1, 'triangle', 0, lay.bass);
    }
    pluck(h[i], at, 0.022 + (b * 8 + i) * 0.0011, E * 2.6, lay.harp);
    if (l[i]) VOICE[piece.voice](l[i], at, E * 4, 0.075, lay.lead);
    if (b && i > 3) hiss(at, 0.09, 0.006 + (i - 3) * 0.004, 5600, 1, 'highpass', 0, lay.shake);
  };

  const step = E => {
    const f = form[bar],
      p = piece;
    if (f.rest && mood !== 'name' && mood !== 'full' && mood !== 'still') return;
    const q = f.b || p.bars[(bar + pass) % p.bars.length],
      c = q.c[q.c.length > 1 && i >= p.n / 2 ? 1 : 0],
      band = p === BAND,
      fast = p === BUSY,
      first = i === 0 || (q.c.length > 1 && i === p.n / 2),
      long = q.c.length > 1 ? p.n / 2 : p.n,
      on = k => to[k] > 0;
    if (on('pad') && first)
      for (const n of c.pad) blow(N(n + key), at, E * (long + 0.7), 0.024, 'sine', lay.pad, min(0.4, E * 1.2), 0, 0.3);
    if (on('bass')) {
      if (band) {
        if (i % 4 === 0) {
          tone(N(c[i % 8 ? 'five' : 'bass'] + key), at, E * 1.8, 0.1, 'triangle', 0, lay.bass);
          tone(N(c[i % 8 ? 'five' : 'bass'] + 12 + key), at, E * 1.4, 0.022, 'square', 0, lay.bass);
        }
      } else if (first) tone(N(c.bass + key), at, E * 3.6, 0.1, 'triangle', 0, lay.bass);
      else if (i === p.n / 2 && p.n === 8) tone(N(c.bass + key), at, E * 3, 0.06, 'triangle', 0, lay.bass);
    }
    if (on('harp')) {
      const h = { ...c, harp: c.harp.map(n => n + key) };
      BACK[band ? 'band' : p.back || 'broken'](h, i, at, E, fast, lay.harp);
    }
    /* the tune. The second time round the odd note's left out, or doubled up above */
    const n = f.quiet || f.rest ? 0 : q.l[i];
    if (n && on('lead')) {
      let len = 1;
      while (i + len < p.n && !q.l[i + len]) len++;
      const weak = i % 2 === 1 || (f.again && i % 4 === 2),
        skip = f.again && weak && random() < 0.16;
      if (!skip) {
        const m = n + key + (mood === 'night' ? 12 : 0),
          v = (i === 0 ? 0.066 : 0.058) * (0.92 + random() * 0.14);
        VOICE[mood === 'night' ? 'bell' : mood === 'soft' || mood === 'last' ? 'pluck' : p.voice](
          m,
          at + random() * 0.008,
          E * len * (mood === 'soft' || mood === 'last' ? 1.4 : 1.15),
          v,
          lay.lead
        );
        if (f.again && !weak && random() < 0.22) tone(N(m + 12), at + E * 0.5, E * 2, 0.012, 'sine', 0, lay.lead);
        if (on('under') && !band) {
          const u = c.all.map(k => into(k + key, m - 14)).filter(k => k <= m - 3);
          if (u.length) tone(N(max(...u)), at, E * min(len, 3) * 1.1, 0.02, 'sine', 0, lay.under);
        }
      }
    }
    if (on('shake') && (p.n === 6 ? i === 2 || i === 4 : i % 4 === 2))
      hiss(at, 0.05, 0.014, 6000, 1, 'highpass', 0, lay.shake);
    if (on('drum')) {
      if (band) {
        if (i % 4 === 0) tone(90, at, 0.12, 0.1, 'sine', 46, lay.drum);
        else if (i % 2 === 0) hiss(at, 0.06, 0.02, 5200, 1, 'highpass', 0, lay.drum);
      } else if (i === 0) tone(96, at, 0.14, 0.07, 'sine', 48, lay.drum);
      if (mood === 'full' && i === p.n / 2) hiss(at, 0.07, 0.02, 1900, 0.8, 'bandpass', 0, lay.drum);
    }
    if (on('bell') && i === p.n - 2) pluck(c.harp[1] + 12 + key, at, 0.024, E * 3, lay.bell);
    /* while two rabbits meet: one low note, and now and then something falling into it */
    if (on('hum') && i === 0 && bar % 2 === 0) {
      blow(N(into(c.all[0] + key, 43)), at, E * p.n * 2.1, 0.03, 'sine', lay.hum, 1.2);
      blow(N(into(c.all[0] + key, 43) + 7), at + E * 2, E * p.n * 1.8, 0.012, 'sine', lay.hum, 1.4);
    }
    if (on('drip') && i === p.n / 2 && bar % 3 === 1)
      VOICE.bell(into(c.all[(bar >> 1) % c.all.length] + key, 72), at, 1, 0.018, lay.drip);
  };

  const begin = p => {
    piece = p;
    form = plan(p);
    bar = 0;
    i = 0;
    pass++;
  };

  /* who ought to be playing, when nothing's said (M.mood). Walking past isn't enough: you've to stop for a moment, and it's a few seconds
     before they all start up again after */
  const NIGHTS = ['eve', 'sleep', 'pane'];
  let cur = '',
    next = '',
    since = 0;
  const poorly = g => {
    const S = globalThis.Sim,
      { x, y } = LL.World.player,
      yard = LL.World.scene.id === 'yard';
    return g.pens.some(p => {
      const [a, b] = LL.World.penAt(p.id).at;
      return (
        yard === !['Q', 'ivy'].includes(p.id) &&
        Math.hypot(x - a, y - b) < 92 &&
        S.inPen(g, p).some(r => r.ill || S.ails(r).some(q => q.a !== 'sign' || q.o.told || q.o.w > 0))
      );
    });
  };
  A.mood = g => {
    const W = LL.World,
      sc = W.scene,
      C = LL.Close.on,
      m = sc.min || W.min,
      late = m > 1080 || m < 400;
    A.scene.late = late;
    if (LL.UI.onTitle) return late ? 'title' : 'day';
    if (NIGHTS.includes(sc.id)) return sc.mood || 'night';
    if (C && C.id === 'meet') return 'still';
    const plain = late ? 'dusk' : 'day',
      k = C && C.id === 'stand' ? 'full' : !sc.away && poorly(g) ? 'soft' : plain,
      t = performance.now();
    if (k !== next) {
      next = k;
      since = t;
    }
    if (!cur || (k !== cur && (cur === 'day' || cur === 'dusk' ? k === plain || t - since > 1100 : t - since > 3200)))
      cur = k;
    return cur;
  };

  /* called about eight times a second. It keeps a third of a second ahead of what you're hearing */
  A.song = t => {
    if (!all) seat();
    if (A.music <= 0) {
      at = max(at, t);
      return;
    }
    const s = A.scene,
      m = PARTS[s.mood] ? s.mood : 'day',
      want = PIECE[m] ? PIECE[m]() : m === 'soft' && s.late ? DUSK : SEASON[s.season] || SPRING;
    if (m === 'none') {
      if (mood !== 'none') A.cut();
      mood = m;
      at = t + 0.06;
      return;
    }
    if (mood === 'none' || at < t - 1) {
      /* somebody's back. It picks up at the top of the bar */
      at = t + 0.06;
      i = 0;
    }
    if (want !== piece) {
      /* a different tune altogether: this one stops, and the next one starts at the beginning */
      if (piece && mood !== 'none') A.cut(0.35);
      begin(want);
      at = max(at, t + (mood && mood !== 'none' ? 0.5 : 0.06));
    }
    mood = m;
    key = want.moves ? KEYS[s.season] || 0 : 0;
    level(PARTS[m](s.homes || 0));
    while (at < t + 0.35) {
      if (i === 0) {
        slow = SLOW[mood] || 1;
        /* one instrument by itself doesn't wait about for the others */
        if (bar >= 0 && (mood === 'soft' || mood === 'night')) while (form[bar].quiet) bar++;
      }
      const p = piece,
        E = p.E * slow,
        w = p.swing || 0.04;
      if (bar < 0) climb(bar + 2, E);
      else step(E);
      at += E * (i % 2 ? 1 - w : 1 + w);
      if (++i >= (bar < 0 ? 8 : p.n)) {
        i = 0;
        /* there's no resting when it's busy, or when it's the only thing going */
        if (++bar >= form.length || (bar > 0 && form[bar].rest && (mood === 'name' || mood === 'full'))) {
          bar = 0;
          pass++;
        }
      }
    }
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
