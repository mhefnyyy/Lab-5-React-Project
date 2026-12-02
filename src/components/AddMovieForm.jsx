import { useState } from "react";

function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = title.trim();
    if (trimmed === "") return;

    onAdd(trimmed);
    setTitle("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Movie title, e.g. Interstellar"
        aria-label="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" className="btn">
        Add movie
      </button>
    </form>
  );
}

export default AddMovieForm;