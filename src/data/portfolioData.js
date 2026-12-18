export const PROFILE = {
  name: 'Shravan Kolekar',
  shortName: 'SHRAVAN KOLEKAR',
  title: 'Python Developer | Frappe & ERPNext Developer',
  heroGreeting: "Hi, I'm Shravan Kolekar",
  heroIntro:
    'I build scalable backend systems, customize ERPNext applications, and develop modern web applications using Python and emerging technologies.',
  typingRoles: [
    'Python Developer',
    'Frappe Developer',
    'ERPNext Developer',
    'Backend Developer',
    'Full Stack Developer',
  ],
  email: 'kolekarshravan31@gmail.com',
  phone: '+91-7083727627',
  location: 'Maharashtra, India',
  resumePath: './Shravan_Kolekar_Resume.pdf',
  resumeFileName: 'Shravan_Kolekar_Resume.pdf',
  // Configurable social URLs
  socials: {
    github: 'https://github.com/Shravankolekar',
    linkedin: 'https://www.linkedin.com/in/shravan-kolekar-356a31241/',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am Shravan Kolekar, a Python Developer with practical experience in Frappe and ERPNext customization, backend development, and full-stack web development.',
    'I have experience working with Python, JavaScript, SQL, MariaDB, Django, and ERPNext. I have contributed to 12+ projects, implementing custom modules, DocTypes, reports, APIs, workflows, and backend functionality.',
    'I enjoy solving technical problems, developing business applications, optimizing workflows, and learning emerging technologies.',
  ],
  stats: [
    {
      id: 'projects',
      value: 12,
      suffix: '+',
      label: 'Projects Contributed',
      sublabel: 'ERPNext & Web Solutions',
      accent: 'from-blue-400 to-cyan-400',
    },
    {
      id: 'experience-years',
      value: 1,
      suffix: '+',
      label: 'Year of Development & Technical Experience',
      sublabel: 'Production & Enterprise',
      accent: 'from-cyan-400 to-purple-400',
    },
    {
      id: 'roles',
      value: 3,
      suffix: '',
      label: 'Professional Experiences',
      sublabel: 'Quantbit, TCS & Kiran Academy',
      accent: 'from-purple-400 to-blue-400',
    },
    {
      id: 'tech',
      value: null,
      textValue: 'Multiple',
      label: 'Technologies',
      sublabel: 'Python, Frappe, ERPNext, Django, SQL',
      accent: 'from-blue-400 via-cyan-300 to-purple-400',
    },
  ],
};

export const EXPERIENCES = [
  {
    id: 'quantbit',
    position: 'Python Developer',
    company: 'Quantbit Technologies Private Limited',
    duration: 'July 2026 – Present',
    location: 'Sangli, Maharashtra, India',
    badge: 'Current Role',
    description:
      'Working on Frappe and ERPNext application development and customization using Python, JavaScript, and MariaDB.',
    responsibilities: [
      'Develop and customize ERPNext applications according to business requirements.',
      'Contribute to 12+ projects by implementing custom features and modules.',
      'Create and configure DocTypes, server scripts, client scripts, reports, and REST APIs.',
      'Develop backend functionality and database operations.',
      'Customize workflows, forms, print formats, and field validations.',
      'Improve application functionality and business process efficiency.',
    ],
    technologies: ['Python', 'Frappe', 'ERPNext', 'JavaScript', 'MariaDB', 'SQL', 'REST API'],
  },
  {
    id: 'tcs',
    position: 'Python Trainee',
    company: 'Tata Consultancy Services (TCS)',
    duration: 'March 2026 – July 2026',
    location: 'Pune, Maharashtra, India',
    badge: 'Corporate Experience',
    description:
      'Worked in a corporate business process environment, supporting operational activities, customer-related transactions, and quality-focused workflows.',
    responsibilities: [
      'Supported business process operations while maintaining data accuracy and productivity targets.',
      'Processed customer-related transactions and maintained records.',
      'Collaborated with team members to resolve operational issues.',
      'Followed company quality standards, compliance guidelines, and documentation procedures.',
      'Developed professional communication, teamwork, problem-solving, and time-management skills.',
    ],
    technologies: ['Business Operations', 'Data Accuracy', 'Documentation', 'Quality Standards'],
  },
  {
    id: 'kiran-academy',
    position: 'Full Stack Intern',
    company: 'Kiran Academy',
    duration: 'August 2025 – March 2026',
    location: 'Pune, Maharashtra, India',
    badge: 'Internship',
    description:
      'Completed practical full-stack web application training and backend engineering assignments using Python and Django.',
    responsibilities: [
      'Completed practical training in Python, Django, HTML, CSS, JavaScript, and SQL.',
      'Developed web application features using Python and Django.',
      'Practiced CRUD operations and database management.',
      'Worked on debugging, testing, and practical programming assignments.',
      'Improved full-stack development and problem-solving skills.',
    ],
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'SQL'],
  },
];

