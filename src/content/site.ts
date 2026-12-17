// The canonical origin for this site. Every absolute URL in the app -- canonical
// tags, Open Graph, sitemap.xml, JSON-LD @id values -- is derived from this one
// constant, so pointing the site at a real domain is a single-line change.
export const SITE_URL = 'https://romulosandri.com'

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString()
}

// Public address shown on the site. Clicking it copies this value. Form
// submissions are delivered to CONTACT_TO_EMAIL (Gmail), not this inbox.
const EMAIL = 'contact@romulosandri.com'
export const BLOG_URL = 'https://sandriromulo.substack.com/'

export type SocialLink = {
  type: 'email' | 'github' | 'x' | 'linkedin'
  href: string
  label: string
  username?: string
}

export const socialLinks: SocialLink[] = [
  { type: 'email', href: `mailto:${EMAIL}`, label: 'Email' },
  { type: 'github', href: 'https://github.com/romulosandri', label: 'GitHub', username: 'romulosandri' },
  { type: 'x', href: 'https://x.com/sandri_romulo', label: 'X', username: 'sandri_romulo' },
  {
    type: 'linkedin',
    href: 'https://www.linkedin.com/in/romulo-sandri/',
    label: 'LinkedIn',
    username: 'romulo-sandri',
  },
]

const profileLinks = socialLinks.filter((link) => link.type !== 'email')

// `role` is the canonical job title (Senior Product Designer). It is repeated
// in the home <h1> sr-text, the footer prose, page titles, and the JSON-LD
// Person entity; they must agree or entity extraction resolves them as different
// people. `roles` is that title plus the fallbacks that are also accurate
// (Product Designer, Design Engineer) — JSON-LD `jobTitle` and agent docs
// publish all of them, with `role` first.
export const site = {
  name: 'Rômulo Sandri',
  role: 'Senior Product Designer',
  roles: ['Senior Product Designer', 'Product Designer', 'Design Engineer'] as const,
  headline:
    'Senior product designer and design engineer building AI-native products, complex B2B SaaS, and design systems for remote teams in the United States, Canada, and Europe.',
  blurb:
    'Hi, I am Rômulo Sandri, a Senior Product Designer working remotely with founders, product leaders, and teams across the United States, Canada, and Europe. I design, write code, and ship AI-native products and complex B2B SaaS people actually use, from the first conversation to the last pixel.',
  email: EMAIL,
  whatsapp: '+5563984602704',
  whatsappHref: 'https://wa.me/5563984602704',
  booking: {
    href: 'https://cal.com/romulo-sandri-rodrigues-pxfqen/meet-romulo',
    label: 'Schedule a Call',
  },
  cv: {
    href: '/romulo-sandri-cv.pdf',
    label: 'Download CV',
    filename: 'Romulo-Sandri-CV.pdf',
  },
  portfolioPdf: {
    href: '/Romulo-Sandri-Portfolio-2026.pdf',
    label: 'Download Portfolio',
    filename: 'Romulo-Sandri-Portfolio-2026.pdf',
  },
  // Physical base for structured data and timezone math. Visible copy leads with
  // remote collaboration for US/Canada/Europe rather than a Brazil-market pitch.
  location: {
    city: 'Palmas',
    region: 'Tocantins',
    country: 'Brazil',
    countryCode: 'BR',
    timezone: 'America/Araguaina',
    timezoneLabel: 'BRT (UTC-3)',
    timezoneOverlap:
      'UTC-3 overlaps US East Coast mornings and Western Europe afternoons; US West Coast overlap is early morning local time.',
  },
  // Markets he actively targets for remote work. Feeds JSON-LD areaServed and
  // agent-facing docs. Distinct from clientCountries (past client locations).
  areasServed: ['United States', 'Canada', 'Europe'] as const,
  socials: socialLinks,
  blog: {
    href: BLOG_URL,
    label: 'Blog',
    name: 'UX for AI Agents',
    description:
      'Exploring UX, Product Design, and Human-AI Interaction for AI Agents, and AI-Powered Systems.',
    network: 'Substack',
    username: 'sandriromulo',
    startDate: '2026-01',
  },
  // Feeds JSON-LD `sameAs`, the strongest signal search engines and LLMs use to
  // resolve this site to a real person.
  sameAs: [...profileLinks.map((link) => link.href), BLOG_URL],
  // Square JPEG used as JSON-LD Person.image and JSON Resume basics.image.
  image: '/images/romulo-sandri.jpg',
}
