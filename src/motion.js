import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 디즈니 애니메이션 12원칙을 버튼 동작에 적용했습니다.
// 예비 동작(anticipation): 누르기 직전에 살짝 눌림
// 찌그러뜨리기와 늘이기(squash & stretch): 누른 뒤 납작했다가 튕김
// 따라오는 움직임(follow-through): 떼고 나서 탄성 있게 제자리로
// 보조 동작(secondary action): 버튼 안의 아이콘이 함께 흔들림
// 느리게 들어가고 나오기(slow in/out): 커서를 따라가는 감속
const PRESS = '.btn, .pill, .icon, .jump';
const CARD = '.dest';

export function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const pullers = new WeakMap();
  const pullOf = (el) => {
    if (!pullers.has(el)) {
      pullers.set(el, {
        x: gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' }),
      });
    }
    return pullers.get(el);
  };

  // 커서가 들어오면 아이콘이 흔들리고 카드가 살짝 올라옵니다.
  const over = (e) => {
    const el = e.target.closest?.(PRESS);
    if (el && !el.disabled && !el.contains(e.relatedTarget)) {
      const icon = el.querySelector('.ico');
      if (icon) gsap.fromTo(icon, { rotate: -14 }, { rotate: 0, duration: 0.7, ease: 'elastic.out(1, 0.35)' });
    }
    const card = e.target.closest?.(CARD);
    if (card && !card.contains(e.relatedTarget)) gsap.to(card, { scale: 1.03, duration: 0.35, ease: 'back.out(2)' });
  };

  // 커서가 나가면 자석처럼 제자리로 돌아옵니다.
  const out = (e) => {
    const el = e.target.closest?.(PRESS);
    if (el && !el.contains(e.relatedTarget)) {
      gsap.to(el, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
    }
    const card = e.target.closest?.(CARD);
    if (card && !card.contains(e.relatedTarget)) gsap.to(card, { scale: 1, duration: 0.35, ease: 'power2.out' });
  };

  // 마우스를 따라 조금 끌려옵니다(자석 효과). 터치는 건너뜁니다.
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest?.(PRESS);
    if (!el || el.disabled) return;
    const r = el.getBoundingClientRect();
    const p = pullOf(el);
    p.x(((e.clientX - r.left) / r.width - 0.5) * 10);
    p.y(((e.clientY - r.top) / r.height - 0.5) * 8);
  };

  // 누르는 순간: 예비 동작으로 살짝 눌립니다.
  const down = (e) => {
    const el = e.target.closest?.(PRESS);
    if (!el || el.disabled) return;
    gsap.to(el, { scaleX: 0.92, scaleY: 0.92, duration: 0.09, ease: 'power2.in', overwrite: 'auto' });
  };

  // 손을 떼면: 찌그러졌다가 탄성 있게 원래 크기로 돌아옵니다.
  const up = (e) => {
    const el = e.target.closest?.(PRESS);
    if (!el || el.disabled) return;
    gsap
      .timeline({ overwrite: 'auto' })
      .to(el, { scaleX: 1.08, scaleY: 0.9, duration: 0.12, ease: 'power2.out' })
      .to(el, { scaleX: 1, scaleY: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
  };

  // 목록 항목: 화면에 들어올 때 아래에서 사르륵 떠오릅니다. 새로 그려진 항목(필터·추가)도 같은 방식으로 뜹니다.
  const SOFT = '.card, .stop, .day, .dest, .exp-row, .region-spot';
  const seen = new WeakSet();
  const reveal = (el) => {
    if (seen.has(el)) return;
    seen.add(el);
    const i = Array.from(el.parentElement?.children ?? []).indexOf(el) % 8;
    const scroller = el.closest('.dest-overlay') ?? undefined; // 팝업 안의 항목은 팝업 자체의 스크롤을 기준으로 뜹니다.
    gsap.fromTo(
      el,
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: i * 0.07,
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: el, scroller, start: 'top 94%', once: true },
      },
    );
  };
  const scan = (root) => {
    if (root.matches?.(SOFT)) reveal(root);
    root.querySelectorAll?.(SOFT).forEach(reveal);
  };
  scan(document.body);
  const observer = new MutationObserver((records) => {
    for (const r of records) r.addedNodes.forEach((n) => n.nodeType === 1 && scan(n));
    // 화면에서 사라진 항목(닫힌 팝업 등)의 트리거를 정리합니다.
    if (records.some((r) => r.removedNodes.length)) {
      ScrollTrigger.getAll().forEach((st) => st.trigger && !st.trigger.isConnected && st.kill());
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  document.addEventListener('pointerover', over);
  document.addEventListener('pointerout', out);
  document.addEventListener('pointermove', move);
  document.addEventListener('pointerdown', down);
  document.addEventListener('pointerup', up);

  return () => {
    document.removeEventListener('pointerover', over);
    document.removeEventListener('pointerout', out);
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerdown', down);
    document.removeEventListener('pointerup', up);
    observer.disconnect();
    document.querySelectorAll(`${PRESS}, ${CARD}, ${SOFT}`).forEach((el) => gsap.killTweensOf(el));
  };
}
