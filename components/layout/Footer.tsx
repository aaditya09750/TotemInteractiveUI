import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { TotemLogo } from '@/components/shared'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-left">
          <div className="footer-brand-row">
            <TotemLogo size={26} variant="footer" subtitle="MUMBAI SOFTWARE LAB" />
          </div>
          <div className="footer-meta-links">
            <span className="footer-copy">
              © {new Date().getFullYear()} Totem Tech (Totem Interactive)
            </span>
            <Link href="/#service" className="footer-anchor">
              Solutions
            </Link>
            <Link href="/#velocity" className="footer-anchor">
              Velocity
            </Link>
            <Link href="/#about" className="footer-anchor">
              Who We Help
            </Link>
            <Link href="/#contact" className="footer-anchor">
              Contact
            </Link>
          </div>
        </div>

        <Link href="/#top" className="back-top-btn">
          <span className="span">Back To Top</span>
          <ArrowUp size={16} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}
