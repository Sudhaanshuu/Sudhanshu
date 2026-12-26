import { GITHUB_PROJECTS } from './githubProjectsData';

export interface NavItem {
  href: string;
  id: string;
  label: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  note: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  details: string;
  highlights: string[];
  icon: 'web' | 'security' | 'ai' | 'design';
}

export interface TechCardItem {
  id: string;
  name: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
  icon: 'code' | 'server' | 'database' | 'brain' | 'wrench' | 'cloud';
}

export interface LiveProjectItem {
  id: string;
  title: string;
  domainLabel: string;
  url: string;
  description: string;
  caption: string;
  tags: string[];
  screenshot: {
    webp: string;
    png?: string;
    alt: string;
  };
  accent: 'teal' | 'coral' | 'multi';
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  years: string;
  cgpa: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  year?: string;
  issuer?: string;
  icon: 'trophy' | 'award' | 'medal' | 'cloud' | 'crown' | 'certificate';
}

export interface ArticleItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  url: string;
}

export type BookCategory = 'psychology' | 'novel' | 'technical';

export type BookSpineTheme = 'teal-deep' | 'teal' | 'coral' | 'ink' | 'cream';

export interface BookItem {
  id: string;
  title: string;
  spineTitle: string;
  author: string;
  spineAuthor: string;
  category: BookCategory;
  categoryLabel: string;
  theme: BookSpineTheme;
  heightLevel: 'short' | 'medium' | 'tall' | 'extra';
  widthLevel: 'slim' | 'standard' | 'thick';
  tilt?: 'left' | 'right';
  takeaway: string;
  themes: string[];
}

export const SITE_INFO = {
  brandFirst: 'Sudhanshu',
  brandLast: 'Kumar',
  role: 'Full Stack Developer, AI Engineer & Cybersecurity Enthusiast',
  email: 'sudhanshu@pixir.in',
  location: 'Chennai, India',
  formspreeAction: 'https://formspree.io/f/xlddonad',
  tagline: 'Building a smarter, safer digital world.',
  pixirBlogUrl: 'https://www.pixir.in/blog',
  socials: {
    github: 'https://github.com/sudhaanshuu',
    linkedin: 'https://www.linkedin.com/in/sudhanshuu/',
    leetcode: 'https://leetcode.com/u/imsudhanshuu/',
    geeksforgeeks: 'https://www.geeksforgeeks.org/user/sudhanshuu/',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#blog', id: 'blog', label: 'Blog' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export const HERO_STATS: StatItem[] = [
  {
    id: 'projects',
    value: '40+',
    label: 'Shipped Projects',
    note: 'Full-stack, AI & security builds',
  },
  {
    id: 'experience',
    value: '1.5+',
    label: 'Years Experience',
    note: 'Industry & internship delivery',
  },
  {
    id: 'hackathons',
    value: '30+',
    label: 'Hackathons',
    note: 'Rapid prototyping under pressure',
  },
  {
    id: 'live',
    value: '35+',
    label: 'Live Web Products',
    note: 'Pixir.in, Medicsys, Arogyam, VibeSift & more',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Modern & Scalable Web Apps',
    details:
      'Production-ready React, Next.js, and Node.js applications engineered for speed, SEO, and clean maintainability.',
    highlights: ['React / Next.js', 'REST APIs', 'Core Web Vitals'],
    icon: 'web',
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    description: 'Secure & Reliable Systems',
    details:
      'Security-first architecture, OWASP hardening, privacy-first client processing, and automated website vulnerability audits.',
    highlights: ['OWASP Hygiene', 'Turnstile / Auth', 'Privacy First'],
    icon: 'security',
  },
  {
    id: 'ai',
    title: 'AI & ML',
    description: 'Intelligent Solutions',
    details:
      'Applied machine learning, NLP workflows, and on-device WebGPU/WASM neural models that keep user data private.',
    highlights: ['On-Device AI', 'Python / ML', 'NLP Pipelines'],
    icon: 'ai',
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    description: 'Focused Product Interfaces',
    details:
      'Accessible, responsive interfaces with crisp design systems, balanced color hierarchies, and thoughtful interactions.',
    highlights: ['Design Systems', 'Mobile First', 'Accessibility'],
    icon: 'design',
  },
];

export const FEATURED_TECH_STACK: TechCardItem[] = [
  { id: 'java', name: 'Java' },
  { id: 'python', name: 'Python' },
  { id: 'react', name: 'React' },
  { id: 'nextjs', name: 'Next.js' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'cybersecurity', name: 'Cybersecurity' },
  { id: 'cloud', name: 'Cloud' },
];

export const VERIFIED_SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    icon: 'code',
    skills: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Web Development',
    icon: 'server',
    skills: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'Express.js'],
  },
  {
    category: 'Database & Backend',
    icon: 'database',
    skills: ['MongoDB', 'MySQL', 'Firebase', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'AI & Machine Learning',
    icon: 'brain',
    skills: ['Machine Learning', 'Deep Learning', 'NLP', 'TensorFlow', 'Scikit-learn'],
  },
  {
    category: 'Tools & Security',
    icon: 'wrench',
    skills: ['Git', 'Docker', 'Linux', 'Postman', 'Web Security'],
  },
  {
    category: 'Cloud & DevOps',
    icon: 'cloud',
    skills: ['AWS', 'Vercel', 'Netlify', 'GitHub Actions', 'CI/CD'],
  },
];

