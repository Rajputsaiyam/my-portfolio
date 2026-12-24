import React, { useMemo, useState } from 'react';
import SchematicDiagram from './SchematicDiagram';
import { CALENDLY_URL } from '../config/booking';

const CATEGORIES = ['All', 'MERN & SaaS', 'AI / ML', 'Hackathons'];

export default function Work({ projects = [], alsoShipped = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="work" className="section reveal">
      <div className="work-header">
        <div>
          <p className="mono label">// selected work</p>
          <h2>Products I&rsquo;ve built &amp; shipped</h2>
          <p className="section-intro">
            All {projects.length} shipped builds — what each one does, its architecture, and the proof behind it.
          </p>
        </div>

        <div className="work-filters mono" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill${isActive ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat} <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="work-stack">
        {visibleProjects.map((project) => (
          <article key={project.slug} id={`work-${project.slug}`} className="case-split">
            <div className="case-split-grid">
              {/* Left Column: Identity, Metrics, Role & Links */}
              <div className="case-left">
                <div className="case-top-row mono">
                  <span className="case-meta-tag">
                    <span className="case-num">{project.num}</span> / {project.badge}
                  </span>
                  {project.status && (
                    <span className="case-status-pill">
                      <span className="dot" aria-hidden="true" />
                      {project.status}
                    </span>
                  )}
                </div>

                <h3>{project.title}</h3>
                <p className="case-one mono accent">{project.oneLiner}</p>
                {project.description && <p className="case-desc">{project.description}</p>}

                {project.metrics?.length > 0 && (
                  <div className="case-metrics">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="case-metric-item">
                        <div className="case-metric-val">{m.value}</div>
                        <div className="case-metric-lbl mono">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="case-role-box">
                  <p className="mono case-role-title">{project.role}</p>
                  {project.roleDetail && <p className="case-role-detail">{project.roleDetail}</p>}
                </div>

                {project.image && (
                  <figure className="case-screenshot-wrap">
                    <img
                      src={project.image}
                      alt={project.imageAlt || `${project.title} screenshot`}
                      loading="lazy"
                      decoding="async"
                      className="case-screenshot"
                    />
                  </figure>
                )}

                <div className="case-links mono">
                  {project.roleUrl && (
                    <a href={project.roleUrl} target="_blank" rel="noopener noreferrer">
                      {project.roleLinkLabel || project.roleUrl} ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Interactive Architecture, Features & CTA */}
              <div className="case-right">
                {project.schematic && <SchematicDiagram schematic={project.schematic} />}

                <h4 className="mono">what it does</h4>
                <ul className="does">
                  {project.does?.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <p className="mono stack">{project.stack?.join(' · ')}</p>

                <div className="case-cta-box">
                  <p>{project.ctaPrompt}</p>
                  <div className="case-cta-actions">
                    <a
                      className="btn btn-solid btn-sm"
                      href={CALENDLY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book an intro call ↗
                    </a>
                    <a className="mono case-email-link" href="#enquiry">
                      or send a brief
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {alsoShipped.length > 0 && (
        <div className="also">
          <p className="mono label">also shipped</p>
          {alsoShipped.map((item) => (
            <div key={item.title} className="also-row">
              <h3>{item.title}</h3>
              <p>
                {item.description} <span className="mono">{item.meta}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
