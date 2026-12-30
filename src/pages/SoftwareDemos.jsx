import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SoftwareDemos() {
  const [activeTab, setActiveTab] = useState('nonprofit');
  const [role, setRole] = useState('Treasurer');

  const sampleRecords = [
    { id: 'REC-101', category: 'Contribution', member: 'A. Miller', amount: '$450.00', date: '2026-12-14', audit: 'Logged by Treasurer' },
    { id: 'REC-102', category: 'Community Outreach', member: 'Senior Workshop Fund', amount: '$300.00', date: '2026-12-18', audit: 'Approved by Board' },
    { id: 'REC-103', category: 'Annual Stewardship', member: 'R. Johnson', amount: '$1,200.00', date: '2026-12-22', audit: 'Verified' }
  ];

  const queueItems = [
    { time: '09:30 AM', service: 'Community Consultation', visitor: 'Mar*** (Confirmed)', status: 'In Progress' },
    { time: '10:00 AM', service: 'Document Verification', visitor: 'Dav*** (Checked In)', status: 'Next' },
    { time: '10:30 AM', service: 'Senior Digital Safety Intake', visitor: 'Roc*** (Scheduled)', status: 'Upcoming' }
  ];

  return (
    <section className="section">
      <div className="container">
        <span className="pillar-badge">Pillar 1 • Proven, Replicable Software Architecture</span>
        <h2 className="section-title">Interactive Role-Based & Auditable Software Demos</h2>
        <p className="section-sub">
          Explore live functional prototypes of our modular platform—already proven in production for faith-based
          and community organizations—engineered to replace insecure spreadsheets with Role-Based Access Control (RBAC) and audit trails.
        </p>

        <div className="tab-bar">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'nonprofit' ? 'active' : ''}`}
            onClick={() => setActiveTab('nonprofit')}
          >
            Module A: Role-Based Congregation & Nonprofit System
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'queue' ? 'active' : ''}`}
            onClick={() => setActiveTab('queue')}
          >
            Module B: Privacy-Masked Appointment & Queue Display
          </button>
        </div>

        {activeTab === 'nonprofit' ? (
          <div className="tool-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <div>
                <h3>Live RBAC & Audit Trail Simulator</h3>
                <p style={{ color: 'var(--muted)' }}>
                  Switch user roles below to observe how EmdaveTechflow enforces least-privilege permissions:
                </p>
              </div>
              <div>
                <label htmlFor="roleSelect" style={{ fontWeight: 700, marginRight: '8px' }}>Active Role:</label>
                <select
                  id="roleSelect"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border)', fontWeight: 600 }}
                >
                  <option value="Treasurer">Treasurer (Full Financial & Audit Access)</option>
                  <option value="Secretary">Secretary (Attendance & Membership Only)</option>
                  <option value="BoardViewer">Board Reviewer (Read-Only Summary)</option>
                </select>
              </div>
            </div>

            <div style={{ background: '#E6F7F6', padding: '12px 16px', borderRadius: '6px', marginBottom: '16px' }}>
              <strong>Active Security Policy ({role}): </strong>
              {role === 'Treasurer' && 'Permitted to record contributions, generate annual financial pivot reports, and inspect immutable audit logs.'}
              {role === 'Secretary' && 'Restricted from viewing individual dollar amounts (masked for donor privacy); permitted to manage membership and event attendance.'}
              {role === 'BoardViewer' && 'Read-only access to aggregated stewardship summaries; write/delete actions disabled.'}
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>Record ID</th>
                  <th>Module</th>
                  <th>Member / Fund</th>
                  <th>Financial Amount</th>
                  <th>Date</th>
                  <th>Audit Trail Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleRecords.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.category}</td>
                    <td>{r.member}</td>
                    <td>{role === 'Secretary' ? '[MASKED BY RBAC]' : r.amount}</td>
                    <td>{r.date}</td>
                    <td>{r.audit}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '18px' }}>
              <Link to="/partner-contact" className="btn btn-primary">Request Adoption for Your Organization</Link>
            </div>
          </div>
        ) : (
          <div className="tool-box">
            <h3>Privacy-Masked Lobby & Appointment Queue Display</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
              Designed for clinics, community centers, and small offices: automatically pulls scheduled appointments via secure API,
              filters out expired dates, and masks visitor names (first 3 letters only) to protect PII on public displays.
            </p>

            <table className="data-table">
              <thead>
                <tr>
                  <th>Time Slot</th>
                  <th>Service Track</th>
                  <th>Visitor (PII-Masked)</th>
                  <th>Live Queue Status</th>
                </tr>
              </thead>
              <tbody>
                {queueItems.map((q, idx) => (
                  <tr key={idx}>
                    <td>{q.time}</td>
                    <td>{q.service}</td>
                    <td><strong>{q.visitor}</strong></td>
                    <td>{q.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '18px' }}>
              <Link to="/partner-contact" className="btn btn-primary">Inquire About Queue Display Deployment</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
