import { useState } from 'react';
import { KEY_STORE } from './tourVideo.js';

// 영상 API 인증키 입력칸. 키는 이 브라우저 탭의 sessionStorage에만 저장되며, 코드나 저장소에는 들어가지 않습니다.
// 저장한 키는 지역 영상을 찾을 때(tourVideo.js의 readTourKey)에만 읽어 씁니다.

export default function TourKey({ t }) {
  const T = t.hero.tourKey;
  const [saved, setSaved] = useState(() => {
    try {
      return Boolean(sessionStorage.getItem(KEY_STORE));
    } catch {
      return false;
    }
  });
  const [value, setValue] = useState('');

  const save = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    try {
      sessionStorage.setItem(KEY_STORE, v);
    } catch {
      return;
    }
    setValue('');
    setSaved(true);
  };

  const clear = () => {
    try {
      sessionStorage.removeItem(KEY_STORE);
    } catch {
      /* 저장소를 쓸 수 없는 환경이면 무시 */
    }
    setSaved(false);
  };

  return (
    <form className="tour-key" onSubmit={save} autoComplete="off">
      <label>
        <span>{T.label}</span>
        <input
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={saved ? T.saved : T.ph}
          autoComplete="off"
          spellCheck={false}
        />
      </label>
      <button className="btn sm" type="submit">{T.save}</button>
      {saved && (
        <button className="link-btn" type="button" onClick={clear}>{T.clear}</button>
      )}
      <p className="hint">{T.hint}</p>
    </form>
  );
}
