import ContactForm from './ContactForm'
import ContactMap from './ContactMap'
import ContactList from './ContactList'
import { totemContact } from '@/data/constants'

export default function ContactSection() {
  return (
    <section className="section contact" aria-label="Contact Totem Tech" id="contact">
      <div className="container">
        <div className="contact-header" data-reveal>
          <span className="segment-kicker segment-kicker--emerald">START HERE</span>
          <h2 className="title h3 section-title">{totemContact.heading}</h2>
          <p className="section-text contact-subhead">{totemContact.subheading}</p>
        </div>

        <div className="contact-content contact-content--balanced">
          <div className="contact-left-col" data-reveal>
            <ContactForm />
          </div>

          <div className="contact-right-stack" data-reveal>
            <ContactMap />
            <ContactList />
          </div>
        </div>
      </div>
    </section>
  )
}
