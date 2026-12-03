import './globals.css'
import 'lenis/dist/lenis.css'
import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { SmoothScroll, Cursor } from '@/components/layout'
import { StructuredData } from '@/components/shared'
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateBreadcrumbSchema,
  generateVelocitySchema,
  generateServiceSchemas,
} from '@/lib/schema'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-poppins',
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://totem-tech-concept.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Totem Tech',
    default: 'Totem Tech (Totem Interactive) — Mumbai Software Lab & Velocity AI',
  },
  description:
    'Totem Tech turns expensive business problems into high-impact digital solutions through custom automation, legacy digitization, product engineering, and Velocity AI SaaS.',
  keywords: [
    'Totem Tech',
    'Totem Interactive',
    'Velocity AI',
    'Business Automation Mumbai',
    'Legacy Digitization',
    'Custom Software Development',
    'Product Engineering Partner',
    'High-Converting Websites',
    'Software Lab India',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      {
        url: '/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png',
        type: 'image/png',
      },
      { url: '/assets/images/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png',
    apple: '/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png',
  },
  openGraph: {
    title: 'Totem Tech — Software That Solves Expensive Business Problems',
    description:
      'Mumbai-based product-minded software lab behind bespoke business transformation services and Velocity AI (~10,000 users across 32+ companies).',
    url: SITE_URL,
    siteName: 'Totem Tech',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png',
        width: 512,
        height: 600,
        alt: 'Totem Tech Emblem',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Totem Tech — Mumbai Software Lab & Velocity AI',
    description:
      'Ruthless speed to results. Sustained value beyond initial impact. Services Lab & Velocity SaaS.',
    images: ['/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.className} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        {/* JSON-LD Structured Data */}
        <StructuredData data={generateOrganizationSchema()} />
        <StructuredData data={generateWebSiteSchema()} />
        <StructuredData data={generateVelocitySchema()} />
        <StructuredData data={generateBreadcrumbSchema([{ name: 'Home', url: SITE_URL }])} />
        {generateServiceSchemas().map((schema, i) => (
          <StructuredData key={`service-${i}`} data={schema} />
        ))}

        {/* Favicon links */}
        <link
          rel="icon"
          type="image/png"
          href="/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png"
        />
        <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg" />

        {/* Preload brand emblem and global atmospheric backdrops */}
        <link
          rel="preload"
          as="image"
          href="/assets/TotemAssets/totem-interactive.image.footerlogo.Woblo.png"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/TotemAssets/totem-interactive.image.homebg-HLFFuK5Z.Woblo.png"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/TotemAssets/totem-interactive.image.Isolation_Mode-ByFS4f0P.Woblo.png"
        />
      </head>
      <body id="top" suppressHydrationWarning>
        <Cursor />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
