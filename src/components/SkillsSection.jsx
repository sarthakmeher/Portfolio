import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { GlareCard } from './GlareCard';
import { TechIcon } from './Icons';

export function SkillsSection() {
  return (
    <section id="skills" className="section section--alt skills">
      <div className="container">
        <div className="pill-label reveal">
          <span className="pill-label__dot" />
          <span>02 — TOOLKIT</span>
        </div>

        <h2 className="section-title reveal">
          Technical foundation. <em>Modern toolkit.</em>
        </h2>
        <p className="section-subtitle reveal">
          The core languages, AI frameworks, databases, and analytics tools I rely on to turn data and models into reliable systems.
        </p>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <GlareCard
              key={cat.title}
              className="skill-card reveal"
              glareClassName="skill-card__glare"
              style={{ transitionDelay: `${(idx % 4) * 60}ms` }}
            >
              <div className="skill-card__head">
                <span
                  className="skill-card__badge"
                  style={{ '--badge-color': cat.badgeColor }}
                >
                  <TechIcon name={cat.icon} size={17} />
                </span>
                <h3 className="skill-card__title">{cat.title}</h3>
              </div>

              <div className="skill-card__chips">
                {cat.skills.map((skill) => (
                  <span className="skill-chip" key={skill.label}>
                    <TechIcon name={skill.icon} size={13} />
                    <span>{skill.label}</span>
                  </span>
                ))}
              </div>
            </GlareCard>
          ))}
        </div>
      </div>
    </section>
  );
}
