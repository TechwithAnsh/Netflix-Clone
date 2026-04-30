import { useNavigate } from 'react-router-dom';
import { IMAGE_BASE } from '../../services/tmdb';
import { addToWatchHistory } from '../../utils/storage';
import './HeroBanner.css';

/**
 * HeroBanner — full-width featured movie banner on the Home page.
 * Shows backdrop image, title, overview, Play and More Info buttons.
 */
export default function HeroBanner({ movie, onMoreInfo }) {
  const navigate = useNavigate();

  if (!movie) return null;

  const backdrop = movie.backdrop_path
    ? `${IMAGE_BASE}/original${movie.backdrop_path}`
    : null;

  const handlePlay = () => {
    // Save to Continue Watching and navigate to watch page
    addToWatchHistory(movie);
    navigate(`/watch/${movie.id}`);
  };

  return (
    <div className="hero-banner" style={{ backgroundImage: backdrop ? `url(${backdrop})` : 'none' }}>
      {/* Gradient overlays */}
      <div className="hero-banner__overlay" />
      <div className="hero-banner__bottom-fade" />

      {/* Content */}
      <div className="hero-banner__content">
        <h1 className="hero-banner__title">
          {movie.title || movie.name}
        </h1>
        <p className="hero-banner__overview">
          {movie.overview
            ? movie.overview.length > 200
              ? movie.overview.slice(0, 200) + '…'
              : movie.overview
            : 'No description available.'}
        </p>
        <div className="hero-banner__actions">
          <button className="hero-btn hero-btn--play" onClick={handlePlay}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,3 19,12 5,21" />
            </svg>
            Play
          </button>
          <button
            className="hero-btn hero-btn--info"
            onClick={() => onMoreInfo && onMoreInfo(movie)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            More Info
          </button>
        </div>

        {/* Rating badge */}
        {movie.vote_average > 0 && (
          <div className="hero-banner__rating">
            <span className="rating-star">★</span>
            <span>{movie.vote_average.toFixed(1)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
