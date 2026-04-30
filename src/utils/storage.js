// ===== localStorage Helpers =====

/**
 * Save the selected profile to localStorage
 */
export const saveProfile = (profile) => {
  localStorage.setItem('netflix_profile', JSON.stringify(profile));
};

/**
 * Load the selected profile from localStorage
 */
export const loadProfile = () => {
  try {
    const data = localStorage.getItem('netflix_profile');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

/**
 * Clear the stored profile
 */
export const clearProfile = () => {
  localStorage.removeItem('netflix_profile');
};

// ——— Watch History (Continue Watching) ———

const HISTORY_KEY = 'netflix_watch_history';

/**
 * Get the full watch-history array from localStorage
 */
export const getWatchHistory = () => {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

/**
 * Add or update a movie in watch history.
 * Stores { id, title, poster_path, backdrop_path, progress, lastWatched }
 */
export const addToWatchHistory = (movie) => {
  const history = getWatchHistory();
  const existing = history.findIndex((m) => m.id === movie.id);

  const entry = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    progress: movie.progress || 0,
    lastWatched: Date.now(),
  };

  if (existing !== -1) {
    history[existing] = { ...history[existing], ...entry };
  } else {
    history.unshift(entry);
  }

  // Keep only the latest 20
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
};

/**
 * Update playback progress for a specific movie (0–100)
 */
export const updateWatchProgress = (movieId, progress) => {
  const history = getWatchHistory();
  const updated = history.map((m) =>
    m.id === movieId ? { ...m, progress, lastWatched: Date.now() } : m
  );
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
};

/**
 * Get progress for a single movie
 */
export const getMovieProgress = (movieId) => {
  const history = getWatchHistory();
  const item = history.find((m) => m.id === movieId);
  return item ? item.progress : 0;
};
