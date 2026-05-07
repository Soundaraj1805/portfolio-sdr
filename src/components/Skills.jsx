import React, { useState } from 'react';
import './Skills.css';

const categories = [
  {
    label: 'Testing Types',
    color: 'var(--accent)',
    skills: [
      'Functional Testing',
      'Regression Testing',
      'Smoke Testing',
      'Sanity Testing',
      'Integration Testing',
      'System Testing',
      'UAT',
    ],
  },
  {
    label: 'Automation',
    color: 'var(--accent2)',
    skills: ['Selenium WebDriver', 'TestNG Framework'],
  },
  {
    label: 'Programming',
    color: 'var(--accent3)',
    skills: ['Java (OOPs)', 'SQL'],
  },
  {
    label: 'Artifacts',
    color: '#ffd166',
    skills: ['Test Plan', 'Test Cases', 'Test Scripts', 'RTM', 'Defect Reports', 'Bug Lifecycle'],
  },
];

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section className="section skills-section" id="skills">
      <div className="section-label">02. Skills</div>
      <h2 className="section-title">Technical Arsenal</h2>

      <div className="skills-grid">
        <div className="skills-tabs">
          {categories.map((cat, i) => (
            <button
              key={cat.label}
              className={`skills-tab ${active === i ? 'skills-tab--active' : ''}`}
              style={{ '--tab-color': cat.color }}
              onClick={() => setActive(i)}
            >
              <span className="skills-tab-num mono">0{i + 1}</span>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="skills-panel">
          <div className="skills-panel-header">
            <span className="mono" style={{ color: categories[active].color, fontSize: '0.7rem', letterSpacing: '0.15em' }}>
              {categories[active].label.toUpperCase()}
            </span>
          </div>
          <div className="skills-pills">
            {categories[active].skills.map((s, i) => (
              <div
                key={s}
                className="skills-pill"
                style={{
                  animationDelay: `${i * 0.06}s`,
                  '--pill-color': categories[active].color,
                }}
              >
                <span className="skills-pill-dot" style={{ background: categories[active].color }} />
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="skills-all-tags">
        {categories.flatMap(c => c.skills).map(s => (
          <span key={s} className="skills-tiny-tag mono">{s}</span>
        ))}
      </div>
    </section>
  );
}
