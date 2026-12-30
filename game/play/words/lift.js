/* Somebody odd, about once in every fifty rescues that close. They're never given a name, and nothing else in the game mentions them.
   Change anything between the quote marks. A line that starts with 0 is the storyteller, and the rest are them. {day} is the day you're taken back to */
(D => {
  D.PEOPLE.odd = {
    n: 'Somebody odd',
    flash: 1,
    me: {
      sex: 'x',
      skin: 'c',
      hair: 'white',
      style: 'curly',
      glasses: 1,
      on: { top: 'mac:yellow', legs: 'cords:purple', feet: 'wellies:red', head: '', neck: 'hankie:green' }
    }
  };
  D.LIFT = {
    here: [[0, "There's a photo booth by the gate. It wasn't there a minute ago."]],
    /* the first of these is the owner's, word for word */
    hello: ["Well, that's gone rather badly, hasn't it? Fancy a lift back a few days? I know a place where we can put things right."],
    ask: ['Who are you?', 'In a photo booth?', 'No, thank you', 'Go on, then'],
    who: ["I only came out for a passport photo. That was a while ago. It's a very good likeness, though."],
    booth: ["It's got a stool and a curtain. I don't know what else you'd want in a vehicle."],
    no: ["Quite right. I wouldn't get in it either, if I'd seen me park.", 'Mind your eyes. It flashes.'],
    yes: ["Lovely. Mind the step. It's further down than you'd think."],
    inside: [
      [0, "There's a lot more of it on this side of the curtain."],
      "Everybody stops just there. You're letting the draught in."
    ],
    ask2: ["It's enormous in here", 'What do all these buttons do?'],
    big: ["Is it? I've only ever measured the outside."],
    buttons: ["That one's the lights. So's that one. I don't press that one, and I'd like you not to look at it."],
    sit: ["Sit on the stool and face the front. Don't smile. It muddles the dates."],
    /* the days going backwards. {n} is how many there are to go */
    there: ["There. It's {day}. You've done this one before, so try and look surprised."],
    /* what to see to first. Which one depends on what went wrong */
    first: {
      loan: "Now listen. Don't borrow anything this time. Those people charge more for a hundred pounds than I do for the whole trip.",
      wages: "Now listen. You can't pay everybody and eat as well. Give somebody a few days off before you do anything else.",
      shop: "Now listen. Don't buy anything this week, however nice it looks. Keep enough by for the hay and the vet.",
      vet: "Now listen. Ring the vet the very first day anybody's off colour. It's half the price, and everybody's happier.",
      sell: "Now listen. Fill that craft table and sell the lot. There's nothing in the tin because there's nothing on the shelf.",
      forms: "Now listen. Families' forms want reading to the very bottom. That's always where they've put the bit about the dog.",
      phone: 'Now listen. When the phone goes, answer it. When the bell goes, answer that as well.',
      advice: "Now listen. If you're not sure about something, look it up in your handbook before you tell anybody. It's what it's for.",
      rounds: "Now listen. Water, hay and a clean pen, twice round, before you do anything clever. It's always the water."
    },
    bye: ["That's yours, in the slot. You haven't had them taken yet, so keep them flat."],
    out: ["Out you hop. And you've never met me. Well, you haven't. Not for ages."],
    /* the morning after, on Thump. The number's who it is, out of D.USERS. Nobody believes them */
    seen: [6, 'Did anybody else see a funny light by the gate at the rescue? It was humming. Then it went.'],
    said: [
      [2, "That'll be the bus."],
      [3, 'You said that about the moon.'],
      [0, "I went past on the 5.50 bus and didn't see a thing. Mind you, I had my eyes shut."]
    ]
  };
})(globalThis.LD);
