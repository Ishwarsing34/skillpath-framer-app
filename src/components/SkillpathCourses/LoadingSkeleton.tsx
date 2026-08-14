export const LoadingSkeleton = () => {
  return (
    <div className="sp-grid">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="sp-card sp-skeleton-card"
        >
          <div className="sp-skeleton-pill"></div>

          <div className="sp-skeleton-title"></div>

          <div className="sp-skeleton-line"></div>

          <div className="sp-skeleton-line short"></div>

          <div className="sp-skeleton-footer">
            <div className="sp-skeleton-price"></div>
            <div className="sp-skeleton-btn"></div>
          </div>
        </div>
      ))}
    </div>
  );
};