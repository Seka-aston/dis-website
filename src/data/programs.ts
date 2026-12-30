// Programs. Each entry gets a card on the home page (while active), a card on /programs/,
// and its own page at /programs/<slug>/ with a registration form.
//
// To add a program: copy an entry, give it a new `slug`, and fill in what you know.
// Leave a fact empty ('') until it's provided: empty facts are simply not shown, so never guess a date or price.
// To retire a program: set `status: 'closed'`. It leaves the home page and moves to "Past programs".

export type ProgramStatus =
  | 'open' // registration open
  | 'upcoming' // announced, registration not open yet
  | 'running' // in progress, not taking registrations
  | 'closed'; // finished

export type Question = {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select';
  options?: string[];
  required?: boolean;
  hint?: string;
};

export type Program = {
  slug: string;
  title: string;
  category: string;
  status: ProgramStatus;
  tagline: string;
  /** Short text people read before deciding to register. */
  overview: string[];
  /** Key facts. Leave empty ('') until provided: empty facts are not shown on the site. */
  facts: {
    starts: string;
    duration: string;
    schedule: string;
    location: string;
    cost: string;
    spots: string;
    deadline: string;
    audience: string;
  };
  /** One sentence: what the program sets out to achieve. Optional. */
  goal?: string;
  /** Why the program exists, shown as short cards. Optional. */
  why?: { title: string; text: string }[];
  whatYouGet: string[];
  whoFor: string[];
  /** Weekly timetable, shown as a table. Optional. */
  timetable?: { day: string; time: string }[];
  /** Line under the timetable, e.g. the weekly total. Optional. */
  timetableTotal?: string;
  /** What participants can expect to gain. Optional. */
  outcomes?: string[];
  howItWorks: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** Extra questions on this program's registration form (name, email and phone are always asked). */
  questions: Question[];
  /** Ask for a parent/guardian when the participant is 17 or younger. */
  askGuardianIfMinor: boolean;
};

export const programs: Program[] = [
  {
    slug: 'champions-of-tomorrow',
    title: 'Champions of Tomorrow',
    category: 'After-school enrichment',
    status: 'open',
    // Source: "Champions of Tomorrow – Program Website information" PDF (Dec 2026).
    // Start date, duration, cost, spots and deadline weren't in it: fill them in when provided.
    tagline:
      'An after-school program that helps high school students excel academically, build life skills and prepare for college, careers and adulthood.',
    overview: [
      'High school is a pivotal stage. Students make important academic decisions while starting to think about their future education and careers. Schools provide essential classroom instruction, and structured support outside school hours can reinforce it.',
      'Champions of Tomorrow offers that support in a safe, welcoming after-school setting in Westbrook. Students study together, work with mentors, explore college options and learn practical skills like managing money, with positive role models and supportive peers around them.',
    ],
    goal:
      'To empower high school students to achieve academic excellence, develop essential life skills, and prepare for successful transitions into higher education, careers and adulthood.',
    why: [
      {
        title: 'A pivotal stage',
        text: 'High school years are critical to teen development. Students make important academic decisions while considering their future education and careers.',
      },
      {
        title: 'Learning beyond school',
        text: 'Structured support outside school hours can reinforce academic performance, effective study habits, higher-education exploration and practical life skills.',
      },
      {
        title: 'Positive relationships',
        text: 'Young people thrive with positive role models, dedicated mentors and supportive peers: spaces where they can ask questions, collaborate, build confidence and realize their potential.',
      },
    ],
    facts: {
      starts: '',
      duration: '',
      schedule: 'Mon, Wed, Fri & Sat, 4–8 PM',
      location: '21 Saco Street, Westbrook, ME 04092',
      cost: '',
      spots: '',
      deadline: '',
      audience: 'High school students, Grades 9–12',
    },
    whatYouGet: [
      'A safe and supportive learning environment: a welcoming, structured setting for learning',
      'Peer learning and study groups for collaborative study and shared problem-solving',
      'Academic mentoring and coaching to strengthen learning and academic progress',
      'College admission preparation and orientation to explore and prepare for higher education',
      'Financial literacy education: foundational knowledge for informed financial decisions',
      'Life skills coaching: practical skills for everyday life and independence',
    ],
    whoFor: [
      'High school students in Grades 9, 10, 11 and 12',
      'Students who want to strengthen their grades and study habits',
      'Students starting to think about college, careers and life after high school',
    ],
    timetable: [
      { day: 'Monday', time: '4:00 PM – 8:00 PM' },
      { day: 'Wednesday', time: '4:00 PM – 8:00 PM' },
      { day: 'Friday', time: '4:00 PM – 8:00 PM' },
      { day: 'Saturday', time: '4:00 PM – 8:00 PM' },
    ],
    timetableTotal: 'Total weekly commitment: 4 days, 16 hours',
    outcomes: [
      'Academic mastery',
      'Study discipline',
      'Mentorship & community',
      'Higher education readiness',
      'Financial capability',
      'Core life competence',
      'Personal agency & belonging',
    ],
    howItWorks: [
      { title: 'Register', text: 'Fill in the short form below. It takes about two minutes.' },
      { title: 'We get in touch', text: 'We contact you (and your parent or guardian, if you’re under 18) to confirm your place and share the start date.' },
      { title: 'Join the sessions', text: 'Come to 21 Saco Street in Westbrook on Mondays, Wednesdays, Fridays and Saturdays, 4–8 PM.' },
    ],
    faq: [
      {
        q: 'Who can join?',
        a: 'High school students in Grades 9 to 12.',
      },
      {
        q: 'When and where does the program meet?',
        a: 'Mondays, Wednesdays, Fridays and Saturdays from 4:00 to 8:00 PM, at 21 Saco Street, Westbrook, ME 04092.',
      },
      {
        q: 'I’m under 18. Can I register myself?',
        a: 'Yes. We’ll ask for a parent or guardian’s contact details so we can keep them informed.',
      },
      {
        q: 'What happens after I register?',
        a: 'Our team will contact you by email or phone to confirm your place and share the full details.',
      },
    ],
    questions: [
      { name: 'school', label: 'High school', type: 'text', required: true },
      {
        name: 'grade',
        label: 'Grade',
        type: 'select',
        options: ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
        required: true,
      },
      {
        name: 'focus',
        label: 'What would you most like help with?',
        type: 'select',
        options: [
          'Schoolwork and study habits',
          'Preparing for college',
          'Managing money',
          'Life skills',
          'A bit of everything',
        ],
      },
      {
        name: 'goals',
        label: 'Anything else you’d like us to know?',
        type: 'textarea',
        hint: 'Optional: your goals, subjects you find hard, or questions for us.',
      },
    ],
    askGuardianIfMinor: true,
  },
];

export const statusLabel: Record<ProgramStatus, string> = {
  open: 'Registration open',
  upcoming: 'Coming soon',
  running: 'In progress',
  closed: 'Past program',
};

export const activePrograms = programs.filter((p) => p.status !== 'closed');
export const pastPrograms = programs.filter((p) => p.status === 'closed');
