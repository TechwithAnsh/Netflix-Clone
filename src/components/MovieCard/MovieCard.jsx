import { IMAGE_BASE } from '../../services/tmdb';
import './MovieCard.css';

/**
 * MovieCard — individual movie poster with hover effect.
 * On click it fires the onCardClick callback (to open modal or navigate).
 */
export default function MovieCard({ movie, onCardClick }) {
  if (!movie) return null;

  const poster = movie.poster_path
    ? `${IMAGE_BASE}/w500${movie.poster_path}`
    : null;

  return (
    <div
      className="movie-card"
      onClick={() => onCardClick && onCardClick(movie)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onCardClick && onCardClick(movie)}
    >
      <div className="movie-card__image-wrapper">
        {poster ? (
          <img
            src={poster}
            alt={movie.title || 'Movie'}
            className="movie-card__image"
            loading="lazy"
          />
        ) : (
          <div className="movie-card__placeholder">
            <span>🎬</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="movie-card__overlay">
          <div className="movie-card__info">
            <h4 className="movie-card__title">{movie.title}</h4>
            {movie.vote_average > 0 && (
              <span className="movie-card__rating">
                ★ {movie.vote_average.toFixed(1)}
              </span>
            )}
          </div>
          <div className="movie-card__play-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </div>
        </div>
      </div>

      {/* Progress bar for Continue Watching */}
      {movie.progress > 0 && (
        <div className="movie-card__progress-bar">
          <div
            className="movie-card__progress-fill"
            style={{ width: `${movie.progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
