/* The stall by the gate: who comes, what they say, how they haggle, the small things that happen, the notes in the honesty box, and the police.
   What it costs is in words/places.js. The rules are in js/gatestall.js, and the buttons and small messages are in words/screens/gatestall.js.
   Change anything between the quote marks. {thing} is what's being bought ("two cupcakes"), {the} the same with "the", and {p} is the money.
   A line is something they say, or [who, line]. 0 is the storyteller */
(D => {
  Object.assign(D.PEOPLE, {
    cop: {
      n: 'PC Dunnock',
      skin: 'c',
      hair: 'auburn',
      top: 'navy',
      style: 'bun',
      on: { legs: 'work:navy', feet: 'boots:black' }
    },
    pence: { n: 'A boy with 14p', skin: 'b', hair: 'ginger', top: 'blue', style: 'short', kid: 1 },
    lead: { n: 'Somebody with a lead', skin: 'd', hair: 'brown', top: 'yellow', style: 'curly' },
    fifty: { n: 'A man with a big wallet', skin: 'c', hair: 'grey', top: 'suit', style: 'short', glasses: 1 },
    queue: { n: 'A woman looking up the road', skin: 'a', hair: 'black', top: 'red', style: 'long' },
    returns: { n: 'A man with a kettle', skin: 'd', hair: 'black', top: 'green', style: 'curly', glasses: 1 },
    asker: { n: 'A man in a good mood', skin: 'b', hair: 'blonde', top: 'blue', style: 'short', beard: 1 },
    mine: { n: 'A man who knows that thing', skin: 'a', hair: 'white', top: 'cream', style: 'short', glasses: 1 },
    two: {
      n: 'Two people at once',
      skin: 'c',
      hair: 'purple',
      top: 'yellow',
      style: 'bob',
      with: { n: '', skin: 'a', hair: 'brown', top: 'red', style: 'short', beard: 1 }
    }
  });

  /* ---------- odds and ends that people leave by the gate. w is about what they're worth ----------
     Only ever add to the end of this list: saved rescues know them by their number */
  D.ODDS = [
    { k: 'goose', n: 'a lamp shaped like a goose', w: 7.5 },
    { k: 'kettle', n: 'a kettle, slightly haunted', w: 7 },
    { k: 'photo', n: 'a signed photo of nobody', w: 4 },
    { k: 'teapot', n: 'a left-handed teapot', w: 6.5 },
    { k: 'soup', n: 'a painting of some soup', w: 9 },
    { k: 'ship', n: 'a ship in a jar', w: 9 },
    { k: 'buttons', n: 'a tin of buttons', w: 4 },
    { k: 'gnome', n: 'a garden gnome, asleep', w: 7.5 },
    { k: 'clock', n: 'a clock that runs backwards', w: 8 },
    { k: 'toast', n: 'a cushion shaped like toast', w: 6 },
    { k: 'trumpet', n: 'a trumpet, no puff left', w: 10 },
    { k: 'bell', n: 'a doorbell that moos', w: 7 },
    { k: 'marbles', n: 'a jar of marbles', w: 5 },
    { k: 'gravel', n: 'a book about gravel', w: 3.5 },
    { k: 'towel', n: 'a tea towel of Wales', w: 3.5 },
    { k: 'ladder', n: 'a very small ladder', w: 6 },
    { k: 'trophy', n: "somebody's bowling trophy", w: 5 },
    { k: 'saucers', n: 'some odd saucers', w: 4.5 },
    { k: 'hinge', n: 'a very good hinge', w: 5 }
  ];
  /* one of them, and more than one. More than one goes in a box or a bag, so that "it" is always right in what people say */
  D.GOODN = {
    cup: ['a cupcake', 'a box of {n} cupcakes'],
    slice: ['a slice of flapjack', 'a bag of {n} flapjacks'],
    whole: ['a carrot cake', 'a box of {n} carrot cakes'],
    card: ['a card', 'a packet of {n} cards'],
    pot: ['a painted pot', 'a box of {n} painted pots'],
    flags: ['a string of bunting', 'a bag of bunting'],
    herb: ['a pot of herbs', 'a tray of {n} herbs'],
    bag: ['a bag of greens', 'a box of {n} bags of greens'],
    toy: ['a rabbit toy', 'a bag of {n} rabbit toys']
  };

  /* ---------- the eight regulars ----------
     like: what they're after. odd: any of the donated things. worst: whatever came out wrong. book: what you write in your notebook once you know
     way: how they haggle. hurt offers half and looks sad, up offers more than you asked, swap has something other than money
     buy: said with the money in their hand. open, near, mid, far: haggling, and how close they are. yes, gone: how it ends. sore: the next time, if you pushed too hard
     story: a bit at a time, when you've got what they like. a: what you can say back. by: a later bit that depends on which you picked, counting from 0
     asks: something they'd like making. late: when it isn't ready. got: the note, if they take it from the box. notes: what they leave in the honesty box */
  D.REGS = {
    ode: {
      like: 'card',
      book: "Mrs Ode. Cards. Holds each one at arm's length, and tells you which side it's better from.",
      buy: [
        "I'll take {thing}. No bag. I didn't come here to be given a bag.",
        "{p}. Quite right. I've got it ready, because I read the label.",
        "That's nicely done. I don't say it often, so you might write it down.",
        'I walked past twice, to see if I still wanted it. I do.'
      ],
      open: [
        "It says {p}. I can see that it says {p}. I'm asking what you say.",
        "I'll be frank with you. I'd thought of a smaller number.",
        "I've been coming past this gate for years. I'd have thought there'd be something off for that."
      ],
      near: [
        "I haven't put it down, you'll notice.",
        "I've already decided where it's going. I shouldn't have told you that."
      ],
      mid: [
        'I expect we could each give a little.',
        "There's a number between yours and mine. I'm sure we could both find it."
      ],
      far: [
        "I've got one like it at home, now that I think.",
        "I'll leave it, then. I've lived this long without one."
      ],
      yes: ['There. That was quite painless.', "Good. I'd have been cross with both of us."],
      gone: "I'll bid you good morning. It's a pity. It would've suited the hall.",
      sore: "I'm not a person who holds things against people. I've only mentioned it to four.",
      story: [
        {
          t: ['I took the school photographs round here for thirty-one years. I know this whole village by its fringe.']
        },
        {
          t: [
            "There was one boy who wouldn't smile. Every year, the same face. I tried the puppet. I tried falling off the stool.",
            "He said, 'Are you all right, miss?' I've still got the bruise."
          ]
        },
        {
          t: [
            "He's the postman now, that boy. He's grown a beard, so nobody can tell whether he's smiling or not.",
            "I can. He isn't."
          ]
        },
        {
          t: [
            "I've found all six of his photographs in a drawer. I thought I'd post them to him, in a card. What would you put inside?"
          ],
          a: [
            [
              'kind',
              '"You looked as if you were thinking."',
              "He was. It was always the same thought. It was 'when can I go'. I'll put that, though. It's true enough."
            ],
            [
              'funny',
              '"Say sausages."',
              "Thirty-one years of saying that, and it's the first time I've ever thought of writing it down."
            ],
            [
              'blunt',
              'Nothing. Just the photos.',
              "Just the photographs. Yes. He'd hate a fuss. He'd hate it six times."
            ]
          ]
        },
        {
          t: [
            "He came to the door with a parcel this morning. He didn't say a word. He pointed at his beard, and then he smiled.",
            "All those teeth. Twenty years late, and I was in my slippers with no camera. I find I don't mind."
          ]
        }
      ],
      asks: [
        {
          k: 'card',
          say: [
            "There's a christening. I need a card, and the ones in the shop have all got a stork on. Could you make me one?"
          ],
          yes: 'Thank you. No stork.',
          no: 'Quite all right. I can always cut the stork out.',
          take: ["No stork. You remembered. It'll look very well on the shelf."]
        },
        {
          k: 'pot',
          say: [
            "I need a pot, for something I've grown from a pip. I don't know what it is. Would you paint one for me?"
          ],
          yes: "Nothing too cheerful. We don't know yet that it's good news.",
          no: "Never mind. It's happy enough in the jug.",
          take: ["That's exactly right. It's put out another leaf, so we'll know soon. I think it's a lemon."]
        }
      ],
      late: "I'm not chasing you about {the}. I'm only standing here, thinking about it, near you.",
      got: "I found what I asked you for on the table, so I've taken it. It's better than I asked for. Mrs Ode",
      notes: [
        "Taken: {thing}. Left: {p}. Your tablecloth wants pulling down on the left. I've done it. Mrs Ode",
        '{thing}, {p}. I put the stone back on top of the bags where it was. Mrs Ode',
        "I've taken {thing}. I had a five pound note, so I went home for change. Mrs Ode"
      ]
    },

    lund: {
      worst: 1,
      book: 'Mr Lund. The ones that went wrong. He says nobody else will have them, and that they know.',
      buy: [
        "I'll have {thing}. It isn't perfect, is it? No. That's the one, then.",
        "Is this {p}? You could ask more. I won't tell anybody I said that.",
        "I wasn't going to stop. Then it looked at me.",
        "It's a nice day for buying {thing}. Or it might be, later on."
      ],
      open: [
        "I don't suppose there's a bit off, for the way it leans?",
        "I'm not good at this. Am I meant to say a number? I'd thought of a smaller one.",
        "It's very fair, really. I only wondered."
      ],
      near: [
        "I'd hate to leave it here. It's going to rain, or it isn't.",
        "Oh dear. I've started to think of it as mine."
      ],
      mid: [
        'Would the middle be all right? I like the middle.',
        "I could go up a bit. I've got the money. I've just got it in the other pocket."
      ],
      far: [
        "It's all right. I'll come and visit it.",
        "I won't, then. It's not the price. It's a little bit the price."
      ],
      yes: ["Oh, good. That's a weight off.", "Thank you. I'll carry it flat, or whichever way it goes."],
      gone: "I'll go the long way home, and think about it.",
      sore: 'I did think about it, on the way home last time. I went home three different ways.',
      story: [
        { t: ['I always buy the bent one. Nobody else will, and I think it knows.'] },
        {
          t: [
            "I've a shelf for them at home. It isn't straight either. I put it up myself.",
            "They've all slid down to one end. They look as if they're talking."
          ]
        },
        {
          t: [
            'My wife made pots. Not one of them ever stood up. She used to say they were having a rest.',
            "Forty years of soup, out of bowls you couldn't put down. We never once let it go cold."
          ]
        },
        {
          t: ["I've found the last pot she made. She never got round to painting it. Do you think I ought to?"],
          a: [
            [
              'kind',
              "Leave it. It's how she left it.",
              "Yes. I'd thought that. I think I wanted somebody else to say it."
            ],
            ['funny', 'What does the shelf think?', "I asked them. They've gone very quiet, down at that end."],
            ['blunt', 'Paint it. Pots like to be used.', "She'd have said that. She'd have said it louder."]
          ]
        },
        {
          t: [
            "I've joined the pottery class at the hall, on a Tuesday. I was the only one there under a hundred.",
            'The teacher came round and said that mine was leaning. I said, "Thank you very much."'
          ]
        }
      ],
      asks: [
        {
          k: 'herb',
          say: [
            "Could you do me a pot of herbs? I'm having a friend round for soup, and I'd like there to be something green in it on purpose."
          ],
          yes: "That's kind. I'll tell the soup.",
          no: "That's all right. We'll have it as it comes.",
          take: ["Oh, that's lovely. It's leaning a bit towards the light. So would I."]
        },
        {
          k: 'pot',
          say: [
            "If you're making any pots, could you put one by for me? It doesn't matter how it turns out. I'd sooner it didn't."
          ],
          yes: "Take your time. Don't take too much care.",
          no: "Not to worry. There's one at home that needs the company, but it's used to waiting.",
          take: ["Look at that. It's perfect. Oh, I am sorry. It is, though."]
        }
      ],
      late: "No rush on {the}, love. I've told him it's coming. He's stood by the door, but he likes it by the door.",
      got: 'The thing I asked for was on the table with my name on it. I had a bit of a moment, and then I put the money in. Mr Lund',
      notes: [
        "I've taken {thing}. {p}. I hope it'll like it at mine. Mr Lund",
        '{p} for {thing}. It started raining while I was here, so I stood under your tree and we had a nice time. Mr Lund',
        "I came to look, and I've come away with {thing}. {p}. It happens every time. Mr Lund"
      ]
    },

    fern: {
      like: 'cup',
      book: 'Fern. Cupcakes, icing first. Never quite got the right change.',
      buy: [
        "Can I have {thing}? I've got... hang on. That's a button. Hang on. There!",
        "{p}! I've got {p}! I've actually got it!",
        "I said I'd only look. I'm looking. OK, I'm buying.",
        "Is that one {thing}? It's so good. I'm going to eat it here and then act normal."
      ],
      open: [
        "So I've got some money, but it's not {p}. It's quite near {p}. In a way.",
        "Is there a price for somebody who's really nice about it?",
        'What would it be if I sang?'
      ],
      near: [
        "Wait, there's another pocket. There's ALWAYS another pocket.",
        "I'm not leaving without it. I should've said that in my head."
      ],
      mid: ["If you come down a bit, I'll check my other shoe.", 'OK, what about the middle? I can do the middle!'],
      far: [
        "I'd have to walk home. It's OK. It's only an hour.",
        'Maybe next week. I get paid next week. Sort of paid.'
      ],
      yes: ["Yes!! You're the best stall. You're the only stall, but still.", "Yay! I'm going to tell everybody!"],
      gone: "It's fine! I'm not sad! This is my normal face!",
      sore: "Hi! It's me! We're friends again, aren't we? I had a whole talk with you about it in the shower.",
      story: [
        { t: ["I've joined a band! There's three of us. We all turned up with a tambourine."] },
        { t: ['We needed a name, so we had a vote. It was one each.', "So we're called The Wasps Lemonade Kevin."] },
        {
          t: ["Our first gig's at my nan's. She wants to know how long it goes on for. What do I tell her?"],
          a: [
            [
              'kind',
              'As long as she likes.',
              "She said that! She said, 'As long as you like, love, I'll be in the garden.'"
            ],
            [
              'funny',
              'Until the biscuits run out.',
              "That's about four songs. We've got two. We'll have to eat slower."
            ],
            ['blunt', 'Have you got any tunes?', "We've got a LOT of tambourine."]
          ]
        },
        {
          t: [
            'Nan cried. I thought we were in trouble. Then she went to the sideboard and got out a tambourine.',
            "She's had it since before my mum was born. So there's four of us now, and she's the best one."
          ]
        },
        {
          t: [
            'We played at the café! Four people clapped. Three of them were us, but Maureen had to put a tray down to do it.',
            "Nan's asked about a tour."
          ]
        }
      ],
      asks: [
        {
          k: 'cup',
          say: [
            "We've got band practice, and it's my turn to bring something. Could you do some cupcakes? I'll tell them I made them. No, I won't. I'll tell them it was you."
          ],
          yes: "You're a hero! With sprinkles, if there's sprinkles!",
          no: "That's OK! I'll do toast. I'm good at toast.",
          take: ["Look at them! Nobody's going to be able to hold a tambourine. This is the best day."]
        },
        {
          k: 'flags',
          say: ["Is there any way you could do some bunting? It's for the gig. At the moment our stage is a rug."],
          yes: "Thank you! It's going to look like a really famous rug.",
          no: "OK! The rug's still good.",
          take: ["It's PERFECT. Nan's going to want it left up."]
        }
      ],
      late: "Is {the} ready? I'm not hurrying you. I've come to have a look at somebody not being hurried.",
      got: 'MY THING IS HERE!! you made it!! ive put the money in and also a drawing. Fern',
      notes: [
        'i took {thing}!! i put in {p}. one of the 10ps is a bit bent but its real. Fern',
        '{thing}! {p}! nobody was here so i said thank you to a rabbit. Fern',
        'i had to go home for the money but i left my scarf so youd know id come back. got {thing}. {p}. Fern x'
      ]
    },

    twelve: {
      like: 'slice',
      book: "Number 12. Flapjack. Won't say what they're called. It's on the door.",
      buy: [
        "Number 12 will have {thing}. Number 12's got the right money.",
        "That's {p}, is it? Number 12's paid more for less.",
        "{thing}, please. It's for Number 12. That's me.",
        "Number 12's had a look at the others. It's this one."
      ],
      open: [
        'Number 12 had {p} in mind. Then Number 12 looked at it again.',
        'Would there be anything off for a neighbour?',
        "Number 12's not being awkward. Number 12's just asking."
      ],
      near: [
        "Number 12's got the kettle on for this. It'd be a waste of a kettle.",
        "It's in the bag now. It'd only have to come out again."
      ],
      mid: [
        'Number 12 could go up, if you could come down.',
        "How about the middle? The middle's where Number 12 lives, more or less. Between 10 and 14."
      ],
      far: [
        "Number 12's got a tin at home with something in it.",
        "Number 12 will be getting back, then. It isn't far."
      ],
      yes: ['Done. Number 12 shakes on that.', "That's very neighbourly."],
      gone: "Number 12's gone. You can still see me, but I've gone.",
      sore: "Number 12 nearly didn't come. Then Number 12 thought, it's only over the road.",
      story: [
        {
          t: [
            'Number 12 was here before the numbers were. They came round with a box of them, and everybody had to have one.',
            "There was a 7 in there as well. You don't always get what you want."
          ]
        },
        { t: ["Number 14's had their hedge cut into a swan. Number 12's been told that it's a swan."] },
        {
          t: [
            "Number 14's going away for a week. They've asked Number 12 to keep the swan watered. What should Number 12 do?"
          ],
          a: [
            [
              'kind',
              "Water it. They'd do the same for you.",
              "Would they? Number 12's only got a drainpipe. But they might."
            ],
            ['funny', 'Throw it some bread.', "Number 12's going to. Number 12 won't be able to help it."],
            ['blunt', "Say no, if you'd rather not.", "Number 12's never tried that. Number 12 will let you know."]
          ]
        },
        {
          by: 2,
          t: [
            [
              "Number 12's been over with the can every night. There's a bird nesting in the swan. A small one. Number 12's been telling it the news."
            ],
            [
              "Number 12 threw the bread. Forty sparrows came. They've eaten half a wing.",
              'Number 12 has balanced it up with the kitchen scissors.'
            ],
            [
              "Number 12 said no. Then it didn't rain for four days, and Number 12 went over in the dark and did it anyway."
            ]
          ]
        },
        {
          t: [
            "Number 14's back. They asked Number 12 in for tea. They're called Jean, it turns out.",
            "Jean said, 'And what do they call you?' Nobody's asked that since the numbers.",
            "So Number 12 told her. You'd have to ask Jean."
          ]
        }
      ],
      asks: [
        {
          k: 'slice',
          say: ["Number 12's having somebody round. That's not happened before. Would you do some flapjack?"],
          yes: 'Right. Number 12 had better find a second cup.',
          no: "Fair enough. There's a tin.",
          take: ["That's the business. Number 12's put a cloth on the table and everything."]
        },
        {
          k: 'pot',
          say: ["Number 12's got a step with nothing on it. Could you paint a pot? With a 12 on, or without."],
          yes: "Any colour. Number 12's door is blue, if that helps.",
          no: "It's all right. It's a good step as it is.",
          take: ["That's going on the step. People will be able to say, 'the one with the pot'."]
        }
      ],
      late: "Number 12 hasn't said a word about {the}. Number 12 thought you'd like to know that.",
      got: "Number 12's got what Number 12 asked for. Number 12 is very pleased. Money's in the box.",
      notes: [
        'Number 12 has had {thing}. {p}, all there. Number 12 counted it in front of a rabbit.',
        "{thing}. {p}. Number 12 couldn't see anybody, but could hear chewing.",
        'Number 12 was here at ten past. {thing} taken, {p} left. If anybody asks, it was Number 12.'
      ]
    },

    gavin: {
      odd: 1,
      if: (g, S) => S.rang(g, 'gavin1') >= 0,
      way: 'hurt',
      book: 'Gavin. Odds and ends, for his mum. Offers half, looks sorry about it, and pays anyway.',
      buy: [
        "Hi! It's Gavin! Off the phone! I'm taller than I sound. Can I have {thing}?",
        "Is it all right if I just buy it? I don't think I can do the other bit today.",
        "{p}. That's fine. That's a really good price. You should do this for a living.",
        "I'd like {thing}, please. I've not got a script for this. That's all I've got."
      ],
      open: [
        "Could it be half? You can say no. I'd say no. Sorry.",
        'They taught us to ask for half. It was in the training. I feel awful.',
        "What if it was... half? I'm only asking. I'll go red whatever you say."
      ],
      near: [
        "No, no, you're right. I shouldn't have asked. I'll pay it all.",
        "I'd have paid the whole lot. I don't know why I said that out loud."
      ],
      mid: [
        'The middle would be amazing. Is the middle OK?',
        "They always said, 'meet the customer halfway'. I've never been the customer."
      ],
      far: ["It's fine. She doesn't know I was getting it.", "I'll tell her it was gone."],
      yes: [
        "Oh, brilliant. She's going to say she doesn't want it. She'll love it.",
        'Thank you! Nobody ever says yes to me!'
      ],
      gone: "OK. Bye, then. Bye. I'll let you put the phone down. Sorry. Habit.",
      sore: "Hi. I wasn't sure if I was allowed back. I walked past four times.",
      story: [
        {
          t: [
            "It's for my mum's birthday. She says she doesn't want anything.",
            "She's got a list of the things she doesn't want."
          ]
        },
        {
          t: [
            "I gave my mum the last one. She said 'Ooh'. Then she said 'What is it?'",
            "That's two things she's said. She normally does one."
          ]
        },
        {
          t: [
            "Mum's cleared a shelf. She says it's so she can dust it. I think it's for the things I get her. Should I say something?"
          ],
          a: [
            ['kind', 'Just keep filling it.', "Yeah. I think that's the best thing to do with a shelf."],
            ['funny', 'Offer her a quote for a second one.', "I nearly did! It's really hard to switch off!"],
            ['blunt', "She's telling you she likes them, Gavin.", 'Is that what that is? There ought to be a leaflet.']
          ]
        },
        {
          t: [
            "She's put them all in a row, with little labels. Every one of them says 'From Gavin'.",
            "I'm the only one who goes round there. She just likes having it written down."
          ]
        },
        {
          t: [
            "She came with me today! She's in the car. She says I'm to say thank you, and that she doesn't want anything.",
            [0, "There's a hand at the car window. It's pointing at something on your table."]
          ]
        }
      ],
      asks: [
        {
          k: 'whole',
          say: [
            "Is there any chance of a carrot cake? It's for my mum. She said, 'Don't you dare get me a cake.' So I've got to get her a cake."
          ],
          yes: "Oh, thank you. She'll be furious. She'll have two bits.",
          no: "That's fine! She did say not to.",
          take: ["Wow. She's going to say it's too big, and then ask me what I'm looking at."]
        },
        {
          k: 'card',
          say: ['Could you do a card? The shop ones all rhyme, and my mum reads them out in a voice.'],
          yes: 'Nothing that rhymes. Thank you.',
          no: "OK. I'll cut the poem off one.",
          take: ["That's perfect. There isn't one rhyme on it. I've checked the back."]
        }
      ],
      late: "Hi. It's about {the}. There's no rush at all. Sorry. I shouldn't have said 'about'.",
      got: "Hi! It's Gavin! I found the thing I asked for! I've put the money in and had a look round for somebody to thank. There's a rabbit. I've thanked them.",
      notes: [
        "Hi, it's Gavin. I've taken {thing} and I've put {p} in. Is that right? I've waited ten minutes in case it wasn't.",
        'Hi, Gavin again. {thing}, {p}. There was a queue behind me so I got flustered. It was a pigeon.',
        "{p} for {thing}. Thank you for shopping with me. That's the wrong way round. Sorry. Gavin"
      ]
    },

    maureen: {
      like: 'flags',
      if: g => g.beats.maureen,
      way: 'up',
      book: "Maureen. Bunting, by the yard. Won't pay what it says. Has to pay more.",
      buy: [
        "I'll have {thing}, duck, and I'm not having any change, so don't start.",
        "Is that all it is? {p}? I've had teabags dearer than that.",
        "I've left the café with a lad who's come in to read the meter. Quick, give us {thing}.",
        "Go on, wrap it up. Don't wrap it up. I've got a pocket."
      ],
      open: [
        "How much? For that? Duck, that's never {p}. I'm giving you more, and that's the end of it.",
        "I'm not paying {p}. I'd be ashamed to. It's for the rabbits. What about this much?",
        "You've put the wrong price on this. You have. It's far too cheap, and I'm not moving until you put it up."
      ],
      yes: [
        "There. That's me told. That's you told, I mean.",
        'You drive a hard bargain, duck, and in the wrong direction.'
      ],
      story: [
        {
          t: [
            "It's the café's birthday coming up, duck, only I don't know how old it is. The last owner wrote it on the wall, and I went and papered over it."
          ]
        },
        { t: ["I've had a corner of that wallpaper up. There's more wallpaper under it.", "There's boats on it."] },
        {
          t: [
            "I'm down to the fourth layer. I've had to put a sign on the door. 'Sorry about the wall. Pies as normal.'"
          ]
        },
        {
          t: [
            "I've found it, duck! It was behind the boats. That café's older than me and my brother put together. What do I do for candles?"
          ],
          a: [
            ['kind', 'One big one.', "One big one. And everybody has a blow. Oh, that's nice, that is."],
            ['funny', 'Ring the fire brigade first.', "I have done. They want to know if there's cake."],
            ['blunt', "Say it's thirty, like everybody does.", "Thirty! It's got a wall that's thirty!"]
          ]
        },
        {
          t: [
            "We had the party. I left the wall with all four papers showing, because I'd run out of time, and everybody thought I'd done it on purpose.",
            "My brother stood and looked at it for an hour. He put his hand flat on the boats. He said, 'We had our tea under those.' I'd forgotten. I'd clean forgotten, duck."
          ]
        }
      ],
      asks: [
        {
          k: 'flags',
          say: ['I want some bunting for the café window, duck. A proper string, right across. Can you do me one?'],
          yes: "You're a good 'un. Any colour, as long as it's all of them.",
          no: "I'll use tea towels. I've done it before. It looked like a wash day.",
          take: [
            "Oh, look at that! You'll be able to see it from the bus. I'm going to have people getting off for it."
          ]
        },
        {
          k: 'whole',
          say: [
            "You couldn't do me a carrot cake, could you? I've eighteen coming in on a coach, and the oven's on strike."
          ],
          yes: "You've saved my life. I'll cut it thin.",
          no: "They'll have toast and like it.",
          take: ["That's never your first. You could have my job. You couldn't, but it's a compliment."]
        }
      ],
      late: "I just wondered about {the}, my love. If it's too much trouble, I'll pay you for the trouble.",
      got: "Got what I asked for, duck, and I've put more in than you'd have let me. Don't come round with the change. Maureen",
      notes: [
        "{thing}. I've put in {p}, duck, and there's a pie on the wall. Eat it before a rabbit sits on it. Maureen",
        "Was going to say hello but you'd got your head in a hutch. {thing}, {p}. Maureen",
        "That's {p} for {thing}. I'd have put more but I'd only come out with my café purse. Maureen"
      ]
    },

    pemberton: {
      like: 'cup',
      if: g => g.beats.pem1,
      book: 'Mr Pemberton. Lemon. Always says it is a little dry, and always finishes it.',
      buy: [
        'I shall take {thing}. I have the exact money. I find that it settles everybody.',
        'I was passing. I am often passing at this time. I have it down as "passing".',
        'Is there any lemon? If there is not, I shall have {thing}, and I shall say nothing about it.',
        '{p}. Thank you. I do not require a bag, a receipt, or a conversation about the weather.'
      ],
      open: [
        'I do not haggle. I merely wonder, aloud, whether it is a little smaller this week.',
        'I would not dream of asking for less. I observe that it leans. That is all I have done.',
        '{p}. I see. I am only reading it out. I find that some prices change when one reads them out.'
      ],
      near: [
        'I have already unfolded my handkerchief to carry it in. I leave you to draw your own conclusions.',
        'I shall pay it. I wished only to have wondered.'
      ],
      mid: [
        'There is, I believe, a number that would suit us both. I am not going to be the one to say it.',
        'One could, if one were you, come down a little. One could, if one were me, notice.'
      ],
      far: [
        'I have a perfectly good biscuit at home.',
        'I shall not trouble you further. I have wondered, and I have been answered.'
      ],
      yes: ['That is most satisfactory. I shall not mention it again.', 'I am obliged to you. I did not haggle.'],
      gone: 'Good afternoon. I have a biscuit to see to.',
      sore: 'I ate the biscuit. I should like to say that I enjoyed it.',
      story: [
        {
          t: [
            'Every Thursday for forty years, a trolley came round our office with one lemon cake on it. One.',
            'There were nine of us.'
          ]
        },
        { t: ['I had the lemon cake twice, in forty years. On both occasions, somebody was on holiday.'] },
        {
          t: [
            'The lady with the trolley was called Miss Aldous. When it was my turn, she said, "It is a little dry, Mr Pemberton." She said it before I could.',
            'I believe now that it was a joke. I did not establish it at the time.'
          ]
        },
        {
          t: [
            'I have found her address. It was inside the card from my leaving do. She lives three streets away. Would it be peculiar to take her a cake?'
          ],
          a: [
            [
              'kind',
              "Not a bit. She'd be glad.",
              'You think so? I had prepared myself for "yes". I shall have to go home and prepare again.'
            ],
            ['funny', "Only if it's a little dry.", 'It would have to be. She would not know who it was from.'],
            ['blunt', 'A bit. Do it anyway.', 'That is what I had concluded. I am glad that it is not only me.']
          ]
        },
        {
          t: [
            'I took her the cake. She opened the door, and she looked at it, and she looked at me. She said, "It is a little dry, Mr Pemberton."',
            'We finished it. I am expected again on Thursday. I am told that there will be two.'
          ]
        }
      ],
      asks: [
        {
          k: 'cup',
          say: [
            'I should like to order some cakes. I am expecting company. I have not expected company before, and I am told that one provides cake.'
          ],
          yes: 'Thank you. Lemon, if it is no trouble. I have written it down for you.',
          no: 'I quite understand. I shall provide a biscuit. I shall provide two.',
          take: ['They are exactly as I described them. I am not accustomed to that. Thank you.']
        },
        {
          k: 'card',
          say: [
            'Would you make a card for me? It is for a gentleman in Norway. I should like it to say very little, warmly.'
          ],
          yes: 'Nothing with a pun on it. He is fond of puns, and I do not wish to encourage him.',
          no: 'Then I shall send a letter. It will be four pages. He has only himself to blame.',
          take: ['It says almost nothing, and I find that I am quite moved. He will put it on his half of the sofa.']
        }
      ],
      late: 'I have called about {the}. I am in no hurry. I have brought a book.',
      got: 'I found the item that I had asked for, clearly labelled. I have paid for it. I have straightened the label. Mr Pemberton.',
      notes: [
        'I have taken {thing}. I have left {p}. It was a little dry. Mr Pemberton.',
        'I have taken {thing}, and I have left {p}. There was a wasp in charge of the stall when I arrived. Mr Pemberton.',
        '{p} is enclosed, for {thing}. I waited for a receipt until I remembered that you are a box. Mr Pemberton.'
      ]
    },

    dave: {
      like: 'toy',
      if: g => g.beats.dave2,
      way: 'swap',
      book: "Hutch Dave. Toys for Barry. Never got any change, but he's always got something in the van.",
      buy: [
        "I'll have {thing}. It's for Barry. It's always for Barry.",
        "{p}? Fair enough. I used to put 'only' in front of everything. 'Only thirty quid.' I don't miss it.",
        "That's a good solid one. I'd have sold you that for twice as much, once, and it'd have fallen apart.",
        'Go on, then. I came out for a loaf.'
      ],
      open: [
        "I've no change on me, but I've got {swap}. Would that do?",
        "How about a swap? I've got {swap} in the van, and I've no idea why.",
        "Here's what I'm thinking. You keep the {p}, and I give you {swap}. Hang on, that's not right. You know what I mean."
      ],
      yes: ["Lovely. That's how it all should work.", 'Deal. No small print. I used to do a lot of small print.'],
      story: [
        {
          t: [
            "Barry's had every toy off this table. He doesn't play with them. He carries them about.",
            "He's got them all lined up by the garage door. I thought he was being tidy."
          ]
        },
        {
          t: [
            "I sat out there with him last night, and I worked it out. He's lining them up because there's nobody else in there.",
            "I built that rabbit the best garage in the county, and I never thought to ask who he'd be sharing it with."
          ]
        },
        {
          t: ["I've got to find him somebody, haven't I? What if he doesn't like them?"],
          a: [
            [
              'kind',
              'Go slowly. Side by side, and a bit nearer each day.',
              "Slowly. Right. I can do slowly. I've been a builder."
            ],
            [
              'funny',
              "Show them the garage. That'll swing it.",
              "It has got underfloor heating. I've not got underfloor heating."
            ],
            [
              'blunt',
              'He might not. Then you try somebody else.',
              "That's true. My mum says that's how she got my dad."
            ]
          ]
        },
        {
          t: [
            "There's a rescue over the hill had a girl on her own. She's been spayed, he's been done, and they're next door to each other with the mesh between.",
            "She's called Barry as well. I didn't name her. I had to sit in the van for a bit."
          ]
        },
        {
          t: [
            "They've moved in together. It took five weeks. I went in this morning, and every one of those toys had been shoved in a corner.",
            "They were asleep in the middle of the floor. Barry and Barry. I don't think he needs any more toys, but I'm not stopping now."
          ]
        }
      ],
      asks: [
        {
          k: 'toy',
          say: ["Could you knock up some toys for Barry? I'd do it myself, but he can tell when it's one of mine."],
          yes: "You're a star. Nothing with glue. He's a chewer.",
          no: "No bother. He's got a cardboard box he's fond of.",
          take: ["Look at that. Smooth edges, no glue. You've no idea how happy that makes me."]
        },
        {
          k: 'slice',
          say: [
            "Is there any flapjack going? I've got a roof to do on the hill, and it wants two men or one flapjack."
          ],
          yes: "Make it heavy. It's windy up there.",
          no: "I'll take a sandwich up. It's not the same.",
          take: ["Feel the weight of that. I could hold the tiles down with it. I won't, though."]
        }
      ],
      late: "Any luck with {the}? Barry's not asked. He's just gone quiet.",
      got: "Found the thing you made. Spot on. I've paid with money this time, I went to the bank for it. Dave",
      notes: [
        "Had {thing}. There's {p} in there. Your hinge was squeaking so I've done that as well. Dave",
        "{thing} for Barry. {p}. I'd no pen so this is a carpenter's pencil. Dave",
        "Took {thing}, left {p}. I've put a wedge under your table. It's oak. Dave"
      ]
    }
  };

  /* what Hutch Dave's got in the van. what: what he calls it. o: it goes on your table, by its number up there. hay and litter: into the shed */
  D.SWAPS = [
    { what: 'a hinge', o: 18, got: 'A very good hinge goes on the table. Somebody will want it.' },
    { what: 'half a bale of hay', hay: 7, got: "Half a bale of hay goes in the shed. Everybody's noticed." },
    { what: 'a very small ladder', o: 15, got: 'The ladder goes on the table. It only just reaches.' },
    { what: 'a sack of paper litter', litter: 14, got: 'The litter goes in the shed.' },
    { what: 'a doorbell that moos', o: 11, got: "The doorbell goes on the table. It's already gone off twice." }
  ];

  /* ---------- people you've never seen before ---------- */
  D.GBUY = [
    "I'll take {thing}. It's exactly what I didn't know I wanted.",
    "{p}? Go on. It's cheaper than going into town.",
    "I only stopped to do my shoelace up. I'll have {thing}.",
    "Is it for the rabbits? Then I'll have {thing}. I'd have had it anyway.",
    "My husband said, 'Don't come back with anything.' So this is his.",
    "{thing}, please. I've been looking at it from over there.",
    "I've driven past here every day for a year. I thought you sold fence posts.",
    "Keep the change. There isn't any, but if there was.",
    "I'm moving house tomorrow, and I'm buying {thing}. Don't tell anybody.",
    "I've got one of these at home already. They can keep each other company.",
    "Can one of the rabbits see me? Good. Then I'll be generous. {p}.",
    "That's my niece's birthday sorted. And mine, by the look of it.",
    "{p}, there you go. I've been wanting to get rid of these coins.",
    'I came for a walk to get away from shopping. Never mind. {thing}, please.',
    "It's got a bit of a look about it. I like that. {p}.",
    "Did you make this? You did, didn't you? You've gone pink.",
    "I'm meant to be at the dentist. I'll have {thing}.",
    'One of everything. No? Just {thing}, then. My arms are full anyway.',
    "I don't need it. Nobody needs it. That's what's so good about it.",
    "Would you hold my dog while I find {p}? He's no bother. He's asleep.",
    "This'll do for my teacher. I'm forty-six. It's an evening class.",
    "I'd like {thing}, and I'd like to know who that is, thumping.",
    "I've been told to get milk. This isn't milk, is it? Well, it's too late now.",
    "I saw your sign from the bus, so I got off. I've got forty minutes and {p}."
  ];
  /* {o} is what they're offering */
  D.GHAG = {
    open: [
      'Would you take {o} for it?',
      'I like it. I like it about {o}.',
      "What's your best price? I'll go first. {o}.",
      "I've got {o} here, in my hand. Look at it shining.",
      "There's a mark on it. Would {o} do?",
      "{o}, and I'll tell all my friends. I've got three.",
      'I saw one like it for {o}, a while ago, in a different country.',
      "My limit's {o}. My wife set it. She's behind that tree.",
      "Could you do it for {o}? I've got to ask. My dad would want me to.",
      "I'll be honest, I was thinking more like {o}."
    ],
    near: [
      "I've already told my mum I've got it.",
      "It'd look so good on the landing, though. That's the trouble.",
      'Hm. Hm! No, I mean, hm.',
      'I came on two buses for this.',
      "It's just that it's got such a nice face."
    ],
    mid: [
      "I could go up a bit. You'd have to come down a bit.",
      "Somewhere in the middle, and we'll both sleep tonight.",
      "I've got a little more. It's my bus fare, but it's a nice evening.",
      "We're not that far apart, you and me.",
      'How about we split it?'
    ],
    far: [
      "I'll leave it, then. It's only that I've got nowhere to put it.",
      'I might just have a look round the shops.',
      "I'm not really a person who has things.",
      "My bus is here. Well, it's near.",
      "I've gone off it a bit, to be honest. It's not you."
    ],
    /* they've come up as far as they're going to */
    push: [
      "{o}. That's me done. I've only got the one purse.",
      "All right, {o}. I'd be turning my pockets out after that.",
      "{o}, and that's my last word. Apart from please."
    ],
    yes: [
      "Lovely. We're both terrible at this.",
      "Sold! No, that's you. You say that.",
      "Deal. I'd have shaken your hand, but it's got jam on.",
      'Done. I feel ever so clever.'
    ],
    full: [
      'Oh, go on, then. I was only trying it on.',
      "Fine, fine. All of it. You're good at this.",
      "You've got one of those faces. Here. {p}.",
      'I knew you were going to say that. {p} it is.'
    ],
    gone: [
      "Never mind. I'll think about it all the way home.",
      "I'll leave it. It was nice to hold it.",
      "No, no, you're all right. It'll find somebody.",
      "Another time. I'll bring somebody who's better at this."
    ],
    treat: [
      'A carrot biscuit? For me? Well, that changes things.',
      "Is that one of the ones with the ears on? Oh, that's not fair.",
      "You've put a biscuit in. I can't say no to somebody who's put a biscuit in."
    ]
  };
  /* they've looked at the label, and it's more than they'd like */
  D.GLOOK = [
    "It's lovely. It's just a bit more than I'd got in mind.",
    "{p}? Right. I'll have a little think. I do most of my thinking over there.",
    "I'll come back for it. I say that, and then I don't. But I do mean it when I say it.",
    "It's very nice. I'll just put it back, exactly how it was. There.",
    "{p}. I'll ask at home. They'll say no, but they like to be asked."
  ];
  /* there was nothing left by the time they got there */
  D.GEMPTY = [
    'Is that everything? I ran, as well.',
    "Have you sold out? Well, that's put me in a good mood, and I've not got anything."
  ];
  /* what you can see, for anybody who isn't sure of a face */
  D.GTELL = {
    near: ["There's still a hand on it.", "It's being held very close.", "It's halfway into a bag already."],
    mid: [
      "It's being held out at arm's length.",
      'They look at it, and then at you, and then at it.',
      "One hand's on it, and one's in a pocket."
    ],
    far: ["It's gone back on the table.", 'Both feet are pointing at the gate.', "They're looking at the bus stop."]
  };

  /* ---------- small things that happen ----------
     if: when it can. needs: what has to be on the table. fx  m: money. sell: they take the thing, for this much. give: they take it for nothing. good: how people round here feel about you. S: supporters. you: how you feel */
  const baked = m => m.k && D.MADE[m.k].bake,
    odd = m => m.o !== undefined && !m.k;
  D.GSCENES = [
    {
      id: 'rain',
      if: (g, S) => S.weather(g).k === 'rain',
      who: 'busman',
      say: (g, S) => [
        [
          0,
          S.stallKind(g) > 1
            ? "It all comes down at once, and everybody gets under your awning. There are seven of you, and one of them's a greyhound."
            : "It all comes down at once, and everybody gets under one umbrella with you. There are seven of you, and one of them's a greyhound."
        ],
        "I'd usually be the one keeping people dry. It's nice to have a go at this end.",
        [0, 'Nobody can move without somebody else moving first.']
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Put the kettle on.',
          them: [
            [
              0,
              'You pass seven mugs along the row, and one saucer, for the greyhound. Somebody passes a hat back, with coins in it.'
            ]
          ],
          fx: { m: 5, you: 4 }
        },
        {
          tone: 'funny',
          you: 'All change, please.',
          them: [
            "That's MY line!",
            [
              0,
              'He says it anyway. He does all the stops, with the voices. By the time it clears, nobody wants to get off.'
            ]
          ],
          fx: { S: 2, you: 6 }
        },
        {
          tone: 'blunt',
          you: 'You may as well buy something.',
          them: [
            [0, 'They look down. It is all right there, about an inch away.'],
            "Well, I've been staring at it for ten minutes. Go on."
          ],
          fx: { m: 7 }
        }
      ]
    },
    {
      id: 'pence',
      who: 'pence',
      needs: () => 1,
      say: [
        "How much is {the}? I've got 14p.",
        "It's for my gran. It's not her birthday. She just likes it when there's something."
      ],
      opts: [
        {
          tone: 'kind',
          you: "That's lucky. It's 14p.",
          them: [
            [0, 'He counts it out, a penny at a time. It takes a while, and nobody in the queue says a word.'],
            'Do I get a bag?'
          ],
          fx: { sell: 0.14, good: 0.25, you: 6 }
        },
        {
          tone: 'funny',
          you: "14p! I haven't got change for that.",
          them: [
            'You could owe me.',
            [0, "So he's got {the}, and you owe him a penny. You write it down. He checks what you've written."]
          ],
          fx: { sell: 0.15, S: 1, you: 6 }
        },
        {
          tone: 'blunt',
          you: "It's more than that. Do you want to earn it?",
          them: [
            [0, 'He holds the sign for ten minutes. He holds it the way a guard would.'],
            [0, 'Three people stop, just because of his face.']
          ],
          fx: { give: 1, m: 4, good: 0.1 }
        }
      ]
    },
    {
      id: 'silence',
      if: g => (g.gs.reg.ode || {}).n && (g.gs.reg.twelve || {}).n,
      who: 'ode',
      both: 'twelve',
      say: [
        "Would you kindly tell Number 12 that I'm not speaking to them?",
        ['twelve', "Tell her Number 12 isn't speaking to her either. Number 12 stopped first."],
        [0, "They're standing about a foot apart."]
      ],
      opts: [
        {
          tone: 'kind',
          you: "I've only got one of these left. You'd have to share.",
          them: [
            [0, "It's not true. There's a whole table of things. They both look at the table, and then at you."],
            ['twelve', 'Number 12 could cut it.'],
            "You'd cut it crooked. Give it here."
          ],
          fx: { m: 3, good: 0.15, you: 5 }
        },
        {
          tone: 'funny',
          you: 'Pass on the messages, word for word.',
          them: [
            "Tell them their gate's been banging since Sunday.",
            ['twelve', "Tell her it's Number 12's favourite noise."],
            [0, "It goes on for a quarter of an hour. At the end of it they're laughing, and you're worn out."]
          ],
          fx: { S: 1, you: 2 }
        },
        {
          tone: 'nosy',
          you: 'What happened?',
          them: [
            "I'm afraid I can't remember.",
            ['twelve', "Number 12 can't either. That isn't the point."],
            [0, 'They both nod. It is the first thing they have agreed on all week.']
          ],
          fx: { you: 5 }
        }
      ]
    },
    {
      id: 'eggs',
      who: 'chen',
      if: (g, S, t) => t.some(baked),
      needs: baked,
      say: [
        "I asked for two hens. They were on offer, so I've got six.",
        "Would you swap me {the} for some eggs? I can't look at another omelette."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Swap. Those are lovely eggs.',
          them: [
            "That one's from Margaret. You can tell, because it's got attitude.",
            [0, "The next time you bake, there'll be nothing to buy."]
          ],
          fx: { give: 1, eggs: 1, you: 3 }
        },
        {
          tone: 'blunt',
          you: "I'd sooner have the money.",
          them: [
            'So would I. But all right.',
            [0, 'She pays, and she leaves two eggs behind by accident. She waves when you hold them up.']
          ],
          fx: { sell: 'label' }
        },
        {
          tone: 'funny',
          you: 'Would you swap it for a hen?',
          them: ["Don't tempt me. Margaret, she means you.", [0, 'She pays you a bit extra, for listening.']],
          fx: { sell: 'more', you: 2 }
        }
      ]
    },
    {
      id: 'queue',
      who: 'queue',
      needs: () => 1,
      say: [
        [
          0,
          "Somebody's been standing at the end of the table for five minutes, looking up the road. There's a man behind her now, and two people behind him."
        ],
        "It's late again. Is it always this late, the 9?"
      ],
      opts: [
        {
          tone: 'kind',
          you: "This isn't the bus stop. It's just over there.",
          them: [
            'Oh! I thought the sign was a bit carroty.',
            [0, 'All four of them walk over to the bus stop, in the same order.']
          ],
          fx: { good: 0.15, S: 1 }
        },
        {
          tone: 'funny',
          you: 'Any minute now. Can I sell you something for the journey?',
          them: [
            "Go on. I'll have {the}. I get peckish on the top deck.",
            [0, 'The 9 goes past. It stops at the bus stop. Four people run.']
          ],
          fx: { sell: 'label' }
        },
        {
          tone: 'blunt',
          you: "You're queuing for a rabbit rescue.",
          them: [
            'Am I? Is it a long wait?',
            [
              0,
              'She tells the man behind. He tells the two behind him. Nobody leaves. They all want to know about the rabbits now.'
            ]
          ],
          fx: { S: 3 }
        }
      ]
    },
    {
      id: 'kettle',
      who: 'returns',
      if: g => g.day - g.gs.on > 9,
      say: [
        "I've come about this kettle. I got it here a couple of weeks back.",
        'It came on by itself, at three in the morning. It made two cups of tea.',
        "We don't own a teapot."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll take it back. Here's your money.",
          them: [
            "Thank you. It was good tea. I'd like that known.",
            [0, 'The kettle goes back on the table. It is still warm.']
          ],
          fx: { m: -6, odd: 1, good: 0.25 }
        },
        {
          tone: 'nosy',
          you: 'Did you drink it?',
          them: [
            "We did, yeah. We sat up. We'd not sat up like that for years, me and her.",
            "Do you know, I think I'll keep it.",
            [0, 'He puts something in the tin on his way out, for the kettle.']
          ],
          fx: { m: 2, you: 5 }
        },
        {
          tone: 'blunt',
          you: 'It did say it was haunted.',
          them: [
            "It said 'slightly'!",
            [0, 'You both look at it. It clicks.'],
            "I'll just take it home, shall I? I don't want to upset it."
          ],
          fx: { you: 3 }
        }
      ]
    },
    {
      id: 'fifty',
      who: 'fifty',
      needs: () => 1,
      say: [
        'Just {the}, please. Have you got change for a fifty?',
        [0, "You've got three pounds, some coppers, and a button."]
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Have it now, and pay me the next time.',
          them: [
            "You don't even know my name.",
            [0, "An hour later there's a knock. He's been to four shops for the change, and he's rounded it up."]
          ],
          fx: { sell: 'more', good: 0.1 }
        },
        {
          tone: 'blunt',
          you: 'Wait there. I know where Brenda keeps the jar.',
          them: [
            [
              0,
              'It takes a quarter of an hour, and forty-one pounds of it is in coppers. He has to hold his jacket out like an apron.'
            ],
            'I think I preferred being rich.'
          ],
          fx: { sell: 'label', you: -1 }
        },
        {
          tone: 'funny',
          you: 'I could do you fifty pounds of it.',
          them: [
            [0, 'He looks along the table, adding up. He gets to the end.'],
            "That's nineteen pounds and a gnome. I tell you what. Have a fiver, and I'll stop showing off."
          ],
          fx: { m: 5 }
        }
      ]
    },
    {
      id: 'dog',
      who: 'lead',
      if: (g, S, t) => t.some(m => m.k === 'flags') || g.day % 2,
      say: [
        "You haven't seen a dog, have you? I've got the lead. It's more the dog I'm missing.",
        [0, 'Behind the hedge, the end of your bunting goes past, about a foot off the ground.']
      ],
      opts: [
        {
          tone: 'blunt',
          you: 'Run!',
          them: [
            [0, 'You get it back at the bus stop. It has got eleven flags on now, and it used to have twelve.'],
            "I'll pay for that. He's had worse. He had a wedding cake once. Not a slice of it."
          ],
          fx: { m: 6, you: -2 }
        },
        {
          tone: 'funny',
          you: 'Shout "biscuit".',
          them: [
            [
              0,
              'The bunting stops. It turns round. It comes back up the lane at forty miles an hour, with a spaniel in front of it.'
            ],
            [0, 'Two more dogs turn up. Nobody knows whose they are.']
          ],
          fx: { S: 2, m: -0.5, you: 4 }
        },
        {
          tone: 'kind',
          you: 'Let him have it. He looks so happy.',
          them: [
            [0, 'He goes all the way round the village with it. People come out of their houses to look.'],
            "He's done a full lap. He's never done anything for charity before."
          ],
          fx: { S: 3, you: 5 }
        }
      ]
    },
    {
      id: 'howmuch',
      who: 'asker',
      say: ['This is great! How much are the rabbits?'],
      opts: [
        {
          tone: 'kind',
          you: "They aren't for sale. But you could get to know one.",
          them: [
            'Oh! So how does it work?',
            [
              0,
              'You tell him. A chat first, and a lot of questions. Somewhere big to live, a friend to live with, and about ten years of it.'
            ],
            "Ten years? I haven't had a sofa that long. Can I think about it properly?",
            [0, 'He does think about it properly. You can see him doing it, all the way down the lane.']
          ],
          fx: { S: 2, good: 0.25 }
        },
        {
          tone: 'funny',
          you: "They're ten years, a big garden and half your sofa.",
          them: [
            "That's steep.",
            "Would they take the whole sofa? I don't like it.",
            [0, 'He takes a leaflet. He comes back for another, for his mum.']
          ],
          fx: { S: 2, you: 4 }
        },
        {
          tone: 'blunt',
          you: "They're not cakes.",
          them: [
            "No. No, they're not. Sorry. I heard it as I said it.",
            "I'll have a cake, then. And tell me what I should've asked."
          ],
          fx: { m: 3, S: 1 }
        }
      ]
    },
    {
      id: 'both',
      who: 'two',
      needs: () => 1,
      say: [
        '{The}, please.',
        '{The}, please.',
        [0, "They said it at the same time. They've each got hold of one end."]
      ],
      opts: [
        {
          tone: 'blunt',
          you: 'Who was first?',
          them: [
            [0, 'They both point at the other one.'],
            'They were.',
            [0, 'It takes ten minutes to get either of them to buy it.']
          ],
          fx: { sell: 'label', you: 3 }
        },
        {
          tone: 'funny',
          you: 'Do I hear a pound more?',
          them: [
            'A pound more!',
            'Two pounds more!',
            [0, "There's a small crowd by the end. Somebody bids who hasn't seen what it is."]
          ],
          fx: { sell: 'more', you: 2 }
        },
        {
          tone: 'kind',
          you: 'You could share it.',
          them: [
            [0, 'They look at each other properly.'],
            "I'm free on Tuesdays.",
            "I'm... yes. So am I.",
            [0, 'You hear later that {the} spends weekdays at one house, and weekends at the other.']
          ],
          fx: { sell: 'label', good: 0.15, you: 4 }
        }
      ]
    },
    {
      id: 'mine',
      who: 'mine',
      if: (g, S, t) => t.some(odd),
      needs: odd,
      say: [
        "That's mine. {The}. That's mine!",
        "I've been looking for it since Sunday. My wife said she hadn't seen it. She said it with her back to me."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Oh no. Here, have it back.',
          them: [
            "You're very good. I'll put it where she can't find it.",
            [0, 'It is back on your table by the next morning, with a note on it. "Try again. His wife."']
          ],
          fx: { good: 0.25, you: 3 }
        },
        {
          tone: 'funny',
          you: 'I never saw you, and you never saw it.',
          them: [
            'Right. Yes. What do I owe you for that?',
            [0, 'He pays for his own {bare}. He says that it is the third time.']
          ],
          fx: { sell: 'label', you: 4 }
        },
        {
          tone: 'blunt',
          you: "It's for sale, I'm afraid.",
          them: [
            'I paid for it once already.',
            [0, 'He pays for it again, and a bit more for the look on her face when he walks in with it.']
          ],
          fx: { sell: 'more', good: -0.1 }
        }
      ]
    },
    {
      id: 'robin',
      who: 0,
      say: ["Nobody comes for ten minutes. A robin lands on the end of the table, and looks through what you've got."],
      opts: [
        {
          tone: 'kind',
          you: 'Keep very still.',
          them: [
            [
              0,
              "He hops along the whole row, and stops at the price labels, one after another. Then he looks at you, as if they're a bit much."
            ]
          ],
          fx: { you: 8 }
        },
        { tone: 'funny', you: 'Can I help you, sir?', them: [[0, 'He is only looking.']], fx: { you: 7 } },
        {
          tone: 'blunt',
          you: 'Leave a crumb by the end.',
          them: [
            [
              0,
              'He takes it to the gatepost. By the time you have packed up, there are two of them, and a wren who has heard.'
            ]
          ],
          fx: { m: -0.5, you: 8, S: 1 }
        }
      ]
    },
    {
      id: 'wind',
      who: 'smith',
      if: (g, S) => ['wind', 'gale'].includes(S.weather(g).k),
      say: [
        [0, 'The wind gets under the tablecloth, and everything that can fly does.'],
        "I've got the cards! I've got most of the cards! There's one on the bus!"
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Leave them. Are you all right?',
          them: ["I haven't run like that since I was at school.", "I didn't run like that at school."],
          fx: { m: 3, you: 4 }
        },
        {
          tone: 'funny',
          you: "It's what they call free delivery.",
          them: [
            "There's one gone in at Number 12's window. They'll think it's for them.",
            [0, 'Number 12 comes out with the money for it.']
          ],
          fx: { m: 4, you: 3 }
        },
        {
          tone: 'blunt',
          you: 'Stones on everything. Quick.',
          them: [[0, "She's very good at it. When you've finished, it looks like a small wall."]],
          fx: { m: 2, S: 1 }
        }
      ]
    }
  ];

  /* ---------- in the honesty box, from nobody you know ---------- */
  D.BOXNOTES = {
    paid: [
      '{thing}. {p}. Thank you!',
      "I've taken {thing}. I nearly took two.",
      "{p} for {thing}. Your rabbit watched me the whole time, so it's all there.",
      'Lovely idea. {thing}, {p}. From the lady in the blue car.',
      'Bought {thing}. Sorry about the footprints.',
      "{p}. It's for {thing}. I've written this on the back of my shopping list, and now I can't remember if I need onions.",
      "We were lost. Now we've got {thing}, and we're still lost, but we're happier.",
      "{thing} for my mum. She says it's too much, and could she have another one.",
      'I had {thing}. I rang the bell, but it was a cow.',
      '{p}, for {thing}. Tell the big one by the fence I said hello.',
      "I've had {thing} and it's gone already. I haven't left the gate.",
      "{thing}. {p}. I've never bought anything from a box before. I said thank you to it."
    ],
    short: [
      "I've had {thing}. I was a bit short, so here's {p}. I'll bring the rest.",
      "{p} is all I had. I've left you my bus ticket as well, it's got an hour on it.",
      'IOU the rest. {p} for now. You know who this is.',
      '{p}, for {thing}. The wind took a pound. I ran after it. It was quicker.'
    ],
    over: [
      "{p}. That's for {thing}, and a bit for whoever's thumping.",
      'Keep the change. I had {thing}, and a nice sit on your wall.',
      '{p} for {thing}. The extra is because I trod on a daffodil.'
    ],
    button: [
      "I had {thing}. I've put in a button. It's a really good button.",
      '{thing}, one button. I thought it was 50p until I got it out.',
      "There's a button in here from me. It's off my good coat, so I'll be back for it, and I'll bring the money.",
      "Sorry. It's a button. It's all I had on me. It was all that was ON me."
    ]
  };

  /* ---------- more talk ---------- */
  const after = (id, ...l) => D.BEATS.splice(D.BEATS.findIndex(b => b.id === id) + 1, 0, ...l),
    police = n => (g, S) => S.copDue(g, n);
  after(
    'appeal',
    {
      id: 'table',
      from: 7,
      need: ['appeal'],
      c: (g, S) => !S.stallUp(g),
      who: 'brenda',
      title: 'A folding table',
      why: "She's got a table under one arm, and she's walking sideways",
      say: [
        "I've had this under the stairs since my wedding, love. It's done four christenings and a jumble sale, and it's only gone down on somebody once.",
        "I thought, by the gate. People keep leaving us things. There's a lamp out there shaped like a goose. Somebody'll want it. Not me, but somebody."
      ],
      opts: [
        {
          tone: 'kind',
          you: "It's perfect. Thank you, Brenda.",
          them: ["It's got a wobble. I've put a beer mat under it. If anybody asks, it's a coaster."]
        },
        {
          tone: 'funny',
          you: 'Which way up does it go?',
          them: ["Legs down, love. I've seen my husband try it the other way."]
        },
        {
          tone: 'blunt',
          you: "I haven't got time to run a shop.",
          them: [
            "You don't have to. Stand at it when you feel like it, and when you don't, don't. It's a table. It won't mind."
          ]
        }
      ],
      end: "There's a table by the gate now. Walk up to it whenever you'd like to sell something. It fills itself up from whatever you've got."
    },
    {
      id: 'box',
      after: ['table', 2],
      who: 'letter',
      title: 'Under a stone',
      why: 'Somebody has left a note on the table',
      say: [
        "There was nobody here, so I've helped myself to something off your table.",
        "I've left what it said on the label. It's under this stone. I sat and watched it for a bit, in case a magpie had it.",
        'You want to get yourself a box for this. With a slot in the top.'
      ],
      from: 'Somebody honest',
      ps: "P.S. There's a snail on the stone now. I've left him where he is.",
      opts: [['Pick up the money', 'Honesty boxes are with the upgrades', '']],
      end: ''
    },
    {
      id: 'cop1',
      c: police(1),
      who: 'cop',
      title: 'About a fox',
      why: 'Somebody rang the police about your honesty box',
      say: [
        "Good morning. PC Dunnock. I've come about the theft of a fox.",
        [0, 'She turns the notebook round to look at it the other way up.'],
        "Box. It says box. I've come about a box."
      ],
      opts: [
        {
          tone: 'kind',
          you: "It wasn't much. It's just a shame.",
          them: [
            "It is, isn't it? I've put 'shame', but it might say 'shoes'.",
            "Whoever took it will have seen the sign, as well. That it was for the rabbits. I'd not like to be them tonight."
          ]
        },
        {
          tone: 'funny',
          you: 'We did have a fox, but he only looks.',
          them: ["Then I'll leave him in. It's a waste of ink otherwise."]
        },
        {
          tone: 'nosy',
          you: 'Will you catch them?',
          them: [
            "For four pounds and a button? I'll be honest with you. No.",
            "I'll go round looking as if I might, though. You'd be surprised what that does."
          ]
        }
      ],
      end: "Nobody's going to try that again for a while. If you'd like another box, they're with the upgrades."
    },
    {
      id: 'cop2',
      c: police(2),
      need: ['cop1'],
      who: 'cop',
      title: 'About a fax',
      why: "Another box has gone, and she's got a new pencil",
      say: ["Me again. It says here that you've lost another fax.", 'Box. I did it in capitals this time, as well.'],
      opts: [
        {
          tone: 'kind',
          you: 'You came all this way. Have a cup of tea.',
          them: [
            "I will, thank you. That's the best thing that's happened to this notebook all week.",
            [0, "She writes 'tea' in it. It's the only word you can read."]
          ]
        },
        { tone: 'funny', you: "We'd only just got the fax, too.", them: ['They all say that.'] },
        {
          tone: 'blunt',
          you: 'Can we do anything about it?',
          them: [
            "Take it in at night, and when you're out. Empty it when you go past. And I'd like to say 'lock it', but then it wouldn't be an honesty box, would it?"
          ]
        }
      ],
      end: "It's quietened down out there again."
    },
    {
      id: 'cop3',
      c: police(3),
      need: ['cop2'],
      who: 'cop',
      title: 'About a boy',
      why: "She's been practising her handwriting",
      say: [
        "I've been on a course. For the writing. Look at that.",
        [0, "It says 'BOX'. It's beautiful. There are flowers round it."],
        "It took me forty minutes, so I'm afraid they've got clean away."
      ],
      opts: [
        { tone: 'kind', you: "It's the best box I've ever seen.", them: ["Would you like it? You're one short."] },
        { tone: 'funny', you: 'Could you do one with a rabbit on?', them: ["I'm not on to animals until Thursday."] },
        {
          tone: 'blunt',
          you: 'And the actual box?',
          them: ["Ah. No. But I've filled in all of the forms, and every one of them can be read."]
        }
      ],
      end: 'She has left you the page. It goes on the wall by the kettle.'
    }
  );
})(globalThis.LD);
