import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('soundarajofficial18@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section" id="contact">
      <div className="section-label">05. Contact</div>
      <h2 className="section-title">Let's Work<br />Together</h2>

      <div className="contact-grid">
        <div className="contact-text">
          <p>
            I'm actively seeking entry-level QA / Software Testing roles where I can contribute
            to high-quality software delivery. If you have an opportunity or just want to connect,
            feel free to reach out!
          </p>
          <div className="contact-links">
            <button className="contact-email-btn" onClick={copyEmail}>
              <span className="mono">soundarajofficial18@gmail.com</span>
              <span className="contact-copy-badge mono">{copied ? '✓ Copied!' : 'Copy'}</span>
            </button>
            <a href="https://linkedin.com/in/soundarajv" target="_blank" rel="noreferrer" className="contact-link">
              <span>LinkedIn</span>
              <span className="contact-link-arrow">↗</span>
            </a>
            <a href="https://github.com/Soundaraj1805" target="_blank" rel="noreferrer" className="contact-link">
              <span>GitHub</span>
              <span className="contact-link-arrow">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-card-row">
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>📍 Location</span>
            <span>Chennai — 600078, India</span>
          </div>
          <div className="contact-divider" />
          <div className="contact-card-row">
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>📞 Phone</span>
            <span>+91 9025834827</span>
          </div>
          <div className="contact-divider" />
          <div className="contact-card-row">
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>🟢 Status</span>
            <span style={{ color: 'var(--accent)' }}>Available for hire</span>
          </div>
        </div>
      </div>
    </section>
  );
}
