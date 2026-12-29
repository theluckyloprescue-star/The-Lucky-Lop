/* Somebody new: the quarantine pen, your notebook and Rebecca's first look.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there.
   {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his */
(globalThis.WORDS = globalThis.WORDS || {}).newcomers = {
  /* why nobody new can come yet */
  keptForSomebody: "Somebody's on their way already",
  stillInQuarantine: "{n} is in quarantine till the vet's seen {h}",
  stillInQuarantine2: who => `${who} are in quarantine till the vet's seen them`,
  livesInQuarantine: '{n} lives in the quarantine pen. Move {h} out first',
  livesInQuarantine2: who => `${who} live in the quarantine pen. Move them out first`,
  /* and why somebody can't do something yet */
  lettingHerSettle: 'Let {h} settle in today',
  beenSeen: "The vet's seen them",
  notSeenYet: "The vet hasn't seen {h} yet",
  notSeenYet2: "The vet hasn't seen them yet",
  keptForNewcomers: 'Only for somebody new',
  before1430: 'Any day, before 14:30',
  /* what people heard, when they thought more or less of you */
  gotThereInTime: ' got there in time',
  stillHasntBeenSeen: " still hasn't been to the vet's",
  wentBackToTheir: 'Somebody got their rabbit back',
  /* the list of things to do */
  vetBy: (who, day) => `Take ${who} to the vet by ${day}`,
  shouldHaveBeen: who => `${who} should've been to the vet's by now`,
  somethingsWrongWith: "Something's wrong with {n}",
  moveOutOfQuarantine: who => `Move ${who} out of the quarantine pen`,
  /* tomorrow's list, in the evening */
  theVetNeedsToSee: who => `The vet needs to see ${who}`,
  stillHaveNotBeen: (who, two) => `${who} still ${two ? "haven't" : "hasn't"} been to the vet's`,
  /* in the morning */
  sheCameOutAt: c =>
    `Nobody rang about {n}, so the vet came out in the middle of the night. £${c}. {S}'ll be all right.`,
  wroteSomethingAbout: (who, n) => `${who} wrote something about ${n} in your notebook`,

  /* ---- the carrier ---- */
  somebodyNew: 'Somebody new',
  openTheDoor: 'Open the door',
  theyCameTogether: 'They came together',
  staysApart: day => `{S}'s got a pen to {h}self till the vet's seen {h}. That's any day up to ${day}.`,
  theyStayApart: day => `They've got a pen to themselves till the vet's seen them. That's any day up to ${day}.`,
  welcomeName: who => `Welcome, ${who}`,
  illWriteThatDown: "I'll write that down",
  itGoesInYour: 'It goes in your notebook, for the vet',

  /* ---- kneeling by the pen, and the notebook ---- */
  watchHer: 'Watch {h}',
  watchThem: 'Watch them',
  watchName: 'Watch {n}',
  fiveMinutes: '5 minutes',
  writeItDown: 'Write it down',
  whatWasThat: 'What was that?',
  spendTime: 'Spend time',
  halfAnHour: '30 minutes',
  halfAnHourAgain: '30 minutes, again today',
  andThen: 'And then?',
  thatsHalfAnHour: "That's half an hour",
  getUp: 'Get up',
  yourNotebook: 'Your notebook',
  today: 'Today',
  nothingYet:
    "There's nothing in it yet. Watch from the pen, and write down what {s} does. You don't have to know what it means.",
  nothingYet2:
    "There's nothing in it yet. Watch from the pen, and write down what they do. You don't have to know what it means.",
  theVetWillRead: 'The vet can see {h} any day, before 14:30.',
  theVetWillRead2: 'The vet can see them any day, before 14:30.',
  theVetTomorrow: 'Let {h} settle in today. The vet can see {h} from tomorrow.',
  theVetTomorrow2: 'Let them settle in today. The vet can see them from tomorrow.',
  vetByDay: day => `Vet by ${day}`,
  vetToday: 'Vet today',
  vetNow: "Should've been to the vet's",
  whatYouWrote: 'From your notebook:',

  /* ---- clean hands ---- */
  washYourHands: 'Wash your hands',
  scrubScrub: 'scrub scrub',

  /* ---- the ones who can't wait ---- */
  thisCantWait: "This can't wait",
  cantWaitTill: "It can't wait till tomorrow, or till after the hay. Everything else stops while you go.",
  ringTheVet: 'Ring the vet',
  notYet: 'Not yet',
  onThePhone: 'on the phone',

  /* ---- Rebecca's first look ---- */
  toTheVets: "To the vet's",
  aFirstLook: 'A first look',
  about: 'up to ',
  sheReadsYourNotes: 'The vet will read your notes, have a good look at {h}, and tell you what she finds.',
  sheReadsYourNotes2: 'The vet will read your notes, have a good look at them both, and tell you what she finds.',
  nothingWritten: "Your notebook's empty. She won't mind.",
  upTo: c => `It could be up to ${c}, with jabs and neutering. You decide when you're there.`,
  backAtAbout: (t, who) =>
    who ? `${who}'s driving, so you can stay here. They'll be back at about ${t}.` : `You'll be back at about ${t}.`,
  ringMeIf: "And if you're ever worried, ring me. I'd much rather be rung.",
  whatTheVetFound: 'What the vet found',
  youNoticed: 'you noticed',
  nothingWrong: "There's nothing to put right.",
  aGoodLook: 'A good look, nose to tail',
  neutering: 'Neutering',
  altogether: 'Altogether',
  halfPrice: 'Half price, the first time',
  seenByTheVet: 'Seen by the vet',
  stillTheRightName: 'Is it still the right name?',
  familyComing: day => `{P} family are coming for {h} on ${day}.`,
  allRight: 'All right',
  whereWillSheLive: "Where's {n} going to live?",
  whereWillTheyLive: 'Where are they going to live?',
  stayPut: 'Leave {h} where {s} is',
  stayPut2: 'Leave them where they are',
  nobodyNewThen: "Nobody new can come while {s}'s in there",
  nobodyNewThen2: "Nobody new can come while they're in there",

  /* ---- the rabbit phrasebook ---- */
  wordsFound: (n, all) => `${n} of ${all} in your phrasebook`,
  firstWord: "That's the first one in your phrasebook. It's in the handbook, under Rabbits.",
  inYourPhrasebook: word => `New in your phrasebook: ${word.toLowerCase()}`,
  allOfThem: "That's all of them. You speak rabbit.",
  showedYou: who => `${who} showed you this one`,
  nowIKnow: 'Now I know'
};
