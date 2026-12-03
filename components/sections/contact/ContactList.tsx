import { Globe, MapPin, UserCheck } from 'lucide-react'
import { totemContact } from '@/data/constants'

export default function ContactList() {
  return (
    <ul className="contact-list contact-list-grid" data-stagger-group>
      <li className="contact-item" data-stagger-item>
        <div className="item-icon contact-icon-box" aria-hidden="true">
          <MapPin size={18} />
        </div>
        <div className="contact-item-body">
          <p className="contact-item-label">MUMBAI STUDIO</p>
          <address className="contact-detail-copy">{totemContact.address}</address>
        </div>
      </li>

      <li className="contact-item" data-stagger-item>
        <div className="item-icon contact-icon-box" aria-hidden="true">
          <Globe size={18} />
        </div>
        <div className="contact-item-body">
          <p className="contact-item-label">OFFICIAL STUDIO</p>
          <div className="contact-inline-links">
            {totemContact.publicChannels.map((channel) => (
              <a
                key={channel.value}
                href={channel.href}
                target={channel.href.startsWith('http') ? '_blank' : undefined}
                rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-detail-copy contact-link-line"
              >
                {channel.value}
              </a>
            ))}
          </div>
        </div>
      </li>

      <li className="contact-item" data-stagger-item>
        <div className="item-icon contact-icon-box" aria-hidden="true">
          <UserCheck size={18} />
        </div>
        <div className="contact-item-body">
          <p className="contact-item-label">{totemContact.leadershipDesk.label}</p>
          <div className="contact-inline-links">
            {totemContact.leadershipDesk.emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="contact-detail-copy contact-link-line"
              >
                {email}
              </a>
            ))}
          </div>
          <p className="contact-assignment-note">{totemContact.leadershipDesk.note}</p>
        </div>
      </li>
    </ul>
  )
}
