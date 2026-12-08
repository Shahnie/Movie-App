import React, { useContext, useEffect } from 'react'
import { Detail_Context } from './App'
import { imageUrl } from './url';
import Rating from '@mui/material/Rating';
import { Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Details = ({ setpages }) => {
   const navigate = useNavigate()
   const { Detail } = useContext(Detail_Context);

  useEffect(() => {
    setpages(false);
    return () => {
      setpages(true)
    }
  }, [setpages])

  if (!Detail || !Detail.id) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <p>No movie selected.</p>
        <Link to="/popular">Browse movies</Link>
      </div>
    )
  }
  const title = Detail.title || Detail.name
  const originalTitle = Detail.original_title || Detail.original_name

  
  
  return (
    <div style={{ textAlign: "center", padding: '1.5rem 1rem',background: '#222', color: 'white' }}>
      <div style={{ textAlign: 'left', marginBottom: '1rem' }}>
        <Button variant="outline-light" onClick={() => navigate(-1)}>
          ← Back
        </Button>
      </div>

      {Detail.poster_path ? (
      <img src={imageUrl + Detail.poster_path} 
      style={{ maxHeight: '500px', maxWidth: '100%', objectFit: 'contain'}} alt="" />
      ) : null}

      <h2 className="mt-3">{Detail.title}</h2>
      <h5 className="mt-3">Original title:{Detail.original_title || Detail.original_name}</h5>

      <p style={{ maxWidth: '700px', margin: '1rem auto' }}>{Detail.overview}</p>

      <Rating
        value={(Detail.vote_average || 0) / 2}
         precision={0.5} readOnly />
      <h6>Rating: {Detail.vote_average?.toFixed(1)} / 10</h6>
      {Detail.release_date && <h6>Release date: {Detail.release_date}</h6>}
      <h6>Original Language:{Detail.original_language?.toUpperCase()}</h6>
      <h6>Popularity: {Math.round(Detail.popularity)}</h6>
    </div>
  )
}

export default Details