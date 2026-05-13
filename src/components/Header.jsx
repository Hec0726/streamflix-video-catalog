import { Clapperboard, PlayCircle } from "lucide-react";

export default function Header({ totalVideos }) {
  return (
    <header className="hero">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="StreamFlix home">
          <Clapperboard aria-hidden="true" />
          <span>StreamFlix</span>
        </a>
        <a className="nav-link" href="#reports">
          Reports
        </a>
      </nav>

      <section className="hero-content" id="top">
        <div>
          <p className="eyebrow">OOP video catalog project</p>
          <h1>Movies, series, episodes, and ratings in one polished catalog.</h1>
          <p className="hero-copy">
            Browse a Netflix-inspired catalog where every average rating is calculated from local JSON data.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#catalog">
              <PlayCircle aria-hidden="true" />
              Browse catalog
            </a>
            <span className="hero-stat">{totalVideos} videos available</span>
          </div>
        </div>
      </section>
    </header>
  );
}
