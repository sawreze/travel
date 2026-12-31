import { useEffect, useRef, useState } from 'react';
import { initMotion } from './motion.js';
import { COPY, LANG_KEY, won, dur, dayLabel } from './i18n.js';
import { currentUser, signOut } from './auth.js';
import Auth from './Auth.jsx';
import HeroVideo from './HeroVideo.jsx';
import { directionsUrl } from './directions.js';
import HeaderMenu from './HeaderMenu.jsx';
import RegionView from './RegionView.jsx';
import logoLight from './assets/kote-logo.png';
import logoDark from './assets/kote-logo-dark.png';
import { readTheme, applyTheme, THEME_KEY } from './theme.js';

const SPOTS = [
  { id: 1, name: '경복궁', city: '서울', cat: '문화', min: 120, fee: 3000, desc: '조선의 대표 궁궐, 수문장 교대식' },
  { id: 2, name: '북촌 한옥마을', city: '서울', cat: '문화', min: 90, fee: 0, desc: '골목마다 이어지는 전통 한옥 동네' },
  { id: 3, name: '남산서울타워', city: '서울', cat: '자연', min: 90, fee: 16000, desc: '서울 전경을 한눈에, 해질녘 추천' },
  { id: 4, name: '성수동 카페거리', city: '서울', cat: '쇼핑', min: 120, fee: 0, desc: '공장을 개조한 카페와 편집숍' },
  { id: 5, name: '광장시장', city: '서울', cat: '음식', min: 90, fee: 0, desc: '빈대떡과 길거리 음식이 가득한 시장' },
  { id: 6, name: '한강공원', city: '서울', cat: '자연', min: 120, fee: 0, desc: '돗자리 펴고 여유를 즐기는 강변 공원' },
  { id: 7, name: '국립중앙박물관', city: '서울', cat: '문화', min: 150, fee: 0, desc: '한국의 역사와 문화재를 한곳에' },
  { id: 8, name: '롯데월드', city: '서울', cat: '체험', min: 240, fee: 60000, desc: '실내외 놀이기구가 있는 테마파크' },
  { id: 9, name: '해운대 해수욕장', city: '부산', cat: '자연', min: 120, fee: 0, desc: '부산을 대표하는 백사장' },
  { id: 10, name: '감천문화마을', city: '부산', cat: '문화', min: 120, fee: 0, desc: '계단식 주택에 벽화가 가득한 마을' },
  { id: 11, name: '광안리 해변', city: '부산', cat: '자연', min: 90, fee: 0, desc: '광안대교 야경이 아름다운 해변' },
  { id: 12, name: '자갈치시장', city: '부산', cat: '음식', min: 90, fee: 0, desc: '신선한 해산물과 구이를 즐기는 시장' },
  { id: 13, name: '해동용궁사', city: '부산', cat: '문화', min: 90, fee: 0, desc: '바닷가 절벽 위의 사찰' },
  { id: 14, name: '성산일출봉', city: '제주', cat: '자연', min: 120, fee: 5000, desc: '바다 위로 떠오르는 일출 명소' },
  { id: 15, name: '협재해수욕장', city: '제주', cat: '자연', min: 120, fee: 0, desc: '에메랄드빛 바다와 하얀 모래' },
  { id: 16, name: '우도', city: '제주', cat: '자연', min: 240, fee: 15000, desc: '배로 들어가는 작은 섬, 스쿠터로 한 바퀴' },
  { id: 17, name: '오설록 티 뮤지엄', city: '제주', cat: '체험', min: 90, fee: 8000, desc: '녹차 밭 풍경과 차 체험' },
  { id: 18, name: '불국사', city: '경주', cat: '문화', min: 120, fee: 6000, desc: '신라 불교 건축을 대표하는 사찰' },
  { id: 19, name: '대릉원', city: '경주', cat: '문화', min: 60, fee: 3000, desc: '신라 왕과 귀족의 고분이 모인 공원' },
  { id: 20, name: '전주 한옥마을', city: '전주', cat: '문화', min: 120, fee: 0, desc: '기와지붕 한옥이 모여 있는 전통 마을' },
  { id: 21, name: '전동성당', city: '전주', cat: '문화', min: 40, fee: 0, desc: '한옥마을 곁의 고딕 양식 성당' },
  { id: 22, name: '경포해변', city: '강릉', cat: '자연', min: 90, fee: 0, desc: '호수와 바다가 맞닿은 넓은 백사장' },
  { id: 23, name: '안목해변 커피거리', city: '강릉', cat: '음식', min: 90, fee: 0, desc: '바다를 보며 커피를 즐기는 거리' },
  { id: 24, name: '오동도', city: '여수', cat: '자연', min: 90, fee: 0, desc: '동백나무 숲이 있는 섬, 방파제 따라 걷는 길' },
  { id: 25, name: '여수 밤바다', city: '여수', cat: '자연', min: 90, fee: 0, desc: '바다 야경을 즐기는 해안 산책로' },
  { id: 26, name: '차이나타운', city: '인천', cat: '문화', min: 90, fee: 0, desc: '중화풍 건물과 골목 간식이 있는 거리' },
  { id: 27, name: '월미도', city: '인천', cat: '자연', min: 120, fee: 0, desc: '바닷바람을 맞으며 걷는 해안 산책로' },
  { id: 28, name: '김광석길', city: '대구', cat: '문화', min: 60, fee: 0, desc: '가수 김광석의 노래가 흐르는 골목 벽화 거리' },
  { id: 29, name: '팔공산', city: '대구', cat: '자연', min: 180, fee: 0, desc: '도심에서 가까운 산과 숲길' },
  { id: 30, name: '아바이마을', city: '속초', cat: '문화', min: 90, fee: 0, desc: '실향민이 정착해 만든 마을, 순대와 생선구이' },
  { id: 31, name: '설악산 국립공원', city: '속초', cat: '자연', min: 240, fee: 0, desc: '동해와 가까운 웅장한 산과 계곡' },
  { id: 32, name: '동피랑 벽화마을', city: '통영', cat: '문화', min: 90, fee: 0, desc: '언덕 골목을 따라 벽화가 이어지는 마을' },
  { id: 33, name: '미륵산 케이블카', city: '통영', cat: '체험', min: 90, fee: 15000, desc: '케이블카로 올라가 다도해 풍경을 내려다보는 곳' },
  { id: 34, name: '하회마을', city: '안동', cat: '문화', min: 150, fee: 10000, desc: '강이 감싸 도는 전통 마을과 하회탈' },
  { id: 35, name: '월영교', city: '안동', cat: '자연', min: 60, fee: 0, desc: '낙동강 위를 건너는 목교 산책길' },
  { id: 36, name: '순천만 습지', city: '순천', cat: '자연', min: 150, fee: 0, desc: '갈대밭과 갯벌을 따라 걷는 습지 산책로' },
  { id: 37, name: '순천만 국가정원', city: '순천', cat: '자연', min: 120, fee: 8000, desc: '사계절 꽃과 정원이 펼쳐지는 국가정원' },
  { id: 38, name: '고수동굴', city: '단양', cat: '자연', min: 60, fee: 6000, desc: '석회암이 만든 동굴을 따라 걷는 탐방' },
  { id: 39, name: '도담삼봉', city: '단양', cat: '자연', min: 60, fee: 0, desc: '남한강 한가운데 솟은 세 개의 바위봉우리' },
  { id: 40, name: '남이섬', city: '춘천', cat: '자연', min: 180, fee: 12000, desc: '나무가 우거진 섬, 자전거와 산책 길' },
  { id: 41, name: '춘천 닭갈비 골목', city: '춘천', cat: '음식', min: 60, fee: 0, desc: '철판에 볶은 닭갈비를 맛보는 골목' },
];
// 한국 지역 카드. en은 굵은 영문 라벨, wiki는 위키백과 문서 제목(대표 사진을 가져옵니다. 키 불필요).
const DESTS = [
  { en: 'SEOUL', ko: '서울', wiki: 'Seoul' },
  { en: 'BUSAN', ko: '부산', wiki: 'Busan' },
  { en: 'JEJU', ko: '제주', wiki: 'Jeju Island' },
  { en: 'GYEONGJU', ko: '경주', wiki: 'Gyeongju' },
  { en: 'JEONJU', ko: '전주', wiki: 'Jeonju' },
  { en: 'GANGNEUNG', ko: '강릉', wiki: 'Gangneung' },
  { en: 'YEOSU', ko: '여수', wiki: 'Yeosu' },
  { en: 'INCHEON', ko: '인천', wiki: 'Incheon' },
  { en: 'DAEGU', ko: '대구', wiki: 'Daegu' },
  { en: 'SOKCHO', ko: '속초', wiki: 'Sokcho' },
  { en: 'TONGYEONG', ko: '통영', wiki: 'Tongyeong' },
  { en: 'ANDONG', ko: '안동', wiki: 'Andong' },
  { en: 'SUNCHEON', ko: '순천', wiki: 'Suncheon' },
  { en: 'DANYANG', ko: '단양', wiki: 'Danyang County' },
  { en: 'CHUNCHEON', ko: '춘천', wiki: 'Chuncheon' },
];
const CITIES = DESTS.map((d) => d.ko);
const CATS = ['자연', '문화', '음식', '체험', '쇼핑'];
const EXP_CATS = ['교통', '숙박', '식비', '쇼핑', '기타'];
const KEY = 'travel-planner:v1';
const MAX_DAYS = 30;

