import React from 'react';
import { Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Career Milestones</div>
          <h2 className="section-title">
            Experience & <span className="gradient-text">Learning Path</span>
          </h2>
          <p className="section-subtitle">
            A chronological look at my journey, skill evolution, hands-on projects, and technical growth.
          </p>
        </div>

        {/* Timeline Container */}
        <div
          style={{
            maxWidth: '850px',
            margin: '0 auto',
            position: 'relative',
            padding: '1rem 0',
          }}
        >
          {/* Vertical central/left line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '24px',
              width: '2px',
              background: 'linear-gradient(to bottom, #6366f1, #06b6d4, rgba(99, 102, 241, 0.1))',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {portfolioData.experience.map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.75rem',
                  position: 'relative',
                }}
              >
                {/* Timeline node icon */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'var(--bg-primary)',
                    border: '2px solid #38bdf8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#38bdf8',
                    boxShadow: '0 0 15px rgba(56, 189, 248, 0.4)',
                    zIndex: 2,
                    flexShrink: 0,
                  }}
                >
                  {index === 0 ? (
                    <Briefcase size={20} />
                  ) : index === 1 ? (
                    <Award size={20} />
                  ) : (
                    <GraduationCap size={20} />
                  )}
                </div>

                {/* Content card */}
                <div
                  className="glass-card"
                  style={{
                    flex: 1,
                    padding: '1.75rem',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
                        {item.role}
                      </h3>
                      <div style={{ fontSize: '0.9rem', color: '#818cf8', fontWeight: 600 }}>
                        {item.company}
                      </div>
                    </div>

                    <div
                      className="badge"
                      style={{
                        background: 'rgba(99, 102, 241, 0.12)',
                        borderColor: 'rgba(99, 102, 241, 0.25)',
                        color: '#c084fc',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                      }}
                    >
                      <Calendar size={14} />
                      {item.period}
                    </div>
                  </div>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: 1.7 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
