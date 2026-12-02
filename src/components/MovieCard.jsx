import { useState } from "react";
import StarRating from "./StarRating";

function MovieCard({ movie, onRemove, onRate, onSaveComment }) {
  const [draft, setDraft] = useState(movie.comment);
  const [isEditing, setIsEditing] = useState(movie.comment === "");

  function handleSave() {
    const text = draft.trim();
    if (text === "") return;
    onSaveComment(movie.id, text);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(movie.comment);
    setIsEditing(false);
  }

  return (
    <li className="movie-card">
      <div className="movie-header">
        <h2 className="movie-title">{movie.title}</h2>
        <button className="remove-btn" onClick={() => onRemove(movie.id)}>
          Remove
        </button>
      </div>

      <StarRating rating={movie.rating} onRate={(n) => onRate(movie.id, n)} />

      {movie.rating > 0 ? (
        <p className="rating-text">
          {"⭐".repeat(movie.rating)} {movie.rating}/5
        </p>
      ) : (
        <p className="rating-text unrated">Not rated yet</p>
      )}

      {isEditing ? (
        <>
          <textarea
            className="comment-input"
            placeholder="Write your review..."
            aria-label={`Review for ${movie.title}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="card-actions">
            <button
              className="btn"
              onClick={handleSave}
              disabled={draft.trim() === ""}
            >
              Save review
            </button>
            {movie.comment !== "" && (
              <button className="secondary-btn" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <p className="comment">“{movie.comment}”</p>
          <button className="secondary-btn" onClick={() => setIsEditing(true)}>
            Edit review
          </button>
        </>
      )}
    </li>
  );
}

export default MovieCard;