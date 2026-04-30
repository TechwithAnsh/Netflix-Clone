import axios from 'axios';

// ===== TMDB API Configuration =====
const API_KEY = '3fd2be6f0c70a2a598f084ddfb75487c'; // Public demo key
const BASE_URL = 'https://api.themoviedb.org/3';

// Base URLs for images
export const IMAGE_BASE = 'https://image.tmdb.org/t/p';
export const BACKDROP_SIZE = 'original';
export const POSTER_SIZE = 'w500';

// Axios instance with default params
const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});

// ——— Fetch Functions ———

/** Get trending movies this week */
export const getTrending = () =>
  tmdb.get('/trending/movie/week').then((res) => res.data.results);

/** Get top rated movies */
export const getTopRated = () =>
  tmdb.get('/movie/top_rated').then((res) => res.data.results);

/** Get popular movies */
export const getPopular = () =>
  tmdb.get('/movie/popular').then((res) => res.data.results);

/** Get now-playing movies */
export const getNowPlaying = () =>
  tmdb.get('/movie/now_playing').then((res) => res.data.results);

/** Get upcoming movies */
export const getUpcoming = () =>
  tmdb.get('/movie/upcoming').then((res) => res.data.results);

/** Get movies by genre id */
export const getByGenre = (genreId) =>
  tmdb
    .get('/discover/movie', { params: { with_genres: genreId } })
    .then((res) => res.data.results);

/** Get single movie details */
export const getMovieDetails = (id) =>
  tmdb.get(`/movie/${id}`).then((res) => res.data);

/** Search movies */
export const searchMovies = (query) =>
  tmdb
    .get('/search/movie', { params: { query } })
    .then((res) => res.data.results);

/** Get movie videos (trailers, teasers, etc.) */
export const getMovieVideos = (id) =>
  tmdb.get(`/movie/${id}/videos`).then((res) => res.data.results);

/** Get similar movies */
export const getSimilar = (id) =>
  tmdb.get(`/movie/${id}/similar`).then((res) => res.data.results);

// Genre map for labels and filtering
export const GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 10749, name: 'Romance' },
  { id: 53, name: 'Thriller' },
  { id: 16, name: 'Animation' },
  { id: 99, name: 'Documentary' },
  { id: 12, name: 'Adventure' },
  { id: 14, name: 'Fantasy' },
  { id: 9648, name: 'Mystery' },
];

export default tmdb;
