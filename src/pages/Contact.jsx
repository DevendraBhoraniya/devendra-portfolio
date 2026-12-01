import { Link } from 'react-router-dom'
import { site } from '../content/site'
import CopyEmail from '../components/CopyEmail'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'

export default function Contact() {
  usePageMeta('Contact', 'Contact Devendra for freelance frontend work and junior roles.')
  return (
    <section className="page section">
      <div className="container contact-page">
        <Reveal>
          <SectionHeader index="05" title="Contact" />
          <h1 className="display contact-title">Let's build something useful.</h1>
          <p className="contact-lead">
            I can help with responsive business websites, landing pages, redesigns, React and Next.js frontend
            work, and small AI-assisted features with scope agreed up front.
          </p>
        </Reveal>

        <Reveal delay={60}>
          <CopyEmail large />
          <div className="contact-links">
            {site.links.github && (
              <a href={site.links.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            )}
            {site.links.linkedin && (
              <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            )}
            {site.links.resume && (
              <a href={site.links.resume} target="_blank" rel="noreferrer">
                Resume ↗
              </a>
            )}
            <span>{site.location}</span>
          </div>
          <p className="contact-note">
            I usually reply within two working days. {site.availability}.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="subhead">What I can help with</h2>
          <ul className="service-list">
            {site.services.map(service => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          <p className="section-note">
            Not sure where your project fits? Send a note anyway. See <Link to="/work">work</Link> or{' '}
            <Link to="/about">about</Link> first.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
