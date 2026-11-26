import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { ArrowUpRight } from './Icons';

export function AchievementsSection() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <div className="pill-label reveal">
          <span className="pill-label__dot" />
          <span>05 — ACHIEVEMENTS</span>
        </div>

        <div className="split-header reveal">
          <h2 className="section-title">
            Learning beyond <em>the syllabus.</em>
          </h2>
          <p className="split-header__aside">
            Certifications, hands-on AI training, and competitive DSA milestones outside the classroom.
          </p>
        </div>

        <div className="ach__list reveal">
          {ACHIEVEMENTS.map((item) => {
            const content = (
              <>
                <div className="ach__left">
                  <span className="ach__num">{item.num}</span>
                  <span className="ach__icon" aria-hidden="true">{item.icon}</span>
                  <div>
                    <h3 className="ach__title">
                      {item.title}
                      {item.href && (
                        <span className="ach__ext">
                          <ArrowUpRight size={13} />
                        </span>
                      )}
                    </h3>
                    <p className="ach__sub">{item.subtitle}</p>
                  </div>
                </div>
                <span className="ach__year">{item.year}</span>
              </>
            );

            return item.href ? (
              <a
                key={item.num}
                className="ach__row ach__row--link"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {content}
              </a>
            ) : (
              <div key={item.num} className="ach__row">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
