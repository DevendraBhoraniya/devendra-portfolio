import { useState, useMemo } from 'react'
import { projects } from '../content/projects'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'

const filters = ['All', 'Concept', 'Prototype', 'In development']

export default function Work() {
  usePageMeta('Work', 'Concept projects and prototypes by Devendra, labelled by status.')
  const [active, setActive] = useState('All')
  const shown = useMemo(() => active === 'All' ? projects : projects.filter(project => project.status === active), [active])

  return (
    <section className="page section">
      <div className="container">
        <Reveal>
          <SectionHeader
            index="01"
            title="Work"
            level="h1"
            note="Concepts and prototypes, each labelled with what it actually is. No client claims that cannot be backed up."
          />
        </Reveal>

        <div className="filter-row" role="group" aria-label="Filter projects by status">
          {filters.map(filter => (
            <button
              key={filter}
              type="button"
              className={`chip-btn${active === filter ? ' is-active' : ''}`}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {shown.length ? (
          <div className="work-grid">
            {shown.map(project => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="empty-state">Nothing here yet.</p>
        )}
      </div>
    </section>
  )
}
