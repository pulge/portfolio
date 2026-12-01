export interface ProjectCaseStudy {
  id: string
  title: string
  subtitle: string
  role: string
  period: string
  badge: string
  highlightBadge?: boolean
  problem: string
  approach: string
  stack: string[]
  demoUrl?: string
  demoLabel?: string
  demoNote?: string
  repoUrl?: string
  confidentialNote?: string
}

export interface PresalesEvent {
  title: string
  context: string
  meta: string
  summary: string
  tags: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  badge?: string
  highlightBadge?: boolean
  period: string
  location: string
  current?: boolean
  summary: string
}

export interface CertificationItem {
  title: string
  issuer: string
  status: string
  inProgress?: boolean
}

export interface SkillGroup {
  label: string
  items: string[]
}

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'pupsj-connect',
    title: 'PUPSJ Connect',
    subtitle: 'Centralized Accreditation Portal · PUP San Juan',
    role: 'Freelance Full-Stack Developer',
    period: 'JUL 2024 – DEC 2025',
    badge: 'BEST IN CAPSTONE',
    highlightBadge: true,
    problem:
      'Manual document filing and scattered review cycles across 8 accreditation areas at PUP San Juan made evidence tracking, version control, and evaluator readiness slow and error-prone.',
    approach:
      'Freelanced to build a centralized accreditation portal deployed on Microsoft Azure with role-based access (admin, faculty, evaluator), version tracking, and multi-stage review handling 2,400+ documents across 8 accreditation areas in live accreditation cycles. Coordinated UAT with faculty, evaluators, and QA staff ahead of go-live.',
    stack: [
      'Laravel',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Microsoft Azure',
    ],
    repoUrl: 'https://github.com/zero-index-developers/pupcon',
  },
  {
    id: 'tuklas',
    title: 'Tuklas',
    subtitle: 'Developer Job Hunting Assistant',
    role: 'Solo Full-Stack Developer',
    period: 'MAY 2026',
    badge: 'SOLO · TECHNICAL BUILD',
    problem:
      'Automating job-application tracking across email threads and AI workflows introduces hard multi-tenant security, privacy compliance, credential storage, and concurrent quota-enforcement challenges.',
    approach:
      'Built a solo multi-tenant Next.js 16 application backed by a typed Data Access Layer, RLS-enforced Supabase database, and shared client/server Zod contracts. Engineered a provider-agnostic LLM abstraction (Gemini, OpenRouter), Gmail API + GCP Pub/Sub ingestion with JWT verification, AES-256-GCM credential encryption, Redis rate limiting, Data Privacy Act (RA 10173) mandatory and just-in-time consent gates, atomic Postgres RPC counters to eliminate concurrent quota race conditions, and automated CI/CD via GitHub Actions, semantic-release, commitlint, and husky.',
    stack: [
      'Next.js 16',
      'TypeScript',
      'Supabase RLS',
      'PostgreSQL RPC',
      'Gmail API',
      'GCP Pub/Sub',
      'AES-256-GCM',
      'Redis',
      'Gemini',
      'OpenRouter',
      'Zod',
    ],
    demoUrl: 'https://tuklasjobs.vercel.app',
    repoUrl: 'https://github.com/pulge/tuklas-cloud',
  },
  {
    id: 'devframe',
    title: 'DevFrame',
    subtitle: 'Open-Source Developer Portfolio Builder',
    role: 'Frontend Co-Builder',
    period: 'MAY 2026',
    badge: 'OPEN SOURCE · FRONTEND',
    problem:
      'Developers often spend more effort maintaining portfolio scaffolding, template wiring, and authenticated editing screens than presenting their engineering work.',
    approach:
      'Co-built an open-source portfolio builder and owned the frontend architecture, implementing dynamic portfolio rendering driven by a modular template registry and protected dashboard flows authenticated with Clerk.',
    stack: ['Next.js 16', 'App Router', 'TypeScript', 'Tailwind CSS 4', 'Clerk'],
    demoUrl: 'https://dev-frame-nine.vercel.app',
    repoUrl: 'https://github.com/RegieSanJuan/DevFrame',
  },
  {
    id: 'pathguide',
    title: 'PathGuide',
    subtitle: 'AI-Assisted Wearable Navigation & Caregiver Alert System',
    role: 'Freelance Technical Consultant (Software)',
    period: 'NOV 2026',
    badge: 'FREELANCE · FULL-STACK & EMBEDDED',
    problem:
      'A student research team building an assistive arm-and-waist wearable for blind and visually impaired users needed faster obstacle-response software, unified PC-to-wearable orchestration, a caregiver alert channel, and phone-based crowd/noise detection without adding extra hardware.',
    approach:
      'Architected and built a multi-component software stack spanning ESP32-S3-CAM firmware updates (on-device LiDAR obstacle vibration, Wi-Fi reconnect), a .NET 8 Windows desktop server running local SmolVLM/SmolVLM2 vision inference with real-time CSV response logging and an obstacle-priority TCP noise relay, a Python Telegram bot and installable Guardian web app (live SOS acknowledgement, offline alerts, map view, and opt-in pattern-based route recognition), and an Expo + Kotlin Android wearer listening app with an in-memory PCM loudness detector and single-command Python setup/orchestration CLI.',
    stack: [
      'C# / .NET 8',
      'Python',
      'TypeScript',
      'Expo / React Native',
      'Kotlin',
      'ESP32-S3',
      'SmolVLM',
      'Telegram Bot',
      'PWA',
    ],
    demoUrl: 'https://pathguide-njsr.onrender.com',
    demoLabel: 'Live Web Demo',
    demoNote:
      'Hosted demo runs the Guardian web app (PWA) only — the native wearer app and local hardware stack run on a local network.',
    repoUrl: 'https://github.com/pulge/pathguide',
  },
]

