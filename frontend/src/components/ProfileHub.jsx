import React, { useEffect, useState } from 'react';

const PILLARS = [
  {
    id: 'genai',
    code: '01',
    title: 'GenAI & RAG',
    stack: 'LLMs · Sentence-BERT · BERT-NER',
    metric: '94% ATS match',
    detail: 'Grounded career coaches, semantic resume scoring & citation-backed retrieval.',
  },
  {
    id: 'ml',
    code: '02',
    title: 'Python & ML',
    stack: 'FastAPI · Flask · scikit-learn',
    metric: 'Real-time APIs',
    detail: 'Production ML inference, BlazeFace proctoring & crop/fertilizer prediction.',
  },
  {
    id: 'saas',
    code: '03',
    title: 'Full-Stack SaaS',
    stack: 'React · Node · MongoDB · WebRTC',
    metric: '7 shipped builds',
    detail: 'CRM dashboards, WhatsApp automation sequences & peer-to-peer video.',
  },
  {
    id: 'creator',
    code: '04',
    title: 'Tech Reels',
    stack: '@crackitwithsam71 · Instagram',
    metric: '79.8K+ views',
    detail: 'High-retention AI tool demos & product launch reels for developer growth.',
  },
];

export default function ProfileHub() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 30, active: false });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PILLARS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const active = PILLARS[activeIdx] || PILLARS[0];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setSpot({ x, y, active: true });
  };

  return (
    <aside
      className="bento-hub"
      aria-label="Developer profile and capabilities"
      style={{
        '--mx': `${spot.x}%`,
        '--my': `${spot.y}%`,
        '--spot-op': spot.active ? 1 : 0,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setSpot((prev) => ({ ...prev, active: false }));
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Top: Portrait + Live Animated Signal Header */}
      <div className="bento-top">
        <div className="bento-avatar-wrap">
          <img
            src="https://i.ibb.co/0phSHstY/saiyam-rajput.jpg"
            alt="Portrait of Saiyam Rajput"
            width="240"
            height="240"
            loading="eager"
          />
          <span className="bento-live-badge mono">
            <span className="bento-live-dot" aria-hidden="true" />
            online
          </span>
        </div>

        <div className="bento-identity">
          <p className="mono bento-kicker">// system.profile</p>
          <h2 className="bento-name">Saiyam Rajput</h2>
          <p className="bento-role">AI / ML &amp; Full-Stack Engineer</p>
          <div className="bento-wave" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <p className="mono bento-loc">India &middot; Remote Worldwide</p>
        </div>
      </div>

      {/* Middle: Clean 2x2 Animated Interactive Bento Grid */}
      <div className="bento-grid" role="tablist" aria-label="Core capabilities">
        {PILLARS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`bento-tile${isActive ? ' active' : ''}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
            >
              <div className="bento-tile-head mono">
                <span className="bento-tile-code">{item.code}</span>
                <span className="bento-tile-metric">{item.metric}</span>
              </div>
              <strong className="bento-tile-title">{item.title}</strong>
              <span className="bento-tile-stack mono">{item.stack}</span>
              {isActive && !paused && <span key={active.id} className="bento-tile-progress" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {/* Bottom: Animated Capability Readout + Status */}
      <div className="bento-footer">
        <p key={active.id} className="bento-detail bento-detail-anim">
          <span className="mono accent">[{active.title}]</span> {active.detail}
        </p>
        <div className="bento-status-row mono">
          <span>
            status: <strong className="accent">open for builds</strong>
          </span>
          <a href="https://www.instagram.com/crackitwithsam71/" target="_blank" rel="noopener noreferrer">
            @crackitwithsam71 ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