const spotOf = (id) => SPOTS.find((s) => s.id === id);
const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s ?? '');
  return m ? new Date(+m[1], m[2] - 1, +m[3]) : null;
};
// 시작일·종료일을 모두 포함한 일수 (종료일이 빠르면 0 이하)
const span = (s, e) => {
  const a = parse(s);
  const b = parse(e);
  if (!a || !b) return 0;
  return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5) + 1;
};
const addDays = (s, n) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return fmt(d);
};
const emptyDay = () => ({ spots: [], expenses: [] });
const newTrip = (title = '나의 여행') => {
  const start = fmt(new Date());
  return { title, start, end: addDays(start, 2), budget: 0, days: [emptyDay(), emptyDay(), emptyDay()] };
};
const dayTotal = (d) => d.spots.reduce((a, id) => a + (spotOf(id)?.fee ?? 0), 0) + d.expenses.reduce((a, e) => a + e.amount, 0);
const hasContent = (d) => d.spots.length > 0 || d.expenses.length > 0;

function loadTrip(key, title) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    const n = span(saved?.start, saved?.end);
    if (n < 1 || n > MAX_DAYS) return newTrip(title);
    return {
      title: String(saved.title ?? title).slice(0, 40),
      start: saved.start,
      end: saved.end,
      budget: Math.max(0, Number(saved.budget) || 0),
      days: Array.from({ length: n }, (_, i) => ({
        spots: (saved.days?.[i]?.spots ?? []).filter((id) => spotOf(id)),
        expenses: (saved.days?.[i]?.expenses ?? []).filter((e) => e && e.amount > 0),
      })),
    };
  } catch {
    return newTrip(title);
  }
}

