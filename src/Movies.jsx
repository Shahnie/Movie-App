import React, { useContext, useEffect, useState } from 'react'
import axios, { } from 'axios'
import { Detail_Context } from './App'
import MovieCard from './MovieCard'



const Movies = ({ movielist, title }) => {
    console.log(movielist);

    const { submitSearch } = useContext(Detail_Context)
    const [movies, setmovies] = useState([]);
    useEffect(() => {
        axios.get(movielist).then((res) => setmovies(res.data.results)
        )
    }, [movielist]);
  
  
  //filter search
  const filteredMovies = movies.filter((item) =>
    item.title?.toLowerCase().includes(submitSearch.toLowerCase())
  );
  

    return (
        <div className='row'>
            <h1 style={{ textAlign: 'center' }}>{title}</h1>
            {filteredMovies.map((movie) => {
                return<MovieCard key={movie.id} movie={movie} />    
            })}

        </div>
    )
}

export default Movies