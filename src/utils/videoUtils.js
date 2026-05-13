export function getAverageRating(ratings = []) {
  if (ratings.length === 0) {
    return "0.0";
  }

  const total = ratings.reduce((sum, rating) => sum + rating, 0);
  return (total / ratings.length).toFixed(1);
}

export function attachEpisodesToSeries(seriesList, episodeList) {
  return seriesList.map((series) => ({
    ...series,
    episodes: series.episodes
      .map((episodeId) => episodeList.find((episode) => episode.id === episodeId))
      .filter(Boolean),
  }));
}

export function getGenres(videos) {
  return ["All genres", ...new Set(videos.map((video) => video.genre))];
}

export function groupByGenre(videos) {
  return videos.reduce((groups, video) => {
    const currentGroup = groups[video.genre] || [];
    return {
      ...groups,
      [video.genre]: [...currentGroup, video],
    };
  }, {});
}
