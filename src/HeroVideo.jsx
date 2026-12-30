import { useEffect, useState } from 'react';

// 우선순위: public/videos/korea.mp4(직접 넣은 파일) → 없으면 VISITKOREA 공식 소개 영상(YouTube, 키 불필요)
const LOCAL = `${import.meta.env.BASE_URL}videos/korea.mp4`;
const YT_ID = 'i9YGSKFWgso'; // "2017 Korea Tourism TVC – Signature Korea" (VISITKOREA 공식 채널)
const YT_SRC = `https://www.youtube-nocookie.com/embed/${YT_ID}?autoplay=1&mute=1&loop=1&playlist=${YT_ID}&controls=0&playsinline=1&rel=0&modestbranding=1`;

export default function HeroVideo({ credit }) {
  const [local, setLocal] = useState(null); // null: 확인 중, true: 내 파일 사용, false: 공식 영상 사용

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(LOCAL, { method: 'HEAD', signal: ctrl.signal })
      .then((r) => setLocal(r.ok && (r.headers.get('content-type') ?? '').startsWith('video/')))
      .catch(() => {
        if (!ctrl.signal.aborted) setLocal(false);
      });
    return () => ctrl.abort();
  }, []);

  if (local) {
    return (
      <video className="hero-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src={LOCAL} type="video/mp4" />
      </video>
    );
  }
  if (local === false) {
    return (
      <>
        <div className="hero-embed">
          <iframe
            title="한국 소개 영상"
            src={YT_SRC}
            allow="autoplay; encrypted-media; picture-in-picture"
            tabIndex={-1}
          />
        </div>
        <p className="hero-credit">{credit}</p>
      </>
    );
  }
  return null;
}
