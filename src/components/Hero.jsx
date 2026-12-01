import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Terminal, Cpu, Database, Server, Zap, Radio } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const [activeConsoleTab, setActiveConsoleTab] = useState('specs');
  const [pingLatency, setPingLatency] = useState(24);

  const triggerPing = () => {
    setPingLatency(Math.floor(Math.random() * 15) + 18);
  };

  return (
    <section
      id="hero"
      className="section"
      style={{
        paddingTop: '9rem',
        paddingBottom: '6rem',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Top Tagline */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="section-label">
            {portfolioData.personal.studioTagline}
          </span>
        </div>

        {/* Studio Headline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.25fr 0.75fr',
            gap: '3rem',
            alignItems: 'flex-start',
            marginBottom: '3.5rem',
          }}
          className="hero-header-grid"
        >
          <div>
            <h1
              className="font-heading"
              style={{
                fontSize: 'clamp(2.5rem, 5.2vw, 4.6rem)',
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: '-0.04em',
                textTransform: 'uppercase',
                color: '#ffffff',
                marginBottom: '1.5rem',
              }}
            >
              CRAFTING <span className="text-red">HIGH-PERFORMANCE</span> DIGITAL PRODUCTS THAT SCALE.
            </h1>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.15rem',
                lineHeight: 1.7,
                maxWidth: '620px',
                marginBottom: '2.5rem',
              }}
            >
              {portfolioData.personal.heroDescription}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <a href="#work" className="studio-btn btn-red">
                <span>VIEW SELECTED WORK</span>
                <ArrowDown size={16} />
              </a>
              <a href="#contact" className="studio-btn btn-dark">
                <span>GET IN TOUCH</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href={portfolioData.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn btn-ghost"
              >
                <span>RESUME (CV)</span>
              </a>
            </div>
          </div>

          {/* Quick Studio Matrix / Overview Box */}
          <div
            className="studio-card"
            style={{
              padding: '2rem',
              border: '1px solid var(--border-card)',
              background: 'linear-gradient(145deg, #13151c, #0d0f14)',
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                color: 'var(--accent-red)',
                marginBottom: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>[00] STUDIO PARAMETERS</span>
              <span style={{ color: '#10b981' }}>ONLINE</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  DEVELOPER / ARCHITECT
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>
                  {portfolioData.personal.name} — Full Stack
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  PRIMARY STACK
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#cbd5e1' }}>
                  React 18 • Node.js • Express • MongoDB • SQL
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  METHODOLOGY
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#ff3b30' }}>
                  01. Idea → 02. Conception → 03. Launch
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  LOCATION / TIMEZONE
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#cbd5e1' }}>
                  {portfolioData.personal.location} ({portfolioData.personal.timezone})
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Retro Console & Hardware Simulation (Replaces big photo of person) */}
        <div
          className="studio-card"
          style={{
            padding: '1.75rem',
            background: '#101218',
            border: '1px solid #232733',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.7)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Hardware Header Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '1.25rem',
              borderBottom: '1px solid var(--border-hairline)',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff3b30', boxShadow: '0 0 8px #ff3b30' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
              </div>
              <span className="font-mono" style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 700, letterSpacing: '0.08em' }}>
                CONSOLE UNIT // SAYMA-CORE-v2.5
              </span>
            </div>

            {/* Hardware LEDs & Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
                <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>API: OK</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>LATENCY:</span>
                <span className="font-mono" style={{ fontSize: '0.75rem', color: '#38bdf8' }}>{pingLatency}ms</span>
              </div>
              <button
                onClick={triggerPing}
                className="studio-tag tag-red"
                style={{ cursor: 'pointer', padding: '0.2rem 0.6rem' }}
                title="Simulate ping"
              >
                PING API
              </button>
            </div>
          </div>

          {/* Interactive Console Navigation Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '1.25rem',
              flexWrap: 'wrap',
            }}
          >
            {[
              { id: 'specs', label: '[01] FULL-STACK ARCHITECTURE' },
              { id: 'benchmarks', label: '[02] PERFORMANCE METRICS' },
              { id: 'endpoints', label: '[03] ACTIVE SERVICES MATRIX' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveConsoleTab(tab.id)}
                className="font-mono"
                style={{
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.775rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: activeConsoleTab === tab.id ? '1px solid var(--accent-red)' : '1px solid var(--border-hairline)',
                  background: activeConsoleTab === tab.id ? 'var(--accent-red)' : 'rgba(255, 255, 255, 0.03)',
                  color: activeConsoleTab === tab.id ? '#fff' : 'var(--text-secondary)',
                  borderRadius: 'var(--radius-sm)',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Console CRT Terminal Screen */}
          <div
            style={{
              background: '#07080b',
              border: '1px solid #1a1d26',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              lineHeight: 1.7,
              color: '#d1d5db',
              minHeight: '170px',
              position: 'relative',
            }}
          >
            {activeConsoleTab === 'specs' && (
              <div>
                <p style={{ color: 'var(--accent-red)', marginBottom: '0.4rem' }}>
                  $ query system.architecture --status=active
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '0.8rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>FRONTEND ENGINE:</span>
                    <div style={{ color: '#fff', fontWeight: 600 }}>React 18 + Vite + Tailwind</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>BACKEND LAYER:</span>
                    <div style={{ color: '#fff', fontWeight: 600 }}>Node.js / Express RESTful APIs</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>DATABASE ENGINES:</span>
                    <div style={{ color: '#fff', fontWeight: 600 }}>MongoDB (Mongoose) & SQL</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>SECURITY / AUTH:</span>
                    <div style={{ color: '#10b981', fontWeight: 600 }}>JWT Tokens + CORS + Bcrypt</div>
                  </div>
                </div>
              </div>
            )}

            {activeConsoleTab === 'benchmarks' && (
              <div>
                <p style={{ color: '#38bdf8', marginBottom: '0.4rem' }}>
                  $ run audit --metrics=production
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginTop: '0.8rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>LIGHTHOUSE PERFORMANCE:</span>
                    <div style={{ color: '#10b981', fontWeight: 700 }}>98/100 (Sub-second FCP)</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>AVERAGE API LATENCY:</span>
                    <div style={{ color: '#38bdf8', fontWeight: 700 }}>&lt; 180ms Roundtrip</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>CODE QUALITY SCORE:</span>
                    <div style={{ color: '#ff3b30', fontWeight: 700 }}>A+ (Zero Security Vulnerabilities)</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>RESPONSIVENESS:</span>
                    <div style={{ color: '#fff', fontWeight: 700 }}>100% Mobile & Desktop Adaptive</div>
                  </div>
                </div>
              </div>
            )}

            {activeConsoleTab === 'endpoints' && (
              <div>
                <p style={{ color: '#10b981', marginBottom: '0.4rem' }}>
                  $ list services --filter=active
                </p>
                <div style={{ marginTop: '0.6rem', color: '#cbd5e1' }}>
                  <p>✔ [POST] /api/v1/auth/login <span style={{ color: '#10b981' }}>200 OK (22ms)</span></p>
                  <p>✔ [GET]  /api/v1/projects <span style={{ color: '#10b981' }}>200 OK (34ms)</span></p>
                  <p>✔ [POST] /api/v1/contact/send <span style={{ color: '#10b981' }}>Ready for inputs</span></p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Studio Numbers Strip */}
        <div
          style={{
            marginTop: '3.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.5rem',
            borderTop: '1px solid var(--border-hairline)',
            paddingTop: '2.5rem',
          }}
          className="stats-strip"
        >
          {portfolioData.personal.stats.map((s, i) => (
            <div key={i}>
              <div
                className="font-heading"
                style={{
                  fontSize: 'clamp(2rem, 3.2vw, 3rem)',
                  fontWeight: 800,
                  color: '#fff',
                  lineHeight: 1,
                  marginBottom: '0.4rem',
                }}
              >
                {s.value}
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--accent-red)',
                  marginBottom: '0.2rem',
                }}
              >
                {s.label}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {s.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-header-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .stats-strip {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 560px) {
          .stats-strip {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
