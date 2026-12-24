import React from 'react';

const INSTAGRAM_URL = 'https://www.instagram.com/crackitwithsam71/';

const COLLAB_MAILTO = (() => {
  const subject = 'Reel / Brand Collab Proposal — @crackitwithsam71';
  const body = [
    'Hi Saiyam,',
    '',
    'I saw your @crackitwithsam71 reels and would like to collaborate on a tech/product reel.',
    '',
    'Brand / Product:',
    'Website / App link:',
    'Goal (product demo / launch / awareness):',
    'Timeline:',
    'Budget / Deliverables:',
  ].join('\n');
  return `mailto:saiyamrajput71@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
})();

export default function Creator() {
  return (
    <section id="creator" className="section reveal">
      <p className="mono label">// creator &amp; social growth</p>
      <h2>Tech reels that help your product grow</h2>
      <p className="section-intro">
        I don&rsquo;t just build the software &mdash; I create short-form tech reels and product demos on{' '}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          @crackitwithsam71
        </a>{' '}
        to help startups and AI tools reach developers and students.
      </p>

      <article className="case-split creator-card">
        <div className="case-split-grid">
          <div className="case-left">
            <div className="case-top-row mono">
              <span className="case-meta-tag">
                <span className="case-num">@crackitwithsam71</span> / instagram
              </span>
              <span className="case-status-pill">
                <span className="dot" aria-hidden="true" />
                open for collabs
              </span>
            </div>

            <h3>CrackItWithSam71</h3>
            <p className="case-one mono accent">
              Product demo reels, AI tool walkthroughs &amp; tech growth content
            </p>
            <p className="case-desc">
              I break down AI products, developer workflows, GitHub tools, and career/tech hacks into crisp,
              high-retention Instagram Reels that drive real awareness and sign-ups.
            </p>

            <div className="case-metrics">
              <div className="case-metric-item">
                <div className="case-metric-val">79.8K+</div>
                <div className="case-metric-lbl mono">30-day reel views</div>
              </div>
              <div className="case-metric-item">
                <div className="case-metric-val">479</div>
                <div className="case-metric-lbl mono">organic followers</div>
              </div>
            </div>

            <ul className="does creator-bullets">
              <li>Product launch &amp; AI tool demo reels tailored for tech-savvy audiences</li>
              <li>Engaged developer, CS student &amp; early-adopter community</li>
              <li>End-to-end production: hook, script, screen demo, edit &amp; publish</li>
            </ul>

            <div className="case-cta-box creator-cta-box">
              <p>Want a dedicated reel or product showcase for your brand?</p>
              <div className="case-cta-actions">
                <a className="btn btn-solid btn-sm" href={COLLAB_MAILTO}>
                  Send collab email proposal
                </a>
                <a
                  className="btn btn-sm"
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View @crackitwithsam71
                </a>
              </div>
            </div>
          </div>

          <div className="case-right creator-right">
            <div className="creator-media-stack">
              <figure className="case-screenshot-wrap creator-shot-wrap">
                <img
                  src="/creator/crackitwithsam71-profile.png"
                  alt="Instagram profile @crackitwithsam71 header and bio"
                  loading="lazy"
                  decoding="async"
                  className="creator-img"
                />
              </figure>
              <figure className="case-screenshot-wrap creator-shot-wrap">
                <img
                  src="/creator/crackitwithsam71-reels.jpg"
                  alt="Instagram reels grid for @crackitwithsam71 showing 68K+ views"
                  loading="lazy"
                  decoding="async"
                  className="creator-img"
                />
              </figure>
            </div>
            <p className="mono creator-caption">
              instagram.com/crackitwithsam71 &mdash; 79.8K+ 30-day views across AI &amp; tech reels
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
