/* The vegetable patch: what's in Keith's tin, what each packet says, and what happens when you pick it.
   Change anything between the quote marks.
   D.CROPS   n: what's on the packet. the: the same, in the middle of a sentence. back: the back of the packet, in Keith's writing. gets: what you'll get
             up: how it looks after one night, after two, and when it's ready. pick: what it's like picking it. eat: what it says about rabbits
   D.CROPLOVE when it's somebody's favourite. {n} is their name, {s} she or he, {p} her or his
   How long they take and how much you get is in js/patch.js */
(D => {
  D.CROPS = {
    carrot: {
      n: 'Carrots',
      the: 'the carrots',
      back: "Sow them thin. You won't. Nobody does.",
      gets: ['Leafy tops for the shed', 'Carrots for two cakes'],
      up: [
        "There's a row of green threads. You could count them, so you do.",
        "The tops have gone feathery. Whatever they're up to, they're doing it underneath.",
        "There's a bit of orange showing. They're ready."
      ],
      pick: [
        'You pull one up, and it keeps on coming.',
        "One of them's got two legs. It looks as if it was on its way somewhere.",
        "The first one's mostly soil. The second one's mostly carrot."
      ],
      eat: "Rabbits can have the leafy tops every day. The orange part's sugary, so it's a small piece, now and then."
    },
    green: {
      n: 'Spring greens',
      the: 'the spring greens',
      back: "They grow if you look at them. They grow if you don't.",
      gets: ['Most of it for the shed', 'Three bags for the stall'],
      up: [
        'Two leaves each, and all of them leaning the same way.',
        "They've doubled overnight. You go away and come back, to see if they'll do it again.",
        "They're the size of a hat. They're ready."
      ],
      pick: [
        'They squeak when you cut them. Nobody warned you about that.',
        "You find a very small snail, and walk it over to the hedge. It'll be back.",
        "You can't see over the top of the basket, so you go in sideways."
      ],
      eat: 'Leafy greens like these are good for them every day. A big handful each, and hay for nearly everything else.'
    },
    herb: {
      n: 'Herbs',
      the: 'the herbs',
      back: 'Parsley, basil and mint. Watch the mint. It gets ideas.',
      gets: ['A handful for the shed', 'Three pots for the stall'],
      up: [
        "Three little rows. They don't look like much, but you can smell them.",
        'The mint has set off towards the path.',
        "You can smell them from the gate. They're ready."
      ],
      pick: [
        'Your hands smell lovely. They will all day.',
        'The mint had got further than you thought.',
        "You pot them up on the wall, and a bee comes over to see what you're doing."
      ],
      eat: 'They love parsley, basil and mint. A few sprigs each, in with their other greens.'
    }
  };
  D.CROPLOVE = [
    '{n} smelled it before you were through the gate.',
    "{n} had it out of your hand. That's {p} favourite.",
    "{n} didn't wait to be asked. That's {p} favourite, that is."
  ];
})((globalThis.LD = globalThis.LD || {}));
