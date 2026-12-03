import type { FunnelTrack } from '@/lib/funnel-bus'

/* ─── Navigation ──────────────────────────────────────────────────── */

export interface NavItem {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'Solutions', href: '/#service' },
  { label: 'Velocity', href: '/#velocity' },
  { label: 'Who We Help', href: '/#about' },
  { label: 'Ethos', href: '/#philosophy' },
  { label: 'Contact', href: '/#contact' },
]

/* ─── Hero Positioning ────────────────────────────────────────────── */

export const heroData = {
  eyebrow: 'TOTEM TECH · SOFTWARE LAB',
  staticLead: 'We solve expensive',
  typewriterPhrases: ['business problems.', 'manual leaks.', 'legacy friction.'],
  supportingStatement: 'Custom automation, digitization, and AI products built for measurable ROI.',
  primaryCta: {
    label: 'Solve a Problem',
    topic: 'Business Automation',
  },
  secondaryCta: {
    label: 'Explore Velocity AI',
    href: '#velocity',
  },
  microProof: ['~200K Downloads', 'Top 3 Global Publishers', '~10K Velocity Users'],
}

/* ─── Scroll-Pinned Showcase Chapters (TotemAssets + Dual Funnel) ──── */

export interface ShowcaseChapter {
  id: string
  number: string
  segmentBadge: string
  titleLead: string
  titleAccent: string
  image: string
  imageAlt: string
  summary: string
  highlights: string[]
  ctaLabel: string
  actionType: 'services' | 'velocity' | 'about'
  funnelTopic?: string
  hasVelocityToggle?: boolean
}

export const showcaseChapters: ShowcaseChapter[] = [
  {
    id: 'automation',
    number: '01',
    segmentBadge: 'SEGMENT 01 · CUSTOM SERVICES',
    titleLead: 'Business',
    titleAccent: 'Automation',
    image: '/assets/TotemAssets/totem-interactive.image.banner.Woblo.webp',
    imageAlt: 'Engineer building automated software workflows at dual monitors',
    summary:
      'Replace repetitive manual tasks, disconnected tools, and custom software gaps with systems built around your operations.',
    highlights: ['Workflow Automation', 'Custom Software & Apps'],
    ctaLabel: 'Automate Workflows',
    actionType: 'services',
    funnelTopic: 'Business Automation',
  },
  {
    id: 'digitization',
    number: '02',
    segmentBadge: 'SEGMENT 01 · CUSTOM SERVICES',
    titleLead: 'Legacy',
    titleAccent: 'Digitization',
    image: '/assets/TotemAssets/totem-interactive.image.designcon.Woblo.webp',
    imageAlt: 'Product architect modernizing legacy business infrastructure',
    summary:
      'Modernize outdated operations and partner with senior engineers from zero-to-one concept through production launch.',
    highlights: ['Legacy Modernization', 'Product Partnerships'],
    ctaLabel: 'Modernize Systems',
    actionType: 'services',
    funnelTopic: 'Legacy Digitization',
  },
  {
    id: 'websites',
    number: '03',
    segmentBadge: 'SEGMENT 01 · CUSTOM SERVICES',
    titleLead: 'High-Converting',
    titleAccent: 'Websites',
    image: '/assets/TotemAssets/totem-interactive.image.webdev.Woblo.webp',
    imageAlt: 'Developer crafting modern digital platforms above a glowing city skyline',
    summary:
      'Authoritative digital experiences built to earn executive trust and convert high-intent traffic into pipeline.',
    highlights: ['Conversion Journeys', 'Executive Authority'],
    ctaLabel: 'Upgrade Website',
    actionType: 'services',
    funnelTopic: 'High-Converting Websites',
  },
  {
    id: 'velocity',
    number: '04',
    segmentBadge: 'SEGMENT 02 · SAAS PRODUCT',
    titleLead: 'Velocity',
    titleAccent: 'AI SaaS',
    image: '/assets/TotemAssets/totem-interactive.image.1Saas.Woblo.webp',
    imageAlt: 'Futuristic emerald Velocity AI productivity workstation',
    summary:
      'Help teams get stronger AI results every day—without switching platforms or learning prompt engineering.',
    highlights: ['~10,000 Users', '32+ Companies', '1,000s Hours Saved'],
    ctaLabel: 'Request Velocity Demo',
    actionType: 'velocity',
    funnelTopic: 'Team Rollout',
    hasVelocityToggle: true,
  },
  {
    id: 'heritage',
    number: '05',
    segmentBadge: 'ORIGIN · PRODUCT DISCIPLINE',
    titleLead: 'Product',
    titleAccent: 'Heritage',
    image: '/assets/TotemAssets/totem-interactive.image.game.Woblo.webp',
    imageAlt: 'Panoramic multi-display interactive studio overlooking city lights',
    summary:
      'Started shipping games to nearly 200,000 downloads with three top global publishers—now extracting real ROI for businesses.',
    highlights: ['~200,000 Downloads', 'Top 3 Global Publishers'],
    ctaLabel: 'See Who We Help',
    actionType: 'about',
  },
]