export const FEATURED_LIVE_PROJECTS: LiveProjectItem[] = GITHUB_PROJECTS.slice(0, 10).map(
  (proj) => ({
    id: proj.id,
    title: proj.title,
    domainLabel: proj.domainLabel || proj.title,
    url: proj.liveUrl || proj.repoUrl || 'https://github.com/sudhaanshuu',
    description: proj.description,
    caption: proj.caption,
    tags: proj.tags,
    screenshot: {
      webp: proj.screenshot,
      png: proj.screenshotFallback || proj.screenshot,
      alt: proj.screenshotAlt,
    },
    accent: proj.accent,
  })
);

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'AI Engineer',
    company: 'TCS',
    duration: 'Jul 2025 – Present',
    location: 'India',
    points: [
      'Working on AI engineering solutions, applied automation, and reliable enterprise workflows',
      'Collaborating across engineering teams to build, evaluate, and deliver intelligent systems',
      'Applying software engineering rigor, performance tuning, and security-first thinking in production',
    ],
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'Camplin',
    duration: 'Jun 2024 – Aug 2024',
    location: 'Remote',
    points: [
      'Developed responsive full-stack web applications using React and Node.js',
      'Implemented RESTful APIs and integrated third-party services',
      'Collaborated with cross-functional teams using Agile methodologies',
      'Optimized application performance resulting in 40% faster load times',
    ],
  },
  {
    role: 'Open Source Contributor',
    company: 'Various Projects',
    duration: '2023 – Present',
    location: 'Global',
    points: [
      'Contributed to multiple open-source projects on GitHub',
      'Maintained and developed educational resources for coding interviews',
      'Created tutorials and documentation for beginner developers',
      'Built community around placement preparation resources',
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'C.V. Raman Global University',
    years: '2022 – 2025',
    cgpa: '9.32',
  },
  {
    degree: 'Diploma in Computer Science',
    institution: 'Government Polytechnic Darbhanga',
    years: '2019 – 2022',
    cgpa: '8.9/10',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'leetcode',
    title: 'Global Rank 200 on LeetCode',
    detail: 'Weekly Contest competitive programming milestone.',
    issuer: 'LeetCode',
    icon: 'trophy',
  },
  {
    id: 'soh',
    title: '3rd Runner-Up in SOH-2022',
    detail: 'Recognized for innovative engineering and teamwork.',
    year: '2022',
    issuer: 'SOH Hackathon',
    icon: 'medal',
  },
  {
    id: 'worldskill',
    title: 'WorldSkills State Level Finalist',
    detail: 'Reached state-level finals in Cloud Computing.',
    year: '2024',
    issuer: 'WorldSkills India',
    icon: 'cloud',
  },
  {
    id: 'iitb',
    title: 'C++ Certification',
    detail: 'Verified certification in C++ programming fundamentals.',
    issuer: 'IIT Bombay',
    icon: 'certificate',
  },
  {
    id: 'jagran',
    title: '1st Place — Jagran Junior Award',
    detail: 'Top distinction recognized at the regional level.',
    year: '2019',
    issuer: 'Jagran Junior Award',
    icon: 'award',
  },
  {
    id: 'chess',
    title: '1st Place — Block Level Chess Contest',
    detail: 'Winner of the block-level strategic chess championship.',
    year: '2022',
    issuer: 'Block Chess Contest',
    icon: 'crown',
  },
];

