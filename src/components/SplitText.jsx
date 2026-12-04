import { Fragment } from 'react'

// Split text is hidden from assistive tech, so the caller's heading needs an
// aria-label carrying the same words.
// Preserves whitespace by splitting on space boundaries (including multiple spaces).
export default function SplitText({ text, className }) {
  const parts = text.split(/(\s+)/)

  return (
    <span className={className} aria-hidden="true">
      {parts.map((part, i) => (
        <Fragment key={i}>
          {/^\s+$/.test(part) ? (
            <span className="word whitespace">{part}</span>
          ) : (
            <span className="word">
              {Array.from(part).map((ch, ci) => (
                <span className="char" key={ci}>
                  {ch}
                </span>
              ))}
            </span>
          )}
        </Fragment>
      ))}
    </span>
  )
}
