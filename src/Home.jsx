import React from 'react'
import Movie from './Movie'
import Search from './Search'

const Home = ({darkMode, setDarkMode}) => {
  return (
    <>
      <Search darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Movie />
    </>
  )
}

export default Home