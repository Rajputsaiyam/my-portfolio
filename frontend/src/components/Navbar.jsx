import React from 'react';

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

export default function Navbar({ activeId, theme, spinning, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <header className="nav">
      <a className="brand" href="#top">
        sr<span className="accent">.</span> freelance
      </a>
      <nav aria-label="Main">
        {navItems.map((item) => {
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
          id="theme-toggle"
          className={`theme-toggle mono${spinning ? ' spin' : ''}`}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
          </svg>
          <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
          </svg>
          <span className="theme-label">{isDark ? 'Light' : 'Dark'}</span>
        </button>
        <a className="nav-cta" href="#enquiry">
          Start a project
        </a>
      </nav>
    </header>
  );
}