/* ─── Segment One: Services (5 Core Pillars) ──────────────────────── */

export interface TotemService {
  id: string
  number: string
  iconName: 'workflow' | 'layers' | 'compass' | 'cpu' | 'rocket'
  title: string
  hook: string
  leak: string
  fix: string
  outcome: string
  ctaLabel: string
}

export const totemServices: TotemService[] = [
  {
    id: 'business-automation',
    number: '01',
    iconName: 'workflow',
    title: 'Business Automation',
    hook: 'Eliminate manual bottlenecks',
    leak: 'Teams lose hours daily to repetitive tasks and disconnected internal workflows.',
    fix: 'We map operational bottlenecks and engineer reliable custom automation.',
    outcome: 'Faster execution and lower overhead without adding headcount.',
    ctaLabel: 'Automate Workflows',
  },
  {
    id: 'legacy-digitization',
    number: '02',
    iconName: 'layers',
    title: 'Legacy Digitization',
    hook: 'Modernize outdated systems',
    leak: 'Aging tools, spreadsheets, and outdated websites slow down established teams.',
    fix: 'We upgrade legacy systems into modern digital infrastructure without disruption.',
    outcome: 'Faster operations and a sharper experience for staff and buyers.',
    ctaLabel: 'Modernize Systems',
  },
  {
    id: 'high-converting-websites',
    number: '03',
    iconName: 'compass',
    title: 'High-Converting Websites',
    hook: 'Turn traffic into pipeline',
    leak: 'Weak positioning and dated UX fail to earn buyer trust or capture demand.',
    fix: 'We ship authoritative, conversion-focused digital experiences with clear journeys.',
    outcome: 'Stronger brand credibility and higher qualified lead conversion.',
    ctaLabel: 'Upgrade Website',
  },
  {
    id: 'custom-software',
    number: '04',
    iconName: 'cpu',
    title: 'Custom Software & Apps',
    hook: 'Built around your workflow',
    leak: 'Generic SaaS forces growing businesses into clunky, expensive workarounds.',
    fix: 'We engineer bespoke applications tailored directly around your business logic.',
    outcome: 'Software that fits your actual operations cleanly and scales.',
    ctaLabel: 'Scope Custom Build',
  },
  {
    id: 'product-partnerships',
    number: '05',
    iconName: 'rocket',
    title: 'Product Partnerships',
    hook: 'Idea-to-launch ownership',
    leak: 'Founders lack dependable technical leadership to move from concept to product.',
    fix: 'We partner end-to-end—making product decisions and shipping production builds.',
    outcome: 'Faster market launch with senior engineering ownership.',
    ctaLabel: 'Partner With Us',
  },
]

/* ─── Segment Two: Velocity (SaaS Product) ────────────────────────── */

export interface VelocityTractionItem {
  value: string
  countTarget?: number
  countPrefix?: string
  countSuffix?: string
  label: string
  context: string
}

export interface VelocityComparisonMode {
  key: 'friction' | 'velocity'
  label: string
  headline: string
  points: string[]
}

