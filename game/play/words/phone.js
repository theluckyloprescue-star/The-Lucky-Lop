/* People who only ring for a word. Nobody is giving up a rabbit here: it's Brenda in the shop, a man selling windows, and a lady
   who wanted the hairdresser. Every call is optional, and nothing is lost by missing one.
   Change anything between the quote marks. {n} is a rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital.
     who     who is ringing, from the list below or from words/helpers.js
     num     1: it comes up as a number you don't know
     met     only once you have met this person
     after   [an earlier call, how many days since]. That is how a story carries on
     from    the first day it can happen. ch: the first chapter
     c       a test. r: which rabbit it is about
     say     what they say first. [0, '...'] is the storyteller
     opts    your answers: tone, you, them (what they say back), and fx for anything that comes of it
     again   1: it can come round again, months later */
(D => {
  Object.assign(D.PEOPLE, {
    steph: { n: "Steph, from the vet's", skin: 'c', hair: 'ginger', top: 'yellow', style: 'bun' },
    gavin: { n: 'Gavin', skin: 'a', hair: 'brown', top: 'cream', style: 'short' },
    rita: { n: 'Rita', skin: 'b', hair: 'grey', top: 'purple', style: 'curly', glasses: 1 },
    ritapink: { n: 'Rita', skin: 'b', hair: 'pink', top: 'purple', style: 'curly', glasses: 1 },
    lobbit: { n: 'Lobbit', skin: 'd', hair: 'black', top: 'yellow', hat: 'post' },
    bank: { n: 'The bank', skin: 'c', hair: 'black', top: 'navy', style: 'bun' },
    tape: { n: 'A recorded message', tape: 1 },
    cheese: { n: 'The cheese helpline', skin: 'a', hair: 'blonde', top: 'yellow', style: 'curly', glasses: 1 },
    survey: { n: 'Somebody with a survey', skin: 'd', hair: 'black', top: 'green', style: 'short', glasses: 1 },
    radio: { n: 'The radio', skin: 'b', hair: 'ginger', top: 'red', style: 'short', beard: 1 },
    field: { n: 'Somebody in a field', skin: 'c', hair: 'brown', top: 'green', hat: 'woolly' },
    easter: { n: 'Somebody planning ahead', skin: 'a', hair: 'black', top: 'yellow', style: 'long' },
    secret: { n: 'A man with a secret', skin: 'd', hair: 'brown', top: 'blue', style: 'curly' },
    small: { n: 'Somebody quite small', skin: 'b', hair: 'black', top: 'red', style: 'bun', kid: 1 },
    boxes: { n: 'A man with forty boxes', skin: 'a', hair: 'grey', top: 'navy', style: 'bald', beard: 1 },
    agent: { n: 'Somebody making an advert', skin: 'c', hair: 'blonde', top: 'suit', style: 'short', glasses: 1 },
    bodge: { n: 'Bodge & Queue', skin: 'd', hair: 'grey', top: 'yellow', style: 'short', apron: 1 },
    council: { n: 'The council', skin: 'b', hair: 'brown', top: 'cream', style: 'bun', glasses: 1 },
    prize: { n: 'A very excited man', skin: 'a', hair: 'blonde', top: 'red', style: 'short' },
    home: { n: 'Somebody who took one home', skin: 'c', hair: 'brown', top: 'blue', style: 'long' },
    norman: { n: 'Norman', skin: 'c', hair: 'grey', top: 'navy', hat: 'flat', glasses: 1 },
    husband: { n: "Brenda's husband", skin: 'b', hair: 'grey', top: 'green', style: 'bald' },
    norway: { n: 'A man in Norway', skin: 'a', hair: 'blonde', top: 'cream', hat: 'woolly', beard: 1 },
    davesmum: { n: "Dave's mum", skin: 'd', hair: 'grey', top: 'red', style: 'curly', apron: 1 }
  });

  /* a rabbit who is here today, and one who has been in a home of their own for a while */
  const here = (g, S) => {
      const l = g.rab.filter(r => !S.away(r) && !r.kits && !r.q);
      return l.length ? l[(g.day * 7) % l.length] : null;
    },
    home = (g, S) => {
      const l = g.gone.filter(r => g.day - r.day > 5 && !S.rabbit(g, r.id));
      return l.length ? l[(g.day * 5) % l.length] : null;
    },
    tale = (g, who) => ((g.tale || {})[who] || {}).i || 0;

  D.RINGS = [
    /* ---------- Brenda ---------- */
    {
      id: 'bags',
      who: 'brenda',
      met: 'brenda',
      say: [
        "Do we need bin bags? I'm stood in front of them.",
        "I know I thought about bin bags last week. I can't remember if I did anything about it."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Get some. You can't have too many.",
          them: ['You can, love. You should see under my stairs.']
        },
        { tone: 'funny', you: 'What do they say?', them: ["They say 'extra strong'. So that's one of us."] },
        { tone: 'blunt', you: "We've got loads.", them: ["Right. I'll back away from them slowly."] }
      ]
    },
    {
      id: 'lockedout',
      who: 'brenda',
      met: 'brenda',
      after: ['bags', 8],
      say: [
        "I've locked myself out, love. I'm ringing from next door's.",
        "It's ever so nice in here. They've got a conservatory."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Do you want me to come and get you?',
          them: ["Oh, no. She's put the kettle on. Give it an hour."]
        },
        { tone: 'funny', you: "Do they know you're there?", them: ['They do now.'] },
        {
          tone: 'blunt',
          you: "Where's your key?",
          them: ["It's in my other cardigan. I can see my other cardigan. It's looking at me through my own window."]
        }
      ]
    },
    {
      id: 'radio',
      who: 'brenda',
      met: 'brenda',
      from: 9,
      again: 1,
      say: [
        "Put the radio on, quick! It's all about rabbits!",
        [0, "You find the radio. You find the batteries. It's a man talking about gravel."],
        "Oh. It's finished now. It was ever so good."
      ],
      opts: [
        {
          tone: 'nosy',
          you: 'What did it say?',
          them: ["That they shouldn't live on their own. I was shouting 'I know!' at it."]
        },
        {
          tone: 'funny',
          you: 'Was it about us?',
          them: ['No, love. It was about some in Belgium. But I thought of you.']
        },
        {
          tone: 'blunt',
          you: "Brenda, I'm up to my elbows.",
          them: ["I won't keep you, then. What are you up to your elbows in? No. Don't tell me."]
        }
      ]
    },

    /* ---------- Keith, from the allotment you can see from here ---------- */
    {
      id: 'wave',
      who: 'keith',
      met: 'keith',
      say: [
        'I can see you.',
        [0, "You look up. There's a man on the allotment, holding a phone to his ear."],
        "That's me, that."
      ],
      opts: [
        { tone: 'kind', you: "I'm waving.", them: ['I know. So am I. No, hang on, that was a wasp.'] },
        {
          tone: 'funny',
          you: "Who's the tall one next to you?",
          them: ["That's the scarecrow. He's a good listener."]
        },
        {
          tone: 'blunt',
          you: 'You could just have shouted.',
          them: ["I did. You didn't hear me. You were on the phone."]
        }
      ]
    },
    {
      id: 'fence',
      who: 'keith',
      met: 'keith',
      after: ['wave', 6],
      say: ['Look out of your window. Is my fence straight?'],
      opts: [
        { tone: 'kind', you: "It's nearly straight.", them: ["Nearly's no good to a fence."] },
        {
          tone: 'funny',
          you: 'Tilt your head a bit.',
          them: [[0, 'He tilts his head. You can see him doing it.'], "That's got it."]
        },
        { tone: 'blunt', you: 'No.', them: ["It'll be your window that's crooked, then."] }
      ]
    },
    {
      id: 'crossword',
      who: 'keith',
      met: 'keith',
      from: 12,
      say: ["Six letters. 'Pulled out of the ground.' I've put MARROW, and now nothing else fits."],
      opts: [
        { tone: 'kind', you: 'Could it be CARROT?', them: ["It could. I don't like it, but it could."] },
        {
          tone: 'funny',
          you: 'Leave MARROW. Change the others.',
          them: ["That's what I've been doing. I've got a river called Wobble."]
        },
        {
          tone: 'nosy',
          you: 'What does four down say?',
          them: ["It says 'See nine across', and nine across says 'See four down'. I think they've fallen out."]
        }
      ]
    },

    /* ---------- Maureen, and her brother ---------- */
    {
      id: 'fish',
      who: 'maureen',
      met: 'maureen',
      say: ["It's only me, duck. I've got nothing to tell you. We had fish."],
      opts: [
        { tone: 'kind', you: 'Was it nice?', them: ['It was a fish, duck. It did its best.'] },
        {
          tone: 'funny',
          you: 'Who had the chips?',
          them: ["Well, that's it. He said he didn't want any, and then he had mine."]
        },
        { tone: 'blunt', you: 'Was that it?', them: ["There was a pudding, but I won't go into it on the phone."] }
      ]
    },
    {
      id: 'hay',
      who: 'farmer',
      met: 'farmer',
      say: ['Hay.', [0, "You wait. There's a tractor somewhere."], 'Thursday.'],
      opts: [
        { tone: 'kind', you: 'Thank you, Mr Oddy. How are you?', them: ['On the phone.'] },
        { tone: 'funny', you: 'Thursday. Hay.', them: ["That's it. You've got the hang of this."] },
        { tone: 'blunt', you: 'What time?', them: ['Daytime.'] }
      ]
    },
    {
      id: 'hayher',
      who: 'maureen',
      met: 'maureen',
      after: ['hay', 1],
      say: ['Did he ring you? He said he was going to ring you. What did he say?'],
      opts: [
        {
          tone: 'kind',
          you: "'Hay', and then 'Thursday'.",
          them: ['Both of them? In one go? He must think the world of you, duck.']
        },
        {
          tone: 'funny',
          you: 'He went on for ages.',
          them: ["Was it the sheep? You can't stop him, once he's on the sheep."]
        },
        { tone: 'blunt', you: 'Not a lot.', them: ["He'll have written it down first, you know. He practises."] }
      ]
    },
    {
      id: 'singing',
      who: 'farmer',
      met: 'farmer',
      after: ['hay', 9],
      say: [[0, 'Nobody says anything. You can hear an engine, and a man singing to a sheep.']],
      opts: [
        { tone: 'kind', you: "That's lovely, Mr Oddy.", them: [[0, 'The singing stops.'], "You've not heard that."] },
        {
          tone: 'funny',
          you: 'Do you do requests?',
          them: [[0, 'The singing stops.'], "She doesn't like the fast ones."]
        },
        { tone: 'blunt', you: "You're sitting on your phone.", them: ["I've sat on worse."] }
      ]
    },

    /* ---------- Mr Pemberton. He never shortens a word ---------- */
    {
      id: 'letter',
      who: 'pemberton',
      met: 'pemberton',
      say: ['Good morning. I am telephoning to say that I shall be writing to you.'],
      opts: [
        {
          tone: 'kind',
          you: "I'll look out for it.",
          them: ['Thank you. It is two pages. I have put a stamp in, so that you may reply.']
        },
        { tone: 'funny', you: 'Could you read it to me?', them: ['Certainly not. You would know how it ends.'] },
        {
          tone: 'blunt',
          you: 'You could just tell me now.',
          them: ['Then I should have wasted a stamp. Good day to you.']
        }
      ]
    },
    {
      id: 'mobile',
      who: 'pemberton',
      met: 'pemberton',
      after: ['letter', 9],
      say: [
        'I have bought a mobile telephone. I am standing in the garden.',
        'I have never spoken to anybody from the garden before.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "What's it like out there?",
          them: ['It is rather pleasant. I can hear you, and also a thrush.']
        },
        {
          tone: 'funny',
          you: "Mind you don't run out of garden.",
          them: ['I have reached the gate. I do not think that I shall attempt the road today.']
        },
        {
          tone: 'blunt',
          you: 'I can see you from here.',
          them: ['So you can. Then I believe we are paying for this unnecessarily.']
        }
      ]
    },
    {
      id: 'sock',
      who: 'pemberton',
      met: 'pemberton',
      after: ['mobile', 7],
      c: g => !!g.beats.pem2,
      say: ['There is a cat here, holding a sock. It is not my cat. I believe that it is your sock.'],
      opts: [
        {
          tone: 'kind',
          you: 'He can have a biscuit for finding it.',
          them: ['He has had three. By which I mean that I happened to see him eat three.']
        },
        {
          tone: 'funny',
          you: 'Has he got the other one?',
          them: ['He gives me to understand that he is working on it.']
        },
        {
          tone: 'nosy',
          you: 'What colour is it?',
          them: ['It is grey, and it has a hole in it. The sock, that is. The cat is perfectly sound.']
        }
      ]
    },
    {
      id: 'norway',
      who: 'norway',
      num: 1,
      met: 'pemberton',
      c: g => tale(g, 'pemberton') > 3,
      say: [
        'Hello. I am ringing from Norway. I play chess with Mr Pemberton.',
        'He writes about you so much. I wanted to hear if you are real.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "We're real. He's very fond of you.",
          them: ['I know it. He let me take a bishop once, and he thinks I did not see.']
        },
        {
          tone: 'funny',
          you: 'Which piece am I?',
          them: ['He says you are the one who keeps picking the others up off the floor.']
        },
        {
          tone: 'nosy',
          you: 'How are you getting on with half a sofa?',
          them: ['It is a third now. He has begun to lie sideways.']
        }
      ]
    },

    /* ---------- Hutch Dave, and his mum ---------- */
    {
      id: 'toobig',
      who: 'dave',
      met: 'dave',
      say: [
        "I've built it too big. It won't go through my gate.",
        "That's your fault, that is. You're the one who said they need the room."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'How big is it?',
          them: ['Twelve foot by eight. I can stand up in it. My mum came out and had her dinner in it.']
        },
        { tone: 'funny', you: 'Take the gate off.', them: ["I have. Now it won't go through the hole."] },
        { tone: 'blunt', you: 'Measure first, Dave.', them: ['I did measure. I measured the rabbit.'] }
      ]
    },
    {
      id: 'itsout',
      who: 'dave',
      met: 'dave',
      after: ['toobig', 5],
      say: [
        "It's out! We had to take the fence down.",
        'Next door helped, and then next door to them. There were fourteen of us in the end. Somebody made a cake.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "I wish I'd seen it.",
          them: ["There's a video. It's nine minutes of my mum shouting 'left a bit'."]
        },
        { tone: 'funny', you: 'How will you get it back in?', them: [[0, 'He goes quiet.'], "I'll ring you back."] },
        { tone: 'blunt', you: "So now you've got no fence.", them: ["No. I know everybody's name, though."] }
      ]
    },
    {
      id: 'davesmum',
      who: 'davesmum',
      num: 1,
      met: 'dave',
      say: ["Is that the rabbit place? I'm Dave's mum. Is he eating?"],
      opts: [
        {
          tone: 'kind',
          you: "He's doing really well. You'd be proud.",
          them: ["I am, love. Don't tell him, or he'll build something."]
        },
        {
          tone: 'funny',
          you: "Which one's Dave? The brown one?",
          them: [[0, 'She laughs for a long time.'], "I'm telling him you said that."]
        },
        { tone: 'blunt', you: 'He ate my sandwich.', them: ["That's him. You've got the right one."] }
      ]
    },

    /* ---------- Sam, who used to nearly ring ---------- */
    {
      id: 'early',
      who: 'sam',
      met: 'sam',
      say: ["It's Sam. Nothing's wrong.", "I'm trying to ring people before I need to. So I'm ringing."],
      opts: [
        {
          tone: 'kind',
          you: "I'm really glad you did.",
          them: ["Yeah? OK. That's it, then. That's the whole call. It went all right, that."],
          fx: { good: 0.2 }
        },
        {
          tone: 'funny',
          you: "How's it going so far?",
          them: ["Good, I think. I wrote a page of notes, and I'm still on 'hello'."]
        },
        {
          tone: 'nosy',
          you: 'What did you have for tea?',
          them: ["Toast. But I had it at the table, off a plate. So that's something."]
        }
      ]
    },
    {
      id: 'reference',
      who: 'sam',
      met: 'sam',
      after: ['early', 10],
      say: [
        "They want to give me another day at work. There's a form.",
        "It says, 'What are you good at?' I've been sat here since two."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Being patient. Put that. Then come and see who agrees.',
          them: ["I've put it in pencil. I'll go over it in pen if it still looks true tomorrow."],
          fx: { good: 0.2 }
        },
        {
          tone: 'funny',
          you: "Put 'sitting'.",
          them: ["I've got a lot of experience. I could get a reference off Bramble."]
        },
        {
          tone: 'blunt',
          you: 'You turn up, Sam. Not everybody does.',
          them: [[0, 'You can hear writing.'], "I've put that. It's quite good, written down."]
        }
      ]
    },

    /* ---------- Femi, Tess and Ash ---------- */
    {
      id: 'panting',
      who: 'femi',
      met: 'femi',
      say: [
        [0, "There's a lot of panting. It isn't Femi."],
        "Sorry! Sorry. They've found out which pocket the phone's in."
      ],
      opts: [
        {
          tone: 'kind',
          you: "That's all right. Hello, everybody.",
          them: ["They've all sat down. I've been trying to get them to sit down since Tuesday."]
        },
        { tone: 'funny', you: 'Who was I talking to?', them: ["The big one. He says you're a very good listener."] },
        {
          tone: 'blunt',
          you: 'What time is it there?',
          them: ["It's the same as yours. I've been up since five, so it feels like tomorrow."]
        }
      ]
    },
    {
      id: 'testme',
      who: 'tess',
      met: 'tess',
      say: ["Test me. Anything about rabbits. I'm on the bus, so it'll have to be a quick one."],
      opts: [
        {
          tone: 'nosy',
          you: 'How much can they see?',
          them: [
            "Nearly the whole way round. The only bit they can't see is right in front of their own nose. I know how they feel."
          ]
        },
        {
          tone: 'kind',
          you: 'What are the big ears for?',
          them: ["Hearing you open the fridge, and cooling down. It's a lot to do with cooling down."]
        },
        {
          tone: 'funny',
          you: 'What do they think about all day?',
          them: ['Hay. Hang on, is that a real question? Is that going to be on the paper?']
        }
      ]
    },
    {
      id: 'thebus',
      who: 'tess',
      met: 'tess',
      after: ['testme', 6],
      say: ["I told the man next to me on the bus that a rabbit's teeth never stop growing. He's moved."],
      opts: [
        {
          tone: 'kind',
          you: "I'd have stayed.",
          them: ["The lady behind did. She's got two at home, and now we've both missed our stop."]
        },
        { tone: 'funny', you: 'Were you smiling when you said it?', them: ["I was. Oh, no. That'll be what did it."] },
        { tone: 'blunt', you: 'Some people just want a bus, Tess.', them: ["That's what he said."] }
      ]
    },
    {
      id: 'pens',
      who: 'ash',
      met: 'ash',
      say: ["I've counted the pens. The writing ones. We had nine on Monday, and now there are four."],
      opts: [
        {
          tone: 'kind',
          you: "I'll get you a new box.",
          them: ["With a lid? I'll write 'pens' on it. With a pen, if we've still got one."]
        },
        {
          tone: 'nosy',
          you: "Who's had them?",
          them: ["I don't like to say. But there's one behind Keith's ear, and it's still got the price on."]
        },
        {
          tone: 'funny',
          you: 'The rabbits are writing a book.',
          them: [
            "I did check the hay. There was one in there. It's been chewed into a point, so it might be better now."
          ]
        }
      ]
    },
    {
      id: 'theplant',
      who: 'ash',
      met: 'ash',
      after: ['pens', 8],
      say: ['I walked past the bank today. The one I used to work at.', "They've put a plant where my desk was."],
      opts: [
        {
          tone: 'kind',
          you: 'Do you miss it?',
          them: [
            "I thought about it the whole way home. I miss the stapler. That's all it is. It was a really good stapler."
          ]
        },
        {
          tone: 'funny',
          you: 'Is the plant any good at it?',
          them: ["It's been there four months, and it's already got its own mug."]
        },
        {
          tone: 'blunt',
          you: "Good. We've got you now.",
          them: [[0, "There's a bit of a silence."], "I'm just writing that down."],
          fx: { good: 0.2 }
        }
      ]
    },

    /* ---------- the vet's ---------- */
    {
      id: 'nothing',
      who: 'vet',
      met: 'vet',
      say: ["It's Rebecca. Nothing's wrong. I have to say that first, or people go quiet."],
      opts: [
        {
          tone: 'kind',
          you: 'Are you all right?',
          them: ["Nobody asks me that. Yes. I'm having a sandwich, sitting down, like a person."]
        },
        { tone: 'funny', you: 'I went quiet anyway.', them: ['I heard. You can breathe out now.'] },
        {
          tone: 'nosy',
          you: "What's happened, then?",
          them: [
            "Nothing. That's why I'm ringing. It's the first time this year, and I wanted somebody to know about it."
          ]
        }
      ]
    },
    {
      id: 'trombone',
      who: 'vet',
      met: 'vet',
      after: ['nothing', 10],
      say: [
        "I've written something down for you, and I can't read it.",
        "It's either 'twice a day', or it's 'trombone'."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'd go with twice a day.",
          them: ["So would I. I'd better find out who's waiting for a trombone."]
        },
        { tone: 'funny', you: "It's the trombone.", them: ['Right. One trombone, to be taken with food.'] },
        { tone: 'blunt', you: 'Get Steph to do your writing.', them: ['She does. This is hers.'] }
      ]
    },
    {
      id: 'theflask',
      who: 'steph',
      met: 'vet',
      say: [
        "It's Steph, from the vet's. I'm the one on the desk. I know where everything is.",
        "There's a flask here with your name on it."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Thanks, Steph. I'll come and get it.",
          them: ["There's no rush. I've washed it. I don't think anybody ever had."]
        },
        {
          tone: 'funny',
          you: 'Is there any tea left in it?',
          them: ["There was. I put it on the yucca. We've had to move the yucca, it's got that big."]
        },
        {
          tone: 'nosy',
          you: 'What else have you got?',
          them: ["Nine umbrellas, and a wedding ring. There's a tortoise as well, but she's coming back for him."]
        }
      ]
    },
    {
      id: 'herlunch',
      who: 'steph',
      met: 'vet',
      after: ['theflask', 8],
      say: ["It's Steph. I need you to ring Rebecca at one o'clock, and ask her if she's had her lunch."],
      opts: [
        {
          tone: 'kind',
          you: "I'll ring her now.",
          them: ["Leave it till one. If she's been warned, she just says yes."]
        },
        {
          tone: 'funny',
          you: "Shall I say I'm her mum?",
          them: ["Her mum's got the two o'clock slot. There's a few of us doing it."]
        },
        {
          tone: 'blunt',
          you: 'Has she had her lunch?',
          them: ['She had half a biscuit, and a spaniel had the other half.']
        }
      ]
    },
    {
      id: 'theduck',
      who: 'steph',
      met: 'vet',
      after: ['herlunch', 7],
      say: ["There's a man in the waiting room with a duck.", "I don't need anything. I just wanted to tell somebody."],
      opts: [
        {
          tone: 'kind',
          you: "Thank you. That's made my day.",
          them: ["I thought it might. I'll ring you if there's another one."]
        },
        { tone: 'funny', you: 'Has it got an appointment?', them: ["It's the ten past two. It's early."] },
        { tone: 'nosy', you: "What's wrong with it?", them: ["Nothing at all. It's come with the cat."] }
      ]
    },
    {
      id: 'thebudgie',
      who: 'steph',
      met: 'vet',
      after: ['theduck', 9],
      say: [
        'Did you just ring us?',
        "Only, there's a budgie who comes in on a Tuesday, and he's learnt to do the phone."
      ],
      opts: [
        {
          tone: 'kind',
          you: "No, it wasn't me.",
          them: ["Then that's nine times I've answered him today. I put him on hold."]
        },
        { tone: 'funny', you: 'What did he want?', them: ["An appointment. I've given him the Tuesday."] },
        { tone: 'blunt', you: 'Put a cloth over him.', them: ['I did. It rang under the cloth.'] }
      ]
    },
    {
      id: 'herbirthday',
      who: 'steph',
      met: 'vet',
      after: ['thebudgie', 9],
      say: ["It's Rebecca's birthday on Friday. She hasn't told anybody, so I'm telling everybody."],
      opts: [
        {
          tone: 'kind',
          you: 'What would she like?',
          them: ["To sit down. We've all put in, and we've got her a chair."]
        },
        { tone: 'funny', you: "I'll bring a rabbit with a bow on.", them: ["She'd only weigh it."] },
        {
          tone: 'blunt',
          you: 'Should you be telling me?',
          them: ["I'm on reception. Telling people things is the whole job."]
        }
      ]
    },

    /* ---------- people you have come across ---------- */
    {
      id: 'goodnight',
      who: 'robin',
      c: (g, S) => !!g.beats.foster1 && g.rab.some(r => S.away(r)),
      say: ["It's Robin. Is it normal if you've started saying goodnight to them? One at a time?"],
      opts: [
        { tone: 'kind', you: "It'd be odd if you didn't.", them: ["Oh, good. I haven't told anybody about the song."] },
        { tone: 'funny', you: 'Do they say it back?', them: ["One of them sneezed. I've decided that counts."] },
        {
          tone: 'blunt',
          you: 'How long does it take?',
          them: ["About half an hour. The goodnight's quick. It's the song that takes the time."]
        }
      ]
    },
    {
      id: 'howfull',
      who: 'olu',
      c: g => !!g.beats.friends,
      again: 1,
      say: ["It's Olu. How full are you?"],
      opts: [
        {
          tone: 'kind',
          you: 'Fairly full. Do you need something?',
          them: [
            "No. I've got an empty pen, and I wanted to tell somebody who'd get it. If you're stuck this week, ring me first."
          ],
          fx: { fav: 1 }
        },
        { tone: 'funny', you: 'How full are you?', them: ['I asked first.'] },
        { tone: 'blunt', you: 'Full.', them: ['Same. I just like hearing somebody else say it.'] }
      ]
    },
    {
      id: 'holes',
      who: 'callum',
      c: g => !!(g.tw.t_choc || g.tw.t_veg),
      again: 1,
      say: [
        "It's Callum, from the shop. I've got a box of spring greens here with holes in. Do you want them?",
        "They're good holes. Something's taken a lot of care."
      ],
      opts: [
        {
          tone: 'kind',
          you: "We'd love them. Thank you.",
          them: ["I'll drop them round. Tell the rabbits they're second-hand."],
          fx: { greens: 3 }
        },
        {
          tone: 'funny',
          you: 'Do we pay by the hole?',
          them: ["If I charged you for the holes, you couldn't afford it."],
          fx: { greens: 3 }
        },
        {
          tone: 'blunt',
          you: 'Is whatever made them still in there?',
          them: [[0, 'You can hear him lifting leaves.'], "He's asleep. I'll leave him here."],
          fx: { greens: 3 }
        }
      ]
    },
    {
      id: 'spelling',
      who: 'nora',
      from: 8,
      say: ["It's Nora, from the paper. How do you spell 'lop'?"],
      opts: [
        { tone: 'kind', you: 'L, O, P.', them: ["Is that all of it? I'd left room for more."], fx: { S: 1 } },
        { tone: 'funny', you: 'With big ears.', them: ["I'm putting that in."], fx: { S: 2 } },
        { tone: 'blunt', you: "It's on the sign.", them: ["I'm in the bath."] }
      ]
    },
    {
      id: 'minister',
      who: 'miss',
      num: 1,
      c: g => !!g.tw.class5,
      say: ["It's the school. Class 5 would like to know if a rabbit can be Prime Minister."],
      opts: [
        { tone: 'kind', you: "I don't see why not.", them: ["I'll tell them. They've already done the posters."] },
        {
          tone: 'funny',
          you: "When's the vote?",
          them: ["We had it this morning. The rabbit won, and Jordan's asked for a recount."]
        },
        {
          tone: 'blunt',
          you: "They'd eat the front door.",
          them: ['I did say that. They thought it was a good policy.']
        }
      ]
    },
    {
      id: 'norman',
      who: 'norman',
      num: 1,
      met: 'keith',
      c: g => tale(g, 'keith') > 1,
      say: ["This is Norman. I expect you've heard about me."],
      opts: [
        { tone: 'kind', you: 'Only good things.', them: ['From Keith?', [0, "There's a pause."], "You're very kind."] },
        { tone: 'funny', you: "You're the man with no dog.", them: ["I've got a marrow. It's a lot less walking."] },
        {
          tone: 'blunt',
          you: 'What are you after, Norman?',
          them: ["That's just what he says. I only want to know what he puts on his beans."]
        }
      ]
    },
    {
      id: 'husband',
      who: 'husband',
      num: 1,
      met: 'brenda',
      c: g => tale(g, 'brenda') > 1 && tale(g, 'brenda') < 4,
      say: ["It's Brenda's husband. Is she there? Don't tell her it's me."],
      opts: [
        {
          tone: 'kind',
          you: "She's not here just now. Is everything all right?",
          them: ["Oh, yes. What's the Spanish for 'surprise'?"]
        },
        { tone: 'funny', you: "Who shall I say it isn't?", them: ["Her husband. No. Don't say that, either."] },
        {
          tone: 'blunt',
          you: 'What are you up to?',
          them: ["Nothing. What sort of a blue would you say a door was? I'm only asking."]
        }
      ]
    },

    /* ---------- Gavin, about your windows ---------- */
    {
      id: 'gavin1',
      who: 'gavin',
      num: 1,
      from: 5,
      say: ["Hi there! It's Gavin, about your windows. Am I speaking to the homeowner?"],
      opts: [
        {
          tone: 'kind',
          you: 'We just have the one window, and we like it.',
          them: ["I've got eleven questions about it. Is that all right? Nobody's ever let me get past two."]
        },
        {
          tone: 'funny',
          you: "I'll put you on to her.",
          them: [
            [0, 'You hold the phone out to a rabbit. Gavin does the whole speech.'],
            "She was really polite. She didn't hang up or anything."
          ]
        },
        { tone: 'blunt', you: "It's a shed.", them: ["OK. Would you say it's a detached shed?"] }
      ]
    },
    {
      id: 'gavin2',
      who: 'gavin',
      after: ['gavin1', 4],
      say: ["It's Gavin again. It says here that you're thinking about it."],
      opts: [
        {
          tone: 'kind',
          you: "How's your day going, Gavin?",
          them: [
            [0, 'It goes quiet for a bit.'],
            "Sorry. That's not on the sheet. It's going all right, thanks. It's my birthday."
          ]
        },
        {
          tone: 'funny',
          you: "I have thought. I'd like a new shed for the window.",
          them: ["I'll have to ask upstairs. We haven't got an upstairs. I'll ask."]
        },
        { tone: 'blunt', you: "I'm not thinking about it.", them: ["There isn't a button for that."] }
      ]
    },
    {
      id: 'gavin3',
      who: 'gavin',
      after: ['gavin2', 5],
      r: here,
      say: ["It's Gavin. I'm not ringing about windows. Well, I am, if anybody asks.", "What's that crunching?"],
      opts: [
        {
          tone: 'kind',
          you: "That's {n}, having some hay. Listen.",
          them: [
            [0, 'You both listen to {n} for a while.'],
            'Could you leave the phone there? Just for a minute. You can go and do something else.'
          ]
        },
        { tone: 'funny', you: "That's the last man who rang about windows.", them: ["I'd swap with him."] },
        {
          tone: 'nosy',
          you: 'Is it quiet where you are?',
          them: ["There's sixty of us in here, all asking about windows. So, no."]
        }
      ]
    },
    {
      id: 'gavin4',
      who: 'gavin',
      after: ['gavin3', 6],
      say: [
        "I've been told off. They listen to some of the calls.",
        "They said I'd had eleven minutes of 'conversation with no windows in it'."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'm sorry, Gavin. That was me.",
          them: ["It was worth it. The whole row's asking after the rabbits now."]
        },
        {
          tone: 'funny',
          you: 'Quick, say something about windows.',
          them: ["They're great! You can see right through them!", [0, 'You both wait.'], "It's all right. She's gone."]
        },
        { tone: 'blunt', you: 'Do you even like windows?', them: ['I did before.'] }
      ]
    },
    {
      id: 'gavin5',
      who: 'gavin',
      after: ['gavin4', 7],
      say: [
        "I've sold one! It's my first one. A lady wanted it for her cat to look out of.",
        "I should be really pleased. I just keep thinking, she's already got a window."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'What are you going to do?',
          them: [
            "I've done it. I rang her back, and told her to put a chair by the one she's got. So I'm back to none."
          ]
        },
        {
          tone: 'funny',
          you: 'Did you ask the cat?',
          them: ["I asked if I could speak to the cat. They've written that down as well."]
        },
        {
          tone: 'blunt',
          you: "You're in the wrong job.",
          them: ["My mum says that. So that's my mum, you, and a woman with a cat."]
        }
      ]
    },
    {
      id: 'gavin6',
      who: 'gavin',
      after: ['gavin5', 8],
      say: (g, S) => [
        "It's Gavin. I've got a new job! I'm at the bus station. I do the announcements.",
        "They said I sound properly sorry when it's late. Nobody's ever sounded sorry before.",
        ...(S.rang(g, 'gavin2') === 0
          ? ['I wanted to tell you first. You asked me how my day was going, that time.']
          : [])
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'm so pleased for you.",
          them: ["Me too. I've started asking the drivers how their day's going. Two of them cried."],
          fx: { good: 0.4, S: 1 }
        },
        {
          tone: 'funny',
          you: 'Go on, do one for me.',
          them: [
            "The ten past two to the hospital's nine minutes late. I'm gutted about it. There's a dry bench round the side."
          ],
          fx: { good: 0.4, S: 1 }
        },
        {
          tone: 'blunt',
          you: "Who's going to ring me about windows now?",
          them: ["Nobody. I took you off the list on my last day. I wrote 'It's a shed' next to it, in pen."],
          fx: { good: 0.4, S: 1 }
        }
      ]
    },

    /* ---------- Rita, who wanted the hairdresser ---------- */
    {
      id: 'rita1',
      who: 'rita',
      num: 1,
      say: ["Hello, Sharon? It's only me. It's about my hair."],
      opts: [
        {
          tone: 'kind',
          you: "It's a rabbit rescue, I'm afraid. Who did you want?",
          them: ['Sharon. She does it on a Thursday.', [0, 'She thinks about it.'], 'Do you do Thursdays?']
        },
        { tone: 'funny', you: 'We only do ears.', them: [[0, 'She thinks about it.'], 'How much is that?'] },
        {
          tone: 'blunt',
          you: "You've got the wrong number.",
          them: [
            "I haven't, love. I've got it written down here.",
            [0, "There's some rustling."],
            "Oh. That's a three."
          ]
        }
      ]
    },
    {
      id: 'rita2',
      who: 'rita',
      num: 1,
      after: ['rita1', 4],
      say: ['Hello, Sharon?', [0, "There's a pause."], 'Is it the rabbits again?'],
      opts: [
        {
          tone: 'kind',
          you: 'It is. Did you get your hair done?',
          them: ['I did. She took too much off, and I told her it was lovely.']
        },
        {
          tone: 'funny',
          you: "Sharon's busy. Can I take a message?",
          them: ['Tell her, not so short this time. Tell her nicely.']
        },
        { tone: 'blunt', you: "It's still a three.", them: ['I know. I wrote it out again, and I did another three.'] }
      ]
    },
    {
      id: 'rita3',
      who: 'rita',
      after: ['rita2', 5],
      r: here,
      say: ["It's Rita. It isn't about my hair.", 'I just wondered how the rabbits were.'],
      opts: [
        {
          tone: 'kind',
          you: "They're all right. {n}'s just had breakfast.",
          them: [
            "Oh, that's good. I've just had mine.",
            [0, "Nobody says anything for a while. It's a nice sort of quiet."]
          ]
        },
        { tone: 'funny', you: 'Which one would you like to speak to?', them: ["Whoever's not busy, love."] },
        { tone: 'nosy', you: 'How are you, Rita?', them: ["Well. Nobody's asked me that since Thursday."] }
      ]
    },
    {
      id: 'rita4',
      who: 'rita',
      after: ['rita3', 6],
      say: [
        "My Ron used to do all the ringing up. I'd sit next to him, and he'd say, 'Rita says hello.'",
        "So I'm having to learn it."
      ],
      opts: [
        {
          tone: 'kind',
          you: "You're very good at it.",
          them: ["I've been practising on you. I rang up about the gas yesterday, and do you know, I won."],
          fx: { good: 0.2 }
        },
        {
          tone: 'funny',
          you: 'Rita says hello.',
          them: [[0, 'She laughs. Then she has to find a hanky.'], "That's just how he did it."],
          fx: { good: 0.2 }
        },
        {
          tone: 'nosy',
          you: 'What was he like?',
          them: ['Loud. You could have heard him without the phone.'],
          fx: { good: 0.2 }
        }
      ]
    },
    {
      id: 'rita5',
      who: 'rita',
      after: ['rita4', 7],
      say: ["Guess where I am. I'm at Sharon's! I'm under the dryer, so you'll have to speak up."],
      opts: [
        {
          tone: 'kind',
          you: "How's it looking?",
          them: ["I'm having it pink. I thought, well, who's going to stop me?"]
        },
        { tone: 'funny', you: 'HOW ARE YOU, RITA?', them: ["There's no need to shout, love. I'm having it pink."] },
        {
          tone: 'blunt',
          you: 'So you do know her number.',
          them: ["I walked in. I only rang yours. I'm having it pink, by the way."]
        }
      ]
    },
    {
      id: 'rita6',
      who: 'ritapink',
      after: ['rita5', 8],
      say: [
        "It's Rita. I won't be ringing on a Thursday any more. I didn't want you to worry.",
        "There's a thing at the library. It says it's knitting, but it's mostly talking."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'd have worried. Thank you.",
          them: ["I told them you would. I said, I've got people who'll wonder where I've got to."],
          fx: { good: 0.4, S: 1 }
        },
        {
          tone: 'funny',
          you: 'Can the rabbits come?',
          them: ["I did ask. They've put it on the list for the next meeting. It's under 'biscuits'."],
          fx: { good: 0.4, S: 1 }
        },
        {
          tone: 'blunt',
          you: 'What about the other six days?',
          them: ["Oh, I'll be ringing on those."],
          fx: { good: 0.4, S: 1 }
        }
      ]
    },

    /* ---------- Lobbit, about a parcel ---------- */
    {
      id: 'lobbit1',
      who: 'lobbit',
      num: 1,
      from: 7,
      say: ["Good news, it's Lobbit! Your parcel's been delivered."],
      opts: [
        { tone: 'nosy', ask: 1, you: 'Where is it?', them: ["It's at the property."] },
        { tone: 'kind', you: "Thank you. I'll go and look.", them: ['Lovely. Could you give me five stars for that?'] },
        { tone: 'funny', you: "I'll send a rabbit to find it.", them: ["I'll put 'signed for by a rabbit'."] },
        { tone: 'blunt', you: "It isn't here.", them: ['It says here that it is, and that you were delighted.'] }
      ]
    },
    {
      id: 'lobbit2',
      who: 'lobbit',
      after: ['lobbit1', 3],
      say: ['Hi, Lobbit here! From one to ten, how would you rate getting your parcel?'],
      opts: [
        {
          tone: 'kind',
          you: 'Could you find out where it went?',
          them: ["I'll send somebody to look. He's the one who lost it, so he'll know where he's been."]
        },
        {
          tone: 'funny',
          you: "I'd give it eight, for the suspense.",
          them: ["Eight! That's my best this week. Would you tell a friend?"]
        },
        { tone: 'blunt', you: "It hasn't come.", them: ['So is that a seven?'] }
      ]
    },
    {
      id: 'lobbit3',
      who: 'lobbit',
      after: ['lobbit2', 4],
      say: ["It's Lobbit. We've found it! It's in a safe place.", "There's a photo. It's next to a lettuce."],
      opts: [
        {
          tone: 'kind',
          you: "That's a start. Whose lettuce?",
          them: ["It doesn't say. It's a really nice one, though. You can tell that somebody loves it."]
        },
        {
          tone: 'funny',
          you: 'Does it look happy there?',
          them: ["It looks settled. I wouldn't move it, if I were you."]
        },
        { tone: 'nosy', you: 'Which safe place?', them: ["I can't tell you that. It wouldn't be safe."] }
      ]
    },
    {
      id: 'lobbit4',
      who: 'keith',
      met: 'keith',
      after: ['lobbit3', 2],
      say: [
        "Have you lost a parcel? There's one in my cold frame.",
        "It's been there a fortnight. I thought it was a brick."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Thank you, Keith. Is it all right?',
          them: [
            "It's better than all right. It's brought the lettuces on lovely.",
            [0, "It's a hundred and forty bin bags. Brenda did do something about it."]
          ]
        },
        {
          tone: 'funny',
          you: 'Has it grown?',
          them: [
            "Not yet. I've only been watering round it.",
            [0, "It's a hundred and forty bin bags. Brenda did do something about it."]
          ]
        },
        {
          tone: 'blunt',
          you: "Why didn't you say?",
          them: ['I did. I told Norman.', [0, "It's a hundred and forty bin bags. Brenda did do something about it."]]
        }
      ]
    },

    /* ---------- the bank ---------- */
    {
      id: 'bank1',
      who: 'bank',
      num: 1,
      from: 6,
      say: ["Hello, it's the bank. I'm just filling in your form. What sort of building are you in?"],
      opts: [
        {
          tone: 'kind',
          you: "It's only small, but it's ours.",
          them: ["There isn't a box for that.", [0, 'You can hear typing.'], "I've put it in the notes, though."]
        },
        {
          tone: 'funny',
          you: 'Head office.',
          them: ["And what's on the other floors?", [0, "You look up. There's a spider."]]
        },
        {
          tone: 'blunt',
          you: "It's a shed.",
          them: ["I'll put you down as 'Other'. You're the only 'Other' we've got."]
        }
      ]
    },
    {
      id: 'bank2',
      who: 'bank',
      after: ['bank1', 7],
      say: ["It's the bank. We've noticed some unusual activity. There's thirty pounds here, and it just says 'hay'."],
      opts: [
        {
          tone: 'kind',
          you: "That's right. It's for the rabbits.",
          them: ["Oh, good. Then the next one's all right as well. That one says 'more hay'."]
        },
        {
          tone: 'funny',
          you: "Wait till you get to 'emergency hay'.",
          them: [[0, 'You can hear scrolling.'], 'Oh, yes. There it is.']
        },
        {
          tone: 'blunt',
          you: "That's all we buy.",
          them: ["Then I'll put it down as usual activity. That's cheered me up, that has."]
        }
      ]
    },
    {
      id: 'bank3',
      who: 'bank',
      after: ['bank2', 10],
      say: ["It's only me, from the bank. We've had a meeting about you.", "You've been moved from 'Other' to 'Farm'."],
      opts: [
        {
          tone: 'kind',
          you: 'Thank you for sticking up for us.',
          them: ["I've got two at home. I don't tell them that here. It's a very serious bank."],
          fx: { good: 0.2, S: 1 }
        },
        {
          tone: 'funny',
          you: 'Do we get a tractor?',
          them: ["You get a calendar. There's a tractor in it, for June."],
          fx: { good: 0.2, S: 1 }
        },
        {
          tone: 'blunt',
          you: "We're not a farm.",
          them: ["I know. There isn't one for rabbits. I did ask. I took a photo of one in with me."],
          fx: { good: 0.2, S: 1 }
        }
      ]
    },

    /* ---------- a recorded message, and what it leads to ---------- */
    {
      id: 'tape1',
      who: 'tape',
      num: 1,
      from: 10,
      say: ["Thank you for holding! You're first in the queue.", "In a few words, please tell us why you're calling."],
      opts: [
        {
          tone: 'kind',
          you: 'Good morning.',
          them: ["You said: 'Cheese'. Is that right?", [0, 'You say no.'], 'Great! Putting you through to cheese.']
        },
        {
          tone: 'funny',
          you: "I'd like to speak to a carrot.",
          them: ["You said: 'Cheese'. Is that right?", [0, 'You say no.'], 'Great! Putting you through to cheese.']
        },
        {
          tone: 'blunt',
          you: 'You rang me.',
          them: ["You said: 'Cheese'. Is that right?", [0, 'You say no.'], 'Great! Putting you through to cheese.']
        }
      ]
    },
    {
      id: 'tape2',
      who: 'cheese',
      num: 1,
      after: ['tape1', 4],
      say: [
        "Hello, you're through to the cheese helpline. It says here that you've been holding for days.",
        'How can I help you with your cheese?'
      ],
      opts: [
        {
          tone: 'kind',
          you: "It's a mix-up. We're a rabbit rescue.",
          them: [
            "You're the ninth today. I had a man this morning who only wanted a taxi. We had a lovely chat about Brie."
          ]
        },
        { tone: 'funny', you: "It's gone very quiet.", them: ["That's quite normal, for a mild cheddar."] },
        { tone: 'blunt', you: "I haven't got any cheese.", them: ["Right. I'll put you down as urgent."] }
      ]
    },
    {
      id: 'tape3',
      who: 'cheese',
      after: ['tape2', 8],
      say: ["It's the cheese helpline. It's just a courtesy call. Are you still without cheese?"],
      opts: [
        {
          tone: 'kind',
          you: "I've got some now, thank you.",
          them: ["Oh, I'm so glad. I've been thinking about you."]
        },
        {
          tone: 'funny',
          you: "We're managing. We've got each other.",
          them: ["That's how it starts, and then it's crackers with nothing on."]
        },
        {
          tone: 'blunt',
          you: 'Please take me off your list.',
          them: ["I can take you off cheese. You'd still be on pickle."]
        }
      ]
    },

    /* ---------- people who ring once ---------- */
    {
      id: 'survey',
      who: 'survey',
      num: 1,
      from: 5,
      again: 1,
      say: ["Have you got two minutes for a survey? It's about surveys."],
      opts: [
        {
          tone: 'kind',
          you: 'Go on, then.',
          them: ['Would you say you get too many surveys, or nowhere near enough?']
        },
        { tone: 'funny', you: 'From one to ten?', them: ["That's my line. Have you done this before?"] },
        { tone: 'blunt', you: 'No.', them: ["Is that 'no, not really', or 'no, not at all'?"] }
      ]
    },
    {
      id: 'onair',
      who: 'radio',
      num: 1,
      from: 6,
      say: ["You're live on the radio! For a mug, what's this noise?", [0, 'Something goes crunch, crunch, crunch.']],
      opts: [
        {
          tone: 'nosy',
          you: "It's a rabbit, eating hay.",
          them: ["It's a man walking on gravel. I like yours better. You can have the mug."],
          fx: { S: 2 }
        },
        {
          tone: 'funny',
          you: "It's my uncle, eating toast.",
          them: ["We've had three uncles this morning. It isn't an uncle."]
        },
        {
          tone: 'blunt',
          you: "It's gravel.",
          them: [[0, "There's a horrible silence."], "Nobody's ever got it before. There isn't actually a mug."]
        }
      ]
    },
    {
      id: 'leveret',
      who: 'field',
      num: 1,
      from: 6,
      c: (g, S) => S.season(g.day) < 2,
      say: [
        "I've found a baby rabbit in the long grass, all on its own. I haven't touched it. Shall I bring it to you?"
      ],
      opts: [
        {
          tone: 'nosy',
          ask: 1,
          you: 'What does it look like?',
          them: [
            "It's brown, with its eyes wide open. It's sitting dead still, looking at me as if I'm the one who's lost."
          ]
        },
        {
          tone: 'kind',
          you: "Leave it there. It's a baby hare, and its mum's coming back.",
          them: [
            "So it isn't lost? It's just waiting?",
            [0, 'They ring you again after dark. She came for it. They watched from the landing.']
          ],
          fx: { trust: 0.04, county: 0.6, S: 1 }
        },
        {
          tone: 'blunt',
          you: "Bring it in. We'll look after it.",
          them: [
            [0, "You ring the wildlife hospital to ask what it eats. It was a baby hare, and it wasn't lost."],
            [0, "It's back in the same bit of grass by teatime. At dusk, its mum comes."]
          ],
          fx: { trust: -0.05 }
        }
      ]
    },
    {
      id: 'forhire',
      who: 'easter',
      num: 1,
      c: (g, S) => S.season(g.day) === 0,
      say: ["Do you hire them out? I only need one for Easter. You'd have it back by Tuesday."],
      opts: [
        {
          tone: 'kind',
          you: 'Come and see ours, instead. Bring some parsley.',
          them: [[0, 'They come on the Sunday, all nine of them. They bring every bunch of parsley in the shop.']],
          fx: { S: 2, greens: 1 }
        },
        { tone: 'funny', you: "We've got a Keith you could have.", them: ['What does he eat?'] },
        { tone: 'no', you: "No. They're not for hire.", them: ['What about just the Sunday?'] }
      ]
    },
    {
      id: 'surprise',
      who: 'secret',
      num: 1,
      from: 6,
      say: ["I want to get my girlfriend a rabbit for her birthday. It's a surprise, so if she rings, I'm not here."],
      opts: [
        {
          tone: 'kind',
          you: "Bring her to meet them. That's a better surprise.",
          them: ["Oh, that's a lot better. I'd got nowhere to hide it."],
          fx: { trust: 0.03, S: 1 }
        },
        {
          tone: 'funny',
          you: 'What are you getting the rabbit?',
          them: ["Do they have birthdays? I've got to go. I've got to ring somebody else."]
        },
        {
          tone: 'blunt',
          you: 'Does she want a rabbit?',
          them: [[0, 'It goes quiet.'], 'She likes the one on my phone.']
        }
      ]
    },
    {
      id: 'askfirst',
      who: 'small',
      num: 1,
      from: 5,
      say: [
        'Hello. My mum says I can have a rabbit if I ask somebody who knows about them.',
        'Are you somebody who knows about them?'
      ],
      opts: [
        {
          tone: 'kind',
          you: "I am. You'd need two, because they get lonely.",
          them: [[0, 'You can hear running, and then talking.'], 'She says she needs to sit down.'],
          fx: { county: 0.3 }
        },
        {
          tone: 'funny',
          you: 'What does your mum know about them?',
          them: [
            "She says they're hard work, and they make a mess, and they never listen. She says that about my brother."
          ]
        },
        {
          tone: 'blunt',
          you: 'They can live for ten years. How old will you be?',
          them: [[0, "There's some counting."], 'Really old.'],
          fx: { county: 0.3 }
        }
      ]
    },
    {
      id: 'muesli',
      who: 'boxes',
      num: 1,
      from: 7,
      say: [
        "I've got forty boxes of rabbit food here, and I can't shift them. It's that colourful one. You can have it for nothing."
      ],
      opts: [
        {
          tone: 'kind',
          you: "That's really good of you, but could it go back?",
          them: [
            "I can try. They'll only send me something else. Last time it was wellies, and they were all left feet."
          ]
        },
        {
          tone: 'funny',
          you: 'What are the pink bits?',
          them: [
            [0, 'He reads the box. It takes him a while.'],
            "It doesn't say. I've gone off it now, and I'm not even a rabbit."
          ]
        },
        {
          tone: 'no',
          you: 'No, thanks. They pick out the sweet bits, and it ruins their teeth.',
          them: [
            "There's a rabbit on the box, though. He's got a big grin.",
            [0, "There's a pause."],
            'Oh. I see what you mean.'
          ],
          fx: { county: 0.4 }
        }
      ]
    },
    {
      id: 'advert',
      who: 'agent',
      num: 1,
      from: 9,
      say: ["We're making an advert. We need a rabbit who can hold a carrot, and look thrilled."],
      opts: [
        {
          tone: 'kind',
          you: 'They like hay more. A carrot is only a treat.',
          them: ['Could one of them hold some hay, and look thrilled?']
        },
        { tone: 'funny', you: 'What does the carrot get paid?', them: ["More than me. The carrot's got an agent."] },
        { tone: 'no', you: "No. They'd hate every minute.", them: ["That's what the last actor said."] }
      ]
    },
    {
      id: 'hinge',
      who: 'bodge',
      num: 1,
      from: 8,
      say: ["It's Bodge & Queue. Your hinge is ready to collect."],
      opts: [
        {
          tone: 'kind',
          you: "Lovely. I'll come and get it.",
          them: ["Join the queue by the door. There's a queue for the queue, but don't join that one."]
        },
        {
          tone: 'funny',
          you: 'Is it a left or a right?',
          them: [[0, "They go and look. They're gone for ages."], "It's a handle."]
        },
        { tone: 'nosy', you: 'Just the one? I ordered two.', them: ["The other one's in Wales. It's doing very well."] }
      ]
    },
    {
      id: 'thehole',
      who: 'council',
      num: 1,
      from: 7,
      say: ["It's the council. I'm ringing about the hole outside your gate."],
      opts: [
        {
          tone: 'kind',
          you: 'Thanks for letting me know. Is it a big one?',
          them: ["It's a nice size. We've all seen it on the plan, and we're very pleased with it."]
        },
        {
          tone: 'funny',
          you: "It might be one of ours. We've got a digger.",
          them: ["This one's four foot deep, with a ladder in it. So I hope not."]
        },
        { tone: 'blunt', you: "There isn't a hole outside my gate.", them: ['No. Not until Monday.'] }
      ]
    },
    {
      id: 'nohole',
      who: 'council',
      after: ['thehole', 5],
      say: ["It's the council again. I'm sorry to tell you that your hole's been cancelled."],
      opts: [
        {
          tone: 'kind',
          you: 'Oh, no. After all your work.',
          them: ['Thank you for saying that. There was going to be a little sign.']
        },
        { tone: 'funny', you: "Where's it going instead?", them: ["The next village. They've got more room for it."] },
        { tone: 'blunt', you: 'Good.', them: ["You'd have got a cone."] }
      ]
    },
    {
      id: 'cruise',
      who: 'prize',
      num: 1,
      from: 5,
      say: ["Congratulations! You've won a cruise for two!"],
      opts: [
        {
          tone: 'kind',
          you: "That's lovely. Give it to your mum.",
          them: [[0, "There's a long silence."], "She's never been on a boat."]
        },
        {
          tone: 'funny',
          you: 'Can I bring some rabbits?',
          them: [[0, "He hangs up on you. You didn't know it could go that way round."]]
        },
        { tone: 'blunt', you: "I haven't entered anything.", them: ["That's what makes it so exciting!"] }
      ]
    },

    /* ---------- people who took one of yours home. {n} is the rabbit ---------- */
    {
      id: 'fridge',
      who: 'home',
      num: 1,
      r: home,
      say: [
        "Hello, it's {n}'s house. Nothing's wrong. We just wondered if {s} could open a fridge when {s} lived with you."
      ],
      opts: [
        {
          tone: 'kind',
          you: "No. That's all your own work.",
          them: ["Oh. Well, we're very proud of {h}, then. We've moved the coriander."]
        },
        { tone: 'funny', you: 'Only the bottom drawer.', them: ["That's the one!"] },
        {
          tone: 'nosy',
          you: "What's {s} had?",
          them: ['All the coriander. {S} shut the door after, so I blamed my son.']
        }
      ]
    },
    {
      id: 'thelap',
      who: 'home',
      num: 1,
      r: home,
      say: [
        "It's about {n}. You said {s} didn't like being picked up, so we don't.",
        "Only, {s}'s climbed on my lap by {h}self, and I've needed the toilet since four o'clock."
      ],
      opts: [
        {
          tone: 'kind',
          you: "You'll have to stay there now, I'm afraid.",
          them: ["That's what I thought. I'll ring work."]
        },
        { tone: 'funny', you: "What's the view like?", them: ["It's all ears."] },
        {
          tone: 'blunt',
          you: "Get up slowly. {S}'ll come back.",
          them: [[0, "There's some creaking, and a door."], "{S}'s waiting outside. I can see {p} feet. This is worse."]
        }
      ]
    },
    {
      id: 'kevin',
      who: 'home',
      num: 1,
      r: home,
      say: ['You know {n}, who we took home? I want to own up to something.', "We've been calling {h} Kevin."],
      opts: [
        {
          tone: 'kind',
          you: 'Does {s} come when you call?',
          them: ["No. But {s} doesn't come to '{n}', either, so I don't think it's personal."]
        },
        {
          tone: 'funny',
          you: 'Does {s} look like a Kevin?',
          them: ["{S} looks like somebody who's come about the boiler. So, yes."]
        },
        { tone: 'blunt', you: "{P} name's {n}.", them: ["{S} knows. I think that's why {s}'s started thumping."] }
      ]
    },
    {
      id: 'theear',
      who: 'home',
      num: 1,
      r: home,
      say: [
        "We sent you a photo of {n}, and it's just an ear. We only noticed after.",
        "I wanted you to know that the rest of {h}'s fine."
      ],
      opts: [
        {
          tone: 'kind',
          you: "It's a very good ear.",
          them: ["It is, isn't it? The other one goes the same way, if that helps."]
        },
        {
          tone: 'funny',
          you: 'I thought it was a slipper.',
          them: ['We had one that colour. We used to have one that colour.']
        },
        {
          tone: 'blunt',
          you: 'Send another one.',
          them: ["We've got two hundred, and it's an ear in all of them. {S} doesn't keep still."]
        }
      ]
    }
  ];
})(globalThis.LD);
