/* People who cannot keep a rabbit. Some of them ring, and some of them come to the gate.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- the opening. The owner approves these words before anyone else sees them. It never says what happened ---------- */
  /* before the story starts: a look at how it could be one day, and how you get there. Three things glow, and you tap them in any order.
     at is where you look while you read about it, who is about */
  D.SOMEDAY = {
    first: 'One day, The Lucky Lop could look like this.',
    tap: "Have a look round. Tap anything that's glowing.",
    look: [
      { k: 'rabbit', at: [690, 190], t: 'Each chapter brings more rabbits, and more room for them.' },
      {
        k: 'shed',
        at: [300, 440],
        t: "You'll raise the money as you go. Whatever you buy goes up in the yard, and it stays there."
      },
      { k: 'brenda', at: [620, 420], t: "And people turn up who want to help. That's Brenda. There's usually cake." }
    ],
    last: 'But every rescue starts somewhere. This one starts with an empty shed.',
    who: [
      ['brenda', 505, 236, 'l'],
      ['keith', 382, 232, 'u'],
      ['donor', 212, 230, 'u'],
      ['femi', 640, 232, 'u'],
      ['sam', 128, 508, 'u'],
      ['mum', 166, 512, 'l'],
      ['maureen', 330, 512, 'r'],
      ['dave', 372, 510, 'l'],
      ['teacher', 1010, 478, 'u'],
      ['owner', 1050, 480, 'u'],
      ['tess', 1128, 478, 'u'],
      ['olu', 860, 440, 'r'],
      ['robin', 90, 742, 'u'],
      ['nora', 205, 750, 'r'],
      ['ash', 240, 752, 'l'],
      ['callum', 370, 742, 'u']
    ]
  };

  D.OPEN = {
    ad: ['Five rabbits. All sisters.', "I can't cope any more.", 'Please, can somebody help them?'],
    answer: 'I have an empty shed. Bring them to me.',
    later: 'Later that evening',
    gate: 'Somebody is at the gate',
    arrive: ["Thank you. I'm so sorry."],
    reply: 'You asked for help. That was the right thing.',
    lift: 'Pick up the carriers',
    carry: 'Carry them into the shed',
    water: 'Give them some water',
    hay: 'Give them some hay',
    five: "Five rabbits needed your help. Some don't look very well.",
    wrong: "Something isn't right. Let's get you some help.",
    serious: 'The vet examines all five rabbits. This looks serious.',
    justUs: "It's just me and you now, Ivy. We'll be okay... Won't we?",
    carryHer: 'Carry her into the shed',
    open: 'Open the carrier',
    sit: 'Sit with her',
    next: 'The next morning',
    breakfast: 'Give Ivy her breakfast',
    leaf: ['You hold out a dandelion leaf.', 'She takes it, then looks for the rest.'],
    idea: ['You hardly slept all night, thinking of all the rabbits who need help...', 'And then you had an idea.'],
    order: 'Order what a rescue needs',
    morning: 'Later that morning',
    van: "There's a van at the gate",
    driver: ['Morning! One pen, one hutch, and a lot of hay.', "What's it all for, then?"],
    saidIt: "I'm opening a rabbit rescue.",
    driver2: ['Are you? Right.', "I'd better learn the way, then."],
    build: 'Put the pen up',
    ready: "We can do this, Ivy. Let's open our rescue.",
    sign: 'Put the sign up out front',
    chin: "Ivy rubs her chin on the sign. So now it's hers.",
    ring: 'The phone is ringing in the shed. Somebody saw the sign.'
  };

  /* ---------- the two calls everybody gets. Questions first, one or two at a time, and then one of four answers. No answer is a trap: each says what it does ---------- */
  D.CALLS = {
    first: {
      who: 'walker',
      title: 'The first call',
      open: [
        "Hello? Is that the rabbits? I've just seen your sign.",
        "There's one in the supermarket car park. She's by the trolleys."
      ],
      ask: [
        ['Is she hurt?', "No, she's all right. She's eating a leaflet.", 'Not hurt'],
        ['Has she got a name?', "I've been calling her Nutmeg. She hasn't said not to.", 'Called Nutmeg, for now'],
        [
          'Is anybody looking for her?',
          "I asked in the shop, and they put a message out. All we got was a man who'd lost his wife.",
          "Nobody's looking for her"
        ],
        [
          'Can you bring her here?',
          "I can. She's already in the box. She got in to see what was in it.",
          'In a box, ready to go'
        ]
      ],
      ans: {
        take: 'She can come today',
        list: "You've got a space for her now",
        help: "She hasn't got a home to stay in",
        refer: "You've got room, so there's no need"
      },
      back: { take: "Right you are. I'll bring her over, and what's left of the leaflet." },
      right: 'take',
      only: 1
    },
    sam: {
      who: 'sam',
      many: 2,
      title: "Sam couldn't cope",
      open: [
        "Hi. Sorry. I've got two rabbits, and I can't look after them any more.",
        'I should have rung before. I kept nearly ringing.'
      ],
      kind: ["I'm glad you rang.", "Are you? I thought you'd be cross."],
      ask: [
        ['What are they like?', "She's in charge, and he leans on her.", "She's the boss"],
        ['Are they eating?', "Like it's a race.", 'Both eating well'],
        [
          "What's happened?",
          "I lost my job, and then the flat. I've not been sleeping much. They have.",
          'Lost the job, then the flat'
        ],
        ['Do they live together?', 'Yeah. Bramble and Wilf. They sleep in a heap.', 'Bramble and Wilf, a pair'],
        [
          "Have they been to the vet's?",
          "Wilf's been neutered. Bramble hasn't. They've not had their jabs, either.",
          "Only Wilf's neutered"
        ]
      ],
      ans: {
        take: 'They stay together, always',
        list: 'Sam can manage two more days',
        help: 'Sam has already lost the flat',
        refer: 'Most of them are full too. It takes a favour'
      },
      back: {
        take: "Really? Both of them? OK. I'll bring their blanket. They've sort of only got one blanket.",
        list: "Two days. I can do two days. You'll definitely ring?"
      },
      right: 'take',
      or: 'list'
    }
  };

  /* ---------- everybody else. Each of them turns up once.
     ch    the first chapter they can turn up in
     gate  1: they come to the gate. The rest of them ring
     fix   the kindest answer: take, help or list. alt: another good one
     hold  how many days they can manage. cost: what helping them costs you
     open  what they say first. [0, '...'] is the storyteller
     many  more than one rabbit: 2 for two of them, 1 for some. Only for the wording, and only when there's no bun with pair in it
     now   1: they sound worried from the start, so "Bring her now" is there from the start
     ask   [what you ask, what they say, and what goes in your notes].
           Keep them in twos. The second of each two only comes up once you've asked the first, so it can carry on from the answer.
           The notes are either a few words of your own, or one of the facts the game works out by itself: hold, keep, ill, vet or pair.
           With a fact and some words, the words are what you see
     why   what comes of the kindest answer
     bun   who turns up, and tale: the past, as it comes out
     Keep them in this order, and put new ones at the end: a saved game remembers people by their place in the list ---------- */
  D.REHOME = [
    {
      ch: 1,
      hold: 10,
      fix: 'help',
      open: [
        "Can you hear that? That's my rabbit, biting the bars. She's been doing it since two o'clock this morning.",
        "I love her, but I think I'm going to have to give her up."
      ],
      ask: [
        [
          'Where does she live?',
          'In a hutch, in the kitchen. It was the biggest one they had.',
          'In a hutch in the kitchen'
        ],
        ['Has she got a rabbit friend?', "No. She's got me, and I'm asleep. I was, anyway.", 'No rabbit friend'],
        ['Would you like to keep her?', "I'd love to. I'd just like to do it with my eyes shut.", 'keep'],
        ['Is she neutered?', 'Yes, she had it done last year.', 'Neutered']
      ],
      why: "She isn't naughty, she's bored stiff. Give her a run three metres by two, and a friend to chase round it. Then nobody will be biting anything at two in the morning."
    },
    {
      ch: 1,
      hold: 2,
      gate: 1,
      fix: 'take',
      open: [
        "There's a rabbit in my shed. I haven't got a rabbit.",
        "I only went in for the trowel. He looked at me as if I should've knocked."
      ],
      ask: [
        [
          'Have you asked next door?',
          "I've asked the whole road. Somebody offered me a tortoise.",
          "Nobody's lost him"
        ],
        [
          'Can you keep him safe for now?',
          "Oh, yes. He's made himself at home. I've moved the mower out for him.",
          'hold'
        ],
        ['Is he hurt?', "No, he's fine. He's had a packet of radish seeds.", 'Not hurt'],
        ["What's he like?", "Bossy. I've stopped going in without a reason.", 'Bossy']
      ],
      why: "Nobody's missing him. He'd better come here, and then somebody can get at their trowel.",
      bun: {
        sex: 'boy',
        trait: 'bossy',
        from: 'found in a shed, eating a seed packet',
        tale: [
          '{n} seems to think his hutch is a shed, and that you should knock.',
          '{n} found your seed packets. He read one, and then he ate it.',
          "{n} sat on your boots, so you couldn't go home. It worked for twenty minutes."
        ]
      }
    },
    {
      ch: 1,
      hold: 20,
      gate: 1,
      fix: 'help',
      open: [
        "We're moving, and the new landlord says no pets. It's in capitals.",
        "She's the best one in our house. I'd sooner leave my brother."
      ],
      ask: [
        ['When do you move?', "Not for three weeks, but I've packed already. I pack when I'm upset.", 'hold'],
        ['Have you asked the landlord nicely?', 'Are you allowed to ask them?', 'keep'],
        ["What's she like?", "She licks the telly when the snooker's on.", 'Likes the snooker'],
        ['Is she neutered?', "Yes, and she's had her jabs. She's got her own little card.", 'Neutered, jabs done']
      ],
      why: "You write to the landlord together, and you put a photo in. The answer comes back in capitals, and it's YES."
    },
    {
      ch: 1,
      hold: 6,
      fix: 'help',
      many: 2,
      open: [
        "Our two have fallen out. There's fur up the curtains.",
        "We think one of them's got to go, only we can't agree which."
      ],
      ask: [
        [
          'Did they use to get on?',
          'For ages. They used to share a slipper. It all started this month.',
          'They got on until this month'
        ],
        ['Are they neutered?', 'No. Should they be? Hang on. He says he told me that.', "Neither of them's neutered"],
        ['Is anybody hurt?', "No. They're a bit bald in places, but so are the curtains.", "Nobody's hurt"],
        ['Are they apart now?', "Since Tuesday. One of them's in the bath.", 'hold']
      ],
      why: "It's their age. They stay apart, they both get neutered, and then they start again slowly, somewhere new. Nobody has to go."
    },
    {
      ch: 1,
      hold: 0,
      fix: 'take',
      now: 1,
      open: [
        'There was a box by our bins this morning, and it moved.',
        "It's a rabbit. Somebody had taped the lid down."
      ],
      ask: [
        ['Is she hurt?', "I don't think so. She's just very, very still.", 'ill'],
        ['Is she eating?', "She's had some of my lunch. She left the tomato.", 'Eating a bit'],
        [
          'Is she warm and dry now?',
          "She's in my best towel. I can't have her here, though. I've got two dogs, and they know.",
          'hold'
        ],
        ['Can you bring her over?', "I can be there by two. I'll tell work it's the dentist.", 'Could be here by two']
      ],
      why: "Nobody's coming back for her. That's what you're for.",
      bun: {
        sex: 'girl',
        trait: 'shy',
        from: 'left by the bins, in a box with the lid taped down',
        tale: [
          "{n} won't go near cardboard.",
          '{n} sniffed a box today, and then she kicked it.',
          "{n} has eaten the box. That's the end of that."
        ]
      }
    },
    {
      ch: 1,
      hold: 7,
      gate: 1,
      fix: 'list',
      alt: 'take',
      open: [
        "My grandad's gone into a care home. He's all right. He's already running the quiz.",
        "It's his rabbit. They won't let him have his rabbit."
      ],
      ask: [
        [
          "Who's feeding him?",
          'I am. I go before work, and then after tea. He always looks past me for Grandad.',
          'Fed twice a day'
        ],
        ['Can you keep going for a bit?', 'About a week. Then my shifts change.', 'hold'],
        ["Has he been to the vet's?", "Grandad's kept every card since he was born. They're in order.", 'vet'],
        [
          'Would your grandad like a photo?',
          "Would he? He'd have it on the wall by dinner.",
          'Grandad would love a photo'
        ]
      ],
      why: "He'll be all right for a week, and then there'll be room. You've promised Grandad a photo.",
      bun: {
        sex: 'boy',
        trait: 'chatty',
        neut: 1,
        jabs: 1,
        from: "Grandad's rabbit. They wouldn't let Grandad keep him",
        tale: [
          '{n} looks up whenever anybody coughs.',
          "You've sent Grandad the photo. He's shown it to everybody, and the window cleaner.",
          'Grandad rang up, so you held the phone by {n}. Neither of them said much. It went on for ten minutes.'
        ]
      }
    },
    {
      ch: 1,
      hold: 14,
      fix: 'help',
      open: [
        "Our daughter's gone off to university, so I suppose I'm ringing about her rabbit.",
        "That's what you do, isn't it? You ring somebody."
      ],
      ask: [
        [
          'Who looks after him now?',
          'I do. We watch the news together. He goes out for the weather.',
          'They watch the news together'
        ],
        ['Has he got a rabbit friend?', "He's got me. Oh, I see. No.", 'No rabbit friend'],
        ['Do you want to give him up?', 'No! Do I not have to?', 'keep'],
        ['Is he well?', "He's in better shape than I am.", 'Very well']
      ],
      why: "He never did have to go. He's stopping where he is, and he's getting a friend to watch the news with."
    },
    {
      ch: 1,
      hold: 10,
      gate: 1,
      fix: 'help',
      many: 1,
      open: ['The man said they were two girls.', "There are seven of them now, and I'd like a word with the man."],
      ask: [
        [
          'Are the babies warm and fed?',
          "Their mum's doing all that. I just stand there.",
          'The babies are warm and fed'
        ],
        ['How old are they?', 'Four days. They look like thumbs.', 'Four days old'],
        [
          'Is the dad still in with her?',
          "Yes. He's been ever so supportive. Is that bad?",
          "Dad's still in with them"
        ],
        ['Can you cope for now?', "I've taken the week off. I've told work it's twins.", 'hold']
      ],
      why: "Dad moves out today, and he goes to the vet's, before there are fourteen of them. Mum and the babies stay where it's quiet."
    },
    {
      ch: 1,
      hold: 0,
      fix: 'take',
      now: 1,
      open: [
        "There's a white rabbit in the park, all on her own, and a spaniel's just seen her.",
        "I'm stood in front of her with my arms out. People are looking."
      ],
      ask: [
        [
          'Can you get her into a box?',
          "She's got in my bag. She's sat on my sandwiches. I've got to be at work in an hour.",
          'hold'
        ],
        [
          'Is she hurt?',
          "I don't think so, but there's nothing of her. She weighs about the same as the sandwiches.",
          'ill'
        ],
        [
          'Is anybody with her?',
          "Only me, and a man shouting 'Leave it'. I don't think he means me.",
          "Nobody's with her"
        ],
        ['How long has she been there?', 'Since Monday, the dog walkers say.', 'There since Monday']
      ],
      why: "A pet rabbit can't live in a park. She's coming straight here, sandwiches and all.",
      bun: {
        sex: 'girl',
        trait: 'zoomy',
        ill: 'thin',
        white: 1,
        from: 'found in the park, being looked at by a spaniel',
        tale: [
          '{n} freezes whenever a dog barks.',
          'A dog barked today. {n} looked up, and then she went back to her hay.',
          '{n} did a full lap of the run, for no reason at all.'
        ]
      }
    },
    {
      ch: 1,
      hold: 14,
      gate: 1,
      fix: 'help',
      open: [
        "We're having a baby next month, and everybody says the rabbit's got to go.",
        "That's my mum, my boss, and a man in the chip shop."
      ],
      ask: [
        ['Do you want her to go?', 'No. I cried in the bread aisle about it. They had to get me a chair.', 'keep'],
        [
          'Could anybody lend you a hand?',
          'My sister keeps offering. I thought she was just being nice.',
          "There's a sister who'd help"
        ],
        [
          'Where does she live?',
          "In the spare room, with her friend. There's a cot in there now. They've both been in it.",
          'Lives with a friend'
        ],
        ['Has she had her jabs?', "Yes, they both have. It's the one thing I've not forgotten.", 'Both had their jabs']
      ],
      why: "Plenty of people have both. The sister's doing the evenings. It turns out she meant it."
    },
    {
      ch: 1,
      hold: 7,
      gate: 1,
      fix: 'list',
      alt: 'take',
      open: [
        "My flatmate's moved out. He took the kettle, and he left me a rabbit.",
        'I came home with a curry, and there he was, sat in the hall.'
      ],
      ask: [
        [
          'Have you rung your flatmate?',
          "He's changed his number. I tried it eleven times, to be sure.",
          "The flatmate can't be found"
        ],
        [
          'Can the rabbit stop with you for a bit?',
          "A week's fine. He's got my bed. I'm on the sofa, because he snores.",
          'hold'
        ],
        [
          'Is he all right with you?',
          "I think so. I looked it all up. There's more of his food in the house than mine.",
          'Well looked after'
        ],
        ['Is he eating?', "Hay, greens, and one of my slippers. I've let him have the other one.", 'Eating well']
      ],
      why: "He's all right where he is for a week. You'll ring when there's a pen.",
      bun: {
        sex: 'boy',
        trait: 'cuddly',
        from: 'left behind by a flatmate, who took the kettle',
        tale: [
          '{n} snores. You can hear it from the gate.',
          '{n} always slept by the door, just in case. Last night he slept in the middle.',
          '{n} fell asleep on your foot, so you missed your tea.'
        ]
      }
    },
    {
      ch: 1,
      hold: 10,
      gate: 1,
      fix: 'help',
      open: ["He's weed on the new sofa.", 'He did it twice, and he looked at me all the way through.'],
      ask: [
        ['How old is he?', "Nearly one. We'd got a little cake planned.", 'Nearly one'],
        ['Is he neutered?', "No. Would it help? I'll get it done tomorrow. I'll have it done myself.", 'Not neutered'],
        ['Do you still want him?', 'More than I want the sofa.', 'keep'],
        [
          'Has he got a rabbit friend?',
          'Not yet. We were going to ask you about that, before the sofa.',
          'No rabbit friend'
        ]
      ],
      why: "He's a teenager. Getting him neutered stops most of that. It won't do anything for the sofa."
    },
    {
      ch: 1,
      hold: 0,
      fix: 'take',
      now: 1,
      open: [
        "I clean houses, for when somebody's moved out. This one's got a rabbit in it.",
        "She's in the kitchen. They've left her, and a mop."
      ],
      ask: [
        [
          'How long has she been on her own?',
          "They went on Saturday. I didn't know what to do, so I've cleaned the oven.",
          'On her own since Saturday'
        ],
        [
          'Has she got any water?',
          'She has now. She drank the lot, and then she looked at me till I filled it again.',
          "She's had a good drink"
        ],
        [
          'Is anybody coming back for her?',
          'I rang the landlord, and he laughed. The new people get the keys tonight.',
          'hold'
        ],
        ['How does she look?', "Thin. I think she's been eating the calendar.", 'ill']
      ],
      why: "Nobody's coming back. She's coming here, and the mop can stay where it is.",
      bun: {
        sex: 'girl',
        trait: 'thinker',
        ill: 'thin',
        from: 'left behind in an empty house, with a mop',
        tale: [
          '{n} drinks as if somebody might take the bowl away.',
          "{n} left some water today. She didn't need all of it.",
          "{n} drags her bowl to where she wants it. You've stopped moving it back."
        ]
      }
    },
    {
      ch: 1,
      hold: 10,
      gate: 1,
      fix: 'help',
      open: [
        "I've had it with this litter tray. He goes next to it.",
        "It isn't an accident, either. He looks at the tray first."
      ],
      ask: [
        ['Where is the tray?', 'By the back door. He goes in the corner, by the fridge.', 'Goes by the fridge instead'],
        ["What's in it?", "Nothing. Why, what's meant to be in it?", "The tray's empty"],
        [
          'Is that the only problem?',
          "Yes. He's lovely. He's the only one in our house who comes when I call.",
          'keep'
        ],
        ['Is he neutered?', 'Yes, in the spring. He was very brave about it, and I had to sit down.', 'Neutered']
      ],
      why: 'You tell them to put the tray where he goes, and not where they wish he would. Paper litter in the bottom, and hay on the top.'
    },
    {
      ch: 1,
      hold: 0,
      gate: 1,
      fix: 'take',
      open: [
        'Somebody gave the kids a rabbit for Christmas. Nobody asked me first.',
        "I won't lie to you. It isn't going well."
      ],
      ask: [
        [
          'Who looks after her?',
          "Me, when I remember, and I don't always remember. There, I've said it.",
          'Gets forgotten about'
        ],
        [
          'Would you like to keep her?',
          "No. I've thought about it. She ought to have somebody who'd say yes to that.",
          'keep'
        ],
        [
          'Where is she now?',
          "She's in the garage, in the dark. I went in this morning, and I just thought, not one more day.",
          'hold'
        ],
        ['Is she well?', "She keeps lifting her feet up. I don't know what that means.", 'ill']
      ],
      why: "That wasn't easy to say, and it was the right thing to do. She's coming today.",
      bun: {
        sex: 'girl',
        trait: 'shy',
        ill: 'hocks',
        from: 'a Christmas present nobody had asked for',
        tale: [
          '{n} has lived in the dark. She screws her eyes up at everything.',
          '{n} found a patch of sun, and sat in it till it moved.',
          "{n} follows the sun round all day now. She's got it worked out."
        ]
      }
    },
    {
      ch: 1,
      hold: 10,
      gate: 1,
      fix: 'help',
      open: [
        "He's bitten me again.",
        [0, "There are three plasters on one thumb. They've got dinosaurs on."],
        'All I ever do is pick him up.'
      ],
      ask: [
        [
          'Does he like being picked up?',
          'Well, no. He bites me. It sounds bad when you say it like that.',
          'Hates being picked up'
        ],
        [
          'What does he do if you sit on the floor?',
          "He sits on my feet, and I can't get up. I've been late for things.",
          'Likes people on the floor'
        ],
        [
          'Is he all right the rest of the time?',
          "He's lovely. He follows me round. He came in the bathroom.",
          'Lovely the rest of the time'
        ],
        ['Do you want to keep him?', "Of course I do. I'd just like my thumb back.", 'keep']
      ],
      why: "Hardly any of them like being picked up. To a rabbit, that's a hawk. You tell them to sit on the floor, and let him do the rest."
    },

    /* ---------- from chapter 2 ---------- */
    {
      ch: 2,
      hold: 4,
      fix: 'list',
      open: [
        "My dog's in love with my rabbits, and they're not in love with him.",
        "He sings to them, through the door. That's him now."
      ],
      ask: [
        ['Are they safe where they are?', "For a few days. There's a door, and a chair, and me.", 'hold'],
        [
          'Would you like to keep them?',
          "I've tried for a year. They only come out from behind the washing machine when he's at the park.",
          'keep'
        ],
        ['How many are there?', "Two. They're sisters. They do everything together, except relax.", 'pair'],
        ["Have they been to the vet's?", "They've had their jabs. They've not been neutered.", 'vet']
      ],
      why: "That door'll do for a few days. After that, it's your turn.",
      bun: {
        pair: 1,
        sex: 'girl',
        trait: 'messy',
        trait2: 'greedy',
        jabs: 1,
        from: 'two sisters who lived with a very keen dog',
        tale: [
          '{n} and {f} sleep facing the door.',
          'A dog barked somewhere. {f} went and sat in front of {n}.',
          '{n} and {f} sleep on their sides now, with their feet out. Neither of them is on guard.'
        ]
      }
    },
    {
      ch: 2,
      hold: 5,
      gate: 1,
      fix: 'help',
      cost: 30,
      open: [
        "I can't get a brush through her any more. She's gone solid.",
        "I was poorly, and I let it go, and now I don't know where to start."
      ],
      ask: [
        ['Would you like to keep her?', "Yes. Course I would. I'm just so ashamed of it.", 'keep'],
        ['Can you manage for now?', 'For a few days, yes.', 'hold'],
        [
          'Is she sore?',
          "I think it pulls. She won't let me near it, and I don't blame her.",
          "Her coat's one big knot"
        ],
        ['Have you tried a groomer?', 'Are there groomers? For rabbits?', 'Never been to a groomer']
      ],
      why: "You pay half the groomer's bill. After that it's ten minutes a day, with the telly on."
    },
    {
      ch: 2,
      hold: 2,
      gate: 1,
      fix: 'help',
      cost: 45,
      open: [
        "He's got a bad eye, and I've got four pounds.",
        "I went to the vet's, and I stood outside for a bit. I didn't go in."
      ],
      ask: [
        ["How bad's the eye?", "It's weepy, and he won't open it.", 'One weepy eye'],
        ['Can it wait?', "Not long. He's gone quiet, and he's never quiet.", 'hold'],
        ['Would you like to keep him?', "Some days he's the only one I talk to.", 'keep'],
        ['Is he eating?', 'Yes, all of it. He even had the label.', 'Eating well']
      ],
      why: "You ring the vet's, and tell Steph to put it on your bill. He'll be home tonight, with his drops."
    },
    {
      ch: 2,
      hold: 8,
      gate: 1,
      fix: 'list',
      open: [
        "I teach Class 3, and we've got a class rabbit. We've had a meeting, and we think he should retire.",
        "He wasn't at the meeting. He was under the sink."
      ],
      ask: [
        ['Do you want to keep him?', "I'd love to, but he needs a rabbit, and he's got thirty children.", 'keep'],
        ['Can he stay a bit longer?', "Another week or so. I'll keep the recorders away from him.", 'hold'],
        ["What's he like?", "Patient. He's heard the seven times table more than any rabbit alive.", 'Very patient'],
        ["Has he been to the vet's?", "He's neutered. Nobody seems to know about his jabs, so I'd say no.", 'vet']
      ],
      why: "He can hang on till there's room. Class 3 are making him a leaving card. He's on it twice.",
      bun: {
        sex: 'boy',
        trait: 'thinker',
        neut: 1,
        from: 'a class rabbit, retired from Class 3',
        tale: [
          '{n} sits up straight when he hears a bell.',
          'Class 3 have sent him thirty letters. One of them says "Sorry about the drums".',
          "A bell went, and {n} didn't even look up."
        ]
      }
    },
    {
      ch: 2,
      hold: 3,
      gate: 1,
      fix: 'take',
      open: ['We got him for Easter, as a surprise.', 'It turns out nobody in our house likes surprises.'],
      ask: [
        ['Would you like to keep him?', "No. We should've thought about it, and we didn't.", 'keep'],
        ['How long can he stay?', "A few days. We go away on Friday, and I can't leave him with my dad again.", 'hold'],
        [
          'Where does he live?',
          'In a hutch, by the back door. He watches us have our tea.',
          'In a hutch by the back door'
        ],
        ['Is he well?', 'He falls over a lot. We thought he was doing it on purpose.', 'ill']
      ],
      why: "They've been straight with you. He can have somebody who planned him this time.",
      bun: {
        sex: 'boy',
        trait: 'clumsy',
        from: 'an Easter surprise',
        tale: [
          '{n} came with a ribbon on. You took it off.',
          '{n} fell off a flat floor. Then he did it again, to check.',
          '{n} jumped, and twisted, and landed the right way up. Neither of you could believe it.'
        ]
      }
    },
    {
      ch: 2,
      hold: 5,
      fix: 'take',
      open: [
        "It's the village hall. We've got a rabbit living under the stage.",
        'She came out in the middle of the tap dancing. She got more applause than we did.'
      ],
      ask: [
        [
          'Does she belong to anybody?',
          'We asked, over the microphone. Somebody thought it was the raffle.',
          'keep',
          "Nobody's claimed her"
        ],
        [
          'Is she safe there for now?',
          "For now. The brass band's on Friday, and I wouldn't wish that on anybody.",
          'hold'
        ],
        ['Is she eating?', "She's had half a hamper. She left the chutney.", 'Eating well'],
        ['Does she look well?', "One of her eyes is weepy. She's got a lot of presence, though.", 'ill']
      ],
      why: "Nobody's claimed her, and she can't live under a stage. Not with a brass band on it.",
      bun: {
        sex: 'girl',
        trait: 'chatty',
        ill: 'eye',
        from: 'found under the stage at the village hall',
        tale: [
          '{n} hides when anybody claps.',
          '{n} thumped along to the radio, and she was in time.',
          '{n} did a binky in front of eleven people. Then she waited for them to clap.'
        ]
      }
    },
    {
      ch: 2,
      hold: 14,
      gate: 1,
      fix: 'help',
      open: [
        'I was thinking of letting her have one litter, before I get her done.',
        "My neighbour says it's good for them. My neighbour's got a boy."
      ],
      ask: [
        ['What would it be good for?', "Do you know, she didn't say.", 'No good reason for it'],
        ['Where would the babies go?', 'I thought you might know some people.', 'Nowhere for the babies to go'],
        ['Do you want to keep her?', 'Oh, yes. She runs the place.', 'keep'],
        ['Is she neutered?', 'Not yet, no.', 'Not neutered yet']
      ],
      why: "It isn't good for them. You show them your waiting list, and they read it to the bottom. She's booked in to be neutered on Tuesday."
    },
    {
      ch: 2,
      hold: 14,
      gate: 1,
      fix: 'list',
      open: [
        "We're moving to Spain, and he can't come.",
        "He's no good in the heat. He has to lie on the tiles in April."
      ],
      ask: [
        ['When are you off?', "Two weeks on Friday. I've learnt how to order a sandwich.", 'hold'],
        [
          'Could he not go with you?',
          "We asked the vet, and she said she'd rather he didn't. I've been upset about it for a month.",
          'keep'
        ],
        ["What's he like?", "Hungry. He's always just had his tea, and he'll tell you he hasn't.", 'Always hungry'],
        ['Has he had his jabs?', "All of them, and he's neutered. I've made you a folder.", 'vet']
      ],
      why: "There's plenty of time. He'll come when you've got the room, with his folder.",
      bun: {
        sex: 'boy',
        trait: 'greedy',
        neut: 1,
        jabs: 1,
        from: 'a family who moved to Spain',
        tale: [
          '{n} came with his own suitcase. It was nearly all hay.',
          'A postcard came from Spain, and {n} ate the stamp.',
          "The postcard's up on {n}'s wall. There isn't much of Spain left."
        ]
      }
    },
    {
      ch: 2,
      hold: 3,
      fix: 'help',
      open: [
        "I've got to go into hospital for two weeks, and there's nobody to feed her.",
        "I've put it off twice already, because of her."
      ],
      ask: [
        ['When do you go in?', "Monday. They've sent me a list. It says to bring slippers.", 'hold'],
        ['Do you want her back afterwards?', "Of course I do. She's who I'm getting well for.", 'keep'],
        [
          'Is she easy to look after?',
          'She sleeps, and she eats, and she likes to have the quiz on.',
          'Easy to look after'
        ],
        ['Who lives near you?', "There's a lady at number 6. We nod.", "There's a lady at number 6"]
      ],
      why: "You ring the lady at number 6. She's got a key now, and a list. They've already watched one quiz."
    },
    {
      ch: 2,
      hold: 14,
      fix: 'help',
      open: [
        "He's chewed through the broadband.",
        "I work from home. I'm ringing you from the end of the garden, with my arm up."
      ],
      ask: [
        ['What else has he got to chew?', "Nothing. Is that what I've done wrong?", 'Nothing to chew'],
        ['Where are your wires?', 'Everywhere. Mostly at about rabbit height.', 'Wires everywhere'],
        ['Do you want to keep him?', "Yes. He comes to all my meetings. He's better at them than I am.", 'keep'],
        ['Is he neutered?', 'Yes. This is him calmed down.', 'Neutered']
      ],
      why: "You tell them to put the wires up high, and to give him apple twigs and a big box of hay. He's been put in charge of security."
    },
    {
      ch: 2,
      hold: 14,
      fix: 'help',
      open: ['I wanted a cuddly one, and she just sits there.', "She looks at me like I've come to read the meter."],
      ask: [
        ['Do you pick her up?', 'Every night, for a cuddle. She goes stiff as a board.', 'Goes stiff when picked up'],
        ['Where do you sit?', "On the sofa. She's on the floor.", 'Sits up on the sofa'],
        ['Do you want to keep her?', "I do. I just don't think she wants to keep me.", 'keep'],
        ['Is she eating?', 'Yes, but ever so quietly.', 'Eating, very quietly']
      ],
      why: 'You tell them to get down on the floor, and stay there. You hear them do it. Then, a bit later, very quietly, you hear "She\'s on my leg."'
    },

    /* ---------- from chapter 3 ---------- */
    {
      ch: 3,
      hold: 6,
      gate: 1,
      fix: 'list',
      open: ["We bought two sisters. It turns out one of them's a Kevin.", "We've got nine now."],
      ask: [
        ['Is Kevin on his own now?', "He's been to the vet's. He isn't speaking to us.", "Kevin's been to the vet's"],
        [
          'How many can you keep?',
          "Seven. My wife's made a chart. There are two left over, and they're always together.",
          'pair'
        ],
        ['Can they wait a week?', "They can. They've got my office. I'm in the car.", 'hold'],
        ["Have they been to the vet's?", "Not yet. They've only just stopped being tiny.", 'vet']
      ],
      why: "You'll have the two of them, as soon as there's a pen. Kevin sends no message.",
      bun: {
        pair: 1,
        sex: 'girl',
        trait: 'zoomy',
        trait2: 'clumsy',
        hearts: 2,
        from: "two of a litter of seven. Their dad's called Kevin",
        tale: [
          '{n} and {f} do everything twice, and very fast.',
          '{n} stopped for a rest, and {f} fell over her.',
          '{n} and {f} came and sat with you. They were still for nearly a minute.'
        ]
      }
    },
    {
      ch: 3,
      hold: 2,
      fix: 'take',
      open: [
        "I work at the pet shop. I'm not meant to be ringing you.",
        "There's one here who's got too big to sell, and they want the cage back."
      ],
      ask: [
        [
          'How long has she been there?',
          "All year. She's been £35, and then £20, and now she's got a yellow sticker on.",
          'In the shop all year'
        ],
        ['When do they want the cage?', 'By the end of the week.', 'hold'],
        ['Is she well?', "Her feet are sore. It's a wire floor. I've put my jumper in there.", 'ill'],
        ['Could you have her?', 'I live in a caravan. I did measure it.', 'keep']
      ],
      why: "She's waited long enough. She can come today, and the jumper can come with her.",
      bun: {
        sex: 'girl',
        trait: 'digger',
        ill: 'hocks',
        shop: 1,
        from: 'a pet shop that wanted the cage back',
        tale: [
          '{n} has never been on grass. She put one foot on it, and took it back.',
          '{n} got as far as two feet on the grass today.',
          "{n} lay down in the grass, and wouldn't come in for her tea."
        ]
      }
    },

    /* ---------- from chapter 4 ---------- */
    {
      ch: 4,
      hold: 3,
      gate: 1,
      fix: 'take',
      open: [
        "He drops his food, and he dribbles. It's his teeth.",
        "The vet says they'll always want looking after, and I've run out of money for always."
      ],
      ask: [
        ['Would you like to keep him?', "I would. I've sold the bike. I just can't keep on doing it.", 'keep'],
        ['Can he wait?', "A few days. I'm getting good at mashing.", 'hold'],
        ['What does he need?', 'Soft food, and a dentist. A very small one.', 'ill'],
        ['Has he had his jabs?', "Yes, and he's neutered. I did all that first.", 'vet']
      ],
      why: "He'll need a special sort of home, and that might take a while. He's got this one till then.",
      bun: {
        sex: 'boy',
        trait: 'greedy',
        ill: 'teeth',
        neut: 1,
        jabs: 1,
        from: 'somebody who sold a bike to keep him',
        tale: [
          '{n} looks at the hay, and then he looks at you. You chop his greens up small.',
          '{n} ate a whole bowl of soft food, and then he started on your sleeve.',
          '{n} ate some hay. Real hay. You rang Rebecca just to tell her.'
        ]
      }
    },
    {
      ch: 4,
      hold: 1,
      fix: 'take',
      now: 1,
      open: [
        "Her head's gone right over to one side.",
        "The vet says she can get better, but it'll be weeks, and somebody's got to be there. I work nights."
      ],
      ask: [
        ['Has a vet seen her today?', "Yes. She's had her medicine. She just can't be left.", 'ill'],
        ["What's she like?", 'She still runs the house. She just does it in circles.', 'Still runs the house'],
        ['Can you manage tonight?', "Tonight, yes. I've rung in sick.", 'hold'],
        ['Would you like to keep her?', "I'd like her to get better. I've worked out I can't have both.", 'keep']
      ],
      why: "It'll be weeks of work, and it's all for one rabbit. That's all right. That's what you do.",
      bun: {
        sex: 'girl',
        trait: 'bossy',
        ill: 'tilt',
        neut: 1,
        jabs: 1,
        from: 'somebody who works nights',
        tale: [
          '{n} sees everything at an angle.',
          "{n} fell over, got up, and looked at you as if you'd pushed her.",
          '{n} hopped in a straight line. Nearly.'
        ]
      }
    },
    {
      ch: 4,
      hold: 6,
      gate: 1,
      fix: 'list',
      open: [
        "Mum's moved in with my sister. My sister's got three cats, and they've had a vote.",
        "It's Mum's rabbit. He's eleven. Who's going to want one that's eleven?"
      ],
      ask: [
        ['Could your sister not have him?', 'It was three to one. He abstained.', 'keep'],
        ['Can he wait a week?', "He's very good at waiting. He's had eleven years of my mum getting ready.", 'hold'],
        ['Is he well?', "He creaks. The vet calls him a marvel, and he's let it go to his head.", 'ill'],
        ['Has he had his jabs?', 'Every year since he was born.', 'vet']
      ],
      why: "You do, for a start. He can come as soon as there's a pen.",
      bun: {
        sex: 'boy',
        trait: 'thinker',
        old: 1,
        neut: 1,
        jabs: 1,
        hearts: 1.5,
        from: 'eleven years with the same lady',
        tale: [
          "{n} is eleven. He gets up when he's ready.",
          '{n} has trained you to bring his greens to him.',
          '{n} did half a binky. It took him all afternoon.'
        ]
      }
    },
    {
      ch: 4,
      hold: 5,
      fix: 'list',
      open: [
        "We're a rescue as well. We're closing.",
        "They've all gone but two. They're the ones nobody ever picked."
      ],
      ask: [
        ['How long have you got?', "Five days. I've already given the kettle away.", 'hold'],
        ['Do they need the vet?', "No, that's all done. We did that before anything.", 'vet'],
        ['Are they a pair?', "They weren't. Then everybody else went, and they moved in together.", 'pair'],
        ['What are they like?', "Ordinary. That was always the trouble. They're lovely.", 'Ordinary, and lovely']
      ],
      why: "You don't even look at how many pens you've got. Of course you'll have them.",
      bun: {
        pair: 1,
        sex: 'girl',
        trait: 'shy',
        trait2: 'cuddly',
        neut: 1,
        jabs: 1,
        hearts: 1.5,
        from: 'the last two from a rescue that closed',
        tale: [
          "{n} and {f} don't come to the front when there are visitors. They've given up on that.",
          'Somebody asked which one was {n}, and {n} looked up.',
          'Two people stopped today, just for {n} and {f}.'
        ]
      }
    }
  ];

  /* what they say to your answer. The ones ending in 0 are for when it was not the kindest one. gate: only said at the gate */
  D.CALLSAY = {
    take: [
      "Oh, thank you. I didn't sleep, working out how to ask you.",
      "Really? Just like that? I'd practised a whole speech.",
      'Thank you. I might just sit in the car for a minute first.',
      "Right. Good. I'll bring the blanket as well.",
      "Thank you. I'm all right. I've just got something in both my eyes.",
      "I'll bring what's left of the hay. It's good hay."
    ],
    take0: [
      'Oh. All right. I thought you might know another way.',
      "If you think that's best. I'll go and get the carrier."
    ],
    help: [
      "Is that all it is? I've been awake for a week.",
      "So I don't have to? I can just go home?",
      "I'm writing this down. I'm writing it on my hand. Go on.",
      'Nobody told me that. Why does nobody tell you that?',
      'Can I ask you again if I get stuck?',
      'I feel a bit daft now. A happy sort of daft.'
    ],
    help0: ["I've tried all that. I did say.", "All right. I'll have another go. I don't think it'll work, though."],
    list: [
      "That's fine. I'd sooner wait, and have it be you.",
      'I can do that. Will you really ring?',
      'Thank you. That gives me time to say goodbye properly.',
      "I'll keep my phone on. I'll keep it in my hand."
    ],
    list0: [
      "I haven't got a few days. That's the trouble.",
      'Oh, right. I think I just wanted somebody to talk it through with.'
    ],
    refer: [
      "Are they nice? I'll trust you.",
      "Anywhere you'd send your own is good enough for me.",
      "Thank you for asking them. I didn't know who else there was."
    ],
    refer0: ["Oh. I'd sort of hoped it would be you.", "All right, I'll ring them. Thanks anyway."],
    no: [
      'No, I understand. Thanks for being straight with me.',
      "That's all right. You can't have everybody.",
      "OK. There's one more number on my list."
    ],
    no0: ['Oh. Right. Sorry to have bothered you.', "I see. I don't know why I thought you'd say yes."],
    gate0: "Oh. I can see an empty one from here, that's all."
  };
  D.CALLNO = {
    ok: 'You told them the truth, and gave them two more numbers to try.',
    bad: 'There was a pen free the whole time.'
  };
  D.NOISE = [
    "There's a new film out about a rabbit, and {p} has gone rabbit mad.",
    "There's a big new estate in {p}, and none of them have met you yet.",
    'Somebody in {p} is giving rabbits away online.'
  ];

  /* ---------- once the special ones have all been. The facts are different every time.
     o = what they say, f = where the rabbit is from, t = the past, as it comes out. Keep the order, and put new ones at the end ---------- */
  D.GEN = {
    open: [
      {
        o: ["We've run out of room.", "We've run out of patience as well. I'd sooner tell you that than pretend."],
        f: 'a family who ran out of room',
        t: [
          '{n} takes up as little space as {s} can.',
          '{n} stretched right out today. {S} goes on for ages.',
          '{n} sleeps across the doorway, so you step over {h}.'
        ]
      },
      {
        o: [
          "I've got a new job, and I'm never in.",
          "{S} sits by the door till I get back. I can see {h} on the camera. I've stopped looking at the camera."
        ],
        f: 'somebody who was never home',
        t: [
          '{n} sits by the gate till you come back.',
          'You were ten minutes late, and {n} had started without you.',
          "{n} doesn't wait up for you any more. {S} knows you're coming."
        ]
      },
      {
        o: [
          "We've split up. The frying pan went, and I got the rabbit.",
          "I keep thinking I'd sooner have had the frying pan, and that isn't fair on {h}."
        ],
        f: 'somebody who would sooner have had the frying pan',
        t: [
          "{n} watches the door when there's shouting on the radio.",
          "You've turned it over to the gardening programme. {n} approves.",
          '{n} likes the man who talks about compost. So do you, now.'
        ]
      },
      {
        o: [
          "My asthma's got worse, and it's the hay.",
          "It's never been {p} fault. I'd like that written down somewhere."
        ],
        f: "somebody who couldn't breathe near hay",
        t: [
          '{n} came with a page of notes. It says "Likes the blue blanket" three times.',
          "You sent a photo of the blue blanket. They rang up, and couldn't talk for a bit.",
          '{n} let you have a corner of the blue blanket.'
        ]
      },
      {
        o: [
          "The kids don't go down to {h} any more.",
          "It's a long garden, and {s}'s at the end of it. I'm not much better."
        ],
        f: 'the far end of a long garden',
        t: [
          '{n} is surprised every time somebody comes.',
          '{n} was waiting at the front today, just in case.',
          '{n} knows which boots are yours.'
        ]
      },
      {
        o: [
          "We got {h} a friend, and they can't stand each other.",
          "There's tape down the middle of the kitchen. I cook on one side, and wash up on the other."
        ],
        f: 'one half of a kitchen',
        t: [
          "{n} won't cross a straight line.",
          "You've swept all the lines away. {n} put one foot over where one used to be.",
          "{n} goes where {s} likes now. It's mostly under your feet."
        ]
      },
      {
        o: [
          "I'm allergic to {h}. I've been pretending I'm not.",
          "It's been four years. My wife thinks I cry at everything."
        ],
        f: 'somebody who sneezed for four years',
        t: [
          '{n} jumps when you sneeze, so you go outside to do it.',
          "They've written. They miss {h}, and they can smell toast again.",
          'You sneezed, and {n} just looked at you.'
        ]
      },
      {
        o: [
          "Next door have moved, and they've left their rabbit.",
          "I've been feeding {h} through the fence. {S}'s got through a lot of kale."
        ],
        f: 'left behind next door, and fed through a fence',
        t: [
          '{n} still eats with {p} nose through the wire.',
          '{n} ate in the middle of the run today, like everybody else.',
          'The neighbour came to visit. {n} knew the jumper.'
        ]
      },
      {
        o: ["I've found one on the canal path.", "{S} came right up to me, as if we'd got an appointment."],
        f: 'found on the canal path',
        lost: 1,
        t: [
          '{n} likes to know where the gates are.',
          '{n} has stopped checking the gates. {S} checks the greens.',
          '{n} walks along next to you now. People move over.'
        ]
      },
      {
        o: [
          "They're inspecting the flat on Monday, and we're not allowed a rabbit.",
          "I've tried {h} in the wardrobe. You can hear {h} eating."
        ],
        f: "a flat that didn't allow rabbits",
        t: [
          '{n} goes very quiet when {s} hears keys.',
          "You rattle your keys, and then you give {h} parsley. You've done it every day this week.",
          '{n} comes running when {s} hears keys.'
        ]
      },
      {
        o: [
          "{S} was the school's, and then the teacher's, and then {s} was mine.",
          "I think {s}'d like to stop somewhere."
        ],
        f: 'three homes in two years',
        t: [
          "{n} hasn't unpacked. {S} keeps {p} hay in one neat pile.",
          '{n} has started using the other corner.',
          "There's hay everywhere. {n} lives here now."
        ]
      },
      {
        o: ["{S} was my mum's.", "I don't know the first thing about rabbits. Mum knew all of it."],
        f: 'a lady who loved rabbits',
        t: [
          '{n} looks up whenever {s} sees a cardigan.',
          'You put the quiz on, the way they used to, and {n} came and sat by it.',
          '{n} sleeps all the way through the quiz now. You think that might be what it was for.'
        ]
      },
      {
        o: [
          'Somebody won {h} at a fair, and gave {h} to me.',
          "I didn't think you could still do that. I've written to the council."
        ],
        f: 'a prize at a fair',
        t: [
          '{n} is frightened of music.',
          'An ice-cream van went past, and {n} stayed where {s} was.',
          '{n} thumped along to the ice-cream van.'
        ]
      },
      {
        o: [
          "The baby's allergic to {h}. We found out the hard way.",
          "Everybody's all right. We're just very sad about it."
        ],
        f: 'a family with a new baby',
        t: [
          '{n} looks into every pram.',
          "They've sent a photo of the baby. You showed it to {n}, and {s} tried to eat it.",
          "The baby's photo is on the wall now, where {n} can't reach."
        ]
      },
      {
        o: [
          "I've got six. I was only meant to have two.",
          "I can't pick which one goes. I've been stood there all morning."
        ],
        f: 'one of six, when there should have been two',
        t: [
          '{n} eats fast, with {p} elbows out.',
          "{n} keeps stopping, to check there's still plenty.",
          '{n} walked away from a full bowl. You nearly rang somebody.'
        ]
      },
      {
        o: ["We're selling the farm.", "{S}'s always lived with the chickens. I don't think anybody's told {h}."],
        f: 'a farm, and a lot of chickens',
        t: [
          '{n} gets up at four, and thinks you should as well.',
          '{n} scratched at the ground, looked under it, and seemed satisfied.',
          "{n} slept in till seven. {S}'s retired."
        ]
      },
      /* lost: 1 is somebody who's turned up. Whoever's ringing doesn't know a thing about them, and sometimes there's a family out looking */
      {
        o: ["There's a rabbit in my greenhouse.", "I haven't got a rabbit. I've hardly got a greenhouse, now."],
        f: 'found in a greenhouse, behind the watering can',
        lost: 1,
        t: [
          '{n} likes it warm. {S} sits wherever the sun is, and says nothing.',
          "It rained all day. {n} watched it, and didn't once ask to go out.",
          '{n} went out in the drizzle, got wet, and seemed to think it was worth it.'
        ]
      },
      {
        o: ["A rabbit's just walked into the library.", "{S}'s in Gardening. I've had to close Gardening."],
        f: 'found in the library, in Gardening',
        lost: 1,
        t: [
          "{n} goes still when it's quiet. {S}'s listening.",
          'You read {n} the back of the hay bag. {S} stayed to the end.',
          '{n} turned over a page of your notebook, with {p} teeth.'
        ]
      },
      {
        o: ["We've got one on the bowling green.", "{S} won't shift, and there's a match at two."],
        f: 'found on a bowling green, ten minutes before a match',
        lost: 1,
        t: [
          '{n} only sits on the flattest bit.',
          'Somebody rolled a ball past. {n} watched it all the way.',
          "{n} nudged the ball back. You've played four times since."
        ]
      },
      {
        o: [
          'I opened the garage, and there was a rabbit in it.',
          "It's been locked since Sunday. I don't know which of us was more surprised."
        ],
        f: 'found in a locked garage',
        lost: 1,
        t: [
          '{n} jumps at the sound of a key.',
          'You dropped your keys, and {n} only looked up.',
          '{n} meets you at the gate now. {S} knows the sound of your keys.'
        ]
      }
    ],
    /* what somebody says about a rabbit they've only just met, in the same order as the questions under q */
    lost: {
      keep: [
        "I'd love to, but {s} isn't mine. And I've got two cats.",
        "{S} must belong to somebody. I'd only get fond of {h}.",
        "I want {h} to go home. I just don't know where that is."
      ],
      vet: [
        "I've no idea. We only met this morning.",
        "{S} hasn't said.",
        "How would I know? We've only just been introduced."
      ],
      ill: [
        "{S} seems all right. {S}'s eaten my sandwich.",
        '{S} looks better than I do.',
        "Not that I can see. {S} won't hold still."
      ]
    },
    /* what you ask them: one of each comes up */
    q: {
      hold: ['How long can you manage?', 'Can {s} stay where {s} is for a bit?', 'Can it wait?'],
      keep: ['Would you like to keep {h}?', 'If I could help, would you keep {h}?', 'Do you want {h} to go?'],
      ill: ['Is {s} well?', 'How does {s} look?', 'Is anything wrong with {h}?'],
      vet: ["Has {s} been to the vet's?", 'Has {s} had {p} jabs?', 'Is {s} neutered?']
    },
    hold: {
      0: [
        "It's got to be today. I'm so sorry.",
        "I can't do another night. I've asked everybody I know.",
        'No. I start a job in the morning, two hundred miles away.'
      ],
      1: [
        "I can manage a few days, if I've got to.",
        'Till the weekend, but not after that.',
        "A few days. I'm sleeping on the floor as it is."
      ],
      2: [
        "A week or two's fine.",
        "There's no rush. I'd sooner it was right.",
        'As long as it takes. Well, not for ever.'
      ]
    },
    keep: {
      1: [
        "I'd love to keep {h}, if somebody would tell me how.",
        "I want to keep {h}. I think that's why I'm asking you.",
        "I'd keep {h} tomorrow, if I thought I was doing it right."
      ],
      0: [
        "I've tried, and it isn't fair on {h}.",
        "I can't keep {h}. I've thought about it for months.",
        "No, but I can't give {h} what {s} needs."
      ]
    },
    ill: {
      0: [
        'Fit as a flea, as far as I can tell.',
        '{S} eats like a horse. A small one.',
        "{S}'s fine. {S} looks cross, but that's just {p} face."
      ],
      thin: ["{S}'s very thin. You can feel every bone."],
      hocks: ['{P} feet are sore. {S} keeps lifting them up.'],
      coat: ["{P} coat's one big knot."],
      eye: ['One of {p} eyes is weepy, and {s} keeps it shut.'],
      fear: ['{S} shakes when I go anywhere near {h}.'],
      teeth: ["{S} drops {p} food. The vet says it's {p} teeth, and it's for good."]
    },
    vet: {
      2: ["Jabs, neutered, the lot. I've got the cards here.", 'It was all done last year. I saved up.'],
      1: ["{S}'s neutered, but the jabs have run out.", "{S}'s neutered. Nobody ever told me about jabs."],
      0: ["Never. I didn't know you had to.", "Not since I've had {h}.", "No, none of that. I couldn't afford it."]
    },
    why: {
      help: [
        'You talk for twenty minutes. It was only a small problem, with a big worry sat on top of it.',
        'All it needed was a bigger run, and somebody to ask.',
        'You send them a list, and a number to ring. They send you back a photo.',
        'They cry, and then they laugh, and then they go out to buy some hay.'
      ],
      take: ["There was nobody else to ask, so it's you.", 'A pen, some hay, and a bit of peace. You can do that.'],
      list: ["They can manage for now. You said you'd ring, and you will."]
    }
  };
})(globalThis.LD);
