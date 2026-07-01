import { experience } from '../data/experience'
import { ExperienceSection } from './ExpandableList'

export function Experience() {
  return (
    <ExperienceSection
      entries={experience}
      prevHref="#skills"
      prevLabel="Skills"
      nextHref="#education"
      nextLabel="Education"
    />
  )
}
