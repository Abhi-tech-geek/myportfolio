import type { ImageMetadata } from 'astro';
import abhinovaResult from '../assets/shots/abhinova-3.png';
import abhinovaHome from '../assets/shots/abhinova-1.png';
import abhinovaStudio from '../assets/shots/abhinova-2.png';
import abhinovaPhone from '../assets/shots/abhinova-mobile.png';

export type Feature = { title: string; desc: string };
/** Real screenshots of the live app; `phone` ones are shown narrower */
export type Shot = { src: ImageMetadata; alt: string; caption: string; phone?: boolean };
export type Metric = { value: string; count?: number; label: string };

export type Project = {
  slug: 'abhimate' | 'aurago' | 'discova' | 'abhinova';
  name: string;
  category: string;
  tagline: string;
  short: string;
  /** 'paused' = hosted demo offline; the code is still public and runs locally */
  status: 'live' | 'android' | 'soon' | 'paused';
  statusLabel: string;
  /** brand color on dark ground, and a darker one that passes contrast on light ground */
  color: string;
  colorLight: string;
  color2: string;
  seo: { title: string; description: string; og: string };
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  overviewTitle: string;
  overview: string[];
  featuresTitle: string;
  featuresLead?: string;
  features: Feature[];
  highlights?: Feature[];
  shots?: Shot[];
  stack: string[];
  metrics: Metric[];
  runLocally?: { comment?: string; cmd?: string }[];
  cta: { title: string; text: string };
  next: Project['slug'];
  /** used by the new (editorial) UI */
  problem: string;
  role: string;
  decisions: string[];
};

