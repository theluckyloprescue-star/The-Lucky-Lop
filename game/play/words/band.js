/* The bandstand: the five things you can put on there, what goes wrong on the day, the wedding, and the picnic for everybody you've found.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital.
   The sums are in js/band.js. The small words on the pages are in words/screens/band.js.
   No rabbit's ever at any of it. They stay at home, where it's quiet */
(D => {
  /* n: its name. the: the same, in the middle of a sentence. d: what it is. tip: how it makes its money. food: what people eat.
     lv: the level it opens at. eve: it's in the evening. loud: somebody has to sit with the nervous rabbits.
     few, most: how many come before anybody's heard of it, and once everybody has. room: as many as there's space for.
     start: what you see as it gets going.
     fee: what it costs before you've chosen anything. eat: how many out of ten buy something to eat, bite: what they spend on it.
     browse: how much they like a stall. price: which ticket.
     acts: who's on. c: what they cost. pull: how many more people they bring */
  D.SHOWS = {
    picnic: {
      n: 'Picnic with the band',
      the: 'the picnic',
      d: 'Rugs, sandwiches and the village band.',
      tip: "People stay for the food, so you don't want to run out.",
      food: 'Sandwiches',
      start: "There are rugs going down all over the grass. The band's warming up. It sounds a lot like the band.",
      pic: 'sell_picnic',
      lv: 9,
      few: 12,
      most: 45,
      room: 80,
      fee: 6,
      eat: 0.95,
      bite: 1.6,
      browse: 0.5,
      price: 'picnic',
      acts: [
        { id: 'band', n: 'The village band', c: 10, pull: 1, d: "Three of them, and a tuba. The £10's for the bus." },
        { id: 'magic', n: 'A magician as well', c: 35, pull: 1.25, d: "He's promised to leave the hat at home." },
        {
          id: 'choir',
          n: 'A choir as well',
          c: 75,
          pull: 1.5,
          d: "There are twenty of them, and they've all got a mum."
        }
      ]
    },
    poetry: {
      n: 'Poetry and pudding',
      the: 'the poetry',
      d: "People read things out, and there's crumble.",
      tip: "It's a quiet one. It doesn't cost much, so it's hard to lose much.",
      food: 'Crumble',
      start: "Everybody's found a chair. They're all being very quiet, in case it's started.",
      pic: 'sell_books',
      lv: 11,
      few: 12,
      most: 42,
      room: 75,
      fee: 8,
      eat: 0.9,
      bite: 1.6,
      browse: 0.4,
      price: 'poetry',
      acts: [
        { id: 'anyone', n: 'Whoever puts a hand up', c: 0, pull: 1, d: 'Anybody can read. Somebody will.' },
        {
          id: 'shelf',
          n: 'A poet from the library',
          c: 25,
          pull: 1.25,
          d: "She's had one printed. It's about a gate."
        },
        {
          id: 'radio',
          n: 'A poet off the radio',
          c: 65,
          pull: 1.5,
          d: "He's been on twice, both times after midnight."
        }
      ]
    },
    music: {
      n: 'Music night',
      the: 'the music night',
      d: 'Like the ones in the village hall, with more room and more sky.',
      tip: "It's the tickets that pay for this one, so it's worth getting somebody good.",
      food: 'Pies',
      start: "The bulbs are on, and somebody's tuning up. Or it's the first song. It's hard to say.",
      pic: 'tune',
      lv: 13,
      eve: 1,
      loud: 1,
      few: 14,
      most: 45,
      room: 85,
      fee: 20,
      eat: 0.6,
      bite: 1.6,
      browse: 0.35,
      price: 'night',
      acts: [
        { id: 'band', n: 'The village band', c: 10, pull: 1, d: "They know four songs. You'll hear them all twice." },
        { id: 'folk', n: 'The folk group from the pub', c: 40, pull: 1.25, d: "They've all got the same beard." },
        {
          id: 'van',
          n: 'A proper band, with a van',
          c: 90,
          pull: 1.5,
          d: "They bring a man whose whole job's the plugs."
        }
      ]
    },
    fair: {
      n: 'Village fair',
      the: 'the fair',
      d: 'Stalls, games, and half the school.',
      tip: "It's cheap to get in, so you want plenty of people and plenty of stalls.",
      food: 'Cakes',
      start: "There's a queue for the ducks already. Keith won't tell anybody which one floats.",
      pic: 'flags',
      lv: 15,
      loud: 1,
      few: 16,
      most: 105,
      room: 150,
      fee: 25,
      eat: 0.7,
      bite: 1.6,
      browse: 1,
      price: 'fair',
      acts: [
        { id: 'ducks', n: 'Hook a duck', c: 10, pull: 1, d: 'Keith made the ducks. One of them floats.' },
        {
          id: 'slide',
          n: 'A big slide as well',
          c: 45,
          pull: 1.25,
          d: "You go down it on a doormat. The grown-ups say it's for the children."
        },
        {
          id: 'round',
          n: 'A roundabout as well',
          c: 95,
          pull: 1.5,
          d: "There's a horse, a swan, and something that might be a pig."
        }
      ]
    },
    dance: {
      n: 'Dancing under the lights',
      the: 'the dancing',
      d: 'The bulbs lit, and everybody in their good shoes.',
      tip: 'It costs the most to put on, and the tickets have to pay for it.',
      food: 'Supper',
      start: "The bulbs are on, and everybody's in their good shoes. They're all looking at the grass.",
      pic: 'moon',
      lv: 17,
      eve: 1,
      loud: 1,
      few: 12,
      most: 40,
      room: 75,
      fee: 45,
      eat: 0.7,
      bite: 1.6,
      browse: 0.3,
      price: 'dance',
      acts: [
        {
          id: 'record',
          n: "Keith's record player",
          c: 15,
          pull: 1,
          d: "He's got both sorts. Slow ones, and the other ones."
        },
        {
          id: 'singer',
          n: 'The village band, and a singer',
          c: 50,
          pull: 1.25,
          d: 'She makes them sound like a much bigger band.'
        },
        {
          id: 'swing',
          n: 'A swing band',
          c: 110,
          pull: 1.5,
          d: "Nine of them, in matching jackets. They'll want feeding."
        }
      ]
    }
  };

  /* what it's doing as you open the gate. stop: it's rained, and it stops in time. shower: there's one on its way */
  D.SHOWSKY = {
    sun: "The sun's out. It's about time.",
    /* the same, for anything that starts in the evening */
    clear: "There isn't a cloud anywhere. It's about time.",
    dry: "It's cloudy, but the clouds are behaving.",
    wet: "It's raining. Everybody who's come has come in wellies.",
    shower: "It's dry, but there's one very dark cloud, and it's coming this way.",
    stop: "It's rained since breakfast. It stops just as you open the gate.",
    snow: "It's snowing. Everybody's wearing everything they've got.",
    cold: "It's so cold you can see everybody talking."
  };

  /* getting ready: one a day, if you fancy it. n: the button. t: what it was like */
  D.SHOWJOBS = {
    sweep: { n: 'Sweep the steps', t: 'A lot of leaves, and one glove. You hang the glove on the rail, in case.' },
    bulbs: { n: 'Put the bulbs up', t: "One of them doesn't work. It's never the one you think." },
    chairs: { n: 'Put the chairs out', t: "No two of them match. They've come out of every kitchen in the village." },
    bunting: { n: 'Put the bunting up', t: "It's all in a knot. It was all in a knot when you put it away." },
    sign: { n: 'Paint the sign', t: "It's got the time on it, and a small carrot in one corner." },
    tables: { n: 'Carry the tables over', t: "They fold up. They fold up when you don't want them to, as well." }
  };

  /* what happens on the day. Three of these each time.
     id: a name for it. k: which of the five it can be at (all of them, if there's nothing here).
     not: whoever's on when it can't happen, because there's no singer, or no guitar.
     wx: 'wet', 'dry' or 'cold'. tent: 1 only if there's a tent, 0 only if there isn't. who: somebody you've got to have met. need: 'food' if there has to be some. eve: 1 for evenings.
     t: what's happened. a: three things you could do. [what you do, how well it goes (1, half or nothing), what comes of it, pounds in or out] */
  D.SNAGS = [
    {
      id: 'rain',
      wx: 'wet',
      tent: 0,
      t: "It's coming down hard now. Nobody's moved yet. They're all looking at you.",
      a: [
        [
          'Get everybody up on the bandstand',
          1,
          'It was built for eight. Nobody could lift their arms to clap, so they stamped.'
        ],
        ["Tell them it'll pass", 0.5, 'It did pass. It went right over the top of everybody first.'],
        ["Carry on as if it isn't", 0, 'You were very brave about it. So was the cake.']
      ]
    },
    {
      id: 'tent',
      wx: 'wet',
      tent: 1,
      t: "It's pouring, and everybody who'd fit is in the tent. It's gone very quiet in there.",
      a: [
        ['Start a song', 1, 'Nobody knew the second verse, so they sang the first one four times.'],
        ['Take the food round again', 0.5, 'Nobody can sing with their mouth full. Nobody minded that.'],
        ['Tell them about the tent', 0, "It's forty feet long, and it came from Rotherham. They know that now."]
      ]
    },
    {
      id: 'urn',
      wx: 'wet',
      t: "The tea's gone a funny colour. It's the rain getting in.",
      a: [
        ['Tip it out and start again', 1, 'Ten minutes later it was proper tea. The spoon stood up in it.'],
        ['Call it herbal', 0.5, 'One man had three cups. He says he can feel it doing him good.'],
        ['Say nothing', 0, 'They said nothing as well. They said it all the way home.']
      ]
    },
    {
      id: 'parking',
      who: 'pemberton',
      t: 'Mr Pemberton has a view about the parking. He would like you to hear all of it.',
      a: [
        ['Put him in charge of it', 1, "He's found an orange jacket. Nobody's ever been parked so straight."],
        [
          'Hear all of it',
          0.5,
          'There were nine points. You missed a good bit, but he went back to his seat a happy man.'
        ],
        ["Say it isn't a good time", 0, 'He stood by the gate with a notebook. Two cars turned round and went home.']
      ]
    },
    {
      id: 'voice',
      k: ['picnic', 'music', 'dance'],
      not: ['band', 'magic', 'folk', 'record'],
      t: "The singer's lost her voice. She's written it down for you.",
      a: [
        [
          'Get everybody to sing it for her',
          1,
          'She conducted. By the end, there were people singing who had only come to walk the dog.'
        ],
        [
          'Make her some honey and lemon',
          0.5,
          'She got through two songs in a whisper. You could hear people chewing.'
        ],
        ['Sing it yourself', 0, "You know about half of it. It wasn't the good half."]
      ]
    },
    {
      id: 'wasp',
      k: ['picnic', 'fair'],
      wx: 'dry',
      need: 'food',
      t: 'A wasp has found the jam.',
      a: [
        [
          'Put a jam jar out for him, a long way off',
          1,
          'He told his whole family about it. Nobody saw any of them again.'
        ],
        ['Flap a tea towel at him', 0.5, 'He went. So did a vase.'],
        ['Ask everybody to keep still', 0, "They all did, for a second. Then the man at the front didn't."]
      ]
    },
    {
      id: 'verses',
      k: ['poetry'],
      t: "The first poem's got nineteen verses. He's on the fourth.",
      a: [
        [
          'Bring the pudding out early',
          1,
          'It got to him at verse six. He stopped for custard, and never found his place again.'
        ],
        ["Clap, as if that's the end", 0.5, 'He took a bow. Then he said, "Part two".'],
        ['Let him get to the end', 0, 'It was about a canal. It was about as long as one, too.']
      ]
    },
    {
      id: 'first',
      k: ['poetry'],
      t: 'Nobody wants to go first.',
      a: [
        [
          'Read out the back of a hay bag',
          1,
          '"Store in a dry place." They gave you a proper clap, and then there was a queue.'
        ],
        [
          'Ask the quietest one there',
          0.5,
          'It was four lines long, and it was lovely. It took ten minutes to get her up there.'
        ],
        ['Wait', 0, 'You could hear the grass.']
      ]
    },
    {
      id: 'rhyme',
      k: ['poetry'],
      t: "Somebody's stuck for a rhyme. They've stopped, halfway through, and they're looking at the sky.",
      a: [
        ['Let everybody have a guess', 1, 'It was "marrow". Keith got it. He was unbearable about it all afternoon.'],
        ['Whisper one', 0.5, 'It rhymed. It did turn a poem about the sea into one about a bus.'],
        ['Start the clapping', 0, 'They sat down. They said they had been nearly there.']
      ]
    },
    {
      id: 'string',
      k: ['music', 'dance'],
      not: ['band', 'singer', 'record'],
      t: "The guitar's got five strings. It came with six.",
      a: [
        [
          "Ask if anybody's got one at home",
          1,
          'A lad ran for it. He was back before the next song, and they let him shake the tambourine.'
        ],
        ["Play the ones that don't need it", 0.5, 'There were three of those. They played them slowly.'],
        ['Use a bit of garden wire', 0, 'It only did the one note, and the note was "boing".']
      ]
    },
    {
      id: 'lights',
      eve: 1,
      t: 'Half the lights have gone out.',
      a: [
        [
          'Hand the torches round',
          1,
          "It looked better than the lights did. They've asked if you'll do it again next time."
        ],
        [
          'Go and wiggle the plug',
          0.5,
          'They came back on. It was the biggest cheer of the night, and all you did was wiggle a plug.'
        ],
        ['Carry on in the dark', 0, 'Somebody sat on a trifle.']
      ]
    },
    {
      id: 'queue',
      k: ['fair', 'music', 'dance'],
      who: 'brenda',
      t: "There's a very long queue for the toilet. There's one toilet.",
      a: [
        [
          'Ask Brenda if they can use hers',
          1,
          "She'd put the good towels out before the first one got there. Everybody's seen her bathroom now."
        ],
        ['Take some food along the queue', 0.5, "They ate it all. It didn't help with the other thing."],
        ["Pretend you haven't seen it", 0, 'Three families went home to use their own, and they stayed there.']
      ]
    },
    {
      id: 'lost',
      k: ['picnic', 'fair'],
      t: "A small boy's lost his mum. He says she's got hair.",
      a: [
        ['Stand him on the bandstand', 1, 'He took a bow. The one running towards him was his mum.'],
        ['Take him round to look for hair', 0.5, 'It took a while. A lot of people have got it.'],
        ['Tell him to wait there', 0, "He waited under the cake table. He was quite happy. His mum wasn't."]
      ]
    },
    {
      id: 'sitting',
      k: ['dance'],
      not: ['record'],
      t: "There's a band, and there are lights, and half the crowd's up dancing. The other half are holding on to their chairs.",
      a: [
        [
          'Get up and dance, however it looks',
          1,
          "It didn't look good. That's what did it. After that, nobody had to worry about theirs."
        ],
        ['Ask for something faster', 0.5, 'Two people got up. One of them was only going for a cup of tea.'],
        ["Tell them it's time to dance", 0, "Nobody's ever danced because somebody told them to."]
      ]
    },
    {
      id: 'slow',
      k: ['dance', 'music'],
      t: "There's an old couple by the hedge. She says they haven't danced since the Jubilee. She doesn't say which one.",
      a: [
        [
          'Ask for something slow and old',
          1,
          'They were up before the second line. Nobody else got up. Nobody wanted to be in the way.'
        ],
        ["Tell them it's never too late", 0.5, 'He said it was, with his knees. Then he had some more pudding.'],
        ['Turn a light on them', 0, 'They went to see if the car was all right.']
      ]
    },
    {
      id: 'oddy',
      k: ['dance', 'music'],
      who: 'farmer',
      t: "Mr Oddy's standing on the other side of the hedge. He's got his good boots on.",
      a: [
        [
          'Take a cup of tea over, and stand there with him',
          1,
          '"Good, that," he said, after a whole song. He stayed till the end.'
        ],
        [
          'Ask him if he wants to dance',
          0.5,
          'He said no, very kindly. Then he went and stood behind a different hedge.'
        ],
        [
          'Shout to him to come and join in',
          0,
          'Everybody turned round to look. When you turned back, there was only a hedge.'
        ]
      ]
    },
    {
      id: 'loud',
      k: ['fair', 'music', 'dance'],
      t: "Somebody two fields away has rung up. They say it's a bit loud.",
      a: [
        ['Ask them over', 1, 'They came in their slippers, with a bottle of something. They were the last to leave.'],
        [
          'Turn it down a bit',
          0.5,
          "That's fair enough. You turned it down, and everybody talked louder to make up for it."
        ],
        ["Say it's nearly finished", 0, "It wasn't. They rang again, and then they rang somebody else."]
      ]
    },
    {
      id: 'roll',
      need: 'food',
      t: "There's one left on the plate, and two people are looking at it.",
      a: [
        ['Cut it in half', 1, 'They sat down and had it together. It turns out they were at school together, too.'],
        ['Leave them to it', 0.5, 'They were very polite about it. While they were being polite, a dog had it.'],
        ["Say it's yours", 0, 'You ate it in front of them. It took a lot of swallowing.']
      ]
    },
    {
      id: 'van',
      k: ['picnic', 'fair'],
      wx: 'dry',
      t: "An ice cream van's turned up. Nobody asked him to.",
      a: [
        ['Ask him to put something in the tin', 1, 'He gave you ten pounds, and one with a flake in.', 10],
        ['Let him stay', 0.5, 'Everybody had one. Nobody had any of yours.'],
        ['Send him away', 0, 'He went, with the music on. Every child there watched him go.']
      ]
    },
    {
      id: 'cold',
      wx: 'cold',
      t: "It's bitter. People have started looking at their cars.",
      a: [
        ['Hand the blankets round', 1, "Everybody had half of somebody else's blanket. They stayed till the end."],
        [
          'Ask for something they can stamp to',
          0.5,
          'It was only to keep warm. From the lane, it sounded like a party.'
        ],
        ["Tell them it's bracing", 0, 'Nobody has ever been warmed up by that word.']
      ]
    },
    {
      id: 'tin',
      t: "There's a tin on the table for the rabbits. Nobody's gone near it.",
      a: [
        [
          'Tell them about one rabbit',
          1,
          'You told them what he has for breakfast. You could hear it going in the tin.',
          6
        ],
        ['Give it a shake', 0.5, 'It sounded like two pennies. It was two pennies.'],
        ['Leave it there, and hope', 0, 'Somebody used it to stop the napkins blowing away.']
      ]
    },
    {
      id: 'words',
      who: 'keith',
      t: 'Keith would like to say a few words.',
      a: [
        [
          'Give him till the kettle boils',
          1,
          'He got as far as his first allotment. Everybody clapped, and they meant it.'
        ],
        ['Let him', 0.5, 'It was about the rabbits, to begin with. Then it was about leeks.'],
        ["Say there isn't time", 0, "He said them anyway, to whoever was next to him. They couldn't get out."]
      ]
    },
    {
      id: 'coconuts',
      k: ['fair'],
      t: "Nobody can knock a coconut off. It's starting to look as if they've been glued.",
      a: [
        [
          "Give a prize to anybody who's hit one",
          1,
          'It cost you £4. There were a lot of very happy bad throwers.',
          -4
        ],
        ['Go and kick the post', 0.5, 'One came down on your foot. It was the biggest cheer of the day.'],
        [
          'Tell them to throw harder',
          0,
          "They did. There's a dent in Keith's barrow now, and he keeps showing it to people."
        ]
      ]
    },
    {
      id: 'sandwich',
      k: ['picnic'],
      need: 'food',
      t: "A dog's had the tuba player's sandwich.",
      a: [
        ['Get him another one', 1, 'It was egg. He played the next song twice as fast.'],
        ['Ask whose dog it is', 0.5, 'Nobody owned up. One man was looking very hard at a tree.'],
        ["Tell him it's only a sandwich", 0, 'He played the rest of the afternoon at you.']
      ]
    }
  ];

  /* how it went, all in all */
  D.SHOWBYE = {
    great: [
      'Nobody wanted to go home. In the end you had to pack up round them.',
      "Somebody's asked you when the next one is. They'd got their diary out."
    ],
    good: [
      'It went well. Some of them stayed behind and helped you tidy up.',
      "Everybody took their rubbish home. That's how you can tell."
    ],
    poor: ['It had its moments. There were two of them.', 'Nobody complained. Nobody said very much at all.'],
    wet: [
      "You'll be wringing out the bunting till Tuesday.",
      'The grass is all footprints, and the footprints are all puddles.'
    ]
  };

  /* why it went the way it did. {x} is a number, {act} is who was on */
  D.SHOWWHY = {
    wet: "It rained, and there wasn't a tent. Most people took one look out of the window.",
    tent: "It rained, and hardly anybody minded. That's what the tent was for.",
    shower: 'There was a shower halfway through, and a few went home with it.',
    stop: "It stopped raining just in time. Some people had already decided it wouldn't.",
    cold: 'It was cold, and that kept a few of them at home.',
    spare: "You had a tent, and you didn't need it.",
    short: 'The food ran out. {x} of them went home hungry.',
    over: 'There was food left for {x}.',
    none: 'There was nothing to eat, and people asked.',
    dear: 'Some of them read the price on the gate and turned round.',
    cheap: "They'd have paid a bit more to get in.",
    same: 'It was the same as last time, so a few gave it a miss.',
    posters: "People kept saying they'd seen the poster.",
    act: 'A lot of them had come for {act}.',
    nice: 'Everybody said how nice it all looked.',
    bare: "It looked a bit bare. There wasn't much put up.",
    stalls: "There weren't enough people to keep the stalls busy.",
    trust: "Some people aren't sure about the rescue at the moment, and they stayed away.",
    late: 'You were late opening up, and a few gave up waiting.'
  };

  /* who you thank first. n: the button, small: what it does, t: what they say. {act} is who was on */
  D.SHOWTHANK = {
    act: {
      n: '{act}',
      small: "They'll come for less next time",
      t: "Nobody ever remembers to thank the act. They'll do it for a bit less next time."
    },
    help: {
      n: 'Everybody who helped',
      small: "It'll cheer them up",
      t: 'They all said it was nothing. They were very pleased.'
    },
    all: {
      n: 'Everybody who came',
      small: "They'll tell somebody",
      t: "You stood at the gate and thanked every one of them. They'll tell somebody about that."
    }
  };

  /* ---------- the wedding ----------
     Two people who were only walking past. What they'd like is in what they say at the gate, and it's written on the box when it comes.
     like: the one they'd have picked. n: what it is. t: how it goes on the day */
  Object.assign(D.PEOPLE, {
    josie: {
      n: 'Josie and Amir',
      skin: 'a',
      hair: 'ginger',
      top: 'green',
      style: 'long',
      with: { n: '', skin: 'c', hair: 'black', top: 'navy', style: 'short', glasses: 1 }
    }
  });

  /* they turn up a few days after it's finished. wed: 1 is yes, and -1 is no. If it's no they leave their number, so you can still ring */
  D.BEATS.push({
    id: 'wed',
    now: 1,
    own: 'band',
    c: (g, S) => S.wedDue(g),
    who: 'josie',
    title: 'Two people going past',
    why: 'They saw the bandstand from the lane',
    say: [
      "Hello. We're Josie and Amir. We were only going past.",
      "We've been looking for somewhere to get married. The last place had a fountain, and a man who shouted.",
      'Is that a bandstand?'
    ],
    opts: [
      {
        tone: 'kind',
        you: 'It is. Would you like to get married on it?',
        small: "You do it up for them, and they'll pay you a bit",
        them: [
          "Could we? Really? We'd only want something small.",
          [0, 'Josie would like sunflowers. Amir sneezes at them, but says he can manage one day.'],
          'We met in a power cut, so not too many lights. And Nan has to be able to see everybody.',
          "We'll send it all over in some boxes. You put it wherever you think."
        ],
        fx: { wed: 1, trust: 0.05 }
      },
      {
        tone: 'funny',
        you: "It's only ever had a tuba on it. You'd be a step up.",
        small: "You do it up for them, and they'll pay you a bit",
        them: [
          "We're not as loud, either.",
          [0, "They've forgotten you're there for a minute. They're looking at it."],
          'Josie wants sunflowers. We met in a power cut, so not too many lights. And Nan has to be able to see everybody.',
          "We'll send it all over in some boxes. You put it wherever you think."
        ],
        fx: { wed: 1, trust: 0.05 }
      },
      {
        tone: 'no',
        you: "I'm sorry. I've got all I can manage just now.",
        small: 'They leave their number, in case',
        them: [
          'No, of course you have. Look at it all.',
          "We'll leave our number on the gate, in case. It's a lovely bandstand."
        ],
        fx: { wed: -1 }
      }
    ],
    end: ''
  });

  D.WED = {
    note: "It's all in here. Sunflowers if there are any, please, and not too many lights. Nan has to be able to see everybody. We trust you. J and A",
    /* if you said no, and rang them up later on */
    ring: {
      say: [
        "Hello? Oh! It's the bandstand!",
        [0, 'You can hear somebody in the background asking which bandstand. As if there were two.'],
        "Is it still all right? We've looked at a barn since. There was an owl in it, and it didn't like us."
      ],
      opts: [
        {
          you: 'Yes. Come and get married on it.',
          them: [
            "Amir! They've said yes! No, the BANDSTAND!",
            [0, 'Josie would still like sunflowers. Amir still sneezes at them.'],
            "We met in a power cut, so not too many lights. And Nan has to be able to see everybody. We'll send it all over in some boxes."
          ]
        },
        {
          you: 'I only wondered how you were getting on.',
          them: ["Oh. That's kind. We're all right.", "It's still a lovely bandstand. You know where we are."]
        }
      ]
    },
    /* when you've done it up. The first one's always said, and then it's one of the others: it's tomorrow, or it's today */
    did: [
      'That took you forty minutes. Most of it was getting into the boxes.',
      "It's tomorrow, at half past five.",
      "They'll be here at half past five."
    ],
    set: {
      flowers: {
        q: 'What goes round the bandstand?',
        l: [
          {
            id: 'sun',
            n: 'Sunflowers',
            like: 1,
            t: "Josie's got a sunflower behind one ear. Amir's sneezed twice, and you've never seen anybody so happy."
          },
          { id: 'rose', n: 'Roses', t: "Josie asks what the flowers are called. You say roses. It's been a long day." },
          {
            id: 'hedge',
            n: "Whatever's in the hedge",
            t: 'You picked every bit of it yourself. A butterfly came with it, and stayed for the whole thing.'
          }
        ]
      },
      chairs: {
        q: 'Where does everybody sit?',
        l: [
          {
            id: 'rows',
            n: 'In rows',
            t: "Amir's nan can't see, so the front row's turned round to face her. That's better."
          },
          {
            id: 'round',
            n: 'All the way round',
            like: 1,
            t: "Amir's nan can see everybody. She's telling the man next to her who they all are. He's one of them."
          },
          {
            id: 'bales',
            n: 'On hay bales',
            t: "There's hay on everybody's good clothes. Amir's nan says it takes her back."
          }
        ]
      },
      lights: {
        q: "And when it's dark?",
        l: [
          {
            id: 'bulbs',
            n: 'All the bulbs',
            t: "It's very bright. In every photo there's somebody with their eyes shut."
          },
          {
            id: 'colour',
            n: 'Coloured ones',
            t: "Everybody's green, and then everybody's pink. Amir's nan says the pink suits her."
          },
          {
            id: 'jars',
            n: 'Candles in jam jars',
            like: 1,
            t: "There's a candle in every jar you own. Josie says it's just like the power cut."
          }
        ]
      }
    },
    /* Brenda, if you didn't get round to it */
    brenda: "Brenda's been over and done it herself. There's a lot of purple. It's actually very nice.",
    start: "Everybody's here by five. Some of them have brought their own chairs, in case.",
    wet: "It's raining, and nobody's mentioned it. There are nine people under one umbrella.",
    band: 'The village band know four songs. One of them is nearly a wedding march.',
    vows: "They've written their own words. Josie's lost hers, so Amir reads out both.",
    ask: "Then there's the bit where they ask if anybody minds. A sheep does, two fields away. Everybody else is fine.",
    done: "And that's it. They're married, on your bandstand.",
    keith: "Keith isn't crying. It's his knee.",
    bye: [
      "We can't pay you what it was worth. There's £60 in there, and Nan's put a fruit cake in.",
      "The man at the last place shouted at us. I just keep thinking about that. Nobody's shouted all day."
    ]
  };

  /* ---------- the picnic for everybody you've found ----------
     Once a year. They leave the rabbits at home, and bring the photos. news: what they say about their own */
  D.REUNION = {
    n: 'The reunion picnic',
    the: 'the reunion picnic',
    d: "Everybody you've ever found, back for an afternoon.",
    why: "It's once a year, and it's free to come. The rabbits stay at home, and they bring photos.",
    start: [
      "They've come from all over. Everybody's got a photo, and everybody thinks theirs is the best one.",
      "Brenda's put up a washing line for the photos, and she's brought her own pegs."
    ],
    wet: "It's raining, and nobody's gone home. Somebody's put a sandwich bag over every photo.",
    line: 'Tap a photo.',
    news: [
      "{n}'s got {p} own chair now. Nobody gave it to {h}.",
      "That's {n} asleep in the clean washing. It isn't clean now.",
      'We bought {h} a tunnel. {S} likes the box it came in.',
      "It's a bit blurred. {n}'s always a bit blurred.",
      'There used to be a corner on that rug.',
      'We take turns lying on the kitchen floor. {n} says when we can get up.',
      "Somebody said they didn't want a rabbit. That's their hand. That's their other hand.",
      "{n}'s got {p} winter coat on there. We're still finding the summer one.",
      "We did up the spare room for {h}. {S}'s done the skirting board again since.",
      'Nobody in our house can open a bag of salad quietly enough.',
      "That's {h} yawning. It took us four months to get that.",
      "{S} was scared of everything when {s} came. That's {h}, on top of the hoover.",
      "We've moved house. It wasn't only for {n}. It was mostly for {n}.",
      "The vet says {s}'s perfect. We could've told her that.",
      "That's {n} in the wrapping paper. We never did find out whose present it was.",
      "{n} gets a story every night. That's nine books so far, and {s}'s eaten one.",
      "{n}'s got a birthday now. It's the day you rang up and said yes.",
      "We sent this one to the neighbours. They've asked us where we got {h}.",
      "The two of them wash each other's ears while we watch the telly. It's better than the telly.",
      '{S} thumped at the doorbell every day till we took it down.',
      "That's the garden. It used to have grass in it. {n}'s got plans.",
      '{S} knows the sound of my key in the door. I never knew it had one.',
      "We only came in to ask. That's what we tell people. We only went in to ask.",
      "That's {n} the first night, behind the sofa. And that's {n} now, on it."
    ],
    end: [
      "Somebody's made a cake shaped like a rabbit. Nobody can bring themselves to cut it.",
      "They've left you the photos. The office wall's going to need to be bigger."
    ]
  };
})((globalThis.LD = globalThis.LD || {}));
