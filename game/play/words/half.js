/* Half a map. What's under the old floor in the shed, Keith and his book, Willie and his vegetables, and what's buried under them.
   Change anything between the quote marks. A line that starts with 0 is the storyteller, and the rest are whoever's talking.
   The notes and the map are in a seven-year-old's spelling, so the mistakes are meant. {n} is how many vegetables you've dug up */
(D => {
  D.PEOPLE.willie = {
    n: 'Willie',
    me: {
      sex: 'm',
      skin: 'b',
      hair: 'ginger',
      style: 'curly',
      beard: 1,
      hay: 1,
      on: { top: 'check:red', legs: 'dungs:blue', feet: 'boots:brown', head: '', neck: '' }
    }
  };
  D.HALF = {
    /* what's written on the map. The ones in two parts are torn down the middle */
    map: {
      title: ['MY TREASU', 'RE MAP'],
      look: ['LOOK FOR THE FLAT', 'STONES WITH A K ON'],
      by: ['BY K', 'AY AGE 7'],
      gate: 'OUR BACK GATE',
      path: ['MILES', 'AND MILES'],
      tractor: 'TRACTER',
      veg: 'HIS VEG',
      grumpy: ['GRUMPY MAN', 'LIVES HERE'],
      locked: 'LOCKED',
      goose: 'BITES'
    },

    /* on the jar of marbles, in her best writing */
    jar: ['SECOND', 'BEST', 'MARBLES'],

    /* under the desk, when you're about to have a new floor */
    under: [
      "You shift the desk, ready for the new floor. There's an old hatch under it.",
      "There's an old biscuit tin in it.",
      'Half a drawing, and a twist of newspaper.'
    ],
    /* the second of those, if the new floor was down before you found it */
    onTheShelf: "It's an old biscuit tin. The builders found it under the old floor.",
    drawing: "It's half a map, in crayon. Somebody's torn it down the middle. All that's left of the name is \"BY K\".",
    seeds: 'Sunflower seeds, and they\'re very old. Somebody\'s written on the paper, in neat pencil: "For the hole."',
    ask: 'Somebody out there might have the other half. How do you want to find them?',
    asks: [
      ['Ask on Thump', 'Has anybody got the rest of this?'],
      ['Pin a note on the gate', 'Whoever it was might live near here']
    ],
    asked: [
      "You've asked. It might take somebody a few days to have a look.",
      "It's on the gate. It might be a few days before the right person walks past."
    ],
    /* before you've got a page on Thump, there's only the gate */
    askGate: 'Somebody near here might have the other half. You write a note, and pin it on the gate.',
    known: 'You can think of one person who never throws anything away. You leave Keith a message.',

    /* ---------- Keith brings his half ---------- */
    /* how he heard: on Thump, from the gate, or from you, if you've already met */
    from: [
      [
        "I'm Keith. My wife showed me your post about half a map.",
        "I think I've been using the other half as a bookmark."
      ],
      [
        "There's a note on your gate about half a map. I'm Keith.",
        "I think I've been using the other half as a bookmark."
      ],
      ["I got your message. I've listened to it four times.", "I think I've been using the other half as a bookmark."]
    ],
    /* the first two again, if he's been round about something else since you asked */
    fromMet: [
      ['My wife showed me your post about half a map.', "I think I've been using the other half as a bookmark."],
      [
        "I've just read your note on the gate, about half a map.",
        "I think I've been using the other half as a bookmark."
      ]
    ],
    was: [
      'It was in between the pages of a book. I got it off BunBay.',
      [0, 'He gets a folded bit of paper out of his coat. He keeps his hand over the other pocket.']
    ],
    wasTo: ['What was the book?', "Let's see if it fits."],
    lie: [
      [0, 'He goes a bit pink.'],
      "Tractors. It was all about tractors. It's a big, serious book, with, er. Tractors in it."
    ],
    lieTo: [
      ['I like a good tractor book.', ['So do I! I mean, yes. I do. That must be why I bought it.']],
      [
        "It wasn't about tractors, was it?",
        [
          [0, 'He looks over one shoulder, and then the other.'],
          'It\'s the "Goodbye Kitty and Friends" colouring book.',
          "It's very relaxing. I did the whole picnic in one go, and I never went over the lines."
        ]
      ]
    ],
    put: 'Put the two halves together.',
    whole: "Would you look at that. It's a treasure map!",
    then: [
      "That's your back wall, is that. And there's a gate in it! I thought it was all brambles.",
      "Three stones, and they're in somebody's vegetables. I shouldn't think they'd mind.",
      "It says it's miles and miles. She'd have been about seven, though. She'd have had short legs."
    ],
    thenTo: [
      ['Are you coming with me?', ['With this knee? You do the digging. I can do the gate for you, though.']],
      [
        'Whose vegetables are they?',
        ["I've never asked. I've heard some shouting, now and then.", 'I can do the gate for you, though.']
      ]
    ],
    bolt: ['There! It only wanted asking.'],
    bye: "Right. I've left a kettle on somewhere.",

    /* ---------- through the gate ---------- */
    shut: "There's an old gate behind all these brambles. It's bolted, and the bolt's gone rusty.",
    look: {
      lock: 'It\'s padlocked. The sign says "KEEP OUT. THIS MEANS YOU."',
      asleep: "There's somebody in there, and they're snoring. It's got a whistle in it.",
      sulk: "He's in there, washing up very loudly. You don't knock.",
      hut: "There's a radio on. It's the weather, and somebody's arguing with it.",
      tractor: "It's a very old tractor, and it's been polished. There's a flask on the seat, and it's still warm.",
      crow: "The scarecrow's got a better coat than you have.",
      moles: '"MOLES. I KNOW ITS YOU."',
      goose: "You look at the goose, and the goose looks at you. It isn't going to be the one who stops.",
      patch: "They've come up lovely. You keep your hands in your pockets.",
      mend: "Somebody's put them all back in, in very straight rows."
    },
    /* on the way there: his signs, in the order you come to them, and what else there is to look at */
    signs: [
      "It says PRIVATE. The paint's run, so it looks a bit upset about it.",
      "It says BRIDGE SHUT. It's a bridge. It hasn't got a door.",
      'It says STILL HERE? You look behind you, in case it means somebody else.',
      "It says MIND THE, and then there's a very good drawing of a goose.",
      "It says LAST CHANCE. The arrow's pointing back the way you came."
    ],
    wild: "It's a wild one. It's got a whole wood to itself, and it doesn't want its ears doing.",
    log: "It's a good log for sitting on. Somebody's worn a dip in it.",
    bridge: 'You drop a stick in one side, and wait for it on the other. You win.',
    bed: "It's half of somebody's bed. It makes a very good gate.",
    late: "It's getting too dark to see what you're digging up.",
    wet: "It's all mud when it's wet. You'd never find a stone in that.",

    /* ---------- digging ---------- */
    start: 'There are three flat stones under this lot. Pick a square, and dig.',
    /* how many pebbles are in the hole: none, one, two or three */
    near: [
      'Only worms. You must be miles off.',
      "One pebble. There's a stone somewhere, but not near here.",
      'Two pebbles. You must be getting warmer.',
      "Three pebbles! It's right next to this one."
    ],
    /* n: what it is. t: what you see. note: what the note says. keep: what it says in the tin */
    finds: {
      1: {
        n: 'Second best marbles',
        t: 'A stone with a K on it! There\'s a jam jar underneath. It says "SECOND BEST MARBLES".',
        note: 'WELL DONE. TWO MORE TO GO. DONT WAKE UP THE GRUMPY MAN.',
        keep: "Nobody's ever found out where the best ones went."
      },
      2: {
        n: 'Beware of the rabbit',
        t: "Another stone, and there's an old metal sign under this one.",
        note: 'THIS IS OFF OUR GATE. MY RABBIT IS CALLED GERALD. HE ONLY BIT THE COALMAN.',
        keep: "It's got a chip out of one corner. It ought to be up somewhere."
      },
      a: {
        n: 'A matchbox',
        t: "There's a matchbox, and a very small note.",
        note: 'HA HA. NOT HERE TREVOR.',
        keep: "Trevor never found it. You've got to feel for Trevor."
      },
      b: {
        n: "Mum's good spoon",
        t: "A spoon, wrapped up in a hanky. It's a very good spoon.",
        note: 'THIS IS MUMS GOOD SPOON. SHE THINKS THE WINDOW CLEANER GOT IT. SORRY WINDOW CLEANER.',
        keep: 'The window cleaner never got an apology.'
      },
      cash: {
        n: 'A tea tin',
        t: "The last stone! There's a tea tin under it, and there's £100 in the tin.",
        note: 'GRANDADS MONEY. HE SAID HIDE IT QUICK BEFORE HE BUYS ANOTHER BOAT.',
        keep: "It's empty now. You had half, and Willie had half."
      },
      watch: {
        n: 'A gold watch',
        t: "The last stone! There's a tea tin under it, and there's a gold watch in the tin.",
        note: 'GRANDADS GOLD WATCH. HE SAID IF NOBODY CAN FIND IT HE CANT BE LATE.',
        keep: "It's empty now. The watch is in your wardrobe."
      }
    },

    /* ---------- Willie ---------- */
    out: [
      'OI! YOU! GET OFF MY VEGETABLES!',
      "{n} of them! I grew them from SEED! I've been shouting at MOLES!",
      [0, "There's a bit of hay between his teeth, and it's shaking."]
    ],
    outTo: [
      ["I'm so sorry. I've got a map, look.", "That's not a map! That's CRAYON!"],
      ['Have you tried a different scarecrow?', "There's nothing wrong with Clive! Clive's doing his BEST!"],
      ["They're only vegetables.", 'ONLY? You say that to their FACES!']
    ],
    want: [
      [0, 'He looks at the map. He looks at the last square. He looks at the map again.'],
      "Hang on. There's something under there, isn't there? In MY field.",
      'Whatever it is, I want half.'
    ],
    wantTo: [
      ['Go halves', 'Half of it each'],
      ['Refuse', "Don't give him anything"]
    ],
    yes: ['Oh.', "Well. That's very fair, is that. I'd got a lot more shouting ready."],
    no: [
      "NOTHING? They're MY vegetables! It's MY mud!",
      "I'll remember this! I remember EVERYTHING! There's a goose I've not spoken to since the spring!"
    ],
    /* the last square. half: he's stood there. all: he's gone in */
    one: { half: "One square left. Willie's holding his breath.", all: 'One square left. The curtains are twitching.' },
    /* once it's in your hands. half: he's stood next to you. all: he isn't */
    fifty: [
      'Fifty pounds! Do you know how many cabbages that is?',
      [0, 'He starts counting on his fingers. Then he sits down on a bucket.'],
      "You're all right, you. Shut the gate after you. GENTLY."
    ],
    remember: 'Willie will remember this.',
    /* what he says after that, when you go and see him */
    after: {
      half: [
        "Oh, it's you. I've counted them. They're all still there.",
        "I've bought a gnome with my half. He's got a fishing rod, but he's really on guard.",
        "Some kid dug up my dad's turnips once. He never got over it. He went quiet if you showed him a spade.",
        "You can look at them. You can't touch them. You can say hello, if you like.",
        "I don't shout at everybody, you know. I save it for people, mostly."
      ],
      all: [
        "You've got a nerve, coming back here.",
        "What time is it? Oh, that's right. YOU'D know.",
        "Some kid dug up my dad's turnips once. He never got over it. And now it's happened to ME.",
        "I'm not talking to you. This isn't talking. This is TELLING.",
        "I've told everybody about you. I've even told the goose."
      ]
    },
    afterTo: ["They're coming on nicely.", "I'll be off, then."],
    /* what he writes on Thump, if you wouldn't share */
    thump: 'crop destroyer! :(',

    /* ---------- Keith wants to know what it was ---------- */
    secret: "About that book. You've not told anybody, have you? Let's keep it a secret.",
    secretTo: [
      ['What book?', "That's it! That's perfect. What book."],
      ['Only the rabbits.', "They're all right. They'd never say."]
    ],
    hello: ["Well? What was it? I've not been able to think about anything else. I watered the cat."],
    helloTo: {
      half: [
        ['£100, and Willie had half.', ["Is he the one who shouts? You're nicer than I am."]],
        ['Some marbles, a sign and £100.', ['MARBLES! Sorry. Marbles?']]
      ],
      all: [
        [
          "A gold watch, and now Willie's furious.",
          ['I know. I could hear him from the allotment. I hid behind my beans.']
        ],
        ['Some marbles, a sign and a gold watch.', ['MARBLES! Sorry. Marbles?']]
      ]
    },
    pay: ["Well, it was a very good bookmark. I'm glad it was good for something else as well."],
    payTo: [
      ['Half that map was yours. Let me give you something for it.', 'Offer him some money'],
      ["I'd never have found it without you. What do I owe you?", 'Offer him some money']
    ],
    no2: [
      [0, 'He puts both hands behind his back.'],
      "You don't owe me anything. Them rabbits need it more than I do.",
      'You get them something nice and leafy. Tell them it was me.'
    ],
    where: ["What's that you've got? \"Beware of the rabbit\"! You can't leave that in a tin! Where do you want it?"],
    wheres: [
      ['On the shed', "So it's the first thing people see"],
      ['On the gate', "So people know what they're in for"]
    ],
    up: [
      'He holds it straight, and you do the screws. It looks as if it was made for it.',
      'He holds it straight, and you do the screws. A man walking past reads it, and walks a bit faster.'
    ],
    seedy: ['And there\'s them seeds, out of your tin. "For the hole", it says. Well, I\'ve brought my good spade.'],
    late2: [
      "Them seeds out of your tin'll have to wait, mind. It's the wrong time of year, and they'd only sulk.",
      "I'll come and find you in the spring."
    ],
    /* planting. spring: when he's come back for it */
    spring: ["It's spring! I've not forgotten. Have you still got them seeds?"],
    springTo: [["They're in the tin.", "Good. Fetch them out. They've waited long enough."]],
    plant: [
      "These are older than most of my tools, so they might not come up. I've got a few of my own here as well.",
      [0, 'He tips them all into one hand, and gives them a good stir.'],
      "There. Now we'll never know which is which.",
      [0, 'You dig a hole by the muck heap, put them in an inch down, and water them.']
    ],
    done: "That's a good day's work, that is. And I hardly did any of it.",

    /* the sign, once it's up, and the flowers by the time of year */
    signLook: [
      '"Beware of the rabbit." It\'s got a chip out of one corner.',
      "Somebody's given the sign a polish. There are compost fingerprints on it.",
      "The postman's read it twice. He shuts the gate after him now."
    ],
    flowers: {
      0: "There's nothing to see yet. Keith's been past twice, to make sure.",
      1: "Something's come up! It could be one of the old ones, or it could be one of Keith's.",
      2: "They're up to your knees. Keith measures them, and doesn't tell anybody.",
      3: "They're taller than you are. They haven't opened yet. They're thinking about it.",
      4: "Seven sunflowers. One of them's a lot taller than the rest, and nobody will ever know whose it was.",
      5: "They've all got their heads down now. The birds are helping themselves.",
      6: "It's only stalks now. There are seeds down there somewhere, waiting."
    },
    sunsOut: 'The sunflowers are out, by the muck heap.',

    /* the tin, back in the shed */
    tin: 'It lives on the shelf with your trophies now.',
    tinSeeds: 'A twist of old sunflower seeds. "For the hole."',
    tinPaper: 'An empty twist of newspaper. "For the hole."'
  };
  /* what he remembers about it, some other day. book: only if he owned up about it */
  D.MIND.keith.sign = 'I go past that sign on purpose now. I say morning to it.';
  D.MIND.keith.book = D.HALF.secret;
  /* and a letter, a good while after */
  D.POST.push({
    k: 'letter',
    from: 'Kay, who drew the map',
    half: 1,
    t: "A man called Keith wrote to me about a colouring book. He asked me not to say which one. I drew that map when I was seven. Whatever you found, it's yours. Is the farmer still cross?"
  });
})(globalThis.LD);
