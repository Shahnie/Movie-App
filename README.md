# Movie Hub

A React web app for discovering movies. Browse popular, latest and comedy movies, search by title, open a details page for any movie, and save your favorites. Movie data comes from [The Movie Database (TMDB)](https://www.themoviedb.org/) API.

**Live demo:** https://movieapp-sn.vercel.app/



## Features

- Three categories: Popular, Latest (now playing in cinemas) and Comedy
- Random banner with a featured popular movie
- Search by title (type and press Enter)
- Details page with poster, overview, rating, release date and language
- Favorites: tap the heart on any movie to save it, and view all saved movies on the Favorites page
- Favorites and the selected movie are stored in localStorage, so they survive a page refresh
- Loading spinner and error messages when the API is slow or fails
- Placeholders for movies with no poster
- Responsive layout with a collapsing menu on mobile

## Tech Stack

- React (Vite)
- React Router for navigation
- Context API for shared state
- Axios for API requests
- React Bootstrap for the layout and components
- MUI, for the star rating
- React Icons
- TMDB API

## Getting Started

1. Clone the repository and open the project folder:

```bash
git clone https://github.com/Shahnie/Movie-App
npm install
```

2. Get a free API key from [TMDB](https://www.themoviedb.org/settings/api).

3. Create a file named `.env` in the project root and add your key:

```
VITE_TMDB_KEY=your_api_key_here
```

4. Start the app:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## How It Works

- Each category page fetches its list from a different TMDB endpoint (`/movie/popular`, `/movie/now_playing` and a comedy-genre discover request).
- The search box filters the movies already loaded on the current page.
- The selected movie and the favorites list live in a shared Context, and are copied to localStorage so they persist after a refresh.
- The API key is read from an environment variable and is not stored in the code. Because this is a front-end app, the key can still be seen in the browser's network requests, which is normal for TMDB keys.

## What I Learned

- Fetching data from a REST API with Axios and handling loading and error states
- Sharing state across components with the Context API
- Routing with React Router, and keeping state across refreshes with localStorage
- Building a reusable component (the movie card) used on two pages
- Keeping API keys out of source code with environment variables
- Deploying a React app on Vercel

## Future Improvements

- Trailer button using TMDB's videos endpoint
- Pagination or infinite scroll
- Genre filters
- User accounts with favorites saved on a server

## Author

Shaniya N V | [LinkedIn](https://www.linkedin.com/in/-shaniya)
