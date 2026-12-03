'use client'

import { useEffect } from 'react'
import { navigateToShowcaseChapter } from '@/lib/funnel-bus'

/**
 * Attaches nav toggle + scroll listeners to the Header markup and
 * routes `/#velocity` cleanly into the scroll-pinned showcase chapter.
 */
export default function HeaderBehavior() {
  useEffect(() => {
    const togglers = document.querySelectorAll<HTMLElement>('[data-nav-toggler]')
    const navbar = document.querySelector<HTMLElement>('[data-navbar]')
    const overlay = document.querySelector<HTMLElement>('[data-overlay]')
    const header = document.querySelector<HTMLElement>('[data-header]')
    const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')
    const velocityAnchors = document.querySelectorAll<HTMLAnchorElement>('a[href="/#velocity"]')

    const setAria = (active: boolean) => {
      if (navbar) navbar.setAttribute('aria-hidden', active ? 'false' : 'true')
      togglers.forEach((el) => el.setAttribute('aria-expanded', active ? 'true' : 'false'))
    }

    const toggle = () => {
      if (!navbar || !overlay) return
      const nowActive = !navbar.classList.contains('active')
      navbar.classList.toggle('active', nowActive)
      overlay.classList.toggle('active', nowActive)
      document.body.classList.toggle('nav-active', nowActive)
      setAria(nowActive)
    }

    const close = () => {
      if (!navbar || !overlay) return
      navbar.classList.remove('active')
      overlay.classList.remove('active')
      document.body.classList.remove('nav-active')
      setAria(false)
    }

    const onNavClick = (event: MouseEvent) => {
      close()
      const anchor = event.currentTarget as HTMLAnchorElement
      const href = anchor.getAttribute('href') ?? ''
      if (href === '/#velocity' && window.location.pathname === '/') {
        event.preventDefault()
        navigateToShowcaseChapter('velocity')
      }
    }

    const onVelocityJump = (event: MouseEvent) => {
      if (window.location.pathname === '/') {
        event.preventDefault()
        close()
        navigateToShowcaseChapter('velocity')
      }
    }

    const onScroll = () => {
      if (!header) return
      header.classList[window.scrollY > 80 ? 'add' : 'remove']('active')
    }

    togglers.forEach((el) => el.addEventListener('click', toggle))
    navLinks.forEach((el) => el.addEventListener('click', onNavClick))
    velocityAnchors.forEach((el) => el.addEventListener('click', onVelocityJump))
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      togglers.forEach((el) => el.removeEventListener('click', toggle))
      navLinks.forEach((el) => el.removeEventListener('click', onNavClick))
      velocityAnchors.forEach((el) => el.removeEventListener('click', onVelocityJump))
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return null
}
