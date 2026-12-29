/* Denise, who sells clothes out of a van at the gate on a Wednesday. It used to be an ice-cream van, and it hasn't got over it.
   Change anything between the quote marks. {y} is your name, {w} is the thing you're looking at ("raincoat").
     first    what she says the first time she turns up
     hello    what she says after that. Each one's used before any of them come round again. if: only then
     cheap    why one thing on the rail costs less this week
     on       what she thinks when you try something on, by the thing. any: for the rest. She only ever tells the truth
     sold     when you buy something
     short    when you haven't got the money
     bye      when you go without buying anything
     bare     when there's nothing left on the rail that you haven't already got
   {that}, {it} and {It} turn into "those", "them" and "They" for wellies and trousers */
(D => {
  D.PEOPLE.denise = {
    n: 'Denise',
    me: {
      sex: 'f',
      skin: 'b',
      hair: 'auburn',
      style: 'bob',
      on: { top: 'check:teal', legs: 'jeans:denim', feet: 'boots:brown', head: '', neck: 'hankie:mustard' }
    }
  };
  D.DENISE = {
    first: [
      "You're the rabbit people. I'm Denise. I do clothes. I park here on a Wednesday now, if that's all right.",
      "It's got to be all right, really. I've put the handbrake on."
    ],
    hello: [
      'Have a look. Touch what you like. The sizes are a mystery to me as well.',
      "It used to be an ice-cream van, this. It still plays the tune when I turn left, so I've started going right.",
      "I had a little lad follow me for half a mile this morning. He wanted a cone. He's gone home with a scarf.",
      "I can tell anybody's size from thirty feet. It's a gift. My husband says it's a reason I don't get asked to parties.",
      "There's another van round here, and he sells real ice cream. We don't speak.",
      "I only sell what I'd wear. It does mean there are a lot of pockets.",
      "If you can't see it, ask. If I can't see it, it's under the freezer.",
      "The rail's new. The last one rolled off down a hill in Matlock, with nine coats on it. It looked like a bus queue.",
      'Everything on that side is new, and everything on this side has been out in the sun a bit.',
      "I'll be honest with you. I'm always honest with people. It's why I've got a van, and not a shop.",
      "I did think about a card machine, but he'd have to sit where I sit.",
      "My sister does curtains. We don't talk about it. We've got very different views on beige.",
      "You look like you've been stood in a field. That's not a comment. I sell for that.",
      "I had the hatch open on the bypass. I've got a lot fewer hats now, and somebody's got a lot more.",
      { if: 'rain', t: "Come under the hatch, or you'll drip on the cords. They never forgive you." },
      { if: 'rain', t: "I've sold nine coats since breakfast. I love rain. I'd never say so in front of a farmer." },
      { if: 'hot', t: "I've had four people ask me for a ninety-nine already. I might just get some." },
      { if: 'hot', t: "I've got the fridge on for myself. If you're quick, you can put your head in it." },
      { if: 'snow', t: "I came down your lane sideways. I'm here now, so buy a hat." },
      { if: 'frost', t: "The handbrake's frozen on. I live here now. What size are you?" },
      { if: 'spring', t: "Everybody wants shorts today, and it'll snow tomorrow. I've brought coats as well." },
      { if: 'autumn', t: "I've got scarves in. You've got till about Thursday before you'll need one." },
      { if: 'winter', t: "It's that dark in the mornings, I put on two left boots. I only noticed on the pedals." },
      { if: 'dry', t: "Look at this weather. You could dry a coat in that. You couldn't sell one." }
    ],
    cheap: [
      "{It} got left in the window, so one side's shyer than the other",
      "There's a mark on the inside. Nobody's going to see it but you",
      'I sat on {it}, on the way here',
      'I ordered one, and they sent me forty',
      'A lad had a choc ice near {it}. You can hardly tell',
      '{It} blew off in Bakewell, and I went back for {it}',
      'My husband says nobody will buy {it}. Prove him wrong'
    ],
    on: {
      jumper: ["That's you, that is. That's a jumper you'll get told off for wearing at a wedding."],
      check: ["Ooh, that's good on you. You look like you've just mended something."],
      wax: ["That'll outlive the pair of us. Leave it to somebody nice."],
      mac: ["You'll be dry. People will hear you coming, but you'll be dry."],
      work: ["They're good, they are. I've got a pair. I've still not found all the pockets."],
      cords: ["They suit you. Go for a little walk. Hear that? That's quality."],
      shorts: ["You've got the knees for it. Not everybody has. I've had to tell people."],
      skirt: ["That hangs lovely on you. And it's got pockets. I'll not go on about it. It's got pockets."],
      wellies: ["Good colour on you. They come up big, so you can get two pairs of socks in, or a sandwich."],
      boots: ["Them's proper boots. Your feet will write to me."],
      flat: ["That's taken forty years off me, just looking at you. You look like my grandad. He was gorgeous."],
      straw: ["Very elegant. Don't bend down near a rabbit."],
      headscarf: ["You look like you're about to win something in an open-top car."],
      scarf: ["Wrap it round again. And again. There. I could post you."],
      hankie: ["That's just finished you off nicely. You looked a bit unfinished, before."],
      loud: ["No. I mean, yes, if you want people to stand back."],
      any: [
        "I'd wear {that}. I have worn {that}, as it goes, but I've had a wash since.",
        "Turn round. No, the other way. Yes. It's good from there.",
        "A bit serious on you, {that}. Try {it} with your shoulders down.",
        "That's a yes from me, and I'm hard to please. Ask my husband.",
        "Not my favourite on you, {that}. I've been wrong before, mind. I was wrong in 1998.",
        "{That} could've been waiting for you. I say that a lot. I don't always mean it.",
        "My sister would say you look like a cushion. That's why we don't ask my sister.",
        'Ooh. No, that was a good ooh. The bad one goes down at the end.',
        "You've gone all upright. That's how you know. Nobody stands up straight in a bad one.",
        "Pretend you're mucking out. Go on. There, see? You weren't even thinking about {it}.",
        "It's a yes, but I'd say yes to most things today. I've had two choc ices.",
        "That colour's doing something for your face. I don't know what, but it's working hard.",
        "I sold the same to a vicar last week, and he hasn't brought {it} back.",
        "It isn't a wow. It's a fine. You want something fine, for when it's raining."
      ]
    },
    sold: [
      "Sold. Wear {it} in good health, and don't let anything chew {it}.",
      "Lovely. Do you want a bag? I've only got cones.",
      "That's a good home for {it}. You'd know all about that.",
      "I knew you'd have {that}. I nearly put your name on {it}.",
      "Done. No refunds, but you can come and tell me about it.",
      "Smashing. That's my diesel paid for. I can go home now."
    ],
    short: [
      "It'll keep, flower. I never sell the good ones to anybody else. I just tell them I have.",
      "Don't you spend the hay money on {it}. I'll fetch {it} round again another week.",
      "You're a bit short. It happens. Come back when the hay's paid for."
    ],
    bye: [
      'See you Wednesday, then.',
      "No? You're very strong-minded. I'll wear you down.",
      "That's all right. It's nice to have somebody to be parked next to."
    ],
    bare: [
      "You've got the lot. I've never had that before. I'll have to buy some more, or you'll have to sell me some."
    ]
  };
})(globalThis.LD);
