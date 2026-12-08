import React, { useContext } from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { Detail_Context } from './App'
import { imageUrl } from './url'

const MovieCard = ({ movie }) => {
    const { favorites, toggleFavorite, setDetail } = useContext(Detail_Context)

    const isFavorite = favorites.some((m) => m.id === movie.id)
    const title = movie.title || movie.name
    console.log(movie);
    


    return (
        <Card className="card" style={{ position: 'relative' }} onClick={() => setDetail(movie)}>
            <button
                type="button"
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(movie)
                }}
                style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 2,
                    width: 36,
                    height: 36,
                    border: 'none',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.6)',
                    color: isFavorite ? '#e63946' : 'white',
                    cursor: 'pointer',
                }}
            >
                {isFavorite ? <FaHeart /> : <FaRegHeart />}
            </button>
            <Link style={{ textDecoration: "none", color: "white" }} to="/details">
                {movie.poster_path ? (
                    <Card.Img variant="top" src={imageUrl + movie.poster_path} style={{ height: "250px" }} />
                ) : (
                    <div style={{ height: "250px", background: "#333" }} />
                )}
                <Card.Body>
                    <Card.Title>{title}</Card.Title>
                    <Card.Text>{movie.overview}</Card.Text>
                </Card.Body>
            </Link>
        </Card>
    )
}

export default MovieCard