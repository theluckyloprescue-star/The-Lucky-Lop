/* The rescue closes, and Ms Hallam comes to do it. She's never raised her voice before, so she does it here and nowhere else in the game.
   Change anything between the quote marks. {n} is the rabbit who's ill, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his.
   {long} is how long, like "seven days", and {Long} the same with a capital. {times} is how often you were told. {owe} is what you owe, and {cash} what's in the bank.
   Everything she says has to be true of the rescue she's standing in. A line with a name in front of it, like told: or rich:, is only said when it is.
   you: what you can say. them: what she says back.
   There's nothing here about Ivy. She's taken last, and nobody says a word */
(D => {
  const sorry = { you: "I'm sorry.", them: ["I'm not the one you should be saying it to."] },
    quiet = { you: 'Say nothing', them: ["No. I didn't think so."] };
  D.CLOSED = {
    /* somebody was ill, and nobody rang the vet */
    ill: [
      {
        say: ['How long has {s} been like this?'],
        ask: [
          {
            you: '{Long}.',
            them: ["{Long}! So you counted them. You stood here every morning and you counted, and you didn't ring!"]
          },
          { you: 'I was going to ring.', them: ["When? It's been {long}! When were you going to ring?"] },
          { you: "I don't know.", them: ["You don't know! It's been {long}! It's in your own notes!"] }
        ]
      },
      {
        say: [
          { letter: 'You were told {times}. Then I wrote to you, and I told you what day I was coming!' },
          { again: "I gave you a written warning. I told you there's only one of those!" },
          "{S} couldn't ring Rebecca. {S} couldn't tell anybody. All {s} could do was sit at the back of that pen and wait for you.",
          "And you saw! That's what I can't get past. You saw, and you went and did something else!"
        ],
        ask: [
          sorry,
          {
            you: "I couldn't pay for it.",
            them: [
              { rich: "You've got {cash} in the bank! I've read your book!" },
              { poor: "Then you ask somebody for help! You don't shut the gate and hope {s} gets better by {h}self!" }
            ]
          },
          quiet
        ]
      }
    ],
    /* you owed too much, for too long */
    money: [
      {
        say: [
          "I've read your book. You owe {owe}, and you've owed it for {long}.",
          'What were they going to eat next week?'
        ],
        ask: [
          { you: "I'd have found the money.", them: ["Where? You've had {long} to find it!"] },
          { you: 'It was going to pick up.', them: ["And if it didn't? What were they going to do then?"] },
          { you: "I don't know.", them: ['No. And nor do they!'] }
        ]
      },
      {
        say: [
          'You wrote it down every single night. What came in, and what went out. You watched it happen!',
          "If one of them had been ill this morning, you couldn't have paid for it. Not one visit!",
          "That isn't bad luck. Keeping them fed is the job. It's the whole job!"
        ],
        ask: [
          sorry,
          {
            you: 'I did everything I could.',
            them: ['You did everything except stop! You kept on going, and you took them with you!']
          },
          quiet
        ]
      }
    ],
    /* nobody trusts you with a rabbit any more */
    trust: [
      {
        say: ['Do you know how many people have rung me about this place?'],
        ask: [
          { you: 'No.', them: ['Nor do I. I stopped counting!'] },
          { you: 'A few, I suppose.', them: ["A few! I can't put my phone down!"] },
          { you: 'People like to complain.', them: ["They weren't complaining. They were worried about your rabbits!"] }
        ]
      },
      {
        say: [
          { missed: 'They rang you for help, and nobody picked up the phone.' },
          'They stood at that gate and handed over somebody they loved, and they believed every word you said!',
          'Nobody round here would leave a rabbit with you now. Not one person! So why should I?'
        ],
        ask: [
          sorry,
          { you: 'I can win them back.', them: ['You had a week to win them back! You had a letter telling you so!'] },
          quiet
        ]
      }
    ],
    /* they weren't looked after */
    rabbits: [
      {
        say: [
          "Look at them. No, don't look at me. Look at them!",
          'When did you last do that? When did you last really look?'
        ],
        ask: [
          { you: 'Yesterday.', them: ["Then you saw what I've just seen! You saw it, and you went to bed!"] },
          {
            you: "I've been busy.",
            them: ['Busy with what? What was there to do here that mattered more than they do?']
          },
          { you: "I don't know.", them: ["You don't know! They're the only reason this place is here!"] }
        ]
      },
      {
        say: [
          "They can't fetch their own hay. They can't fill their own water. They can't open that gate and go and find somebody better!",
          "You're all they've got. And you didn't come!"
        ],
        ask: [
          sorry,
          {
            you: 'I was doing my best.',
            them: ["Then your best wasn't enough, and they're the ones who've paid for it!"]
          },
          quiet
        ]
      }
    ],
    /* and then it's the same for everybody */
    shut: {
      say: ["I'm closing this rescue.", 'Not next week. Now!'],
      ask: [
        { you: 'All of them?', them: ['Every one.'] },
        { you: "You can't do that.", them: ["I can. I should've done it a week ago!"] },
        {
          you: 'Please. One more chance.',
          them: [
            { ill: 'Every single morning {s} was ill was another chance!' },
            { told: 'You had a letter. That was your chance!' }
          ]
        }
      ]
    },
    /* she's stopped shouting, and that's worse */
    bye: ["If there's anybody you want to say goodbye to, do it now."],
    keys: [
      'Keys.',
      "I remember the name of every rabbit I've ever had to do this for.",
      "I'd like you to remember theirs."
    ],
    /* in Gentle she could, and she doesn't */
    spared: [
      "I could close you for this. I've got the form with me, and it's got your name on it.",
      "I'm not going to. But I'm not leaving {h} here either."
    ],
    byes: ['If you want to say goodbye, do it now.'],
    after: [
      "The next time one of them's ill, you ring Rebecca the same day. The same day!",
      "I don't want to have to come back here."
    ]
  };
})(globalThis.LD);
