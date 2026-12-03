'use client'

import { useEffect } from 'react'

const INTRO_SESSION_KEY = 'totem_intro_seen_v2'

/**
 * Orchestrates the full-screen TotemAssets video preloader lifecycle:
 * - Instant unlock on reduced-motion or repeat visits within the session
 * - Plays up to 3.8s on initial visit (with 4.6s hard failsafe if buffering)
 * - Immediate dismissal via the Skip Intro button
 */
export default function PreloaderBehavior() {
  useEffect(() => {
    const pre = document.querySelector<HTMLElement>('[data-preloader]')
    if (!pre) return

    const skipBtn = pre.querySelector<HTMLButtonElement>('[data-preloader-skip]')
    const video = pre.querySelector<HTMLVideoElement>('[data-preloader-video]')

    let dismissed = false
    let primaryTimer: ReturnType<typeof setTimeout> | null = null
    let failsafeTimer: ReturnType<typeof setTimeout> | null = null

    const dismiss = () => {
      if (dismissed) return
      dismissed = true
      if (primaryTimer) clearTimeout(primaryTimer)
      if (failsafeTimer) clearTimeout(failsafeTimer)

      try {
        sessionStorage.setItem(INTRO_SESSION_KEY, '1')
      } catch {
        // Ignore storage restrictions in private browsing
      }

      if (video && !video.paused) {
        video.pause()
      }

      pre.classList.add('loaded')
      document.body.classList.add('loaded')
      window.dispatchEvent(new Event('totem:layout-change'))
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let alreadySeen = false
    try {
      alreadySeen = sessionStorage.getItem(INTRO_SESSION_KEY) === '1'
    } catch {
      alreadySeen = false
    }

    if (prefersReducedMotion || alreadySeen) {
      primaryTimer = setTimeout(dismiss, 240)
    } else {
      const startPlaybackClock = () => {
        if (primaryTimer || dismissed) return
        primaryTimer = setTimeout(dismiss, 3800)
      }

      if (video) {
        if (video.readyState >= 2) {
          startPlaybackClock()
        } else {
          video.addEventListener('playing', startPlaybackClock, { once: true })
          video.addEventListener('canplay', startPlaybackClock, { once: true })
        }
        video.addEventListener('error', dismiss, { once: true })
      }

      failsafeTimer = setTimeout(dismiss, 4600)
    }

    skipBtn?.addEventListener('click', dismiss)

    return () => {
      if (primaryTimer) clearTimeout(primaryTimer)
      if (failsafeTimer) clearTimeout(failsafeTimer)
      skipBtn?.removeEventListener('click', dismiss)
      video?.removeEventListener('error', dismiss)
    }
  }, [])

  return null
}
