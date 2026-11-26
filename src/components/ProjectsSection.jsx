import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { GlareCard } from './GlareCard';
import { TechIcon, ArrowLeft, ArrowRight, ArrowUpRight } from './Icons';

function ProjectMockup({ project }) {
  if (project.mockupType === 'travel') {
    return (
      <div className="mock mock--travel">
        <div className="mock__topbar">
          <span className="mock__brand">LangGraph Travel Orchestrator</span>
          <span className="mock__badge mock__badge--live">● Agents Active</span>
        </div>
        <div className="mock__pipeline">
          <div className="mock__node mock__node--done">
            <span>01</span>
            <strong>Planner Agent</strong>
            <small>Groq LLaMA-3 · Parsed</small>
          </div>
          <div className="mock__arrow">→</div>
          <div className="mock__node mock__node--active">
            <span>02</span>
            <strong>Flight &amp; Tavily</strong>
            <small>AviationStack Live</small>
          </div>
          <div className="mock__arrow">→</div>
          <div className="mock__node">
            <span>03</span>
            <strong>Trip Report</strong>
            <small>PostgreSQL Sync</small>
          </div>
        </div>
        <div className="mock__cards">
          <div className="mock__mini-card">
            <div className="mock__mini-label">AVIATIONSTACK · LIVE FLIGHT</div>
            <div className="mock__mini-val">PNQ → BLR · AI-642</div>
            <div className="mock__mini-sub">On Time · FastAPI Cached</div>
          </div>
          <div className="mock__mini-card">
            <div className="mock__mini-label">TAVILY · LOCAL INTEL</div>
            <div className="mock__mini-val">3-Day Itinerary Ready</div>
            <div className="mock__mini-sub">Downloadable PDF Report</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'mental-health') {
    return (
      <div className="mock mock--ml">
        <div className="mock__topbar">
          <span className="mock__brand">Random Forest Inference API</span>
          <span className="mock__badge mock__badge--live">Accuracy: 87%</span>
        </div>
        <div className="mock__metrics">
          <div className="mock__metric-box">
            <span className="mock__metric-label">BASELINE</span>
            <span className="mock__metric-num mock__metric-num--muted">72%</span>
          </div>
          <div className="mock__uplift">RandomizedSearchCV → +15%</div>
          <div className="mock__metric-box mock__metric-box--highlight">
            <span className="mock__metric-label">TUNED MODEL</span>
            <span className="mock__metric-num">87%</span>
          </div>
        </div>
        <div className="mock__bars">
          <div className="mock__bar-row">
            <span>Academic Pressure</span>
            <div className="mock__bar-track"><div className="mock__bar-fill" style={{ width: '84%' }} /></div>
            <span>0.34</span>
          </div>
          <div className="mock__bar-row">
            <span>Sleep &amp; Lifestyle</span>
            <div className="mock__bar-track"><div className="mock__bar-fill" style={{ width: '68%' }} /></div>
            <span>0.27</span>
          </div>
          <div className="mock__bar-row">
            <span>Study Hours / Load</span>
            <div className="mock__bar-track"><div className="mock__bar-fill" style={{ width: '52%' }} /></div>
            <span>0.21</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mock mock--movie">
      <div className="mock__topbar">
        <span className="mock__brand">CineMatch NLP Recommender</span>
        <span className="mock__badge mock__badge--amber">TF-IDF · Cosine Sim</span>
      </div>
      <div className="mock__search-bar">
        <span>Query:</span>
        <strong>"Interstellar (2014) · Sci-Fi / Nolan"</strong>
      </div>
      <div className="mock__rec-list">
        <div className="mock__rec-row">
          <div>
            <strong>The Martian (2015)</strong>
            <small>Space · Drama · Survival</small>
          </div>
          <span className="mock__sim-pill">96.4% match</span>
        </div>
        <div className="mock__rec-row">
          <div>
            <strong>Arrival (2016)</strong>
            <small>Sci-Fi · Mystery · Linguistics</small>
          </div>
          <span className="mock__sim-pill">93.1% match</span>
        </div>
        <div className="mock__rec-row">
          <div>
            <strong>Gravity (2013)</strong>
            <small>Sci-Fi · Thriller · Space</small>
          </div>
          <span className="mock__sim-pill">90.8% match</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = PROJECTS[activeIndex];
  const total = PROJECTS.length;

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () => setActiveIndex((i) => Math.min(total - 1, i + 1));

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="pill-label reveal">
          <span className="pill-label__dot" />
          <span>03 — SELECTED WORK</span>
        </div>

        <div className="projects__header reveal">
          <div>
            <h2 className="section-title">
              Engineered for intelligence. <em>Built to ship.</em>
            </h2>
            <p className="section-subtitle">
              End-to-end machine learning, NLP, and multi-agent AI applications combining reliable FastAPI backends, live APIs, and measurable accuracy.
            </p>
          </div>

          <div className="projects__controls">
            <div className="projects__counter">
              <span className="projects__counter-cur">{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="projects__counter-sep">/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </div>
            <button
              type="button"
              className="projects__arrow-btn"
              onClick={prev}
              disabled={activeIndex === 0}
              aria-label="Previous project"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="projects__arrow-btn"
              onClick={next}
              disabled={activeIndex === total - 1}
              aria-label="Next project"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="projects__tabs reveal" role="tablist" aria-label="Featured projects">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.num}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`proj-tab ${idx === activeIndex ? 'proj-tab--active' : ''}`}
              style={idx === activeIndex ? { '--tab-accent': p.accent } : undefined}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="proj-tab__dot" />
              <span>{p.tabLabel}</span>
            </button>
          ))}
        </div>

        <GlareCard
          key={project.num}
          className="proj-card reveal visible"
          glareClassName="proj-card__glare"
          style={{ '--proj-accent': project.accent }}
          tiltStrength={2}
        >
          {/* Left Browser Frame */}
          <div className="proj-card__media">
            <div className="proj-card__tag-pill">
              <span className="proj-card__tag-num">{project.num}</span>
              <span>{project.tag}</span>
            </div>

            <div className="browser-frame">
              <div className="browser-frame__bar">
                <div className="code-win__dots" aria-hidden="true">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>
                <div className="browser-frame__url">
                  <span className="browser-frame__lock">🔒</span>
                  <span>{project.domain}</span>
                </div>
              </div>
              <div className="browser-frame__body">
                <ProjectMockup project={project} />
              </div>
            </div>
          </div>

          {/* Right Details */}
          <div className="proj-card__info">
            <div className="proj-card__subtitle">{project.subtitle}</div>
            <h3 className="proj-card__title">{project.title}</h3>
            <p className="proj-card__desc">{project.description}</p>

            <div className="proj-card__tech">
              {project.tech.map((t) => (
                <span className="skill-chip" key={t.label}>
                  <TechIcon name={t.icon} size={13} />
                  <span>{t.label}</span>
                </span>
              ))}
            </div>

            <div className="proj-card__divider" />

            <ul className="proj-card__highlights">
              {project.highlights.map((h) => (
                <li key={h}>
                  <span className="proj-card__bullet" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="proj-card__actions">
              <a
                className="btn-ghost"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <TechIcon name="github" size={15} />
                <span>Repository</span>
              </a>
              {project.liveUrl ? (
                <a
                  className="btn-primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Live Production</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setActiveIndex((activeIndex + 1) % total)}
                >
                  <span>Next Case Study</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        </GlareCard>
      </div>
    </section>
  );
}
