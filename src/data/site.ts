// All site copy lives here, word for word from design/index.html.
import type { IconName } from '../components/Icon.astro';

// ─── Email switch ────────────────────────────────────────────────────────────
// The company domain is disonestop.com. Keep this `false` until the mailboxes below
// actually receive mail; then set it to `true` and rebuild. Every email on the site
// (Email us button, contact form, leadership cards and bios, search-engine data)
// switches together.
export const useCompanyEmails = false;

export const emails = {
  general: { company: 'info@disonestop.com', personal: 'amunyaneza@gmail.com' },
  munyaneza: { company: 'apollinaire@disonestop.com', personal: 'amunyaneza@gmail.com' },
  kabagambe: { company: 'edmond@disonestop.com', personal: 'edmond.kabagambe@gmail.com' },
} as const;

const email = (who: keyof typeof emails) => (useCompanyEmails ? emails[who].company : emails[who].personal);
// ─────────────────────────────────────────────────────────────────────────────

export const company = {
  name: 'Dynamic Innovative Solutions LLC',
  shortName: 'D.I.S. One Stop Center',
  street: '21 Saco Street',
  city: 'Westbrook',
  region: 'ME',
  regionLong: 'Maine',
  postalCode: '04092',
  email: email('general'),
  mapsUrl: 'https://maps.google.com/?q=21+Saco+Street+Westbrook+ME+04092',
  motto: 'CARE · TRAIN · EMPOWER · GROW · SUCCEED',
};

export const nav = [
  { href: '/#services', label: 'Services' },
  { href: '/programs/', label: 'Programs' },
  { href: '/#how', label: 'How we work' },
  { href: '/#who', label: 'Who we serve' },
  { href: '/#about', label: 'About' },
  { href: '/partner/', label: 'Partner with Us' },
];

/** Ways an organization or person can partner with D.I.S. Shown on /partner/ and offered as choices in its form. */
export const partnershipTypes: { icon: IconName; title: string; text: string }[] = [
  { icon: 'people', title: 'Referrals', text: 'Send clients our way, or receive referrals from us, so people get the right help faster.' },
  { icon: 'cap', title: 'Co-deliver programs', text: 'Run training, workshops or mentorship programs with us, or bring your expertise to ours.' },
  { icon: 'medal', title: 'Sponsorship & funding', text: 'Fund scholarships, cohorts or community programs and see the impact first-hand.' },
  { icon: 'briefcase', title: 'Hiring & placements', text: 'Recruit from our trained talent and offer internships, apprenticeships or jobs.' },
  { icon: 'heart', title: 'Mentoring & volunteering', text: 'Share your experience with entrepreneurs, graduates and new professionals.' },
  { icon: 'building', title: 'Services & facilities', text: 'Offer services, tools or space that our clients and programs can use.' },
];

export const pillars: { icon: IconName; title: string }[] = [
  { icon: 'briefcase', title: 'Business Solutions' },
  { icon: 'people', title: 'Workforce Development' },
  { icon: 'cap', title: 'Professional Training' },
  { icon: 'star', title: 'Organizational Excellence' },
];

export const services: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'rocket',
    title: 'Business Start-Up & Incubation Lab',
    text: 'Support for new and growing businesses with professional space, guidance and resources.',
  },
  {
    icon: 'heart',
    title: 'Healthcare, MaineCare & Social Services Provider Solutions',
    text: 'Licensing, compliance, quality improvement and operational support for HCBS and MaineCare providers.',
  },
  {
    icon: 'medal',
    title: 'Professional Training & Certification Academy',
    text: 'Industry-aligned training, workforce development and professional certification programs.',
  },
  {
    icon: 'building',
    title: 'Professional Office & Shared Business Services Center',
    text: 'Private offices, dedicated workspaces, conference facilities and reception services in a professional environment.',
  },
  {
    icon: 'userCheck',
    title: 'Recruitment, Staffing & Workforce Development',
    text: 'Talent recruitment, staffing solutions and workforce training to meet Maine’s industry needs.',
  },
  {
    icon: 'idCard',
    title: 'HR, Payroll & Business Administration Solutions',
    text: 'Reliable HR, payroll and administrative support for a compliant and efficient operation.',
  },
  {
    icon: 'home',
    title: 'Leadership, Management & Executive Development Academy',
    text: 'Leadership and management training, professional certificates and executive coaching.',
  },
  {
    icon: 'chip',
    title: 'Technology, AI & Digital Business Innovation Center',
    text: 'Digital transformation, AI skills and technology solutions to improve productivity and growth.',
  },
  {
    icon: 'trend',
    title: 'Business Finance, Grants & Revenue Growth Advisory',
    text: 'Business planning, financial management, grant development and growth strategies.',
  },
  {
    icon: 'globe',
    title: 'Immigrant Professional Credentialing & Career Advancement',
    text: 'Credential navigation, skills recognition, career coaching and employer connections for locally and internationally trained professionals.',
  },
];

