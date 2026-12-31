export const ASSETS = {
  heroPortrait: '/src/assets/images/elisa_hero_portrait_1798700097435.jpg',
  aboutPortrait: '/src/assets/images/elisa_about_portrait_1798700097637.jpg',
} as const;

export const PLACEHOLDERS = {
  pricePerMeeting: '[PRICE PER MEETING]',
  bookingLink: '[BOOKING LINK]',
  linkedinUrl: '[LINKEDIN URL]',
  contactEmail: '[CONTACT EMAIL]',
  portraitTag: '[PORTRAIT]',
} as const;

export interface JourneyStop {
  index: string;
  id: string;
  title: string;
  channel: string;
  summary: string;
  detailLine: string;
}

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    index: '01',
    id: 'target-list',
    title: 'Target list',
    channel: 'Account research',
    summary: 'Every campaign starts with a tightly scoped list of decision-makers who match your actual buying profile — verified direct dials and active LinkedIn profiles.',
    detailLine: 'No scraped filler · No spray-and-pray',
  },
  {
    index: '02',
    id: 'linkedin-touch',
    title: 'LinkedIn touch',
    channel: 'Warm familiarity',
    summary: 'Short, human LinkedIn touches put your name and point of view in front of the prospect before a phone call ever lands.',
    detailLine: 'Profile visit · Connection note · Concise DM',
  },
  {
    index: '03',
    id: 'cold-call',
    title: 'Cold call',
    channel: 'Direct conversation',
    summary: 'Structured outbound dialing references the exact context from LinkedIn so the conversation opens naturally instead of reading off a rigid script.',
    detailLine: 'Direct dial · Natural opener · Live objection handling',
  },
  {
    index: '04',
    id: 'qualification',
    title: 'Qualification',
    channel: 'Fit confirmation',
    summary: 'Before any invite goes out, we confirm the prospect matches the criteria agreed upfront: role, problem relevance, and genuine willingness to meet.',
    detailLine: 'Role match · Pain confirmed · Mutual time agreed',
  },
  {
    index: '05',
    id: 'booked-slot',
    title: 'Booked slot',
    channel: 'Calendar handoff',
    summary: 'The calendar invite drops straight onto your team’s schedule with call context attached. You only pay when the meeting is booked.',
    detailLine: `Pay per meeting · ${PLACEHOLDERS.pricePerMeeting}`,
  },
];

export interface ProofPlaceholder {
  id: string;
  resultTag: string;
  quote: string;
  attribution: string;
  context: string;
}

export const PROOF_ITEMS: ProofPlaceholder[] = [
  {
    id: 'proof-1',
    resultTag: '[CLIENT RESULT]',
    quote: '[TESTIMONIAL — Add a short verbatim quote from a founder or VP of Sales describing the shift from empty retainers to qualified outbound conversations.]',
    attribution: '[CLIENT NAME · ROLE · COMPANY]',
    context: 'Cold calling + LinkedIn system · Outcome slot reserved',
  },
  {
    id: 'proof-2',
    resultTag: '[CLIENT RESULT]',
    quote: '[TESTIMONIAL — Add a concrete client remark detailing meeting quality, handoff notes, or how quickly the first calls reached the calendar.]',
    attribution: '[CLIENT NAME · ROLE · COMPANY]',
    context: 'Performance model · Outcome slot reserved',
  },
  {
    id: 'proof-3',
    resultTag: '[CLIENT RESULT]',
    quote: '[TESTIMONIAL — Add a third verified customer quote once approved for publication. No invented metrics or logos displayed.]',
    attribution: '[CLIENT NAME · ROLE · COMPANY]',
    context: 'B2B outbound program · Outcome slot reserved',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'qualified-meeting',
    question: 'What counts as a qualified meeting?',
    answer:
      'Before launch, we write down the exact qualification rules together: target company profile, decision-maker titles, and the business problem you solve. A meeting counts only when a prospect matching those rules accepts the invite and agrees to a focused conversation. Pricing per meeting is finalized on the intro call: [PRICE PER MEETING].',
  },
  {
    id: 'no-shows',
    question: 'What happens with no-shows?',
    answer:
      'You should not absorb silent calendars. Before a booked slot happens, prospects receive direct confirmation touchpoints to keep show intent clear. If a prospect misses the call without rescheduling, our active re-booking workflow pursues a new slot — exact billing terms for no-shows and reschedules are spelled out plainly in the agreement before you sign.',
  },
  {
    id: 'setup-time',
    question: 'How long does setup take?',
    answer:
      'Onboarding covers ICP definition, list building and verification, cold call talk tracks, LinkedIn messaging sequences, and calendar routing into your team’s booking flow. The exact launch date depends on list readiness and channel warmup status, and we walk through your realistic start schedule on our first call.',
  },
  {
    id: 'not-for',
    question: 'Who is this not for?',
    answer:
      'Revenue Mate is not a fit if your offer has no proven buyer yet, if you sell very low-ticket products where outbound unit economics do not work, or if your team cannot respond to and run booked sales conversations promptly. It is built for B2B founders and sales leaders who already close deals and need more qualified conversations on the calendar.',
  },
];
