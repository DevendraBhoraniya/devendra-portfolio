import { Fragment } from 'react'

// Split text is hidden from assistive tech, so the caller's heading needs an
// aria-label carrying the same words.
export default function SplitText({ text, className }) {
  const words = text.split(' ')

  return (
    <span className={className} aria-hidden="true">
      {words.map((word, w) => (
        <Fragment key={w}>
          {w > 0 ? ' ' : null}
          <span className="word">
            {Array.from(word).map((ch, i) => (
              <span className="char" key={i}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  )
}