const all: Project[] = [
  {
    slug: 'abhimate',
    name: 'AbhiMate',
    category: 'AI QA platform',
    tagline: 'Describe a feature. Get a tested suite.',
    short: 'Plain-English feature in, runnable BDD suite out. 11 agents across Selenium and Playwright.',
    status: 'paused',
    statusLabel: 'Runs locally',
    color: '#38BDF8',
    colorLight: '#0369A1',
    color2: '#3B82F6',
    seo: {
      title: 'AbhiMate: AI Multi-Agent QA Automation',
      description:
        'Describe a feature in plain English, get a runnable BDD test suite. A multi-agent AI QA platform with 11 agents, Selenium & Playwright, visual regression and self-healing locators.',
      og: '/og-abhimate.png',
    },
    // Hosted demo is offline for now, so no live link: the open-source repo is the way in.
    primary: { label: 'View source on GitHub', href: 'https://github.com/Abhi-tech-geek/AbhiMate' },
    overviewTitle: 'The overview',
    overview: [
      "AbhiMate is an end-to-end QA automation platform built around a multi-agent architecture. Instead of writing test scripts by hand, you describe what you want to test in plain English and eleven specialized AI agents handle the rest: language understanding, DOM analysis, BDD test generation, browser execution, failure root-cause analysis and reporting.",
      'Every test runs through an engine-agnostic Action Plan (typed JSON, never raw code), so the same suite runs on both Selenium and Playwright. It ships with visual regression, accessibility checks, performance budgets, parallel execution, scheduling with Slack alerts, self-healing locators, and a Chrome extension that records real sessions and imports them as runnable tests.',
    ],
    featuresTitle: 'Key features',
    featuresLead: 'Thirteen production features. These are the ones that matter most.',
    features: [
      { title: '11 AI agents', desc: 'Generate, run and triage tests autonomously across the full pipeline.' },
      { title: 'BDD output', desc: 'Clean Gherkin test cases across five distinct categories.' },
      { title: 'Engine-agnostic', desc: 'Selenium and Playwright are interchangeable via a typed Action Plan.' },
      { title: 'Visual regression', desc: 'Pixel-diff every screen against approved baselines.' },
      { title: 'Parallel execution', desc: 'Multi-worker concurrent runs for fast, scalable suites.' },
      { title: 'Self-healing locators', desc: 'Tests survive UI changes by re-resolving elements automatically.' },
      { title: 'Scheduling + Slack', desc: 'Runs on a schedule with instant Slack notifications.' },
      { title: 'Record & replay', desc: 'A Chrome extension records real sessions and imports them as tests.' },
      { title: 'Accessibility & perf', desc: 'Built-in axe-core checks and Web Vitals budgets.' },
      { title: 'Mobile emulation', desc: 'Nine device presets to test responsive behaviour.' },
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Selenium', 'Playwright', 'Chrome', 'Docker', 'JavaScript', 'Groq AI', 'Pytest'],
    metrics: [
      { value: '13', count: 13, label: 'Production features' },
      { value: '441', count: 441, label: 'Automated tests passing' },
      { value: '11', count: 11, label: 'Specialized AI agents' },
      { value: '36', count: 36, label: 'Browser operations' },
    ],
    runLocally: [
      { comment: '# 1. Clone the code' },
      { cmd: 'git clone https://github.com/Abhi-tech-geek/AbhiMate' },
      { cmd: 'cd AbhiMate' },
      { comment: '# 2. Create a virtual environment' },
      { cmd: 'python -m venv venv' },
      { cmd: 'venv\\Scripts\\activate' },
      { comment: '# 3. Install dependencies' },
      { cmd: 'pip install -r requirements.txt' },
      { comment: '# 4. Add your key to .env  →  GROQ_API_KEY=gsk_xxxxxxxx' },
      { comment: '# 5. Show the browser  →  ABHIMATE_HEADLESS=false' },
      { comment: '# 6. Run it, then open http://localhost:5000' },
      { cmd: 'python app.py' },
    ],
    cta: { title: 'Try AbhiMate on your machine', text: 'The hosted demo is offline for now. The code is open and runs locally in a few minutes.' },
    next: 'abhinova',
    problem: 'Writing UI test scripts by hand is slow, and suites break every time the interface changes.',
    role: 'My own project: I designed and built the agent pipeline, the dashboard and its test suite.',
    decisions: [
      'Tests are generated as a typed JSON Action Plan instead of raw code, so the same suite runs on Selenium or Playwright.',
      'Self-healing locators find an element again when the UI changes, instead of failing the run.',
      'A dedicated agent works out why a test failed and explains it in plain language.',
    ],
  },
  {
    slug: 'aurago',
    name: 'AuraGo',
    category: 'AI travel planner',
    tagline: "Go where the crowd isn't.",
    short: 'Eight verified hidden-gem trips from a vibe and a budget, each with a full day-by-day plan.',
    status: 'paused',
    statusLabel: 'Demo offline',
    color: '#F59E0B',
    colorLight: '#B45309',
    color2: '#FBBF24',
    seo: {
      title: 'AuraGo: AI Travel Planner for Hidden Gems',
      description:
        'Turn a rough idea and a budget into eight verified hidden-gem destinations, each with a complete day-by-day plan, live weather, stays, routes and real booking links.',
      og: '/og-aurago.png',
    },
    // Hosted demo is offline for now (Cloud Run returns 503), so no live link.
    primary: { label: 'View source on GitHub', href: 'https://github.com/Abhi-tech-geek/AuraGo' },
    overviewTitle: 'The overview',
    overview: [
      'AuraGo helps people discover places they would never find on a typical "top 10" list. You describe a vibe and a budget; it returns eight off-the-beaten-path destinations (five domestic, three international), ranked by an AI value score. Open any one and it expands into a full itinerary: day-by-day plan, live weather, stays, a route map, transport choices, a packing list and real booking links.',
      'It runs in two modes, Sasta (budget) and Elite (premium), which reshape the suggestions, the costs and the entire visual theme. Lock a trip and you get a shareable read-only link anyone can open without signing in.',
    ],
    featuresTitle: 'What it does',
    features: [
      { title: 'Discovery, not search', desc: 'Eight curated picks biased toward lesser-known places, with honest crowd and budget feasibility.' },
      { title: 'Full plans in seconds', desc: 'Itinerary, weather, hotels, packing list, route map and transport sized to the real distance.' },
      { title: 'Plan together', desc: 'Invite friends with one link to edit live, run polls and chat in real time.' },
      { title: 'Refine in plain language', desc: '"Make it cheaper," "keep Day 2 indoors," or re-plan around the live forecast.' },
      { title: 'Share anywhere', desc: 'Locked trips become public, login-free pages.' },
      { title: 'Two modes', desc: 'Sasta and Elite reshape suggestions, costs and the whole theme.' },
    ],
    highlights: [
      { title: 'Multi-step LLM orchestration', desc: 'Groq (Llama 3.3 70B) with separate stages for intent, candidates and itinerary, each returning strict JSON.' },
      { title: 'Live web grounding', desc: 'Serper.dev verifies places, prices and weather instead of trusting the model blindly.' },
      { title: 'Real-time collaboration', desc: 'Supabase change-data-capture, with row-level security keeping every trip private by default.' },
      { title: 'Budget & transport realism', desc: 'Distance-aware costing and a rule engine that never suggests a train across an ocean.' },
      { title: 'One container, anywhere', desc: 'Express API and the React app ship as one Docker image on Cloud Run.' },
    ],
    stack: ['React 19', 'Vite', 'Tailwind', 'Framer Motion', 'Node 20', 'Express 5', 'Supabase', 'Groq AI', 'Serper.dev', 'Docker', 'Cloud Run'],
    metrics: [
      { value: '8', count: 8, label: 'Destinations per search' },
      { value: '5+3', label: 'Domestic + international' },
      { value: '2', count: 2, label: 'Travel modes' },
      { value: '1', count: 1, label: 'Docker image for the whole app' },
    ],
    cta: { title: 'See how AuraGo is built', text: 'The hosted demo is offline for now. The full source is on GitHub.' },
    next: 'discova',
    problem: 'Travel apps keep recommending the same crowded top-ten places.',
    role: 'My own project: product idea, the LLM pipeline, the React app and deployment.',
    decisions: [
      'Separate model stages for intent, candidates and the itinerary, each returning strict JSON.',
      'Places, prices and weather are checked against live web results instead of trusting the model.',
      'A rule engine keeps transport realistic, so it never suggests a train across an ocean.',
      'Live trip editing with friends runs on Supabase change-data-capture, with row-level security keeping every trip private by default.',
      'The API and the React app ship as one Docker image on Cloud Run.',
    ],
  },
  {
    slug: 'discova',
    name: 'DISCOVA',
    category: 'Accessibility app',
    tagline: 'Know if you can get in before you go.',
    short: 'AI-scored ramps, lifts, washrooms and parking, so you know you can get in before you go.',
    status: 'android',
    statusLabel: 'Android',
    color: '#10B981',
    colorLight: '#047857',
    color2: '#06B6D4',
    seo: {
      title: 'DISCOVA: AI Accessibility & Discovery App',
      description:
        'Know if you can get in before you go. An AI app that scores how accessible cafes, malls and parks are for wheelchair users, seniors, strollers and sensory needs.',
      og: '/og-discova.png',
    },
    primary: { label: 'Download APK', href: 'https://github.com/Abhi-tech-geek/Discova/releases/download/v1.0.12/discova.apk' },
    secondary: { label: 'Releases', href: 'https://github.com/Abhi-tech-geek/Discova/releases' },
    overviewTitle: 'The problem',
    overview: [
      'For millions of people the question isn\'t "where should I go?" It\'s "will I be able to get in, use the washroom, and feel comfortable once I\'m there?" Today that is guesswork. You find out a place has stairs only after you arrive.',
      'DISCOVA fixes that. It combines the discovery feel of Instagram and Google Maps with real accessibility intelligence, so you know before you leave home exactly what to expect. Built for people with disabilities, and just as much for parents, seniors and anyone who values comfort.',
    ],
    featuresTitle: 'Core features',
    features: [
      { title: 'AI accessibility score', desc: 'Gemini reads photos and reviews to rate ramps, lifts, washrooms and parking.' },
      { title: 'Real places near you', desc: 'Live Google places rated 3.9+ with real photos. No fake listings.' },
      { title: 'Crowd & quiet meter', desc: 'How busy a place is, and the calmest time to visit.' },
      { title: 'Universal Comfort Index', desc: 'Parking, walking distance, seating and calm, scored for everyone.' },
      { title: 'Hidden gems, weather-aware', desc: 'Underrated spots, and indoor picks when it rains.' },
      { title: 'Community reviews', desc: 'Real users rate accessibility, keeping every score honest.' },
      { title: 'Visit nudge', desc: 'Move 3 km away from a place and DISCOVA gently asks you to rate it.' },
      { title: 'Gamification', desc: 'Coins (2× for PwD users), challenges, a leaderboard and stories.' },
    ],
    stack: ['React Native', 'Expo SDK 54', 'TypeScript', 'Firebase', 'Gemini 2.5', 'Groq / Llama', 'Google Maps', 'Open-Meteo', 'NativeWind', 'Zustand'],
    metrics: [
      { value: 'Live', label: 'Working Android APK' },
      { value: 'Real', label: 'Live data + AI' },
      { value: '₹0', label: 'Runs on free tier' },
      { value: '2×', label: 'Coins for PwD users' },
    ],
    cta: { title: 'Try DISCOVA on Android', text: 'Download the APK and check a place before you go.' },
    next: 'abhimate',
    problem: 'Wheelchair users, parents with strollers and seniors often find out a place has stairs only after they arrive.',
    role: 'My own project: I designed and built the Android app, from the AI scoring to the community features.',
    decisions: [
      'Gemini reads photos and reviews of a place to score ramps, lifts, washrooms and parking.',
      'Only real Google places rated 3.9 or higher are shown, with their real photos.',
      'The whole app runs on free tiers.',
    ],
  },
  {
    slug: 'abhinova',
    name: 'AbhiNova AI',
    category: 'AI workspace',
    tagline: 'A productivity-first AI workspace.',
    short:
      'Chat, QA testing tools, document Q&A with citations, project knowledge bases and a code assistant, in English, Hindi and Hinglish.',
    status: 'live',
    statusLabel: 'Live · open beta',
    color: '#EC4899',
    colorLight: '#BE185D',
    color2: '#A855F7',
    seo: {
      title: 'AbhiNova AI: Productivity-First AI Workspace',
      description:
        'A full-stack AI workspace with chat, QA testing tools, document Q&A with citations, project knowledge bases and a code assistant, in English, Hindi and Hinglish. Live in open beta.',
      og: '/og-abhinova.png',
    },
    // Source link left out on purpose for now; the live app is the way in.
    primary: { label: 'Open AbhiNova AI', href: 'https://abhinova.theabhinavsaxena.in' },
    overviewTitle: 'The overview',
    overview: [
      'AbhiNova AI is a full-stack AI workspace that brings chat, QA testing tools, document Q&A, project knowledge bases and a code assistant together in one place. It understands English, Hindi and Hinglish, and replies in the same language and script you write in.',
      'I designed, built, tested and deployed it end to end. It is live in an open beta that anyone can use without signing up.',
    ],
    featuresTitle: 'Key features',
    features: [
      { title: 'AI Chat', desc: 'Streaming replies, chat history, model selection, and a fallback across AI providers so the app stays up when one is busy.' },
      { title: 'QA Studio', desc: 'Ten tools for testers: requirements to test cases with coverage, tests for a live page with an accessibility check, bug reports from notes or a screenshot, edge cases, API tests with curl, regression checklists, SQL checks, test data and automation snippets, with CSV and Markdown export.' },
      { title: 'Interview & resume', desc: 'Interview practice and a resume guide for testers.' },
      { title: 'Document Q&A', desc: 'Upload PDF, Word, Excel, PowerPoint, CSV or code files and ask questions. Answers cite their sources.' },
      { title: 'Projects', desc: 'Project spaces with custom instructions, notes and their own knowledge base. Every chat in a project answers from its data.' },
      { title: 'Code Studio', desc: 'Open a local folder in the browser and ask the AI to explain, fix or refactor. Changes come back as diffs you review before anything is saved.' },
      { title: 'Wellness Mode', desc: 'A separate, calm space for mood tracking, journaling and supportive conversation, with clear disclaimers and Indian crisis helplines.' },
      { title: 'Voice and themes', desc: 'Voice input and output, dark and light themes, and a layout that works on phones.' },
    ],
    highlights: [
      { title: 'Security first', desc: 'Row Level Security on every table, user API keys encrypted with AES-GCM, validation on every API route, a strict Content Security Policy, and prompt-injection defences for documents and web content.' },
      { title: 'Built for reliability', desc: 'AI requests fall back from Groq to two Gemini models and then retry Groq, with rate limits and daily quotas protecting the free tier.' },
      { title: 'Tested like a product', desc: 'End-to-end, security and AI-behaviour suites with 200+ checks: data isolation between users, jailbreak and prompt-leak attempts, multilingual replies and mobile layouts.' },
      { title: 'Fast from India', desc: 'Served from the Mumbai region next to the database, so page responses dropped from 1.3 to 2.5 s to about 0.3 s. The open-beta entry went from three redirects to one.' },
      { title: 'Audited and upgraded', desc: 'A full production audit with every finding fixed, and an upgrade from Next.js 14 to 16 with no critical or high-severity production dependency vulnerabilities left.' },
    ],
    // Captured from the live open beta (no sign-in). The first is the app's own built-in sample.
    shots: [
      {
        src: abhinovaResult,
        alt: 'AbhiNova QA Studio showing 6 of 6 requirements covered at 100%, a traceability list from R1 to R6, and the first generated test cases with priority and type labels',
        caption: 'The built-in sample in QA Studio: six requirements become ten test cases, each traced to the requirement it checks, with coverage counted.',
      },
      {
        src: abhinovaHome,
        alt: 'AbhiNova home screen with the tagline Your AI testing partner, three starting points and the message box',
        caption: 'Start from a requirement, a page link or a screenshot.',
      },
      {
        src: abhinovaStudio,
        alt: 'QA Studio listing its tools: Requirements to Tests plus Coverage, Test This Page, Bug Report Formatter, Test Case Generator, Edge Case Generator and API Testing Helper',
        caption: 'QA Studio: ten tools for testers, each with a "Try an example" button.',
      },
      {
        src: abhinovaPhone,
        alt: 'AbhiNova home screen on a phone',
        caption: 'The same app on a phone.',
        phone: true,
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'Supabase', 'pgvector', 'Groq', 'Google Gemini', 'Vercel'],
    metrics: [
      { value: '10', count: 10, label: 'QA Studio tools' },
      { value: '200+', label: 'Automated checks' },
      { value: '3', count: 3, label: 'Languages: English, Hindi, Hinglish' },
      { value: '~0.3 s', label: 'Page response from Mumbai' },
    ],
    cta: { title: 'Try AbhiNova AI', text: 'It is live in an open beta. No sign-up needed.' },
    next: 'aurago',
    problem:
      'AI help for everyday work is spread across separate tools for chat, documents and code, and most of them handle Hindi and Hinglish poorly.',
    role: 'Solo project: product idea, UI design, frontend, backend, database design, AI integration, security, testing and deployment.',
    decisions: [
      'AI requests fall back from Groq to two Gemini models and then retry Groq, so the app stays available when one provider is busy.',
      'Row Level Security on every table, and user API keys encrypted with AES-GCM.',
      'Uploaded documents and web content are treated as untrusted, with prompt-injection defences, and answers cite their sources.',
      'Code Studio runs code inside the browser with WebContainers and never sends secret files such as .env to the AI.',
      'Hosting moved to the Mumbai region next to the database, cutting page responses from 1.3 to 2.5 s to about 0.3 s.',
    ],
  },
];

// Display order. AbhiNova AI leads: it is live, and the newest and largest of the four.
// The Neon grid alternates wide/narrow cards (AbhiNova and AbhiMate are wide), so AbhiMate goes last.
const ORDER: Project['slug'][] = ['abhinova', 'aurago', 'discova', 'abhimate'];
export const projects: Project[] = ORDER.map((slug) => all.find((p) => p.slug === slug)!);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
