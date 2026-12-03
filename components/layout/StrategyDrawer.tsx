'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { FileText, X } from 'lucide-react'
import { assignmentStrategy } from '@/data/constants'

/**
 * StrategyDrawer — unobtrusive footer trigger opening an editorial overlay
 * explaining the dual-funnel strategy and open items to validate with Aakash.
 */
export default function StrategyDrawer() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="strategy-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <FileText size={14} aria-hidden="true" />
        <span>Strategy &amp; Validation Brief</span>
      </button>

      {open && (
        <div
          className="strategy-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Assignment Strategy & Validation Notes"
          onClick={() => setOpen(false)}
        >
          <div className="strategy-modal" onClick={(e) => e.stopPropagation()}>
            <div className="strategy-modal-header">
              <div>
                <p className="strategy-kicker">DESIGN ENGINEER ASSIGNMENT NOTES</p>
                <h2 className="h4 title">Positioning &amp; Dual-Funnel Architecture</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="strategy-close-btn"
                aria-label="Close strategy brief"
              >
                <X size={18} />
              </button>
            </div>

            <div className="strategy-modal-body">
              <div className="strategy-block strategy-artifact-row">
                <div className="strategy-artifact-badge" aria-hidden="true">
                  <Image
                    src="/assets/TotemAssets/totem-interactive.image.0010000_00325.Woblo.png"
                    width={64}
                    height={36}
                    alt="Totem Interactive 3D Origin Crest"
                    className="strategy-artifact-img"
                  />
                </div>
                <div>
                  <p className="strategy-block-title">Core Positioning &amp; Brand Transition</p>
                  <p className="strategy-copy">{assignmentStrategy.positioning}</p>
                </div>
              </div>

              <div className="strategy-funnels">
                {assignmentStrategy.funnelSummary.map((funnel) => (
                  <div key={funnel.name} className="strategy-funnel-card">
                    <h3 className="title h6">{funnel.name}</h3>
                    <p className="strategy-flow">{funnel.flow}</p>
                    <p className="strategy-metrics-label">Tracked Business Metrics:</p>
                    <ul className="strategy-list">
                      {funnel.metrics.map((metric) => (
                        <li key={metric}>{metric}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="strategy-block">
                <p className="strategy-block-title">Proposed Assumptions to Validate with Aakash</p>
                <ul className="strategy-list">
                  {assignmentStrategy.itemsToValidate.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
