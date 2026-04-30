import { useState, useEffect } from 'react';
import MovieCard from '../../components/MovieCard/MovieCard';
import MovieModal from '../../components/MovieModal/MovieModal';
import Loader from '../../components/Loader/Loader';
import { searchMovies } from '../../services/tmdb';
import './SearchPage.css';

/**
 * SearchPage — search movies with a debounced text input.
 */
export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [modalMovie, setModalMovie] = useState(null);

  // Debounce the query by 500ms
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Fetch results when debounced query changes
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setSearched(true);

    searchMovies(debouncedQuery)
      .then((data) => {
        if (!cancelled) setResults(data || []);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [debouncedQuery]);

  return (
    <div className="search-page">
      <div className="search-page__header">
        <h1 className="search-page__title">Search</h1>

        <div className="search-page__input-wrapper">
          <svg className="search-page__icon" width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-page__input"
            placeholder="Search for movies, shows..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button className="search-page__clear" onClick={() => setQuery('')}>
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="search-page__content">
        {loading ? (
          <Loader count={12} />
        ) : results.length > 0 ? (
          <div className="search-page__grid">
            {results.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onCardClick={() => setModalMovie(movie)}
              />
            ))}
          </div>
        ) : searched ? (
          <div className="search-page__empty">
            <p>No results found for "<strong>{debouncedQuery}</strong>"</p>
          </div>
        ) : (
          <div className="search-page__empty">
            <p>Start typing to search for movies...</p>
          </div>
        )}
      </div>

      <MovieModal movie={modalMovie} onClose={() => setModalMovie(null)} />
    </div>
  );
}
