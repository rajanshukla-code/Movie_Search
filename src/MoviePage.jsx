import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import './MoviePage.css'

const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}`;

const MoviePage = () => {
  const { id } = useParams();

  const [isLoading, setIsLoading] = useState(true);
  const [movie, setMovie] = useState({});

  const getMovie = async (url) => {
    setIsLoading(true);

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "True") {
        setMovie(data);
      }
    } catch (error) {
      console.log(error);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    const timeOut = setTimeout(() => {
      getMovie(`${API_URL}&i=${id}`);
    }, 500);

    return () => clearTimeout(timeOut);
  }, [id]);

  if (isLoading) {
    return (
      <div className="movie-section">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <section className="movie-section">
      <div className="movie-card">
        <figure>
          <img src={movie.Poster} alt={movie.Title} />
        </figure>

        <div className="card-content">
          <h2>{movie.Title}</h2>
          <p>{movie.Year}</p>
          <p>{movie.Genre}</p>
          <p>{movie.Director}</p>
          <p>{movie.Plot}</p>
          <br />
           <button><a href="/">Go To Back</a></button>
        </div>
      </div>
    </section>
  );
};

export default MoviePage;