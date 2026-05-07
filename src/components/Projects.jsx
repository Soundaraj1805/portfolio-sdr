import React from 'react';
import './Projects.css';

const project = {
  title: 'Swag Labs E-Commerce Automation',
  year: '2024',
  type: 'Automation Testing Project',
  stack: ['Selenium WebDriver', 'Java', 'TestNG', 'Cross-Browser Testing'],
  color: 'var(--accent)',
  highlights: [
    {
      icon: '⚙️',
      title: 'Automated E2E Testing',
      desc: 'Automated end-to-end login functionality using Selenium WebDriver and Java to validate browser-based user interactions.'
    },
    {
      icon: '🧪',
      title: 'Comprehensive Test Coverage',
      desc: 'Designed test scripts covering valid login, invalid login, boundary value analysis, and error message validation scenarios.'
    },
    {
      icon: '🌐',
      title: 'Cross-Browser Testing',
      desc: 'Performed cross-browser testing to ensure consistent application behaviour across multiple browser environments.'
    },
    {
      icon: '🐛',
      title: 'Defect Documentation',
      desc: 'Identified and documented defects with detailed reproduction steps, enhancing defect traceability and reporting.'
    },
    {
      icon: '📋',
      title: 'TestNG Framework',
      desc: 'Applied TestNG framework to organize and execute automated test suites efficiently with structured reporting.'
    },
  ]
};

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-label">03. Projects</div>
      <h2 className="section-title">What I've Built &amp;<br />Tested</h2>

      <div className="project-card">
        <div className="project-card-header">
          <div>
            <div className="project-type mono">{project.type}</div>
            <h3 className="project-title">{project.title}</h3>
          </div>
          <div className="project-year mono">{project.year}</div>
        </div>

        <div className="project-stack">
          {project.stack.map(s => (
            <span className="project-tag mono" key={s}>{s}</span>
          ))}
        </div>

        <div className="project-highlights">
          {project.highlights.map((h, i) => (
            <div className="project-highlight" key={h.title} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="project-highlight-icon">{h.icon}</div>
              <div>
                <div className="project-highlight-title">{h.title}</div>
                <div className="project-highlight-desc">{h.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="project-footer">
          <div className="project-status">
            <span className="project-status-dot" />
            <span className="mono">Testing Complete</span>
          </div>
        </div>
      </div>

      <div className="projects-more-label mono">
        // More projects coming soon
      </div>
    </section>
  );
}
