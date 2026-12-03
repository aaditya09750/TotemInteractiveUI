'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function animateCounter(el: HTMLElement) {
  if (el.dataset.counted === 'true') return
  const target = Number(el.dataset.count ?? '0')
  if (!Number.isFinite(target) || target <= 0) return

  el.dataset.counted = 'true'
  const prefix = el.dataset.prefix ?? ''
  const suffix = el.dataset.suffix ?? ''
  const proxy = { val: 0 }

  gsap.to(proxy, {
    val: target,
    duration: 1.15,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = `${prefix}${Math.round(proxy.val).toLocaleString('en-US')}${suffix}`
    },
  })
}

/**
 * Attaches GSAP + ScrollTrigger scroll choreography across Server-rendered
 * sections using semantic `data-*` attributes. Renders nothing.
 */
export default function ScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    let refreshRaf = 0
    let progressRaf = 0
    let active = true

    // 1. Top reading progress hairline synced to full document height (including GSAP pin spacers)
    const progressEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-progress]'))

    const updateScrollProgress = () => {
      if (!active || progressEls.length === 0) return
      const doc = document.documentElement
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight)
      const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0
      const clamped = Math.min(1, Math.max(0, ratio))
      const transformValue = `scaleX(${clamped.toFixed(4)})`
      for (const el of progressEls) {
        el.style.transform = transformValue
      }
    }

    const scheduleProgressUpdate = () => {
      cancelAnimationFrame(progressRaf)
      progressRaf = requestAnimationFrame(updateScrollProgress)
    }

    updateScrollProgress()
    window.addEventListener('scroll', scheduleProgressUpdate, { passive: true })
    window.addEventListener('resize', scheduleProgressUpdate, { passive: true })
    window.addEventListener('totem:layout-change', scheduleProgressUpdate)

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleProgressUpdate)
      resizeObserver.observe(document.body)
    }

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 2. Hero above-the-fold opening choreography
      const heroEls = gsap.utils.toArray<HTMLElement>('[data-hero-enter]')
      if (heroEls.length > 0) {
        gsap.from(heroEls, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }

      // 3. Hero sculptural pill subtle scrub lift & orbital ring rotation
      const heroPill = document.querySelector<HTMLElement>('[data-scrub="hero-pill"]')
      if (heroPill) {
        gsap.to(heroPill, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        })
      }

      const orbitalRings = gsap.utils.toArray<HTMLElement>('[data-scrub-rotate]')
      orbitalRings.forEach((ring, index) => {
        gsap.to(ring, {
          rotation: index % 2 === 0 ? 32 : -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      })

      // 4. Section unmask reveals
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        })
      })

      // 5. Staggered card / row cascades
      const groups = gsap.utils.toArray<HTMLElement>('[data-stagger-group]')
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]')
        if (items.length === 0) return

        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        })
      })

      // 6. Scroll-drawn hairline section dividers
      const lineDraws = gsap.utils.toArray<HTMLElement>('[data-line-draw]')
      lineDraws.forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: line,
            start: 'top 90%',
            once: true,
          },
        })
      })

      // 7. Animated metric counters for initially visible sections
      const counters = gsap.utils.toArray<HTMLElement>('[data-count]')
      counters.forEach((el) => {
        if (el.offsetParent === null) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => animateCounter(el),
        })
      })

      const onLayoutChange = () => {
        cancelAnimationFrame(refreshRaf)
        refreshRaf = requestAnimationFrame(() => {
          const revealedCounters = document.querySelectorAll<HTMLElement>(
            '.tab-content.active [data-count]',
          )
          revealedCounters.forEach((el) => animateCounter(el))
          ScrollTrigger.refresh()
          scheduleProgressUpdate()
        })
      }

      window.addEventListener('totem:layout-change', onLayoutChange)
      void document.fonts?.ready.then(() => {
        if (!active) return
        ScrollTrigger.refresh()
        scheduleProgressUpdate()
      })

      return () => {
        window.removeEventListener('totem:layout-change', onLayoutChange)
      }
    })

    return () => {
      active = false
      cancelAnimationFrame(progressRaf)
      cancelAnimationFrame(refreshRaf)
      window.removeEventListener('scroll', scheduleProgressUpdate)
      window.removeEventListener('resize', scheduleProgressUpdate)
      window.removeEventListener('totem:layout-change', scheduleProgressUpdate)
      resizeObserver?.disconnect()
      mm.revert()
    }
  }, [])

  return null
}
