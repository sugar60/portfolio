import React from 'react';
import { ArrowUp, Github, Mail, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: '#090a0d',
        borderTop: '1px solid var(--border-hairline)',
        padding: '5rem 0 3rem 0',
      }}
    >
      <div className="container">
        {/* Massive Studio Wordmark */}
        <div style={{ marginBottom: '4rem', paddingBottom: '3rem', borderBottom: '1px solid var(--border-hairline)' }}>
          <div
            className="font-heading"
            style={{
              fontSize: 'clamp(3rem, 7.5vw, 6.5rem)',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              color: '#ffffff',
            }}
          >
            SAYMA <span className="text-red">/ STUDIO</span>
          </div>
          <div
            className="font-mono"
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginTop: '1.25rem',
              letterSpacing: '0.08em',
            }}
          >
            FULL-STACK WEB DEVELOPMENT • REACT • NODE.JS • REST APIS • SYSTEM ARCHITECTURE
          </div>
        </div>

        {/* Footer Links & Actions Grid */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          {/* Quick Nav */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <a href="#work" className="font-mono" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.8rem' }}>
              [WORK]
            </a>
            <a href="#process" className="font-mono" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.8rem' }}>
              [PROCESS]
            </a>
            <a href="#services" className="font-mono" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.8rem' }}>
              [SERVICES]
            </a>
            <a href="#stack" className="font-mono" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.8rem' }}>
              [STACK]
            </a>
            <a href="#contact" className="font-mono" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.8rem' }}>
              [CONTACT]
            </a>
          </div>

          {/* Socials & Back to Top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="studio-btn btn-dark"
              style={{ padding: '0.6rem 0.9rem' }}
            >
              <Github size={16} />
            </a>

            <a
              href={`mailto:${portfolioData.personal.email}`}
              aria-label="Email"
              className="studio-btn btn-dark"
              style={{ padding: '0.6rem 0.9rem' }}
            >
              <Mail size={16} />
            </a>

            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume"
              className="studio-btn btn-dark"
              style={{ padding: '0.6rem 0.9rem' }}
            >
              <FileText size={16} />
            </a>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="studio-btn btn-red"
              style={{ padding: '0.6rem 0.9rem' }}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div
          style={{
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div>
            © {new Date().getFullYear()} {portfolioData.personal.name}. ALL RIGHTS RESERVED.
          </div>
          <div>
            INSPIRED BY DESIGN STUDIO AESTHETICS • POWERED BY REACT 18 & VITE
          </div>
        </div>
      </div>
    </footer>
  );
}
