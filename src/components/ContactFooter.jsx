import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { GlareCard } from './GlareCard';
import { TechIcon, ArrowUpRight } from './Icons';

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (e, field, value) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((cur) => (cur === field ? null : cur));
    }, 1800);
  };

  return (
    <>
      <section id="contact" className="section contact">
        <div className="container">
          <div className="pill-label reveal">
            <span className="pill-label__dot" />
            <span>06 — GET IN TOUCH</span>
          </div>

          <div className="contact__inner">
            <div className="contact__left reveal-left">
              <h2 className="contact__heading">
                Let&apos;s engineer something <em>intelligent.</em>
              </h2>
              <p className="contact__copy">
                Open to AI, Machine Learning, Data Science, and GenAI Internships or Full-Time opportunities, technical collaborations, and building scalable intelligent products.
              </p>
              <div className="contact__avail-pill">
                <span className="status-dot-green" />
                <span>Based in {PROFILE.locationRegion} · Available for Remote &amp; On-Site Roles</span>
              </div>
            </div>

            <div className="contact__right reveal-right">
              <a className="contact__card contact__card--primary" href={`mailto:${PROFILE.email}`}>
                <GlareCard className="contact__card-inner" glareClassName="contact__card-glare">
                  <div className="contact__card-top">
                    <span className="contact__card-label">PRIMARY INBOX</span>
                    <button
                      type="button"
                      className="contact__copy-btn"
                      onClick={(e) => handleCopy(e, 'email', PROFILE.email)}
                    >
                      {copiedField === 'email' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <div className="contact__card-value">{PROFILE.email}</div>
                  <div className="contact__card-bottom">
                    <span>Connect directly</span>
                    <span className="contact__card-arrow">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </GlareCard>
              </a>

              <a className="contact__card" href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
                <GlareCard className="contact__card-inner" glareClassName="contact__card-glare">
                  <div className="contact__card-top">
                    <span className="contact__card-label">DIRECT PHONE</span>
                    <button
                      type="button"
                      className="contact__copy-btn"
                      onClick={(e) => handleCopy(e, 'phone', PROFILE.phone)}
                    >
                      {copiedField === 'phone' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <div className="contact__card-value">{PROFILE.phone}</div>
                  <div className="contact__card-bottom">
                    <span>Connect directly</span>
                    <span className="contact__card-arrow">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </GlareCard>
              </a>

              <div className="contact__divider" />

              <div className="contact__socials">
                <a className="contact__social-pill" href={PROFILE.links.github} target="_blank" rel="noreferrer">
                  <span className="contact__social-left">
                    <span className="contact__social-icon">
                      <TechIcon name="github" size={18} />
                    </span>
                    <span>
                      <strong>GitHub</strong>
                      <small>{PROFILE.handles.github}</small>
                    </span>
                  </span>
                  <span className="contact__card-arrow">
                    <ArrowUpRight size={14} />
                  </span>
                </a>

                <a className="contact__social-pill" href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
                  <span className="contact__social-left">
                    <span className="contact__social-icon">
                      <TechIcon name="linkedin" size={18} />
                    </span>
                    <span>
                      <strong>LinkedIn</strong>
                      <small>{PROFILE.handles.linkedin}</small>
                    </span>
                  </span>
                  <span className="contact__card-arrow">
                    <ArrowUpRight size={14} />
                  </span>
                </a>

                <a className="contact__social-pill" href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
                  <span className="contact__social-left">
                    <span className="contact__social-icon">
                      <TechIcon name="leetcode" size={18} />
                    </span>
                    <span>
                      <strong>LeetCode</strong>
                      <small>{PROFILE.handles.leetcode}</small>
                    </span>
                  </span>
                  <span className="contact__card-arrow">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__left">
            <span className="nav__logo">
              {PROFILE.initials}
              <span className="nav__logo-dot">.</span>
            </span>
            <span className="footer__copy">
              © 2026 {PROFILE.fullName} · AI &amp; ML Engineer
            </span>
          </div>

          <div className="footer__mid">
            <span className="status-dot-green" />
            <span>{PROFILE.locationFooter}</span>
          </div>

          <div className="footer__links">
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
          </div>
        </div>
      </footer>
    </>
  );
}
