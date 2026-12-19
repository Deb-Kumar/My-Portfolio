import { SKILLS } from '../../../data/portfolioData';
import type { OrbitalConfig, SkillCategoryOption, TechCategoryId, TechNodeItem } from './skills.types';

export const UNIVERSE_CATEGORIES: SkillCategoryOption[] = [
  { id: 'all', label: 'All Technologies' },
  { id: 'ai', label: 'AI / ML & Data' },
  { id: 'frontend', label: 'Frontend & Mobile' },
  { id: 'backend', label: 'Backend & Databases' },
  { id: 'ops', label: 'Testing & DevOps' }
];

const CATEGORY_LABELS: Record<TechCategoryId, string> = {
  ai: 'AI / ML & Data',
  frontend: 'Frontend & Mobile',
  backend: 'Backend & Databases',
  ops: 'Testing & DevOps'
};

/**
 * Looks up configured proficiency level from existing portfolioData.ts SKILLS
 * without inventing percentages or years of experience.
 */
function findConfiguredProficiency(techName: string): string | undefined {
  const normalized = techName.toLowerCase();
  const match = SKILLS.find((item) => {
    const tokens = item.name
      .toLowerCase()
      .split('/')
      .map((part) => part.trim());
    return (
      item.name.toLowerCase() === normalized ||
      tokens.some((token) => token === normalized || normalized.includes(token) || token.includes(normalized))
    );
  });
  return match?.level;
}

/**
 * Generates well-spaced 3D orbital coordinates across multiple shells & inclinations
 * using a golden-angle Fibonacci distribution so nodes never collapse onto one plane.
 */
function buildOrbitalConfig(index: number, total: number): OrbitalConfig {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const t = (index + 0.5) / total;
  // Keep vertical spread within [-0.82, 0.82] so nodes avoid direct polar overlap
  const yNorm = 1 - 2 * t;
  const clampedY = Math.max(-0.82, Math.min(0.82, yNorm));
  const radialScale = Math.sqrt(Math.max(0.08, 1 - clampedY * clampedY));
  const theta = goldenAngle * index + (index % 3) * 0.28;

  // Alternate across 3 distinct orbital shells for rich Z-depth
  const shellOffsets = [3.65, 4.45, 5.25];
  const radius = shellOffsets[index % shellOffsets.length] + ((index % 5) - 2) * 0.14;

  const x = Math.cos(theta) * radialScale * radius;
  const y = clampedY * (radius * 0.72);
  const z = Math.sin(theta) * radialScale * radius;

  return {
    position: [Number(x.toFixed(3)), Number(y.toFixed(3)), Number(z.toFixed(3))],
    radius: Number(radius.toFixed(2)),
    floatAmplitude: 0.12 + (index % 4) * 0.03,
    floatSpeed: 0.85 + (index % 5) * 0.14,
    phase: Number(((index * 1.17) % (Math.PI * 2)).toFixed(2))
  };
}

interface RawTechSeed {
  id: string;
  name: string;
  categoryId: TechCategoryId;
  description: string;
  accentColor: string;
  svgMarkup: string;
}

