// 테마: 'auto'(시스템 설정 따라감) | 'light' | 'dark'. 선택은 localStorage에 저장합니다.
export const THEME_KEY = 'travel-planner:theme';

export function readTheme() {
  const v = localStorage.getItem(THEME_KEY);
  return v === 'light' || v === 'dark' ? v : 'auto';
}

// <html data-theme>에 실제 적용할 테마(light|dark)를 넣습니다. auto면 시스템 변경도 따라갑니다.
export function applyTheme(pref) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const set = () => {
    document.documentElement.dataset.theme = pref === 'auto' ? (mq.matches ? 'dark' : 'light') : pref;
  };
  set();
  if (pref !== 'auto') return () => {};
  mq.addEventListener('change', set);
  return () => mq.removeEventListener('change', set);
}
