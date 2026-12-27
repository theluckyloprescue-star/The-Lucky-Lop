/* Ivy. Big, bossy, greedy, and loving once she has warmed to you. Every new line here needs the owner to say yes first.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- Ivy's daily review ---------- */
  D.REVIEW = {
    early: ['Breakfast was on time. I have no notes.', 'Prompt. I was already awake, and so were you.'],
    late: ['Breakfast was late. I aged.', 'I waited. I will remember that I waited.'],
    none: ['Nobody sat with me. Not that I mind. I mind.', 'I was available all day. Nobody asked.'],
    sat: ['Someone sat near me. I allowed it.', 'You sat down. It was nearly pleasant.'],
    stroke: ['There was some stroking. We will not discuss it.', 'I fell over sideways. It was tactical.'],
    rush: ['You walked straight at me. Rude.', 'There was running. Towards me. No.'],
    home: ['One left today. I watched from the step. Good.', 'A rabbit went home. More hay for the rest of us.'],
    newbie: ['There is somebody new. They have not been told the rules.', 'A newcomer. They looked at my hay.'],
    quiet: ['A quiet day. I arranged that.', 'Nothing happened. Perfect.'],
    sale: ['You were out all morning. I ran things.', 'You left me with Brenda. She hums.'],
    supper: ['Supper was short. It is always short.', 'One handful. I counted.']
  };
  D.IDLE = [
    "Ivy's inspected the hay. It's hay.",
    "Ivy's supervising.",
    "Ivy has concerns. She won't say what they are.",
    'Ivy heard the greens bag. There was no greens bag.',
    "Ivy isn't following you. You're both going the same way.",
    "Ivy's sitting on the exact spot you need."
  ];

  /* the steps of winning Ivy over */
  D.IVY = [
    null,
    ['She took the leaf', 'She takes food, then leaves.'],
    [
      'She follows you',
      "Ivy's started following you round the yard. Turn round, and she's suddenly very interested in a wall."
    ],
    ['She lets you stroke her', 'Nobody else was looking.'],
    ['She flops beside you', "She's decided about you."],
    ['She falls asleep on your feet', "You can't get up now."]
  ];

  /* sitting with Ivy. She has rules */
  D.IVYMOMENTS = [
    {
      d: 'Ivy looks at you. She looks at the hay.',
      a: [['Wait', 1], ['Stroke her'], ['Move the hay']],
      w: "The hay isn't up for discussion.",
      lv: 0
    },
    {
      d: "Ivy's sitting exactly where you want to sit.",
      a: [['Sit next to her', 1], ['Move her'], ['Ask nicely']],
      w: 'She was here first. She always was.',
      lv: 0
    },
    {
      d: 'Ivy turns her back on you.',
      a: [['Turn yours too', 1], ['Go round the front'], ['Say sorry']],
      w: "Now you're both ignoring each other. Lovely.",
      lv: 0
    },
    {
      d: 'Ivy steps on your foot. She stays there.',
      a: [['Stay put', 1], ['Move your foot'], ['Complain']],
      w: "It's not your foot now.",
      lv: 0
    },
    {
      d: 'Ivy sniffs your pocket.',
      a: [['Hold still', 1], ['Empty your pocket'], ['Tickle her']],
      w: "There was nothing in it. She's checked.",
      lv: 1
    },
    {
      d: "Ivy's beside you, looking the other way.",
      a: [['Say nothing', 1], ['Say hello'], ['Take a photo']],
      w: 'She just happened to be here.',
      lv: 1
    },
    {
      d: 'Ivy nudges your hand. Then she looks away.',
      a: [['Stroke her forehead', 1], ['Laugh'], ['Carry on reading']],
      w: 'Nobody saw that. You saw nothing.',
      lv: 2
    },
    {
      d: 'Ivy puts her chin flat on the ground.',
      a: [['Pick her up'], ['Stroke her forehead', 1], ['Feed her']],
      w: 'You may begin.',
      lv: 2
    },
    {
      d: 'Brenda walks past. Ivy sits up very straight.',
      a: [['Stop stroking', 1], ['Wave at Brenda'], ['Tell Brenda']],
      w: 'You were never stroking her. Agreed.',
      lv: 3
    },
    {
      d: 'Ivy falls over sideways, against your leg.',
      a: [["Don't move", 1], ['Stand up'], ['Cheer']],
      w: "She's decided about you.",
      lv: 3
    },
    {
      d: "Ivy's purring, with her teeth. Quietly.",
      a: [['Carry on', 1], ['Mention it'], ['Stop']],
      w: 'If you mention it, it stops.',
      lv: 4
    }
  ];

  /* ---------- enough of everything, so it does not repeat ---------- */
  D.IVYMOMENTS.push(
    {
      d: "Ivy's pushed her bowl on to your foot.",
      a: [['Say thank you, and wait', 1], ['Fill it to the top'], ['Push it back']],
      w: 'It was a reminder. Not a request.',
      lv: 0
    },
    {
      d: "Ivy sighs. It's a very big sigh.",
      a: [['Sigh too', 1], ["Ask what's wrong"], ['Call the vet']],
      w: 'You understand each other completely.',
      lv: 0
    },
    {
      d: "Ivy's eating very fast, and watching you do nothing.",
      a: [['Carry on doing nothing', 1], ['Tell her to slow down'], ['Take some away']],
      w: "You're good at this.",
      lv: 1
    },
    {
      d: 'You sit down. Ivy gets up, and sits down closer.',
      a: [["Don't mention it", 1], ['Shuffle up as well'], ['Say "I saw that"']],
      w: 'There was a draught.',
      lv: 1
    },
    {
      d: 'Ivy rests one paw on your knee.',
      a: [['Hold very still', 1], ['Shake it'], ['Pat the paw']],
      w: 'It was only there to hold the knee down.',
      lv: 2
    },
    {
      d: "Ivy's brought you your own glove.",
      a: [['Thank her, and put it on', 1], ['Ask where the other one is'], ['Take it off her quickly']],
      w: "You'll get the other one back when she's finished with it.",
      lv: 2
    },
    {
      d: 'Your hand stops moving. Ivy looks at your hand.',
      a: [['Carry on stroking', 1], ['Put it in your pocket'], ['Apologise']],
      w: 'The hand works again. Good.',
      lv: 3
    },
    {
      d: 'Ivy washes your sleeve. Twice.',
      a: [['Say nothing at all', 1], ['Tell everybody'], ['Move your arm']],
      w: "It was dirty. That's the only reason.",
      lv: 3
    },
    {
      d: "Ivy's asleep with her chin on your boot.",
      a: [['Miss your tea', 1], ['Slide it out'], ['Wake her gently']],
      w: "Your tea's gone cold, but your foot's never been warmer.",
      lv: 4
    },
    {
      d: 'Ivy looks at you for a long time.',
      a: [['Look back, and blink slowly', 1], ['Look away'], ['Ask what she wants']],
      w: "She didn't want anything. That's the point.",
      lv: 4
    }
  );
  const RV = {
    early: [
      'Breakfast came early. I pretended not to notice.',
      'On time again. I am suspicious.',
      'You were punctual. There is no medal. Well done.',
      'Hay before eight. This is how it should be.'
    ],
    late: [
      'Breakfast was so late it was lunch.',
      'I had started on the doormat.',
      'I have written down the time. I cannot write, but I have.'
    ],
    none: [
      'The seat next to me was empty. I only noticed because I notice things.',
      'You walked past me eleven times.',
      'I sat in the good spot all day, in case. In case of nothing.',
      'Everybody else got sat with. Everybody.'
    ],
    sat: [
      'You sat. I sat. Nobody said anything silly.',
      'You may come again. I am not saying when.',
      'It was quiet. You were quiet. Good.',
      'You breathe quite loudly. I got used to it.'
    ],
    stroke: [
      'My ears were stroked. This page will be destroyed.',
      'I closed my eyes because of the light.',
      'I leaned on you. You were in the way.',
      'Your hand stopped, so I moved your hand.'
    ],
    home: [
      'Somebody left with a family. They had good coats. I approve.',
      'There was crying at the gate. It was not mine.',
      'They went home in a car. I would not like that. Good for them.',
      'One fewer in the queue for greens.'
    ],
    newbie: [
      'The new one is in the quiet pen. The new one is not quiet.',
      'Somebody arrived in a box. I said nothing. Loudly.',
      'The newcomer looked at me. I let it.',
      'Another one. I give it a week before it has a cushion.'
    ],
    quiet: [
      'I was asleep for most of it.',
      'Nothing to report. I checked.',
      'The wheelbarrow did not move all day. I watched it.',
      'Adequate.'
    ],
    sale: [
      'You sold things all morning. Nothing of mine, I hope.',
      'You smelled of cake. You brought none.',
      'You were gone for hours. I enjoyed the first one.'
    ],
    supper: [
      'Supper had a bottom to the bowl. I saw it.',
      'I finished first. There was no prize.',
      'It was one leaf short. You know which leaf.'
    ],
    team: [
      'Your helpers walk too loudly.',
      'There are a lot of wellingtons about.',
      'A helper filled the water. It was the right sort of water.',
      'I have more staff now. Good.'
    ],
    bond: [
      'Two of them sat next to each other. It will never last. It had better last.',
      'There was chasing. Then there was washing. I looked away.',
      'They are sharing hay. Sharing. Hay.'
    ],
    heal: [
      'The poorly one ate today. I was not worried. I was, briefly.',
      'One of them is on the mend. I supervised from here.',
      'There was medicine. It was not for me. I checked.'
    ],
    rain: [
      'It rained. I hold you responsible.',
      'Wet grass. Unacceptable grass.',
      'I watched the rain from indoors, like a sensible person.'
    ],
    hot: [
      'Too hot. I lay down the long way.',
      'I was a rug today. It was the heat.',
      'The shade was mine. I shared the edge.'
    ],
    cold: [
      'There was frost. I sent you out in it first.',
      'Extra hay, because of the cold. The cold may stay.',
      'My breath made clouds. I ignored them.'
    ],
    full: ['Every pen is full. I can hear all of them chewing.', 'We are full. Nobody has asked me to share. Correct.'],
    bad: [
      'I have never been so disappointed. Since last time.',
      'Things were forgotten. I was nearly one of them.',
      'There will be a meeting.'
    ]
  };
  for (const k in RV) D.REVIEW[k] = [...(D.REVIEW[k] || []), ...RV[k]];

  /* ---------- words ---------- */
  D.TREATS = {
    dandelion: { n: 'A dandelion leaf', d: 'Fine most days' },
    parsley: { n: 'Some parsley', d: 'Fine most days' },
    coriander: { n: 'Some coriander', d: 'Fine most days' },
    basil: { n: 'A basil leaf', d: 'Fine most days' },
    mint: { n: 'A sprig of mint', d: 'Fine most days' },
    carrot: { n: 'A bit of carrot', d: 'Sugary. Now and then', sugar: 1 },
    apple: { n: 'A bit of apple', d: 'Sugary. Now and then', sugar: 1 },
    strawberry: { n: 'Half a strawberry', d: 'Sugary. Now and then', sugar: 1 }
  };
  D.IVYT = {
    yes: [
      'Her chin is down. That means yes.',
      "She's sat down facing you. That's an invitation.",
      'She nudged your hand, then looked round as if somebody else had done it.',
      "She's pretending to wash. She's washed that bit twice.",
      "She's moved over. There's room for one person."
    ],
    no: {
      food: "That's her back. She hasn't had her breakfast.",
      hot: "That's her back. It's too hot for a fuss.",
      sleep: "She was asleep. She'd like to be again.",
      fresh: "There's somebody new here. She's thinking about it.",
      busy: [
        "She's busy. She hasn't said with what.",
        'She got up on the wrong side. It was your side.',
        "She's turned her back. You'll never know why.",
        "She's looking very hard at the wall, so that she doesn't have to look at you."
      ],
      done: "She's had enough of you for one day."
    },
    early: { stroke: 'Not yet. She only came for the leaf.', brush: "She doesn't trust your hands with that yet." },
    fast: ["Slower. She's not a carpet.", "Too fast. She's closed one eye at you."],
    purr: "Her teeth are chattering, very softly. That's a purr.",
    near: "Her ears have moved. That's nearly enough.",
    over: "That was enough. She's told you with her back.",
    flop: "She's flopped on to your foot. Don't mention it.",
    asleep: "She's asleep on your feet. You can't get up now.",
    fluff: "It comes off in clouds. There's a whole other rabbit here.",
    smooth: 'A little fur, and one very smooth rabbit.',
    bored: "She's stopped enjoying this. So have you.",
    brushed: "All done. She's smaller. She doesn't agree.",
    up: "She's stood up, to make sure you've noticed her.",
    took: [
      "Gone. She's checking your other hand.",
      'That took one second. She says she never had it.',
      'She ate it, and then your sleeve, a little.'
    ],
    much: "She took it. She won't want her hay now.",
    banned: 'The vet said no more of that this week.',
    kind: [
      'You left her in peace. She watched you go.',
      'You got up quietly. She opened one eye.',
      "You left it there. She'll remember that."
    ],
    stay: "You sat there. She didn't mind.",
    bye: ["She's gone back to being busy.", "She looks pleased. It'll pass.", 'She was here first. You may come again.']
  };
  D.IVYVET = [
    "She's not hungry. She's full of carrot.",
    'Leaves are fine. Sugary things are a small piece, now and then. None this week, please.'
  ];
  /* ---------- the four flowers by her spot, one for each of her sisters ----------
     One new line a day, and nothing twice until they have all been said.
     when: spring, summer, autumn, winter, rain, snow, hot, goodbye (a rabbit went home today), evening, keith (he helps here), first (the first look).
     beside: Ivy comes and sits with you for this one. lv: how many hearts she needs first */
  D.PLANTED = "You dig four holes. Ivy inspects each one. They'll do, but she'd have gone deeper.";
  D.FLOWERS = [
    { when: 'first', t: "Four flowers, one for each of Ivy's sisters. She likes to sit where she can see them." },
    {
      beside: 1,
      t: "Ivy plonks herself down on your foot and looks at the flowers with you. She doesn't even ask for a treat."
    },
    { beside: 1, t: "You pull a dandelion out from between the flowers. Ivy's eaten it before you've stood up." },
    { t: "One of the flowers has moved an inch to the left. It wasn't you, and Ivy isn't saying." },
    { beside: 1, lv: 2, t: "You tell Ivy the flowers are coming on nicely. She yawns, but she doesn't leave." },
    { beside: 1, lv: 3, t: 'Four flowers. Ivy had four sisters once. She leans on your arm a bit.' },
    {
      when: 'spring',
      t: "There's a new bud on the yellow one. That's the third time today you've come to check on it."
    },
    { when: 'summer', t: "A bee's fallen asleep in the pink one, so you decide the watering can wait." },
    {
      when: 'autumn',
      t: "Everything else in the yard is dropping its leaves, but all four flowers are still out. Ivy's taking the credit."
    },
    { when: 'winter', t: "It's freezing, and all four flowers are still out. They're as stubborn as Ivy." },
    {
      when: 'hot',
      beside: 1,
      t: 'You water the flowers. Ivy sits in the way, gets wet, and makes sure everybody knows whose fault it was.'
    },
    {
      when: 'rain',
      t: "It's pouring, and the flowers love it. Ivy's watching you through the shed window, as if you'd arranged it."
    },
    {
      when: 'snow',
      t: "Somebody's cleared the snow off the flowers. There are big flat footprints all the way round them."
    },
    {
      when: 'goodbye',
      beside: 1,
      t: "A rabbit went home today, so you come and tell the flowers about it. Ivy pretends she isn't listening."
    },
    {
      when: 'evening',
      beside: 1,
      t: "You only came to look at the flowers before bed. Ivy's put her chin on your shoe, so it looks like you're staying."
    },
    { when: 'keith', beside: 1, t: "Keith's put up a sign that says 'Keep off the flowers'. Ivy's sitting on it." }
  ];
  D.HERPLACE = { bed: 'Bed', bowl: 'Bowl', hide: 'Hideout', toy: 'Toy', sign: 'Name sign', rug: 'Rug' };

  /* k, name, cost in pounds, what she makes of it. If it is a present: who from, when, and what is said */
  D.HERS = {
    bed: [
      { k: 'cushion', n: 'Red cushion', c: 0, say: "She's gone back to the red one. It was never about the others." },
      {
        k: 'basket',
        n: 'Wicker basket',
        c: 12,
        say: "She's sat on it. She's looking at the old one. You may take the old one away."
      },
      { k: 'cloud', n: 'Very soft pillow', c: 15, say: "She sank. There was a pause. She's decided she meant to." },
      {
        k: 'straw',
        n: 'Nest of straw',
        gift: 'Mr Oddy',
        if: g => g.beats.farmer,
        tell: 'Mr Oddy has left an armful of straw. "For the big one," he said.',
        say: "She's moved all of it. It was in the wrong place."
      },
      {
        k: 'quilt',
        n: 'Patchwork quilt',
        gift: 'Maureen',
        if: g => g.beats.maureen,
        tell: "Maureen's made Ivy a quilt. It has forty squares. She counted them out loud.",
        say: 'She went round it twice, and sat on the best square. They were all the best square.'
      },
      { k: 'poster', n: 'Four-poster', lux: 1, say: 'The curtains are drawn. You may knock.' }
    ],
    bowl: [
      { k: 'plain', n: 'Plain bowl', c: 0, say: "A bowl. It has a bottom. She's checked." },
      { k: 'stripe', n: 'Blue stripes', c: 5, say: "She hasn't noticed the stripes. She's noticed that it was empty." },
      { k: 'flower', n: 'Painted flowers', c: 6, say: 'She tried one of the flowers first. It was a painting.' },
      { k: 'big', n: 'The big one', c: 8, say: "It holds twice as much. It's empty twice as fast." },
      {
        k: 'china',
        n: 'Best china',
        gift: 'Brenda',
        if: g => g.beats.brenda && g.ivy.lv >= 2,
        tell: "Brenda's given Ivy a china bowl. It has a small crack. Brenda says most of us do.",
        say: "It's much too good for every day. She uses it every day."
      }
    ],
    hide: [
      { k: '', n: 'Nothing yet', c: 0, say: "It's gone. She's sitting where it was." },
      { k: 'box', n: 'Cardboard box', c: 2, say: 'Her name is on it, in felt pen. She feels that settles it.' },
      { k: 'tent', n: 'Striped tent', c: 12, say: "She's in it. You may not come in. There's a flap." },
      {
        k: 'house',
        n: 'Wooden house',
        c: 15,
        say: 'She went in at the front and came out at the back. The builder has been told.'
      },
      {
        k: 'log',
        n: 'Hollow log',
        gift: 'Keith',
        if: g => g.beats.keith && g.day > 16,
        tell: 'Keith has brought Ivy a hollow log. He checked it was hollow by looking at her through it.',
        say: 'She fits. It was close. Nobody said anything.'
      },
      {
        k: 'castle',
        n: 'Cardboard castle',
        gift: 'you',
        if: g => g.stats.made > 3,
        tell: "There were some boxes left over from the stall. They're a castle now.",
        say: "She's taken the castle. Nobody was defending it."
      }
    ],
    toy: [
      { k: '', n: 'Nothing yet', c: 0, say: "You've tidied it away. She's noticed. She notices everything." },
      {
        k: 'cups',
        n: 'Stacking cups',
        c: 5,
        say: 'You stacked them. She knocked them down. You may be doing this for some time.'
      },
      {
        k: 'ball',
        n: 'Willow ball',
        c: 5,
        say: 'She pushed it. It rolled away. She looked at you until you fetched it.'
      },
      { k: 'pins', n: 'Wooden skittles', c: 9, say: "All three, in one go. She didn't look back." },
      { k: 'carrot', n: 'Grass carrot', c: 6, say: 'She ate the top first. She always starts at the top.' }
    ],
    sign: [
      { k: 'tape', n: 'Felt pen on tape', c: 0, say: 'IVY, in felt pen. The Y is a bit squashed.' },
      { k: 'wood', n: 'Wooden sign', c: 6, say: "She can't read. She sat under it as if she could." },
      { k: 'slate', n: 'Slate, in chalk', c: 8, say: 'It says Do Not Argue. Nobody was going to.' },
      {
        k: 'month',
        n: 'Rabbit of the month',
        c: 9,
        if: g => g.ivy.lv >= 3,
        no: 'When she trusts you more',
        say: "Rabbit of the month. It's the same rabbit every month."
      },
      {
        k: 'brass',
        n: 'Brass plate',
        gift: 'the helpers',
        if: g => g.help.length > 1 && g.ch > 1,
        tell: 'The helpers put their coins together. Ivy has a brass plate. It says Manager.',
        say: 'It says Manager. She was doing it anyway.'
      }
    ],
    rug: [
      { k: '', n: 'Bare floor', c: 0, say: 'The floor again. She has opinions about the floor.' },
      { k: 'rag', n: 'Rag rug', c: 8, say: "She dug at one corner for a minute and a half. It's been approved." },
      { k: 'stars', n: 'Night sky', c: 10, say: "She's lying on the stars. All of them." },
      { k: 'meadow', n: 'Daisy rug', c: 10, say: "She tried to eat a daisy. She'll try again tomorrow." },
      {
        k: 'round',
        n: 'Crochet circle',
        gift: 'a neighbour',
        if: g => g.S >= 60,
        tell: 'There was a rug at the gate, with a note: "For the grey one." It\'s just her size. That\'s quite a size.',
        say: "She's sat in the exact middle, to hold it down."
      }
    ]
  };
  D.RIDE = [
    "Ivy's got in. Ivy would like to be taken round.",
    "Ivy's inspecting. Go slowly past the good ones.",
    "She's waved at nobody. She's looked at everybody.",
    "Ivy's decided this is how it should always have been.",
    'Faster, but not over the stones.'
  ];

  /* ---------- the four-poster. At night she sleeps in it, and somebody could tuck her in ---------- */
  D.TUCK = [
    "She let you do the blanket. She's looking at the ceiling, as if it wasn't happening.",
    "Tucked in. She's already kicked one corner out. That's how she likes it.",
    "She's asleep. She's pretending not to be pleased about the curtains.",
    'Goodnight, Ivy.'
  ];

  /* ---------- places to sit with Ivy ---------- */
  D.PLACEIVY = {
    summer: [
      'Her veranda, her cushion, her view. You may have the floor.',
      "She can see every run from up here. This isn't an accident.",
      "There's room for two, if one of them is small. You're not small."
    ],
    winter: [
      'Palm trees, and a warm bench. She has the warm end.',
      "Everything growing in here is safe to eat. She's checking, one leaf at a time.",
      "It could be any month at all in here. She's decided on June."
    ],
    farm: [
      'The fire is lit. Nobody had sat in this room for years.',
      'Everybody who went home is on this wall. Tap one, and remember.',
      "She's chosen her side of the rug. It's the middle."
    ]
  };
})(globalThis.LD);
