/* Keeping friends friends, and Lorna, who bonds rabbits for a living. The rules are in js/ties.js.
   {a} is whoever started it, and {b} is the other one. {pa} is a's her or his, {ha} is a's her or him, and {pb} and {hb} are the same for b.
   Each list of warnings goes all the way round before any of it comes up again, so there are six of each. The first in each list is from the plan.
   Lorna's made up. Nobody jokes once somebody's been hurt. Change anything between the quote marks */
(D => {
  D.PEOPLE.lorna = {
    n: 'Lorna',
    me: {
      sex: 'f',
      skin: 'b',
      hair: 'ginger',
      style: 'bun',
      on: { top: 'jumper:mustard', legs: 'skirt:teal', feet: 'slippers:grey', head: '', neck: '' }
    }
  };

  /* ---------- the warnings, 1 to 4, and 5 is when they can't live together any more ---------- */
  D.WOB = {
    1: [
      "{a}'s been chasing {b}.",
      '{a} keeps seeing {b} off the good corner.',
      "{a} won't let {b} in the hut.",
      "{b}'s been three times round the pen this morning, with {a} behind {hb}.",
      '{a} and {b} usually share a bed. Last night they had one each.',
      "There was some running about at teatime. {a} started it, and {b} didn't enjoy it."
    ],
    2: [
      "{a}'s stopped sharing with {b}.",
      '{a} eats first now. {b} waits.',
      '{b} came over for breakfast, and {a} stood in the way.',
      "{b} only eats when {a}'s asleep.",
      "Nobody's washed anybody's ears for two days. {a}'s not speaking to {b}.",
      "{a}'s lying across the hay, and {b}'s looking at it from the other end."
    ],
    3: [
      '{a} and {b} had a disagreement last night. Keep a close eye on them.',
      "There's fur on the floor this morning, and {a} and {b} are sitting apart.",
      "You could hear {a} and {b} from the gate. It's stopped, but keep a close eye on them.",
      "{b} won't go past {a} to get to the water.",
      "{a} went for {b} at breakfast. Nobody's hurt. Keep a close eye on them.",
      "{b} jumps every time {a} moves. They've stopped being comfortable with each other."
    ],
    4: [
      "{a} and {b}'s bond is starting to fail. You should take action.",
      "{a} and {b} are in opposite corners with their backs turned. They won't get over this by themselves.",
      "{a} and {b} can't go on like this. If nobody helps, they'll have to live apart.",
      "{b} won't come out while {a}'s about. Their bond's nearly gone. Do something today.",
      "This is the last warning about {a} and {b}. They need your help, or somebody else's.",
      "{a} and {b} haven't sat together for days. If you want to keep them together, it has to be now."
    ],
    5: [
      "{a} and {b} can't live together any more.",
      '{a} and {b} have had to be parted.',
      "{a} and {b} aren't friends any more. They've got a pen each.",
      "{a} and {b} couldn't stay in one pen another night, so they've got one each.",
      "You've put {a} and {b} in separate pens. They'd both had enough.",
      "It's over between {a} and {b}. They've got a pen each now."
    ]
  };

  /* ---------- clues ----------
     What you'd notice, if you looked. Each one's true, and none of them quite tells you */
  D.CLUE = {
    ill: [
      '{a} flinched when {b} sat down next to {ha}.',
      '{a} only minds when {b} touches {ha}.',
      '{a} used to like having {pa} ears washed. Now {a} gets up and moves.',
      "It's {a} who's changed. {b}'s the same as ever."
    ],
    apart: [
      '{a} keeps sniffing {b}, like somebody checking a ticket.',
      "{b} smells of somewhere else, and {a}'s not sure who that is.",
      'They were all right until {b} went away.'
    ],
    pen: ["They can't both turn round in there.", "Wherever {b} sits, it's where {a} was going to."],
    bowl: [
      "There's one bowl in there, and there are two of them.",
      "It's always at teatime, and it's always at the same end.",
      '{b} stands behind {a} at the bowl, like somebody at a post office.'
    ],
    hide: [
      "{b}'s got nowhere to go when {a}'s in a mood.",
      "{a} sits in the doorway of the hut, and that's the only way out.",
      "{b} runs to the corner, and then there isn't any more corner."
    ],
    moved: [
      "{a}'s still finding out where everything is.",
      "{a}'s rubbed {pa} chin on everything in the new pen, and then on {b}."
    ],
    near: [
      "{a}'s been staring through the mesh at next door. Then {b} walks past, and gets it.",
      "Somebody new's moved in next door, and {a} hasn't stopped stamping."
    ],
    bang: ["Neither of them's slept since the fireworks.", '{a} jumps at the bucket now. {b} jumps at {a}.'],
    early: [
      'They did move in together a bit quickly.',
      "They know each other's names, and not a lot else.",
      '{a} still looks surprised to find {b} there.'
    ]
  };
  /* once you've watched them for a bit, you know */
  D.WHYWOB = {
    ill: "{a}'s sore somewhere, and {b} keeps leaning on it. Rebecca should see them both.",
    apart:
      "They've been kept apart, and {b} came home smelling of somewhere else. Their old blanket smells of both of them. That and a quiet day should do it.",
    pen: "There isn't room for two in there. They need a proper pen.",
    bowl: "There's one bowl between the two of them. They need another.",
    hide: "When they fall out, there's nowhere to get away to. They need a tunnel with two ways out.",
    moved: "It's the new pen. Nothing in it smells right yet. Their old blanket and a quiet day should do it.",
    near: "It's whoever's moved in next door. {a}'s cross with them, but {b}'s nearer. Their old blanket and a quiet day should do it.",
    bang: 'The fireworks frightened them both. Their old blanket and a quiet day should do it.',
    early: 'They moved in together before they were ready. They need a few more meetings, done properly this time.'
  };

  /* ---------- what you did, and how it went ---------- */
  D.FIXED = {
    vet: ["Rebecca's seen to it. {b} sits down next to {a}, and {a} lets {hb}."],
    pen: ['They both turn round, just because they can.'],
    bowl: [
      "You put the second bowl as far from the first one as it'll go. {a} eats. {b} eats. Nobody looks up.",
      "Two bowls. {a} tries both, and they're the same. {b} has the other one."
    ],
    hide: [
      "{b} goes in one end of the tunnel, and out of the other. So does {a}. Nobody's stuck, and nobody's cross.",
      "{a} looks in one end of the tunnel. {b}'s already left by the other."
    ],
    calm: [
      "Their old blanket goes back in, and a sheet goes over the front. By dinner they're both on the same half of it.",
      "You put the blanket in, and tell everybody to keep their voices down. {a}'s asleep first. {b} goes to see why, and stays."
    ],
    sit: [
      "You sit in there for half an hour and don't do anything. After a while, nor do they.",
      'You sit between them with a handful of hay. They both come to you, and then there they both are.'
    ]
  };
  D.NOTIT = {
    vet: [
      "Rebecca's had a good look, and there's nothing the matter with either of them. So that's one thing it isn't."
    ],
    bowl: ["They're both very pleased with the bowl. It wasn't the bowl, though."],
    hide: ["The tunnel's a great success. They're still arguing at both ends of it."],
    calm: ["A lovely quiet day. They've still got a bed each at the end of it."],
    sit: ["That was nice for everybody. Whatever started this, it wasn't you being out."],
    meet: ["They got through that all right. It isn't what started it, though."]
  };
  /* the morning they're friends again */
  D.MENDED = [
    '{a} and {b} slept in one heap last night.',
    "{a} washed {b}'s ears this morning. That's that sorted out.",
    '{a} and {b} are sharing again.',
    "There's one warm patch in {a} and {b}'s bed this morning, not two.",
    '{a} and {b} are friends again. Neither of them will say what it was about.'
  ];
  /* a pair with nothing the matter */
  D.PALS = [
    "They've got two bowls, and they eat out of one.",
    "{a} washes {b}'s ears, and then {b} forgets to do {pa}.",
    'Where one of them goes, the other one was going anyway.',
    "They're asleep. It's hard to say which feet are whose.",
    "{b} moves over. {a} moves over as well. They're where they started."
  ];

  /* ---------- Lorna ----------
     She whispers, because there's always somebody asleep. She's very calm, she's very good, and she's never in a hurry */
  D.LORNA = {
    card: "Rebecca's given you a card. It says: Lorna. Rabbits bonded. Please ring quietly.",
    first: [
      "Lorna speaking. I'm whispering because I've got two asleep on my foot.",
      "I put rabbits together. That's all I do. People laugh, and then they've a go at it themselves, and then they ring me."
    ],
    again: [
      "Lorna speaking. Go on, I can talk. They're in the kitchen.",
      "Hello again. Hang on, I'll shut the door. Right.",
      "It's you! Whisper, would you? I've only just got them off.",
      "Lorna speaking. If you hear a thump, it's not me."
    ],
    new: "I'd have {a} and {b} for four days, and you'd get a photo every evening. It's £180. If it doesn't work, you get half of it back.",
    mend: "They were friends before, so they know how. Four days, and a photo every evening. It's £120, and half of it back if I can't do it.",
    go: [
      ["I'll have one carrier each, please. They can share on the way home.", "Don't wave. It worries them."],
      ["Right then, you two. It's a very dull house and nobody shouts.", "I'll send you a photo tonight."],
      ["Did they have breakfast? Good. Everybody's easier after breakfast.", 'Four days. Get some sleep.']
    ],
    /* the photos: the first two evenings, and then how it ends. Three lots, so they don't come round the same */
    photos: [
      {
        start: [
          '{a} has the kitchen end and {b} has the lamp end. I have the bit in the middle.',
          "They've had a look at each other. Nobody said anything, which is a start."
        ],
        ok: [
          "Tea together tonight. I stood in the doorway and didn't breathe.",
          "I came down at two in the morning and they were in a heap. I've cancelled the board."
        ],
        no: [
          "They're not getting any closer. I've had the board in twice today.",
          "I've tried everything I know. They're civil, and that's all it is."
        ]
      },
      {
        start: [
          "{a}'s looking at the wall. {b}'s pretending there's nobody else here.",
          "{a}'s worked out where {b} is, and shut {pa} eyes again. That's a good sign."
        ],
        ok: [
          "{b}'s ears have been washed. It took {a} twenty minutes, and {b} never moved.",
          "They've gone to sleep on the good rug. I'm walking round it."
        ],
        no: [
          "Ears flat at teatime, so the board went in, and they've got a room each tonight.",
          "Back to opposite ends. I don't think either of them's going to change their mind."
        ]
      },
      {
        start: [
          "First night. They've got half a rug each, and neither of them's looking at it.",
          'Ten minutes together today. {a} looked at the wall, and {b} looked at the lamp. Lovely.'
        ],
        ok: [
          "They've had their greens off one plate. I didn't say anything, in case I put them off.",
          "One bed, two rabbits. I've put the other bed away."
        ],
        no: [
          "{a} wants the whole rug, and {b}'s letting {ha} have it. That isn't the same as friends.",
          "I've gone slower and slower, and they've stayed exactly where they were."
        ]
      }
    ],
    home: {
      ok: [
        [
          'There you are. One carrier, two rabbits.',
          "Put them straight in together, and don't make a fuss of it. They think it was their idea."
        ],
        [
          "They didn't make a sound all the way here. {a} had {pa} chin on {b}.",
          "One bed's plenty. Don't separate them now, not even for the vet's."
        ]
      ],
      no: [
        [
          "I'm sorry. It hasn't worked, and I don't like saying that.",
          "I've put half the money back. They've each got to go home to their own pen."
        ],
        [
          "I couldn't do it. It happens now and then, and it's nobody's fault.",
          "That's half your money back. Try each of them with somebody else."
        ]
      ],
      wrong: [
        [
          "I've brought them straight back. I wouldn't feel right taking your money.",
          "I've just kept £30 for my time. Not these two, love. Not ever."
        ],
        [
          "One evening was enough. These two shouldn't share a street.",
          "That's your money back, apart from £30 for the day. Find each of them somebody quieter."
        ]
      ],
      why: "It's this, if you want to know. "
    }
  };
})(globalThis.LD);
