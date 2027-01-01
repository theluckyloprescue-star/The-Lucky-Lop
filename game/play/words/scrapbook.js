/* What gets written under things in the scrapbook. Short, like a note on the back of a photo.
   Change anything between the quote marks. Most of them are a heading and a line to go under it: ['heading', 'line'].
   One is picked from each list. The same picture always keeps the same words, and it's never a line that was used a moment ago.
   {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital.
   {a} and {b} are two rabbits. {from} is where they came from. {fam} is the family, and {Fam} is the same with a capital. {d} is how long they were here.
   {m} is money. {who} is a person. {x} and {y} are numbers. Nothing new about Ivy goes in here: she uses words that are in the game already */
(D => {
  D.SCRAP = {
    /* how much each sort of thing matters, for choosing the picture on the front of a week. Bigger is more likely */
    weight: {
      won: 96,
      all: 80,
      home: 72,
      wed: 68,
      meet: 71,
      kits: 70,
      pair: 64,
      shot: 58,
      land: 58,
      proj: 52,
      beat: 50,
      half: 61,
      ch: 48,
      in: 46,
      first: 45,
      back: 44,
      sat: 44,
      show: 46,
      ok: 42,
      hers: 41,
      built: 40,
      wear: 39,
      stay: 38,
      met: 37,
      bye: 34,
      own: 47,
      foster: 33,
      sp: 32,
      card: 31,
      tro: 28,
      news: 27,
      mom: 26,
      stash: 24,
      moved: 26,
      off: 20,
      gift: 12
    },

    /* ---------- rabbits ---------- */
    in: [
      ['{n} arrived', '{from}.'],
      ['Hello, {n}', '{from}. {S} went straight to the hay.'],
      ['{n} moved in', '{from}. {S} had a look round, and sat in the food bowl.'],
      ['{n} turned up', '{from}.'],
      ["{n}'s first day", '{from}. We kept still and let {h} do the looking.'],
      ['This is {n}', '{from}. {S} kept one eye on the door.'],
      ['{n} came to us', '{from}. Tea first, questions later.'],
      ['Room for {n}', '{from}. {S} had the good corner within a minute.'],
      ['{n} came to stay', '{from}. {S} hopped out, saw the hay, and stopped worrying.'],
      ['A new face', '{from}. This one answers to {n}, when {s} feels like it.']
    ],
    in2: [
      ['{a} and {b} arrived', '{from}. One carrier between them.'],
      ['{a} and {b}', '{from}. They came out one ear at a time.'],
      ['Two at once', '{from}. {a} came out first, and {b} waited for the news.'],
      ['Hello, {a} and {b}', "{from}. They've picked a corner. It's the same corner."],
      ['Room for two', '{from}. {a} took one side, and {b} took the rest.']
    ],
    /* where from, when there are two of them */
    two: { 'one of the Fourteen': 'two of the Fourteen' },
    home: [
      ['{n} went home', 'With {fam}, after {d}.'],
      ['Bye, {n}', 'Off with {fam}. The pen looks enormous now.'],
      ['{n} went home', 'With {fam}. We waved until the car had gone, and then a bit longer.'],
      ['{n} got a home', '{d} with us, and now {s} lives with {fam}.'],
      ['Off you go, {n}', 'With {fam}. Nobody cried. It was the hay.'],
      ['Home time for {n}', '{Fam} had a blanket ready, and a very long list of questions.'],
      ['{n} went home', 'With {fam}. {S} never looked back, and that was the best bit.'],
      ['A home for {n}', "It's {fam}. They sat in the car for five minutes first, just looking at {h}."]
    ],
    home2: [
      ['{a} and {b} went home', 'With {fam}. One carrier, four ears.'],
      ['Both of them', '{a} and {b} went to {fam}. Nobody had to choose.'],
      ['Bye, you two', '{a} and {b} went home with {fam}, after {d}.'],
      ['{a} and {b} went home', 'With {fam}, side by side, the way they do everything.']
    ],
    back: [
      ['{n} came back', "It didn't work out, and that's allowed. {S} went straight to the hay."],
      ['{n} came back', "It wasn't the right home. {P} old pen was still {p} old pen."]
    ],
    back2: [['{a} and {b} came back', 'Not the right home for those two. They walked in as if they owned the place.']],
    stay: [['{n} came to stay', 'Only for the holidays. {S} likes the radio on, but not the news.']],
    bye: [['{n} went home', "Holidays are over. {S} ran at them, and then pretended {s} hadn't."]],
    /* a family who'd been looking for them */
    own: [
      ["{n}'s family came", '{S} heard the car, and was at the gate before we were.'],
      ['{n} went back home', "They'd kept {p} bowl out, all that time."]
    ],
    kits: [["{n}'s babies", 'All of them safe, all of them together, and all of them hungry.']],
    /* another rescue had room for them */
    moved: [
      ['{n} moved on', "The other rescue had room, and we didn't. They've sent word that {s}'s eating."],
      ['{n} moved on', 'Off to the other rescue, with {p} own blanket and a list of what {s} likes.']
    ],
    moved2: [['{a} and {b} moved on', "The other rescue had room for two. They went together, or they weren't going."]],
    off: [['{n} left', "{S}'s somewhere else now. We've kept {p} page."]],
    pair: [
      ['{a} and {b}', 'Friends. It took a while, and a lot of hay.'],
      ["{a}'s got a friend", "It's {b}. They sat back to back for days first."],
      ['Best friends', "{a} and {b}. You couldn't get a leaf between them."],
      ['{a} and {b}', '{a} washed {b}. {b} put up with it.'],
      ['Moved in together', '{a} and {b}. We gave them two bowls. They use one.'],
      ['A pair', '{a} and {b}, fast asleep in a heap.']
    ],
    /* the line under it is the one you saw when they got better */
    ok: ["{n}'s better", '{n}, good as new', "{n}'s all right again", '{n} feels like {h}self again'],

    /* ---------- photos ---------- */
    shot: {
      binky: [
        '{n}, with all four feet off the ground.',
        '{n}, going sideways for no reason at all.',
        "{n}. It's blurry because {s} was that fast.",
        '{n} did the big jump, and for once the camera was out.',
        "{n}. That's joy, that is.",
        '{n}, showing off. Quite right, too.',
        "{n}, somewhere in the middle of a twist. We think that end's the front.",
        '{n} took off, changed {p} mind, and landed facing the other way.'
      ],
      flop: [
        '{n}, asleep. Not broken.',
        '{n} fell over on purpose.',
        '{n}, doing nothing, and doing it very well.',
        "{n}. We did check. {S}'s fine.",
        '{n}, halfway through a very busy day.',
        '{n}, flat out. Nothing had happened to tire {h} out.',
        '{n}, taking up as much room as possible.',
        '{n} went over like a tree. {S} meant to.',
        '{n}. That spot, and no other spot.'
      ],
      thump: [
        '{n}, telling everybody off.',
        '{n}. One thump, and we all stood still.',
        '{n} heard something. Nobody else did.',
        '{n} had an announcement. That was it.',
        '{n}, on guard. Nothing got past.'
      ]
    },
    /* everybody in one photo: when they all looked, and when they didn't */
    all: {
      yes: [
        ['Everybody', 'Every single one of them looking. Nobody dared breathe.'],
        ['Everybody', 'All of them, all looking, all at once. It took a carrot.']
      ],
      no: [
        ['Everybody', "{x} out of {y} looking. We'll take that."],
        ['Everybody', '{x} out of {y} looking. The rest had other plans.'],
        ['Everybody', "{x} out of {y} looking. It's the best one of forty."]
      ]
    },

    /* ---------- people ---------- */
    met: {
      brenda: ['Brenda', "From number nine. She came over on the third day, and she's never really gone home."],
      vethi: ['Rebecca', "Our vet. She's got a small car park, and strong feelings about it."],
      keith: ['Keith', 'Came to look at the muck. He said it was quality.'],
      maureen: ['Maureen', "She's got the café. There's a bale in her car every Saturday."],
      farmer: ['Mr Oddy', 'He grows the hay. He wanted to see where it goes.'],
      celeb: ['Rex Dazzle', 'Off the telly. Mostly mornings. He opened the shed, and called it a cupboard.'],
      femi: ['Femi', 'Up at five with the dogs anyway. Nobody had thought to ask.'],
      pem1: ['Mr Pemberton', "Lives over the wall. Somebody thumps at night. He was very clear that it isn't a bang."],
      sam2: ['Sam', 'Rang once, on a very bad day. Came back to help on a good one.'],
      dave2: [
        'Hutch Dave',
        'Went home and marked it out on the grass. His rabbit ran for an hour, and he rang to say so.'
      ],
      tess: ['Tess', 'She can tell a sore ear from a sulk, about four times out of five.'],
      ash: ['Ash', 'Farms, kennels, and a second page. The second page is because of the bank.'],
      foster1: ['Robin', '"Can you borrow one? Is that a thing?" It is now.'],
      pet1: ['The pet shop man', 'Some of ours were in his window first. He came to say so.']
    },

    /* ---------- things that happened ---------- */
    beat: {
      carrier: ['A man with a cat carrier', "It wasn't a cat."],
      fourteen: ['Fourteen', 'He was told the first two were both boys. Sixteen days to get everybody out.'],
      bigdone: ['The Fourteen are out', 'All of them. The house is empty, and nobody got left behind.'],
      cuppa: [
        'Ten minutes off',
        "Brenda read out what was left to do. Then she put the list under her mug, so that it couldn't get at us."
      ],
      pem3: ["Mr Pemberton's chair", "He brought his own. He says he won't be in the way, and he isn't."],
      pet3: ['The empty window', "The pet shop's stopped selling rabbits. It's all tunnels now."],
      sanct: ['The map', 'A pin for everybody who ever rang. We ran out of pins.'],
      gopen: ["Ivy's Garden", "She's been in already. She's moved a plant."],
      t_xmas: ['The Christmas sign', "No new homes till January. It's quieter than you'd think, and there's more hay."],
      wedding: ['The bride with a list', 'She wanted a white one, for an hour, to go next to the cake.'],
      class5: ['Class 5', 'Eli drew a rabbit, and it was ever so good.'],
      turbo: ['A lad in a big coat', 'The coat was moving. That was Turbo.'],
      fluffy: ['Gardening gloves', "He wasn't here about the garden."],
      film: ['Somebody filming the gate', 'They only needed one of them to do something. Nobody did.'],
      abbott: ['Mr Abbott', "He hadn't brought a rabbit. He'd brought a photo of two."],
      gary: ['Gary', "A year old, and his ears still haven't come in. We had to tell him."],
      coin: ['78p and a button', "She didn't want to have a rabbit. She wanted to pay for one."]
    },
    /* the half map: the two halves together, what was under the last stone, and where the sign and the seeds went */
    half: {
      map: [
        'Both halves of it',
        "It was under the old shed floor. Keith had the other half, and he'd been using it as a bookmark."
      ],
      cash: ['The last stone', "£100 in a tea tin, and Willie's got half of it. He counted it twice."],
      watch: ['The last stone', "A gold watch in a tea tin. Willie's not in this one. He wouldn't come out."],
      sign: ['Beware of the rabbit', 'It was in with the treasure. Keith held it straight.'],
      sun: ['The seeds from the tin', "They were older than most of Keith's tools, and they still came up."]
    },
    sat: {
      boot: [
        '{m} in the tin, and only one argument.',
        '{m}. Somebody bought the thing nobody could name.',
        '{m}. We came home with less than we took, and that was the idea.'
      ],
      cake: [
        '{m}, and no crumbs to bring home.',
        '{m}. The lemon one went first. It always does.',
        '{m}. Two people wanted the last slice, and Brenda saw to it.'
      ],
      night: [
        '{m}. The band only knew four songs, and we liked all of them.',
        '{m}. Everybody stayed behind to put the chairs away.'
      ],
      by: ['{who} ran it, and came back with {m}.', '{who} did the lot. {m}, all in coins.']
    },
    /* at the bandstand. {x} is how many came */
    show: {
      picnic: [
        '{x} people and one tuba. {m} in the tin.',
        "{m}. We're still finding sandwiches in the long grass.",
        '{m}. The band stayed for the washing up, and played through that as well.'
      ],
      poetry: [
        '{x} people came. Some of it even rhymed. {m}.',
        '{m}. The one about the gate had to be read out twice.',
        '{m}, and the crumble went before the second verse.'
      ],
      music: [
        '{m}, and nobody asked for their money back.',
        '{x} people, and they all knew the last one. {m}.',
        "{m}. It's a lot louder with no roof on it."
      ],
      fair: [
        '{x} people, and a coconut nobody could shift. {m}.',
        "{m}. The biggest marrow won. The second biggest isn't speaking to it.",
        '{m}. Every duck got hooked, and two of them got taken home.'
      ],
      dance: [
        '{x} people, and about six of them could dance. {m}.',
        '{m}. The lights stayed up, and so did everybody else.',
        "{m}. Nobody's knees were any good the next morning."
      ],
      lost: [
        '{x} people came, and it cost us {m}. They all said thank you.',
        "We lost {m}. We've decided it was a practice.",
        'It cost us {m}. {x} people had a lovely time finding out.'
      ]
    },
    wed: [
      ['Josie and Amir', 'Married on our bandstand. One sheep minded.'],
      ['Josie and Amir', "They said yes, and the tuba said something else. We're still eating Nan's fruit cake."]
    ],
    meet: [
      ['The reunion picnic', '{x} photos on one washing line. Everybody had the best rabbit.'],
      ['The reunion picnic', "{x} photos, and in every one of them somebody's looking the wrong way."],
      ['The reunion picnic', "Everybody we've ever found, or their photo. Brenda needed more pegs."]
    ],
    sp: {
      walk: [
        ['Dandelion walk', 'Two baskets, wet knees, and every dandelion on the lane.'],
        ['Dandelion walk', 'Brenda and a basket. Nobody trod in anything.']
      ],
      morn: [
        ['A neutering morning', 'Rebecca, a yard full of carriers, and nobody fainted.'],
        ['A neutering morning', 'Tables out by eight. All of them awake and eating by teatime.']
      ]
    },
    first: {
      snow: [
        ['Snow', 'Nobody got much done. There were too many footprints to look at.'],
        ['Snow', 'The first lot. Everybody stood in the doorway and sniffed it.']
      ],
      three: [
        ['{n} came over', 'All by {h}self. Nobody moved for ten minutes.'],
        ['{n} came over', '{S} sat on a boot, as if {s} always had.']
      ],
      made: [['First things for the stall', "They looked neater in the book. They'll sell, though."]]
    },
    /* rosettes and cups. The ones about Ivy keep the words they've always had */
    tro: {
      lingo: "Every word in the phrasebook. They'd been saying them all along.",
      home1: 'The first one home. We stood at that gate for ages.',
      eyes: 'Spotted it the day it started.',
      pair: 'Two rabbits, one heap.',
      pemb: 'Mr Pemberton waved. It was a small wave, but it was a wave.',
      full: 'Twenty-five good homes.',
      fourteen: 'Every last one of them, out in time.',
      dave: 'Hutch Dave did. He told everybody, too.',
      village: 'No more rabbits in the pet shop window.',
      tin: 'A hundred pounds. It took two of us to count the coppers.',
      night: 'A music night, with actual music.',
      green: 'The first crop. It was gone by teatime.',
      promise: "We said what the money was for, and that's what it was for.",
      thanks: 'Ten thank-you cards, and one very tired pair of scissors.',
      forty: "Forty people, every month. Some of them we've never even met.",
      grown: "A whole season, and we didn't buy a single leaf.",
      rainy: 'A thousand pounds, put by.',
      quiet5: 'Five quiet days. They did everybody good.',
      photo: 'Twelve photos, and only three of them are of a thumb.',
      phone: "It didn't ring.",
      rude: "It's still ten to three. It's always ten to three."
    },
    foster: [['A spare room', "{who} can have somebody to stay. That's one more pen, with carpet."]],
    card: ['A letter about {n}', 'How {n} is getting on', '{n}, in the post'],
    news: ['News of {n}'],
    gift: ['{who}', 'Left {x} at the gate.'],
    won: [['The quiet phone', "It didn't ring all day. We all sat and listened to it not ringing."]],
    /* for "Is that before the barn?" The first one of these that's there now, and wasn't then */
    since: {
      'o.farm': 'the farmhouse',
      'o.barn': 'the barn',
      'o.class': 'the classroom',
      'o.tea': 'the tea room',
      'o.cottage': 'the cottage',
      'o.band': 'the bandstand',
      'o.shop': 'the shop',
      'o.hut': "the helpers' hut",
      'o.care': 'the Care Room',
      'o.glass': 'the greenhouse',
      'o.winter': 'the winter garden',
      'o.workshop': 'the workshop',
      'l.field': 'the long field',
      'l.orchard': 'the orchard',
      'l.meadow': 'the meadow',
      'o.play': 'the play run',
      'p.pond': 'the pond',
      'o.haystore': 'the hay store',
      'o.beds': 'the raised beds',
      'o.greensbed': 'the greens bed',
      'p.wild': 'the wildflowers',
      'p.glow': 'the lanterns',
      'p.hog': 'the hedgehog corner',
      'p.owl': 'the owl box',
      'p.books': 'the book box',
      'o.solar': 'the solar panels',
      'o.shade': 'the shade sail'
    },
    yard: [
      ['The yard', 'Saturday night, and the gate was locked.'],
      ['The yard', "Taken from on top of a chair. The chair's fine."],
      ['The yard', 'Everybody in bed, and nothing left on the list.'],
      ['The yard', 'The end of the week, and all of it still standing.']
    ],
    yardNow: [['The yard', 'This is how it looks today.']],

    /* ---------- things that got built ---------- */
    built: {
      fitout: "Shelves, lights, and a quarantine pen in the corner. It's nearly posh.",
      /* you can have more than one of some things, so they've a line for each */
      run: [
        'Three metres by two. Somebody did a lap, to check, and then did forty more.',
        "Another run. That's more room, and one more gate to shut behind you.",
        "The third one. They can all see each other's hay, and they all think it's better.",
        "The fourth. There's hardly any grass left to mow."
      ],
      comfort: "Two ways out of everything. They've used both, and made a third.",
      tin: [
        "It's on the counter at the shop. Somebody's put a button in already.",
        "A second tin. It's next to the crisps, so it's doing well.",
        "The chip shop asked for one before we'd asked them.",
        'That makes four. Every counter in the village rattles now.'
      ],
      stall: "It's got a roof now. It rained that same week, so we'd know.",
      greensbed: 'A few rows of herbs, and a lot of faces watching them grow.',
      shade: [
        "There's plenty of shade now. They all want the same bit.",
        "Another one. Nobody has to share it, and they're sharing it anyway.",
        "Three of them. From up the hill, it looks as if we're setting sail."
      ],
      cover: [
        "There's a roof on the run now. It poured all night, and nobody noticed.",
        'Another cover. You can lie under it and watch the rain not get you.',
        "Three of them. It sounds like popcorn when it's heavy.",
        'Four covers. The rain has to go round.',
        'Every run has a roof now. We can stop looking at the sky.'
      ],
      fan: "It isn't pointed at anybody. They've all gone to look at it.",
      camera: 'Now we know who walks past at three in the morning.',
      haystore: 'Ten bales, all dry. It smells of summer in there.',
      beds: "Raised beds. Backs are better, and so's the parsley.",
      insulation: "You can't see it. You can feel it, though.",
      quietroom: 'Warm, dim, and no talking. People keep going in for a sit down.',
      office: "There's a place for everything now, and nobody can find the key.",
      hut: "Somewhere to sit, and a second kettle. There's been a meeting about the mugs.",
      aircon: 'Cool ears all round. Nobody wants to come out.',
      shop: 'Hay bags, herb pots and mugs. The first customer stayed for two hours.',
      solar: "The shed runs on sunshine now. We're near Sheffield, so we'll see.",
      van: "It's got a dent. The dent's got a name, and it isn't a polite one.",
      care: "Low shelves, soft floor, and nobody's in a hurry in there.",
      barn: "Dry floor, good hay, and nobody's corner yet.",
      class: 'Twelve chairs and a flipchart. Somebody had drawn on the flipchart by lunch.',
      play: 'Things to climb, dig and hide in. They liked the box it came in.',
      field: 'The long field. It was mostly nettles, and now it was ours.',
      workshop: "A proper bench, and a drawer nobody can open. There's something in it.",
      cottage: 'A quiet first night for anybody new. Lights out by eight.',
      glass: "Warm, bright, and full of parsley. It won't stay full.",
      tea: 'Four tables, and Brenda in charge of all of them.',
      band: 'Under the apple trees, with lights. The band asked if they could live there.',
      winter: 'Palm trees, with snow on the outside of the glass.',
      farm: "It'd been dark up there for years. There's a light on now."
    }
  };
})(globalThis.LD);
