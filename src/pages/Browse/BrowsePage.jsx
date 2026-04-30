import { useState, useEffect } from 'react';
import MovieCard from '../../components/MovieCard/MovieCard';
import MovieModal from '../../components/MovieModal/MovieModal';
import Loader from '../../components/Loader/Loader';
import Footer from '../../components/Footer/Footer';
import { getByGenre, GENRES } from '../../services/tmdb';
import './BrowsePage.css';

/**
 * BrowsePage — filter movies by genre using tab buttons.
 * Displays a responsive grid of MovieCards.
 */
export default function BrowsePage() {
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalMovie, setModalMovie] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    getByGenre(selectedGenre.id)
      .then((data) => {
        if (!cancelled) setMovies(data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [selectedGenre]);

  return (
    <div className="browse-page">
      <div className="browse-page__header">
        <h1 className="browse-page__title">Browse by Genre</h1>

        {/* Genre tabs */}
        <div className="browse-page__tabs hide-scrollbar">
          {GENRES.map((genre) => (
            <button
              key={genre.id}
              className={`browse-tab ${selectedGenre.id === genre.id ? 'browse-tab--active' : ''}`}
              onClick={() => setSelectedGenre(genre)}
            >
              {genre.name}
            </button>
          ))}
        </div>
      </div>

      {/* Movie grid */}
      <div className="browse-page__content">
        {loading ? (
          <div className="browse-page__loader">
            <Loader count={12} />
          </div>
        ) : movies.length === 0 ? (
          <p className="browse-page__empty">No movies found for this genre.</p>
        ) : (
          <div className="browse-page__grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onCardClick={() => setModalMovie(movie)}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
      <MovieModal movie={modalMovie} onClose={() => setModalMovie(null)} />
    </div>
  );
}
