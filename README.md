# 무드 뮤직 (Mood Music)

지금 기분을 고르면 어울리는 음악을 추천해 주는 React + Vite 웹앱입니다.

- 기분(행복·설렘·평온·슬픔·신남·그리움)을 고르면 iTunes Search API 로 어울리는 곡을 찾습니다.
- 앨범 이미지, 곡명, 가수 이름을 카드로 보여줍니다.
- 카드에서 30초 미리듣기를 재생할 수 있습니다.
- 마음에 드는 곡은 하트를 눌러 즐겨찾기에 저장합니다. 즐겨찾기는 LocalStorage 에 보관되어 새로고침해도 남아 있습니다.
- 고른 기분에 따라 배경 색상이 바뀝니다.
- 휴대폰부터 데스크톱까지 반응형으로 동작합니다.

## 실행

```bash
npm install
npm run dev        # 개발 서버 (http://localhost:5173)
npm run build      # dist/ 에 배포용 파일 생성
npm run preview    # 빌드 결과 미리보기
```

## GitHub Pages 배포

1. 이 폴더를 GitHub 저장소로 올립니다. 기본 브랜치는 `main` 입니다.
2. 저장소의 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 설정합니다.
3. `main` 브랜치에 push 하면 `.github/workflows/deploy.yml` 이 빌드하고 자동으로 배포합니다.
4. 배포 주소는 `https://<사용자명>.github.io/<저장소명>/` 입니다.

`vite.config.js` 의 `base: './'` 설정 덕분에 저장소 하위 경로에서도 에셋이 정상적으로 불러와집니다.

## 참고

- 음악 정보는 Apple iTunes Search API(`https://itunes.apple.com/search`)를 브라우저에서 직접 호출합니다. API 키는 필요 없습니다.
- 검색 스토어 국가는 `src/services/itunes.js` 의 `STORE_COUNTRY` 에서 바꿀 수 있습니다(기본값 `US`).
- iTunes Search API 는 짧은 시간에 호출이 많으면 403 으로 응답합니다. 앱은 같은 검색어 결과를 캐시하고, 제한에 걸리면 안내 문구와 '다시 시도' 버튼을 보여줍니다.
- 기분별 검색어와 색상은 `src/data/moods.js` 에서 바꿀 수 있습니다.
