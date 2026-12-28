export default function Skeleton({ lines = 3 }) {
  return (
    <div className="skeleton-card" aria-busy="true" aria-label="Loading content">
      <div className="skeleton-head">
        <div className="skeleton-avatar" />
        <div className="skeleton-meta">
          <div className="skeleton-line" style={{ width: '38%' }} />
          <div className="skeleton-line" style={{ width: '24%', height: '10px' }} />
        </div>
      </div>
      {Array.from({ length: Math.max(1, lines - 1) }).map((_, index) => (
        <div
          key={index}
          className="skeleton-line"
          style={{ width: index === lines - 2 ? '68%' : '100%' }}
        />
      ))}
      {lines >= 4 ? <div className="skeleton-media" /> : null}
    </div>
  );
}
