// Content for the page, kept apart from layout so it's easy to edit.

import type { TechIconName } from '../components/Icons'

export const email = 'kylewillett@gmail.com'

// PDF resume, served from public/. Keep it in sync with the content below.
export const resumeHref = '/Resume_Kyle_Willett.pdf'

export type Social = { kind: 'x' | 'github' | 'youtube'; label: string; href: string }

export const socials: Social[] = [
  { kind: 'x', label: 'X (Twitter)', href: 'https://x.com/kylewillett' },
  { kind: 'github', label: 'GitHub', href: 'https://github.com/Fours' },
  { kind: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@kylewillett_' },
]

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#systems', label: 'Systems' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

// Each highlight counts up (or down) from `from` to `to` on page load.
// `format` turns the current number into the displayed string.
export type Highlight = {
  from: number
  to: number
  format: (n: number) => string
  label: string
}

export const highlights: Highlight[] = [
  {
    from: 1,
    to: 80,
    format: (n) => `$${n}M`,
    label: 'annual revenue through the B2B commerce app I built',
  },
  {
    from: 1,
    to: 1000,
    format: (n) => (n >= 1000 ? '1M+' : `${n}K`),
    label: 'users served by event-driven services with millions of records',
  },
  {
    from: 0,
    to: 14,
    format: (n) => `${n} yrs`,
    label: 'engineering at LifeWay, Designer to Senior Software Engineer',
  },
  {
    from: new Date().getFullYear(),
    to: 1999,
    format: (n) => `${n}`,
    label: 'designing and building for the web since the last century',
  },
]

// Systems diagram: a made-up commerce + learning platform drawn in SVG user
// units (viewBox below). Coordinates are hand-placed; nudge them together.
export const archViewBox = { w: 1210, h: 560 }

export type ArchNode = {
  id: string
  kind: 'box' | 'store' | 'bus'
  title: string
  sub: string
  x: number
  y: number
  w: number
  h: number
  accent?: boolean
  // Outline color by role; see the .arch-node.is-* rules in index.css.
  tone?: 'gateway' | 'service' | 'store'
  // Draws stacked copies behind the box to suggest a clustered service.
  cluster?: boolean
}

export type ArchLabel = { text: string; x: number; y: number; anchor?: 'start' | 'middle' | 'end' }

export type ArchEdge = {
  kind: 'request' | 'event'
  points: [number, number][]
  // Arrowheads on both ends (publish + subscribe).
  twoWay?: boolean
  label?: ArchLabel
}

export type ArchRegion = { kind: 'cluster' | 'context'; x: number; y: number; w: number; h: number; label?: ArchLabel }

export const archRegions: ArchRegion[] = [
  { kind: 'context', x: 548, y: 194, w: 204, h: 242 },
  { kind: 'context', x: 768, y: 194, w: 204, h: 242 },
  { kind: 'context', x: 988, y: 194, w: 204, h: 242 },
]

export const archLabels: ArchLabel[] = [
  { text: 'CLIENTS', x: 110, y: 40, anchor: 'middle' },
  { text: 'EDGE', x: 365, y: 40, anchor: 'middle' },
]

export const archNodes: ArchNode[] = [
  { id: 'storefront', kind: 'box', title: 'Storefront', sub: 'React · TypeScript', x: 20, y: 60, w: 180, h: 80 },
  { id: 'admin', kind: 'box', title: 'Admin console', sub: 'React · live dashboards', x: 20, y: 470, w: 180, h: 80 },
  { id: 'api', kind: 'box', title: 'API gateway', sub: 'Auth · Rate-Limiting', x: 270, y: 60, w: 190, h: 80, tone: 'gateway' },
  { id: 'sse', kind: 'box', title: 'SSE gateway', sub: 'Node · EventSource', x: 270, y: 470, w: 190, h: 80, tone: 'gateway' },
  { id: 'orders', kind: 'box', title: 'Orders service', sub: 'Java · Spring', x: 560, y: 220, w: 180, h: 80, cluster: true, tone: 'service' },
  { id: 'licensing', kind: 'box', title: 'Licensing service', sub: 'Scala · Akka cluster', x: 780, y: 220, w: 180, h: 80, cluster: true, tone: 'service' },
  { id: 'learning', kind: 'box', title: 'Learning service', sub: 'Node · Express', x: 1000, y: 220, w: 180, h: 80, cluster: true, tone: 'service' },
  { id: 'postgres', kind: 'store', title: 'Postgres', sub: 'SQL', x: 610, y: 350, w: 130, h: 70, tone: 'store' },
  { id: 'dynamo', kind: 'store', title: 'DynamoDB', sub: 'key-value', x: 830, y: 350, w: 130, h: 70, tone: 'store' },
  { id: 'mongo', kind: 'store', title: 'MongoDB', sub: 'documents', x: 1050, y: 350, w: 130, h: 70, tone: 'store' },
  { id: 'kafka', kind: 'bus', title: 'Kafka event bus', sub: 'streamed, event-driven collaboration', x: 560, y: 480, w: 620, h: 60, accent: true },
]

// API routes are nested elbows (farthest service on the highest track) so they
// never cross. They stop at y 208, the top of each service's cluster stack.
export const archEdges: ArchEdge[] = [
  { kind: 'request', twoWay: true, points: [[200, 100], [270, 100]], label: { text: 'REST', x: 235, y: 91, anchor: 'middle' } },
  { kind: 'request', twoWay: true, points: [[460, 80], [1090, 80], [1090, 208]] },
  { kind: 'request', twoWay: true, points: [[460, 100], [870, 100], [870, 208]] },
  { kind: 'request', twoWay: true, points: [[460, 120], [650, 120], [650, 208]] },
  { kind: 'request', twoWay: true, points: [[675, 300], [675, 350]] },
  { kind: 'request', twoWay: true, points: [[895, 300], [895, 350]] },
  { kind: 'request', twoWay: true, points: [[1115, 300], [1115, 350]] },
  { kind: 'event', twoWay: true, points: [[585, 300], [585, 480]], label: { text: 'orderPlaced', x: 595, y: 460 } },
  { kind: 'event', twoWay: true, points: [[805, 300], [805, 480]], label: { text: 'licenseGranted', x: 815, y: 460 } },
  { kind: 'event', twoWay: true, points: [[1025, 300], [1025, 480]], label: { text: 'courseEnrolled', x: 1035, y: 460 } },
  { kind: 'event', points: [[560, 510], [460, 510]], label: { text: 'consume', x: 510, y: 501, anchor: 'middle' } },
  { kind: 'event', points: [[270, 510], [200, 510]], label: { text: 'SSE', x: 235, y: 501, anchor: 'middle' } },
  { kind: 'event', points: [[320, 470], [320, 200], [110, 200], [110, 140]], label: { text: 'SSE', x: 215, y: 191, anchor: 'middle' } },
]

// Latest projects. Newest first; the grid grows by rows as you add more.
// Leave `image` off to show a placeholder until a screenshot is ready
// (put screenshots in public/projects/ and use e.g. '/projects/solar.png').
export type Project = {
  title: string
  tagline: string
  description: string
  // How AI fit into the build; shown as a highlighted callout.
  aiNote: string
  tech: string[]
  status?: string
  image?: string
  // Leave `href` off to show a disabled button (e.g. 'Demo Coming Soon').
  cta: { label: string; href?: string }
}

export const projects: Project[] = [
  {
    title: 'AI Agent: Log Triage',
    tagline: 'LLM agent that finds the root cause in production logs, and proves it',
    description:
      'Given an alert, it investigates: searching logs, pulling context and following traces across services through deterministic tools, then returns ranked root causes with cited log lines and a calibrated confidence. Scored by an eval harness over 96 code-generated incidents with planted red herrings, for accuracy, evidence precision and recall, calibration and cost.',
    aiNote:
      'The eval is the point: versioned prompts, tuned on a dev set and checked once on a held-out set, raised evidence precision from 63% to ~90%. A model matrix with bootstrap intervals showed Haiku 5.5 matching Opus on accuracy and evidence at 1/15 cost.',
    tech: ['TypeScript', 'Anthropic SDK', 'Agentic tool use', 'Evals', 'Zod'],
    image: '/projects/log-triage.webp',
    cta: { label: 'Learn more', href: 'https://log-triage.kylewillett.com' },
  },
  {
    title: 'Troupe: Actor System',
    tagline: 'Akka-style actors for TypeScript, from a browser tab to a cluster',
    description:
      'A 1.0 npm package of typed actors with supervision, event-sourced persistence on SQLite or Postgres, and cluster sharding across Node processes, with at most one live instance of each entity. Rehearsal, its deterministic simulator, ran a million seeded runs of a cluster under kills, partitions, drifting clocks and failing disks, and found twenty real bugs, each shrunk to a one-line replay. The demo site runs it all in the page with no server: crash a show, kill nodes, and run Rehearsal yourself.',
    aiNote:
      'Spec-driven: 47 decision records set the bar, and ~1,700 tests at 99% line coverage hold it. Contract tests hold every journal and shard store to the same rules, Rehearsal tests on a network that breaks TCP\'s promises as well as one that keeps them, and mutation testing scores the core at 95–100%.',
    tech: ['TypeScript', 'Node.js', 'Postgres', 'Vitest', 'Playwright'],
    image: '/projects/troupe-logo.webp',
    cta: { label: 'Try the demo', href: 'https://troupe.kylewillett.com' },
  },  
  {
    title: 'Steadfast: Durable AI Agents',
    tagline: 'AI agents that survive crashes, built on Troupe actors',
    description:
      "An npm package for AI agents in TypeScript where each run is an event-sourced actor and every model and tool call is a supervised child, so a crash, a deploy or a rate limit loses nothing. Sub-agents, approvals that wait through restarts, and adapters for Claude and OpenAI, with no runtime dependencies. The demo triages an outage in the page with no server and no API key: rate-limit the model, take a tool down or kill the process mid-run, and watch every run come back from its journal, beside Troupe's Backstage.",
    aiNote:
      'Spec-driven: milestone specs and 14 decision records set the bar, agents built to them, and ~550 tests at 98% line coverage hold it, each key test proven by breaking the code it guards. Tests never call a real model: scripted models on virtual time make every run exact.',
    tech: ['TypeScript', 'React', 'Vitest', 'Playwright'],
    image: '/projects/steadfast-logo.webp',
    cta: { label: 'Try the demo', href: 'https://steadfast.kylewillett.com' },
  },
  {
    title: 'Signal Box: Railway Signalling',
    tagline: 'Keeps trains apart when the software running them crashes',
    description:
      "A cluster sets routes, clears signals and gives each train permission to move that runs out on its own, so if a node dies, trains stop instead of meeting. The demo runs the whole railway in the page, on a live signalling panel with a 3D close-up: kill a node, cut a train's radio, or make a track circuit lie, and scrub back to see what happened. It also runs as real processes on Postgres, where a killed node's part of the railway is back in about 9 seconds.",
    aiNote:
      'Spec-driven: seven milestones and 34 decision records set the bar, and ~2,200 tests at 99% line coverage hold it. A seeded fault hunt judges safety on the simulated track, not on what the software believes. It found 67 bugs, none of them two trains meeting, and each replays on the panel. The last 72,000 runs broke no rule.',
    tech: ['TypeScript', 'React', 'Three.js', 'Node.js', 'Postgres', 'Docker', 'Playwright'],
    image: '/projects/signal-box.webp',
    cta: { label: 'Try the demo', href: 'https://signalbox.kylewillett.com' },
  },
  {
    title: 'Business Diagrammed: Video Pipeline',
    tagline: 'A YouTube channel where every frame is rendered from code',
    description:
      'Business and economics explainers, each built around one animated diagram. A Canvas 2D and WebGL2 engine films every chart with a 3D camera that moves, focuses and blurs like a real one, and headless Chrome renders it frame by frame to ProRes through ffmpeg. Streaming the frames over a WebSocket cut a render from 7 minutes to 86 s. The narration sets the timing: whisper.cpp times each cue in the script against the recording, flags flubs phrase by phrase and writes the captions. Six videos published in the first month.',
    aiNote:
      'Built with coding agents to decision records and milestone specs, with ~180 tests on the shared render, narration and analytics tools. Each narration check was added after a real slip, like a false start that reached a published video. The voice is mine, not synthetic.',
    tech: ['TypeScript', 'WebGL2', 'Canvas 2D', 'Headless Chrome', 'ffmpeg', 'whisper.cpp'],
    image: '/projects/business-diagrammed.webp',
    cta: { label: 'Watch the channel', href: 'https://www.youtube.com/@businessdiagrammed' },
  },
  {
    title: 'Rate Limiter',
    tagline: 'Open-source, distributed rate limiting for Express',
    description:
      'An npm package with five pluggable algorithms (token bucket, leaky bucket, fixed window, sliding window log and sliding window counter), chosen per rule. Limits are shared across instances through Redis with atomic Lua scripts, and an in-memory fallback answers if Redis fails. Load-tested on a three-instance stack at ~40k req/s, with a Prometheus adapter and Grafana dashboard.',
    aiNote:
      'Spec-driven: five milestones and 36 decision records set the bar, agents built to them, and the tests proved it: mutation testing (98% of mutants caught), property tests, benchmarks and chaos runs with zero failed requests while Redis was killed under load.',
    tech: ['TypeScript', 'Node.js', 'Express', 'Redis', 'Lua', 'Vitest', 'k6'],
    image: '/projects/rate-limiter.webp',
    cta: { label: 'Try the demo', href: 'https://rate-limiter.kylewillett.com' },
  },
  {
    title: 'Skyloom: Ambient Music App',
    tagline: "A generative canvas for ambient music that's always in tune",
    description:
      'Place drones, chimes, pulses, orbits and textures on an open sky, and they play off each other as slow, evolving music. Notes snap to the chosen scale, and the simulation runs on the audio clock so timing stays exact. Six starting scenes, tape wow and flutter, WAV recording, and every sample synthesized in code.',
    aiNote:
      'I directed, agents built: I shaped the concept, the look and the mix by ear, and reviewed every change while coding agents wrote most of the code.',
    tech: ['React', 'TypeScript', 'Tone.js', 'Web Audio', 'Canvas 2D'],
    image: '/projects/drift.webp',
    cta: { label: 'Coming soon' },
  },  
  {
    title: 'The Tabernacle',
    tagline: 'A walkable 3D reconstruction of the ancient Tabernacle at night',
    description:
      'Walk the courtyard and into the tent in first person, lit by firelight: raymarched flames, linen that glows and stirs in the wind, a gold-lit interior and a camp of thousands of tents under the stars. Over 20k lines of code tuned to balance visual fidelity against frame time, with a lighter quality tier, touch controls and forced landscape for phones.',
    aiNote:
      'Built in a plan-and-implement loop: each chunk of work became a written plan of steps that sub-agents implemented and independently checked, with draw calls and frame times measured against a budget at every step.',
    tech: ['Three.js', 'JavaScript', 'WebGL', 'GLSL', 'Web Audio', 'Mobile'],
    image: '/projects/tabernacle.webp',
    cta: { label: 'Explore the scene', href: 'https://tabernacle.kylewillett.com' },
  },
  {
    title: 'Ledger',
    tagline: 'A full-stack personal finance and budgeting app',
    description:
      'Track spending, review transactions and stay on budget across a dashboard, transaction log and budget planner with pacing, rollovers and per-category limits. Backed by a REST API with JWT auth, a layered controller / handler / repository design over Prisma and Postgres, and unit tests with Jest.',
    aiNote:
      'Split on purpose: the React front-end was designed and built with AI assistance, while I wrote the Node API entirely by hand to sharpen my back-end fundamentals.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Jest'],
    image: '/projects/ledger.webp',
    cta: { label: 'Demo coming soon' },
  },
  {
    title: 'Archery Blitz',
    tagline: 'A fast, 3D archery game in the browser',
    description:
      'Draw, aim and loose arrows across a 3D range rendered with Three.js. The core loop of aim, release, score and go again is tuned to feel good shot after shot. One level is playable today - now with audio.',
    aiNote:
      'Shaped over 100s of prompts: plan-first sessions to scope each feature, then iterative agent loops to tune the physics, camera and game feel until they landed.',
    tech: ['Three.js', 'Typescript', 'WebGL', '3D game loop'],
    image: '/projects/archery-blitz.webp',
    cta: { label: 'Play the game', href: 'https://archery-blitz.kylewillett.com' },
  },
]

