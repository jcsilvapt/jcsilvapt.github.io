import { education } from '../data/education'
import { ExperienceSection } from './ExpandableList'

export function Education() {
  return (
    <ExperienceSection
      entries={education}
      prevHref="#experience"
      prevLabel="Experience"
      nextHref="#projects"
      nextLabel="Projects"
    />
  )
}
