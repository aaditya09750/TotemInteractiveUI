import { Header, Preloader, Footer, Tilt, ScrollAnimations } from '@/components/layout'
import {
  HeroSection,
  ServiceSection,
  AboutSection,
  CTASection,
  TestimonialSection,
  ContactSection,
} from '@/components/sections'

export default function Home() {
  return (
    <main>
      {/* Initial TotemAssets video preloader with instant skip & failsafe */}
      <Preloader />

      {/* Sticky blurred header + top scroll progress bar */}
      <Header />

      {/* Client motion behaviors attached imperatively without wrapping Server Shells */}
      <Tilt />
      <ScrollAnimations />

      <article>
        <HeroSection />
        <ServiceSection />
        <AboutSection />
        <CTASection />
        <TestimonialSection />
        <ContactSection />
      </article>

      <Footer />
    </main>
  )
}
