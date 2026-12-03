const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://totem-tech-concept.vercel.app'

/**
 * Generates a JSON-LD Organization schema for Totem Tech (Totem Interactive).
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Totem Tech',
    alternateName: 'Totem Interactive',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png`,
    description:
      'Product-minded Mumbai software lab building custom business automation, legacy digitization, high-converting websites, custom apps, and Velocity AI SaaS.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1005, Shri Krishna Complex, Veera Desai Industrial Estate, Andheri West',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400053',
      addressCountry: 'IN',
    },
    email: 'info@toteminteractive.in',
  }
}

/**
 * Generates a JSON-LD WebSite schema for Totem Tech.
 */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Totem Tech — Software Lab & Velocity AI',
    url: SITE_URL,
    description:
      'We build software that solves expensive business problems — Services Lab and Velocity AI SaaS.',
    publisher: {
      '@type': 'Organization',
      name: 'Totem Tech',
    },
  }
}

/**
 * Generates a JSON-LD BreadcrumbList schema.
 */
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/**
 * Generates JSON-LD SoftwareApplication schema for Velocity (SaaS).
 */
export function generateVelocitySchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Velocity',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'AI productivity software helping nearly 10,000 users across 32+ companies get better AI results without switching platforms or learning prompt engineering.',
    creator: {
      '@type': 'Organization',
      name: 'Totem Tech',
      url: SITE_URL,
    },
    url: `${SITE_URL}/#velocity`,
  }
}

/**
 * Generates JSON-LD Service schemas for Totem Tech's 5 core B2B services.
 */
export function generateServiceSchemas() {
  const serviceNames = [
    'Business Automation',
    'Legacy Digitization',
    'High-Converting Websites',
    'Custom Software & Applications',
    'Product Development Partnerships',
  ]

  return serviceNames.map((name) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    provider: {
      '@type': 'Organization',
      name: 'Totem Tech',
      url: SITE_URL,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    url: `${SITE_URL}/#service`,
  }))
}
