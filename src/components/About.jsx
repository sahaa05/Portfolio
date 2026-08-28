import Reveal from "./Reveal.jsx";

const experience = [
  {
    role: "Software Development Intern",
    org: "Fidelity Investments",
    period: "May 2026 – Jul 2026",
    points: [
      "Migrated legacy applications for service alignment, improving maintainability across investment platforms.",
      "Built a reusable Angular component library powering 15+ dashboard views for enterprise investment workflows.",
      "Automated testing and Kubernetes deployments through Jenkins CI/CD and Docker, reducing release effort.",
      "Developed a dashboard for monitoring 500+ late vendor files, improving visibility and issue tracking.",
    ],
  },
  {
    role: "Frontend Development Intern",
    org: "Anicca Data Science Solutions Pvt. Ltd.",
    period: "Feb 2025 – Mar 2025",
    points: [
      "Developed a responsive internal HR portal using JavaScript and TypeScript, improving navigation and usability.",
      "Engineered 20+ reusable frontend components, enhancing modularity, performance, and maintainability.",
      "Designed accessible interfaces with Tailwind CSS, reducing page load times by 30%.",
    ],
  },
];

export default function About() {
  return (
    <>
      <section id="about">
        <div className="container">
          <Reveal>
            <p className="eyebrow">About</p>
          </Reveal>
          <Reveal delay={80}>
            <p className="about-text">
              I'm a Computer Science student at VIT Vellore, interested in
              building software that is both thoughtful and practical. I enjoy
              working across full-stack development and applied AI, especially
              where there’s an interesting problem to solve beneath the surface.
              I like understanding how things work, building them from the
              ground up, and occasionally going deeper than I probably needed
              to.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="experience">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Experience</p>
          </Reveal>
          <div className="exp-list">
            {experience.map((e, i) => (
              <Reveal key={e.org} delay={i * 100} className="exp-item">
                <div className="exp-head">
                  <div>
                    <h3 className="exp-role">{e.role}</h3>
                    <p className="exp-org">{e.org}</p>
                  </div>
                  <span className="exp-period">{e.period}</span>
                </div>
                <ul className="exp-points">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .about-text {
          font-size: 18px;
          line-height: 1.7;
          max-width: 62ch;
          color: var(--ink);
        }
        .exp-list {
          display: flex;
          flex-direction: column;
          gap: 40px;
          margin-top: 32px;
        }
        .exp-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
          margin-bottom: 14px;
          flex-wrap: wrap;
        }
        .exp-role {
          font-size: 20px;
          font-weight: 500;
        }
        .exp-org {
          font-family: var(--mono);
          font-size: 13px;
          color: var(--signal);
          margin: 4px 0 0;
        }
        .exp-period {
          font-family: var(--mono);
          font-size: 12.5px;
          color: var(--graphite);
          white-space: nowrap;
        }
        .exp-points {
          margin: 0;
          padding-left: 20px;
          color: var(--graphite);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .exp-points li {
          line-height: 1.55;
        }
      `}</style>
    </>
  );
}
