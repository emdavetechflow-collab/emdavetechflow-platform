export const nistChecklist = [
  { id: 'mfa', category: 'Identity & Access (PR.AA)', text: 'Multi-Factor Authentication (MFA) is enforced on all email, cloud, and financial accounts.' },
  { id: 'rbac', category: 'Identity & Access (PR.AA)', text: 'Role-Based Access Control (RBAC) restricts staff/volunteers strictly to data required for their duties.' },
  { id: 'backup', category: 'Data Resilience (PR.DS)', text: 'Automated, encrypted off-site backups run daily and are tested for restoration.' },
  { id: 'patch', category: 'Platform Security (PR.PS)', text: 'Operating systems, browsers, and business apps receive automatic security patches within 14 days.' },
  { id: 'audit', category: 'Detection & Governance (DE.CM)', text: 'Audit logs track logins, financial edits, and sensitive record exports (replacing unencrypted spreadsheets).' },
  { id: 'phish', category: 'Awareness & Training (PR.AT)', text: 'Staff and leadership complete quarterly phishing and social-engineering awareness checks.' }
];

export const roadmapPhases = [
  {
    year: 'Year 1 (Foundation & Regional Launch)',
    smbTarget: '25 SMBs & Nonprofits onboarded; Role-Based Management & Queue modules live',
    workforceTarget: '150 aspiring cybersecurity learners mentored via free roadmaps & virtual labs',
    seniorTarget: '300+ older adults trained across 12 community & library workshops',
    revenueModel: 'Initial SMB/nonprofit SaaS & compliance toolkit subscriptions cross-subsidize free public workshops.'
  },
  {
    year: 'Year 2 (Multi-State Digital Expansion)',
    smbTarget: '100 SMBs & Nonprofits across PA, OH, MD, and Mid-Atlantic states',
    workforceTarget: '600 learners enrolled in structured Security+ / SOC / Cloud IAM tracks',
    seniorTarget: '1,200+ seniors reached; bilingual & large-print anti-fraud kits distributed',
    revenueModel: 'Tiered SaaS care plans & NIST readiness packages fund regional workshop coordinators.'
  },
  {
    year: 'Year 3 (National Partner Network)',
    smbTarget: '300 organizations using EmdaveTechflow auditable software & Zero-Trust templates',
    workforceTarget: '1,500 learners; employer-aligned capstone lab portfolio program launched',
    seniorTarget: '3,500+ seniors protected via national library & faith-based partner network',
    revenueModel: 'Recurring platform licensing supports full-time national operations and curriculum R&D.'
  },
  {
    year: 'Years 4–5 (Full-Scale National Ecosystem)',
    smbTarget: '1,000+ U.S. small businesses & nonprofits secured nationwide',
    workforceTarget: '5,000+ cybersecurity career entrants trained & mentored across all 50 states',
    seniorTarget: '10,000+ senior citizens protected from online financial & AI voice scams',
    revenueModel: 'Self-sustaining social enterprise generating U.S. technical jobs while keeping community programs free.'
  }
];

export const careerTracks = [
  {
    stage: 'Stage 1: IT & Security Foundations (Months 1–3)',
    certs: 'CompTIA Security+ | Network Defense & Endpoint Security',
    labs: 'Build a virtualized Windows/Linux home lab; configure firewalls, DNS/DHCP, and strong MFA.',
    outcome: 'Readiness for Tier I/II Security Operations & Junior Systems Support roles.'
  },
  {
    stage: 'Stage 2: Security Operations & Threat Detection (Months 4–6)',
    certs: 'Splunk / Microsoft Sentinel KQL | EDR Triage & Vulnerability Management',
    labs: 'Ingest simulated logs into a SIEM, triage phishing alerts, and prioritize CVEs using CVSS scores.',
    outcome: 'Readiness for SOC Analyst & Incident Response Analyst positions.'
  },
  {
    stage: 'Stage 3: Cloud Security, IAM & Governance (Months 7–12)',
    certs: 'Microsoft Entra ID / Azure Security | ISACA CGRC & NIST CSF 2.0',
    labs: 'Implement Conditional Access, Privileged Identity Management (PIM), and Policy-as-Code compliance checks.',
    outcome: 'Readiness for Cloud Security Engineer, IAM Specialist, and GRC Compliance Analyst roles.'
  }
];

export const scamQuizQuestions = [
  {
    id: 1,
    scenario: 'You receive an urgent text message claiming your bank account is locked and asking you to click a link bit.ly/verify-acct-now within 2 hours.',
    options: [
      'Click the link immediately and enter your username and password.',
      'Do not click the link. Call the official phone number printed on the back of your bank card.',
      'Reply "STOP" with your account PIN so they know it is really you.'
    ],
    correct: 1,
    explanation: 'Scammers create artificial urgency and use shortened links to steal logins. Always verify using the official phone number on your bank card or statement.'
  },
  {
    id: 2,
    scenario: 'A loud pop-up appears on your computer screen claiming "WINDOWS INFECTED – CALL MICROSOFT SUPPORT AT 1-800-555-0199 IMMEDIATELY."',
    options: [
      'Call the number on the screen and let the technician remotely control your computer.',
      'Close the browser window (or restart your computer) — Microsoft never puts phone numbers in browser pop-ups.',
      'Pay the $299 cleanup fee with a gift card.'
    ],
    correct: 1,
    explanation: 'Legitimate tech companies never display pop-up warnings with toll-free phone numbers or ask for gift cards or remote access.'
  },
  {
    id: 3,
    scenario: 'What is the safest way to protect your email and online banking logins?',
    options: [
      'Use the same easy-to-remember password everywhere so you do not forget it.',
      'Use a unique passphrase (14+ characters) and turn on Multi-Factor Authentication (MFA).',
      'Write all passwords on a sticky note attached to your monitor.'
    ],
    correct: 1,
    explanation: 'A long passphrase combined with Multi-Factor Authentication (MFA) blocks over 99% of automated account takeover attacks.'
  }
];
