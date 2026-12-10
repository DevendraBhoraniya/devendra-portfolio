// Split text is hidden from assistive tech, so the caller's heading needs an
// aria-label carrying the same words.
//
// Spaces are emitted as plain text nodes between the word blocks. A whitespace
// span inside an inline-block collapses to zero width, which used to glue the
// words together ("Awebsitesshould") and removed every line-break opportunity.
export default function SplitText({ text, className, amp = false }) {
  const parts = text.split(/(\s+)/)

  return (
    <span className={className} aria-hidden="true">
      {parts.map((part, i) => {
        if (/^\s+$/.test(part)) return part
        return (
          <span className="word" key={i}>
            {Array.from(part).map((ch, ci) => (
              <span className={amp && ci % 6 === 3 ? 'char char--amp' : 'char'} key={ci}>
                {ch}
              </span>
            ))}
          </span>
        )
      })}
    </span>
  )
}
