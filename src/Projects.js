import React from 'react';

const PROJECTS = [
  {
    name: 'Spoiler Vault',
    subtitle: 'Real-time Spoiler Quarantine for Twitch',
    date: 'Nov 2026',
    description: 'Codex × TwitchCon Hackathon 2026: co-built an LLM classifier that detects and deletes spoilers within the 6-second Twitch chat delay (1,277 ms live latency).',
    tech: ['Node.js', 'TypeScript', 'Twitch EventSub/OAuth', 'OpenAI API', 'SQLite'],
    link: 'https://github.com/iPrakharV/spoiler-vault'
  },
  {
    name: 'OpticLoan',
    subtitle: 'Cloud-based Contract Risk Analysis System',
    date: 'Jan 2026',
    description: 'Analyses 200+ page financial and legal contracts via memory-safe PDF parsing, JSON validation, and rule-based risk scoring.',
    tech: ['Flask', 'React', 'Docker', 'PyMuPDF'],
    link: 'https://github.com/Samayeeta/OpticLoan_2'
  },
  {
    name: 'SENSILLA',
    subtitle: 'Fuel-Efficient & Safety-Aware Vehicle Routing System',
    date: 'Dec 2025 – Jul 2026',
    description: 'Modelled OpenStreetMap roads as a weighted graph and built a mobile module scoring road roughness from 3-axis motion-sensor data. Formulated a multi-factor cost (time, road condition, vehicle capability) for dual-mode safety- or fuel-priority routing.',
    tech: ['Kùzu Graph DB', 'OpenStreetMap', 'Modified Dijkstra'],
    badge: 'B.Tech Thesis Project'
  },
  {
    name: 'IndiCure AI',
    subtitle: 'Agent-based Drug Repurposing Intelligence Platform',
    date: 'Dec 2025',
    description: 'Multi-agent LLM system turning clinical, patent, and market data into structured PDF reports. Built as an EY Techathon Stage 2 prototype.',
    tech: ['FastAPI', 'LangChain', 'LangGraph', 'Pydantic', 'ReportLab', 'Vite'],
    link: 'https://github.com/Samayeeta/indicure_ey'
  },
  {
    name: 'Sahayika',
    subtitle: 'Privacy-first Voice-enabled Form Assistant',
    date: 'Jul 2025',
    description: 'Voice-enabled form assistant with on-device Aadhaar OCR, achieving 90%+ field-mapping accuracy on a held-out test set.',
    tech: ['Python', 'spaCy', 'BERT', 'On-device OCR'],
    link: 'https://github.com/Janvi3004/Sahayika-'
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-headline" data-aos="fade-up">Projects</h2>

        <div className="project-grid-refined">
          {PROJECTS.map((project, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="project-card-refined"
            >
              <div className="accent-line"></div>

              <div className="project-meta">
                <h3>{project.name}</h3>
                <span className="project-date">{project.date}</span>
              </div>
              <p className="project-subtitle">{project.subtitle}</p>
              <p>{project.description}</p>

              <div className="tech-tags">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-pill">{t}</span>
                ))}
              </div>

              <div style={{ marginTop: 'auto' }}>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cta"
                  >
                    GITHUB
                  </a>
                ) : (
                  <span className="project-badge">{project.badge}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
