import React, { useEffect, useState } from 'react';

export default function TrackRecord({ trackRecord = [] }) {
  const [autoIndex, setAutoIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);

  const isInteracting = hoveredIndex !== null || focusedIndex !== null;
  const activeIndex = hoveredIndex ?? focusedIndex ?? autoIndex;

  useEffect(() => {
    if (isInteracting || trackRecord.length <= 1) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const id = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % trackRecord.length);
    }, 1000);

    return () => window.clearInterval(id);
  }, [isInteracting, trackRecord.length]);

  return (
    <section className="section reveal">
      <p className="mono label">// track record</p>
      <h2>Experience &amp; credibility</h2>
      <div
        className={`record record-timeline${isInteracting ? ' is-paused' : ''}`}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {trackRecord.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <article
              key={item.title}
              className={`record-card${isActive ? ' is-selected' : ''}`}
              tabIndex={0}
              onMouseEnter={() => {
                setHoveredIndex(idx);
                setAutoIndex(idx);
              }}
              onFocus={() => {
                setFocusedIndex(idx);
                setAutoIndex(idx);
              }}
              onBlur={() => setFocusedIndex(null)}
            >
              <span className="record-node" aria-hidden="true" />
              <p className="mono record-period">{item.period}</p>
              <h3>{item.title}</h3>
              <p className="record-desc">{item.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