export const velocityData = {
  badge: 'SEGMENT 02 · SAAS PRODUCT',
  title: 'Velocity',
  subtitle: 'Better AI results across your team—no prompt engineering, no switching platforms.',
  problemsSolved: [
    'Zero prompt-engineering friction',
    'Works without switching platforms',
    'Faster daily AI adoption across teams',
  ],
  traction: [
    {
      value: '~10,000',
      countTarget: 10000,
      countPrefix: '~',
      label: 'Active Users',
      context: 'Everyday individuals and operators using Velocity',
    },
    {
      value: '32+',
      countTarget: 32,
      countSuffix: '+',
      label: 'Companies',
      context: 'Teams driving practical AI productivity',
    },
    {
      value: '1,000s',
      countTarget: 1000,
      countSuffix: 's',
      label: 'Hours Saved',
      context: 'Time recovered from prompt guesswork',
    },
  ] satisfies VelocityTractionItem[],
  comparisonModes: [
    {
      key: 'friction',
      label: 'Without Velocity',
      headline: 'Prompt guesswork stalls daily adoption',
      points: [
        'Staff struggle to write effective prompts',
        'Constant tab switching breaks focus',
        'Inconsistent team AI output',
      ],
    },
    {
      key: 'velocity',
      label: 'With Velocity',
      headline: 'Consistent AI leverage in flow',
      points: [
        'Better outputs without learning prompt engineering',
        'Zero platform switching required',
        'Immediate productivity across teams',
      ],
    },
  ] satisfies VelocityComparisonMode[],
  ctaLabel: 'Request Velocity Demo',
  ctaTopic: 'Team Rollout',
  note: 'Standalone SaaS product—distinct from Totem Services.',
}

/* ─── About Section: Story, ICPs, Verified Track Record ──────────── */

export const companyStory = {
  heading: 'Gaming Roots. Enterprise Product Discipline.',
  summary:
    'Totem started building games and interactive products—reaching nearly 200,000 downloads with three top global publishers. Today as Totem Tech, we apply that user-first product mindset across custom B2B Services and Velocity SaaS.',
  meta: [
    { label: 'Evolution', value: 'Totem Interactive → Totem Tech' },
    { label: 'Studio HQ', value: 'Andheri West, Mumbai' },
    { label: 'Model', value: 'Services Lab + Velocity SaaS' },
  ],
}

export interface ICPProfile {
  id: string
  badge: string
  title: string
  bottleneck: string
  goal: string
  solution: string
  funnelTrack: FunnelTrack
  funnelTopic: string
  ctaLabel: string
}

export const totemICPs: ICPProfile[] = [
  {
    id: 'ceo-founders',
    badge: 'LEADERSHIP · SERVICES',
    title: 'CEOs & Business Owners',
    bottleneck: 'Manual operational leaks and disconnected systems inflating costs.',
    goal: 'Measurable efficiency and dependable software execution.',
    solution: 'Custom automation, applications, and high-converting websites.',
    funnelTrack: 'services',
    funnelTopic: 'Business Automation',
    ctaLabel: 'Book Discovery',
  },
  {
    id: 'legacy-businesses',
    badge: 'ENTERPRISE · SERVICES',
    title: 'Legacy Businesses',
    bottleneck: 'Outdated websites, aging tools, and manual day-to-day workflows.',
    goal: 'Modern digital infrastructure without operational disruption.',
    solution: 'Pragmatic legacy digitization and workflow automation.',
    funnelTrack: 'services',
    funnelTopic: 'Legacy Digitization',
    ctaLabel: 'Discuss Modernization',
  },
  {
    id: 'startup-founders',
    badge: 'STARTUPS · SERVICES',
    title: 'Startup Founders',
    bottleneck: 'Urgent product roadmap limited by engineering bandwidth.',
    goal: 'Fast execution and independent technical ownership.',
    solution: 'End-to-end product partnerships from concept to launch.',
    funnelTrack: 'services',
    funnelTopic: 'Product Partnerships',
    ctaLabel: 'Discuss Product',
  },
  {
    id: 'enterprise-ai',
    badge: 'AI TEAMS · VELOCITY',
    title: 'Enterprise AI Teams',
    bottleneck: 'Low team AI adoption caused by prompt-engineering friction.',
    goal: 'Simple, measurable AI productivity across everyday staff.',
    solution: 'Velocity—better AI outcomes without switching platforms.',
    funnelTrack: 'velocity',
    funnelTopic: 'Enterprise Demo',
    ctaLabel: 'Explore Velocity',
  },
]

export interface VerifiedMetric {
  id: string
  figure: string
  countTarget?: number
  countPrefix?: string
  countSuffix?: string
  category: string
  title: string
  detail: string
}

