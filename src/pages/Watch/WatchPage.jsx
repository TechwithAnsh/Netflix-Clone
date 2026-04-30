import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import VideoPlayer from '../../components/VideoPlayer/VideoPlayer';
import MovieRow from '../../components/MovieRow/MovieRow';
import MovieModal from '../../components/MovieModal/MovieModal';
import Loader from '../../components/Loader/Loader';
import { getMovieDetails, getSimilar } from '../../services/tmdb';
import { addToWatchHistory } from '../../utils/storage';
import './WatchPage.css';

/**
 * WatchPage — video player page with movie details and similar movies.
 * Route: /watch/:id
 */
export default function WatchPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalMovie, setModalMovie] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    Promise.all([getMovieDetails(id), getSimilar(id)])
      .then(([movieData, similarData]) => {
        if (cancelled) return;
        setMovie(movieData);
        setSimilar(similarData);

        // Add to watch history
        addToWatchHistory({
          id: movieData.id,
          title: movieData.title,
          poster_path: movieData.poster_path,
          backdrop_path: movieData.backdrop_path,
        });
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // Scroll to top when movie changes
    window.scrollTo(0, 0);

    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="watch-page">
        <div className="watch-page__player-skeleton" />
        <Loader count={6} />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="watch-page">
        <div className="watch-page__error">
          <h2>Movie not found</h2>
          <Link to="/home" className="watch-page__back">← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="watch-page">
      {/* Video Player */}
      <div className="watch-page__player">
        <VideoPlayer movieId={movie.id} title={movie.title} />
      </div>

      {/* Movie Details */}
      <div className="watch-page__details">
        <div className="watch-page__meta">
          {movie.vote_average > 0 && (
            <span className="watch-page__rating">★ {movie.vote_average.toFixed(1)}</span>
          )}
          {movie.release_date && (
            <span className="watch-page__year">{movie.release_date.split('-')[0]}</span>
          )}
          {movie.runtime > 0 && (
            <span className="watch-page__runtime">{movie.runtime} min</span>
          )}
        </div>

        <p className="watch-page__overview">{movie.overview}</p>

        {/* Genres */}
        {movie.genres && movie.genres.length > 0 && (
          <div className="watch-page__genres">
            {movie.genres.map((g) => (
              <span key={g.id} className="watch-page__genre-tag">{g.name}</span>
            ))}
          </div>
        )}
      </div>

      {/* Similar Movies */}
      {similar.length > 0 && (
        <MovieRow
          title="More Like This"
          movies={similar}
          onCardClick={(m) => setModalMovie(m)}
        />
      )}

      <MovieModal movie={modalMovie} onClose={() => setModalMovie(null)} />
    </div>
  );
}
