import React, { useContext } from 'react'
import MovieCard from './MovieCard'
import { Detail_Context } from './App'
import { Link } from 'react-router-dom'

const Favorites = () => {
    const { favorites } = useContext(Detail_Context)
  return (
     <div className="row">
      <h1 style={{ textAlign: 'center' }}>My Favorites</h1>

      {favorites.length === 0 && (
        <p style={{ textAlign: 'center' }}>
          No favorites yet. Tap the heart on a movie to save it, or <Link to="/popular">browse movies</Link>.
        </p>
      )}
      {favorites.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    
     </div>
  )
}

export default Favorites