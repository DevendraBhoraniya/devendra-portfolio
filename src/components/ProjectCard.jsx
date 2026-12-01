import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function ProjectCard({ project }) {
  return (
    <Link className="project-card" to={`/work/${project.slug}`} aria-label={`${project.title}: ${project.summary}`}>
      <div className={`project-cover${project.cover ? '' : ` project-cover--type project-cover--${project.coverKey}`}`}>
        {project.cover ? (
          <img src={project.cover} alt={project.coverAlt} width="800" height="600" loading="lazy" />
        ) : (
          <span className="project-initials" aria-hidden="true">
            {project.title
              .split(' ')
              .map(word => word[0])
              .join('')}
          </span>
        )}
        <StatusBadge status={project.status} />
      </div>
      <div className="project-meta">
        <span>{project.type}</span>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-line">{project.summary}</p>
    </Link>
  )
}
