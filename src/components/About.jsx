import React from 'react';
import { CheckCircle2, Code2, Server, Database, Globe, Cpu, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const pillars = [
    {
      title: 'Full Stack Integration',
      desc: 'Seamlessly bridging frontend UI state with backend services, authentication layers, and persistent storage.',
      icon: LayersIcon,
    },
    {
      title: 'Performance & Scalability',
      desc: 'Writing optimized database queries, lightweight client bundles, and clean asynchronous code.',
      icon: Cpu,
    },
    {
      title: 'Modern Architecture',
      desc: 'Building with reusable components, RESTful API conventions, and defensive error handling.',
      icon: Server,
    },
    {
      title: 'User-Centric Execution',
      desc: 'Translating product concepts into responsive, accessible, and delight-inducing digital experiences.',
      icon: Globe,
    },
  ];

  function LayersIcon(props) {
    return <Code2 {...props} />;
  }

  const quickFacts = [
    'Specializes in React.js, Node.js, Express & MongoDB ecosystem',
    'Passionate about building complete solutions from concept to deployment',
    'Experienced with Git version control, branch management & workflows',
    'Continuous learner actively exploring modern cloud and DevOps technologies',
  ];

  return (
    <section id="about" className="section" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">About Me</div>
          <h2 className="section-title">
            Engineering Web Solutions with <span className="gradient-text">Passion & Precision</span>
          </h2>
          <p className="section-subtitle">
            Get to know the developer behind the code — dedicated to crafting full-stack web applications that deliver real value.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3.5rem',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* Left: Bio & Quick Facts */}
          <div>
            <h3
              style={{
                fontSize: '1.75rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '1.25rem',
                letterSpacing: '-0.02em',
              }}
            >
              Who I am & My Development Journey
            </h3>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
                marginBottom: '1.25rem',
              }}
            >
              Hello! I'm <strong style={{ color: '#fff' }}>{portfolioData.personal.name}</strong>, a Full Stack Developer
              with a deep interest in software engineering and web technologies. My journey began with
              mastering the fundamentals of HTML, CSS, and modern JavaScript, which quickly evolved into architecting
              comprehensive full-stack applications with React, Node.js, Express, and database systems.
            </p>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
                marginBottom: '2rem',
              }}
            >
              I believe great software is where reliable backend infrastructure meets thoughtful, responsive
              user design. Whether building secure APIs, designing database models, or optimizing rendering cycles
              in React, I aim for clean, maintainable, and self-documenting code.
            </p>

            {/* Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
              {quickFacts.map((fact, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <CheckCircle2 size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>{fact}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#contact" className="btn btn-primary">
                Let's Collaborate
                <ArrowUpRight size={17} />
              </a>
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Explore GitHub
              </a>
            </div>
          </div>

          {/* Right: Pillars & Technical Focus Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="pillars-grid">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="glass-card"
                  style={{
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'rgba(99, 102, 241, 0.15)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#818cf8',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{pillar.title}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 550px) {
          .pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
