import { Link } from 'react-router-dom'
import { site } from '../content/site'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'

const facts = [
  { label: 'Based in', value: 'Ahmedabad, India' },
  { label: 'Focus', value: 'Frontend and web interfaces' },
  { label: 'Currently', value: 'Building this site and Voxen' },
]

export default function About() {
  usePageMeta('About', 'Devendra is a frontend-focused web developer in Ahmedabad, learning backend and AI application development.')
  return (
    <section className="page section">
      <div className="container">
        <Reveal>
          <SectionHeader index="04" title="About" />
          <h1 className="display about-title">
            Frontend first.
            <br />
            Honest about the rest.
          </h1>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-copy">
            <p>
              I am a frontend-focused web developer based in Ahmedabad, India. I build websites and web interfaces
              with JavaScript, React, Next.js and Tailwind CSS, and I use Figma for the design side.
            </p>
            <p>
              I am interested in turning practical problems into useful products. Alongside website work, I
              experiment with retrieval-augmented generation, automation and AI assistants. Backend, Python and AI
              engineering are developing skills, and the projects on this site say what is finished and what is
              still in progress.
            </p>
            <p>
              My direction is from frontend toward full stack and AI applications: stronger backend fundamentals,
              reliable APIs, and AI features that earn their place in a product. I also have a long-term interest in
              game development.
            </p>
          </Reveal>

          <Reveal className="about-side" delay={80}>
            <dl className="fact-list">
              {facts.map(fact => (
                <div key={fact.label}>
                  <dt className="mono">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="section-note">
              {site.availability}. Send a note through the <Link to="/contact">contact page</Link>.
            </p>
          </Reveal>
        </div>

        <Reveal className="skills-block">
          <h2 className="subhead">Skills</h2>
          <div className="skill-cols">
            <div>
              <h3 className="mono">Core</h3>
              <ul>
                {site.skills.core.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mono">Working</h3>
              <ul>
                {site.skills.working.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mono">Learning</h3>
              <ul>
                {site.skills.learning.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal className="skills-block">
          <h2 className="subhead">Tools</h2>
          <ul className="chips">
            {site.tools.map(tool => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="skills-block">
          <h2 className="subhead">Interests</h2>
          <ul className="chips">
            {site.interests.map(interest => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="about-cta">
          <p className="display">Have something in mind?</p>
          <Link className="btn btn--primary" to="/contact">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
