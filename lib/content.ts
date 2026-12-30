// Everything the site says, in one place. The page sections and the terminal both read from here.

export type App = {
  id: string;
  prefix: string;
  name: string;
  pitch: string;
  /** A sentence or two on what it does, for the app's card. */
  detail: string;
  url: string;
  /** Text colour on the dark page (the app's brand-400). */
  color: string;
  isPlatform?: boolean;
};

// Years in tech, counted from the first job (EDM Group, December 2010), so the figure never goes stale.
const CAREER_START = new Date(2010, 11, 1);
export const yearsInTech = Math.floor((Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

export const profile = {
  name: 'Thomas McClean',
  handle: 'tommcclean',
  role: 'Technology Manager and Software Engineer',
  location: 'Bristol, UK',
  avatar: '/images/avatar.jpg',
  intro:
    'I lead the Web Foundations team at Just Eat Takeaway, and in the evenings I build liveworkspace: a suite of real-time apps for working together.',
  now: `Leading Web Foundations at Just Eat Takeaway by day. Building liveworkspace by night. ${yearsInTech} years in and still shipping.`,
  principles:
    'I build software that starts as a personal itch and grows into something others use. Privacy and transparency are a design principle, not an afterthought.',
  offline: 'Leicester City supporter, occasional runner and enthusiastic home cook. Usually found in an RTS or a simulation game.',
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/tommccleanuk',
  github: 'https://github.com/tommcclean',
};

export const apps: App[] = [
  {
    id: 'liveworkspace',
    prefix: 'live',
    name: 'workspace',
    pitch: 'One account across every app, with one Explorer, Inbox and help centre.',
    detail:
      "Sign in once and every app is there. One Explorer finds anything you've made, one Inbox gathers mentions and comments, and items link to each other across apps. AI assistants can work in it too, through one connector.",
    url: 'https://www.liveworkspace.app',
    color: '#94a3b8',
    isPlatform: true,
  },
  {
    id: 'livediagram',
    prefix: 'live',
    name: 'diagram',
    pitch: 'Diagram and draw together, right in the browser.',
    detail:
      "Flowcharts, architecture diagrams and freehand sketches, co-edited live with everyone's cursor on the canvas. Start without an account, or bring files in from draw.io, Excalidraw and Microsoft Whiteboard.",
    url: 'https://www.livediagram.app',
    color: '#38bdf8',
  },
  {
    id: 'liveplanner',
    prefix: 'live',
    name: 'planner',
    pitch: 'Plan the work together with boards, sheets and forms.',
    detail:
      'Boards of cards that move from To Do to Done, sheets for the numbers, and forms that collect answers straight into the plan. Everyone sees each change as it happens.',
    url: 'https://www.liveplanner.app',
    color: '#a78bfa',
  },
  {
    id: 'livedocuments',
    prefix: 'live',
    name: 'documents',
    pitch: 'Write and present together: articles, slides and infographics.',
    detail:
      'Articles, slide decks and infographics in one place, written together in real time, with charts and pictures that stay part of the document.',
    url: 'https://www.livedocuments.app',
    color: '#fbbf24',
  },
  {
    id: 'livedesign',
    prefix: 'live',
    name: 'design',
    pitch: 'Design logos, wireframes, photos and 3D models together.',
    detail:
      'An artboard for logos, social posts, wireframes and mockups, with photo editing and 3D models alongside. Shape it together, then export it.',
    url: 'https://www.livedesign.app',
    color: '#fb7185',
  },
  {
    id: 'livehuddle',
    prefix: 'live',
    name: 'huddle',
    pitch: 'Meet up in shared Spaces, with avatars, rooms and calls.',
    detail:
      'A drop-in space for your team: walk your avatar into a room to join the conversation, and talk on a call without booking a meeting.',
    url: 'https://www.livehuddle.app',
    color: '#34d399',
  },
  {
    id: 'liveknowledge',
    prefix: 'live',
    name: 'knowledge',
    pitch: 'A team knowledgebase, for people and for AI.',
    detail:
      "Your team's wiki, kept trustworthy with page owners and verification. Ask a question and it answers only from your pages, citing each one, and AI agents read the same pages with the same access.",
    url: 'https://www.liveknowledge.app',
    color: '#a3e635',
  },
];

export const projects = [
  {
    id: 'manager-toolkit',
    title: 'Manager Toolkit',
    description: 'An all-in-one platform for people managers: catchups, actions, targets, surveys and retros.',
    tags: ['Next.js', 'Cloudflare D1', 'Clerk'],
    image: '/images/toolkit.png',
    url: 'https://www.manager-toolkit.com',
  },
  {
    id: 'battleblox',
    title: 'BattleBlox',
    description: 'A strategy game that blends Risk and Go. Quick, competitive rounds against friends or the AI.',
    tags: ['Nuxt', 'Vue', 'Cloudflare Pages'],
    image: '/images/battleblox.png',
    url: 'https://battleblox.tommcclean.me',
  },
  {
    id: 'animal-crossing-portal',
    title: 'Animal Crossing Portal',
    description: 'A fan site tracking the popularity of Animal Crossing villagers. Visitors vote, debate and keep it going.',
    tags: ['Next.js', 'Azure Functions', 'Cosmos DB'],
    image: '/images/animalcrossingportal.png',
    url: 'https://www.animalcrossingportal.com',
  },
  {
    id: 'flip7-scoreboard',
    title: 'Flip 7 Scoreboard',
    description: 'A scoreboard for family games of Flip 7. Count up hands, race to 200, and it works offline.',
    tags: ['JavaScript', 'PWA', 'Cloudflare Pages'],
    image: '/images/flip7.png',
    url: 'https://flip7.tommcclean.me',
  },
  {
    id: 'buzzed',
    title: 'Buzzed',
    description: 'A quiz night in your browser. Build a quiz, put it on the TV, and turn every phone into a buzzer.',
    tags: ['Next.js', 'PWA', 'Cloudflare Pages'],
    image: '/images/buzzed.png',
    url: 'https://buzzed.tommcclean.me',
  },
];

export const career = [
  {
    ref: 'HEAD',
    years: '2023 to now',
    role: 'Technology Manager',
    company: 'Just Eat Takeaway',
    summary:
      'I lead Web Foundations, a force multiplier team of 8 engineers behind the core infrastructure of our web apps, own its roadmap, and played a prominent role consolidating several web platforms into one.',
  },
  {
    ref: '2019',
    years: '2019 to 2023',
    role: 'Senior Software Engineer',
    company: 'Just Eat Takeaway',
    summary: 'Web Core team. Worked across the full stack and engineered the next generation architecture of the customer website.',
  },
  {
    ref: '2015',
    years: '2015 to 2019',
    role: 'Senior Software Engineer',
    company: 'Team River and River Agency',
    summary: 'A SaaS tool for real-time KPI tracking, and websites that helped automotive dealerships give excellent customer service.',
  },
  {
    ref: '2010',
    years: '2010 to 2015',
    role: 'Software Engineer',
    company: 'EDM Group',
    summary: 'Graduate programme, then pensions auto-enrolment and digitisation software used across the business.',
  },
];

export const education = [
  { title: 'Communicating with Influence', issuer: 'Bureau Zuidema', year: '2023' },
  { title: 'BSc (Hons) Computer Science', issuer: 'University of Worcester', year: '2010' },
  { title: 'BTEC National Diploma, Software Development', issuer: 'Worcester College of Technology', year: '2007' },
];

export const stack: Record<string, string[]> = {
  liveworkspace: [
    'Cloudflare Workers',
    'Durable Objects',
    'WebSockets',
    'D1',
    'KV',
    'Workers AI',
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind',
    'Zod',
    'MCP',
    'Vitest',
    'Playwright',
    'pnpm + Turborepo',
  ],
  edge: ['Cloudflare Workers', 'Cloudflare Pages', 'D1'],
  web: ['TypeScript', 'React', 'Next.js', 'Vue', 'Nuxt', 'Tailwind'],
  cloud: ['AWS', 'EKS', 'Lambda', 'GitHub Actions'],
  pairs: ['Claude', 'Cursor'],
  people: ['Team leadership', 'Roadmaps', 'Stakeholders', 'Agile delivery'],
};

export const books = [
  { title: 'Surrounded by Idiots', author: 'Thomas Erikson' },
  { title: 'The First 90 Days', author: 'Michael D. Watkins' },
  { title: "The Manager's Path", author: 'Camille Fournier' },
];
