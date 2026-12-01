import { lab } from '../content/lab'
import SectionHeader from '../components/SectionHeader'
import StatusBadge from '../components/StatusBadge'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'

export default function Lab() {
  usePageMeta('Lab', 'Experiments in AI, automation, games and 3D — with the status stated.')
  return (
    <section className="page section">
      <div className="container">
        <Reveal>
          <SectionHeader
            index="02"
            title="Lab"
            level="h1"
            note="Things I am testing and learning. Some work, some are still ideas. The status says which."
          />
        </Reveal>
        <div className="lab-grid">
          {lab.map((item, index) => (
            <Reveal className="lab-card" key={item.title} delay={index * 60}>
              <div className="lab-top">
                <h2>{item.title}</h2>
                <StatusBadge status={item.status} />
              </div>
              <p className="lab-summary">{item.summary}</p>
              <p className="lab-body">{item.body}</p>
              <ul className="chips">
                {item.tags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
