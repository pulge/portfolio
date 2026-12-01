import type { IconMap, Site, SocialLink } from '@/types'

export const SITE: Site = {
  title: 'Mark Fulguerinas',
  description:
    'Full-Stack Developer · Data & AI Presales Engineer. Building full-stack TypeScript, React, Next.js, ASP.NET Core, and PostgreSQL applications and supporting IBM Data & AI presales.',
  href: 'https://pulge.pages.dev',
  author: 'Mark Fulguerinas',
  locale: 'en-US',
  featuredPostCount: 2,
  postsPerPage: 3,
}

export const PROFILE = {
  name: 'Mark Fulguerinas',
  shortName: 'Mark Fulguerinas',
  handle: 'pulge',
  headline: 'Full-Stack Developer · Data & AI Presales Engineer',
  location: 'Pasig City, Philippines',
  email: 'fulguerinasmarkjason0311@gmail.com',
  github: 'https://github.com/pulge',
  linkedin: 'https://linkedin.com/in/fulguerinasmark',
  cvHref: '/cv/Mark_Jason_Fulguerinas_CV.pdf',
  cvFileName: 'Mark_Jason_Fulguerinas_CV.pdf',
}

export const NAV_LINKS = [
  {
    href: '/blog',
    label: 'articles',
    icon: 'lucide:file-text',
  },
  {
    href: '/media',
    label: 'media',
    icon: 'lucide:camera',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: PROFILE.github,
    label: 'GitHub',
  },
  {
    href: PROFILE.linkedin,
    label: 'LinkedIn',
  },
  {
    href: `mailto:${PROFILE.email}`,
    label: 'Email',
  },
  {
    href: PROFILE.cvHref,
    label: 'CV PDF',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'lucide:globe',
  GitHub: 'lucide:github',
  LinkedIn: 'lucide:linkedin',
  Twitter: 'lucide:twitter',
  Email: 'lucide:mail',
  RSS: 'lucide:rss',
  Instagram: 'lucide:instagram',
  'CV PDF': 'lucide:file-down',
}
