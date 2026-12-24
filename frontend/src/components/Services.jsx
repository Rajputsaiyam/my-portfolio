import React from 'react';

export default function Services({ services = [] }) {
  return (
    <section id="services" className="section reveal">
      <p className="mono label">// what i build</p>
      <h2>Services wired as nodes</h2>
      <p className="section-intro">Four building blocks. Use one, or combine them into a complete system.</p>
      <div className="nodes">
        {services.map((service) => (
          <article key={service.id} className="node-row" tabIndex={0}>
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
        ))}
      </div>
    </section>
  );
}
