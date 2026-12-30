import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { scamQuizQuestions } from '../data/platformData.js';

export default function SeniorSafety() {
  const [answers, setAnswers] = useState({});

  const selectOption = (qId, optIdx) => {
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  return (
    <section className="section">
      <div className="container">
        <span className="pillar-badge">Pillar 3 • Protecting Older Americans from Online Fraud</span>
        <h2 className="section-title">Digital Safety for Seniors: Interactive Scam Spotter & Workshops</h2>
        <p className="section-sub">
          According to the FBI Internet Crime Complaint Center (IC3), older adults lose billions of dollars annually to phishing,
          tech-support imposter scams, and account takeovers. Practice spotting common traps below or book a free community workshop.
        </p>

        <div className="tool-box">
          <h3>Interactive Senior Scam-Spotter Practice Quiz</h3>
          {scamQuizQuestions.map((q) => {
            const picked = answers[q.id];
            const isAnswered = picked !== undefined;
            return (
              <div key={q.id} style={{ padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                <p style={{ fontWeight: 700, marginBottom: '10px' }}>Scenario {q.id}: {q.scenario}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectOption(q.id, idx)}
                      style={{
                        textAlign: 'left',
                        padding: '10px 14px',
                        borderRadius: '6px',
                        border: '1px solid var(--border)',
                        background: picked === idx ? (idx === q.correct ? '#D1FAE5' : '#FEE2E2') : 'var(--bg)',
                        fontWeight: picked === idx ? 700 : 400,
                        cursor: 'pointer',
                        fontSize: '0.98rem'
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {isAnswered && (
                  <p style={{ marginTop: '10px', color: picked === q.correct ? '#065F46' : '#991B1B', fontWeight: 600 }}>
                    {picked === q.correct ? '✓ Correct! ' : '✗ Watch Out: '} {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid-2">
          <div className="card">
            <h3>What Our Community Workshops Cover</h3>
            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
              <li>Creating memorable passphrases & using password managers safely</li>
              <li>Turning on Multi-Factor Authentication (MFA) for banking & email</li>
              <li>Recognizing fake IRS, Medicare, bank, and tech-support pop-up scams</li>
              <li>Safe telehealth, online bill pay, and family video-calling habits</li>
            </ul>
          </div>
          <div className="card">
            <h3>Host a Free Workshop at Your Library or Senior Center</h3>
            <p style={{ marginTop: '10px', marginBottom: '18px' }}>
              We partner with public libraries, senior living communities, and faith-based organizations to deliver patient,
              hands-on digital safety sessions at zero cost to participants.
            </p>
            <Link to="/partner-contact" className="btn btn-primary">Schedule a Free Senior Workshop</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
