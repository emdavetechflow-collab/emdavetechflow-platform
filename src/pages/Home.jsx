import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero-tag">National Cybersecurity Resilience & Digital Inclusion Initiative</span>
          <h1>Securing America’s Small Businesses, Expanding the Cyber Workforce, and Protecting Seniors</h1>
          <p>
            EmdaveTechflow translates enterprise Zero-Trust and NIST cybersecurity standards into affordable,
            auditable software and practical governance toolkits for small organizations—cross-subsidizing free
            cybersecurity career mentorship and community anti-fraud workshops nationwide.
          </p>
          <div className="btn-group">
            <Link to="/smb-solutions" className="btn btn-primary">Run Free NIST Readiness Check</Link>
            <Link to="/software-demos" className="btn btn-outline">Explore Live Software Demos</Link>
          </div>
        </div>
      </section>

      <section className="stat-strip">
        <div className="stat-grid">
          <div className="stat-item">
            <h4>33.2M+</h4>
            <p>U.S. small businesses & nonprofits targeted by cyber threats without enterprise IT budgets (SBA / CISA)</p>
          </div>
          <div className="stat-item">
            <h4>450,000+</h4>
            <p>Unfilled U.S. cybersecurity positions addressed by our open-access training & lab pipeline (ONCD / NICE)</p>
          </div>
          <div className="stat-item">
            <h4>$3.4B+</h4>
            <p>Annual elder fraud losses countered through grassroots senior digital safety workshops (FBI IC3)</p>
          </div>
          <div className="stat-item">
            <h4>5-Year</h4>
            <p>Phased national scaling roadmap from Pittsburgh pilot deployments to a 50-state partner network</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Three Convergent Pillars of National Impact</h2>
          <p className="section-sub">
            Our hybrid social-enterprise model uses standardized, low-cost SMB and nonprofit software & compliance toolkits
            to sustain free public-good education across underserved American communities.
          </p>

          <div className="grid-3">
            <div className="card">
              <span className="pillar-badge">Pillar 1 • Economic Backbone</span>
              <h3>SMB & Nonprofit Cyber Resilience</h3>
              <p>
                Replace fragile, unencrypted spreadsheets with role-based, auditable relational software and plain-language
                NIST CSF 2.0 & CISA security checklists tailored for small organizations.
              </p>
              <p style={{ marginTop: '14px' }}>
                <Link to="/software-demos" style={{ color: 'var(--teal-dark)', fontWeight: 700 }}>
                  Try Role-Based Software Demo →
                </Link>
              </p>
            </div>

            <div className="card">
              <span className="pillar-badge">Pillar 2 • Human Firewall</span>
              <h3>National Cybersecurity Workforce</h3>
              <p>
                Free, structured certification roadmaps, hands-on virtual lab guides, and ethical mentorship moving
                career-changers and entry-level workers into high-demand security roles.
              </p>
              <p style={{ marginTop: '14px' }}>
                <Link to="/workforce-hub" style={{ color: 'var(--teal-dark)', fontWeight: 700 }}>
                  Explore Career Pathways →
                </Link>
              </p>
            </div>

            <div className="card">
              <span className="pillar-badge">Pillar 3 • Public Welfare</span>
              <h3>Senior Citizen Cyber Protection</h3>
              <p>
                Accessible, patient workshops hosted at libraries, senior centers, and congregations teaching older adults
                passphrase hygiene, MFA, and real-time scam defense.
              </p>
              <p style={{ marginTop: '14px' }}>
                <Link to="/senior-safety" style={{ color: 'var(--teal-dark)', fontWeight: 700 }}>
                  Take the Scam Spotter Quiz →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
