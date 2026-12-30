import { HeartIcon, PauseIcon, PlayIcon } from './Icons.jsx';

export default function TrackCard({ track, isPlaying, isFavorite, onTogglePlay, onToggleFavorite }) {
  return (
    <li className={`track-card${isPlaying ? ' is-playing' : ''}`}>
      <div className="track-art">
        <img
          src={track.artwork}
          alt={`${track.album || track.title} 앨범 커버`}
          loading="lazy"
          decoding="async"
        />
        <button
          type="button"
          className="play-btn"
          onClick={() => onTogglePlay(track)}
          aria-label={`${track.title} ${isPlaying ? '일시정지' : '미리듣기'}`}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>

      <div className="track-info">
        <h3 className="track-title">{track.title}</h3>
        <p className="track-artist">{track.artist}</p>
      </div>

      <div className="track-actions">
        <button
          type="button"
          className={`fav-btn${isFavorite ? ' is-on' : ''}`}
          onClick={() => onToggleFavorite(track)}
          aria-pressed={isFavorite}
          aria-label={`${track.title} 즐겨찾기`}
        >
          <HeartIcon filled={isFavorite} />
        </button>
        {track.link && (
          <a
            className="store-link"
            href={track.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${track.title} Apple Music에서 보기`}
          >
            Apple Music
          </a>
        )}
      </div>
    </li>
  );
}
