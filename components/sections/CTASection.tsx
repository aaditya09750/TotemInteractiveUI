import CTAAction from './cta/CTAAction'

export default function CTASection() {
  return (
    <section className="section cta" aria-label="Start a project with Totem Tech">
      <div className="container" data-reveal>
        <h2 className="title h2 section-title text-center">Ready To Fix Leaks Or Scale AI?</h2>
        <CTAAction />
      </div>
    </section>
  )
}
