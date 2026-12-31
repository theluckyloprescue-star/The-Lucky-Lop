/* How you are: the mug in the corner, and the page you get when you tap it. What you say to people when you're calm or frazzled is in words/mug.js.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).mug = {
  howYouAre: 'How you are',
  /* the four of them, and what each one's like */
  is: { calm: 'Calm', fine: 'Fine', frayed: 'Frayed', frazzled: 'Frazzled' },
  like: {
    calm: "There's room in your head. You'll think of the right thing to say to somebody today.",
    fine: "You're all right. There's a bit going on, and you're on top of it.",
    frayed: "You're stretched a bit thin. Every job takes you slightly longer.",
    frazzled:
      "There's too much going on in there. Jobs take longer, and some things come out sharper than you mean them to."
  },
  /* when you're calm, and you've already said something wise today */
  calmUsed: "There's room in your head. It's a nice day to be you.",
  /* what's on your mind. Each has the button that takes you to it, or nothing if there's nowhere to go */
  onYourMind: "What's on your mind",
  nothing: "Nothing at all. You keep checking, and there still isn't.",
  helps: 'Put one right, and you feel better there and then.',
  halfAsBad: 'It all weighs half as much today, after that film.',
  halfAsBadSoup: 'It all weighs half as much today, after that soup.',
  takeMe: 'Take me there',
  why: {
    bank: "The bank's written to you.",
    last: "You've had a last warning about the pens.",
    county: 'Ms Hallam is coming from the county.',
    ill: n => `${n} is poorly.`,
    ills: n => `${n} of them are poorly.`,
    broke: "There's less than nothing in the bank.",
    red: "There's a red bill you haven't paid.",
    loan: n => `You still owe Borrowed Time ${n}.`,
    pair: n => `${n} aren't getting on.`,
    jobs: n => `There are still ${n} jobs to do, and it's getting late.`,
    food: n => `You've run out of ${n}.`,
    foodlow: n => `You've nearly run out of ${n}.`,
    missed: n => (n > 1 ? `${n} people rang, and nobody answered.` : 'Somebody rang, and nobody answered.'),
    back: n => `${n} came back.`,
    took: 'Somebody took the honesty box.',
    left: "Some jobs didn't get done last night.",
    tired1: "You're a bit tired.",
    tired2: "You're tired.",
    tired3: "You're worn out."
  },
  /* what'd do you good. Each is only there while it's still to be had */
  doYouGood: "What'd do you good",
  tea: 'A cup of tea',
  sit: 'A sit-down',
  haveHad: "You've had everything there is today, bar bed.",
  whenBack: "There's a kettle and somewhere to sit, once you're home.",
  /* the small print under an answer */
  wiser: "You've got room to think",
  snappier: 'Snappier than you mean'
};
