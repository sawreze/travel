import { useEffect, useRef } from 'react';

// 헤더 햄버거 메뉴: 바로가기 링크와 설정(테마)
export default function HeaderMenu({ open, onToggle, onClose, onDestinations, theme, onTheme, t }) {
  const M = t.menu;
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) onClose();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div className="hmenu" ref={wrapRef}>
      <button
        className="menu-btn"
        type="button"
        aria-label={open ? M.close : M.open}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={onToggle}
      >
        <span />
        <span />
        <span />
      </button>
      {open && (
        <div className="menu-panel" id="site-menu">
          <p className="menu-title">{M.links}</p>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              onClose();
              onDestinations();
            }}
          >
            {M.spots}
          </button>
          <a href="#spots" onClick={onClose}>{t.spots.title}</a>
          <a href="#planner" onClick={onClose}>{M.planner}</a>
          <p className="menu-title">{M.settings}</p>
          <fieldset className="theme-opts">
            <legend>{M.theme}</legend>
            {['auto', 'light', 'dark'].map((v) => (
              <label key={v}>
                <input type="radio" name="theme" value={v} checked={theme === v} onChange={() => onTheme(v)} />
                {M[v]}
              </label>
            ))}
          </fieldset>
        </div>
      )}
    </div>
  );
}
