// Resume content shown on the Work page, mirroring public/SaiSravan_CV.pdf.
// Keep the two in sync when either changes.

export const RESUME_PDF = '/SaiSravan_CV.pdf';

export type Product = {
  name: string;
  platform?: string;
  /** Public product page; the name links to it */
  url?: string;
  summary: string;
  /** Measured result, shown emphasized */
  outcome?: string;
  details?: string[];
};

export const products: Product[] = [
  {
    name: 'Credit Card Management',
    platform: 'Consumer mobile app and web',
    summary: 'Helps cardholders manage payments and rewards.',
  },
  {
    name: 'Micro Finance Borrower App',
    platform: 'Consumer mobile app',
    summary:
      'Lets borrowers track loans, view repayment schedules and get reminders before due dates.',
    outcome: 'Designed to reduce collection fraud.',
    details: [
      'Conducted field visits and user and stakeholder interviews; designed the UI, prototyped solutions and managed developer handoff through the component library.',
    ],
  },
  {
    name: 'Loanbook',
    url: 'https://m2pfintech.com/micro-finance/',
    platform: 'Loan officer mobile app',
    summary: 'Field app for loan officers at microfinance organisations.',
    outcome: 'Improved loan officer productivity by 30%.',
    details: [
      'Conducted user interviews; designed the UI, prototyped solutions and managed handoff through the component library.',
      'Temporarily led product management to ship the MVP, working closely with founders, CXOs and operations.',
    ],
  },
  {
    name: 'Quality Check Module',
    platform: 'Web',
    summary: 'Portal for QC teams to manually verify and correct loan applications.',
    outcome: "Reduced the team's effort by 50% and increased their efficiency by 50%.",
    details: [
      'Interviewed users and stakeholders, then iterated through feedback sessions and co-creation with clients.',
    ],
  },
  {
    name: 'Admin Portal',
    platform: 'Web',
    summary: 'Portal for admin teams to configure applications, loan products and instance settings.',
    outcome: 'Reduced reliance on user manuals by 50%.',
  },
  {
    name: 'DSA Mobile App',
    summary: 'Lead generation and customer onboarding for dealers and sales agents.',
  },
  {
    name: 'Workflow Builder and Business Rule Engine',
    summary:
      'Low-code lending tools, designed with developers, that let non-developers configure lending products.',
  },
  {
    name: 'Loan Origination System',
    url: 'https://m2pfintech.com/loan-origination-system/',
    summary: 'Portal for verifying borrowers during onboarding, providing suitable offers and disbursing loans.',
  },
  {
    name: 'Gold Loans Portal',
    url: 'https://m2pfintech.com/loan-origination-system/gold-loan/',
    summary:
      'Back-office web portal for managing gold loans; the first step towards a platform supporting all loan types.',
  },
  {
    name: 'Micro Finance Back Office Portal',
    url: 'https://m2pfintech.com/micro-finance/',
    summary:
      "Streamlines customer onboarding, verification and loan management for internal teams, with portfolio and lead analytics, integrated with the field officer's mobile app.",
  },
  {
    name: 'Buy Now Pay Later',
    summary: 'Web portal for managing and assessing BNPL accounts.',
  },
];

export const skills: [string, string[]][] = [
  ['Product and strategy', ['End-to-end product ownership', 'Product thinking', 'Roadmap prioritisation', 'Design workshops', 'Leadership presentations']],
  ['Design', ['UX and UI design', 'Interaction design', 'Wireframing', 'Prototyping', 'Information architecture', 'Design systems', 'Responsive design', 'Data visualisation']],
  ['AI in design', ['Prototyping', 'UX writing', 'Idea exploration']],
  ['Research', ['User and stakeholder interviews', 'Contextual inquiry', 'Ethnographic research', 'Field visits', 'Affinity mapping', 'Usability testing', 'A/B testing', 'Co-creation sessions']],
  ['Collaboration', ['Design critiques', 'Developer handoff']],
  ['Tools', ['Figma', 'Claude', 'Miro', 'UserTesting']],
];
