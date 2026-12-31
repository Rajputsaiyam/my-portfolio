import React, { useState } from 'react';

export default function Niches({ niches = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <section className="section reveal">
      <p className="mono label">// who i build for</p>
      <h2>Where my proof already sits</h2>
      <div className="niches-grid">
        {niches.map((niche, index) => {
          const isSelected = index === selectedIndex;
          return (
            <article
              key={niche.tag}
              className={isSelected ? 'is-selected' : ''}
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIndex(index);
                }
              }}
            >
              <p className="mono">{niche.tag}</p>
              <p>{niche.problem}</p>
              <ul className="does">
                {niche.bullets?.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
              <p className="mono built">{niche.built}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
