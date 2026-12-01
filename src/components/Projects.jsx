import React from 'react';
import { ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <div className="studio-section-header">
          <span className="section-label">[02] SELECTED WORKS</span>
          <h2 className="studio-title">
            FEATURED <span className="text-red">FULL-STACK</span> CASE STUDIES
          </h2>
          <p className="studio-subtitle">
            A curated portfolio of web applications engineered with architectural integrity, secure APIs, and responsive design systems.
          </p>
        </div>

        {/* Projects List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {portfolioData.projects.map((project, index) => (
            <div
              key={project.id}
              className="studio-card project-row"
              style={{
                display: 'grid',
                gridTemplateColumns: index % 2 === 0 ? '1.1fr 0.9fr' : '0.9fr 1.1fr',
                gap: '2.5rem',
                padding: '2.25rem',
                alignItems: 'center',
                overflow: 'hidden',
              }}
            >
              {/* Image Preview Container */}
              <div
                style={{
                  order: index % 2 === 0 ? 1 : 2,
                  position: 'relative',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  height: '340px',
                  background: '#090a0d',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s ease',
                    filter: 'grayscale(25%) contrast(105%)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    background: 'rgba(12, 13, 17, 0.9)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid var(--border-hairline)',
                    padding: '0.35rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#fff',
                  }}
                >
                  CASE STUDY #{project.id}
                </div>
              </div>

              {/* Text / Case Study Details */}
              <div
                style={{
                  order: index % 2 === 0 ? 2 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="studio-tag tag-red">{project.category}</span>
                  <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    • {project.year} • {project.client}
                  </span>
                </div>

                <h3
                  className="font-heading"
                  style={{
                    fontSize: 'clamp(1.6rem, 2.4vw, 2.2rem)',
                    fontWeight: 800,
                    color: '#fff',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.15,
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.975rem',
                    lineHeight: 1.7,
                  }}
                >
                  {project.description}
                </p>

                {/* Performance / Metric Highlight */}
                {project.metrics && (
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      borderLeft: '3px solid var(--accent-red)',
                      padding: '0.6rem 1rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      color: '#cbd5e1',
                    }}
                  >
                    ⚡ {project.metrics}
                  </div>
                )}

                {/* Tech Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="studio-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn btn-dark"
                    style={{ padding: '0.65rem 1.25rem', fontSize: '0.775rem' }}
                  >
                    <Github size={15} />
                    <span>SOURCE REPO</span>
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn btn-ghost"
                    style={{ padding: '0.65rem 1.25rem', fontSize: '0.775rem' }}
                  >
                    <span>LIVE DEMO</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .project-row {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
          .project-row > div:first-child {
            order: 1 !important;
          }
          .project-row > div:last-child {
            order: 2 !important;
          }
        }
      `}</style>
    </section>
  );
}
