'use client'

import { useState } from 'react'
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react'
import { velocityData } from '@/data/constants'
import { navigateToFunnel } from '@/lib/funnel-bus'
import { trackConversionEvent, trackFunnelCTA } from '@/lib/analytics'

export default function VelocitySpotlight() {
  const [modeKey, setModeKey] = useState<'friction' | 'velocity'>('velocity')
  const activeMode =
    velocityData.comparisonModes.find((m) => m.key === modeKey) ?? velocityData.comparisonModes[1]

  const handleModeChange = (nextMode: 'friction' | 'velocity') => {
    setModeKey(nextMode)
    trackConversionEvent('velocity_comparison_toggled', { mode: nextMode })
  }

  const handleDemoClick = () => {
    trackFunnelCTA('velocity', 'velocity_spotlight', velocityData.ctaTopic)
    navigateToFunnel({ track: 'velocity', topic: velocityData.ctaTopic })
  }

  return (
    <div className="container">
      <div className="velocity-grid">
        {/* Left Column: Slimmed Pitch & Funnel B CTA */}
        <div className="velocity-copy-col" data-reveal>
          <span className="segment-kicker segment-kicker--emerald">{velocityData.badge}</span>
          <h2 className="h2 title velocity-title">
            {velocityData.title} <span className="velocity-title-accent">— AI That Works.</span>
          </h2>
          <p className="velocity-subtitle">{velocityData.subtitle}</p>

          <ul className="velocity-benefits" aria-label="Velocity value points">
            {velocityData.problemsSolved.map((point) => (
              <li key={point} className="velocity-benefit-item">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="velocity-cta-wrap">
            <button type="button" onClick={handleDemoClick} className="btn btn:hover">
              <span className="span">{velocityData.ctaLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <p className="velocity-distinction-note">{velocityData.note}</p>
          </div>
        </div>

        {/* Right Column: Elevated Comparison Product Window */}
        <div className="velocity-interactive-col" data-reveal>
          <div className="velocity-compare-card">
            <div className="velocity-window-bar">
              <div className="velocity-window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="velocity-window-label">WORKFLOW COMPARISON</span>
            </div>

            <div
              className="velocity-compare-tabs"
              role="tablist"
              aria-label="Velocity workflow comparison"
            >
              {velocityData.comparisonModes.map((mode) => {
                const isActive = mode.key === modeKey
                return (
                  <button
                    key={mode.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleModeChange(mode.key)}
                    className={`velocity-compare-tab${isActive ? ' active' : ''}`}
                  >
                    {mode.label}
                  </button>
                )
              })}
            </div>

            <div className="velocity-compare-body">
              <p className="velocity-compare-headline">{activeMode.headline}</p>
              <ul className="velocity-compare-list">
                {activeMode.points.map((point) => (
                  <li key={point} className="velocity-compare-item">
                    {modeKey === 'velocity' ? (
                      <CheckCircle2 size={17} className="icon-emerald" aria-hidden="true" />
                    ) : (
                      <AlertCircle size={17} className="icon-muted" aria-hidden="true" />
                    )}
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Verified Traction Bar with Animated Counters */}
      <div
        className="velocity-traction-grid"
        aria-label="Velocity adoption metrics"
        data-stagger-group
      >
        {velocityData.traction.map((item) => (
          <div key={item.label} className="velocity-stat-card" data-tilt data-stagger-item>
            <span
              className="velocity-stat-value title"
              data-count={item.countTarget}
              data-prefix={item.countPrefix}
              data-suffix={item.countSuffix}
            >
              {item.value}
            </span>
            <span className="velocity-stat-label">{item.label}</span>
            <span className="velocity-stat-context">{item.context}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
