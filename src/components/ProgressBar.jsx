import './ProgressBar.css'

export default function ProgressBar({ value = 0, label, size = 'md', showLabel = true }) {
  const clamped = Math.max(0, Math.min(100, value))
  const colorClass = clamped === 100 ? 'pb-fill--done' : 'pb-fill--default'

  return (
    <div className={`pb pb--${size}`}>
      {showLabel && (
        <div className="pb-header">
          <span className="pb-label">{label || 'Progress'}</span>
          <span className={`pb-pct ${clamped === 100 ? 'pb-pct--done' : ''}`}>{clamped}%</span>
        </div>
      )}
      <div
        className="pb-track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || `${clamped}% complete`}
      >
        <div className={`pb-fill ${colorClass}`} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  )
}
