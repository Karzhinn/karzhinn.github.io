/**
 * All personal content lives here (taken from the CV), so copy can be edited
 * without touching layout or animation code.
 */

export const site = {
  name: 'Karzhin Kamal',
  firstName: 'Karzhin',
  role: 'Full-Stack Developer',
  roles: 'Full-Stack Developer · UI/UX Designer',
  headline: 'Full-Stack Developer & UI/UX Designer',
  statement: 'I design and build web and mobile products end to end, from interface to database and deployment.',
  title: 'Karzhin Kamal · Full-Stack Developer & UI/UX Designer',
  description:
    'Karzhin Kamal is a full-stack developer and UI/UX designer in Erbil who designs and builds web and mobile products end to end, most of them in Kurdish, Arabic and English.',
  location: 'Erbil',
  currentRole: { title: 'Full-Stack Developer', org: 'Base Agency' },
  education: {
    degree: 'BSc Computer Science',
    school: 'University of Kurdistan Hewler',
    short: 'UKH',
  },
  email: 'karzhin.kamal@ukh.edu.krd',
  phone: { display: '+964 750 710 0856', href: 'tel:+9647507100856' },
  links: {
    github: 'https://github.com/Karzhinn',
    linkedin: 'https://www.linkedin.com/in/karzhin-kamal-423307243/',
  },
} as const;

export const socials = [
  { label: 'GitHub', href: site.links.github, external: true },
  { label: 'LinkedIn', href: site.links.linkedin, external: true },
  { label: 'Email', href: `mailto:${site.email}`, external: false },
] as const;

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Lab', href: '/lab/' },
  { label: 'Contact', href: '#contact' },
] as const;

/** About section: the profile, the headline numbers and the three chapters that drive the 3D scene. */
export const about = {
  title: 'I build software from the database to the last pixel.',
  lead: 'I’m a Computer Science graduate (BSc, UKH), now studying for an MSc, expected 2028.',
  body: 'I’ve shipped production websites for retailers, a marketplace, an architecture studio, a corporate agency and a women’s union, most of them in Kurdish, Arabic and English with full right-to-left support, plus a Flutter app that teaches English to Kurdish speakers. I care about security, speed and admin tools non-technical people can use.',
  stats: [
    { value: '10', label: 'Live websites' },
    { value: '3', label: 'Languages per site, RTL' },
    { value: '2', label: 'Flutter apps' },
    { value: '2', label: 'Business systems' },
  ],
  chapters: [
    {
      key: 'Studied',
      title: 'Computer Science at UKH',
      body: 'A BSc from the University of Kurdistan Hewler, 2021 to 2025, covering data structures and algorithms, web and mobile application development, and human-computer interaction. I’m now studying for an MSc.',
    },
    {
      key: 'Working',
      title: 'Full-Stack Developer at Base Agency',
      body: 'Since August 2026 I’ve been developing a business management system with per-department permissions, and building four production websites in Kurdish, Arabic and English.',
    },
    {
      key: 'Building',
      title: 'Freelance work and my own apps',
      body: 'I work solo for small businesses in Erbil, from UI/UX in Figma to back end, hosting and handover. On the side I make Zman, a Flutter app that teaches English to Kurdish speakers.',
    },
  ],
} as const;

export type Experience = {
  role: string;
  org: string;
  /** Free text, e.g. "Since Aug 2026" or "Aug to Oct 2024". */
  period: string;
  current?: boolean;
  /** Show the details expanded on load. */
  expanded?: boolean;
  summary: string;
  details?: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: 'Full-Stack Developer',
    org: 'Base Agency',
    period: 'Since Aug 2026',
    current: true,
    expanded: true,
    summary: 'Multidisciplinary creative, technology and business agency, Erbil.',
    details: [
      'Developing a business management system with role-based access control and per-department permissions, covering Finance, HR and Commercial Operations.',
      'Building the system required close, high-level access to its finance side, which gave me hands-on exposure to finance and accounting responsibilities.',
      'Built four production websites in Next.js, in Kurdish, Arabic and English: baseagy.com, kryari.com, Muhammad Lighting and VEEN Boutique, including Supabase one-time-code auth and strict security headers on KRYARI.',
    ],
    tags: ['Next.js', 'Supabase', 'Role-based access', 'Kurdish, Arabic, English'],
  },
  {
    role: 'Freelance Web & Mobile Developer',
    org: 'Self-employed',
    period: 'Since 2025',
    current: true,
    summary: 'Design and development for small businesses and organisations in Erbil.',
    details: [
      'Work solo across the whole project, from UI/UX in Figma to back end, hosting and handover, keeping running costs near zero.',
      'Delivered trilingual catalogue sites for Erbil Pergola and Hawzhin Kitchen, a perfume finder for Deluxe Perfume, and NFC/QR digital business cards.',
      'Built a private office app for Erbil Pergola (quotations, invoices, expenses, profit) on Cloudflare Workers and D1.',
    ],
    tags: ['Figma', 'Astro', 'Cloudflare Workers', 'D1'],
  },
  {
    role: 'Full-Stack Intern',
    org: 'Kurdistan Parliament',
    period: 'Aug to Oct 2024',
    summary:
      'Worked in a team of interns to build an internal Document Management System with Java Spring Boot and PostgreSQL.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL'],
  },
];

