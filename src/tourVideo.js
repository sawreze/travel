// 한국관광공사 관광 동영상 서비스(VideoService/videoList)로 지역 영상을 찾습니다.
// 인증키는 상단 입력칸에 저장된 값(sessionStorage)만 쓰고, 이 브라우저에서 API로만 보냅니다.
// 응답 필드명 샘플이 공개 명세에 없어서, 영상 주소·썸네일·촬영장소를 여러 이름에서 찾는 방식으로 읽습니다.

// 입력칸(TourKey.jsx)과 이 파일이 같은 저장 키를 씁니다.
export const KEY_STORE = 'travel-planner:tour-key';
const ENDPOINT = 'https://apis.data.go.kr/B551011/VideoService/videoList';

// 법정동 시도코드(lDongRegnCd)와 검색어(keyword)
export const REGION_QUERY = {
  서울: { sido: '11', kw: '서울' },
  부산: { sido: '26', kw: '부산' },
  대구: { sido: '27', kw: '대구' },
  인천: { sido: '28', kw: '인천' },
  제주: { sido: '50', kw: '제주' },
  경주: { sido: '47', kw: '경주' },
  안동: { sido: '47', kw: '안동' },
  전주: { sido: '45', kw: '전주' },
  강릉: { sido: '42', kw: '강릉' },
  속초: { sido: '42', kw: '속초' },
  춘천: { sido: '42', kw: '춘천' },
  여수: { sido: '46', kw: '여수' },
  순천: { sido: '46', kw: '순천' },
  통영: { sido: '48', kw: '통영' },
  단양: { sido: '43', kw: '단양' },
};

const cache = new Map(); // 성공한 결과만 기억합니다.

export function readTourKey() {
  try {
    return sessionStorage.getItem(KEY_STORE) || '';
  } catch {
    return '';
  }
}

const isUrl = (v) => /^https?:\/\//i.test(v);
const isImage = (u) => /\.(jpe?g|png|gif|webp)(\?|#|$)/i.test(u);
const isYouTube = (u) => /youtube\.com|youtu\.be/i.test(u);
const isVideoFile = (u) => /\.(mp4|webm|mov)(\?|#|$)/i.test(u);

// 항목 안의 문자열 값을 [키, 값] 쌍으로 모읍니다(중첩 객체 포함).
function pairs(obj, out = []) {
  for (const [k, v] of Object.entries(obj ?? {})) {
    if (typeof v === 'string') out.push([k, v.trim()]);
    else if (v && typeof v === 'object') pairs(v, out);
  }
  return out;
}

function pickVideo(item) {
  const list = pairs(item);
  const yt = list.find(([, v]) => isUrl(v) && isYouTube(v));
  if (yt) return { kind: 'youtube', src: yt[1] };
  const file =
    list.find(([, v]) => isUrl(v) && isVideoFile(v)) ??
    list.find(([k, v]) => isUrl(v) && /video|vod|movie/i.test(k) && !isImage(v));
  return file ? { kind: 'mp4', src: file[1] } : null;
}

function pickPoster(item) {
  const list = pairs(item);
  const byKey = list.find(([k, v]) => isUrl(v) && /thumb|image|img|photo/i.test(k));
  return (byKey ?? list.find(([, v]) => isUrl(v) && isImage(v)))?.[1];
}

function pickPlace(item) {
  return pairs(item).find(([k, v]) => !isUrl(v) && /film|loc|place|addr/i.test(k))?.[1] ?? '';
}

function itemsOf(json) {
  const body = json?.response?.body;
  const items = body?.items?.item ?? body?.items ?? [];
  if (Array.isArray(items)) return items;
  return items && typeof items === 'object' ? [items] : [];
}

// 지역 영상 한 건을 찾습니다.
// 결과: { status: 'ready', kind: 'mp4' | 'youtube', src, poster, place } | { status: 'none' } | { status: 'nokey' }
// 실패하면 예외를 던집니다.
export async function findRegionVideo(ko, signal) {
  const spec = REGION_QUERY[ko];
  if (!spec) return { status: 'none' };
  const key = readTourKey();
  if (!key) return { status: 'nokey' };

  const cacheKey = `${spec.sido}|${spec.kw}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const params = new URLSearchParams({
    MobileOS: 'ETC',
    MobileApp: 'TravelPlanner',
    _type: 'json',
    numOfRows: '10',
    pageNo: '1',
    arrange: 'C',
    lDongRegnCd: spec.sido,
    keyword: spec.kw,
  });
  // 입력한 키가 이미 URL 인코딩된 값(% 포함)이면 그대로, 아니면 인코딩해서 보냅니다.
  const sk = key.includes('%') ? key : encodeURIComponent(key);
  const res = await fetch(`${ENDPOINT}?serviceKey=${sk}&${params}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const head = json?.response?.header;
  if (head?.resultCode && !['0000', '00'].includes(String(head.resultCode))) {
    throw new Error(head.resultMsg || String(head.resultCode));
  }

  for (const item of itemsOf(json)) {
    const video = pickVideo(item);
    if (video) {
      const result = { status: 'ready', ...video, poster: pickPoster(item), place: pickPlace(item) };
      cache.set(cacheKey, result);
      return result;
    }
  }
  return { status: 'none' };
}
