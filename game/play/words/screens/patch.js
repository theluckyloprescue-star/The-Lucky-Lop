/* The vegetable patch.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).patch = {
  cantRunTo: "You can't run to that today",
  seeds: 'Seeds',
  yourOwnCarrots: 'your own carrots',
  somebodysWatered: "Somebody's been round your patch with a can. There's a flat cap print in the mud.",
  todo: { dig: 'Dig the patch', sow: 'Sow something', water: 'Water the patch' },
  pickThe: the => `Pick ${the}`,
  willBeReady: the => `${the[0].toUpperCase() + the.slice(1)} are ready`,

  /* in the yard */
  nights: ['', 'One night to go', 'Two nights to go', 'Three nights to go'],

  /* digging it over */
  markedOut: "Keith's marked it out. Tap the grass, and in goes the spade.",
  halfway: "That's half of it. It comes up like cake.",
  theRake: 'Now the rake, and nobody treads on it.',
  aWorm: "A worm. That's a good sign, that is. You tuck him back in.",
  threeRows: "Three rows, and two of them are straight. That's a vegetable patch.",
  notNow: 'Not now',

  /* which packet */
  whatsGoingIn: "What's going in?",
  youllGet: "You'll get",
  inTheTin: 'One in the tin',
  aPacket: money => `${money} a packet`,
  sowThem: 'Sow them',

  /* sowing, and watering */
  alongTheRow: 'Tap a row, or run your finger along it.',
  nowADrink: 'Now give them all a drink.',
  itsRaining: "It's raining, so that's the watering done for you.",
  theyreIn: "That's them in. Water them every day, and they'll be ready in three nights.",
  thatllDo: "That'll do",

  /* having a look at how they're getting on */
  nothingYet: "Nothing's come up yet. It's only soil. You've had a good look at it, though.",
  aDrink: 'They could do with a drink.',
  waterThem: 'Water them',
  frosty: "There's a frost, so they'll wait a night. They won't mind.",

  /* picking */
  theyreReady: "They're ready. Tap them, or run your finger along.",
  pickTheLot: 'Pick the lot',
  areIn: the => `${the[0].toUpperCase() + the.slice(1)} are in`,
  inTheShed: n => `${n} more rabbit dinners in the shed`,
  cakes: n => (n > 1 ? `Carrots for ${n} cakes` : 'Carrots for a cake'),
  noMoreCakes: "You've got all the carrots you can bake with, so Brenda's had these.",
  bags: n => `${n} bags of greens for the stall`,
  pots: n => `${n} pots of herbs for the stall`,
  boxIsFull: "The stall box is full, so the rest's gone over the wall to Brenda.",
  shedIsFull: "The shed's nearly full, so some of it's gone over the wall to Brenda.",
  sowMore: 'Sow something else'
};
