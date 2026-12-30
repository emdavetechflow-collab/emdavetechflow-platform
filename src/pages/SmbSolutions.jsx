import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { nistChecklist } from '../data/platformData.js';

export default function SmbSolutions() {
  const [checked, setChecked] = useState({ mfa: true, rbac: true });

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;
  const score = Math.round((completedCount / nistChecklist.length) * 100);

  return (
    <section className="section">
      <div className="container">
        <span className="pillar-badge">Pillar 1 • Small Business & Nonprofit Cyber Defense</span>
        <h2 className="section-title">NIST CSF 2.0 & CISA Cyber Readiness Self-Assessment</h2>
        <p className="section-sub">
          Small businesses and nonprofits face enterprise-level ransomware and phishing threats without enterprise budgets.
          Use our interactive tool below to benchmark your organization’s baseline controls.
        </p>

        <div className="tool-box">
          <h3>Interactive Small-Organization Security Checklist</h3>
          <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
            Check each safeguard currently active in your business, church, or nonprofit:
          </p>

          {nistChecklist.map((item) => (
            <label key={item.id} className="check-row">
              <input
                type="checkbox"
                checked={!!checked[item.id]}
                onChange={() => toggleItem(item.id)}
              />
              <div>
                <strong>[{item.category}]</strong> {item.text}
              </div>
            </label>
          ))}

          <div className="score-banner">
            <div>
              <strong>Current Cyber Readiness Score: {score}% ({completedCount} of {nistChecklist.length} Controls Active)</strong>
              <p style={{ fontSize: '0.9rem', color: '#DCE6F2' }}>
                {score === 100
                  ? 'Excellent! Your baseline NIST/CISA safeguards are active.'
                  : 'Recommendation: Implement Role-Based Access Control, automated backups, and audit logging to close remaining gaps.'}
              </p>
            </div>
            <Link to="/partner-contact" className="btn btn-primary">Request Governance Toolkit</Link>
          </div>
        </div>

        <div className="grid-3">
          <div className="card">
            <h3>Tier 1: Community & Nonprofit Starter</h3>
            <p><strong>Cost-Recovery / Subsidized</strong></p>
            <p style={{ marginTop: '8px' }}>
              NIST-aligned password, MFA, and backup policy templates plus deployment of our Role-Based Congregation & Nonprofit Management System.
            </p>
          </div>
          <div className="card">
            <h3>Tier 2: Small Business Compliance Suite</h3>
            <p><strong>Standardized Annual Plan</strong></p>
            <p style={{ marginTop: '8px' }}>
              Zero-Trust identity hardening (RBAC & MFA rollout), incident response playbooks, quarterly vulnerability reviews, and staff phishing readiness.
            </p>
          </div>
          <div className="card">
            <h3>Tier 3: Custom Auditable Workflow Apps</h3>
            <p><strong>Modular SaaS Deployment</strong></p>
            <p style={{ marginTop: '8px' }}>
              Secure client intake portals, appointment & lobby queue display boards, and auditable financial reporting modules replacing fragile spreadsheets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
