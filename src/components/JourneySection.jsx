import React from 'react';
import { EDUCATION_ROWS } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section id="journey" className="section section--alt journey">
      <div className="container">
        <div className="pill-label reveal">
          <span className="pill-label__dot" />
          <span>04 — JOURNEY</span>
        </div>

        <div className="split-header reveal">
          <h2 className="section-title">
            Education <em>so far.</em>
          </h2>
          <p className="split-header__aside">
            A foundation in AI &amp; Data Science backed by steady academic excellence and hands-on industry training.
          </p>
        </div>

        <div className="journey__table reveal">
          <div className="journey__head">
            <span>Year</span>
            <span>Institution</span>
            <span>Qualification</span>
            <span className="journey__align-right">Score</span>
          </div>

          {EDUCATION_ROWS.map((row) => (
            <div className="journey__row" key={`${row.year}-${row.institution}`}>
              <span className="journey__year">{row.year}</span>
              <span className="journey__inst">
                {row.active && <span className="status-dot-green" />}
                <span>{row.institution}</span>
              </span>
              <span className="journey__qual">{row.qualification}</span>
              <span className="journey__score-col">
                <strong className="journey__score">{row.score}</strong>
                <small className="journey__unit">{row.unit}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