// Smaller projects, listed after the cards as a title, a one-line tagline and a link.
export type ProjectLink = {
  title: string
  tagline: string
  href: string
}

export const additionalProjects: ProjectLink[] = [
  {
    title: 'Solar System Explorer',
    tagline: 'An interactive tour of our cosmic neighborhood',
    href: 'https://solar-system.kylewillett.com',
  },
  {
    title: 'quiz()',
    tagline: 'Interview prep, one question at a time',
    href: 'https://quiz.kylewillett.com',
  },
]

export type Job = {
  dates: string
  title: string
  org: string
  bullets?: string[]
  summary?: string
  tags?: string[]
}

export const jobs: Job[] = [
  {
    dates: '2009 — 2023',
    title: 'Software Engineer → Senior SWE',
    org: 'LifeWay · Nashville, TN',
    bullets: [
      'Built an enterprise B2B e-commerce application with Java and Spring, responsible for $80M in annual revenue.',
      'Built resilient, event-driven enterprise services in Scala on clustered actor systems for e-commerce, online learning and digital licensing, serving 1M+ users with millions of records.',
      'Built REST web services in JavaScript (Node, Express, AWS Lambda) and Scala (Play Framework).',
      'Built modern front-end web applications with React, and earlier AngularJS, using EventSource for async, message-driven communication.',
      'Used Kafka for flexible, streamed, event-driven collaboration between microservices.',
      'Gathered requirements with product owners and business stakeholders and designed systems using domain-driven design and event-storming.',
      'Delivered incremental value with Scrum, versioning, code review, CI/CD, unit and end-to-end testing, and monitoring/analytics.',
      'Designed UX for B2B and B2C commerce, digital curriculum, internal dashboards and admin tools.',
    ],
    //tags: ['Scala', 'Akka', 'Java · Spring', 'React', 'Node.js', 'Kafka', 'AWS'],
  },
  {
    dates: '2007 — 2009',
    title: 'Web Designer / Developer',
    org: 'Jewelry Television · Nashville, TN',
    summary:
      "Hired as web designer for ShopatHome.com, then JTVwatches.com, and grew into the head designer/developer role for the website. Created support materials for the site and marketing campaigns, and became the company's sole designer after the Web Director's departure, working alongside marketing, photographers and more.",
  },
  {
    dates: '2002 — 2007',
    title: 'Web Designer / Developer & Graphic Designer',
    org: 'Kyle W Design · Midland, MI',
    summary:
      'Ran graphic and web design projects from first client consultation through concept, design and launch: setting objectives, shaping the vision, content and structure, and consistently meeting deadlines within budget. Worked in HTML, CSS, PHP, MySQL, Photoshop and Illustrator.',
  },
  {
    dates: '2002 — 2006',
    title: 'Webmaster',
    org: 'Midland Free · Midland, MI',
    summary:
      'Organized and edited website content and designed marketing materials, from direct mailers and booklets to large banners. Built a 200-page website plus multimedia and video projects with Photoshop, Illustrator, HTML, CSS, JavaScript, PHP and MySQL.',
  },
]

