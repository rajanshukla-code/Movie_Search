import React from 'react'
import { useGlobalContext } from './Context'
import { MdLightMode, MdDarkMode } from "react-icons/md";
import { IoClose } from "react-icons/io5";

const Search = ({darkMode, setDarkMode}) => {
  const { query, setQuery, isError } = useGlobalContext();

  return (
    <section className='search-section'>
      <h2 className={darkMode ? "dark-mode" : "light-mode"}>Search Your Favorite Movie</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type='text'
          placeholder='Search here'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
         <IoClose onClick={() => setQuery('')}
         className='cross-icon'/>
        <span className='mode-icon'
        onClick={()=>setDarkMode(!darkMode)}>
          {darkMode ? <MdLightMode /> : <MdDarkMode />}
        </span>
      </form>

      <div className='card-error'>
        <p>{isError?.show && isError?.msg}</p>
      </div>
    </section>
  )
}

export default Search