/* The Lucky Lop: pictures for the night everybody comes round. A lantern for each of them and no two the same, what they've brought to eat,
   the table it goes on, the lights that hang across the yard, and the card from the first family you found. lantern.js puts them where they go */
(LL => {
  const { Px, INK, WOOD, rnd, thing } = LL,
    { round, floor, sin, max, min, PI } = Math,
    T = (LL.lampArt = {});
  const GOLD = ['#6b4410', '#a8701a', '#d99a2b', '#f3c23c', '#ffe488'],
    WARM = ['#ffb347', '#ffd27a', '#ffe9a8', '#fff8dc'],
    BLUE = ['#1f4668', '#2f6a94', '#4a90bd', '#79b9dc', '#b4dcee'],
    RED = ['#7c1f22', '#b5302b', '#dc4632', '#f27353', '#ffa98c'],
    CREAM = ['#c9b78e', '#e9dcb8', '#fbf2dc', '#ffffff'],
    IRON = ['#1f1b26', '#3b3547', '#5c5568', '#8c8598', '#bcb7c6'];

  /* a flame, standing on x, y */
  const flame = (p, x, y) => {
    p.set(x, y - 6, '#ff8a3c');
    p.rect(x, y - 5, 1, 2, WARM[0]);
    p.rect(x - 1, y - 3, 3, 2, '#ff9d42');
    p.rect(x, y - 3, 1, 2, '#ffffff');
    p.set(x, y - 1, WARM[1]);
  };
  /* a wire handle, from side to side */
  const wire = (p, a, b, y, h, c = IRON[1]) => {
    for (let x = a; x <= b; x++) p.set(x, round(y - sin(((x - a) / (b - a)) * PI) * h), c);
  };
  /* a jam jar with something bright in it. x, y: its top left corner */
  const jar = (p, x, y, w, h, tint = WARM) => {
    p.rect(x, y, w, h, '#9cc3cb');
    p.rect(x + 1, y + 1, w - 2, h - 2, tint[1]);
    p.rect(x + 2, y + 3, w - 4, h - 5, tint[2]);
    p.rect(x + 1, y + 2, 1, h - 5, '#ffffff');
    p.rect(x + w - 2, y + 2, 1, h - 4, tint[0]);
    p.rect(x, y + h - 1, w, 1, '#7ba3ad');
  };

  /* ---------- the lanterns ----------
     The top of the handle is the top of the picture, because that's the bit they've got hold of */
  const L = {
    /* a jam jar with a bit of tea towel round the lid */
    brenda: () =>
      thing(16, 23, p => {
        wire(p, 3, 12, 8, 6, '#b89a68');
        jar(p, 3, 9, 10, 13);
        p.rect(7, 16, 2, 4, '#fff6df');
        flame(p, 7, 16);
        for (let i = 0; i < 12; i++) p.rect(2 + i, 7, 1, 3 + (i % 3 === 1 ? 1 : 0), i % 4 < 2 ? '#ffffff' : '#7fb0dc');
        p.rect(2, 7, 12, 1, '#dfe9f2');
        p.rect(2, 9, 12, 1, '#c4453a');
      }),
    /* the one off the allotment. It's been dropped more than once */
    keith: () =>
      thing(18, 26, p => {
        wire(p, 3, 14, 9, 8);
        p.rect(3, 9, 1, 12, IRON[3]);
        p.rect(14, 9, 1, 12, IRON[2]);
        p.rect(7, 5, 4, 2, RED[2]);
        p.rect(6, 7, 6, 2, RED[3]);
        p.soft([[9, 13, 4.2, 4.6]], [WARM[0], WARM[1], WARM[2], WARM[3], '#ffffff'], { depth: 3 });
        flame(p, 9, 17);
        p.rect(4, 18, 10, 2, RED[3]);
        p.rect(3, 20, 12, 3, RED[2]);
        p.rect(3, 20, 12, 1, RED[4]);
        p.rect(2, 23, 14, 2, RED[1]);
        p.rect(11, 20, 2, 1, '#ffffff');
      }),
    /* paper, and she's put a bow on it */
    maureen: () =>
      thing(18, 23, p => {
        p.rect(8, 1, 1, 5, '#8a5a34');
        p.soft([[8.6, 13, 7.4, 7]], ['#e0708a', '#f59aa8', '#ffc0b8', '#ffe2c6', '#fff6df'], { depth: 6 });
        for (const y of [8, 11, 14, 17]) for (let x = 2; x < 16; x++) if (p.on(x, y)) p.set(x, y, '#f08a9c', 0.55);
        p.rect(6, 5, 6, 2, '#8a5a34');
        p.rect(6, 19, 6, 2, '#8a5a34');
        p.rect(4, 6, 3, 3, RED[2]);
        p.rect(10, 6, 3, 3, RED[2]);
        p.rect(7, 7, 3, 2, RED[3]);
      }),
    /* brass, off a carriage. He has never said whose */
    pemberton: () =>
      thing(16, 27, p => {
        wire(p, 5, 10, 4, 3, GOLD[2]);
        p.rect(7, 3, 2, 2, GOLD[3]);
        for (let i = 0; i < 4; i++) p.rect(6 - i, 5 + i, 4 + i * 2, 1, GOLD[i > 1 ? 2 : 3]);
        p.rect(2, 9, 12, 2, GOLD[3]);
        p.rect(3, 11, 10, 11, WARM[2]);
        p.rect(4, 12, 3, 9, WARM[3]);
        p.rect(7, 11, 2, 11, GOLD[1]);
        p.rect(7, 11, 1, 11, GOLD[3]);
        p.rect(3, 11, 1, 11, GOLD[2]);
        p.rect(12, 11, 1, 11, GOLD[1]);
        flame(p, 5, 20);
        flame(p, 10, 20);
        p.rect(2, 22, 12, 2, GOLD[3]);
        p.rect(4, 24, 8, 1, GOLD[1]);
        p.rect(6, 25, 4, 1, GOLD[2]);
      }),
    /* it's a very small hutch. Look at the hinges */
    dave: () =>
      thing(20, 25, p => {
        wire(p, 6, 13, 5, 4, '#b89a68');
        for (let i = 0; i < 5; i++) p.rect(9 - i * 1.9, 5 + i, 2 + i * 3.8, 1, i > 3 ? '#2f5f3c' : '#4b9150');
        p.rect(1, 9, 18, 2, '#4b9150');
        p.rect(1, 10, 18, 1, '#2f5f3c');
        p.rect(2, 11, 16, 11, WOOD[3]);
        p.rect(2, 11, 16, 1, WOOD[4]);
        p.rect(4, 13, 12, 7, WARM[1]);
        p.rect(5, 14, 10, 5, WARM[2]);
        for (let x = 6; x < 16; x += 3) p.rect(x, 13, 1, 7, IRON[2]);
        p.rect(4, 16, 12, 1, IRON[2]);
        for (const y of [13, 18]) {
          p.rect(1, y, 4, 2, GOLD[3]);
          p.set(3, y, GOLD[0]);
        }
        p.rect(15, 16, 2, 2, GOLD[3]);
        p.rect(3, 22, 3, 2, WOOD[1]);
        p.rect(14, 22, 3, 2, WOOD[1]);
      }),
    /* a tin with a heart knocked into it with a nail */
    sam: () =>
      thing(16, 23, p => {
        wire(p, 3, 12, 8, 6);
        p.rect(3, 8, 10, 13, '#8f9fae');
        p.rect(3, 8, 3, 13, '#b9c7d2');
        p.rect(11, 8, 2, 13, '#6b7c8c');
        for (const y of [10, 13, 17]) p.rect(3, y, 10, 1, '#7c8d9c');
        for (const [x, y] of [
          [5, 11],
          [6, 10],
          [9, 10],
          [10, 11],
          [8, 11],
          [7, 11],
          [4, 13],
          [11, 13],
          [5, 15],
          [10, 15],
          [6, 16],
          [9, 16],
          [7, 18],
          [8, 18]
        ])
          p.set(x, y + 1, WARM[2]);
        p.oval(8, 8, 5, 1.6, WARM[1]);
        p.oval(8, 8, 3, 0.8, WARM[3]);
        p.rect(3, 20, 10, 1, '#5c6b7a');
      }),
    /* it's off the tractor, and it's still got the bracket on */
    farmer: () =>
      thing(22, 24, p => {
        wire(p, 6, 15, 6, 5);
        p.oval(11, 13, 10, 9.4, IRON[1]);
        p.oval(11, 13, 9, 8.4, IRON[4]);
        p.oval(11, 13, 8, 7.4, WARM[1]);
        p.oval(11, 12.6, 6.4, 6, WARM[2]);
        p.oval(10.4, 12, 3.6, 3.4, '#ffffff');
        for (const x of [6, 11, 16]) for (let y = 6; y < 21; y++) if (p.on(x, y)) p.set(x, y, '#f0c56a', 0.5);
        p.rect(9, 21, 4, 3, IRON[2]);
      }),
    /* for looking down rabbits. It's the brightest one here */
    vet: () =>
      thing(14, 24, p => {
        wire(p, 3, 10, 5, 4, IRON[2]);
        p.rect(4, 5, 6, 1, BLUE[1]);
        p.rect(2, 6, 10, 3, BLUE[2]);
        p.rect(2, 6, 10, 1, BLUE[4]);
        p.rect(3, 9, 8, 9, '#e9f6ff');
        p.rect(5, 9, 4, 9, '#ffffff');
        for (const y of [11, 14]) p.rect(3, y, 8, 1, '#c4dcec');
        p.rect(2, 18, 10, 4, BLUE[2]);
        p.rect(2, 18, 10, 1, BLUE[3]);
        p.rect(6, 19, 2, 2, '#ffffff');
        p.rect(3, 22, 8, 1, BLUE[0]);
      }),
    /* a star, on the end of a dog lead */
    femi: () =>
      thing(20, 25, p => {
        p.rect(9, 1, 2, 5, RED[2]);
        p.rect(9, 1, 1, 5, RED[4]);
        p.oval(10, 6, 1.6, 1.4, IRON[3]);
        for (let y = 0; y < 17; y++) {
          const w = [0, 0, 1, 1, 2, 8, 8, 7, 6, 5, 5, 5, 6, 6, 7, 4, 2][y] || 0,
            in2 = y > 13 ? [3, 5, 6][y - 14] || 0 : 0;
          for (let x = -w; x <= w; x++)
            if (Math.abs(x) >= in2 || !in2)
              p.set(10 + x, 7 + y, x < -1 ? WARM[2] : x < 2 ? WARM[3] : y > 9 ? WARM[0] : WARM[1]);
        }
        for (let i = 1; i < 8; i++) p.set(10, 7 + i, WARM[0]);
      }),
    /* a jar with every colour in it. She's got more of those at home */
    tess: () =>
      thing(16, 23, p => {
        wire(p, 3, 12, 8, 6);
        p.rect(3, 7, 10, 2, '#cfd8de');
        jar(p, 2, 9, 12, 13, ['#5a6e9c', '#7c92bd', '#93a9cf', '#ffffff']);
        [
          [4, 12, '#ff6a5c'],
          [8, 11, '#ffe45c'],
          [11, 13, '#7fe08a'],
          [6, 15, '#6fd0ff'],
          [10, 17, '#ff8fd0'],
          [4, 18, '#ffe45c'],
          [8, 19, '#7fe08a']
        ].forEach(([x, y, c]) => {
          p.rect(x, y, 2, 2, c);
          p.set(x, y, '#ffffff');
        });
      })
  };
  /* the ordinary sort. label: somebody's been round them all with a labelling machine */
  const plain = label =>
    thing(label ? 21 : 14, 23, p => {
      wire(p, 3, 10, 6, 5);
      p.rect(5, 5, 4, 1, IRON[2]);
      p.rect(3, 6, 8, 2, IRON[1]);
      p.rect(3, 6, 8, 1, IRON[3]);
      p.rect(3, 8, 8, 10, WARM[2]);
      p.rect(4, 8, 2, 10, WARM[3]);
      p.rect(3, 8, 1, 10, IRON[2]);
      p.rect(10, 8, 1, 10, IRON[2]);
      p.rect(6, 14, 2, 4, '#fff6df');
      flame(p, 6, 14);
      p.rect(2, 18, 10, 3, IRON[1]);
      p.rect(2, 18, 10, 1, IRON[3]);
      if (label) {
        p.line(10, 7, 13, 10, '#e9dcb8');
        p.rect(12, 10, 8, 6, '#ffffff');
        p.rect(13, 12, 6, 1, INK);
        p.rect(13, 14, 4, 1, INK);
      }
    });
  L.ash = () => plain(1);
  L.me = () => plain(0);
  /* the people from the stall have all got jam jars, with a bit of tissue paper in */
  [
    ['#e0708a', '#ff9fb0', '#ffd0c8', '#fff0e4'],
    ['#5aa86a', '#8fd08a', '#d4f0a8', '#f8ffe0'],
    ['#5a8fd0', '#8fc4f0', '#c8ecff', '#f4fcff'],
    ['#d98a2b', '#ffb84a', '#ffe08a', '#fff8dc']
  ].forEach((t, i) => {
    L['j' + i] = () =>
      thing(14, 21, p => {
        wire(p, 3, 10, 7, 5, '#b89a68');
        p.rect(3, 6, 8, 2, '#cfd8de');
        jar(p, 2, 8, 10, 12, t);
        flame(p, 6, 18);
      });
  });
  T.lantern = k => (L[k] || L.me)();
  /* the colour each of them throws on the grass. Anybody who isn't here has an ordinary warm one */
  T.TINT = {
    maureen: [255, 184, 150],
    vet: [206, 224, 255],
    tess: [214, 206, 255],
    j0: [255, 176, 170],
    j1: [206, 240, 150],
    j2: [170, 214, 255]
  };

  /* ---------- what they've brought ----------
     Every one's drawn standing on the bottom of its own picture, so it can go in somebody's hands or on the table */
  const pot = c =>
    thing(26, 14, p => {
      p.rect(1, 5, 3, 3, c[1]);
      p.rect(22, 5, 3, 3, c[1]);
      p.rect(3, 5, 20, 8, c[2]);
      p.rect(3, 11, 20, 2, c[1]);
      p.rect(4, 6, 2, 5, c[4]);
      p.rect(20, 5, 3, 7, c[1]);
      for (let i = 0; i < 3; i++) p.rect(4 + i * 2, 4 - i, 18 - i * 4, 1, c[i ? 3 : 2]);
      p.rect(3, 4, 20, 1, c[3]);
      p.rect(11, 0, 4, 2, GOLD[3]);
    });
  const plate = (p, w, y) => {
    p.oval(w / 2 - 0.5, y, w / 2 - 1, 2.2, '#cfd8de');
    p.oval(w / 2 - 0.5, y - 0.6, w / 2 - 1.6, 1.6, '#ffffff');
  };
  const FOOD = {
    pot1: () => pot(['#6b2a10', '#b5521c', '#e07a2c', '#f59a4a', '#ffc58a']),
    pot2: () => pot(BLUE),
    /* the ones that didn't sell */
    cakes: () =>
      thing(32, 17, p => {
        plate(p, 32, 14);
        [
          [3, '#8a5a34', '#ff9fb0'],
          [11, '#c98d50', '#fff6df'],
          [19, '#8a5a34', '#b4dcee']
        ].forEach(([x, a, b], i) => {
          p.rect(x + 1, 9, 7, 5, a);
          for (let k = 0; k < 4; k++) p.rect(x + 1 + k * 2, 10, 1, 4, WOOD[1], 0.4);
          p.soft([[x + 4, 7.4, 4, 3]], [LL.mix ? b : b, b, b, '#ffffff', '#ffffff'], { depth: 3 });
          p.rect(x + 3 + (i % 2), 3, 2, 2, i === 1 ? '#5aa04a' : RED[2]);
        });
      }),
    rolls: () =>
      thing(32, 17, p => {
        plate(p, 32, 14);
        const roll = (x, y) => {
          p.rect(x + 1, y - 1, 7, 7, '#7a4518');
          p.rect(x, y, 9, 5, '#7a4518');
          p.rect(x + 1, y, 7, 5, '#d9964a');
          p.rect(x + 1, y, 6, 2, '#f3c878');
          p.rect(x + 1, y + 4, 7, 1, '#b5702c');
          p.rect(x + 3, y + 1, 1, 2, '#a86426');
          p.rect(x + 5, y + 1, 1, 2, '#a86426');
          p.rect(x + 7, y + 1, 1, 3, '#f0a8a0');
        };
        roll(7, 3);
        roll(3, 8);
        roll(12, 8);
        roll(21, 8);
        /* and the crumbs of the one she's already had */
        for (const [x, y] of [
          [18, 6],
          [20, 5],
          [22, 6],
          [19, 4]
        ])
          p.set(x, y, '#e6b866');
      }),
    pie: () =>
      thing(26, 13, p => {
        p.rect(3, 6, 20, 5, '#8fa0ae');
        p.rect(4, 11, 18, 1, '#6b7c8c');
        p.rect(3, 6, 20, 1, '#cfdae2');
        p.soft([[12.6, 5, 10.6, 3.4]], ['#a86426', '#cf8a3a', '#e8ad58', '#f7cd80', '#ffe4ac'], { depth: 3 });
        p.rect(11, 3, 1, 3, '#8a4a1c');
        p.rect(14, 3, 1, 3, '#8a4a1c');
        for (let x = 3; x < 23; x += 3) p.set(x, 6, '#a86426');
      }),
    /* it's got a cloth over it with daisies on. He didn't do the cloth */
    dish: () =>
      thing(26, 14, p => {
        plate(p, 26, 11);
        p.soft([[12.6, 7, 10, 5]], ['#6fa8c8', '#8fc3dc', '#b4dcee', '#d0ecf8', '#ffffff'], { depth: 4 });
        for (const [x, y] of [
          [7, 7],
          [13, 4],
          [18, 8]
        ]) {
          for (const [a, b] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ])
            p.set(x + a, y + b, '#ffffff');
          p.set(x, y, '#f0b429');
        }
      }),
    /* in rows, and each row says what it is */
    rows: () =>
      thing(30, 14, p => {
        p.rect(2, 8, 26, 4, WOOD[3]);
        p.rect(2, 8, 26, 1, WOOD[4]);
        p.rect(2, 12, 26, 1, WOOD[1]);
        for (let i = 0; i < 6; i++) {
          p.rect(3 + i * 4, 5, 3, 3, i % 2 ? '#e8c98a' : '#f7dc6a');
          p.rect(3 + i * 4, 5, 3, 1, i % 2 ? '#c99a50' : '#c4453a');
        }
        for (const x of [5, 13, 21]) {
          p.rect(x, 9, 5, 2, '#ffffff');
          p.rect(x + 1, 10, 3, 1, INK);
        }
      }),
    tub: () =>
      thing(22, 13, p => {
        p.rect(2, 4, 18, 8, '#b4dcee');
        p.rect(3, 5, 16, 6, '#d9964a');
        for (let i = 0; i < 4; i++) p.rect(4 + i * 4, 6, 3, 4, i % 2 ? '#c27a34' : '#e8ad58');
        p.rect(3, 5, 1, 6, '#ffffff');
        p.rect(1, 2, 20, 3, RED[2]);
        p.rect(1, 2, 20, 1, RED[4]);
      }),
    flask: () =>
      thing(10, 19, p => {
        p.rect(2, 1, 6, 4, '#e9edf2');
        p.rect(2, 1, 2, 4, '#ffffff');
        p.rect(2, 5, 6, 1, IRON[2]);
        p.rect(1, 6, 8, 12, BLUE[2]);
        p.rect(2, 6, 1, 12, BLUE[4]);
        p.rect(7, 6, 2, 12, BLUE[1]);
        p.rect(1, 10, 8, 2, '#ffffff');
      })
  };
  /* they all came separately, and they all brought crisps */
  [RED, BLUE, ['#1f5a34', '#2f8a4a', '#4fb060', '#8fd88a', '#d0f4b8'], GOLD].forEach((c, i) => {
    FOOD['c' + i] = () =>
      thing(16, 18, p => {
        p.rect(2, 2, 12, 14, c[2]);
        for (let x = 2; x < 14; x += 2) {
          p.set(x, 1, c[3]);
          p.set(x + 1, 16, c[1]);
        }
        p.rect(2, 2, 12, 1, c[4]);
        p.rect(3, 4, 2, 10, c[3]);
        p.rect(12, 3, 2, 12, c[1]);
        p.oval(8, 9, 3.4, 3, '#fff6df');
        p.oval(8, 9, 2, 1.6, '#f3c23c');
      });
  });
  /* for the rabbits. Nobody else has thought of that */
  FOOD.herbs = () =>
    thing(16, 17, p => {
      for (const [x, y, c] of [
        [4, 5, 0],
        [8, 3, 1],
        [12, 5, 0],
        [6, 8, 1],
        [10, 8, 0]
      ])
        p.soft(
          [[x, y, 3, 2.6]],
          c
            ? ['#2f7a3a', '#4b9a45', '#76bb55', '#a5d86e', '#d0f09a']
            : ['#236a3c', '#38864a', '#5aa65a', '#88c878', '#bce8a0'],
          { depth: 2, fur: 0.8, seed: x }
        );
      for (const x of [6, 8, 10]) p.line(x, 9, 8 + (x - 8) * 0.4, 15, '#7fb05a');
      p.rect(5, 11, 6, 2, '#c49a5e');
      p.rect(5, 11, 6, 1, '#e8c98a');
    });
  /* somebody hands him this, so that he's got his hands full */
  FOOD.plate = () =>
    thing(20, 12, p => {
      plate(p, 20, 9);
      p.rect(4, 4, 6, 4, '#d9964a');
      p.rect(4, 4, 6, 1, '#f3c878');
      p.rect(9, 5, 1, 3, '#f0a8a0');
      p.rect(11, 5, 5, 3, '#8a5a34');
      p.rect(11, 3, 5, 2, '#ff9fb0');
      p.rect(13, 2, 1, 1, RED[2]);
    });
  T.food = k => FOOD[k]();
  /* Keith's, standing up in the barrow, with what he's got too many of */
  T.barrow = () => {
    const b = LL.toolPic('barrow'),
      p = new Px(b.w, b.h),
      l = L.keith();
    p.blit(b, 0, 0);
    p.blit(l, 14, 3);
    for (const [x, y, c] of [
      [9, 26, '#3f8f3f'],
      [12, 24, '#5fae4a'],
      [28, 25, '#3f8f3f']
    ]) {
      p.rect(x - 1, y, 8, 3, INK);
      p.rect(x, y, 6, 2, c);
      p.rect(x, y, 6, 1, '#9ed06a');
      p.set(x + 6, y, '#f0c04a');
    }
    /* the front of it's in front of all that */
    for (let y = 28; y < b.h; y++)
      for (let x = 0; x < b.w; x++) {
        const i = (y * b.w + x) * 4;
        if (b.d[i + 3]) for (let c = 0; c < 4; c++) p.d[i + c] = b.d[i + c];
      }
    return p;
  };

  /* ---------- the table, with a sheet on it ---------- */
  T.table = (w = 104, h = 32) => {
    const p = new Px(w, h);
    for (const x of [8, w - 12]) {
      p.line(x, h - 12, x - 4, h - 2, WOOD[1], 1);
      p.line(x + 1, h - 12, x - 3, h - 2, WOOD[2], 1);
      p.line(x + 3, h - 12, x + 7, h - 2, WOOD[1], 1);
      p.line(x + 2, h - 12, x + 6, h - 2, WOOD[2], 1);
    }
    p.rect(1, 1, w - 2, 12, CREAM[2]);
    p.rect(1, 1, w - 2, 1, CREAM[3]);
    for (let x = 1; x < w - 1; x++) {
      const f = sin(x * 0.42 + sin(x * 0.11) * 2),
        e = h - 9 + round(sin(x * 0.42) * 1.2);
      for (let y = 13; y < e; y++) p.set(x, y, f > 0.55 ? CREAM[3] : f < -0.5 ? CREAM[0] : CREAM[1]);
      p.set(x, e - 2, '#7fb0dc');
      p.set(x, 13, CREAM[0]);
    }
    /* it's been ironed, so it's one of Brenda's */
    for (const x of [round(w / 3), round((w * 2) / 3)]) p.rect(x, 1, 1, 12, CREAM[1]);
    return p.outline(INK);
  };

  /* ---------- a folding chair. shut: under somebody's arm ---------- */
  T.chair = shut =>
    shut
      ? thing(12, 28, p => {
          p.rect(3, 1, 2, 26, WOOD[3]);
          p.rect(3, 1, 1, 26, WOOD[4]);
          p.rect(7, 1, 2, 26, WOOD[2]);
          for (let y = 3; y < 13; y++) p.rect(4, y, 5, 1, y % 4 < 2 ? '#2f7a4a' : '#fff6df');
          p.rect(3, 22, 6, 1, WOOD[1]);
        })
      : thing(26, 28, p => {
          p.line(5, 15, 20, 26, WOOD[1]);
          p.line(5, 14, 20, 25, WOOD[3]);
          p.line(20, 15, 5, 26, WOOD[1]);
          p.line(20, 14, 5, 25, WOOD[3]);
          p.rect(3, 1, 2, 14, WOOD[3]);
          p.rect(3, 1, 1, 14, WOOD[4]);
          p.rect(20, 1, 2, 14, WOOD[2]);
          for (let y = 2; y < 9; y++) p.rect(5, y, 15, 1, y % 4 < 2 ? '#2f7a4a' : '#fff6df');
          for (let y = 13; y < 17; y++) p.rect(3, y, 19, 1, y % 4 < 2 ? '#fff6df' : '#2f7a4a');
          p.rect(3, 17, 19, 1, '#1f5a34');
        });

  /* ---------- the lights ----------
     A string of them from one place to another, hanging down in the middle. Gives back the picture of the wire, and where each bulb goes */
  T.string = (x0, y0, x1, y1, sag = 12, every = 13) => {
    const w = max(2, round(x1 - x0)),
      top = min(y0, y1) - 2,
      yAt = x => {
        const t = x / w;
        return y0 + (y1 - y0) * t + sin(t * PI) * sag;
      },
      h = round(max(y0, y1) + sag - top + 10),
      p = new Px(w + 2, h),
      n = max(2, round(w / every)),
      l = [];
    for (let x = 0; x <= w; x++) p.set(x, round(yAt(x) - top), '#2a2433');
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * w,
        X = round(x),
        Y = round(yAt(x) - top) + 1;
      p.rect(X - 1, Y, 3, 2, '#2f4a3a');
      p.rect(X - 1, Y + 2, 3, 3, '#8a93a0');
      p.set(X - 1, Y + 2, '#c4ccd6');
      p.set(X, Y + 5, '#6b7480');
      l.push([x0 + X, top + Y + 3]);
    }
    return { p, x: x0, y: top, w: w + 2, h, bulbs: l };
  };
  /* one bulb, lit */
  T.bulb = c =>
    (() => {
      const p = new Px(7, 8);
      p.oval(3, 3.6, 3, 3.4, c, 0.35);
      p.rect(2, 1, 3, 4, c);
      p.rect(2, 1, 2, 3, '#ffffff');
      p.set(3, 5, c);
      return p;
    })();
  T.BULBS = ['#ffd98a', '#ffe9b0', '#ffc46a'];

  /* ---------- the card from the first family ----------
     A kitchen, with somebody flat out in the exact middle of it */
  T.card = (coat, look = 0) => {
    const W = 116,
      H = 92,
      p = new Px(W, H),
      x0 = 6,
      y0 = 6,
      w = W - 12,
      h = H - 22,
      wall = y0 + 34;
    p.rect(0, 0, W, H, '#fffaf0');
    p.rect(0, 0, W, 1, '#ffffff');
    p.rect(0, H - 1, W, 1, '#d9cba8');
    p.rect(W - 1, 0, 1, H, '#e4d8b8');
    /* the wall, and a window with their own dark evening in it */
    p.rect(x0, y0, w, wall - y0, '#f7d98a');
    for (let i = 0; i < w; i += 8) p.rect(x0 + i, y0, 4, wall - y0, '#fbe4a4');
    p.rect(x0 + 8, y0 + 4, 26, 17, '#ffffff');
    p.rect(x0 + 10, y0 + 6, 22, 13, '#2f4a78');
    p.rect(x0 + 20, y0 + 6, 2, 13, '#ffffff');
    p.oval(x0 + 27, y0 + 10, 2, 2, '#fff2c0');
    /* the units, with a kettle on */
    p.rect(x0, wall - 11, 58, 17, '#6fa89a');
    p.rect(x0, wall - 13, 58, 3, '#e9dcb8');
    p.rect(x0, wall - 13, 58, 1, '#fffaf0');
    for (const a of [0, 19, 38]) {
      p.rect(x0 + a + 1, wall - 9, 17, 14, '#86bdae');
      p.rect(x0 + a + 1, wall - 9, 17, 1, '#a8d8c8');
      p.rect(x0 + a + 14, wall - 4, 2, 3, '#e9dcb8');
    }
    p.rect(x0 + 40, wall - 21, 8, 8, '#c8d0d8');
    p.rect(x0 + 41, wall - 21, 2, 8, '#f4f8fb');
    p.rect(x0 + 48, wall - 19, 3, 1, '#8c98a6');
    p.rect(x0 + 43, wall - 23, 3, 2, IRON[1]);
    /* the fridge. It's got a drawing on it, and it's no use to anybody */
    const F = x0 + 66;
    p.rect(F, y0 + 2, 28, 42, INK);
    p.rect(F + 1, y0 + 3, 26, 40, '#e4ecf2');
    p.rect(F + 1, y0 + 3, 3, 40, '#ffffff');
    p.rect(F + 24, y0 + 3, 3, 40, '#c0ccd8');
    p.rect(F + 1, y0 + 17, 26, 1, '#9caab8');
    p.rect(F + 3, y0 + 9, 2, 6, '#8c98a6');
    p.rect(F + 3, y0 + 21, 2, 9, '#8c98a6');
    p.rect(F + 10, y0 + 20, 13, 14, '#ffffff');
    p.rect(F + 10, y0 + 33, 13, 1, '#c0ccd8');
    p.oval(F + 16, y0 + 29, 3, 2.6, '#b98a5a');
    p.rect(F + 14, y0 + 22, 1, 5, '#b98a5a');
    p.rect(F + 17, y0 + 22, 1, 5, '#b98a5a');
    p.set(F + 15, y0 + 28, INK);
    p.set(F + 17, y0 + 28, INK);
    p.rect(F + 15, y0 + 19, 3, 2, RED[2]);
    p.rect(F + 8, y0 + 6, 3, 3, '#4fb060');
    p.rect(F + 14, y0 + 8, 3, 3, BLUE[2]);
    /* a checked floor */
    for (let y = wall + 6; y < y0 + h; y++) {
      const d = (y - wall - 6) / (y0 + h - wall - 6),
        s = 8 + d * 7;
      for (let x = 0; x < w; x++) {
        const a = floor((x - w / 2) / s + 40),
          b = floor(Math.sqrt(d) * 4.2);
        p.set(x0 + x, y, (a + b) % 2 ? '#f4ead2' : '#cfa07c');
      }
    }
    p.rect(x0, wall + 5, w, 1, '#8a6a4a');
    /* two pairs of slippers, and nobody's going to be the one to move her */
    const legs = (x, y, c, s) => {
      for (const a of [0, 8]) {
        p.rect(x + a, y - 26, 6, 24, c[1]);
        p.rect(x + a, y - 26, 2, 24, c[2]);
        p.rect(x + a + 5, y - 26, 1, 24, c[0]);
        p.oval(x + a + 3, y - 1, 4.4, 2.6, s[0]);
        p.oval(x + a + 2.6, y - 1.8, 3.4, 1.6, s[1]);
      }
    };
    const l = new Px(W, H),
      hold = p.d;
    p.d = l.d;
    legs(x0 + 5, y0 + h - 3, ['#1f2f50', '#2f4574', '#4a669c'], [RED[1], RED[3]]);
    legs(x0 + w - 21, y0 + h - 7, ['#5a3a50', '#7e5470', '#a47a94'], ['#3f8a7a', '#7fc4b0']);
    p.d = hold;
    l.outline(INK);
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        const i = (y * W + x) * 4;
        if (l.d[i + 3]) for (let c = 0; c < 4; c++) p.d[i + c] = l.d[i + c];
      }
    /* and the reason */
    const r = LL.rabbit(coat, 'flop', 0.95),
      R = new Px(r.w + 2, r.h + 2);
    R.blit(r, 1, 1);
    const X = round(x0 + w / 2 - R.w / 2) - 1,
      Y = y0 + h - R.h - 4;
    p.oval(X + R.w / 2, Y + R.h - 2, R.w * 0.42, 3, '#7a5a40', 0.45);
    p.blit(R, X, Y);
    /* a heart in the corner, in felt tip */
    const hx = W - 19,
      hy = H - 13;
    for (const [a, b, c] of [
      [1, 0, 3],
      [6, 0, 3],
      [0, 1, 10],
      [0, 2, 10],
      [0, 3, 10],
      [1, 4, 8],
      [2, 5, 6],
      [3, 6, 4],
      [4, 7, 2]
    ])
      p.rect(hx + a, hy + b, c, 1, RED[2]);
    p.rect(hx + 2, hy + 1, 2, 1, '#ffb0a0');
    for (let i = 0; i < 34; i++) p.set(9 + i, H - 9 + round(sin(i * 0.9) * 1.4 + rnd(i, look, 5) * 0.6), '#4a6a9c');
    for (let i = 0; i < 21; i++) p.set(48 + i, H - 9 + round(sin(i * 1.1 + 2) * 1.4), '#4a6a9c');
    return p.outline(INK);
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
