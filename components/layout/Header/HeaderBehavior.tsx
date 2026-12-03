'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { navItems, totemContact } from '@/data/constants'
import { navigateToShowcaseChapter } from '@/lib/funnel-bus'

interface HeaderBehaviorProps {
  desktopLogo: React.ReactNode
  mobileLogo: React.ReactNode
}

/**
 * HeaderBehavior — Morphs the fixed navbar smoothly from full-bleed top dock
 * into a centered rounded floating glass bar on scroll (`> 60px` / `< 20px` hysteresis),
 * preserving Totem Tech's dark emerald theme, Velocity jump routing, and Lenis lock.
 */
export default function HeaderBehavior({ desktopLogo, mobileLogo }: HeaderBehaviorProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState('')
  const [menuHeight, setMenuHeight] = useState(0)
  const navRef = useRef<HTMLDivElement>(null)

  // Scroll hysteresis matching reference morph behavior (60px down / 20px up)
  useEffect(() => {
    let tick = false
    const handleScroll = () => {
      if (!tick) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY
          setScrolled((prev) => {
            if (!prev && y > 60) return true
            if (prev && y < 20) return false
            return prev
          })
          tick = false
        })
        tick = true
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Measure mobile dropdown drawer height cleanly
  useEffect(() => {
    if (navRef.current) {
      setMenuHeight(navRef.current.scrollHeight)
    }
  }, [isMenuOpen])

  // Lock body scroll and pause Lenis when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
      window.__lenis?.stop()
    } else {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      window.__lenis?.start()
    }
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      window.__lenis?.start()
    }
  }, [isMenuOpen])

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  const isActiveLink = useCallback(
    (href: string) => {
      const hash = href.replace('/', '')
      return activeHash === hash
    },
    [activeHash],
  )

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMenuOpen(false)
    const hash = href.replace('/', '')
    setActiveHash(hash)

    if (href === '/#velocity' && pathname === '/') {
      event.preventDefault()
      navigateToShowcaseChapter('velocity')
      return
    }

    if (pathname === '/' && hash.startsWith('#')) {
      const target = document.querySelector<HTMLElement>(hash)
      if (target) {
        event.preventDefault()
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: 0, duration: 1.1 })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }

  const handleBookClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    handleLinkClick(event, '/#contact')
  }

  const contactBaseDelay = 150 + navItems.length * 50

  return (
    <>
      <header className="totem-header" data-header>
        {/* Desktop (>= 992px): Full-bleed to Floating Glass Pill Morph */}
        <div className="totem-header-desktop">
          <div className={`totem-header-shell${scrolled ? ' totem-header-shell--scrolled' : ''}`}>
            <div className="totem-header-inner">
              <Link
                href="/"
                onClick={() => {
                  setIsMenuOpen(false)
                  setActiveHash('')
                }}
                className="totem-header-logo-link"
                aria-label="Totem Tech Home"
              >
                {desktopLogo}
              </Link>

              <div className="totem-header-right">
                <nav className="totem-header-nav" aria-label="Main Navigation">
                  {navItems.map((item) => {
                    const active = isActiveLink(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`totem-header-link${active ? ' active' : ''}`}
                      >
                        <span>{item.label}</span>
                        <span className="totem-header-link-line" aria-hidden="true" />
                      </Link>
                    )
                  })}
                </nav>

                <div className="totem-header-divider" aria-hidden="true" />

                <Link
                  href="/#contact"
                  onClick={handleBookClick}
                  className="btn btn:hover totem-header-cta"
                >
                  <span className="span">Book Discovery</span>
                </Link>
              </div>
            </div>

            <div className="scroll-progress-bar" data-scroll-progress aria-hidden="true" />
          </div>
        </div>

        {/* Mobile / Tablet (< 992px): Floating Pill + Morphing Drawer */}
        <div className="totem-header-mobile">
          <div
            className={`totem-header-shell totem-header-shell--mobile${
              scrolled ? ' totem-header-shell--scrolled' : ''
            }`}
          >
            <div className="totem-header-mobile-bar">
              <Link
                href="/"
                onClick={() => {
                  setIsMenuOpen(false)
                  setActiveHash('')
                }}
                className="totem-header-logo-link"
                aria-label="Totem Tech Home"
              >
                {mobileLogo}
              </Link>

              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="totem-burger-btn"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
              >
                <span className="totem-burger-box" aria-hidden="true">
                  <span
                    className="totem-burger-line"
                    style={{
                      transform: isMenuOpen
                        ? 'translateY(0) rotate(45deg)'
                        : 'translateY(-5px) rotate(0deg)',
                    }}
                  />
                  <span
                    className="totem-burger-line"
                    style={{
                      opacity: isMenuOpen ? 0 : 1,
                      transform: isMenuOpen ? 'scaleX(0)' : 'scaleX(1)',
                    }}
                  />
                  <span
                    className="totem-burger-line"
                    style={{
                      transform: isMenuOpen
                        ? 'translateY(0) rotate(-45deg)'
                        : 'translateY(5px) rotate(0deg)',
                    }}
                  />
                </span>
              </button>
            </div>

            <div className="scroll-progress-bar" data-scroll-progress aria-hidden="true" />
          </div>

          {/* Animated Morphing Dropdown Drawer */}
          <div
            ref={navRef}
            className={`totem-mobile-drawer${scrolled ? ' totem-mobile-drawer--scrolled' : ''}`}
            style={{
              height: isMenuOpen ? `${menuHeight}px` : '0px',
              opacity: isMenuOpen ? 1 : 0,
            }}
            aria-hidden={!isMenuOpen}
          >
            <div className="totem-mobile-drawer-inner">
              <nav className="totem-mobile-nav" aria-label="Mobile Navigation">
                {navItems.map((item, index) => {
                  const active = isActiveLink(item.href)
                  return (
                    <Link
                      key={`mobile-${item.href}`}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`totem-mobile-link${active ? ' active' : ''}`}
                      style={{
                        opacity: isMenuOpen ? 1 : 0,
                        transform: isMenuOpen ? 'translateY(0px)' : 'translateY(12px)',
                        transitionDelay: isMenuOpen ? `${120 + index * 45}ms` : '0ms',
                      }}
                    >
                      {item.label}
                    </Link>
                  )
                })}

                <div
                  className="totem-mobile-cta-wrap"
                  style={{
                    opacity: isMenuOpen ? 1 : 0,
                    transform: isMenuOpen ? 'translateY(0px)' : 'translateY(12px)',
                    transitionDelay: isMenuOpen ? `${contactBaseDelay}ms` : '0ms',
                  }}
                >
                  <Link href="/#contact" onClick={handleBookClick} className="btn btn:hover">
                    <span className="span">Book Discovery</span>
                  </Link>
                </div>
              </nav>

              <div
                className="totem-mobile-meta"
                style={{
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen ? 'translateY(0px)' : 'translateY(12px)',
                  transitionDelay: isMenuOpen ? `${contactBaseDelay + 50}ms` : '0ms',
                }}
              >
                <p className="totem-mobile-meta-label">MUMBAI STUDIO</p>
                <p className="totem-mobile-meta-copy">{totemContact.address}</p>
                <div className="totem-mobile-meta-links">
                  {totemContact.publicChannels.map((ch) => (
                    <a
                      key={ch.value}
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="totem-mobile-meta-link"
                    >
                      {ch.value}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop Overlay */}
      <div
        className={`totem-mobile-backdrop${isMenuOpen ? ' open' : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  )
}
