import { Clock, Film, Layers } from "lucide-react";
import RatingBadge from "./RatingBadge.jsx";

export default function VideoCard({ video, isSelected, onSelect }) {
  const TypeIcon = video.type === "Movie" ? Film : Layers;

  return (
    <article
      className={`video-card ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(video)}
      tabIndex="0"
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          onSelect(video);
        }
      }}
    >
      <img src={video.image} alt={`${video.name} poster`} />
      <div className="card-overlay">
        <div className="card-topline">
          <span className="type-pill">
            <TypeIcon aria-hidden="true" />
            {video.type}
          </span>
          <RatingBadge ratings={video.ratings} />
        </div>
        <div className="card-body">
          <h3>{video.name}</h3>
          <p>{video.genre}</p>
          <span className="duration">
            <Clock aria-hidden="true" />
            {video.duration}
          </span>
        </div>
      </div>
    </article>
  );
}
