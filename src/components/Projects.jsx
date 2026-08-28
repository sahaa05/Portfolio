import Reveal from "./Reveal.jsx";

const projects = [
  {
    name: "Codebase Q&A Assistant",
    tag: "RAG · Developer Tool",
    description:
      "A RAG-based developer assistant for semantic search and question answering across codebases. Code-aware chunking, local embeddings, and FAISS retrieval index over 10,000 code snippets, with strict prompting and fallback logic to minimize hallucination and cite exact file/line sources.",
    stack: [
      "Python",
      "tree-sitter",
      "FAISS",
      "sentence-transformers",
      "Streamlit",
    ],
    metric: "10,000+ snippets indexed",
    link: "https://github.com/sahaa05/CodeBase-Assisstant",
  },
  {
    name: "Quick Recharge Portal",
    tag: "Full-Stack · Fintech",
    description:
      "A full-stack recharge portal for WBSEDCL supporting secure OTP-based consumer authentication and digital payment workflows. Includes an admin dashboard monitoring 1,000+ transactions with ML-based anomaly detection.",
    stack: ["REST APIs", "Node.js", "React", "ML anomaly detection"],
    metric: "160–320ms API latency",
    link: "https://github.com/sahaa05/recharge_wbsedcl",
  },
  {
    name: "Rubik's Cube Solver",
    tag: "Algorithms · Search",
    description:
      "A 3×3 Rubik's Cube modeled with 3D arrays and BitBoard representations for efficient state manipulation. Implements BFS, DFS, IDDFS, and Korf's IDA* with a Corner Pattern Database heuristic for fast optimal solutions.",
    stack: ["C++", "IDA*", "BitBoards", "Pattern Databases"],
    metric: "80% fewer node expansions",
    link: "https://github.com/sahaa05/Rubiks-Cube-Solver-",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Projects</p>
        </Reveal>

        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 90}
              as="article"
              className="project-card"
            >
              <div className="project-top">
                <span className="project-tag">{p.tag}</span>

                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View repo ↗
                  </a>
                )}
              </div>

              <h3 className="project-name">{p.name}</h3>

              <p className="project-desc">{p.description}</p>

              <div className="project-foot">
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>

                <span className="project-metric">{p.metric}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .project-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--line);
          border: 1px solid var(--line);
          margin-top: 32px;
        }

        .project-card {
          background: var(--card);
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          transition: background 0.2s ease;
        }

        .project-card:hover {
          background: #fdfcfa;
        }

        .project-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .project-tag {
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--graphite);
        }

        .project-link {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--signal);
        }

        .project-name {
          font-size: 19px;
          margin-bottom: 12px;
        }

        .project-desc {
          font-size: 14.5px;
          color: var(--graphite);
          line-height: 1.6;
          flex-grow: 1;
          margin-bottom: 20px;
        }

        .project-foot {
          border-top: 1px solid var(--line);
          padding-top: 16px;
        }

        .project-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 12px;
        }

        .chip {
          font-family: var(--mono);
          font-size: 10.5px;
          background: var(--signal-dim);
          color: var(--signal);
          padding: 3px 8px;
          border-radius: 3px;
        }

        .project-metric {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--ink);
          font-weight: 500;
        }

        @media (max-width: 860px) {
          .project-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
