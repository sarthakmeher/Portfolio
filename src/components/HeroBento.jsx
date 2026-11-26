import React, { useState, useEffect } from 'react';
import { PROFILE, MARQUEE_TECH } from '../data/portfolioData';
import { GlareCard } from './GlareCard';
import { TechIcon, ArrowRight, ArrowUpRight, MapPinIcon } from './Icons';

export function HeroBento({ onOpenResume }) {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setIstTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleResumeClick = (e) => {
    if (!PROFILE.links.resumeUrl) {
      e.preventDefault();
      onOpenResume();
    }
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const marqueeItems = [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="bento-grid">
          {/* 1. Identity Card (Span 5, Row Span 2) */}
          <GlareCard className="bento bento--name reveal visible" tiltStrength={3}>
            <div className="bento__portrait-box">
              <div className="bento__portrait-backdrop" aria-hidden="true" />
              <div className="bento__portrait-frame">
                <img
                  src={PROFILE.avatar}
                  alt={`${PROFILE.fullName} — ${PROFILE.badgeRole}`}
                  className="bento__portrait-img"
                />
              </div>
              <div className="bento__portrait-vignette" aria-hidden="true" />

              <div className="bento__portrait-pills">
                <span className="status-pill">
                  <span className="status-pill__dot" />
                  {PROFILE.availability}
                </span>
                <span className="role-pill">
                  <span className="role-pill__check">✓</span>
                  {PROFILE.badgeRole}
                </span>
              </div>
            </div>

            <div className="bento__identity-body">
              <div className="bento__eyebrow">{PROFILE.roleEyebrow}</div>
              <h1 className="bento__name">
                <span className="bento__name-first">{PROFILE.firstName}</span>
                <span className="bento__name-last">{PROFILE.lastName}</span>
              </h1>
              <div className="bento__identity-footer">
                <span className="bento__loc">
                  <MapPinIcon size={13} />
                  {PROFILE.locationShort}
                </span>
                <span className="bento__univ">{PROFILE.universityShort}</span>
              </div>
            </div>
          </GlareCard>

          {/* 2. Current Objective Card (Span 3) */}
          <GlareCard className="bento bento--status reveal visible">
            <div className="bento__status-top">
              <span className="pulse-dot" />
            </div>
            <div className="bento__status-mid">
              <div className="bento__eyebrow bento__eyebrow--muted">CURRENT OBJECTIVE</div>
              <div className="bento__objective">
                <span>{PROFILE.objectiveTitle}</span>
                <span className="bento__objective-accent">{PROFILE.objectiveAccent}</span>
              </div>
            </div>
            <div className="bento__status-footer">{PROFILE.objectiveWindow}</div>
          </GlareCard>

          {/* 3. Engineering Focus Card (Span 4) */}
          <GlareCard className="bento bento--desc reveal visible">
            <div>
              <div className="bento__eyebrow bento__eyebrow--dot">
                <span className="eyebrow-dot" />
                ENGINEERING FOCUS
              </div>
              <p className="bento__pitch">{PROFILE.summaryPitch}</p>
            </div>
            <div className="bento__cta-row">
              <button type="button" className="btn-primary" onClick={scrollToProjects}>
                <span>View Featured Work</span>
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
          </GlareCard>

          {/* 4. Code Snippet Card (Span 5) */}
          <GlareCard className="bento bento--code reveal visible">
            <div className="code-win__header">
              <div className="code-win__dots" aria-hidden="true">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>
              <span className="code-win__filename">sarthak.config.ts</span>
            </div>
            <pre className="code-win__pre">
              <code>
                <span className="tok-kw">export const</span> <span className="tok-var">engineer</span> = {'{\n'}
                {'  '}name: <span className="tok-str">"Sarthak Meher"</span>,{'\n'}
                {'  '}role: <span className="tok-str">"AI &amp; ML Engineer"</span>,{'\n'}
                {'  '}stack: [<span className="tok-str">"Python"</span>, <span className="tok-str">"LangGraph"</span>, <span className="tok-str">"FastAPI"</span>, <span className="tok-str">"PostgreSQL"</span>],{'\n'}
                {'  '}ai: [<span className="tok-str">"LLMs"</span>, <span className="tok-str">"RAG"</span>, <span className="tok-str">"MCP"</span>, <span className="tok-str">"Agentic AI"</span>],{'\n'}
                {'  '}status: <span className="tok-str">"<span className="tok-live">●</span> Open to AI/ML &amp; Data Roles 2026"</span>,{'\n'}
                {'  '}focus: <span className="tok-str">"Multi-Agent Systems &amp; ML Pipelines"</span>{'\n'}
                {'}'}
              </code>
            </pre>
          </GlareCard>

          {/* 5. Local Clock Card (Span 2) */}
          <GlareCard className="bento bento--time reveal visible">
            <div className="bento__eyebrow bento__eyebrow--muted">LOCAL CLOCK · IST</div>
            <div className="bento__clock">{istTime || '01:45:00 pm'}</div>
            <div className="bento__clock-sub">Pune (UTC+5:30)</div>
            <span className="bento__tz-pill">Asia/Kolkata</span>
          </GlareCard>

          {/* 6. Verified Profiles Card (Span 5) */}
          <GlareCard className="bento bento--social reveal visible">
            <div className="bento__eyebrow bento__eyebrow--muted">VERIFIED PROFILES</div>
            <div className="bento__social-list">
              <a className="bento__social-row" href={PROFILE.links.github} target="_blank" rel="noreferrer">
                <span className="bento__social-left">
                  <TechIcon name="github" size={16} />
                  <span>GitHub</span>
                </span>
                <span className="bento__social-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </a>
              <a className="bento__social-row" href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
                <span className="bento__social-left">
                  <TechIcon name="linkedin" size={16} />
                  <span>LinkedIn</span>
                </span>
                <span className="bento__social-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </a>
              <a className="bento__social-row" href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
                <span className="bento__social-left">
                  <TechIcon name="leetcode" size={16} />
                  <span>LeetCode · 200+ Solved</span>
                </span>
                <span className="bento__social-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </div>
          </GlareCard>

          {/* 7. Tech Marquee (Span 12) */}
          <div className="bento bento--marquee reveal visible">
            <div className="marquee__track">
              {marqueeItems.map((item, idx) => (
                <div className="marquee__item" key={`${item.name}-${idx}`}>
                  <TechIcon name={item.icon} size={16} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
