import React, { useEffect, useState } from 'react';

export default function Process({ hireOptions = [], processSteps = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [autoStep, setAutoStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [focusedStep, setFocusedStep] = useState(null);

  const isStepInteracting = hoveredStep !== null || focusedStep !== null;
  const activeStep = hoveredStep ?? focusedStep ?? autoStep;
  const progressPct = processSteps.length > 0 ? ((activeStep + 1) / processSteps.length) * 100 : 0;

  useEffect(() => {
    if (isStepInteracting || processSteps.length <= 1) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const id = window.setInterval(() => {
      setAutoStep((prev) => (prev + 1) % processSteps.length);
    }, 1000);

    return () => window.clearInterval(id);
  }, [isStepInteracting, processSteps.length]);

  return (
    <section id="process" className="section reveal">
      <p className="mono label">// hire me directly</p>
      <h2>Work with me directly</h2>
      <p className="section-intro">
        You talk to the person building it, and get a written scope before any work starts.
      </p>
      <div className="hire">
        {hireOptions.map((opt, index) => {
          const isSelected = index === selectedIndex;
          return (
            <article
              key={opt.title}
              className={isSelected ? 'is-selected' : ''}
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => setSelectedIndex(isSelected ? null : index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIndex(isSelected ? null : index);
                }
              }}
            >
              <p className="mono">{opt.tag}</p>
              <h3>{opt.title}</h3>
              <ul className="does">
                {opt.bullets?.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <p className="mono label process-sub">// how it works</p>
      <ol
        className={`steps steps-enhanced${isStepInteracting ? ' is-paused' : ''}`}
        style={{ '--step-progress': `${progressPct}%` }}
        onMouseLeave={() => setHoveredStep(null)}
      >
        {processSteps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <li
              key={step.step}
              className={`step-card${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
              tabIndex={0}
              onMouseEnter={() => {
                setHoveredStep(idx);
                setAutoStep(idx);
              }}
              onFocus={() => {
                setFocusedStep(idx);
                setAutoStep(idx);
              }}
              onBlur={() => setFocusedStep(null)}
            >
              <span className="step-node" aria-hidden="true" />
              <span className="mono step-badge">{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
