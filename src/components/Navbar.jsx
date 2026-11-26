import React, { useState, useEffect } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { TechIcon, ArrowUpRight } from './Icons';

export function Navbar({ activeSection, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const scrollTo = (id) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResumeClick = (e) => {
    setDrawerOpen(false);
    if (!PROFILE.links.resumeUrl) {
      e.preventDefault();
      onOpenResume();
    }
  };

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <button
            type="button"
            className="nav__logo"
            onClick={() => scrollTo('home')}
            aria-label="Scroll to top"
          >
            {PROFILE.initials}
            <span className="nav__logo-dot">.</span>
          </button>

          <nav className="nav__pills" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                className={`nav__link ${activeSection === link.id ? 'nav__link--active' : ''}`}
                onClick={() => scrollTo(link.id)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__icon-btn"
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <TechIcon name="github" size={16} />
            </a>
            <a
              className="nav__icon-btn"
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <TechIcon name="linkedin" size={16} />
            </a>
            <a
              className="nav__resume-btn"
              href={PROFILE.links.resumeUrl || '#resume'}
              target={PROFILE.links.resumeUrl ? '_blank' : undefined}
              rel={PROFILE.links.resumeUrl ? 'noreferrer' : undefined}
              onClick={handleResumeClick}
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              className={`nav__burger ${drawerOpen ? 'nav__burger--open' : ''}`}
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={drawerOpen}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`nav__drawer ${drawerOpen ? 'nav__drawer--open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="nav__drawer-links">
          {NAV_LINKS.map((link, idx) => (
            <button
              key={link.id}
              type="button"
              className={`nav__drawer-link ${activeSection === link.id ? 'nav__drawer-link--active' : ''}`}
              onClick={() => scrollTo(link.id)}
            >
              <span className="nav__drawer-num">{String(idx + 1).padStart(2, '0')}</span>
              <span>{link.label}</span>
            </button>
          ))}
        </div>

        <div className="nav__drawer-footer">
          <a
            className="btn-primary nav__drawer-resume"
            href={PROFILE.links.resumeUrl || '#resume'}
            target={PROFILE.links.resumeUrl ? '_blank' : undefined}
            rel={PROFILE.links.resumeUrl ? 'noreferrer' : undefined}
            onClick={handleResumeClick}
          >
            <span>View Resume</span>
            <ArrowUpRight size={14} />
          </a>
          <div className="nav__drawer-socials">
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
              <TechIcon name="github" size={16} />
              <span>GitHub</span>
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
              <TechIcon name="linkedin" size={16} />
              <span>LinkedIn</span>
            </a>
            <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
              <TechIcon name="leetcode" size={16} />
              <span>LeetCode</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
