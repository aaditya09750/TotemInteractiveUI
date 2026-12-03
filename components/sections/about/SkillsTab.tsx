'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Building2, Cpu, Landmark, Rocket } from 'lucide-react'
import { totemICPs, type ICPProfile } from '@/data/constants'
import { navigateToFunnel } from '@/lib/funnel-bus'
import { trackConversionEvent, trackFunnelCTA } from '@/lib/analytics'

const icpIcons: Record<string, typeof Building2> = {
  'ceo-founders': Building2,
  'legacy-businesses': Landmark,
  'startup-founders': Rocket,
  'enterprise-ai': Cpu,
}

export default function SkillsTab() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [selectedId, setSelectedId] = useState<string>(totemICPs[0].id)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const activeICP = totemICPs.find((icp) => icp.id === selectedId) ?? totemICPs[0]

  const handleSelectICP = (icp: ICPProfile) => {
    setSelectedId(icp.id)
    trackConversionEvent('segment_profile_selected', { segmentId: icp.id })
  }

  const handleICPAction = (icp: ICPProfile) => {
    trackFunnelCTA(icp.funnelTrack, 'audience_selector', icp.funnelTopic)
    navigateToFunnel({ track: icp.funnelTrack, topic: icp.funnelTopic })
  }

  return (
    <div className="sk icp-panel" ref={ref}>
      <div className="icp-header-row">
        <div>
          <span className="segment-kicker">TEAMS &amp; LEADERS WE PARTNER WITH</span>
          <h3 className="h4 title section-title">Built For Decision-Makers.</h3>
        </div>
      </div>

      <div className="icp-card-grid" role="tablist" aria-label="Partner organizations and teams">
        {totemICPs.map((icp, idx) => {
          const Icon = icpIcons[icp.id] ?? Building2
          const isActive = icp.id === activeICP.id
          return (
            <button
              key={icp.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectICP(icp)}
              className={`sk-tile icp-tile${visible ? ' sk-tile--in' : ''}${
                isActive ? ' icp-tile--active' : ''
              }`}
              style={{ transitionDelay: `${idx * 65}ms` }}
            >
              <div className="sk-tile-ring" aria-hidden="true">
                <Icon size={22} />
              </div>
              <span className="icp-tile-badge">{icp.badge}</span>
              <span className="sk-tile-name icp-tile-title">{icp.title}</span>
            </button>
          )
        })}
      </div>

      <div className="icp-detail-box" role="tabpanel" aria-label={activeICP.title}>
        <div className="icp-slim-grid">
          <div>
            <p className="service-inspector-block-label">Core Bottleneck</p>
            <p className="service-inspector-copy">{activeICP.bottleneck}</p>
          </div>

          <div>
            <p className="service-inspector-block-label">Outcome Wanted</p>
            <p className="service-inspector-copy">{activeICP.goal}</p>
          </div>

          <div>
            <p className="service-inspector-block-label">How Totem Helps</p>
            <p className="service-inspector-copy">{activeICP.solution}</p>
          </div>
        </div>

        <div className="icp-action-row">
          <button
            type="button"
            onClick={() => handleICPAction(activeICP)}
            className="btn btn:hover"
          >
            <span className="span">{activeICP.ctaLabel}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
