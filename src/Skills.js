import React from 'react';
import {
  FaPython, FaJs, FaJava, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaDocker, FaLinux, FaBrain
} from 'react-icons/fa';
import {
  SiTypescript, SiCplusplus, SiFastapi, SiFlask, SiMongodb, SiLangchain
} from 'react-icons/si';

const SKILLS = [
  { name: 'Python', icon: <FaPython />, color: '#3776ab' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178c6' },
  { name: 'JavaScript', icon: <FaJs />, color: '#f7df1e' },
  { name: 'C / C++', icon: <SiCplusplus />, color: '#00599c' },
  { name: 'Java', icon: <FaJava />, color: '#f89820' },
  { name: 'SQL', icon: <FaDatabase />, color: '#336791' },
  { name: 'LLMs & NLP', icon: <FaBrain />, color: '#ff4d5a' },
  { name: 'LangChain', icon: <SiLangchain />, color: '#1c8c78' },
  { name: 'FastAPI', icon: <SiFastapi />, color: '#05998b' },
  { name: 'Flask', icon: <SiFlask />, color: 'var(--text-main)' },
  { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
  { name: 'React.js', icon: <FaReact />, color: '#61dafb' },
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47a248' },
  { name: 'Docker', icon: <FaDocker />, color: '#2496ed' },
  { name: 'Git / GitHub', icon: <FaGitAlt />, color: '#f05032' },
  { name: 'Linux', icon: <FaLinux />, color: '#fcc624' }
];

const AI_ML_TAGS = ['LLMs', 'LangChain', 'LangGraph', 'spaCy', 'BERT', 'NLP', 'REST APIs', 'Express.js'];
const SPOKEN_LANGUAGES = [
  'English (IELTS 8.0, CEFR C1)',
  'Bengali (Native)',
  'Hindi',
  'French (Basic)'
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-headline" data-aos="fade-up">Technical Skills</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: '1.5rem',
          marginTop: '5rem'
        }}>
          {SKILLS.map((skill, index) => (
            <div
              key={index}
              className="skill-box"
              data-aos="zoom-in"
              data-aos-delay={index * 35}
            >
              <div style={{ fontSize: '2.6rem', color: skill.color, marginBottom: '0.85rem' }}>
                {skill.icon}
              </div>
              <h3 style={{ fontSize: '0.88rem', fontWeight: 500, letterSpacing: '0.5px' }}>{skill.name}</h3>
            </div>
          ))}
        </div>

        <div className="skills-meta-grid" data-aos="fade-up">
          <div className="skills-meta-card">
            <h3>AI / ML &amp; Backend Focus</h3>
            <div className="tech-tags" style={{ marginBottom: 0 }}>
              {AI_ML_TAGS.map((item, i) => (
                <span key={i} className="tech-pill">{item}</span>
              ))}
            </div>
          </div>

          <div className="skills-meta-card">
            <h3>Spoken Languages</h3>
            <div className="tech-tags" style={{ marginBottom: 0 }}>
              {SPOKEN_LANGUAGES.map((lang, i) => (
                <span key={i} className="tech-pill">{lang}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
