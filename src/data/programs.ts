import { Program } from '../types';

export const programsData: Program[] = [
  // Tech Programs
  {
    id: 'ai-ml',
    category: 'tech',
    title: 'Artificial Intelligence',
    description: 'Build. Innovate. Solve Real-World Problems.',
    longDescription: 'Master modern artificial intelligence, deep learning, computer vision, and NLP using PyTorch and TensorFlow. Work with modern Generative AI techniques and Large Language Models (LLMs).',
    duration: '6 Months (Interactive & Hands-on)',
    eligibility: 'Graduate in Science, IT, Engineering, or relevant technical background / basic programming experience.',
    keySkills: ['Neural Networks', 'Natural Language Processing', 'Computer Vision', 'Generative AI', 'Deep Learning'],
    syllabus: [
      'Foundations of Python & Linear Algebra',
      'Supervised and Unsupervised Learning',
      'Advanced Deep Learning & Neural Architectures',
      'Natural Language Processing & Transformer Networks',
      'Computer Vision & Object Detection',
      'Generative AI: Fine-tuning LLMs, Prompt Engineering, & Vector Databases'
    ],
    careers: ['AI Researcher', 'Machine Learning Engineer', 'Generative AI Developer', 'NLP Specialist'],
    icon: 'Cpu',
    accentColor: 'blue'
  },
  {
    id: 'data-science',
    category: 'tech',
    title: 'Data Science',
    description: 'Derive Insights. Make Data-Driven Decisions.',
    longDescription: 'Turn raw datasets into valuable industry intelligence. Learn statistics, quantitative analysis, complex visual representation, database querying, and regression metrics.',
    duration: '6 Months (Elite Training)',
    eligibility: 'Open to freshers and working professionals with analytical thinking.',
    keySkills: ['Data Analytics', 'SQL & Databases', 'Machine Learning Algorithms', 'PowerBI & Tableau', 'Statistical Modeling'],
    syllabus: [
      'Advanced Python & SQL Database Mastery',
      'Exploratory Data Analysis (EDA) & Data Wrangling',
      'Statistical Methods & Predictive Analytics',
      'Supervised Learning Algorithms & Feature Engineering',
      'Business Intelligence, Dashboards, & Data storytelling',
      'Big Data & Spark Ecosystem'
    ],
    careers: ['Senior Data Analyst', 'Data Scientist', 'Business Intelligence Consultant', 'Quantitative Analyst'],
    icon: 'Database',
    accentColor: 'blue'
  },
  {
    id: 'software-dev',
    category: 'tech',
    title: 'Software Development',
    description: 'Design, Code, and Scale Modern Software.',
    longDescription: 'Comprehensive training starting from algorithm foundations to deploying scalable full-stack applications. This course covers core logic, responsive designs, database structures, and cloud deployments.',
    duration: '8 Months (Fully Loaded)',
    eligibility: 'Anyone keen on code. Prior engineering knowledge is a plus but not mandatory.',
    keySkills: ['React & Typescript', 'NodeJS & Express', 'PostgreSQL & MongoDB', 'Cloud & Docker', 'System Architecture'],
    syllabus: [
      'Logic Building, Algorithms, and Data Structures (DSA)',
      'Frontend craft: HTML5, CSS3, Tailwind CSS, & Modern React',
      'Backend systems: NodeJS, Express, REST APIs, & GraphQL',
      'Databases: Relational (PostgreSQL) vs Document (MongoDB) schemas',
      'DevOps: Git, CI/CD, Docker containerization, & Cloud Hosting',
      'System Design: Scalability, caching, and robust security'
    ],
    careers: ['Full-stack Engineer', 'Frontend Specialist', 'Backend Systems Developer', 'DevOps Associate'],
    icon: 'Code',
    accentColor: 'blue'
  },

  // Vocational Programs
  {
    id: 'cabin-crew',
    category: 'vocational',
    title: 'Cabin Crew Training',
    description: 'Train. Serve. Succeed in Essential Industries.',
    longDescription: 'Exquisite, thorough preparation for modern in-flight service and aviation safety standards. Guided by top ex-crew managers from major airlines like IndiGo and Air India.',
    duration: '4 Months (Grooming & Exercises included)',
    eligibility: 'Class 12th minimum, height & health compliance, fluent communication skills.',
    keySkills: ['Inflight Communication', 'Aviation Safety Protocols', 'First Aid', 'Personal Grooming', 'Emergency Drills'],
    syllabus: [
      'Introduction to Civil Aviation & Passenger psychology',
      'Intensive communication & English diction modules',
      'First Aid, Medical Emergencies, and Passenger Care',
      'Grooming, deportment, and high-standard etiquette',
      'Aircraft evacuation and specialized safety drills',
      'Mock interview preparation and airline selection rounds'
    ],
    careers: ['Flight Attendant', 'In-flight Lead', 'VIP Corporate Jet Crew', 'Customer Support Executive'],
    icon: 'Plane',
    accentColor: 'green'
  },
  {
    id: 'ground-staff',
    category: 'vocational',
    title: 'Ground Staff Training',
    description: 'Coordinate. Assist. Manage Ground Operations.',
    longDescription: 'Become an operational asset on the ground. Learn terminal security, passenger ticketing, baggage handling, airline logistics, and crisis management.',
    duration: '3 Months (High Focus)',
    eligibility: 'Class 12th or Graduate in any field. Friendly demeanor.',
    keySkills: ['Airport Security', 'Baggage Reconciliation', 'Global Distribution Systems', 'Passenger Relations', 'Crisis Handling'],
    syllabus: [
      'Aviation Industry Rules and Regulations (IATA overview)',
      'Ticketing Systems & Customer bookings',
      'Gate Operations & Ramp management',
      'Baggage services and safety checks',
      'Customer hospitality and VIP welcoming',
      'Aviation security protocols'
    ],
    careers: ['Airport Duty Officer', 'Customer Service Representative (CSR)', 'Ramp Controller', 'Ticketing Supervisor'],
    icon: 'UserCheck',
    accentColor: 'green'
  },
  {
    id: 'hospitality-services',
    category: 'vocational',
    title: 'Hospitality Services',
    description: 'Excellence in Guest Experience & Operations.',
    longDescription: 'Establish yourself in global luxury chains, premium hotels, and fine resorts. Master guest satisfaction, accommodation operations, banquet layout, and hotel management.',
    duration: '4 Months (Elite Class)',
    eligibility: 'Min 12th pass. Enthusiastic and polite.',
    keySkills: ['Guest Relations', 'F&B Service Management', 'Front Desk Operations', 'Housekeeping Standards', 'Global Cultural Etiquette'],
    syllabus: [
      'The Luxury Hospitality Landscape & Standards',
      'Front-of-house operations & Concierge duties',
      'Food & Beverage service standards & Banquets',
      'Customer feedback management & Service recovery',
      'Housekeeping and room division administration',
      'Luxury Brand Communication & Interview grooming'
    ],
    careers: ['Guest Relations Executive', 'Restaurant Manager', 'Front Office Associate', 'Luxury Brand Concierge'],
    icon: 'Briefcase',
    accentColor: 'green'
  }
];
