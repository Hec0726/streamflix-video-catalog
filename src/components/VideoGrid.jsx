import VideoCard from "./VideoCard.jsx";

export default function VideoGrid({ videos, selectedVideo, onSelectVideo }) {
  if (videos.length === 0) {
    return <p className="empty-state">No videos match the selected filters.</p>;
  }

  return (
    <section className="video-grid" id="catalog" aria-label="Video catalog">
      {videos.map((video) => (
        <VideoCard
          isSelected={selectedVideo?.id === video.id}
          key={video.id}
          onSelect={onSelectVideo}
          video={video}
        />
      ))}
    </section>
  );
}
