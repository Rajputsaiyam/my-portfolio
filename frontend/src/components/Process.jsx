import React from 'react';

export default function Process({ hireOptions = [], processSteps = [] }) {
  return (
    <section id="process" className="section reveal">
      <p className="mono label">// hire me directly</p>
      <h2>Work with me directly</h2>
      <p className="section-intro">
        You talk to the person building it, and get a written scope before any work starts.
      </p>
      <div className="hire">
        {hireOptions.map((opt) => (
          <article key={opt.title}>
            <p className="mono">{opt.tag}</p>
            <h3>{opt.title}</h3>
            <ul className="does">
              {opt.bullets?.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mono label process-sub">// how it works</p>
      <ol className="steps">
        {processSteps.map((step) => (
          <li key={step.step}>
            <span className="mono">{step.step}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
