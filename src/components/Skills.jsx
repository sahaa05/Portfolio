import Reveal from './Reveal.jsx'

const groups = [
  { label: 'Languages', items: ['Python', 'Java', 'C/C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'] },
  { label: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Spring Boot', 'Angular'] },
  { label: 'Data & ML', items: ['MongoDB', 'NumPy', 'Pandas', 'scikit-learn', 'TensorFlow', 'LangChain'] },
  { label: 'DevOps', items: ['Git', 'GitHub', 'Jenkins', 'Docker', 'Kubernetes', 'CI/CD', 'REST APIs'] },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Skills</p>
        </Reveal>
        <div className="skills-grid">
          {groups.map((g, i) => (
            <Reveal key={g.label} delay={i * 70} className="skill-group">
              <h3 className="skill-label">{g.label}</h3>
              <div className="skill-items">
                {g.items.map((item) => <span key={item} className="skill-chip">{item}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          margin-top: 32px;
        }
        .skill-label {
          font-family: var(--mono);
          font-size: 13px;
          color: var(--graphite);
          font-weight: 500;
          margin-bottom: 14px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .skill-items {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .skill-chip {
          font-size: 14px;
        }
        @media (max-width: 780px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </section>
  )
}
