import { Link } from 'react-router-dom'
import { projects } from '../content/projects'
import SplitText from '../components/SplitText'
import StatusBadge from '../components/StatusBadge'
import Character from '../components/Character'

const wave = [10, 18, 30, 42, 24, 36, 48, 30, 20, 28, 14, 22]

export default function WorkScene({ sp }) {
  return (
    <section {...sp(4)} aria-label="Selected work">
      <div className="scene-inner work-scene">
        <p className="scene-kicker">
          <span className="scene-chapter">05</span>
          <span>~/work</span>
        </p>
        <div className="work-body">
          <div className="work-rail" aria-label="Project rail">
            <div className="work-row">
              <div className="work-rail-panel">
                <Character className="work-character" />
                <h2 className="mega work-word" aria-label="Selected work.">
                  <span className="work-line"><SplitText text="Selected" /></span>
                  <span className="work-line"><SplitText text="Work." /></span>
                </h2>
                <p className="work-copy">Concepts and prototypes, labelled by what they actually are.</p>
                <Link className="scene-link" to="/work">All work <span aria-hidden="true">↗</span></Link>
              </div>
              {projects.map((project, index) => (
                <Link key={project.slug} className="work-tile" to={`/work/${project.slug}`}>
                  <div className="work-tile-meta">
                    <span>0{index + 1} · {project.type}</span>
                    <span>{project.scope}</span>
                  </div>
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
                            <span className="tile-wave">{wave.map((height, index) => <i key={index} style={{ height }} />)}</span>
                            <span className="tile-voxen-tag">local-first voice</span>
                          </>
                        )}
                      </div>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Work segment: intro text fully lands first, then tiles, then the track runs.
export function registerWork({ tl, reveal, START, HANDOFF, sceneEls, getWorkRailX }) {
  reveal('.work-rail-panel .char', { opacity: 0, yPercent: 80 },
    { opacity: 1, yPercent: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out' }, START[4] + HANDOFF)
  reveal('.work-copy, .work-rail-panel .scene-link', { opacity: 0, y: 20 },
    { opacity: 1, y: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out' }, START[4] + HANDOFF + 0.5)
  reveal('.work-character', { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.8)' }, START[4] + HANDOFF + 0.15)
  reveal('.work-tile', { opacity: 0, y: 80, rotate: 2 },
    { opacity: 1, y: 0, rotate: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out' }, START[4] + HANDOFF + 0.8)
  reveal('.work-row', { x: 0 },
    { x: () => getWorkRailX(), duration: START[5] - HANDOFF - (START[4] + HANDOFF + 1.7), ease: 'power1.inOut', invalidateOnRefresh: true },
    START[4] + HANDOFF + 1.7)
  tl.to('.work-scene', { yPercent: -18, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, START[5] - 0.5)
    .set(sceneEls[4], { autoAlpha: 0 }, START[5])
}
