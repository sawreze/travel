import { useState } from 'react';

// 배경 영상: 63빌딩에서 내려다본 서울(위키미디어 커먼즈 CC BY-SA 4.0, 출처는 credit 링크로 표기)
// 넓은 화면은 1080p(약 24MB), 좁은 화면은 480p(약 6MB)를 받습니다.
// 재생 컨트롤 없이 음소거 자동 재생과 반복만 합니다. 움직임 줄이기 설정이면 첫 장면에서 멈춰 있습니다.
const WIDE = `${import.meta.env.BASE_URL}videos/korea-1080.webm`;
const NARROW = `${import.meta.env.BASE_URL}videos/korea.webm`;
const SOURCE = 'https://commons.wikimedia.org/wiki/File:View-of-Seoul-from63-Building-2019-7-27.webm';

// 앞부분은 건물 간판 글자가 보여서, 한강과 남산이 보이는 구간(초)만 반복합니다.
const FROM = 9;
const TO = 32;
const FADE = 0.6; // 되감기 직전에 살짝 어두워졌다가 돌아옵니다. styles.css의 .hero-video 전환 시간과 맞춥니다.

export default function HeroVideo({ credit }) {
  const [autoPlay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const onTimeUpdate = ({ currentTarget: v }) => {
    if (v.seeking) return;
    if (v.currentTime >= TO || v.currentTime < FROM - 1) v.currentTime = FROM;
    else v.style.opacity = v.currentTime >= TO - FADE ? 0 : 1;
  };

  return (
    <>
      <video className="hero-video" autoPlay={autoPlay} muted loop playsInline aria-hidden="true" onTimeUpdate={onTimeUpdate}>
        <source src={`${WIDE}#t=${FROM}`} type="video/webm" media="(min-width: 900px)" />
        <source src={`${NARROW}#t=${FROM}`} type="video/webm" />
      </video>
      <p className="hero-credit">
        <a href={SOURCE} target="_blank" rel="noopener noreferrer">{credit}</a>
      </p>
    </>
  );
}