export const verifiedMetrics: VerifiedMetric[] = [
  {
    id: 'downloads',
    figure: '~200,000',
    countTarget: 200000,
    countPrefix: '~',
    category: 'PRODUCT HERITAGE',
    title: 'Gaming Downloads',
    detail: 'Interactive products shipped directly to real users.',
  },
  {
    id: 'publishers',
    figure: 'Top 3',
    category: 'GLOBAL PUBLISHERS',
    title: 'Leading Publisher Standards',
    detail: 'Collaborated with three top global publishers.',
  },
  {
    id: 'velocity-users',
    figure: '~10,000',
    countTarget: 10000,
    countPrefix: '~',
    category: 'VELOCITY SAAS',
    title: 'Active Users',
    detail: 'Getting stronger AI outputs without prompt complexity.',
  },
  {
    id: 'velocity-companies',
    figure: '32+',
    countTarget: 32,
    countSuffix: '+',
    category: 'TEAM ADOPTION',
    title: 'Companies on Velocity',
    detail: 'Deploying practical AI across daily workflows.',
  },
  {
    id: 'hours-saved',
    figure: '1,000s',
    countTarget: 1000,
    countSuffix: 's',
    category: 'MEASURED ROI',
    title: 'Hours Saved',
    detail: 'Cumulative time saved by Velocity users.',
  },
]

/* ─── Operating Philosophy (Anti-Agency Manifesto) ────────────────── */

export interface OperatingPillar {
  number: string
  title: string
  detail: string
}

export const totemPhilosophy = {
  motto: 'Ruthless speed to results. Sustained value beyond initial impact.',
  quote:
    'We partner directly with decision-makers to solve expensive problems—no bloated sprints, no handoffs, no theatre.',
  attributionTitle: 'Totem Tech',
  attributionSubtitle: 'Product-minded software lab · Mumbai',
  operatingPillars: [
    {
      number: '01',
      title: 'Direct Principal Access',
      detail: 'Founders and leaders work straight with senior builders—zero account layers.',
    },
    {
      number: '02',
      title: 'Problem-First Scoping',
      detail: 'We diagnose expensive operational leaks before writing a single line of code.',
    },
    {
      number: '03',
      title: 'Product-Minded Craft',
      detail: 'Built for real user adoption, forged across ~200K gaming downloads.',
    },
    {
      number: '04',
      title: 'Sustained ROI',
      detail: 'Systems engineered to compound efficiency well beyond initial launch.',
    },
  ] satisfies OperatingPillar[],
}

/* ─── Contact & Transparency Data ─────────────────────────────────── */

export const totemContact = {
  heading: 'Turn Friction Into Outcomes.',
  subheading: 'Select Custom Services or Velocity AI to route your enquiry.',
  servicesTopics: [
    'Business Automation',
    'Legacy Digitization',
    'High-Converting Websites',
    'Custom Software & Apps',
    'Product Partnerships',
  ],
  velocityTopics: ['Team Rollout', 'Enterprise Demo', 'Product Access'],
  address: '1005, Shri Krishna Complex, Veera Desai Ind. Estate, Andheri West, Mumbai 400053',
  publicChannels: [
    { label: 'Website', value: 'toteminteractive.in', href: 'https://toteminteractive.in/' },
    {
      label: 'Studio Email',
      value: 'info@toteminteractive.in',
      href: 'mailto:info@toteminteractive.in',
    },
  ],
  leadershipDesk: {
    label: 'LEADERSHIP & CAREERS',
    note: 'Aakash Puri — Founder & Engineering Talent Desk.',
    emails: ['aakashpuri@toteminteractive.in', 'careers@toteminteractive.in'],
  },
}

/* ─── Strategy & Validation Drawer (For Loom & Review) ────────────── */

export const assignmentStrategy = {
  positioning:
    'Totem is a product-minded software lab turning expensive business problems into high-impact digital solutions.',
  funnelSummary: [
    {
      name: 'Funnel A — Services (B2B)',
      flow: 'Hero / Services / ICPs 1–3 → Problem Form → Discovery Call',
      metrics: ['Services CTA clicks', 'Pillar & ICP selection', 'Qualified enquiries'],
    },
    {
      name: 'Funnel B — Velocity (SaaS)',
      flow: 'Hero / Velocity / ICP 4 → Workflow Proof → Demo Request',
      metrics: ['Velocity CTA clicks', 'Comparison toggle', 'Demo conversions'],
    },
  ],
  itemsToValidate: [
    'Highest-margin service & top-priority ICP',
    'Cleared client case studies, logos & publisher names',
    'Exact Velocity features, pricing & live signup URL',
    'Official public sales inbox & booking flow',
  ],
}
