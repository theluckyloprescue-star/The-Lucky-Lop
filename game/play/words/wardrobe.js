/* What there is to wear: names, what's said about each thing, prices and colours. How each one's drawn is in cloth.js, and the rules are in js/you.js.
   Change anything between the quote marks.
     n      its name. d: what's said about it. dc: said about one colour instead
     at     top, legs, feet, head, neck or wrist
     start  the colours you have from the beginning
     van    the colours Denise sells from her van, and web: the ones on Eventually. price: in pounds
     se     when it's sold: 0 spring, 1 summer, 2 autumn, 3 winter. Any time, if it isn't here
     gift   somebody gives you this one, and who gives it to you
     many   there are two of it, so people say "them"
     found  the colour of something that's only ever dug up. Nobody's told about it until they've got it
     rare   never for sale. need: how many. of: what's counted. tag: what's on the label until it's yours */
(D => {
  D.WEAR = {
    /* ---------- tops ---------- */
    rescue: {
      at: 'top',
      n: 'Rescue jumper',
      d: "It's got The Lucky Lop on it. It's also got hay on it.",
      start: ['navy']
    },
    jumper: {
      at: 'top',
      n: 'Plain jumper',
      d: 'You know where you are with a jumper.',
      start: ['green', 'red', 'cream'],
      van: ['purple', 'blue', 'mustard', 'teal', 'grey', 'black', 'pink', 'orange'],
      price: 14
    },
    stripe: {
      at: 'top',
      n: 'Stripy top',
      d: 'It looks as if you came by boat.',
      dc: { mustard: 'A wasp came over to say hello. It thought you were somebody else.' },
      start: ['red'],
      web: ['navy', 'green', 'teal', 'purple', 'mustard', 'black', 'pink'],
      price: 12
    },
    check: {
      at: 'top',
      n: 'Checked shirt',
      d: 'The sort of shirt that owns a ladder.',
      start: ['blue'],
      van: ['red', 'green', 'mustard', 'purple', 'teal'],
      price: 16
    },
    cardigan: {
      at: 'top',
      n: "Brenda's cardigan",
      d: 'Warm, purple, and armed with a pencil.',
      gift: 'purple',
      who: 'brenda'
    },
    tee: {
      at: 'top',
      n: 'Quiz team T-shirt',
      d: "It says where Sam's team came. There were four teams.",
      gift: 'mustard',
      who: 'sam'
    },
    maureen: {
      at: 'top',
      n: "Maureen's jumper",
      d: "There's a rabbit on the front, and one of its ears kept going.",
      gift: 'teal',
      who: 'maureen'
    },
    hivis: {
      at: 'top',
      n: "Dave's hi-vis",
      d: "The rabbits can see you coming. They could before, but now it's official.",
      gift: 'hivis',
      who: 'dave'
    },
    fleece: {
      at: 'top',
      n: "Vet's fleece",
      d: "From Rebecca. It's been bitten by experts.",
      gift: 'teal',
      who: 'vet'
    },
    loud: {
      at: 'top',
      n: 'Very loud shirt',
      d: 'You can hear it from the road.',
      web: ['orange', 'pink', 'blue', 'green', 'red'],
      price: 18
    },
    hoodie: {
      at: 'top',
      n: 'Hoodie with ears',
      d: "The ears are on the hood. They don't help you hear.",
      web: ['grey', 'pink', 'teal', 'purple', 'black', 'cream'],
      price: 24
    },
    xmas: {
      at: 'top',
      n: 'Christmas jumper',
      d: "There's a row of trees on it. One of them's a carrot.",
      web: ['red', 'green', 'navy'],
      se: [3],
      price: 20
    },
    wax: {
      at: 'top',
      n: 'Waxed jacket',
      d: 'Keeps the rain off, and most of the conversation.',
      dc: { brown: "Mr Oddy's old one. It stands up by itself." },
      van: ['olive', 'navy'],
      se: [2, 3, 0],
      gift: 'brown',
      who: 'farmer',
      price: 38
    },
    mac: {
      at: 'top',
      n: 'Raincoat',
      d: 'Not one drop gets in. You do sound like a crisp packet.',
      van: ['yellow', 'red', 'blue', 'green'],
      price: 26
    },
    scrubs: {
      at: 'top',
      n: "Rebecca's spare top",
      d: "It's the green one, for theatre. People keep telling you where it hurts.",
      rare: 'scrub',
      need: 10,
      of: 'healed',
      tag: 'Ten poorly rabbits, back on their feet'
    },
    patch: {
      at: 'top',
      n: 'Patchwork coat',
      d: 'Everybody did a patch. You can tell who did which.',
      rare: 'red',
      need: 10,
      of: 'pairs',
      tag: 'Ten pairs, bonded by you'
    },
    /* these two are earned by your level. Levels come in build 3.2, so until then they stay out of sight */
    long: {
      at: 'top',
      n: 'The long coat',
      d: "It's got two rows of buttons. It's very hard not to stand on a hill in it.",
      rare: 'navy',
      need: 15,
      of: 'level',
      tag: 'Level 15'
    },
    sanct: {
      at: 'top',
      n: 'Sanctuary jacket',
      d: "It's got the rescue's name on the back, so they know who to thank when you've gone past.",
      rare: 'navy',
      need: 20,
      of: 'level',
      tag: 'Level 20'
    },

    /* ---------- legs ---------- */
    work: {
      at: 'legs',
      many: 1,
      n: 'Work trousers',
      d: "Eleven pockets. There's hay in nine of them.",
      start: ['grey'],
      van: ['navy', 'olive', 'brown', 'black'],
      price: 18
    },
    jeans: {
      at: 'legs',
      many: 1,
      n: 'Jeans',
      d: 'These were smart once. Then you got a rescue.',
      start: ['denim'],
      web: ['black', 'grey', 'navy'],
      price: 18
    },
    cords: {
      at: 'legs',
      many: 1,
      n: 'Cords',
      d: "They make a noise when you walk. It's how the rabbits know it's you.",
      van: ['mustard', 'rust', 'olive', 'brown', 'green', 'navy'],
      price: 20
    },
    shorts: {
      at: 'legs',
      many: 1,
      n: 'Shorts',
      d: 'Brave, with all this straw about.',
      van: ['tan', 'denim', 'olive', 'red'],
      se: [0, 1],
      price: 12
    },
    skirt: {
      at: 'legs',
      n: 'Skirt',
      d: "It's got pockets. You'll be telling people that all day.",
      van: ['rust', 'denim', 'teal', 'green', 'navy', 'mustard'],
      price: 16
    },
    dungs: {
      at: 'legs',
      many: 1,
      n: 'Dungarees',
      d: "There's a big pocket on the front, for anything but a rabbit.",
      web: ['denim', 'red', 'mustard', 'green', 'pink', 'black'],
      price: 28
    },

    /* ---------- feet ---------- */
    wellies: {
      at: 'feet',
      many: 1,
      n: 'Wellies',
      d: 'One of them leaks. They take it in turns.',
      start: ['green'],
      van: ['red', 'yellow', 'navy', 'purple', 'pink', 'black'],
      price: 14
    },
    trainers: {
      at: 'feet',
      many: 1,
      n: 'Trainers',
      d: "For running in. You'll mostly be standing.",
      dc: { white: 'They were white this morning.' },
      start: ['white'],
      web: ['red', 'blue', 'teal', 'black', 'pink', 'yellow'],
      price: 22
    },
    boots: {
      at: 'feet',
      many: 1,
      n: 'Walking boots',
      d: "They've been up more hills than you have.",
      van: ['brown', 'black', 'tan', 'red'],
      price: 32
    },
    slippers: {
      at: 'feet',
      many: 1,
      n: 'Rabbit slippers',
      d: "They've got ears. Nobody in the pens will look at them.",
      web: ['grey', 'white', 'brown', 'pink'],
      price: 12
    },
    gold: {
      at: 'feet',
      many: 1,
      n: 'Golden wellies',
      d: "From fifty families. They still leak, but it's an honour.",
      rare: 'gold',
      need: 50,
      of: 'homes',
      tag: 'Fifty good homes'
    },

    /* ---------- on your head ---------- */
    flat: {
      at: 'head',
      n: 'Flat cap',
      d: "You'll find yourself leaning on gates.",
      dc: { brown: "Keith's second-best cap. He's got his best one on." },
      van: ['grey', 'olive', 'navy', 'mustard'],
      gift: 'brown',
      who: 'keith',
      price: 12
    },
    woolly: {
      at: 'head',
      n: 'Bobble hat',
      d: "The bobble does nothing. It's the best bit.",
      dc: { red: "Femi's red one. A dog's slept on it, but only one end." },
      web: ['blue', 'green', 'mustard', 'purple', 'pink', 'teal', 'cream'],
      gift: 'red',
      who: 'femi',
      price: 10
    },
    straw: {
      at: 'head',
      n: 'Straw hat',
      d: "It keeps the sun off. You've been asked not to hang it near the rabbits.",
      van: ['straw'],
      se: [0, 1],
      price: 14
    },
    headscarf: {
      at: 'head',
      n: 'Headscarf',
      d: 'Keeps your hair out of the hay, or the other way round.',
      dc: { red: "From Tess. It's only been a sling once." },
      van: ['blue', 'yellow', 'green', 'purple'],
      gift: 'red',
      who: 'tess',
      price: 8
    },
    bucket: {
      at: 'head',
      n: 'Bucket hat',
      d: "It's a hat. It isn't a bucket. You've checked.",
      web: ['teal', 'yellow', 'pink', 'denim', 'olive'],
      se: [0, 1],
      price: 12
    },

    /* ---------- on your wrist ---------- */
    watch: {
      at: 'wrist',
      n: 'Gold watch',
      d: "It's stopped at ten to three. It's still a very good watch, and Willie knows you've got it.",
      found: 'gold'
    },

    /* ---------- round your neck ---------- */
    scarf: {
      at: 'neck',
      n: 'Stripy scarf',
      d: 'As long as a hosepipe, and a lot warmer.',
      van: ['blue', 'red', 'green', 'mustard', 'purple', 'pink'],
      se: [2, 3],
      price: 10
    },
    hankie: {
      at: 'neck',
      n: 'Neckerchief',
      d: "Very handy. You'll have wiped a rabbit with it by Friday.",
      van: ['red', 'blue', 'green', 'mustard'],
      price: 8
    },
    bowtie: {
      at: 'neck',
      n: 'Bow tie',
      d: 'For when the mucking out has to look its best.',
      dc: { red: "Mr Pemberton's spare. He's got a drawer of spares." },
      web: ['navy', 'green', 'mustard', 'purple'],
      gift: 'red',
      who: 'pemberton',
      price: 9
    },
    tie: {
      at: 'neck',
      n: 'Tie',
      d: "It makes everything you say sound like it's been agreed.",
      dc: { navy: "Ash's, from the bank. It's been to a lot of meetings, and it's glad to be out." },
      web: ['red', 'green', 'purple'],
      gift: 'navy',
      who: 'ash',
      price: 9
    }
  };

  /* the photo booth: hairstyles, and the faces you can pull. The first word of each is what the drawing's called */
  D.STYLES = [
    ['short', 'Short'],
    ['crop', 'Cropped'],
    ['quiff', 'Quiff'],
    ['curly', 'Curly'],
    ['afro', 'Afro'],
    ['bob', 'Bob'],
    ['long', 'Long'],
    ['pony', 'Ponytail'],
    ['bun', 'Bun'],
    ['plaits', 'Plaits'],
    ['bald', 'Bald']
  ];
  D.PULL = [
    ['', 'Normal'],
    ['grin', 'Grin'],
    ['wink', 'Wink'],
    ['tongue', 'Tongue out'],
    ['gasp', 'Shocked'],
    ['cross', 'Cross'],
    ['puff', 'Puffed cheeks'],
    ['flat', 'Not impressed']
  ];

  /* what the colours are called. Two of them are called what anybody would call them */
  D.DYES = {
    navy: 'navy',
    green: 'green',
    purple: 'purple',
    red: 'red',
    yellow: 'yellow',
    cream: 'cream',
    blue: 'blue',
    pink: 'pink',
    orange: 'orange',
    teal: 'teal',
    grey: 'grey',
    white: 'white',
    black: 'black',
    brown: 'brown',
    tan: 'tan',
    denim: 'blue',
    mustard: 'mustard',
    rust: 'rust',
    olive: 'olive',
    straw: 'straw',
    hivis: 'yellow',
    gold: 'gold',
    scrub: 'green'
  };

  /* ---------- Eventually: what other people thought. One for each thing. [how many stars, what they said] ---------- */
  D.REVIEWS = {
    stripe: [4, 'Very stripy. I knew it would be. It still made me jump.'],
    loud: [5, "My husband's asked me to take it back. It's his."],
    hoodie: [5, "My rabbit won't talk to me when I've got it on."],
    xmas: [4, "Lovely. It came in April, so I've had it on for ages."],
    jeans: [3, "They're jeans. I don't know what else you want me to say."],
    dungs: [5, 'I lost my keys in July. They were in the front pocket. So was a sandwich.'],
    trainers: [4, "I've not run anywhere yet, but I could."],
    slippers: [5, "I wore them to the shop. Nobody said anything. That's how I knew."],
    woolly: [4, "Good hat. The bobble came off, so now I've got two things."],
    bucket: [2, 'Held no water at all.'],
    bowtie: [4, "It isn't real, it's on elastic. I've told nobody but you."],
    tie: [3, 'A bit long. I tuck it in my sock.']
  };
})(globalThis.LD);
