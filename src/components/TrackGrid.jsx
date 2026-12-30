import TrackCard from './TrackCard.jsx';

export default function TrackGrid({ tracks, playingId, favoriteIds, onTogglePlay, onToggleFavorite }) {
  return (
    <ul className="track-grid">
      {tracks.map((track) => (
        <TrackCard
          key={track.id}
          track={track}
          isPlaying={track.id === playingId}
          isFavorite={favoriteIds.has(track.id)}
          onTogglePlay={onTogglePlay}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  );
}
