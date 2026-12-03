import Link from 'next/link'
import HeaderBehavior from './HeaderBehavior'
import { TotemLogo } from '@/components/shared'
import { navItems } from '@/data/constants'

/**
 * Header — fully server-rendered markup. The interactive toggle /
 * scroll logic is delegated to <HeaderBehavior />, a sibling Client
 * Component that renders nothing and wires up listeners imperatively.
 *
 * Links use root-relative anchors (/#service, /#velocity, etc.) so navigation
 * correctly routes back to home sections from any route or 404 page.
 */
export default function Header() {
  return (
    <>
      <header className="header" data-header>
        <div className="container">
          <Link href="/" className="logo" aria-label="Totem Tech Home">
            <TotemLogo size={34} subtitle="BY TOTEM INTERACTIVE" />
          </Link>

          <nav
            className="navbar"
            data-navbar
            role="navigation"
            aria-label="Main Navigation"
            aria-hidden="true"
          >
            <div className="navbar-top">
              <Link href="/" className="logo" aria-label="Totem Tech Home">
                <TotemLogo size={30} subtitle="" />
              </Link>

              <button
                className="nav-close-btn"
                aria-label="close menu"
                aria-expanded="false"
                data-nav-toggler
              >
                <span>✕</span>
              </button>
            </div>

            <ul className="navbar-list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="navbar-link" data-nav-link>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/#contact" className="btn btn:hover">
            <span className="span">Book Discovery</span>
          </Link>

          <button
            className="nav-open-btn btn:hover"
            aria-label="open menu"
            aria-expanded="false"
            data-nav-toggler
          >
            <span className="line line-1" />
            <span className="line line-2" />
          </button>

          <div className="overlay" data-overlay data-nav-toggler />
        </div>
        <div className="scroll-progress-bar" data-scroll-progress aria-hidden="true" />
      </header>

      <HeaderBehavior />
    </>
  )
}
