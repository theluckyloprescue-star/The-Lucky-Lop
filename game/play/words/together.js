/* What two people say to each other, when they stop in the yard and you stand near enough to hear. Each one is only ever heard once.
   Change anything between the quote marks. who: the two of them. t: what they say, 0 for the first of them, 1 for the second, '' for the storyteller.
   a: sometimes they turn round and ask you. Each answer has a tone, what you say, what they say back, how it leaves the two of them, and what they remember.
   if: only when that is true today. after: only once you have heard the one with that name. {gone} is a rabbit who has just gone home */
(D => {
  /* what somebody on their way past says when they go */
  D.BYE = {
    brenda: ["Right, I'd better get on. Ta-ra, love.", "I'll leave you to it, love.", "That's my bus. Bye, love."],
    keith: ['Right then. Allotment.', "I'll be off. Mind how you go.", "See you. I've got beans waiting."],
    maureen: [
      "I'll get out of your way, love.",
      "Well, this won't get the hay in. Bye, love.",
      'Right. Kettle. Bye, love.'
    ],
    pemberton: [
      'I shall leave you to your work. Good day.',
      'I must be going. Do look after yourself.',
      'I have had quite enough of your afternoon. Goodbye.'
    ],
    dave: ['Anyway. See you.', "I'd better go. I've got an argument to finish.", 'See you online, then.'],
    sam: ["Got to go. Gran's doing tea.", 'See you!', "I'm late. I'm always late. Bye!"],
    farmer: ['Aye. Well. Cows.', "I'd best be off.", 'Right. See you.'],
    vet: [
      "I'd better get back. There's a cat in my waiting room who's got opinions.",
      "That's me. Ring if you need me.",
      "Right, back to it. You're doing fine."
    ],
    femi: ["I'd better get back to the shop. See you!", "I'll see you soon.", 'Bye! Say hello to them all.'],
    tess: [
      "I've got to revise. Bye!",
      'See you! Wish me luck. I always need it for something.',
      "I'm off. I've got a book this thick to read."
    ],
    ash: ["I'll let you get on. See you.", "I'm off home. See you.", "Right, that's me. Bye!"]
  };

  D.PAIRS = [
    /* ---------- Brenda, Keith and Maureen, who have known each other for ever ---------- */
    {
      id: 'hose',
      who: ['keith', 'brenda'],
      t: [
        [0, 'Have you moved my hose?'],
        [1, "I've tidied your hose."],
        [0, 'Where have you tidied it to?'],
        [1, "I've no idea, Keith. That's how tidy it is."]
      ],
      a: [
        [
          'kind',
          "I'll help you look for it.",
          [
            [0, "See? That's a proper person."],
            [1, "It's a proper person who'll be looking till Tuesday."]
          ],
          [6, 0]
        ],
        [
          'funny',
          'Have you tried ringing it?',
          [
            [1, "Oh, that's good. Keith, ring it."],
            [0, "I don't know its number."]
          ],
          [4, 8],
          { brenda: ['clock', 3] }
        ],
        [
          'blunt',
          "It's behind the shed.",
          [
            [1, 'That was going to be a surprise.'],
            [0, "It's a hose, Brenda!"]
          ],
          [6, -2],
          { keith: ['hose', 3] }
        ]
      ]
    },
    {
      id: 'soup',
      who: ['brenda', 'keith'],
      t: [
        [0, "I've brought you some soup."],
        [1, "That's kind. What's in it?"],
        [0, 'Courgette.'],
        [1, 'I gave you that courgette.'],
        [0, "I know you did. I'm giving it you back."]
      ]
    },
    {
      id: 'scone',
      who: ['maureen', 'brenda'],
      t: [
        [0, 'You said "scon" just then.'],
        [1, 'I said "scone".'],
        [0, 'You\'ve said "scon" for thirty years, and now we\'ve got company, it\'s "scone".'],
        [1, 'Ask them, then. Go on. How do you say it?']
      ],
      a: [
        [
          'kind',
          "It rhymes with 'gone'.",
          [
            [0, 'Thank you! You can come again.'],
            [1, "I'll remember that, love."]
          ],
          [0, -3],
          { maureen: 'gone' }
        ],
        [
          'blunt',
          "It rhymes with 'bone'.",
          [
            [1, 'There. That settles it.'],
            [0, "I'll remember that, duck."]
          ],
          [0, 6],
          { maureen: 'bone' }
        ],
        [
          'funny',
          'I just call it a small cake.',
          [
            [0, 'Get out.'],
            [1, 'Get out, love.']
          ],
          [0, 2]
        ]
      ]
    },
    {
      id: 'cake',
      who: ['keith', 'maureen'],
      t: [
        [0, "What's in this cake?"],
        [1, 'Why?'],
        [0, 'I can taste courgette.'],
        [1, "It's my best seller, Keith. If you tell anybody, you're barred."],
        [0, "It's one of mine, isn't it?"],
        [1, 'Eat your cake.']
      ]
    },
    {
      id: 'cake2',
      after: 'cake',
      who: ['keith', 'maureen'],
      t: [
        [0, 'There was a queue for that cake. Out of the door. I stood and watched it.'],
        [1, 'Did you say anything?'],
        [0, "I didn't say a word. I bought a slice, and I looked at everybody."],
        [1, 'Keith, you were crying.'],
        [0, 'It was the steam.']
      ]
    },
    {
      id: 'work_for',
      if: 'soft',
      who: ['maureen', 'brenda'],
      t: [
        [0, 'What are they like to work for? Honestly.'],
        [1, 'Soft as butter. There was a spider in the feed bin, and we had to wait for it.'],
        [0, 'Wait for it to do what?'],
        [1, 'Finish.'],
        ['', 'They both see you, and start talking about the weather.']
      ]
    },
    {
      id: 'work_for2',
      if: 'straight',
      who: ['maureen', 'brenda'],
      t: [
        [0, 'What are they like to work for? Honestly.'],
        [1, "Honest. I asked if my hair looked nice, and I got told. You don't get that at the hairdresser's."],
        [0, 'And did it?'],
        [1, 'Not from the back.']
      ]
    },
    {
      id: 'work_for3',
      if: 'funny',
      who: ['maureen', 'brenda'],
      t: [
        [0, 'What are they like to work for? Honestly.'],
        [1, "A laugh a minute. I've had to sit down twice. I was carrying a bucket at the time."],
        [0, "I've had one of them jokes told to me as if it was Keith's."],
        [1, 'It was better before Keith got hold of it.']
      ]
    },
    {
      id: 'work_for4',
      if: 'strict',
      who: ['maureen', 'brenda'],
      t: [
        [0, 'What are they like to work for? Honestly.'],
        [1, 'Firm. But the rabbits come first, and you know where you are.'],
        [0, 'Where are you?'],
        [1, 'Third. After the rabbits and the hay.']
      ]
    },
    {
      id: 'sofa',
      if: 'gone',
      who: ['maureen', 'brenda'],
      t: [
        [0, 'Has {gone} settled in, then?'],
        [1, "They've rung. There's a whole sofa. Just for {gone}."],
        [0, "I haven't got my own sofa."],
        [1, "You haven't got the ears for it, love."]
      ]
    },

    /* ---------- Mr Pemberton, and everybody who has to deal with him ---------- */
    {
      id: 'morning',
      who: ['brenda', 'pemberton'],
      t: [
        [0, 'Morning!'],
        [1, 'It is ten past twelve.'],
        [0, 'Afternoon, then! Did you sleep well?'],
        [1, 'I slept correctly. Thank you.']
      ]
    },
    {
      id: 'wensday',
      if: 'rota',
      who: ['pemberton', 'brenda'],
      t: [
        [0, 'There is a mistake in your rota.'],
        [1, "There's never been a mistake in my rota."],
        [0, 'You have written "Wensday".'],
        [1, "That's how you say it."],
        [0, 'It has been bothering me since Tuesday.']
      ]
    },
    {
      id: 'spuds',
      who: ['pemberton', 'keith'],
      t: [
        [0, 'The sign on your gate says "potatoe\'s".'],
        [1, 'It does, yeah.'],
        [0, 'There is an E in it, and an apostrophe. Neither of them has done anything to deserve it.'],
        [1, "I've sold out twice."],
        [0, 'I know. I bought some, and they were excellent. It was very difficult for me.']
      ],
      a: [
        [
          'blunt',
          "He's right about the sign, Keith.",
          [
            [1, "I'm not changing it. It's bringing them in."],
            [0, 'I shall bring my own pen.']
          ],
          [-2, 6],
          { pemberton: ['spuds', 4] }
        ],
        [
          'kind',
          'Good potatoes, though.',
          [
            [1, 'See? Nobody eats the sign.'],
            [0, 'I have been tempted.']
          ],
          [6, 3]
        ],
        [
          'funny',
          "Whose are they? The potato's?",
          [
            [0, 'Thank you. That is precisely the question.'],
            [1, "They're mine! It says so on the gate!"]
          ],
          [3, 8]
        ]
      ]
    },
    {
      id: 'slugs',
      who: ['keith', 'pemberton'],
      t: [
        [0, 'The slugs had the lot last night.'],
        [1, 'Have you tried asking them to leave?'],
        [0, 'Are you being funny?'],
        [1, 'I believe I am. How was it?'],
        [0, 'Not bad. Bit dry.']
      ]
    },
    {
      id: 'usual',
      who: ['maureen', 'pemberton'],
      t: [
        [0, "You weren't in on Thursday. I'd done your usual."],
        [1, 'I did not know that I had a usual.'],
        [0, 'Tea, no sugar, and a scone that you say is too big. Six years, duck. Same table.'],
        [1, 'I had not liked to presume.']
      ]
    },
    {
      id: 'four_dogs',
      who: ['pemberton', 'femi'],
      t: [
        [0, 'Good morning. That is four dogs.'],
        [1, 'It is, yeah.'],
        [0, 'You had four yesterday.'],
        [1, 'I try to come home with the same number.'],
        [0, 'Very sound.']
      ]
    },
    {
      id: 'fence',
      who: ['dave', 'pemberton'],
      t: [
        [0, 'Your fence is four inches inside your own line, you know.'],
        [1, 'I am aware of it.'],
        [0, "You're giving away four inches of garden, all the way down."],
        [1, 'To whom?'],
        [0, 'To the rabbits.'],
        [1, 'Then I shall leave it where it is.']
      ]
    },
    {
      id: 'an_hour',
      who: ['pemberton', 'sam'],
      t: [
        [0, 'You have not said anything for an hour.'],
        [1, 'Sorry.'],
        [0, 'Please do not be. It was the best hour I have had all week. Would tomorrow suit you?'],
        [1, 'Yes, please.']
      ],
      a: [
        [
          'kind',
          'You two should do this every day.',
          [
            [0, 'I believe we shall.'],
            [1, 'We could do half past two.'],
            [0, 'You have broken the silence, Sam. But yes.']
          ],
          [6, 8],
          { sam: ['quiet', 4] }
        ],
        [
          'funny',
          "I'll be quiet somewhere else.",
          [
            [1, "You can stay. There's room."],
            [0, 'There is room for one more, if one is careful.']
          ],
          [5, 6]
        ],
        [
          'nosy',
          'What were you thinking about?',
          [
            [0, 'Bishops.'],
            [1, 'Toast.']
          ],
          [4, 5]
        ]
      ]
    },
    {
      id: 'by_name',
      who: ['pemberton', 'ash'],
      t: [
        [0, 'You file by date.'],
        [1, 'I do.'],
        [0, 'I file by name.'],
        [1, 'We could do both. One of each, and a list to say which is where.'],
        [0, 'I have waited forty years for somebody to say that.']
      ]
    },
    {
      id: 'sore_paw',
      if: 'cat',
      who: ['pemberton', 'vet'],
      t: [
        [0, 'If a cat had a sore paw, what would one do?'],
        [1, "What's he called?"],
        [0, 'He does not have a name, because he is not mine.'],
        [1, 'Bring him in tomorrow at ten.'],
        [0, 'Geoffrey does not care for mornings.']
      ]
    },
    {
      id: 'sheep_look',
      who: ['pemberton', 'farmer'],
      t: [
        [0, 'Your sheep are looking at me.'],
        [1, 'They do that.'],
        [0, 'What do they want?'],
        [1, "Nothing. They're sheep."],
        [0, 'I envy them.']
      ]
    },
    {
      id: 'pulse',
      who: ['tess', 'pemberton'],
      t: [
        [0, 'Can I practise taking your pulse?'],
        [1, 'If you must.'],
        [0, "It's really slow."],
        [1, 'I am not in a hurry.']
      ]
    },
    {
      id: 'snowman',
      if: 'snow',
      who: ['keith', 'pemberton'],
      t: [
        [0, "I've built a snowman."],
        [1, 'It has a courgette for a nose.'],
        [0, "It's got a courgette for everything. I had them in."],
        [1, 'I have lent it a scarf. I should like it back when it has finished.']
      ]
    },

    /* ---------- Mr Oddy, who would sooner be in a field ---------- */
    {
      id: 'dinner',
      who: ['maureen', 'farmer'],
      t: [
        [0, 'Did you have your dinner?'],
        [1, 'Yes.'],
        [0, 'What did you have?'],
        [1, 'Dinner.'],
        [0, 'Was it nice?'],
        [1, 'It was dinner, Maureen.'],
        [0, "He's in a good mood today."]
      ]
    },
    {
      id: 'mums_card',
      who: ['maureen', 'farmer'],
      t: [
        [0, "It's Mum's birthday on Sunday. I've got her a card from both of us."],
        [1, 'What did I say in it?'],
        [0, "That you love her, and you're sorry about the gate."],
        [1, 'What gate?'],
        [0, "She'll tell you on Sunday."]
      ]
    },
    {
      id: 'rain_later',
      if: 'dry',
      who: ['keith', 'farmer'],
      t: [
        [0, 'Rain later.'],
        [1, 'No.'],
        [0, 'My knee says rain.'],
        [1, 'My sheep say dry.'],
        [0, "Well, they're here. Ask them. Go on, who do you believe?"]
      ],
      a: [
        [
          'kind',
          "Keith's knee is usually right.",
          [
            [0, 'Did you hear that?'],
            [1, "I heard it. I'm still dry."]
          ],
          [7, 0],
          { keith: ['rain', 3] }
        ],
        [
          'blunt',
          "I'd go with the sheep.",
          [
            [1, 'Good.'],
            [0, "Four hundred sheep and not one of them's got a knee like this."]
          ],
          [-2, 0],
          { farmer: ['dry', 3] }
        ],
        [
          'funny',
          'What do the courgettes say?',
          [
            [0, "They don't like to commit."],
            [1, 'Nor me.']
          ],
          [6, 0]
        ]
      ]
    },
    {
      id: 'soil',
      who: ['farmer', 'keith'],
      t: [
        [0, 'Nice bit of soil, that.'],
        [1, "Three years' work, that soil."],
        [0, 'Good.'],
        [1, 'Do you want to hold some?'],
        [0, 'Go on, then.'],
        ['', 'They stood there for quite a long time.']
      ]
    },
    {
      id: 'oak',
      who: ['dave', 'farmer'],
      t: [
        [0, "That's a lovely bit of oak, that."],
        [1, "It's a gate."],
        [0, 'It could be anything, though, that oak.'],
        [1, "It's a gate."]
      ]
    },
    {
      id: 'ewe',
      who: ['vet', 'farmer'],
      t: [
        [0, "How's that ewe?"],
        [1, 'Stood up.'],
        [0, 'Is she eating?'],
        [1, 'My hat.'],
        [0, "That's what I like to hear."]
      ]
    },
    {
      id: 'quiet_two',
      who: ['farmer', 'sam'],
      t: [
        [0, "You're Sam."],
        [1, 'Yes.'],
        [0, "You don't say much."],
        [1, 'No.'],
        [0, 'Good.'],
        ['', 'It was the most that either of them had said all week.']
      ]
    },
    {
      id: 'sit_down',
      who: ['tess', 'farmer'],
      t: [
        [0, "What do you do if a sheep won't move?"],
        [1, 'Wait.'],
        [0, "And if it still won't move?"],
        [1, 'Sit down.']
      ]
    },
    {
      id: 'breakfast',
      who: ['brenda', 'farmer'],
      t: [
        [0, "Tell me you've had a proper breakfast."],
        [1, "I've had a proper breakfast."],
        [0, 'Have you?'],
        [1, 'You said to tell you.']
      ]
    },

    /* ---------- Rebecca, who only stopped for a minute ---------- */
    {
      id: 'bow',
      who: ['vet', 'brenda'],
      t: [
        [0, 'Who put this bandage on?'],
        [1, 'I did. Is it wrong?'],
        [0, "It's got a bow on it."],
        [1, "He'd been very brave."],
        [0, "It's a good bandage. I'm just going to look very plain after you."]
      ]
    },
    {
      id: 'small_horse',
      who: ['keith', 'vet'],
      t: [
        [0, "While you're here, will you have a look at my knee?"],
        [1, "I'm a vet, Keith."],
        [0, "I know. I don't mind."],
        [1, "If you were a horse, I'd have bad news."],
        [0, 'What if I was a small horse?']
      ]
    },
    {
      id: 'sandwich',
      who: ['tess', 'vet'],
      t: [
        [0, 'Can I ask you something disgusting?'],
        [1, "I've got a sandwich here."],
        [0, "It'll keep."],
        [1, "No, go on. I've eaten through worse."],
        [0, "It's about a smell."],
        [1, "It's always about a smell."]
      ]
    },
    {
      id: 'banana',
      after: 'sandwich',
      who: ['tess', 'vet'],
      t: [
        [0, 'I did my first stitches today. On a banana.'],
        [1, "How's the banana?"],
        [0, 'He pulled through.'],
        [1, "You're going to be fine, you are."]
      ]
    },
    {
      id: 'breath',
      who: ['femi', 'vet'],
      t: [
        [0, "Susan's breath could strip paint."],
        [1, 'When did you last bring her in for her teeth?'],
        [0, "I've been putting it off. She looks at me."],
        [1, "They all look at you, Femi. That's how they get you."]
      ]
    },
    {
      id: 'on_the_van',
      who: ['dave', 'vet'],
      t: [
        [0, "What's the smallest one you ever saw? Hutch, I mean."],
        [1, 'Do you really want to know?'],
        [0, 'No.'],
        [1, 'I saw one go past on the back of your van last week, though. Going the other way.'],
        [0, "That's the sixteenth."],
        [1, "Then I've stopped counting the ones before."]
      ]
    },
    {
      id: 'parking',
      who: ['brenda', 'vet'],
      t: [
        [0, 'Do you ever get fed up of it? All them poorly animals?'],
        [1, 'No. I get fed up of the parking.']
      ],
      a: [
        [
          'kind',
          "We couldn't do this without you.",
          [
            [1, "Don't. I've got something in my eye. It's probably cat."],
            [0, 'Come here, love.'],
            [1, "I'm covered in ferret."],
            [0, "I didn't ask."]
          ],
          [5, 0]
        ],
        ['funny', 'You could always get a horse.', [[1, 'And park that?']], [4, 0]],
        [
          'nosy',
          'What was the worst one?',
          [
            [1, 'Tuesday.'],
            [0, 'What happened on Tuesday?'],
            [1, 'It was a very big snake, and a very small car.']
          ],
          [3, 0]
        ]
      ]
    },
    {
      id: 'cross',
      who: ['ash', 'vet'],
      t: [
        [0, 'Your bill says "one rabbit, cross".'],
        [1, 'He was.'],
        [0, "It isn't a treatment."],
        [1, 'It should be.'],
        [0, 'What do I file it under?'],
        [1, 'C.']
      ]
    },

    /* ---------- Femi, and the dogs ---------- */
    {
      id: 'quarter_past',
      who: ['brenda', 'femi'],
      t: [
        [0, "What do you do at five o'clock in the morning?"],
        [1, 'Walk the dogs.'],
        [0, 'And then what?'],
        [1, "Then it's quarter past."]
      ]
    },
    {
      id: 'dug_up',
      who: ['keith', 'femi'],
      t: [
        [0, 'One of your dogs has dug up my carrot bed.'],
        [1, 'Which one was it?'],
        [0, 'The brown one.'],
        [1, "They're all brown."],
        [0, 'He was very good at it. Would he do the other bed?']
      ]
    },
    {
      id: 'licking',
      who: ['tess', 'femi'],
      t: [
        [0, "Can I listen to Gravy's heart?"],
        [1, "He'll lick you."],
        [0, "That's all right."],
        [1, 'What can you hear?'],
        [0, 'Licking.']
      ]
    },
    {
      id: 'not_told',
      who: ['sam', 'femi'],
      t: [
        [0, "Does Gravy know that he's a dog?"],
        [1, "We've never told him."],
        [0, "I won't say anything."]
      ]
    },
    {
      id: 'when_seen',
      who: ['ash', 'femi'],
      t: [
        [0, "I've got you down as starting at seven."],
        [1, 'I start at five.'],
        [0, 'Nobody saw you at five.'],
        [1, "No. That's what's nice about it."]
      ]
    },
    {
      id: 'dog_bed',
      who: ['femi', 'dave'],
      t: [
        [0, 'Could you build something for four dogs to sleep in?'],
        [1, 'Where do they sleep now?'],
        [0, 'On me.'],
        [1, 'So what you want is somewhere for you to sleep.'],
        [0, "I hadn't thought of that."]
      ]
    },
    {
      id: 'one_dog',
      who: ['maureen', 'femi'],
      t: [
        [0, 'You can bring one dog into the café. One.'],
        [1, 'Which one?'],
        [0, "Whichever one doesn't want my pies."],
        [1, "I haven't got that one."]
      ]
    },
    {
      id: 'its_a_lot',
      if: 'rain',
      who: ['femi', 'keith'],
      t: [
        [0, "Haven't you got a coat?"],
        [1, "It's only water."],
        [0, "It's a lot of water."],
        [1, 'My beans are loving it.'],
        [0, "Your beans haven't got socks on."]
      ]
    },

    /* ---------- Hutch Dave, making up for it ---------- */
    {
      id: 'leaning',
      who: ['dave', 'keith'],
      t: [
        [0, 'I could build you a better shed than that.'],
        [1, "What's wrong with my shed?"],
        [0, "It's leaning."],
        [1, "It's relaxing."]
      ]
    },
    {
      id: 'geraniums',
      who: ['dave', 'brenda'],
      t: [
        [0, "I sold you a hutch once, years ago. Didn't I?"],
        [1, "You did. It's got my geraniums in it."],
        [0, "I'm sorry about that."],
        [1, "Don't be, love. They've never looked better, because they hate a draught."]
      ]
    },
    {
      id: 'volume',
      who: ['dave', 'sam'],
      t: [
        [0, 'Am I talking too loud?'],
        [1, 'A bit.'],
        [0, 'Is this better?'],
        [1, "Yes. That's lovely. What were you saying?"],
        [0, "I've forgotten. I was thinking about the volume."]
      ]
    },
    {
      id: 'lolly',
      who: ['tess', 'dave'],
      t: [
        [1, "What's that made out of?"],
        [0, "Lolly sticks. It's a splint. It's for a guinea pig."],
        [1, "That's a good join, that."],
        [0, 'He said that you never forget your first one.'],
        [1, 'You want a bit of sandpaper on that end, though. For his other leg.']
      ]
    },
    {
      id: 'a_number',
      who: ['ash', 'dave'],
      t: [
        [0, 'How long is the new run going to take?'],
        [1, "It'll take as long as it takes."],
        [0, 'I need a number.'],
        [1, 'Three by two.']
      ]
    },
    {
      id: 'ramp',
      who: ['maureen', 'dave'],
      t: [
        [0, 'I want a ramp for the café step. How much?'],
        [1, 'For you? Nothing.'],
        [0, "Don't be daft. How much?"],
        [1, 'Pie.'],
        [0, 'How many pies?'],
        [1, 'How long is the ramp?']
      ]
    },

    /* ---------- Sam, a bit at a time ---------- */
    {
      id: 'hugger',
      who: ['brenda', 'sam'],
      t: [
        [0, 'Are you a hugger, love?'],
        [1, 'Not really.'],
        [0, "That's all right. I'll just stand here, then."],
        ['', 'She just stood there, then.'],
        [1, "That's nice, actually."]
      ]
    },
    {
      id: 'mongolia',
      if: 'quiz',
      who: ['keith', 'sam'],
      t: [
        [0, "What's the capital of Mongolia?"],
        [1, 'Ulaanbaatar.'],
        [0, 'How do you know that?'],
        [1, "I've had a lot of evenings in."],
        [0, "Well, you've got Thursdays now."]
      ]
    },
    {
      id: 'sit_still',
      who: ['tess', 'sam'],
      t: [
        [0, 'How do you get them to sit still for you?'],
        [1, "I don't. I just sit still first."],
        [0, "I'm writing that down."],
        [1, "It's not a proper fact."],
        [0, "It's the only one I'll remember."]
      ]
    },
    {
      id: 'column',
      who: ['ash', 'sam'],
      t: [
        [0, "I've got you down for water bowls at ten."],
        [1, "Could I do them at twenty past? It's quieter."],
        [0, "I've got a column for that."],
        [1, "You've got a column for quieter?"],
        [0, 'Everybody should have a column for quieter.']
      ]
    },

    /* ---------- Ash, and people who are not on a list ---------- */
    {
      id: 'the_wall',
      if: 'rota',
      who: ['ash', 'brenda'],
      t: [
        [0, "I've put your rota on the computer."],
        [1, 'What was wrong with the wall?'],
        [0, "The wall doesn't add up."],
        [1, "It's a wall, love. It doesn't have to."]
      ],
      a: [
        [
          'kind',
          "Couldn't we have both?",
          [
            [1, "There. That's sorted."],
            [0, 'Both is how it starts.']
          ],
          [2, 6],
          { ash: ['both', 4] }
        ],
        [
          'blunt',
          "The computer's better.",
          [
            [0, 'Thank you.'],
            [1, 'Then the computer can make its own tea.']
          ],
          [7, -5]
        ],
        [
          'funny',
          'I like the wall. It never needs charging.',
          [
            [1, 'Ha! You tell it.'],
            [0, "I'll put that in the notes."]
          ],
          [-1, 8]
        ]
      ]
    },
    {
      id: 'ten_minutes',
      who: ['ash', 'keith'],
      t: [
        [0, "You said you'd be ten minutes."],
        [1, 'I was ten minutes.'],
        [0, 'You were an hour and ten.'],
        [1, 'There was a ten in it.']
      ]
    },
    {
      id: 'four_pence',
      who: ['maureen', 'ash'],
      t: [
        [0, 'You gave me four pence too much for them buns, duck.'],
        [1, "I can't have done."],
        [0, "I'm holding it."],
        [1, "I'd like to sit down, please."]
      ]
    },

    /* ---------- Tess, who is meant to be revising ---------- */
    {
      id: 'the_sea',
      who: ['brenda', 'tess'],
      t: [
        [0, 'Can I have a go of your stethoscope?'],
        [1, 'Go on. Hold it just there.'],
        [0, 'I can hear the sea.'],
        [1, "That's your cardigan."]
      ]
    },
    {
      id: 'toast',
      who: ['maureen', 'tess'],
      t: [
        [0, 'When did you last eat, duck?'],
        [1, 'I had some toast.'],
        [0, 'When?'],
        [1, 'What day is it?'],
        [0, 'Right. Sit there.']
      ]
    },
    {
      id: 'mushroom',
      who: ['keith', 'tess'],
      t: [
        [0, "Do you want to look at something that's growing on my shed?"],
        [1, 'Is it alive?'],
        [0, "It's a mushroom."],
        [1, "Oh, go on, then. It's that or my essay."]
      ]
    }
  ];
})(globalThis.LD);
