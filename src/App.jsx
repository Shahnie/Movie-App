import React, { createContext, useEffect, useState } from 'react'
import Header from './Header'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes,Navigate } from 'react-router-dom'
import './App.css';
import Movies from './Movies';
import { comedyMovies, latestMovies, popularMovies } from './url';
import Banner from './Banner';
import Details from './Details';
import Favorites from './Favorites';

const Detail_Context = createContext();


const App = () => {

  const [favorites, setFavorites] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("favorites")) || []
  } catch {
    return []
  }
})
useEffect(() => {
  try {
    localStorage.setItem("favorites", JSON.stringify(favorites))
  } catch {}
}, [favorites])

const toggleFavorite = (movie) => {
  setFavorites((prev) =>
    prev.some((m) => m.id === movie.id)
      ? prev.filter((m) => m.id !== movie.id)
      : [...prev, movie]
  )
}
  
  const [Detail, setDetailState] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("detail")) || {}
  } catch {
    return {}
  }
})

const setDetail = (movie) => {
  setDetailState(movie)
  try {
    localStorage.setItem("detail", JSON.stringify(movie))
  } catch {}
}

  const [pages, setpages] = useState(true)
  const [search, setsearch] = useState("")
  const [submitSearch, setSubmitSearch] = useState("");



  return (
    <div>
      <Detail_Context.Provider value={{ Detail, setDetail,search,setsearch,
        setSubmitSearch,submitSearch,favorites, toggleFavorite }}>
        <BrowserRouter>
          {pages ? (
            <>
              <Header />
              <Banner />
            </>
          ) : null}
          <Routes>
            <Route path="/" element={<Navigate to="/popular" replace />} />
            <Route path="/latest" element={<Movies movielist={latestMovies} title="Latest Movies" />} />
            <Route path="/popular" element={<Movies movielist={popularMovies} title="Popular Movies" />} />
            <Route path="/comedy" element={<Movies movielist={comedyMovies} title="Comedy Movies" />} />
            <Route path="/details" element={<Details setpages={setpages} />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </BrowserRouter>
      </Detail_Context.Provider>

    </div>
  )
}

export default App
export { Detail_Context }
