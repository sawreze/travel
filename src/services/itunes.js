// Apple iTunes Search API 래퍼.
// 브라우저에서 바로 호출할 수 있고(CORS 허용), API 키가 필요하지 않습니다.

const SEARCH_URL = 'https://itunes.apple.com/search';
// 검색할 스토어 국가. KR 스토어는 테스트 시 결과가 0건이라 US 를 기본값으로 둡니다.
const STORE_COUNTRY = 'US';
const RESULT_LIMIT = 24;

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// 같은 검색어는 한 번만 요청합니다(화면을 오가도 다시 호출하지 않음).
// 실패한 요청은 캐시에서 지워서 다시 시도할 수 있게 합니다.
const requestCache = new Map();

export function searchTracks(term) {
  const key = term.trim().toLowerCase();
  if (!requestCache.has(key)) {
    const request = fetchTracks(term).catch((error) => {
      requestCache.delete(key);
      throw error;
    });
    requestCache.set(key, request);
  }
  return requestCache.get(key);
}

async function fetchTracks(term) {
  const params = new URLSearchParams({
    term,
    media: 'music',
    entity: 'song',
    limit: String(RESULT_LIMIT),
    country: STORE_COUNTRY,
  });

  let response;
  try {
    response = await fetch(`${SEARCH_URL}?${params}`);
  } catch {
    throw new ApiError('인터넷 연결을 확인한 뒤 다시 시도해 주세요.');
  }

  // 짧은 시간에 요청이 많으면 iTunes 가 403 을 돌려줍니다.
  if (response.status === 403) {
    throw new ApiError('요청이 많아 잠시 쉬고 있어요. 1분쯤 뒤에 다시 시도해 주세요.', 403);
  }
  if (!response.ok) {
    throw new ApiError('음악 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.', response.status);
  }

  const data = await response.json().catch(() => null);
  if (!data || !Array.isArray(data.results)) {
    throw new ApiError('음악 정보를 읽지 못했어요. 잠시 후 다시 시도해 주세요.', response.status);
  }
  return normalizeTracks(data.results);
}

// API 응답을 화면에서 쓰는 모양으로 바꿉니다.
// 미리듣기 음원과 앨범 이미지가 있는 곡만 카드로 보여주고, 같은 곡은 한 번만 넣습니다.
function normalizeTracks(results) {
  const seen = new Set();
  const tracks = [];

  for (const item of results) {
    if (!item.trackId || !item.previewUrl || !item.artworkUrl100) continue;
    if (seen.has(item.trackId)) continue;
    seen.add(item.trackId);

    tracks.push({
      id: item.trackId,
      title: item.trackName ?? '제목 없음',
      artist: item.artistName ?? '알 수 없는 아티스트',
      album: item.collectionName ?? '',
      // 100px 이미지를 300px 로 바꿔서 카드에서 선명하게 보이도록 합니다.
      artwork: item.artworkUrl100.replace('100x100bb', '300x300bb'),
      preview: item.previewUrl,
      link: item.trackViewUrl ?? '',
    });
  }
  return tracks;
}
