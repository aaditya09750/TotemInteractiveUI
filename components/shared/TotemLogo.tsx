import Image from 'next/image'

interface TotemLogoProps {
  size?: number
  variant?: 'nav' | 'footer'
  showWordmark?: boolean
  subtitle?: string
  className?: string
}

const logoSources = {
  nav: '/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png',
  footer: '/assets/TotemAssets/totem-interactive.image.footerlogo.Woblo.png',
} as const

/**
 * TotemLogo — Server Component rendering the official TotemAssets
 * transparent crest (`navlogo` or `footerlogo`) paired with an editorial wordmark.
 */
export default function TotemLogo({
  size = 38,
  variant = 'nav',
  showWordmark = true,
  subtitle = 'BY TOTEM INTERACTIVE',
  className = '',
}: TotemLogoProps) {
  return (
    <span className={`totem-brand ${className}`.trim()}>
      <span className="totem-brand-mark" aria-hidden="true">
        <Image
          src={logoSources[variant]}
          width={size}
          height={Math.round(size * 1.18)}
          alt="Totem Tech emblem"
          className="totem-brand-img"
          priority
        />
      </span>

      {showWordmark && (
        <span className="totem-brand-text">
          <span className="totem-brand-name">TOTEM TECH</span>
          {subtitle && <span className="totem-brand-sub">{subtitle}</span>}
        </span>
      )}
    </span>
  )
}
