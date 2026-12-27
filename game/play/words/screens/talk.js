/* Conversations: the few things the screen says for itself.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).talk = {
  notNow: 'Not today',
  fansCame: (who, n) => `Two people came to the stall to meet "the card tricks one". They got ${who}, and spent £${n}.`,
  fansHere: n => `Two people only came to meet "the card tricks one". They spent £${n}.`,
  people: k => `In the village, they say ${k}.`,
  areAtTheGate: ' are at the gate'
};
