# 여행 플래너

관광지를 카드로 골라 날짜별 여행 일정을 짜고, 예상 경비를 정리하는 React + Vite 웹앱입니다.

## 기능
- 관광지 카드 목록: 도시·카테고리 필터, 이름/설명 검색
- 날짜별 일정: 시작일·종료일로 Day 목록 생성, 관광지 담기·순서 바꾸기·삭제
- 예상 경비: 입장료는 자동 합산, 교통·숙박·식비 등은 날짜별로 직접 추가
- 전체 예산을 입력하면 남은 금액 또는 초과 금액 표시
- LocalStorage(`travel-planner:v1`)에 저장되어 새로고침해도 유지
- 모바일은 한 열, 데스크톱은 두 열(관광지 | 일정)

## 실행
```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 생성
npm run preview  # 빌드 결과 미리보기
```

## 데이터 수정
관광지 목록은 `src/App.jsx` 상단 `SPOTS` 배열에 있습니다. 입장료와 설명은 예시이므로 방문 전에 확인하세요.

## GitHub Pages 배포
1. 이 폴더를 GitHub 저장소로 올립니다 (기본 브랜치 `main`).
2. 저장소 **Settings → Pages → Source** 를 **GitHub Actions** 로 설정합니다.
3. `main` 에 push 하면 `.github/workflows/deploy.yml` 이 빌드하고 배포합니다.

`vite.config.js` 의 `base: './'` 덕분에 `https://<사용자명>.github.io/<저장소명>/` 하위 경로에서도 동작합니다.
