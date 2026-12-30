import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import SmbSolutions from './pages/SmbSolutions.jsx';
import SoftwareDemos from './pages/SoftwareDemos.jsx';
import WorkforceHub from './pages/WorkforceHub.jsx';
import SeniorSafety from './pages/SeniorSafety.jsx';
import Roadmap from './pages/Roadmap.jsx';
import ResearchAbout from './pages/ResearchAbout.jsx';
import PartnerContact from './pages/PartnerContact.jsx';

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/smb-solutions" element={<SmbSolutions />} />
          <Route path="/software-demos" element={<SoftwareDemos />} />
          <Route path="/workforce-hub" element={<WorkforceHub />} />
          <Route path="/senior-safety" element={<SeniorSafety />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/research-about" element={<ResearchAbout />} />
          <Route path="/partner-contact" element={<PartnerContact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
