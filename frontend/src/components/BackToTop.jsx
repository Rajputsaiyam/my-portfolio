import React from 'react';

export default function BackToTop({ show }) {
  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      id="back-top"
      className={`back-top${show ? ' show' : ''}`}
      aria-label="Back to top"
      onClick={scrollToTop}
    >
      &uarr;
    </button>
  );
}
