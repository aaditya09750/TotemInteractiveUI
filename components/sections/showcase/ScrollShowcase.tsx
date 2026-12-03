'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { showcaseChapters, velocityData, type ShowcaseChapter } from '@/data/constants'
import { navigateToFunnel, subscribeToChapterJump } from '@/lib/funnel-bus'
import { trackConversionEvent, trackFunnelCTA } from '@/lib/analytics'

function VelocityMiniToggle() {
  const [mode, setMode] = useState<'friction' | 'velocity'>('velocity')
  const active =
    velocityData.comparisonModes.find((m) => m.key === mode) ?? velocityData.comparisonModes[1]

  return (
    <div className="showcase-velocity-box">
      <div
        className="showcase-velocity-tabs"
        role="tablist"
        aria-label="Velocity workflow contrast"
      >
        {velocityData.comparisonModes.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={item.key === mode}
            onClick={() => {
              setMode(item.key)
              trackConversionEvent('velocity_comparison_toggled', { mode: item.key })
            }}
            className={`showcase-velocity-tab${item.key === mode ? ' active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ul className="showcase-velocity-points">
        {active.points.map((point) => (
          <li key={point}>
            {mode === 'velocity' ? (
              <CheckCircle2 size={15} className="icon-emerald" aria-hidden="true" />
            ) : (
              <AlertCircle size={15} className="icon-muted" aria-hidden="true" />
            )}
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ScrollShowcase() {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<ScrollTrigger | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const total = showcaseChapters.length
  const activeChapter = showcaseChapters[activeIndex] ?? showcaseChapters[0]
  const prevChapter = showcaseChapters[(activeIndex - 1 + total) % total]
  const nextChapter = showcaseChapters[(activeIndex + 1) % total]

  const jumpToChapter = useCallback(
    (index: number) => {
      const safeIndex = Math.max(0, Math.min(total - 1, index))
      const st = triggerRef.current

      if (st && window.innerWidth >= 992) {
        const targetProgress = (safeIndex + 0.18) / total
        const scrollTarget = st.start + targetProgress * (st.end - st.start)
        window.scrollTo({ top: scrollTarget, behavior: 'smooth' })
        return
      }

      const chapterId = showcaseChapters[safeIndex]?.id
      const mobileEl = chapterId ? document.getElementById(`showcase-card-${chapterId}`) : null
      if (mobileEl) {
        mobileEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [total],
  )

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    mm.add('(min-width: 992px) and (prefers-reduced-motion: no-preference)', () => {
      const el = wrapperRef.current
      if (!el) return

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3.1}`,
        pin: true,
        anticipatePin: 1,
        scrub: 0.35,
        onUpdate: (self) => {
          const nextIdx = Math.min(total - 1, Math.floor(self.progress * total * 0.999))
          setActiveIndex((prev) => {
            if (prev !== nextIdx) {
              trackConversionEvent('showcase_chapter_viewed', {
                chapterId: showcaseChapters[nextIdx]?.id ?? '',
              })
            }
            return nextIdx
          })
        },
      })

      triggerRef.current = st

      return () => {
        triggerRef.current = null
        st.kill()
      }
    })

    const unsubJump = subscribeToChapterJump((chapterId) => {
      const idx = showcaseChapters.findIndex((c) => c.id === chapterId)
      if (idx >= 0) {
        jumpToChapter(idx)
      }
    })

    const handleHashCheck = () => {
      if (window.location.hash === '#velocity') {
        const idx = showcaseChapters.findIndex((c) => c.id === 'velocity')
        if (idx >= 0) {
          setTimeout(() => jumpToChapter(idx), 120)
        }
      }
    }

    handleHashCheck()
    window.addEventListener('hashchange', handleHashCheck)

    return () => {
      unsubJump()
      window.removeEventListener('hashchange', handleHashCheck)
      mm.revert()
    }
  }, [jumpToChapter, total])

  const handleChapterAction = (chapter: ShowcaseChapter) => {
    if (chapter.actionType === 'about') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const track = chapter.actionType
    trackFunnelCTA(track, `showcase_${chapter.id}`, chapter.funnelTopic)
    navigateToFunnel({ track, topic: chapter.funnelTopic })
  }

  return (
    <div ref={wrapperRef} className="showcase-root">
      {/* Desktop (>= 992px): Scroll-Pinned Diamond Rotator Stage */}
      <div className="showcase-desktop-stage">
        <div className="container showcase-desktop-grid">
          {/* Left Side: Diamond Previews + Active Framed Artwork */}
          <div className="showcase-visual-col">
            <button
              type="button"
              onClick={() => jumpToChapter((activeIndex - 1 + total) % total)}
              className="showcase-diamond showcase-diamond--top"
              aria-label={`Previous chapter: ${prevChapter.titleLead} ${prevChapter.titleAccent}`}
            >
              <div className="showcase-diamond-inner">
                <Image
                  src={prevChapter.image}
                  width={360}
                  height={220}
                  alt=""
                  className="showcase-diamond-img"
                />
              </div>
            </button>

            <div className="showcase-main-frame">
              <div className="showcase-frame-glow" aria-hidden="true" />
              <Image
                key={activeChapter.id}
                src={activeChapter.image}
                width={960}
                height={540}
                alt={activeChapter.imageAlt}
                className="showcase-main-img"
                priority
              />
              <span className="showcase-frame-index">
                {activeChapter.number} / 0{total}
              </span>
            </div>

            <button
              type="button"
              onClick={() => jumpToChapter((activeIndex + 1) % total)}
              className="showcase-diamond showcase-diamond--bottom"
              aria-label={`Next chapter: ${nextChapter.titleLead} ${nextChapter.titleAccent}`}
            >
              <div className="showcase-diamond-inner">
                <Image
                  src={nextChapter.image}
                  width={360}
                  height={220}
                  alt=""
                  className="showcase-diamond-img"
                />
              </div>
            </button>
          </div>

          {/* Right Side: Concise Executive Narrative + Action */}
          <div className="showcase-copy-col" key={`copy-${activeChapter.id}`}>
            <span
              className={`segment-kicker${
                activeChapter.actionType === 'velocity' ? ' segment-kicker--emerald' : ''
              }`}
            >
              {activeChapter.segmentBadge}
            </span>

            <h2 className="title showcase-title">
              <span>{activeChapter.titleLead} </span>
              <span className="showcase-title-accent">{activeChapter.titleAccent}</span>
            </h2>

            <p className="showcase-summary">{activeChapter.summary}</p>

            <ul className="showcase-highlights">
              {activeChapter.highlights.map((item) => (
                <li key={item} className="showcase-highlight-pill">
                  {item}
                </li>
              ))}
            </ul>

            {activeChapter.hasVelocityToggle && <VelocityMiniToggle />}

            <div className="showcase-cta-row">
              <button
                type="button"
                onClick={() => handleChapterAction(activeChapter)}
                className="showcase-cta-btn"
              >
                <span>{activeChapter.ctaLabel}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>

              <span className="showcase-scroll-hint">Scroll to explore all 5 chapters</span>
            </div>
          </div>

          {/* Right Vertical Chapter Progress Rail */}
          <div className="showcase-rail" role="tablist" aria-label="Showcase chapters">
            {showcaseChapters.map((chapter, idx) => (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`${chapter.number} ${chapter.titleLead} ${chapter.titleAccent}`}
                onClick={() => jumpToChapter(idx)}
                className={`showcase-rail-dot${idx === activeIndex ? ' active' : ''}`}
              >
                <span className="showcase-rail-tooltip">{chapter.titleAccent}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< 992px): Responsive Story Card Stack */}
      <div className="showcase-mobile-stack container">
        <div className="showcase-mobile-intro" data-reveal>
          <span className="segment-kicker segment-kicker--emerald">CAPABILITIES &amp; PRODUCT</span>
          <h2 className="h3 title">What Totem Tech Ships.</h2>
        </div>

        <div className="showcase-mobile-list">
          {showcaseChapters.map((chapter) => (
            <article
              key={chapter.id}
              id={chapter.id === 'velocity' ? 'velocity' : `showcase-card-${chapter.id}`}
              className="showcase-mobile-card"
              data-reveal
            >
              <div className="showcase-mobile-media">
                <Image
                  src={chapter.image}
                  width={800}
                  height={450}
                  alt={chapter.imageAlt}
                  className="showcase-main-img"
                />
                <span className="showcase-frame-index">{chapter.number}</span>
              </div>

              <div className="showcase-mobile-body">
                <span
                  className={`segment-kicker${
                    chapter.actionType === 'velocity' ? ' segment-kicker--emerald' : ''
                  }`}
                >
                  {chapter.segmentBadge}
                </span>
                <h3 className="title showcase-mobile-title">
                  {chapter.titleLead}{' '}
                  <span className="showcase-title-accent">{chapter.titleAccent}</span>
                </h3>
                <p className="showcase-summary">{chapter.summary}</p>

                <ul className="showcase-highlights">
                  {chapter.highlights.map((item) => (
                    <li key={item} className="showcase-highlight-pill">
                      {item}
                    </li>
                  ))}
                </ul>

                {chapter.hasVelocityToggle && <VelocityMiniToggle />}

                <button
                  type="button"
                  onClick={() => handleChapterAction(chapter)}
                  className="showcase-cta-btn"
                >
                  <span>{chapter.ctaLabel}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
