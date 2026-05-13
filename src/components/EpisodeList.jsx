import { Clock3, MonitorPlay } from "lucide-react";
import RatingBadge from "./RatingBadge.jsx";

export default function EpisodeList({ selectedSeries }) {
  if (!selectedSeries || selectedSeries.type !== "Series") {
    return (
      <section className="episodes-panel">
        <div className="panel-heading">
          <MonitorPlay aria-hidden="true" />
          <div>
            <p className="eyebrow">Episode browser</p>
            <h2>Select a series to view episodes</h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="episodes-panel">
      <div className="panel-heading">
        <MonitorPlay aria-hidden="true" />
        <div>
          <p className="eyebrow">Episodes of selected series</p>
          <h2>{selectedSeries.name}</h2>
        </div>
      </div>

      <div className="episode-list">
        {selectedSeries.episodes.map((episode) => (
          <article className="episode-card" key={episode.id}>
            <img src={episode.image} alt={`${episode.title} episode still`} />
            <div>
              <p className="season-label">Season {episode.season}</p>
              <h3>{episode.title}</h3>
              <div className="episode-meta">
                <span>
                  <Clock3 aria-hidden="true" />
                  {episode.duration}
                </span>
                <RatingBadge ratings={episode.ratings} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
