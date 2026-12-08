export const imageUrl = "https://image.tmdb.org/t/p/w500";
export const API_KEY = import.meta.env.VITE_TMDB_KEY;

const BASE = "https://api.themoviedb.org/3";

export const comedyMovies = `${BASE}/discover/movie?api_key=${API_KEY}&with_genres=35`;
export const latestMovies = `${BASE}/movie/now_playing?api_key=${API_KEY}`;
export const popularMovies =  `${BASE}/movie/popular?api_key=${API_KEY}`