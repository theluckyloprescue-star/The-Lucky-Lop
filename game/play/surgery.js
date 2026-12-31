/* The Lucky Lop: Rebecca's room, at the vet's. Where you go the first time you take somebody, and the first time you see each kind of illness.
   A picture and a conversation: the rules decide everything else. Needs away.js */
(LL => {
  const { INK, WOOD, thing, rnd, T } = LL,
    W = LL.World,
    M = LL.Main,
    UI = LL.UI,
    D = globalThis.LD,
    S = globalThis.Sim,
    { round, floor } = Math,
    A = LL.Away,
    spr = (k, f) => W.spr('vr:' + k, f),
    STEEL = ['#5a6072', '#8c93a5', '#bcc4d2', '#dfe6ee', '#ffffff'];

  /* ---------- the room ---------- */
  const room = p => {
    const w = p.w,
      h = p.h;
    p.rect(0, 0, w, 74, '#cfe3d8');
    for (let x = 0; x < w; x += 22) p.rect(x, 0, 11, 40, '#d8eadf');
    p.rect(0, 0, w, 3, '#a9c7b8');
    /* white tiles up to the waist, with a green line along the top */
    p.rect(0, 40, w, 34, '#f4f7f5');
    for (let y = 0; y < 3; y++) {
      p.rect(0, 50 + y * 10, w, 1, '#d3dedb');
      for (let x = y % 2 ? 0 : 8; x < w; x += 16) p.rect(x, 41 + y * 10, 1, 9, '#d3dedb');
    }
    p.rect(0, 38, w, 3, '#4f9a86');
    p.rect(0, 38, w, 1, '#7cc0a9');
    p.rect(0, 71, w, 3, '#8fa69e');
    p.rect(0, 74, w, 1, '#5f7a73');
    /* the floor: the sort that can be mopped */
    p.rect(0, 75, w, h - 75, '#d5dde3');
    for (let y = 0; y < 14; y++)
      for (let x = 0; x < w / 22 + 1; x++) if ((x + y) % 2) p.rect(x * 22 - 8, 75 + y * 22, 22, 22, '#c3ced7');
    for (let i = 0; i < 700; i++)
      p.set(rnd(i, 1, 210) * w, 77 + rnd(i, 2, 210) * (h - 78), i % 3 ? '#b3c0cb' : '#e9eff3');
    p.rect(0, 75, w, 3, '#9fb0bb', 0.6);
  };
  const table = () =>
    thing(118, 50, p => {
      p.rect(4, 12, 110, 9, STEEL[3]);
      p.rect(4, 12, 110, 2, STEEL[4]);
      p.rect(4, 20, 110, 2, STEEL[1]);
      p.rect(4, 22, 110, 3, STEEL[2]);
      /* paper down the middle, off a roll */
      p.rect(22, 13, 74, 8, '#cfe8f3');
      p.rect(22, 13, 74, 1, '#ffffff');
      for (let x = 30; x < 96; x += 11) p.rect(x, 14, 1, 6, '#b6d8e8');
      p.oval(103, 14, 6, 4, '#ffffff');
      p.oval(103, 14, 2, 1.4, STEEL[1]);
      p.rect(52, 25, 14, 18, STEEL[2]);
      p.rect(52, 25, 4, 18, STEEL[4]);
      p.rect(62, 25, 4, 18, STEEL[1]);
      p.rect(36, 42, 46, 5, STEEL[1]);
      p.rect(36, 42, 46, 1, STEEL[3]);
    });
  const scales = () =>
    thing(36, 46, p => {
      p.rect(4, 34, 28, 7, STEEL[1]);
      p.rect(4, 34, 28, 2, STEEL[3]);
      p.rect(6, 41, 24, 2, STEEL[0]);
      p.rect(16, 12, 4, 23, STEEL[2]);
      p.rect(16, 12, 1, 23, STEEL[4]);
      p.rect(7, 4, 22, 10, '#3b4657');
      p.rect(9, 6, 18, 6, '#a9e0a0');
      LL.text(p, '0', 21, 6, '#2c5a3a');
    });
  /* a counter with a sink, a tap that drips, and a drawer that says "not lunch" */
  const counter = () =>
    thing(112, 62, p => {
      p.rect(2, 22, 108, 6, '#e8d9b8');
      p.rect(2, 22, 108, 1, '#fff6df');
      p.rect(2, 27, 108, 2, '#b9a47c');
      p.rect(4, 29, 104, 29, '#7fb8a6');
      p.rect(4, 29, 104, 1, '#a9d6c6');
      for (const x of [4, 39, 74]) {
        p.rect(x + 2, 32, 31, 24, '#6aa594');
        p.rect(x + 2, 32, 31, 1, '#8fcab8');
        p.rect(x + 14, 42, 8, 2, '#fff6df');
      }
      p.rect(8, 19, 30, 5, STEEL[1]);
      p.rect(8, 19, 30, 1, STEEL[4]);
      p.rect(22, 9, 2, 11, STEEL[2]);
      p.rect(16, 8, 8, 2, STEEL[2]);
      p.rect(16, 10, 2, 3, STEEL[1]);
      /* a microscope */
      p.rect(50, 20, 14, 3, '#3b4657');
      p.line(61, 19, 58, 10, '#3b4657');
      p.line(62, 19, 59, 10, '#5a6a80');
      p.line(52, 5, 57, 14, STEEL[3]);
      p.line(53, 5, 58, 14, STEEL[1]);
      p.rect(51, 16, 9, 1, STEEL[2]);
      /* cotton wool, and a jar of biscuits for dogs */
      p.rect(72, 11, 11, 12, '#dff1f6');
      p.oval(77.5, 13, 4, 2.6, '#ffffff');
      p.rect(71, 9, 13, 3, STEEL[2]);
      p.rect(88, 9, 13, 14, '#e8f1ec');
      for (let i = 0; i < 6; i++) p.rect(89 + (i % 3) * 4, 14 + floor(i / 3) * 5, 3, 2, '#c98148');
      p.rect(87, 7, 15, 3, '#c4453a');
    });
  const bottles = () =>
    thing(62, 38, p => {
      p.rect(2, 2, 58, 34, STEEL[1]);
      p.rect(3, 3, 56, 32, '#eaf3f6');
      for (const y of [17, 33]) p.rect(3, y, 56, 2, STEEL[2]);
      const C = ['#c98148', '#4a90bd', '#ffffff', '#6cb36a', '#a14b6f', '#d5a946'];
      for (let i = 0; i < 16; i++) {
        const x = 5 + (i % 8) * 7,
          y = i < 8 ? 17 : 33,
          t = 6 + floor(rnd(i, 3, 211) * 5);
        p.rect(x, y - t, 5, t, C[(i * 5) % 6]);
        p.rect(x + 1, y - t - 2, 3, 2, '#47506a');
        p.rect(x, y - t + 3, 5, 2, '#fffaf0');
      }
      p.rect(30, 2, 2, 34, STEEL[1]);
      for (const x of [7, 38]) p.line(x, 30, x + 14, 6, '#ffffff', 0.5);
    });
  const frame = (w, h, fn) =>
    thing(w, h, p => {
      p.rect(1, 1, w - 2, h - 2, WOOD[2]);
      p.rect(3, 3, w - 6, h - 6, '#fffaf0');
      fn(p);
    });
  /* a rabbit, with everything it needs in the right amounts. It is nearly all hay */
  const hayPoster = () =>
    frame(38, 48, p => {
      p.rect(5, 5, 28, 25, '#ffe58a');
      for (let i = 0; i < 46; i++) {
        const x = 7 + rnd(i, 1, 212) * 22,
          y = 9 + rnd(i, 2, 212) * 18;
        p.line(x, y, x + 4, y - 3, i % 2 ? '#d5a946' : '#c98d1e');
      }
      p.rect(5, 32, 9, 9, '#8fcf7a');
      p.rect(16, 36, 5, 5, '#c98148');
      p.rect(24, 32, 9, 9, '#bfe6f7');
      LL.text(p, 'HAY', 19 - (LL.width('HAY') >> 1), 14, '#7a2422');
    });
  /* everybody who has ever said thank you */
  const cards = () =>
    thing(70, 40, p => {
      p.rect(1, 1, 68, 38, WOOD[2]);
      p.rect(3, 3, 64, 34, '#d2a46c');
      const C = ['#fffaf0', '#ffcbd8', '#bfe6f7', '#ffe58a', '#d8ec8d'];
      for (let i = 0; i < 9; i++) {
        const x = 5 + (i % 5) * 12 + (i > 4 ? 6 : 0),
          y = 5 + floor(i / 5) * 16 + (i % 2) * 2;
        p.rect(x, y, 10, 12, C[(i * 3) % 5]);
        p.rect(x, y + 11, 10, 1, '#a3683f', 0.5);
        if (i % 2) {
          p.oval(x + 5, y + 7, 2.6, 2.2, ['#8a5a30', '#5a6072', '#c98148'][i % 3]);
          p.rect(x + 3, y + 3, 1, 3, ['#8a5a30', '#5a6072', '#c98148'][i % 3]);
          p.rect(x + 6, y + 3, 1, 3, ['#8a5a30', '#5a6072', '#c98148'][i % 3]);
        } else p.rect(x + 2, y + 4, 6, 1, '#c4453a');
        p.set(x + 5, y, '#ee4630');
      }
    });
  const pane = () =>
    thing(76, 34, p => {
      p.rect(1, 1, 74, 32, '#fffaf0');
      LL.Weather.hole(p, 4, 4, 68, 26);
      for (let y = 4; y < 14; y += 3) {
        p.rect(4, y, 68, 2, '#eef4f1');
        p.rect(4, y + 2, 68, 1, '#b9cbc4');
      }
      p.rect(37, 14, 2, 16, '#fffaf0');
      p.rect(1, 30, 74, 3, '#dccfb0');
      p.rect(70, 4, 1, 20, '#8c93a5');
    });
  const door = () =>
    thing(44, 74, p => {
      p.rect(2, 3, 40, 71, '#fffaf0');
      p.rect(5, 6, 34, 68, '#5fa08e');
      p.rect(5, 6, 34, 1, '#8fcab8');
      p.rect(11, 12, 22, 24, '#d9ecf2');
      for (let i = 0; i < 4; i++) p.line(13 + i * 5, 34, 18 + i * 5, 14, '#ffffff', 0.6);
      p.rect(33, 44, 4, 2, '#ffe58a');
      p.rect(33, 46, 2, 4, '#d5a946');
      p.rect(8, 62, 28, 9, '#4a8a78');
    });
  const seat = () =>
    thing(26, 36, p => {
      p.rect(4, 3, 18, 14, '#f3a63b');
      p.rect(4, 3, 18, 2, '#ffd08a');
      p.rect(3, 19, 20, 5, '#f3a63b');
      p.rect(3, 19, 20, 1, '#ffd08a');
      for (const x of [4, 20]) p.rect(x, 24, 2, 10, STEEL[1]);
      p.rect(5, 17, 1, 3, STEEL[1]);
      p.rect(20, 17, 1, 3, STEEL[1]);
    });
  const bin = () =>
    thing(18, 26, p => {
      p.rect(3, 7, 12, 16, STEEL[2]);
      p.rect(3, 7, 3, 16, STEEL[4]);
      p.rect(12, 7, 3, 16, STEEL[1]);
      p.oval(9, 7, 7, 2.6, STEEL[1]);
      p.oval(9, 6, 6, 2, STEEL[3]);
      p.rect(6, 23, 6, 2, '#47506a');
    });

  /* where the ones who are staying the night stay. Only two of them are awake */
  const beds = () =>
    thing(86, 84, p => {
      p.rect(2, 2, 82, 78, STEEL[1]);
      p.rect(2, 2, 82, 2, STEEL[3]);
      for (let i = 0; i < 4; i++) {
        const x = 5 + (i % 2) * 40,
          y = 6 + floor(i / 2) * 37;
        p.rect(x, y, 36, 33, '#2c3443');
        p.rect(x, y + 25, 36, 8, ['#8fb7d8', '#d58bb0', '#a9d68a', '#ffe58a'][i]);
        if (i === 0) {
          /* a cat, pretending to be asleep */
          p.oval(x + 19, y + 22, 12, 6, '#d08a3e');
          p.oval(x + 9, y + 19, 6, 5, '#e09a4c');
          p.rect(x + 5, y + 12, 3, 4, '#e09a4c');
          p.rect(x + 11, y + 12, 3, 4, '#e09a4c');
          p.rect(x + 6, y + 19, 2, 1, INK);
          p.rect(x + 11, y + 19, 2, 1, INK);
          for (let k = 0; k < 3; k++) p.rect(x + 17 + k * 4, y + 17, 2, 5, '#b06a28');
        }
        if (i === 3) {
          /* a tortoise, who has been here since Tuesday and has only just noticed */
          p.oval(x + 20, y + 22, 11, 8, '#6b5a2e');
          p.oval(x + 20, y + 20, 8, 5, '#93803f');
          p.oval(x + 7, y + 24, 4, 3, '#a9b56a');
          p.set(x + 6, y + 23, INK);
          p.rect(x + 12, y + 28, 4, 3, '#a9b56a');
          p.rect(x + 25, y + 28, 4, 3, '#a9b56a');
        }
        if (i === 1) {
          p.rect(x + 9, y + 6, 18, 12, '#fffaf0');
          p.rect(x + 12, y + 9, 12, 1, '#c4453a');
          p.rect(x + 12, y + 12, 9, 1, '#8a7b63');
        }
        for (let k = 3; k < 36; k += 6) p.rect(x + k, y, 1, 33, STEEL[3], 0.8);
        p.rect(x, y + 16, 36, 1, STEEL[2]);
        p.rect(x + 31, y + 14, 4, 5, STEEL[4]);
      }
      p.rect(4, 80, 4, 3, INK);
      p.rect(78, 80, 4, 3, INK);
    });
  const fridge = () =>
    thing(38, 82, p => {
      p.rect(2, 2, 34, 76, '#f4f7f5');
      p.rect(2, 2, 34, 2, '#ffffff');
      p.rect(31, 2, 5, 76, '#cdd9d8');
      p.rect(2, 27, 34, 2, '#9fb0bb');
      p.rect(5, 12, 2, 10, STEEL[1]);
      p.rect(5, 34, 2, 16, STEEL[1]);
      p.rect(12, 34, 15, 17, '#ffe58a');
      LL.text(p, 'NOT', 13, 35, '#7a2422');
      LL.text(p, 'FOOD', 12, 43, '#7a2422');
      p.oval(19, 33, 1.6, 1.6, '#ee4630');
      p.rect(12, 8, 8, 7, '#ffcbd8');
      p.rect(22, 10, 6, 8, '#bfe6f7');
      p.rect(5, 78, 28, 2, '#47506a');
    });
  const heater = () =>
    thing(66, 30, p => {
      for (let i = 0; i < 10; i++) {
        p.rect(3 + i * 6, 3, 5, 21, '#f4f7f5');
        p.rect(3 + i * 6, 3, 2, 21, '#ffffff');
        p.rect(7 + i * 6, 3, 1, 21, '#b8c6c4');
      }
      p.rect(2, 7, 61, 1, '#cdd9d8');
      p.rect(2, 19, 61, 1, '#cdd9d8');
      p.rect(2, 24, 3, 5, STEEL[1]);
      p.rect(58, 24, 3, 5, STEEL[1]);
    });
  const proof = () =>
    frame(34, 28, p => {
      p.rect(8, 7, 18, 1, '#8a7b63');
      p.rect(6, 11, 22, 1, '#c9b892');
      p.rect(6, 14, 22, 1, '#c9b892');
      p.oval(24, 20, 2.6, 2.6, '#c4453a');
      p.rect(7, 19, 9, 1, '#4a90bd');
    });

  const X = 410;
  let who = [];
  A.vets = () =>
    A.make(
      'vets',
      1,
      room,
      (sc, put) => {
        /* two windows, painted again as the weather moves */
        const wins = [130, 366].map(x => {
          const c = document.createElement('canvas');
          c.width = 76;
          c.height = 34;
          put(c, x, 38, 1);
          return c;
        });
        let last = -1;
        const look = t => {
          if (last >= 0 && t - last < 0.1 && t >= last) return;
          last = t;
          wins.forEach((c, i) => {
            const x = c.getContext('2d');
            x.imageSmoothingEnabled = false;
            x.clearRect(0, 0, 76, 34);
            LL.Weather.view(x, 4, 4, 68, 26, t + i * 41);
            x.drawImage(spr('pane', pane), 0, 0);
          });
        };
        put(spr('heater', heater), 84, 76, 2);
        put(spr('proof', proof), 66, 36, 1);
        put(
          spr('plant', () => T.plant()),
          178,
          98,
          96,
          8
        );
        put(spr('door', door), 232, 76, 2);
        put(spr('hay', hayPoster), 290, 54, 1);
        put(spr('cards', cards), 454, 42, 1);
        put(spr('bottles', bottles), 532, 42, 1);
        put(spr('counter', counter), 532, 96, 92);
        put(spr('fridge', fridge), 614, 98, 94, 14);
        put(spr('beds', beds), 684, 100, 96, 34);
        put(spr('seat', seat), 136, 106, 102, 10);
        put(spr('seat', seat), 106, 106, 102, 10);
        put(spr('scales', scales), 310, 108, 104, 12);
        put(spr('table', table), X, 134, 130, 44);
        put(spr('bin', bin), 484, 126, 124, 8);
        sc.lamps.push([X, 60], [532, 60], [230, 60]);
        /* whoever has come, on the table, wishing they hadn't */
        sc.live = (x, cx, cy, t) => {
          look(t);
          who.forEach((r, i) => {
            const q = floor(t * 2 + i * 3) % 9,
              o = q === 4 ? { twitch: 1 } : {},
              c = W.spr(W.bunKey(r.coat, 0.7) + 'vt' + (q === 4 ? 1 : 0), () =>
                LL.rabbit(r.coat, i ? 'loaf' : 'side', 0.7, o)
              );
            x.drawImage(c, round(X - 8 - who.length * 14 + i * 34 - cx), round(101 - c.height + 4 - cy));
          });
        };
      },
      820
    );

  /* you, Rebecca, and whoever is on the table. lines: what gets said. Comes back with the answer, if there was one to give */
  A.vetRoom = async (l, talk) => {
    const P = W.player;
    who = l;
    W.go('vets', X - 82, 124);
    P.dir = 'r';
    P.act = '';
    const v = W.person('vetr', D.PEOPLE.vet, X, 96, 'vets');
    v.ghost = 1;
    v.dir = 'd';
    W.focus = { x: X, y: 0 };
    W.snap();
    const hud = UI.hidehud;
    UI.hidehud = 1;
    await M.fade(0);
    await UI.wait(300);
    /* whatever goes wrong in there, you still get to go home */
    await M.safe(talk);
    await M.fade(1);
    UI.hidehud = hud;
    W.gone('vetr');
    W.focus = null;
    who = [];
  };
  /* what she says this time, or nothing at all: most trips are just a trip */
  A.vetStop = (r, l) => {
    const g = W.g,
      t = S.vetTalk(g, r);
    if (!t) return null;
    const b = D.VETHI,
      v = D.PEOPLE.vet,
      x = t.x,
      say = s => S.say(s, x),
      lines = q => q.map(s => (Array.isArray(s) ? [s[0], say(s[1])] : say(s))),
      ill = t.k ? D.VETSAYS[t.k] : [],
      about = { why: WORDS.care.atTheVets };
    return () =>
      A.vetRoom(l, async () => {
        const run = M.run;
        let o = null;
        if (t.hi) {
          o = await LL.Panels.answer(b, v, lines([...S.opens(g, b, x), ...ill]), about, x, say);
          if (run !== M.run) return;
          if (o) await UI.talk(v, lines([...(S.them(g, o, x) || []), ...b.end(g, S, x)]), null, about);
        } else await UI.talk(v, lines(ill), null, about);
        if (run === M.run) S.vetMet(g, t, o);
      });
  };
})(LL);
