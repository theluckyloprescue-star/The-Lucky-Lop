/* What it says round the edges of the help boxes and the handbook. The boxes themselves are in www/words/help.js.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).help = {
  gotIt: 'Got it',
  notThese: "Don't show me these",
  wouldYouLike: 'Would you like things explained as you go?',
  yesPlease: 'Yes please',
  noThanks: 'No thanks',
  explainAgain: 'Shall I explain things again?',
  youHaveSeenThese: "You've had some of these before. You can have them all again, or only the ones you haven't seen.",
  justNewOnes: 'Just the new ones',
  allOfThem: 'All of them',
  turnedOff: "No more boxes, then. They're all in the handbook, and Settings turns them back on.",
  allPages: 'All pages',
  next: name => `Next: ${name}`,
  realCareFacts: 'Real care facts',
  allOfThisComes: 'All of this comes from the real care guides at theluckylop.co.uk.',
  morePagesArriveAs: 'More pages arrive as the rescue grows.',
  isNew: 'new',
  inTheGame: 'In the game',
  forReal: 'For real'
};
