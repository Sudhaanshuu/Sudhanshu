export interface NavItem {
  href: string;
  id: string;
  label: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: 'rocket' | 'trophy' | 'award' | 'pin';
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
  category: string;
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
  tagline: string;
  description: string;
  caption: string;
  tags: string[];
  screenshot?: {
    webp: string;
    png: string;
    alt: string;
  };
  icon: 'leaf' | 'shield' | 'cube';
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
  visual: 'story' | 'licensing' | 'ai';
}

export interface ProductBacklinkItem {
  id: string;
  name: string;
  role: string;
  tag: string;
  url: string;
  placeholderNote: string;
}

export const SITE_INFO = {
  brandFirst: 'Sudhanshu',
  brandLast: 'Kumar',
  role: 'Full Stack Developer, AI Engineer & Cybersecurity Enthusiast',
  email: 'sudhanshu@pixir.in',
  phone: '+91 825222****',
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
  { id: 'projects', value: '10+', label: 'Projects', icon: 'rocket' },
  { id: 'experience', value: '1.5+', label: 'Years Experience', icon: 'trophy' },
  { id: 'hackathons', value: '30+', label: 'Hackathons', icon: 'award' },
  { id: 'based', value: 'India', label: 'Based', icon: 'pin' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Modern & Scalable Web Apps',
    details:
      'Production-ready React, Next.js, and Node.js applications engineered for speed, SEO, and clean maintainability.',
    highlights: ['React / Next.js', 'REST APIs', 'Fast Core Vitals'],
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
    description: 'Beautiful Experiences',
    details:
      'Accessible, responsive interfaces with crisp design systems, balanced color hierarchies, and thoughtful interactions.',
    highlights: ['Design Systems', 'Mobile First', 'Accessibility'],
    icon: 'design',
  },
];

export const ABOUT_ATTRIBUTES: string[] = [
  'Problem Solver',
  'Fast Learner',
  'Team Player',
];

export const VERIFIED_METRICS = [
  { value: '30+', label: 'Hackathons Participated' },
  { value: '200', label: 'Global LeetCode Rank' },
  { value: '9.32', label: 'B.Tech CGPA' },
];

export const FEATURED_TECH_STACK: TechCardItem[] = [
  { id: 'java', name: 'Java', category: 'Core' },
  { id: 'python', name: 'Python', category: 'AI & ML' },
  { id: 'react', name: 'React', category: 'Frontend' },
  { id: 'nextjs', name: 'Next.js', category: 'Full Stack' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend' },
  { id: 'cybersecurity', name: 'Cybersecurity', category: 'Security' },
  { id: 'cloud', name: 'Cloud', category: 'DevOps' },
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

export const FEATURED_LIVE_PROJECTS: LiveProjectItem[] = [
  {
    id: 'pixir',
    title: 'Pixir.in',
    domainLabel: 'www.pixir.in',
    url: 'https://www.pixir.in',
    tagline: 'Free AI Background Remover — Unlimited, Full HD, No Login',
    description:
      'Client-side AI background remover powered by on-device WebGPU/WASM neural matting. Exports native HD & 4K cutouts directly in the browser with zero watermarks and zero cloud uploads.',
    caption: 'pixir.in · In-browser AI background removal',
    tags: ['On-Device AI', 'WebGPU / WASM', '4K Export'],
    screenshot: {
      webp: '/images/project-pixir.webp',
      png: '/images/project-pixir.png',
      alt: 'Screenshot of Pixir.in Free AI Background Remover landing page',
    },
    icon: 'leaf',
    accent: 'teal',
  },
  {
    id: 'medicsys',
    title: 'Medicsys Pharmacy',
    domainLabel: 'medicsyspharmacy.in',
    url: 'https://medicsyspharmacy.in',
    tagline: 'Community Pharmacy, Doctor & Lab Care Platform',
    description:
      'Multilingual (English, Hindi & Hinglish) pharmacy web platform featuring genuine medicine ordering, Rx upload, home delivery tracking, doctor consultancy, lab tests, and health guides.',
    caption: 'medicsyspharmacy.in · Satanpur & Samastipur, Bihar',
    tags: ['Multilingual UI', 'E-Commerce', 'Healthcare'],
    screenshot: {
      webp: '/images/project-medicsys.webp',
      png: '/images/project-medicsys.png',
      alt: 'Screenshot of Medicsys Pharmacy Satanpur landing page',
    },
    icon: 'shield',
    accent: 'coral',
  },
  {
    id: 'molibrary',
    title: 'Mo-Library',
    domainLabel: 'mo-library.pixir.in',
    url: 'https://mo-library.pixir.in/',
    tagline: 'Track Your Reading Journey',
    description:
      'Personal library tracker to organize books by reading status, rate and review reads, add notes and highlights, track reading streaks and goals, and follow curated learning roadmaps.',
    caption: 'mo-library.pixir.in · Personal reading & learning tracker',
    tags: ['Personal Library', 'Reading Goals', 'Analytics'],
    screenshot: {
      webp: '/images/project-molibrary.webp',
      png: '/images/project-molibrary.png',
      alt: 'Screenshot of Mo-Library Track Your Reading Journey app',
    },
    icon: 'cube',
    accent: 'multi',
  },
];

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
    visual: 'story',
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
    visual: 'licensing',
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
    visual: 'ai',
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
    visual: 'ai',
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
    visual: 'story',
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
    visual: 'licensing',
  },
];

/* Ready for real client/user quotes & backlinks from each live product */
export const LIVE_PRODUCT_BACKLINKS: ProductBacklinkItem[] = [
  {
    id: 'pixir-review',
    name: 'Pixir.in',
    role: 'User & Community Feedback',
    tag: 'AI Tool',
    url: 'https://www.pixir.in',
    placeholderNote:
      'Community quotes and creator feedback from Pixir.in users will be published here.',
  },
  {
    id: 'medicsys-review',
    name: 'Medicsys Pharmacy',
    role: 'Client & Partner Feedback',
    tag: 'Healthcare',
    url: 'https://medicsyspharmacy.in',
    placeholderNote:
      'Client feedback from the Medicsys Pharmacy team will be added here soon.',
  },
  {
    id: 'molibrary-review',
    name: 'Mo-Library',
    role: 'Reader Feedback',
    tag: 'Education',
    url: 'https://mo-library.pixir.in/',
    placeholderNote:
      'Reader and collaborator notes from Mo-Library will be shared here soon.',
  },
];
