/* Your level: the buttons and small messages. The skills, what everybody says and the rosettes are in words/level.js.
   Change anything between the quote marks */
(globalThis.WORDS = globalThis.WORDS || {}).level = {
  level: n => `Level ${n}`,
  yourLevel: 'Your level',
  /* bedtime */
  gotHere: "What's got you here",
  readyTomorrow: 'Ready in the morning',
  nothingNew: "There's nothing new to build this time. It's a very good rosette, though.",
  sleepOnIt: 'Sleep on it',
  /* an old rescue, the first time */
  firstTime: "You've been doing this a while",
  firstSay: n =>
    `Nobody's been counting, so somebody's gone back and done it. Everything you've done so far comes to level ${n}.`,
  firstKeep: "Anything you could build yesterday, you still can. You'll only hear about your level at bedtime.",
  firstPicks: n =>
    n === 1
      ? "And there's a skill for you to pick."
      : `And there are ${['', '', 'two', 'three', 'four'][n]} skills for you to pick, one at a time.`,
  letsSee: "Let's see",
  /* picking a skill */
  pickOne: 'What are you good at?',
  pickSay: "Pick one. You can't have the other two, and you can't change your mind.",
  thatsMe: "That's me",
  /* the page in the office */
  skills: "What you're good at",
  nextSkill: n => `You pick your next one at level ${n}.`,
  firstSkill: n => `You pick your first one at level ${n}.`,
  pickTonight: n =>
    n > 1 ? `There are ${['', '', 'two', 'three', 'four'][n]} to pick at bedtime.` : "There's one to pick at bedtime.",
  noMoreSkills: "That's all four, and they're yours for good.",
  notChosen: 'Pick it at bedtime',
  opened: 'What it opened',
  opens: 'What it opens',
  gotOn: d => `You got there on ${d}.`,
  gotBefore: 'You were past this one before anybody counted.',
  startHere: 'Everybody starts here.',
  notYet: "You're not there yet.",
  aSkill: 'A skill, and you pick which',
  onlyRosette: "There's nothing to build with this one. It's a very good rosette, though.",
  oneOf: 'You pick one of these',
  twoRuns: 'Two more secure runs',
  atTheBandstand: 'At the bandstand',
  inWardrobe: "It's in your wardrobe",
  forWardrobe: 'For your wardrobe',
  trophies: 'Trophies',
  /* one more thing to say */
  oneMore: 'Good company',
  seeYou: "I'll let you get on.",
  /* clothes you've earned */
  earned: "Nobody can buy one of these. You've earned it.",
  earnedOn: day => `You earned it, ${day}`,
  almost: 'Any night now.',
  /* the skills, where you'd notice them */
  yourEyes: n => `You're not happy about ${n}`,
  yourEyesMore: n => `You're not happy about ${n}. Nobody else would've spotted it yet. Have a look.`,
  bargain: "This week's bargain, a quarter off",
  bargainHalf: "This week's bargain, half price",
  halfPrice: (n, many) => `${n} ${many ? 'are' : 'is'} half price this week`,
  offPrice: n => `${n}: a quarter off this week`,
  untilSunday: 'Between now and Sunday night',
  onWednesday: "You'll know what the week's going to cost on Wednesday.",
  nothingToPay: "There's nothing to pay for. Check again tomorrow.",
  leaves: p => `That leaves you ${p}`,
  short: p => `You're ${p} short`,
  food: 'Food and bedding, before it runs out',
  vet: 'The vet, if you go today',
  sentBy: f => `${f} sent them.`,
  goodFeeling: "You've got a good feeling about these two.",
  notSure: 'You think these two might take some work.',
  badFeeling: "You wouldn't bet on these two."
};
