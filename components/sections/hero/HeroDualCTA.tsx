'use client'

import { ArrowRight, Sparkles } from 'lucide-react'
import { navigateToFunnel, navigateToShowcaseChapter } from '@/lib/funnel-bus'
import { trackFunnelCTA } from '@/lib/analytics'
import { heroData } from '@/data/constants'

export default function HeroDualCTA() {
  const handleServicesClick = () => {
    trackFunnelCTA('services', 'hero', heroData.primaryCta.topic)
    navigateToFunnel({ track: 'services', topic: heroData.primaryCta.topic })
  }

  const handleVelocityClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    trackFunnelCTA('velocity', 'hero')
    navigateToShowcaseChapter('velocity')
  }

  return (
    <div className="hero-cta-row">
      <button type="button" onClick={handleServicesClick} className="btn btn:hover">
        <span className="span">{heroData.primaryCta.label}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>

      <a
        href={heroData.secondaryCta.href}
        onClick={handleVelocityClick}
        className="btn-ghost-emerald"
      >
        <Sparkles size={16} aria-hidden="true" />
        <span>{heroData.secondaryCta.label}</span>
      </a>
    </div>
  )
}