export const education = [
  {
    degree: 'MSc Computer Science',
    school: 'University of Kurdistan Hewler',
    period: 'In progress · expected 2028',
  },
  {
    degree: 'BSc Computer Science',
    school: 'University of Kurdistan Hewler',
    period: '2021 to 2025',
    modules: ['Data Structures and Algorithms', 'Web and Mobile Application Development', 'Human-Computer Interaction'],
    note: 'Graduation project: Mental Health Services and Support, a Flutter and Firebase app with anonymous user and therapist chat, session scheduling and mood tracking.',
  },
] as const;

export const certifications = [
  { name: 'Claude Code in Action', detail: 'Anthropic' },
  { name: 'Flutter & Dart: The Complete Guide', detail: 'In progress' },
] as const;

export const volunteering = [
  { name: 'Graphic Designer, TEDxNishtiman', detail: 'Oct 2022 to Mar 2023' },
  { name: 'Digital Content Creation', detail: 'Kurdistan Food Bank' },
] as const;

export type ProjectLink = { href: string; label: string };

export type Project = {
  id: string;
  title: string;
  /** The name in its own script, shown after the title. */
  nativeTitle?: { text: string; lang: string };
  /** showcase: a card with screenshots in the two-column grid · more: compact entry. */
  layout: 'showcase' | 'more';
  /** Shown under the title when the project is public. */
  domain?: string;
  /** Short facts joined with "·": type, languages, context. */
  facts: string[];
  /** One or more paragraphs. */
  description: string[];
  details?: string[];
  stack: string[];
  status?: string;
  links: ProjectLink[];
  /** Brand colour used to tint the showcase background. */
  tint?: string;
};

const KAE = 'Kurdish, Arabic, English';

