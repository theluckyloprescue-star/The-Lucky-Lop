/* The free days, and what comes at the end of them. The app and the website's copy end differently.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a number there */
(globalThis.WORDS = globalThis.WORDS || {}).demo = {
  /* the app. The first two are on the title page */
  freeDays: n => `The first ${n} days are free`,
  thenPay: "After that, it's one payment for the rest. No adverts.",
  left: ['This is your last free day.', 'One more free day after today.', 'Two more free days after today.'],
  thatsYourDays: n => `That's your ${n} days`,
  thankYou: n => `You kept a rescue going for ${n} days. Thank you for playing.`,
  stillSummer:
    "And it's still only summer. There's autumn and winter to come, and the rest of the story. One payment opens all of it, for good.",
  pastIt: 'This rescue needs the whole game',
  gonePast: n => `The first ${n} days are free, and this rescue's gone past that. One payment opens the rest, for good.`,
  itsSafe: "Your rescue's safe on this device, and it'll wait as long as you like.",
  /* the website */
  thisIsADemo: 'This is a demo',
  letsGo: "Let's go",
  theFirstDays: n => `You can play the first ${n} days of your rescue here.`,
  theRestIsIn: "The rest is in the Android app, which we're testing on Google Play. You can take your rescue with you.",
  leftHere: ["This is the demo's last day.", 'One more day of the demo after today.', 'Two more days of the demo after today.'],
  thisIsNowA: 'This is a demo now',
  youveGonePast: n =>
    `Only the first ${n} days are on the website now, and your rescue's gone past that. It's still safe, and it can come with you.`,
  carryOnIn: 'To play on, join our testers. You get the whole game, and you carry on from where you are.',
  stepOne: '1. Press "How to join", and put the app on your phone or tablet.',
  stepTwo: '2. Copy your code. In the app, choose "Bring in a rescue" and paste it.',
  yourCode: 'Your code',
  androidOnly:
    "It's only for Android phones and tablets at the moment. On anything else, keep your code somewhere safe.",
  howToJoin: 'How to join',
  copyMyCode: 'Copy my code',
  copied: 'Copied. Keep it somewhere safe.',
  close: 'Close',
  badge: 'This is a demo',
  badgeText: n => `You can play the first ${n} days`
};
