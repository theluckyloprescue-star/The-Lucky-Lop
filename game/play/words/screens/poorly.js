/* When somebody's poorly: the warnings, the trip to Rebecca, the payday loan, Ms Hallam and the page if the rescue closes. What people say is in words/poorly.js.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there.
   {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his */
(globalThis.WORDS = globalThis.WORDS || {}).poorly = {
  /* what the money went on, and why people think what they do */
  theGroomer: 'Groomer',
  borrowedTime: 'Borrowed Time',
  neededTheVet: ' needed the vet, and nobody rang',
  stillNeedsTheVet: ' still needs the vet',
  msHallamsHappy: "Ms Hallam's happy",
  msHallamTook: n => `Ms Hallam took ${n} away`,
  /* tomorrow, and the list of jobs */
  msHallamsComing: "Ms Hallam's coming",
  atEleven: "About eleven o'clock",
  wantsItBack: a => `Borrowed Time wants £${a} back`,
  wantsItBy: (a, d) => `Borrowed Time wants £${a} by ${d}`,
  needsRebecca: '{n} needs Rebecca',
  ringAbout: n => `Ring Rebecca about ${n}`,
  stillAtTheVets: "Still at the vet's",
  keptFor: n => `${n}'s coming back to this one`,

  /* the warnings */
  which: ['', 'First warning', 'Second warning', 'Third warning', 'Final warning'],
  bedtime: 'Before you go to bed',
  ringRebecca: 'Ring Rebecca',
  ringRebeccaNow: 'Ring Rebecca now',
  later: 'Later',
  notYet: 'Not yet',
  notNow: 'Not now',
  times: ['', 'once', 'twice', 'three times', 'four times'],
  sinceYesterday: 'since yesterday',
  forDays: n => `for ${n} days`,

  /* the price, before anybody goes anywhere */
  onThePhone: 'On the phone',
  atTheGroomers: "At the groomer's",
  theyCanFitIn: 'They can fit {h} in now.',
  urgent: 'Do this first',
  altogether: 'Altogether',
  /* she does it for anybody who's only just started. It gets less as time goes on */
  knockedOff: c => `She's knocked ${c} off, for now.`,
  youHave: a => `You've got ${a}.`,
  allOfIt: 'All of it',
  only: it => `Only ${it}`,
  goNow: 'Go now',
  borrow: 'Borrow some money',
  comeBack: "You haven't got enough. Come back when you have.",
  nightsAway: (n, d) => `${n} at the surgery. Home on ${d}.`,
  aNight: 'A night',
  nights: n => `${n} nights`,

  /* back again, and what's been done */
  whatSheDid: 'What Rebecca did',
  whatTheyDid: 'What the groomer did',
  stillToDo: 'Still to do',
  homeOn: (who, d, two) => `${who} ${two ? 'are' : 'is'} staying at the surgery. Home on ${d}.`,
  jobADay: 'Medicine every day now. Look for "Daily care" on the round.',
  cleanPen: "Give {p} pen a proper clean today. It's in {p} wee.",
  lookAtStitches: 'Look at the stitches every morning and evening.',
  allDone: 'All right',
  seenTo: who => `${who}: seen to, and home again.`,
  theyAreHome: (who, two) => `${who} ${two ? 'are' : 'is'} home from the vet's`,

  /* the loan */
  loanMotto: 'Cash by lunchtime. Think about it later.',
  borrowN: a => `Borrow ${a}`,
  payBackN: a => `Pay back ${a}`,
  youOwe: 'You owe',
  byDay: (d, n) => `by ${d}, in ${n === 1 ? '1 day' : n + ' days'}`,
  byToday: 'today',
  payItBack: 'Pay it back',
  smallPrint: 'The small print',
  smallPrintSays:
    "They take it all back in one go, two weeks from the day you borrow it. If you haven't got it, they add a fifth and ask again a week later. In the end they take it anyway.",
  addsUp: "It goes on top of what you already owe, and it's all due two weeks from today.",
  sureTitle: a => `Borrow ${a}?`,
  sure: (a, back) => `You get ${a} now. You pay back ${back}, two weeks from today.`,
  yesBorrow: 'Borrow it',
  noBorrow: 'No, thanks',
  itsIn: a => `${a} is in the bank`,
  squared: "You're all square",
  noMoreThan: a => `They stop at £${a}`,
  onlyForEmergencies: 'Only for emergencies',
  paidBack: a => `Borrowed Time has taken its £${a}. You're all square.`,
  nowTheyWant: (a, d) => `You couldn't pay Borrowed Time. Now it's £${a}, by ${d}.`,
  tookItAnyway: a => `Borrowed Time took £${a}, whether you had it or not.`,

  /* Ms Hallam */
  aLetter: 'A letter from the county',
  from: "Ms Hallam, County Rescue Scheme",
  ringBefore: 'You can keep the rescue if Rebecca sees {h} before then.',
  putItDown: 'Put it down',
  scheme: 'County Rescue Scheme',
  sheIsHere: "Ms Hallam's at the gate",

  /* the end of it */
  hasClosed: 'The rescue has closed',
  wasIll: (n, long, told, s) => `${n} was ill ${long}. You were told ${told}, and ${s} never saw a vet.`,
  allHomes: /* waits */ 'Ms Hallam has found somewhere for everybody else, Ivy included.' /* until then: 'Ms Hallam has found somewhere for everybody else.' */,
  hasGone: who => `${who} won't be coming back`,
  othersNeedYou: 'Everybody else is still here, and they still need you.',
  itsTrue: 'This part is true',
  whatToLookFor: 'What to look for',
  goBackTo: 'Go back to',
  beforeAny: 'You can go back to the last Sunday before {s} was ill.',
  aNewRescue: 'A new rescue',
  titleScreen: 'Title screen',
  carryOn: 'Carry on'
};
