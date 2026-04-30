import './Loader.css';

/**
 * Loader — skeleton placeholder cards shown while data is loading.
 * Pass `count` prop to control how many skeleton cards appear.
 */
export default function Loader({ count = 6, type = 'card' }) {
  if (type === 'banner') {
    return (
      <div className="skeleton-banner">
        <div className="skeleton-banner__content">
          <div className="skeleton-line skeleton-line--title" />
          <div className="skeleton-line skeleton-line--text" />
          <div className="skeleton-line skeleton-line--text skeleton-line--short" />
          <div className="skeleton-line skeleton-line--btn" />
        </div>
      </div>
    );
  }

  return (
    <div className="skeleton-row">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-card__image" />
        </div>
      ))}
    </div>
  );
}
