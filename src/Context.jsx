import React, { useContext, useEffect, useState } from "react";

const AppContext = React.createContext();

const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}`;

const AppProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [movie, setMovie] = useState([]);
  const [isError, setIsError] = useState({ show: false, msg: "" });
  const [query, setQuery] = useState("batman");

  const getMovies = async (url) => {
    setIsLoading(true);

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "True" && data.Search) {
        setMovie(data.Search);
        setIsError({ show: false, msg: "" });
      } else {
        setMovie([]);
        setIsError({
          show: true,
          msg: data.Error || "No movies found",
        });
      }
    } catch (error) {
      setIsError({
        show: true,
        msg: "Something went wrong",
      });
    }

    setIsLoading(false);
  };

  useEffect(() => {
    const timeOut = setTimeout(() => {
      getMovies(`${API_URL}&s=${query}`);
    }, 500);

    return () => clearTimeout(timeOut);
  }, [query]);

  return (
    <AppContext.Provider value={{ movie, isLoading, isError, query, setQuery }}>
      {children}
    </AppContext.Provider>
  );
};

const useGlobalContext = () => useContext(AppContext);

export { AppProvider, useGlobalContext };