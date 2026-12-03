'use client'

import { useState } from 'react'
import { ArrowRight, ChevronRight, Compass, Cpu, Layers, Rocket, Workflow } from 'lucide-react'
import { totemServices, type TotemService } from '@/data/constants'
import { navigateToFunnel } from '@/lib/funnel-bus'
import { trackConversionEvent, trackFunnelCTA } from '@/lib/analytics'

const serviceIcons: Record<TotemService['iconName'], typeof Workflow> = {
  workflow: Workflow,
  layers: Layers,
  compass: Compass,
  cpu: Cpu,
  rocket: Rocket,
}

function ServiceOutcomeBrief({
  service,
  onEnquire,
}: {
  service: TotemService
  onEnquire: (_service: TotemService) => void
}) {
  return (
    <div className="service-brief-inner">
      <div className="service-brief-head">
        <span className="service-inspector-kicker">
          {service.number} · {service.title}
        </span>
        <h3 className="h4 title service-brief-title">{service.hook}</h3>
      </div>

      <div className="service-inspector-grid service-inspector-grid--slim">
        <div className="service-inspector-block">
          <p className="service-inspector-block-label">The Leak</p>
          <p className="service-inspector-copy">{service.leak}</p>
        </div>

        <div className="service-inspector-block">
          <p className="service-inspector-block-label">Our Fix</p>
          <p className="service-inspector-copy">{service.fix}</p>
        </div>

        <div className="service-inspector-block service-inspector-block--wide">
          <p className="service-inspector-block-label">Business Outcome</p>
          <p className="service-inspector-copy service-inspector-copy--highlight">
            {service.outcome}
          </p>
        </div>
      </div>

      <div className="service-inspector-actions">
        <button type="button" onClick={() => onEnquire(service)} className="btn btn:hover">
          <span className="span">{service.ctaLabel}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default function ServiceExplorer() {
  const [activeId, setActiveId] = useState<string>(totemServices[0].id)
  const activeService = totemServices.find((service) => service.id === activeId) ?? totemServices[0]

  const handleSelect = (service: TotemService) => {
    setActiveId(service.id)
    trackConversionEvent('service_pillar_selected', { serviceId: service.id })
    window.dispatchEvent(new Event('totem:layout-change'))
  }

  const handleEnquire = (service: TotemService) => {
    trackFunnelCTA('services', 'service_explorer', service.title)
    navigateToFunnel({ track: 'services', topic: service.title })
  }

  return (
    <div className="container">
      <div className="section-line-draw" data-line-draw aria-hidden="true" />

      <div className="service-section-intro" data-reveal>
        <div>
          <span className="segment-kicker">SEGMENT 01 · CUSTOM SERVICES</span>
          <h2 className="h3 title service-section-heading">Solve Expensive Bottlenecks.</h2>
        </div>
      </div>

      <div className="service-workbench" data-reveal>
        {/* Left Rail (Desktop) / Expandable Accordion (Mobile & Tablet) */}
        <ul className="service-rail" role="tablist" aria-label="Totem Services" data-stagger-group>
          {totemServices.map((service) => {
            const Icon = serviceIcons[service.iconName]
            const isActive = service.id === activeService.id

            return (
              <li
                className="service-rail-item"
                key={service.id}
                role="presentation"
                data-stagger-item
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-stage-panel"
                  id={`service-tab-${service.id}`}
                  onClick={() => handleSelect(service)}
                  className={`service-card${isActive ? ' service-card--active' : ''}`}
                >
                  <div className="service-card-left">
                    <span className="card-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div className="service-card-text">
                      <span className="service-card-num">{service.number}</span>
                      <span className="card-title">{service.title}</span>
                      <span className="service-card-hook">{service.hook}</span>
                    </div>
                  </div>

                  <ChevronRight
                    size={18}
                    className={`service-card-chevron${isActive ? ' active' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {/* Inline Accordion Panel for Mobile & Tablet (< 992px) */}
                {isActive && (
                  <div className="service-inline-drawer" aria-label={`${service.title} details`}>
                    <ServiceOutcomeBrief service={service} onEnquire={handleEnquire} />
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        {/* Right Stage (Desktop >= 992px) */}
        <div
          className="service-stage"
          role="tabpanel"
          id="service-stage-panel"
          aria-labelledby={`service-tab-${activeService.id}`}
        >
          <ServiceOutcomeBrief service={activeService} onEnquire={handleEnquire} />
        </div>
      </div>
    </div>
  )
}
