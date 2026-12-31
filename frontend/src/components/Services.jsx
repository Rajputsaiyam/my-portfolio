import React, { useEffect, useState } from 'react';

export default function Services({ services = [] }) {
  const [autoIndex, setAutoIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);

  const isInteracting = hoveredIndex !== null || focusedIndex !== null;
  const activeIndex = hoveredIndex ?? focusedIndex ?? autoIndex;

  useEffect(() => {
    if (isInteracting || services.length <= 1) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const id = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % services.length);
    }, 1000);

    return () => window.clearInterval(id);
  }, [isInteracting, services.length]);

  return (
    <section id="services" className="section reveal">
      <p className="mono label">// what i build</p>
      <h2>Services wired as nodes</h2>
      <p className="section-intro">Four building blocks. Use one, or combine them into a complete system.</p>
      <div
        className={`nodes${isInteracting ? ' is-paused' : ''}`}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {services.map((service, index) => {
          const isActive = index === activeIndex;
          return (
            <article
              key={service.id}
              className={`node-row${isActive ? ' is-active' : ''}`}
              tabIndex={0}
              onMouseEnter={() => {
                setHoveredIndex(index);
                setAutoIndex(index);
              }}
              onFocus={() => {
                setFocusedIndex(index);
                setAutoIndex(index);
              }}
              onBlur={() => setFocusedIndex(null)}
            >
              <p className="mono node-id">
                {service.id} <span>{service.tag}</span>
              </p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="does">
                {service.bullets?.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
              <p className="mono stack">{service.stack?.join(' · ')}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