export const PROJECTS = [
  {
    id: 'hospital-management',
    title: 'Hospital Management System',
    category: 'Healthcare Web Application',
    image: './images/hospital-management.svg',
    description:
      'Developed a web-based Hospital Management System to organize hospital activities and maintain patient information in a centralized database, supporting role-based access for Admin, Doctor, Receptionist, and Patient users.',
    features: [
      'Patient Registration',
      'Doctor Management',
      'Appointment Scheduling',
      'Patient Medical Records',
      'Billing Management',
      'Role-Based Authentication',
      'Database Management',
    ],
    techStack: ['Python', 'Django', 'HTML', 'CSS', 'MySQL'],
    projectUrl: '', // Only renders "View Project" button when an actual URL is provided
  },
  {
    id: 'blood-donation',
    title: 'Blood Donation Management System',
    category: 'Inventory & Donor Platform',
    image: './images/blood-donation.svg',
    description:
      'Designed a Blood Donation Management System to manage donor information, blood inventory, donation history, and hospital blood requests efficiently so blood banks can respond rapidly to urgent needs.',
    features: [
      'Donor Registration',
      'Blood Group Management',
      'Blood Inventory Tracking',
      'Donation History',
      'Hospital Blood Requests',
      'Blood Availability Management',
    ],
    techStack: ['Python', 'HTML', 'CSS', 'MySQL'],
    projectUrl: '',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    iconKey: 'code',
    accent: 'from-blue-500/20 to-cyan-500/20',
    borderAccent: 'group-hover:border-blue-400/50',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    iconKey: 'layers',
    accent: 'from-cyan-500/20 to-purple-500/20',
    borderAccent: 'group-hover:border-cyan-400/50',
    skills: [
      { name: 'Django', iconKey: 'django' },
      { name: 'Frappe', iconKey: 'frappe' },
      { name: 'ERPNext', iconKey: 'erpnext' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    iconKey: 'layout',
    accent: 'from-purple-500/20 to-blue-500/20',
    borderAccent: 'group-hover:border-purple-400/50',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconKey: 'database',
    accent: 'from-blue-500/20 to-indigo-500/20',
    borderAccent: 'group-hover:border-blue-400/50',
    skills: [
      { name: 'MariaDB', iconKey: 'mariadb' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    iconKey: 'wrench',
    accent: 'from-cyan-500/20 to-teal-500/20',
    borderAccent: 'group-hover:border-cyan-400/50',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
    ],
  },
  {
    id: 'additional',
    title: 'Additional Knowledge',
    iconKey: 'sparkles',
    accent: 'from-purple-500/20 to-cyan-500/20',
    borderAccent: 'group-hover:border-purple-400/50',
    skills: [
      { name: 'REST APIs', iconKey: 'api' },
      { name: 'CRUD Operations', iconKey: 'crud' },
      { name: 'LLMs', iconKey: 'llm' },
      { name: 'Basic Data Science', iconKey: 'datascience' },
      { name: 'Basic Machine Learning', iconKey: 'ml' },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    college: 'Dr. Ganpatrao Deshmukh Mahavidyalaya, Sangola',
    university: 'Solapur University',
    duration: '2022 – 2025',
    percentage: '79.80%',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'full-stack-python',
    title: 'Full Stack Python Developer Course and Certification',
    issuer: 'Kiran Academy, Pune',
    duration: '2025 – 2026',
    focus: 'Python, Django, HTML, CSS, JavaScript, SQL & Full-Stack Web Architecture',
  },
  {
    id: 'python-for-everybody',
    title: 'Python Programming (Python for Everybody)',
    issuer: 'Java By Kiran Academy',
    duration: '2025 – 2026',
    focus: 'Core Python Programming, Data Structures & Problem Solving',
  },
];

export const SOFT_SKILLS = [
  {
    id: 'analytical',
    name: 'Analytical Thinking',
    description: 'Breaking down complex ERP and backend workflows into clear, structured technical solutions.',
    iconKey: 'brain',
  },
  {
    id: 'problem-solving',
    name: 'Problem-Solving',
    description: 'Diagnosing root causes across database queries, APIs, and business logic efficiently.',
    iconKey: 'puzzle',
  },
  {
    id: 'attention',
    name: 'Attention to Detail',
    description: 'Ensuring data accuracy, reliable field validations, and clean, maintainable code.',
    iconKey: 'target',
  },
  {
    id: 'teamwork',
    name: 'Teamwork',
    description: 'Collaborating seamlessly across development and operational teams to deliver on schedule.',
    iconKey: 'users',
  },
  {
    id: 'communication',
    name: 'Communication',
    description: 'Translating technical concepts and business requirements clearly for stakeholders.',
    iconKey: 'message',
  },
  {
    id: 'time-management',
    name: 'Time Management',
    description: 'Prioritizing deliverables across multiple projects while meeting deadlines consistently.',
    iconKey: 'clock',
  },
];
