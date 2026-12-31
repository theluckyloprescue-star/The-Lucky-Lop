/* Newcomers: what you might see them do in the quarantine pen, what it turns out to be, and what Rebecca says about it.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital.
   {note} is what you wrote in the notebook, joined on to what Rebecca's saying. {Note} is the same thing read out word for word. {cost} is what neutering would have cost.
   {o} is he for a girl and she for a boy, {girl} is girl or boy, and {since} is how long somebody's been looking.
   The game never asks you to say what's wrong. You write down what's in front of you, and Rebecca works it out */
(D => {
  /* ---------- what they do while you're with them ----------
     w: the little words over their head. t: what you write down, two or three ways of putting it. Lines that Rebecca may read back never say "I" or "my", because she'd be the one saying it.
     k: what you write once you know the word for it (ph, in words/phrasebook.js).
     r: what Rebecca says about it when it isn't a sign of anything */
  D.DOES = {
    eat: {
      w: 'munch munch',
      t: [
        '{S} ate all {p} hay, and then had a good look at my sandwich.',
        '{S} ate the parsley first, and the rest in order of how nice it was.',
        "{S}'s been chewing since I got here."
      ],
      r: [
        '"{Note}" Good. I like it when they eat.',
        '"{Note}" That\'s my favourite thing to read. It means I can have my tea.'
      ]
    },
    drink: {
      w: 'lap lap',
      t: ['{S} had a long drink, and then sat and looked at the bowl.', '{S} drank half the bowl in one go.'],
      r: ['"{Note}" Good. Half the ones I see could do with a drink.']
    },
    wash: {
      w: 'lick lick',
      t: ['{S} washed {p} whole face, and then one of {p} feet.', "{S}'s cleaner than I am."],
      r: ['"{Note}" That\'s a rabbit who feels all right. The poorly ones stop bothering.']
    },
    loaf: {
      w: '...',
      t: [
        "{S}'s tucked all {p} feet in. {S} looks like a loaf.",
        "{S}'s sitting there with {p} eyes half shut. I sat there as well."
      ],
      r: ['"{Note}" That\'s resting, that is. I\'ve read about it.']
    },
    sniff: {
      w: 'sniff sniff',
      t: [
        '{S} sniffed my hand, and my sleeve, and then went away to think about it.',
        '{S} smelled every inch of the bucket.'
      ],
      r: ['"{Note}" Nosy. Nosy\'s good. I worry about the ones who don\'t want to know.']
    },
    /* the ones there's a word for */
    binky: {
      ph: 'binky',
      w: 'boing',
      t: ["{S} jumped straight up and twisted round in the air. I don't know what set {h} off."],
      k: ['A binky! A proper one, with a twist in it.', '{S} binkied right over the water bowl.'],
      r: ['"{Note}" That\'s called a binky, and it means {s}\'s happy. Write that one in red.']
    },
    flop: {
      ph: 'flop',
      w: 'flump',
      t: ["{S} fell over sideways. {S}'s still breathing, because I checked twice."],
      k: ['{S} flopped. {S} must feel safe in there.', 'A big flop, right in the middle of the floor.'],
      r: ['"{Note}" It\'s called a flop, and it\'s a compliment. Everybody checks, the first time.']
    },
    zoom: {
      ph: 'zoom',
      w: 'whoosh',
      t: ['{S} went round and round as fast as {s} could, and then sat down as if nothing had happened.'],
      k: ['Zoomies. Five laps, and the bowl went over on the third.'],
      r: ['"{Note}" Zoomies. You\'ll get those about teatime. There\'s nothing wrong with that one.']
    },
    purr: {
      ph: 'purr',
      w: 'tk tk tk',
      t: ['I stroked {p} head, and {p} teeth started chattering, ever so quietly.'],
      k: ["{S}'s purring. You have to get close to hear it."],
      r: [
        "\"{Note}\" That's a purr. They do it with their teeth. If it's ever loud, ring me, because that's the other thing."
      ]
    },
    nudge: {
      ph: 'nudge',
      w: 'bump',
      t: ['{S} gave my boot a shove with {p} nose, and then another one.'],
      k: ['{S} nudged me. I think I was in the way.', '{S} nudged my hand till I got on with it.'],
      r: ['"{Note}" That\'s {h} asking for something. Or telling you to shift.']
    },
    chin: {
      ph: 'chin',
      w: 'rub rub',
      t: ['{S} rubbed {p} chin on the bucket, on both sides.'],
      k: ["{S} chinned the bucket, so it's {p} bucket now.", '{S} chinned the hay rack, the bowl and one of my boots.'],
      r: ['"{Note}" There\'s scent under there. You\'ll belong to {h} by Friday, the lot of you.']
    },
    groom: {
      ph: 'groom',
      two: 1,
      w: 'lick lick',
      t: ["One of them washed the other one's ears for ten minutes."],
      k: ["They're grooming each other, so that's all right, then."],
      r: ["\"{Note}\" Good. That's how you know. You couldn't pay them to do that if they weren't friends."]
    },
    circle: {
      ph: 'circle',
      w: 'pad pad pad',
      t: ['{S} ran round my feet, twice, and nearly had me over.'],
      k: ['{S} circled my feet. I think {s} was pleased to see me.'],
      r: ['"{Note}" That\'s excitement, that is. You might get less of it once {s}\'s been neutered.']
    },
    stand: {
      ph: 'stand',
      w: '!',
      t: ['{S} stood right up on {p} back legs, and stared at the door.'],
      k: ['{S} stood up tall for a look. It was only a van.', '{S} stood up tall, to see what was in the bucket.'],
      r: ['"{Note}" {S}\'d heard something. They hear everything. {S}\'ll have known about the van before you did.']
    },
    thump: {
      ph: 'thump',
      w: 'THUMP',
      t: ['{S} banged {p} back foot on the floor, and I nearly dropped the hay.'],
      k: ['{S} thumped. Something out there worried {h}.', '{S} thumped at me. I was late with the greens.'],
      r: ["\"{Note}\" That's the alarm. {S}'s telling you about something, and they're very good about that."]
    },
    hide: {
      ph: 'hide',
      w: '...',
      t: ["{S}'s gone in the box, and {s} isn't coming out."],
      k: ['{S} hid when the door banged, and came out again when I sat down.'],
      r: [
        '"{Note}" Well, I would. New place, new noises. It\'s when they won\'t come out for their tea that I want to know.'
      ]
    },
    dig: {
      ph: 'dig',
      w: 'scrabble',
      t: ["{S}'s digging in the corner. I don't know what {s}'s lost."],
      k: [
        "{S} had a good dig in the corner. It's only what rabbits do.",
        '{S} dug up the whole blanket, and then sat on it.'
      ],
      r: ['"{Note}" That\'s just being a rabbit. Give {h} something {s}\'s allowed to dig.']
    },

    /* ---------- signs of something. They're all things you could see from the door ---------- */
    click: { w: 'click click', t: ['{s} clicks when {s} walks', 'when {s} walks it sounds like somebody typing'] },
    skid: { w: 'skid', t: ['{p} feet slide about on the board', "{s} slipped over, and pretended {s} hadn't"] },
    scratch: { w: 'scratch', t: ['{s} keeps scratching one ear', '{s} scratched the same ear nine times'] },
    shake: { w: 'flap flap', t: ['{s} keeps shaking {p} head', "{s} shakes {p} head as if there's a wasp in there"] },
    lump: { w: '...', t: ["there's a lump in {p} coat, down by the tail", "one bit of {p} coat won't lie flat"] },
    tug: {
      w: 'tug tug',
      t: ['{s} keeps pulling at the same bit of fur', "there's a bit of fur {s} won't leave alone"]
    },
    side: { w: 'crunch', t: ["{s}'s eating on one side", 'all the chewing goes on in one cheek'] },
    drop: { w: 'plop', t: ["{s}'s dropping {p} food", '{s} picked up the same bit of parsley four times'] },
    wet: { w: '...', t: ["{p} chin's wet, and {s} hasn't been near the water", "{s}'s dribbling"] },
    bolt: { w: 'gulp', t: ["{s} eats as if somebody's about to take it away", 'the greens were gone in nine seconds'] },
    bony: { w: '...', t: ['you can see {p} hips', "{s}'s all fur, and not much rabbit"] },
    wipe: {
      w: 'wipe',
      t: ['{s} keeps washing one side of {p} face', '{s} rubs one eye and leaves the other one alone']
    },
    squint: { w: '...', t: ['one of {p} eyes is half shut', "there's a wet patch under one eye"] },
    knots: { w: '...', t: ['{p} coat looks like a doormat', "there's a twig in {p} coat, and it isn't coming out"] },
    itch: { w: 'wriggle', t: ["{s} can't seem to get comfy", '{s} sits down, and then gets up and sits down again'] },
    lift: { w: '...', t: ['{s} keeps lifting one foot up', "there's one foot {s} won't stand on for long"] },
    soft: {
      w: '...',
      t: ['{s} only ever sits on the soft bit', '{s} went the long way round, to stay on the blanket']
    },
    flat: { w: '...', t: ['{s} goes flat to the floor when anybody comes in', "{s} won't move till the door's shut"] },
    behind: { w: '...', t: ["{s} only eats when nobody's there", '{s} sits behind the box and watches the door'] },
    hum: { w: 'mmm mmm', t: ['{s} hums, and runs round in circles', '{s} makes a noise like a very small motorbike'] },
    spray: { w: 'psst', t: ['{s} sprayed the bowl, the wall and a visitor', "{s} sprays anything that isn't moving"] },
    nest: {
      w: 'rustle',
      t: ["{s}'s carrying hay about in {p} mouth", "{s}'s got a mouthful of hay, and {s} isn't eating it"]
    },
    round: { w: '...', t: ["{s}'s rounder than {s} ought to be", "{s}'s the same width as the doorway"] },
    fluff: {
      w: 'tug tug',
      t: [
        "{s}'s pulling out {p} own fur, and putting it in a corner",
        "there's a heap of fur in one corner, and it's all {p} own"
      ]
    },
    scar: {
      w: '...',
      t: ["there's a neat little line on {p} tummy", 'a bit of fur on {p} tummy has grown back a different colour']
    },
    calm: { w: 'yawn', t: ["{s} isn't bothered by anything", '{s} yawned at the wheelbarrow'] },
    rattle: { w: '!', t: ['{s} comes running if you rattle a tub', '{s} knows what a crisp packet is'] },
    door: { w: '...', t: ['{s} sits by the door at teatime, as if somebody was due', '{s} knows the word for tea'] },
    scarf: {
      w: '...',
      t: ["{s}'s got a big fold of fur under {p} chin, like a scarf", "{s} looks as if {s}'s wearing a scarf"]
    },
    tray: { w: '...', t: ['{s} uses the tray, every single time', "{s}'s tidier than most people"] },
    apart: { two: 1, w: '...', t: ['they sit at opposite ends', "they've each got a wall, and they look at it"] },
    chase: {
      two: 1,
      w: 'grunt',
      t: [
        'one of them chased the other one off the hay',
        "there's a tuft of fur on the floor, and it came off in a hurry"
      ]
    },
    grind: {
      ph: 'grind',
      w: 'crrk crrk',
      t: ["{s}'s hunched up, and you can hear {p} teeth"],
      k: ["{s}'s hunched up, and {p} teeth are loud"]
    }
  };

  /* ---------- what it turns out to be ----------
     n: its name, on the list Rebecca gives you. do: what you might have seen. yes: what she says if you wrote it down. no: what she says if you didn't.
     did: what she did about it. more: the next thing she says, whichever it was. An illness also has its own words the first time, in people/rebecca.js */
  D.FINDS = {
    nails: {
      n: 'Overgrown claws',
      did: 'trimmed',
      do: ['click', 'skid'],
      yes: [
        "You've written that {note}. That's {p} claws. I don't think anybody's cut them since the day they got {h}.",
        '"{Note}" So would you, on claws like these. Hold still, {n}. I know, it\'s an outrage.',
        "It says here {note}. It's the claws. There's half an inch on each of these that's got no business being there."
      ],
      no: [
        "Look at these claws. They'd started to curl. You wouldn't see it under all this fur, so don't feel bad.",
        "I've done {p} claws. I got enough off to make a rake.",
        "The claws wanted doing, and {s}'d been hiding them. They all do it."
      ]
    },
    ears: {
      n: 'Ear mites',
      did: 'treated',
      do: ['scratch', 'shake'],
      yes: [
        "You've written that {note}. So would you, with that lot in there. It's mites.",
        "\"{Note}\" That's mites. They're tiny, they itch like mad, and they'd have been all over the shed by Friday.",
        'It says here {note}. So I went straight to the ears, and there they were. Mites, right down at the bottom.'
      ],
      no: [
        "There's mites in here, right down at the bottom. {S}'d kept that very quiet.",
        "It's ear mites. It's a good job {s}'s had a pen to {h}self, or I'd be doing the lot of them."
      ],
      more: ["I've treated {h}, so {s} won't pass them on. That's what a pen on your own is for."]
    },
    mat: {
      n: 'A tight knot',
      did: 'clipped out',
      do: ['lump', 'tug'],
      yes: [
        "You've written that {note}. It's a knot, and it's been pulling every time {s} moved. I've clipped it out.",
        'It says here {note}. I found it. It was the size of a mouse, and for a second I thought it was one.'
      ],
      no: [
        'There was a knot, right down by the skin. I only found it because {s} trod on my hand.',
        "I've had a knot out of {p} coat. Never use scissors on one of those. Rabbit skin's like wet paper."
      ]
    },
    tooth: {
      n: 'A sharp tooth',
      did: 'smoothed off',
      do: ['side', 'drop', 'wet'],
      yes: [
        "You've written that {note}. That's {p} teeth, that is. One of them's grown a spike.",
        '"{Note}" It\'s one tooth, at the back. It\'d got sharp, and nobody told {h}.'
      ],
      no: [
        "There's a sharp tooth at the back. {S}'d been eating round it, and saying nothing.",
        "I had a look at {p} teeth, because it's nearly always the teeth. One of them's grown a spike."
      ],
      more: [
        "I've smoothed it off. They never stop growing, so it's hay that keeps them short. Lots of hay.",
        "I've smoothed it off. {S}'ll go through your hay like a lawnmower tonight."
      ]
    },
    thin: {
      n: 'Too thin',
      do: ['bolt', 'bony'],
      yes: [
        "You've written that {note}. {S}'s been hungry for a good long while. That's why.",
        '"{Note}" Yes. Put your hand here. That\'s {p} backbone, and it oughtn\'t to feel like a comb.'
      ],
      no: [
        "There's a lot less of {h} than there looks. It's all fur. Put your hand here.",
        "I've weighed {h} twice, because I didn't believe it. {S}'s much too thin."
      ],
      more: ['You know what to do. Hay, more hay, and a weigh-in every day.']
    },
    eye: {
      n: 'A weepy eye',
      do: ['wipe', 'squint'],
      yes: [
        "You've written that {note}. It's sore, and {s}'s been trying to wash it better.",
        '"{Note}" It\'s this one, look. It\'s been weeping for a while, going by the fur.'
      ],
      no: [
        "One of {p} eyes is weepy. {S}'d been showing you the other side. They're crafty.",
        "Did you know {p} left eye's sore? No. {S} didn't want you to."
      ],
      more: ["It's the drops again. You know how it goes, and by Friday so will {s}."]
    },
    coat: {
      n: 'A coat full of knots',
      do: ['knots', 'itch'],
      yes: [
        "You've written that {note}. It's knots, all the way down to the skin.",
        '"{Note}" It\'s one big knot, from here to here. I\'ve found a peg in it.'
      ],
      no: [
        "It looks like a coat. It's one big knot with a rabbit in it.",
        "I put my hand on {p} back and it didn't go in. It's knots all over."
      ],
      more: ["It's all come off. {S}'ll be cold and cross for a week, so mind {s}'s got plenty of bedding."]
    },
    hocks: {
      n: 'Sore feet',
      do: ['lift', 'soft'],
      yes: [
        "You've written that {note}. {P} feet are sore underneath. That's from standing on something hard.",
        '"{Note}" Clever rabbit. {P} feet are sore, and {s}\'s been looking after them the only way {s} can.'
      ],
      no: [
        "Have you seen underneath {p} feet? No, nobody has. {S}'s been sitting on them.",
        "{P} feet are sore. {S} wasn't going to say anything, were you, {n}?"
      ],
      more: ['Something soft to stand on, and look at them every day.']
    },
    fear: {
      n: 'Frightened of people',
      do: ['flat', 'behind'],
      yes: [
        "You've written that {note}. I can't mend that one, I'm afraid. {S}'s frightened.",
        "\"{Note}\" {S}'s not poorly. {S}'s scared stiff, and I expect {s}'s got {p} reasons."
      ],
      no: [
        "I can't find a thing to mend. {S}'s frightened of people, and I'm sorry to say we're people.",
        "{P} heart's going like a sewing machine. {S}'s well. {S}'s only frightened."
      ],
      more: [
        "Sit near {h} and read out loud. It doesn't matter what. I knew one who got better on the gas bill.",
        "Don't pick {h} up. Just be about the place, and be boring. You'll be surprised."
      ]
    },
    teeth: {
      n: 'Bad teeth',
      do: ['side', 'drop', 'wet', 'grind'],
      yes: [
        "You've written that {note}. It's {p} teeth, and I'm sorry to say it's most of them.",
        '"{Note}" It\'s {p} teeth. The back ones have grown all ways, like an old fence.'
      ],
      no: [
        "It's {p} teeth. {S}'d have gone on hiding it till {s} stopped eating. That's what they do.",
        "I had a look at {p} teeth, and I'm glad I did. The back ones are a mess."
      ],
      more: ["It's like the last one. Soft food for a week, and I'll be seeing {h} for good."]
    },
    /* you can't miss this one, so there's nothing to write down first */
    tilt: {
      n: 'Head tilt',
      do: [],
      no: [
        "You'll have seen {p} head before I did. It's a head tilt, and {s}'s dizzy with it.",
        "It's a head tilt. {S} isn't being nosy. {S}'s working out which way up the room is."
      ],
      more: ["It's like the last one. You know what to do, and you did it well last time."]
    },

    /* ---------- surprises ---------- */
    isboy: {
      n: "She's a he",
      do: ['hum', 'spray'],
      yes: [
        "You've written that {note}. I'll tell you why that is. She's a he.",
        '"{Note}" Yes. That\'s because she\'s a he.'
      ],
      no: ["I've got some news for you about {n}. She's a he.", "Who told you {n} was a girl? Because she's a he."],
      more: [
        "It happens about once a month. They keep it well hidden, and people don't like to ask.",
        "Don't worry. {S}'s not offended. {S}'s known all along."
      ]
    },
    isgirl: {
      n: "He's a she",
      do: ['scarf', 'nest'],
      yes: [
        "You've written that {note}. Boys don't do that, so I had another look. He's a she.",
        '"{Note}" Quite right. And that\'s how you can tell he\'s a she.'
      ],
      no: ["I've got some news for you about {n}. He's a she.", "Who told you {n} was a boy? Because he's a she."],
      more: [
        "Don't feel bad. The last people to get it wrong had bred rabbits for forty years.",
        "{S}'s taking it very well. {S}'d worked it out some time ago."
      ]
    },
    kits: {
      n: 'Expecting',
      do: ['nest', 'round', 'fluff'],
      yes: [
        "You've written that {note}. {S} isn't tidying up, you know. That's a nest.",
        '"{Note}" I thought so. I\'ve had a feel, and there are at least four of them in there.'
      ],
      no: [
        "{S}'s not fat. {S}'s expecting. I've counted four, and one of them kicked me.",
        "I've got some news. You haven't got one new rabbit. You've got about five."
      ],
      more: ["It'll be any day now. Lots of hay, somewhere quiet, and one peep at the nest a day. One."]
    },
    done: {
      n: 'Neutered already',
      do: { girl: ['scar', 'calm'], boy: ['tray', 'calm'] },
      yes: [
        "You've written that {note}. That's because somebody's had {h} neutered already.",
        '"{Note}" Somebody\'s beaten me to it. {S}\'s been neutered already.'
      ],
      no: [
        "Somebody's been here before me. {S}'s been neutered already. You'd never have known, unless you shaved {h}.",
        "I had the paperwork out and everything. {S}'s been neutered already."
      ],
      more: ["So that's {cost} you haven't got to find. Go on. Smile. It doesn't cost anything."]
    },
    chip: {
      n: "Microchipped, and somebody's been looking",
      do: ['rattle', 'door'],
      yes: [
        "You've written that {note}. Somebody taught {h} that. So I ran the scanner over {h}, and it beeped.",
        '"{Note}" {S}\'s been somebody\'s. I ran the scanner over {h}, and it beeped.'
      ],
      no: [
        'I run the scanner over everybody. It never beeps. It beeped.',
        "{S}'s got a chip. I checked it three times, because I didn't want to get anybody's hopes up."
      ],
      more: [
        "There's a family. They've been looking for {h} {since}. I had to ring twice, because the first time nobody could talk."
      ]
    },
    row: {
      n: 'Fallen out',
      /* when they can still share */
      n2: "A row, and it's over",
      two: 1,
      do: ['apart', 'chase'],
      yes: [
        "You've written that {note}. They've fallen out. I'm sorry, it does happen, even to the best of them.",
        '"{Note}" Yes, and there\'s a nip on this ear to go with it. They\'ve fallen out.'
      ],
      no: [
        "Somebody's had a nip out of this ear, and there were only the two of them in there. They've fallen out.",
        "I put them on the table together, and I've never seen a table look so small. They've fallen out."
      ],
      more: [
        "It's the move that does it. New smells, a bad fright, and suddenly they don't know each other. They'll need a pen each. You can start again from hello, when they've calmed down."
      ],
      /* when there's nowhere to put the other one */
      small: [
        "They've had a row, that's all. It was the car. Give them two of everything, and they'll have made it up by the morning."
      ]
    }
  };

  /* ---------- the ones who can't wait ----------
     see: what you see, and it's all you're told. ring: what Rebecca says when you ring. found: what she says when she's had a look. did: what goes on the list */
  D.RUSH = {
    gut: {
      n: 'Stopped eating',
      did: 'treated',
      see: [
        "{n} hasn't touched {p} hay, and there's nothing in the tray. {S}'s hunched up in the corner, and {s} doesn't look round.",
        "Last night's hay is still there, all of it. {n}'s sitting with {p} back to it. The tray's empty."
      ],
      ring: "Nothing in the tray at all? Don't finish your tea. Bring {h} now.",
      found: [
        "{P} tummy had stopped. When a rabbit stops eating, everything else stops as well, and you haven't got long.",
        "I've got it going again. There's a dropping, look. I've never been so pleased to see one. That was good spotting."
      ]
    },
    chest: {
      n: 'Trouble breathing',
      did: 'treated',
      see: [
        "{n}'s breathing with {p} mouth open. You can hear it from the door.",
        "{n}'s sides are going in and out, and {p} mouth's open. Rabbits don't breathe through their mouths."
      ],
      ring: "Mouth open? Right. Don't pick {h} up more than you have to. Carrier, car, me.",
      found: [
        "It's {p} chest. {S}'s had some oxygen, and an injection, and a lie down.",
        "Rabbits only breathe through their mouths when they've run out of other ideas. You were right to ring."
      ]
    },
    tilt: {
      n: 'Head tilt',
      see: [
        "{n}'s head's right over on one side. {S} tries to stand up, and falls over.",
        "{n} comes out of the box sideways. {P} head's tipped right over, and {s} can't find the floor."
      ],
      ring: "On one side, and falling over? Put a towel in with {h}, all the way round, so {s} can't roll. I'm putting my shoes on.",
      found: [
        "It looks dreadful, I know. {S}'s dizzy, and {s}'s frightened of the floor.",
        "It's a long job, but {s}'s still got {p} appetite. I've seen them come back from a lot worse."
      ]
    },
    hurt: {
      n: 'A bad cut',
      did: 'stitched',
      see: [
        "There's blood on the blanket. {n}'s got a deep cut on {p} back leg.",
        "{n}'s left a red footprint on the floor. There's a cut on {p} leg, and it's still bleeding."
      ],
      ring: "Press a clean towel on it, and don't let go. No, you can't put the kettle on. Come straight here.",
      found: [
        "It wanted six stitches. {S} bit me in the middle of the fourth, so {s}'s feeling better.",
        'Look at the stitches twice a day, and keep the bedding clean.'
      ]
    },
    flies: {
      n: 'Fly eggs',
      did: 'cleaned out',
      see: [
        'There are flies round {n}, and tiny pale eggs in the fur under {p} tail.',
        "{n}'s got a mucky bottom, and there's something in it. Tiny pale eggs, dozens of them."
      ],
      ring: 'Eggs? This minute, please. Not after lunch, not after anything.',
      found: [
        "I've got every one of them out. It took an hour and a pair of tweezers, and I don't want to talk about it.",
        "They hatch in a day, in this weather. {S}'d have been in real trouble by tomorrow. You did right."
      ]
    }
  };

  /* ---------- the carrier, before you know who's in it ----------
     The ones ending in 2 are for two of them. {n}'s only in the last ones, because that's when you find out */
  D.CARRIER = {
    shut: [
      'Something moved in there. It was only a small something.',
      "Whoever's in there is keeping very quiet about it.",
      "There's a rustle, and then there isn't.",
      'It weighs more than you expected. It might be the blanket.'
    ],
    eyes: [
      'Two eyes. Stay where you are.',
      "It's dark in there, and somebody's looking at you.",
      "There's a nose. No. It's gone again.",
      'Two eyes, right at the back. Sit down, and look at something else.'
    ],
    eyes2: ['Four eyes. Stay where you are.', "It's dark in there, and two somebodies are looking at you."],
    /* you put your hand in too soon */
    back: [
      'That was too soon. The eyes went back a bit.',
      'Sit on your hands. It works better.',
      "There's no hurry. There really isn't."
    ],
    out: [
      'One foot. Then a long think. Then the rest of {h}.',
      '{S} came out backwards, as if it was {p} own idea.',
      'Nose first, then the ears, then a good look at your shoes.',
      '{S} marched straight out and sat down in front of you.',
      '{S} stopped halfway, with {p} back end still in the box, and had a think about it.'
    ],
    out2: [
      'One came out, and then the other one came out and sat on the first one.',
      'They came out side by side, and got stuck in the door.',
      'One nose, and then another one underneath it.'
    ]
  };

  /* ---------- the rest of what Rebecca says at a first look ---------- */
  D.FIRST = {
    hi: [
      'Up on the table, please. Not you. {n}.',
      "So this is {n}. Hello. I'm the one you'll be complaining about.",
      "Come on, then, {n}. Let's see what they've sent us.",
      'Another one. Hello, {n}. Mind the paper, it slides.',
      "Right. Who've we got? {n}. That's a good name. What does {s} answer to?"
    ],
    hi2: [
      'Both of you up on the table, please. Not you two. {n}.',
      'Two for the price of two. Hello, {n}.',
      "So this is {n}. Nobody's biting anybody yet, so that's a good start."
    ],
    /* when there's nothing written down */
    none: [
      "You haven't written anything down. That's all right. It's what I'm for.",
      "It's a very tidy notebook, because there's nothing in it. Never mind, I've got eyes.",
      "No notes? Not to worry. I'll start at the nose and keep going."
    ],
    read: [
      'Have you got your notes? Good. I love it when people bring notes.',
      "Let's see your notebook. You've got lovely writing. Mine gets sent back by the chemist.",
      "Give us your notes, then. It's quicker than asking {h}."
    ],
    /* between one thing and the next */
    also: ["And that's not all.", "There's something else, while {s}'s up here.", 'Now, sit down for this one.'],
    clear: [
      "I can't find anything the matter with {h}. I've looked twice, because there's always something.",
      "All clear, from one end to the other. I don't get to say that much. I might say it again.",
      "{S}'s fit as a flea, and {s} hasn't got any of those either.",
      "{S}'s perfectly well. {S}'s just new, and that wears off."
    ],
    clear2: [
      "I can't find anything the matter with either of them. I've looked twice, because there's always something.",
      "All clear, both of them. I don't get to say that much, and I've just said it twice."
    ],
    /* which of the two she's talking about */
    turn: ['{n} first.', 'Now, {n}.'],
    /* jabs or neutering still to do */
    ask: [
      "{S}'s well enough for the rest of it, if you'd like it done while {s}'s here.",
      "I could do the rest while {s}'s here, and save you the trip. It's up to you, and your bank."
    ],
    ask2: [
      "They're well enough for the rest of it, if you'd like it done while they're here.",
      "I could do the rest while they're both here, and save you the trip. It's up to you, and your bank."
    ],
    /* what you can say, and what she says back. The ones ending in 2 are for two rabbits */
    both: [
      [
        'Both, please. Get it all done.',
        "Right. There's a magazine out there from before I qualified. You'll be about halfway through the knitting when {s}'s done."
      ],
      [
        'Go on, then. All of it.',
        "Good. Steph's put the kettle on. {S}'ll sleep through the whole thing, which is more than you will."
      ]
    ],
    jabs: [
      ['Just the jabs today.', "One scratch, and that's {h} done for a year."],
      ["Only the jabs. I'll have to save up.", "Everybody does. It isn't going anywhere, and neither am I."]
    ],
    neut: [
      [
        'Just the neutering today.',
        "That's the big one done, then. {S}'s got two days of peace and quiet coming, and you're to see that {s} takes them."
      ]
    ],
    no: [
      ["Not today. {S}'s had enough.", "That's fair. Bring {h} back when you're both ready."],
      ["I can't stretch to that today.", "Then it'll wait. Don't you go without your tea over it."]
    ],
    both2: [
      [
        'Both, please. Get it all done.',
        "Right. There's a magazine out there from before I qualified. You'll be about halfway through the knitting when they're done."
      ],
      [
        'Go on, then. All of it.',
        "Good. Steph's put the kettle on. They'll sleep through the whole thing, which is more than you will."
      ]
    ],
    jabs2: [['Just the jabs today.', "One scratch each, and that's them done for a year."]],
    neut2: [
      [
        'Just the neutering today.',
        "That's the big one done, then. They've got two days of peace and quiet coming, and you're to see that they take them."
      ]
    ],
    no2: [
      ["Not today. They've had enough.", "That's fair. Bring them back when you're all ready."],
      ["I can't stretch to that today.", "Then it'll wait. Don't you go without your tea over it."]
    ],
    /* not today, and why */
    ill: [
      "No jabs, and no neutering, not till {s}'s better. One thing at a time.",
      "The rest can wait till {s}'s better. {S}'s got enough to think about."
    ],
    mum: ['Everything else can wait till the babies are grown.'],
    chip: ["I haven't done anything else. {S}'s got {p} own vet to be rude to."],
    /* and off you go */
    out: [
      '{S} can come out of quarantine now, and meet the neighbours.',
      "That's {h} done. {S} can go in with the others, by which I mean near them.",
      "Out you go, {n}. You're allowed to meet people now."
    ],
    out2: [
      'They can come out of quarantine now, and meet the neighbours.',
      "Out you go, {n}. You're allowed to meet people now."
    ],
    /* when a helper drove, and Rebecca rings instead */
    rang: "It's Rebecca. I've got {n} here, and I've had a good look.",
    /* after an emergency */
    after: [
      "Never mind the money. You rang, and that's the bit that matters.",
      'If you ever see that again, do exactly what you just did.'
    ]
  };

  /* how long somebody's been looking for a rabbit with a chip */
  D.SINCE = [
    'for five weeks',
    'for seven weeks and two days',
    'for nearly three months',
    'since the night of the fireworks',
    'since somebody left the gate open'
  ];

  /* what a caller can tell you about how the rabbit is. It goes in your notes beside the call. Nobody but Rebecca puts a name to it */
  D.TOLD = {
    thin: 'Very thin',
    eye: 'One weepy eye',
    coat: 'Coat full of knots',
    hocks: 'Sore feet',
    fear: 'Frightened of people',
    teeth: 'Drops {p} food',
    tilt: "Can't hold {p} head straight"
  };

  /* ---------- somebody's been looking for {h} ----------
     Rebecca found a chip and rang the number on it. Two days later they're at the gate. Each of these comes round again only after the other three */
  Object.assign(D.PEOPLE, {
    kettle: { n: 'A woman in odd shoes', skin: 'b', hair: 'black', top: 'red', style: 'bun' },
    doctor: { n: 'A man with a photo in his hand', skin: 'd', hair: 'brown', top: 'blue', style: 'short', beard: 1 },
    lamp: { n: 'A man with a torch', skin: 'a', hair: 'grey', top: 'green', hat: 'flat' },
    sharers: {
      n: 'Two people out of five',
      skin: 'c',
      hair: 'pink',
      top: 'green',
      style: 'long',
      with: { n: '', skin: 'a', hair: 'ginger', top: 'purple', style: 'curly', glasses: 1 }
    }
  });
  const own = o => ({ own: 1, cash: 60, ...o });
  D.TWISTS.push(
    {
      id: 'chip_1',
      forced: 1,
      hush: 1,
      who: 'kettle',
      title: "They've found {n}",
      why: 'The vet rang the number on the chip',
      say: [
        "Somebody rang me about a rabbit. I've driven here in two different shoes.",
        [0, 'She looks past you, and puts her hand over her mouth.'],
        "That's Kettle. That's my Kettle."
      ],
      opts: [
        {
          tone: 'kind',
          you: "In you go. {S}'s been waiting.",
          them: [
            [0, '{n} stops chewing, and looks. Then {s} runs.'],
            "You smell of somebody else's hay. I don't care. I don't care at all."
          ],
          fx: own()
        },
        {
          tone: 'funny',
          you: "Kettle? We've been calling {h} {n}.",
          them: [
            "Three years, {s}'s been Kettle. {S}'ll have thought you were talking to somebody behind {h}.",
            [0, '{n} gets into the carrier without being asked, and sits there, ready to go.']
          ],
          fx: own()
        },
        {
          tone: 'nosy',
          you: 'How did you lose {h}?',
          them: [
            "The gate blew open in the night. I've put up two hundred posters, and I've had nine calls about cats.",
            [0, '{n} climbs into her lap and falls asleep, as if it was any other afternoon.']
          ],
          fx: own()
        }
      ],
      end: ''
    },
    {
      id: 'chip_2',
      forced: 1,
      hush: 1,
      who: 'doctor',
      title: "They've found {n}",
      why: 'The vet rang the number on the chip',
      say: [
        "My daughter's in the car. I haven't told her why we're here, in case it isn't {h}.",
        [0, 'He sees {n}, and has to look at the sky for a bit.'],
        "It's {h}. That's Doctor Fluff. She was four when she named {h}."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Go and get her. Take as long as you like.',
          them: [
            [0, 'You hear a car door, then running, and then nothing at all for quite some time.'],
            'She wants to know if {s} missed her. I told her to ask you.'
          ],
          fx: own()
        },
        {
          tone: 'funny',
          you: 'A doctor? {S} never said.',
          them: [
            "{S}'s very modest about it.",
            [
              0,
              'She comes round the corner, and says the whole name, with the Doctor. {n} is over there before she gets to the end.'
            ]
          ],
          fx: own()
        },
        {
          you: 'Every day at teatime, {s} sits by the door.',
          small: 'It might be what he needs to hear',
          them: ["That's when she gets in from school.", [0, 'Neither of you says anything for a minute.']],
          fx: own({ trust: 0.04 })
        }
      ],
      end: ''
    },
    {
      id: 'chip_3',
      forced: 1,
      hush: 1,
      who: 'lamp',
      title: "They've found {n}",
      why: 'The vet rang the number on the chip',
      say: [
        "You'll think I'm soft. The shed light's been on all night, ever since {s} went.",
        "I'm out with this torch till all hours. I know every hedge in the town by its first name."
      ],
      opts: [
        {
          tone: 'kind',
          you: "You can turn it off now. {S}'s here.",
          them: [
            [0, 'He puts one hand flat on the straw. {n} comes over and stands on it.'],
            'There you are, then. Hello, Rabbit.'
          ],
          fx: own()
        },
        {
          tone: 'funny',
          you: 'What do you call {h}? We went with {n}.',
          them: [
            "{n}? That's good, that is. We never got further than Rabbit. We'll have it, if you've finished with it.",
            [0, '{n} goes home with a name.']
          ],
          fx: own()
        },
        {
          tone: 'nosy',
          you: 'How did {s} get out?',
          them: [
            "I left the run open while I went in for my glasses. I'd got them on.",
            [0, "He's brought the blanket {s} sleeps on. {n} is sat on it before he's put it down."]
          ],
          fx: own()
        }
      ],
      end: ''
    },
    {
      id: 'chip_4',
      forced: 1,
      hush: 1,
      who: 'sharers',
      title: "They've found {n}",
      why: 'The vet rang the number on the chip',
      say: [
        'There are five of us, but only two would fit in the car. We drew straws. The others are on the phone.',
        "We call {h} Landlord. {S} turns up when {s} feels like it, and we give {h} everything we've got."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'You must have been worried sick.',
          them: [
            "Nobody's cooked for a week. Well, nobody cooked before. But we've been too sad to order.",
            [0, 'They carry {h} to the car between them, with one handle each.']
          ],
          fx: own()
        },
        {
          tone: 'funny',
          you: 'Does {s} fix the boiler?',
          them: [
            '{S} ate the boiler. The wire bit.',
            [0, "{n} lets them both make a fuss of {h}, and then goes and sits on the one who's got the parsley."]
          ],
          fx: own()
        },
        {
          tone: 'blunt',
          you: "I hope you've mended that gate.",
          them: [
            "It's got three bolts on it now. The window cleaner can't get in. We're not sure we can get out.",
            [0, '{n} listens to all this from inside the carrier, with {p} eyes shut.']
          ],
          fx: own()
        }
      ],
      end: ''
    }
  );

  /* anybody might ask, once she ought to have been seen */
  for (const [who, t] of [
    ['brenda', "Hasn't that new one been to see Rebecca yet? I'm only asking, love. I ask everybody."],
    ['keith', "Your new one's still in there, then. I'd have thought {s}'d been to the vet's by now."],
    ['sam', "Is the new one OK? It's just, it's been more than three days. I'm not nagging. I'm a bit nagging."],
    ['maureen', "I hear you've still got one shut in on {p} own. Does Rebecca know?"],
    ['femi', "The new one hasn't been seen yet, has {s}? I could go with you, if it's the driving."],
    ['vet', "You've got one in there I haven't met. It's been longer than three days. I can count, you know."]
  ])
    D.PASSING[who].push({ now: 'late', t });
})(globalThis.LD);
