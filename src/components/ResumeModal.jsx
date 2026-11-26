import React, { useEffect } from 'react';
import { PROFILE, PROJECTS, EDUCATION_ROWS, ACHIEVEMENTS } from '../data/portfolioData';

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="resume-modal__backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Sarthak Meher Resume">
      <div className="resume-modal__sheet" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal__toolbar">
          <span className="resume-modal__tag">RESUME PREVIEW · SARTHAK MEHER</span>
          <div className="resume-modal__actions">
            <button type="button" className="btn-primary" onClick={() => window.print()}>
              Print / Save PDF
            </button>
            <button type="button" className="btn-ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </div>

        <div className="resume-doc">
          <div className="resume-doc__header">
            <h1>{PROFILE.fullName}</h1>
            <p>
              {PROFILE.phone} &nbsp;|&nbsp; {PROFILE.email} &nbsp;|&nbsp; LinkedIn &nbsp;|&nbsp; GitHub &nbsp;|&nbsp; LeetCode
            </p>
          </div>

          <div className="resume-doc__section">
            <h2>Professional Summary</h2>
            <p>
              AI and Data Science undergraduate with expertise in Machine Learning, Generative AI, LLMs, and Data Analytics. Skilled in developing end-to-end ML pipelines, multi-agent AI systems and FastAPI. Proficient in Python, SQL, Scikit-learn, LangGraph, MCP, and PostgreSQL.
            </p>
          </div>

          <div className="resume-doc__section">
            <h2>Technical Skills</h2>
            <ul className="resume-doc__kv">
              <li><strong>Languages:</strong> C++, Python, R Programming</li>
              <li><strong>AI/ML:</strong> LLMs, RAG, LangChain, LangGraph, MCP, Agentic AI, Embeddings, Vector Databases</li>
              <li><strong>Tools &amp; Databases:</strong> MySQL, PostgreSQL, MongoDB, Git/GitHub, Docker, Render</li>
              <li><strong>Backend &amp; APIs:</strong> FastAPI</li>
              <li><strong>Data Visualization:</strong> Power BI, Tableau</li>
            </ul>
          </div>

          <div className="resume-doc__section">
            <h2>Projects</h2>
            {PROJECTS.slice()
              .sort((a, b) => a.num.localeCompare(b.num))
              .map((p) => (
                <div className="resume-doc__item" key={p.num}>
                  <div className="resume-doc__item-head">
                    <strong>{p.title}</strong>
                    <span>{p.tech.map((t) => t.label).join(', ')}</span>
                  </div>
                  <p>{p.description}</p>
                </div>
              ))}
          </div>

          <div className="resume-doc__section">
            <h2>Education</h2>
            <div className="resume-doc__item-head">
              <strong>{EDUCATION_ROWS[0].institution}</strong>
              <span>{EDUCATION_ROWS[0].year}</span>
            </div>
            <p>{EDUCATION_ROWS[0].qualification} | CGPA: {EDUCATION_ROWS[0].score}</p>
          </div>

          <div className="resume-doc__section">
            <h2>Certifications &amp; Achievements</h2>
            <ul className="resume-doc__kv">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.num}>
                  <strong>{a.title} ({a.year}):</strong> {a.subtitle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
