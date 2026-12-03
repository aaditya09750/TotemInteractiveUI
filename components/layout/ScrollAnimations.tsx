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

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Top reading progress hairline (both desktop & mobile shells)
      const progressEls = gsap.utils.toArray<HTMLElement>('[data-scroll-progress]')
      progressEls.forEach((progressEl) => {
        gsap.fromTo(
          progressEl,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          },
        )
      })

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
        })
      }

      window.addEventListener('totem:layout-change', onLayoutChange)

      return () => {
        window.removeEventListener('totem:layout-change', onLayoutChange)
      }
    })

    return () => {
      cancelAnimationFrame(refreshRaf)
      mm.revert()
    }
  }, [])

  return null
}
