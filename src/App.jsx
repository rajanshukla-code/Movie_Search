import React, { useEffect, useState } from 'react'
import Home from './Home'
import { Routes, Route } from 'react-router-dom'
import MoviePage from './MoviePage'
import Error from './Error'
import './App.css'

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if(darkMode) {
      document.body.classList.add('dark')
    }
    else {
      document.body.classList.remove('dark')
    }
  },[darkMode])
  return (
    <Routes>
      <Route path='/' element={<Home darkMode={darkMode} setDarkMode={setDarkMode}/>} />
      <Route path='/movie/:id' element={<MoviePage />} />
      <Route path='*' element={<Error />} />
    </Routes>
  )
}

export default App