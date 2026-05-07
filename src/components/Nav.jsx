import React, { useState, useEffect } from 'react';
import './Nav.css';

const links = ['About', 'Skills', 'Projects', 'Certifications', 'Contact'];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#hero" className="nav-logo">
        <span className="nav-logo-bracket">[</span>SV<span className="nav-logo-bracket">]</span>
      </a>
      <ul className={`nav-links ${open ? 'nav-links--open' : ''}`}>
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>
              <span className="nav-link-num">0{links.indexOf(l) + 1}.</span> {l}
            </a>
          </li>
        ))}
      </ul>
      <button className={`nav-burger ${open ? 'nav-burger--open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}
