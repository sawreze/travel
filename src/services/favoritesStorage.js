const STORAGE_KEY = 'mood-music:favorites';

// LocalStorage 에서 즐겨찾기 목록을 읽습니다.
// 값이 없거나 깨져 있으면 빈 목록을 돌려줍니다.
export function loadFavorites() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item === 'object' && 'id' in item);
  } catch {
    return [];
  }
}

export function saveFavorites(favorites) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // 저장 공간이 가득 찼거나 저장이 막힌 환경에서는 화면 상태만 유지합니다.
  }
}
