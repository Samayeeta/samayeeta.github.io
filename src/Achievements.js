import React from 'react';

const ACHIEVEMENTS = [
  {
    title: 'Open Source Summit Scholar',
    date: 'Linux Foundation · 2026',
    desc: 'Awarded scholarship by the Linux Foundation to attend Open Source Summit.'
  },
  {
    title: 'McKinsey Forward Scholar',
    date: 'McKinsey & Company · 2026',
    desc: 'Selected for the McKinsey Forward learning and leadership program.'
  },
  {
    title: 'GirlScript Summer of Code',
    date: 'Open Source Program',
    desc: 'Selected contributor in the nationwide open-source development program.'
  },
  {
    title: 'Top 25, WWT & Shooting Star Hackathon',
    date: '1,000+ Participants',
    desc: 'Ranked among the Top 25 out of 1,000+ participating teams.'
  },
  {
    title: 'AIWS Stage 2 Finalist',
    date: '10,000+ Registrations',
    desc: 'Advanced to Stage 2 of the All India Women Start-a-thon out of 10,000+ registrations.'
  }
];

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-headline" data-aos="fade-up">Honours &amp; Awards</h2>

        <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {ACHIEVEMENTS.map((award, index) => (
            <div
              key={index}
              className="achievement-card"
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '0.8rem', lineHeight: 1.3 }}>{award.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.93rem' }}>{award.desc}</p>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-color)', letterSpacing: '1px', marginTop: 'auto' }}>{award.date}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