export const ENTERPRISE_PROJECT: ProjectCaseStudy = {
  id: 'technopaq-internal',
  title: 'Enterprise Internal Tools & Partner Workflows',
  subtitle: 'Internal Engineering · Technopaq Inc.',
  role: 'Data and AI Presales Engineer',
  period: 'AUG 2026 – PRESENT',
  badge: 'INTERNAL · CONFIDENTIAL',
  problem:
    'Internal sales and presales operations relied on fragmented tools and manual reporting across day-to-day campaigns and partner coordination, slowing down operational visibility.',
  approach:
    'Built full-stack internal applications with role-based access, automated reporting workflows, and AI-assisted data lookup, alongside ongoing internal partner tooling (in development). Backed by automated unit and integration tests and CI/CD pipelines across containerized cloud infrastructure.',
  stack: [
    'React',
    'TypeScript',
    'Next.js',
    'ASP.NET Core',
    'PostgreSQL',
    'IBM watsonx',
    'Docker',
    'AWS',
    'Cloudflare Pages',
    'GitHub Actions',
    'xUnit',
    'Vitest',
  ],
  confidentialNote:
    'High-level overview only — product details, architecture specifics, source code, screenshots, client names, and usage metrics are omitted for confidentiality.',
}

export const PRESALES_EVENTS: PresalesEvent[] = [
  {
    title: 'IBM Bob Sales Enablement – Technopaq Partner Bootcamp',
    context: 'PARTNER BOOTCAMP · 20+ ATTENDEES',
    meta: 'SEP 2026 · TWIN LAKES, TAGAYTAY',
    summary:
      'Delivered an IBM Bob enablement session for 20+ partner attendees at the Technopaq Partner Bootcamp, walking through how IBM Bob addresses fragmented SDLC workflows. Also supported two client hands-on sessions and presented internal sales tools to IBM APAC leaders.',
    tags: ['IBM Bob', 'Partner Enablement', 'Agentic AI', 'Workshop'],
  },
  {
    title: 'IBM watsonx Orchestrate and IBM Bob Demo – PIIE AI Summit 2026',
    context: 'IBM BOOTH · LIVE DEMOS',
    meta: 'OCT 2026 · MAKATI DIAMOND RESIDENCES',
    summary:
      'Represented Technopaq at the IBM booth during the PIIE AI Summit 2026, running live demos of IBM watsonx Orchestrate and IBM Bob. Walked visitors through how IBM Bob supports the software development lifecycle, from planning and coding to testing and modernization.',
    tags: ['IBM Bob', 'watsonx Orchestrate', 'Live Demo', 'PIIE AI Summit'],
  },
  {
    title: 'IBM watsonx Orchestrate and IBM Bob Demo – AICon 2026',
    context: 'IBM BOOTH · LIVE DEMOS',
    meta: 'AUG 2026 · ONE AYALA, MAKATI',
    summary:
      'Represented Technopaq at the IBM booth during AICon 2026 in One Ayala, Makati, running live demos of IBM watsonx Orchestrate and IBM Bob and discussing practical SDLC and enterprise AI workflows with technical attendees.',
    tags: ['IBM Bob', 'watsonx Orchestrate', 'Live Demo', 'AICon 2026'],
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Data and AI Presales Engineer',
    company: 'Technopaq Inc. (IBM Distributor)',
    badge: 'IBM DATA & AI',
    period: 'AUG 2026 – PRESENT',
    location: 'PASIG CITY, PH',
    current: true,
    summary:
      'Building internal full-stack applications and ongoing partner tooling (React, TypeScript, Next.js, ASP.NET Core, PostgreSQL), maintaining CI/CD pipelines with automated tests, and supporting IBM Bob and watsonx Orchestrate presales enablement.',
  },
  {
    role: 'Software Development Intern',
    company: 'Eurolink Network International Corporation',
    badge: 'PRODUCTION MIS',
    period: 'FEB 2026 – JUN 2026',
    location: 'PASIG CITY, PH',
    summary:
      'Delivered 20+ features and fixes on an active production MIS platform—including authentication flows, RBAC privilege management, Excel import/export pipelines, and type-safe TypeScript/React components integrated with a .NET backend across full Agile Jira sprint cycles.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Polytechnic University of the Philippines',
    period: 'JUL 2024 – DEC 2025',
    location: 'SAN JUAN CITY, PH',
    summary:
      'Freelanced to build PUPSJ Connect (Laravel, React, TypeScript, PostgreSQL) deployed on Microsoft Azure, supporting version tracking and multi-stage review for 2,400+ documents across 8 accreditation areas; coordinated UAT with faculty, evaluators, and QA staff.',
  },
]

