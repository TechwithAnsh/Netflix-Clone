import { useState, useEffect } from 'react';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import MovieRow from '../../components/MovieRow/MovieRow';
import MovieModal from '../../components/MovieModal/MovieModal';
import Loader from '../../components/Loader/Loader';
import Footer from '../../components/Footer/Footer';
import { getTrending, getTopRated, getByGenre, getPopular } from '../../services/tmdb';
import { getWatchHistory } from '../../utils/storage';
import './HomePage.css';

/**
 * HomePage — main landing page after profile selection.
 * Shows a HeroBanner with a featured movie, plus multiple MovieRows
 * for different categories including Continue Watching.
 */
export default function HomePage() {
  const [featured, setFeatured] = useState(null);
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [action, setAction] = useState([]);
  const [comedy, setComedy] = useState([]);
  const [popular, setPopular] = useState([]);
  const [continueWatching, setContinueWatching] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalMovie, setModalMovie] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [trendingData, topRatedData, actionData, comedyData, popularData] =
          await Promise.all([
            getTrending(),
            getTopRated(),
            getByGenre(28),   // Action
            getByGenre(35),   // Comedy
            getPopular(),
          ]);

        setTrending(trendingData);
        setTopRated(topRatedData);
        setAction(actionData);
        setComedy(comedyData);
        setPopular(popularData);

        // Pick a random featured movie from trending
        if (trendingData.length > 0) {
          const randomIndex = Math.floor(Math.random() * Math.min(5, trendingData.length));
          setFeatured(trendingData[randomIndex]);
        }

        // Load Continue Watching from localStorage
        setContinueWatching(getWatchHistory());
      } catch (err) {
        console.error('Failed to fetch movies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const handleCardClick = (movie) => {
    setModalMovie(movie);
  };

  if (loading) {
    return (
      <div className="home-page">
        <Loader type="banner" />
        <div style={{ marginTop: '20px' }}>
          <Loader count={8} />
        </div>
        <Loader count={8} />
        <Loader count={8} />
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <HeroBanner movie={featured} onMoreInfo={handleCardClick} />

      {/* Movie Rows */}
      <div className="home-page__rows">
        {continueWatching.length > 0 && (
          <MovieRow
            title="Continue Watching"
            movies={continueWatching}
            onCardClick={handleCardClick}
          />
        )}

        <MovieRow
          title="Trending Now"
          movies={trending}
          onCardClick={handleCardClick}
        />

        <MovieRow
          title="Popular on Netflix"
          movies={popular}
          onCardClick={handleCardClick}
        />

        <MovieRow
          title="Top Rated"
          movies={topRated}
          onCardClick={handleCardClick}
        />

        <MovieRow
          title="Action Movies"
          movies={action}
          onCardClick={handleCardClick}
        />

        <MovieRow
          title="Comedy Movies"
          movies={comedy}
          onCardClick={handleCardClick}
        />
      </div>

      <Footer />

      {/* Movie Detail Modal */}
      <MovieModal movie={modalMovie} onClose={() => setModalMovie(null)} />
    </div>
  );
}
