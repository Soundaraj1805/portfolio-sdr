import React from 'react';
import './Certifications.css';

const certs = [
  {
    title: 'Certified Software Tester',
    org: 'Software Testing Certification',
    color: 'var(--accent)',
    icon: '🎯',
    desc: 'Comprehensive certification validating software testing methodologies, STLC, and defect management skills.',
  },
  {
    title: 'Oracle Cloud Architecture',
    org: 'Naan Mudhalvan Program',
    color: 'var(--accent2)',
    icon: '☁️',
    desc: 'Oracle-backed cloud architecture program covering fundamental cloud infrastructure concepts and design patterns.',
  },
];

const competencies = [
  'Test Planning', 'Test Case Design', 'Defect Reporting',
  'Root Cause Analysis', 'Regression Testing', 'UAT',
  'STLC', 'Agile QA', 'Selenium WebDriver', 'Java', 'SQL', 'RTM',
];

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="section-label">04. Certifications</div>
      <h2 className="section-title">Credentials &amp;<br />Competencies</h2>

      <div className="cert-list">
        {certs.map((c, i) => (
          <div className="cert-card" key={c.title} style={{ '--cert-color': c.color, animationDelay: `${i * 0.15}s` }}>
            <div className="cert-icon">{c.icon}</div>
            <div className="cert-body">
              <div className="cert-org mono">{c.org}</div>
              <div className="cert-title">{c.title}</div>
              <div className="cert-desc">{c.desc}</div>
            </div>
            <div className="cert-badge">CERTIFIED</div>
          </div>
        ))}
      </div>

      <div className="competencies">
        <div className="section-label" style={{ marginBottom: '1.5rem' }}>Key Competencies</div>
        <div className="competencies-grid">
          {competencies.map((c, i) => (
            <div
              className="comp-item"
              key={c}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className="comp-check">✓</span>
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
