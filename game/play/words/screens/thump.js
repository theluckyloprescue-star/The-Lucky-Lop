/* Thump, where everybody posts.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).thump = {
  theLuckyLop: 'The Lucky Lop',
  home: 'Home',
  theRescue: 'the rescue',
  whatsHappening: "What's happening at the rescue?",
  thump: 'Thump',
  thumped: 'Thumped',
  comments: n => (n === 1 ? '1 comment' : `${n} comments`),
  noCommentsYet: 'No comments yet',
  today: 'Today',
  yesterday: 'Yesterday',
  daysAgo: n => `${n} days ago`,
  sharedAPost: 'Shared a post',
  answer: 'What do you say?',
  followers: n => `${n} followers`,
  noPageYet: 'No page yet',
  followersWord: 'Followers',
  newFollowers: n => (n === 1 ? ' One new follower.' : ` ${n} new followers.`),
  stoppedFollowing: n => (n === 1 ? ' Somebody stopped following you.' : ` ${n} people stopped following you.`),
  andMore: n => `And ${n} more`,
  about: 'About',
  rabbitRescue: 'Rabbit rescue',
  haveAnswered: n => (n === 1 ? '1 person has answered your post.' : `${n} people have answered your post.`),
  haveALook: 'Have a look',
  aPhotoOf: n => `A photo of ${n}.`,
  newPost: 'New post'
};
