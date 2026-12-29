/* The things people give you to wear, once they know you well enough. Each of them happens once.
   Change anything between the quote marks. "you" is what the player says and "them" is what they say back.
   What each thing's called, and what's said about it afterwards, is in wardrobe.js. When it happens is in js/you.js.
   Mr Pemberton never shortens a word */
(D => {
  const gives = (id, who, what, title, why, say, opts) =>
    D.TWISTS.push({ id, who, gap: 0, forced: 1, title, why, say, opts: opts.map(o => ({ ...o, fx: { wear: what } })) });

  gives(
    'wear_brenda',
    'brenda',
    'cardigan:purple',
    'Brenda has a carrier bag',
    'She has been looking at your sleeves',
    [
      "Before you say anything, it's only a cardigan.",
      "I've watched you go about in the wet for long enough. It isn't doing you any good, love, and it isn't doing me any good."
    ],
    [
      {
        tone: 'kind',
        you: "Brenda, that's lovely. Thank you.",
        them: ["There's a pencil in the pocket. Don't take it out. You'll want it the second you do."]
      },
      {
        tone: 'funny',
        you: 'Does it come with the pencil?',
        them: ["They all come with a pencil. I don't know where they get them."]
      },
      { tone: 'blunt', you: "It's very purple.", them: ["It is. You'll be able to find yourself."] }
    ]
  );
  gives(
    'wear_sam',
    'sam',
    'tee:mustard',
    'Sam has something for you',
    'From the quiz team',
    [
      'We got T-shirts done, for the quiz team. There was one left over.',
      "I mean, I asked them to do one extra. So it wasn't really left over. Sorry. It says where we came."
    ],
    [
      {
        tone: 'kind',
        you: "I'd love one. Am I on the team?",
        them: ["You're sort of a reserve. Do you know much about rivers?"]
      },
      {
        tone: 'funny',
        you: 'Fourth! Out of how many?',
        them: ['Four. But we beat our own score. I think that was who we were really playing.']
      },
      { tone: 'blunt', you: "I'm no good at quizzes.", them: ["Nor are we. It's mostly crisps."] }
    ]
  );
  gives(
    'wear_femi',
    'femi',
    'woolly:red',
    'A hat that has been slept on',
    "It's cold at six in the morning",
    [
      "I'm out at six, and you're out at six, and only one of us has got warm ears.",
      "Have this one. I've got another. One of the Dukes has slept on it, but only at one end."
    ],
    [
      {
        tone: 'kind',
        you: "That's really good of you, Femi.",
        them: ["That hat's walked eleven miles a day for two winters. You'll feel faster."]
      },
      { tone: 'funny', you: 'Which Duke was it?', them: ["He won't say."] },
      { tone: 'blunt', you: 'It smells of dog.', them: ["It smells of four dogs. You can't buy that."] }
    ]
  );
  gives(
    'wear_keith',
    'keith',
    'flat:brown',
    'Keith is holding a cap',
    "He's wearing one as well",
    [
      "I've got a best cap and a second-best cap. I won't tell you which one this is.",
      "The other one's on my head. So I've sort of told you."
    ],
    [
      {
        tone: 'kind',
        you: "I'll look after it.",
        them: ["It looks after itself, does that. It's been in the compost twice, and it came out better."]
      },
      {
        tone: 'funny',
        you: 'What do I have to do to get the best one?',
        them: ["Grow a marrow I can't lift."]
      },
      {
        tone: 'blunt',
        you: 'Has it been washed?',
        them: ["You don't wash a cap. It'd forget everything it knows."]
      }
    ]
  );
  gives(
    'wear_maureen',
    'maureen',
    'maureen:teal',
    'Maureen has been knitting',
    'She started it in March',
    [
      "I've made you a jumper, duck. There's a rabbit on the front.",
      "One ear's longer than the other. The phone rang. They wanted a table for nine, and I've only got eight chairs."
    ],
    [
      {
        tone: 'kind',
        you: "It's the nicest thing anybody's ever made me.",
        them: ["Well, don't put it in a hot wash, or it'll only fit the rabbit."]
      },
      {
        tone: 'funny',
        you: "Nobody's ears match, if you look.",
        them: ["That's what I thought. I've been looking at my brother for sixty years."]
      },
      { tone: 'nosy', you: 'Which rabbit is it?', them: ["It's all of them, duck. It's an average."] }
    ]
  );
  gives(
    'wear_dave',
    'dave',
    'hivis:hivis',
    'Dave has a spare one',
    'From when he had a warehouse',
    [
      "Here, it's a hi-vis. I've got a box of thirty, and I've only got the one body.",
      "I backed the van up last week, and I didn't see you till you waved. I haven't slept."
    ],
    [
      {
        tone: 'kind',
        you: "Thanks, Dave. I'll wear it when you're reversing.",
        them: ["I'd wear it when I'm parked and all."]
      },
      { tone: 'funny', you: 'Do I look official?', them: ['You look like you could shut a road.'] },
      {
        tone: 'blunt',
        you: 'Or you could look behind you.',
        them: ['I\'m doing that as well. I\'ve put a sticker on the mirror. It says "Look".']
      }
    ]
  );
  gives(
    'wear_tess',
    'tess',
    'headscarf:red',
    'Tess has been counting hay',
    'You brought some in with you',
    [
      'I counted the hay on you this morning. There were nine bits, and that was only the front.',
      "You need this more than I do. It's been a sling, a bandage and a flag, and it's been boiled after all of them."
    ],
    [
      {
        tone: 'kind',
        you: "Won't you need it?",
        them: ["I've got six. You can't do this course and only have one of anything."]
      },
      {
        tone: 'funny',
        you: 'What was the flag for?',
        them: ['I dropped my sandwiches down a hill. A man came. It was very embarrassing.']
      },
      {
        tone: 'nosy',
        you: 'Whose arm was in it?',
        them: ["My brother's. There was nothing wrong with it. I was revising."]
      }
    ]
  );
  gives(
    'wear_ash',
    'ash',
    'tie:navy',
    'Ash has been through a drawer',
    'There was a list',
    [
      "I made a list of everything I haven't worn since the bank. There was only one thing on it.",
      "It's had nine years of meetings. I thought it might like to see a field."
    ],
    [
      {
        tone: 'kind',
        you: "I'll give it a good home.",
        them: ["That's what I wrote in the column. 'Rehomed.'"]
      },
      {
        tone: 'funny',
        you: 'Does it come with a meeting?',
        them: ["There's one at four. No, there isn't. Sorry. I still can't help it."]
      },
      {
        tone: 'blunt',
        you: 'Nobody wears a tie here.',
        them: ["I know. That's what's so good about it. They'll think you're an inspector."]
      }
    ]
  );
  gives(
    'wear_pemberton',
    'pemberton',
    'bowtie:red',
    'Mr Pemberton has a small box',
    "He says it's only a spare",
    [
      'I have brought you something. It is a bow tie, and before you ask, it is a spare.',
      'I have noticed that you are sometimes photographed. I believe that one of us should be ready.'
    ],
    [
      {
        tone: 'kind',
        you: "Thank you. That's very thoughtful.",
        them: ['It is on elastic. I would be grateful if that went no further.']
      },
      {
        tone: 'funny',
        you: 'How many spares have you got?',
        them: ['Eleven. I do not intend to be caught out twice.']
      },
      {
        tone: 'blunt',
        you: 'When would I wear it?',
        them: ['You have it the wrong way round. One puts it on, and then there is an occasion.']
      }
    ]
  );
  gives(
    'wear_vet',
    'vet',
    'fleece:teal',
    'Rebecca has a fleece left over',
    "You're at the vet's a lot",
    [
      "I've got a fleece for you. They sent us twelve, and there are five of us.",
      'You were in my waiting room so often last month that somebody asked you when we shut.'
    ],
    [
      {
        tone: 'kind',
        you: "I'd be proud to wear it.",
        them: ["You haven't seen the sleeve yet. That's a gerbil."]
      },
      {
        tone: 'funny',
        you: 'Does this mean I work there?',
        them: ["It means that you're on the rota for Christmas. I'm joking. Unless you're free."]
      },
      {
        tone: 'nosy',
        you: "What's that on the sleeve?",
        them: ["We don't know. It's been washed, it's been tested, and we've agreed not to talk about it."]
      }
    ]
  );
  gives(
    'wear_farmer',
    'farmer',
    'wax:brown',
    'Mr Oddy has a coat over his arm',
    "He's wearing a new one",
    ['Coat.', "It's my old one. The wife's got me a new one, and she says it's that or her."],
    [
      {
        tone: 'kind',
        you: 'Are you sure? It looks like an old friend.',
        them: ["It is. That's why it's going somewhere with animals."]
      },
      { tone: 'nosy', you: "What's in the pockets?", them: ["String. Leave it in. It's mostly string, is that coat."] },
      { tone: 'blunt', you: "It's standing up by itself.", them: ["Aye. It'll do that."] }
    ]
  );

  /* ---------- the ones you have to earn ---------- */
  gives(
    'wear_scrubs',
    'vet',
    'scrubs:scrub',
    'Rebecca has been keeping count',
    'Ten poorly rabbits, and ten better ones',
    [
      "That's ten. Ten of them came in poorly, and ten of them got better. I've been keeping count on a box of gloves.",
      "We don't do medals. This is my spare top, for theatre. It's the nearest thing we've got."
    ],
    [
      {
        tone: 'kind',
        you: 'You did the hard part.',
        them: ['I did the part with the light on. You did three in the morning.']
      },
      {
        tone: 'funny',
        you: 'Can I do operations now?',
        them: ["No. I've written that inside the collar, so there's no confusion."]
      },
      {
        tone: 'blunt',
        you: "There's a hole in the pocket.",
        them: ["There's a hole in all of the pockets. That's how you know it's real."]
      }
    ]
  );
  gives(
    'wear_patch',
    'brenda',
    'patch:red',
    'Everybody has been sewing',
    'Ten pairs, all bonded by you',
    [
      "That's ten pairs, love. Ten pairs who wouldn't look at each other, and now look at them.",
      "So we've all done you a patch. One for every pair. That brown one's Keith's old curtains. He doesn't know yet."
    ],
    [
      {
        tone: 'kind',
        you: "I don't know what to say.",
        them: ["Say you'll wear it. My thumb's never going to be the same."]
      },
      { tone: 'nosy', you: 'Which patch is yours?', them: ['The straight one.'] },
      {
        tone: 'funny',
        you: 'When did you do all this?',
        them: ["You were sat with two rabbits. You wouldn't have noticed if we'd knitted you a house."]
      }
    ]
  );

  /* ---------- for a rescue that started before there was a photo booth. It's asked once ---------- */
  D.TWISTS.push({
    id: 'you_name',
    who: 'brenda',
    gap: 0,
    forced: 1,
    title: 'Brenda has just thought of something',
    why: "She's been here since the start",
    say: [
      "I've called you \"love\" since the day I got here, and I've only just worked out why.",
      "I've never asked you your name. All this time! I'm ashamed of myself."
    ],
    opts: [
      {
        tone: 'kind',
        you: "I should've said.",
        them: [
          "There's a photo booth at the supermarket, by the way out. Go and get yourself done, and put your name on the back.",
          "Then it's up on the board, and nobody can forget again."
        ],
        fx: { booth: 1 }
      },
      {
        tone: 'funny',
        you: 'I thought it was Love.',
        them: [
          "It's a nice name, but there are a lot of you about.",
          "Have your picture taken in the supermarket, with your proper name on it, and up on the board it goes."
        ],
        fx: { booth: 1 }
      },
      {
        tone: 'no',
        you: "Love's fine by me.",
        them: ["Then love it is. There's a gap on the board, if you ever change your mind."]
      }
    ]
  });
})(globalThis.LD);
