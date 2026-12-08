export interface NavSection {
  id: string;
  label: string;
}

export interface SkillItem {
  name: string;
  category: 'Data & BI' | 'Development' | 'Tools & CAD';
  context: string;
}

export interface LanguageItem {
  name: string;
  levelLabel: string;
  score: number;
  maxScore: number;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  featured?: boolean;
  focus: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills & Languages' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Sriram Supreeth Divi',
  shortName: 'Sriram Divi',
  role: 'Data Analyst | B.Tech in Artificial Intelligence & Data Sciences',
  sidebarRole: 'Data Analyst · AI & Data Sciences',
  tagline:
    'Dynamic student leader and data enthusiast skilled in transforming raw, multi-source datasets into actionable visual insights using Python, SQL, and Power BI.',
  location: 'Hyderabad, India',
  fullAddress: 'Hyderabad, India 500051',
  cgpa: '9.29 CGPA',
  honors: 'B.Tech Honors',
  email: 'sriram.supreethd@gmail.com',
  phone: '+91 9440069468',
  linkedin: 'https://www.linkedin.com/in/sriram-supreeth-divi',
  linkedinLabel: 'linkedin.com/in/sriram-supreeth-divi',
  github: 'https://github.com/sriramsupreeth2006',
  githubLabel: 'github.com/sriramsupreeth2006',
  avatarUrl: '/assets/aistudio/1000059714_compressed_883dcf97.jpg',
};

export const HERO_METRICS = [
  {
    value: '9.29',
    label: 'Cumulative GPA',
    detail: 'B.Tech Honors (2025–26)',
  },
  {
    value: '12',
    label: 'Indian States Analyzed',
    detail: 'StepUp Power BI School Suite',
  },
  {
    value: '10',
    label: 'Verified Credentials',
    detail: 'MongoDB, CISCO, NPTEL & Cloud',
  },
];

export const ABOUT_NARRATIVE = [
  {
    title: 'Dynamic Leader & KL University Student',
    body: 'Versatile student leader with a strong track record in event organization, mentorship, and fostering inclusive team environments.',
  },
  {
    title: 'Adaptable Team Contributor',
    body: 'Proactive, detail-oriented problem solver focused on organizational efficiency, data-driven decision-making, and managing multiple priorities in fast-paced settings.',
  },
];

export const CORE_COMPETENCIES = [
  {
    title: 'Leadership',
    description: 'Community-focused mentorship and event coordination at KL University.',
  },
  {
    title: 'Communication',
    description:
      'Skilled in collaborative environments, engaging presentations, and inclusive material development.',
  },
  {
    title: 'Adaptability',
    description: 'Resilient, fast learner ready to tackle complex analytical challenges.',
  },
];

export const INTERESTS = ['Music', 'Cinema (Fictional & Non-Fictional)', 'Cricket'];

export const STEPUP_EXPERIENCE = {
  role: 'Data Analyst Intern',
  company: 'StepUp',
  featuredLabel: 'Featured Role',
  metrics: ['12 States Covered', '8 Data Attributes/Record', 'Interactive Power BI Suite'],
  bullets: [
    'Gathered comprehensive school datasets across 12 Indian states from State Education Department portals, the National Education Department website, and Kaggle.',
    'Extracted and standardized 8 key data points per institution: School Name, Address with Pincode, Longitude, Latitude, Email, Phone Number, City, and Tier.',
    'Compiled and structured multi-state records into a unified Google Sheets architecture with dedicated state-level tabs.',
    'Executed thorough data pre-processing and cleaning pipelines to eliminate redundancies and duplicate entries.',
    'Designed and built an interactive Power BI Dashboard featuring KPI cards (Total Schools, States, Cities), geospatial map plotting via latitude/longitude coordinates, bar charts (Schools by State), and pie charts (Distribution by Tier).',
  ],
};