// icon is a TechIcon name (see Icons.tsx); omit it when no logo fits.
export type Skill = { label: string; icon?: TechIconName }
export type SkillGroup = { name: string; skills: Skill[]; featured?: boolean }

export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages',
    skills: [
      { label: 'Scala', icon: 'scala' },
      { label: 'Java', icon: 'openjdk' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'SQL' },
      { label: 'HTML/CSS', icon: 'html5' },
    ],
  },
  {
    name: 'Frameworks & runtime',
    skills: [
      { label: 'React', icon: 'react' },
      { label: 'Node.js', icon: 'nodedotjs' },
      { label: 'Akka' },
      { label: 'Spring', icon: 'spring' },
      { label: 'Spring Boot', icon: 'springboot' },
      { label: 'Express', icon: 'express' },
      { label: 'Kafka', icon: 'apachekafka' },
    ],
  },
  {
    name: 'Data',
    skills: [
      { label: 'Postgres', icon: 'postgresql' },
      { label: 'MongoDB', icon: 'mongodb' },
      { label: 'DynamoDB', icon: 'amazondynamodb' },
      { label: 'NoSQL' },
    ],
  },
  {
    name: 'Cloud & delivery',
    skills: [
      { label: 'AWS', icon: 'amazonwebservices' },
      { label: 'Docker + Kubernetes', icon: 'docker' },
      { label: 'CI/CD' },
      { label: 'Git/GitHub', icon: 'git' },
      { label: 'Unit Testing' },
    ],
  },
  {
    name: 'Practice',
    skills: [{ label: 'Domain-Driven Design' }, { label: 'Agile/Scrum' }, { label: 'UX Design' }],
  },
  {
    name: 'AI-assisted',
    skills: [{ label: 'LLM-assisted development' }, { label: 'Claude Code', icon: 'claude' }],
    featured: true,
  },
]
