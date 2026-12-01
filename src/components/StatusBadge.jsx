export default function StatusBadge({ status }) {
  const key = String(status).toLowerCase().replace(/\s+/g, '-')
  return (
    <span className={`badge badge--${key}`}>
      <i aria-hidden="true" />
      {status}
    </span>
  )
}
