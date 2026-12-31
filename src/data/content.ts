export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/elisa-marten-26102518a/',
  podcast: 'https://www.buzzsprout.com/2017171/episodes/19643753-start-a-business-with-just-a-skill-land-your-first-client-ft-elisa-marten-founder-revenue-mate',
};

export const NAV = [
  ['how', 'How it works'],
  ['call', 'Hear a call'],
  ['pay', 'What you pay'],
  ['elisa', 'Elisa'],
] as const;

/** Example rows, marked as examples on the page. */
export const LIST: [string, string, boolean][] = [
  ['VP of Sales', 'Software, 120 people', true],
  ['Marketing intern', 'Software, 120 people', false],
  ['Founder', 'Logistics, 40 people', true],
  ['Head of Sales', 'Out of your region', false],
  ['Chief Revenue Officer', 'Fintech, 300 people', true],
];

export interface Beat {
  say: string;
  replies?: [string, string][];
  end?: 'booked' | 'passed';
}

/** A sample cold call. The visitor plays Jordan, a head of sales. */
export const CALL: Record<string, Beat> = {
  start: {
    say: 'Hi Jordan, it’s Sam from Revenue Mate. We haven’t spoken before. Can I take thirty seconds to say why I called?',
    replies: [['I’m in the middle of something.', 'busy'], ['Not interested.', 'no'], ['Go on. Thirty seconds.', 'pitch']],
  },
  busy: {
    say: 'Fair, bad timing. I can give you the one-line version now, or call Thursday morning. Which is easier?',
    replies: [['Give me the one line.', 'pitch'], ['Thursday morning.', 'later']],
  },
  no: {
    say: 'That’s fair, you don’t know what it is yet. One question and I’ll go. Do your reps have to find their own meetings right now?',
    replies: [['Yes, and it’s slow.', 'pitch'], ['No, we’re covered.', 'pass']],
  },
  pitch: {
    say: 'We do the calling and the LinkedIn messages, so your reps spend their day talking to people who already agreed to meet.',
    replies: [['Just send me an email.', 'email'], ['What does it cost?', 'cost']],
  },
  email: {
    say: 'Happy to. So it isn’t one more email you delete, what would it need to answer?',
    replies: [['What it costs.', 'cost'], ['Whether it works in my market.', 'fit']],
  },
  cost: {
    say: 'You pay for each meeting we book. Want to look at your market together for fifteen minutes and see if it adds up?',
    replies: [['Sure. Thursday at ten.', 'booked'], ['Not right now.', 'pass']],
  },
  fit: {
    say: 'Good question, and I’d rather check than guess. Fifteen minutes on Thursday, and I’ll tell you if it doesn’t.',
    replies: [['Okay, Thursday at ten.', 'booked'], ['Not right now.', 'pass']],
  },
  later: { say: 'Thursday it is. I’ll send an invite for ten so it’s in your calendar. Speak then.', end: 'booked' },
  booked: { say: 'Thursday at ten. The invite is on its way. Thanks, Jordan.', end: 'booked' },
  pass: { say: 'Understood. Thanks for being straight with me, Jordan. Have a good one.', end: 'passed' },
};

export const FAQ = [
  ['What counts as a qualified meeting?', 'You agree the rules before the first call: which companies, which job titles, and which problem you solve. A meeting counts when someone who fits those rules accepts a time.'],
  ['What about no-shows?', 'Prospects get a reminder before the meeting. If someone misses it, the team tries to rebook. How no-shows are billed is written into the agreement before you sign.'],
  ['How long does setup take?', 'Setup covers your ideal customer, the prospect list, the call script, the LinkedIn messages and your calendar link. You get a start date on the first call.'],
  ['Who is it not for?', 'Teams with no proven buyer yet, very low-priced products, or teams that can’t take the meetings once they’re booked.'],
];
