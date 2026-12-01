import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? portfolioData.skills.items
      : portfolioData.skills.items.filter((s) => s.category === activeCategory);

  return (
    <section id="stack" className="section">
      <div className="container">
        <div className="studio-section-header">
          <span className="section-label">[04] TECHNICAL MATRIX</span>
          <h2 className="studio-title">
            STACK & <span className="text-red">ENGINEERING</span> TOOLKIT
          </h2>
          <p className="studio-subtitle">
            A comprehensive overview of production-tested frameworks, database systems, and dev utilities leveraged to engineer resilient applications.
          </p>
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.65rem',
            marginBottom: '3rem',
          }}
        >
          {portfolioData.skills.categories.map((cat) => {
            const isCurrent = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="font-mono"
                style={{
                  padding: '0.6rem 1.25rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.775rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  border: isCurrent ? '1px solid var(--accent-red)' : '1px solid var(--border-hairline)',
                  background: isCurrent ? 'var(--accent-red)' : 'rgba(255, 255, 255, 0.02)',
                  color: isCurrent ? '#fff' : 'var(--text-secondary)',
                  boxShadow: isCurrent ? '0 0 15px rgba(255, 59, 48, 0.35)' : 'none',
                }}
              >
                [{cat.name}]
              </button>
            );
          })}
        </div>

        {/* Technical Matrix Grid */}
        <div className="grid-4" style={{ gap: '1.25rem' }}>
          {filtered.map((skill, index) => (
            <div
              key={index}
              className="studio-card"
              style={{
                padding: '1.4rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                borderLeft: skill.highlight ? '3px solid var(--accent-red)' : '1px solid var(--border-card)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: skill.highlight ? 'var(--accent-red)' : 'var(--text-muted)',
                  }}
                >
                  [{skill.code}]
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.7rem',
                    color: skill.level === 'EXPERT' || skill.level === 'ADVANCED' ? '#10b981' : '#38bdf8',
                  }}
                >
                  {skill.level}
                </span>
              </div>

              <div
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: '#fff',
                }}
              >
                {skill.name}
              </div>

              <div
                style={{
                  width: '100%',
                  height: '3px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                  marginTop: '0.25rem',
                }}
              >
                <div
                  style={{
                    width:
                      skill.level === 'EXPERT'
                        ? '95%'
                        : skill.level === 'ADVANCED'
                        ? '85%'
                        : skill.level === 'INTERMEDIATE'
                        ? '65%'
                        : '45%',
                    height: '100%',
                    background: skill.highlight ? 'var(--accent-red)' : '#38bdf8',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
