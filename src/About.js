import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-headline" data-aos="fade-up">About</h2>

        <div className="content-grid" style={{ marginTop: '5rem' }}>
          <div data-aos="fade-right" style={{ textAlign: 'center' }}>
            <img
              src={`${process.env.PUBLIC_URL}/picture.png`}
              alt="Samayeeta Maitra"
              style={{
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '4px solid var(--accent-color)',
                boxShadow: '0 0 30px rgba(255, 77, 90, 0.3)'
              }}
            />
            <div style={{ marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
              <FaMapMarkerAlt style={{ color: 'var(--accent-color)' }} />
              New Delhi, India
            </div>
          </div>

          <div data-aos="fade-left">
            <p style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '1.5rem', fontWeight: 600, lineHeight: 1.4 }}>
              I'm Samayeeta Maitra.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.3rem' }}>
              I'm a Computer Science graduate (B.Tech, 2026) building LLM-powered, multi-agent, and NLP systems, with backend engineering internships and AI-for-healthcare exposure. Previously, I helped conduct AI/ML research with the Armed Forces at iDEX (Ministry of Defence, Govt. of India) as an iDEAL Intern.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.8rem' }}>
              Currently, I work as a Growth Associate at Clinsight AI (a US-based AI healthcare startup) and as a Software Development Intern at Thakral Information Systems. I am seeking an MS in applied ML and trustworthy AI.
            </p>

            <div className="education-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-color)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                <FaGraduationCap size={16} /> Education
              </div>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                B.Tech in Computer Science and Engineering
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-color)', marginBottom: '0.6rem' }}>
                <span>Jul 2022 – Jul 2026</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--text-main)' }}>Coursework:</strong> Data Structures &amp; Algorithms, Discrete Math, Linear Algebra, Probability &amp; Statistics, Numerical Methods, Machine Learning, AI, DBMS
              </p>
            </div>

            <div className="about-links">
              <a href="https://github.com/Samayeeta" target="_blank" rel="noreferrer" className="about-social-link">
                <FaGithub size={20} /> GITHUB
              </a>
              <a href="https://linkedin.com/in/samayeeta-maitra" target="_blank" rel="noreferrer" className="about-social-link">
                <FaLinkedin size={20} /> LINKEDIN
              </a>
              <a href="mailto:samayeetamaitra202@gmail.com" className="about-social-link">
                <FaEnvelope size={18} /> EMAIL
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
