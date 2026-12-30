import React, { useState } from 'react';

export default function PartnerContact() {
  const [submitted, setSubmitted] = useState(false);
  const [track, setTrack] = useState('Nonprofit / Church Software Adoption');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section">
      <div className="container">
        <span className="pillar-badge">National Collaboration & Onboarding</span>
        <h2 className="section-title">Adopt Software, Book a Senior Workshop, or Join Mentorship</h2>
        <p className="section-sub">
          Connect with EmdaveTechflow in Pittsburgh, PA or remotely anywhere in the United States.
        </p>

        <div className="tool-box" style={{ maxWidth: '720px' }}>
          {submitted ? (
            <div style={{ padding: '16px', background: '#D1FAE5', borderRadius: '8px', color: '#065F46' }}>
              <h3>Thank You — Your Inquiry Has Been Recorded</h3>
              <p style={{ marginTop: '8px' }}>
                We have received your request under <strong>{track}</strong>. For immediate scheduling or a signed partnership
                overview, you may also reach Emmanuel Davies directly at <strong>daviesemmanuel580@gmail.com</strong> or <strong>(412) 420-8951</strong>.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: '14px' }}
                onClick={() => setSubmitted(false)}
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="track">Select Program Track</label>
                <select id="track" value={track} onChange={(e) => setTrack(e.target.value)}>
                  <option value="Nonprofit / Church Software Adoption">Pillar 1: Nonprofit / Church Role-Based Software Adoption</option>
                  <option value="Small Business NIST Security Toolkit">Pillar 1: Small Business NIST/CISA Security Toolkit</option>
                  <option value="Cybersecurity Workforce Mentorship">Pillar 2: Free Cybersecurity Workforce Mentorship</option>
                  <option value="Host a Senior Digital Safety Workshop">Pillar 3: Host a Free Senior Digital Safety Workshop</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" required placeholder="e.g., Rev. William Meekins / Jane Doe" />
              </div>

              <div className="form-group">
                <label htmlFor="org">Organization / Library / Company (and City, State)</label>
                <input id="org" type="text" required placeholder="e.g., Community Senior Center — Pittsburgh, PA" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" required placeholder="name@organization.org" />
              </div>

              <div className="form-group">
                <label htmlFor="notes">Goals or Timeline</label>
                <textarea id="notes" rows="4" placeholder="Tell us about your organization size, workshop dates, or learning goals..." />
              </div>

              <button type="submit" className="btn btn-primary">Submit Request</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
