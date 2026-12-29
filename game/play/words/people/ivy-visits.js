/* Ivy turns up. About once a day, when you have just finished something, she comes over to see what you are doing.
   Every line here is about Ivy, so the owner says yes to it before it goes in a game that everybody gets.
   Change anything between the quote marks. {n} is a rabbit you have just been sitting with.
   at: what you have just done. post, beds (digging, sowing or picking), bake, craft, bench (sitting down), bye (somebody has gone home),
       tea, desk (the computer or the phone), round (everybody is fed), home (you have been out), sat (you sat with somebody else),
       guest (a visitor), any (whatever it was)
   d: what you see. s: you sit with her. l: you give her a leaf. c: you carry on with what you were doing
   lv: how many hearts she needs first. when: only when it is true, by the names in js/talk.js. sis: one of the few about her four sisters.
   p: how she is sitting. o: what is there with her */
(D => {
  D.VISITS = [
    /* ---------- the post ---------- */
    {
      at: 'post',
      p: 'loaf',
      o: 'letter',
      d: "Ivy's sitting on the letter you haven't read yet.",
      s: "You read the bits that stick out. It's either from the bank, or from somebody called Frank.",
      l: 'She lifts one foot to take the leaf. You get as far as "Dear Sir or".',
      c: "You'll read it later. It'll be nice and flat by then."
    },
    {
      at: 'post',
      p: 'side',
      o: 'parcel',
      d: "There's a parcel, and Ivy's rubbed her chin on it. So now it's hers.",
      s: "You sit down next to it, and ask if you could have a look some time. She'll think about it.",
      l: "She swaps it for the leaf. You've just bought your own parcel.",
      c: "You open the other one. It's string. Hers was probably the good one."
    },
    {
      at: 'post',
      p: 'munch',
      o: 'book',
      lv: 1,
      d: "The seed catalogue's come, and Ivy's reading it with her teeth.",
      s: "You hold the pages flat for her. She's got as far as the lettuces, and she isn't skipping any.",
      l: 'She looks at the leaf, and she looks at the picture of one, and has them both.',
      c: "You'll have to order from what's left. It's mostly leeks."
    },
    {
      at: 'post',
      p: 'stand',
      o: 'photo',
      lv: 2,
      d: "Somebody's sent you a photo of their rabbit in a bobble hat. Ivy's been looking at it for a long time.",
      s: "You tell her that nobody's ever going to put her in a hat. She stays where she is, to make sure.",
      l: 'She eats the leaf without taking her eyes off the hat.',
      c: "When you come back, the photo's face down."
    },
    {
      at: 'post',
      p: 'front',
      o: 'letter',
      lv: 1,
      d: "There's a thank-you card, and Ivy's standing on it.",
      s: "You read it out to her. She looks at the wall all the way through, but she doesn't go anywhere.",
      l: 'The card gets a green corner. You put it up with the others all the same.',
      c: "There are two big footprints on it now. It looks as if she's signed it."
    },

    /* ---------- the garden ---------- */
    {
      at: 'beds',
      p: 'half',
      o: 'soil',
      d: "You turn round for the watering can, and when you turn back, Ivy's in the hole.",
      s: "You dig another one, and sit down next to her. It's nice and cool down here.",
      l: "She takes it, and stays where she is. You've planted a rabbit.",
      c: "You plant round her. She'll come up in the spring."
    },
    {
      at: 'beds',
      p: 'munch',
      o: 'herb',
      d: "You've put in a whole row of parsley. Ivy's been coming along behind you, taking it out.",
      s: 'You sit down in the parsley with her, and neither of you brings it up.',
      l: "She's already got one. She takes yours as well, to be polite.",
      c: "You get to the end of the row, and so does she. There isn't a row."
    },
    {
      at: 'beds',
      p: 'front',
      lv: 1,
      d: "Ivy's looking at the bed where you put the carrots in. She hasn't stopped looking at it since.",
      s: 'You tell her about waiting. She gives it nearly a minute.',
      l: "It isn't a carrot, and she'd like you to know that she knows. Then she eats it.",
      c: "When you look back, she's leaning forward a bit."
    },
    {
      at: 'beds',
      p: 'front',
      o: 'slug',
      lv: 1,
      d: "There's a slug on the lettuce. Ivy's seen it, and she's waiting for you to do something.",
      s: 'You sit down, and the three of you have a think about it.',
      l: 'She eats hers very slowly, in front of the slug.',
      c: "You leave it to her. They're both still there at teatime, and nobody's blinked."
    },
    {
      at: 'beds',
      p: 'munch',
      d: "You'd put a label on every row. Ivy's eaten the labels.",
      s: 'You sit there together, and try to remember which one was the beetroot.',
      l: 'She has it for pudding.',
      c: "You'll find out what they all are when they come up."
    },
    {
      at: 'beds',
      p: 'stand',
      lv: 2,
      d: "You've got mud on your knees, your elbows and your nose. Ivy hasn't got any on her anywhere.",
      s: 'You sit a little way off, so as not to get any on her. She moves up.',
      l: 'She takes it by the clean end.',
      c: "She goes all the way round the puddle, so that you can see how it's done."
    },
    {
      at: 'beds',
      sis: 1,
      p: 'loaf',
      o: 'seeds',
      lv: 2,
      d: "There are five seeds left in the packet. You've tipped them out, and Ivy's put her foot on the one in the middle.",
      s: "There were five of them once, her and her four sisters. You plant the seeds close together, so that they'll touch.",
      l: 'She eats the leaf, and keeps her foot where it is. You plant the other four round it.',
      c: "You leave them until tomorrow. In the morning nobody's moved them, and she's asleep next to them."
    },

    /* ---------- the kitchen ---------- */
    {
      at: 'bake',
      p: 'stand',
      d: "You smell of cake. Ivy's followed you all the way across the yard, to let you know that she's never been fed.",
      s: "You sit on the step and let her do your sleeves. There's nothing on them for a rabbit, but she checks.",
      l: "It's gone before she's had time to tell you that it isn't cake.",
      c: "She follows you back as well. It's a long way on an empty stomach, and she's making sure you know."
    },
    {
      at: 'bake',
      p: 'front',
      d: "The cakes are cooling on the window ledge. Ivy's sitting underneath, like somebody waiting for a bus.",
      s: "You wait with her. Nothing comes. It's quite companionable.",
      l: 'She has the leaf, and goes back to her stop.',
      c: "She's still there when you come back for the plates. It must be running late."
    },
    {
      at: 'bake',
      p: 'back',
      o: 'cake',
      lv: 1,
      d: "One of them's burnt. You've put it out on the step, and Ivy's come to look at it.",
      s: '"It\'s only the edges," you tell her. She\'s seen the edges.',
      l: "She takes it, and gives the cake one more look, so that you'll know the difference.",
      c: "There's a thump behind you. She's warning the others."
    },
    {
      at: 'bake',
      p: 'munch',
      lv: 1,
      d: 'You dropped a carrot top, and Ivy heard it land from the other side of the yard.',
      s: 'You sit down, and she tells you all about it, mostly by chewing.',
      l: "That's two. She looks at you as if you're finally getting the hang of this.",
      c: "There's a very clean patch where it was."
    },
    {
      at: 'bake',
      p: 'loaf',
      o: 'apron',
      lv: 2,
      d: "Your apron's come off the hook, and Ivy's lying on it. It's not yours any more.",
      s: "You sit on the strings. It's the only bit that's left.",
      l: 'She has it, and wipes her chin on your pocket.',
      c: 'You manage with a tea towel.'
    },

    /* ---------- making things ---------- */
    {
      at: 'craft',
      p: 'loaf',
      o: 'wool',
      d: "You've made something out of wool, and Ivy's decided that it's for sitting on.",
      s: "You sit down and start another one. She waits, in case it's better.",
      l: 'She gets up to take it, and you nearly get the wool back. Nearly.',
      c: "You'll have to call it a cushion. It was going to be a hat."
    },
    {
      at: 'craft',
      p: 'front',
      lv: 2,
      d: "Ivy's got glitter on her. You haven't got any glitter.",
      s: 'You pick it off, a bit at a time. She looks like the night sky, and she lets you do it.',
      l: "Now there's glitter on the leaf, so you've got to take it back. That goes down very badly.",
      c: "You get as far as the gate, and then you go back and pick it all off. You couldn't leave her twinkling."
    },
    {
      at: 'craft',
      p: 'side',
      o: 'brush',
      d: "You're a paintbrush short. Ivy's got it in her teeth, sideways, like a pirate.",
      s: 'You ask for it nicely, and sit there while she thinks about it.',
      l: "It's a straight swap. She lets go first, and you're both very professional about it.",
      c: "You use your finger. It comes out better, so now she'll want paying."
    },
    {
      at: 'craft',
      p: 'loaf',
      o: 'letter',
      lv: 2,
      d: "Ivy's sitting on the knitting pattern, and you're only halfway up the sleeve.",
      s: "You do the rest from memory. It's got three arms, but it's been a lovely afternoon.",
      l: 'She lifts her chin to take it, and you get one more line. It says "repeat".',
      c: "You carry on without it. It's going to be a scarf."
    },

    /* ---------- sitting down ---------- */
    {
      at: 'bench',
      p: 'back',
      d: "You've only just sat down. Ivy's come over, to sit with her back to you.",
      s: 'You turn round as well. You sit there back to back, like a pair of bookends.',
      l: "The back doesn't move. A mouth comes round the side.",
      c: "You get up. She's got the whole place to herself now, which is what she was after."
    },
    {
      at: 'bench',
      p: 'loaf',
      o: 'coat',
      lv: 1,
      d: "You took your coat off for two minutes, and Ivy's lying on it.",
      s: "You're allowed a sleeve. It's a good sleeve.",
      l: "She rolls over to eat it, and now she's got the pockets as well.",
      c: "You're not cold. You tell yourself that all the way across the yard."
    },
    {
      at: 'bench',
      p: 'front',
      lv: 1,
      when: 'dry',
      d: "There's a cloud that looks just like a rabbit. Ivy's looking the other way.",
      s: 'You point at it, and she looks at your finger. It was a really good cloud.',
      l: "By the time she's finished, it's a boot.",
      c: "You'll tell her about it later. She'd rather have had a leaf."
    },
    {
      at: 'bench',
      p: 'nap',
      lv: 2,
      d: "Ivy's half asleep. She's breathing very slowly, and you've just noticed that you're doing it too.",
      s: "There's something that needs doing. It'll still need doing in ten minutes.",
      l: 'An eye opens, the leaf goes in, and the eye shuts.',
      c: "You go quietly. She lets you think that she didn't notice."
    },
    {
      at: 'bench',
      p: 'nap',
      lv: 1,
      when: 'growing',
      d: "There's a bee on Ivy's ear. Neither of them seems bothered.",
      s: 'The three of you have a nice sit-down.',
      l: "The bee wants to know what that is as well. Ivy's quicker.",
      c: "When you look back, the bee's asleep, and Ivy's keeping very still on purpose."
    },
    {
      at: 'bench',
      p: 'flop',
      lv: 3,
      d: "Ivy's flopped over sideways, and she's landed on your foot.",
      s: "You'd been planning to get up at some point. That was before.",
      l: "She eats it lying down. It goes in at the side, and she doesn't lift her head.",
      c: "You slide your foot out, a bit at a time. She waits until it's nearly free, and rolls on to the other one."
    },
    {
      at: 'bench',
      sis: 1,
      p: 'loaf',
      o: 'rug',
      lv: 2,
      d: "You've brought a blanket out. Ivy could lie anywhere on it, and she's picked the edge.",
      s: 'There used to be five of them on one blanket. You lie down, and take up as much room as you can.',
      l: 'She has it, and goes back to her edge. It was always her bit.',
      c: 'You fold the spare half over her. She lets it stay there.'
    },
    {
      at: 'bench',
      sis: 1,
      p: 'nap',
      lv: 4,
      d: "Ivy's asleep on your feet. Her nose is going, and one of her back legs is running.",
      s: "You like to think that all five of them are in it, wherever it is, and that she's winning.",
      l: "You put it down where she'll find it. It's gone when you look, and she hasn't woken up.",
      c: "You'd have to wake her up, so you don't. Nothing was that important."
    },

    /* ---------- somebody has gone home ---------- */
    {
      at: 'bye',
      p: 'back',
      d: "The car's gone, and you're still waving. Ivy's come to sit where she can see the lane.",
      s: "You sit down on the path, the two of you, until you can't hear the engine.",
      l: "She has it, and she doesn't look round for another one. It's that sort of day.",
      c: 'She goes on ahead of you, as if you might not know the way back.'
    },
    {
      at: 'bye',
      p: 'side',
      d: "There's an empty run now, and Ivy's been in to check it.",
      s: 'You sit in there together for a minute. It still smells of somebody who liked you.',
      l: "She takes it in there to eat, so that it isn't quite so empty.",
      c: "She does all four corners again. It'll do for the next one, she thinks."
    },
    {
      at: 'bye',
      p: 'back',
      lv: 2,
      d: "You've got something in your eye. Ivy's having a good look at the gate, so as not to stare.",
      s: "You sit there with the thing in your eye. She doesn't say anything, and she leans a bit.",
      l: 'She lets you hold the other end of it for a second.',
      c: "You get on with the sweeping. She sits wherever you've just swept."
    },
    {
      at: 'bye',
      p: 'stand',
      lv: 1,
      d: "Ivy's watching the car go down the lane. She hasn't blinked.",
      s: "\"They'll be all right,\" you say. You're not sure which of you you're telling.",
      l: "She chews it, and watches the lane. It's the slowest you've ever seen her eat.",
      c: "She's still there when you lock up, so you lock up round her."
    },
    {
      at: 'bye',
      p: 'loaf',
      o: 'carrier',
      lv: 1,
      d: "The spare carrier's out on the path. Ivy's got in it, to see what all the fuss is about.",
      s: 'You sit down by the little door. "You\'re not going anywhere," you tell her. She knew that.',
      l: 'You post it in through the door. She might have to live in there now.',
      c: "She lets herself out. It's nothing special, she's decided."
    },
    {
      at: 'bye',
      p: 'half',
      o: 'coat',
      lv: 2,
      d: "It's gone very quiet. Ivy's come and sat on the end of your coat, so that you can't go anywhere.",
      s: "You weren't going to. You tell her so, and she stays put, in case you're lying.",
      l: "She has the leaf, but she doesn't get off the coat.",
      c: "You have to take the coat off to get away. She's still sitting on it when you come back for it."
    },
    {
      at: 'bye',
      p: 'happy',
      lv: 3,
      d: "That's one more gone to a good home. Ivy's doing a lap of the yard. It's quite a slow lap.",
      s: 'You sit down and clap. She stops, so that you know she was only stretching her legs.',
      l: 'She takes it on the way past, like somebody running a marathon.',
      c: "She does another one when you've gone in. You can see her from the window."
    },
    {
      at: 'bye',
      sis: 1,
      p: 'loaf',
      lv: 2,
      when: 'twobye',
      d: 'You watched them go, squashed up in one corner of the carrier, with all that room. Ivy watched them too.',
      s: "She had four sisters, so she knows all about one corner. You budge up until there's no room at all.",
      l: 'She leaves a bit of it, by the gate. She never leaves anything.',
      c: "She comes after you, close enough to trip you up. You don't mind."
    },

    /* ---------- a cup of tea ---------- */
    {
      at: 'tea',
      p: 'front',
      o: 'mug',
      d: "You've made a cup of tea. Ivy's watching every mouthful, like somebody counting.",
      s: 'You drink it slowly. She gets to eleven.',
      l: "She has hers, and you have yours. It's the nearest thing to a tea party that you'll get.",
      c: 'You take the mug with you, so she comes as well.'
    },
    {
      at: 'tea',
      p: 'loaf',
      o: 'mug',
      lv: 1,
      d: "Your tea's on the floor, and Ivy's sitting next to it. She's keeping an eye on it for you.",
      s: "You sit on the other side. It's the best guarded cup of tea in the county.",
      l: 'She goes off duty to eat it. It takes her about a second and a half.',
      c: "You forget all about it, and she doesn't. It's stone cold, and nobody's touched it."
    },
    {
      at: 'tea',
      p: 'side',
      o: 'spoon',
      d: "You've dropped the teaspoon. Ivy looks at the spoon, and then at you, and then at the spoon.",
      s: "You leave it where it is, and sit down. You'll both feel better if nobody mentions it.",
      l: "It's a much better thing to drop, she thinks. You should have started with that.",
      c: 'You pick it up. It takes you two goes, and she sees them both.'
    },

    /* ---------- the computer and the phone ---------- */
    {
      at: 'desk',
      p: 'front',
      d: "You look up from the desk. Ivy's sitting right there, and she's been there for a while.",
      s: 'You sit down on the floor. She doesn\'t say "at last", but she\'s got a very good face for it.',
      l: 'She eats it looking at the screen. She thinks that you could have worded it better.',
      c: 'You do one more email. You can feel her reading it.'
    },
    {
      at: 'desk',
      p: 'loaf',
      o: 'box',
      lv: 1,
      d: "The internet's gone off. Ivy's sitting on the box that it comes out of, because it's warm.",
      s: 'You sit on the floor with her, and have a nice time without it.',
      l: "She gets off to take it, and the light comes back on. You've got four messages, and they can all wait.",
      c: "You try turning it off and on again. You can't turn Ivy off."
    },
    {
      at: 'desk',
      p: 'half',
      d: "That went on for a long time. Ivy sat through the whole of it, and she'd like a word.",
      s: 'You tell her what it was about. She was there, but she lets you finish.',
      l: "She eats it in the peace and quiet. She'd been looking forward to that.",
      c: "There's one more thing to do. She goes and sits on the notepad."
    },
    {
      at: 'desk',
      p: 'loaf',
      o: 'papers',
      lv: 1,
      d: "Ivy's been filing. There's one pile, and it's under her.",
      s: 'You ask her for the gas bill. She shuffles round a bit, and there it is.',
      l: 'She thinks that ought to come out of petty cash.',
      c: "You'll find it when you need it. It'll be the warm one."
    },
    {
      at: 'desk',
      p: 'nap',
      lv: 2,
      d: "You've been at that desk for so long that Ivy's fallen asleep against the chair.",
      s: 'You sit down on the floor next to her, and add it all up again in your head. It still comes to the same.',
      l: 'Her nose wakes up, and has the leaf, and goes back to sleep.',
      c: "You can't get the chair out. You do the sums again."
    },
    {
      at: 'desk',
      p: 'back',
      d: "You told Ivy that you'd be five minutes. That was half an hour ago.",
      s: "You say that you're sorry. She looks at the clock for a bit, so that it sinks in.",
      l: "It isn't about leaves, she'd like you to know. She has it while she's telling you.",
      c: '"Five minutes," you tell her. She\'s heard that one.'
    },

    /* ---------- everybody is fed ---------- */
    {
      at: 'round',
      p: 'front',
      o: 'bucket',
      d: "Everybody's been fed. Ivy's finished hers, and she's come to ask about everybody else's.",
      s: "You tell her who's had what. She listens to every word, with her eyes on the bucket.",
      l: "That wasn't seconds, she'd like to make clear. That was a leaf.",
      c: 'She does the whole round with you, and has a look in every bowl.'
    },
    {
      at: 'round',
      p: 'front',
      lv: 1,
      d: "Ivy's got a bit of hay on her head, and she doesn't know.",
      s: "You don't say anything. You do smile, and she looks behind her to see what's funny.",
      l: "Now she's got a bit of that on her head as well.",
      c: "It's still there at teatime. Nobody's liked to say."
    },
    {
      at: 'round',
      p: 'loaf',
      o: 'bale',
      d: "The new bale's got Ivy on top of it, like a flag on a hill.",
      s: 'You get up there next to her. You can see the whole yard, and you can see why she does it.',
      l: 'You have to pass it up to her. It feels like paying a toll.',
      c: 'You take the hay out from underneath. She comes down quite slowly, like a lift.'
    },
    {
      at: 'round',
      p: 'munch',
      o: 'bowl',
      lv: 1,
      d: "You've filled all the water bowls. Ivy's come round after you, and had a sip out of every one.",
      s: 'You sit down, and wait to hear. You think that she liked the one by the shed.',
      l: 'She washes it down with number four.',
      c: 'You fill them all up again. She starts at the beginning.'
    },
    {
      at: 'round',
      p: 'stand',
      o: 'broom',
      d: "You've just swept the path. Ivy's walking down the middle of it with muddy feet, and she isn't hurrying.",
      s: 'You sit on the step and watch. She turns round at the end, and comes back.',
      l: 'You put it down on the grass for her. She goes round by the path.',
      c: 'You sweep it again. She was only testing it.'
    },
    {
      at: 'round',
      p: 'back',
      lv: 2,
      d: "There's a gap in the hedge, about as big as your fist. Ivy's sitting in front of it, in case it gets any ideas.",
      s: 'You sit there as well. Nothing gets past the pair of you for ten whole minutes.',
      l: 'She eats it without turning round.',
      c: "You go and get some wire. She watches you do it, and she checks it when you've gone."
    },
    {
      at: 'round',
      p: 'wash',
      lv: 1,
      d: "Ivy's having a wash. She's been on the same ear since you started the round.",
      s: "You sit down, and she gets on to the other ear. She'd only been waiting for somebody to watch.",
      l: 'She stops for it, and goes back to the beginning.',
      c: "She's still on that ear when you come back. It must be a very clean ear."
    },
    {
      at: 'round',
      sis: 1,
      p: 'front',
      o: 'herb',
      lv: 2,
      d: "You've counted the greens out wrong. There are five leaves in front of Ivy, all in a row.",
      s: 'She has one, and looks at the other four. There used to be a sister for each of those. You sit with her, and after a bit she has them all.',
      l: "That's six. She has a look at them all, and starts at this end.",
      c: "They've gone when you come back, but she's still sitting there."
    },

    /* ---------- you have been out ---------- */
    {
      at: 'home',
      p: 'back',
      d: "You've been gone a couple of hours. Ivy's got her back to the gate.",
      s: 'You sit down behind her, and wait. An ear comes round first.',
      l: 'She takes it over her shoulder, like somebody signing for a parcel.',
      c: "You say hello to everybody else first. When you turn round, she's lying right where you'd trip over her."
    },
    {
      at: 'home',
      p: 'front',
      lv: 1,
      d: "You smell of somewhere else. Ivy's doing your boots first, and then she'll want to see your sleeves.",
      s: "She does both arms and one knee. She knows just where you've been, and who with.",
      l: 'It smells of somewhere else as well. She eats it, but she wants it looked into.',
      c: 'She follows you round, sniffing, until you smell of here again.'
    },
    {
      at: 'home',
      p: 'loaf',
      o: 'hay',
      lv: 1,
      d: "Ivy was in charge while you were out. There's hay on the step, hay in the postbox, and a very good nest in your spare hat.",
      s: "You sit down in the middle of it. You've got to admit that it's an improvement.",
      l: "That'll be her wages.",
      c: 'You put it all back how it was. She waits, and then she puts it all back how it was.'
    },
    {
      at: 'home',
      p: 'side',
      lv: 2,
      d: 'You could see two ears behind the gate post, all the way up the lane. They went down when you looked.',
      s: "You sit on the step, and she comes out from behind the post as if she'd only been passing.",
      l: "She comes out for that. She hadn't been waiting, and you can't prove it.",
      c: "You walk past without looking. She'd have liked you to look."
    },
    {
      at: 'home',
      p: 'happy',
      lv: 3,
      d: "You're back, and Ivy's run all the way to the gate. She's pretending that she was going there anyway.",
      s: "You sit down where you are, with your coat still on. She gets as much of herself on your lap as she can. It's the front half.",
      l: 'She forgets to pretend for a second, and leans on you while she eats it.',
      c: "You walk in together. She's a bit out of breath, and you don't mention it."
    },

    /* ---------- you sat with somebody else ---------- */
    {
      at: 'sat',
      p: 'back',
      d: "You've been sitting with {n} for half an hour. Ivy saw.",
      s: "You sit with her as well. She makes sure that it's just as long, and then a bit over.",
      l: "It's a nice leaf. It isn't half an hour, though, is it?",
      c: "She doesn't mind. She tells you so all afternoon, from the middle of every doorway."
    },
    {
      at: 'sat',
      p: 'side',
      lv: 2,
      d: "There's some of {n}'s fur on your jumper. Ivy's found it, and she's rubbing her chin on the same place.",
      s: "You hold your arm out for her. By the time she's finished, it's her jumper.",
      l: 'She stops for that, and goes straight back to your elbow.',
      c: "You go and change your jumper. She's lying on it by teatime."
    },
    {
      at: 'sat',
      p: 'front',
      lv: 2,
      d: "{n} got a stroke. Ivy's put her head where your hand's going to be.",
      s: 'You do her forehead, and then both ears. She was only resting it there.',
      l: 'She moves your hand, has the leaf, and puts her head back.',
      c: "You're in a hurry. She leaves her head there for a bit, in case you're not."
    },
    {
      at: 'sat',
      p: 'loaf',
      lv: 1,
      d: "{n} trusts you a bit more today. Ivy's sitting there as if she'd had nothing to do with it.",
      s: '"Did you have a word?" you ask her. She looks at the sky.',
      l: "That'll be her commission.",
      c: 'You say thank you over your shoulder, just in case. One ear goes up.'
    },

    /* ---------- a visitor ---------- */
    {
      at: 'guest',
      p: 'front',
      d: "That's the ninth person this week who's said \"Isn't she big?\" Ivy's been counting.",
      s: '"You\'re just the right size," you tell her. She knew that, but she moves up.',
      l: 'She has it in one go, to make her point.',
      c: 'The next one says "Isn\'t she lovely?" She walks past them twice, in case they\'d like to say it again.'
    },
    {
      at: 'guest',
      p: 'side',
      lv: 1,
      d: "Ivy's been sitting by the gate, looking at everybody's shoes as they come in.",
      s: "You sit down and do it with her. You give the brown ones a seven. She's got her doubts about the laces.",
      l: 'She eats it without taking her eyes off a pair of sandals.',
      c: 'Somebody stops in the lane, looks at Ivy, and goes home to change.'
    },
    {
      at: 'guest',
      p: 'loaf',
      o: 'brolly',
      lv: 1,
      d: "Somebody's gone off without their umbrella. It's lying open on the path, and Ivy's moved in underneath.",
      s: "There's room for your head and one arm. You both look out at the yard.",
      l: "You pass it in under the edge. It's like room service.",
      c: "They come back for it. They look at Ivy, and say that it's only an old one."
    },

    /* ---------- the weather, and the time of day ---------- */
    {
      at: 'any',
      in: 'office',
      p: 'back',
      door: 1,
      when: 'rain',
      d: "It's tipping it down. Ivy's sitting in the doorway, so that you can't go out in it.",
      s: "You didn't want to go out in it. You tell her that she's very wise.",
      l: "She doesn't get up. She eats it in the doorway, and now it's her dining room.",
      c: "You step over her, and get soaked. When you come back, she's on the only dry bit of mat."
    },
    {
      at: 'any',
      in: 'yard',
      p: 'stand',
      when: 'snow',
      d: "It's snowed. Ivy's looking at it as if somebody ought to come and tidy it up.",
      s: 'You sit on the step together, and nobody goes first.',
      l: 'You put it down on the snow. She looks at the leaf, and then at you, until you go and fetch it back.',
      c: "There's one set of big footprints going out, and they come straight back in."
    },
    {
      at: 'any',
      in: 'yard',
      p: 'flop',
      when: 'hot',
      d: "It's too hot. Ivy's found the only bit of shade, and it isn't quite long enough for her.",
      s: "You sit so that your shadow covers her back end. You're there for ten minutes, and you don't get thanked.",
      l: "She eats it lying down. She isn't getting up for anybody.",
      c: 'You bring her a bottle of ice in a towel. She was just about to ask.'
    },
    {
      at: 'any',
      in: 'yard',
      p: 'loaf',
      when: 'frost',
      lv: 1,
      d: "It's freezing. Ivy's breath's coming out in clouds, and she keeps looking round to see who's doing it.",
      s: "You do some as well. Yours are bigger, and she doesn't care for that.",
      l: "You'd had it in your pocket, to keep it warm. She doesn't say anything, but she's noticed.",
      c: 'She follows you in, lies down by the heater, and thinks no more about it.'
    },
    {
      at: 'any',
      in: 'yard',
      p: 'half',
      o: 'leaves',
      when: 'autumn',
      d: "You'd raked all the leaves into a pile. There's a noise coming out of it, and it's got ears.",
      s: "You get in as well. It's the best ten minutes of the whole autumn.",
      l: 'There are about four thousand leaves in there, and she takes yours.',
      c: "You rake round the outside. You'll do the middle when she's finished with it."
    },
    {
      at: 'any',
      p: 'front',
      when: 'dusk',
      lv: 1,
      d: "It's getting dark. Ivy's yawning at you, and she's making sure that you can see all her teeth.",
      s: 'You yawn back. That sets her off again, and you could be here all night.',
      l: "She has it for supper. She's already had supper.",
      c: "You say that you've only got one more job. She sits down, and yawns until you've done it."
    },
    {
      at: 'any',
      in: 'yard',
      p: 'happy',
      when: 'spring',
      lv: 2,
      d: "It's the first properly warm day. Ivy's found the sunny bit of wall, and she's stretched out all the way along it.",
      s: "There's about a foot of it left. You sit on that, and it's plenty.",
      l: 'She eats it with her eyes shut, facing the sun.',
      c: "You say that you'll come back when you've finished. By then the sun's gone in, and she gives you a look."
    },
    {
      at: 'any',
      sis: 1,
      p: 'wash',
      when: 'dusk',
      lv: 3,
      d: "Ivy's washing one of your fingers. She's very thorough, and she does behind the nail.",
      s: "Somebody taught her that. There were five of them to get through, so they'd have had a rota.",
      l: "She stops for the leaf, and goes back to the same finger. She hadn't finished.",
      c: "You've got one very clean finger for the rest of the day. You keep looking at it."
    }
  ];
})(globalThis.LD);