// 자연환경(시간대·계절)에 따라 아이콘이 바뀝니다. 네트워크 없이 기기 시간만 씁니다.
function natureOf(now = new Date()) {
  const h = now.getHours();
  if (h >= 19 || h < 6) return 'moon';
  const m = now.getMonth();
  if (m >= 2 && m <= 4) return 'blossom';
  if (m >= 5 && m <= 7) return 'sun';
  if (m >= 8 && m <= 10) return 'leaf';
  return 'snow';
}
function NatureIcon() {
  const kind = natureOf();
  return (
    <span className="ico" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {kind === 'moon' && <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />}
        {kind === 'sun' && (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </>
        )}
        {kind === 'leaf' && (
          <>
            <path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z" />
            <path d="M5 19l8-8" />
          </>
        )}
        {kind === 'snow' && <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />}
        {kind === 'blossom' && (
          <>
            {[0, 72, 144, 216, 288].map((a) => {
              const r = ((a - 90) * Math.PI) / 180;
              return <circle key={a} cx={12 + 5 * Math.cos(r)} cy={12 + 5 * Math.sin(r)} r="3" />;
            })}
            <circle cx="12" cy="12" r="1.6" />
          </>
        )}
      </svg>
    </span>
  );
}

// 위키백과 대표 사진: 여러 문서를 한 번의 요청으로 가져옵니다(CORS 허용, 키 불필요).
async function fetchPhotos(titles, signal, size = 640) {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    prop: 'pageimages',
    piprop: 'thumbnail',
    pithumbsize: String(size),
    redirects: '1',
    titles: titles.join('|'),
  });
  const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, { signal });
  if (!res.ok) throw new Error(String(res.status));
  const json = await res.json();
  const out = {};
  for (const p of Object.values(json.query?.pages ?? {})) if (p.thumbnail?.source) out[p.title] = p.thumbnail.source;
  return out;
}

