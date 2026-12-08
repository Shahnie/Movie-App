import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { popularMovies, imageUrl } from './url'

const Banner = () => {

  const [banner, setbanner] = useState([]);
  useEffect(() => {
    axios.get(popularMovies).then((res) => {
      const movies= res.data.results.filter((m) => m.backdrop_path);
      if (movies.length > 0) {
      const randomIndex = Math.floor(Math.random() * movies.length);
        setbanner(movies[randomIndex]);
      }
  })
  .catch(() => setbanner(null));
    

  }, []);
  console.log(banner);
  const image = imageUrl + banner.poster_path;
  if (!banner) {
    return <div style={{ height: '400px', background: '#222' }} />;
  }




  return (
    <div style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)),
      url(${image+ banner.backdrop_path})`, 
    height: '400px', width: '100%', 
    backgroundRepeat: 'no-repeat', 
    backgroundPosition: 'center', 
    backgroundSize: 'cover', display: 'flex', 
    justifyContent: 'center', textAlign: 'center', 
    alignItems: 'center', color: 'white', padding: '0 1rem' }}>

      <div style={{ maxWidth: '700px' }}>
        <h2>{banner.title || banner.name}</h2>
        <p>
          {banner.overview && banner.overview.length > 400
            ? banner.overview.slice(0, 400) + "..."
            : banner.overview}
        </p>
      </div>








    </div>
  )
}

export default Banner