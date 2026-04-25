import './Loader.css'

export default function Loader({ message = 'Loading...' }) {
  return (
    <div className="loader" role="status" aria-live="polite" aria-label={message}>
      <div className="loader-spinner" aria-hidden="true" />
      <p className="loader-msg">{message}</p>
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-hero" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-tag" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line" />
      </div>
    </div>
  )
}