export const ways = [
  { title: 'Consulting engagements', text: 'Focused, expert support on a specific challenge or project.' },
  { title: 'Structured training programs', text: 'Skills and certification programs for teams and individuals.' },
  { title: 'Subscription advisory', text: 'Ongoing guidance packages that grow with your business.' },
  { title: 'Incubation cohorts', text: 'Start-ups grow together with space, mentoring and resources.' },
];

export const audiences = [
  'Early-stage startups',
  'Small and mid-size businesses',
  'Minority and immigrant entrepreneurs',
  'Nonprofit organizations',
  'Social enterprises',
  'Growth-stage companies',
  'Young people and families',
];

export const values = [
  'Innovation',
  'Integrity',
  'Accountability',
  'Collaboration',
  'Client success',
  'Long-term sustainability',
];

// Leadership. Short bios show on the cards; the full bios open in a dialog.
// Source: the two biography PDFs supplied by the client (Dec 2026).
// Emails come from the switch at the top of this file.
// A LinkedIn button only appears once `linkedin` is set.
export type Leader = {
  id: string;
  name: string;
  credentials: string;
  role: string;
  email: string;
  linkedin?: string;
  tagline: string;
  short: string;
  full: { heading: string; paragraphs?: string[]; list?: { label: string; text: string }[] }[];
  quote: string;
};

