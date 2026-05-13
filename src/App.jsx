import movies from "./data/movies.json";
import series from "./data/series.json";
import episodes from "./data/episodes.json";
import HomePage from "./pages/HomePage.jsx";
import { attachEpisodesToSeries } from "./utils/videoUtils.js";

export default function App() {
  const seriesWithEpisodes = attachEpisodesToSeries(series, episodes);

  return <HomePage movies={movies} series={seriesWithEpisodes} />;
}
