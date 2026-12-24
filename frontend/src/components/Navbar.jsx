import React, { useState, useEffect, useRef, useCallback } from 'react';

const desktopNavItems = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

const mobileNavItems = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'creator', label: 'Creator' },
  { id: 'faq', label: 'FAQ' },
  { id: 'enquiry', label: 'Start a project' },
];

export default function Navbar({ activeId, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const isDark = theme === 'dark';

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="nav">
      <a className="brand" href="#top" onClick={closeMenu}>
        sr<span className="accent">.</span> freelance
      </a>

      <nav aria-label="Main">
        {desktopNavItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={isActive ? 'active' : undefined}
              aria-current={isActive ? 'true' : undefined}
            >
              {item.label}
            </a>
          );
        })}

        <button
          type="button"
          className="theme-toggle mobile-only-theme mono"
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <svg className="icon-moon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
          </svg>
          <svg className="icon-sun" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
          </svg>
        </button>

        <button
          ref={toggleBtnRef}
          type="button"
          className={`hamburger-btn${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>

        <a className="nav-cta" href="#enquiry" onClick={closeMenu}>
          Start a project
        </a>
      </nav>

      {menuOpen && (
        <div id="mobile-nav-menu" className="mobile-menu" role="menu">
          {mobileNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              role="menuitem"
              className={`mobile-menu-link${activeId === item.id ? ' active' : ''}`}
              onClick={closeMenu}
            >
              <span>{item.label}</span>
              <span className="mono accent">&rarr;</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
