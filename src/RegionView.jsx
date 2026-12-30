import { useEffect, useRef, useState } from 'react';
import { dur, won } from './i18n.js';
import { findRegionVideo } from './tourVideo.js';

const ytId = (u) => /(?:v=|youtu\.be\/|embed\/)([\w-]{6,})/.exec(u)?.[1] ?? '';

// 여행지 상세 패널. 카드 줄 아래에 펼쳐지며, 상단은 메인 화면처럼 가로 전체를 쓰는 영상(또는 사진)입니다.
export default function RegionView({ d, t, lang, photo, spots, onClose, onPlan }) {
  const T = t.dest;
  const V = T.video;
  const rootRef = useRef(null);
  const titleRef = useRef(null);
  const [video, setVideo] = useState({ status: 'loading' });
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rootRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    findRegionVideo(d.ko, ctrl.signal)
      .then(setVideo)
      .catch((err) => {
        if (err.name !== 'AbortError') setVideo({ status: 'error', message: err.message });
      });
    return () => ctrl.abort();
  }, [d.ko]);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wiki = `https://en.wikipedia.org/wiki/${encodeURIComponent(d.wiki.replace(/ /g, '_'))}`;
  const ready = video.status === 'ready' && !broken;
  const id = ready && video.kind === 'youtube' ? ytId(video.src) : '';

  let media = null;
  if (ready && video.kind === 'mp4') {
    media = (
      <video
        className="region-video"
        src={video.src}
        poster={video.poster || photo || undefined}
        autoPlay={!reduce}
        muted
        loop
        playsInline
        preload="metadata"
        onError={() => setBroken(true)}
      />
    );
  } else if (id) {
    const q = `autoplay=${reduce ? 0 : 1}&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&modestbranding=1`;
    media = (
      <div className="region-embed">
        <iframe
          title={`${d.ko} 영상`}
          src={`https://www.youtube-nocookie.com/embed/${id}?${q}`}
          allow="autoplay; encrypted-media; picture-in-picture"
        />
      </div>
    );
  } else if (photo) {
    media = <img src={photo} alt={T.alt(d)} />;
  }

  let caption = '';
  if (video.status === 'loading') caption = V.loading;
  else if (video.status === 'nokey') caption = V.nokey;
  else if (video.status === 'error') caption = V.error(video.message);
  else if (video.status === 'none' || broken) caption = V.none;
  else if (ready) caption = [V.credit, video.place].filter(Boolean).join(' · ');

  return (
    <section className="region" ref={rootRef} aria-labelledby="region-title">
      <div className="region-media">
        {media}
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
          {caption && <p className="hint region-caption" role="status">{caption}</p>}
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
