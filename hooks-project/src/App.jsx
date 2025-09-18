import { useState } from "react";
import { moviesData } from "./data/movies";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState(moviesData);

  console.log("Movies:", movies); // 👈 test

  return (
    <div>
      <h1>Mes films 🎬</h1>
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
