import { Link } from 'react-router-dom'
import { site } from '../content/site'
import SplitText from '../components/SplitText'
import CopyEmail from '../components/CopyEmail'
import Character from '../components/Character'

export default function ContactScene({ sp }) {
  return (
    <section {...sp(8)} aria-label="Contact">
      <div className="scene-inner contact-scene">
        <div className="contact-orbit" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className="scene-kicker">
          <span className="scene-chapter">09</span>
          <span>~/contact</span>
        </p>
        <h2 className="contact-mega" aria-label="Let's talk.">
          <SplitText text="Let's " />
          <SplitText className="contact-talk" text="talk." />
        </h2>
        <div className="contact-body">
          <div>
            <p className="contact-lede">Open to freelance projects and junior frontend roles. If you have a website that needs to work, or a product that needs a frontend, send a note.</p>
            <CopyEmail large />
            <div className="contact-links">
              {site.links.github && <a href={site.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
              {site.links.linkedin && <a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
              {site.links.resume && <a href={site.links.resume} target="_blank" rel="noreferrer">Resume ↗</a>}
              <Link to="/contact">More ways to reach me →</Link>
            </div>
            <div className="contact-cta">
              <h3 className="contact-cta-title">GET IN TOUCH</h3>
              <p className="contact-cta-sub">Let's build something useful.</p>
            </div>
          </div>
          <div className="contact-aside">
            <Character pose="point" className="contact-character" />
            <div className="contact-terminal" aria-hidden="true">
              <span className="contact-terminal-bar">
                <i /><i /><i />
                <span>devendra.os</span>
              </span>
              <p><b>~ %</b> ./say-hello</p>
              <p className="contact-terminal-note">Thanks for scrolling.<br />The portal is open.</p>
              <span className="contact-terminal-cursor" />
            </div>
            <p>{site.location}</p>
            <p>{site.availability}</p>
            <p className="contact-built">Designed and built by Devendra.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact segment: headline lands, character pops, tunnel returns behind.
export function registerContact({ tl, reveal, START, HANDOFF }) {
  reveal('.contact-mega .char', { opacity: 0, yPercent: 100 },
    { opacity: 1, yPercent: 0, stagger: 0.06, duration: 0.8, ease: 'back.out(1.7)' }, START[8] + HANDOFF)
  reveal('.contact-character', { opacity: 0, scale: 0.6, rotate: -20 },
    { opacity: 1, scale: 1, rotate: 0, duration: 0.45, ease: 'back.out(2)' }, START[8] + HANDOFF + 1.4)
  reveal('.contact-lede', { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[8] + HANDOFF + 1.5)
  reveal('.contact-aside', { opacity: 0, x: 20 },
    { opacity: 1, x: 0, duration: 0.45, ease: 'none' }, START[8] + HANDOFF + 1.65)
  reveal('.contact-terminal p, .contact-terminal-bar', { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, START[8] + HANDOFF + 1.7)
  reveal('.contact-links a', { opacity: 0, x: -16 },
    { opacity: 1, x: 0, stagger: 0.08, duration: 0.4, ease: 'none' }, START[8] + HANDOFF + 1.85)
  reveal('.contact-cta', { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.45, ease: 'none' }, START[8] + HANDOFF + 2.0)
  tl.fromTo('.tunnel', { scale: 9, autoAlpha: 0 },
    { scale: 1.2, autoAlpha: 1, duration: 0.9, ease: 'power2.out', immediateRender: false }, START[8])
    .to('.tunnel', { scale: 0.42, autoAlpha: 0, duration: 0.5, ease: 'none' }, START[8] + 0.9)
}
