import Image from 'next/image'
import { totemPhilosophy } from '@/data/constants'

export default function TestimonialSection() {
  return (
    <section
      className="section testi philosophy"
      aria-label="How Totem Tech operates"
      id="philosophy"
    >
      <div className="container">
        <div className="philosophy-grid">
          {/* Left Column: Motto, Statement & Attribution */}
          <div className="testi-content" data-reveal>
            <span
              className="segment-kicker segment-kicker--emerald"
              style={{ marginBottom: '20px' }}
            >
              HOW WE WORK
            </span>

            <blockquote className="title h3 philosophy-motto">“{totemPhilosophy.motto}”</blockquote>

            <p className="philosophy-support">{totemPhilosophy.quote}</p>

            <div className="profile-card">
              <figure
                className="card-banner img-holder philosophy-crest-wrap"
                style={{ '--width': '70', '--height': '70' } as React.CSSProperties}
              >
                <Image
                  src="/assets/TotemAssets/totem-interactive.image.footerlogo.Woblo.png"
                  width={44}
                  height={52}
                  alt="Totem Tech crest"
                  className="philosophy-crest-img"
                />
              </figure>

              <div>
                <p className="title h5 card-title">{totemPhilosophy.attributionTitle}</p>
                <p className="card-subtitle">{totemPhilosophy.attributionSubtitle}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Balanced 2x2 Operating Principles Bento */}
          <ul
            className="philosophy-bento"
            aria-label="Totem operating principles"
            data-stagger-group
          >
            {totemPhilosophy.operatingPillars.map((pillar) => (
              <li key={pillar.number} className="philosophy-bento-card" data-tilt data-stagger-item>
                <span className="philosophy-bento-num">{pillar.number}</span>
                <h3 className="h6 title philosophy-bento-title">{pillar.title}</h3>
                <p className="philosophy-bento-detail">{pillar.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
