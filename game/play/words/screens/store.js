/* Adverts, and paying once to have none. Never say, near an advert, that adverts raise money for the rescue. Google does not allow it.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).store = {
  noReasonGiven: 'no reason given',
  itNeverAnswered: 'nothing at all. It never answered',
  googlePlayIsStill: "Google Play is still checking the payment. The adverts stop when it's done.",
  googlePlayCouldNot: "Google Play couldn't finish that. Try again in a minute.",
  itDidNotOpen: "It didn't open in time.",
  testLookInSettings: t => `Test: ${t}. Look in Settings, Advert test.`,
  theAdvertDidNot: "the advert didn't open",
  noAdvertWasReady: 'no advert was ready',
  playWithoutAdverts: 'Play without adverts',
  thereAreNoAdverts: 'There are no adverts in your game now. Thank you.',
  onePaymentAndNo: 'One payment, and no more adverts. Nothing else in the game changes.',
  youPayOnceThrough: "You pay once, through Google Play. It's a purchase, not a donation.",
  thisIsTheTest:
    "This is the test app, so there's nothing to buy yet. The £3.99 button appears once the game is on Google Play.",
  googlePlayIsNot: "Google Play isn't answering. You need the internet for this.",
  whereTheMoneyGoes: 'Where the money goes',
  theLuckyLopIs:
    "The Lucky Lop is a real rabbit rescue in Sheffield. What you pay here, after Google's share, goes to the rescue. It helps with vet bills, food, bedding and housing for the rabbits.",
  iHaveAlreadyPaid: "I've already paid",
  notNow: 'Not now',
  noAdverts: 'No adverts',
  googlePlayCannotFind: "Google Play can't find it on this account.",
  googlePlayIsNotAnswering: "Google Play isn't answering. Try again later.",
  thatPageIsNot: "That page isn't answering. Try again later.",
  advertTest: 'Advert test',
  googleSaidEsc: esc => `Google said: ${esc}`,
  googlesAdvertServiceHas: "Google's advert service has started",
  startingGooglesAdvertService: "Starting Google's advert service...",
  googlesAdvertServiceHasNot: "Google's advert service hasn't started",
  aPracticeAdvertIs: 'A practice advert is ready',
  fetchingAPracticeAdvert: 'Fetching a practice advert...',
  noPracticeAdvertYet: 'No practice advert yet',
  theLastOneDid: "The last one didn't open",
  theseAreGooglesPractice:
    "These are Google's practice adverts, so they earn nothing. In this test app one comes at the end of every day.",
  inTheRealOne:
    'In the real one: none in the first week, none on a sad night, and never two within a quarter of an hour.',
  showOneNow: 'Show one now',
  tryAgain: 'Try again'
};
