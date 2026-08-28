import { Link } from "react-router-dom";
const stats = [
  { value: "10,000+", label: "code snippets indexed" },
  { value: "80%", label: "search node reduction" },
  { value: "160–320ms", label: "API latency" },
  { value: "300+", label: "DSA problems solved" },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="eyebrow">ANISHA SAHA</p>

        <p className="hero-role">Software Engineer</p>

        <h1 className="hero-title">
          I build systems
          <br />
          that hold up under real use.
        </h1>

        <p className="hero-sub">
          Software engineer focused on full-stack development, AI systems, and
          developer tooling.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            View projects
          </a>
          <a href="#contact" className="btn-ghost">
            Get in touch
          </a>
        </div>
      </div>

      <style>{`
        .hero {
          padding-top: 88px;
          padding-bottom: 72px;
        }
        .hero-title {
          font-size: clamp(2.1rem, 5vw, 3.4rem);
          line-height: 1.12;
          max-width: 16ch;
          margin-bottom: 24px;
        }
        .hero-sub {
          font-size: 17px;
          color: var(--graphite);
          max-width: 46ch;
          margin-bottom: 36px;
        }
        .hero-actions {
          display: flex;
          gap: 14px;
          margin-bottom: 64px;
        }
        .btn-primary, .btn-ghost {
          font-family: var(--mono);
          font-size: 13px;
          padding: 12px 20px;
          border-radius: 5px;
          transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .btn-primary {
          background: var(--ink);
          color: var(--paper);
        }
        .btn-primary:hover { background: var(--signal); transform: translateY(-1px); }
        .btn-ghost {
          border: 1px solid var(--line);
        }
        .btn-ghost:hover { border-color: var(--signal); color: var(--signal); transform: translateY(-1px); }

        .stat-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }
        .stat {
          padding: 22px 20px 22px 0;
          border-right: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .stat:last-child { border-right: none; padding-right: 0; }
        .stat-value {
          font-family: var(--mono);
          font-size: 20px;
          color: var(--signal);
        }
        .stat-label {
          font-size: 12.5px;
          color: var(--graphite);
        }
        @media (max-width: 720px) {
          .stat-strip { grid-template-columns: repeat(2, 1fr); }
          .stat { border-bottom: 1px solid var(--line); padding-bottom: 16px; padding-top: 16px; }
        }
        @media (max-width: 480px) {
          .hero-actions { flex-direction: column; }
        }
      `}</style>
    </section>
  );
}
