import React from 'react';
import { Link } from 'react-router-dom';
import { careerTracks } from '../data/platformData.js';

export default function WorkforceHub() {
  return (
    <section className="section">
      <div className="container">
        <span className="pillar-badge">Pillar 2 • Closing the U.S. Cybersecurity Talent Gap</span>
        <h2 className="section-title">National Cybersecurity Workforce & Mentorship Hub</h2>
        <p className="section-sub">
          Aligned with the White House Office of the National Cyber Director (ONCD) and NIST NICE Workforce Framework,
          EmdaveTechflow provides free, structured roadmaps, virtual lab blueprints, and direct mentorship to aspiring defenders.
        </p>

        <div className="grid-3">
          {careerTracks.map((track, idx) => (
            <div key={idx} className="card">
              <span className="pillar-badge">Track 0{idx + 1}</span>
              <h3>{track.stage}</h3>
              <p style={{ marginTop: '10px' }}><strong>Core Focus:</strong> {track.certs}</p>
              <p style={{ marginTop: '10px' }}><strong>Hands-On Lab:</strong> {track.labs}</p>
              <p style={{ marginTop: '10px', color: 'var(--teal-dark)', fontWeight: 600 }}>
                Outcome: {track.outcome}
              </p>
            </div>
          ))}
        </div>

        <div className="tool-box" style={{ marginTop: '32px' }}>
          <h3>Open-Access Virtual Lab Architecture for Students & Career-Changers</h3>
          <p style={{ marginTop: '8px', marginBottom: '16px' }}>
            We teach learners how to build a zero-cost, sandboxed home cybersecurity lab using Windows/Linux VMs,
            Active Directory / Entra ID trial tenants, SIEM log ingestion, and PowerShell/Python automation scripts—bridging
            the gap between classroom theory and day-one SOC or Cloud Security readiness.
          </p>
          <Link to="/partner-contact" className="btn btn-primary">Apply for Free Mentorship Cohort</Link>
        </div>
      </div>
    </section>
  );
}
