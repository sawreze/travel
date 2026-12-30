// 길찾기 링크. 구글 지도 길찾기 주소라서 API 키 없이 열립니다.
// 목적지는 "장소 이름 + 도시"로 넘기고, 출발지는 지도 앱이 현재 위치로 잡습니다.
export function directionsUrl(s) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${s.name} ${s.city}`)}`;
}
