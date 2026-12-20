// Programs. Each entry gets a card on the home page (while active), a card on /programs/,
// and its own page at /programs/<slug>/ with a registration form.
//
// To add a program: copy an entry, give it a new `slug`, and fill in what you know.
// Any fact left empty shows as "To be confirmed" on the site, so never guess a date or price.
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
  /** Key facts. Leave empty ('') when not decided yet: the site shows "To be confirmed". */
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
  whatYouGet: string[];
  whoFor: string[];
  howItWorks: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** Extra questions on this program's registration form (name, email and phone are always asked). */
  questions: Question[];
  /** Ask for a parent/guardian when the participant is 17 or younger. */
  askGuardianIfMinor: boolean;
};

export const programs: Program[] = [
  {
    slug: 'high-school-graduates-mentorship',
    title: 'High School Graduates Mentorship Program',
    category: 'Mentorship',
    status: 'open',
    // DRAFT copy below: written from "mentorship for high school graduates, starting early January".
    // Review with the program lead before launch.
    tagline:
      'One-on-one guidance for recent high school graduates planning their next step, whether that’s college, career training or a first job.',
    overview: [
      'Finishing high school opens a lot of doors, and choosing between them can be hard. This program pairs recent graduates with experienced professionals who help them set goals, explore options and build the skills to move forward with confidence.',
      'Mentees meet regularly with their mentor, join group workshops on practical topics like career planning, applications and workplace skills, and leave with a clear plan for the year ahead.',
    ],
    facts: {
      starts: 'Early January 2027',
      duration: '',
      schedule: '',
      location: '',
      cost: '',
      spots: '',
      deadline: '',
      audience: 'Recent high school graduates',
    },
    whatYouGet: [
      'A dedicated mentor matched to your interests and goals',
      'Group workshops on career planning, college and training applications, and workplace skills',
      'Help building a résumé and preparing for interviews',
      'A personal plan for your next 12 months',
      'Connections to employers, training providers and the wider D.I.S. network',
    ],
    whoFor: [
      'Recent high school graduates in Maine',
      'Graduates unsure whether college, training or work is the right next step',
      'First-generation, immigrant and newcomer students looking for guidance',
    ],
    howItWorks: [
      { title: 'Register', text: 'Fill in the short form below. It takes about two minutes.' },
      { title: 'Intro conversation', text: 'We contact you to learn about your goals and answer any questions.' },
      { title: 'Get matched', text: 'We pair you with a mentor whose experience fits what you want to do.' },
      { title: 'Start in January', text: 'Meet your mentor, join the workshops and start working on your plan.' },
    ],
    faq: [
      {
        q: 'I graduated a while ago. Can I still join?',
        a: 'Register anyway and tell us when you graduated. We’ll let you know if the program is a good fit or suggest another way we can help.',
      },
      {
        q: 'I’m under 18. Can I register?',
        a: 'Yes. We’ll ask for a parent or guardian’s contact details so we can keep them informed.',
      },
      {
        q: 'What happens after I register?',
        a: 'Our team will contact you by email or phone to confirm your place and share the full schedule.',
      },
    ],
    questions: [
      { name: 'school', label: 'High school', type: 'text', required: true },
      {
        name: 'graduation_year',
        label: 'Graduation year',
        type: 'select',
        options: ['2026', '2025', '2024', 'Earlier', 'Graduating in 2027'],
        required: true,
      },
      {
        name: 'next_step',
        label: 'What are you thinking about next?',
        type: 'select',
        options: ['College or university', 'Career or technical training', 'Starting work', 'Starting a business', 'Not sure yet'],
        required: true,
      },
      {
        name: 'goals',
        label: 'What would you like to get out of the program?',
        type: 'textarea',
        hint: 'Optional, but it helps us find the right mentor.',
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

export const tbc = (v: string) => v.trim() || 'To be confirmed';