export const projects: Project[] = [
  {
    id: 'kryari',
    title: 'KRYARI',
    layout: 'showcase',
    domain: 'kryari.com',
    facts: ['Marketplace', KAE, 'Base Agency'],
    description: [
      'A marketplace for new and used goods across Kurdistan and Iraq, with categories, city filters, seller stores, offers and delivery handled by KRYARI. Sellers’ phone numbers are never published. Sign-in by one-time code, bot protection and a strict content security policy.',
    ],
    stack: ['Next.js', 'React', 'SSR', 'Supabase', 'OTP auth', 'Turnstile', 'i18n middleware', 'Cloudflare'],
    links: [{ href: 'https://kryari.com/', label: 'Visit kryari.com' }],
    tint: '#f2c21b',
  },
  {
    id: 'zman',
    title: 'Zman',
    nativeTitle: { text: 'زمان', lang: 'ckb' },
    layout: 'showcase',
    domain: 'karzhinn.github.io/zman-site',
    facts: ['Mobile app and website', 'Side project, design and development'],
    status: 'Out now on the App Store. Android is coming soon.',
    description: [
      'A free, game-like app that teaches English to Sorani Kurdish speakers: 100 chapters, 310 lessons and 1,310 exercises that work offline. Speaking practice uses on-device speech recognition and text to speech. More language courses are planned.',
    ],
    details: [
      'Riverpod state, go_router navigation and Hive storage behind repository interfaces.',
      'Firebase anonymous auth, Firestore leaderboards and progress backup, push announcements with FCM.',
      'AdMob rewarded ads, Sentry crash reporting. iOS-style interface designed in Figma.',
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'Firebase', 'FCM', 'AdMob', 'Sentry', 'Site: HTML, CSS, JS on GitHub Pages'],
    links: [
      { href: 'https://apps.apple.com/iq/app/zman-%D8%B2%D9%85%D8%A7%D9%86/id6793901317', label: 'Get it on the App Store' },
      { href: 'https://karzhinn.github.io/zman-site/', label: 'Visit the Zman website' },
    ],
  },
  {
    id: 'obsidian',
    title: 'Obsidian Architects',
    layout: 'showcase',
    domain: 'obsidianarchitects.com',
    facts: ['Architecture studio website', KAE],
    description: [
      'The website of a design-build studio in Erbil. It opens on the studio’s mark, and scrolling takes you through its square opening to the house behind it. The same 45° cut from the logo shapes the frames, buttons and page transitions, mirrored for right-to-left.',
    ],
    stack: ['Astro', 'TypeScript', 'GSAP', 'Three.js', 'Lenis', 'Cloudflare'],
    links: [{ href: 'https://obsidianarchitects.com/', label: 'Visit obsidianarchitects.com' }],
    tint: '#6b6e76',
  },
  {
    id: 'lewar',
    title: 'Lewar',
    layout: 'showcase',
    domain: 'Lewar Control Center',
    facts: ['Windows 11 desktop widget', 'Free and open source', 'Side project'],
    description: [
      'A small task, deadline and timer widget that rests on the edge of the screen. Hover to peek, click to open. A Control Center shows charts, streaks and history. No account, no telemetry and no network requests: tasks stay in one file on your computer.',
    ],
    stack: ['Electron', 'JavaScript', 'HTML and CSS', 'Windows 11'],
    links: [
      { href: 'https://github.com/Karzhinn/lewar', label: 'View on GitHub' },
    ],
    tint: '#6a5acd',
  },
  {
    id: 'baseagy',
    title: 'Base Agency',
    layout: 'showcase',
    domain: 'baseagy.com',
    facts: ['Corporate platform', KAE, 'Base Agency'],
    description: [
      'The corporate site of a multidisciplinary agency: an entry screen, ten divisions shown as one connected ecosystem, services, partners, industries, insights and a proposal request flow.',
    ],
    stack: ['Next.js', 'React', 'Google Analytics', 'Cloudflare'],
    links: [{ href: 'https://baseagy.com/', label: 'Visit baseagy.com' }],
    tint: '#1f3f99',
  },
  {
    id: 'library',
    title: 'Kurdistan Women’s Union e-library',
    layout: 'showcase',
    domain: 'partukyak.org',
    facts: ['Digital library', 'Sorani Kurdish, RTL', 'Jun to Aug 2026'],
    description: [
      'A library of authors, printed books, PDFs and audio books with chapters. Staff with no technical background edit everything in a Kurdish-labelled CMS that signs in with a single key. Hosting costs nothing beyond the domain.',
    ],
    stack: ['HTML, CSS, JS', 'Sveltia CMS', 'GitHub backend', 'Cloudflare Pages', 'Workers (OAuth)', 'Node build step'],
    links: [{ href: 'https://partukyak.org/', label: 'Visit partukyak.org' }],
    tint: '#a35fd8',
  },
  {
    id: 'muhammad',
    title: 'Muhammad Lighting',
    layout: 'more',
    domain: 'muhammadlighting.com',
    facts: ['Product catalogue', KAE, 'Base Agency'],
    description: [
      'Catalogue for a lighting retailer with two showrooms in Erbil. Visitors build a selection board of fixtures and send it as one WhatsApp inquiry. Exported as static files, with browser language detection and a prebuilt search index.',
    ],
    stack: ['Next.js static export', 'GSAP ScrollTrigger', 'Lenis', 'Search index', 'Cloudflare'],
    links: [{ href: 'https://muhammadlighting.com/', label: 'Visit muhammadlighting.com' }],
    tint: '#c99a3a',
  },
  {
    id: 'pergola',
    title: 'Erbil Pergola',
    layout: 'more',
    domain: 'erbil-pergola.pages.dev',
    facts: ['Catalogue site and office app', KAE],
    description: [
      'A trilingual digital catalogue for a pergola and roofing installer. Six systems with specs, diagrams and over 200 named parts, extracted by script from the supplier’s PDF catalogues, plus a filterable gallery of photos and videos.',
      'Private office app for the same client: deals, quotations, invoices, payments, expenses and monthly profit, in IQD and USD, phone first and Kurdish by default. Printable A4 documents.',
    ],
    details: [
      'Wrote a Pages Function that serves video with HTTP range requests so iPhones can play and seek.',
      'One Worker with a Hono API and React SPA on Cloudflare D1, behind Zero Trust Access with JWT checks.',
    ],
    stack: ['Astro', 'TypeScript', 'Cloudflare Pages Functions', 'Hono', 'React', 'Cloudflare D1', 'Zero Trust Access', 'Node scripts'],
    links: [{ href: 'https://erbil-pergola.pages.dev/', label: 'Visit the catalogue' }],
    tint: '#2f7a55',
  },
  {
    id: 'hawzhin',
    title: 'Hawzhin Kitchen',
    layout: 'more',
    domain: 'hawzhin-kitchen.pages.dev',
    facts: ['Digital catalogue', 'Kurdish, English'],
    description: [
      'A design catalogue for a kitchen and furniture workshop: kitchens, counters, bedrooms, TV units and offices. Customers pick a design and send it on WhatsApp. Opened from an NFC card and QR codes.',
    ],
    stack: ['Astro', 'TypeScript', 'Sharp image pipeline', 'Font subsetting', 'Cloudflare Pages'],
    links: [{ href: 'https://hawzhin-kitchen.pages.dev/', label: 'Visit the catalogue' }],
  },
  {
    id: 'deluxe',
    title: 'Deluxe Perfume',
    layout: 'more',
    domain: 'deluxe-perfume.pages.dev',
    facts: ['Perfume finder'],
    description: [
      'A perfume finder for a retailer delivering across Iraq and Kurdistan. Search a large catalogue and see each perfume’s notes, accords and character. No framework: a small JavaScript app over a prebuilt JSON index, plus the founder’s digital card with a vCard.',
    ],
    stack: ['Vanilla JavaScript', 'JSON data index', 'vCard', 'Cloudflare Pages'],
    links: [{ href: 'https://deluxe-perfume.pages.dev/', label: 'Visit the finder' }],
  },
  {
    id: 'village-blocks',
    title: 'Village Blocks',
    layout: 'more',
    facts: ['Mobile game', 'iPhone', 'In development'],
    description: [
      'A block puzzle with a Kurdish setting. Place shapes, clear rows and columns, and rebuild a village. Every line you clear becomes a thread in a kilim you keep. 120 levels across twelve places, a daily puzzle, and art and music made for the game.',
    ],
    stack: ['Capacitor', 'JavaScript', 'HTML canvas', 'AdMob', 'iOS'],
    links: [{ href: '/village-blocks/privacy/', label: 'Privacy policy' }],
  },
  {
    id: 'mind',
    title: 'Mental Health Services and Support',
    layout: 'more',
    facts: ['Graduation project', 'Nov 2024 to Jul 2025'],
    description: [
      'A mobile platform where users talk to therapists anonymously, with real-time chat, session scheduling and mood tracking.',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Real-time chat'],
    links: [{ href: 'https://github.com/Karzhinn/fyp', label: 'View the code' }],
  },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Dart', 'Java', 'Python', 'SQL', 'PHP', 'C', 'HTML', 'CSS'] },
  { group: 'Front end', items: ['Next.js', 'React', 'Astro', 'Tailwind CSS', 'GSAP', 'Flutter'] },
  {
    group: 'Back end & data',
    items: ['Node.js', 'Hono', 'Spring Boot', 'Django', 'PostgreSQL', 'Supabase', 'Firebase', 'Cloudflare D1', 'Directus'],
  },
  {
    group: 'Cloud',
    items: ['Cloudflare Pages', 'Workers', 'D1', 'Access', 'Turnstile', 'GitHub Pages', 'Git and GitHub'],
  },
  { group: 'Design', items: ['Figma', 'Adobe Creative Suite', 'UI/UX', 'Right-to-left (RTL) interfaces'] },
  { group: 'IT', items: ['Linux (Ubuntu)', 'Active Directory', 'Virtual machines', 'Technical support'] },
  { group: 'Office', items: ['Microsoft Word', 'Excel', 'PowerPoint', 'Outlook'] },
  { group: 'AI tooling', items: ['Claude Code', 'Agent-based development workflows'] },
] as const;

export const spokenLanguages = [
  { name: 'Kurdish', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Arabic', level: 'Intermediate' },
] as const;

/** The big outlined words that drift across the Stack section. */
export const driftWords = [
  'Next.js',
  'React',
  'Astro',
  'Flutter',
  'TypeScript',
  'Dart',
  'Node.js',
  'Hono',
  'Supabase',
  'PostgreSQL',
  'Cloudflare',
  'Figma',
];

/** Now section: what I’m learning and building at the moment. */
export const now = {
  lead: 'I’m studying for an MSc in Computer Science, working through Flutter & Dart: The Complete Guide, and building with Claude Code and agent-based workflows. Zman is getting more language courses next.',
  items: ['MSc Computer Science', 'Flutter & Dart', 'Claude Code', 'More Zman courses'],
} as const;

export const principles = [
  { title: 'UI / UX', body: 'Clear paths, fewer decisions, no dead ends.' },
  { title: 'Interaction design', body: 'Every click, tap and hover should answer back.' },
  { title: 'Visual hierarchy', body: 'The eye should know where to go before the mind has to think.' },
  { title: 'Motion', body: 'Animation that explains what happened, never decoration for its own sake.' },
  { title: 'Accessibility', body: 'Keyboard, screen readers and contrast are part of the build, not a final pass.' },
  { title: 'Simplicity', body: 'Most good interfaces are the result of things removed.' },
  { title: 'Product thinking', body: 'Start from the problem and the person. The components come later.' },
] as const;