export const PIXIR_ARTICLES: ArticleItem[] = [
  {
    id: 'why-i-built-pixir',
    category: 'Engineering Story',
    title:
      'Why I Built Pixir.in: Owning a Domain, the remove.bg Gap, Turnstile & Razorpay',
    summary:
      'The raw indie story behind pixir.in: fixing in-browser AI cutouts, owning a domain, Razorpay, rate limits, and Cloudflare Turnstile.',
    date: 'December 2, 2026',
    readTime: '7 min read',
    url: 'https://www.pixir.in/blog/why-i-built-pixir-raw-human-story',
  },
  {
    id: 'bria-licensing-story',
    category: 'AI & Licensing',
    title:
      'Why We Temporarily Paused BRIA RMBG-1.4 on Pixir: An Honest Indie Dev Licensing Story',
    summary:
      'An open look at why Pixir temporarily paused the BRIA RMBG-1.4 model: open-weights vs commercial AI licensing and indie dev lessons.',
    date: 'October 22, 2026',
    readTime: '6 min read',
    url: 'https://www.pixir.in/blog/why-we-paused-bria-rmbg-licensing-story',
  },
  {
    id: 'remove-bg-alternatives',
    category: 'AI Tools',
    title: 'remove.bg Is Shutting Down on Dec 1, 2026: Best Free Standalone Alternatives',
    summary:
      'Why Pixir stands out as a free, unlimited, no-login browser alternative with full HD and 4K export quality.',
    date: 'October 6, 2026',
    readTime: '8 min read',
    url: 'https://www.pixir.in/blog/remove-bg-shutting-down-free-alternatives',
  },
  {
    id: 'pixir-vs-remove-bg',
    category: 'Deep Dive',
    title: 'Pixir vs remove.bg: Which Free Background Remover is Better?',
    summary:
      'Detailed comparison showing how on-device WebAssembly AI eliminates low-res preview limits, credit costs, and privacy risks.',
    date: 'September 10, 2026',
    readTime: '9 min read',
    url: 'https://www.pixir.in/blog/pixir-vs-remove-bg',
  },
  {
    id: 'free-bg-removal-guide',
    category: 'Tutorial',
    title: 'How to Remove Background from Any Image for Free (2026 Guide)',
    summary:
      'Step-by-step tutorial using in-browser AI with zero watermarks, no login, and full HD PNG exports.',
    date: 'September 11, 2026',
    readTime: '8 min read',
    url: 'https://www.pixir.in/blog/how-to-remove-background-from-image-free',
  },
  {
    id: 'product-photos-guide',
    category: 'E-Commerce',
    title: 'How to Get Perfect Product Photos with a Free Background Remover',
    summary:
      'Boost e-commerce conversion rates on Shopify, Amazon, and Etsy with clean white-background product shots using free on-device AI.',
    date: 'September 8, 2026',
    readTime: '7 min read',
    url: 'https://www.pixir.in/blog/background-remover-product-photos',
  },
];

