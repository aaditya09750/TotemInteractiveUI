import { Tabs } from '@/components/ui'
import AboutMeTab from './AboutMeTab'
import SkillsTab from './SkillsTab'
import AchievementsTab from './AchievementsTab'

const aboutTabs = [
  { key: 'about', title: 'Our Story', content: <AboutMeTab /> },
  { key: 'icps', title: 'Who We Help', content: <SkillsTab /> },
  { key: 'proof', title: 'Track Record', content: <AchievementsTab /> },
]

export default function AboutSection() {
  return (
    <section className="section about" aria-label="About Totem Tech" id="about">
      <div className="container" data-reveal>
        <Tabs items={aboutTabs} />
      </div>
    </section>
  )
}
