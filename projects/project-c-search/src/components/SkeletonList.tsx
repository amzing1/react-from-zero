const SKELETON_ITEMS = [0, 1, 2]

export function SkeletonList() {
  return (
    <div className="skeleton-list" role="status" aria-live="polite">
      <span className="sr-only">正在搜索用户…</span>
      {SKELETON_ITEMS.map((item) => (
        <div className="skeleton-card" key={item} aria-hidden="true">
          <div className="skeleton skeleton-card__avatar" />
          <div className="skeleton-card__lines">
            <div className="skeleton skeleton--title" />
            <div className="skeleton skeleton--meta" />
            <div className="skeleton skeleton--tag" />
          </div>
        </div>
      ))}
    </div>
  )
}
