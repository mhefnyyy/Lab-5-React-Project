function StarRating({ rating, onRate }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={n <= rating ? "star filled" : "star"}
          aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onRate(n === rating ? 0 : n)}
        >
          ⭐
        </button>
      ))}
    </div>
  );
}

export default StarRating;