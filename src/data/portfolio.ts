export interface ProjectCaseStudy {
  id: string
  title: string
  subtitle: string
  role: string
  period: string
  badge: string
  highlightBadge?: boolean
  summary: string
  highlights: string[]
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
    summary:
      'Centralized accreditation portal for PUP San Juan replacing manual filing across 8 accreditation areas.',
    highlights: [
      'Freelanced to build role-based workflows (admin, faculty, evaluator), version tracking, and multi-stage review on Microsoft Azure.',
      'Managed 2,400+ documents across 8 accreditation areas during live accreditation cycles.',
      'Coordinated UAT with faculty, evaluators, and QA staff ahead of campus go-live.',
    ],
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
    summary:
      'Solo multi-tenant job-hunting assistant built with Next.js 16 and Supabase RLS.',
    highlights: [
      'Enforced tenant isolation via Supabase RLS, a typed Data Access Layer, shared Zod contracts, and RA 10173 AI consent gates.',
      'Built a provider-agnostic LLM layer (Gemini, OpenRouter), Gmail API + GCP Pub/Sub ingestion with JWT verification, AES-256-GCM encryption, and Redis rate limiting.',
      'Eliminated concurrent AI quota race conditions with atomic Postgres RPC counters and automated CI/CD via GitHub Actions and semantic-release.',
    ],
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
    summary:
      'Open-source developer portfolio builder removing boilerplate and template setup.',
    highlights: [
      'Co-built the platform and owned the frontend architecture using Next.js 16 (App Router) and Tailwind CSS 4.',
      'Implemented dynamic portfolio rendering from a modular template registry and protected dashboard flows with Clerk authentication.',
    ],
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
    summary:
      'AI-assisted wearable navigation and caregiver alert stack for blind and visually impaired users.',
    highlights: [
      'Updated ESP32-S3-CAM firmware (on-device LiDAR vibration, Wi-Fi reconnect) and a .NET 8 desktop server with local SmolVLM inference, CSV response logging, and an obstacle-priority TCP noise relay.',
      'Built a Python Telegram bot and Guardian web app with live SOS acknowledgement, offline alerts, map tracking, and opt-in route recognition.',
      'Created an Expo + Kotlin Android wearer loudness-listener app and a single-command Python setup/orchestration CLI.',
    ],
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
  summary:
    'Internal full-stack sales, reporting, and partner workflow tools replacing fragmented manual processes.',
  highlights: [
    'Built role-based internal web applications with automated reporting pipelines and IBM watsonx-assisted query features.',
    'Developing ongoing internal partner workflow tooling (in development).',
    'Backed delivery with automated xUnit/Vitest test suites and GitHub Actions CI/CD across containerized cloud services.',
  ],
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