export const leaders: Leader[] = [
  {
    id: 'munyaneza',
    name: 'Dr. Apollinaire Munyaneza',
    credentials: 'PhD',
    role: 'Founder & Chief Executive Officer',
    email: email('munyaneza'),
    linkedin: 'https://www.linkedin.com/in/apollinairephd/',
    tagline: 'Strategic Leadership · Scientific and Technical Management · Business Innovation · Research and Development · Corporate Governance',
    short:
      'An international executive, scientist, academic and HR leader with over 25 years of experience across North America and Africa. A chemist by training (PhD, University of the Witwatersrand), he leads D.I.S.’s vision for business innovation, enterprise development and sustainable growth.',
    full: [
      {
        heading: 'Overview',
        paragraphs: [
          'Dr. Apollinaire Munyaneza is an accomplished international executive, scientist, academic, human resources leader and entrepreneur with over 25 years of multidisciplinary professional experience across North America and Africa. His expertise integrates strategic leadership, scientific research, technical management, human capital development, institutional governance, environmental sustainability and organizational innovation.',
          'As Founder and Chief Executive Officer of Dynamic Innovative Solutions (D.I.S.), Dr. Munyaneza provides overall corporate leadership, strategic direction and executive oversight. He leads the company’s vision for business innovation, enterprise development, technical solutions, strategic partnerships and sustainable organizational growth.',
        ],
      },
      {
        heading: 'Global leadership and professional experience',
        paragraphs: [
          'His professional career spans executive human resources management, scientific research, higher education, environmental consulting, healthcare administration and community leadership.',
          'He previously served as Chief Human Resources Officer at Beyond Residential Care, Chemistry Educator at Portland Public Schools, Environmental Chemist at Credere LLC, Senior Lecturer at the University of Botswana, Assistant Lecturer at the National University of Rwanda, and Researcher at the Rwanda Agricultural Institute.',
          'His international experience across the United States, South Africa, Botswana and Rwanda provides a strong foundation in multicultural leadership, technical innovation, institutional development and evidence-based management.',
        ],
      },
      {
        heading: 'Executive and technical management expertise',
        list: [
          { label: 'Strategic and Executive Leadership', text: 'Corporate vision, strategic planning, institutional leadership, executive decision-making and enterprise development.' },
          { label: 'Scientific and Technical Management', text: 'Scientific research, technical analysis, environmental data assessment, sustainable processes and quality management.' },
          { label: 'Research, Development and Innovation', text: 'Green chemistry, scientific innovation, research supervision and sustainable technology solutions.' },
          { label: 'Human Resources Management', text: 'Workforce administration, recruitment, employee benefits, professional development, HR technology and regulatory compliance.' },
          { label: 'Corporate Governance and Institutional Leadership', text: 'Board leadership, organizational accountability, stakeholder engagement and institutional development.' },
          { label: 'Education and Professional Development', text: 'Academic leadership, curriculum delivery, postgraduate research supervision, professional training and workforce capacity building.' },
          { label: 'Business and Operational Management', text: 'Strategic resource coordination, organizational effectiveness, business innovation and operational improvement.' },
        ],
      },
      {
        heading: 'Multisector industry experience',
        paragraphs: [
          'His experience spans higher education, scientific research and development, environmental consulting, chemistry and sustainable technologies, agriculture, healthcare and human services, human resources management, nonprofit governance and community development. This background enables him to integrate scientific knowledge, technical capabilities, effective leadership and management practice into innovative business and institutional solutions.',
        ],
      },
      {
        heading: 'Academic and research background',
        paragraphs: [
          'Dr. Munyaneza holds a Doctor of Philosophy (PhD) in Chemistry from the University of the Witwatersrand, South Africa, and a Bachelor of Science (BSc) in Chemistry from the National University of Rwanda.',
          'He completed postdoctoral research fellowships at the University of Johannesburg and Nelson Mandela Metropolitan University in South Africa. His scientific accomplishments include a TWAS-UNESCO Associateship at the Indian Institute of Science and research support from the Royal Society of Chemistry, South Africa’s NRF-DST and the University of Botswana.',
        ],
      },
      {
        heading: 'Governance and community leadership',
        paragraphs: [
          'Dr. Munyaneza has held numerous institutional and community leadership positions, including President of the Rwandese Community in Maine, Secretary General of IBUKA-USA, and board membership with the Maine Immigrant Rights Coalition and Defend Our Health.',
          'He currently serves as Vice President of the US Rwandese Community Abroad (USRCA).',
        ],
      },
      {
        heading: 'Strategic vision for D.I.S.',
        paragraphs: [
          'Dr. Munyaneza envisions Dynamic Innovative Solutions as a premier integrated business innovation, technical advisory and enterprise development organization that empowers entrepreneurs, strengthens institutional capabilities and accelerates sustainable economic growth.',
          'His vision is to establish a comprehensive business ecosystem integrating strategic consulting, technical management, business incubation, professional development, human capital solutions, scientific innovation, artificial intelligence and technology-enabled business transformation across American and international markets.',
        ],
      },
    ],
    quote:
      'Sustainable enterprise excellence requires the strategic integration of visionary leadership, scientific knowledge, technical competence, effective governance, human capital development, and continuous innovation to transform opportunities into lasting economic and institutional value.',
  },
  {
    id: 'kabagambe',
    name: 'Dr. Edmond Kabagambe',
    credentials: 'DBA',
    role: 'Co-Founder & Chief Operating Officer',
    email: email('kabagambe'),
    linkedin: 'https://www.linkedin.com/in/dr-edmond-kabagambe-mba-dba-9498745b/',
    tagline: 'Global Business Leadership · Strategic Consulting · Corporate Governance · Human Capital Management · Business Transformation',
    short:
      'An international business executive and management consultant with over 24 years of experience across North America, Africa and Asia. He leads strategy execution, business development, financial sustainability and partnerships, turning the company’s vision into scalable, sustainable solutions.',
    full: [
      {
        heading: 'Overview',
        paragraphs: [
          'Dr. Edmond Kabagambe is an accomplished international business executive, global leadership strategist, management consultant and organizational transformation specialist with over 24 years of progressive professional experience across North America, Africa and Asia. His expertise integrates global business leadership, corporate governance, strategic management, human capital development, financial stewardship and operational excellence.',
          'As Co-Founder and Chief Operating Officer of Dynamic Innovative Solutions (D.I.S.), Dr. Kabagambe provides strategic and operational leadership, overseeing corporate strategy execution, business development, organizational performance, financial sustainability, strategic partnerships and business innovation. He works closely with the Chief Executive Officer to translate the company’s vision into commercially viable, scalable and sustainable business solutions.',
        ],
      },
      {
        heading: 'Global leadership and professional experience',
        paragraphs: [
          'His career includes leadership and management assignments with the National Bank of Rwanda, ActionAid International, World Vision International, USAID-related operations, Portland Public Library, and various American healthcare, manufacturing and consulting organizations.',
          'With international professional exposure spanning 15 countries across Africa and Asia, complemented by extensive American experience, he brings a comprehensive understanding of global markets, multinational operations, cross-cultural leadership, institutional transformation and international business development.',
          'He also serves as Executive Director of the Maine Labor and Resource Center and Chief of Human Resources and Consulting at K&B Victory HRM Services LLC.',
        ],
      },
      {
        heading: 'Executive and consulting expertise',
        list: [
          { label: 'Global Business and Strategic Leadership', text: 'Corporate strategy, entrepreneurship, international business development, market expansion and strategic partnerships.' },
          { label: 'Management Consulting', text: 'Business establishment, feasibility assessment, business modeling, institutional restructuring and operational optimization.' },
          { label: 'Corporate Governance', text: 'Board advisory, executive accountability, institutional development, regulatory compliance and enterprise risk management.' },
          { label: 'Human Resources Management', text: 'Human capital strategy, talent management, labor relations, compensation, workforce planning and leadership succession.' },
          { label: 'Financial and Operational Management', text: 'Budgeting, financial stewardship, resource optimization, productivity and business sustainability.' },
          { label: 'Organizational Transformation', text: 'Change management, institutional capacity building, performance management and organizational effectiveness.' },
          { label: 'Innovation and Digital Transformation', text: 'Artificial intelligence, business automation, workforce analytics and technology-enabled business solutions.' },
          { label: 'Executive Education', text: 'Leadership development, executive coaching, management training and professional capacity building.' },
        ],
      },
      {
        heading: 'Multisector industry experience',
        paragraphs: [
          'His professional and consulting experience spans banking and financial services, healthcare, manufacturing, government and public administration, international development, education and workforce development, professional services, nonprofit management, entrepreneurship and small business development. This diverse experience enables him to integrate people, strategy, finance, technology and governance into comprehensive solutions that strengthen organizational competitiveness and sustainable growth.',
        ],
      },
      {
        heading: 'Academic qualifications',
        paragraphs: [
          'Dr. Kabagambe holds a Doctorate in Business Administration (DBA) in Global Business and Leadership from California Intercontinental University / Crestmont University, USA; a Master of Business Administration (MBA) in Management from Kabale University, Uganda; and a Bachelor of Business Administration (BBA), Honors, in Financial Management from the University of Lay Adventists of Kigali, Rwanda.',
        ],
      },
      {
        heading: 'Strategic vision for D.I.S.',
        paragraphs: [
          'Dr. Kabagambe is committed to working with D.I.S. leadership on positioning Dynamic Innovative Solutions as a premier integrated business consulting, innovation and enterprise development organization that empowers entrepreneurs, accelerates business growth and strengthens institutional competitiveness.',
          'His vision is to build a comprehensive business ecosystem integrating corporate advisory services, business incubation, human capital solutions, professional development, financial management, artificial intelligence and digital transformation across American and international markets.',
        ],
      },
    ],
    quote:
      'Sustainable business excellence emerges when visionary leadership, effective governance, human capital, financial discipline, and technological innovation are strategically aligned to deliver measurable organizational performance and long-term value.',
  },
];
