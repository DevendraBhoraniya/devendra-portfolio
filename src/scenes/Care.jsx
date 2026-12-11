import { Link } from 'react-router-dom'
import SplitText from '../components/SplitText'

const facts = [
  { label: 'Based in', value: 'Ahmedabad, India' },
  { label: 'Focus', value: 'Frontend and web interfaces' },
  { label: 'Currently', value: 'Building this site and Voxen' },
]

const tools = ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Figma', 'GSAP', 'Python', 'Git']

export default function CareScene({ sp }) {
  return (
    <section {...sp(7)} aria-label="About">
      <div className="scene-inner about-scene">
        <p className="scene-kicker">
          <span className="scene-chapter">08</span>
          <span>~/about</span>
        </p>
        <h2 className="about-statement" aria-label="Frontend first. Honest about the rest.">
          <SplitText text="Frontend first. Honest about the rest." />
        </h2>
        <div className="about-cols">
          <p>I am a frontend-focused web developer based in Ahmedabad. I work with JavaScript, React, Next.js and Tailwind CSS, and I use Figma for the design side.</p>
          <p>Alongside website work, I experiment with RAG, automation and AI assistants. Backend, Python and AI engineering are developing skills — this site says what is finished and what is still in progress.</p>
        </div>
        <ul className="about-tags" aria-label="Tools and skills">
          {tools.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
        <div className="about-foot">
          <dl className="fact-row">
            {facts.map(fact => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Link className="scene-link" to="/about">More about me <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  )
}

// Care segment: statement lands, then columns, tags, foot in turn. Exits by
// shrinking away (ported about exit timing).
export function registerCare({ tl, reveal, START, HANDOFF, sceneEls }) {
  reveal('.about-statement .char', { opacity: 0, yPercent: 80 },
    { opacity: 1, yPercent: 0, stagger: 0.012, duration: 0.5, ease: 'power3.out' }, START[7] + HANDOFF)
  reveal('.about-cols p', { opacity: 0, y: 30 },
    { opacity: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'none' }, START[7] + HANDOFF + 1.05)
  reveal('.about-tags li', { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, stagger: 0.05, duration: 0.4, ease: 'none' }, START[7] + HANDOFF + 1.65)
  reveal('.about-foot', { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.35, ease: 'none' }, START[7] + HANDOFF + 1.9)
  tl.to(sceneEls[7], { scale: 0.92, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, START[8] - 0.45)
}
