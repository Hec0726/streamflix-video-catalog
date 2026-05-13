export default function FilterBar({ activeType, genre, genres, onTypeChange, onGenreChange }) {
  const typeFilters = [
    { label: "All videos", value: "all" },
    { label: "Movies only", value: "movie" },
    { label: "Series only", value: "series" },
  ];

  return (
    <section className="filter-bar" aria-label="Catalog filters">
      <div className="segmented-control">
        {typeFilters.map((filter) => (
          <button
            className={activeType === filter.value ? "active" : ""}
            key={filter.value}
            onClick={() => onTypeChange(filter.value)}
            type="button"
          >
            {filter.label}
          </button>
        ))}
      </div>

      <label className="genre-select">
        <span>Genre</span>
        <select value={genre} onChange={(event) => onGenreChange(event.target.value)}>
          {genres.map((genreName) => (
            <option key={genreName} value={genreName}>
              {genreName}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}
