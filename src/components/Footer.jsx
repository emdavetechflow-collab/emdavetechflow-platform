import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>EmdaveTechflow</h4>
          <p>
            A social-good cybersecurity and digital-resilience platform dedicated to protecting U.S. small businesses,
            expanding the domestic cybersecurity workforce, and safeguarding senior citizens from online fraud.
          </p>
        </div>
        <div>
          <h4>Three Core Pillars</h4>
          <p><Link to="/smb-solutions">1. SMB & Nonprofit Cyber Resilience</Link></p>
          <p><Link to="/software-demos">2. Auditable Role-Based Software</Link></p>
          <p><Link to="/workforce-hub">3. National Workforce Mentorship</Link></p>
          <p><Link to="/senior-safety">4. Senior Digital Safety Workshops</Link></p>
        </div>
        <div>
          <h4>Headquarters & National Reach</h4>
          <p>Pittsburgh, Pennsylvania (Serving Organizations Nationwide)</p>
          <p>Email: daviesemmanuel580@gmail.com</p>
          <p>Phone: (412) 420-8951</p>
          <p style={{ marginTop: '8px', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} EmdaveTechflow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
