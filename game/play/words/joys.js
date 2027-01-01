/* What each rabbit likes doing with you best, how you find out, and what happens when you do it.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital.
     w:    the little words over their head while you're at it
     is:   how it reads on their page, after "Loves"
     do:   the button, once you know
     ask:  the same thing as an answer, while you're still guessing
     hint: what you might see first. Two sets, and a rabbit only ever has the one: a small sign, then a plainer one
     no:   when it turns out to be somebody else's favourite, and not theirs
     yes:  when it's theirs
     go:   how it starts, and the button that carries on
     fun:  how it goes. They take turns, so none comes round again before the others have
     five: when they trust you with all five hearts, they start it themselves
   It all has to be something a rabbit really likes, on the floor with you. Nobody's picked up, and nobody's fed anything but their own breakfast.
   Ivy isn't in any of this */
(D => {
  D.JOYS = {
    rub: {
      w: 'tk tk tk',
      is: 'having {p} cheeks rubbed',
      do: "Rub {n}'s cheeks",
      ask: 'Rub {p} cheeks',
      hint: [
        [
          '{n} pushed one side of {p} face along your sleeve, and then did the other side.',
          '{n} put a cheek against your hand, and waited for you to work it out.'
        ],
        [
          "{n}'s rubbing {p} face on the corner of the box. It's a good corner.",
          'Your hand was on the floor. {n} came and put {p} whole face in it.'
        ]
      ],
      no: [
        "{n} moved {p} head to where your hand wasn't.",
        "{n} put up with it, the way you would with somebody's aunt."
      ],
      yes: "Both cheeks at once, in little circles. {n}'s eyes were shut before you'd got going.",
      go: ['You start with the left one.', 'Now the other one'],
      fun: [
        "{n}'s gone so flat that {s}'s mostly a rug.",
        "You stopped, to see what would happen. {n} nudged you till you didn't.",
        "Ever so quietly, {p} teeth have started chattering. That's the good sort.",
        'Your foot went to sleep before {n} did.',
        '{n} turned right round, so that you could do the other side properly.'
      ],
      five: "You've hardly sat down. {n} pushes {p} cheek into your hand and stands there, very patiently, till you put the bucket down."
    },
    coat: {
      w: 'flump',
      is: 'sitting on your coat',
      do: 'Put your coat down for {n}',
      ask: 'Put your coat down for {h}',
      hint: [
        [
          "You'd taken your coat off. When you looked round, {n} was on one of the sleeves.",
          "{n}'s sat on your scarf, your bag and the edge of your coat. There seems to be a pattern."
        ],
        [
          '{n} had a long sniff at your collar.',
          "You got up to go. {n} was on the end of your coat, and didn't see why that should change."
        ]
      ],
      no: ['{n} walked all the way round it, and sat on the floor.', "{n} looked at your coat as if you'd dropped it."],
      yes: "{n} got on, turned round twice and sat down in the exact middle. You won't be needing it for a bit.",
      go: ['You spread it out on the straw, with the warm side up.', 'Budge up'],
      fun: [
        "{n}'s found the pocket, and put {p} nose in it for later.",
        "You'll smell of hay in the shop. You don't mind.",
        '{n} scraped it into a heap, had a good look at it, and lay down next to it.',
        "You're a bit chilly. {n} isn't.",
        "There's a warm patch on it now, the shape of a rabbit. It'll last you as far as the gate."
      ],
      five: "You'd hung your coat over the gate. {n} got hold of one sleeve, pulled it down and sat on it. Then {s} looked at you, and at the half that was left."
    },
    read: {
      w: '',
      is: 'being read to',
      do: 'Read to {n}',
      ask: 'Read to {h}',
      hint: [
        [
          'You read the back of the feed bag out loud. {n} stopped chewing to listen.',
          'You were reading a message out to yourself. {n} came and sat next to the phone.'
        ],
        [
          '{n} goes very still when you talk for a while.',
          "You read out a whole vet's bill. {n} stayed till the end, which is more than you wanted to."
        ]
      ],
      no: ['{n} listened to half a page, and left at a comma.', '{n} had a nibble of page nine, and gave you it back.'],
      yes: "Two pages in, {n} put {p} chin on your knee. By the third, {s}'d stopped pretending to wash.",
      go: ["It's the one about the lighthouse. You do all the voices.", 'Turn the page'],
      fun: [
        '{n} was asleep by the end of the chapter. You read the next one as well, in case.',
        "You did a voice for the seagull. {n} gave you a look. You won't do that again.",
        'It got exciting, so {n} sat up. Then the captain had his tea, and {s} lay down again.',
        'You lost your place. {n} was sitting on it.',
        "You've read this bit before. {n} likes it when nothing's a surprise."
      ],
      five: "The book's been on the box all week. Today it's on the straw, a bit damp at one corner, and {n}'s sitting next to it."
    },
    ball: {
      w: 'bump',
      is: 'rolling a ball back to you',
      do: 'Roll the ball to {n}',
      ask: 'Roll the ball to {h}',
      hint: [
        [
          '{n} gave the empty bucket a shove with {p} nose, and watched where it went.',
          'You dropped a ball of wool. It came back.'
        ],
        [
          "{n}'s moved the water bowl. It wasn't in the way. {S} just likes moving it.",
          'The lid of the greens box rolled off across the floor. {n} pushed it back to you.'
        ]
      ],
      no: [
        'It rolled up to {n}, touched {p} foot, and stopped. So did the game.',
        "{n} watched it go past, the way you'd watch a bus that wasn't yours."
      ],
      yes: 'You rolled it. {n} stopped it, had a think, and pushed it back. Then {s} waited.',
      go: ["It's a willow one, so it doesn't matter who eats it.", 'And back again'],
      fun: [
        "That's nine each. {n} says it's ten.",
        'It went behind the box. You both sat and looked at where it had been.',
        "{n}'s worked out that if {s} sits on it, {s}'s won.",
        '{n} had a bite of it at half time.',
        "It's more of an egg than a ball these days. It makes for a better game."
      ],
      five: "Something bumps your boot. It's the ball. {n}'s at the other end, sitting up, waiting for it to come back."
    },
    hunt: {
      w: 'rustle rustle',
      is: 'hunting for breakfast in a heap of hay',
      do: 'Hide some breakfast for {n}',
      ask: 'Hide some breakfast in the hay',
      hint: [
        [
          "{n}'s gone through all the straw by the bowl, one piece at a time.",
          'You dropped one pellet. {n} heard it land, and had it in under a second. Then {s} looked for the others.'
        ],
        [
          '{n} left a full bowl, and went to see what was underneath it.',
          "Breakfast's right there in the bowl. {n}'s looking for the bit you spilled."
        ]
      ],
      no: [
        '{n} knew exactly where it was, and waited for you to fetch it.',
        "{n} sat down on the heap. Nobody's finding anything now."
      ],
      yes: "You hid five pellets. {n} had {p} head in the hay before you'd taken your hand away. After that there was only a tail.",
      go: ['Five pellets, out of the breakfast bowl. You ask {h} not to look.', 'Ready, go'],
      fun: [
        "That's four. {n} knows it isn't five, and {s}'s not moving till it is.",
        "{n} found six. You only hid five. You've both decided not to talk about it.",
        "There's hay on top of {p} head, and {s}'s never been happier.",
        'You hid one in your sleeve. {n} went there first.',
        "There's hay all over the pen. It was a very thorough search."
      ],
      five: "{n}'s made a heap of hay in the middle of the pen, and {s}'s sitting with {p} back to it. {S}'s not looking. Go on."
    },
    skit: {
      w: 'clatter',
      is: 'a game of skittles',
      do: 'Set up the skittles for {n}',
      ask: 'Stand some cardboard tubes up',
      hint: [
        [
          'You leaned the rake up against the wall. {n} went over and looked at it till it fell.',
          'There were three plant pots in a row. {n} did the first one, checked that you were watching, and did the other two.'
        ],
        [
          'You put the bucket the right way up. {n} put it back.',
          "{n} can't leave anything standing. {S}'s very pleased with how flat it is in here."
        ]
      ],
      no: [
        "{n} went in and out of them all, very carefully, and didn't touch one.",
        'You knocked one over, to show {h}. {n} looked embarrassed for you.'
      ],
      yes: 'Six cardboard tubes, all in a row. {n} walked straight through the middle, and then came back for the one that was left.',
      go: ['Six cardboard tubes. The last one stands up, just about.', 'Stand back'],
      fun: [
        'All six. {n} did it with {p} bottom, so it counts double.',
        '{n} got five, and then did the last one very slowly, so that you could watch.',
        "You'd only got as far as four. {n} doesn't wait for six.",
        "One of them rolled off under the hay. {n}'s claiming it.",
        "You set them up again. And again. {n}'s got all day."
      ],
      five: "The tubes live in a box in the corner. {n}'s tipped it up, and there's one by your knee. {S}'s sitting well back, to give you room to do your bit."
    },
    paper: {
      w: 'rrrip',
      is: 'tearing up paper with you',
      do: 'Tear up some paper with {n}',
      ask: 'Tear up some brown paper',
      hint: [
        [
          "You put the post down for a minute. It's in more pieces than it was.",
          "The new bowl came wrapped in brown paper. {n} wasn't interested in the bowl."
        ],
        [
          "There's a very small bit of paper on the end of {p} nose.",
          'You were tearing up a box for the recycling. {n} came over to help, and did most of it.'
        ]
      ],
      no: ['{n} had a sniff, and went to sit at the quiet end.', "It made a noise. {n} didn't care for the noise."],
      yes: "You held one end, and {n} took hold of the other. It's the best noise in the world.",
      go: ['Plain brown paper, the sort that parcels come in. You hold one end.', 'Hold on tight'],
      fun: [
        '{n} won. {S} took {p} half away, to show the wall.',
        "It's all in strips now. {n}'s putting them in order.",
        "It turned out to have your shopping list on it. You'll have to remember the milk.",
        "{n}'s sitting in the middle of it all, like something that's just been unwrapped.",
        "A very small bit, a very big bit, and a very small bit. It's probably music."
      ],
      five: "Something rustles behind you. {n}'s found the brown paper, and {s}'s brought you the other end."
    },
    sing: {
      w: 'la la la',
      is: 'it when you sing',
      do: 'Sing to {n}',
      ask: 'Sing {h} something',
      hint: [
        [
          "You were humming. {n}'s ears came up, one at a time.",
          'You stopped humming, and {n} came over to see what was wrong.'
        ],
        [
          "{n} likes it best near the shed, when the radio's on.",
          'You were singing to yourself. You thought nobody could hear. {n} did a little hop.'
        ]
      ],
      no: ['{n} left during the first verse.', '{n} put both ears down flat. You took the hint.'],
      yes: 'Only the chorus, and only quietly. {n} came right up to your boot, and lay down on the second line.',
      go: ['You only know the one song all the way through.', 'Second verse'],
      fun: [
        "You forgot the words, so you sang the feeding chart. It's got a good chorus.",
        "{n} did a little honk at the end. You're counting that as clapping.",
        'Somebody in the lane stopped to listen, and then thought better of it.',
        "{n}'s eyes shut at the slow bit. You're either very good or very dull.",
        "You went for the high note. {n} stayed. That's love."
      ],
      five: "You haven't made a sound. {n}'s sitting in the usual place with both ears up, like somebody waiting for the curtain."
    },
    race: {
      w: 'whoosh',
      is: 'racing you to the other end',
      do: 'Race {n} to the other end',
      ask: 'Race {h} to the other end',
      hint: [
        [
          '{n} went along the wire with you, all the way down, and all the way back.',
          'You walked to the other end. {n} got there first, sat down, and waited to be told.'
        ],
        [
          '{n} looked at the far end, and then at you.',
          "{n} won't let you get in front. You were only going for the bucket."
        ]
      ],
      no: [
        'You went. {n} watched you do it. You hope nobody else did.',
        '{n} set off well, and then remembered some hay.'
      ],
      yes: 'You\'d only got as far as "ready". {n} was already there.',
      go: ['Hands and knees, to make it fair.', 'Ready, steady'],
      fun: [
        '{n} won by four lengths, and did a binky at the end, which is just showing off.',
        'You cheated. {n} won anyway.',
        "It wasn't close, but it was kind of {h} to look back.",
        "You've got straw on your knees. {n}'s got a title to defend.",
        "{n} gave you a head start. You still don't know how {s} got past."
      ],
      five: "{n}'s at your end, pointing the right way, with one ear on you. All you've got to do is say it."
    },
    peep: {
      w: 'boo',
      is: 'hide and seek',
      do: 'Play hide and seek with {n}',
      ask: 'Hide behind the box',
      hint: [
        [
          "{n} went behind the box, and then looked out to see if you'd noticed.",
          'You bent down to do your boot up. {n} came all the way round to find your face.'
        ],
        [
          '{n} ran off, stopped, and looked back to see if you were coming.',
          "{n}'s behind the hay. {S} keeps checking that you're still looking."
        ]
      ],
      no: [
        'You hid. After a while you came out again. {n} was having a wash.',
        "{n} could see you the whole time. You don't really fit behind it."
      ],
      yes: 'You looked round one side of the box, and {n} looked round the other. Then {s} ran off as fast as {s} could, and waited.',
      go: ['You shut your eyes, and count to ten.', 'Coming, ready or not'],
      fun: [
        "{n} was in the box. {S}'s always in the box. You look everywhere else first.",
        "You couldn't find {h} for ages. {S} was sitting on your foot.",
        "Then it was your turn. {n} found you in four seconds, and you'd thought you were being so quiet.",
        "There was one ear showing. You've decided not to mention it.",
        '{n} got bored of waiting, and came to find you.'
      ],
      five: "You can't see {n} anywhere. Then there's a nose round the side of the box, and then there isn't. You didn't start this one."
    },
    dig: {
      w: 'scrabble',
      is: 'digging a hole with you',
      do: 'Dig a hole with {n}',
      ask: 'Dig in the soil next to {h}',
      hint: [
        [
          "{n}'s been busy in the corner. There's earth on your boots, and you weren't even near.",
          'You smoothed the earth flat. {n} looked at it, and at you, and started again a bit closer to you.'
        ],
        [
          "There's soil on the end of {p} nose, and {s}'s not saying anything about it.",
          "You scratched at the ground with one finger. {n} was there before you'd done it twice."
        ]
      ],
      no: [
        "{n} looked into the hole, and then at you, as if you'd have to explain.",
        'You dug. {n} got some on {p} feet, and spent a long time washing it off.'
      ],
      yes: 'You did a bit with your hands. {n} did a lot with {p} feet. It all went up your sleeve, and {s} was delighted.',
      go: ["There's a box of soil, so nobody minds.", 'Dig faster'],
      fun: [
        "It's a good hole. You both had a look down it.",
        'You fill it in, and {n} digs it out. You could do this for a living.',
        '{n} found a stone, and gave it to you.',
        "{n} stopped for a rest, so you did too. Then {s} started again. {S}'s winning.",
        "Most of it's in your hood."
      ],
      five: "There's a hole in the soil box that wasn't there yesterday. There's another one next to it, only just started, about as wide as your hand. {n}'s waiting."
    },
    flat: {
      w: 'zzz',
      is: 'lying down next to you',
      do: 'Lie down next to {n}',
      ask: 'Lie down on the floor',
      hint: [
        [
          'The lower down you are, the closer {n} comes.',
          "You leaned back on the straw for a second. {n} was stretched out next to you before you'd got comfy."
        ],
        ['{n} always lies down facing you.', 'You slid down the wall a bit, and so did {n}. You slid down a bit more.']
      ],
      no: [
        '{n} climbed over you to get to the hay.',
        '{n} looked down at you for a while, and went off to do {p} ears.'
      ],
      yes: 'You lay flat out and looked at nothing much. {n} lay down along your arm, and let {p} feet go.',
      go: ['The straw goes down the back of your neck, the same as always.', 'Stay there'],
      fun: [
        "You've counted every knot in the wood. {n} hasn't counted any, and {s}'s snoring.",
        "You came in with nineteen things to do. You can't think what most of them were.",
        "{n} rolled over, and now {s}'s got more of the floor than you have.",
        'It was only going to be five minutes. It was a very good twenty.',
        "One of you's asleep. It isn't clear which."
      ],
      five: "{n}'s lying in the usual place, right over to one side. {S}'s left you your half."
    }
  };
  /* who likes what. It goes by what they're like */
  D.JOYFOR = {
    bossy: ['skit', 'ball', 'rub'],
    digger: ['dig', 'paper', 'hunt'],
    shy: ['read', 'flat', 'sing'],
    clumsy: ['skit', 'coat', 'ball'],
    greedy: ['hunt', 'race', 'coat'],
    cuddly: ['rub', 'flat', 'coat'],
    zoomy: ['race', 'ball', 'peep'],
    thinker: ['read', 'peep', 'hunt'],
    messy: ['paper', 'dig', 'skit'],
    chatty: ['sing', 'peep', 'read'],
    /* the ones with a story of their own */
    nutmeg: ['hunt'],
    bramble: ['skit'],
    wilf: ['rub'],
    clover: ['read'],
    biscuit: ['coat']
  };
  /* when you've seen enough to have a guess */
  D.JOYASK = [
    "There's something {n} likes doing with you, and you've got a fair idea what. What do you try?",
    "You've been thinking about what {n} keeps doing. What's {s} after?",
    "{n}'s waiting to see if you've worked it out. What do you try?"
  ];
  /* the last thing there is to find out about anybody. It takes all five hearts */
  D.FIVE = {
    bossy: [
      "Last thing at night, {n} goes along the wire and checks that everybody's in. {S} thinks nobody's noticed.",
      "{n} only tells people off if {s} likes them. You've been told off every day since {s} came."
    ],
    digger: [
      "It was never Australia. {n}'s been making somewhere to sit, and there's room in it for you.",
      "{n} stops digging when you go home. It's no fun without somebody to get it on."
    ],
    shy: [
      "{n} still goes behind the hay when people come. {S} looks to see if it's you first.",
      "When there's nobody else about, {n} hums. It's very quiet, and it's only for you."
    ],
    clumsy: [
      "{n} can see the step perfectly well. {S} just likes it when you ask if {s}'s all right.",
      '{n} falls over everything there is. {S} has never once trodden on your foot.'
    ],
    greedy: [
      "{n} always leaves one pellet. It's always in the place where you sit.",
      '{n} can hear the greens box from anywhere. These days {s} looks at you first, and then at the box.'
    ],
    cuddly: [
      "When you've gone home, {n} leans on the gate. There's a smooth patch on it.",
      '{n} leans on everybody. {S} only shuts {p} eyes for you.'
    ],
    zoomy: [
      'All those laps go past the place where you stand. {n} looks up every single time.',
      "{n} slows down when you're tired. {S}'s been doing it for weeks, and you've only just noticed."
    ],
    thinker: [
      "{n} knows your boots from everybody else's. {S}'s up before you're through the gate.",
      "{n}'s been moving {p} bowl an inch a day. It's nearly got to the place where you kneel."
    ],
    messy: [
      "It isn't a mess. It's a bed, and it's the same length as you.",
      "{n} puts one bit of hay on your boot, every time you come in. You'd been brushing them off."
    ],
    chatty: [
      "{n}'s quiet when it's only the two of you. All that noise is for visitors.",
      "There's one honk that nobody else ever gets. It's the one that means you."
    ]
  };
})(globalThis.LD);
