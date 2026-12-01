export default function SectionHeader({ index, title, note, action, level: Heading = 'h2' }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">
          {index} <span aria-hidden="true">/</span> {title}
        </p>
        <Heading className="section-title">{title}</Heading>
        {note && <p className="section-note">{note}</p>}
      </div>
      {action && <div className="section-action">{action}</div>}
    </div>
  )
}
