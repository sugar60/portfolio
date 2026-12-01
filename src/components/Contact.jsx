import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Github, MapPin, Clock, FileText, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="studio-section-header">
          <span className="section-label">[05] CONNECT & COLLABORATE</span>
          <h2 className="studio-title">
            HAVE A PROJECT OR ROLE? <br />
            <span className="text-red">LET’S BUILD IT.</span>
          </h2>
          <p className="studio-subtitle">
            Open for full-stack engineering collaborations, technical projects, and full-time opportunities. Reach out directly or send a message below.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '3rem',
            alignItems: 'flex-start',
          }}
          className="contact-grid"
        >
          {/* Left: Clean Studio Contact Form */}
          <div
            className="studio-card"
            style={{
              padding: '2.5rem',
              background: '#12141c',
              border: '1px solid var(--border-card)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(255, 59, 48, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto',
                    color: 'var(--accent-red)',
                  }}
                >
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-heading" style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '0.6rem' }}>
                  MESSAGE TRANSMITTED
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '440px', margin: '0 auto 2rem auto' }}>
                  Thank you for reaching out. Sayma will review your message and reply to <strong>{portfolioData.personal.email}</strong> promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="studio-btn btn-dark"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="contact-row">
                  <div>
                    <label
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        letterSpacing: '0.08em',
                        marginBottom: '0.4rem',
                      }}
                    >
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      style={{
                        width: '100%',
                        padding: '0.8rem 1rem',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border-card)',
                        borderRadius: 'var(--radius-sm)',
                        color: '#fff',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        outline: 'none',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'var(--accent-red)')}
                      onBlur={(e) => (e.target.style.borderColor = 'var(--border-card)')}
                    />
                  </div>

                  <div>
                    <label
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        letterSpacing: '0.08em',
                        marginBottom: '0.4rem',
                      }}
                    >
                      YOUR EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      style={{
                        width: '100%',
                        padding: '0.8rem 1rem',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border-card)',
                        borderRadius: 'var(--radius-sm)',
                        color: '#fff',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        outline: 'none',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'var(--accent-red)')}
                      onBlur={(e) => (e.target.style.borderColor = 'var(--border-card)')}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="font-mono"
                    style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      letterSpacing: '0.08em',
                      marginBottom: '0.4rem',
                    }}
                  >
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry / Full Stack Opportunity"
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-card)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff',
                      fontFamily: 'inherit',
                      fontSize: '0.9rem',
                      outline: 'none',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--accent-red)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--border-card)')}
                  />
                </div>

                <div>
                  <label
                    className="font-mono"
                    style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      letterSpacing: '0.08em',
                      marginBottom: '0.4rem',
                    }}
                  >
                    MESSAGE *
                  </label>
                  <textarea
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, engineering requirements, or timeline..."
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-card)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff',
                      fontFamily: 'inherit',
                      fontSize: '0.9rem',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--accent-red)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--border-card)')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="studio-btn btn-red"
                  style={{ width: '100%', padding: '0.95rem' }}
                >
                  <span>{loading ? 'TRANSMITTING...' : 'SEND MESSAGE'}</span>
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Studio Channels & Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              className="studio-card"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent-red)', letterSpacing: '0.1em' }}>
                DIRECT CONTACT CHANNELS
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    textDecoration: 'none',
                    color: '#fff',
                  }}
                >
                  <Mail size={18} color="var(--accent-red)" />
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PRIMARY EMAIL</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{portfolioData.personal.email}</div>
                  </div>
                </a>

                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    textDecoration: 'none',
                    color: '#fff',
                  }}
                >
                  <Github size={18} color="var(--accent-red)" />
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>GITHUB CODEBASE</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>github.com/sugar60</div>
                  </div>
                </a>

                <a
                  href={portfolioData.personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    textDecoration: 'none',
                    color: '#fff',
                  }}
                >
                  <FileText size={18} color="var(--accent-red)" />
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>CREDENTIALS</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Download Developer Resume (PDF)</div>
                  </div>
                </a>
              </div>
            </div>

            <div
              className="studio-card"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent-red)', letterSpacing: '0.1em' }}>
                PARAMETERS
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Clock size={16} color="#10b981" />
                <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
                  Response time: <strong>&lt; 24 hours</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <MapPin size={16} color="#38bdf8" />
                <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
                  {portfolioData.personal.location} ({portfolioData.personal.timezone})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 520px) {
          .contact-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
