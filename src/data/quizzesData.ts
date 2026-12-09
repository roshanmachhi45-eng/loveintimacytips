export interface QuizOption {
  text: string;
  points: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizResult {
  minScore: number;
  maxScore: number;
  badge: string;
  title: string;
  summary: string;
  tips: string[];
}

export interface QuizConfig {
  id: string;
  slug: string;
  title: string;
  badge: string;
  subtitle: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    canonical: string;
  };
  pdfOffer: {
    title: string;
    description: string;
    price: string;
    ctaText: string;
    link: string;
  };
  questions: QuizQuestion[];
  results: QuizResult[];
}

export const QUIZZES_DATA: Record<string, QuizConfig> = {
  situationship: {
    id: 'situationship',
    slug: 'situationship-quiz',
    title: 'Am I in a Situationship? Quiz',
    badge: '2-Min Psychology Test',
    subtitle:
      'Answer 10 honest questions about communication, exclusivity, and future plans to uncover where your relationship truly stands.',
    seo: {
      metaTitle: 'Am I in a Situationship? Quiz (2-Min Psychology Test) | Loveons',
      metaDescription:
        'Not sure if you are dating or stuck in a situationship? Take our free 10-question psychology quiz to get an instant clarity score and actionable relationship advice.',
      canonical: 'https://loveons.com',
    },
    pdfOffer: {
      title: 'The "Define The Relationship" Playbook (PDF)',
      description:
        'Exact word-for-word scripts to ask "What are we?" without sounding needy—plus a 14-day clarity roadmap.',
      price: '$3.99',
      ctaText: 'Get the Script Guide ($3.99)',
      link: '/shop/define-the-relationship-guide',
    },
    questions: [
      {
        id: 1,
        question: 'When someone asks if you two are together, how do you describe your bond?',
        options: [
          { text: 'We are officially boyfriend/girlfriend or partners.', points: 0 },
          { text: 'We are exclusively dating, just haven’t used labels yet.', points: 1 },
          { text: 'I usually say "It’s complicated" or "We’re just hanging out."', points: 3 },
          { text: 'I avoid answering because I honestly don’t know.', points: 4 },
        ],
      },
      {
        id: 2,
        question: 'How far in advance do you two make plans to see each other?',
        options: [
          { text: 'Days or weeks ahead—we prioritize each other’s schedules.', points: 0 },
          { text: 'Usually a couple of days before the weekend.', points: 1 },
          { text: 'Almost always last-minute ("What are you doing tonight?").', points: 3 },
          { text: 'Only late at night when one of us is bored or lonely.', points: 4 },
        ],
      },
      {
        id: 3,
        question: 'Have you met each other’s close friends or family?',
        options: [
          { text: 'Yes, we are integrated into each other’s social circles.', points: 0 },
          { text: 'We’ve met a few friends casually in group settings.', points: 1 },
          { text: 'No, we mostly hang out in private at home or isolated spots.', points: 3 },
          { text: 'They actively avoid bringing me around people they know.', points: 4 },
        ],
      },
      {
        id: 4,
        question: 'What happens when you try to talk about the future (even 3 months ahead)?',
        options: [
          { text: 'We excitedly plan trips, concerts, or future goals together.', points: 0 },
          { text: 'They listen, though they prefer taking things one day at a time.', points: 1 },
          { text: 'They change the subject or joke to deflect serious talk.', points: 3 },
          { text: 'They say "I’m not ready for a relationship right now" or "Let’s just go with the flow."', points: 4 },
        ],
      },
      {
        id: 5,
        question: 'How consistent is their communication between hangouts?',
        options: [
          { text: 'Steady and reliable—we check in daily and share our lives.', points: 0 },
          { text: 'Pretty consistent, though sometimes busy during workdays.', points: 1 },
          { text: 'Hot and cold: intense affection for 3 days, then silence for 4.', points: 3 },
          { text: 'They only text when they want to meet up physically.', points: 4 },
        ],
      },
      {
        id: 6,
        question: 'Do you know if they are still active on dating apps or seeing other people?',
        options: [
          { text: 'We both deleted our apps and agreed to be exclusive.', points: 0 },
          { text: 'I don’t think they are, though we haven’t explicitly confirmed it.', points: 2 },
          { text: 'I have a gut feeling they are still keeping their options open.', points: 3 },
          { text: 'Yes, I know they talk to others, and I feel I have no right to object.', points: 4 },
        ],
      },
      {
        id: 7,
        question: 'How do you feel right after they leave or stop texting?',
        options: [
          { text: 'Secure, happy, and emotionally grounded.', points: 0 },
          { text: 'Good overall, with occasional minor overthinking.', points: 1 },
          { text: 'Anxious, drained, and analyzing every word they said.', points: 3 },
          { text: 'Lonely and wondering why I’m never quite enough for commitment.', points: 4 },
        ],
      },
      {
        id: 8,
        question: 'When you have a bad day or personal crisis, how do they show up?',
        options: [
          { text: 'They show up immediately with emotional support and care.', points: 0 },
          { text: 'They send a supportive text and check in later.', points: 1 },
          { text: 'They seem uncomfortable with heavy emotions and pull back.', points: 3 },
          { text: 'I don’t even tell them because our bond feels purely surface-level.', points: 4 },
        ],
      },
      {
        id: 9,
        question: 'How is effort balanced between the two of you?',
        options: [
          { text: 'Equal give-and-take—we both initiate dates and conversations.', points: 0 },
          { text: 'Mostly balanced, with slight shifts depending on busy weeks.', points: 1 },
          { text: 'I do 80% of the planning, texting, and emotional heavy lifting.', points: 3 },
          { text: 'Everything happens strictly on their terms and convenience.', points: 4 },
        ],
      },
      {
        id: 10,
        question: 'If you disappeared for a week without texting first, what would happen?',
        options: [
          { text: 'They would call immediately out of genuine concern.', points: 0 },
          { text: 'They would reach out within a day or two asking if everything is okay.', points: 1 },
          { text: 'They might send a casual meme 5 days later like nothing happened.', points: 3 },
          { text: 'The connection would likely fade out completely.', points: 4 },
        ],
      },
    ],
    results: [
      {
        minScore: 0,
        maxScore: 8,
        badge: '0% – 20% Situationship Risk',
        title: 'Solid Relationship Territory',
        summary:
          'Good news: your connection shows clear signs of mutual investment, emotional safety, and intentional dating. Even if you are still in the early stages, both of you are showing up consistently without mind games.',
        tips: [
          'Keep communicating your needs openly so small misunderstandings never turn into distance.',
          'Continue balancing quality time with your individual hobbies and friendships.',
          'If you haven’t had a formal label talk yet, bring it up naturally—it will likely be welcomed.',
        ],
      },
      {
        minScore: 9,
        maxScore: 18,
        badge: '25% – 45% Situationship Risk',
        title: 'Early Dating / Undefined Gray Zone',
        summary:
          'You are in the classic "getting to know each other" phase, which isn’t a full situationship yet—but it lacks clear boundaries. Right now, ambiguity is tolerable, but without a conversation soon, you risk getting emotionally attached without commitment.',
        tips: [
          'Set an internal deadline (e.g., 4–6 weeks) to check in on where things are heading.',
          'Stop over-accommodating last-minute plans; notice how they respond when you ask for advance notice.',
          'Ask open-ended questions like: "What are you looking for in dating right now?"',
        ],
      },
      {
        minScore: 19,
        maxScore: 29,
        badge: '50% – 72% Situationship Risk',
        title: 'Classic Situationship',
        summary:
          'You are experiencing relationship perks—affection, intimacy, and emotional closeness—without relationship security. You likely feel anxious between hangouts because the rules of your connection are unspoken and uneven.',
        tips: [
          'Stop giving "partner-level" emotional labor to someone offering "casual-level" commitment.',
          'Have a direct, calm conversation stating what you want rather than guessing their intentions.',
          'Pull back slightly on initiating contact to see if they step up to meet you halfway.',
        ],
      },
      {
        minScore: 30,
        maxScore: 40,
        badge: '75% – 100% Situationship Risk',
        title: 'Convenience-Based Situationship',
        summary:
          'Right now, this dynamic operates almost entirely on their schedule and emotional comfort. Their inconsistency isn’t confusion—it is their answer. Staying in this loop drains your self-esteem and blocks you from meeting someone ready for real love.',
        tips: [
          'Believe their consistent patterns over their occasional sweet words or late-night texts.',
          'State your boundary clearly: let them know you are looking for exclusivity and consistency.',
          'Be prepared to walk away peacefully if they respond with "I’m not ready for labels."',
        ],
      },
    ],
  },
};
