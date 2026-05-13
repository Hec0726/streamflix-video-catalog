import { useMemo, useState } from "react";
import EpisodeList from "../components/EpisodeList.jsx";
import FilterBar from "../components/FilterBar.jsx";
import Header from "../components/Header.jsx";
import Reports from "../components/Reports.jsx";
import VideoGrid from "../components/VideoGrid.jsx";
import { getGenres } from "../utils/videoUtils.js";

export default function HomePage({ movies, series }) {
  const [activeType, setActiveType] = useState("all");
  const [selectedGenre, setSelectedGenre] = useState("All genres");
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Add a type label once so cards and reports can treat movies and series together.
  const movieVideos = useMemo(() => movies.map((movie) => ({ ...movie, type: "Movie" })), [movies]);
  const seriesVideos = useMemo(() => series.map((show) => ({ ...show, type: "Series" })), [series]);
  const allVideos = useMemo(() => [...movieVideos, ...seriesVideos], [movieVideos, seriesVideos]);
  const genres = useMemo(() => getGenres(allVideos), [allVideos]);

  const filteredVideos = allVideos.filter((video) => {
    const matchesType = activeType === "all" || video.type.toLowerCase() === activeType;
    const matchesGenre = selectedGenre === "All genres" || video.genre === selectedGenre;
    return matchesType && matchesGenre;
  });

  function handleTypeChange(type) {
    setActiveType(type);
  }

  function handleGenreChange(genre) {
    setSelectedGenre(genre);
  }

  return (
    <>
      <Header totalVideos={allVideos.length} />
      <main>
        <section className="catalog-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Catalog</p>
              <h2>Choose a title</h2>
            </div>
            <p className="muted">Click a series to load its episodes below.</p>
          </div>

          <FilterBar
            activeType={activeType}
            genre={selectedGenre}
            genres={genres}
            onGenreChange={handleGenreChange}
            onTypeChange={handleTypeChange}
          />

          <VideoGrid videos={filteredVideos} selectedVideo={selectedVideo} onSelectVideo={setSelectedVideo} />
        </section>

        <EpisodeList selectedSeries={selectedVideo} />

        <Reports allVideos={allVideos} movies={movieVideos} selectedSeries={selectedVideo} series={seriesVideos} />
      </main>
    </>
  );
}
