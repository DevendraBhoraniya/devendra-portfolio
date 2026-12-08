import { useState, useMemo, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../content/projects'
import StatusBadge from '../components/StatusBadge'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'
import { getLenis } from '../lib/lenis'

const filters = ['All', 'Concept', 'Prototype', 'In development']

export default function Work() {
  usePageMeta('Work', 'Concept projects and prototypes by Devendra, labelled by status.')
  const [active, setActive] = useState('All')
  const shown = useMemo(() => active === 'All' ? projects : projects.filter(project => project.status === active), [active])
  
  const railRef = useRef(null)
  const rowRef = useRef(null)
  const lenis = getLenis()

  // Horizontal scroll with mouse wheel
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    
    const onWheel = e => {
      if (e.deltaY !== 0) {
        e.preventDefault()
        rail.scrollLeft += e.deltaY
      }
    }
    rail.addEventListener('wheel', onWheel, { passive: false })
    return () => rail.removeEventListener('wheel', onWheel)
  }, [])

  // Smooth scroll to end then navigate (optional: could add next section navigation)
  useEffect(() => {
    const rail = railRef.current
    if (!rail || !lenis) return
    
    const checkEnd = () => {
      const { scrollLeft, scrollWidth, clientWidth } = rail
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        // At end - could trigger next section navigation here
      }
    }
    rail.addEventListener('scroll', checkEnd, { passive: true })
    return () => rail.removeEventListener('scroll', checkEnd)
  }, [lenis])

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
          <div className="work-body">
            <div className="work-intro">
              <h2 className="mega work-word" aria-label="Selected work.">
                <span className="work-word-inner">Selected work.</span>
              </h2>
              <p className="work-copy">Concepts and prototypes, labelled by what they actually are.</p>
              <a className="scene-link" href="/work">All work <span aria-hidden="true">↗</span></a>
            </div>
            <div className="work-rail" aria-label="Project rail" ref={railRef}>
              <div className="work-row" ref={rowRef}>
                {shown.map((project, index) => {
                  return (
                    <Reveal key={project.slug}>
                      <Link className="work-tile" to={`/work/${project.slug}`}>
                      <div className={`work-tile-cover work-tile-cover--${project.slug}`}>
                        <div className="tile-window">
                          <div className="tile-bar">
                            <i /><i /><i />
                            <span>{project.host}</span>
                          </div>
                          <div className="tile-screen">
                            {project.slug === 'avero-cafe' && (
                              <>
                                <span className="tile-sun" />
                                <span className="tile-avero">avero<span>.</span></span>
                                <span className="tile-avero-tag">a little slower feels good</span>
                                <svg className="tile-cup" viewBox="0 0 80 70">
                                  <path d="M14 24h40v18a16 16 0 0 1-16 16H30a16 16 0 0 1-16-16z" fill="#b66e4a" stroke="#17120f" strokeWidth="3" />
                                  <path d="M54 28h7a10 10 0 0 1 0 20h-7" fill="none" stroke="#17120f" strokeWidth="3" />
                                  <path d="M24 16c0-6 6-6 6-12M38 16c0-6 6-6 6-12" fill="none" stroke="#17120f" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
                                  <ellipse cx="34" cy="63" rx="26" ry="4" fill="#17120f" opacity="0.18" />
                                </svg>
                              </>
                            )}
                            {project.slug === 'gita-gpt' && (
                              <>
                                <span className="tile-gita-orb" />
                                <span className="tile-gita-word">Gita</span>
                                <span className="tile-gita-chip">GPT</span>
                              </>
                            )}
                            {project.slug === 'voxen' && (
                              <>
                                <span className="tile-voxen-word">VOXEN</span>
                                <span className="tile-wave">{[10, 18, 30, 42, 24, 36, 48, 30, 20, 28, 14, 22].map((height, index) => <i key={index} style={{ height }} />)}</span>
                                <span className="tile-voxen-tag">local-first voice</span>
                              </>
                            )}
                          </div>
                        </div>
                        <StatusBadge status={project.status} />
                      </div>
                      <div className="work-tile-meta">
                        <span>0{index + 1} · {project.type}</span>
                        <span>{project.scope}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                    </Link>
                  </Reveal>
                )
              }
            )}
              </div>
            </div>
          </div>
        ) : (
          <p className="empty-state">Nothing here yet.</p>
        )}
      </div>
    </section>
  )
}