const RAW_TECH_SEEDS: RawTechSeed[] = [
  // ================= AI / ML & DATA (11) =================
  {
    id: 'python',
    name: 'Python',
    categoryId: 'ai',
    description:
      'Primary language for machine learning pipelines, deep learning research, data preprocessing, and FastAPI backend services.',
    accentColor: '#3776AB',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M31.7 8c-12 0-11.2 5.2-11.2 5.2v5.4h11.4v1.6H16s-7.6-.9-7.6 11.2 6.6 11.7 6.6 11.7h4v-5.6s-.2-6.6 6.5-6.6h11.2s6.3.1 6.3-6.1V14.2S43.9 8 31.7 8Zm-6.2 3.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Z" fill="#3776AB"/>
      <path d="M32.3 56c12 0 11.2-5.2 11.2-5.2v-5.4H32.1v-1.6H48s7.6.9 7.6-11.2-6.6-11.7-6.6-11.7h-4v5.6s.2 6.6-6.5 6.6H27.3s-6.3-.1-6.3 6.1v10.6S20.1 56 32.3 56Zm6.2-3.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Z" fill="#FFD43B"/>
    </svg>`
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-Learn',
    categoryId: 'ai',
    description:
      'Classical machine learning library powering leakage-guarded preprocessing pipelines, cross-validation, and benchmark classifiers.',
    accentColor: '#F7931E',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="36" r="14" fill="#3499CD"/>
      <circle cx="42" cy="26" r="11" fill="#F7931E" fill-opacity="0.92"/>
      <path d="M18 39c2 4 7 6 12 4" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    id: 'pandas',
    name: 'Pandas',
    categoryId: 'ai',
    description:
      'Data manipulation and tabular auditing library for feature engineering, cleaning, and leakage verification.',
    accentColor: '#150458',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="10" width="7" height="20" rx="2" fill="#268BFF"/>
      <rect x="16" y="34" width="7" height="20" rx="2" fill="#268BFF"/>
      <rect x="28" y="18" width="7" height="10" rx="2" fill="#FFCA00"/>
      <rect x="28" y="32" width="7" height="22" rx="2" fill="#268BFF"/>
      <rect x="40" y="10" width="7" height="22" rx="2" fill="#E70488"/>
      <rect x="40" y="36" width="7" height="18" rx="2" fill="#268BFF"/>
    </svg>`
  },
  {
    id: 'numpy',
    name: 'NumPy',
    categoryId: 'ai',
    description:
      'Foundational N-dimensional array computing library powering vectorized math, tensors, and matrix operations.',
    accentColor: '#4DABCF',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" fill="#4DABCF" fill-opacity="0.2" stroke="#4DABCF" stroke-width="3"/>
      <path d="M22 42V22l20 20V22" stroke="#4DABCF" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`
  },
  {
    id: 'opencv',
    name: 'OpenCV',
    categoryId: 'ai',
    description:
      'Computer vision toolkit used for image preprocessing, perceptual hashing, and forensic duplicate detection.',
    accentColor: '#5C3EE8',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 10a10 10 0 1 1-8.6 15l4.4-2.5a5 5 0 1 0 4.2-7.5V10Z" fill="#FF3B30"/>
      <path d="M19 34a10 10 0 1 0 8.6 15l-4.4-2.5a5 5 0 1 1-4.2-7.5V34Z" fill="#22C55E"/>
      <path d="M45 34a10 10 0 1 1-8.6 15l4.4-2.5a5 5 0 1 0 4.2-7.5V34Z" fill="#268BFF"/>
    </svg>`
  },
  {
    id: 'matplotlib',
    name: 'Matplotlib',
    categoryId: 'ai',
    description:
      'Comprehensive Python 2D plotting library for visualizing distributions, model metrics, and exploratory data analysis.',
    accentColor: '#11557C',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="21" fill="#11557C" fill-opacity="0.2" stroke="#38BDF8" stroke-width="2.5"/>
      <path d="M32 32V12a20 20 0 0 1 17 9.5L32 32Z" fill="#F97316"/>
      <path d="M32 32l17-10.5A20 20 0 0 1 42 49L32 32Z" fill="#22C55E"/>
      <path d="M32 32l-13-13A18 18 0 0 0 16 42l16-10Z" fill="#38BDF8"/>
      <circle cx="32" cy="32" r="4.5" fill="#fff"/>
    </svg>`
  },
  {
    id: 'seaborn',
    name: 'Seaborn',
    categoryId: 'ai',
    description:
      'Statistical data visualization library built on Matplotlib for heatmaps, correlation matrices, and distribution plots.',
    accentColor: '#4C72B0',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="21" fill="#4C72B0" fill-opacity="0.22" stroke="#4C72B0" stroke-width="2.6"/>
      <path d="M13 38c6-10 12-10 18 0s12 10 20-2" stroke="#38BDF8" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      <path d="M13 28c7-8 14-6 20 3s12 8 18-3" stroke="#818CF8" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`
  },

  // ================= FRONTEND & MOBILE =================
  {
    id: 'react',
    name: 'React 18 / 19',
    categoryId: 'frontend',
    description:
      'Declarative UI library for building responsive single-page web applications, interactive data views, and 3D scenes.',
    accentColor: '#61DAFB',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="4.5" fill="#61DAFB"/>
      <ellipse cx="32" cy="32" rx="22" ry="8.5" stroke="#61DAFB" stroke-width="2.6" fill="none"/>
      <ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(60 32 32)" stroke="#61DAFB" stroke-width="2.6" fill="none"/>
      <ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(120 32 32)" stroke="#61DAFB" stroke-width="2.6" fill="none"/>
    </svg>`
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    categoryId: 'frontend',
    description:
      'Statically typed JavaScript superset enforcing strict API contracts, safer refactoring, and maintainable UI architectures.',
    accentColor: '#3178C6',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="44" height="44" rx="8" fill="#3178C6"/>
      <path d="M18 28h15M25.5 28v18" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <path d="M45 31c-2.5-1.5-7-1.2-7.8 2-.8 3.1 8 3.6 7.8 7.8-.2 3.8-5.5 4.7-9.2 2.4" stroke="#fff" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    id: 'vite',
    name: 'Vite',
    categoryId: 'frontend',
    description:
      'Next-generation frontend build tool delivering instant HMR and optimized code-split production bundles.',
    accentColor: '#646CFF',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M54 14L32 54 10 14l22 6 22-6Z" fill="#646CFF" fill-opacity="0.25" stroke="#646CFF" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M37 10L24 33h9l-4 15 15-23h-9l2-15Z" fill="#FFCA28"/>
    </svg>`
  },
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    categoryId: 'frontend',
    description:
      'Utility-first styling framework used to craft responsive, dark/light-aware design systems and glassmorphic surfaces.',
    accentColor: '#38BDF8',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 18c-6.4 0-10.4 3.2-12 9.6 2.4-3.2 5.2-4.4 8.4-3.6 1.8.5 3.1 1.8 4.6 3.3 2.4 2.4 5.2 5.1 11 5.1 6.4 0 10.4-3.2 12-9.6-2.4 3.2-5.2 4.4-8.4 3.6-1.8-.5-3.1-1.8-4.6-3.3C40.6 20.7 37.8 18 32 18ZM20 32.4c-6.4 0-10.4 3.2-12 9.6 2.4-3.2 5.2-4.4 8.4-3.6 1.8.5 3.1 1.8 4.6 3.3 2.4 2.4 5.2 5.1 11 5.1 6.4 0 10.4-3.2 12-9.6-2.4 3.2-5.2 4.4-8.4 3.6-1.8-.5-3.1-1.8-4.6-3.3-2.4-2.4-5.2-5.1-11-5.1Z" fill="#38BDF8"/>
    </svg>`
  },
  {
    id: 'css3',
    name: 'CSS3',
    categoryId: 'frontend',
    description:
      'Modern web styling standard powering custom keyframe animations, masks, gradients, grid layouts, and responsive design.',
    accentColor: '#264DE4',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 10h38l-3.5 38L32 54l-15.5-6L13 10Z" fill="#264DE4"/>
      <path d="M22 20h20l-1 8H24l.5 6H40l-1 10-7 2.2-7-2.2-.4-4.5" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    categoryId: 'frontend',
    description:
      'Modern statically typed JVM & Android language for building expressive, concise native mobile applications.',
    accentColor: '#7F52FF',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kt" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#E44857"/>
          <stop offset="50%" stop-color="#C711E1"/>
          <stop offset="100%" stop-color="#7F52FF"/>
        </linearGradient>
      </defs>
      <polygon points="12,12 52,12 32,32 52,52 12,52" fill="url(#kt)"/>
    </svg>`
  },
  {
    id: 'jetpack-compose',
    name: 'Jetpack Compose',
    categoryId: 'frontend',
    description:
      'Android declarative UI toolkit for crafting reactive native screens, state-driven components, and smooth animations.',
    accentColor: '#4285F4',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,8 52,20 52,44 32,56 12,44 12,20" fill="#4285F4" fill-opacity="0.2" stroke="#4285F4" stroke-width="3"/>
      <polygon points="32,19 43,25.5 43,38.5 32,45 21,38.5 21,25.5" fill="#3DDC84"/>
    </svg>`
  },
  {
    id: 'react-native',
    name: 'React Native',
    categoryId: 'frontend',
    description:
      'Cross-platform mobile framework for building native iOS and Android apps with shared React architecture.',
    accentColor: '#00D8FF',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="9" width="24" height="46" rx="5" fill="#00D8FF" fill-opacity="0.14" stroke="#00D8FF" stroke-width="2.5"/>
      <circle cx="32" cy="32" r="3" fill="#00D8FF"/>
      <ellipse cx="32" cy="32" rx="14" ry="5.5" stroke="#00D8FF" stroke-width="2" fill="none"/>
      <ellipse cx="32" cy="32" rx="14" ry="5.5" transform="rotate(60 32 32)" stroke="#00D8FF" stroke-width="2" fill="none"/>
      <ellipse cx="32" cy="32" rx="14" ry="5.5" transform="rotate(120 32 32)" stroke="#00D8FF" stroke-width="2" fill="none"/>
    </svg>`
  },
  {
    id: 'expo',
    name: 'Expo',
    categoryId: 'frontend',
    description:
      'Universal React Native platform streamlining native device APIs, over-the-air updates, and mobile app builds.',
    accentColor: '#A855F7',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 46L28.5 18.5c1.6-2.6 5.4-2.6 7 0L52 46c1.1 1.9-.6 4-2.6 3.3l-15-8.7a4.8 4.8 0 0 0-4.8 0l-15 8.7c-2 .7-3.7-1.4-2.6-3.3Z" fill="#A855F7"/>
    </svg>`
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    categoryId: 'frontend',
    description:
      'Core web programming language powering interactive UI logic, async API integrations, and full-stack Node.js services.',
    accentColor: '#F7DF1E',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="44" height="44" rx="8" fill="#F7DF1E"/>
      <path d="M29 30v13.5c0 3.4-2 5-5 5-2.2 0-3.8-1-4.8-2.5" stroke="#111" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M46 33c-2.2-1.4-6-1.2-6.8 1.8-.7 2.8 7.2 3.2 7 7.2-.2 3.4-4.8 4.4-8.2 2.2" stroke="#111" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    categoryId: 'frontend',
    description:
      'Responsive CSS component framework for rapid grid layouts, navigation patterns, and cross-browser UI prototyping.',
    accentColor: '#7952B3',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="44" height="44" rx="11" fill="#7952B3"/>
      <text x="32" y="42" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="30" font-weight="800">B</text>
    </svg>`
  },

  // ================= BACKEND & DATABASES =================
  {
    id: 'fastapi',
    name: 'FastAPI',
    categoryId: 'backend',
    description:
      'High-performance async Python API framework powering ML inference endpoints, schema validation, and REST services.',
    accentColor: '#009688',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="22" fill="#009688"/>
      <path d="M35 14L20 35h11l-2 15 15-21H33l2-15Z" fill="#fff"/>
    </svg>`
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    categoryId: 'backend',
    description:
      'Event-driven JavaScript runtime for scalable REST backends, real-time APIs, and full-stack tooling.',
    accentColor: '#5FA04E',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,8 53,20 53,44 32,56 11,44 11,20" fill="#5FA04E" fill-opacity="0.22" stroke="#5FA04E" stroke-width="3"/>
      <text x="32" y="37" text-anchor="middle" fill="#5FA04E" font-family="monospace" font-size="14" font-weight="800">JS</text>
    </svg>`
  },
  {
    id: 'express',
    name: 'Express.js',
    categoryId: 'backend',
    description:
      'Minimalist Node.js web framework used for structured RESTful routing, JWT middleware, and MERN backend services.',
    accentColor: '#94A3B8',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="21" fill="#94A3B8" fill-opacity="0.16" stroke="#94A3B8" stroke-width="2.5"/>
      <text x="32" y="38" text-anchor="middle" fill="#E2E8F0" font-family="sans-serif" font-size="20" font-weight="700">ex</text>
    </svg>`
  },
  {
    id: 'streamlit',
    name: 'Streamlit',
    categoryId: 'backend',
    description:
      'Interactive Python web framework for rapid ML model dashboards, explainability demos, and data exploration.',
    accentColor: '#FF4B4B',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 14l20 12-20 12-20-12 20-12Z" fill="#FF4B4B"/>
      <path d="M14 34l18 11 18-11v9L32 54 14 43v-9Z" fill="#FF4B4B" fill-opacity="0.72"/>
    </svg>`
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    categoryId: 'backend',
    description:
      'Lightweight embedded relational database ideal for local persistence, offline-first apps, and fast prototyping.',
    accentColor: '#0F80CC',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="18" rx="18" ry="7" fill="#0F80CC"/>
      <path d="M14 18v28c0 3.9 8.1 7 18 7s18-3.1 18-7V18" fill="#0F80CC" fill-opacity="0.25" stroke="#0F80CC" stroke-width="2.8"/>
      <path d="M14 32c0 3.9 8.1 7 18 7s18-3.1 18-7" stroke="#0F80CC" stroke-width="2.5" fill="none"/>
    </svg>`
  },
  {
    id: 'mysql',
    name: 'MySQL',
    categoryId: 'backend',
    description:
      'Relational SQL database management system used for structured schemas, joins, indexing, and transactional backends.',
    accentColor: '#00758F',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="21" fill="#00758F" fill-opacity="0.22" stroke="#00758F" stroke-width="2.6"/>
      <path d="M16 40c4-11 14-18 25-17 4 .4 7 2.5 8 5-5 0-9 2-11 6 3 0 6 1.5 8 4-5 1-10-1-13-4-4 3-9 5-17 6Z" fill="#F29111"/>
    </svg>`
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    categoryId: 'backend',
    description:
      'Document-oriented NoSQL database used across MERN applications for flexible JSON-like schemas and fast aggregation.',
    accentColor: '#47A248',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 9c8 10 13 18 13 28 0 8.5-5.2 14.5-11.5 17v4h-3v-4C24.2 51.5 19 45.5 19 37c0-10 5-18 13-28Z" fill="#47A248"/>
      <path d="M32 12v42" stroke="#A7F3D0" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'firestore',
    name: 'Firestore',
    categoryId: 'backend',
    description:
      'Serverless NoSQL document database with real-time listeners, offline sync, and declarative security rules.',
    accentColor: '#FFA000',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 20l18-8 18 8-18 8-18-8Z" fill="#FFCA28"/>
      <path d="M14 32l18-8 18 8-18 8-18-8Z" fill="#FFA000"/>
      <path d="M14 44l18-8 18 8-18 8-18-8Z" fill="#F57C00"/>
    </svg>`
  },
  {
    id: 'firebase',
    name: 'Firebase',
    categoryId: 'backend',
    description:
      'Cloud app platform powering authentication, global edge hosting, real-time data sync, and serverless workflows.',
    accentColor: '#FFCA28',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 46L23 12l8.5 16L16 46Z" fill="#FFA000"/>
      <path d="M16 46l22.5-27L48 46 32 54 16 46Z" fill="#FFCA28"/>
      <path d="M16 46l15.5-18 7 12L16 46Z" fill="#F57C00" fill-opacity="0.7"/>
    </svg>`
  },
  {
    id: 'supabase',
    name: 'Supabase',
    categoryId: 'backend',
    description:
      'Open-source Postgres developer platform providing relational storage, row-level security, and instant REST APIs.',
    accentColor: '#3ECF8E',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M35.5 53c-1.4 1.8-4.3.8-4.3-1.5V34h18.2c2.8 0 4.4 3.2 2.6 5.4L35.5 53Z" fill="#3ECF8E"/>
      <path d="M28.5 11c1.4-1.8 4.3-.8 4.3 1.5V30H14.6c-2.8 0-4.4-3.2-2.6-5.4L28.5 11Z" fill="#3ECF8E" fill-opacity="0.78"/>
    </svg>`
  },

  // ================= TESTING & DEVOPS (7) =================
  {
    id: 'pytest',
    name: 'Pytest',
    categoryId: 'ops',
    description:
      'Python testing framework used for automated ML pipeline checks, leakage regression suites, and FastAPI verification.',
    accentColor: '#0A9EDC',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="8" height="36" rx="3" fill="#0A9EDC"/>
      <rect x="25" y="14" width="8" height="26" rx="3" fill="#22C55E"/>
      <rect x="36" y="14" width="8" height="32" rx="3" fill="#FACC15"/>
      <rect x="47" y="14" width="8" height="20" rx="3" fill="#EF4444"/>
    </svg>`
  },
  {
    id: 'docker',
    name: 'Docker',
    categoryId: 'ops',
    description:
      'Containerization platform packaging backend services, ML runtimes, and frontend builds for reproducible deployment.',
    accentColor: '#2496ED',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="26" width="7" height="6" rx="1" fill="#2496ED"/>
      <rect x="27" y="26" width="7" height="6" rx="1" fill="#2496ED"/>
      <rect x="36" y="26" width="7" height="6" rx="1" fill="#2496ED"/>
      <rect x="27" y="18" width="7" height="6" rx="1" fill="#2496ED"/>
      <path d="M10 34h37c2 0 5-2 6-5 2 2 2 7-2 11-5 6-14 9-23 9-12 0-19-6-18-15Z" fill="#2496ED"/>
    </svg>`
  },
  {
    id: 'git',
    name: 'Git',
    categoryId: 'ops',
    description:
      'Distributed version control system for clean branching, atomic commits, and collaborative engineering workflows.',
    accentColor: '#F05032',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="16" width="32" height="32" rx="6" transform="rotate(45 32 32)" fill="#F05032"/>
      <circle cx="32" cy="24" r="3.2" fill="#fff"/>
      <circle cx="32" cy="40" r="3.2" fill="#fff"/>
      <circle cx="40" cy="32" r="3.2" fill="#fff"/>
      <path d="M32 24v16M32 24l8 8" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'github',
    name: 'GitHub',
    categoryId: 'ops',
    description:
      'Code hosting and collaboration platform for pull requests, repository management, issue tracking, and CI workflows.',
    accentColor: '#E2E8F0',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 10a22 22 0 0 0-7 42.9c1.1.2 1.5-.5 1.5-1v-3.7c-6.1 1.3-7.4-2.6-7.4-2.6-1-2.5-2.4-3.2-2.4-3.2-2-1.4.2-1.4.2-1.4 2.2.2 3.4 2.3 3.4 2.3 2 3.4 5.2 2.4 6.4 1.8.2-1.4.8-2.4 1.4-2.9-4.9-.6-10-2.4-10-10.8 0-2.4.9-4.4 2.3-5.9-.2-.6-1-2.8.2-5.8 0 0 1.9-.6 6.1 2.3a21 21 0 0 1 11.1 0c4.2-2.9 6.1-2.3 6.1-2.3 1.2 3 .4 5.2.2 5.8 1.4 1.5 2.3 3.5 2.3 5.9 0 8.4-5.1 10.2-10 10.8.8.7 1.5 2 1.5 4.1v6c0 .6.4 1.2 1.5 1A22 22 0 0 0 32 10Z" fill="#E2E8F0"/>
    </svg>`
  },
  {
    id: 'vs-code',
    name: 'VS Code',
    categoryId: 'ops',
    description:
      'Primary code editor configured with TypeScript IntelliSense, Python notebooks, debugging tools, and Git integration.',
    accentColor: '#007ACC',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 11l8 4v34l-8 4-24-21 24-21Z" fill="#007ACC"/>
      <path d="M12 22l5-3 29 26v-10L17 19l-5 3Z" fill="#1F9CF0"/>
      <path d="M12 42l5 3 29-26v10L17 45l-5-3Z" fill="#1F9CF0"/>
    </svg>`
  },
  {
    id: 'aws',
    name: 'AWS',
    categoryId: 'ops',
    description:
      'Amazon Web Services cloud fundamentals spanning EC2 compute, S3 object storage, IAM security, and RDS databases.',
    accentColor: '#FF9900',
    svgMarkup: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <text x="32" y="34" text-anchor="middle" fill="#F8FAFC" font-family="sans-serif" font-size="18" font-weight="800">aws</text>
      <path d="M14 41c10 7 25 7 35 1" stroke="#FF9900" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      <path d="M45 38l5 3-2 5" stroke="#FF9900" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`
  }
];

export const TECHNOLOGIES: TechNodeItem[] = RAW_TECH_SEEDS.map((seed, index) => ({
  ...seed,
  categoryLabel: CATEGORY_LABELS[seed.categoryId],
  proficiency: findConfiguredProficiency(seed.name),
  orbital: buildOrbitalConfig(index, RAW_TECH_SEEDS.length)
}));
