/* Evenings. What happens when you lock up and pick one quiet thing to do.
   Change anything between the quote marks. A line on its own is that person talking. [0, '...'] is the storyteller.

   D.FILMS     made-up films. n: what it's called. t: what it's like. end: the last line
   D.BAKING    how it went. D.BAKED: what came out. cup, slice and whole are the cupcakes, the flapjack and the carrot cake
   D.CATCHUP   done: the ones that say it's all finished, so they only come up when it is. left: there were jobs left. ahead: there weren't, so you got on with tomorrow's. after: how you feel about it
   D.EARLY     an early night
   D.EVE       an evening round at somebody's. l: their story, one evening at a time, in order. more: any evening after that. id: just a number, all different
   D.SOUP      Brenda, when you've had two bad days running. ask: what she says. yes and no: what you say. done: how it goes. jobs: if she did some of the pens
   D.THING     what you turn out to like. say: how the game puts it. gifts: what somebody brings you for it, one at a time, and ty is what goes in the card to say thank you. any: what Brenda says when it's her who brings it instead

   Nobody's ever told off for how they spend an evening, and nothing here says that one's better than another */
(D => {
  D.FILMS = [
    {
      n: 'The Last Tractor',
      t: [
        "It's about a man and a tractor. The tractor's the better actor.",
        "They part at the end. You weren't ready for it."
      ],
      end: 'You watch the names go up, in case the tractor gets one.'
    },
    {
      n: 'The Long Grass',
      t: [
        "You've picked a film about rabbits. Twenty minutes in, you're sorry you did.",
        "They've got the ears wrong. You think about writing to somebody."
      ],
      end: ''
    },
    {
      n: 'Murder at the Village Fete',
      t: [
        'Everybody had a reason, and nearly all of them were about jam.',
        'It was the man on the tombola. You said so after ten minutes.'
      ],
      end: "It's a shame there was nobody there to hear it."
    },
    {
      n: 'Love on the 4.15',
      t: [
        "They meet on a train. It's running late, so they've got time.",
        'In the end she gets off at the wrong stop, on purpose.'
      ],
      end: "You've had something in your eye since Doncaster."
    },
    {
      n: 'The Haunted Bungalow',
      t: ["It's a ghost story, but there aren't any stairs, so the ghost's always just in the next room."],
      end: "You leave the little lamp on when you go to bed. It isn't for any reason."
    },
    {
      n: 'Attack of the Giant Marrow',
      t: [
        "The marrow's as big as a church. You can see the string.",
        "There's a man at the back who looks so much like Keith that you sit up."
      ],
      end: "It isn't Keith. He'd have said."
    },
    {
      n: 'The Goose Who Would Be King',
      t: [
        "It's a cartoon. You only put it on for five minutes.",
        'An hour and a half later the goose gives his crown to the duck, and you have to go and find a hankie.'
      ],
      end: "It's the way he put it down so carefully."
    },
    {
      n: 'Fence',
      t: ['Three hours about a man who paints a fence. Nobody speaks.', "By the end you'd know that fence anywhere."],
      end: "You go out the next morning and look at your own with new eyes."
    },
    {
      n: 'Fast Vans 6',
      t: [
        "There've been five others. It turns out you didn't need to see them.",
        'There are eleven vans to begin with. At the end there are two.'
      ],
      end: "They're in love. The vans, you think."
    },
    {
      n: 'The Duchess of Crumble',
      t: [
        "Everybody's in love with the wrong person, and nobody will open a window.",
        "She marries the gardener. You'd seen how he looked at that hedge."
      ],
      end: 'It was a very good hedge.'
    },
    {
      n: 'Captain Cardigan',
      t: [
        'He gets his powers from a cardigan. His nan made it, and nobody asks any more about that.',
        'He loses a button in the big fight.'
      ],
      end: "They find it. You'd been holding your breath."
    },
    {
      n: 'The Quiet Lighthouse',
      t: [
        "It's in Norwegian, and you can't find how to get the words up.",
        "You think it's about a lighthouse. It might be about a divorce."
      ],
      end: "Either way, it's got lovely waves."
    },
    {
      n: 'Escape From Allotment 9',
      t: [
        "They've been digging a tunnel since March, and it comes up in the rhubarb.",
        'The guard sees. He looks the other way. He wanted the shed.'
      ],
      end: "You clap. There's only you there, and you still clap."
    },
    {
      n: 'A Christmas Jumper for Colin',
      t: ["It isn't Christmas. It's on anyway.", "Colin says he doesn't want a jumper. He does want a jumper."],
      end: 'He puts it on at the end, and it fits, and that was all anybody needed.'
    },
    {
      n: 'The one you always put on',
      t: ["You've seen it. That's why you've picked it.", 'You say the best line out loud, just before he does.'],
      end: ''
    }
  ];

  D.BAKING = [
    'You put the wireless on, and then you get flour on the wireless.',
    "The kitchen's warm, and it's dark out, and all the windows have steamed up.",
    "You weigh everything twice. It's nice to do something that stays where you've put it.",
    "You lick the spoon. Nobody's looking. That's what evenings are for.",
    "There's a moth going round the light. You tell it what you're making.",
    'You sing the whole way through, and you only know one of the words.',
    'The timer goes off and you jump. It was you who set it.',
    "You find out you've been wearing the oven glove for twenty minutes.",
    "The recipe says to leave it alone now. That's the hardest bit.",
    'You draw a rabbit in the flour, and it looks a bit like a teapot, and you leave it there.'
  ];
  D.BAKED = {
    cup: [
      'Six cupcakes on the windowsill, lined up like a very small choir.',
      'Six cupcakes. The icing went where it wanted to.',
      'There are six cupcakes cooling on the windowsill. There were seven.'
    ],
    slice: [
      "The flapjack's cooling on the windowsill. You've only tried the corner.",
      "Four good slices, and there are bits left in the tin that somebody's got to see to.",
      'Four slices of flapjack. You could build a wall with it, but nobody would ever finish the wall.'
    ],
    whole: [
      'One carrot cake, sat in the window as if it owns the place.',
      "It's come out level. You look at it for longer than you need to.",
      "One carrot cake on the windowsill, with a plate over it. It's not that you don't trust Keith."
    ]
  };

  D.CATCHUP = {
    left: [
      'You do the last of it by torchlight. Nobody goes without.',
      'You put the big light on, roll your sleeves up, and see to the rest of them.',
      "It's dark and it's quiet, and you do every one you can. They all watch you do it.",
      'You go round again, with the torch in your teeth. You sound very odd saying goodnight to people.',
      'It takes as long as it takes. The hay smells better at night.',
      "One more bucket, and then one more. There's always one more bucket."
    ],
    ahead: [
      "You fill the racks and top up the bottles, so tomorrow's got a head start.",
      "You put everything out for the morning, in a row. It's a lovely row.",
      "You do some of tomorrow tonight. Tomorrow doesn't know yet.",
      'You sweep the shed. Then you see it with the light on, and you sweep it again.',
      "There's nothing left to do today, so you've started on the next one.",
      'You get the morning hay in, by the light of a very big moon.'
    ],
    after: [
      'You never did sit down.',
      "You go to bed with a list in your head, but it's a shorter one.",
      "You're still thinking about buckets when you turn the light off.",
      "It's done, and you can feel it in your knees.",
      "You'll be glad of it in the morning."
    ],
    done: [
      'You do the last of it by torchlight. Nobody goes without.',
      'You put the big light on, roll your sleeves up, and see to the rest of them.',
      "It's done, and you can feel it in your knees."
    ]
  };

  D.EARLY = [
    "You're asleep before the kettle's clicked off.",
    "You take a book up. You read the same line four times, and that's the end of the book.",
    "It's still a bit light out. It can be as light as it likes.",
    'You put your head down, and somebody turns it into morning.',
    "Clean sheets. You'd forgotten you'd done that.",
    'You lie there for a minute, listening to nothing going wrong.',
    "You're in bed by nine, like a very small child, or a very clever grown-up.",
    "There's an owl somewhere. It can have the night shift.",
    'You stay in the bath until it goes cold, and then for a bit longer.',
    'You turn your phone over on its face. It can tell the table.',
    'You were going to have a think about things. You wake up, and it was eight hours ago.',
    "You put your socks on the radiator for tomorrow. That's how well it's going."
  ];

  D.EVE = {
    brenda: {
      id: 1,
      l: [
        [
          [0, "There's a piano in Brenda's front room. You've never noticed it, because there's always washing on it."],
          "It was my mum's. Nobody's played it since. It's very good for jumpers."
        ],
        [
          [0, 'She has cleared the top of the piano. The stool opens, and it turns out to be full of music.'],
          "This one's got her writing on. 'Slower, Brenda.' I was nine.",
          [0, 'She plays the left hand, and she hums the right.']
        ],
        [
          "I've been doing half an hour a day, while he's out. He thinks it's the wireless.",
          'The postman stood at the gate for the whole of page two. He said he was looking for a letter.'
        ],
        [
          [0, "She plays it to you, all the way through, with both hands. Halfway down page two there's a wrong note."],
          "That's not a mistake, love. My mum always hit that one. That's how it goes."
        ]
      ],
      more: [
        "She wouldn't let you wash up, so you both ended up holding the same plate.",
        "You played cards. She says she doesn't cheat. She says it every time.",
        'It was leek. You had seconds, and she rang three people to tell them.',
        "She played you the one with the wrong note in. You've started waiting for it."
      ]
    },
    keith: {
      id: 2,
      l: [
        [
          [0, "There's a bell in Keith's shed, off a bus. He lets you press it."],
          "Once for stop, and twice for go. I still can't hear two dings without wanting to pull out."
        ],
        [
          'Every Thursday I come down here at six, and I watch the 52 go past the end of the lane.',
          "He takes that corner too wide. He doesn't know me. I've never said."
        ],
        [
          "The depot's been on. They've still got one of the old ones, round the back, and it's got to go.",
          [0, "He doesn't say any more about it. He shows you a leek. Then he says one more thing."],
          'It had lovely brakes.'
        ],
        [
          'They let me have a go in it! Just round the yard. Eleven miles an hour.',
          "And stood there by the gate, with her arm out, was the wife. She'd got the right money.",
          [0, 'He presses the bell. Twice.']
        ]
      ],
      more: [
        "You sat on two buckets and watched the sun go down behind the beans. Keith says it's the best thing on.",
        'He took you round the courgettes, one at a time. There was a short talk at each of them.',
        "You lost at dominoes. So did Keith. You couldn't work out who'd won.",
        'He told you what his secret is, for the compost. You had to promise. It was a very long promise.'
      ]
    },
    maureen: {
      id: 3,
      l: [
        [
          [
            0,
            "The café's shut. Maureen puts the last chair up on its table, and then she gets two of them down again."
          ],
          'Sit there, duck. No, there. I want to know what it is you lot are looking at.',
          "Eh. It's a bit orange, isn't it?"
        ],
        [
          "See that table in the window? It's had a sign on it saying 'reserved' since the day I opened.",
          "It's for me. One of these days I'm going to sit there and have my tea, like a customer."
        ],
        [
          "I sat at it! Yesterday. I'd got my tea, I'd got my bun, I'd got my shoes off.",
          'Eleven seconds, duck. A man wanted to know if we did chips.'
        ],
        [
          [
            0,
            "There are six people in the café tonight, and they've all got aprons on. You walk Maureen to the table in the window, and somebody brings her a pot of tea."
          ],
          [0, "She sends it back. She says it isn't hot enough. You've never seen anybody so happy."]
        ]
      ],
      more: [
        'There were two pies left over, so she called it a stocktake.',
        "She told you about everybody who came in today. You've never met any of them. You're quite worried about Pauline.",
        "You dried, and she talked. You've never known a cup take so long.",
        'She sat down. It was only on the edge of the chair, but you both know what you saw.'
      ]
    },
    pemberton: {
      id: 4,
      l: [
        [
          [0, 'Mr Pemberton has a gramophone, and one record. He puts it on, and sits up very straight.'],
          'It is a waltz. I do not especially care for it. I have only had it for forty years.',
          [0, 'His left foot is tapping. He looks at it, and it stops.']
        ],
        [
          [0, "There's a box on the shelf with a label on it. It says 'Shoes, Thursday'."],
          'I used to attend the tea dance. Thursdays, from three until five. There was a Miss Abbott, from Accounts.',
          'We never spoke. We were extremely good.'
        ],
        [
          'There is to be a tea dance at the hall again. I have been sent a leaflet. I have filed it.',
          [0, "He's filed it on the mantelpiece, in a frame."],
          'I wonder whether you would tell me if this tie is too much.'
        ],
        [
          [0, "He's humming when he opens the door. He doesn't seem to know."],
          'Miss Abbott was there. She said, "You are late." I explained that it had been eleven years.',
          '"Then we had better get on," she said. We danced every one of them.'
        ]
      ],
      more: [
        "There was a saucer of milk on the floor. You didn't ask, and he didn't say.",
        'You played chess. He told you just before you lost, so that you could enjoy it.',
        "He read you a letter he's sending to the council. It's about a bollard. It was quite moving.",
        'He showed you a photograph of the tea dance. Everybody else is a bit blurred. Those two are perfectly still.'
      ]
    },
    sam: {
      id: 5,
      l: [
        [
          [0, "Sam's flat is very tidy, and there's a notebook by the kettle."],
          'I write down one good thing, every day. My gran started me off.',
          "Today's is 'The soup was hot.' It was, as well."
        ],
        [
          "Some days it's hard to find one. Look at this. 'The bus came.' That was a Tuesday.",
          [0, "You both look at that one for a bit. It isn't a small thing, a bus coming."]
        ],
        [
          'Do you want to do today? You can have the pen.',
          [
            0,
            'You write it down. Sam reads it, and goes a bit pink, and puts the kettle on again. The kettle was already on.'
          ]
        ],
        [
          "It's full. That's the last page. I've had to get another one.",
          "I've torn this out for you. It's from the day I rang you up. It says, 'They picked up.'"
        ]
      ],
      more: [
        "You did a jigsaw. There's a bit missing, and you've agreed not to mention it.",
        'You watched the rain come down the window. Sam picked a drop to win, and it came fourth.',
        'Neither of you said much. It was a very good evening.',
        "Sam let you see the notebook. Today's was one word long, and it was your name."
      ]
    },
    dave: {
      id: 6,
      l: [
        [
          [0, "There's something on Dave's workbench with a sheet over it. He goes and stands in front of it."],
          "Don't look at that. It's not finished. It's not anything. Do you want a biscuit?",
          [0, 'It has a very small chimney.']
        ],
        [
          "All right. It's your place. It's the rescue, in matchsticks. I've done the shed, and I've done the gate.",
          "It's all to scale, except for Keith. I was running out of matches."
        ],
        [
          "Barry's sat on it.",
          'He went over it like a lorry. I said, Barry, that took me three weeks. He had a wash.',
          [0, 'You spend the evening gluing a fence back on, one match at a time.']
        ],
        [
          [0, 'He turns the big light off, and plugs something in. All the little windows come on.'],
          "That's you there, by the pens. You're carrying something. I couldn't do you without something in your hands."
        ]
      ],
      more: [
        'You held one end of a plank for two hours. He says it went very well.',
        "His mum put her head round the door. She told you he's in hutches.",
        'Barry had the sofa. You and Dave had the floor.',
        "The matchstick rescue's got a new pen in it. So have you, so that's all up to date."
      ]
    },
    tess: {
      id: 7,
      l: [
        [
          [0, 'Tess has got a whole rabbit up on the wall, on cards. You have to move the liver to sit down.'],
          "Right. You point, and I'll say what it is. Not that one. That's the light switch."
        ],
        [
          "This is a banana. It came in at nine o'clock with a nasty split, and I've put eleven stitches in it.",
          'We think it might be all right.',
          [0, 'You have half each.']
        ],
        [
          'Can we not talk about today?',
          [
            0,
            "So you don't. You shuffle the cards, and you do ears until it's late. After a while she laughs at one of them."
          ]
        ],
        [
          [0, "There's a uniform on the back of the door, brand new, with a badge on it."],
          "They've spelt it wrong. It says 'Tass'. They said they'd do me another one.",
          "I said, don't you dare."
        ]
      ],
      more: [
        'You tested her on feet. She got every one of them, and you both had to lie down.',
        'She did your elbow, for the practice. You had to have your tea through a straw.',
        'The skeleton had the good chair.',
        'She taught you how to do a bandage. You did one on a teapot. The teapot says it feels much better.'
      ]
    },
    femi: {
      id: 8,
      l: [
        [
          [0, "It's the last walk of the day. You get Susan, because Susan knows the way."],
          "I like it when everybody's lights come on. You can see what they're all having for their tea."
        ],
        [
          'Do you know what none of this lot have ever seen? The sea.',
          "I've not either, not since I was six. I can't remember much. It was loud, and I had a bucket."
        ],
        [
          "There's a van I can borrow. I've worked out who can't sit next to who.",
          [0, "There's a drawing of it, with arrows. The two Dukes are at opposite ends."]
        ],
        [
          'We went! Gravy barked at the sea, all of it, all day, and it kept coming back. It was the best day of his life.',
          'I brought you a stone. Susan picked it.'
        ]
      ],
      more: [
        'You got tangled up in the leads, and had to be turned round twice to get out.',
        'Gravy went to bed at eight, so everybody had to whisper.',
        "You threw the same ball forty times. That's quite a quiet night, for them.",
        "One of the Dukes sat on your feet the whole evening. You still don't know which."
      ]
    },
    ash: {
      id: 9,
      l: [
        [
          [0, "Everything in Ash's kitchen has got a label on it. Tea. Coffee. Other tea."],
          'It saves four minutes a day. I timed it.',
          [0, "There's one that says 'Label maker'. It's on the label maker."]
        ],
        [
          [0, "There's one drawer with nothing written on it."],
          "We don't open that one. It's got string in it, and a key, and I don't know what it's for.",
          "I know it's there. That's enough for now."
        ],
        [
          "I've had an idea for tonight. We don't plan it.",
          [0, 'You both sit there for a bit. A tap drips.'],
          "I've written down when we'll stop."
        ],
        [
          [
            0,
            "There's a mug out for you, on its own hook. There's a label under the hook, and it's got your name on it."
          ],
          "I did it weeks ago. I've been waiting for you to notice."
        ]
      ],
      more: [
        'You played a board game. Ash read out all the rules first, and that was the best bit.',
        "You put the spices in order. Then Ash asked if you'd like to choose the next order.",
        'You opened the drawer. It was mostly string. You both felt a lot better.',
        'You had a cup of other tea.'
      ]
    },
    vet: {
      id: 10,
      l: [
        [
          [0, "There's a tortoise on Rebecca's kitchen floor, and he's on his way over. It takes a while."],
          "That's Douglas. He's sixty-one. I had him off an old lady, who'd had him from new.",
          [0, 'He gets to you at about nine, and he hisses.'],
          'He likes you.'
        ],
        [
          "So I said to the man, if it's a hamster, then...",
          [
            0,
            "She's asleep, and the cup's still in her hand. You take it off her, and put her coat over her, and let yourself out."
          ]
        ],
        [
          [0, 'The phone rings. Rebecca looks at it, and so do you, and so does Douglas.'],
          "I'm not on call. It's not me tonight.",
          [0, 'It rings nine times, and then it stops. She breathes out.'],
          "Somebody's got it. I've never let it do that before."
        ],
        [
          "I had a holiday. Three whole days. I didn't look at anybody's teeth.",
          "I did look at a donkey's. He'd asked.",
          [0, "She's brought you a stick of rock. It says 'Whitby' all the way through, and she went to Wales."]
        ]
      ],
      more: [
        'She was having toast for her tea. You had brought a proper one, so she had that as well.',
        "You watched Douglas cross the room. It was closer than you'd think.",
        "You did a crossword. She'll only do the Latin ones.",
        'She told you about her day, and left out the names. You think one of them was a goat.'
      ]
    }
  };

  D.SOUP = {
    ask: [
      [
        [0, "Brenda's at the gate, with her coat on and a pan in both hands."],
        "Look at the state of you, love. That's two days running. I've brought soup, and I'm asking you nicely."
      ],
      [
        [0, "There's a knock on the shed. It's Brenda, and there's a tea towel over whatever she's carrying."],
        "I could see your face from the road. Bowl, bed, and I'll see to things here. What do you say?"
      ],
      [
        [0, 'Brenda has let herself in at the gate. She puts the pan down on the wall, and looks at you.'],
        "You'd tell me, wouldn't you? If it was too much? No, you wouldn't. So I've made soup."
      ]
    ],
    yes: 'Soup and bed, please.',
    no: "I'm all right, honestly.",
    told: ["All right, love. It's on the step, if you change your mind."],
    done: [
      [[0, "You have two bowls. You don't remember getting into bed. In the morning, the pan's been washed."]],
      [
        [
          0,
          "She sits with you until the bowl's empty. She doesn't say anything at all, and from Brenda that's a present in itself."
        ]
      ],
      [[0, "It's leek. You've never been so pleased to see a leek. You're asleep by half past eight."]]
    ],
    jobs: 'And she did the last of the pens on her way out.'
  };

  D.THING = {
    film: {
      say: 'You like a film of an evening.',
      any: ["I see that light flickering, love. So I've brought you something for it."],
      gifts: [
        {
          who: 'maureen',
          n: 'a blanket with sleeves',
          ty: "Thank you for the blanket. You can hold a cup of tea in it, and we've checked.",
          t: [
            "You're always watching a film, duck. I can see it from the café.",
            "So here. It's a blanket, and it's got arms. You can have a bun and never let the cold in."
          ]
        },
        {
          who: 'keith',
          n: 'a box of old films',
          ty: 'Thank you for the films. We had to look up how to work half of them.',
          t: [
            'These were at the car boot. Forty films, two quid.',
            "I've not looked what they are. One of them's just somebody's wedding. It's quite good."
          ]
        },
        {
          who: 'dave',
          n: 'a footstool built for two',
          ty: 'Thank you for the footstool. Our feet have never been so spoilt.',
          t: [
            "I've made you a footstool. It's wide, so there's room for two lots of feet.",
            "Barry's tested it. He was on it for three hours."
          ]
        }
      ]
    },
    bake: {
      say: 'You like to bake of an evening.',
      any: ["You've got the oven on again, haven't you? I could smell it from the road. This is for you."],
      gifts: [
        {
          who: 'brenda',
          n: 'her recipe book, in purple pen',
          ty: "Thank you for the recipe book. We still don't know how much 'some' is.",
          t: [
            "You're always baking, love. I can smell it from number nine.",
            "So I've written them all out for you. Where it says 'some', I mean more than that."
          ]
        },
        {
          who: 'maureen',
          n: 'a second cake tin',
          ty: "Thank you for the cake tin. It's already got a cake in it.",
          t: [
            "I've had two of these since I opened, and I've only got the one oven.",
            "Fill them both, duck. You'll get a couple more out of every batch."
          ]
        },
        {
          who: 'pemberton',
          n: 'a wooden spoon, with a label on it',
          ty: "Thank you for the spoon. We've left the label on.",
          t: [
            "I have brought you a spoon. It was my mother's. I have labelled it, so that there is no confusion.",
            'The label says "Spoon".'
          ]
        }
      ]
    },
    friend: {
      say: "You like to be round at somebody's of an evening.",
      any: ["You're never in, love, and I think it's lovely. This is for you, for taking with you."],
      gifts: [
        {
          who: 'brenda',
          n: 'a tin for taking biscuits round in',
          ty: 'Thank you for the tin. It came home empty, so that went well.',
          t: [
            "You're out every night, love, and I think it's lovely. You can't go with nothing in your hands, though.",
            "So it's a tin. I've started you off."
          ]
        },
        {
          who: 'keith',
          n: 'a torch for the walk home',
          ty: "Thank you for the torch. We've stopped walking into the hedge.",
          t: [
            "You've got no light on you, walking back at that time. I SAW you. Well, I didn't, that's what I'm saying."
          ]
        },
        {
          who: 'brenda',
          n: 'a key to number nine',
          ty: "Thank you for the key. We'll still knock.",
          t: [
            "That's for our front door. You're here that often, I'm sick of getting up.",
            [0, "She's gone before you can say anything. It's got a bit of purple wool on it."]
          ]
        }
      ]
    },
    catch: {
      say: 'You like to have everything done before you go to bed.',
      any: ["You were still out there at nine, love. I'm not saying anything. I've only brought you this."],
      gifts: [
        {
          who: 'dave',
          n: 'a torch you wear on your head',
          ty: "Thank you for the torch. The rabbits think it's the moon.",
          t: [
            'I saw you with that torch in your teeth. Have this. It goes on your head.',
            "It's meant for drains. You'll get more done, and people will understand you."
          ]
        },
        {
          who: 'pemberton',
          n: 'a very good clipboard',
          ty: "Thank you for the clipboard. It's got a list on it already.",
          t: [
            'I have noticed your light. I believe we are the same kind of person.',
            'This was my clipboard. It is a good one. It has a pen on a string.'
          ]
        },
        {
          who: 'femi',
          n: 'a flask',
          ty: "Thank you for the flask. It's midnight and the tea's still hot.",
          t: [
            "If you're going to be out there in the dark, you want a flask. This one's done four winters.",
            "It's got a bite in the lid. That's only Gravy."
          ]
        }
      ]
    },
    early: {
      say: 'You like an early night.',
      any: ["Lights out by nine again. Good for you, love. I've brought you a little something."],
      gifts: [
        {
          who: 'brenda',
          n: 'a hot water bottle in a jumper',
          ty: "Thank you for the hot water bottle. Its jumper's nicer than ours.",
          t: [
            "You're in bed by nine, and I've never been so proud of anybody.",
            "It's a hot water bottle. I've knitted it a jumper, because it looked cold."
          ]
        },
        {
          who: 'keith',
          n: "a sign that says 'Not till seven'",
          ty: "Thank you for the sign. It's on the door, and nobody's read it.",
          t: ["I've made you a sign for the door. 'Not till seven.'", "I'll still shout. But I'll have seen the sign."]
        },
        {
          who: 'tess',
          n: 'an eye mask with ears',
          ty: "Thank you for the eye mask. It's very hard to be cross in it.",
          t: [
            "I got you an eye mask. It's got ears on, so the rabbits don't get a shock.",
            'Sleep is when everything mends, you know. That was in the exam.'
          ]
        }
      ]
    }
  };
})((globalThis.LD = globalThis.LD || {}));
