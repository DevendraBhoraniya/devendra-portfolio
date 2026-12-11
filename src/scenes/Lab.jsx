import { Link } from 'react-router-dom'
import { lab } from '../content/lab'
import SplitText from '../components/SplitText'
import StatusBadge from '../components/StatusBadge'

export default function LabScene({ sp }) {
  return (
    <section {...sp(5)} aria-label="Lab">
      <div className="scene-inner lab-scene">
        <p className="scene-kicker">
          <span className="scene-chapter">06</span>
          <span>~/lab</span>
        </p>
        <div className="lab-head">
          <h2 className="lab-title" aria-label="The lab.">
            <SplitText text="The lab." />
          </h2>
          <Link className="scene-link" to="/lab">Open the lab <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="lab-rows">
          {lab.map((item, index) => (
            <div className="lab-row" key={item.title}>
              <span className="lab-index">0{index + 1}</span>
              <div className="lab-row-content">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <StatusBadge status={item.status} />
            </div>
          ))}
        </div>
        <p className="scene-caption">Experiments and learning, with the status stated. Some work, some are still ideas.</p>
      </div>
    </section>
  )
}

// Lab segment: title lands, then rows, then caption.
export function registerLab({ reveal, START, HANDOFF }) {
  reveal('.lab-title .char', { opacity: 0, yPercent: 80 },
    { opacity: 1, yPercent: 0, stagger: 0.04, duration: 0.5, ease: 'back.out(1.7)' }, START[5] + HANDOFF)
  reveal('.lab-row', { opacity: 0, y: 30 },
    { opacity: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'power2.out' }, START[5] + HANDOFF + 0.85)
  reveal('.lab-scene .scene-caption', { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, START[5] + HANDOFF + 1.2)
}
