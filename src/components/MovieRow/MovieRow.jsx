import { useRef, useState } from 'react';
import MovieCard from '../MovieCard/MovieCard';
import './MovieRow.css';

/**
 * MovieRow — horizontal scrolling row of MovieCards.
 * Shows a category title and left/right arrow buttons for navigation.
 */
export default function MovieRow({ title, movies = [], onCardClick }) {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Scroll the row by a fixed amount
  const scroll = (direction) => {
    const container = rowRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth * 0.75;
    const newPos =
      direction === 'left'
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;

    container.scrollTo({ left: newPos, behavior: 'smooth' });
  };

  // Update arrow visibility based on scroll position
  const handleScroll = () => {
    const container = rowRef.current;
    if (!container) return;
    setShowLeftArrow(container.scrollLeft > 20);
    setShowRightArrow(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 20
    );
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="movie-row">
      <h2 className="movie-row__title">{title}</h2>

      <div className="movie-row__wrapper">
        {/* Left arrow */}
        {showLeftArrow && (
          <button
            className="movie-row__arrow movie-row__arrow--left"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            ‹
          </button>
        )}

        {/* Scrollable card container */}
        <div
          className="movie-row__cards hide-scrollbar"
          ref={rowRef}
          onScroll={handleScroll}
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onCardClick={onCardClick}
            />
          ))}
        </div>

        {/* Right arrow */}
        {showRightArrow && (
          <button
            className="movie-row__arrow movie-row__arrow--right"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
          >
            ›
          </button>
        )}
      </div>
    </div>
  );
}
