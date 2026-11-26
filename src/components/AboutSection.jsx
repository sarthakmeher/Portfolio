import React, { useState } from 'react';
import { ABOUT_DATA, CONSTELLATION_NODES, PROFILE } from '../data/portfolioData';
import { GlareCard } from './GlareCard';
import { TechIcon, ArrowRight, ArrowUpRight } from './Icons';

export function AboutSection({ onOpenResume }) {
  const [hoveredNode, setHoveredNode] = useState(null);

  const handleResumeClick = (e) => {
    if (!PROFILE.links.resumeUrl) {
      e.preventDefault();
      onOpenResume();
    }
  };

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="pill-label reveal">
          <span className="pill-label__dot" />
          <span>01 — ABOUT</span>
        </div>

        <div className="about__grid">
          {/* Left: Tech Constellation + 3 Stat Cards */}
          <div className="about__left reveal-left">
            <GlareCard className="constellation">
              <svg className="constellation__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="17" y1="42" x2="35" y2="28" />
                <line x1="35" y1="28" x2="54" y2="31" />
                <line x1="54" y1="31" x2="56" y2="51" />
                <line x1="35" y1="28" x2="37" y2="63" />
                <line x1="37" y1="63" x2="56" y2="51" />
                <line x1="56" y1="51" x2="74" y2="44" />
                <line x1="74" y1="44" x2="84" y2="24" />
                <line x1="74" y1="44" x2="79" y2="68" />
                <line x1="17" y1="42" x2="20" y2="74" />
              </svg>

              {CONSTELLATION_NODES.map((node, i) => (
                <div
                  key={node.name}
                  className={`constellation__node ${hoveredNode === node.name ? 'constellation__node--active' : ''}`}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    '--node-color': node.color,
                    animationDelay: `${i * 0.45}s`,
                  }}
                  onMouseEnter={() => setHoveredNode(node.name)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  <div className="constellation__badge">
                    <TechIcon name={node.icon} size={18} />
                  </div>
                  <span className="constellation__label">{node.name}</span>
                </div>
              ))}

              <span className="constellation__caption">
                {hoveredNode ? `Active Node · ${hoveredNode}` : 'Tech Stack'}
              </span>
            </GlareCard>

            <div className="about__stats">
              {ABOUT_DATA.stats.map((stat) => (
                <GlareCard className="stat-card" key={stat.label}>
                  <div className="stat-card__value">{stat.value}</div>
                  <div className="stat-card__label">{stat.label}</div>
                </GlareCard>
              ))}
            </div>
          </div>

          {/* Right: Editorial Bio + Meta Table */}
          <div className="about__right reveal-right">
            <div className="about__eyebrow">{ABOUT_DATA.eyebrow}</div>
            <h2 className="about__heading">
              {ABOUT_DATA.headlineBefore}
              <em>{ABOUT_DATA.headlineAccent}</em>
            </h2>

            {ABOUT_DATA.paragraphs.map((p, idx) => (
              <p className="about__copy" key={idx}>
                {p}
              </p>
            ))}

            <div className="about__meta">
              {ABOUT_DATA.metaRows.map((row) => (
                <div className="about__meta-row" key={row.label}>
                  <span className="about__meta-key">{row.label}</span>
                  <span className="about__meta-val">
                    {row.isStatus && <span className="status-dot-green" />}
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="about__actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>View Projects</span>
                <ArrowRight size={15} />
              </button>
              <a
                className="btn-ghost"
                href={PROFILE.links.resumeUrl || '#resume'}
                target={PROFILE.links.resumeUrl ? '_blank' : undefined}
                rel={PROFILE.links.resumeUrl ? 'noreferrer' : undefined}
                onClick={handleResumeClick}
              >
                <span>Resume</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
