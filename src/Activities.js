import React from 'react';

const ACTIVITIES = [
  {
    name: 'Hoomans of Calcutta',
    role: 'Co-founder & VP',
    tag: 'Community Nonprofit',
    details: [
      'Raised INR 100,000+ to fund grassroots community relief campaigns.',
      'Distributed 8,000+ books and 15,000+ hygiene kits.'
    ]
  },
  {
    name: 'The CoviTech Challenge',
    role: 'Founder',
    tag: 'Global Tech Competition',
    details: [
      'Founded a global student technology competition uniting 200+ participants from 20+ countries.'
    ]
  },
  {
    name: 'Hack4Bengal',
    role: 'Organizing Team Lead',
    tag: '36-Hour Hackathon',
    details: [
      'Led a 36-hour hackathon with 500+ participants and 20+ sponsors.'
    ]
  }
];

export default function Activities() {
  return (
    <section id="activities">
      <div className="container">
        <h2 className="section-headline" data-aos="fade-up">Leadership &amp; Community Impact</h2>

        <div className="activity-grid">
          {ACTIVITIES.map((act, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="activity-box"
            >
              <span className="act-date-chip">{act.tag}</span>
              <div style={{ marginBottom: '1.25rem' }}>
                <h3 style={{ color: 'var(--text-main)' }}>{act.name}</h3>
                <p className="act-role">{act.role}</p>
              </div>
              <ul>
                {act.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
