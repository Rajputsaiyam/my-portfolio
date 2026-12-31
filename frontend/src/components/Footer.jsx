import React, { useState } from 'react';
import { CALENDLY_URL } from '../config/booking';

const EMAIL = 'saiyamrajput71@gmail.com';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-cta-card">
        <div className="footer-cta-copy">
          <p className="mono footer-status">
            <span className="dot" aria-hidden="true" /> open for AI, SaaS &amp; full-stack builds
          </p>
          <h2>Have something worth shipping?</h2>
          <p className="footer-cta-sub">
            Direct scope, clean architecture, and production code — from MVP to live deployment.
          </p>
        </div>
        <div className="footer-cta-actions">
          <a
            className="btn btn-solid"
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book an intro call ↗
          </a>
          <a
            className="btn"
            href="/Aiml_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume ↗
          </a>
        </div>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">
            Saiyam Rajput<span className="accent">.</span>
          </p>
          <p className="footer-tagline">
            AI/ML &amp; Full-Stack Developer building RAG pipelines, LLM agents, SaaS products, and CRM automations.
          </p>
          <div className="footer-email-row">
            <a className="mono footer-email-link" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <button
              type="button"
              className={`mono footer-copy-btn${copied ? ' is-copied' : ''}`}
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="footer-col">
          <p className="mono footer-col-title">// navigate</p>
          <ul>
            <li><a href="#work">Selected work</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#process">How it works</a></li>
            <li><a href="#enquiry">Start a project</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="mono footer-col-title">// connect</p>
          <ul>
            <li>
              <a href="https://github.com/Rajputsaiyam" target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/saiyam-rajput-b415642ba/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/crackitwithsam71/"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram (@crackitwithsam71)"
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href="/Aiml_resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume PDF <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        SAIYAM RAJPUT
      </div>

      <div className="footer-bottom mono">
        <p>&copy; {new Date().getFullYear()} Saiyam Rajput &middot; Engineered end-to-end</p>
      </div>
    </footer>
  );
}
