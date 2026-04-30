import { useNavigate } from 'react-router-dom';
import { IMAGE_BASE } from '../../services/tmdb';
import { addToWatchHistory } from '../../utils/storage';
import './MovieModal.css';

/**
 * MovieModal — overlay modal showing movie details.
 * Rendered globally; visible when `movie` is not null.
 */
export default function MovieModal({ movie, onClose }) {
  const navigate = useNavigate();

  if (!movie) return null;

  const backdrop = movie.backdrop_path
    ? `${IMAGE_BASE}/w1280${movie.backdrop_path}`
    : null;

  const handlePlay = () => {
    addToWatchHistory(movie);
    onClose();
    navigate(`/watch/${movie.id}`);
  };

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content">
        {/* Close button */}
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Backdrop image */}
        <div className="modal-backdrop">
          {backdrop && <img src={backdrop} alt={movie.title} />}
          <div className="modal-backdrop__fade" />
        </div>

        {/* Info */}
        <div className="modal-info">
          <h2 className="modal-info__title">{movie.title}</h2>

          <div className="modal-info__meta">
            {movie.vote_average > 0 && (
              <span className="modal-info__rating">★ {movie.vote_average.toFixed(1)}</span>
            )}
            {movie.release_date && (
              <span className="modal-info__year">{movie.release_date.split('-')[0]}</span>
            )}
            {movie.original_language && (
              <span className="modal-info__lang">{movie.original_language.toUpperCase()}</span>
            )}
          </div>

          <p className="modal-info__overview">
            {movie.overview || 'No description available.'}
          </p>

          <div className="modal-info__actions">
            <button className="modal-btn modal-btn--play" onClick={handlePlay}>
              ▶ Play
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
