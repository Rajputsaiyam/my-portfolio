import React, { useState } from 'react';

export default function Faq({ faqs = [] }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq" className="section reveal">
      <p className="mono label">// faq</p>
      <h2>Before you ask</h2>
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <details
            key={faq.question}
            open={isOpen}
            onClick={(e) => {
              e.preventDefault();
              setOpenIdx(isOpen ? null : idx);
            }}
          >
            <summary>{faq.question}</summary>
            <p className="faq-body">{faq.answer}</p>
          </details>
        );
      })}
    </section>
  );
}