export const KL_EXPERIENCE = {
  role: 'Student Leader & Event Coordinator',
  organization: 'KL University, Hyderabad',
  bullets: [
    'Assisted in planning, organizing, and executing special campus events and academic programs smoothly.',
    'Mentored incoming first-year students and new volunteers, fostering a supportive and inclusive campus community.',
    'Developed educational and informational materials for students, juniors, and program participants.',
    'Maintained operational readiness of event facilities and utilized strong interpersonal communication to coordinate across teams.',
  ],
};

export const TECHNICAL_SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Data & BI', context: 'Data cleaning, preprocessing & scripting' },
  { name: 'SQL', category: 'Data & BI', context: 'Relational queries, joins & aggregation' },
  { name: 'Power BI', category: 'Data & BI', context: 'KPI cards, geospatial maps & tier charts' },
  { name: 'Google Sheets', category: 'Data & BI', context: 'Multi-tab state dataset architecture' },
  { name: 'Java', category: 'Development', context: 'Object-oriented programming & logic' },
  { name: 'React', category: 'Development', context: 'Interactive component-driven web UIs' },
  { name: 'Django', category: 'Development', context: 'Backend web architecture & Python APIs' },
  { name: 'Microsoft Office Suite', category: 'Tools & CAD', context: 'Documentation, spreadsheets & decks' },
  { name: 'Fusion 360', category: 'Tools & CAD', context: '3D CAD modeling & structural design' },
];

export const ANALYTICAL_STRENGTHS = [
  'Analytical Problem-Solving',
  'Effective Team Collaboration',
  'Prioritization & Scheduling',
  'Engaging Presentation Skills',
  'Relationship Management',
  'Adaptability',
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'English', levelLabel: 'Proficient', score: 4, maxScore: 5 },
  { name: 'Telugu', levelLabel: 'Proficient', score: 4, maxScore: 5 },
  { name: 'Hindi', levelLabel: 'Intermediate', score: 3, maxScore: 5 },
  { name: 'Japanese', levelLabel: 'Basic Knowledge', score: 1, maxScore: 5 },
];

export const EDUCATION = {
  degree: 'B.Tech in Artificial Intelligence and Data Sciences (B.Tech Honors)',
  institution: 'KL University, Hyderabad',
  timeline: 'Pursuing (Expected Graduation: June 2028) · Honors achieved in 2025–26',
  cgpa: '9.29 CGPA',
  extracurricular: 'Member of the KL University Kabaddi Team',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    title: 'MongoDB Associate Developer (Python)',
    issuer: 'MongoDB',
    featured: true,
    focus: 'NoSQL data modeling, aggregation pipelines & PyMongo integration',
  },
  {
    id: 2,
    title: 'Synchrony InfoSec University Hackathon',
    issuer: 'Participant',
    focus: 'Collaborative security & analytical challenge sprint',
  },
  {
    id: 3,
    title: 'Automation Anywhere Essentials',
    issuer: 'Automation Anywhere',
    focus: 'Robotic process automation & workflow design',
  },
  {
    id: 4,
    title: 'The Joy of Computing using Python',
    issuer: 'NPTEL',
    focus: 'Algorithmic thinking & core Python programming',
  },
  {
    id: 5,
    title: 'Understanding Data Engineering',
    issuer: 'DataCamp',
    focus: 'ETL pipelines, data warehousing & ingestion fundamentals',
  },
  {
    id: 6,
    title: 'Introduction to Cybersecurity',
    issuer: 'CISCO Networking Academy',
    focus: 'Threat landscape, network defense & data protection',
  },
  {
    id: 7,
    title: 'Operating System Basics',
    issuer: 'CISCO Networking Academy',
    focus: 'OS architecture, file systems & process scheduling',
  },
  {
    id: 8,
    title: 'Computer Hardware Basics',
    issuer: 'CISCO Networking Academy',
    focus: 'Core system components, diagnostics & architecture',
  },
  {
    id: 9,
    title: 'Essentials of Cloud Computing',
    issuer: 'Infosys Springboard',
    focus: 'Cloud service models, virtualization & deployment basics',
  },
  {
    id: 10,
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Great Learning',
    focus: 'Structured prompting workflows & analytical synthesis',
  },
];
