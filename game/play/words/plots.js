/* The rabbits' own stories. The first five rabbits have one each, and after that there is one for each sort of rabbit.
   Each is told a bit at a time, in their run, and it finishes before they go home.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital.
   n: what the page is called. t: what you see. a: what you can do about it: [tone, what you do, what comes of it, small print].
   wait: how many days since the last bit. hearts: how much they have to trust you first. ask and by: a later bit that depends on what you did.
   prop: what is in the run while it lasts. pose: how they are sitting. bye: said when they go home. letter: what the new family writes */
(D => {
  D.PLOTS = {
    /* ---------- the first five ---------- */
    nutmeg: {
      n: "{n}'s box",
      parts: [
        {
          wait: 1,
          prop: 'box0',
          pose: 'half',
          t: [
            "{n}'s still got the box she came in. It says CHEESE AND ONION on the side, and she sleeps in it.",
            "She's also eating it. It's down to CHEESE AND ON."
          ],
          a: [
            [
              'kind',
              'Let her get on with it.',
              "It's only cardboard, and it's hers. She's started on the N before you've shut the gate."
            ],
            [
              'nosy',
              'Check it for tape and staples.',
              "Two staples, and a strip of parcel tape. You take them all out, and she watches you as if you're stealing the cutlery."
            ],
            ['funny', "Ask what she's having for pudding.", 'She looks at you for a while. Then she eats the O.']
          ]
        },
        {
          wait: 2,
          prop: 'box1',
          pose: 'loaf',
          ask: 'box',
          t: ["There's not a lot of box left. It just says CHEESE now, and there's more of {n} outside it than in."],
          a: [
            [
              'kind',
              'Find her another one.',
              "There's one in the shed that says PRINTER PAPER. She walks round it twice, and goes back to CHEESE."
            ],
            [
              'blunt',
              'Let her finish it.',
              "There's a perfectly good hutch right behind her. You both know it's there."
            ],
            [
              'nosy',
              'Ring the supermarket.',
              'The lad who answers goes quiet. "Is that the one from the trolleys?" he says. "Is she all right?"'
            ]
          ]
        },
        {
          wait: 2,
          by: 'box',
          prop: ['box2', '', 'box3'],
          pose: 'happy',
          t: [
            [
              "She's moved into PRINTER PAPER. She waited until you'd gone in for your tea, so that you wouldn't think it was your idea."
            ],
            [
              'The last of CHEESE went at breakfast. {n} sat where it used to be for a bit, and then she went and had a look at the hutch.',
              "She's in there now, right in the middle, with all the hay."
            ],
            [
              "The lad from the supermarket's been, on his bike, with five boxes under one arm. He used to give her the lettuce out of his sandwiches.",
              'She picked BANANAS. He went back to work very pleased with himself.'
            ]
          ],
          a: [
            ['kind', 'Leave her to settle in.', "You go off on tiptoe. She's asleep before you get to the gate."],
            [
              'funny',
              "Ask if there's room for one more.",
              'She has a think, and moves over by about an inch. You take it as a yes.'
            ]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          pose: 'loaf',
          t: [
            "You're on an upturned bucket, having your sandwich. {n}'s come out, and she's put her chin on your boot.",
            "She isn't after the sandwich. You moved it to your other hand, to see, and she stayed where she was."
          ],
          a: [
            [
              'kind',
              'Stay there for a bit.',
              "You don't say anything, and neither does she. The sandwich goes dry round the edges, and it's worth it."
            ],
            ['funny', "Tell her it's cheese and onion.", "Her nose moves. The rest of her doesn't."]
          ]
        }
      ],
      bye: 'climbed into the carrier on her own, to see what was in it',
      letter: "has eaten the box the new telly came in. We'd only gone to get the scissors."
    },

    bramble: {
      n: '{n} makes the bed',
      parts: [
        {
          wait: 1,
          prop: 'blanket',
          pose: 'side',
          t: [
            "{n} makes the bed. She takes the blanket by one corner, and drags it round until it's how she wants it.",
            'It takes her ten minutes. Then Wilf gets on it, and she has to start again.'
          ],
          a: [
            [
              'kind',
              "Tell her it's lovely.",
              "It's got a fold down the middle that you couldn't get with an iron. She does the corner again anyway."
            ],
            [
              'blunt',
              'Straighten it up a bit.',
              'She watches you do it, and waits for you to finish. Then she puts it back.'
            ],
            ['funny', 'Ask if she does shirts.', "She looks at the one you've got on. You tuck it in."]
          ]
        },
        {
          wait: 3,
          prop: 'blanket',
          pose: 'front',
          ask: 'blanket',
          t: [
            "It's the only blanket they've got. Sam brought it with them, and it's coming to bits.",
            'Rebecca says that loose threads can get round their toes.'
          ],
          a: [
            [
              'kind',
              'Cut off the bad bits, and keep it.',
              "There's about half a blanket left when you've finished. {n} lies on all of it."
            ],
            [
              'blunt',
              'Get them a new one.',
              "You put the new one down where the old one was. In the morning it's outside the run, and it's been folded.",
              '£4'
            ],
            [
              'nosy',
              'Ask Sam where it came from.',
              "It was off Sam's own bed. Sam only had the one, and gave it to them, and never mentioned it."
            ]
          ]
        },
        {
          wait: 3,
          by: 'blanket',
          prop: ['blanket', 'blanket2', 'blanket'],
          pose: 'half',
          t: [
            [
              "There's a bit of blanket on the step this morning, about as big as a hanky.",
              "It's one of the bad bits. You missed it, and {n} didn't."
            ],
            [
              "The new blanket's back in the run, and it's underneath the old one.",
              "{n}'s decided that it can be the mattress."
            ],
            [
              "You've got a parcel for Sam, with a new blanket in it. {n}'s sitting on top.",
              "She's been there since you put the string on. It's going to be a bit hairy when it gets there."
            ]
          ],
          a: [
            ['kind', 'Say thank you to her.', "She's already gone back to do the corners."],
            ['funny', 'Ask for the bill.', 'She looks at the hay rack, and then at you. You settle up in dandelions.']
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: 'blanket',
          pose: 'flop',
          t: [
            "{n} hasn't made the bed today. It's all in a heap.",
            "She's lying on the grass with her back legs stuck out. Wilf's asleep right over on the other side, and nobody's told him to move."
          ],
          a: [
            [
              'kind',
              'Make it for her.',
              'You do the fold down the middle. She opens one eye to look at it, and shuts it again, so it must be all right.'
            ],
            [
              'funny',
              "Ask if she's feeling all right.",
              "She's never been better. She can't think what all the fuss was about."
            ]
          ]
        }
      ],
      bye: 'checked the carrier, checked Wilf, and then let everybody go',
      letter: "makes our bed now. We've got to be out of it by seven."
    },

    wilf: {
      n: "{n}'s lean",
      parts: [
        {
          wait: 2,
          prop: 'post',
          pose: 'loaf',
          t: [
            "{n} leans on things. It's mostly Bramble, but she's busy, so this morning it's the gate post.",
            "The post's started to lean as well."
          ],
          a: [
            [
              'kind',
              'Give him something else to lean on.',
              'You try a bale of hay. He eats the bit that he was leaning on, and falls in.'
            ],
            [
              'funny',
              'Lean on the other side.',
              "The post's straight again. It's a good system, except that neither of you can go anywhere."
            ],
            ['blunt', 'Tell him to stand up.', 'He stands up. He has a look at you, and leans on you instead.']
          ]
        },
        {
          wait: 3,
          prop: 'post',
          pose: 'loaf',
          t: (g, S, r) =>
            g.beats.keith
              ? [
                  "Keith's come round with a spirit level. He puts it against the post, and then he puts it against {n}.",
                  '"There\'s nothing up with that post," he says. "It\'s your rabbit, that."'
                ]
              : [
                  "You've found a spirit level in the shed. You put it against the post, and then you put it against {n}.",
                  "The post's fine. It's the rabbit."
                ],
          a: [
            [
              'kind',
              'Prop the post up anyway.',
              "It's solid now. {n} tries it out, and he's still trying it out at tea."
            ],
            [
              'funny',
              'Straighten the rabbit, then.',
              "It's like trying to stand a duvet on its end. He thinks it's the best game he's ever played."
            ],
            ['nosy', 'Does it matter?', "Not to {n}. He's asleep."]
          ]
        },
        {
          wait: 2,
          prop: 'post2',
          pose: 'stand',
          t: [
            "Bramble's gone round the back of the hutch to see about something. {n}'s been left in the middle of the run, with nothing to lean on.",
            "He looks at the post. It's a long way off."
          ],
          a: [
            [
              'blunt',
              'Stay where you are, and let him do it.',
              'He stands there on his own four feet for nearly a minute. Then Bramble comes back, and he falls on her.'
            ],
            [
              'funny',
              'Count for him.',
              "You get to forty-one. He'd have done fifty, but a butterfly came past, and he tried to lean on it."
            ],
            ['kind', 'Go and stand next to him.', "He's on your leg before you've stopped. There's always tomorrow."]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: 'post2',
          pose: 'side',
          t: [
            "{n} walked all the way across the run this morning, and he didn't lean on anything.",
            'Halfway over, he stopped and looked round, to see if anybody had noticed. Bramble had. She was pretending to wash.'
          ],
          a: [
            ['kind', 'Tell him you saw it too.', 'He goes back and does it again, in case you missed a bit.'],
            ['funny', 'Get the spirit level.', "He's dead straight. You write it on the calendar."]
          ]
        }
      ],
      bye: 'leaned on everybody, one at a time, and took the longest over you',
      letter: "leans on the bookcase. We've screwed the bookcase to the wall."
    },

    clover: {
      n: "{n}'s nest",
      parts: [
        {
          wait: 1,
          prop: 'nest',
          pose: 'loaf',
          t: [
            "{n}'s pulled out half the fur on her chest, and lined the nest with it. Rebecca says that's normal.",
            "She's put a bus ticket in there as well. Rebecca hasn't said anything about bus tickets."
          ],
          a: [
            [
              'kind',
              'Pass her some more hay.',
              "She carries it in one stalk at a time. It's going to take all day, and she won't be helped."
            ],
            [
              'nosy',
              'Take the bus ticket out.',
              "It's a return. You put it in the drawer, in case there's somebody stuck in Bakewell."
            ],
            [
              'blunt',
              'Shut the door, and leave her in peace.',
              "You get halfway across the yard before you wonder if you shut the door. You did. You've been back twice."
            ]
          ]
        },
        {
          wait: 2,
          prop: 'nest',
          pose: 'half',
          t: [
            "You're allowed one quick look a day, to see that everybody's warm. You counted five this morning.",
            'Then the one on the end wriggled, and there was another one underneath.'
          ],
          a: [
            [
              'kind',
              'Write down six.',
              "It's on the card on the door, in your best writing. You stand there and look at it for a bit."
            ],
            [
              'funny',
              'Count them again, to be sure.',
              "One quick look a day, Rebecca said. So it's six until tomorrow, whatever anybody does."
            ],
            [
              'nosy',
              'Ring Rebecca.',
              '"Six is good," she says. "Did you want to ask me something, or did you just want to say six?" You just wanted to say six.'
            ]
          ]
        },
        {
          wait: 2,
          prop: 'nest',
          pose: 'loaf',
          t: ["Everybody who comes in wants to know what they're called, and nobody's called anything yet."],
          a: [
            [
              'funny',
              'Name them after biscuits.',
              'Bourbon, Garibaldi, Shortbread, Rich Tea, Ginger and Dave. You ran out of biscuits.'
            ],
            ['kind', "Let everybody who's helped name one.", "There are three Ivys. You've had to have a word."],
            [
              'blunt',
              'One to six will do for now.',
              "It's very handy. You tell {n} that Four's had enough, and she seems to know which one you mean."
            ]
          ]
        },
        {
          wait: 1,
          last: 1,
          prop: 'nest',
          pose: 'front',
          t: [
            "{n}'s never once come near you. This morning she came right up to the front with her mouth full of hay, and put it down by your foot.",
            'Then she went back for some more.'
          ],
          a: [
            [
              'kind',
              'Sit down, and say thank you.',
              "She builds it up all round your boots. You don't know what she thinks you're having, but it's going to be warm."
            ],
            [
              'funny',
              'Check yourself for babies.',
              "You haven't got any. She leaves you the hay all the same, in case you're wrong."
            ]
          ]
        }
      ],
      bye: "took her own hay with her, in case they hadn't got any",
      letter: "has made a nest in the airing cupboard. There's nobody in it. She just likes to be ready."
    },

    biscuit: {
      n: "{n}'s wheelbarrow",
      parts: [
        {
          wait: 1,
          prop: 'barrow',
          pose: 'half',
          t: [
            "The wheelbarrow takes up half of {n}'s run, and he won't sleep in anything else.",
            'He gets in by himself. He gets out by himself as well, but not on purpose.'
          ],
          a: [
            [
              'kind',
              'Put some straw down for him to land on.',
              'He lands on it twice before lunch. He looks round both times, to see who did it.'
            ],
            ['funny', 'Give him marks out of ten.', 'Six. He loses points for taking the bucket with him.'],
            ['blunt', 'Tip it up, so that he can walk in.', 'He walks in, turns round, and walks into the handle.']
          ]
        },
        {
          wait: 2,
          prop: 'barrow',
          pose: 'nap',
          ask: 'barrow',
          t: [
            "There's a card in the post office window. LOST, ONE GREEN WHEELBARROW. IT SQUEAKS.",
            "It doesn't say anything about a rabbit."
          ],
          a: [
            [
              'kind',
              'Take it back, and say sorry.',
              "You lift {n} out while he's asleep, and you squeak all the way down the lane.",
              '20 minutes'
            ],
            [
              'nosy',
              'Ring up and explain.',
              'It goes quiet. Then somebody laughs for so long that you put the phone down on the desk, and finish your tea.'
            ],
            [
              'funny',
              'Oil the wheel, and say nothing.',
              "It doesn't squeak now, and you feel terrible. {n} feels fine."
            ]
          ]
        },
        {
          wait: 2,
          by: 'barrow',
          prop: 'barrow',
          pose: 'flop',
          t: [
            [
              "The wheelbarrow's back at your gate this morning, with a note on it.",
              "\"He's left a dent in it, and it's just his shape. I can't put parcels in that. He'd better have it.\""
            ],
            [
              "The lady from the post office has come to see for herself. {n}'s upside down in the wheelbarrow, with one foot in the air.",
              "She looks at him for a while. She says that she'd been meaning to get a trolley."
            ],
            [
              "There's a new card in the post office window. I KNOW IT'S YOU. KEEP IT. I'VE BOUGHT A TROLLEY.",
              'You take her a cake. She says the squeak was the best bit, and what have you done with it?'
            ]
          ],
          a: [
            ['kind', "Tell {n} that it's his.", "He's asleep. You tell him again at supper, and he falls out."],
            [
              'funny',
              'Paint his name on it.',
              'You leave it to dry on the wall. He sits underneath until you give it back.'
            ]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: 'barrow',
          pose: 'stand',
          t: [
            '{n} got out of the wheelbarrow today, and landed on all four feet.',
            'He stood there for a second, as if he was waiting for the rest of it.'
          ],
          a: [
            ['kind', 'Give him a clap.', "He looks behind him to see who it's for, and sits down again by accident."],
            [
              'funny',
              'Ten out of ten.',
              "You write it on the wall in chalk, so that there's a record. He's leaned on it by teatime. It's a one, and a smudge."
            ]
          ]
        }
      ],
      bye: 'was asleep in the wheelbarrow, so you wheeled him out to the car in it',
      letter: "has got his own wheelbarrow. It's in the lounge. We've stopped explaining it."
    },

    /* ---------- one for each sort of rabbit. Whoever turns up next with that character gets it ---------- */
    digger: {
      n: "{n}'s hole",
      parts: [
        {
          wait: 2,
          prop: 'hole1',
          pose: 'eat',
          ask: 'hole',
          t: [
            "{n}'s digging a hole in the corner, behind the hutch. It's about as deep as a mug.",
            "There's wire under the run, so {s} isn't going anywhere. Nobody's told {h} that, and you don't like to."
          ],
          a: [
            [
              'kind',
              'Leave {h} to it.',
              '{S} stops to look at you, with soil on {p} nose, and then {s} carries on. You feel like the foreman.'
            ],
            ['funny', 'Put up a sign: ROAD WORKS.', "It's a good sign. {S} pulls it over, and digs round it."],
            ['blunt', 'Fill it in.', 'You pat it down with the back of the spade. {S} watches you the whole time.']
          ]
        },
        {
          wait: 2,
          by: 'hole',
          prop: ['hole2', 'holesign', 'hole2'],
          pose: 'back',
          t: [
            ["It's as deep as a bucket now. All you can see from the gate is a tail, and some soil coming out."],
            [
              'A man stopped at the fence this morning, and asked how long it was going to be shut for.',
              "You said that you'd ask. {n} didn't come up."
            ],
            ["{S}'s dug it out again. It's in the same place, only bigger, because you'd loosened the soil for {h}."]
          ],
          a: [
            ['kind', 'Lower {h} a leaf.', "It goes down, and it doesn't come back up."],
            ['nosy', 'Shine a torch down.', "There's a rabbit at the bottom, and it would like you to stop that."]
          ]
        },
        {
          wait: 2,
          prop: 'hole2',
          pose: 'front',
          t: [
            "{n}'s found something down there. It's a key, an old one, as long as your finger.",
            '{S} drops it on your foot, and goes back down.'
          ],
          a: [
            [
              'nosy',
              "Try it in every lock you've got.",
              "It doesn't fit the shed, the gate or the tin. You hang it on a nail by the door. It must open something.",
              '10 minutes'
            ],
            [
              'kind',
              'Say thank you, and hang it up.',
              "It's on a nail by the kettle. {S} looks for it whenever the door's open, so you've had to promise not to lose it."
            ],
            ['funny', "Ask if there's a door as well.", '{S} looks at you, and goes back down to check.']
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: '',
          pose: 'loaf',
          t: [
            "The hole's gone. {n} kicked it all back in this morning, and trod it flat, and now {s}'s sitting on top.",
            "{S}'s got the look of somebody who's finished."
          ],
          a: [
            ['kind', 'Have a good look at it.', "You can't see the join. You tell {h} so, twice."],
            [
              'blunt',
              'Thank goodness for that.',
              "{S} has a look at the other corner. You shouldn't have said anything."
            ]
          ]
        }
      ],
      bye: 'filled in {p} hole before {s} left, and trod it flat',
      letter: "has dug a hole in the flower bed. So far we've found our good trowel."
    },

    shy: {
      n: "{n}'s hay",
      parts: [
        {
          wait: 2,
          prop: 'hay1',
          pose: 'loaf',
          t: [
            "There are two eyes in the hay at the back of {n}'s run. When you look straight at it, there's only hay."
          ],
          a: [
            [
              'kind',
              'Look at something else for a bit.',
              "You have a good look at the fence. When you turn round, the eyes are back, and there's an ear as well."
            ],
            [
              'funny',
              'Say good morning to the hay.',
              'The hay thinks about it. Then it goes down, quite slowly, at the back.'
            ],
            ['nosy', 'Look behind it.', "There's a dent, just the size of a rabbit. It's still warm."]
          ]
        },
        {
          wait: 2,
          prop: 'hay2',
          pose: 'loaf',
          t: [
            "That hay was up against the back wall yesterday. This morning it's halfway down the run.",
            "You didn't move it. The hay isn't saying anything."
          ],
          a: [
            ['kind', 'Leave it where it is.', "It's come another foot by supper. It stops whenever you look round."],
            [
              'funny',
              'Walk past it backwards.',
              'You get as far as the hutch, and fall over the bucket. The hay shakes a bit. It might be the wind.'
            ],
            [
              'blunt',
              'Put it back.',
              "Back it goes, right up against the wall. By the morning it's come all the way to the water bowl."
            ]
          ]
        },
        {
          wait: 2,
          prop: 'hay3',
          pose: 'half',
          t: [
            "The hay's got as far as the gate, and you could reach out and touch it.",
            "There's a nose sticking out of the front, going up and down."
          ],
          a: [
            [
              'kind',
              'Hold your hand out flat, and keep still.',
              'It takes a long time. Then something breathes on your fingers, and the hay runs all the way home.',
              '10 minutes'
            ],
            [
              'funny',
              'Introduce yourself.',
              "You tell the hay your name, and that you're not much of a gardener. The nose stays to listen."
            ]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: '',
          pose: 'front',
          t: [
            "The hay's back in the rack this morning, where it started.",
            "{n}'s sitting at the front of the run, with nothing in front of {h} at all."
          ],
          a: [
            [
              'kind',
              'Say good morning, and leave it at that.',
              "{S}'s there for the whole of the round. {S}'s still there at supper, as if somebody had asked {h} to keep the place."
            ],
            [
              'funny',
              'Ask {h} what happened to the hay.',
              "{S} looks behind {h}, as if {s}'d never seen it before in {p} life."
            ]
          ]
        }
      ],
      bye: "went out to the car with nothing to hide behind, and didn't mind",
      letter: "has come out from behind the sofa. We've been told not to look, so we're writing this facing the wall."
    },

    greedy: {
      n: "{n}'s other breakfast",
      parts: [
        {
          wait: 2,
          pose: 'munch',
          t: [
            "{n}'s had the same breakfast as everybody else, so you don't know where {s} got the lettuce.",
            "It isn't one of yours. It's been in a sandwich."
          ],
          a: [
            [
              'nosy',
              'Hide behind the hutch, and see who comes.',
              "You're there for twenty minutes, with a crick in your neck. {n} comes round to see what you're doing.",
              '20 minutes'
            ],
            ['blunt', "Put a sign up: PLEASE DON'T FEED US.", '{n} eats the corner with PLEASE on it.'],
            [
              'kind',
              'Check {h} over, to be on the safe side.',
              "{S}'s fine. {S} checks you over as well, starting with the pockets."
            ]
          ]
        },
        {
          wait: 2,
          pose: 'stand',
          ask: 'post',
          t: [
            "It's the postman. You catch him with one arm through the fence, and his sandwiches open on the wall.",
            '"My wife puts salad in them," he says. "I can\'t stand it. Don\'t tell her."'
          ],
          a: [
            [
              'kind',
              "Give it to me, and I'll sort it out.",
              "{n} can have a bit of the lettuce, if it's the dark sort. The onion and the salad cream go in the bin."
            ],
            [
              'blunt',
              'No onion, no dressing, not ever.',
              'He writes it on his hand. "I\'ll tell her I\'ve gone off onion," he says.'
            ],
            [
              'funny',
              "What's wrong with salad?",
              '"Nothing\'s wrong with it," he says. "It\'s just that I\'m a postman, not a rabbit."'
            ]
          ]
        },
        {
          wait: 2,
          pose: 'front',
          t: [
            '{n} heard the post van this morning before it had turned into the lane.',
            'There were two leaves of parsley in an envelope. It had a stamp on, and it was addressed to {h}.'
          ],
          a: [
            [
              'kind',
              'Read it out to {h}.',
              '"Dear {n}," you say. {S}\'s eaten it before you get to "Yours sincerely".'
            ],
            ['funny', "Ask if there's anything for you.", "There's the gas bill. {n} has a look at that as well."]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          pose: 'happy',
          t: [
            "The postman's wife has rung up. He used to bring half his sandwiches home, she says, and now the box comes back empty.",
            "She wants to know what you've been saying to him."
          ],
          a: [
            [
              'kind',
              "Tell her he's been a big help.",
              '"He is good," she says. "I always knew that it was only the onion."'
            ],
            [
              'blunt',
              "Say that you couldn't possibly comment.",
              "There's a pause. \"It's a rabbit, isn't it?\" she says. She's sending a bigger box."
            ],
            [
              'funny',
              "Say he's got a healthy appetite.",
              '"He has," she says. "He came in last night and ate a whole pie, after all that salad."'
            ]
          ]
        }
      ],
      bye: 'had a goodbye card from the postman, and ate it',
      letter: "has met our postman. We don't know what goes on, but he's started wiping his feet."
    },

    bossy: {
      n: '{n} does the door',
      parts: [
        {
          wait: 2,
          pose: 'stand',
          t: [
            "{n} thumps whenever anybody opens the gate. It's only the once, but you can hear it from the office.",
            "It's like having a doorbell with feet."
          ],
          a: [
            ['kind', 'Thank {h} for letting you know.', "{S} does it again, in case there's any change."],
            ['blunt', "Tell {h} it's only the milk.", 'The milk gets a thump as well. The milkman takes his hat off.'],
            [
              'funny',
              'Thump back.',
              "It goes quiet. Then there's a much louder one from the back of the run, so you let {h} have the last word."
            ]
          ]
        },
        {
          wait: 2,
          pose: 'front',
          ask: 'bell',
          t: [
            '{n} thumped at five to four, and nobody came. You went out and looked, and there was nobody in the lane.',
            "At four o'clock the gate opened, and it was a man about the drains."
          ],
          a: [
            ['nosy', 'Ask {h} how {s} knew.', "{S} washes one ear. It's not the sort of thing that {s} talks about."],
            ['funny', "Ask who's coming tomorrow.", 'Two thumps. You get some extra milk in.'],
            ['blunt', "It's a coincidence.", '{S} turns {p} back on you, and thumps. The phone rings.']
          ]
        },
        {
          wait: 2,
          by: 'bell',
          pose: 'stand',
          t: [
            [
              "You've started waiting for it. This morning there was a thump, and you'd put the kettle on before you'd thought about it.",
              "It was the vicar. He'd only come about the bells."
            ],
            [
              "You got the extra milk in, and two people came. They'd never met. They'd just both felt like calling in.",
              "{n}'s got the look of somebody who's owed a dandelion."
            ],
            [
              "It was a wrong number. It was the right sort of wrong number, though, because she's bringing you a sack of hay.",
              '{n} hasn\'t said "I told you so". {S}\'s only sitting there.'
            ]
          ],
          a: [
            ['kind', 'Give {h} a dandelion leaf.', '{S} takes it, and thumps, and you both look at the gate.'],
            ['funny', 'Offer {h} the job.', "{S} hasn't said yes, but {s}'s stopped letting the sparrows in."]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          pose: 'front',
          t: [
            "You came in through the gate this morning, and there wasn't a thump. You went straight over, in case something was up.",
            '{n} was at the front of the run, looking at you. {S} only does it for visitors, and you live here.'
          ],
          a: [
            ['kind', 'Sit down for a minute.', 'You sit there, the two of you, and let the milk ring for itself.'],
            [
              'funny',
              'Go out and come in again, to check.',
              'Not a thing. You try it again, louder, and now people are looking.'
            ]
          ]
        }
      ],
      bye: 'thumped for the milkman, the postman and the rain, but not for {p} new family',
      letter: "does our front door now. The man from the gas says it's better than a dog."
    },

    cuddly: {
      n: '{n} and the watering can',
      parts: [
        {
          wait: 2,
          prop: 'can',
          pose: 'nap',
          t: [
            "You left the watering can in {n}'s run last night, and {s}'s fast asleep on it.",
            "It can't be comfortable. It's got a spout."
          ],
          a: [
            ['kind', 'Leave it where it is.', 'You water the flowers with a mug. It takes forty goes.'],
            [
              'blunt',
              'You need that. Take it back.',
              'You get it as far as the gate. {S} looks at you, and you put it down again.'
            ],
            [
              'funny',
              'Swap it for a bucket.',
              "{S} tries the bucket. It's not the same. It hasn't got the neck for it."
            ]
          ]
        },
        {
          wait: 2,
          prop: 'can',
          pose: 'loaf',
          ask: 'can',
          t: [
            "You've been watering with a mug for three days.",
            "You've tried {h} with a log, and a bale, and a very nice stone out of the garden. {S}'s had a go on all of them, and gone back to the can."
          ],
          a: [
            ['kind', "It's {p} can now.", 'You write {p} name on it in felt pen. {S} leans on the name.'],
            [
              'funny',
              'Get another one.',
              '{S} looks at the new one, and then at the old one, and lies down in between.',
              '£6'
            ],
            [
              'blunt',
              "It's a watering can. It's for water.",
              "You fill it up, to make the point. It's lovely and cool now. {S}'s never been so happy."
            ]
          ]
        },
        {
          wait: 2,
          prop: 'can2',
          pose: 'half',
          t: [
            "It rained in the night, and it was a loud sort of rain. {n} wasn't on the can this morning.",
            '{S} was waiting by the gate. When you sat down, {s} leaned on you.'
          ],
          a: [
            [
              'kind',
              'Stay there until {s} moves.',
              "Your leg goes to sleep before {s} does. It's a good morning, all the same.",
              '20 minutes'
            ],
            [
              'funny',
              "Ask if you're as good as the can.",
              "{S} thinks about it. You haven't got a spout, so it's close."
            ]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: 'can2',
          pose: 'flop',
          t: [
            "Nobody's touched the can for two days. There's a cobweb on it.",
            "{n}'s out in the middle of the run, flat out on {p} side, and {s}'s not leaning on anything at all."
          ],
          a: [
            [
              'kind',
              'Take the can, and water everything.',
              "You do the whole garden, and the step, and your own feet. The beans don't know what's hit them."
            ],
            [
              'funny',
              'Leave the can. The spider needs it.',
              "You go and find the mug. You'd got quite good with it, anyway."
            ]
          ]
        }
      ],
      bye: 'leaned on you for so long that the family had to help you up',
      letter: 'leans on the washing machine. {S} likes it best on spin.'
    },

    zoomy: {
      n: "{n}'s laps",
      parts: [
        {
          wait: 2,
          pose: 'hop1',
          t: [
            "{n} does laps. It's every morning at twenty to ten, and you could set your watch by it.",
            '{S} did nineteen today. Then {s} stopped, and looked at you as if there was something you were meant to do.'
          ],
          a: [
            [
              'kind',
              'Move the bucket out of the way.',
              "Twenty-two. You'd no idea that the bucket was costing {h} three."
            ],
            [
              'nosy',
              'Time {h} with the kitchen timer.',
              'Four seconds a lap. The timer goes off, and {s} does two more out of surprise.'
            ],
            [
              'funny',
              'Wave a tea towel at the finish.',
              '{S} jumps straight over it. Nobody knows where the finish is now, least of all you.'
            ]
          ]
        },
        {
          wait: 2,
          prop: 'chair',
          pose: 'hop1',
          ask: 'crowd',
          t: [
            "There was a man at the fence at twenty to ten yesterday. He'd heard about it at the bus stop.",
            "This morning he's brought his wife, and she's brought a chair."
          ],
          a: [
            [
              'kind',
              'Put the kettle on for them.',
              'They have two cups each. She tells you all about her hip.',
              '10 minutes'
            ],
            [
              'funny',
              'Sell tickets.',
              "You put a flowerpot out, as a joke. There's £3 in it when they've gone, and a button.",
              '+£3'
            ],
            [
              'blunt',
              'Ask them to keep the noise down.',
              "They watch the whole thing in whispers. It's like the snooker."
            ]
          ]
        },
        {
          wait: 2,
          by: 'crowd',
          prop: 'chair',
          pose: 'hop1',
          t: [
            [
              'There were six of them this morning. Somebody had brought a flask, and somebody else had brought buns.',
              '{n} did twenty-five, and had to have a lie-down.'
            ],
            [
              "You've had to get a bigger flowerpot. One of them wants to know if you do a season ticket.",
              '{n} did twenty-five, and had a look in the pot.'
            ],
            [
              'There were nine people at the fence this morning, and not one of them said a word. You could hear {p} feet.',
              'At the end, somebody clapped with two fingers.'
            ]
          ],
          a: [
            ['kind', 'Tell {h} that was the best yet.', '{S} does one more, slowly, for anybody at the back.'],
            ['funny', 'Do a lap yourself.', 'You get a round of applause, and a stitch. {n} looks embarrassed for you.']
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: 'chair',
          pose: 'flop',
          t: [
            "It's twenty to ten, and {n}'s done one lap, at a walk.",
            "Then {s} lay down in the middle of the run, and now {s}'s letting everybody go home."
          ],
          a: [
            [
              'kind',
              "Tell them that's it for today.",
              'They fold up the chair. "Same time tomorrow?" says the man. He isn\'t asking you.'
            ],
            [
              'funny',
              'Ask for your money back.',
              "{n} rolls over. It's more than you got from the last thing you paid to see."
            ]
          ]
        }
      ],
      bye: 'did one last lap for the people at the fence',
      letter: "runs round the kitchen table at twenty to ten. The clocks changed, and {s} didn't."
    },

    thinker: {
      n: '{n} and the latch',
      parts: [
        {
          wait: 2,
          prop: 'latch',
          pose: 'stand',
          t: [
            "{n}'s watching you do the latch. {S}'s got {p} head on one side.",
            "You find that you're doing it slowly, so that {s} can see."
          ],
          a: [
            [
              'kind',
              'Show {h} again.',
              'Up, across, and pull. {S} looks at the latch, and then at your hand, and then at the latch, like somebody at the tennis.'
            ],
            [
              'blunt',
              'Put a second bolt on.',
              "You put it up high, where {s} can't reach. {S} looks at it for so long that you check it twice."
            ],
            ['funny', "Tell {h} it's only a latch.", "{S} doesn't agree. {S}'s been there since breakfast."]
          ]
        },
        {
          wait: 2,
          prop: 'latch',
          pose: 'front',
          t: [
            'You went in for the hay. When you came out, {n} was sitting on the path, and the gate to the run was shut behind {h}.',
            "It wasn't only shut. It was bolted."
          ],
          a: [
            [
              'nosy',
              'Check the whole run for holes.',
              "There aren't any. {n} comes round with you, and has a good look at every hole that isn't there.",
              '20 minutes'
            ],
            [
              'blunt',
              'Put {h} back, and stand there.',
              'You stand there for ten minutes. {S} washes {p} ears, and nobody does anything.'
            ],
            ['funny', 'Ask how {s} did it.', '{S} looks at you, and then at the sky. You all have your secrets.']
          ]
        },
        {
          wait: 2,
          prop: 'latch',
          pose: 'half',
          t: [
            "Everybody's got a theory. Brenda thinks that {s} climbs, and the postman thinks it's ghosts.",
            "{n}'s sitting in the middle of it all, looking at a cloud."
          ],
          a: [
            [
              'nosy',
              'Put some sand down, for footprints.',
              "There's one set in the morning. They come out of the gate, go once round the yard, and go back in again."
            ],
            [
              'kind',
              'Sit with {h}, and look at the cloud.',
              "It's a good cloud. You've been there for ten minutes when you notice that the gate's open behind you.",
              '10 minutes'
            ],
            ['blunt', 'Buy a padlock.', "It's a very good one. {n} looks at the keyhole, and then at your pocket."]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: 'latch',
          pose: 'munch',
          t: [
            "You'd only gone to fill the water. When you came back, both the bolts were undone, and the gate was wide open.",
            "{n} was still in there, having breakfast. It turns out that {s} doesn't want to go anywhere. {S} only wanted to know if {s} could."
          ],
          a: [
            [
              'kind',
              "Tell {h} that {s}'s very clever.",
              "{S} knows. {S} lets you do the bolts up again, so that you don't feel left out."
            ],
            ['funny', 'Ask {h} to look at the shed door.', "It's been sticking since March. {S}'s thinking about it."]
          ]
        }
      ],
      bye: 'undid the carrier on the way to the car, and stayed in it',
      letter: "can do the fridge. We've moved the salad to the top shelf, and now {s}'s looking at the chairs."
    },

    messy: {
      n: '{n} moves the furniture',
      parts: [
        {
          wait: 2,
          prop: 'mess',
          pose: 'side',
          ask: 'room',
          t: [
            "Everything in {n}'s run is somewhere else this morning. The bowl's in the tunnel, the tray's upside down, and there's hay on the roof.",
            "You don't know how {s} got it on the roof."
          ],
          a: [
            [
              'blunt',
              'Put it all back.',
              "It takes you ten minutes, and you're very pleased with it. {n} waits until you've shut the gate.",
              '10 minutes'
            ],
            [
              'kind',
              'Leave it how {s} likes it.',
              'You turn the tray the right way up, and leave the rest. {S} moves the bowl an inch to the left.'
            ],
            ['funny', 'Ask what the theme is.', "{S} tips the water over. It's a water feature."]
          ]
        },
        {
          wait: 2,
          by: 'room',
          prop: 'mess',
          pose: 'half',
          t: [
            [
              "It's all been moved again, and this time there's a glove in the middle, laid out flat. It's one of yours.",
              "You'd been looking for that."
            ],
            [
              "It's different again today. The bowl's in the sun, and the tray's in the shade. The hay's by the gate, so {s} can eat and see who's coming.",
              "You've got to admit that it works."
            ],
            [
              "The water feature's still there. {S}'s stood the brush up in it, like a tree.",
              'You needed that brush. You go and use a different one.'
            ]
          ],
          a: [
            ['kind', 'Tell {h} you like it.', '{S} looks at it, and then at you, and takes the hay down off the roof.'],
            [
              'nosy',
              'Ask where you should stand.',
              "{S} looks at the corner. You go and stand in it. You're told when you can go."
            ]
          ]
        },
        {
          wait: 2,
          prop: 'mess',
          pose: 'front',
          t: [
            "Brenda's stopped on her way past, and she's been looking at {n}'s run for a good while.",
            '"I\'d have put the tunnel by the window," she says.'
          ],
          a: [
            [
              'funny',
              'Tell {n} what she said.',
              "The tunnel's by the window in the morning. There isn't a window. {S}'s put it where one would go."
            ],
            [
              'kind',
              "It's {p} run, Brenda.",
              '"Quite right," says Brenda. "I\'ve got a brother-in-law who does kitchens, and I\'ve never said a word."'
            ],
            ['blunt', "It's a mess, Brenda.", '"So\'s my spare room, love. Nobody comes round and says so."']
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: '',
          pose: 'flop',
          t: [
            "Nothing's moved. The bowl, the tray and the tunnel are all just where they were last night, and you've checked it twice.",
            "{n}'s lying in the middle with {p} feet out, looking round. It must be finished."
          ],
          a: [
            [
              'kind',
              "Don't touch anything.",
              'You do the whole run on tiptoe, and put the bowl back on its own wet ring.'
            ],
            [
              'funny',
              'Move the bowl an inch.',
              "{S} gets up. {S} moves it back, and lies down again. You've been told."
            ]
          ]
        }
      ],
      bye: 'moved the bowl one last inch to the left, and got in the carrier',
      letter: "has moved the rug, the lamp and the cat's bed. We've got to say, the lounge looks bigger."
    },

    clumsy: {
      n: '{n} and the bucket',
      parts: [
        {
          wait: 2,
          prop: 'bucket',
          pose: 'side',
          ask: 'bucket',
          t: [
            '{n} falls over the bucket at ten past eight every morning.',
            "It's never twenty past. And the bucket's been in the same place for a year."
          ],
          a: [
            [
              'kind',
              'Move the bucket.',
              'You put it round the back of the hutch. {n} comes out, looks at where it used to be, and falls over that.'
            ],
            ['blunt', "Leave it. {S}'ll learn.", '{S} does learn. {S} learns to do it at five past.'],
            ['funny', 'Put some straw in it.', "It's a much softer landing. {S} goes back and does it again."]
          ]
        },
        {
          wait: 2,
          by: 'bucket',
          prop: ['', 'bucket', 'bucket2'],
          pose: 'flop',
          t: [
            [
              "{n}'s been falling over the place where the bucket isn't. That's three days running.",
              "You're thinking of putting it back, so that {s} can see what {s}'s doing."
            ],
            [
              "It's five to eight, and {n}'s already been over the bucket.",
              "{S}'s started getting it out of the way before breakfast."
            ],
            [
              "{n} went into the bucket head first this morning, and {s}'s stayed there. You can see two back feet.",
              "{S} doesn't want any help. It's very comfortable, by the look of it."
            ]
          ],
          a: [
            [
              'kind',
              'Check {p} feet, all four of them.',
              "They're fine. {S} gives you a look, as if it was you that did it."
            ],
            [
              'funny',
              'Put a flag up, so that {s} can see it.',
              '{S} can see it from the other side of the run now. {S} sets off a bit earlier.'
            ]
          ]
        },
        {
          wait: 2,
          prop: 'bucket',
          pose: 'stand',
          t: [
            "It's nine minutes past eight. The milkman's stopped to watch, and so has a man with a ladder.",
            "Nobody's saying anything. {n}'s looking at the bucket."
          ],
          a: [
            [
              'kind',
              'Hold your breath.',
              '{S} walks all the way round it, and everybody breathes out. {n} looks round to see what the noise was, and falls over the water bowl.'
            ],
            [
              'funny',
              'Get everybody to guess.',
              'The milkman had ten past, on the nose. He wins two biscuits, and a pint of his own milk.'
            ]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          prop: 'bucket',
          pose: 'happy',
          t: [
            '{n} went over the bucket this morning, right over the top, with room to spare.',
            'Then {s} turned round to have a proper look at it, as if the two of them had always got on.'
          ],
          a: [
            ['kind', 'Tell {h} it was beautiful.', '{S} walks off with {p} nose in the air, and into the fence.'],
            ['funny', 'Stand the bucket on a brick.', "{S} looks at the brick, and then at you. That's for next week."]
          ]
        }
      ],
      bye: 'jumped over the step on the way out, and only just missed the car',
      letter: "has fallen in the washing basket so often that we've stopped ironing."
    },

    chatty: {
      n: '{n} and the telephone',
      parts: [
        {
          wait: 2,
          pose: 'front',
          ask: 'goose',
          t: [
            "{n} honks when the phone rings. It's a good loud honk, and {s} keeps it up until you've answered.",
            "The woman on the other end wants to know if you've got a goose."
          ],
          a: [
            ['blunt', "Tell her it's a rabbit.", 'It goes quiet. "Is it all right?" she says.'],
            [
              'funny',
              "Tell her it's a goose.",
              '"Lovely," she says. "What\'s she called?" You look round the office. "Kettle," you say.'
            ],
            [
              'kind',
              'Hold the phone out, so they can talk.',
              '{n} honks, and the woman honks back. It goes on for a while. She never does say what she rang about.'
            ]
          ]
        },
        {
          wait: 2,
          by: 'goose',
          pose: 'happy',
          t: [
            [
              "She's rung back. She's been reading up on it, and she'd like you to know that rabbits hardly ever make a noise.",
              '{n} tells her what {s} thinks of that from the other side of the yard.'
            ],
            [
              "There's a bag of corn on the step this morning, with a label on it. FOR KETTLE.",
              "It's no good for rabbits, so the sparrows are having it. They've never had a week like it."
            ],
            [
              "It's the same woman on the phone. She doesn't want you. She's asked for {n}.",
              "You put the phone down on the windowsill. You've got things to do."
            ]
          ],
          a: [
            ['kind', "Tell {h} {s}'s got a fan.", 'A small honk, and a nudge on the boot. {S} takes it very well.'],
            ['funny', 'Get {h} to do the next call.', "It's a man about double glazing. He doesn't ring again."]
          ]
        },
        {
          wait: 2,
          pose: 'stand',
          t: [
            "{S}'s started on the van, the kettle, and the man who comes to read the meter.",
            "The man who reads the meter says that he's been called worse."
          ],
          a: [
            [
              'funny',
              'Honk back.',
              "You've got quite good at it. The man writes something down, and it isn't the meter."
            ],
            [
              'blunt',
              'Ask {h} to give it a rest.',
              "{S} stops. It's so quiet that you can hear the meter. You ask {h} if {s}'d mind starting again."
            ],
            [
              'kind',
              'Say good morning to {h}.',
              "That's all {s} wanted. {S}'d been saying it to everybody since seven."
            ]
          ]
        },
        {
          wait: 2,
          hearts: 2.8,
          pose: 'nap',
          t: [
            "The phone's rung three times this morning, and you've missed it three times. Nobody honked.",
            "{n}'s asleep in the sun, with nothing to say to anybody."
          ],
          a: [
            [
              'kind',
              "Let {h} sleep. They'll ring back.",
              'They do ring back. {S} opens one eye, gives it half a honk, and leaves the rest to you.'
            ],
            [
              'funny',
              'Honk for {h}.',
              "You do three. They're good ones. Somebody's opened the gate to ask if you've got a goose."
            ]
          ]
        }
      ],
      bye: 'honked all the way down the lane, and you could hear it from the gate',
      letter: "answers the door before we do. The window cleaner thinks we've got a goose."
    }
  };
})(globalThis.LD);
