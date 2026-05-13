import { BarChart3 } from "lucide-react";
import RatingBadge from "./RatingBadge.jsx";
import { groupByGenre } from "../utils/videoUtils.js";

function RatingTable({ title, videos }) {
  return (
    <article className="report-block">
      <h3>{title}</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Genre</th>
              <th>Duration</th>
              <th>Average</th>
            </tr>
          </thead>
          <tbody>
            {videos.map((video) => (
              <tr key={video.id}>
                <td>{video.name}</td>
                <td>{video.type}</td>
                <td>{video.genre}</td>
                <td>{video.duration}</td>
                <td>
                  <RatingBadge ratings={video.ratings} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function GenreReport({ title, groupedVideos }) {
  return (
    <article className="report-block">
      <h3>{title}</h3>
      <div className="genre-report-grid">
        {Object.entries(groupedVideos).map(([genre, videos]) => (
          <div className="genre-report-card" key={genre}>
            <p>{genre}</p>
            <strong>{videos.length}</strong>
            <span>{videos.map((video) => video.name).join(", ")}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

function SelectedEpisodesReport({ selectedSeries }) {
  return (
    <article className="report-block">
      <h3>Episodes of a selected series</h3>
      {!selectedSeries || selectedSeries.type !== "Series" ? (
        <p className="muted">Select a series card to generate this report.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Series</th>
                <th>Episode</th>
                <th>Season</th>
                <th>Duration</th>
                <th>Average</th>
              </tr>
            </thead>
            <tbody>
              {selectedSeries.episodes.map((episode) => (
                <tr key={episode.id}>
                  <td>{selectedSeries.name}</td>
                  <td>{episode.title}</td>
                  <td>{episode.season}</td>
                  <td>{episode.duration}</td>
                  <td>
                    <RatingBadge ratings={episode.ratings} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default function Reports({ allVideos, movies, series, selectedSeries }) {
  return (
    <section className="reports-section" id="reports">
      <div className="section-heading">
        <BarChart3 aria-hidden="true" />
        <div>
          <p className="eyebrow">Required reports</p>
          <h2>Catalog reports</h2>
        </div>
      </div>

      <RatingTable title="All videos with ratings" videos={allVideos} />
      <RatingTable title="Movies with ratings" videos={movies} />
      <GenreReport title="Movies by genre" groupedVideos={groupByGenre(movies)} />
      <GenreReport title="Series by genre" groupedVideos={groupByGenre(series)} />
      <SelectedEpisodesReport selectedSeries={selectedSeries} />
    </section>
  );
}
