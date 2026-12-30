import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [seniorMode, setSeniorMode] = useState(false);

  const toggleSeniorMode = () => {
    const next = !seniorMode;
    setSeniorMode(next);
    if (next) {
      document.documentElement.classList.add('senior-mode');
    } else {
      document.documentElement.classList.remove('senior-mode');
    }
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-badge">ETF</span>
          <span>EmdaveTechflow</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink to="/" className="nav-link" end>Home</NavLink>
          <NavLink to="/smb-solutions" className="nav-link">SMB Security</NavLink>
          <NavLink to="/software-demos" className="nav-link">Software Demos</NavLink>
          <NavLink to="/workforce-hub" className="nav-link">Workforce Hub</NavLink>
          <NavLink to="/senior-safety" className="nav-link">Senior Safety</NavLink>
          <NavLink to="/roadmap" className="nav-link">5-Year Plan</NavLink>
          <NavLink to="/research-about" className="nav-link">Research & About</NavLink>
          <NavLink to="/partner-contact" className="nav-link">Partner / Adopt</NavLink>
        </nav>

        <button
          type="button"
          className="senior-toggle"
          onClick={toggleSeniorMode}
          aria-pressed={seniorMode}
        >
          {seniorMode ? 'Standard Text Size' : 'Aa+ Senior Large Text'}
        </button>
      </div>
    </header>
  );
}
