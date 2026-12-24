import React from 'react';

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

export default function Navbar({ activeId }) {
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
        <a className="nav-cta" href="#enquiry">
          Start a project
        </a>
      </nav>
    </header>
  );
}
