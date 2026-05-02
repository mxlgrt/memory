import React from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import { useQuery } from "@tanstack/react-query";

const API_KEY = import.meta.env.MOVIE_API_KEY;

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["movies"],
    queryFn: () =>
      fetch(
        "https://api.themoviedb.org/3/movie/popular?api_key=d12f8f71f0c8287dfb33b643353d0f36&language=en-US&page=1",
      ).then((res) => res.json()),
  });
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  console.log(data);
  return (
    <div>
      <h1 className="text-white font-bold text-center text-3xl mt-5">
        Movie App
      </h1>
      <div className="flex items-center justify-center gap-4 mt-5 text-white">
        <button className="text-xl cursor-pointer underline-offset-4 underline">
          Search / Popular
        </button>
        <button className="cursor-pointer text-[#848E9B] hover:text-white">
          Favorites(0)
        </button>
      </div>
      <div className="flex items-center justify-center mt-5">
        <SearchBar />
      </div>
      <div className="flex flex-wrap gap-5 m-10">
        {data.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;
