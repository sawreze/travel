import { useEffect, useRef } from 'react';
import { dur, won } from './i18n.js';
import { directionsUrl } from './directions.js';

// 여행지 상세 패널. 카드 줄 아래에 펼쳐지며, 상단은 메인 화면처럼 가로 전체를 쓰는 사진입니다.
export default function RegionView({ d, t, lang, photo, spots, onClose, onPlan }) {
  const T = t.dest;
  const rootRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rootRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  const wiki = `https://en.wikipedia.org/wiki/${encodeURIComponent(d.wiki.replace(/ /g, '_'))}`;

  return (
    <section className="region" ref={rootRef} aria-labelledby="region-title">
      <div className="region-media">
        {photo && <img src={photo} alt={T.alt(d)} />}
        <div className="region-shade" aria-hidden="true" />
        <button className="region-close" type="button" onClick={onClose}>
          {T.close} <span aria-hidden="true">✕</span>
        </button>
        <div className="region-head">
          <h2 id="region-title" className="region-en" tabIndex={-1} ref={titleRef}>{d.en}</h2>
          {lang === 'ko' && <p className="region-ko">{d.ko}</p>}
          <p className="region-intro">{T.intro[d.ko] ?? ''}</p>
        </div>
      </div>

      <div className="region-body">
        <div className="region-inner">
          <h3 className="region-sub">{T.spotsTitle}</h3>
          <p className="hint">{T.spotsNote}</p>
          {spots.length > 0 ? (
            <ol className="region-spots">
              {spots.map((s, i) => (
                <li key={s.id} className="region-spot">
                  <span className="no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{s.name}</h4>
                    <p className="meta">
                      {t.cat[s.cat]} · {dur(s.min, lang)} · {s.fee ? t.spots.fee(won(s.fee, lang)) : t.spots.free}
                    </p>
                    <p className="desc">{s.desc}</p>
                    <a className="dir-link" href={directionsUrl(s)} target="_blank" rel="noopener noreferrer">{t.spots.directions}</a>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="empty">{T.spotsEmpty}</p>
          )}
          <div className="region-actions">
            <button className="btn" type="button" onClick={() => onPlan(d.ko)}>{T.plan}</button>
            <a className="dest-src" href={wiki} target="_blank" rel="noopener noreferrer">{T.source}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
