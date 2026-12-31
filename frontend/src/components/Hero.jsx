import React, { useEffect, useRef, useState } from 'react';
import { CALENDLY_URL } from '../config/booking';
import ProfileHub from './ProfileHub';

const AVAIL_PHRASES = [
  'AI, SaaS & product builds',
  'GenAI & RAG pipelines',
  'full-stack MERN apps',
  'CRM & WhatsApp automation',
];

function AvailTyping() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(AVAIL_PHRASES[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const current = AVAIL_PHRASES[phraseIdx];
    let delay = deleting ? 32 : 55;

    if (!deleting && charCount === current.length) {
      delay = 1600;
    } else if (deleting && charCount === 0) {
      delay = 280;
    }

    const id = window.setTimeout(() => {
      if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount === 0) {
        setDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % AVAIL_PHRASES.length);
      } else {
        setCharCount((prev) => prev + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [phraseIdx, charCount, deleting]);

  return (
    <span className="avail-typing">
      {AVAIL_PHRASES[phraseIdx].slice(0, charCount)}
      <span className="avail-cursor" aria-hidden="true" />
    </span>
  );
}

function StatValue({ stat }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const target = Number(stat.count);
    const decimals = Number(stat.decimals || 0);
    const prefix = stat.prefix || '';
    const suffix = stat.suffix || '';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderFinal = () => {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
    };

    if (reduced || Number.isNaN(target) || !('IntersectionObserver' in window)) {
      renderFinal();
      return undefined;
    }

    const animate = () => {
      let start = null;
      const duration = 1300;
      const frame = (now) => {
        if (!start) start = now;
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
        if (p < 1) window.requestAnimationFrame(frame);
      };
      window.requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stat]);

  return <dt ref={ref}>{stat.label}</dt>;
}

export default function Hero({ stats = [] }) {
  return (
    <section className="hero reveal">
      <div className="hero-copy">
        <p className="mono avail">
          <span className="dot" aria-hidden="true" /> available for <AvailTyping />
        </p>
        <p className="mono">Hi, I&rsquo;m Saiyam Rajput &mdash;</p>
        <h1>
          <span className="line-mask">
            <span className="line-inner">I engineer &amp; build</span>
          </span>{' '}
          <span className="line-mask">
            <span className="line-inner">GenAI, SaaS &amp; full-stack</span>
          </span>{' '}
          <span className="line-mask">
            <span className="line-inner accent-line">systems &amp; automations that run your business.</span>
          </span>
        </h1>
        <p className="lede">
          AI/ML &amp; Full-Stack Developer. I architect and ship complete products &mdash;{' '}
          <strong>RAG pipelines, LLM agents, FastAPI ML backends, WebRTC, and React/Node platforms</strong> &mdash;
          not just isolated UIs. Six months shipping production CRM &amp; WhatsApp automation at Leadbug, plus
          AI career and agritech products of my own.
        </p>
        <div className="hero-keywords mono" aria-label="Core expertise">
          <span>GenAI &amp; RAG</span>
          <span>LLMs &amp; FastAPI</span>
          <span>Full-Stack SaaS</span>
          <span>MERN &amp; REST</span>
          <span>CRM Automation</span>
          <span>WebRTC &amp; ML</span>
        </div>
        <div className="hero-ctas">
          <a className="btn btn-solid" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Book an intro call ↗
          </a>
          <a className="btn" href="#enquiry">
            Start a project
          </a>
          <a className="btn" href="#work">
            See the work
          </a>
          <a
            className="btn"
            href="/Aiml_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Saiyam_Rajput_AIML_Resume_v8.pdf"
          >
            Resume PDF
          </a>
        </div>
        <p className="mono verbs">
          Design <span aria-hidden="true">&rarr;</span> Build <span aria-hidden="true">&rarr;</span> Automate{' '}
          <span aria-hidden="true">&rarr;</span> Deploy
        </p>
        <dl className="stats">
          {stats.map((stat) => (
            <div key={stat.dd}>
              <StatValue stat={stat} />
              <dd>{stat.dd}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ProfileHub />
    </section>
  );
}
