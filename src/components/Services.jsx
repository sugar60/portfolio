import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="studio-section-header">
          <span className="section-label">[03] CAPABILITIES</span>
          <h2 className="studio-title">
            STUDIO <span className="text-red">ENGINEERING</span> SERVICES
          </h2>
          <p className="studio-subtitle">
            Providing full-spectrum web development capabilities to transform architectural concepts into high-converting digital realities.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid-2" style={{ gap: '2rem' }}>
          {portfolioData.services.map((svc) => (
            <div
              key={svc.index}
              className="studio-card"
              style={{
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid var(--border-hairline)',
                  paddingBottom: '1rem',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: 'var(--accent-red)',
                  }}
                >
                  {svc.index}
                </span>
                <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  SPECIALIZATION
                </span>
              </div>

              <h3
                className="font-heading"
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  color: '#fff',
                  textTransform: 'uppercase',
                }}
              >
                {svc.title}
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                {svc.summary}
              </p>

              <div
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  paddingTop: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  marginTop: 'auto',
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.08em',
                  }}
                >
                  KEY DELIVERABLES:
                </div>
                {svc.deliverables.map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span
                      style={{
                        width: '5px',
                        height: '5px',
                        backgroundColor: 'var(--accent-red)',
                        borderRadius: '1px',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: '0.875rem', color: '#cbd5e1' }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
