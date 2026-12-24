import React from 'react';

export default function Niches({ niches = [] }) {
  return (
    <section className="section reveal">
      <p className="mono label">// who i build for</p>
      <h2>Where my proof already sits</h2>
      <div className="niches-grid">
        {niches.map((niche) => (
          <article key={niche.tag}>
            <p className="mono">{niche.tag}</p>
            <p>{niche.problem}</p>
            <ul className="does">
              {niche.bullets?.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
            <p className="mono built">{niche.built}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