export const BOOKS_DATA: BookItem[] = [
  {
    id: 'courage-to-be-disliked',
    title: 'The Courage to Be Disliked',
    spineTitle: 'The Courage to Be Disliked',
    author: 'Ichiro Kishimi & Fumitake Koga',
    spineAuthor: 'Kishimi & Koga',
    category: 'psychology',
    categoryLabel: 'Psychology',
    theme: 'teal-deep',
    heightLevel: 'tall',
    widthLevel: 'standard',
    takeaway:
      'An introduction to Adlerian psychology on separating your own tasks from others’ expectations, letting go of constant approval, and living deliberately in the present.',
    themes: ['Adlerian Psychology', 'Boundaries', 'Self-Acceptance'],
  },
  {
    id: 'surrounded-by-idiots',
    title: 'Surrounded by Idiots',
    spineTitle: 'Surrounded by Idiots',
    author: 'Thomas Erikson',
    spineAuthor: 'Erikson',
    category: 'psychology',
    categoryLabel: 'Psychology',
    theme: 'coral',
    heightLevel: 'short',
    widthLevel: 'standard',
    takeaway:
      'A practical four-color behavioral lens (Red, Yellow, Green, Blue) that makes collaboration smoother by adapting how you communicate across working styles.',
    themes: ['Communication', 'Team Dynamics', 'Behavior'],
  },
  {
    id: 'thinking-fast-and-slow',
    title: 'Thinking, Fast and Slow',
    spineTitle: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    spineAuthor: 'Kahneman',
    category: 'psychology',
    categoryLabel: 'Psychology',
    theme: 'cream',
    heightLevel: 'extra',
    widthLevel: 'thick',
    takeaway:
      'Contrasts fast intuitive heuristics (System 1) with slower analytical reasoning (System 2), exposing everyday cognitive biases behind judgment and engineering trade-offs.',
    themes: ['Cognitive Bias', 'Decision Making', 'Heuristics'],
  },
  {
    id: 'mans-search-for-meaning',
    title: "Man's Search for Meaning",
    spineTitle: "Man's Search for Meaning",
    author: 'Viktor E. Frankl',
    spineAuthor: 'Frankl',
    category: 'psychology',
    categoryLabel: 'Psychology',
    theme: 'ink',
    heightLevel: 'medium',
    widthLevel: 'slim',
    takeaway:
      'A profound reflection on resilience and logotherapy: even under extreme constraint, purpose and how we choose to respond remain uniquely ours.',
    themes: ['Resilience', 'Logotherapy', 'Purpose'],
  },
  {
    id: '1984',
    title: '1984',
    spineTitle: '1984',
    author: 'George Orwell',
    spineAuthor: 'Orwell',
    category: 'novel',
    categoryLabel: 'Novel',
    theme: 'coral',
    heightLevel: 'medium',
    widthLevel: 'slim',
    takeaway:
      'A stark cautionary classic on ubiquitous surveillance, controlled language, and why user privacy and independent thought must be engineered, not assumed.',
    themes: ['Dystopian Fiction', 'Privacy', 'Critical Thought'],
  },
  {
    id: 'the-alchemist',
    title: 'The Alchemist',
    spineTitle: 'The Alchemist',
    author: 'Paulo Coelho',
    spineAuthor: 'Coelho',
    category: 'novel',
    categoryLabel: 'Novel',
    theme: 'teal',
    heightLevel: 'short',
    widthLevel: 'slim',
    takeaway:
      'A concise philosophical fable about staying curious, committing to an unfamiliar path, and recognizing how the craft of the journey transforms the builder.',
    themes: ['Philosophical Novel', 'Curiosity', 'Persistence'],
  },
  {
    id: 'the-cuckoos-egg',
    title: "The Cuckoo's Egg",
    spineTitle: "The Cuckoo's Egg",
    author: 'Clifford Stoll',
    spineAuthor: 'Stoll',
    category: 'technical',
    categoryLabel: 'Technical',
    theme: 'ink',
    heightLevel: 'tall',
    widthLevel: 'standard',
    takeaway:
      'The true story of tracing a 75-cent accounting anomaly in 1986 into an international cyber-espionage trail — pure methodical curiosity and forensic patience.',
    themes: ['Cybersecurity', 'Forensics', 'Systems'],
  },
  {
    id: 'sandworm',
    title: 'Sandworm',
    spineTitle: 'Sandworm',
    author: 'Andy Greenberg',
    spineAuthor: 'Greenberg',
    category: 'technical',
    categoryLabel: 'Technical',
    theme: 'teal-deep',
    heightLevel: 'tall',
    widthLevel: 'standard',
    takeaway:
      'Investigative reporting on NotPetya and state-grade cyber operations, showing how everyday infrastructure and software supply chains carry real-world stakes.',
    themes: ['Threat Intel', 'Critical Infra', 'AppSec'],
  },
  {
    id: 'security-engineering',
    title: 'Security Engineering',
    spineTitle: 'Security Engineering',
    author: 'Ross Anderson',
    spineAuthor: 'Anderson',
    category: 'technical',
    categoryLabel: 'Technical',
    theme: 'cream',
    heightLevel: 'extra',
    widthLevel: 'thick',
    takeaway:
      'The comprehensive treatise on designing dependable systems against real adversaries — balancing cryptography, protocols, economics, and human psychology.',
    themes: ['Threat Modeling', 'Cryptography', 'Dependability'],
  },
  {
    id: 'the-alignment-problem',
    title: 'The Alignment Problem',
    spineTitle: 'The Alignment Problem',
    author: 'Brian Christian',
    spineAuthor: 'Christian',
    category: 'technical',
    categoryLabel: 'Technical',
    theme: 'teal',
    heightLevel: 'tall',
    widthLevel: 'standard',
    tilt: 'right',
    takeaway:
      'Bridges machine learning history, reward misspecification, and model interpretability — essential perspective when building applied AI systems people rely on.',
    themes: ['AI Safety', 'Machine Learning', 'Interpretability'],
  },
];
