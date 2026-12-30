import React from 'react';

export default function ResearchAbout() {
  const maturityLevels = [
    { level: 'Level 1: Initial', traits: 'Ad hoc controls, manual spreadsheets, siloed legacy systems', action: 'Asset inventory, MFA baseline, replace spreadsheets with RBAC databases' },
    { level: 'Level 2: Managed', traits: 'Defined policies for core systems, basic alerting', action: 'Deploy centralized patching, daily encrypted backups, and baseline CSPM' },
    { level: 'Level 3: Defined', traits: 'Automated controls, standardized NIST CSF 2.0 governance', action: 'Enforce Zero-Trust Conditional Access, audit trails, and role-based workflows' },
    { level: 'Level 4: Quantitative', traits: 'Metrics-driven monitoring, continuous compliance validation', action: 'Automated Policy-as-Code checks, SIEM log correlation, and tabletop drills' },
    { level: 'Level 5: Optimized', traits: 'Proactive threat hunting and cross-sector intelligence sharing', action: 'Continuous resilience optimization and community threat advisories' }
  ];

  return (
    <section className="section">
      <div className="container">
        <span className="pillar-badge">Founder Background & Applied Research</span>
        <h2 className="section-title">About Emmanuel Davies & Zero-Trust Maturity Research</h2>
        <p className="section-sub">
          Combining graduate cybersecurity credentials, public-sector critical infrastructure defense, and grassroots community engineering.
        </p>

        <div className="grid-2" style={{ marginBottom: '28px' }}>
          <div className="card">
            <h3>Founder Qualifications</h3>
            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
              <li><strong>M.S. in Information Technology Management (Cybersecurity)</strong>, Seton Hill University</li>
              <li><strong>B.S. in Computer Science</strong>, Njala University</li>
              <li><strong>Technical Certifications & Training:</strong> Per Scholas Cybersecurity Graduate, Endpoint Security, Network Defense, Linux Administration, and active <strong>ISACA Member</strong></li>
              <li><strong>Public-Sector Security Experience:</strong> Protecting mission-critical judicial infrastructure, identity governance, and sensitive citizen PII in Pittsburgh, PA</li>
            </ul>
          </div>

          <div className="card">
            <h3>Zero-Trust Hybrid Cloud Maturity Research</h3>
            <p style={{ marginTop: '10px' }}>
              Emmanuel Davies authored <em>“Securing the Cloud in Hybrid Government Environments: A Zero-Trust Maturity Model
              for Public Sector Resilience”</em> (submitted to Oxford University Press’s <em>Journal of Cybersecurity</em>).
            </p>
            <p style={{ marginTop: '10px' }}>
              The study demonstrates how layered Zero-Trust access controls, Cloud Security Posture Management (CSPM),
              and automated compliance validation cut critical misconfiguration alerts by over 90% and accelerate audit readiness—principles
              now adapted by EmdaveTechflow for small organizations nationwide.
            </p>
          </div>
        </div>

        <div className="card">
          <h3>Five-Level Security Maturity Ladder for Resource-Constrained Organizations</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Maturity Stage</th>
                <th>Organizational Characteristics</th>
                <th>EmdaveTechflow Actionable Milestone</th>
              </tr>
            </thead>
            <tbody>
              {maturityLevels.map((m, idx) => (
                <tr key={idx}>
                  <td><strong>{m.level}</strong></td>
                  <td>{m.traits}</td>
                  <td>{m.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
