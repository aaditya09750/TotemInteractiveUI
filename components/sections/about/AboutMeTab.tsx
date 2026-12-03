import { Globe } from '@/components/ui'
import { companyStory } from '@/data/constants'

export default function AboutMeTab() {
  return (
    <div className="grid-list about-story-grid">
      <div className="about-globe-stage">
        <div className="about-globe-halo" aria-hidden="true" />
        <Globe />
        <div className="about-globe-caption">
          <span className="about-globe-dot" aria-hidden="true" />
          <span>MUMBAI LAB → GLOBAL DELIVERY</span>
        </div>
      </div>

      <div className="about-content">
        <span className="segment-kicker">COMPANY STORY</span>
        <h2 className="h4 title section-title">{companyStory.heading}</h2>

        <p className="section-text">{companyStory.summary}</p>

        <ul className="about-list about-list--slim">
          {companyStory.meta.map((item) => (
            <li className="about-item" key={item.label}>
              <p className="list-title">{item.label}</p>
              <span className="span title h5">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
