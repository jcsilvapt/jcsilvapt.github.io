import { useState } from 'react'
import { SectionNav } from './SectionNav'

export function ExpandableEntry({ entry, expandedId, onToggle }) {
  const isExpanded = expandedId === entry.id
  const canExpand = entry.expandable !== false

  return (
    <div className="row h-auto justify-content-center text-center">
      <div
        className={canExpand ? 'expandable-entry' : ''}
        onClick={canExpand ? () => onToggle(entry.id) : undefined}
        onKeyDown={
          canExpand
            ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onToggle(entry.id)
                }
              }
            : undefined
        }
        role={canExpand ? 'button' : undefined}
        tabIndex={canExpand ? 0 : undefined}
      >
        {entry.period}
        <br />
        <b className="text-uppercase">{entry.title}</b> - {entry.company ?? entry.institution}
        <div className="exp-seperator">
          <span></span>
        </div>
        <div className={`content ${isExpanded ? 'expand' : ''}`}>
          {entry.details.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ExpandableList({ entries }) {
  const [expandedId, setExpandedId] = useState(null)

  const handleToggle = (id) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return entries.map((entry) => (
    <ExpandableEntry
      key={entry.id}
      entry={entry}
      expandedId={expandedId}
      onToggle={handleToggle}
    />
  ))
}

export function ExperienceSection({ entries, prevHref, prevLabel, nextHref, nextLabel }) {
  return (
    <section id="experience">
      <div className="container h-100">
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href={prevHref} label={prevLabel} direction="up" />
        </div>
        <div className="row h-50 justify-content-md-center align-items-center">
          <div className="row h-auto justify-content-md-center">
            <p className="display-5 text-center">
              My <b>Professional</b> Experience
            </p>
            <div className="widget-sep">
              <span></span>
            </div>
          </div>
          <div className="row h-100 justify-content-md-center">
            <ExpandableList entries={entries} />
          </div>
        </div>
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href={nextHref} label={nextLabel} direction="down" />
        </div>
      </div>
    </section>
  )
}
