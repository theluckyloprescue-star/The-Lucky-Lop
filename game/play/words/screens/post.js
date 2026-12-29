/* The postman and the post.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).post = {
  isHere: "The postman's at the gate.",
  hasBeen: "The postman's been. It's in the box.",
  talkTo: 'Talk to the postman',
  seeThePostman: 'See the postman',
  aLetter: 'A letter',
  aCard: 'A card',
  aParcel: 'A parcel',
  dear: 'Dear Lucky Lop,',
  openIt: 'Open it',
  putItAway: 'Put it away',
  pinItUp: 'Pin it up',
  next: "What's next?",
  fromWho: who => `It's from ${who}.`,
  itsFull: 'You were full up, so what was left over went to another rescue.',
  inThePost: 'In the post'
};
