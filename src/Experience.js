import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';

const EXPERIENCE = [
  {
    title: 'Growth Associate',
    company: 'Clinsight AI (US-based AI healthcare startup)',
    location: 'Remote (San Francisco, CA, USA)',
    date: 'Oct 2026 – Present',
    details: [
      'Support growth and customer acquisition for AI clinical solutions in the US.',
      'Analyse healthcare-AI market data using Python and SQL.'
    ]
  },
  {
    title: 'iDEAL Intern',
    company: 'Defence Innovation Organisation (DIO) – iDEX, Ministry of Defence, Govt. of India',
    location: 'New Delhi, India',
    date: 'Jul 2026 – Oct 2026',
    details: [
      'Researched 15+ AI/ML problem statements for the Army, Navy, and Air Force; benchmarked India/US/UK/Israel capabilities by TRL.',
      'Assisted feasibility assessments of 10+ startup proposals for the High Powered Steering Committee (HPSC).'
    ]
  },
  {
    title: 'Software Development Intern, Digital Solutions',
    company: 'Thakral Information Systems',
    location: 'Remote, India',
    date: 'Oct 2025 – Present',
    details: [
      'Built banking-chatbot backend (Express.js, MongoDB) with schema validation and role-based access control.',
      'Built an intent-to-action pipeline mapping natural language to approved APIs, reducing hallucination risk, alongside React + Vite UIs.'
    ]
  },
  {
    title: 'Software Engineering Intern',
    company: 'HireBuddy (AI-powered job-search platform)',
    location: 'Remote, India',
    date: 'Dec 2024 – Mar 2025',
    details: [
      'Built an AI resume builder used by 10,000+ users featuring LLM generation and ATS scoring.',
      'Improved resume parsing reliability across 1,000+ document formats.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-headline" data-aos="fade-up">Experience</h2>

        <div className="experience-timeline">
          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="experience-item" data-aos="fade-up">
              <div className="experience-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem 1rem', marginBottom: '0.6rem' }}>
                      <h3 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>{exp.title}</h3>
                      <div className="exp-location">
                        <FaMapMarkerAlt style={{ color: 'var(--accent-color)', flexShrink: 0 }} />
                        {exp.location}
                      </div>
                    </div>
                    <p style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--accent-color)' }}>
                      {exp.company}
                    </p>
                  </div>
                  <span style={{
                    color: '#fff',
                    background: 'var(--accent-color)',
                    padding: '8px 18px',
                    borderRadius: '25px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap'
                  }}>
                    {exp.date}
                  </span>
                </div>

                <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.2rem', listStyle: 'square', marginTop: '1.25rem' }}>
                  {exp.details.map((d, i) => (
                    <li key={i} style={{ marginBottom: '0.75rem', lineHeight: 1.6 }}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