export const EDUCATION = {
  degree: 'BS in Information Technology',
  school: 'Polytechnic University of the Philippines – San Juan',
  period: 'OCT 2022 – SEPT 2026',
  honors: "GWA: 1.40 · Consistent President's & Dean's Lister · Best in Capstone",
  coursework:
    'Systems Analysis & Design, Information Assurance, Database Administration, Integrative Programming, Network Administration',
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'watsonx Orchestrate Technical Sales Intermediate',
    issuer: 'IBM',
    status: 'OCT 2026',
  },
  {
    title: 'watsonx Orchestrate Sales Foundation',
    issuer: 'IBM',
    status: 'OCT 2026',
  },
  {
    title: 'IBM Bob Intermediate',
    issuer: 'IBM',
    status: 'AUG 2026',
  },
  {
    title: 'IBM Bob Sales Foundation',
    issuer: 'IBM',
    status: 'AUG 2026',
  },
  {
    title: 'Salesforce Supported Virtual Internship Program 2025',
    issuer: 'TheSmartBridge · #SWSFVIPAD2026-0261',
    status: 'JAN 2026',
  },
  {
    title: 'Fortinet Certified Fundamentals Cybersecurity',
    issuer: 'Fortinet · Valid through Oct 2027',
    status: 'OCT 2025',
  },
  {
    title: 'Fortinet FortiGate 7.6 Operator',
    issuer: 'Fortinet',
    status: 'OCT 2025',
  },
  {
    title: 'Cisco Networking & IT',
    issuer: 'Cisco',
    status: 'CERTIFIED',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages & Frameworks',
    items: [
      'TypeScript',
      'JavaScript',
      'C#',
      'Python',
      'React',
      'Next.js',
      'ASP.NET Core',
      'Laravel',
      'Tailwind CSS 4',
    ],
  },
  {
    label: 'Data & Infrastructure',
    items: [
      'PostgreSQL',
      'EF Core',
      'Supabase',
      'REST APIs',
      'Docker',
      'GitHub Actions',
      'AWS',
      'Azure',
      'Cloudflare Pages',
      'Vercel',
      'GCP Pub/Sub',
    ],
  },
  {
    label: 'Testing',
    items: [
      'xUnit',
      'Vitest',
      'MSW',
      'Playwright',
      'Bruno',
      'Integration Testing',
    ],
  },
  {
    label: 'AI & Tools',
    items: [
      'IBM Bob',
      'IBM watsonx Orchestrate',
      'Antigravity',
      'Claude Code',
      'Codex',
      'Git',
      'Jira',
      'Figma',
    ],
  },
]
