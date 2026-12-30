/* When somebody's poorly: the warnings, what Rebecca does about it, the payday loan, and Ms Hallam from the county.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital.
   {m} is their friend. {times} is how often you've been told, {long} is how long it's been, and {day} is a day of the week.
   Each list of warnings goes all the way round before any of it comes up again, so there are at least six of each.
   Ms Hallam and her scheme are made up */
(D => {
  D.PEOPLE.hallam = {
    n: 'Ms Hallam',
    me: {
      sex: 'f',
      skin: 'd',
      hair: 'grey',
      style: 'bun',
      glasses: 1,
      on: { top: 'wax:navy', legs: 'skirt:grey', feet: 'boots:black', head: '', neck: 'tie:red' }
    }
  };

  D.WARN = {
    /* the first: you can see it from the gate */
    first: [
      "{n} didn't come to the gate this morning. {S}'s usually there before the bucket is.",
      "{n}'s not {h}self this morning.",
      "You can see from the gate that {n} isn't right.",
      '{n} let you walk straight past. {S} never does that.',
      "Somebody's stopped at the wall to say that {n} looks poorly.",
      "{n} hasn't moved since you opened the gate.",
      "{n} looked up at the bucket, and then {s} didn't bother."
    ],
    /* the second: the morning after that */
    second: [
      "{n}'s no better today. {S} needs to see Rebecca.",
      "That's two mornings {n}'s been like this. Please ring Rebecca.",
      "{n}'s worse than {s} was yesterday. It's time to ring Rebecca.",
      "{n} won't get over this by {h}self. Ring Rebecca.",
      'Rebecca could have {n} feeling better by teatime. Please ring her.',
      '{n} sat at the back while everybody else had breakfast. {S} needs Rebecca.',
      "You were going to see how {n} was today. {S}'s worse. Ring Rebecca."
    ],
    /* the third. It stays up until you close it */
    third: [
      "{n}'s a lot worse, and this is an emergency. Ring Rebecca.",
      "{n} wouldn't get up this morning. {S} can't wait another day.",
      "{n}'s very poorly now. Ring Rebecca before you do anything else.",
      "{n} didn't lift {p} head when you came in. This is an emergency.",
      '{n} needed Rebecca two days ago. {S} needs her now.',
      'Leave the jobs. {n} has to see Rebecca today.'
    ],
    /* the same, at bedtime, for somebody who couldn't wait and has */
    bed: [
      "{n} can't be left till the morning. Ring Rebecca now.",
      "{n}'s got worse since you last looked. Rebecca's still got her phone on.",
      "It's dark out, and {n} still hasn't seen Rebecca. {S} can't wait until tomorrow.",
      "You're off to bed. {n} won't sleep tonight. Ring Rebecca.",
      "{n}'s had a whole day of this. Please ring Rebecca before you lock up.",
      "If {n} waits until morning, it'll be much harder to put right. Ring Rebecca."
    ],
    /* the last one. The clock stops, and you have to answer it. The first is the owner's own words */
    last: [
      '{n} is still suffering from {p} symptoms. You have ignored all signs of illness. You must act now or risk serious consequences.',
      "{n}'s been ill {long}, and you've been told {times}. Ring Rebecca today, or you could lose the rescue.",
      "This is the last time you'll be told. If {n} doesn't see Rebecca today, the rescue could be closed.",
      "{n} can't ask for help. You've been asked {times}. Ring Rebecca now, or somebody will come and look into it.",
      "You've been told about {n} {times}. If {s} hasn't seen Rebecca by tonight, the county's going to hear about it.",
      "{n}'s been ill {long}, and nobody's done anything about it. Ring Rebecca now, or this rescue could be shut.",
      "There's no more waiting and seeing. {n} sees Rebecca today, or you could lose all of them."
    ]
  };

  /* what each thing's called on the bill, the short name for it (as in "Clover's ears"), what Rebecca does about it (early, and when it's been left), and what you'd see when it's first obvious, a day later, and the day after */
  D.POORLY = {
    nails: {
      n: 'A torn claw',
      it: 'claw',
      did: ['trimmed and bandaged', 'trimmed and bandaged'],
      see: [
        "One of {p} claws has torn, and there's blood on the straw.",
        "The torn claw's swollen, and {s} won't put that foot down.",
        "{P} whole foot's swollen and hot."
      ]
    },
    mat: {
      n: 'A knot in the coat',
      it: 'coat',
      did: ['clipped out', 'clipped out, with cream for the sore skin'],
      see: [
        "The knot's pulling, and the skin's gone red underneath.",
        "It's sore right through. {S} flinches when {s} hops.",
        "The skin's broken under the knot, and it smells."
      ]
    },
    ears: {
      n: 'Ear mites',
      it: 'ears',
      did: ['drops', 'drops, and a proper clean'],
      see: [
        "{S} won't stop shaking {p} head.",
        "{P} ears are crusty all the way down, and {s}'s scratched one raw.",
        "Both {p} ears are bleeding, and {s} can't settle."
      ]
    },
    eye: {
      n: 'A weepy eye',
      it: 'eye',
      did: ['drops', 'flushed out, and drops'],
      see: [
        "One of {p} eyes is half shut, and it's running.",
        "{P} eye's stuck shut this morning.",
        "{P} eye's swollen, and {s} won't let anybody near that side."
      ]
    },
    bite: {
      n: 'A bite',
      it: 'bite',
      did: ['cleaned and stitched', 'opened up, cleaned and stitched'],
      see: [
        "There's a bite on {p} back, and the fur's wet all round it.",
        "There's a hard lump where the bite was, and it's hot.",
        "The bite's gone bad, and {s}'s shivering."
      ]
    },
    foot: {
      n: 'Sore feet',
      it: 'feet',
      did: ['dressings', 'dressings and antibiotics'],
      see: [
        "{S}'s limping. There's a bare patch on one heel.",
        "{P} heel's split, and it's bleeding.",
        "{S} won't stand up. Both heels have split."
      ]
    },
    chest: {
      n: 'A bad chest',
      it: 'chest',
      did: ['medicine', 'medicine, and a night on oxygen'],
      see: [
        "{S}'s breathing with {p} mouth open.",
        "{S}'s breathing with {p} mouth open, and it's fast.",
        'You can hear {h} breathing from the door.'
      ]
    },
    gut: {
      n: 'Stopped eating',
      it: 'tummy',
      did: ['fluids and pain relief', 'fluids, pain relief and two nights at the surgery'],
      see: [
        "{S}'s hunched up, and {s} hasn't touched {p} hay.",
        "{S} still hasn't eaten.",
        "{S} still hasn't eaten, and {p} tummy's gone hard."
      ]
    },
    drops: {
      n: 'Nothing in the tray',
      it: 'tummy',
      did: ['fluids and pain relief', 'fluids, pain relief and two nights at the surgery'],
      see: [
        "There's hardly anything in {p} litter tray.",
        "{P} tray's still empty.",
        "{P} tray's still empty, and {s}'s grinding {p} teeth."
      ]
    },
    flies: {
      n: 'Flies',
      it: 'flies',
      did: ['cleaned up and treated', 'cleaned up, treated and kept in'],
      see: [
        'There are fly eggs in the fur under {p} tail.',
        'There are more eggs than there were.',
        'Some of the eggs have hatched.'
      ]
    },
    teeth: {
      n: 'Bad teeth',
      it: 'teeth',
      did: ['dental work', 'an operation'],
      see: [
        '{S} picks up {p} hay, and then {s} puts it down again.',
        "{P} chin's wet, and {s}'s left everything but the soft bits.",
        "{S} can't eat at all now, and {s}'s getting thin."
      ]
    },
    tilt: {
      n: 'Head tilt',
      it: 'head tilt',
      did: ['tests, and medicine for E. cuniculi', 'tests, medicine for E. cuniculi, and three nights at the surgery'],
      see: [
        "{P} head's right over on one side, and {s} keeps falling over.",
        "{P} head's still right over on one side.",
        "{S} keeps rolling over, and {s} can't get back up."
      ]
    },
    hurt: {
      n: 'A bad cut',
      it: 'leg',
      did: ['stitched', 'cleaned and stitched'],
      see: [
        "There's a deep cut on {p} back leg.",
        "{P} leg's still bleeding.",
        "{P} leg's still bleeding, and it's hot."
      ]
    },
    thin: {
      it: 'weight',
      n: 'Much too thin',
      did: ['checked over, with a feeding plan', 'fed through a tube, with a feeding plan'],
      see: [
        'You can feel every one of {p} bones.',
        "{S}'s thinner than {s} was yesterday.",
        "{S}'s too weak to get to the bowl."
      ]
    }
  };
  D.POORLY.hocks = D.POORLY.foot;
  D.POORLY.coat = D.POORLY.mat;

  /* ---------- Rebecca ---------- */
  D.REBECCA = {
    /* you rang straight away */
    soon: [
      "You rang the same day, so it's only a little job. That's how I like them.",
      "This is about as easy as it gets for me. Another two days, and it wouldn't have been.",
      "I wish everybody rang when you do. I'd get home for my tea.",
      "You've caught it early. {n}'s barely had time to feel sorry for {h}self."
    ],
    /* a day late */
    late: [
      "It's a bit further on than I'd like, but we'll sort it.",
      '{n} could have done with this yesterday. Never mind. {S} is here now.',
      "I'd sooner you rang about nothing than waited, you know. I don't mind being rung about nothing."
    ],
    /* two days late, or left all day when it couldn't wait */
    worse: [
      "I wish you'd rung me before this. So does {n}.",
      "This was a small job when it started. It isn't one any more.",
      "{n}'s been hurting for longer than {s} needed to. Ring me sooner next time, please. Any hour."
    ],
    /* after the final warning */
    last: [
      [
        "I'm going to say this once, and then we'll get on. {n}'s been in pain, and you knew.",
        "I'll get {h} through it. But next time, you ring me the same day. I don't care what else you've got on."
      ],
      [
        "I'm not going to shout at you. {n}'s had enough of a time without that.",
        "Rabbits don't make a fuss when they hurt. You have to do it for them. That's the whole job."
      ],
      [
        "{S}'ll pull through. {S} very nearly didn't.",
        "If you weren't sure, you could have rung me. If you were just hoping it'd go away, it never does."
      ]
    ],
    /* on the phone. {cost} is what it comes to */
    phone: [
      "Bring {h} round now. It'll be {cost}, all in.",
      "I've got a gap. Pop {h} in the carrier and come over. That's {cost}.",
      "Right, I'll put the kettle off. Bring {h} in. It'll come to {cost}."
    ],
    /* the same, when there isn't enough to pay for it */
    short: [
      "It's {cost}, and I can't do it for less. Come back when you've got it, and please don't be long.",
      "I need {cost} on the day. I'm sorry. Get it together as quick as you can, and ring me that minute."
    ],
    /* more than one thing to see to. {it} is what matters most: "Clover's ears", say */
    two: [
      "There's more than one thing here. I'd do {it} first.",
      "It isn't only the one thing. If you're asking me, I'd start with {it}.",
      "That's a bit of a list. We can't leave {it}, but the rest can wait a day or two if it has to."
    ],
    /* {n} is staying with her */
    stay: [
      "{S}'s stopping here with me until {day}. Go home. I'll ring you if anything changes.",
      "I want {h} where I can see {h}, so {s}'s staying till {day}. I'll save {h} the good hay.",
      "You can't have {h} back until {day}. I'll be in and out all night anyway."
    ],
    /* {n} and {m} are both staying */
    stay2: [
      "They're both stopping here until {day}. {m}'s fine, but {n}'ll get better quicker with company.",
      "I'm keeping {n} until {day}, and {m} can stay with {h}. I'm not splitting them up as well."
    ]
  };
  /* one of a pair has the tilt */
  D.TILTFRIEND =
    "{m} can stay in with {h}, and {m} doesn't need the medicine. Having somebody there's half the battle.";

  /* what somebody writes about you on Thump, the day it turns into an emergency. The number is who, out of D.USERS */
  D.SEENIT = [
    "Went past The Lucky Lop this morning. One of the rabbits is really poorly, and nobody's doing anything.",
    "I asked at the rescue about the one who isn't well. I got told it was being looked at. It's been days.",
    "I like this place. I really do. But {n}'s ill, and anybody can see it from the gate.",
    'My daughter asked me why {n} was lying down. What am I meant to tell her?',
    "Lovely cake. Then we saw {n}, and we didn't finish it. Why hasn't that rabbit seen a vet?",
    "I've given them money every month since they opened. I'd like to know why {n}'s still ill."
  ];

  /* ---------- Ms Hallam ----------
     She calls in to say hello in the second week. After that you only see her if somebody's been left */
  D.BEATS.splice(D.BEATS.findIndex(b => b.id === 'celeb') + 1, 0, {
    id: 'hallam',
    from: 9,
    need: ['brenda'],
    who: 'hallam',
    title: 'Somebody with a folder',
    why: "She's from the county, and she's read your sign twice",
    say: [
      [0, 'Somebody reads your sign from top to bottom. Then she goes round and reads the back.'],
      "Good morning. I'm Ms Hallam. I run the county's rescue scheme, and you're on my list.",
      "This isn't an inspection. If it were, I'd have brought the other folder.",
      "I like to meet people before anything's gone wrong. It's a much shorter conversation."
    ],
    opts: [
      {
        ask: 1,
        tone: 'nosy',
        you: 'What happens if something does go wrong?',
        them: [
          "If one of them's ill, you ring your vet. Do that, and you'll never see me again.",
          "If one of them's ill and you don't, I come back. And then I look in every pen."
        ]
      },
      {
        tone: 'kind',
        you: 'Would you like to see round?',
        them: [
          'I already have. I came in past the runs.',
          [0, 'She writes one word down, and you think it\'s "clean", but it might be "clear".']
        ],
        fx: { trust: 0.04 }
      },
      {
        tone: 'funny',
        you: "What's in the other folder?",
        them: [
          "Nothing, as far as you're concerned. I'd like to keep it that way.",
          [0, "She doesn't smile. She does pat the nearest rabbit twice, as if she's stamping a form."]
        ]
      },
      {
        tone: 'blunt',
        you: 'Is this going to cost me anything?',
        them: ['Not if you ring your vet when you should.', "She's very good, your vet. I asked her about you."]
      }
    ],
    end: "Ms Hallam leaves you her card. It's got her name on it, and nothing else at all."
  });
  D.HALLAM = {
    letter: [
      "I've been told about a rabbit of yours who's been ill for days and hasn't seen a vet.",
      "I'll be with you on {day}."
    ],
    /* the start's the same every time */
    looks: [
      [0, 'Ms Hallam looks in every pen. She writes something down at each one, and she leaves {n} until last.'],
      [0, 'She kneels down, and she stays there for a while.']
    ],
    /* somebody rang Rebecca in time */
    ok: [
      [0, "She goes round every single one of them, and she doesn't hurry. Her pen's the only thing you can hear."],
      "I've spoken to Rebecca. She's told me what she's done, and when you rang her.",
      "I'm not closing you today. This is a written warning, and there's only one of those.",
      "I'll be back on {day} to look round again. I'd like that to be a very boring visit.",
      [0, "It's two sentences long. You read it four times."]
    ],
    /* the second visit */
    fine: [
      [
        0,
        "It takes Ms Hallam nearly an hour to get round everybody, and there's one word on the page at the end of it."
      ],
      "I can't find anything wrong. I did look.",
      "That's the best thing I ever get to say to anybody. I'll put the folder away.",
      [0, 'She pats somebody on her way out. Twice, like a stamp.']
    ],
    again: [[0, 'Ms Hallam comes back, as she said she would. She goes straight to {n}.']],
    /* nobody did */
    shut: [
      'How long has {s} been like this?',
      [0, 'You tell her.'],
      'Thank you for telling me the truth.',
      [0, "She doesn't raise her voice. She picks {n} up, wraps {h} in her own coat, and carries {h} out to Rebecca."],
      [0, 'Then she comes back in for the keys.']
    ],
    /* in Gentle */
    takes: [
      'How long has {s} been like this?',
      [0, 'You tell her.'],
      'Thank you for telling me the truth.',
      "I'm taking {n} with me. {S}'ll see Rebecca this afternoon, and then I'll find {h} somewhere else to live. {S} won't be coming back here.",
      "You can carry on looking after the others. When one of them's ill, you ring your vet the same day.",
      [0, 'She takes off her own coat, picks {n} up in it, and carries {h} out to the car.']
    ],
    takes2: "{m}'s coming too. I'm not splitting them up."
  };
  /* one of these comes up afterwards. They're true, and they're about real rabbits. Where each one came from is in docs/research/phase-3.md */
  D.TRUE = [
    "Half of the pet rabbits in the UK live without the company they need. That's about 400,000 of them.",
    "About 180,000 pet rabbits in the UK don't have good enough housing.",
    "About one rabbit owner in five says theirs isn't registered with a vet.",
    'Up to 100,000 rabbits end up in rescue centres in the UK every year.',
    'In just one year, people made 84,948 reports of neglected animals to one UK charity.'
  ];
})(globalThis.LD);
