import React from 'react';
import { roadmapPhases } from '../data/platformData.js';

export default function Roadmap() {
  return (
    <section className="section">
      <div className="container">
        <span className="pillar-badge">National Scaling Strategy • Years 1–5</span>
        <h2 className="section-title">Five-Year Strategic & National Scaling Plan</h2>
        <p className="section-sub">
          EmdaveTechflow is architected for sustainable national expansion—combining cost-recovery SaaS and compliance toolkits
          for small businesses with free, scalable workforce training and senior fraud defense across all 50 states.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {roadmapPhases.map((phase, idx) => (
            <div key={idx} className="card">
              <span className="pillar-badge">Phase 0{idx + 1}</span>
              <h3>{phase.year}</h3>
              <table className="data-table">
                <tbody>
                  <tr>
                    <th style={{ width: '28%' }}>Pillar 1: SMB & Nonprofit Reach</th>
                    <td>{phase.smbTarget}</td>
                  </tr>
                  <tr>
                    <th>Pillar 2: Workforce Pipeline</th>
                    <td>{phase.workforceTarget}</td>
                  </tr>
                  <tr>
                    <th>Pillar 3: Senior Fraud Defense</th>
                    <td>{phase.seniorTarget}</td>
                  </tr>
                  <tr>
                    <th>Sustainability & Governance</th>
                    <td>{phase.revenueModel}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
