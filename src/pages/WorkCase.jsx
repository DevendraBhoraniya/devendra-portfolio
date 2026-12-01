import { Link, useParams } from 'react-router-dom'
import { getProject, getNextProject, projects } from '../content/projects'
import StatusBadge from '../components/StatusBadge'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'

export default function WorkCase() {
  const { slug } = useParams()
  const project = getProject(slug)
  const next = project ? getNextProject(project) : null
  usePageMeta(project ? project.title : 'Project not found', project?.summary)

  if (!project) {
    return (
      <section className="page section">
        <div className="container">
          <h1 className="display">Project not found.</h1>
          <p className="section-note">That link may be old. The full list is on the work page.</p>
          <Link className="btn btn--primary" to="/work">
            All work <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <article className="page case-page">
      <div className="container">
        <Reveal>
          <p className="case-back">
            <Link to="/work">← All work</Link>
          </p>
          <div className="case-head">
            <div>
              <h1 className="case-title">{project.title}</h1>
              <p className="case-summary">{project.summary}</p>
            </div>
            <StatusBadge status={project.status} />
          </div>

          <dl className="case-facts">
            <div>
              <dt className="mono">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="mono">Scope</dt>
              <dd>{project.scope}</dd>
            </div>
            <div>
              <dt className="mono">Type</dt>
              <dd>{project.type}</dd>
            </div>
            <div>
              <dt className="mono">Stack</dt>
              <dd>{project.tools.join(', ')}</dd>
            </div>
          </dl>
        </Reveal>

        {project.hero && (
          <Reveal className="case-hero">
            <img src={project.hero} alt={project.heroAlt || project.coverAlt} width="1400" height="1050" />
          </Reveal>
        )}

        <div className="case-body">
          <Reveal>
            <h2 className="subhead">The idea</h2>
            <p>{project.intro}</p>
          </Reveal>

          <Reveal>
            <h2 className="subhead">What I built</h2>
            <ul className="case-list">
              {project.built.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="subhead">{project.worksLabel}</h2>
            <ul className="case-list">
              {project.works.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="subhead">Notes</h2>
            <ul className="case-list case-list--notes">
              {project.notes.map(note => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            {project.links.length > 0 && (
              <div className="case-links">
                {project.links.map(link => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </div>

        {project.gallery.length > 0 && (
          <Reveal className="case-gallery">
            <h2 className="subhead">Gallery</h2>
            {project.gallery.map(image => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} width="1400" height="1050" loading="lazy" />
                <figcaption className="mono">{image.caption}</figcaption>
              </figure>
            ))}
          </Reveal>
        )}

        {next && (
          <Reveal className="case-next">
            <p className="mono">Next project</p>
            <Link to={`/work/${next.slug}`}>
              <span className="display">{next.title}</span>
              <span className="mono">Read the case study →</span>
            </Link>
          </Reveal>
        )}

        <Reveal className="case-more">
          <p className="mono">All projects</p>
          <ul>
            {projects.map(item => (
              <li key={item.slug}>
                <Link to={`/work/${item.slug}`} aria-current={item.slug === project.slug ? 'page' : undefined}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  )
}
