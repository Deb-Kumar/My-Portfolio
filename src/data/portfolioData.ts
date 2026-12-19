export type ProjectCategory = 'AI & ML' | 'Full-Stack Web' | 'Mobile & Cloud';

export interface ProfileInfo {
  name: string;
  fullName: string;
  initials: string;
  degree: string;
  department: string;
  university: string;
  location: string;
  status: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  instagramUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  facebookUrl: string;
  resumeUrl?: string;
  heroRoles: string[];
  heroSummary: string;
  aboutLead: string;
  aboutBody: string;
  aboutParagraphs: string[];
  aboutPhilosophy: string;
}

export interface AboutPillar {
  code: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  id: 'all' | 'ai' | 'frontend' | 'backend' | 'ops';
  label: string;
}

export interface SkillItem {
  name: string;
  group: Exclude<SkillGroup['id'], 'all'>;
  level: string;
}

export interface ExperienceItem {
  id: string;
  indexLabel: string;
  organization: string;
  shortOrg: string;
  role: string;
  duration?: string;
  domain: string;
  status: 'Completed' | 'Upcoming';
  location?: string;
  initiative?: string;
  summary: string;
  technologies: string[];
  outcomesLabel: string;
  outcomes: string[];
  achievement?: string;
  credentialLabel?: string;
  credentialUrl?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  tagline: string;
  categories: ProjectCategory[];
  summary: string;
  architectureNote: string;
  metrics: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface EducationItem {
  period: string;
  status: 'Pursuing' | 'Completed';
  title: string;
  organization: string;
  location?: string;
  detail: string;
  badge: string;
}

export const PROFILE: ProfileInfo = {
  name: 'DEV KUMAR',
  fullName: 'Debkumar Payra',
  initials: 'DK',
  degree: 'Master of Computer Applications (MCA)',
  department: 'Department of Computational Sciences',
  university: 'Brainware University',
  location: 'Barasat, Kolkata, India',
  status: 'Open to Opportunities',
  email: 'debkumarpayra32@gmail.com',
  githubUrl: 'https://github.com/Deb-Kumar',
  githubHandle: 'Deb-Kumar',
  instagramUrl: 'https://www.instagram.com/alexx__285',
  linkedinUrl: 'https://www.linkedin.com/',
  twitterUrl: 'https://x.com/',
  facebookUrl: 'https://www.facebook.com/',
  resumeUrl: '/Dev_Kumar_Resume.pdf',
  heroRoles: [
    'AI & ML ENGINEER',
    'FULL-STACK DEVELOPER',
    'SCALABLE SYSTEMS'
  ],
  heroSummary:
    'MCA Candidate at Brainware University, passionate about engineering intelligent software solutions, building scalable full-stack applications, and exploring AI-driven innovation.',
  aboutLead: "Hi, I'm Debkumar Payra 👋",
  aboutBody:
    "I'm a final-year MCA student at Brainware University, passionate about technology, software development, and building meaningful digital experiences.",
  aboutParagraphs: [
    "I'm a final-year MCA student at Brainware University, passionate about technology, software development, and building meaningful digital experiences.",
    "My journey in technology started with my Bachelor of Computer Applications (BCA), where I developed a strong interest in programming and software engineering. Currently, I'm expanding my knowledge in full-stack development, artificial intelligence, cloud computing, and modern application development.",
    "I enjoy transforming ideas into practical solutions through clean code, creative thinking, and continuous learning. From developing web applications and Android apps to exploring AI-powered systems, I love experimenting with technologies that solve real-world problems.",
    "I'm always curious, eager to learn, and excited to take on new challenges that help me grow as a developer."
  ],
  aboutPhilosophy: 'Learn continuously, build creatively, and turn ideas into reality.'
};

export const SKILL_GROUPS: SkillGroup[] = [
  { id: 'all', label: 'All Stack' },
  { id: 'ai', label: 'AI / ML & Data' },
  { id: 'frontend', label: 'Frontend & Mobile' },
  { id: 'backend', label: 'Backend & Databases' },
  { id: 'ops', label: 'Testing & DevOps' }
];

export const SKILLS: SkillItem[] = [
  { name: 'Python', group: 'ai', level: 'Primary' },
  { name: 'PyTorch', group: 'ai', level: 'Deep Learning' },
  { name: 'Scikit-Learn', group: 'ai', level: 'ML Pipelines' },
  { name: 'XGBoost / CatBoost', group: 'ai', level: 'Tabular AI' },
  { name: 'Grad-CAM / SHAP / LIME', group: 'ai', level: 'Explainable AI' },
  { name: 'Pandas / NumPy / OpenCV', group: 'ai', level: 'Data Audit' },
  { name: 'React 18 / 19', group: 'frontend', level: 'SPA UI' },
  { name: 'TypeScript', group: 'frontend', level: 'Strict Typing' },
  { name: 'Vite', group: 'frontend', level: 'Build Tooling' },
  { name: 'Tailwind CSS / CSS3', group: 'frontend', level: 'Design Systems' },
  { name: 'Kotlin / Jetpack Compose', group: 'frontend', level: 'Native Android' },
  { name: 'React Native / Expo', group: 'frontend', level: 'Cross-Platform' },
  { name: 'FastAPI', group: 'backend', level: 'Async REST' },
  { name: 'Node.js / Express', group: 'backend', level: 'Microservices' },
  { name: 'Streamlit', group: 'backend', level: 'ML Dashboards' },
  { name: 'SQLite / PostgreSQL', group: 'backend', level: 'SQL / ORM' },
  { name: 'MongoDB / Firestore', group: 'backend', level: 'NoSQL' },
  { name: 'Firebase / Supabase', group: 'backend', level: 'Auth & Hosting' },
  { name: 'Pytest / JUnit / Vitest', group: 'ops', level: 'Automated QA' },
  { name: 'Docker / Nginx', group: 'ops', level: 'Containers' },
  { name: 'Git / Oxlint', group: 'ops', level: 'Workflow & Lint' }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'webguru-mern',
    indexLabel: '01',
    organization: 'WebGuru Infosystem Pvt. Ltd.',
    shortOrg: 'WG',
    role: 'MERN Stack Developer Intern',
    duration: 'May 2026 – September 2026',
    location: 'Salt Lake, Sector V, Kolkata',
    domain: 'Full-Stack Web Development',
    status: 'Completed',
    summary:
      'Worked as a MERN Stack Developer Intern, gaining practical experience in modern full-stack web development. Focused on understanding application architecture and developing dynamic, responsive, database-driven web applications.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript'],
    outcomesLabel: 'Key Areas',
    outcomes: [
      'Full-stack application development.',
      'React.js frontend development.',
      'REST API development and integration.',
      'MongoDB database operations.',
      'Modern web development practices.'
    ],
    credentialLabel: 'Credential Link',
    credentialUrl: 'https://drive.google.com/file/d/1QeXpf4Uy05Sd-RnJ2m2R59BF-ReccYpY/view?usp=sharing'
  },
  {
    id: 'don-bosco-aws',
    indexLabel: '02',
    organization: 'Don Bosco Tech Society',
    shortOrg: 'DB',
    role: 'AWS Cloud Practitioner',
    domain: 'Cloud Computing',
    initiative: 'Accenture',
    status: 'Completed',
    summary:
      'Completed AWS Cloud Practitioner training through Don Bosco Tech Society under an initiative associated with Accenture, developing foundational knowledge of cloud computing and Amazon Web Services.',
    technologies: ['AWS', 'EC2', 'S3', 'IAM', 'RDS'],
    outcomesLabel: 'Key Learning Areas',
    outcomes: [
      'Cloud computing fundamentals.',
      'AWS global infrastructure.',
      'Core AWS services.',
      'Cloud security and IAM.',
      'AWS pricing and billing.',
      'Cloud architecture fundamentals.'
    ],
    achievement: 'Successfully completed the training and received a certificate.',
    credentialLabel: 'Credential Link',
    credentialUrl: 'https://drive.google.com/file/d/1WFgaFv541fICeob8eN0-b8Vog-We69Ut/view?usp=sharing'
  },
  {
    id: 'asd-ai-ml',
    indexLabel: '03',
    organization: 'Academy of Skills Development',
    shortOrg: 'ASD',
    role: 'Data Science, Machine Learning & AI Trainee',
    location: 'Salt Lake, Sector V, Kolkata',
    domain: 'Artificial Intelligence & Data Science',
    status: 'Completed',
    summary:
      'Completed practical training in Data Science, Machine Learning, and Artificial Intelligence using Python, with a focus on data-driven problem-solving and intelligent application development.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
    outcomesLabel: 'Key Learning Areas',
    outcomes: [
      'Python programming for data science.',
      'Data preprocessing and exploratory data analysis.',
      'Data visualization and statistical analysis.',
      'Supervised and unsupervised machine learning.',
      'Machine learning model development.',
      'Artificial intelligence fundamentals.',
      'Practical data science and ML projects.'
    ],
    credentialLabel: 'Credential Link',
    credentialUrl: 'https://drive.google.com/file/d/1z5c0niP8BWSXlE8bEf5ph1F_zGEysm8C/view?usp=sharing'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'breast-cancer-genai',
    code: 'PROJECT 01',
    title: 'Breast-Cancer-GenAI Benchmark',
    tagline: 'Leakage-Controlled CBIS-DDSM Mammography & XAI Research Pipeline',
    categories: ['AI & ML'],
    featured: true,
    summary:
      'Engineered an 8-stage forensic dataset audit resolving 3,568 CBIS-DDSM case records across 10,237 JPEGs and isolating 320 binary ROI masks before training an ImageNet-pretrained DenseNet-121 baseline.',
    architectureNote:
      'Stage 1 enforces SHA-256 deduplication and participant-grouped 70/15/15 splits across 1,566 participants (0 overlaps across splits). Stage 2 caches 512x512 letterboxed PNGs and pairs Youden-J validation calibration with Grad-CAM shortcut diagnostics for E1-E4 generative augmentation benchmarking.',
    metrics: ['3,568 Cases Audited', '0.7662 Test ROC-AUC', '10/10 Integrity Checks'],
    stack: ['PyTorch', 'DenseNet-121', 'Grad-CAM', 'Python 3.14', 'AMP fp16', 'Pytest']
  },
  {
    id: 'netguard-ai',
    code: 'PROJECT 02',
    title: 'NETGUARD AI',
    tagline: 'Network Intrusion Detection & 10-Class Threat Classification System',
    categories: ['AI & ML'],
    featured: true,
    summary:
      'Leakage-free Scikit-Learn binary and 10-class threat classifier trained on UNSW-NB15 flow records with 5-fold stratified CV, SQLite audit persistence, and a 16-page dark-navy Streamlit SOC dashboard.',
    architectureNote:
      'Applies train-only median/mode imputation and estimator-aware preprocessing inside ColumnTransformer pipelines, pairs composite validation selection across LR/DT/RF with path-confined .joblib inference, and logs single/batch threat audits into parameterized sqlite3 storage.',
    metrics: ['97.05% Attack Recall', '0.9837 ROC-AUC', '50/50 Pytest Passed'],
    stack: ['Python', 'Scikit-Learn', 'Streamlit', 'UNSW-NB15', 'SQLite', 'Pytest']
  },
  {
    id: 'ec-cirs',
    code: 'PROJECT 03',
    title: 'EC-CIRS Intelligence Platform',
    tagline: 'E-Commerce Customer Intelligence & Cosine Recommendation Engine',
    categories: ['Full-Stack Web', 'AI & ML'],
    featured: true,
    summary:
      'Full-stack SaaS analytics platform uniting 4 leakage-audited Scikit-Learn models with a 19-endpoint FastAPI backend and React 18 glassmorphic dashboard over 25,000 customer sessions.',
    architectureNote:
      'Eliminates post-checkout leakage (cart_abandoned) to calibrate real logistic conversion probabilities, selects K=3 K-Means behavioral cohorts via Silhouette & Davies-Bouldin evaluation, and serves sub-5ms KNN cosine product recommendations across 899 catalog items.',
    metrics: ['0.7629 Conversion AUC', '<5ms KNN Latency', '19 REST Endpoints'],
    stack: ['FastAPI', 'React 18', 'Vite', 'Scikit-Learn', 'SQLAlchemy', 'SQLite'],
    repoUrl: 'https://github.com/Deb-Kumar/EC-CIRS'
  },
  {
    id: 'quizmaster-ai',
    code: 'PROJECT 04',
    title: 'QuizMaster AI',
    tagline: 'Android Assessment Suite & Verifiable 4K Certificate Web Portal',
    categories: ['Mobile & Cloud', 'Full-Stack Web'],
    featured: true,
    summary:
      'Native Kotlin & Jetpack Compose Android quiz app paired with AI-assisted question generation, batch enrollment, offline active-exam recovery, and a live Firebase Hosting QR verification portal.',
    architectureNote:
      'Implements dual Student/Teacher Material 3 flows backed by Firebase Auth and Firestore rules, generates 300 DPI A4 & 4K bitmap certificates with embedded ZXing QR codes once Score > 80%, and serves instant cryptographic credential lookups on the web.',
    metrics: ['63/63 Tests Passed', '4K ZXing Certificates', 'Live Firebase Portal'],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase', 'Firestore', 'ZXing'],
    liveUrl: 'https://quizmaster-dd2f8.web.app/verify/',
    repoUrl: 'https://github.com/Deb-Kumar/QuizMaster'
  },
  {
    id: 'cardio-ai',
    code: 'PROJECT 05',
    title: 'CardioAI Risk Engine',
    tagline: 'Explainable Heart Disease Prediction with CatBoost, SHAP & LIME',
    categories: ['AI & ML', 'Full-Stack Web'],
    summary:
      'Healthcare AI platform benchmarking 7 ML classifiers on UCI Cleveland clinical records alongside interactive SHAP/LIME interpretability, AHA/ACC recommendations, and Dockerized React 19 + FastAPI delivery.',
    architectureNote:
      'Benchmarks CatBoost, Logistic Regression, LightGBM, XGBoost, SVM, Random Forest, and Gradient Boosting behind an async FastAPI + SQLAlchemy service with JWT role authentication and Nginx multi-stage Docker orchestration.',
    metrics: ['0.9578 CatBoost AUC', '7 Benchmarked Models', 'SHAP + LIME XAI'],
    stack: ['FastAPI', 'React 19', 'TypeScript', 'CatBoost', 'SHAP / LIME', 'Docker']
  },
  {
    id: 'expensex',
    code: 'PROJECT 06',
    title: 'ExpenseX Finance Suite',
    tagline: 'Personal Cash-Flow Intelligence, Threshold Alerts & Accounting Exports',
    categories: ['Full-Stack Web'],
    summary:
      'Full-stack personal finance tracker featuring multi-currency conversions (INR/USD/EUR/GBP/JPY), dynamic monthly budget threshold alerts, Recharts dashboards, and 1-click PDF & Excel statements.',
    architectureNote:
      'Combines JWT (HMAC-SHA256) and Google/Firebase OAuth authentication with sensitive-action re-authentication safeguards, OTP email verification via Nodemailer, and client-side jsPDF/SheetJS financial exports.',
    metrics: ['Multi-Currency Ledger', 'PDF & Excel Export', 'OAuth Re-Auth Guard'],
    stack: ['React 18', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Recharts']
  },
  {
    id: 'hospital-connected',
    code: 'PROJECT 07',
    title: 'Hospital Connected System',
    tagline: 'Unified Node/Express API for Native Android & React Web Clients',
    categories: ['Mobile & Cloud', 'Full-Stack Web'],
    summary:
      'Synchronized healthcare appointment platform where mobile patients on native Android and clinicians on the React web portal share a single Express + MongoDB REST contract.',
    architectureNote:
      'Enforces identical JWT bearer authentication and 4-tier RBAC (PATIENT, DOCTOR, RECEPTIONIST, ADMIN) across android-app/ and web-app/, eliminating divergent backend schemas.',
    metrics: ['1 Shared REST API', '2 Live Clients', '4 RBAC Clinical Roles'],
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'Android SDK', 'JWT']
  },
  {
    id: 'finvero',
    code: 'PROJECT 08',
    title: 'Finvero Cross-Platform',
    tagline: 'React Native & Expo SDK 57 Personal Finance App on Supabase',
    categories: ['Mobile & Cloud'],
    summary:
      'Cross-platform Android, iOS, and Web personal finance application built with Expo 57, React Native, TypeScript, and Supabase Auth/Database, verified by automated financial and storage integration scripts.',
    architectureNote:
      'Uses shared TypeScript financial domain calculators covered by tsx test runners alongside Expo Auth Session and React Navigation stack/tab flows.',
    metrics: ['iOS · Android · Web', 'Expo SDK 57', 'Integration Tested'],
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'React Navigation']
  }
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: '2025 – Present',
    status: 'Pursuing',
    badge: "MASTER'S DEGREE",
    title: 'Master of Computer Applications (MCA)',
    organization: 'Brainware University · Dept. of Computational Sciences',
    location: 'Barasat, West Bengal, 700125',
    detail:
      'Final-year postgraduate candidate specializing in Artificial Intelligence, Machine Learning, Cloud Computing, and Full-Stack Software Engineering in Barasat, Kolkata.'
  },
  {
    period: '2022 - 2025',
    status: 'Completed',
    badge: "BACHELOR'S DEGREE",
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Brainware University · Dept. of Computational Sciences',
    location: 'Barasat, West Bengal, 700125',
    detail:
      'Completed undergraduate degree building strong foundations in programming, data structures, databases, operating systems, and software engineering.'
  },
  {
    period: '2020 - 2022',
    status: 'Completed',
    badge: '12TH STANDARD',
    title: 'Higher Secondary Education (Class XII)',
    organization: 'Kanaidighi Deshapran Vidyapith (H.S.) · West Bengal Council of Higher Secondary Education (WBCHSE)',
    location: 'Kanaidighi, Purba Medinipur, West Bengal, 721444',
    detail:
      'Completed Higher Secondary (12th) studies in Chemistry, Biology, Nutrition, and Computer Science, building analytical problem solving and core computing foundations.'
  },
  {
    period: '2014 - 2020',
    status: 'Completed',
    badge: '10TH STANDARD',
    title: 'Secondary Education (Class X)',
    organization: 'Kanaidighi Deshapran Vidyapith (H.S.) · West Bengal Board of Secondary Education (WBBSE)',
    location: 'Kanaidighi, Purba Medinipur, West Bengal, 721444',
    detail:
      'Completed Secondary (10th) board examination with solid fundamentals in mathematics, science, and logical reasoning.'
  }
];