// 팝업을 닫았다 다시 열 때 사진 목록을 또 받아오지 않도록 기억해 둡니다.
let photoCache = null;

const isWide = () => window.matchMedia('(min-width: 900px)').matches;

function Destinations({ t, lang, onPlan }) {
  const [photos, setPhotos] = useState(() => photoCache ?? {});
  const [state, setState] = useState(photoCache ? 'done' : 'loading');
  const [active, setActive] = useState(null); // 펼친 지역: 카드 줄 바로 아래에 열립니다.
  const [cols, setCols] = useState(() => (isWide() ? 5 : 2));
  const [big, setBig] = useState(null); // 펼친 지역의 큰 사진
  useEffect(() => {
    if (photoCache) return undefined;
    const ctrl = new AbortController();
    fetchPhotos(DESTS.map((d) => d.wiki), ctrl.signal)
      .then((m) => {
        photoCache = m;
        setPhotos(m);
        setState('done');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setState('error');
      });
    return () => ctrl.abort();
  }, []);

  // 펼친 지역의 큰 사진: 펼칠 때 한 장만 더 받아옵니다.
  useEffect(() => {
    setBig(null);
    if (!active) return undefined;
    const ctrl = new AbortController();
    fetchPhotos([active.wiki], ctrl.signal, 1280)
      .then((m) => setBig(m[active.wiki] ?? null))
      .catch(() => {});
    return () => ctrl.abort();
  }, [active]);

  // 화면 폭이 바뀌면 한 줄의 카드 수를 다시 맞춥니다.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = () => setCols(mq.matches ? 5 : 2);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Esc를 누르면 펼친 지역을 닫습니다.
  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const toggle = (d) => setActive((cur) => (cur?.en === d.en ? null : d));

  // 카드는 그대로 두고, 펼친 카드가 있는 줄의 끝에 상세 패널을 끼워 넣습니다.
  const openAt = active ? DESTS.findIndex((d) => d.en === active.en) : -1;
  const panelAfter = openAt >= 0 ? Math.min(DESTS.length, Math.ceil((openAt + 1) / cols) * cols) : -1;
  const items = [];
  DESTS.forEach((d, i) => {
    items.push(
      <DestCard
        key={d.en}
        d={d}
        t={t}
        lang={lang}
        src={photos[d.wiki]}
        state={state}
        open={active?.en === d.en}
        onToggle={() => toggle(d)}
      />,
    );
    if (i + 1 === panelAfter) {
      items.push(
        <li key={`panel-${active.en}`} className="dest-panel">
          <RegionView
            d={active}
            t={t}
            lang={lang}
            photo={big ?? photos[active.wiki] ?? null}
            spots={SPOTS.filter((s) => s.city === active.ko)}
            onClose={() => setActive(null)}
            onPlan={(ko) => {
              setActive(null);
              onPlan(ko);
            }}
          />
        </li>,
      );
    }
  });

  return (
    <section className="dest-section" aria-labelledby="dest-title">
      {active && <div className="dest-dim" aria-hidden="true" onClick={() => setActive(null)} />}
      <h2 id="dest-title">{t.dest.title}</h2>
      <ul className="dest-grid">{items}</ul>
      <p className="dest-credit">{t.dest.credit}</p>
    </section>
  );
}

