import React, { useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Process() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="process" className="section">
      <div className="container">
        <div className="studio-section-header">
          <span className="section-label">[01] METHODOLOGY</span>
          <h2 className="studio-title">
            THE 3-STEP <span className="text-red">EXECUTION</span> PROCESS
          </h2>
          <p className="studio-subtitle">
            A battle-tested workflow designed to take ideas from whiteboard architectural blueprints to high-performance, market-ready web platforms with zero friction.
          </p>
        </div>

        {/* 3 Step Interactive Grid */}
        <div className="grid-3" style={{ gap: '1.75rem', marginBottom: '3rem' }}>
          {portfolioData.process.map((step, index) => {
            const isSelected = activeStage === index;
            return (
              <div
                key={step.number}
                onClick={() => setActiveStage(index)}
                className="studio-card"
                style={{
                  padding: '2.25rem 2rem',
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--accent-red)' : 'var(--border-card)',
                  background: isSelected ? '#181b24' : 'var(--bg-card)',
                  boxShadow: isSelected ? '0 10px 30px rgba(255, 59, 48, 0.2)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                }}
              >
                {/* Number Badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '1.75rem',
                      fontWeight: 800,
                      color: isSelected ? 'var(--accent-red)' : 'var(--text-muted)',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {step.number}
                  </span>
                  {isSelected && (
                    <span className="studio-tag tag-red">ACTIVE PHASE</span>
                  )}
                </div>

                <h3
                  className="font-heading"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: '#fff',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase',
                  }}
                >
                  {step.stage}
                </h3>

                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.8rem',
                    color: isSelected ? '#ff6961' : 'var(--text-muted)',
                    marginBottom: '1.25rem',
                  }}
                >
                  {step.subtitle}
                </div>

                <p
                  style={{
                    fontSize: '0.925rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '1.75rem',
                    flex: 1,
                  }}
                >
                  {step.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                  {step.tags.map((t) => (
                    <span
                      key={t}
                      className="studio-tag"
                      style={{
                        background: isSelected ? 'rgba(255, 59, 48, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                        borderColor: isSelected ? 'rgba(255, 59, 48, 0.25)' : 'var(--border-hairline)',
                        color: isSelected ? '#fff' : 'var(--text-secondary)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Stage Detail Insight Bar */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(255, 59, 48, 0.1), rgba(18, 20, 26, 0.8))',
            border: '1px solid rgba(255, 59, 48, 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--accent-red)',
                boxShadow: '0 0 10px var(--accent-red)',
              }}
            />
            <span className="font-mono" style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
              PHASE {portfolioData.process[activeStage].number} PRINCIPLE:
            </span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.925rem' }}>
              {portfolioData.process[activeStage].highlight}
            </span>
          </div>

          <a href="#contact" className="studio-btn btn-red" style={{ padding: '0.55rem 1.15rem', fontSize: '0.75rem' }}>
            <span>GET IN TOUCH</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
