import React from 'react';

const STACK_TEXT =
  'GenAI · RAG Pipelines · LLMs · Sentence-BERT · BERT-NER · Python · FastAPI · Flask · scikit-learn · TensorFlow.js · React · Node.js · Express · MongoDB · WebRTC · Tailwind CSS · JWT · REST APIs · WhatsApp Automation · ';

export default function Ticker() {
  return (
    <div className="ticker mono" aria-label="Technology stack">
      <div className="ticker-track">
        <span>{STACK_TEXT}</span>
        <span aria-hidden="true">{STACK_TEXT}</span>
      </div>
    </div>
  );
}
