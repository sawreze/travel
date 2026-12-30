// 기분(무드)별 검색어와 배경 색상 정의.
// terms: iTunes 검색어 목록. '다른 곡 보기'를 누르면 다음 검색어로 바꿔서 다시 찾습니다.
// theme: 배경 그라데이션(from → to), 글자색(ink), 강조색(accent), 패널 배경(panel).
export const MOODS = [
  {
    id: 'happy',
    label: '행복',
    emoji: '😊',
    terms: ['happy pop', 'feel good', 'good vibes'],
    theme: {
      from: '#fff3b0',
      to: '#ffc8a2',
      ink: '#3b2415',
      accent: '#d9641c',
      panel: 'rgba(255, 255, 255, 0.35)',
    },
  },
  {
    id: 'romance',
    label: '설렘',
    emoji: '🥰',
    terms: ['romantic love songs', 'crush', 'butterflies'],
    theme: {
      from: '#ffd9e8',
      to: '#ffb8d1',
      ink: '#4a1431',
      accent: '#c2255c',
      panel: 'rgba(255, 255, 255, 0.35)',
    },
  },
  {
    id: 'calm',
    label: '평온',
    emoji: '😌',
    terms: ['calm acoustic', 'chill lofi', 'peaceful piano'],
    theme: {
      from: '#d8f7ec',
      to: '#a6e3d0',
      ink: '#0f3d33',
      accent: '#1b8a6b',
      panel: 'rgba(255, 255, 255, 0.35)',
    },
  },
  {
    id: 'sad',
    label: '슬픔',
    emoji: '😢',
    terms: ['sad ballad', 'heartbreak', 'melancholy'],
    theme: {
      from: '#2c3766',
      to: '#141a33',
      ink: '#eef1ff',
      accent: '#6f86ff',
      panel: 'rgba(10, 14, 35, 0.35)',
    },
  },
  {
    id: 'energy',
    label: '신남',
    emoji: '🔥',
    terms: ['party dance', 'workout energy', 'upbeat dance'],
    theme: {
      from: '#ffb199',
      to: '#ff6a7a',
      ink: '#3a0b14',
      accent: '#d6303f',
      panel: 'rgba(255, 255, 255, 0.3)',
    },
  },
  {
    id: 'nostalgia',
    label: '그리움',
    emoji: '🌙',
    terms: ['nostalgia', 'healing acoustic', 'retro memories'],
    theme: {
      from: '#e6dcff',
      to: '#b9a2ef',
      ink: '#24154c',
      accent: '#6a4fd0',
      panel: 'rgba(255, 255, 255, 0.35)',
    },
  },
];

// 기분을 고르기 전 기본 배경
export const DEFAULT_THEME = {
  from: '#dfe9ff',
  to: '#f5efff',
  ink: '#1d2340',
  accent: '#4f5bd5',
  panel: 'rgba(255, 255, 255, 0.35)',
};
