import { useCallback, useEffect, useMemo, useState } from 'react';
import { loadFavorites, saveFavorites } from '../services/favoritesStorage.js';

export function useFavorites() {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const favoriteIds = useMemo(() => new Set(favorites.map((item) => item.id)), [favorites]);

  const toggleFavorite = useCallback((track) => {
    setFavorites((prev) => {
      if (prev.some((item) => item.id === track.id)) {
        return prev.filter((item) => item.id !== track.id);
      }
      // 최근에 저장한 곡이 목록 맨 앞에 오도록 합니다.
      return [{ ...track, savedAt: Date.now() }, ...prev];
    });
  }, []);

  return { favorites, favoriteIds, toggleFavorite };
}
