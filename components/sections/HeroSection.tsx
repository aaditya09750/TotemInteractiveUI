import React from 'react'
import Image from 'next/image'
import HeroParallax from '@/components/layout/HeroParallax'
import { Typewriter } from '@/components/ui'
import { heroData } from '@/data/constants'
import HeroDualCTA from './hero/HeroDualCTA'

export default function HeroSection() {
  return (
    <section className="hero text-center" id="home" aria-label="Totem Tech introduction">
      <div className="container">
        {/* Right-column (desktop) True 1:1 Circular Glowing Totem Orb */}
        <div className="hero-orb-stage" data-scrub="hero-pill">
          <div className="hero-orb-aura" aria-hidden="true" />

          <div className="hero-orb" data-tilt>
            <div className="hero-orb-ring" aria-hidden="true" />
            <div className="hero-orb-core-glow" aria-hidden="true" />
            <div
              className="totem-orbital-ring totem-orbital-ring--outer"
              data-scrub-rotate
              aria-hidden="true"
            />
            <div
              className="totem-orbital-ring totem-orbital-ring--inner"
              data-scrub-rotate
              aria-hidden="true"
            />

            <span className="hero-orb-tag">SERVICES · VELOCITY</span>

            <div className="hero-orb-crest">
              <Image
                src="/assets/TotemAssets/totem-interactive.image.footerlogo.Woblo.png"
                width={170}
                height={200}
                alt="Totem Tech sculpted emerald crest"
                className="hero-orb-logo"
                priority
              />
            </div>

            <span className="hero-orb-title title">Totem Tech</span>
          </div>
        </div>

        {/* Left-column (desktop) / First (mobile) Heading + Dual Funnel CTAs */}
        <div className="hero-content">
          <div className="hero-eyebrow" data-hero-enter>
            {heroData.eyebrow}
          </div>

          <h1 className="h1 title hero-headline" data-hero-enter>
            <span className="hero-lead-static">{heroData.staticLead}</span>
            <span className="typewriter">
              <Typewriter lines={heroData.typewriterPhrases} mode="cycle" />
            </span>
          </h1>

          <p className="hero-text hero-supporting" data-hero-enter>
            {heroData.supportingStatement}
          </p>

          <div className="wrapper" data-hero-enter>
            <HeroDualCTA />
          </div>

          <ul className="hero-proof-strip" aria-label="Verified company milestones" data-hero-enter>
            {heroData.microProof.map((item) => (
              <li key={item} className="hero-proof-item">
                <span className="hero-proof-dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Fixed atmospheric TotemAssets background + topographic contour layer */}
        <Image
          src="/assets/TotemAssets/totem-interactive.image.homebg-HLFFuK5Z.Woblo.png"
          fill
          alt=""
          aria-hidden
          className="shape totem-bg-glow"
          data-parallax="shape-1"
          priority
        />
        <Image
          src="/assets/TotemAssets/totem-interactive.image.Isolation_Mode-ByFS4f0P.Woblo.png"
          fill
          alt=""
          aria-hidden
          className="shape totem-bg-topo"
          data-parallax="shape-2"
          priority
        />

        <HeroParallax />
      </div>
    </section>
  )
}
