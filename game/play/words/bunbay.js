/* BunBay: what you can write about each thing, who buys it, what they offer, what they say when it's come, and the cards the courier leaves.
   Change anything between the quote marks.
   D.PITCH    three ways to put it, for everything there is to sell: plain, friendly, and showing off. The first ones are made out of the name and the note in words/asking.js
   D.BUYERS   everybody who's on there. All made up
   D.OFFERS   low: they're trying it on. fair: near enough. swap: some money, and something else. {p} is what they're offering, and {a} is what you asked
   D.BOUGHT   what they say a couple of days after it's come. {the} is what they bought
   D.LOBBIT   what's on the courier's card
   How long things take to go, and what they're worth, is in js/bunbay.js */
(D => {
  /* friendly, then showing off */
  D.PITCH = {
    teapot: [
      "It's a very good teapot. We've looked everywhere for the lid. You'll need a saucer, and a steady hand.",
      'FAMOUS TEAPOT. Lid so rare that nobody has ever seen it.'
    ],
    jigsaw: [
      'A canal, on a nice day. Every piece has been counted twice, by somebody who means it.',
      'ONE THOUSAND THINGS FOR SALE!!! Some assembly needed.'
    ],
    gnome: [
      "He's a garden gnome, and he's had enough. He'd like a quiet garden, and a wall to look at.",
      "MYSTERIOUS STRANGER. Won't look at the camera. Won't look at anybody."
    ],
    bread: [
      'It has never been out of its box. Somebody loved the idea of it, and that lasted a week.',
      'NEVER USED. Not once. Be the first person in HISTORY to get flour in this.'
    ],
    lamp: [
      'It works perfectly well as long as you hold the switch. Good for one-handed books.',
      "INTERACTIVE LAMP!! You don't just turn it on. You join in."
    ],
    books: [
      "Eleven good books. One's missing its last page, so you can decide who did it.",
      'ELEVEN BOOKS, TEN ENDINGS. Choose your own murderer.'
    ],
    blanket: [
      "It was knitted for somebody who wanted a scooter. It's very warm, and it's not sulking.",
      'WARMEST BLANKET IN YORKSHIRE. Winter has been told.'
    ],
    cuckoo: [
      "The cuckoo's always late, but he's always sorry. You get fond of him.",
      "RARE LATE CUCKOO. Other cuckoos just do what they're told."
    ],
    mugs: [
      'Four mugs that match. Have three friends round, and nobody has to have the ugly one.',
      'FOUR!!! MUGS!!! ALL THE SAME!!! When did you last see that?'
    ],
    radio: [
      "It gets one station, and it's a good one. You'll never argue about what to put on.",
      "NO MORE CHOOSING. This radio's already chosen."
    ],
    picnic: [
      "It's never been opened, because it always rained. It'd love to see a field.",
      'BRAND NEW SUNSHINE KIT. (Sunshine not included. We did try.)'
    ],
    birds: [
      "It's been very popular, and you can tell. It'll wash.",
      'BUSIEST CAFÉ ON THE STREET. Booked up every morning. Wipe before use.'
    ],
    wellies: [
      "They're both left feet. One very careful owner, who only went in circles.",
      'TWICE THE LEFT for the price of one pair!!'
    ],
    horse: [
      "It's a painting of a horse. The painter says so, and she was there.",
      'IS IT A HORSE? IS IT A DOG? Art lovers have been arguing for minutes.'
    ],
    typewriter: [
      "Every key works, and they've all been oiled. The last owner got the council to say sorry on it.",
      'IT BEAT THE COUNCIL. What will it do for you?'
    ],
    toaster: [
      "Two slots, and they both work. There's nothing wrong with it. It's just been let down by somebody who went off toast.",
      'TOAST. TWO AT ONCE. You are looking at the future.'
    ],
    guitar: [
      "It's got five strings, and three songs still in it.",
      'LIGHTER THAN OTHER GUITARS by exactly one string.'
    ],
    chairs: [
      "Two deckchairs that have never seen the sun. Mind your fingers. They don't mean it.",
      'FRONT ROW SEATS to anything you like. Balcony not included.'
    ],
    tins: [
      "Three cake tins that won't be parted. We've stopped trying. It's sweet.",
      'THREE TINS IN ONE. Takes up a third of the room, for ever.'
    ],
    records: [
      "It turns a bit quickly, so you get through a record in no time. Good if you've a bus to catch.",
      'FAST RECORD PLAYER. Hear the whole song BEFORE everybody else.'
    ],
    sledge: [
      "It's done thirty winters, and three children at once. It knows the way down.",
      'UNBEATEN SINCE BEFORE YOU WERE BORN. All it needs is a hill.'
    ],
    mirror: [
      "There's a crack in one corner. The rest of you will look lovely.",
      'YOU, IN A FRAME!!! Plus a free bit of lightning in the corner.'
    ],
    chess: [
      "One of the knights is a salt pot. He's never let anybody down.",
      'THE ONLY CHESS SET you can put on your chips.'
    ],
    sewing: [
      "It's just been serviced, and the man said it's the best one he's seen all year.",
      'BEST ONE HE HAS SEEN ALL YEAR, says a man who sees A LOT of them.'
    ],
    card: [
      'Made by hand, on a wet afternoon. Each one took longer than the birthday will.',
      'HANDMADE CARDS! Say it with glue.'
    ],
    pot: [
      'Painted by hand. There may be a paw print on the bottom. That would be extra anywhere else.',
      'ONE OF A KIND! And so is the other one!'
    ],
    flags: [
      'One long string of bunting. Hang it up, and wait for something to celebrate.',
      "INSTANT PARTY. People will ask what it's for. Don't tell them."
    ],
    toy: [
      "Made for rabbits, and tested by rabbits. Some of them wouldn't give it back.",
      'YOUR RABBIT NEEDS THIS. Your rabbit has been thinking about it for some time.'
    ]
  };
  D.BUYERS = [
    'Bargain Hunter 62',
    'notjanet',
    'spoons_of_sheffield',
    'Mr Tumbledryer',
    'the.real.gravy',
    'BigShed',
    'nan_on_wheels',
    'quiet carriage',
    'Marrow Mike',
    'two_left_feet',
    'sofa_captain',
    'LoudJumpers',
    'pam (the other one)',
    'socks4sandals',
    'just looking',
    'ladder_man',
    'The Biscuit Tin',
    'sir_naps_a_lot'
  ];
  D.OFFERS = {
    low: [
      "I see it's marked at {a}. Would you take {p}?",
      '{p}. Cash. I know a lad with a van.',
      "Hi hun is this still for sale. And if it is why's it not {p}",
      "I'll give you {p} and that's me being daft.",
      'Would you do {p} if I say please? Please.',
      "It's for a school. (It isn't. {p}?)",
      "My wife says {p}. She's stood behind me."
    ],
    fair: [
      'Would you take {p}? I can pay today.',
      "I've been looking for one of these for months. {p}?",
      '{p}, and you can take your time posting it.',
      "I'd pay {p}. It's for my mum. She's got a shelf ready.",
      "Is {p} all right? I don't like haggling. My hands have gone cold.",
      "I showed it to my husband, and he didn't say no. {p}?",
      '{p}? I like that it was honest.'
    ],
    swap: [
      'Would you take {p} and a signed photo of my dog?',
      "{p}, and I'll give you a marrow. It's a big one.",
      '{p} and a jar of my chutney. People ask for it. Then they stop asking.',
      "{p}, and I'll tell everybody at bowls how nice you were.",
      "{p} and a wool hat. It's meant to be a hat."
    ]
  };
  /* what turns up as well, if you say yes to one of the swaps. In the same order */
  D.BUNSWAPS = [
    "The photo's come. He's a spaniel, and he's signed it with his foot.",
    "The marrow's come. Keith's been round to look at it, and he left without saying anything.",
    "The chutney's come. You're saving it.",
    'Everybody at bowls has heard how nice you are. Two of them waved.',
    "The hat's come. It fits the kettle."
  ];
  D.BOUGHT = [
    'Just as it said. I said "ooh" out loud, and I was on my own.',
    'It came on Thursday. I was out, so it spent the afternoon with next door, and they want one now.',
    "Lovely. Mum's put it where she can see it from her chair.",
    'Very well wrapped. It took me and my brother ten minutes and a bread knife.',
    'Lobbit left it in a safe place. It was the roof. Worth the climb.',
    "Five stars. I'd give it six, but there's nowhere to put the other one.",
    "It's even better than the photo. The photo was mostly thumb.",
    "I don't know why I bought it, but I'm ever so pleased with it.",
    'All good. I like that the money goes on hay.',
    "It arrived. It's great. My wife hasn't found it yet.",
    'The paper was so nice that I ironed it.',
    'It was in the recycling bin with a card saying "safe place". We got to it first.'
  ];
  D.LOBBIT = [
    'We called today and somebody was in. That never happens. Thank you.',
    "Collected from: a door. Weight: you'd be surprised.",
    'Your parcel is now in our van. It has made a friend.',
    'We have your parcel. We also have a ladder now. Is that yours?',
    'Your parcel is on its way to a safe place. We know several.',
    'Collected. The driver would like to know what the rabbits are called.',
    'Thank you for wrapping it. You would not believe what we get given.'
  ];
})((globalThis.LD = globalThis.LD || {}));
