import React from 'react';
import './About.css';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-label">01. About</div>
      <div className="about-grid">
        <div className="about-text">
          <h2 className="section-title">Turning Bugs Into<br /><em>Better Software</em></h2>
          <p>
            I'm a detail-oriented Software Test Engineer based in Chennai, passionate about
            ensuring software quality through rigorous manual and automated testing. I hold a
            B.Sc. in Computer Science and bring hands-on experience across the full STLC.
          </p>
          <p>
            My approach combines systematic test planning with Selenium WebDriver automation
            in Java, ensuring thorough coverage across functional, regression, smoke, sanity,
            and UAT testing cycles — all within Agile Scrum environments.
          </p>
          <div className="about-info">
            {[
              { label: 'Location', value: 'Chennai — 600078' },
              { label: 'Phone', value: '+91 9025834827' },
              { label: 'Email', value: 'soundarajofficial18@gmail.com' },
              { label: 'GitHub', value: 'github.com/Soundaraj1805' },
              { label: 'LinkedIn', value: 'linkedin.com/in/soundarajv' },
            ].map(item => (
              <div className="about-info-row" key={item.label}>
                <span className="about-info-label mono">{item.label}</span>
                <span className="about-info-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-card-area">
          <div className="about-card">
            <div className="about-card-accent" />
            <div className="about-card-top mono">EDUCATION</div>
            <div className="about-edu-item">
              <span className="about-edu-degree">B.Sc. Computer Science</span>
              <span className="about-edu-school">Shanmuga Industries Arts &amp; Science College</span>
              <span className="about-edu-year mono">2022 – 2025</span>
            </div>
            <div className="about-divider" />
            <div className="about-edu-item">
              <span className="about-edu-degree">Higher Secondary (HSLC)</span>
              <span className="about-edu-school">Aravindhar Matriculation Higher Secondary School</span>
              <span className="about-edu-year mono">2020 – 2022</span>
            </div>
          </div>

          <div className="about-methodology">
            {['SDLC', 'STLC', 'Agile Scrum', 'Waterfall'].map(m => (
              <span className="about-tag mono" key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
