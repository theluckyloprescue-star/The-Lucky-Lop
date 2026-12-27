/* The scrapbook.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).scrap = {
  theScrapbook: 'The scrapbook',
  aGoodFamily: 'a good family',
  closeTheBook: 'Close the book',
  oneDay: 'One day',
  somewhereThatCouldNot: "somewhere that couldn't keep them",
  homeWith: 'Home with',
  sinceDay: day => `, since ${day}.`,
  withYouN: n => `. ${n} with you.`,
  nobodyHasGoneHome: 'Nobody has gone home yet. The first page is waiting.',
  noPhotosYetWhen: 'No photos yet. When somebody does something lovely, a camera appears. Be quick.',
  nothingYetNowAnd: "Nothing yet. Now and then there's something small to see in the yard. It won't tell you.",
  wentHome: 'Went home',
  thingsYouNoticed: 'Things you noticed',
  ofAtPages: (at, pages) => `${at} of ${pages}`,
  thenAndNow: 'Then and now'
};
