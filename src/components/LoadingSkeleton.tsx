export const LoadingSkeleton = () => (
  <div className="skeleton-grid">
    {Array.from({ length: 6 }, (_, i) => (
      <div key={i} className="card skeleton" />
    ))}
  </div>
);
