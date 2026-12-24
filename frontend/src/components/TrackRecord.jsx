import React from 'react';

export default function TrackRecord({ trackRecord = [] }) {
  return (
    <section className="section reveal">
      <p className="mono label">// track record</p>
      <h2>Experience &amp; credibility</h2>
      <div className="record">
        {trackRecord.map((item) => (
          <article key={item.title}>
            <p className="mono">{item.period}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
