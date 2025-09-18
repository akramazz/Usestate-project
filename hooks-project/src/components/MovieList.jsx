// src/components/MovieList.jsx
function MovieList({ movies }) {
  return (
    <div>
      {movies.map((movie) => (
        <div key={movie.id}>
          <h2>{movie.title}</h2>
          <p>{movie.description}</p>
          <p>⭐ {movie.rating}</p>
          <img src={movie.posterURL} alt={movie.title} width="150" />
        </div>
      ))}
    </div>
  );
}

export default MovieList;