// 관광지 팝업: 메인 화면을 살짝 어둡게 덮고 그 앞에 지역 카드를 띄웁니다. X, 바깥 클릭, Esc로 닫습니다.
function DestOverlay({ t, lang, onClose, onPlan }) {
  const rootRef = useRef(null);

  // 열려 있는 동안 뒤쪽 화면 스크롤을 막고, 닫히면 눌렀던 버튼으로 포커스를 돌려줍니다.
  useEffect(() => {
    const opener = document.activeElement;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    rootRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = prev;
      const back = opener?.isConnected && opener !== document.body ? opener : document.querySelector('.menu-btn');
      back?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const root = rootRef.current;
      if (!root) return;
      if (e.key === 'Escape') {
        // 지역 상세가 펼쳐져 있으면 그것부터 닫습니다(Destinations가 처리).
        if (!root.querySelector('.dest-panel')) onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = [...root.querySelectorAll('button, a[href]')].filter((el) => el.getClientRects().length > 0);
      const first = items[0];
      const last = items[items.length - 1];
      const now = document.activeElement;
      if (e.shiftKey && (now === first || now === root)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (now === last || !root.contains(now))) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return (
    <div className="dest-overlay" id="dest-overlay" role="dialog" aria-modal="true" aria-labelledby="dest-title" tabIndex={-1} ref={rootRef}>
      <div className="dest-scrim" aria-hidden="true" onClick={onClose} />
      <button className="dest-overlay-close" type="button" aria-label={t.dest.closeAll} onClick={onClose}>
        <span aria-hidden="true">✕</span>
      </button>
      <div className="dest-overlay-inner">
        <Destinations t={t} lang={lang} onPlan={onPlan} />
      </div>
    </div>
  );
}

function DestCard({ d, t, lang, src, state, open, onToggle }) {
  const [failed, setFailed] = useState(false);
  const showImg = Boolean(src) && !failed;
  return (
    <li className="dest">
      <button className="dest-open" type="button" aria-expanded={open} onClick={onToggle}>
        <span className="dest-photo">
          {showImg && (
            <img src={src} alt={t.dest.alt(d)} width="640" height="480" loading="lazy" onError={() => setFailed(true)} />
          )}
          {!showImg && state !== 'loading' && <span className="fallback">{t.dest.fail}</span>}
        </span>
        <span className="dest-en">{d.en}</span>
        {lang === 'ko' && <span className="dest-ko">{d.ko}</span>}
      </button>
    </li>
  );
}

function ExpenseForm({ onAdd, t }) {
  const [cat, setCat] = useState(EXP_CATS[0]);
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const P = t.planner;
  const submit = (e) => {
    e.preventDefault();
    const value = Math.round(Number(amount));
    if (!(value > 0)) return;
    onAdd({ id: Date.now().toString(36) + Math.random().toString(36).slice(2), cat, label: label.trim() || cat, amount: value });
    setLabel('');
    setAmount('');
  };
  return (
    <form className="exp-form" onSubmit={submit}>
      <select aria-label={P.expCat} value={cat} onChange={(e) => setCat(e.target.value)}>
        {EXP_CATS.map((c) => (
          <option key={c} value={c}>{t.exp[c]}</option>
        ))}
      </select>
      <input aria-label={P.expLabel} placeholder={P.expPh} maxLength={30} value={label} onChange={(e) => setLabel(e.target.value)} />
      <input aria-label={P.expAmt} type="number" min="0" placeholder={P.expAmtPh} value={amount} onChange={(e) => setAmount(e.target.value)} />
      <button className="btn sm" type="submit">{P.add}</button>
    </form>
  );
}

// 여행 계획 영역. 계정이 바뀌면 key가 바뀌어 그 계정의 저장 데이터를 새로 읽습니다.
function Planner({ storageKey, lang, t, city, setCity, cat, setCat, q, setQ }) {
  const P = t.planner;
  const [trip, setTrip] = useState(() => loadTrip(storageKey, P.defaultTitle));
  const [draft, setDraft] = useState({ start: trip.start, end: trip.end });
  const [dateErr, setDateErr] = useState('');
  const [target, setTarget] = useState(0);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(trip));
  }, [trip, storageKey]);
  useEffect(() => {
    setDraft({ start: trip.start, end: trip.end });
  }, [trip.start, trip.end]);

  const day = Math.min(target, trip.days.length - 1);
  const editDay = (i, fn) => setTrip((prev) => ({ ...prev, days: prev.days.map((d, j) => (j === i ? fn(d) : d)) }));
  const planned = new Set(trip.days.flatMap((d) => d.spots));
  const entry = trip.days.reduce((a, d) => a + d.spots.reduce((x, id) => x + (spotOf(id)?.fee ?? 0), 0), 0);
  const expenses = trip.days.flatMap((d) => d.expenses);
  const total = entry + expenses.reduce((a, e) => a + e.amount, 0);
  const byCat = (c) => expenses.filter((e) => e.cat === c).reduce((a, e) => a + e.amount, 0);
  const keyword = q.trim().toLowerCase();
  const spots = SPOTS.filter(
    (s) =>
      (city === '전체' || s.city === city) &&
      (cat === '전체' || s.cat === cat) &&
      (!keyword || s.name.toLowerCase().includes(keyword) || s.desc.toLowerCase().includes(keyword)),
  );

  const addSpot = (id) => {
    if (!planned.has(id)) editDay(day, (d) => ({ ...d, spots: [...d.spots, id] }));
  };
  const moveSpot = (i, id, dir) =>
    editDay(i, (d) => {
      const k = d.spots.indexOf(id);
      const j = k + dir;
      if (k < 0 || j < 0 || j >= d.spots.length) return d;
      const s = [...d.spots];
      [s[k], s[j]] = [s[j], s[k]];
      return { ...d, spots: s };
    });
  const removeSpot = (i, id) => editDay(i, (d) => ({ ...d, spots: d.spots.filter((x) => x !== id) }));
  const addExpense = (i, e) => editDay(i, (d) => ({ ...d, expenses: [...d.expenses, e] }));
  const removeExpense = (i, id) => editDay(i, (d) => ({ ...d, expenses: d.expenses.filter((e) => e.id !== id) }));

  // 날짜 범위를 바꿉니다. 줄어드는 날짜에 내용이 있으면 확인을 받습니다.
  const applyDates = (start, end) => {
    const n = span(start, end);
    if (trip.days.slice(n).some(hasContent) && !window.confirm(P.dayConfirm(n + 1))) return false;
    setTrip((prev) => ({ ...prev, start, end, days: Array.from({ length: n }, (_, i) => prev.days[i] ?? emptyDay()) }));
    return true;
  };
  const changeDate = (key, value) => {
    const next = { ...draft, [key]: value };
    setDraft(next);
    const n = span(next.start, next.end);
    if (!parse(next.start) || !parse(next.end)) return setDateErr(P.err.dateMissing);
    if (n < 1) return setDateErr(P.err.dateOrder);
    if (n > MAX_DAYS) return setDateErr(P.err.dateMax(MAX_DAYS));
    setDateErr('');
    if (!applyDates(next.start, next.end)) setDraft({ start: trip.start, end: trip.end });
  };

  const reset = () => {
    if (window.confirm(P.resetConfirm)) setTrip(newTrip(P.defaultTitle));
  };

  const left = trip.budget - total;
  const cityLabel = (c) => (c === '전체' ? t.spots.all ?? '전체' : t.city[c]);
  const catLabel = (c) => (c === '전체' ? '전체' : t.cat[c]);

  return (
    <div className="layout">
      <section id="spots" className="panel">
        <div className="row">
          <h2>{t.spots.title}</h2>
          <label className="inline">
            {t.spots.dayPick}
            <select aria-label={t.spots.dayPick} value={day} onChange={(e) => setTarget(Number(e.target.value))}>
              {trip.days.map((_, i) => (
                <option key={i} value={i}>{P.day(i + 1)}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="filters">
          <input type="search" aria-label={t.spots.search} placeholder={t.spots.searchPh} value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label={t.spots.city} value={city} onChange={(e) => setCity(e.target.value)}>
            {['전체', ...CITIES].map((c) => (
              <option key={c} value={c}>{cityLabel(c)}</option>
            ))}
          </select>
          <select aria-label={t.spots.cat} value={cat} onChange={(e) => setCat(e.target.value)}>
            {['전체', ...CATS].map((c) => (
              <option key={c} value={c}>{catLabel(c)}</option>
            ))}
          </select>
        </div>
        <p className="count">{t.spots.count(spots.length)}</p>
        <ul className="grid">
          {spots.map((s) => (
            <li key={s.id} className="card">
              <div className="body">
                <h3>{s.name}</h3>
                <p className="meta">{t.city[s.city]} · {t.cat[s.cat]} · {dur(s.min, lang)}</p>
                <p className="desc">{s.desc}</p>
              </div>
              <div className="foot">
                <span className="meta">{s.fee ? t.spots.fee(won(s.fee, lang)) : t.spots.free}</span>
                <a className="dir-link" href={directionsUrl(s)} target="_blank" rel="noopener noreferrer">{t.spots.directions}</a>
                <button className="btn sm" disabled={planned.has(s.id)} onClick={() => addSpot(s.id)}>
                  {planned.has(s.id) ? t.spots.added : t.spots.add(day + 1)}
                </button>
              </div>
            </li>
          ))}
        </ul>
        {spots.length === 0 && <p className="empty">{t.spots.empty}</p>}
      </section>

      <section id="planner" className="panel">
        <h2>{P.title}</h2>
        <div className="trip-form">
          <label className="field">
            {P.name}
            <input aria-label={P.name} maxLength={40} value={trip.title} onChange={(e) => setTrip((prev) => ({ ...prev, title: e.target.value }))} />
          </label>
          <div className="two">
            <label className="field">
              {P.start}
              <input aria-label={P.start} type="date" value={draft.start} onChange={(e) => changeDate('start', e.target.value)} />
            </label>
            <label className="field">
              {P.end}
              <input aria-label={P.end} type="date" value={draft.end} onChange={(e) => changeDate('end', e.target.value)} />
            </label>
          </div>
          {dateErr ? <p className="err" role="alert">{dateErr}</p> : <p className="hint">{P.days(trip.days.length)}</p>}
          <label className="field">
            {P.budget}
            <input
              aria-label={P.budgetAria}
              type="number"
              min="0"
              step="10000"
              placeholder="500000"
              value={trip.budget || ''}
              onChange={(e) => setTrip((prev) => ({ ...prev, budget: Math.max(0, Math.round(Number(e.target.value)) || 0) }))}
            />
          </label>
        </div>

        <div className="summary">
          <div className="sum-total">
            <span>{P.total}</span>
            <strong>{won(total, lang)}</strong>
          </div>
          <dl className="cats">
            <div><dt>{P.entry}</dt><dd>{won(entry, lang)}</dd></div>
            {EXP_CATS.map((c) => (
              <div key={c}><dt>{t.exp[c]}</dt><dd>{won(byCat(c), lang)}</dd></div>
            ))}
          </dl>
          {trip.budget > 0 && (
            <p className={`budget ${left >= 0 ? 'ok' : 'over'}`}>
              {left >= 0 ? P.left(won(left, lang)) : P.over(won(-left, lang))}
            </p>
          )}
        </div>

        {trip.days.map((d, i) => (
          <article key={i} className="day">
            <header className="day-head">
              <div>
                <h3>{P.day(i + 1)}</h3>
                <p className="meta">{dayLabel(parse(addDays(trip.start, i)), lang)}</p>
              </div>
              <strong className="day-total">{won(dayTotal(d), lang)}</strong>
            </header>

            {d.spots.length === 0 ? (
              <p className="empty">{P.noStops}</p>
            ) : (
              <ol className="stops">
                {d.spots.map((id, k) => {
                  const s = spotOf(id);
                  return (
                    <li key={id} className="stop">
                      <span className="stop-no" aria-hidden="true">{k + 1}</span>
                      <div className="stop-info">
                        <b>{s.name}</b>
                        <span className="meta">{dur(s.min, lang)} · {s.fee ? won(s.fee, lang) : t.spots.free}</span>
                      </div>
                      <button className="icon" aria-label={P.up(s.name)} disabled={k === 0} onClick={() => moveSpot(i, id, -1)}>↑</button>
                      <button className="icon" aria-label={P.down(s.name)} disabled={k === d.spots.length - 1} onClick={() => moveSpot(i, id, 1)}>↓</button>
                      <button className="icon del" aria-label={P.remove(s.name)} onClick={() => removeSpot(i, id)}>✕</button>
                    </li>
                  );
                })}
              </ol>
            )}

            <div className="exp">
              <h4>{P.expenses}</h4>
              {d.expenses.map((e) => (
                <div key={e.id} className="exp-row">
                  <span className="grow">{t.exp[e.cat] ?? e.cat} · {e.label}</span>
                  <b>{won(e.amount, lang)}</b>
                  <button className="icon del" aria-label={P.expDelete(e.label)} onClick={() => removeExpense(i, e.id)}>✕</button>
                </div>
              ))}
              <ExpenseForm onAdd={(e) => addExpense(i, e)} t={t} />
            </div>
          </article>
        ))}

        <div className="end">
          <button className="btn danger" onClick={reset}>{P.reset}</button>
        </div>
      </section>
    </div>
  );
}

// 예전 버전이 탭에 저장해 둔 영상 API 키를 지웁니다. 이 앱은 더 이상 키를 쓰지 않습니다.
try {
  sessionStorage.removeItem('travel-planner:tour-key');
} catch {
  /* 저장소를 쓸 수 없는 환경이면 무시합니다 */
}

export default function App() {
  const [lang, setLang] = useState(() => (localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ko'));
  const [user, setUser] = useState(currentUser);
  const [auth, setAuth] = useState(null); // null | 'login' | 'signup'
  const [notice, setNotice] = useState('');
  const [city, setCity] = useState('전체');
  const [cat, setCat] = useState('전체');
  const [q, setQ] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false); // 관광지 팝업
  const [theme, setTheme] = useState(readTheme);
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);
  useEffect(() => initMotion(), []);
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    return applyTheme(theme);
  }, [theme]);
  useEffect(() => {
    if (!notice) return undefined;
    const id = setTimeout(() => setNotice(''), 3000);
    return () => clearTimeout(id);
  }, [notice]);

  const storageKey = user ? `${KEY}:${user.id}` : KEY;

  const goTo = (c) => {
    setCity(c);
    setCat('전체');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('spots')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  // 팝업에서 지역을 고르면 팝업을 닫은 뒤 그 지역의 관광지 목록으로 이동합니다.
  const planFromOverlay = (c) => {
    setDestOpen(false);
    requestAnimationFrame(() => goTo(c));
  };

  const onAuthDone = (u, isNew) => {
    setUser(u);
    setAuth(null);
    setNotice(isNew ? t.auth.welcome(u.name) : t.auth.back(u.name));
  };

  const logout = () => {
    signOut();
    setUser(null);
  };

  return (
    <div className="app">
      <header className="topbar">
        <a className="logo" href="#top">
          <img className="logo-mark logo-light" src={logoLight} alt="" />
          <img className="logo-mark logo-dark" src={logoDark} alt="" />
          KOREA TRIP
        </a>
        <nav aria-label="주요 메뉴">
          <button className="nav-btn" type="button" aria-haspopup="dialog" aria-expanded={destOpen} onClick={() => setDestOpen(true)}>
            {t.nav.spots}
          </button>
          <a href="#planner">{t.nav.planner}</a>
        </nav>
        <div className="account">
          {user ? (
            <>
              <span className="hello">{user.name}</span>
              <button className="link-btn" type="button" onClick={logout}>{t.logout}</button>
            </>
          ) : (
            <>
              <button className="link-btn" type="button" onClick={() => setAuth('login')}>{t.login}</button>
              <button className="btn-outline" type="button" onClick={() => setAuth('signup')}>{t.signup}</button>
            </>
          )}
          <select className="lang" aria-label={t.langLabel} value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">EN</option>
            <option value="ko">KO</option>
          </select>
        </div>
        <HeaderMenu
          open={menuOpen}
          onToggle={() => setMenuOpen((o) => !o)}
          onClose={() => setMenuOpen(false)}
          onDestinations={() => setDestOpen(true)}
          theme={theme}
          onTheme={setTheme}
          t={t}
        />
      </header>

      <section className="hero" id="top">
        <HeroVideo credit={t.hero.credit} />
        <div className="hero-shade" />
        <div className="hero-body">
          <p className="hero-kicker">{t.hero.kicker}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="pills">
            <button className="pill" type="button" onClick={() => goTo('서울')}><NatureIcon />{t.hero.seoul}</button>
            <button className="pill" type="button" onClick={() => goTo('부산')}><NatureIcon />{t.hero.busan}</button>
            <button className="pill" type="button" onClick={() => goTo('제주')}><NatureIcon />{t.hero.jeju}</button>
          </div>
        </div>
      </section>

      <a className="jump" href="#planner">{t.hero.jump}</a>

      <div className="stage">
        <Planner
          key={storageKey}
          storageKey={storageKey}
          lang={lang}
          t={t}
          city={city}
          setCity={setCity}
          cat={cat}
          setCat={setCat}
          q={q}
          setQ={setQ}
        />
      </div>

      <footer className="note">{t.footer}</footer>

      {destOpen && <DestOverlay t={t} lang={lang} onClose={() => setDestOpen(false)} onPlan={planFromOverlay} />}
      {auth && <Auth mode={auth} onMode={setAuth} onClose={() => setAuth(null)} onDone={onAuthDone} t={t} />}
      {notice && <p className="notice" role="status">{notice}</p>}
    </div>
  );
}
