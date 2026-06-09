import React from "react";
import { useGlobalContext } from "./Context";
import { NavLink } from "react-router-dom";

const Movie = () => {
  const { movie, isLoading } = useGlobalContext();

  if (isLoading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <section>
      <div className="container grid">
        {movie.length > 0 ? (
          movie.map((currMovie) => {
            const { imdbID, Title, Poster } = currMovie;

            const movieName =
              Title?.length > 12 ? Title.substring(0, 12) + "..." : Title;

            return (
              <NavLink to={`/movie/${imdbID}`} key={imdbID} className="card">
                <div className="card-info">
                  <h2>{movieName}</h2>
                  <img
                    src={Poster !== "N/A" ? Poster : ""}
                    className="img"
                    alt={Title}
                  />
                </div>
              </NavLink>
            );
          })
        ) : (
          <h2 className="error-msg">No movies found</h2>
        )}
      </div>
    </section>
  );
};

export default Movie;