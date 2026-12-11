import SplitText from '../components/SplitText'

const craft = [
  { title: 'Frontend first', body: 'React, Next.js, Tailwind and responsive layouts. Interfaces that load fast and hold together on a phone.' },
  { title: 'Design-aware', body: 'Figma, UI/UX and brand basics. I can take a design from a frame to a working build without losing the details.' },
  { title: 'Learning in public', body: 'Backend, Python and RAG are developing skills. The experiments are labelled as experiments, not client work.' },
]

export default function CraftScene({ sp }) {
  return (
    <section {...sp(2)} aria-label="What I do">
      <div className="scene-inner craft-scene">
        <p className="scene-kicker">
          <span className="scene-chapter">03</span>
          <span>~/craft</span>
        </p>
        <div className="craft-head">
          <p className="craft-small">I build</p>
          <h2 className="mega craft-word" aria-label="Interfaces.">
            <SplitText text="interfaces" />
            <SplitText className="craft-dot" text="." />
          </h2>
        </div>
        <div className="craft-body">
          <div className="craft-kit" aria-hidden="true">
            <div className="kit-card">
              <span className="kit-tag">Card / Default</span>
              <span className="kit-bar kit-bar--a" />
              <span className="kit-bar kit-bar--b" />
              <span className="kit-bar kit-bar--c" />
              <span className="kit-btn">Continue building</span>
            </div>
            <div className="kit-swatches">
              <i className="sw sw--clay" />
              <i className="sw sw--butter" />
              <i className="sw sw--sage" />
              <i className="sw sw--paper" />
              <i className="sw sw--ink" />
            </div>
          </div>
          <ul className="craft-list">
            {craft.map((item, index) => (
              <li key={item.title} className="craft-item">
                <span className="craft-index">0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="scene-caption">Tokens become components. Components become products. Products become something a team can keep building on.</p>
      </div>
    </section>
  )
}

// Craft segment: keyword fattens via --wg while scaling; swatches fly in and
// assemble, card pops beside the dimmed word; exit zooms the word out.
export function registerCraft({ tl, reveal, START, HANDOFF, sceneEls }) {
  reveal('.craft-small', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[2] + HANDOFF + 0.1)
  reveal('.craft-head .char', { opacity: 0, yPercent: 80 },
    { opacity: 1, yPercent: 0, stagger: 0.05, duration: 0.6, ease: 'back.out(1.7)' }, START[2] + HANDOFF)
  tl.fromTo('.craft-word', { '--wg': 1 },
    { '--wg': 1.16, duration: 1.1, ease: 'power3.out' }, START[2] + HANDOFF + 0.05)
  tl.fromTo('.kit-swatches i',
    { x: i => (i - 2) * 70, y: -36, scale: 0.4, autoAlpha: 0 },
    { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' },
    START[2] + HANDOFF + 1.15)
  tl.fromTo('.kit-card', { scale: 0.6, autoAlpha: 0, rotate: 4 },
    { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.5, ease: 'back.out(1.4)' }, START[2] + HANDOFF + 1.55)
  tl.to('.craft-word', { opacity: 0.25, duration: 0.5, ease: 'none' }, START[2] + HANDOFF + 1.55)
  reveal('.craft-item', { opacity: 0, y: 30 },
    { opacity: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'power3.out' }, START[2] + HANDOFF + 1.5)
  reveal('.craft-scene .scene-caption', { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[2] + HANDOFF + 1.7)
  tl.to(['.craft-kit', '.craft-small', '.craft-item', '.craft-scene .scene-caption'],
    { yPercent: -30, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, START[3] - 0.7)
    .to('.craft-word', { scale: 2.2, autoAlpha: 0, duration: 0.7, ease: 'power2.in', transformOrigin: 'left center' }, START[3] - 0.7)
    .set(sceneEls[2], { autoAlpha: 0 }, START[3])
}
