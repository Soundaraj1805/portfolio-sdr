import React, { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const text = el.textContent;
    el.innerHTML = '';
    [...text].forEach((ch, i) => {
      const span = document.createElement('span');
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.animationDelay = `${0.03 * i + 0.5}s`;
      span.className = 'hero-char';
      el.appendChild(span);
    });
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        <div className="hero-tag fade-up" style={{ animationDelay: '0.2s' }}>
          <span className="hero-status" />
          <span className="mono">Available for hire · Chennai, India</span>
        </div>

        <h1 className="hero-name">
          <span ref={textRef}>SOUNDARAJ V</span>
        </h1>

        <div className="hero-role fade-up" style={{ animationDelay: '0.8s' }}>
          <span className="hero-role-text">Software Test Engineer</span>
          <span className="hero-role-divider">·</span>
          <span className="hero-role-sub">Manual &amp; Automation Testing</span>
        </div>

        <p className="hero-bio fade-up" style={{ animationDelay: '1s' }}>
          Detail-oriented QA professional with expertise in Selenium WebDriver, Java, and Agile methodologies.
          Passionate about delivering bug-free software through systematic testing.
        </p>

        <div className="hero-cta fade-up" style={{ animationDelay: '1.2s' }}>
          <a href="#projects" className="btn btn--primary">View My Work</a>
          <a href="#contact" className="btn btn--ghost">Get In Touch</a>
        </div>

        <div className="hero-stats fade-up" style={{ animationDelay: '1.4s' }}>
          {[
            { num: '5+', label: 'Testing Types' },
            { num: '2+', label: 'Certifications' },
            { num: '1', label: 'Live Project' },
          ].map(s => (
            <div className="hero-stat" key={s.label}>
              <span className="hero-stat-num">{s.num}</span>
              <span className="hero-stat-label mono">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-code-block fade-up" style={{ animationDelay: '1.6s' }}>
          <span className="mono" style={{ color: 'var(--accent2)' }}>@Test</span><br />
          <span className="mono" style={{ color: 'var(--text-muted)' }}>public void </span>
          <span className="mono" style={{ color: 'var(--accent)' }}>verifyLogin</span>
          <span className="mono" style={{ color: 'var(--text)' }}>() {'{'}</span><br />
          <span className="mono" style={{ color: 'var(--text-muted)', paddingLeft: '1.5rem' }}>driver.</span>
          <span className="mono" style={{ color: 'var(--accent3)' }}>findElement</span>
          <span className="mono" style={{ color: 'var(--text)' }}>(By.id(</span><br />
          <span className="mono" style={{ color: 'var(--accent2)', paddingLeft: '3rem' }}>"user-name"</span>
          <span className="mono" style={{ color: 'var(--text)' }}>));</span><br />
          <span className="mono" style={{ color: 'var(--text)' }}>{'}'}</span>
        </div>
      </div>

      <div className="hero-deco" aria-hidden="true">
        <div className="hero-ring hero-ring--1" />
        <div className="hero-ring hero-ring--2" />
        <div className="hero-ring hero-ring--3" />
      </div>

      <div className="hero-scroll mono">scroll ↓</div>
    </section>
  );
}