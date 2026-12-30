import { useCallback, useEffect, useRef, useState } from 'react';

// 미리듣기 재생기는 하나만 두고, 다른 곡을 누르면 이전 곡을 멈춥니다.
export function useAudioPreview() {
  const [audio] = useState(() => new Audio());
  const [playingId, setPlayingId] = useState(null);
  const [playbackError, setPlaybackError] = useState('');
  const activeIdRef = useRef(null);

  useEffect(() => {
    const handleEnded = () => {
      activeIdRef.current = null;
      setPlayingId(null);
    };
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    };
  }, [audio]);

  const togglePlay = useCallback(
    (track) => {
      setPlaybackError('');

      // 재생 중인 곡을 다시 누르면 일시정지합니다.
      if (activeIdRef.current === track.id && !audio.paused) {
        audio.pause();
        activeIdRef.current = null;
        setPlayingId(null);
        return;
      }

      activeIdRef.current = track.id;
      setPlayingId(track.id);
      if (audio.src !== track.preview || audio.error) {
        audio.src = track.preview;
      }

      audio.play().catch((error) => {
        // 곡을 빠르게 바꾸면 이전 곡 재생이 중단되며 오류가 날 수 있어요. 그 경우는 무시합니다.
        if (activeIdRef.current !== track.id) return;
        activeIdRef.current = null;
        setPlayingId(null);
        if (error.name !== 'AbortError') {
          setPlaybackError('이 곡은 지금 미리듣기를 재생할 수 없어요.');
        }
      });
    },
    [audio],
  );

  return { playingId, playbackError, togglePlay };
}
