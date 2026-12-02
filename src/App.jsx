import { useState } from "react";
import AddMovieForm from "./components/AddMovieForm";
import MovieCard from "./components/MovieCard";
import "./App.css";

// App owns the movies list, because every other component needs to read or
// change it (lifting state up). Children get data as props and call the
// handler functions below to ask App for changes.
function App() {
  // One movie looks like: { id, title, rating (0-5), comment }
  const [movies, setMovies] = useState([]);

  // ADD: build a NEW array = old movies + the new one
  function addMovie(title) {
    const newMovie = {
      id: crypto.randomUUID(),
      title: title,
      rating: 0,
      comment: "",
    };
    setMovies([...movies, newMovie]);
  }

  // REMOVE: keep every movie except the one with this id
  function removeMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  // UPDATE ONE: copy the matching movie with a new rating, keep the rest
  function rateMovie(id, rating) {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, rating: rating } : movie
      )
    );
  }

  // UPDATE ONE: same pattern, but for the comment
  function saveComment(id, comment) {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, comment: comment } : movie
      )
    );
  }

  return (
    <div className="app">
      <h1 className="app-title">🎬 Movie Watch List</h1>
      <p className="subtitle">Movies I've watched and how I rated them</p>

      <AddMovieForm onAdd={addMovie} />

      {movies.length === 0 ? (
        <p className="empty">No movies yet. Add the first one you watched!</p>
      ) : (
        <ul className="movie-list">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onRemove={removeMovie}
              onRate={rateMovie}
              onSaveComment={saveComment}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
