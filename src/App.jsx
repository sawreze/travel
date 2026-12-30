import { useEffect, useState } from 'react';
import { DEFAULT_THEME, MOODS } from './data/moods.js';
import { searchTracks } from './services/itunes.js';
import { useFavorites } from './hooks/useFavorites.js';
import { useAudioPreview } from './hooks/useAudioPreview.js';
import MoodPicker from './components/MoodPicker.jsx';
import TrackGrid from './components/TrackGrid.jsx';

const LOADING = { status: 'loading', tracks: [], error: null };
const SKELETON_COUNT = 6;

export default function App() {
  const [moodId, setMoodId] = useState(null);
  const [termIndex, setTermIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [view, setView] = useState('recommend');
  const [search, setSearch] = useState({ term: null, status: 'idle', tracks: [], error: null });

  const { favorites, favoriteIds, toggleFavorite } = useFavorites();
  const { playingId, playbackError, togglePlay } = useAudioPreview();

  const mood = MOODS.find((item) => item.id === moodId) ?? null;
  const theme = mood?.theme ?? DEFAULT_THEME;
  // 같은 기분에서 '다른 곡 보기'를 누르면 다음 검색어를 사용합니다.
  const term = mood ? mood.terms[termIndex % mood.terms.length] : null;

  useEffect(() => {
    if (!term) return undefined;

    // 기분을 빠르게 바꿔도 마지막에 고른 기분의 결과만 화면에 반영되도록 합니다.
    let ignore = false;
    setSearch({ term, ...LOADING });
    searchTracks(term)
      .then((tracks) => {
        if (!ignore) setSearch({ term, status: 'success', tracks, error: null });
      })
      .catch((error) => {
        if (!ignore) setSearch({ term, status: 'error', tracks: [], error });
      });

    return () => {
      ignore = true;
    };
  }, [term, attempt]);

  // 검색어가 바뀐 직후에는 이전 결과 대신 로딩 상태를 보여줍니다.
  const current = term && search.term === term ? search : LOADING;

  const handleSelectMood = (id) => {
    setMoodId(id);
    setTermIndex(0);
    setView('recommend');
  };

  const renderRecommendations = () => {
    if (!mood) {
      return (
        <div className="notice">
          <p>위에서 지금 기분을 골라 주세요.</p>
        </div>
      );
    }

    if (current.status === 'error') {
      return (
        <div className="notice" role="alert">
          <p>{current.error?.message ?? '음악 정보를 불러오지 못했어요.'}</p>
          <button type="button" className="ghost-btn" onClick={() => setAttempt((count) => count + 1)}>
            다시 시도
          </button>
        </div>
      );
    }

    if (current.status === 'loading') {
      return (
        <>
          <p className="loading-text" role="status">곡을 찾고 있어요…</p>
          <ul className="track-grid" aria-hidden="true">
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <li key={index} className="track-card is-skeleton">
                <div className="track-art" />
                <div className="skeleton-line" />
                <div className="skeleton-line short" />
              </li>
            ))}
          </ul>
        </>
      );
    }

    if (current.tracks.length === 0) {
      return (
        <div className="notice">
          <p>이 검색어로는 미리듣기가 가능한 곡을 찾지 못했어요. '다른 곡 보기'를 눌러 보세요.</p>
        </div>
      );
    }

    return (
      <TrackGrid
        tracks={current.tracks}
        playingId={playingId}
        favoriteIds={favoriteIds}
        onTogglePlay={togglePlay}
        onToggleFavorite={toggleFavorite}
      />
    );
  };

  return (
    <div
      className="app"
      style={{
        '--bg-from': theme.from,
        '--bg-to': theme.to,
        '--accent': theme.accent,
        '--ink': theme.ink,
        '--panel': theme.panel,
      }}
    >
      <div className="container">
        <header className="app-header">
          <p className="eyebrow">Mood Music</p>
          <h1>지금 기분에 맞는 음악</h1>
          <p className="lead">
            기분을 고르면 어울리는 곡을 찾아 드려요. 카드에서 30초 미리듣기를 재생하고, 마음에 드는 곡은 하트로 저장해 보세요.
          </p>
        </header>

        <section className="panel" aria-labelledby="mood-title">
          <h2 id="mood-title" className="panel-title">
            지금 기분은 어때요?
          </h2>
          <MoodPicker moods={MOODS} selectedId={moodId} onSelect={handleSelectMood} />
        </section>

        <div className="view-bar">
          <div className="view-switch" role="group" aria-label="목록 전환">
            <button type="button" aria-pressed={view === 'recommend'} onClick={() => setView('recommend')}>
              추천 곡
            </button>
            <button type="button" aria-pressed={view === 'favorites'} onClick={() => setView('favorites')}>
              즐겨찾기 {favorites.length}
            </button>
          </div>
        </div>

        <main>
          {playbackError && (
            <p className="toast" role="status">
              {playbackError}
            </p>
          )}

          {view === 'favorites' ? (
            <section aria-labelledby="favorites-title">
              <div className="section-bar">
                <h2 id="favorites-title">내가 저장한 곡</h2>
              </div>
              {favorites.length === 0 ? (
                <div className="notice">
                  <p>아직 저장한 곡이 없어요. 카드의 하트(♡)를 눌러 즐겨찾기에 추가해 보세요.</p>
                </div>
              ) : (
                <TrackGrid
                  tracks={favorites}
                  playingId={playingId}
                  favoriteIds={favoriteIds}
                  onTogglePlay={togglePlay}
                  onToggleFavorite={toggleFavorite}
                />
              )}
            </section>
          ) : (
            <section aria-labelledby="recommend-title">
              <div className="section-bar">
                <h2 id="recommend-title">{mood ? `${mood.emoji} ${mood.label}한 기분에 어울리는 곡` : '추천 곡'}</h2>
                {mood && (
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={() => setTermIndex((index) => index + 1)}
                    disabled={current.status === 'loading'}
                  >
                    다른 곡 보기
                  </button>
                )}
              </div>
              {renderRecommendations()}
            </section>
          )}
        </main>

        <footer className="app-footer">
          <p>음악 정보: Apple iTunes Search API · 미리듣기는 곡당 30초 제공됩니다.</p>
          <p>즐겨찾기는 이 브라우저의 LocalStorage 에 저장돼요.</p>
        </footer>
      </div>
    </div>
  );
}
