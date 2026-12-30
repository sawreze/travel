import { useState } from 'react';

// 배경 영상: public/videos/korea.webm (글자가 없는 서울 풍경, 위키미디어 커먼즈 CC BY-SA 4.0 — 출처는 credit에 표기)
// 재생 컨트롤 없이 음소거 자동 재생과 반복만 합니다. 움직임 줄이기 설정이면 자동 재생하지 않습니다.
const SRC = `${import.meta.env.BASE_URL}videos/korea.webm`;

export default function HeroVideo({ credit }) {
  const [autoPlay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <>
      <video className="hero-video" autoPlay={autoPlay} muted loop playsInline aria-hidden="true">
        <source src={SRC} type="video/webm" />
      </video>
      <p className="hero-credit">{credit}</p>
    </>
  );
}
