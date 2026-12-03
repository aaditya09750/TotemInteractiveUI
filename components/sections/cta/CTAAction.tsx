'use client'

import { ArrowRight } from 'lucide-react'
import { navigateToFunnel } from '@/lib/funnel-bus'
import { trackFunnelCTA } from '@/lib/analytics'

export default function CTAAction() {
  return (
    <button
      type="button"
      onClick={() => {
        trackFunnelCTA('services', 'cta_banner', 'Business Automation')
        navigateToFunnel({ track: 'services', topic: 'Business Automation' })
      }}
      className="btn btn:hover"
    >
      <span className="span">Start a Conversation</span>
      <ArrowRight size={17} aria-hidden="true" />
    </button>
  )
}
