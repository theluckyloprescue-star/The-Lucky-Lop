/* The last day of the story: who comes through the gate, and what they say. Change anything between the quote marks. A line that starts with 0 is the
   storyteller. Which ones you get depends on what you've done, and on what you said to each of them the first time you met. js/lastday.js picks, and
   lastday.js draws it */
(D => {
  D.LASTDAY = {
    gate: 'Then the gate goes.',
    first: "It's only us, love. I could hear your phone not ringing from my landing.",
    all: "They've all come, and they've all brought something to sit on.",
    /* what some of them have brought. Only whoever's there */
    seats: {
      keith: "Keith's on a bucket.",
      dave: "Dave's on one of his old hutches.",
      pemberton: "Mr Pemberton's brought a chair, and there's a cat on it that isn't his."
    },
    /* somebody who's worn out. {n} is who */
    asleep: "{n}'s fallen asleep sitting up. You'll be kinder with the rota next week.",
    /* people who've come because of something you did. paul: you were nice to the man with the cat carrier. manager: the pet shop's stopped selling rabbits.
       pair: you had Josie and Amir's wedding. hallam: she's never had to come and look round */
    guests: {
      paul: ["The man with the cat carrier's here, with his little girl. The carrier's got sandwiches in it."],
      manager: ["The man from the pet shop's come. He's put a sign in the window to say where he is."],
      pair: ["Josie and Amir have brought two chairs back. They've had them since the wedding."],
      hallam: [
        "Ms Hallam's at the gate, and she hasn't brought either of the folders.",
        ['hallam', "I told you that you'd never see me again. This doesn't count."]
      ]
    },
    /* Willie. bale: you went halves with him. chair: you didn't */
    willie: {
      bale: [
        "There's a hay bale coming up the path, and it's got Willie's boots on.",
        ['willie', "I've brought my OWN seat! I'm not stopping, mind. I've left the gnome in charge."]
      ],
      chair: ["There's one chair left over. You put it out for Willie, just in case.", 'It stays empty.']
    },

    /* what a few of them say. any: whatever you've said to them. The rest are for what you said in one scene, and which answer it was, counting from 0.
       If you asked them something and then answered, both count, and it's the first one in the list that they say. Mr Pemberton never shortens anything */
    say: {
      brenda: {
        any: ["Three days, I watched you off that landing. I'm ever so glad I put my shoes on."],
        'brenda.0': ["I've brought you a jar, look. This one's got biscuits in it."],
        'brenda.1': ["You told me I could've brought a chair, that first day. So I've brought six."],
        'brenda.2': [
          "You told me you could manage, that first day. I knew you could, love. I just didn't think you should have to."
        ]
      },
      keith: {
        any: ["I only came in for a look at your muck heap. I've still not finished."],
        'keith.0': ["'Take the lot,' you said to me. Nobody'd ever said that to me before. Not about anything."],
        'keith.1': ["You asked me what that muck was worth, and I said courgettes. It's the best deal I've ever done."],
        'keith.2': ["'It's only rabbit poo,' you said to me. I'm over it now. It took a while."]
      },
      maureen: {
        any: ["One bale, I was going to bring you. One! I've not had a Saturday to myself since, duck."],
        'maureen.0': ["You asked me if I was sure, that first bale. I've been sure every Saturday since, duck."],
        'maureen.1': [
          "You asked me where that hay came from. It came from him, duck, on the stool. He's known all along, and he never said a word."
        ],
        'maureen.2': [
          "'Is this a bribe?' you said. And I said if I wanted to bribe you, I'd have brought a pie.",
          [0, "She's brought a pie."]
        ]
      },
      pemberton: {
        any: ['I first came here to complain about the noise. I should like to withdraw the complaint.'],
        'pem2.0': [
          'You put a chair out for whoever looks after that cat. He has asked me to thank you. The cat, I mean.'
        ],
        'pem2.2': ['You asked me to keep that cat indoors. As you can see, nobody has told the cat.'],
        'pem1.0': [
          'You put mats down, so that I could sleep. I have slept very well. I find that I miss the thumping.'
        ],
        'pem1.1': [
          'You asked me whether I would like to meet whoever was thumping. I had been expecting somebody a great deal larger.'
        ]
      },
      dave: {
        any: ["Three metres by two. I've had it painted on the van, so nobody can say I never told them."],
        'dave2.2': [
          "Eleven hundred hutches, I told you. I've built twenty-six runs since then. So it's only a thousand and seventy-four to go."
        ],
        'dave2.0': ["You showed me round, and you never said a word about my hutches. I'd have said a lot of words."],
        'dave2.1': ["You asked me if I'd told my customers. I've told every one of them now. It took a lot of stamps."]
      },
      sam: {
        any: ["That was the worst phone call I've ever had to make. I'm glad it was you who picked it up."],
        'sam2.1': ["You asked me if I could lift a biscuit. I've been practising. I can do four."],
        'sam2.2': ['You told me how Bramble and Wilf got on, every bit of it. I still think about that on the bus.'],
        'sam2.0': ["It took me a whole minute to open that gate, the first time. I didn't even think about it today."]
      },
      farmer: {
        any: [[0, 'He looks at everybody, one at a time, and nods to each of them.'], 'Good.'],
        'farmer.1': ["It goes in at the front end, you said. I told the wife that. She's still telling people."],
        'farmer.2': ["That rabbit I had. Ran the farm. He'd have liked this. He'd have had you all working."]
      },
      vet: {
        any: ["Nobody's rung me either. I had my lunch sitting down, and I didn't know what to do with my other hand."],
        'known.1': ["You never told anybody about me and the cats' teeth. I've not forgotten that."]
      },
      femi: {
        any: [
          "I was up at five, same as always, and there was nothing to do. So I walked the dogs twice. They think it's Christmas."
        ],
        'femi.0': ["You said my name, that first morning, and you've said it every morning since. I always notice."],
        'femi.1': ["I've changed you in my phone again. You're not Rabbit Shed now. You're under F, for friends."],
        'femi.2': ["You still don't believe me about five o'clock, do you? One of these mornings, I'm going to knock."]
      },
      tess: {
        any: ["I only came to practise. I've looked in every ear in this yard now, and they're all lovely."],
        'tess.0': ["My bus wasn't till four, that first day. I've missed it every day since."],
        'tess.1': [
          "Four times out of five, I told you. It's five out of five now. I still say sorry, to be on the safe side."
        ],
        'tess.2': ["You asked me what your ears were like, the first day. They're still fine. I looked when I came in."]
      },
      ash: {
        any: ["I've done the rota for tomorrow. It just says 'sit down'. I've laminated it."],
        'ash.1': ["You told me straight that you couldn't afford me. It's still the best interview I've ever had."],
        'ash.2': [
          "There was a dog that went past the bank at ten, and it was the best bit of my day. I've got a better window now."
        ],
        'ash.0': ["I had my boots in my bag, the day I met you, in case I got to stay. They've lived here ever since."]
      }
    },

    quiet: "Then it goes quiet. Nobody's looking at the time. There's nothing to be late for.",
    /* the last word's Brenda's. list: if she's ever sat you down with a cup of tea, and a list of what was left to do */
    list: [
      "I've still got that list, you know. What's left to do.",
      [0, "She turns it over, in case there's something on the back."],
      "There's nothing on it, love."
    ],
    last: ["Well, that's that, then, love. I'll put the kettle on."]
  };
})(globalThis.LD);
